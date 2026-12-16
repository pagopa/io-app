import { isValidElement, ReactNode } from "react";
import { ImageURISource, View } from "react-native";

import { useIOColors } from "../../context";
import { IoDimensions, IoTypography } from "../../core";
import { WithTestID } from "../../utils/types";
import { isImageUri } from "../../utils/url";
import { Avatar } from "../avatar/Avatar";
import { Badge } from "../badge/Badge";
import { LogoPaymentWithFallback } from "../common/LogoPaymentWithFallback";
import { Icon } from "../icons";
import { HStack, VStack } from "../layout";
import { IoLogoPaymentType } from "../logos";
import { IoSkeleton } from "../skeleton";
import { BodySmall, H6 } from "../typography";
import {
  PressableListItemBase,
  PressableListItemBaseProps
} from "./PressableListItemBase";
import { IoListItemStyles } from "./styles";

export type ListItemTransaction = WithTestID<
  PressableListItemBaseProps & {
    accessible?: boolean;
    description: string;
    isLoading?: boolean;
    label: string;
    loadingAccessibilityLabel?: string;
    /**
     * The maximum number of lines to display for the label.
     *
     * @default 2
     */
    numberOfLines?: number;
    /**
     * A logo that will be displayed on the left of the list item.
     *
     * Must be a {@link IoLogoPaymentType} or an {@link ImageURISource} or an
     * {@link Icon}.
     */
    paymentLogoIcon?: ListItemTransactionLogo;
    showChevron?: boolean;
  } & (
      | {
          transaction: {
            amount: string;
            amountAccessibilityLabel: string;
            badge?: never;
            refund?: boolean;
          };
        }
      | {
          transaction: {
            amount?: string;
            amountAccessibilityLabel?: string;
            badge: ListItemTransactionBadge;
            refund?: never;
          };
        }
    )
>;

export type ListItemTransactionBadge = {
  text: string;
  variant: Badge["variant"];
};

export type ListItemTransactionLogo =
  | ImageURISource
  | IoLogoPaymentType
  | ReactNode;

const ListItemTransactionContent = ({
  paymentLogoIcon,
  numberOfLines,
  label,
  description,
  badge,
  amountAccessibilityLabel,
  showChevron,
  amount,
  refund
}: Pick<
  ListItemTransaction,
  "description" | "label" | "numberOfLines" | "paymentLogoIcon" | "showChevron"
> & {
  amount: string | undefined;
  amountAccessibilityLabel: string | undefined;
  badge: ListItemTransactionBadge | undefined;
  refund: boolean | undefined;
}) => {
  const listItemColors = useIOColors().component.listItem;
  const interactiveColor = listItemColors.foreground.action.primary;
  const amountColor = refund
    ? listItemColors.foreground.success
    : listItemColors.foreground.label;

  return (
    <>
      <HStack
        allowScaleSpacing
        space={IoDimensions.gap.listItem.default.leading}
        style={{ alignItems: "center", flexShrink: 1 }}
      >
        {/* eslint-disable-next-line @typescript-eslint/strict-boolean-expressions -- ReactNode: "" and false mean nothing to render */}
        {paymentLogoIcon && (
          <View
            style={{
              // Avatar size, the largest graphic: keeps every logo aligned
              width: IoDimensions.size.avatar.small,
              alignItems: "center"
            }}
          >
            <StartComponent logoIcon={paymentLogoIcon} />
          </View>
        )}
        <View style={{ flexShrink: 1 }}>
          <H6
            color={listItemColors.foreground.label}
            numberOfLines={numberOfLines}
          >
            {label}
          </H6>
          <BodySmall
            color={listItemColors.foreground.description}
            weight="Regular"
          >
            {description}
          </BodySmall>
        </View>
      </HStack>
      <HStack
        space={IoDimensions.gap.listItem.transaction.chevron}
        style={{ alignItems: "center" }}
      >
        {badge ? (
          <Badge text={badge?.text} variant={badge?.variant} />
        ) : (
          <H6
            accessibilityLabel={amountAccessibilityLabel}
            color={showChevron ? interactiveColor : amountColor}
            numberOfLines={numberOfLines}
          >
            {amount}
          </H6>
        )}
        {showChevron && (
          <Icon
            allowFontScaling
            color={interactiveColor}
            name="chevronRightListItem"
            size={IoDimensions.size.icon.chevron}
          />
        )}
      </HStack>
    </>
  );
};

const StartComponent = ({
  logoIcon
}: {
  logoIcon: ListItemTransactionLogo;
}) => {
  if (isImageUri(logoIcon)) {
    return <Avatar logoUri={logoIcon} size="small" />;
  }
  if (isValidElement(logoIcon)) {
    return <>{logoIcon}</>;
  }
  return (
    <LogoPaymentWithFallback
      brand={logoIcon as IoLogoPaymentType}
      size={IoDimensions.size.icon.listItem}
    />
  );
};

export const ListItemTransaction = ({
  accessibilityLabel,
  loadingAccessibilityLabel,
  showChevron = false,
  isLoading = false,
  paymentLogoIcon,
  onPress,
  description,
  testID,
  label,
  transaction: { amount, amountAccessibilityLabel, badge, refund },
  numberOfLines = 2,
  accessible
}: ListItemTransaction) => {
  if (isLoading) {
    return (
      <ListItemTransactionSkeleton
        loadingAccessibilityLabel={loadingAccessibilityLabel}
      />
    );
  }

  const contentProps = {
    paymentLogoIcon,
    numberOfLines,
    label,
    description,
    badge,
    amountAccessibilityLabel,
    showChevron,
    amount,
    refund
  } as const;

  if (onPress) {
    return (
      <PressableListItemBase
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        testID={testID}
      >
        <ListItemTransactionContent {...contentProps} />
      </PressableListItemBase>
    );
  } else {
    return (
      <View
        accessibilityLabel={accessibilityLabel}
        accessible={accessible}
        style={IoListItemStyles.listItem}
        testID={testID}
      >
        <View
          style={[
            IoListItemStyles.listItemInner,
            { columnGap: IoDimensions.gap.listItem.default.leading }
          ]}
        >
          <ListItemTransactionContent {...contentProps} />
        </View>
      </View>
    );
  }
};

const ListItemTransactionSkeleton = ({
  loadingAccessibilityLabel
}: Pick<ListItemTransaction, "loadingAccessibilityLabel">) => (
  <View
    accessibilityLabel={loadingAccessibilityLabel}
    accessibilityState={{ busy: true }}
    accessible={true}
    style={IoListItemStyles.listItem}
  >
    <View style={IoListItemStyles.listItemInner}>
      <View style={{ marginRight: IoDimensions.gap.listItem.default.leading }}>
        <IoSkeleton
          radius={IoDimensions.radius.avatar.small}
          shape="square"
          size={IoDimensions.size.avatar.small}
        />
      </View>
      <VStack space={IoDimensions.gap.skeleton.items} style={{ flexGrow: 1 }}>
        <IoSkeleton
          height={IoTypography.h6.size}
          radius={IoDimensions.radius.skeleton.text}
          shape="rectangle"
          width="30%"
        />
        <IoSkeleton
          height={IoTypography.bodySmall.size}
          radius={IoDimensions.radius.skeleton.text}
          shape="rectangle"
          width="50%"
        />
      </VStack>
      <View style={{ marginLeft: IoDimensions.gap.listItem.default.leading }}>
        <IoSkeleton
          height={IoTypography.h6.lineHeight}
          radius={IoDimensions.radius.skeleton.text}
          shape="rectangle"
          // About a typical amount + Chevron
          width={70}
        />
      </View>
    </View>
  </View>
);
