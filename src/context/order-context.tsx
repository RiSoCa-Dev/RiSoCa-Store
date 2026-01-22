'use client';

import * as React from 'react';
import type { Order } from '@/lib/types';

interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'userId' | 'expiresAt'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

const OrderContext = React.createContext<OrderContextType | undefined>(undefined);

export const useOrders = () => {
  const context = React.useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [isInitialLoad, setIsInitialLoad] = React.useState(true);

  React.useEffect(() => {
    try {
      const localData = localStorage.getItem('orders');
      if (localData) {
        setOrders(JSON.parse(localData));
      }
    } catch (error) {
      console.error("Failed to parse orders from localStorage", error);
      setOrders([]);
    }
    setIsInitialLoad(false);
  }, []);

  React.useEffect(() => {
    if (!isInitialLoad) {
      try {
        localStorage.setItem('orders', JSON.stringify(orders));
      } catch (error) {
        console.error("Failed to save orders to localStorage", error);
      }
    }
  }, [orders, isInitialLoad]);

  const addOrder = React.useCallback((newOrderData: Omit<Order, 'userId' | 'expiresAt'>) => {
    const orderWithDefaults: Order = {
      ...newOrderData,
      userId: null, // For guest users
      expiresAt: Date.now() + 3600 * 1000, // Expires in 1 hour
    };
    
    // Add to the beginning of the list
    setOrders(prevOrders => [orderWithDefaults, ...prevOrders]);
  }, []);

  const updateOrderStatus = React.useCallback((orderId: string, status: Order['status']) => {
    setOrders(prevOrders =>
      prevOrders.map(order =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  }, []);

  const value = React.useMemo(() => ({
    orders,
    addOrder,
    updateOrderStatus,
  }), [orders, addOrder, updateOrderStatus]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}
