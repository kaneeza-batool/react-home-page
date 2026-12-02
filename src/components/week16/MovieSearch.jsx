import { useState, useEffect } from "react";

// Homework task 1: public API search (TVMaze, no API key needed).
// - Debounced: we only fetch 500 ms after the user STOPS typing.
// - All four UI states: loading, error, empty, list.
// - Cleanup: clear the timer and abort the request on every new keystroke.
function MovieSearch() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  // the last answer from the API, remembered with the query it belongs to
  const [response, setResponse] = useState({ query: "", shows: [], error: null });

  // Effect 1: debounce. Each keystroke restarts the 500 ms timer.
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query.trim()), 500);
    return () => clearTimeout(timer);
  }, [query]);

  // Effect 2: fetch when the debounced value changes.
  useEffect(() => {
    if (debouncedQuery === "") return;

    const controller = new AbortController();

    fetch(
      `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(debouncedQuery)}`,
      { signal: controller.signal },
    )
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (HTTP ${res.status})`);
        return res.json();
      })
      .then((data) =>
        setResponse({
          query: debouncedQuery,
          shows: data.map((item) => item.show),
          error: null,
        }),
      )
      .catch((err) => {
        if (err.name !== "AbortError") {
          setResponse({ query: debouncedQuery, shows: [], error: err.message });
        }
      });

    return () => controller.abort();
  }, [debouncedQuery]);

  // Derived during render (no extra state, no setState inside the effect):
  const isTyping = query.trim() !== debouncedQuery;
  const isLoading = debouncedQuery !== "" && response.query !== debouncedQuery;
  const { shows: results, error } = response;

  let content;
  if (debouncedQuery === "") {
    content = <p className="text-muted">Type a title to start searching.</p>;
  } else if (isLoading) {
    content = <p className="text-primary">Searching for "{debouncedQuery}"...</p>;
  } else if (error) {
    content = <p className="text-danger">Error: {error}</p>;
  } else if (results.length === 0) {
    content = <p className="text-muted">No shows found for "{debouncedQuery}".</p>;
  } else {
    content = (
      <div className="row g-3">
        {results.map((show) => (
          <div key={show.id} className="col-6 col-md-3">
            <div className="card h-100">
              {show.image?.medium ? (
                <img src={show.image.medium} alt={show.name} className="card-img-top" />
              ) : (
                <div
                  className="bg-light text-muted d-flex align-items-center justify-content-center"
                  style={{ height: 200 }}
                >
                  No image
                </div>
              )}
              <div className="card-body p-2">
                <h3 className="h6 mb-1">{show.name}</h3>
                <p className="small text-muted mb-0">
                  {show.premiered?.slice(0, 4) ?? "Year n/a"}
                  {show.rating?.average ? ` · ★ ${show.rating.average}` : ""}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div>
      <input
        type="search"
        className="form-control mb-2"
        placeholder="Search movies / TV shows, e.g. batman"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <p className="small text-muted">
        {isTyping ? "Waiting for you to stop typing..." : " "}
      </p>
      {content}
    </div>
  );
}

export default MovieSearch;
