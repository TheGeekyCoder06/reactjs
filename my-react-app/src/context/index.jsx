import { createContext , useState } from "react";

export const GlobalContext = createContext(null);

function GlobalProvider({ children }) {

  const [theme , setTheme] = useState('light');

  return (
    <GlobalContext.Provider value={{theme , setTheme}}>
      {children}
    </GlobalContext.Provider>
  );
}

export default GlobalProvider;
