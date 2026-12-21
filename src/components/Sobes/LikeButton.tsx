import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  username: string;
};
function UsersList() {
  const [users, setUsers] = useState<User[]>([]); 
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function getUser() {
      setIsLoading(true); 
      setError(null);
      try {
        const response = await fetch( 
          `https://jsonplaceholder.typicode.com/users`,
        );
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        const data: User[] = await response.json(); 
        setUsers(data); 
      } catch (err) {
        setError(err instanceof Error ? err.message : "Что-то пошло не так")
      } finally {
        setIsLoading(false);
      }
    }
    getUser();
  }, []);

  if (isLoading === true) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка</p>;

  return (
    <div>
      <h2>Список пользователей</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.name} — {u.username}
          </li>
        ))}
      </ul>
      <button>Обновить</button>
    </div>
  );
}

export default UsersList;
