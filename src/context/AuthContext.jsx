import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import api from "../services/api";

const AuthContext = createContext();

export default AuthContext;

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ============================
  // Login
  // ============================
  const loginUser = async (email, password) => {
    try {
      const res = await api.post("/login", {
        email,
        password,
      });

      const token = res.data.access_token;

      Cookies.set("token", token, { expires: 7 });

      api.defaults.headers.common[
        "Authorization"
      ] = `Bearer ${token}`;

      const userRes = await api.get("/user");

      setUser(userRes.data);

      navigate("/");

      return Promise.resolve();
    } catch (err) {
      return Promise.reject(
        err.response?.data?.message || "Login Failed"
      );
    }
  };

  // ============================
  // Register
  // ============================
  const signupUser = async (userData) => {
    try {
      await api.post("/register", userData);

      navigate("/login");

      return Promise.resolve();
    } catch (err) {
      return Promise.reject(
        err.response?.data?.message || "Register Failed"
      );
    }
  };

  // ============================
  // Logout
  // ============================
  const logoutUser = async () => {
    try {
      await api.post("/logout");
    } catch (e) {}

    Cookies.remove("token");

    delete api.defaults.headers.common.Authorization;

    setUser(null);

    navigate("/login");
  };

  // ============================
  // Check Login
  // ============================
  useEffect(() => {
    const checkUser = async () => {
      const token = Cookies.get("token");

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        api.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${token}`;

        const res = await api.get("/user");

        setUser(res.data);
      } catch (err) {
        Cookies.remove("token");
        delete api.defaults.headers.common.Authorization;
      }

      setLoading(false);
    };

    checkUser();
  }, []);

  const contextData = {
    user,
    loginUser,
    signupUser,
    logoutUser,
    loading,
    token: Cookies.get("token"),
  };

  return (
    <AuthContext.Provider value={contextData}>
      {!loading && children}
    </AuthContext.Provider>
  );
};