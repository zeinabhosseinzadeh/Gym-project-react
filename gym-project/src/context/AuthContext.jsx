import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AuthContext = createContext();

const API_URL = "http://localhost:1337/api";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [jwt, setJwt] = useState(localStorage.getItem("jwt") || null);

  useEffect(() => {
    if (jwt) {
      axios
        .get(`${API_URL}/users/me`, {
          headers: { Authorization: `Bearer ${jwt}` },
        })
        .then((res) => setUser(res.data))
        .catch(() => {
          setUser(null);
          setJwt(null);
          localStorage.removeItem("jwt");
        });
    }
  }, [jwt]);

  const login = async (identifier, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/local`, {
        identifier,
        password,
      });
      setJwt(res.data.jwt);
      localStorage.setItem("jwt", res.data.jwt);
      setUser(res.data.user);
      return true;
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);
      return false;
    }
  };

  const signup = async (username, email, password) => {
    try {
      const res = await axios.post(`${API_URL}/auth/local/register`, {
        username,
        email,
        password,
      });
      setJwt(res.data.jwt);
      localStorage.setItem("jwt", res.data.jwt);
      setUser(res.data.user);
      return true;
    } catch (err) {
      console.error("Signup failed:", err.response?.data || err.message);
      return false;
    }
  };

  const logout = () => {
    setJwt(null);
    setUser(null);
    localStorage.removeItem("jwt");
  };

  return (
    <AuthContext.Provider value={{ user, jwt, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}