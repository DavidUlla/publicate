import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { SESSION_STORAGE_KEY } from "@/lib/constants";
import { MOCK_USERS, type MockUser } from "@/data/mockUsers";

export type SessionUser = Omit<MockUser, "password">;

type AuthContextValue = {
  user: SessionUser | null;
  loading: boolean;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (user: SessionUser) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore
    }
    setLoading(false);
  }, []);

  const persist = (u: SessionUser | null) => {
    setUser(u);
    if (u) localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(u));
    else localStorage.removeItem(SESSION_STORAGE_KEY);
  };

  const login: AuthContextValue["login"] = (email, password) => {
    const found = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { ok: false, error: "Email o contraseña incorrectos" };
    const { password: _pw, ...session } = found;
    persist(session);
    return { ok: true };
  };

  const register: AuthContextValue["register"] = (newUser) => {
    persist(newUser);
  };

  const logout = () => persist(null);

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
