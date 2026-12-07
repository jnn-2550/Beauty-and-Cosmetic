import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { DELIVERY_ZONES, kes, quote } from "../../services/pricing";
import { useStore } from "../../store/StoreContext";
const now = () => new Date().toLocaleString("en-KE");
export default function Checkout() {
  const { cart, clearCart, saveOrder, patchOrder, orders } = useStore();
  const [method, setMethod] = useState("pickup");
  const [zone, setZone] = useState("Kisii Town");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [err, setErr] = useState("");
  const [orderId, setOrderId] = useState("");
  const order = orders.find((o) => o.id === orderId);
  const q = quote(cart, method, zone);
  const place = () => {
    if (!/^(\+254|0)[17]\d{8}$/.test(phone.replace(/\s/g, "")))
      return setErr(
        "Enter a valid Kenyan phone number, for example 0712 345 678.",
      );
    if (method === "delivery" && !address.trim())
      return setErr("Enter a delivery address.");
    setErr("");
    const o = {
      id: crypto.randomUUID(),
      number: `BC-${Date.now().toString().slice(-6)}`,
      fulfilment: method,
      status: "PENDING_PAYMENT",
      ...q,
      lines: cart.map((l) => {
        const f = api.findVariant(l.sku);
        return {
          sku: l.sku,
          title: `${f.product.name} ${f.variant.label}`,
          qty: l.qty,
          unitKes: f.variant.priceKes,
        };
      }),
      timeline: [
        { at: now(), text: "Order created. Waiting for payment confirmation." },
      ],
    };
    saveOrder(o);
    setOrderId(o.id);
    clearCart();
  };
  // PROTOTYPE ONLY: stands in for the verified Daraja callback (FR-051). The real status comes from the server.
  const simulate = (ok) =>
    patchOrder(orderId, (o) => ({
      ...o,
      status: ok ? "PAID" : "PAYMENT_FAILED",
      timeline: [
        ...o.timeline,
        {
          at: now(),
          text: ok
            ? "Payment confirmed."
            : "Payment was cancelled or failed. You can try again.",
        },
      ],
    }));
  if (order)
    return (
      <>
        <h1>Order {order.number}</h1>
        {order.status === "PENDING_PAYMENT" && (
          <>
            <p role="status">
              Check your phone and follow the M-PESA prompt. Do not enter your
              PIN on this website.
            </p>
            <div className="notice">
              <strong>Prototype controls</strong>
              <div className="row">
                <button className="btn small" onClick={() => simulate(true)}>
                  Simulate: customer confirms
                </button>
                <button className="btn small" onClick={() => simulate(false)}>
                  Simulate: customer cancels
                </button>
              </div>
            </div>
          </>
        )}
        {order.status === "PAID" && (
          <p className="ok" role="status">
            Payment confirmed.
          </p>
        )}
        {order.status === "PAYMENT_FAILED" && (
          <p className="error" role="alert">
            Payment did not complete. Your order was not paid.
          </p>
        )}
        <p>
          Total {kes(order.total)}.{" "}
          <Link to="/orders">View order tracking</Link>
        </p>
      </>
    );
  if (!cart.length)
    return (
      <>
        <h1>Checkout</h1>
        <p>
          Your basket is empty. <Link to="/shop">Continue shopping</Link>
        </p>
      </>
    );
  return (
    <>
      <h1>Checkout</h1>
      <fieldset>
        <legend>How would you like to receive it?</legend>
        <label className="row">
          <input
            type="radio"
            checked={method === "pickup"}
            onChange={() => setMethod("pickup")}
          />{" "}
          Pickup
        </label>
        <label className="row">
          <input
            type="radio"
            checked={method === "delivery"}
            onChange={() => setMethod("delivery")}
          />{" "}
          Delivery
        </label>
      </fieldset>
      <label htmlFor="ph">M-PESA phone number</label>
      <input
        id="ph"
        inputMode="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      {method === "delivery" && (
        <>
          <label htmlFor="zn">Delivery zone</label>
          <select
            id="zn"
            value={zone}
            onChange={(e) => setZone(e.target.value)}
          >
            {Object.keys(DELIVERY_ZONES).map((z) => (
              <option key={z}>{z}</option>
            ))}
          </select>
          <label htmlFor="ad">Address</label>
          <textarea
            id="ad"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </>
      )}
      {err && (
        <p className="error" role="alert">
          {err}
        </p>
      )}
      <h2>Summary</h2>
      <p>
        Items: {kes(q.subtotal)}
        <br />
        Delivery: {kes(q.delivery)}
        <br />
        Discount: {kes(q.discount)}
        <br />
        <strong>Total: {kes(q.total)}</strong>
      </p>
      <p className="muted">
        We collect only what this fulfilment method needs. Final amounts are
        confirmed by the server.
      </p>
      <button className="btn primary" onClick={place}>
        Pay with M-PESA
      </button>
    </>
  );
}
