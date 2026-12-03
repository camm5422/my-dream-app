import type { Metadata } from "next";
import { ContactEmail } from "@/components/legal/Detail";
import { allLessons } from "@/lib/lessons";
import { sourceGroups, type Source } from "@/lib/sources";

export const metadata: Metadata = {
  title: "Sources",
  description: "The public sources Littlecore's lessons and activities draw on.",
};

/** Planned uses from sources.json plus the title of every lesson that cites the source. */
function usedIn(source: Source) {
  const lessons = allLessons()
    .filter((lesson) => lesson.sources.some((s) => s.id === source.id))
    .map((lesson) => lesson.title);
  return [...new Set([...source.usedIn, ...lessons])].join(", ") || "Coming soon";
}

export default function SourcesPage() {
  return (
    <article className="legal">
      <h1>Sources</h1>
      <p>
        Littlecore uses public sources only. Each lesson lists the sources it draws on. Here is the
        full list. Nothing on this site comes from an employer, a vendor&apos;s private documents or
        anything under export control.
      </p>

      {sourceGroups.map((group) => (
        <section key={group.title} className="legal-group">
          <h2>{group.title}</h2>
          {group.sources.length === 0 ? (
            <p>Sources for this topic are added with its lesson.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Used in</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {group.sources.map((source) => (
                  <tr key={source.url}>
                    <td>
                      <a href={source.url}>
                        {source.publisher}: {source.title}
                      </a>
                    </td>
                    <td>{usedIn(source)}</td>
                    <td>
                      {source.note}
                      {source.checked && <div className="legal-meta">Checked {source.checked}</div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>
      ))}

      <h2>Reporting a problem</h2>
      <p>
        If you think anything here is wrong, out of date or should not be public, tell us at{" "}
        <ContactEmail /> and we will review it promptly.
      </p>
    </article>
  );
}
