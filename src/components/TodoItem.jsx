export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="item">
      <label className="checkbox">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.completed ? "done" : ""}>{todo.title}</span>
      </label>
      <button
        className="btn btn-danger"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete ${todo.title}`}
      >
        ✕
      </button>
    </li>
  );
}
