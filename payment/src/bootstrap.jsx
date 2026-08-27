import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/payment.css";
import { useCartStore } from "host/cartStore";

// Only used when the payment MFE runs standalone on :3003.
// When consumed by the host, the host renders <PaymentApp/> directly.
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
  <div style={{ padding: 28, maxWidth: 860, margin: "0 auto" }}>
    <App />
  </div>
);
