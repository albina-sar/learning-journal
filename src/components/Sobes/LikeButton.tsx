import { useState } from "react";

function ToDos() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Выучить React", done: false },
    { id: 2, text: "Сделать зарядку", done: true },
    { id: 3, text: "Позвонить маме", done: false },
  ]);

  const doneTodos = todos.filter((t) => t.done === true);
  const newArray = todos.map((t) => (t.id === 2 ? { ...t, done: false } : t));
  return (
    <div>
      {/* Задание 1: все задачи через map + key */}
      <ul>
        {todos.map((t) => (
          <li key={t.id}>{t.text}</li>
        ))}
      </ul>

      {/* Задание 2: отфильтрованные выполненные */}
      <h3>Выполненные:</h3>
      <ul>
        {doneTodos.map((t) => (
          <li key={t.id}>{t.text}</li>
        ))}
      </ul>
      <ul>{newArray.map((t) => (
          <li key={t.id}>{t.text}</li>
        ))}</ul>
    </div>
  );
}

export default ToDos;
