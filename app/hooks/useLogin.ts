import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/authService";

export function useLogin() {
  const { authenticate } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function login(username: string, password: string) {
    setIsLoading(true);
    setError(null);

    try {
      const data = await loginUser(username, password);

      authenticate(data.token);

      return true;
    } catch (error) {
      setError(error instanceof Error ? error.message : "Une erreur est survenue.");

      return false;
    } finally {
      setIsLoading(false);
    }
  }

  return {
    login,
    isLoading,
    error,
  };
}