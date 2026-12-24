import { useContext, useEffect, useRef, useState } from "react";
import { UserContext } from "./context";
import ProfileList from "./ProfileList";
import type { Author, Note } from "./type";

function Profile() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [author, setAuthor] = useState<Author | null>(null);
  const focusRef = useRef<HTMLInputElement>(null);
  const countRef = useRef(0);

  const handleFocus = () => {
    if (focusRef.current) {
      focusRef.current.focus();
    }
  };
  countRef.current += 1;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleAdd = (text: string) => {
    if (text.trim() === "") return;

    const newNote = {
      id: Date.now(),
      text: text,
    };
    setNotes((prev) => [...prev, newNote]);
    setText("");
  };

  const handleDelete = (id: number) => {
    setNotes((prev) => prev.filter((p) => p.id !== id));
  };

  useEffect(() => {
    async function getUser() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/1`,
        );
        if (!response.ok) {
          throw new Error("Error");
        }
        const data = await response.json();
        setAuthor(data);
      } catch (err) {
        setError("Error");
      } finally {
        setIsLoading(false);
      }
    }
    getUser();
  }, []);
  const user = useContext(UserContext);
  if (error) return <p>Ошибка</p>;
  if (isLoading) return <p>Загрузка</p>;

  return (
    <div>
      <h2>Профиль пользователя 📜</h2>
      <p>Количество рендеров {countRef.current}</p>
      {author?.name} {author?.email} {user?.theme}
      <h2>Список заметок 📜</h2>
      {notes.length === 0 && (
        <p>Список заметок пуст. Добавьте первую заметку ✅</p>
      )}
      <ProfileList notes={notes} onDelete={handleDelete} />
      <input
        ref={focusRef}
        type="text"
        placeholder="Введите новую заметку"
        value={text}
        onChange={handleChange}
      />
      <button onClick={() => handleAdd(text)}>Добавить</button>
      <button onClick={handleFocus}>Фокус</button>
    </div>
  );
}

export default Profile;
