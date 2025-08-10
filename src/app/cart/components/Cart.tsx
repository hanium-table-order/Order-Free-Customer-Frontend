import React from 'react';
import type { CartItem } from '@/order/_lib/types';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Minus, Plus, Trash2, Pencil, Users } from 'lucide-react';

interface CartProps {
  cartItems: CartItem[];
  onUpdateQuantity: (uniqueId: string, quantity: number) => void;
  onRemoveItem: (uniqueId: string) => void;
  onEditItem: (cartItem: CartItem) => void;
  onBack: () => void;
  onAddOrder: () => void;
  totalPrice: number;
  orderingCount: number;
}

export function Cart({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onEditItem,
  onBack,
  onAddOrder,
  totalPrice,
  orderingCount,
}: CartProps) {
  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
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
            <h1 className="text-lg sm:text-xl font-bold">장바구니</h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              {getTotalItems()}개 상품 • {orderingCount}명과 함께 주문 중
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-6 py-4 sm:py-6">
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              장바구니가 비어있습니다
            </p>
            <Button onClick={onBack} variant="outline">
              메뉴 보러가기
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {cartItems.map(item => (
              <div
                key={item.uniqueId}
                className="bg-card border border-border rounded-2xl p-4 sm:p-6 transition-all duration-200 hover:shadow-md"
              >
                <div className="flex gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-accent flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-foreground truncate">
                          {item.name}
                        </h3>
                        {formatOptions(item.selectedOptions) && (
                          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                            {formatOptions(item.selectedOptions)}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-1 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => onRemoveItem(item.uniqueId)}
                          className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10 hover:text-destructive transition-all duration-200 hover:scale-105 active:scale-95"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>

                    {item.options && item.options.length > 0 && (
                      <div className="mb-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onEditItem(item)}
                          className="text-xs h-7 px-2 rounded-lg hover:bg-accent/50 transition-all duration-200 hover:scale-105 active:scale-95"
                        >
                          옵션 수정
                        </Button>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div
                        className="text-base font-semibold"
                        style={{ color: 'var(--primary)' }}
                      >
                        {(item.totalPrice * item.quantity).toLocaleString()}원
                        {item.quantity > 1 && (
                          <span className="text-xs text-muted-foreground ml-1">
                            ({item.totalPrice.toLocaleString()}원 ×{' '}
                            {item.quantity})
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-3">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            onUpdateQuantity(
                              item.uniqueId,
                              Math.max(0, item.quantity - 1)
                            )
                          }
                          className="h-8 w-8 p-0 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
                          disabled={item.quantity <= 1}
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </Button>

                        <span className="text-base font-semibold min-w-[2rem] text-center">
                          {item.quantity}
                        </span>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            onUpdateQuantity(item.uniqueId, item.quantity + 1)
                          }
                          className="h-8 w-8 p-0 rounded-full transition-all duration-200 hover:scale-105 active:scale-95"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {cartItems.length > 0 && (
        <div className="sticky bottom-0 bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80 border-t border-border p-4 sm:p-6">
          <div className="flex items-center gap-2 mb-4 p-3 bg-accent/30 border border-border rounded-lg">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">
              {orderingCount}명과 함께 주문 중
            </span>
            <Badge variant="secondary" className="ml-auto text-xs">
              그룹 주문
            </Badge>
          </div>

          <Separator className="mb-4" />

          <div className="space-y-3 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">상품 금액</span>
              <span className="text-sm">{totalPrice.toLocaleString()}원</span>
            </div>
            <Separator />
            <div className="flex justify-between items-center">
              <span className="text-base font-bold">총 결제 금액</span>
              <span
                className="text-lg font-bold"
                style={{ color: 'var(--primary)' }}
              >
                {totalPrice.toLocaleString()}원
              </span>
            </div>
          </div>

          <Button
            onClick={onAddOrder}
            className="w-full h-14 rounded-2xl text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl"
          >
            주문 추가하기 ({getTotalItems()}개) · {totalPrice.toLocaleString()}
            원
          </Button>

          <p className="text-xs text-center text-muted-foreground mt-3">
            주문을 추가한 후에도 계속해서 추가 주문이 가능합니다
          </p>
        </div>
      )}
    </div>
  );
}
