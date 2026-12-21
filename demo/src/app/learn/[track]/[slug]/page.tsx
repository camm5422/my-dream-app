import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DraftTag from "@/components/lesson/DraftTag";
import LessonBody from "@/components/lesson/LessonBody";
import LessonSources from "@/components/lesson/LessonSources";
import LessonTemplate from "@/components/templates/LessonTemplate";
import Button from "@/components/ui/Button";
import { allLessons, findLesson } from "@/lib/lessons";
import { zones } from "@/lib/nav";

export const dynamicParams = false;

// Both parts of the address come from here. Taking the zone from a parent list instead drops
// every lesson page as soon as one zone has nothing to show.
export function generateStaticParams() {
  return allLessons().map(({ track, slug }) => ({ track, slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/learn/[track]/[slug]">): Promise<Metadata> {
  const { track, slug } = await params;
  const found = findLesson(track, slug);
  if (!found) return {};
  const { title, summary, draft } = found.lesson;
  return { title, description: summary, robots: draft ? { index: false } : undefined };
}

export default async function LessonPage({ params }: PageProps<"/learn/[track]/[slug]">) {
  const { track, slug } = await params;
  const found = findLesson(track, slug);
  if (!found) notFound();
  const { lesson, previous, next } = found;
  const zoneTitle = zones.find((z) => z.zone === lesson.track)!.title;
  const listHref = `/learn/${lesson.track}`;

  return (
    <div className="lesson">
      <Link className="lesson-back" href={listHref}>
        ← All {zoneTitle} lessons
      </Link>
      <LessonTemplate
        kicker={`Lesson · ages ${lesson.ages} · ${lesson.minutes} min`}
        title={lesson.title}
        meta={
          lesson.draft && (
            <div className="lesson-meta">
              <DraftTag />
              {!lesson.reviewed && <span>Not yet reviewed</span>}
            </div>
          )
        }
      >
        <LessonBody blocks={lesson.blocks} track={lesson.track} />
        <LessonSources sources={lesson.sources} reviewed={lesson.reviewed} />
        <div className="lesson-pager" role="navigation" aria-label="Previous and next">
          {previous ? (
            <Button href={previous.href} variant="secondary">
              ← Previous: {previous.title}
            </Button>
          ) : (
            <Button variant="secondary" disabled>
              This is the first lesson
            </Button>
          )}
          {next ? (
            <Button href={next.href}>Next: {next.title} →</Button>
          ) : (
            <Button href={listHref}>Back to all lessons</Button>
          )}
        </div>
      </LessonTemplate>
    </div>
  );
}
