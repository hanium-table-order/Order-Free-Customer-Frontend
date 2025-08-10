'use client';

import { OrderSummary } from '@/order/components/OrderSummary';
import { useOrder } from '@/order/_lib';
import { useRouter } from 'next/navigation';

export default function OrderSummaryPage() {
  const router = useRouter();
  const {
    cartItems,
    getTotalPrice,
    tableInfo,
    generateOrderNumber,
    addOrder,
    lastCompletedOrder,
    orderingCount,
  } = useOrder();
  return (
    <OrderSummary
      cartItems={cartItems}
      totalPrice={getTotalPrice()}
      tableInfo={tableInfo}
      onBack={() => history.back()}
      onOrderComplete={() => {
        const created = addOrder();
        if (created) {
          router.push('/order/complete');
        }
      }}
      generateOrderNumber={generateOrderNumber}
    />
  );
}
