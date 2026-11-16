import { useTranslation } from "react-i18next";
import { STACK } from "../../lib/constants";
import Chip from "../Chip";
import Window from "../Window";

type FrameProps = Omit<React.ComponentProps<typeof Window>, "title" | "children" | "status">;

const TECH_COUNT = STACK.reduce((n, g) => n + g.items.length, 0);

export default function StackWindow(frame: FrameProps) {
  const { t } = useTranslation();

  return (
    <Window
      title={t("ui.stackTitle")}
      status={t("ui.stackCount", { areas: STACK.length, count: TECH_COUNT })}
      className="win--stack"
      {...frame}
    >
      <div className="stack-body selectable">
        {STACK.map((g) => (
          <div key={g.label} className="stack-row">
            <span className="stack-label">{g.label}</span>
            <ul className="chip-list">
              {g.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Window>
  );
}
