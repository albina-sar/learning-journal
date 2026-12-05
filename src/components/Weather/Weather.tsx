// import { useEffect, useState } from "react";

// function Weather() {
//   const [temp, setTemp] = useState<number | null>(null);
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);
//   const [city, setCity] = useState("Moscow"); // <--- Исправлено

//   const CITIES = {
//     "Moscow": { lat: 55.75, lon: 37.61 },
//     "Saint Petersburg": { lat: 59.93, lon: 30.33 },
//   };

//   const coords = CITIES[city as keyof typeof CITIES];

//   useEffect(() => {
//     async function WeatherApp() {
//       setIsLoading(true);
//       setError(null);
//       try {
//         const response = await fetch(
//           `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`,
//         );
//         if (!response.ok) {
//           throw new Error("Ошибка загрузки");
//         }
//         const data = await response.json();
//         setTemp(data.current_weather.temperature);
//       } catch (error) {
//         setError("Не удалось загрузить погоду");
//       } finally {
//         setIsLoading(false);
//       }
//     }
//     WeatherApp();
//     // Удалили пустой handleChange
//   }, [city]);

//   if (isLoading) return <p>Загрузка погоды...⌛</p>;
//   if (error) return <p>{error}</p>; // <--- Показываем текст ошибки, а не хардкод

//   return (
//     <div>
//       <h2>Прогноз погоды ☀️</h2>
//       <p>
//         Погода в городе:
//         <select value={city} onChange={(e) => setCity(e.target.value)}>
//           <option value="Moscow">Москва</option>
//           <option value="Saint Petersburg">Санкт-Петербург</option>
//         </select>
//       </p>
//       <p>Температура: {temp}°C</p>
//     </div>
//   );
// }

// export default Weather;
