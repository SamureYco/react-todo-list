import { useEffect, useState } from "react";
import TodoItem from "./components/TodoItem";

const STORAGE_KEY = "wdd430-todos-v1";

export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [title, setTitle] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: trimmed, completed: false },
    ]);
    setTitle("");
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  const remaining = todos.filter((t) => !t.completed).length;

  return (
    <div className="app">
      <h1 className="title">React To-Do List</h1>

      <form onSubmit={addTodo} className="todo-form">
        <input
          aria-label="New todo"
          className="input"
          placeholder="Add a new task…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className="btn">Add</button>
      </form>

      {todos.length === 0 ? (
        <p className="empty">No tasks yet. Add your first one!</p>
      ) : (
        <ul className="list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}

      <footer className="footer">
        {remaining} task{remaining !== 1 ? "s" : ""} remaining
      </footer>
    </div>
  );
}
