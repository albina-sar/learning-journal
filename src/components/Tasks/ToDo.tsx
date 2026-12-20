import { useState } from "react"
import TaskForm from "./TaskForm"
import TaskList from "./TaskList"
import type { Tasks } from "./type";

function ToDo() {
  const [tasks, setTasks] = useState<Tasks[]>([]);
  
  const handleAdd = (text: string) => {
    if (text.trim() === "") return;
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
  };

  const handleDelete = (id: number) => {
setTasks(prev => prev.filter(t => t.id !== id))
  }

  const handleToggle = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? {...t, done: !t.done} : t))
  }

  const doneCount = tasks.filter(t => t.done).length

  return(
    <div>
        <h2>Мини-трекер задач 🎛️</h2>

    </div>
)
}


export default ToDo;
