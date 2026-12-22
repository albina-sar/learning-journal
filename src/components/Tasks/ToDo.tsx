import { useState } from "react"
import TaskForm from "./TaskForm"
import TaskList from "./TaskList"
import type { Tasks } from "./type"
import { UserContext } from "./UserContext"
import type { User } from "./UserContext"


function ToDo() {
  const [tasks, setTasks] = useState<Tasks[]>([])

  const handleAdd = (text: string): void => {
    if (text.trim() === "") return
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }])
  }

  const handleDelete = (id: number): void => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const handleToggle = (id: number): void => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    )
  }

  const doneCount = tasks.filter((t) => t.done).length

  const user: User = {name: 'Аня', theme: 'dark'}

  return (
    <div>
      <h2>Мини-трекер задач 🎛️</h2>
      <TaskForm onAdd={handleAdd} />
      <UserContext.Provider value={user}><TaskList
        tasks={tasks}
        onDelete={handleDelete}
        onToggle={handleToggle}
      /></UserContext.Provider>
      
      
      <p>
        Выполнено {doneCount} из {tasks.length}
      </p>
    </div>
  )
}

export default ToDo