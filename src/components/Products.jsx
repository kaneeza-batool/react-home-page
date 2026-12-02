import { useState } from "react";
import ProductList from "./ProductList.jsx";
import Icon from "./Icon.jsx";

function Products({ products, onAddToCart }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");

  // Unique categories taken from the data, so a new category shows up automatically
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Derived: filter BEFORE .map() happens inside ProductList
  const q = query.trim().toLowerCase();
  const visibleProducts = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      p.title.toLowerCase().includes(q),
  );

  return (
    <>
      <div className="toolbar">
        <div className="filter-strip" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className={`filter-strip__btn ${c === category ? "is-active" : ""}`}
              aria-pressed={c === category}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="search-field">
          <Icon name="search" size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
          />
        </label>
      </div>

      <p className="text-secondary small mb-3">
        Showing {visibleProducts.length} of {products.length} products
      </p>

      <ProductList products={visibleProducts} onAddToCart={onAddToCart} />
    </>
  );
}

export default Products;
