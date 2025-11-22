import axios from "axios";
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // new

  const login = (userData) => setUser(userData);
  const logout = () => {
    setUser(null);
    axios.get("http://localhost:4000/api/user/logout", { withCredentials: true });
  };

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/user/me", { withCredentials: true })
      .then((res) => {
        if (res.data.loggedIn) setUser(res.data.user);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false)); // stop loading
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
