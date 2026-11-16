import { useTranslation } from "react-i18next";
import { COMPANIES, type Company } from "../lib/constants";
import { CATEGORIES, countIn, type Place } from "../utils/projects";
import { SideFolderIcon } from "./icons";

const COMPANY_KEYS = Object.keys(COMPANIES) as Company[];

interface SidebarProps {
  place: Place;
  onPlaceChange: (p: Place) => void;
}

// Panel / Sidebar
export default function Sidebar({ place, onPlaceChange }: SidebarProps) {
  const { t } = useTranslation();

  const item = (key: Place, label: string) => (
    <button
      key={key}
      type="button"
      className="side-btn"
      aria-pressed={place === key}
      onClick={() => onPlaceChange(key)}
    >
      <span className="side-btn-label">
        <SideFolderIcon />
        <span className="ellipsis">{label}</span>
      </span>
      <span className="side-btn-count">{countIn(key)}</span>
    </button>
  );

  return (
    <div className="sidebar aqua-scroll">
      <p className="side-head">{t("ui.sideHead1")}</p>
      {item("all", t("ui.all"))}
      {CATEGORIES.map((c) => item(c, t(`ui.kind.${c}`)))}
      <p className="side-head side-head--gap">{t("ui.sideHead2")}</p>
      {COMPANY_KEYS.map((c) => item(c, COMPANIES[c].name))}
    </div>
  );
}
