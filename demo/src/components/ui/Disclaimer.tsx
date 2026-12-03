import Link from "next/link";
import NoticeBanner from "./NoticeBanner";

export type DisclaimerKind = "lesson" | "simulator" | "strip" | "deep";

/**
 * The approved "educational, not for design" wording.
 * lesson: under a lesson title. simulator: above a simulator. strip: attached under a simulator.
 * deep: the stronger box for the deeper Pros tier.
 */
export default function Disclaimer({ kind = "lesson" }: { kind?: DisclaimerKind }) {
  if (kind === "strip") {
    return <NoticeBanner>Illustrative only. Numbers are not real plant data.</NoticeBanner>;
  }
  if (kind === "deep") {
    return (
      <div className="notice-deep" role="note">
        <strong>Educational model, not for design</strong>
        Simplified physics with generic parameters from public sources. It must not be used for
        design, safety analysis, licensing or operations.{" "}
        <Link href="/disclaimer">Read the full disclaimer</Link>
      </div>
    );
  }
  return (
    <NoticeBanner>
      {kind === "simulator" ? (
        <>
          <strong>Illustrative simulator.</strong> Not a model of any real reactor. Not for design.
        </>
      ) : (
        "Educational, not for design. Simplified and illustrative, using public sources only."
      )}{" "}
      <Link href="/disclaimer">Read more</Link>
    </NoticeBanner>
  );
}
