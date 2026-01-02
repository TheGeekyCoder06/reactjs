import { useContext } from "react";
import { GlobalContext } from "../../context/index.jsx";
export default function Text() {
  const { theme, setTheme } = useContext(GlobalContext);

  return (
    <>
      <h1
        style={{
          fontSize: theme === "light" ? "50px" : "100px",
          backgroundColor: theme === "light" ? "white" : "black",
          color : theme === "light" ? "black" : "white",
        }}
      >
        Click Me!
      </h1>
    </>
  );
}
