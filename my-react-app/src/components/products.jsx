import { useState } from "react";

const flag = false;

function Products() {
    const [flag , setFlag] = useState(false);
    const toggleText = () => {
        setFlag(!flag);
    }
  return (
    <div>
      <h2>Products Page</h2>
      <p>Welcome to the products page. Here you can find a variety of products.</p>
        <button onClick={toggleText}>Toggle Greeting</button>
    {flag ? <p>Hello, valued customer!</p> : <p>Welcome, guest!</p>}
    </div>
  );
}

export default Products;