import { Col, Container, Row } from "react-bootstrap";
import PageHeader from "../components/PageHeader.jsx";
import SectionTitle from "../components/SectionTitle.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Icon from "../components/Icon.jsx";
import { usePageTitle } from "../router.js";

const values = [
  {
    icon: "users",
    title: "Built for students",
    text: "Every feature starts from a real student week: classes, labs, deadlines and the gaps between them.",
  },
  {
    icon: "layers",
    title: "One week at a time",
    text: "No five-year plans. StudyNest helps you build a routine you can actually keep this week.",
  },
  {
    icon: "heart",
    title: "Calm by default",
    text: "No streaks to lose and no red badges everywhere. Just what is next, and when.",
  },
];

const contact = [
  { icon: "mail", label: "Email", value: "hello@studynest.example" },
  { icon: "calendar", label: "Replies", value: "Within two working days" },
];

function AboutPage() {
  usePageTitle("About");

  return (
    <>
      <PageHeader eyebrow="About" title="A planner that meets you where you are">
        Most planners expect you to already be organized. StudyNest starts with
        the classes you have and helps you build a routine you can keep.
      </PageHeader>

      <section className="section">
        <Container>
          <SectionTitle eyebrow="What we believe" title="Our values" />
          <Row xs={1} md={3} className="g-4">
            {values.map((v) => (
              <Col key={v.title}>
                <article className="tile h-100">
                  <span className="tile__icon">
                    <Icon name={v.icon} size={22} />
                  </span>
                  <h3 className="tile__title">{v.title}</h3>
                  <p className="tile__text">{v.text}</p>
                </article>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <Testimonials />

      <section className="section" id="contact">
        <Container>
          <div className="contact-card">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 className="section-title__heading mb-2">Get in touch</h2>
              <p className="text-secondary mb-0">
                Questions, ideas or a bug to report? We read every message.
              </p>
            </div>
            <ul className="contact-list">
              {contact.map((c) => (
                <li key={c.label}>
                  <span className="tile__icon tile__icon--sm">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <div>
                    <small className="text-secondary d-block">{c.label}</small>
                    <span className="fw-semibold">{c.value}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </>
  );
}

export default AboutPage;
