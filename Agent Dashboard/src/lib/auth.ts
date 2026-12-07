export type UserRole = "agent" | "manager";

export interface AuthSession {
  isLoggedIn: boolean;
  name: string;
  userId: string;
  role: UserRole;
}

const STORAGE_KEYS = {
  loggedIn: "agent_logged_in",
  name: "agent_name",
  userId: "agent_id",
  role: "agent_role",
} as const;

export function inferRoleFromId(userId: string): UserRole | null {
  const normalized = userId.trim().toUpperCase();
  if (!normalized) return null;
  if (normalized.startsWith("MGR") || normalized.includes("MANAGER")) {
    return "manager";
  }
  if (normalized.startsWith("AGT") || normalized.includes("AGENT")) {
    return "agent";
  }
  return null;
}

export function getAuthSession(): AuthSession {
  const isLoggedIn = localStorage.getItem(STORAGE_KEYS.loggedIn) === "true";
  const name = localStorage.getItem(STORAGE_KEYS.name) || "User";
  const userId = localStorage.getItem(STORAGE_KEYS.userId) || "";
  const storedRole = localStorage.getItem(STORAGE_KEYS.role);
  const role: UserRole =
    storedRole === "manager" || storedRole === "agent"
      ? storedRole
      : inferRoleFromId(userId) ?? "agent";

  return { isLoggedIn, name, userId, role };
}

export function loginUser(name: string, userId: string, role: UserRole): AuthSession {
  const trimmedName = name.trim();
  const trimmedId = userId.trim();

  localStorage.setItem(STORAGE_KEYS.loggedIn, "true");
  localStorage.setItem(STORAGE_KEYS.name, trimmedName);
  localStorage.setItem(STORAGE_KEYS.userId, trimmedId);
  localStorage.setItem(STORAGE_KEYS.role, role);

  return {
    isLoggedIn: true,
    name: trimmedName,
    userId: trimmedId,
    role,
  };
}

export function logoutUser(): void {
  localStorage.removeItem(STORAGE_KEYS.loggedIn);
  localStorage.removeItem(STORAGE_KEYS.name);
  localStorage.removeItem(STORAGE_KEYS.userId);
  localStorage.removeItem(STORAGE_KEYS.role);
}
