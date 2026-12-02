import { Container } from "react-bootstrap";
import Link from "../components/Link.jsx";
import { usePageTitle } from "../router.js";

function NotFoundPage() {
  usePageTitle("Page not found");

  return (
    <section className="section">
      <Container className="text-center py-5">
        <p className="not-found__code">404</p>
        <h1 className="section-title__heading mb-3">This page doesn't exist</h1>
        <p className="text-secondary mb-4">
          The link may be broken, or the page may have moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </Container>
    </section>
  );
}

export default NotFoundPage;
