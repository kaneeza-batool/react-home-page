import { Container } from "react-bootstrap";
import Icon from "../components/Icon.jsx";
import Link from "../components/Link.jsx";
import { usePageTitle } from "../router.js";
import { labs, weeks } from "../data/labs.js";
import NotFoundPage from "./NotFoundPage.jsx";

function LabDetailPage({ slug }) {
  const index = labs.findIndex((l) => l.slug === slug);
  const lab = labs[index];
  usePageTitle(lab ? lab.title : "Lab not found");

  if (!lab) return <NotFoundPage />;

  const week = weeks.find((w) => w.number === lab.week);
  const prev = labs[index - 1];
  const next = labs[index + 1];
  const { Component } = lab;

  return (
    <section className="section pt-4">
      <Container>
        <div className="lab-layout">
          <aside className="lab-sidebar" aria-label="All labs">
            {weeks.map((w) => (
              <div key={w.number} className="mb-3">
                <p className="lab-sidebar__week">Week {w.number}</p>
                <ul className="lab-sidebar__list">
                  {labs
                    .filter((l) => l.week === w.number)
                    .map((l) => (
                      <li key={l.slug}>
                        <Link
                          to={`/labs/${l.slug}`}
                          className={l.slug === slug ? "is-active" : ""}
                          aria-current={l.slug === slug ? "page" : undefined}
                        >
                          {l.title}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </aside>

          <div className="lab-main">
            <Link to="/labs" className="back-link">
              <Icon name="arrowLeft" size={16} /> All labs
            </Link>
            <p className="eyebrow mt-3">
              Week {week.number} · {week.title}
            </p>
            <h1 className="lab-main__title">{lab.title}</h1>
            <p className="lab-main__lead">{lab.summary}</p>

            {/* key resets the lab's state when you switch labs */}
            <div className="lab-card" key={lab.slug}>
              <Component />
            </div>

            <nav className="lab-pager" aria-label="Previous and next lab">
              {prev ? (
                <Link to={`/labs/${prev.slug}`} className="lab-pager__link">
                  <small>Previous</small>
                  <span>
                    <Icon name="arrowLeft" size={16} /> {prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next && (
                <Link to={`/labs/${next.slug}`} className="lab-pager__link text-end">
                  <small>Next</small>
                  <span>
                    {next.title} <Icon name="arrow" size={16} />
                  </span>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default LabDetailPage;
