'use client';

import * as React from 'react';
import type { CartItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (productId: string, quantity: number, variant?: string) => void;
  removeFromCart: (productId: string, variant?: string) => void;
  updateCartItemQuantity: (productId: string, quantity: number, variant?: string) => void;
  getCartQuantity: () => number;
  clearCart: () => void;
}

const CartContext = React.createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = React.useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();
  const [cartItems, setCartItems] = React.useState<CartItem[]>([]);
  const [isInitialLoad, setIsInitialLoad] = React.useState(true);

  React.useEffect(() => {
    try {
      const localData = localStorage.getItem('cartItems');
      if (localData) {
        setCartItems(JSON.parse(localData));
      }
    } catch (error) {
      console.error("Failed to parse cart items from localStorage", error);
      setCartItems([]);
    }
    setIsInitialLoad(false);
  }, []);

  React.useEffect(() => {
    if (!isInitialLoad) {
      try {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
      } catch (error) {
        console.error("Failed to save cart items to localStorage", error);
      }
    }
  }, [cartItems, isInitialLoad]);

  const addToCart = React.useCallback((productId: string, quantity: number, variant?: string) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => 
        item.productId === productId && item.variant === variant
      );
      if (existingItem) {
        return prevItems.map(item =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { productId, quantity, variant }];
    });
  }, []);

  const removeFromCart = React.useCallback((productId: string, variant?: string) => {
    setCartItems(prevItems =>
      prevItems.filter(item => !(item.productId === productId && item.variant === variant))
    );
     toast({
      title: 'Item removed',
      description: `The item has been removed from your cart.`,
    });
  }, [toast]);

  const updateCartItemQuantity = React.useCallback((productId: string, quantity: number, variant?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, variant);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.productId === productId && item.variant === variant 
          ? { ...item, quantity } 
          : item
      )
    );
  }, [removeFromCart]);

  const getCartQuantity = React.useCallback(() => {
    // This now returns the number of unique items, not the total quantity.
    return cartItems.length;
  }, [cartItems.length]);

  const clearCart = React.useCallback(() => {
    setCartItems([]);
  }, []);

  const value = React.useMemo(() => ({
    cartItems,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    getCartQuantity,
    clearCart,
  }), [cartItems, addToCart, removeFromCart, updateCartItemQuantity, getCartQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
