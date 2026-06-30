import ProductCard from "./ProductCard";
import { products } from "../data/products";

export default function ProductList({ onAdd }) {
  return (
    <div className="p-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={onAdd} />
      ))}
    </div>
  );
}
