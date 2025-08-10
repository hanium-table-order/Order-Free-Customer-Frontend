'use client';

import { Cart } from '@/app/cart/components/Cart';
import { useOrder } from '@/app/order/_lib';
import { useRouter } from 'next/navigation';
import type { Route } from 'next';

export default function CartPage() {
  const router = useRouter();
  const {
    cartItems,
    updateCartItemQuantity,
    removeCartItem,
    getTotalPrice,
    orderingCount,
    setEditingCartItem,
    addOrder,
  } = useOrder();

  return (
    <Cart
      cartItems={cartItems}
      onUpdateQuantity={updateCartItemQuantity}
      onRemoveItem={removeCartItem}
      onEditItem={item => {
        setEditingCartItem(item);
        router.push(
          `/order/item/${item.id}?edit=${item.uniqueId}` as unknown as Route
        );
      }}
      onBack={() => history.back()}
      onAddOrder={() => {
        const created = addOrder();
        if (created) {
          router.push('/order/complete');
        }
      }}
      totalPrice={getTotalPrice()}
      orderingCount={orderingCount}
    />
  );
}
