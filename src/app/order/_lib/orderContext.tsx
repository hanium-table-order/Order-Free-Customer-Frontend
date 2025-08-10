'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { toast } from 'sonner';
import type { CartItem, CompletedOrder, MenuItem, TableInfo } from './types';
import {
  areOptionsEqual,
  generateOrderNumber,
  getCurrentOrderingCount,
  getTableInfoFromURL,
} from './utils';

type OrderContextValue = {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;

  tableInfo: TableInfo | null;
  orderingCount: number;

  cartItems: CartItem[];
  addToCart: (
    item: MenuItem,
    selectedOptions?: Array<{
      optionId: string;
      choiceId: string;
      choiceName: string;
      price: number;
    }>
  ) => void;
  updateCartItem: (
    uniqueId: string,
    selectedOptions?: Array<{
      optionId: string;
      choiceId: string;
      choiceName: string;
      price: number;
    }>
  ) => void;
  updateCartItemQuantity: (uniqueId: string, quantity: number) => void;
  removeCartItem: (uniqueId: string) => void;
  clearCart: () => void;

  getTotalPrice: () => number;
  getTotalItems: () => number;

  completedOrders: CompletedOrder[];
  lastCompletedOrder: CompletedOrder | null;
  addOrder: () => CompletedOrder | null;
  clearAllOrders: () => void;
  getAllOrdersTotalPrice: () => number;
  getAllOrdersTotalItems: () => number;

  editingCartItem: CartItem | null;
  setEditingCartItem: (item: CartItem | null) => void;

  generateOrderNumber: () => string;
};

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [completedOrders, setCompletedOrders] = useState<CompletedOrder[]>([]);
  const [lastCompletedOrder, setLastCompletedOrder] =
    useState<CompletedOrder | null>(null);
  const [tableInfo, setTableInfo] = useState<TableInfo | null>(null);
  const [orderingCount, setOrderingCount] = useState<number>(0);
  const [editingCartItem, setEditingCartItem] = useState<CartItem | null>(null);

  useEffect(() => {
    const table = getTableInfoFromURL();
    setTableInfo(table);
    const savedOrders =
      typeof window !== 'undefined'
        ? localStorage.getItem('completedOrders')
        : null;
    if (savedOrders) {
      try {
        setCompletedOrders(JSON.parse(savedOrders));
      } catch {}
    }
    setOrderingCount(getCurrentOrderingCount());
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('completedOrders', JSON.stringify(completedOrders));
    }
  }, [completedOrders]);

  const getTotalPrice = () =>
    cartItems.reduce(
      (total, item) => total + item.totalPrice * item.quantity,
      0
    );

  const getTotalItems = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  const addToCart: OrderContextValue['addToCart'] = (item, selectedOptions) => {
    const optionsKey =
      (selectedOptions ?? [])
        .map(o => `${o.optionId}:${o.choiceId}`)
        .sort()
        .join('|') || 'none';
    setCartItems(prev => {
      const existingItemIndex = prev.findIndex(cartItem => {
        const isSameItem = cartItem.id === item.id;
        const isSameOptions = areOptionsEqual(
          cartItem.selectedOptions,
          selectedOptions
        );
        return isSameItem && isSameOptions;
      });
      if (existingItemIndex !== -1) {
        const existingItem = prev[existingItemIndex];
        toast.success(
          `${item.name} 수량이 ${existingItem.quantity + 1}개로 증가되었습니다`,
          {
            duration: 2000,
            id: `cart-increment-${item.id}-${optionsKey}`,
          }
        );
        return prev.map((cartItem, index) =>
          index === existingItemIndex
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        const uniqueId = `${item.id}-${Date.now()}-${Math.random()}`;
        const optionsTotalPrice =
          selectedOptions?.reduce((sum, option) => sum + option.price, 0) || 0;
        const totalPrice = item.price + optionsTotalPrice;
        const cartItem: CartItem = {
          ...item,
          quantity: 1,
          selectedOptions,
          totalPrice,
          uniqueId,
        };
        toast.success(`${item.name}이(가) 장바구니에 추가되었습니다`, {
          duration: 2000,
          id: `add-to-cart-${item.id}-${optionsKey}`,
        });
        return [...prev, cartItem];
      }
    });
  };

  const updateCartItem: OrderContextValue['updateCartItem'] = (
    uniqueId,
    selectedOptions
  ) => {
    setCartItems(prev =>
      prev.map(item => {
        if (item.uniqueId === uniqueId) {
          const optionsTotalPrice =
            selectedOptions?.reduce((sum, option) => sum + option.price, 0) ||
            0;
          const totalPrice = item.price + optionsTotalPrice;
          return { ...item, selectedOptions, totalPrice };
        }
        return item;
      })
    );
    toast.success('옵션이 변경되었습니다', {
      duration: 2000,
      id: `update-item-${uniqueId}`,
    });
  };

  const updateCartItemQuantity = (uniqueId: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.uniqueId !== uniqueId));
    } else {
      setCartItems(prev =>
        prev.map(item =>
          item.uniqueId === uniqueId ? { ...item, quantity } : item
        )
      );
    }
  };

  const removeCartItem = (uniqueId: string) => {
    setCartItems(prev => prev.filter(item => item.uniqueId !== uniqueId));
    toast.success('항목이 장바구니에서 제거되었습니다', {
      id: `remove-item-${uniqueId}`,
    });
  };

  const clearCart = () => setCartItems([]);

  const getAllOrdersTotalPrice = () =>
    completedOrders.reduce((total, order) => total + order.totalPrice, 0);

  const getAllOrdersTotalItems = () =>
    completedOrders.reduce(
      (total: number, order: CompletedOrder) =>
        total +
        order.items.reduce(
          (itemTotal: number, item: CartItem) => itemTotal + item.quantity,
          0
        ),
      0
    );

  const addOrder = (): CompletedOrder | null => {
    if (!tableInfo || cartItems.length === 0) return null;
    const orderNumber = generateOrderNumber();
    const completedOrder: CompletedOrder = {
      id: Date.now().toString(),
      orderNumber,
      items: [...cartItems],
      totalPrice: getTotalPrice(),
      status: 'preparing',
      timestamp: new Date().toISOString(),
      tableInfo,
    };
    setCompletedOrders(prev => [...prev, completedOrder]);
    setLastCompletedOrder(completedOrder);
    setCartItems([]);
    return completedOrder;
  };

  const clearAllOrders = () => {
    setCompletedOrders([]);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('completedOrders');
    }
    toast.success('결제가 완료되었습니다', {
      description: '이용해 주셔서 감사합니다!',
      duration: 3000,
    });
  };

  const value: OrderContextValue = useMemo(
    () => ({
      selectedCategory,
      setSelectedCategory,
      tableInfo,
      orderingCount,
      cartItems,
      addToCart,
      updateCartItem,
      updateCartItemQuantity,
      removeCartItem,
      clearCart,
      getTotalPrice,
      getTotalItems,
      completedOrders,
      lastCompletedOrder,
      addOrder,
      clearAllOrders,
      getAllOrdersTotalPrice,
      getAllOrdersTotalItems,
      editingCartItem,
      setEditingCartItem,
      generateOrderNumber,
    }),
    [
      selectedCategory,
      tableInfo,
      orderingCount,
      cartItems,
      completedOrders,
      lastCompletedOrder,
      editingCartItem,
    ]
  );

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
}

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used within OrderProvider');
  return ctx;
}
