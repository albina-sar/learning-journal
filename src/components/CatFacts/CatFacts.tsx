import { useEffect, useState } from "react";
import styles from "./CatFacts.module.css";
import { type Facts } from "./type";

function CatFactsApp() {
  const [facts, setFacts] = useState<Facts[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function Cats() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`https://catfact.ninja/fact`);
        if (!response.ok) {
          throw new Error("Ошибка загрузки");
        }
        const data = await response.json();
        setFacts(data);
      } catch (err) {
        setError("Ошибка загрузки");
      } finally {
        setIsLoading(false);
      }
    }
    Cats();
  }, []);

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка</p>;

  return (
    <div>
      <h2>Факты о кошках и котах 😺</h2>

      <p>Факт: {}</p>
      <button className={styles.button}>Новый факт</button>
      <button className={styles.button}>Загруженные факты</button>
    </div>
  );
}

export default CatFactsApp;
