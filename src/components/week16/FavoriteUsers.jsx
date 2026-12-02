import { useState, useEffect } from "react";

// Practice activity 2: Favorite toggle (tracking extra state).
// The users come from the API; favorites are extra state we keep ourselves
// as a list of ids.
function FavoriteUsers() {
  const [users, setUsers] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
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

  function toggleFavorite(id) {
    setFavoriteIds(
      favoriteIds.includes(id)
        ? favoriteIds.filter((f) => f !== id) // remove
        : [...favoriteIds, id], // add
    );
  }

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p className="text-danger">Error: {error}</p>;

  return (
    <div>
      <p className="fw-bold">Favorites: {favoriteIds.length}</p>
      <ul className="list-group">
        {users.map((u) => {
          const isFav = favoriteIds.includes(u.id); // derived
          return (
            <li
              key={u.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span>
                <strong>{u.name}</strong> - {u.email}
              </span>
              <button
                className={`btn btn-sm ${isFav ? "btn-warning" : "btn-outline-warning"}`}
                onClick={() => toggleFavorite(u.id)}
              >
                {isFav ? "★ Favorite" : "☆ Add to favorites"}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default FavoriteUsers;
