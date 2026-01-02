import { useEffect, useState } from "react";

function Products() {
  const [flag, setFlag] = useState(false);
  const [count, setCount] = useState(0);
  const [buttonStyle, setButtonStyle] = useState({
    backgroundColor: "blue",
    color: "white",
    padding: "10px",
    borderRadius: "5px",
    border: "none",
    cursor: "pointer",
  });

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const toggleText = () => {
    setFlag(!flag);
  };

  useEffect(() => {
    if (count === 5) {
      setButtonStyle(prev => ({
        ...prev,
        backgroundColor: "green",
      }));
    }
  }, [count]); // runs only when count changes

  useEffect(()=> {
    const id = setInterval(()=>{
        console.log("Interval running");
    },1000)

    return () => {
        clearInterval(id);
    }
  },[])

  return (
    <>
      <div>
        <h2>Products Page</h2>

        {flag && <p>Welcome to the products page!</p>}

        <button onClick={toggleText}>Toggle Greeting</button>

        <button onClick={handleIncrement} style={buttonStyle}>
          Increment
        </button>

        <p>Count is : {count}</p>
      </div>
    </>
  );
}

export default Products;
