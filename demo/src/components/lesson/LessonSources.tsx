import type { Source } from "@/lib/sources";
import { formatDate } from "@/lib/date";

export default function LessonSources({
  sources,
  reviewed,
}: {
  sources: Source[];
  reviewed: string;
}) {
  return (
    <section className="lesson-sources">
      <h2>Sources</h2>
      {sources.length > 0 ? (
        <ul>
          {sources.map((source) => (
            <li key={source.id}>
              <a href={source.url}>
                {source.publisher}: {source.title}
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p>Not added yet.</p>
      )}
      <p>Last reviewed: {reviewed ? formatDate(reviewed) : "not yet"}</p>
    </section>
  );
}
