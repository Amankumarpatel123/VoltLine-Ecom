import {
  useCartStore,
  selectSubtotal,
  selectCount,
} from "host/cartStore";

const money = (n) => "$" + n.toFixed(2);

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const updateQty = useCartStore((s) => s.updateQty);
  const removeItem = useCartStore((s) => s.removeItem);
  const clear = useCartStore((s) => s.clear);
  const subtotal = useCartStore(selectSubtotal);
  const count = useCartStore(selectCount);

  if (items.length === 0) {
    return (
      <div className="c-empty">
        <span className="c-empty-mark" aria-hidden="true" />
        <p className="c-empty-title">Your cart is empty</p>
        <p className="c-empty-sub">Add something from the catalog to begin.</p>
      </div>
    );
  }

  const tax = subtotal * 0.08;

  return (
    <div className="c-root">
      <ul className="c-list">
        {items.map((item) => (
          <li className="c-item" key={item.id}>
            <span
              className="c-swatch"
              style={{ background: item.accent || "#5b8cff" }}
              aria-hidden="true"
            />
            <div className="c-info">
              <p className="c-name">{item.name}</p>
              <p className="c-unit">{money(item.price)} each</p>
            </div>

            <div className="c-controls">
              <div className="c-qty">
                <button
                  className="c-step"
                  onClick={() => updateQty(item.id, item.qty - 1)}
                  aria-label={`Decrease ${item.name}`}
                >
                  −
                </button>
                <span className="c-qval">{item.qty}</span>
                <button
                  className="c-step"
                  onClick={() => updateQty(item.id, item.qty + 1)}
                  aria-label={`Increase ${item.name}`}
                >
                  +
                </button>
              </div>
              <button
                className="c-remove"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.name}`}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="c-summary">
        <div className="c-line">
          <span>Subtotal ({count})</span>
          <span>{money(subtotal)}</span>
        </div>
        <div className="c-line c-muted">
          <span>Est. tax</span>
          <span>{money(tax)}</span>
        </div>
        <div className="c-line c-total">
          <span>Total</span>
          <span>{money(subtotal + tax)}</span>
        </div>
      </div>

      <button className="c-checkout">Checkout</button>
      <button className="c-clear" onClick={clear}>
        Clear cart
      </button>
    </div>
  );
}
