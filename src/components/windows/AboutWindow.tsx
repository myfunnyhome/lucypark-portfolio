import { useTranslation } from "react-i18next";
import { CONTACT } from "../../lib/constants";
import AquaLink from "../AquaLink";
import { CatIcon } from "../icons";
import Window from "../Window";

type AboutWindowProps = Omit<React.ComponentProps<typeof Window>, "title" | "children" | "status">;

export default function AboutWindow(frame: AboutWindowProps) {
  const { t } = useTranslation();

  return (
    <Window title={t("ui.aboutTitle")} className="win--about" {...frame}>
      <div className="about-body selectable">
        <div className="about-head">
          <CatIcon width={104} height={96} alt={t("about.photoAlt")} />
          <div className="about-name">
            <h3>{t("about.name")}</h3>
            <p>{t("about.title")}</p>
          </div>
        </div>
        <div className="divider" />
        <div className="about-text">
          <p className="about-lead">{t("about.i1")}</p>
          <p>{t("about.i2")}</p>
          <p>{t("about.i3")}</p>
          <p>{t("about.i4")}</p>
        </div>
        <div className="link-row">
          <AquaLink variant="primary" href={CONTACT.email}>
            Email
          </AquaLink>
          <AquaLink href={CONTACT.github}>GitHub</AquaLink>
          {/* CV 임시 숨김 — 다시 열려면 주석 해제
          <AquaLink href={CONTACT.cv} download={CONTACT.cvFileName}>
            {t("about.cv")}
          </AquaLink> */}
        </div>
      </div>
    </Window>
  );
}
