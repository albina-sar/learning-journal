import type { Tasks } from "./type"
import { useContext } from "react"
import { UserContext } from "./UserContext"

type TaskItemProps = {
  task: Tasks
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

function TaskItem({ task, onDelete, onToggle }: TaskItemProps) {

  const user = useContext(UserContext)

  return (
    <li style={{ textDecoration: task.done ? "line-through" : "none" }}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task.id)}
      />
      {task.text} - автор {user?.name}
      <button onClick={() => onDelete(task.id)}>❌</button>
    </li>
  )
}

export default TaskItem