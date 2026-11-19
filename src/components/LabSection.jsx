import { Container } from "react-bootstrap";

// Shared wrapper for the lab exercise sections on the home page
function LabSection({ id, title, children, alt = false }) {
  return (
    <section id={id} className={`py-5 ${alt ? "products-section" : ""}`}>
      <Container>
        <div className="lab-card">
          <h2 className="h4 fw-bold mb-4">{title}</h2>
          {children}
        </div>
      </Container>
    </section>
  );
}

export default LabSection;
