import { Col, Container, Row } from "react-bootstrap";
import PageHeader from "../components/PageHeader.jsx";
import Icon from "../components/Icon.jsx";
import Link from "../components/Link.jsx";
import { usePageTitle } from "../router.js";
import { labs, weeks } from "../data/labs.js";

function LabsPage() {
  usePageTitle("Class Labs");

  return (
    <>
      <PageHeader eyebrow="Class labs" title="React, week by week">
        Every exercise from class, running live. Pick a lab to try it out.
      </PageHeader>

      <section className="section pt-4">
        <Container>
          <nav className="week-jump" aria-label="Jump to week">
            {weeks.map((w) => (
              <Link key={w.number} to={`/labs#week-${w.number}`} className="filter-strip__btn">
                Week {w.number}
              </Link>
            ))}
          </nav>

          {weeks.map((w) => {
            const weekLabs = labs.filter((l) => l.week === w.number);
            return (
              <div key={w.number} id={`week-${w.number}`} className="week-block">
                <div className="week-block__head">
                  <span className="week-block__num">{w.number}</span>
                  <div>
                    <h2 className="week-block__title">{w.title}</h2>
                    <p className="text-secondary mb-0">{w.summary}</p>
                  </div>
                </div>
                <Row xs={1} sm={2} lg={3} className="g-3">
                  {weekLabs.map((lab) => (
                    <Col key={lab.slug}>
                      <Link to={`/labs/${lab.slug}`} className="tile tile--link tile--compact h-100">
                        <h3 className="tile__title">{lab.title}</h3>
                        <p className="tile__text">{lab.summary}</p>
                        <span className="tile__meta">
                          Open lab <Icon name="arrow" size={16} />
                        </span>
                      </Link>
                    </Col>
                  ))}
                </Row>
              </div>
            );
          })}
        </Container>
      </section>
    </>
  );
}

export default LabsPage;
