
import React, { useState } from "react";

function App() {
  // input value
  const [text, setText] = useState("");

  // all items
  const [items, setItems] = useState([]);

  // edit mode
  const [editIndex, setEditIndex] = useState(null);

  // ADD or SAVE
  const handleAddOrSave = () => {
    // empty input check
    if (text === "") return;

    // EDIT
    if (editIndex !== null) {
      const updatedItems = [...items];

      updatedItems[editIndex] = text;

      setItems(updatedItems);

      setEditIndex(null);
    }

    // ADD
    else {
      setItems([...items, text]);
    }

    // clear input
    setText("");
  };

  // const additem = () => {
  //   if (text === "") return;

  //   setItems([...items, text]);

  //   setText("");
  // } 

  // const edititem = (index) => {
  //   setText(items[index]);

  //   setEditIndex(index);
  // }

  // DELETE
  const handleDelete = (index) => {
    const filteredItems = items.filter((item, i) => i !== index);

    setItems(filteredItems);
  };

  // EDIT BUTTON
  // const handleEdit = (index) => {
  //   setText(items[index]);

  //   setEditIndex(index);
  // };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Enter item"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={handleAddOrSave}>
        {editIndex !== null ? "Save" : "Add"}
      </button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            {item}

            <button onClick={() => handleEdit(index)}>
              Edit 
            </button>

            <button onClick={() => handleDelete(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

