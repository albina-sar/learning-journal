import { useRef, useState } from "react";

function RenderCounter() {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  countRef.current += 1;
  const handleChange = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <div>
      <h2>Счетчик</h2>
      <p>Рендеров {countRef.current}</p>
      <p>{count}</p>
      <button onClick={handleChange}>Увеличить</button>
    </div>
  );
}

export default RenderCounter;
