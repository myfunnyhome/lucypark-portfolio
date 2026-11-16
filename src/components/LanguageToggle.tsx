import { useTranslation } from "react-i18next";

const LANGS = [
  { code: "ko", label: "KO" },
  { code: "en", label: "EN" },
] as const;

export default function LanguageToggle() {
  const { t, i18n } = useTranslation();

  return (
    <div className="lang-toggle" role="group" aria-label={t("ui.langAria")}>
      {LANGS.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          className="lang-btn"
          aria-pressed={i18n.resolvedLanguage === code}
          onClick={() => i18n.changeLanguage(code)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
