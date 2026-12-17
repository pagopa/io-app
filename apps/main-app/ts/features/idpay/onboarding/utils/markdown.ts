import { BodySmall } from "@io-app/design-system";
import { createElement } from "react";

import { getTxtNodeKey } from "../../../../components/IoMarkdown/renderRules";
import { IoMarkdownRenderRules } from "../../../../components/IoMarkdown/types";
import { handleOpenLink } from "../../../common/components/IoMarkdown/customRules";

export const generateSmallTosMarkdownRules = (
  linkTo: (path: string) => void
): Partial<IoMarkdownRenderRules> => ({
  Link(link, render) {
    return createElement(
      BodySmall,
      {
        key: getTxtNodeKey(link),
        asLink: true,
        avoidPressable: true,
        onPress: () => handleOpenLink(linkTo, link.url)
      },
      link.children.map(render)
    );
  },
  Str(str) {
    // This step is necessary to avoid rendering link without colors
    const isInsideLink = str.parent?.type === "Link";
    if (isInsideLink) {
      return str.value;
    }
    return createElement(BodySmall, { key: getTxtNodeKey(str) }, str.value);
  }
});
