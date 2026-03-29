import { createContext, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  const value = {
    cartItems,
    setCartItems,

    // сюда потом добавят логику
    addToCart: () => {},
    removeFromCart: () => {},
    increaseQty: () => {},
    decreaseQty: () => {},
    clearCart: () => {},
    getTotalPrice: () => 0,
    getTotalCount: () => 0,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}