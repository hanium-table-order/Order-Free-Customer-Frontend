'use client';

import { useMemo } from 'react';
import { useParams, useSearchParams, useRouter } from 'next/navigation';
import { MenuDetail } from '@/order/components/MenuDetail';
import { mockMenuItems } from '@/order/_lib/mockData';
import { useOrder } from '@/order/_lib';
import type { MenuItem } from '@/order/_lib/types';

export default function MenuItemDetailPage() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { addToCart, cartItems, updateCartItem, setEditingCartItem } =
    useOrder();

  const target: MenuItem | undefined = useMemo(
    () => mockMenuItems.find(m => m.id === params.id),
    [params.id]
  );

  const editingUniqueId = searchParams.get('edit') || undefined;
  const editingCartItem = editingUniqueId
    ? cartItems.find(c => c.uniqueId === editingUniqueId)
    : undefined;

  if (!target) return null;

  return (
    <MenuDetail
      item={editingCartItem ?? target}
      onBack={() => {
        setEditingCartItem(null);
        router.back();
      }}
      onAddToCart={(item, options) => {
        if (editingCartItem) {
          updateCartItem(editingCartItem.uniqueId, options);
          setEditingCartItem(null);
        } else {
          addToCart(item, options);
        }
        router.back();
      }}
      isEditing={Boolean(editingCartItem)}
      initialOptions={editingCartItem?.selectedOptions}
      initialQuantity={editingCartItem?.quantity}
    />
  );
}
