"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import {
  AUTH_MODE_STORAGE_KEY,
  INACTIVITY_TIMEOUT_MS,
  LAST_ACTIVE_STORAGE_KEY,
  type AuthStatus,
  type AuthUser,
  type UserEligibilityProfile,
} from "@/types/auth";

interface AuthContextValue {
  status: AuthStatus;
  user: AuthUser | null;
  profileEditorOpen: boolean;
  setProfileEditorOpen: (open: boolean) => void;
  loginAsGuest: () => Promise<void>;
  loginUser: (payload: {
    name: string;
    password: string;
    profile?: UserEligibilityProfile;
    updateProfile?: boolean;
  }) => Promise<{ ok: boolean; error?: string }>;
  registerUser: (payload: {
    name: string;
    password: string;
    profile?: UserEligibilityProfile;
  }) => Promise<{ ok: boolean; error?: string }>;
  updateProfile: (
    profile: UserEligibilityProfile
  ) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function markClientActive(mode: "guest" | "user") {
  try {
    window.localStorage.setItem(LAST_ACTIVE_STORAGE_KEY, String(Date.now()));
    window.localStorage.setItem(AUTH_MODE_STORAGE_KEY, mode);
    document.documentElement.classList.remove("auth-locked");
  } catch {
    // Ignore storage quota errors
  }
}

function clearClientActive() {
  try {
    window.localStorage.removeItem(LAST_ACTIVE_STORAGE_KEY);
    window.localStorage.removeItem(AUTH_MODE_STORAGE_KEY);
    document.documentElement.classList.add("auth-locked");
  } catch {
    // Ignore
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [user, setUser] = useState<AuthUser | null>(null);
  const [profileEditorOpen, setProfileEditorOpen] = useState(false);

  const checkSession = useCallback(async () => {
    try {
      const savedTs = window.localStorage.getItem(LAST_ACTIVE_STORAGE_KEY);
      if (savedTs) {
        const elapsed = Date.now() - Number(savedTs);
        if (Number.isFinite(elapsed) && elapsed > INACTIVITY_TIMEOUT_MS) {
          await fetch("/api/auth/logout", { method: "POST" });
          clearClientActive();
          setUser(null);
          setStatus("unauthenticated");
          return;
        }
      }

      const res = await fetch("/api/auth/me", { cache: "no-store" });
      const data = (await res.json()) as {
        status: "unauthenticated" | "guest" | "user";
        user: AuthUser | null;
      };

      if (data.status === "user" && data.user) {
        setUser(data.user);
        setStatus("user");
        markClientActive("user");
      } else if (data.status === "guest") {
        setUser(null);
        setStatus("guest");
        markClientActive("guest");
      } else {
        setUser(null);
        setStatus("unauthenticated");
        clearClientActive();
      }
    } catch {
      setUser(null);
      setStatus("unauthenticated");
    }
  }, []);

  // Synchronously reveal the auth gate before paint when local storage shows no active session,
  // preventing any home-screen flash on initial load or locale switches inside the login modal.
  useLayoutEffect(() => {
    try {
      const savedMode = window.localStorage.getItem(AUTH_MODE_STORAGE_KEY);
      const savedTs = Number(
        window.localStorage.getItem(LAST_ACTIVE_STORAGE_KEY) || "0"
      );
      const expired =
        !savedTs ||
        !Number.isFinite(savedTs) ||
        Date.now() - savedTs > INACTIVITY_TIMEOUT_MS;
      if (!savedMode || expired) {
        document.documentElement.classList.add("auth-locked");
        setStatus("unauthenticated");
      } else {
        document.documentElement.classList.remove("auth-locked");
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    void checkSession();
  }, [checkSession]);

  // Also re-check inactivity when tab regains visibility after sitting open for days
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        const savedTs = window.localStorage.getItem(LAST_ACTIVE_STORAGE_KEY);
        if (savedTs) {
          const elapsed = Date.now() - Number(savedTs);
          if (Number.isFinite(elapsed) && elapsed > INACTIVITY_TIMEOUT_MS) {
            void checkSession();
          } else if (status === "guest" || status === "user") {
            markClientActive(status);
          }
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [checkSession, status]);

  const loginAsGuest = useCallback(async () => {
    const res = await fetch("/api/auth/guest", { method: "POST" });
    if (res.ok) {
      setUser(null);
      setStatus("guest");
      markClientActive("guest");
    }
  }, []);

  const loginUser = useCallback(
    async (payload: {
      name: string;
      password: string;
      profile?: UserEligibilityProfile;
      updateProfile?: boolean;
    }) => {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        user?: AuthUser;
        error?: string;
      };
      if (!res.ok || !data.user) {
        return { ok: false, error: data.error || "Login failed." };
      }
      setUser(data.user);
      setStatus("user");
      markClientActive("user");
      return { ok: true };
    },
    []
  );

  const registerUser = useCallback(
    async (payload: {
      name: string;
      password: string;
      profile?: UserEligibilityProfile;
    }) => {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        user?: AuthUser;
        error?: string;
      };
      if (!res.ok || !data.user) {
        return { ok: false, error: data.error || "Registration failed." };
      }
      setUser(data.user);
      setStatus("user");
      markClientActive("user");
      return { ok: true };
    },
    []
  );

  const updateProfile = useCallback(async (profile: UserEligibilityProfile) => {
    const res = await fetch("/api/auth/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    const data = (await res.json()) as {
      user?: AuthUser;
      error?: string;
    };
    if (!res.ok || !data.user) {
      return { ok: false, error: data.error || "Failed to update details." };
    }
    setUser(data.user);
    markClientActive("user");
    return { ok: true };
  }, []);

  const logout = useCallback(async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    clearClientActive();
    setProfileEditorOpen(false);
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        status,
        user,
        profileEditorOpen,
        setProfileEditorOpen,
        loginAsGuest,
        loginUser,
        registerUser,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
