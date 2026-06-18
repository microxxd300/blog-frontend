import { createContext, useContext, useEffect, useState } from "react";
import { auth, tokens } from "../lib/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false); // have we checked the stored token yet?

  useEffect(() => {
    if (!tokens.access) {
      setReady(true);
      return;
    }
    auth
      .me()
      .then(setUser)
      .catch(() => {
        tokens.clear();
        setUser(null);
      })
      .finally(() => setReady(true));
  }, []);

  async function login(username, password) {
    await auth.login(username, password);
    setUser(await auth.me());
  }

  async function register(form) {
    await auth.register(form);
    await login(form.username, form.password);
  }

  function logout() {
    auth.logout();
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, ready, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
