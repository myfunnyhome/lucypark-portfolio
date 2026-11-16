import type { TFunction } from "i18next";

// "2025.02" ~ "2026.03" → 13. to 가 없으면 now 기준 (재직 중).
export function monthsBetween(from: string, to?: string, now = new Date()): number {
  const [fy, fm] = from.split(".").map(Number);
  const [ty, tm] = to ? to.split(".").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return (ty - fy) * 12 + (tm - fm);
}

// 13 → "1년 1개월" / "1 yr 1 mo". 0인 단위는 생략.
export function formatDuration(total: number, t: TFunction): string {
  const years = Math.floor(total / 12);
  const months = total % 12;
  return [years ? t("ui.years", { count: years }) : "", months || !years ? t("ui.months", { count: months }) : ""]
    .filter(Boolean)
    .join(" ");
}

// "2025.02 - 2026.03" / "2026.03 - 현재"
export function rangeLabel(from: string, to: string | undefined, t: TFunction): string {
  return `${from} - ${to ?? t("ui.now")}`;
}
