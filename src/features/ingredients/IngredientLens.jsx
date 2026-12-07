import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../../services/api";
import { EduNotice } from "../../components/ui";
export default function IngredientLens() {
  const [sp] = useSearchParams();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(sp.get("id") ?? "");
  const [reported, setReported] = useState(false);
  const list = api
    .listIngredients()
    .filter((i) =>
      `${i.inci} ${i.common}`.toLowerCase().includes(q.toLowerCase()),
    );
  const cur = api.getIngredient(sel);
  return (
    <>
      <h1>Ingredient Lens</h1>
      <EduNotice />
      <label htmlFor="iq">Search ingredients</label>
      <input id="iq" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="row" style={{ marginTop: 16, alignItems: "flex-start" }}>
        <ul style={{ flex: "1 1 220px" }}>
          {list.map((i) => (
            <li key={i.id}>
              <button
                className="btn small"
                onClick={() => {
                  setSel(i.id);
                  setReported(false);
                }}
              >
                {i.inci}
              </button>
            </li>
          ))}
        </ul>
        <section
          className="card"
          style={{ flex: "2 1 300px" }}
          aria-live="polite"
        >
          {cur ? (
            <>
              <h2>{cur.inci}</h2>
              <p className="muted">Common name: {cur.common}</p>
              <p>{cur.explanation}</p>
              <p className="muted">
                Source: {cur.source}. Last reviewed {cur.reviewed}.
              </p>
              <p>
                Found in:{" "}
                {api
                  .listProducts()
                  .filter((p) => p.ingredients.includes(cur.id))
                  .map((p) => (
                    <span key={p.id}>
                      <Link to={`/product/${p.slug}`}>{p.name}</Link>{" "}
                    </span>
                  ))}
              </p>
              <button className="btn small" onClick={() => setReported(true)}>
                Report incorrect entry
              </button>
              {reported && (
                <p role="status" className="ok">
                  Report recorded for a content reviewer (prototype).
                </p>
              )}
            </>
          ) : (
            <p>
              {q && !list.length
                ? "Ingredient not found. It may not be in our dictionary yet."
                : "Select an ingredient to read its explanation."}
            </p>
          )}
        </section>
      </div>
    </>
  );
}
