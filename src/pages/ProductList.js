
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function ProductList() {
  const products = useSelector(state => state.products);

  return (
    <table border="1" cellPadding="8" style={{ marginTop: 20 }}>
      <thead>
        <tr>
          <th>Product Name</th>
          <th>Category</th>
          <th>Total Cost</th>
          <th>No. of Materials</th>
        </tr>
      </thead>
      <tbody>
        {products.map(p => (
          <tr key={p.id}>
            <td><Link to={`/edit/${p.id}`}>{p.name}</Link></td>
            <td>{p.category}</td>
            <td>₹ {p.totalCost.toFixed(2)}</td>
            <td>{p.materials.length}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
