import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

export const footerColors = (s: IoColorSemantics) =>
  ({ background: s.background.default }) satisfies {
    background: IoComponentColor<"background">;
  };

export const dividerColors = (s: IoColorSemantics) =>
  ({ border: s.stroke.divider }) satisfies {
    border: IoComponentColor<"stroke">;
  };
