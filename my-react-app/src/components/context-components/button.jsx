import { useContext } from "react";
import { GlobalContext } from "../../context/index.jsx";
export default function Button() {
    const { theme, setTheme } = useContext(GlobalContext);

    function toggleTheme() {
        setTheme(theme === "light" ? "dark" : "light");
    }

    return (
        <button onClick={toggleTheme}>Click Me</button>
    );
} 