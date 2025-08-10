import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  ArrowLeft,
  Clock,
  CreditCard,
  Receipt,
  CheckCircle2,
} from 'lucide-react';
import type { CompletedOrder, TableInfo } from '@/order/_lib/types';

interface PaymentSummaryProps {
  orders: CompletedOrder[];
  totalPrice: number;
  tableInfo: TableInfo | null;
  onBack: () => void;
  onPaymentComplete: () => void;
}

export function PaymentSummary({
  orders,
  totalPrice,
  tableInfo,
  onBack,
  onPaymentComplete,
}: PaymentSummaryProps) {
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const getTotalItems = () =>
    orders.reduce(
      (total, order) =>
        total +
        order.items.reduce((itemTotal, item) => itemTotal + item.quantity, 0),
      0
    );
  const formatOptions = (
    options?: Array<{
      optionId: string;
      choiceId: string;
      choiceName: string;
      price: number;
    }>
  ) => {
    if (!options || options.length === 0) return null;
    return options.map(opt => opt.choiceName).join(', ');
  };

  const handlePayment = async () => {
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setShowPaymentDialog(false);
    onPaymentComplete();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="sticky top-0 z-50 bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80 border-b border-border shadow-sm">
        <div className="flex items-center px-4 sm:px-6 py-3 sm:py-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="mr-3 hover:bg-accent/50 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-lg sm:text-xl font-semibold">결제하기</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              테이블 #{tableInfo?.number} • {orders.length}건의 주문
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 py-4 sm:py-6">
        <Card className="mb-6 border-primary/20 bg-primary/5">
          <CardContent className="p-4 sm:p-6">
            <div className="text-center space-y-2">
              <h2 className="text-xl font-semibold text-foreground">
                총 주문 금액
              </h2>
              <p
                className="text-3xl font-bold"
                style={{ color: 'var(--primary)' }}
              >
                {totalPrice.toLocaleString()}원
              </p>
              <p className="text-sm text-muted-foreground">
                {orders.length}건 주문 • {getTotalItems()}개 메뉴
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <h3 className="text-base font-semibold text-foreground mb-4">
            주문 내역
          </h3>
          {orders.map((order, orderIndex) => (
            <Card key={order.id} className="border-border">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-xs">
                      주문 #{orderIndex + 1}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {order.orderNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {formatTime(order.timestamp)}
                  </div>
                </div>
                <div className="space-y-3">
                  {order.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="flex items-start justify-between"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground">
                          {item.name} × {item.quantity}
                        </p>
                        {formatOptions(item.selectedOptions) && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {formatOptions(item.selectedOptions)}
                          </p>
                        )}
                      </div>
                      <p className="text-sm font-medium text-foreground ml-2">
                        {(item.totalPrice * item.quantity).toLocaleString()}원
                      </p>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-foreground">
                    주문 소계
                  </span>
                  <span
                    className="text-base font-semibold"
                    style={{ color: 'var(--primary)' }}
                  >
                    {order.totalPrice.toLocaleString()}원
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0 bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80 border-t border-border p-4 sm:p-6">
        <Separator className="mb-4" />
        <div className="space-y-3 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">상품 금액</span>
            <span className="text-sm">{totalPrice.toLocaleString()}원</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">할인 금액</span>
            <span className="text-sm">0원</span>
          </div>
          <Separator />
          <div className="flex justify-between items-center">
            <span className="text-base font-semibold">최종 결제 금액</span>
            <span
              className="text-xl font-bold"
              style={{ color: 'var(--primary)' }}
            >
              {totalPrice.toLocaleString()}원
            </span>
          </div>
        </div>
        <Button
          onClick={() => setShowPaymentDialog(true)}
          className="w-full h-14 rounded-2xl text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
        >
          <CreditCard className="h-5 w-5 mr-3" />
          결제하기 ({getTotalItems()}개) · {totalPrice.toLocaleString()}원
        </Button>
      </div>

      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              결제 확인
            </DialogTitle>
            <DialogDescription className="space-y-2">
              <p>다음 내용으로 결제를 진행하시겠습니까?</p>
              <div className="bg-accent/30 border border-border rounded-lg p-3 mt-3">
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span>테이블:</span>
                    <span className="font-medium">#{tableInfo?.number}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>주문 건수:</span>
                    <span className="font-medium">{orders.length}건</span>
                  </div>
                  <div className="flex justify-between">
                    <span>총 메뉴:</span>
                    <span className="font-medium">{getTotalItems()}개</span>
                  </div>
                  <Separator className="my-2" />
                  <div className="flex justify-between font-semibold">
                    <span>결제 금액:</span>
                    <span style={{ color: 'var(--primary)' }}>
                      {totalPrice.toLocaleString()}원
                    </span>
                  </div>
                </div>
              </div>
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="sm:justify-start">
            <Button
              variant="outline"
              onClick={() => setShowPaymentDialog(false)}
              disabled={isProcessing}
              className="flex-1"
            >
              취소
            </Button>
            <Button
              onClick={handlePayment}
              disabled={isProcessing}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              {isProcessing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  결제 중...
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 mr-2" />
                  결제 완료
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
