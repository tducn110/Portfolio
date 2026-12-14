import { useSyncExternalStore } from "react";

const phone = matchMedia("(max-width: 1099px)");

function subscribe(update: () => void) {
  phone.addEventListener("change", update);
  return () => phone.removeEventListener("change", update);
}

export function usePhone() {
  return useSyncExternalStore(subscribe, () => phone.matches);
}
