import { useState } from "react";

function SearchBox() {
  const [query, setQuery] = useState("");

  return (
    <>
      <input
        type="search"
        className="form-control mb-3"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search…"
        aria-label="Search"
      />
      <p className="mb-0">
        You typed: <strong>{query}</strong>
      </p>
    </>
  );
}

export default SearchBox;
