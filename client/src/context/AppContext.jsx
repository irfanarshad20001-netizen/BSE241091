import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import api, { setAuthToken } from "../lib/api.js";

const AppContext = createContext(null);

export function AppContextProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("imagify-token"));
  const [user, setUser] = useState(null);
  const [credits, setCredits] = useState(0);

  const refreshCredits = useCallback(async () => {
    if (!token) return;
    const { data } = await api.get("/api/user/credits");
    setCredits(data.credits);
    setUser(data.user);
  }, [token]);

  useEffect(() => {
    setAuthToken(token);
    if (token) {
      refreshCredits().catch(() => {
        localStorage.removeItem("imagify-token");
        setToken(null);
        setUser(null);
        setCredits(0);
      });
    } else {
      setAuthToken(null);
      setUser(null);
      setCredits(0);
    }
  }, [token, refreshCredits]);

  const signIn = useCallback((authToken, profile) => {
    localStorage.setItem("imagify-token", authToken);
    setAuthToken(authToken);
    setToken(authToken);
    setUser(profile);
    setCredits(profile.credits);
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem("imagify-token");
    setAuthToken(null);
    setToken(null);
    setUser(null);
    setCredits(0);
  }, []);

  const value = useMemo(
    () => ({ token, user, credits, refreshCredits, signIn, signOut }),
    [token, user, credits, refreshCredits, signIn, signOut],
  );
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used inside AppContextProvider");
  return context;
}
