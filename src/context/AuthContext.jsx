import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

const FAKE_USER = {
  email: "admin@example.com",
  role: "admin",
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("auth_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password, remember) =>
    new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === "admin@example.com" && password === "admin123") {
          setUser(FAKE_USER);
          if (remember) {
            localStorage.setItem("auth_user", JSON.stringify(FAKE_USER));
          }
          resolve();
        } else {
          reject("Invalid credentials");
        }
      }, 800);
    });

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, loading, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};
