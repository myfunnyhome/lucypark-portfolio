import { useEffect, useState } from "react";

// 메뉴바 시계: "금 오전 8:25" / "Fri 8:25 AM"
export function useClock(lang: string) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(id);
  }, []);
  const weekday = now.toLocaleDateString(lang, { weekday: "short" });
  const time = now.toLocaleTimeString(lang, { hour: "numeric", minute: "2-digit" });
  return `${weekday} ${time}`;
}
