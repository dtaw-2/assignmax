import { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const getUser = async () => {
    try {
      const res = await fetch("/api/getUserInfo", {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        }
      });
      setUser(res.ok ? await res.json() : null);
    } catch (err) {
      setUser(null);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUser();
  }, []);


  return (
    <AuthContext.Provider value={{ user, setUser, loading, getUser }}>
      { children }
    </AuthContext.Provider>
  );
}

export const useUser = () => useContext(AuthContext);
