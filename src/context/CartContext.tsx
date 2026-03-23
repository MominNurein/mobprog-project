// CartContext.tsx - Cart state management using React Context API

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../data/products';

// Define the shape of a cart item (product + quantity)
export interface CartItem {
  product: Product;
  quantity: number;
}

// Define the shape of an Order
export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
}

// Define the context value shape
interface CartContextType {
  cartItems: CartItem[];
  orders: Order[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  decreaseQuantity: (productId: string) => void;
  getCartTotal: () => number;
  getCartCount: () => number;
  clearCart: () => void;
  placeOrder: (shippingDetails: any) => void;
}

// Create the context with a default undefined value
const CartContext = createContext<CartContextType | undefined>(undefined);

// CartProvider component wraps the app and provides cart state
export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Add a product to the cart (increment quantity if already exists)
  const addToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.product.id === product.id
      );
      if (existingItem) {
        // Product already in cart — increase quantity
        return prevItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      // New product — add to cart with quantity 1
      return [...prevItems, { product, quantity: 1 }];
    });
  };

  const decreaseQuantity = (productId: string) => {
    setCartItems((prevItems) => {
      const item = prevItems.find((i) => i.product.id === productId);
      if (item && item.quantity > 1) {
        return prevItems.map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i
        );
      } else {
        return prevItems.filter((i) => i.product.id !== productId);
      }
    });
  };

  // Remove a product from the cart entirely
  const removeFromCart = (productId: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    );
  };

  // Calculate the total price of all items in the cart
  const getCartTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  };

  // Get total number of items in the cart
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  // Clear all items from the cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Place an order and save it to the orders array
  const placeOrder = (shippingDetails: any) => {
    if (cartItems.length === 0) return;
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
      items: [...cartItems],
      total: getCartTotal(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        orders,
        addToCart,
        removeFromCart,
        decreaseQuantity,
        getCartTotal,
        getCartCount,
        clearCart,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// Custom hook for easy access to the cart context
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
