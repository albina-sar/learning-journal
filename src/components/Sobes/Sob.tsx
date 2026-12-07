import { useState } from "react";

export type Props = {
  initialCount: number;
};

function Component({initialCount}: Props) {
  const [count, setCount] = useState(initialCount);

  const handlePlus = () => {

    setCount(prev => prev + 1)
  };

  const handleReset = () => {
    setCount(0)
  }
  return (
    <div>
      <h2>Счетчик {count}</h2>
      <button onClick={handlePlus}>+1</button>
      <button onClick={handleReset}>Сбросить</button>
    </div>
  );
}

export default Component;
