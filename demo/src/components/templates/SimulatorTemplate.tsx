import type { ReactNode } from "react";
import Disclaimer from "@/components/ui/Disclaimer";

type Props = {
  /** Small line above the title, e.g. "Play · SMR simulator" */
  kicker: string;
  title: string;
  /** The deeper Pros tier gets the stronger warning */
  deep?: boolean;
  /** The simulator and its controls */
  children: ReactNode;
};

/** Frame for every simulator: a disclaimer above, and a reminder that stays in view while playing. */
export default function SimulatorTemplate({ kicker, title, deep, children }: Props) {
  return (
    <article className="activity">
      <span className="label">{kicker}</span>
      <h1>{title}</h1>
      <Disclaimer kind={deep ? "deep" : "simulator"} />
      <div className="sim-frame">
        {children}
        <Disclaimer kind="strip" />
      </div>
    </article>
  );
}
