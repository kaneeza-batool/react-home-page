import { useState, useEffect } from "react";

const API = "https://api.mydummyapi.com/users";

// Topic 2 + Class activity C:
// three pieces of state, one effect, four UI branches
// (loading -> error -> empty -> list) plus a search box (derived data).
function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    fetch(API, { signal: controller.signal })
      .then((res) => {
        // fetch does NOT throw on 404/500, so check res.ok ourselves
        if (!res.ok) throw new Error(`Request failed (HTTP ${res.status})`);
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    // cleanup: cancel the request if the component unmounts
    return () => controller.abort();
  }, []);

  // Derived data: calculated during render, not stored in state
  const query = search.trim().toLowerCase();
  const filtered = users.filter((u) => u.name.toLowerCase().includes(query));

  if (isLoading) return <p className="text-primary">Loading users...</p>;
  if (error) return <p className="text-danger">Error: {error}</p>;
  if (users.length === 0) return <p className="text-muted">No users found.</p>;

  return (
    <div>
      <input
        type="search"
        className="form-control mb-3"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p className="small text-muted">
        Showing {filtered.length} of {users.length} users
      </p>

      {filtered.length === 0 ? (
        <p className="text-muted">No users match "{search}".</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filtered.map((u) => (
            <li key={u.id} style={{ marginBottom: 12 }}>
              <strong>{u.name}</strong> - {u.email}
              <div style={{ marginLeft: 60, color: "gray" }}>{u.address}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserList;
