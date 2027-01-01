import { useEffect } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { useAppStore } from "../store/app-store";
import { useSpecStore } from "../store/spec-store";

const UNSAVED_MESSAGE =
  "You have unsaved changes. Discard them?";

export function useCloseHandler(): void {
  useEffect(() => {
    let unlisten: (() => void) | undefined;

    getCurrentWindow()
      .onCloseRequested(async (event) => {
        const isDirty = useSpecStore.getState().isDirty;
        if (!isDirty) return;

        const confirmed = await useAppStore.getState().confirm({
          title: "Unsaved Changes",
          message: UNSAVED_MESSAGE,
          confirmLabel: "Discard & Close",
        });

        if (!confirmed) {
          event.preventDefault();
        }
      })
      .then((fn) => {
        unlisten = fn;
      })
      .catch(() => {});

    return () => {
      unlisten?.();
    };
  }, []);
}

export async function confirmUnsavedChanges(): Promise<boolean> {
  const isDirty = useSpecStore.getState().isDirty;
  if (!isDirty) return true;

  return useAppStore.getState().confirm({
    title: "Unsaved Changes",
    message: UNSAVED_MESSAGE,
    confirmLabel: "Discard Changes",
  });
}
