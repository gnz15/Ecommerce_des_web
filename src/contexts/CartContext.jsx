import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const agregarProducto = (producto) => {
    setCart((prev) => [...prev, producto]);
  };

  const eliminarProducto = (id) => {
    setCart((prev) =>
      prev.filter((producto) => producto.id !== id)
    );
  };

  const vaciarCarrito = () => {
    setCart([]);
  };

  const total = cart.reduce(
    (acc, p) => acc + p.price,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        agregarProducto,
        eliminarProducto,
        vaciarCarrito,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}