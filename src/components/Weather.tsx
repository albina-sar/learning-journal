import { useEffect, useState } from "react";

function Wheather() {
  const [city, setSity] = useState("Москва");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [temp, setTemp] = useState<number | null>(null);

  useEffect(() => {
    const handleWeather = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=55.75&longitude=37.61&current_weather=true`,
        );
        if (!response.ok) {
          throw new Error("Error");
        }
        const data = await response.json();
        setTemp(data.current_weather.temperature)
      } catch (err) {
        setError("Не удалось загрузить задачи");
      } finally {
        setIsLoading(false);
      }
      handleWeather()
    };
  },[]);

  if(isLoading) return <p>Загрузка погоды...</p>
  if (error) return <p>{error}</p>
  return (
    <div>
      <h2>Погода ☀️</h2>
      <p>Погода в городе {city}</p>
      {/* Выводим температуру, если она есть */}
      <p>Температура в городе {city}: {temp}°C</p> 
    </div>
  );
}

export default Wheather;
