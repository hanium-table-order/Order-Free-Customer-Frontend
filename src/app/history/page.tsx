'use client';

import { OrderHistory } from '@/history/components/OrderHistory';
import { useOrder } from '@/order/_lib';

export default function OrderHistoryPage() {
  const { completedOrders } = useOrder();
  return (
    <OrderHistory orders={completedOrders} onBack={() => history.back()} />
  );
}
