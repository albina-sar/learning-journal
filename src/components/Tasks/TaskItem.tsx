import type { Tasks } from "./type"

type TaskItemProps = {
  task: Tasks
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

function TaskItem({ task, onDelete, onToggle }: TaskItemProps) {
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
  )
}

export default TaskItem