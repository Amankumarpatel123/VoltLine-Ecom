import ProductList from "./components/ProductList";
import "./styles/product.css";
// Resolves to the host's shared store when federated, or the local fallback
// when running standalone (handled by webpack alias).
import { useCartStore } from "host/cartStore";

export default function App() {
  const addItem = useCartStore((s) => s.addItem);

  return <ProductList onAdd={addItem} />;
}
