import type {
  IoColorSemantics,
  IoComponentColor
} from "../../core/tokens/colors/semantic";

import {
  type IoTokenColor,
  IoColorPalette as p
} from "../../core/tokens/colors/palette";

/* The backdrop is black from the palette, faded by the tooltip per mode */
export const tooltipColors = (s: IoColorSemantics) =>
  ({
    background: s.surface.secondary,
    backdrop: p.greyscale.black
  }) satisfies {
    backdrop: IoTokenColor;
    background: IoComponentColor<"background">;
  };
