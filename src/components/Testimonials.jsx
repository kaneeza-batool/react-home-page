import { Col, Container, Row } from "react-bootstrap";
import Card from "./Card.jsx";
import { testimonials } from "../data/testimonials.js";

function Testimonial({ quote, name, role }) {
  return (
    <Card className="testimonial h-100">
      <blockquote className="testimonial__quote">“{quote}”</blockquote>
      <p className="testimonial__name mb-0">{name}</p>
      <small className="text-secondary">{role}</small>
    </Card>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-5 products-section">
      <Container>
        <h2 className="text-center fw-bold mb-5">What students say</h2>
        <Row xs={1} md={2} lg={3} className="g-4">
          {testimonials.map((t) => (
            <Col key={t.id}>
              <Testimonial {...t} />
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Testimonials;
