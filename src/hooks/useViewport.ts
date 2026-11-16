import { useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};
const snapshot = () => `${window.innerWidth}x${window.innerHeight}`; // 문자열이라 값이 같으면 리렌더 안 함

export function useViewport() {
  const [w, h] = useSyncExternalStore(subscribe, snapshot).split("x").map(Number);
  return { w, h };
}
