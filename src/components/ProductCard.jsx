import { Button, Card } from "react-bootstrap";
import { formatPrice } from "../utils/format.js";

const FREE_DELIVERY_THRESHOLD = 10000;

// No product data lives here: everything comes in through props
const ProductCard = ({ id, title, price, category, inStock, image, onAddToCart }) => {
  return (
    <Card className="product-card h-100">
      <div className="product-card__image">
        <Card.Img variant="top" src={image} alt={title} loading="lazy" />
        {!inStock && <span className="pill pill--dark product-card__badge">Sold out</span>}
        {inStock && price > FREE_DELIVERY_THRESHOLD && (
          <span className="pill pill--teal product-card__badge">Free delivery</span>
        )}
      </div>
      <Card.Body className="d-flex flex-column">
        <small className="product-card__category">{category}</small>
        <Card.Title className="product-card__title">{title}</Card.Title>
        <p className="product-card__price">{formatPrice(price)}</p>
        <Button
          type="button"
          variant={inStock ? "primary" : "light"}
          className="w-100 mt-auto"
          disabled={!inStock}
          onClick={() => onAddToCart(id)}
        >
          {inStock ? "Add to cart" : "Unavailable"}
        </Button>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;
