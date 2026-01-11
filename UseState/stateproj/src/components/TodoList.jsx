import { useState } from "react";

function TodoList() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleAdd = () => {
    if (text.trim() === "") return;

    // If editing, update existing item
    if (editIndex !== null) {
      const updatedItems = [...items];
      updatedItems[editIndex] = text;
      setItems(updatedItems);
      setEditIndex(null);
      setText("");
      return;
    }

    // Otherwise add new item
    setItems([...items, text]);
    setText("");
  };

  const handleDelete = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setText(items[index]); // put current text into input
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <input
        type="text"
        placeholder="Enter item"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyPress}
      />

      <button onClick={handleAdd} style={{ marginLeft: "10px" }}>
        {editIndex !== null ? "Update" : "Add"}
      </button>

      <ul style={{ marginTop: "20px" }}>
        {items.map((item, index) => (
          <li key={index} style={{ marginTop: "10px" }}>
            {item}

            <button
              onClick={() => handleEdit(index)}
              style={{ marginLeft: "10px", color: "blue" }}
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(index)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
