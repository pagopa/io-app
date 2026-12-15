import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

export const stepperColors = (s: IoColorSemantics) =>
  ({
    default: s.foreground.inactive,
    active: s.foreground.accent
  }) satisfies Record<string, IoComponentColor<"foreground">>;
