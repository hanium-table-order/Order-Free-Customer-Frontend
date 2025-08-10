'use client';

import { OrderComplete } from '@/order/components/OrderComplete';
import { useOrder } from '@/order/_lib';
import { useRouter } from 'next/navigation';

export default function OrderCompletePage() {
  const router = useRouter();
  const { lastCompletedOrder, tableInfo, orderingCount } = useOrder();

  if (!lastCompletedOrder) {
    // 직접 접근 시 홈으로
    router.replace('/');
    return null;
  }

  return (
    <OrderComplete
      order={lastCompletedOrder}
      tableInfo={tableInfo}
      orderingCount={orderingCount}
      onBackToMenu={() => router.replace('/')}
      onViewOrders={() => router.push('/history')}
    />
  );
}
