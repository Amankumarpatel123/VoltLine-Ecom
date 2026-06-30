import { useState } from "react";

const inr = (n) => "$" + n.toFixed(0);

export default function ProductCard({ product, onAdd }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAdd(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 900);
  };

  return (
    <article className="p-card" style={{ "--card-accent": product.accent }}>
      <div className="p-thumb" aria-hidden="true">
        <span className="p-thumb-glyph" />
        {product.tag && <span className="p-tag">{product.tag}</span>}
      </div>

      <div className="p-body">
        <h3 className="p-name">{product.name}</h3>
        <p className="p-blurb">{product.blurb}</p>

        <div className="p-foot">
          <span className="p-price">{inr(product.price)}</span>
          <button
            className={`p-add ${added ? "is-added" : ""}`}
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? "Added ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
