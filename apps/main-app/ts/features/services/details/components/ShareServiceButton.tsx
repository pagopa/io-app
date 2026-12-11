import { ServiceDetails } from "@io-app/api-types/generated/definitions/services/ServiceDetails";
import { ListItemAction } from "@io-app/design-system";
import I18n from "i18next";
import { Platform, Share } from "react-native";

import { CTAS } from "../../../../types/LocalizedCTAs";
import * as analytics from "../../common/analytics";
import { getServiceShareUrl, isServiceShareable } from "../utils";

type ShareServiceButtonProps = {
  ctas?: CTAS;
  service: ServiceDetails;
};

/**
 * Lets the user share a direct link to the service. It is rendered only for
 * services accessible via SSO.
 */
export const ShareServiceButton = ({
  ctas,
  service
}: ShareServiceButtonProps) => {
  if (!isServiceShareable(ctas)) {
    return null;
  }

  const handleShare = async () => {
    analytics.trackServiceShare(service.id);
    const message = I18n.t("services.details.share.message", {
      serviceName: service.name,
      url: getServiceShareUrl(service.id)
    });
    try {
      await Share.share({ message });
    } catch {
      // The user can retry; there is nothing to recover from a failed share
    }
  };

  return (
    <ListItemAction
      accessibilityLabel={I18n.t("services.details.share.a11y")}
      icon={Platform.OS === "ios" ? "shareiOs" : "shareAndroid"}
      label={I18n.t("services.details.share.label")}
      onPress={() => void handleShare()}
      testID="share-service-button"
      variant="primary"
    />
  );
};
