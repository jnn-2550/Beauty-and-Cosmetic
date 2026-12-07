import { products } from "../../services/mockData";
import { totalStock } from "../../services/api";
// Prototype view of the staff workspace (FR-066/067). Real access control is enforced server-side.
export default function Admin() {
  return (
    <>
      <h1>Staff workspace</h1>
      <p className="notice">
        Demo screen. Each page and API will check the staff role on the server,
        and privileged actions will be audited (FR-068).
      </p>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Source status</th>
              <th scope="col">Publication</th>
              <th scope="col">Stock</th>
              <th scope="col">Completeness</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const gaps = [
                !p.ingredients.length && "ingredients",
                !p.reviewed && "review date",
              ].filter(Boolean);
              return (
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.source}</td>
                  <td>Published</td>
                  <td>{totalStock(p)}</td>
                  <td className={gaps.length ? "error" : "ok"}>
                    {gaps.length ? `Missing: ${gaps.join(", ")}` : "Complete"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
