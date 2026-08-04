import { useCallback, useEffect, useState } from "react";
import { ROLES, type Role, type RoleId } from "./medauth";

const KEY = "medauth.role";

export function useRole() {
  const [roleId, setRoleId] = useState<RoleId>("pharmacy");

  useEffect(() => {
    const stored = window.localStorage.getItem(KEY) as RoleId | null;
    if (stored && ROLES.some((r) => r.id === stored)) setRoleId(stored);
  }, []);

  const changeRole = useCallback((id: RoleId) => {
    setRoleId(id);
    window.localStorage.setItem(KEY, id);
  }, []);

  const role = ROLES.find((r) => r.id === roleId) as Role;
  return { role, roleId, changeRole };
}
