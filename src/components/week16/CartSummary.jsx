import { useState } from "react";

const catalogue = [
  { id: 1, name: "Notebook", price: 250 },
  { id: 2, name: "Pen set", price: 180 },
  { id: 3, name: "Backpack", price: 2200 },
];

// Class activity B: only `items` is state.
// `total` and `isEmpty` are DERIVED: calculated during render, no useEffect.
function CartSummary() {
  const [items, setItems] = useState([]);

  const total = items.reduce((s, i) => s + i.price, 0);
  const isEmpty = items.length === 0;

  function addItem(product) {
    setItems([...items, { ...product, key: crypto.randomUUID() }]);
  }

  function removeItem(key) {
    setItems(items.filter((i) => i.key !== key));
  }

  return (
    <div>
      <div className="mb-3">
        {catalogue.map((p) => (
          <button
            key={p.id}
            className="btn btn-outline-primary btn-sm me-2"
            onClick={() => addItem(p)}
          >
            + {p.name} (Rs {p.price})
          </button>
        ))}
      </div>

      {isEmpty ? (
        <p className="text-muted">Your cart is empty.</p>
      ) : (
        <ul className="list-group mb-3">
          {items.map((i) => (
            <li
              key={i.key}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {i.name} - Rs {i.price}
              <button
                className="btn btn-sm btn-outline-danger"
                onClick={() => removeItem(i.key)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="fw-bold mb-0">
        Items: {items.length} | Total: Rs {total}
      </p>
    </div>
  );
}

export default CartSummary;
