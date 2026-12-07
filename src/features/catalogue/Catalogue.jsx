import { useSearchParams } from "react-router-dom";
import { api } from "../../services/api";
import { categories } from "../../services/mockData";
import { EmptyState, ProductCard } from "../../components/ui";
export default function Catalogue() {
  const [sp, setSp] = useSearchParams();
  const f = {
    q: sp.get("q") ?? "",
    category: sp.get("category") ?? "",
    brand: sp.get("brand") ?? "",
    sort: sp.get("sort") ?? "relevance",
    inStock: sp.get("inStock") === "1",
    maxPrice: Number(sp.get("max")) || undefined,
    tag: sp.get("tag") ?? "",
  };
  const set = (k, v) => {
    const n = new URLSearchParams(sp);
    v ? n.set(k, v) : n.delete(k);
    setSp(n);
  };
  const results = api.listProducts(f);
  return (
    <>
      <h1>Shop</h1>
      <form
        className="filters"
        role="search"
        onSubmit={(e) => e.preventDefault()}
      >
        <div>
          <label htmlFor="q">Search</label>
          <input
            id="q"
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
            placeholder="Product, brand or category"
          />
        </div>
        <div>
          <label htmlFor="cat">Category</label>
          <select
            id="cat"
            value={f.category}
            onChange={(e) => set("category", e.target.value)}
          >
            <option value="">All</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="brand">Brand</label>
          <select
            id="brand"
            value={f.brand}
            onChange={(e) => set("brand", e.target.value)}
          >
            <option value="">All</option>
            {api.brands().map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tag">Preference</label>
          <select
            id="tag"
            value={f.tag}
            onChange={(e) => set("tag", e.target.value)}
          >
            <option value="">Any</option>
            <option value="fragrance-free">Fragrance-free</option>
            <option value="scented">Scented</option>
          </select>
        </div>
        <div>
          <label htmlFor="max">Max price (KES)</label>
          <input
            id="max"
            type="number"
            min={0}
            value={sp.get("max") ?? ""}
            onChange={(e) => set("max", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="sort">Sort</label>
          <select
            id="sort"
            value={f.sort}
            onChange={(e) => set("sort", e.target.value)}
          >
            <option value="relevance">Relevance</option>
            <option value="price">Price, low to high</option>
          </select>
        </div>
        <label className="row">
          <input
            type="checkbox"
            checked={!!f.inStock}
            onChange={(e) => set("inStock", e.target.checked ? "1" : "")}
          />{" "}
          In stock only
        </label>
        <button type="button" className="btn small" onClick={() => setSp({})}>
          Clear all
        </button>
      </form>
      <p className="muted" aria-live="polite">
        {results.length} product{results.length === 1 ? "" : "s"}
      </p>
      {f.tag && (
        <p className="notice">
          Showing matches for the {f.tag} preference you selected. You can clear
          it at any time.
        </p>
      )}
      {results.length ? (
        <div className="grid">
          {results.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      ) : (
        <EmptyState
          text="No products match these filters."
          action={
            <button className="btn" onClick={() => setSp({})}>
              Clear filters
            </button>
          }
        />
      )}
    </>
  );
}
