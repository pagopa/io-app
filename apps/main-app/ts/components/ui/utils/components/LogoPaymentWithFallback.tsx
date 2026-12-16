import {
  Icon,
  IoIconSizeScale,
  IoLogoPaymentExtType,
  IoLogoPaymentType,
  IoPaymentExtLogos,
  IoPaymentLogos,
  LogoPayment,
  LogoPaymentExt,
  useIOColors
} from "@io-app/design-system";
import { pipe } from "fp-ts/lib/function";
import * as O from "fp-ts/lib/Option";

import { findFirstCaseInsensitive } from "../../../../utils/object";

// TODO: Delete this copy for the DS `LogoPaymentWithFallback` once exported (adds font scaling)
export type LogoPaymentWithFallback = {
  brand?: string;
  isExtended?: boolean;
  size?: IoIconSizeScale;
};
/**
 * This component renders either:
 *
 * - A LogoPayment/LogoPaymentExt component
 * - A default credit card icon
 *
 * @param cardIcon: IoLogoPaymentType icon
 * @param size: The size of the icon (standard is 24/48)
 * @param isExtended: If true, renders a LogoPaymentExt component
 * @returns A LogoPayment/LogopaymentExt component if the cardIcon is supported,
 *   a default credit card icon otherwise
 */
export const LogoPaymentWithFallback = ({
  brand,
  isExtended = false,
  size = isExtended ? 48 : 24
}: LogoPaymentWithFallback) => {
  const fallbackIconColor = useIOColors().icon.default;

  const logos = isExtended ? IoPaymentExtLogos : IoPaymentLogos;

  return pipe(
    brand,
    O.fromNullable,
    O.chain(findFirstCaseInsensitive(logos)),
    O.map(([brand]) => brand),
    O.fold(
      () => <Icon color={fallbackIconColor} name="creditCard" size={size} />,
      brand =>
        isExtended ? (
          <LogoPaymentExt name={brand as IoLogoPaymentExtType} size={size} />
        ) : (
          <LogoPayment name={brand as IoLogoPaymentType} size={size} />
        )
    )
  );
};
