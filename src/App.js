
import { Routes, Route, Link } from "react-router-dom";
import ProductList from "./pages/ProductList";
import ProductForm from "./pages/ProductForm";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Manufacturing Inventory System</h2>
      <nav>
        <Link to="/">Products</Link> | <Link to="/add">Add Product</Link>
      </nav>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/add" element={<ProductForm />} />
        <Route path="/edit/:id" element={<ProductForm />} />
      </Routes>
    </div>
  );
}
