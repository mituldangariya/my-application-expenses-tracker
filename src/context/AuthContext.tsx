import { createContext, useContext, useState } from "react";

interface User {
  id?: string;   // keep optional (no breaking)
  name: string;
  email: string;
  role: "user" | "admin";
}

interface StoredUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email: string, password: string): boolean => {

    if (email === "admin@gmail.com" && password === "admin@123") {
      const admin = { name: "Admin", email, role: "admin" };
      setUser(admin);
      localStorage.setItem("user", JSON.stringify(admin));
      return true;
    }

    const users: StoredUser[] = JSON.parse(
      localStorage.getItem("users") || "[]"
    );

    const found = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!found) return false;

    const logged = {
      id: found.id,
      name: found.name,
      email: found.email,
      role: "user",
    };

    setUser(logged);
    localStorage.setItem("user", JSON.stringify(logged));

    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside provider");
  return ctx;
};