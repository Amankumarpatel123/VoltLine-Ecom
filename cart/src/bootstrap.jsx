import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/cart.css";
import { useCartStore } from "host/cartStore";

// Seed sample items so standalone (:3002) shows a populated cart for dev.
useCartStore.getState().addItem({
  id: "vlt-01",
  name: "Pulse Mechanical Keyboard",
  price: 149,
  accent: "#5b8cff",
});
useCartStore.getState().addItem({
  id: "vlt-03",
  name: "Circuit Desk Mat",
  price: 29,
  accent: "#2bd9b0",
});

const root = createRoot(document.getElementById("root"));
root.render(
  <div style={{ padding: 28, maxWidth: 420, margin: "0 auto" }}>
    <App />
  </div>
);
