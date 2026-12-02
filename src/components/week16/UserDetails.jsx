import { useState, useEffect } from "react";

const API = "https://api.mydummyapi.com/users";

// Practice activity 3: select a user, show details.
// The list is fetched once ([]). The details are fetched from
// /users/:id every time selectedId changes ([selectedId]).
function UserDetails() {
  const [users, setUsers] = useState([]);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState(null);

  const [selectedId, setSelectedId] = useState(null);
  // last answer from /users/:id, remembered with the id it belongs to
  const [detailsResponse, setDetailsResponse] = useState({
    id: null,
    data: null,
    error: null,
  });

  // 1) load the list once on mount
  useEffect(() => {
    const controller = new AbortController();
    fetch(API, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setUsers(data.slice(0, 6)))
      .catch((err) => {
        if (err.name !== "AbortError") setListError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setListLoading(false);
      });
    return () => controller.abort();
  }, []);

  // 2) load one user's details whenever selectedId changes
  useEffect(() => {
    if (selectedId === null) return;

    const controller = new AbortController();

    fetch(`${API}/${selectedId}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) =>
        setDetailsResponse({ id: selectedId, data, error: null }),
      )
      .catch((err) => {
        if (err.name !== "AbortError") {
          setDetailsResponse({ id: selectedId, data: null, error: err.message });
        }
      });

    // cleanup: if the user clicks another name quickly, cancel the old
    // request so its late answer cannot overwrite the new one
    return () => controller.abort();
  }, [selectedId]);

  // Derived: we are loading while the stored answer is for a different id
  const detailsLoading =
    selectedId !== null && detailsResponse.id !== selectedId;
  const { data: details, error: detailsError } = detailsResponse;

  if (listLoading) return <p>Loading users...</p>;
  if (listError) return <p className="text-danger">Error: {listError}</p>;

  return (
    <div className="row g-3">
      <div className="col-md-5">
        <div className="list-group">
          {users.map((u) => (
            <button
              key={u.id}
              type="button"
              className={`list-group-item list-group-item-action ${u.id === selectedId ? "active" : ""}`}
              onClick={() => setSelectedId(u.id)}
            >
              {u.name}
            </button>
          ))}
        </div>
      </div>

      <div className="col-md-7">
        {selectedId === null && (
          <p className="text-muted">Click a user to see their details.</p>
        )}
        {selectedId !== null && detailsLoading && <p>Loading details...</p>}
        {selectedId !== null && detailsError && (
          <p className="text-danger">Error: {detailsError}</p>
        )}
        {selectedId !== null && !detailsLoading && !detailsError && details && (
          <div className="card">
            <div className="card-body d-flex gap-3 align-items-center">
              <img
                src={details.avatar}
                alt={details.name}
                width={80}
                height={80}
                className="rounded-circle"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              <div>
                <h3 className="h5 mb-1">{details.name}</h3>
                <p className="mb-1">Email: {details.email}</p>
                <p className="mb-1">Address: {details.address}</p>
                <p className="mb-0 text-muted small">
                  Fetched from {API}/{details.id}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDetails;
