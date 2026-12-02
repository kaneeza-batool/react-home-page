import { Col, Container, Row } from "react-bootstrap";
import Link from "./Link.jsx";
import Icon from "./Icon.jsx";

const today = [
  { time: "09:00", title: "Data Structures", tag: "Class", tone: "indigo" },
  { time: "11:30", title: "Web Dev lab report", tag: "Due today", tone: "rose" },
  { time: "16:00", title: "Focus: Linear Algebra", tag: "45 min", tone: "teal" },
];

function Hero() {
  return (
    <section className="hero">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <p className="eyebrow">Student planner</p>
            <h1 className="hero__title">
              Turn a busy semester into a <span className="text-gradient">clear plan</span>
            </h1>
            <p className="hero__lead">
              StudyNest keeps your classes, deadlines and study sessions in one
              calm place, so you always know what to do next.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/catalogue" className="btn btn-primary btn-lg">
                Shop study gear <Icon name="arrow" size={18} className="ms-1" />
              </Link>
              <Link to="/labs" className="btn btn-outline-primary btn-lg">
                See the class labs
              </Link>
            </div>
          </Col>

          <Col lg={6}>
            {/* Decorative preview of the planner */}
            <div className="hero-card" aria-hidden="true">
              <div className="hero-card__head">
                <div>
                  <p className="hero-card__label">Today</p>
                  <p className="hero-card__date">Wednesday</p>
                </div>
                <span className="pill pill--indigo">3 tasks</span>
              </div>
              <ul className="hero-card__list">
                {today.map((t) => (
                  <li key={t.title}>
                    <span className="hero-card__time">{t.time}</span>
                    <span className={`hero-card__dot dot--${t.tone}`} />
                    <span className="flex-grow-1 fw-semibold">{t.title}</span>
                    <span className={`pill pill--${t.tone}`}>{t.tag}</span>
                  </li>
                ))}
              </ul>
              <div className="hero-card__progress">
                <div className="d-flex justify-content-between small mb-1">
                  <span className="fw-semibold">Weekly study goal</span>
                  <span className="text-secondary">68%</span>
                </div>
                <div className="progress-bar-track">
                  <div className="progress-bar-fill" style={{ width: "68%" }} />
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Hero;
