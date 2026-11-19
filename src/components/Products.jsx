import { useState } from "react";
import { Container } from "react-bootstrap";
import ProductList from "./ProductList.jsx";

function Products({ products, onAddToCart }) {
  const [category, setCategory] = useState("all");

  // Unique categories taken from the data, so a new category shows up automatically
  const categories = ["all", ...new Set(products.map((p) => p.category))];

  // Filter BEFORE .map() happens inside ProductList
  const visibleProducts =
    category === "all" ? products : products.filter((p) => p.category === category);

  return (
    <section id="products" className="py-5 products-section">
      <Container>
        <div className="text-center mb-4">
          <h2 className="fw-bold mb-2">Catalogue</h2>
          <p className="text-secondary mb-0">
            Showing {visibleProducts.length} of {products.length} products
          </p>
        </div>

        {products.length > 0 && (
          <div className="filter-strip mb-4" role="group" aria-label="Filter by category">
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
        )}

        <ProductList products={visibleProducts} onAddToCart={onAddToCart} />
      </Container>
    </section>
  );
}

export default Products;
