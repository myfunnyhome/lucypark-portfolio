import { useTranslation } from "react-i18next";
import { COMPANIES, type Project } from "../lib/constants";
import { rangeLabel } from "../utils/period";

// 팀: "2026.08.26 - 10.16 (7주)" / Shopify: 회사 기간 / 회사 미지정: "-"
export function useProjectPeriod() {
  const { t } = useTranslation();
  return (p: Project) => {
    if (p.period) return p.weeks ? `${p.period} (${t("ui.weeks", { count: p.weeks })})` : p.period;
    if (p.company) return rangeLabel(COMPANIES[p.company].from, COMPANIES[p.company].to, t);
    return "-";
  };
}
