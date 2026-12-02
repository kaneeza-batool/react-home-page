import { Col, Container, Row } from "react-bootstrap";
import Card from "./Card.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { testimonials } from "../data/testimonials.js";

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
}

function Testimonial({ quote, name, role }) {
  return (
    <Card className="testimonial h-100">
      <blockquote className="testimonial__quote">“{quote}”</blockquote>
      <div className="d-flex align-items-center gap-3 mt-auto">
        <span className="avatar" aria-hidden="true">{initials(name)}</span>
        <div>
          <p className="testimonial__name mb-0">{name}</p>
          <small className="text-secondary">{role}</small>
        </div>
      </div>
    </Card>
  );
}

// limit lets the home page show a few and the About page show all
function Testimonials({ limit }) {
  const shown = limit ? testimonials.slice(0, limit) : testimonials;

  return (
    <section className="section section--alt">
      <Container>
        <SectionTitle eyebrow="Testimonials" title="What students say" />
        <Row xs={1} md={2} lg={3} className="g-4">
          {shown.map((t) => (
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
