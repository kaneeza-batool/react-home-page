import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  function handleIncrement() {
    // State is a snapshot: count does not change inside this render
    console.log("before setCount:", count);
    setCount(count + 1);
    console.log("after setCount:", count);
  }

  function handleAddThree() {
    // Updater form: each call receives the latest value, so this adds 3
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return (
    <div>
      <p className="display-4 fw-bold mb-3" aria-live="polite">
        {count}
      </p>
      <div className="d-flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" onClick={() => setCount((c) => c - 1)}>
          −1
        </button>
        <button type="button" className="btn btn-primary" onClick={handleIncrement}>
          +1
        </button>
        <button type="button" className="btn btn-primary" onClick={handleAddThree}>
          +3 (updater ×3)
        </button>
        <button type="button" className="btn btn-outline-secondary" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
