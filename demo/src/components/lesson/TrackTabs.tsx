import Button from "@/components/ui/Button";
import { zones, type Zone } from "@/lib/nav";

/** Switch between the lesson lists. All three keep the current page's colours. */
export default function TrackTabs({ current }: { current: Zone }) {
  return (
    <div className="track-tabs" role="navigation" aria-label="Lessons by zone">
      {zones.map((zone) => (
        <Button
          key={zone.zone}
          href={`/learn/${zone.zone}`}
          variant={zone.zone === current ? "primary" : "secondary"}
          aria-current={zone.zone === current ? "page" : undefined}
        >
          {zone.title.replace(" zone", "")}
        </Button>
      ))}
    </div>
  );
}
