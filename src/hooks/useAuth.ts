import { useState } from "react";
import { api } from "../api/client";

interface AuthResponse {
  token: string;
}

export function useAuth() {
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function register(email: string, password: string) {
    setLoading(true);
    setError(null);
    try {
      const { token } = await api.post<AuthResponse>("/auth/register", { email, password });
      localStorage.setItem("token", token);
      setToken(token);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  async function login(email: string, password: string) {
    setLoading(true);
    setError(null);
    try {
      const { token } = await api.post<AuthResponse>("/auth/login", { email, password });
      localStorage.setItem("token", token);
      setToken(token);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return { token, error, loading, register, login, logout, isLoggedIn: !!token };
}
