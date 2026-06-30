import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/product.css";

// Only used when the product MFE runs standalone on :3001.
// When consumed by the host, the host renders <ProductApp/> directly.
const root = createRoot(document.getElementById("root"));
root.render(
  <div style={{ padding: 28, maxWidth: 1024, margin: "0 auto" }}>
    <App />
  </div>
);
