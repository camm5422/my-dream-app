import glossary from "../../../content/data/glossary.json";
import type { Zone } from "@/lib/nav";

export default function Glossary({ track }: { track: Zone }) {
  const kids = track === "kids";
  const terms = glossary.terms.filter((t) => !kids || "kids" in t);
  return (
    <dl className="glossary" aria-label="Glossary">
      {terms.map((t) => (
        <div key={t.term}>
          <dt>{t.term}</dt>
          <dd>{kids ? t.kids : t.full}</dd>
        </div>
      ))}
    </dl>
  );
}
