import { useState } from "react";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  // ADD or UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    // update
    if (editId !== null) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId ? { ...todo, title: text } : todo
        )
      );
      setEditId(null);
    } else {
      // add
      setTodos([
        ...todos,
        {
          id: Date.now(),
          title: text,
        },
      ]);
    }

    setText("");
  };

  // DELETE
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // EDIT
  const handleEdit = (todo) => {
    setText(todo.title);
    setEditId(todo.id);
  };

  return (
    <div className="container">
      <h1 className="bg-blue-500 text-white text-1xl font-bold text-center my-4">📝 Todo Job App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your job..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button>{editId ? "Update" : "Add"}</button>
      </form>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span>{todo.title}</span>

            <div>
              <button onClick={() => handleEdit(todo)}>Edit</button>
              <button onClick={() => handleDelete(todo.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
