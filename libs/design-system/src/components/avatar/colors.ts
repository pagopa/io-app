import type {
  IoColorSemantics,
  IoComponentColor,
  Named
} from "../../core/tokens/colors/semantic";

import {
  type IoTokenColor,
  IoColorPalette as p
} from "../../core/tokens/colors/palette";

/* Tiles and placeholder icon are the same in both modes: logos are drawn for a white tile */
export const avatarColors = (s: IoColorSemantics) =>
  ({
    background: { logo: p.greyscale.white, placeholder: p.greyscale[50] },
    border: s.stroke.default,
    icon: p.greyscale[300]
  }) satisfies {
    background: Named<IoTokenColor>;
    border: IoComponentColor<"stroke">;
    icon: IoTokenColor;
  };
