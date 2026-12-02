import { Offcanvas } from "react-bootstrap";
import { formatPrice } from "../utils/format.js";
import Link from "./Link.jsx";
import Icon from "./Icon.jsx";

// cart is [{ product, qty }]; totals are derived during render
function CartDrawer({ show, onHide, cart, onRemove, onClear }) {
  const count = cart.reduce((n, line) => n + line.qty, 0);
  const total = cart.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  return (
    <Offcanvas show={show} onHide={onHide} placement="end" className="cart-drawer">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title className="fw-bold">Your cart ({count})</Offcanvas.Title>
      </Offcanvas.Header>
      <Offcanvas.Body className="d-flex flex-column">
        {cart.length === 0 ? (
          <div className="empty-state my-auto">
            <Icon name="bag" size={32} />
            <p className="mt-2 mb-3">Your cart is empty.</p>
            <Link to="/catalogue" className="btn btn-primary" onClick={onHide}>
              Browse the catalogue
            </Link>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {cart.map(({ product, qty }) => (
                <li key={product.id} className="cart-line">
                  <img src={product.image} alt="" className="cart-line__img" />
                  <div className="flex-grow-1">
                    <p className="cart-line__title">{product.title}</p>
                    <small className="text-secondary">
                      {qty} × {formatPrice(product.price)}
                    </small>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onRemove(product.id)}
                    aria-label={`Remove ${product.title}`}
                  >
                    <Icon name="x" size={18} />
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-3 border-top">
              <p className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </p>
              <button type="button" className="btn btn-primary w-100 mb-2">
                Checkout
              </button>
              <button type="button" className="btn btn-link w-100 text-secondary" onClick={onClear}>
                Clear cart
              </button>
            </div>
          </>
        )}
      </Offcanvas.Body>
    </Offcanvas>
  );
}

export default CartDrawer;
