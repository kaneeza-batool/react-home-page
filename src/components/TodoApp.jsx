import { useState } from "react";

const FILTERS = ["all", "active", "done"];

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");
  const [nextId, setNextId] = useState(1);

  function handleAdd(e) {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    setTodos([...todos, { id: nextId, title, done: false }]); // add: spread, never push
    setNextId(nextId + 1);
    setText("");
  }

  function handleToggle(id) {
    // update one: map returns a new array with a new object for the changed item
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function handleDelete(id) {
    setTodos(todos.filter((t) => t.id !== id)); // remove: filter, never splice
  }

  const visible = todos.filter((t) =>
    filter === "active" ? !t.done : filter === "done" ? t.done : true,
  );
  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div>
      <form className="d-flex gap-2" onSubmit={handleAdd}>
        <input
          className="form-control"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs doing?"
          aria-label="New to-do"
        />
        <button type="submit" className="btn btn-primary">
          Add
        </button>
      </form>

      <div className="d-flex gap-2 my-3" role="group" aria-label="Filter to-dos">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`btn btn-sm rounded-pill px-3 text-capitalize ${
              filter === f ? "btn-primary" : "btn-outline-secondary"
            }`}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-secondary">Nothing here.</p>
      ) : (
        <ul className="list-group mb-3">
          {visible.map((t) => (
            <li key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
              <label className="d-flex align-items-center gap-2 mb-0">
                <input
                  type="checkbox"
                  className="form-check-input mt-0"
                  checked={t.done}
                  onChange={() => handleToggle(t.id)}
                />
                <span className={t.done ? "text-decoration-line-through text-secondary" : ""}>
                  {t.title}
                </span>
              </label>
              <button
                type="button"
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(t.id)}
                aria-label={`Delete ${t.title}`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="text-secondary mb-0">
        {remaining} {remaining === 1 ? "item" : "items"} left
      </p>
    </div>
  );
}

export default TodoApp;
