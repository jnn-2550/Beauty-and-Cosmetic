import { useState } from "react";
import { api } from "../../services/api";
import { products } from "../../services/mockData";
import { useLocalStorage } from "../../hooks/useLocalStorage";
const uid = () => Math.random().toString(36).slice(2, 8);
export default function RoutineStudio() {
  const [routines, setRoutines] = useLocalStorage("bc.routines", []);
  const [name, setName] = useState("");
  const [custom, setCustom] = useState({});
  const patch = (id, fn) =>
    setRoutines((rs) => rs.map((r) => (r.id === id ? fn(r) : r)));
  const move = (r, i, d) =>
    patch(r.id, (x) => {
      const s = [...x.steps];
      const j = i + d;
      if (j < 0 || j >= s.length) return x;
      [s[i], s[j]] = [s[j], s[i]];
      return { ...x, steps: s };
    });
  const label = (s) =>
    s.productSlug ? api.getProduct(s.productSlug)?.name : s.customName;
  return (
    <>
      <h1>Routine Studio</h1>
      <p>
        Organise products you already own or items from the catalogue. No
        purchase is needed.
      </p>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          setRoutines((r) => [
            ...r,
            { id: uid(), name: name.trim(), paused: false, steps: [] },
          ]);
          setName("");
        }}
      >
        <div>
          <label htmlFor="rn">Routine name</label>
          <input
            id="rn"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <button className="btn primary" style={{ alignSelf: "flex-end" }}>
          Create routine
        </button>
      </form>
      {!routines.length && (
        <p className="card" role="status">
          No routines yet. Name one above to get started.
        </p>
      )}
      {routines.map((r) => (
        <section
          key={r.id}
          className="card"
          style={{ marginTop: 16, opacity: r.paused ? 0.7 : 1 }}
        >
          <div className="row">
            <h2 style={{ margin: 0 }}>
              {r.name}
              {r.paused && " (paused)"}
            </h2>
            <button
              className="btn small"
              onClick={() => patch(r.id, (x) => ({ ...x, paused: !x.paused }))}
            >
              {r.paused ? "Resume" : "Pause"}
            </button>
            <button
              className="btn small"
              onClick={() =>
                setRoutines((rs) => rs.filter((x) => x.id !== r.id))
              }
            >
              Delete
            </button>
          </div>
          <ol>
            {r.steps.map((s, i) => (
              <li key={s.id}>
                {label(s)}{" "}
                <input
                  aria-label={`Cadence for ${label(s)}`}
                  value={s.cadence}
                  placeholder="e.g. every morning"
                  onChange={(e) =>
                    patch(r.id, (x) => ({
                      ...x,
                      steps: x.steps.map((t) =>
                        t.id === s.id ? { ...t, cadence: e.target.value } : t,
                      ),
                    }))
                  }
                />
                <button
                  className="btn small"
                  aria-label="Move step up"
                  onClick={() => move(r, i, -1)}
                >
                  Up
                </button>
                <button
                  className="btn small"
                  aria-label="Move step down"
                  onClick={() => move(r, i, 1)}
                >
                  Down
                </button>
                <button
                  className="btn small"
                  onClick={() =>
                    patch(r.id, (x) => ({
                      ...x,
                      steps: x.steps.filter((t) => t.id !== s.id),
                    }))
                  }
                >
                  Remove
                </button>
              </li>
            ))}
          </ol>
          <div className="row">
            <select
              aria-label="Add catalogue product"
              value=""
              onChange={(e) =>
                e.target.value &&
                patch(r.id, (x) => ({
                  ...x,
                  steps: [
                    ...x.steps,
                    { id: uid(), productSlug: e.target.value, cadence: "" },
                  ],
                }))
              }
            >
              <option value="">Add catalogue product</option>
              {products.map((p) => (
                <option key={p.id} value={p.slug}>
                  {p.name}
                </option>
              ))}
            </select>
            <input
              aria-label="Product you already own"
              placeholder="Product I already own"
              value={custom[r.id] ?? ""}
              onChange={(e) => setCustom({ ...custom, [r.id]: e.target.value })}
            />
            <button
              className="btn small"
              onClick={() => {
                const n = (custom[r.id] ?? "").trim();
                if (!n) return;
                patch(r.id, (x) => ({
                  ...x,
                  steps: [
                    ...x.steps,
                    { id: uid(), customName: n, cadence: "" },
                  ],
                }));
                setCustom({ ...custom, [r.id]: "" });
              }}
            >
              Add my product
            </button>
          </div>
        </section>
      ))}
      <p className="notice">
        Reminders are optional and off by default. They need your separate
        consent (planned for the backend, FR-034).
      </p>
    </>
  );
}
