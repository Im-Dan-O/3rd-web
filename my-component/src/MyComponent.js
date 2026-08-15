import { useState } from "react";

function MyComponent(props) {
  const [count, setCount] = useState(0);

  console.log("랜더링. 현재 count:", count);

  return (
    <div>
      <h1>MyComponent</h1> <p>현재 카운트: {count}</p>{" "}
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        증가{" "}
      </button>
    </div>
  );
}

export default MyComponent;
