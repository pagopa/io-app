import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

export const skeletonColors = (s: IoColorSemantics) =>
  ({ background: s.surface.skeleton }) satisfies {
    background: IoComponentColor<"background">;
  };
