import { Link } from "react-router-dom";
import { api } from "../../services/api";
import { kes } from "../../services/pricing";
import { useStore } from "../../store/StoreContext";
import { EmptyState, SourceBadge } from "../../components/ui";
export default function Compare() {
  const { compare, toggleCompare } = useStore();
  const items = compare.map(api.getProduct).filter((p) => !!p);
  if (!items.length)
    return (
      <>
        <h1>Compare</h1>
        <EmptyState
          text="Choose up to 3 products to compare."
          action={<Link to="/shop">Go to shop</Link>}
        />
      </>
    );
  const NP = "Not provided";
  const rows = [
    ["Brand", (p) => p.brand],
    ["Size", (p) => (p.variants[0].sizeMl ? `${p.variants[0].sizeMl} ml` : NP)],
    ["Price", (p) => kes(p.variants[0].priceKes)],
    [
      "Unit price",
      (p) =>
        p.variants[0].sizeMl
          ? `${kes(Math.round((p.variants[0].priceKes / p.variants[0].sizeMl) * 100))} per 100 ml`
          : NP,
    ], // only when comparable
    [
      "Availability",
      (p) =>
        p.variants.some((v) => v.stock > 0) ? "In stock" : "Out of stock",
    ],
    ["Preference tags", (p) => p.tags.join(", ") || NP],
    [
      "Ingredients",
      (p) =>
        p.ingredients.length
          ? p.ingredients.map((i) => api.getIngredient(i)?.inci).join(", ")
          : NP,
    ],
    ["Source", (p) => <SourceBadge source={p.source} />],
  ];
  return (
    <>
      <h1>Compare</h1>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Fact</th>
              {items.map((p) => (
                <th scope="col" key={p.id}>
                  {p.name}{" "}
                  <button
                    className="btn small"
                    onClick={() => toggleCompare(p.slug)}
                  >
                    Remove
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([l, f]) => (
              <tr key={l}>
                <th scope="row">{l}</th>
                {items.map((p) => (
                  <td key={p.id}>{f(p)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
