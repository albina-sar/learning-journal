import { useContext, useEffect, useRef, useState } from "react";
import type { User } from "./context";
import { UserContext } from "./context";
import ProfileList from "./ProfileList";
import type { Author, Note } from "./type";


function Profile() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [author, setAuthor] = useState<Author | undefined>(undefined);
  const focusRef = useRef<HTMLInputElement>(null)
  const countRef = useRef(0)

 const handleFocus = () => {
     if(focusRef.current) {
        focusRef.current.focus()
     }
 }
const counter = countRef.current +=1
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
        return setAuthor(data);
      } catch (err) {
        setError("Error");
      } finally {
        setIsLoading(false);
      }
    }
    getUser();
  }, []);

  if (error) return <p>Ошибка</p>;
  if (isLoading) return <p>Загрузка</p>;

  const user = useContext(UserContext)

  return (
    <UserContext.Provider value={user}>
      <h2>Профиль пользователя 📜</h2>
      <p>Количество рендеров {counter}</p>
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
    </UserContext.Provider>
  );
}

export default Profile;
