import { useSyncExternalStore } from "react";

export type Theme = "dark" | "light";

let current: Theme =
  typeof document !== "undefined" && document.documentElement.dataset.theme === "light"
    ? "light"
    : "dark";

const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getSnapshot(): Theme {
  return current;
}

function toggleTheme() {
  current = current === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = current;
  try {
    localStorage.setItem("cadence-theme", current);
  } catch {
    /* private mode — ignore */
  }
  listeners.forEach((l) => l());
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "dark" as Theme);
  return { theme, toggle: toggleTheme };
}
