import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setTodos([...todos, newTodo]);
    setNewTodo("");
  };

  return (
  <div
    style={{
      minHeight: "100vh",
      background: "linear-gradient(to right, #e0f7fa, #80deea)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "Arial, sans-serif",
    }}
  >
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "8px",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)",
        width: "400px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "#00796b" }}>My Todo List</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new task..."
          style={{
            padding: "8px",
            width: "70%",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 12px",
            marginLeft: "5px",
            backgroundColor: "#00796b",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Add
        </button>
      </form>
      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {todos.map((todo, index) => (
          <li
            key={index}
            style={{
              background: "#f1f8e9",
              margin: "5px 0",
              padding: "8px",
              borderRadius: "4px",
              textAlign: "left",
            }}
          >
            {todo}
          </li>
        ))}
      </ul>
    </div>
  </div>
);
}

export default App;
