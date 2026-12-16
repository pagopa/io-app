import type {
  IoColorSemantics,
  IoComponentColor,
  Named
} from "../../core/tokens/colors/semantic";

export const accordionColors = (s: IoColorSemantics) =>
  ({
    background: s.surface.default,
    border: s.stroke.default,
    foreground: {
      title: s.text.heading.default,
      icon: s.icon.decorative,
      chevron: s.icon.action
    }
  }) satisfies {
    background: IoComponentColor<"background">;
    border: IoComponentColor<"stroke">;
    foreground: Named<IoComponentColor<"foreground">>;
  };
