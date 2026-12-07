import { Link } from "react-router-dom";
import { categories } from "../../services/mockData";
import { api } from "../../services/api";
import { ProductCard } from "../../components/ui";
export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>
          Understand what you choose. Build a routine that works for your life.
        </h1>
        <p>
          Read declared ingredients in plain language, compare options, and buy
          with clear stock, payment and delivery status.
        </p>
        <div className="row">
          <Link className="btn primary" to="/shop">
            Explore products
          </Link>
          <Link className="btn" to="/routines">
            Open Routine Studio
          </Link>
        </div>
      </section>
      <h2>Shop by category</h2>
      <div className="row">
        {categories.map((c) => (
          <Link key={c} className="btn" to={`/shop?category=${c}`}>
            {c}
          </Link>
        ))}
      </div>
      <h2>Ingredient Lens</h2>
      <p>
        Look up what an ingredient is commonly used for, with its source and
        review date. <Link to="/ingredients">Browse ingredients</Link>
      </p>
      <h2>New in the catalogue</h2>
      <div className="grid">
        {api
          .listProducts()
          .slice(0, 3)
          .map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
      </div>
    </>
  );
}
