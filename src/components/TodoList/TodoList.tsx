// import { useEffect, useState } from "react";
// import styles from "./TodoList.module.css";
// import { type Task } from "./type";

// function TodoList() {
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const [text, setText] = useState("");
//   const [priority, setPriority] = useState<Task["priority"]>("low");
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     async function TodoListApp() {
//       setIsLoading(true);
//       setError(null);
//       try {
//         const response = await fetch(
//           `https://jsonplaceholder.typicode.com/todos?_limit=5`,
//         );
//         if (!response.ok) {
//           throw new Error("Ошибка загрузки");
//         }
//         const data = await response.json();
//         const formattedTasks: Task[] = data.map((item: any) => ({
//           id: item.id,
//           title: item.title,
//           done: item.completed, // <--- обрати внимание на название
//           priority: "low", // сервер не присылает приоритет, ставим "low"
//         }));
//         setTasks(formattedTasks);
//       } catch (err) {
//         setError("Ошибка загрузки");
//       } finally {
//         setIsLoading(false);
//       }
//     }
//     TodoListApp()
//   }, []);

//   if (isLoading) return <p>Загрузка данных...</p>;
//   if (error) return <p>Ошибка загрузки</p>;
//   const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
//     setText(e.target.value);
//   };

//   const handleChangeSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     setPriority(e.currentTarget.value as Task["priority"]);
//   };
//   const handleDelete = (id: number) => {
//     setTasks((prev) => prev.filter((t) => t.id !== id));
//   };

//   const handleToggle = (id: number) => {
//     setTasks((prev) =>
//       prev.map((task) => {
//         if (task.id === id) {
//           return { ...task, done: !task.done };
//         }
//         return task;
//       }),
//     );
//   };

//   const handleAdd = () => {
//     if (text.trim() === "") return;
//     const newTask = {
//       id: Date.now(),
//       title: text,
//       done: false,
//       priority,
//     };
//     setTasks((prev) => [...prev, newTask]);
//     setText("");
//     setPriority("low");
//   };

//   const handleReset = () => {
//     setTasks((prev) => prev.filter((task) => !task.done));
//   };

//   const doneTasks = tasks.filter((task) => task.done);
//   return (
//     <div className={styles.container}>
//       <h2>Список дел 📜</h2>
//       {tasks.length === 0 ? (
//         <p>Нет задач. Добавьте первую! 🎯</p>
//       ) : (<ul>
//         {tasks.map((t) => (
          
//             <li
//               key={t.id}
//               className={styles.li}
//               style={{
//                 textDecoration: t.done ? "line-through" : "",
//                 color:
//                   t.priority === "low"
//                     ? "blue"
//                     : t.priority === "medium"
//                       ? "orange"
//                       : "red",
//               }}
//             >
//               <input
//                 type="checkbox"
//                 onChange={() => handleToggle(t.id)}
//                 checked={t.done}
//               />
//               {t.title} {t.priority}
//               <button
//                 className={styles.liButton}
//                 onClick={() => handleDelete(t.id)}
//               >
//                 ❌
//               </button>
//             </li>
          
//         ))}
//       </ul>)}
//       <button className={styles.resetButton} onClick={handleReset}>
//         Очистить выполненные
//       </button>
//       <p>
//         Выполнено задач: {doneTasks.length} из {tasks.length}
//       </p>
//       <div className={styles.addButton}>
//         <input
//           type="text"
//           value={text}
//           placeholder="Введите текст"
//           onChange={handleChangeInput}
//           className={styles.input}
//         />
//         <select
//           name="Priority"
//           value={priority}
//           onChange={handleChangeSelect}
//           className={styles.select}
//         >
//           <option style={{ color: "blue" }} value="low">
//             Низкий
//           </option>
//           <option style={{ color: "orange" }} value="medium">
//             Средний
//           </option>
//           <option style={{ color: "red" }} value="high">
//             Высокий
//           </option>
//         </select>
//         <button className={styles.button} onClick={handleAdd}>
//           Добавить
//         </button>
//       </div>
//     </div>
//   );
// }

// export default TodoList;
