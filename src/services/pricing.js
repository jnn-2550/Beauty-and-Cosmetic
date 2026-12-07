import { api } from "./api";
export const DELIVERY_ZONES = {
  "Kisii Town": 200,
  Nairobi: 350,
  "Other counties": 500,
};
export const kes = (n) => `KES ${n.toLocaleString("en-KE")}`;
export function quote(lines, fulfilment, zone) {
  const subtotal = lines.reduce(
    (s, l) => s + (api.findVariant(l.sku)?.variant.priceKes ?? 0) * l.qty,
    0,
  );
  const delivery =
    fulfilment === "delivery" && lines.length ? (DELIVERY_ZONES[zone] ?? 0) : 0;
  const discount = 0;
  return {
    subtotal,
    delivery,
    discount,
    total: subtotal + delivery - discount,
  };
}
