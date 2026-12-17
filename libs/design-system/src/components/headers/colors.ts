import type {
  IoColorSemantics,
  IoComponentColor,
  Named
} from "../../core/tokens/colors/semantic";

/* Shared by the headers; `accent` and `onAccent` for the `contrast` variant */
export const headerColors = (s: IoColorSemantics) =>
  ({
    background: {
      default: s.background.default,
      accent: s.background.accent
    },
    border: s.stroke.divider,
    /* The title; the actions take their colors from `IconButton` */
    foreground: {
      default: s.text.heading.default,
      onAccent: s.foreground.onAccent.default
    }
  }) satisfies {
    background: Named<IoComponentColor<"background">>;
    border: IoComponentColor<"stroke">;
    foreground: Named<IoComponentColor<"foreground">>;
  };
