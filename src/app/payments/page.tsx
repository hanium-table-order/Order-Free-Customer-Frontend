'use client';

import { PaymentSummary } from '@/payments/components/PaymentSummary';
import { useOrder } from '@/order/_lib';
import { useRouter } from 'next/navigation';

export default function PaymentPage() {
  const router = useRouter();
  const { completedOrders, getAllOrdersTotalPrice, tableInfo, clearAllOrders } =
    useOrder();
  const handleComplete = () => {
    clearAllOrders();
    router.replace('/');
  };
  return (
    <PaymentSummary
      orders={completedOrders}
      totalPrice={getAllOrdersTotalPrice()}
      tableInfo={tableInfo}
      onBack={() => history.back()}
      onPaymentComplete={handleComplete}
    />
  );
}
