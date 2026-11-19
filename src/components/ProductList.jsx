import { Col, Row } from "react-bootstrap";
import ProductCard from "./ProductCard.jsx";

const ProductList = ({ products, onAddToCart }) => {
  // Early return: empty state
  if (products.length === 0) {
    return <p className="empty-state">No products match.</p>;
  }

  return (
    <Row xs={1} sm={2} lg={4} className="g-4">
      {products.map((product) => (
        <Col key={product.id}>
          <ProductCard {...product} onAddToCart={onAddToCart} />
        </Col>
      ))}
    </Row>
  );
};

export default ProductList;
