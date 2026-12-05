import { useEffect, useState } from "react";
import styles from "./CatFacts.module.css";
import { type Facts } from "./type";

function CatFactsApp() {
  const [currentFact, setCurrentFact] = useState<Facts | null>(null);
  const [history, setHistory] = useState<Facts[]>([])
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isHistoryVisible, setIsHistoryVisible] = useState(false)

  async function catFacts() {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://catfact.ninja/fact`);
      if (!response.ok) {
        throw new Error("Ошибка загрузки");
      }
      const data = await response.json();
      setCurrentFact(data);
      setHistory((prev)=> [...prev, data])
    } catch (err) {
      setError("Ошибка загрузки");
    } finally {
      setIsLoading(false);
    }
  }
  useEffect(() => {
    catFacts();
  }, []);

  const handleReset = () => {
    setHistory([])
  }

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка</p>;

  return (
    <div>
      <h2>Факты о кошках и котах 😺</h2>

      <p>Факт: {currentFact?.fact}</p>
      <button className={styles.button} onClick={catFacts}>Новый факт</button>
      <button className={styles.button} onClick={() => setIsHistoryVisible(!isHistoryVisible)}>{isHistoryVisible ? "Скрыть факты" : "Загруженные факты"}</button>
      {isHistoryVisible && (<ul>{history.map((h, index) => 
        <li key={index}>{h.fact}</li>
      )}</ul>)}
      <button onClick={handleReset}>Очистить историю</button>
    </div>
  );
}

export default CatFactsApp;
