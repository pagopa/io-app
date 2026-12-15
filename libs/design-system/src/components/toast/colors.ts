import type {
  IoColorMode,
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";
import type { ToastVariant } from "./types";

import { withAlpha } from "../../core/tokens/colors/utils";

/* Text and icon on the status tint; the border, the ink at 50%, hidden in dark */
export const toastColors = (s: IoColorSemantics, mode: IoColorMode) => {
  const borderOpacity = mode === "light" ? 0.5 : 0;

  const variant = (status: ToastVariant) => ({
    background: s.surface[status],
    foreground: s.foreground.onTint[status],
    border: withAlpha(s.foreground.onTint[status], borderOpacity)
  });

  return {
    error: variant("error"),
    info: variant("info"),
    success: variant("success"),
    warning: variant("warning")
  } satisfies Record<
    ToastVariant,
    {
      background: IoComponentColor<"background">;
      border: IoComponentColor<"foreground">;
      foreground: IoComponentColor<"foreground">;
    }
  >;
};
