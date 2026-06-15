import { useState } from "react";

function bai1() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Increament</button>
      <h1>Count: {count}</h1>
    </>
  );
}

export default bai1;
