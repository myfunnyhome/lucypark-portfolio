import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import ko from "../locales/ko.json";
import en from "../locales/en.json";

export const resources = {
  ko: { translation: ko },
  en: { translation: en },
} as const;

i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
});

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: ["ko", "en"], // ko-KR 같은 지역 코드도 ko 로 맞춰진다
    fallbackLng: "ko", // v27 부터 기본값이 false 라 명시 필요
    interpolation: { escapeValue: false }, // React 가 이스케이프함
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
