import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Card, { Pill } from "@/components/ui/Card";
import NoticeBanner from "@/components/ui/NoticeBanner";
import { lessonsFor } from "@/lib/lessons";
import { zones } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Lessons",
  description: "Free lessons on electricity, grids and small modular reactors, by age.",
};

export default function LearnPage() {
  return (
    <div className="lesson-list">
      <h1>Lessons</h1>
      <p>Free lessons. Pick the zone for your age.</p>
      <div className="grid three">
        {zones.map((zone) => {
          const count = lessonsFor(zone.zone).length;
          return (
            <Card as="article" key={zone.zone}>
              <Pill>Ages {zone.age}</Pill>
              <h2>{zone.title}</h2>
              <p>{zone.blurb}</p>
              <p className="label">
                {count === 0 ? "Coming soon" : `${count} ${count === 1 ? "lesson" : "lessons"}`}
              </p>
              <Button href={`/learn/${zone.zone}`} arrow>
                See lessons
              </Button>
            </Card>
          );
        })}
      </div>
      <NoticeBanner />
    </div>
  );
}
