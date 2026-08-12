import { useState, useEffect, useCallback } from "react";
import { User, getCurrentUser, setCurrentUser, getUsers, saveUser } from "@/lib/store";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getCurrentUser());
    setLoading(false);
  }, []);

  const login = useCallback((email: string, password: string): boolean => {
    const users = getUsers();
    const found = users.find((u) => u.email === email);
    if (found) {
      setCurrentUser(found);
      setUser(found);
      return true;
    }
    return false;
  }, []);

  const register = useCallback((name: string, email: string, _password: string): boolean => {
    const users = getUsers();
    if (users.find((u) => u.email === email)) return false;
    const newUser: User = { id: crypto.randomUUID(), name, email, createdAt: new Date().toISOString() };
    saveUser(newUser);
    setCurrentUser(newUser);
    setUser(newUser);
    return true;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setUser(null);
  }, []);

  return { user, loading, login, register, logout };
}
