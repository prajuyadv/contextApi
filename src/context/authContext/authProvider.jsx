import React, { useState, useMemo } from "react";
import { AuthContext } from "./authContext";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const login = () => {
    setUser({
      id: 1,
      user: "praju@gmail.com",
    });
  };

  const logout = () => {
    setUser(null);
  };

  const value = useMemo(() => {
    return { user, login, logout };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
