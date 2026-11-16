import { useSyncExternalStore } from "react";

export const MOBILE_QUERY = "(max-width: 767px)"; // desktop.css 의 @media 와 같은 값

export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
  );
}
