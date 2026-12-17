import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

/* `background` is the track, `foreground` the bar */
export const progressLoaderColors = (s: IoColorSemantics) =>
  ({
    background: s.surface.secondary,
    foreground: s.foreground.accent
  }) satisfies {
    background: IoComponentColor<"background">;
    foreground: IoComponentColor<"foreground">;
  };
