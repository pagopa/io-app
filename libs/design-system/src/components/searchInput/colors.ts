import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

export const searchInputColors = (s: IoColorSemantics) =>
  ({
    background: {
      default: s.surface.secondary,
      focused: s.surface.tertiary
    },
    foreground: s.text.content.default,
    placeholder: s.text.content.tertiary,
    icon: s.text.content.tertiary,
    caret: s.text.content.action,
    /* An `IoButton` link, outside it: same ink */
    cancel: s.foreground.action.primary.default
  }) satisfies {
    background: Record<"default" | "focused", IoComponentColor<"background">>;
    cancel: IoComponentColor<"foreground">;
    caret: IoComponentColor<"foreground">;
    foreground: IoComponentColor<"foreground">;
    icon: IoComponentColor<"foreground">;
    placeholder: IoComponentColor<"foreground">;
  };
