import React, { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Компонент смонтирован");

    return () => {
      console.log("Компонент размонтирован");
    };
  }, []);

  useEffect(() => {
    console.log("Cчётчик изменился:", count);
  }, [count]);

  return (
    <div>
      <h1>Счётчик: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
    </div>
  );
}
export default App;
