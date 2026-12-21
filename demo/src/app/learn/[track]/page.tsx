import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DraftTag from "@/components/lesson/DraftTag";
import TrackTabs from "@/components/lesson/TrackTabs";
import Button from "@/components/ui/Button";
import Card, { Pill } from "@/components/ui/Card";
import NoticeBanner from "@/components/ui/NoticeBanner";
import { lessonsFor, topics } from "@/lib/lessons";
import { zones } from "@/lib/nav";

export const dynamicParams = false;

export function generateStaticParams() {
  return zones.map(({ zone }) => ({ track: zone }));
}

export async function generateMetadata({ params }: PageProps<"/learn/[track]">): Promise<Metadata> {
  const { track } = await params;
  const zone = zones.find((z) => z.zone === track);
  return zone
    ? { title: `${zone.title} lessons`, description: `Free lessons for ages ${zone.age}.` }
    : {};
}

export default async function LessonListPage({ params }: PageProps<"/learn/[track]">) {
  const { track } = await params;
  const zone = zones.find((z) => z.zone === track);
  if (!zone) notFound();
  const lessons = lessonsFor(zone.zone);

  return (
    <div className="lesson-list">
      <span className="label">Lessons · ages {zone.age}</span>
      <h1>{zone.title} lessons</h1>
      <TrackTabs current={zone.zone} />

      {topics.map((topic) => {
        const inTopic = lessons.filter((lesson) => lesson.topic === topic.id);
        // Some topics exist in only some zones, so they get no "coming soon" card elsewhere
        if (inTopic.length === 0 && topic.hideWhenEmpty) return null;
        return (
          <section key={topic.id}>
            <h2>{topic.title}</h2>
            <div className="grid two">
              {inTopic.map((lesson) => (
                <Card as="article" key={lesson.slug}>
                  <div className="lesson-meta">
                    <Pill>{lesson.minutes} min</Pill>
                    {lesson.draft && <DraftTag />}
                  </div>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.summary}</p>
                  <Button href={lesson.href} arrow>
                    Start lesson
                  </Button>
                </Card>
              ))}
              {inTopic.length === 0 && (
                <Card as="article">
                  <Pill>Coming soon</Pill>
                  <p>Lessons on this topic are being written.</p>
                </Card>
              )}
            </div>
          </section>
        );
      })}

      <NoticeBanner />
    </div>
  );
}
