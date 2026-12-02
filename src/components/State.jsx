import React, { useState } from "react";

const State = () => {
  const [names, setNames] = useState(["Kaneeza", "Hiba", "Tahira", "Rimsha"]);
  const [newName, setNewName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const deleteName = (index) => {
    const updatedNames = names.filter((_, i) => i !== index);
    setNames(updatedNames);
  };

  const addName = () => {
    if (newName !== "") {
      setNames([...names, newName]);
      setNewName("");
    }
  };

  const filteredNames = names.filter((name) =>
    name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <>
      <h2>Names List</h2>

      <input
        type="text"
        placeholder="Search Name"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <input
        type="text"
        placeholder="Enter Name"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
      />

      <button onClick={addName}>Add Name</button>

      <ul>
        {filteredNames.map((name) => (
          <li key={name}>
            {name}
            <button onClick={() => deleteName(names.indexOf(name))}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default State;



