import TaskItem from "./TaskItem"
import type { Tasks } from "./type"

type TaskListProps = {
  tasks: Tasks[]
  onDelete: (id: number) => void
  onToggle: (id: number) => void
}

function TaskList({ tasks, onDelete, onToggle }: TaskListProps) {
  if (tasks.length === 0) {
    return <p>Список задач пуст. Добавьте первую задачу</p>
  }

  return (
    <ul>
      {tasks.map((t) => (
        <TaskItem
          key={t.id}
          task={t}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      ))}
    </ul>
  )
}

export default TaskList