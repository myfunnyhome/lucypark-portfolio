import { useTranslation } from "react-i18next";
import { COMPANIES, type Company } from "../../lib/constants";
import { formatDuration, monthsBetween, rangeLabel } from "../../utils/period";
import Window from "../Window";

type FrameProps = Omit<React.ComponentProps<typeof Window>, "title" | "children" | "status">;

const JOBS = Object.entries(COMPANIES) as [Company, (typeof COMPANIES)[Company]][];

export default function ExperienceWindow(frame: FrameProps) {
  const { t } = useTranslation();
  const months = JOBS.map(([, c]) => monthsBetween(c.from, c.to));
  const total = months.reduce((a, b) => a + b, 0);

  return (
    <Window
      title={t("ui.expTitle")}
      status={t("ui.expTotal", { dur: formatDuration(total, t) })}
      className="win--exp"
      {...frame}
    >
      <div className="exp-grid table-head">
        <span>{t("ui.colCompany")}</span>
        <span>{t("ui.colRole")}</span>
        <span>{t("ui.colWhen")}</span>
        <span>{t("ui.colDur")}</span>
      </div>
      <ul className="exp-body selectable">
        {JOBS.map(([key, c], i) => (
          <li key={key} className="exp-grid exp-row">
            <span className="exp-company">{c.name}</span>
            <span className="exp-role">{t(`exp.${key}.role`)}</span>
            <span className="tabular exp-period">{rangeLabel(c.from, c.to, t)}</span>
            <span className="exp-dur">{formatDuration(months[i], t)}</span>
          </li>
        ))}
      </ul>
    </Window>
  );
}
