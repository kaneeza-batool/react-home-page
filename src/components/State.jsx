import { useState } from "react";

const State = () => {
  const [names, setNames] = useState(["Kaneeza", "Hiba", "Tahira", "Rimsha"]);
  const [newName, setNewName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const deleteName = (index) => {
    const updatedNames = names.filter((_, i) => i !== index);
    setNames(updatedNames);
  };

  const addName = (e) => {
    e.preventDefault();
    const name = newName.trim();
    // names are used as keys, so skip blanks and duplicates
    if (name !== "" && !names.includes(name)) {
      setNames([...names, name]);
      setNewName("");
    }
  };

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      <form className="d-flex gap-2 mb-3" onSubmit={addName}>
        <input
          type="text"
          className="form-control"
          placeholder="Enter name"
          aria-label="New name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <button type="submit" className="btn btn-primary text-nowrap">
          Add name
        </button>
      </form>

      <input
        type="search"
        className="form-control mb-3"
        placeholder="Search names"
        aria-label="Search names"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredNames.length === 0 ? (
        <p className="text-secondary mb-0">No names match.</p>
      ) : (
        <ul className="list-group">
          {filteredNames.map((name) => (
            <li
              key={name}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {name}
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => deleteName(names.indexOf(name))}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
};

export default State;
