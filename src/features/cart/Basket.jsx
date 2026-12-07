import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { kes, quote } from "../../services/pricing";
import { useStore } from "../../store/StoreContext";
import { EmptyState } from "../../components/ui";
export default function Basket() {
  const { cart, setQty } = useStore();
  if (!cart.length)
    return (
      <>
        <h1>Basket</h1>
        <EmptyState
          text="Your basket is empty."
          action={<Link to="/shop">Continue shopping</Link>}
        />
      </>
    );
  const q = quote(cart, "pickup", "");
  return (
    <>
      <h1>Basket</h1>
      {cart.map((l) => {
        const f = api.findVariant(l.sku);
        if (!f) return null;
        return (
          <div className="card row" key={l.sku} style={{ marginBottom: 8 }}>
            <div style={{ flex: 1 }}>
              <strong>{f.product.name}</strong>{" "}
              <span className="muted">{f.variant.label}</span>
              <br />
              {kes(f.variant.priceKes)}
            </div>
            <label className="sr-label" htmlFor={`q-${l.sku}`}>
              Qty
            </label>
            <input
              id={`q-${l.sku}`}
              type="number"
              min={1}
              max={f.variant.stock}
              value={l.qty}
              style={{ width: 80 }}
              onChange={(e) =>
                setQty(l.sku, Math.min(Number(e.target.value), f.variant.stock))
              }
            />
            <button className="btn small" onClick={() => setQty(l.sku, 0)}>
              Remove
            </button>
          </div>
        );
      })}
      <p>
        Subtotal: <strong>{kes(q.subtotal)}</strong>. Delivery is calculated at
        checkout.
      </p>
      <Link className="btn primary" to="/checkout">
        Go to checkout
      </Link>
    </>
  );
}
