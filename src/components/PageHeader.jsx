import { Container } from "react-bootstrap";

// Same header band at the top of every inner page
function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="page-header">
      <Container>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-header__title">{title}</h1>
        {children && <p className="page-header__lead">{children}</p>}
      </Container>
    </header>
  );
}

export default PageHeader;
