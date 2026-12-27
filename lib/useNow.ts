"use client";

import { useSyncExternalStore } from "react";

const STEP = 20_000;

function subscribe(notify: () => void) {
  const timer = setInterval(notify, STEP / 4);
  return () => clearInterval(timer);
}

/** The current time in 20 second steps, or null while the page is still server HTML. */
export function useNow(): number | null {
  return useSyncExternalStore(subscribe, () => Math.floor(Date.now() / STEP) * STEP, () => null);
}
