function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li style={{ textDecoration: task.done ? "line-through" : "none" }}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      {task.text}
      <button onClick={() => onDelete(task.id)}>❌</button>
    </li>
  );
}

export default TaskItem;