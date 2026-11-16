import type ko from "../locales/ko.json";

// t("ui.projTitle") 같은 키를 자동완성/검사한다. 기준 언어는 ko.
declare module "i18next" {
  interface CustomTypeOptions {
    resources: { translation: typeof ko };
  }
}
