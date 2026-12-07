// Typed API client facade. Mirrors /api/v1 routes (doc 11.1) but reads mock data for the prototype.
import { ingredients, products } from "./mockData";
export const lowestPrice = (p) =>
  Math.min(...p.variants.map((v) => v.priceKes));
export const totalStock = (p) => p.variants.reduce((n, v) => n + v.stock, 0);
export const api = {
  listProducts(f = {}) {
    const q = f.q?.trim().toLowerCase();
    let out = products.filter(
      (p) =>
        (!q ||
          [p.name, p.brand, p.category, ...p.tags].some((t) =>
            t.toLowerCase().includes(q),
          )) &&
        (!f.category || p.category === f.category) &&
        (!f.brand || p.brand === f.brand) &&
        (!f.maxPrice || lowestPrice(p) <= f.maxPrice) &&
        (!f.inStock || totalStock(p) > 0) &&
        (!f.tag || p.tags.includes(f.tag)),
    );
    if (f.sort === "price")
      out = [...out].sort((a, b) => lowestPrice(a) - lowestPrice(b));
    return out;
  },
  getProduct: (slug) => products.find((p) => p.slug === slug),
  findVariant(sku) {
    for (const p of products) {
      const v = p.variants.find((v) => v.sku === sku);
      if (v) return { product: p, variant: v };
    }
  },
  listIngredients: () => ingredients,
  getIngredient: (id) => ingredients.find((i) => i.id === id),
  brands: () => [...new Set(products.map((p) => p.brand))],
  // Rule-based, explainable matching (FR-037, FR-038). Only explicit tags are used (FR-043).
  recommend(tag) {
    return products
      .filter((p) => p.tags.includes(tag))
      .map((p) => ({
        product: p,
        reason: `Matches the ${tag} preference you selected.`,
      }));
  },
};
