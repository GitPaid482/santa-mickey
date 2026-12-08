import { useSyncExternalStore } from "react";

/*
 * "Entered" flips to true the moment a visitor gets past the grown-up question
 * (or right away for returning grown-ups). The opening animations wait for it,
 * so they play when the site is actually revealed, not behind the gate.
 */
let entered = false;
const listeners = new Set<() => void>();

export const markEntered = () => {
  if (entered) return;
  entered = true;
  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const getSnapshot = () => entered;
const getServerSnapshot = () => false;

export const useEntered = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
