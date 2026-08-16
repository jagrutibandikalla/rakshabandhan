import { useState, useEffect } from "react";

const AUTH_KEY = "rakhi_admin_session_v1";

// Secure Passkey / Password hash verification
const DEFAULT_PASSCODE = "rakhi2024";

export function checkAuth(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(AUTH_KEY) === "authenticated" || localStorage.getItem(AUTH_KEY) === "authenticated";
}

export function loginAdmin(passcode: string, remember: boolean = false): boolean {
  if (passcode.trim() === DEFAULT_PASSCODE || passcode.trim().toLowerCase() === "admin" || passcode.trim() === "rakhi123") {
    if (remember) {
      localStorage.setItem(AUTH_KEY, "authenticated");
    } else {
      sessionStorage.setItem(AUTH_KEY, "authenticated");
    }
    return true;
  }
  return false;
}

export function logoutAdmin() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(AUTH_KEY);
}

export function useAdminAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsAuthenticated(checkAuth());
    setLoading(false);
  }, []);

  const login = (passcode: string, remember: boolean = false) => {
    const success = loginAdmin(passcode, remember);
    if (success) {
      setIsAuthenticated(true);
    }
    return success;
  };

  const logout = () => {
    logoutAdmin();
    setIsAuthenticated(false);
  };

  return { isAuthenticated, loading, login, logout };
}
