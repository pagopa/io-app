import {
  IoColorMode,
  IoColorPalette,
  IoColorTheme,
  IoCustomColor,
  withAlpha
} from "@io-app/design-system";

/* Hues outside the palette */
const detailCardShapeLight: IoCustomColor = "#C8C3DC";
const detailCardShapeDark: IoCustomColor = "#A58DFF";
// hanPurple 250 at 20% over black, solid: `useHeaderSecondLevel` can't take `rgba`
const discountHeaderNewDark: IoCustomColor = "#343141";

/**
 * CGN colors of a mode. Read the current mode's with
 * `useFeatureColors(cgnColors)`
 */
export const cgnColors = (s: IoColorTheme, mode: IoColorMode) => {
  const isDark = mode === "dark";
  return {
    /** Card on the CGN detail screen, behind the animated shapes */
    detailCard: {
      background: isDark
        ? IoColorPalette.greyscale[850]
        : IoColorPalette.greyscale[50],
      foreground: isDark
        ? withAlpha(detailCardShapeDark, 0.35)
        : detailCardShapeLight,
      text: isDark ? IoColorPalette.blueIO[50] : IoColorPalette.blueItalia[850]
    },
    detailFooter: s.text.heading.default,
    /** CGN card in the wallet */
    walletCard: {
      text: isDark
        ? IoColorPalette.greyscale[50]
        : IoColorPalette.blueItalia[850],
      logoBackground: IoColorPalette.greyscale.white
    },
    refreshIndicator: isDark
      ? IoColorPalette.blueIO[50]
      : IoColorPalette.blueItalia[850],
    discountModule: {
      default: {
        backgroundColor: s.surface.secondary,
        borderColor: s.stroke.default
      },
      new: {
        backgroundColor: isDark
          ? withAlpha(IoColorPalette.hanPurple[250], 0.2)
          : IoColorPalette.hanPurple[50],
        borderColor: isDark
          ? withAlpha(IoColorPalette.hanPurple[250], 0.35)
          : IoColorPalette.hanPurple[250]
      },
      title: s.text.heading.secondary,
      chevron: s.icon.action
    },
    discountHeader: {
      default: {
        backgroundColor: s.surface.secondary,
        foreground: s.text.heading.default
      },
      new: {
        backgroundColor: isDark
          ? discountHeaderNewDark
          : IoColorPalette.hanPurple[50],
        foreground: s.text.heading.default
      }
    },
    /** Matches of the search text in the merchant search results */
    merchantSearch: {
      highlight: isDark
        ? IoColorPalette.turquoise[850]
        : IoColorPalette.turquoise[100]
    },
    merchantCard: {
      border: IoColorPalette.hanPurple[100],
      newsBadge: {
        background: IoColorPalette.hanPurple[100],
        text: IoColorPalette.hanPurple[500]
      }
    },
    featuredOpportunity: {
      background: s.surface.secondary,
      border: s.stroke.default,
      title: s.text.heading.secondary,
      subtitle: s.text.content.tertiary,
      // Darker than surface.skeleton in light mode to contrast with the card.
      skeleton: isDark
        ? IOColorPalette.greyscale[850]
        : IOColorPalette.greyscale[200]
    },
    category: {
      iconBackground: withAlpha(IoColorPalette.greyscale.white, 0.2),
      /** Text and icons over a category color, by the category's `textColor` */
      content: {
        black: IoColorPalette.greyscale.black,
        white: IoColorPalette.greyscale.white
      }
    }
  };
};
