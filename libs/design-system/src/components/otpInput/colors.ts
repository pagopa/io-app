import type { ComponentProps } from "react";

import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";
import type { BoxedInput } from "./BoxedInput";

type BoxStatus = ComponentProps<typeof BoxedInput>["status"];

/* Box by status; `foreground` is the digit, or the dot of a secret value, in every status */
export const otpInputColors = (s: IoColorSemantics) =>
  ({
    box: {
      default: { border: s.stroke.input },
      focus: { border: s.stroke.focused },
      error: { background: s.surface.error, border: s.stroke.error }
    },
    foreground: s.text.heading.default,
    helper: { error: s.text.helper.error }
  }) satisfies {
    box: Record<
      BoxStatus,
      {
        background?: IoComponentColor<"background">;
        border: IoComponentColor<"stroke">;
      }
    >;
    foreground: IoComponentColor<"foreground">;
    helper: { error: IoComponentColor<"foreground"> };
  };
