import React from 'react';
import type { CompletedOrder, TableInfo } from '@/order/_lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Clock, Users, Plus } from 'lucide-react';

interface OrderCompleteProps {
  order: CompletedOrder;
  tableInfo: TableInfo | null;
  orderingCount: number;
  onBackToMenu: () => void;
  onViewOrders: () => void;
}

export function OrderComplete({
  order,
  tableInfo,
  orderingCount,
  onBackToMenu,
  onViewOrders: _onViewOrders,
}: OrderCompleteProps) {
  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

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

  const getTotalItems = () => {
    return order.items.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary/5 border-b border-primary/20 px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-xl sm:text-2xl font-semibold text-foreground">
              주문이 접수되었습니다!
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              주방에서 음식을 준비하고 있습니다
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{formatTime(order.timestamp)} 주문</span>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 py-6">
        <Card className="mb-6">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  주문 정보
                </h2>
                <p className="text-sm text-muted-foreground">
                  테이블 #{tableInfo?.number} • {tableInfo?.restaurantName}
                </p>
              </div>
              <Badge className="bg-primary/10 text-primary hover:bg-primary/20">
                조리중
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">주문번호</span>
                <span className="font-medium">{order.orderNumber}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">메뉴 개수</span>
                <span className="font-medium">{getTotalItems()}개</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">주문 금액</span>
                <span
                  className="font-semibold"
                  style={{ color: 'var(--primary)' }}
                >
                  {order.totalPrice.toLocaleString()}원
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6 border-accent/50 bg-accent/20">
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3">
              <Users className="h-5 w-5 text-primary" />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {orderingCount}명과 함께 주문 중
                </p>
                <p className="text-xs text-muted-foreground">
                  추가 주문을 계속하거나 주문 내역을 확인할 수 있습니다
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 sm:p-6">
            <h3 className="text-base font-semibold text-foreground mb-4">
              주문 메뉴
            </h3>
            <div className="space-y-4">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-accent flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-foreground truncate">
                          {item.name} × {item.quantity}
                        </h4>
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
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="sticky bottom-0 bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80 border-t border-border p-4 sm:p-6">
        <Button
          onClick={onBackToMenu}
          className="w-full h-14 rounded-2xl text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
        >
          <Plus className="h-5 w-5 mr-3" />
          추가 주문하기
        </Button>
        <p className="text-xs text-center text-muted-foreground mt-4">
          예상 조리 시간: 15-20분
        </p>
      </div>
    </div>
  );
}
