import { createContext, useContext, useMemo, useState } from "react";
import * as auth from "../api/authService";
import { getProblemDetailsMessage } from "../utils/errors";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [isAuthenticated, setAuthenticated] = useState(!!localStorage.getItem("token"));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  async function login(email, password) {
    setBusy(true); setError(null);
    try { await auth.login(email, password); setAuthenticated(true); }
    catch (e) { setError(getProblemDetailsMessage(e)); throw e; }
    finally { setBusy(false); }
  }
  function logout() { auth.logout(); setAuthenticated(false); }
  const value = useMemo(() => ({ isAuthenticated, busy, error, login, logout }), [isAuthenticated, busy, error]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){ const ctx = useContext(AuthContext); if(!ctx) throw new Error("useAuth must be used within AuthProvider"); return ctx; }
