import { WalletDTO } from "@io-app/api-types/generated/definitions/idpay/WalletDTO";

import { isCdcWorkshopActive } from "../../../features/cdc/persistence";
import { initiatives } from "../../../persistence/idpay";

export const getWalletResponse = (): WalletDTO => ({
  initiativeList: isCdcWorkshopActive() ? [] : Object.values(initiatives)
});
