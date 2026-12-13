"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type AdminSaveActions = {
  onSaveDraft?: () => void | Promise<void>;
  onPublish?: () => void | Promise<void>;
  saveDraftLabel?: string;
  publishLabel?: string;
  busy?: boolean;
};

type AdminSaveContextValue = AdminSaveActions & {
  setActions: (actions: AdminSaveActions) => void;
  clearActions: () => void;
};

const AdminSaveContext = createContext<AdminSaveContextValue | null>(null);

export function AdminSaveProvider({ children }: { children: ReactNode }) {
  const [actions, setActionsState] = useState<AdminSaveActions>({});

  const setActions = useCallback((next: AdminSaveActions) => {
    setActionsState((prev) => ({ ...prev, ...next }));
  }, []);

  const clearActions = useCallback(() => {
    setActionsState({});
  }, []);

  const value = useMemo(
    () => ({ ...actions, setActions, clearActions }),
    [actions, setActions, clearActions],
  );

  return <AdminSaveContext.Provider value={value}>{children}</AdminSaveContext.Provider>;
}

export function useAdminSave() {
  const ctx = useContext(AdminSaveContext);
  if (!ctx) throw new Error("useAdminSave must be used within AdminSaveProvider");
  return ctx;
}

export function useRegisterAdminSave(actions: AdminSaveActions) {
  const { setActions, clearActions } = useAdminSave();

  useEffect(() => {
    setActions(actions);
    return () => clearActions();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- register page handlers
  }, [
    actions.onSaveDraft,
    actions.onPublish,
    actions.saveDraftLabel,
    actions.publishLabel,
    actions.busy,
  ]);
}