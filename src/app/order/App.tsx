'use client';

import React, { useState, useEffect } from 'react';
import { MenuCategories } from '@/app/order/components/MenuCategories';
import { MenuItems } from '@/app/order/components/MenuItems';
import { StaffCallModal } from '@/app/order/components/StaffCallModal';
import { MenuDetail } from './components/MenuDetail';
import { Cart } from '../cart/components/Cart';
import { OrderSummary } from '@/app/order/components/OrderSummary';
import { OrderComplete } from './components/OrderComplete';
import { PaymentSummary } from '@/payments/components/PaymentSummary';
import { OrderHistory } from '@/history/components/OrderHistory';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Bell, Clock, Megaphone, CreditCard } from 'lucide-react';
import { toast } from 'sonner';
import type { MenuItem, SelectedOption } from './_lib/types';
import { mockMenuItems } from './_lib/mockData';
import { categories, restaurantAnnouncement } from './_lib/constants';
import { generateOrderNumber } from './_lib/utils';
import { useOrder } from '@/app/order/_lib';
import { useRouter } from 'next/navigation';
import type { Route } from 'next';

export default function App() {
  const router = useRouter();
  const {
    selectedCategory,
    setSelectedCategory,
    cartItems,
    completedOrders,
    tableInfo,
    orderingCount,
    addToCart,
  } = useOrder();
  const [showStaffCall, setShowStaffCall] = useState(false);

  useEffect(() => {
    const setViewport = () => {
      let viewport = document.querySelector('meta[name=viewport]');
      if (viewport) {
        viewport.setAttribute(
          'content',
          'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
        );
      } else {
        viewport = document.createElement('meta');
        viewport.setAttribute('name', 'viewport');
        viewport.setAttribute(
          'content',
          'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no'
        );
        document.getElementsByTagName('head')[0].appendChild(viewport);
      }
    };
    setViewport();

    const preventPinchZoom = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        e.preventDefault();
      }
    };
    let lastTouchEnd = 0;
    const preventDoubleTapZoom = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    };
    document.addEventListener('touchstart', preventPinchZoom, {
      passive: false,
    });
    document.addEventListener('touchend', preventDoubleTapZoom, {
      passive: false,
    });
    return () => {
      document.removeEventListener('touchstart', preventPinchZoom);
      document.removeEventListener('touchend', preventDoubleTapZoom);
    };
  }, []);

  const filteredItems =
    selectedCategory === '전체'
      ? mockMenuItems
      : mockMenuItems.filter(
          (item: MenuItem) => item.category === selectedCategory
        );

  const handlePayment = () => {
    router.push('/payments');
  };

  const handleStaffCall = (callTypes: string[], message?: string) => {
    console.log('Staff call:', {
      tableId: tableInfo?.id,
      tableNumber: tableInfo?.number,
      callTypes,
      message,
      timestamp: new Date().toISOString(),
    });
    const callTypesText =
      callTypes.length > 1
        ? `${callTypes.slice(0, -1).join(', ')} 및 ${
            callTypes[callTypes.length - 1]
          }`
        : callTypes[0];
    toast.success(`직원을 호출했습니다`, {
      description: `테이블 ${tableInfo?.number} • ${callTypesText}`,
      duration: 3000,
    });
    setShowStaffCall(false);
  };

  const handleMenuItemClick = (item: MenuItem) => {
    if (item.options && item.options.length > 0) {
      router.push(`/order/item/${item.id}` as unknown as Route);
    } else {
      addToCart(item);
    }
  };

  return (
    <div className="min-h-screen bg-background scrollable">
      <div className="sticky top-0 z-50 bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80 border-b border-border shadow-sm">
        <div className="flex items-center px-4 sm:px-6 py-3 sm:py-4">
          <Button
            variant="ghost"
            className="flex items-center gap-2 sm:gap-3 h-10 sm:h-12 px-3 sm:px-4 rounded-xl hover:bg-accent/50 transition-all duration-200 hover:scale-105 active:scale-95"
            onClick={() => setShowStaffCall(true)}
          >
            <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base font-semibold">직원호출</span>
          </Button>
          <div className="flex-1 flex justify-center">
            {completedOrders.length > 0 && (
              <Button
                variant="default"
                className="flex items-center gap-2 sm:gap-3 h-10 sm:h-12 px-3 sm:px-4 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-200 hover:scale-105 active:scale-95"
                onClick={handlePayment}
              >
                <CreditCard className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm sm:text-base font-semibold">
                  결제하기
                </span>
              </Button>
            )}
          </div>
          <Button
            variant="ghost"
            className="flex items-center gap-2 sm:gap-3 h-10 sm:h-12 px-3 sm:px-4 rounded-xl hover:bg-accent/50 transition-all duration-200 hover:scale-105 active:scale-95"
            onClick={() => router.push('/history')}
            disabled={completedOrders.length === 0}
          >
            <Clock className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base font-semibold">주문내역</span>
            {completedOrders.length > 0 && (
              <Badge className="h-5 w-5 p-0 flex items-center justify-center text-xs rounded-full bg-primary text-primary-foreground">
                {completedOrders.length}
              </Badge>
            )}
          </Button>
        </div>
      </div>

      <div className="bg-card border-b border-border px-4 sm:px-6 py-4 sm:py-6">
        <div className="space-y-2 sm:space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="text-lg sm:text-xl font-bold text-foreground">
              {tableInfo?.restaurantName || '맛있는 식당'}
            </h1>
            <p className="text-sm text-muted-foreground font-semibold">
              테이블 #{tableInfo?.number || '12'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              {orderingCount}명과
            </span>
            <span
              className="text-sm font-semibold"
              style={{ color: 'var(--primary)' }}
            >
              함께 주문 중
            </span>
          </div>
          {restaurantAnnouncement && (
            <div className="bg-accent/30 border border-border rounded-lg p-3 sm:p-4">
              <div className="flex items-start gap-2 sm:gap-3">
                <Megaphone className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0 mt-0.5 animate-bounce" />
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-semibold text-foreground">
                    식당 공지사항
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {restaurantAnnouncement}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <MenuCategories
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <MenuItems items={filteredItems} onMenuItemClick={handleMenuItemClick} />

      {cartItems.length > 0 && (
        <div className="fixed bottom-6 left-6 right-6 z-50">
          <Button
            onClick={() => router.push('/cart')}
            className="w-full h-14 rounded-2xl shadow-lg text-base font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:shadow-xl"
          >
            <ShoppingCart className="h-5 w-5 mr-3" />
            장바구니 (
            {/* getTotalItems */ cartItems.reduce((t, i) => t + i.quantity, 0)}
            개) ·{' '}
            {
              /* getTotalPrice */ cartItems
                .reduce((t, i) => t + i.totalPrice * i.quantity, 0)
                .toLocaleString()
            }
            원
          </Button>
        </div>
      )}

      <StaffCallModal
        open={showStaffCall}
        onClose={() => setShowStaffCall(false)}
        onCall={handleStaffCall}
        tableNumber={tableInfo?.number || '12'}
      />
    </div>
  );
}
