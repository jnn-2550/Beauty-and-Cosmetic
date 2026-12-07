import { Link } from "react-router-dom";
import { kes } from "../../services/pricing";
import { useStore } from "../../store/StoreContext";
import { EmptyState } from "../../components/ui";
export default function Orders() {
  const { orders, patchOrder } = useStore();
  if (!orders.length)
    return (
      <>
        <h1>Orders</h1>
        <EmptyState
          text="No orders yet."
          action={<Link to="/shop">Start shopping</Link>}
        />
      </>
    );
  return (
    <>
      <h1>Orders</h1>
      {orders.map((o) => (
        <section className="card" key={o.id} style={{ marginBottom: 16 }}>
          <h2 style={{ margin: 0 }}>
            {o.number}{" "}
            <span className="badge">{o.status.replace("_", " ")}</span>
          </h2>
          <p>{o.lines.map((l) => `${l.qty} x ${l.title}`).join(", ")}</p>
          <p>
            Total {kes(o.total)} ({o.fulfilment})
          </p>
          <ul className="timeline">
            {o.timeline.map((t, i) => (
              <li key={i}>
                {t.text} <span className="muted">{t.at}</span>
              </li>
            ))}
          </ul>
          {o.status === "PAID" && (
            <button
              className="btn small"
              onClick={() =>
                patchOrder(o.id, (x) => ({
                  ...x,
                  status: "PROCESSING",
                  timeline: [
                    ...x.timeline,
                    {
                      at: new Date().toLocaleString("en-KE"),
                      text: "Store is preparing your order.",
                    },
                  ],
                }))
              }
            >
              Staff demo: mark processing
            </button>
          )}
        </section>
      ))}
    </>
  );
}
