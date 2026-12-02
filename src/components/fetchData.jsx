import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch("https://api.mydummyapi.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data); // plain array, store it directly
      })
      .catch((err) => console.log("Fetch failed:", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {users
          .filter((u) => selectedUser === null || u.id === selectedUser)
          .map((u) => (
            <li
              key={u.id}
              onClick={() => setSelectedUser(u.id)}
              style={{
                marginBottom: 12,
                cursor: "pointer",
                padding: 10,
                border: "1px solid gray",
                borderRadius: 8,
              }}
            >
              <strong>{u.name}</strong> - {u.email}
              <div style={{ marginLeft: 60, color: "gray" }}>
                {u.address}
              </div>
            </li>
          ))}
      </ul>

      {selectedUser !== null && (
        <button onClick={() => setSelectedUser(null)}>
          Show All Users
        </button>
      )}
    </div>
  );
}

export default UserList;
