import { Container } from "react-bootstrap";
import PageHeader from "../components/PageHeader.jsx";
import Products from "../components/Products.jsx";
import { usePageTitle } from "../router.js";
import { products } from "../data/products.js";

function CataloguePage({ onAddToCart }) {
  usePageTitle("Catalogue");

  return (
    <>
      <PageHeader eyebrow="Catalogue" title="Study gear">
        Keyboards, screens and audio for long study sessions. Orders over
        Rs 10,000 ship free.
      </PageHeader>
      <section className="section pt-4">
        <Container>
          <Products products={products} onAddToCart={onAddToCart} />
        </Container>
      </section>
    </>
  );
}

export default CataloguePage;
