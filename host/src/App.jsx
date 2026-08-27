import { lazy, useState } from "react";
import Header from "./components/Header";
import RemoteLoader from "./components/RemoteLoader";
import { useCartStore, selectCount } from "./store/cartStore";

// Remotes are loaded lazily — their JS isn't fetched until React renders them.
const ProductApp = lazy(() => import("product/ProductApp"));
const CartApp = lazy(() => import("cart/CartApp"));
const PaymentApp = lazy(() => import("payment/PaymentApp"));

export default function App() {
  const [cartOpen, setCartOpen] = useState(true);
  const count = useCartStore(selectCount);

  return (
    <div className="app-shell">
      <Header onCartClick={() => setCartOpen((o) => !o)} cartOpen={cartOpen} />

      <main className={`layout ${cartOpen ? "with-cart" : ""}`}>
        <section className="content" aria-label="Products">
          <div className="content-head">
            <p className="eyebrow">Remote · product</p>
            <h1 className="title">Gear that runs the grid</h1>
            <p className="subtitle">
              Each section below is a separately deployed app, stitched together
              at runtime and sharing one live cart.
            </p>
          </div>

          <RemoteLoader name="Product catalog">
            <ProductApp />
          </RemoteLoader>

          <section className="payment-panel" aria-label="Payment">
            <div className="rail-head">
              <p className="eyebrow">Remote · payment</p>
            </div>
            <RemoteLoader name="Payment">
              <PaymentApp />
            </RemoteLoader>
          </section>
        </section>

        {cartOpen && (
          <aside className="cart-rail" aria-label="Cart">
            <div className="rail-head">
              <p className="eyebrow">Remote · cart</p>
              <span className="rail-count">{count} in cart</span>
            </div>
            <RemoteLoader name="Cart">
              <CartApp />
            </RemoteLoader>
          </aside>
        )}
      </main>
    </div>
  );
}
