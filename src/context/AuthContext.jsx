import { useCallback, useMemo, useState } from "react";
import { INITIAL_MOCK_USERS } from "@/features/auth/data/mockUsers";
import { AuthContext } from "./useAuth";

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(INITIAL_MOCK_USERS);
  const [currentUser, setCurrentUser] = useState(null);

  const registerUser = useCallback((newUser) => {
    setUsers((prev) => [...prev, newUser]);
  }, []);

  const login = useCallback((user) => {
    setCurrentUser(user);
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
  }, []);

  const syncUserState = useCallback((updater) => {
    setCurrentUser((prevUser) => {
      if (!prevUser) return null;
      const nextUser = updater(prevUser);

      setUsers((prevUsers) =>
        prevUsers.map((u) =>
          u.email.toLowerCase() === prevUser.email.toLowerCase() ? nextUser : u,
        ),
      );

      return nextUser;
    });
  }, []);

  const saveProfile = useCallback(
    (updatedFields) => {
      syncUserState((prev) => ({ ...prev, ...updatedFields }));
    },
    [syncUserState],
  );

  const resetPassword = useCallback(
    (newPassword) => {
      syncUserState((prev) => ({ ...prev, password: newPassword }));
    },
    [syncUserState],
  );

  const value = useMemo(
    () => ({
      users,
      currentUser,
      registerUser,
      login,
      logout,
      saveProfile,
      resetPassword,
    }),
    [
      users,
      currentUser,
      registerUser,
      login,
      logout,
      saveProfile,
      resetPassword,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
