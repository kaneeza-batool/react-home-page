import { Col, Container, Row } from "react-bootstrap";
import Icon from "./Icon.jsx";
import SectionTitle from "./SectionTitle.jsx";
import { features } from "../data/features.js";

function Features() {
  return (
    <section className="section">
      <Container>
        <SectionTitle eyebrow="Features" title="Everything you need to stay on track">
          Three simple tools that cover a student's week, without the clutter.
        </SectionTitle>
        <Row xs={1} md={3} className="g-4">
          {features.map((f) => (
            <Col key={f.title}>
              <article className="tile h-100">
                <span className="tile__icon">
                  <Icon name={f.icon} size={22} />
                </span>
                <h3 className="tile__title">{f.title}</h3>
                <p className="tile__text">{f.text}</p>
              </article>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Features;
