import { useTranslation } from "react-i18next";
import { useProjectPeriod } from "../../hooks/useProjectPeriod";
import { COMPANIES, PROJECTS, type ProjectId } from "../../lib/constants";
import AquaLink from "../AquaLink";
import Chip from "../Chip";
import { ProjectThumb } from "../ProjectItem";
import Window from "../Window";

type FrameProps = Omit<React.ComponentProps<typeof Window>, "title" | "children" | "status">;

interface ProjectText {
  name: string;
  summary: string;
  work?: string[];
  participants?: string[];
}

// 프로젝트 상세 ("<이름> 정보")
export default function InfoWindow({ projectId, ...frame }: FrameProps & { projectId: ProjectId }) {
  const { t } = useTranslation();
  const period = useProjectPeriod();
  const p = PROJECTS.find((x) => x.id === projectId)!;
  const text = t(`projects.${p.id}`, { returnObjects: true }) as ProjectText;
  const chips = p.isFolder ? text.participants : p.tech;

  return (
    <Window title={text.name + t("ui.infoSuffix")} className="win--info" {...frame}>
      <div className="info-body aqua-scroll selectable">
        <div className="info-head">
          <span className="info-thumb">
            <ProjectThumb project={p} />
          </span>
          <div className="info-title">
            <h3>{text.name}</h3>
            <p>
              {t(`ui.kind.${p.category}`)}
              {p.badge === "wip" && t("ui.inProgress")}
            </p>
          </div>
        </div>

        <dl className="info-box info-meta">
          <dt>{t("ui.lbDesc")}</dt>
          <dd>{text.summary}</dd>
          {p.company && (
            <>
              <dt>{t("ui.lbCompany")}</dt>
              <dd>{COMPANIES[p.company].name}</dd>
            </>
          )}
          <dt>{t("ui.lbWhen")}</dt>
          <dd className="tabular">{period(p)}</dd>
        </dl>

        <div className="info-box">
          <p className="info-label">{t("ui.lbWork")}</p>
          <ul className="info-work">
            {(text.work ?? [text.summary]).map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>

        {chips && chips.length > 0 && (
          <div className="info-box">
            <p className="info-label">{t(p.isFolder ? "ui.lbParticipants" : "ui.lbTech")}</p>
            <ul className="chip-list">
              {chips.map((c) => (
                <Chip key={c}>{c}</Chip>
              ))}
            </ul>
          </div>
        )}

        {p.links && (
          <div className="link-row">
            {p.links.map((l, i) => (
              <AquaLink key={l.url} variant={i === 0 ? "primary" : "secondary"} href={l.url}>
                {t(`link.${l.kind}`)}
              </AquaLink>
            ))}
          </div>
        )}
      </div>
    </Window>
  );
}
