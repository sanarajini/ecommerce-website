import { createContext, useContext, useEffect, useState } from "react";
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("shop-cart") || "[]"));
  useEffect(() => localStorage.setItem("shop-cart", JSON.stringify(cart)), [cart]);
  const add = product => setCart(old => {
    const found = old.find(item => item.id === product.id);
    return found ? old.map(item => item.id === product.id ? {...item, qty:item.qty+1} : item) : [...old, {...product, qty:1}];
  });
  const change = (id, amount) => setCart(old => old.map(item => item.id === id ? {...item, qty:item.qty+amount} : item).filter(item => item.qty > 0));
  const remove = id => setCart(old => old.filter(item => item.id !== id));
  return <CartContext.Provider value={{cart, add, change, remove}}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
