import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../services/api";
import { kes } from "../../services/pricing";
import { useStore } from "../../store/StoreContext";
import { EduNotice, SourceBadge, StockLabel } from "../../components/ui";
export default function ProductDetail() {
  const { slug = "" } = useParams();
  const p = api.getProduct(slug);
  const { addToCart, toggleCompare, compare } = useStore();
  const [sku, setSku] = useState(p?.variants[0].sku ?? "");
  const [msg, setMsg] = useState("");
  if (!p) return <p>This product is not available.</p>;
  const v = p.variants.find((x) => x.sku === sku) ?? p.variants[0];
  return (
    <>
      <p className="muted">
        <Link to="/shop">Shop</Link> / {p.category} / {p.name}
      </p>
      <h1>{p.name}</h1>
      <p className="muted">{p.brand}</p>
      <div className="row">
        <SourceBadge source={p.source} />
        <span className="muted">
          {p.reviewed
            ? `Last reviewed ${p.reviewed}`
            : "Review date not provided"}
        </span>
      </div>
      <p>{p.description}</p>
      <div className="card">
        <label htmlFor="variant">Size</label>
        <select
          id="variant"
          value={v.sku}
          onChange={(e) => setSku(e.target.value)}
        >
          {p.variants.map((x) => (
            <option key={x.sku} value={x.sku}>
              {x.label}
            </option>
          ))}
        </select>
        <p>
          <strong>{kes(v.priceKes)}</strong> <StockLabel stock={v.stock} />
        </p>
        <div className="row">
          <button
            className="btn primary"
            disabled={v.stock === 0}
            onClick={() => {
              addToCart(v.sku, v.stock);
              setMsg("Added to basket.");
            }}
          >
            Add to basket
          </button>
          <button className="btn" onClick={() => toggleCompare(p.slug)}>
            {compare.includes(p.slug) ? "Remove from compare" : "Compare"}
          </button>
        </div>
        <p role="status" className="ok">
          {msg}
        </p>
      </div>
      <h2>Ingredients</h2>
      {p.ingredients.length ? (
        <ol>
          {p.ingredients.map((id) => {
            const i = api.getIngredient(id);
            return (
              <li key={id}>
                <Link to={`/ingredients?id=${id}`}>{i?.inci ?? id}</Link>
              </li>
            );
          })}
        </ol>
      ) : (
        <p>Ingredient list not provided for this product.</p>
      )}
      <EduNotice />
      <button
        className="btn small"
        onClick={() =>
          setMsg("Thanks. Your correction report was recorded (prototype).")
        }
      >
        Report incorrect information
      </button>
    </>
  );
}
