import { useCartStore, selectCount } from "../store/cartStore";

export default function Header({ onCartClick, cartOpen }) {
  // Subscribes to the shared store — updates instantly when the product MFE
  // adds an item, even though that code lives in a different deployable.
  const count = useCartStore(selectCount);

  return (
    <header className="header">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true" />
        <span className="brand-name">Voltline</span>
        <span className="brand-tag">microfrontend store</span>
      </div>

      <button
        className="cart-button"
        onClick={onCartClick}
        aria-pressed={cartOpen}
        aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
      >
        Cart
        <span className="cart-count" data-empty={count === 0}>
          {count}
        </span>
      </button>
    </header>
  );
}
