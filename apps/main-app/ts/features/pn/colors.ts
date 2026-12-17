import {
  IoColorPalette,
  IoColorTheme,
  IoTokenColor
} from "@io-app/design-system";

import type { TimelineStatus } from "./components/Timeline";

/**
 * SEND colors of a mode. Read the current mode's with
 * `useFeatureColors(pnColors)`
 */
export const pnColors = (s: IoColorTheme) => ({
  /** Notification history */
  timeline: {
    status: {
      cancelled: IoColorPalette.yellow[500],
      default: IoColorPalette.greyscale[300],
      effective: IoColorPalette.lightBlue[500],
      unreachable: IoColorPalette.red[500],
      viewed: IoColorPalette.green[500]
    } satisfies Record<TimelineStatus, IoTokenColor>,
    // The ring separates the dot from the line, so it matches the sheet
    dotRing: s.background.default,
    line: s.stroke.divider,
    title: s.text.heading.secondary,
    time: s.text.content.tertiary,
    day: s.text.content.secondary,
    month: s.text.content.tertiary
  }
});
