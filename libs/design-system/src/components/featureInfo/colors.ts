import type {
  IoColorSemantics,
  IoComponentColor,
  Named
} from "../../core/tokens/colors/semantic";

export const featureInfoColors = (s: IoColorSemantics) =>
  ({
    content: s.text.content.tertiary,
    action: s.text.content.action,
    icon: s.icon.decorative
  }) satisfies Named<IoComponentColor<"foreground">>;
