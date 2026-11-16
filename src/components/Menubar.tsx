import { useTranslation } from "react-i18next";
import { useClock } from "../hooks/useClock";
import { OrbIcon } from "./icons";
import LanguageToggle from "./LanguageToggle";

const MENUS = ["File", "Edit", "View", "Go", "Window", "Help"];

export default function Menubar() {
  const { i18n } = useTranslation();
  const clock = useClock(i18n.language);

  return (
    <header className="menubar">
      <div className="menubar-left">
        <OrbIcon />
        <span className="menubar-app">Portfolio</span>
        {MENUS.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
      <div className="menubar-right">
        <LanguageToggle />
        <span className="tabular">{clock}</span>
      </div>
    </header>
  );
}
