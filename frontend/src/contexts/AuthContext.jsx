import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { loginUser, logoutUser, refreshSession, signupUser } from '../services/auth.service.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [expiresAt, setExpiresAt] = useState(null);
  const bootstrapPromise = useRef(null);

  const acceptAuth = useCallback((result) => {
    setUser(result.user);
    setAccessToken(result.accessToken);
    setExpiresAt(Date.now() + result.accessTokenExpiresIn * 1000);
    return result.user;
  }, []);

  const login = useCallback(async (credentials) => {
    return acceptAuth(await loginUser(credentials));
  }, [acceptAuth]);

  const signup = useCallback(async (details) => {
    return acceptAuth(await signupUser(details));
  }, [acceptAuth]);

  const logout = useCallback(async () => {
    try {
      await logoutUser();
    } finally {
      setUser(null);
      setAccessToken(null);
      setExpiresAt(null);
    }
  }, []);

  const renewSession = useCallback(async () => {
    try {
      acceptAuth(await refreshSession());
    } catch {
      setUser(null);
      setAccessToken(null);
      setExpiresAt(null);
    }
  }, [acceptAuth]);

  useEffect(() => {
    if (!bootstrapPromise.current) {
      bootstrapPromise.current = refreshSession()
        .then(acceptAuth)
        .catch(() => null)
        .finally(() => setIsLoading(false));
    }
  }, [acceptAuth]);

  useEffect(() => {
    if (!accessToken || !expiresAt) return undefined;
    const timeoutId = window.setTimeout(renewSession, Math.max(0, expiresAt - Date.now() - 60_000));
    return () => window.clearTimeout(timeoutId);
  }, [accessToken, expiresAt, renewSession]);

  return (
    <AuthContext.Provider value={{ user, accessToken, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
