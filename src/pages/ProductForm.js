
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, updateProduct } from "../store/productSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function ProductForm() {
  const { id } = useParams();
  const products = useSelector(state => state.products);
  const existing = products.find(p => p.id === id);

  const [product, setProduct] = useState(
    existing || {
      id: Date.now().toString(),
      name: "",
      unit: "",
      category: "",
      expiry: "",
      materials: [],
      totalCost: 0
    }
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const addMaterial = () => {
    setProduct({
      ...product,
      materials: [
        ...product.materials,
        {
          id: Date.now(),
          name: "",
          unit: "",
          qty: 0,
          price: 0,
          total: 0,
          tax: 0,
          amount: 0
        }
      ]
    });
  };

  const updateMaterial = (index, field, value) => {
    const materials = [...product.materials];
    materials[index][field] = value;

    materials[index].total = materials[index].qty * materials[index].price;
    materials[index].tax = materials[index].total * 0.1;
    materials[index].amount = materials[index].total + materials[index].tax;

    const totalCost = materials.reduce((sum, m) => sum + m.amount, 0);
    setProduct({ ...product, materials, totalCost });
  };

  const saveProduct = () => {
    existing ? dispatch(updateProduct(product)) : dispatch(addProduct(product));
    navigate("/");
  };

  return (
    <div style={{ marginTop: 20 }}>
      <h3>{existing ? "Update Product" : "Add Product"}</h3>

      <input placeholder="Product Name"
        value={product.name}
        onChange={e => setProduct({ ...product, name: e.target.value })}
      />

      <select onChange={e => setProduct({ ...product, category: e.target.value })}>
        <option value="">Category</option>
        <option>Finished</option>
        <option>Semi Finished</option>
        <option>Subsidiary</option>
      </select>

      <br /><br />
      <button onClick={addMaterial}>Add Raw Material</button>

      {product.materials.map((m, i) => (
        <div key={m.id} style={{ marginTop: 10 }}>
          <input placeholder="Material Name"
            onChange={e => updateMaterial(i, "name", e.target.value)}
          />
          <input type="number" placeholder="Qty"
            onChange={e => updateMaterial(i, "qty", +e.target.value)}
          />
          <input type="number" placeholder="Price"
            onChange={e => updateMaterial(i, "price", +e.target.value)}
          />
          <span> Total: ₹ {m.amount.toFixed(2)}</span>
        </div>
      ))}

      <h4>Product Sub Total: ₹ {product.totalCost.toFixed(2)}</h4>
      <button onClick={saveProduct}>Save Product</button>
    </div>
  );
}
