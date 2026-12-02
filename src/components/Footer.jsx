import { Col, Container, Row } from "react-bootstrap";
import Link from "./Link.jsx";
import { NAV_LINKS } from "../data/navigation.js";
import { weeks } from "../data/labs.js";

function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Row className="g-4">
          <Col md={5}>
            <p className="brand mb-2">
              <span className="brand__mark" aria-hidden="true">S</span>
              StudyNest
            </p>
            <p className="site-footer__text">
              Classes, deadlines and study sessions in one calm place, so you
              always know what to do next.
            </p>
          </Col>
          <Col xs={6} md={3}>
            <h2 className="site-footer__heading">Pages</h2>
            <ul className="site-footer__list">
              {NAV_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </Col>
          <Col xs={6} md={4}>
            <h2 className="site-footer__heading">Class labs</h2>
            <ul className="site-footer__list">
              {weeks.map((w) => (
                <li key={w.number}>
                  <Link to={`/labs#week-${w.number}`}>
                    Week {w.number}: {w.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>
        </Row>
        <div className="site-footer__bottom">
          <small>© 2026 StudyNest. All rights reserved.</small>
          <small>hello@studynest.example</small>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
