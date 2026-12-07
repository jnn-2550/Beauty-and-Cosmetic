import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
const Ctx = createContext(null);
export const useStore = () => {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
};
export function StoreProvider({ children }) {
  const [cart, setCart] = useLocalStorage("bc.cart", []);
  const [compare, setCompare] = useLocalStorage("bc.compare", []);
  const [orders, setOrders] = useLocalStorage("bc.orders", []);
  const value = {
    cart,
    compare,
    orders,
    addToCart: (sku, max) =>
      setCart((c) => {
        const l = c.find((x) => x.sku === sku);
        const qty = Math.min((l?.qty ?? 0) + 1, max);
        return l
          ? c.map((x) => (x.sku === sku ? { ...x, qty } : x))
          : [...c, { sku, qty }];
      }),
    setQty: (sku, qty) =>
      setCart((c) =>
        qty <= 0
          ? c.filter((x) => x.sku !== sku)
          : c.map((x) => (x.sku === sku ? { ...x, qty } : x)),
      ),
    clearCart: () => setCart([]),
    toggleCompare: (slug) =>
      setCompare((c) =>
        c.includes(slug)
          ? c.filter((s) => s !== slug)
          : c.length >= 3
            ? c
            : [...c, slug],
      ),
    saveOrder: (o) => setOrders((os) => [o, ...os]),
    patchOrder: (id, fn) =>
      setOrders((os) => os.map((o) => (o.id === id ? fn(o) : o))),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
