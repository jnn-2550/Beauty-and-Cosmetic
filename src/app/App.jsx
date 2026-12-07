import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Home from "../features/catalogue/Home";
import Catalogue from "../features/catalogue/Catalogue";
import ProductDetail from "../features/catalogue/ProductDetail";
import IngredientLens from "../features/ingredients/IngredientLens";
import RoutineStudio from "../features/routine/RoutineStudio";
import Compare from "../features/compare/Compare";
import Basket from "../features/cart/Basket";
import Checkout from "../features/cart/Checkout";
import Orders from "../features/orders/Orders";
import Admin from "../features/admin/Admin";
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Catalogue />} />
        <Route path="product/:slug" element={<ProductDetail />} />
        <Route path="ingredients" element={<IngredientLens />} />
        <Route path="routines" element={<RoutineStudio />} />
        <Route path="compare" element={<Compare />} />
        <Route path="cart" element={<Basket />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders" element={<Orders />} />
        <Route path="admin" element={<Admin />} />
        <Route path="*" element={<p>Page not found.</p>} />
      </Route>
    </Routes>
  );
}
