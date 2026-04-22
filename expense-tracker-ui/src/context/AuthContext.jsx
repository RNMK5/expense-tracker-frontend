import { createContext, useContext, useEffect, useState } from "react";
import API from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("expenseUser");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const [loading, setLoading] = useState(false);

  const register = async (formData) => {
    setLoading(true);
    try {
      const { data } = await API.post("/auth/register", formData);
      localStorage.setItem("expenseUser", JSON.stringify(data.data));
      setUser(data.data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Registration failed",
      };
    } finally {
      setLoading(false);
    }
  };

  const login = async (formData) => {
    setLoading(true);
    try {
      const { data } = await API.post("/auth/login", formData);
      localStorage.setItem("expenseUser", JSON.stringify(data.data));
      setUser(data.data);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = (updatedFields) => {
    const updatedUser = {
      ...user,
      ...updatedFields,
    };

    localStorage.setItem("expenseUser", JSON.stringify(updatedUser));
    setUser(updatedUser);

    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem("expenseUser");
    setUser(null);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("expenseUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        register,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);