import React, { useState } from 'react';
import { CartItem, TableInfo } from '@/order/_lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  CheckCircle,
  Store,
  MapPin,
} from 'lucide-react';

interface OrderSummaryProps {
  cartItems: CartItem[];
  totalPrice: number;
  tableInfo: TableInfo | null;
  onBack: () => void;
  onOrderComplete: () => void;
  generateOrderNumber: () => string;
}

export function OrderSummary({
  cartItems,
  totalPrice,
  tableInfo,
  onBack,
  onOrderComplete,
  generateOrderNumber,
}: OrderSummaryProps) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string>('');

  const handleOrder = async () => {
    setIsOrdering(true);
    const newOrderNumber = generateOrderNumber();
    const orderData = {
      orderNumber: newOrderNumber,
      tableId: tableInfo?.id,
      tableNumber: tableInfo?.number,
      restaurantName: tableInfo?.restaurantName,
      items: cartItems.map(item => ({
        menuId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      totalPrice,
      paymentMethod,
      specialRequests,
      timestamp: new Date().toISOString(),
    };
    console.log('Order submitted:', orderData);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOrderNumber(newOrderNumber);
    setIsOrdering(false);
    setOrderCompleted(true);
  };

  const handleComplete = () => {
    onOrderComplete();
  };

  if (orderCompleted) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 animate-in fade-in duration-500">
        <div className="text-center space-y-6 max-w-sm animate-in zoom-in-50 slide-in-from-bottom duration-700">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <CheckCircle className="w-12 h-12 text-green-600 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-semibold mb-2">
              주문이 완료되었습니다!
            </h1>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <Store className="w-4 h-4" />
                <span>{tableInfo?.restaurantName || '맛있는 식당'}</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>테이블 #{tableInfo?.number || '12'}</span>
              </div>
            </div>
          </div>
          <Card>
            <CardContent className="p-4 space-y-2">
              <div className="text-center">
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  주문번호: {orderNumber}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                예상 대기시간: 15-20분
              </p>
            </CardContent>
          </Card>
          <Button onClick={handleComplete} className="w-full" size="lg">
            확인
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background animate-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-background border-b animate-in slide-in-from-top duration-200">
        <div className="flex items-center gap-4 p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="hover:scale-110 active:scale-90 transition-transform duration-200"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="font-semibold">주문 확인</h1>
            <p className="text-sm text-muted-foreground">
              {tableInfo?.restaurantName} · 테이블 #{tableInfo?.number}
            </p>
          </div>
        </div>
      </header>

      <div className="p-4 pb-32 space-y-6 animate-in fade-in slide-in-from-bottom duration-300 delay-100">
        <Card>
          <CardHeader>
            <CardTitle>주문 정보</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">매장</span>
              <span>{tableInfo?.restaurantName || '맛있는 식당'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">테이블</span>
              <span>#{tableInfo?.number || '12'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">주문 시간</span>
              <span>
                {new Date().toLocaleString('ko-KR', {
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>주문 상품</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center">
                <div>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-sm text-muted-foreground ml-2">
                    x{item.quantity}
                  </span>
                </div>
                <span className="font-medium">
                  {(item.price * item.quantity).toLocaleString()}원
                </span>
              </div>
            ))}
            <div className="border-t pt-3 flex justify-between items-center">
              <span className="font-semibold">결제금액</span>
              <span className="font-semibold text-lg text-primary">
                {totalPrice.toLocaleString()}원
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>결제 방법</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  카드 결제
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mobile" id="mobile" />
                <Label htmlFor="mobile" className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4" />
                  모바일 결제 (삼성페이, 카카오페이 등)
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-background border-t p-4 animate-in slide-in-from-bottom duration-300">
        <Button
          onClick={handleOrder}
          className="w-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          size="lg"
          disabled={isOrdering}
        >
          {isOrdering
            ? '주문 처리 중...'
            : `${totalPrice.toLocaleString()}원 결제하기`}
        </Button>
      </div>
    </div>
  );
}

 
