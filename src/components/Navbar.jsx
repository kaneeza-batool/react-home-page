import { Container, Nav, Navbar as BootstrapNavbar } from "react-bootstrap";
import Icon from "./Icon.jsx";
import { NAV_LINKS } from "../data/navigation.js";

function isActive(path, to) {
  return to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`);
}

function Navbar({ path, cartCount, onOpenCart }) {
  return (
    <BootstrapNavbar expand="md" sticky="top" className="site-nav" collapseOnSelect>
      <Container>
        <BootstrapNavbar.Brand href="#/" className="brand">
          <span className="brand__mark" aria-hidden="true">S</span>
          StudyNest
        </BootstrapNavbar.Brand>

        <div className="d-flex align-items-center gap-2 order-md-last">
          <button
            type="button"
            className="cart-btn"
            onClick={onOpenCart}
            aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            <Icon name="bag" />
            {cartCount > 0 && <span className="cart-btn__count">{cartCount}</span>}
          </button>
          <BootstrapNavbar.Toggle aria-controls="main-nav" />
        </div>

        <BootstrapNavbar.Collapse id="main-nav">
          <Nav className="mx-auto gap-md-1">
            {NAV_LINKS.map((l) => (
              <Nav.Link
                key={l.to}
                href={`#${l.to}`}
                eventKey={l.to}
                active={isActive(path, l.to)}
                aria-current={isActive(path, l.to) ? "page" : undefined}
              >
                {l.label}
              </Nav.Link>
            ))}
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;
