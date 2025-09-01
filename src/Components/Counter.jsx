import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1)
  }

  const handleDecrement = () => {
    setCount(count - 1)
  }
  return (
    <>
      <h1>Count: {count}</h1>
      <button className="btn btn-success p-2 mx-2" onClick={handleIncrement}>
        Increment
      </button>
      <button className="btn btn-danger p-2 mx-2" onClick={handleDecrement}>
        Decrement
      </button>
    </>
  );
};

export default Counter;
