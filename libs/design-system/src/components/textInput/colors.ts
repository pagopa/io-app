import type {
  IoColorSemantics,
  IoColorStates,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

/* `disabled` keeps the `default` border, faded with the whole field */
export const textInputColors = (s: IoColorSemantics) =>
  ({
    /* Fade behind the trailing element */
    background: s.background.default,
    border: {
      default: s.stroke.input,
      focused: s.stroke.focused,
      error: s.stroke.error
    },
    foreground: {
      default: s.text.content.default,
      disabled: s.text.content.secondary
    },
    label: s.text.content.tertiary,
    caret: s.text.content.action,
    icon: {
      default: s.icon.decorative,
      success: s.icon.success,
      error: s.icon.error
    },
    helper: { default: s.text.helper.default, error: s.text.helper.error }
  }) satisfies {
    background: IoComponentColor<"background">;
    border: Record<"default" | "error" | "focused", IoComponentColor<"stroke">>;
    caret: IoComponentColor<"foreground">;
    foreground: IoColorStates<"foreground">;
    helper: Record<"default" | "error", IoComponentColor<"foreground">>;
    icon: Record<
      "default" | "error" | "success",
      IoComponentColor<"foreground">
    >;
    label: IoComponentColor<"foreground">;
  };
