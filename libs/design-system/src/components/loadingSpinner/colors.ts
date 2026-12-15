import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

/* The default ink: the `color` prop replaces it */
export const loadingSpinnerColors = (s: IoColorSemantics) =>
  ({ foreground: s.foreground.accent }) satisfies {
    foreground: IoComponentColor<"foreground">;
  };
