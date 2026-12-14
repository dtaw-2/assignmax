import { createContext, useContext, useState, useEffect } from "react";
import { useUser } from "./AuthContext";
const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const { user, setUser } = useUser();
  const theme = user?.theme;

  const selectTheme = async () => {
     if (!user?.id) return;
    const newTheme = theme === "Light" ? "Dark" : "Light";

    try {
      const res = await fetch(`/api/updateTheme?user_id=${user?.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme: newTheme }),
      });
      const data = await res.json();
      if (!res.ok) {
        console.error(data.error);
        return;
      }
      setUser((prev) => ({
              ...prev,
              theme: data.theme,
            }));
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ selectTheme, theme }}>
      { children }
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
