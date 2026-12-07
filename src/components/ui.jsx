import { Link } from "react-router-dom";
import { lowestPrice, totalStock } from "../services/api";
import { kes } from "../services/pricing";
import { useStore } from "../store/StoreContext";
const LABEL = {
  verified: "Verified source",
  supplier: "Supplier-provided",
  unknown: "Source not provided",
};
// Label text accompanies colour so status never relies on colour alone (NFR-026).
export const SourceBadge = ({ source }) => (
  <span className={`badge b-${source}`}>{LABEL[source]}</span>
);
export const EduNotice = () => (
  <p className="notice" role="note">
    Ingredient information is educational. It is not medical advice or a
    guarantee of safety for any individual.
  </p>
);
export function StockLabel({ stock }) {
  return stock === 0 ? (
    <span className="error">Out of stock</span>
  ) : (
    <span className="ok">
      {stock <= 5 ? `Low stock (${stock} left)` : "In stock"}
    </span>
  );
}
export function ProductCard({ p }) {
  const { compare, toggleCompare } = useStore();
  const on = compare.includes(p.slug);
  return (
    <article className="card">
      <div
        className="thumb"
        role="img"
        aria-label={`${p.name} product image placeholder`}
      />
      <p className="muted">{p.brand}</p>
      <h3>
        <Link to={`/product/${p.slug}`}>{p.name}</Link>
      </h3>
      <p>From {kes(lowestPrice(p))}</p>
      <p>
        <StockLabel stock={totalStock(p)} />
      </p>
      <button
        className="btn small"
        aria-pressed={on}
        onClick={() => toggleCompare(p.slug)}
      >
        {on ? "Remove from compare" : "Compare"}
      </button>
    </article>
  );
}
export const EmptyState = ({ text, action }) => (
  <div className="card" role="status">
    <p>{text}</p>
    {action}
  </div>
);
