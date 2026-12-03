import type { ReactNode } from "react";
import Disclaimer from "@/components/ui/Disclaimer";

type Props = {
  /** Small line above the title, e.g. "Lesson · How a grid works" */
  kicker: string;
  title: string;
  /** Optional line under the title, e.g. a draft tag */
  meta?: ReactNode;
  children: ReactNode;
};

/** Frame for every lesson: the disclaimer sits under the title, before the content. */
export default function LessonTemplate({ kicker, title, meta, children }: Props) {
  return (
    <article className="activity">
      <span className="label">{kicker}</span>
      <h1>{title}</h1>
      {meta}
      <Disclaimer />
      {children}
    </article>
  );
}
