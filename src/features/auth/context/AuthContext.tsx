import { createContext, useContext, useMemo, useState } from "react";
import api from "../../../api/axios";

export type AuthUser = {
  role: string;
  id?: string | number;
  name?: string;
  email?: string;
  [key: string]: unknown;
};

type AuthContextValue = {
  user: AuthUser | null;
  isAuthenticated: boolean;
  setUser: (user: AuthUser | null) => void;
  clearUser: () => void;
};

const AUTH_USER_STORAGE_KEY = "billora_auth_user";
const AUTH_TOKEN_STORAGE_KEY = "billora_access_token";

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(AUTH_USER_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    if (typeof (parsed as { role?: unknown }).role !== "string") return null;

    return parsed as AuthUser;
  } catch {
    return null;
  }
}

function restoreTokenHeader() {
  const token = localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  }
}

// Restore token on module load so requests after page refresh are authenticated
restoreTokenHeader();

export function setAccessToken(token: string) {
  localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

export function clearAccessToken() {
  localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
  delete api.defaults.headers.common["Authorization"];
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<AuthUser | null>(() => readStoredUser());

  function setUser(nextUser: AuthUser | null) {
    setUserState(nextUser);
    if (!nextUser) {
      localStorage.removeItem(AUTH_USER_STORAGE_KEY);
      return;
    }
    localStorage.setItem(AUTH_USER_STORAGE_KEY, JSON.stringify(nextUser));
  }

  function clearUser() {
    setUser(null);
    clearAccessToken();
    api.post("/auth/logout").catch(() => {});
  }

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: !!user,
      setUser,
      clearUser,
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
