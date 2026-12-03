import { notFound } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import { zones } from "@/lib/nav";

/** Lesson pages take the colours and shapes of their zone. */
export default async function LessonZoneLayout({
  children,
  params,
}: LayoutProps<"/learn/[track]">) {
  const { track } = await params;
  const zone = zones.find((z) => z.zone === track);
  if (!zone) notFound();
  return <SiteShell zone={zone.zone}>{children}</SiteShell>;
}
