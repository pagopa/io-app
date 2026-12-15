import { Body, H2, VSpacer } from "@io-app/design-system";

import { IoScrollView } from "../../../components/ui/IoScrollView";

export const DSIOScrollViewWithoutActions = () => (
  <IoScrollView>
    <H2>Start</H2>
    <VSpacer />
    {[...Array(50)].map((_el, i) => (
      <Body key={`body-${i}`}>Repeated text {i + 1}</Body>
    ))}
    <VSpacer />
    <H2>End</H2>
  </IoScrollView>
);
