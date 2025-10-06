import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [showPortfolio, setShowPortfolio] = useState(false);
  const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  useEffect(() => {
    // Check for existing authentication on page load
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");

    if (token && userData) {
      try {
        const user = JSON.parse(userData);
        setUser(user);
        setShowPortfolio(true);
        setShowAuth(false);
      } catch (error) {
        // Invalid user data, clear tokens
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        setShowPortfolio(false);
        setShowAuth(true);
      }
    } else {
      // No existing session, show auth form
      setUser(null);
      setShowPortfolio(false);
      setShowAuth(true);
    }

    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const response = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch (_) {
        // ignore parse error
      }

      if (!response.ok) {
        const message = data?.error || response.statusText || "Login failed";
        throw new Error(message);
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      setShowAuth(false);
      setShowPortfolio(true);

      return { success: true };
    } catch (error) {
      // Clear any existing invalid tokens on login failure
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      setShowPortfolio(false);
      setShowAuth(true);
      return { success: false, error: error?.message || "Network error while logging in" };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await fetch(`${API_BASE}/api/auth/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      let data = {};
      try {
        data = await response.json();
      } catch (_) {
        // ignore parse error
      }

      if (!response.ok) {
        const message = data?.error || response.statusText || "Signup failed";
        throw new Error(message);
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      setShowAuth(false);
      setShowPortfolio(true);

      return { success: true };
    } catch (error) {
      // Clear any existing invalid tokens on signup failure
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      setShowPortfolio(false);
      setShowAuth(true);
      return { success: false, error: error?.message || "Network error while signing up" };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setShowPortfolio(false);
    setShowAuth(true);
  };

  const showLoginForm = () => {
    setShowAuth(true);
    setShowPortfolio(false);
  };

  // Check if user is admin
  const isAdmin =
    user &&
    (user.email === "nivi422@gmail.com" || user.email === "admin@example.com");

  const value = {
    user,
    loading,
    showAuth,
    showPortfolio,
    isAdmin,
    login,
    signup,
    logout,
    showLoginForm,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
