import { useState, useEffect } from "react";

// Practice activity 1: Delete button (updating state).
function DeleteUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.mydummyapi.com/users", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setUsers(data.slice(0, 5)))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
    return () => controller.abort();
  }, []);

  // Never mutate state: build a NEW array without the deleted user
  function handleDelete(id) {
    setUsers(users.filter((u) => u.id !== id));
  }

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-danger">Error: {error}</p>;
  if (users.length === 0) return <p className="text-muted">All users deleted.</p>;

  return (
    <ul className="list-group">
      {users.map((u) => (
        <li
          key={u.id}
          className="list-group-item d-flex justify-content-between align-items-center"
        >
          <span>
            <strong>{u.name}</strong> - {u.email}
          </span>
          <button
            className="btn btn-sm btn-danger"
            onClick={() => handleDelete(u.id)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default DeleteUsers;
