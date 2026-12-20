import { Link, Route, Routes } from "react-router-dom";
import CatFactsApp from "./components/CatFacts/CatFacts";
import ToDo from "./components/Sobes/LikeButton";
import TodoList from "./components/TodoList/TodoList";
import Weather from "./components/Weather/Weather";
import TaskForm from "./components/Tasks/TaskForm";

function App() {
  return (
    <div>
      <nav style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <Link to="/">Главная</Link>
        <Link to="/todos">Список дел</Link>
        <Link to="/weather">Погода</Link>
        <Link to="/cats">Факты о котах</Link>
        <Link to="/comp">Компонент</Link>
        <Link to="/task">Еще один лист</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <h2>
              Добро пожаловать в мой учебный проект! Выбери раздел выше 👆
            </h2>
          }
        />
        <Route path="/todos" element={<TodoList />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/cats" element={<CatFactsApp />} />
        <Route path="/comp" element={<ToDo />} />
        <Route path="/task" element={<TaskForm />} />

        {/* 3. Страница 404 (если ввели неверный адрес) */}
        <Route path="*" element={<h1>404: Страница не найдена 😿</h1>} />
      </Routes>
    </div>
  );
}

export default App;
