import { Col, Container, Row } from "react-bootstrap";
import Hero from "../components/Hero.jsx";
import Features from "../components/Features.jsx";
import { features } from "../data/features.js";
import Testimonials from "../components/Testimonials.jsx";
import ProductList from "../components/ProductList.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Icon from "../components/Icon.jsx";
import Link from "../components/Link.jsx";
import { usePageTitle } from "../router.js";
import { products } from "../data/products.js";
import { labs, weeks } from "../data/labs.js";

function HomePage({ onAddToCart }) {
  usePageTitle("");

  const featured = products.filter((p) => p.inStock).slice(0, 4);
  const stats = [
    { value: features.length, label: "planning tools" },
    { value: products.length, label: "products in the catalogue" },
    { value: weeks.length, label: "weeks of class work" },
    { value: labs.length, label: "interactive labs" },
  ];

  return (
    <>
      <Hero />

      <section className="stats">
        <Container>
          <Row xs={2} md={4} className="g-3">
            {stats.map((s) => (
              <Col key={s.label}>
                <p className="stats__value">{s.value}</p>
                <p className="stats__label">{s.label}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <Features />

      <section className="section section--alt">
        <Container>
          <div className="section-row">
            <SectionTitle eyebrow="Catalogue" title="Gear for long study nights" align="left" />
            <Link to="/catalogue" className="btn btn-outline-primary">
              View all products <Icon name="arrow" size={16} className="ms-1" />
            </Link>
          </div>
          <ProductList products={featured} onAddToCart={onAddToCart} />
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-row">
            <SectionTitle eyebrow="Class labs" title="Learn React week by week" align="left" />
            <Link to="/labs" className="btn btn-outline-primary">
              Open the labs <Icon name="arrow" size={16} className="ms-1" />
            </Link>
          </div>
          <Row xs={1} md={3} className="g-4">
            {weeks.map((w) => (
              <Col key={w.number}>
                <Link to={`/labs#week-${w.number}`} className="tile tile--link h-100">
                  <span className="pill pill--indigo mb-3">Week {w.number}</span>
                  <h3 className="tile__title">{w.title}</h3>
                  <p className="tile__text">{w.summary}</p>
                  <span className="tile__meta">
                    {labs.filter((l) => l.week === w.number).length} labs
                    <Icon name="arrow" size={16} />
                  </span>
                </Link>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <Testimonials limit={3} />

      <section className="section">
        <Container>
          <div className="cta-band">
            <div>
              <h2 className="cta-band__title">Ready to plan your week?</h2>
              <p className="cta-band__text">
                Start with the classes you already have. StudyNest does the rest.
              </p>
            </div>
            <Link to="/about" className="btn btn-light btn-lg">
              Learn more
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

export default HomePage;
