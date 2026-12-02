import { useState, useEffect } from "react";

// Class activity A: keep the browser tab title in sync with the count.
function TitleCounter() {
  const [n, setN] = useState(0);

  // [n]      -> runs after the first render and again only when n changes.
  // []       -> runs once (mount only), so the title would stay "Count: 0".
  // no array -> runs after EVERY render (try it, then put [n] back).
  useEffect(() => {
    document.title = `Count: ${n}`;
    console.log("Effect ran, n is", n);
  }, [n]);

  console.log("Component rendered, n is", n);

  return (
    <div>
      <h3 className="h5">Count: {n}</h3>
      <button className="btn btn-primary me-2" onClick={() => setN(n + 1)}>
        Add 1
      </button>
      <button className="btn btn-outline-secondary" onClick={() => setN(0)}>
        Reset
      </button>
      <p className="text-muted small mt-2 mb-0">
        Look at the browser tab: its title follows the count.
      </p>
    </div>
  );
}

export default TitleCounter;
