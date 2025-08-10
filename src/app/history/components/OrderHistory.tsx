import React from 'react';
import { CompletedOrder } from '@/order/_lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  ArrowLeft,
  Clock,
  CheckCircle,
  ChefHat,
  Utensils,
  Calculator,
} from 'lucide-react';

interface OrderHistoryProps {
  orders: CompletedOrder[];
  onBack: () => void;
}

const statusConfig = {
  preparing: {
    label: '조리중',
    icon: ChefHat,
    color:
      'bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400',
    description: '음식을 준비하고 있어요',
  },
  ready: {
    label: '준비완료',
    icon: CheckCircle,
    color:
      'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
    description: '음식이 준비되었어요',
  },
  served: {
    label: '서빙완료',
    icon: Utensils,
    color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
    description: '서빙이 완료되었어요',
  },
};

export function OrderHistory({ orders, onBack }: OrderHistoryProps) {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('ko-KR', {
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getElapsedTime = (timestamp: string) => {
    const now = new Date();
    const orderTime = new Date(timestamp);
    const diffMs = now.getTime() - orderTime.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    if (diffMins < 1) return '방금 전';
    if (diffMins < 60) return `${diffMins}분 전`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}시간 전`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}일 전`;
  };

  const getTotalAllOrders = () =>
    orders.reduce((total, order) => total + order.totalPrice, 0);
  const sortedOrders = [...orders].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80 border-b border-border shadow-sm flex-shrink-0">
        <div className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="h-8 w-8 sm:h-10 sm:w-10 p-0 rounded-full"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          <div className="space-y-0.5 sm:space-y-1">
            <h1 className="text-base sm:text-lg font-semibold">주문 내역</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              총 {orders.length}개의 주문
            </p>
          </div>
        </div>
      </header>

      <ScrollArea className="flex-1">
        <div className="px-4 sm:px-6 py-4 sm:py-6">
          {sortedOrders.length === 0 ? (
            <div className="text-center py-12 sm:py-16 space-y-3">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground text-base sm:text-lg">
                주문 내역이 없습니다
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground">
                첫 주문을 시작해보세요!
              </p>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader className="pb-3 sm:pb-4">
                  <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg">
                    <Calculator className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                    전체 주문 총합
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="text-sm text-muted-foreground">
                        총 주문 건수
                      </p>
                      <p className="text-base sm:text-lg font-semibold text-foreground">
                        {orders.length}건
                      </p>
                    </div>
                    <div className="text-right space-y-1">
                      <p className="text-sm text-muted-foreground">
                        총 결제 금액
                      </p>
                      <p className="text-xl sm:text-2xl font-bold text-primary">
                        {getTotalAllOrders().toLocaleString()}원
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3 sm:space-y-4">
                {sortedOrders.map(order => {
                  const statusInfo = statusConfig[order.status];
                  const StatusIcon = statusInfo.icon;
                  return (
                    <Card key={order.id} className="border-border bg-card">
                      <CardHeader className="pb-3 sm:pb-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1 sm:space-y-2">
                            <CardTitle className="text-sm sm:text-base font-semibold text-foreground">
                              주문번호 {order.orderNumber}
                            </CardTitle>
                            <div className="space-y-0.5 sm:space-y-1">
                              <p className="text-xs sm:text-sm text-muted-foreground">
                                {formatTime(order.timestamp)}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {getElapsedTime(order.timestamp)}
                              </p>
                            </div>
                          </div>
                          <Badge
                            className={`${statusInfo.color} px-2 sm:px-3 py-1 rounded-full text-xs`}
                          >
                            <StatusIcon className="w-2.5 h-2.5 sm:w-3 sm:h-3 mr-1 sm:mr-1.5" />
                            {statusInfo.label}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3 sm:space-y-5">
                        <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 rounded-lg bg-accent/30">
                          <StatusIcon className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0" />
                          <span className="text-xs sm:text-sm text-muted-foreground">
                            {statusInfo.description}
                          </span>
                        </div>
                        <div className="space-y-2 sm:space-y-3">
                          {order.items.map((item, index) => (
                            <div
                              key={`${item.uniqueId}-${index}`}
                              className="flex justify-between items-start gap-2 sm:gap-3"
                            >
                              <div className="flex-1 min-w-0 space-y-0.5 sm:space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="font-medium text-sm sm:text-base text-foreground">
                                    {item.name}
                                  </span>
                                  <span className="text-xs sm:text-sm text-muted-foreground">
                                    x{item.quantity}
                                  </span>
                                </div>
                                {item.selectedOptions &&
                                  item.selectedOptions.length > 0 && (
                                    <div className="space-y-0.5">
                                      {item.selectedOptions.map(
                                        (option, optIndex) => (
                                          <div
                                            key={optIndex}
                                            className="text-xs text-muted-foreground"
                                          >
                                            • {option.choiceName}
                                            {option.price > 0 &&
                                              ` (+${option.price.toLocaleString()}원)`}
                                          </div>
                                        )
                                      )}
                                    </div>
                                  )}
                              </div>
                              <span className="font-medium text-sm sm:text-base text-foreground flex-shrink-0">
                                {(
                                  item.totalPrice * item.quantity
                                ).toLocaleString()}
                                원
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="border-t border-border pt-3 sm:pt-4 flex justify-between items-center">
                          <span className="font-semibold text-sm sm:text-base text-foreground">
                            결제금액
                          </span>
                          <span className="font-semibold text-lg sm:text-xl text-primary">
                            {order.totalPrice.toLocaleString()}원
                          </span>
                        </div>
                        {order.status === 'preparing' && (
                          <div className="p-3 sm:p-4 rounded-lg bg-orange-50 border border-orange-200 dark:bg-orange-900/10 dark:border-orange-800">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 dark:text-orange-400 flex-shrink-0" />
                              <div className="space-y-0.5 sm:space-y-1">
                                <p className="text-xs sm:text-sm font-medium text-orange-700 dark:text-orange-400">
                                  예상 대기시간: 10-15분
                                </p>
                                <p className="text-xs text-orange-600 dark:text-orange-500">
                                  주방에서 열심히 준비하고 있어요
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                        {order.status === 'ready' && (
                          <div className="p-3 sm:p-4 rounded-lg bg-green-50 border border-green-200 dark:bg-green-900/10 dark:border-green-800">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400 flex-shrink-0" />
                              <div className="space-y-0.5 sm:space-y-1">
                                <p className="text-xs sm:text-sm font-medium text-green-700 dark:text-green-400">
                                  음식이 준비되었습니다!
                                </p>
                                <p className="text-xs text-green-600 dark:text-green-500">
                                  직원이 곧 가져다 드릴게요
                                </p>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
