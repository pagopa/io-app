import { createSelector, createStructuredSelector } from "reselect";

import { landingScreenBannerOrderSelector } from "../../../store/reducers/backendStatus/remoteConfig";
import { GlobalState } from "../../../store/reducers/types";
import { renderabilitySelectorsFromBannerMap } from "../utils";
import {
  LandingScreenBannerId,
  landingScreenBannerMap
} from "../utils/landingScreenBannerMap";

export const localBannerVisibilitySelector = (state: GlobalState) =>
  state.features.landingBanners;

type StructuredSelectorOutput = Partial<Record<LandingScreenBannerId, boolean>>;

//    unify them so that we have a single selector,
//    which returns a map like { bannerId: renderable(T/F/undefined) }
const unifiedRenderabilitySelectors = createStructuredSelector<
  GlobalState,
  StructuredSelectorOutput
>(renderabilitySelectorsFromBannerMap(landingScreenBannerMap));

/**
 * Picks the first renderable banner following the remote priority order. While
 * a higher priority banner renderability is still unknown (`undefined`), it
 * returns `"loading"` so that the lower priority one is not shown and then
 * swapped out. Returns `undefined` when there is nothing to show.
 */
export const landingScreenBannerToRenderSelector = createSelector(
  [
    landingScreenBannerOrderSelector,
    localBannerVisibilitySelector,
    unifiedRenderabilitySelectors
  ],
  (
    backendBannerOrder,
    isLocalEnabledById,
    isRenderableById
  ): "loading" | LandingScreenBannerId | undefined => {
    const candidates = backendBannerOrder.filter(
      (id): id is LandingScreenBannerId =>
        // ids unknown to the banner map (e.g. removed banners) are ignored
        id in isRenderableById &&
        isLocalEnabledById[id as LandingScreenBannerId] === true &&
        isRenderableById[id as LandingScreenBannerId] !== false
    );
    const firstRenderable = candidates.find(
      id => isRenderableById[id] === true
    );
    if (firstRenderable === undefined) {
      return undefined;
    }
    return firstRenderable === candidates[0] ? firstRenderable : "loading";
  }
);

if (process.env.NODE_ENV === "test") {
  // eslint-disable-next-line functional/immutable-data
  module.exports.unifiedRenderability = unifiedRenderabilitySelectors;
}
