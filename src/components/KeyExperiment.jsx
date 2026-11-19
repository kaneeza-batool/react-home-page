import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";

const startItems = [
  { id: 1, name: "Apples" },
  { id: 2, name: "Bread" },
  { id: 3, name: "Milk" },
];

function KeyExperiment() {
  const [items, setItems] = useState(startItems);
  const [nextId, setNextId] = useState(4);

  function handlePrepend() {
    setItems([{ id: nextId, name: `New item #${nextId}` }, ...items]);
    setNextId(nextId + 1);
  }

  return (
    <section id="key-experiment" className="py-5">
      <Container>
        <h2 className="fw-bold mb-2">Key experiment</h2>
        <p className="text-secondary">
          Type a note in the second row of both lists, then press “Prepend item”.
        </p>
        <button
          type="button"
          className="ui-btn ui-btn--primary ui-btn--md mb-4"
          onClick={handlePrepend}
        >
          Prepend item
        </button>
        <Row xs={1} md={2} className="g-4">
          <Col>
            <h3 className="h5">❌ key = index</h3>
            <ul className="key-list">
              {items.map((item, index) => (
                <li key={index}>
                  <span>{item.name}</span>
                  <input aria-label={`Note for ${item.name}`} placeholder="note…" />
                </li>
              ))}
            </ul>
          </Col>
          <Col>
            <h3 className="h5">✅ key = item.id</h3>
            <ul className="key-list">
              {items.map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <input aria-label={`Note for ${item.name}`} placeholder="note…" />
                </li>
              ))}
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default KeyExperiment;
