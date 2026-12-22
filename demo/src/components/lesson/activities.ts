import type { ComponentType } from "react";
import CountryExplorer from "@/components/activities/CountryExplorer";
import FrequencyMission from "@/components/activities/FrequencyMission";
import MotorMission from "@/components/activities/MotorMission";
import WrongPlug from "@/components/activities/WrongPlug";
import ReactorDiagram from "@/components/activities/ReactorDiagram";
import Glossary from "@/components/activities/Glossary";
import type { Zone } from "@/lib/nav";

/**
 * Activities a lesson can embed with [[activity: name]].
 * null = planned: the lesson shows a "coming soon" box until the component is built.
 * To add one, import its component and put it in place of null.
 * A name that is not listed here stops the build, which catches typos.
 */
export const activities: Record<string, ComponentType<{ track: Zone }> | null> = {
  "build-the-path": null,
  "balance-the-grid": null,
  "frequency-trace": null,
  "country-explorer": CountryExplorer,
  "wrong-plug": WrongPlug,
  "mission-frequency": FrequencyMission,
  "mission-motor": MotorMission,
  "reactor-diagram": ReactorDiagram,
  glossary: Glossary,
};
