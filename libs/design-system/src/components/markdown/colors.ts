import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

export const codeBlockColors = (s: IoColorSemantics) =>
  ({
    background: s.surface.secondary,
    border: s.stroke.default
  }) satisfies {
    background: IoComponentColor<"background">;
    border: IoComponentColor<"stroke">;
  };
