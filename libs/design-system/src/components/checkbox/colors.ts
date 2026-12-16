import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

/* Unchecked: the input border; checked: the primary action fill, its ink on the tick */
export const checkboxColors = (s: IoColorSemantics) =>
  ({
    background: s.surface.action.primary.default,
    border: s.stroke.input,
    foreground: s.foreground.onAction.primary,
    label: s.text.content.default
  }) satisfies {
    background: IoComponentColor<"background">;
    border: IoComponentColor<"stroke">;
    foreground: IoComponentColor<"foreground">;
    label: IoComponentColor<"foreground">;
  };
