import { NavLink, Outlet } from "react-router-dom";
import { useStore } from "../store/StoreContext";
const links = [
  ["/shop", "Shop"],
  ["/ingredients", "Ingredient Lens"],
  ["/routines", "Routine Studio"],
  ["/compare", "Compare"],
  ["/orders", "Orders"],
  ["/admin", "Staff"],
];
export default function Layout() {
  const { cart, compare } = useStore();
  return (
    <>
      <div className="strip">
        Pay with M-PESA through the official phone prompt. We never ask for your
        PIN.
      </div>
      <header className="header">
        <div className="wrap">
          <NavLink to="/" className="brand">
            Beauty &amp; Cosmetic
          </NavLink>
          <nav className="nav" aria-label="Primary">
            {links.map(([to, t]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                {t}
                {to === "/compare" && compare.length
                  ? ` (${compare.length})`
                  : ""}
              </NavLink>
            ))}
          </nav>
          <NavLink to="/cart" className="btn small">
            Basket ({cart.reduce((n, l) => n + l.qty, 0)})
          </NavLink>
        </div>
      </header>
      <main className="wrap">
        <Outlet />
      </main>
      <footer className="wrap muted">
        Prototype with fictitious data. Delivery, returns, privacy and contact
        pages are planned (FR-072).
      </footer>
    </>
  );
}
