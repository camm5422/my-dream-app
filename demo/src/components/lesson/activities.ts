import type { ComponentType } from "react";

/**
 * Activities a lesson can embed with [[activity: name]].
 * null = planned: the lesson shows a "coming soon" box until the component is built.
 * To add one, import its component and put it in place of null.
 * A name that is not listed here stops the build, which catches typos.
 */
export const activities: Record<string, ComponentType | null> = {
  "build-the-path": null,
  "balance-the-grid": null,
  "frequency-trace": null,
};
