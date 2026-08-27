import { useState } from "react";
import {
  useCartStore,
  selectCount,
  selectSubtotal,
} from "host/cartStore";

const money = (amount) => "$" + amount.toFixed(2);

export default function Payment() {
  const [method, setMethod] = useState("card");
  const [name, setName] = useState("");
  const [approved, setApproved] = useState(false);
  const items = useCartStore((state) => state.items);
  const clear = useCartStore((state) => state.clear);
  const count = useCartStore(selectCount);
  const subtotal = useCartStore(selectSubtotal);

  const tax = subtotal * 0.08;
  const total = subtotal + tax;
  const canPay = count > 0 && name.trim().length > 1;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canPay) return;
    setApproved(true);
    clear();
  };

  if (approved) {
    return (
      <div className="pay-root">
        <div className="pay-approved">
          <span className="pay-mark">OK</span>
          <div>
            <p className="pay-kicker">Payment approved</p>
            <h2 className="pay-title">Order confirmed</h2>
            <p className="pay-copy">
              Receipt sent for {name.trim()}. Your shared cart was cleared from the host store.
            </p>
          </div>
          <button className="pay-secondary" onClick={() => setApproved(false)}>
            New payment
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="pay-root" onSubmit={handleSubmit}>
      <div className="pay-grid">
        <section className="pay-panel" aria-label="Payment method">
          <p className="pay-kicker">Secure checkout</p>
          <h2 className="pay-title">Payment</h2>
          <p className="pay-copy">
            Complete the order with the same cart state used by product and cart.
          </p>

          <div className="pay-methods" role="group" aria-label="Payment method">
            {["card", "upi"].map((option) => (
              <button
                className={`pay-method ${method === option ? "is-active" : ""}`}
                key={option}
                type="button"
                onClick={() => setMethod(option)}
              >
                {option === "card" ? "Card" : "UPI"}
              </button>
            ))}
          </div>

          <label className="pay-field">
            <span>Name on order</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Aman Sharma"
            />
          </label>

          <div className="pay-card-preview" aria-hidden="true">
            <span>{method === "card" ? "Voltline Card" : "Voltline UPI"}</span>
            <strong>{name || "Name on order"}</strong>
            <small>{count} item{count === 1 ? "" : "s"} ready</small>
          </div>
        </section>

        <section className="pay-panel" aria-label="Order summary">
          <p className="pay-kicker">Order summary</p>
          {items.length === 0 ? (
            <p className="pay-empty">Your cart is empty. Add products before payment.</p>
          ) : (
            <div className="pay-summary">
              {items.map((item) => (
                <div className="pay-line" key={item.id}>
                  <span>{item.name} x {item.qty}</span>
                  <span>{money(item.price * item.qty)}</span>
                </div>
              ))}
              <div className="pay-line is-muted">
                <span>Tax</span>
                <span>{money(tax)}</span>
              </div>
              <div className="pay-line is-strong">
                <span>Total</span>
                <span>{money(total)}</span>
              </div>
            </div>
          )}

          <button className="pay-primary" disabled={!canPay} type="submit">
            Pay {total > 0 ? money(total) : ""}
          </button>
        </section>
      </div>
    </form>
  );
}
