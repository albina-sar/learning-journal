import { useState } from "react";
import { type Tasks } from "./type";

function TaskForm() {
  const [tasks, setTasks] = useState<Tasks[]>([]);
  const [text, setText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleAddButton = () => {
    if (text.trim() === "") return;
    const newTask = {
      id: Date.now(),
      text: text,
      done: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setText("");
  };

  const handleDelete = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleToggle = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === id) {
          return { ...t, done: !t.done };
        }
        return t;
      }),
    );
  };

  const doneTask = tasks.filter((t) => t.done);

  return (
    <div>
      <h2>Мини-трекер задач 🎛️</h2>
      <div>
        <ul>
          {tasks.length === 0
            ? "Список задач пуст. Добавьте первую задачу"
            : tasks.map((t) => (
                <li
                  style={{ textDecoration: t.done ? "line-through" : "none" }}
                  key={t.id}
                >
                  {" "}
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => handleToggle(t.id)}
                  />
                  {t.text}
                  <button onClick={() => handleDelete(t.id)}>❌</button>
                </li>
              ))}
        </ul>
        <input
          type="text"
          value={text}
          onChange={handleChange}
          placeholder="Введите новую задачу"
        />
        <button onClick={handleAddButton}>Добавить</button>
      </div>
      <button>
        Выполнено {doneTask.length} из {tasks.length}
      </button>
    </div>
  );
}

export default TaskForm;
