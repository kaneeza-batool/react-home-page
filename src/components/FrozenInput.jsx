import { useState } from "react";

// Step 4 of Activity B: the same field with onChange removed.
// value is controlled by state, but nothing ever updates that state,
// so typing does nothing. Restoring onChange fixes it.
function FrozenInput() {
  const [name] = useState("");
  const [fixedName, setFixedName] = useState("");

  return (
    <>
      <div className="mb-3">
        <label className="form-label fw-semibold" htmlFor="frozen-name">Name (no onChange — frozen)</label>
        <input id="frozen-name" className="form-control" name="frozen" value={name} />
      </div>
      <div>
        <label className="form-label fw-semibold" htmlFor="fixed-name">Name (onChange restored)</label>
        <input
          id="fixed-name"
          className="form-control"
          name="fixed"
          value={fixedName}
          onChange={(e) => setFixedName(e.target.value)}
        />
      </div>
    </>
  );
}

export default FrozenInput;
