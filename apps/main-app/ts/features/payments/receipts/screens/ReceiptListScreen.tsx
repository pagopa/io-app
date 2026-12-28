import { NoticeListItem } from "@io-app/api-types/generated/definitions/pagopa/biz-events/NoticeListItem";
import {
  ContentWrapper,
  Divider,
  IoButton,
  IoDimensions,
  ListItemHeader
} from "@io-app/design-system";
import * as pot from "@pagopa/ts-commons/lib/pot";
import I18n from "i18next";
import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, LayoutChangeEvent, SectionList, SectionListData } from "react-native";
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  OperationResultScreenContent,
  OperationResultScreenContentProps
} from "../../../../components/screens/OperationResultScreenContent";
import { useHeaderSecondLevel } from "../../../../hooks/useHeaderSecondLevel";
import { useIONavigation } from "../../../../navigation/params/AppParamsList";
import { useIODispatch, useIOSelector } from "../../../../store/hooks";
import { useOnFirstRender } from "../../../../utils/hooks/useOnFirstRender";
import { isPaymentsTransactionsEmptySelector } from "../../home/store/selectors";
import * as analytics from "../analytics";
import { ReceiptExport } from "../components/ReceiptExport";
import { ReceiptFadeInOutAnimationView } from "../components/ReceiptFadeInOutAnimationView";
import { ReceiptListItemTransaction } from "../components/ReceiptListItemTransaction";
import { ReceiptLoadingList } from "../components/ReceiptLoadingList";
import { ReceiptSectionListHeader } from "../components/ReceiptSectionListHeader";
import { PaymentsReceiptRoutes } from "../navigation/routes";
import { getPaymentsReceiptAction } from "../store/actions";
import { walletReceiptListPotSelector } from "../store/selectors";
import { ReceiptsCategoryFilter } from "../types";
import { groupTransactionsByMonth } from "../utils";

const AnimatedSectionList =
  Animated.createAnimatedComponent<typeof SectionList<NoticeListItem>>(
    SectionList
  );

const ReceiptListScreen = () => {
  const dispatch = useIODispatch();
  const navigation = useIONavigation();

  const scrollTranslationY = useSharedValue(0);
  const [collecting, setCollecting] = useState(false);
  const requested = useRef(new Set<string>());
  const [titleHeight, setTitleHeight] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [continuationToken, setContinuationToken] = useState<
    string | undefined
  >();
  const [noticeCategory, setNoticeCategory] =
    useState<ReceiptsCategoryFilter>("all");
  const [groupedTransactions, setGroupedTransactions] =
    useState<ReadonlyArray<SectionListData<NoticeListItem>>>();
  const insets = useSafeAreaInsets();

  const transactionsPot = useIOSelector(walletReceiptListPotSelector);
  const isEmpty = useIOSelector(isPaymentsTransactionsEmptySelector);
  const isLoading = pot.isLoading(transactionsPot);

  const handleNavigateToTransactionDetails = (transaction: NoticeListItem) => {
    if (transaction.eventId === undefined) {
      return;
    }
    navigation.navigate(PaymentsReceiptRoutes.PAYMENT_RECEIPT_NAVIGATOR, {
      screen: PaymentsReceiptRoutes.PAYMENT_RECEIPT_DETAILS,
      params: {
        transactionId: transaction.eventId,
        isPayer: transaction.isPayer,
        isCart: transaction.isCart,
        isDebtor: transaction.isDebtor
      }
    });
  };

  const scrollHandler = useAnimatedScrollHandler(({ contentOffset }) => {
    scrollTranslationY.value = contentOffset.y;
  });

  const getTitleHeight = (event: LayoutChangeEvent) => {
    const { height } = event.nativeEvent.layout;
    setTitleHeight(height);
  };

  const fetchNextPage = () => {
    if (!continuationToken || isLoading) {
      return;
    }
    dispatch(
      getPaymentsReceiptAction.request({
        noticeCategory,
        continuationToken,
        onSuccess: handleOnSuccess
      })
    );
  };

  const handleOnSuccess = (paginationToken?: string) => {
    setContinuationToken(paginationToken);
    setIsRefreshing(false);
  };

  const handleOnRefreshTransactionsList = () => {
    setCollecting(false);
    setIsRefreshing(true);
    dispatch(
      getPaymentsReceiptAction.request({
        firstLoad: true,
        noticeCategory,
        onSuccess: handleOnSuccess
      })
    );
  };

  const handleCategorySelected = useCallback(
    (category: ReceiptsCategoryFilter) => {
      setCollecting(false);
      setNoticeCategory(category);
      analytics.trackReceiptFilterUsage(category);
      dispatch(
        getPaymentsReceiptAction.request({
          firstLoad: true,
          noticeCategory: category,
          onSuccess: handleOnSuccess
        })
      );
    },
    [setNoticeCategory, dispatch]
  );

  useOnFirstRender(
    useCallback(() => {
      analytics.trackPaymentsReceiptListing();
      dispatch(
        getPaymentsReceiptAction.request({
          firstLoad: true,
          onSuccess: handleOnSuccess
        })
      );
    }, [dispatch])
  );

  useHeaderSecondLevel({
    title: I18n.t("features.payments.transactions.title"),
    supportRequest: true,
    scrollValues: {
      contentOffsetY: scrollTranslationY,
      triggerOffset: titleHeight
    }
  });

  useEffect(() => {
    if (pot.isSome(transactionsPot)) {
      setGroupedTransactions(groupTransactionsByMonth(transactionsPot.value));
    }
  }, [transactionsPot]);

  useEffect(() => {
    if (!collecting || isLoading) {
      return;
    }
    if (pot.isError(transactionsPot)) {
      Alert.alert(I18n.t("features.payments.transactions.csv.error"));
      setCollecting(false);
      return;
    }
    if (!continuationToken) {
      setCollecting(false);
      return;
    }
    if (requested.current.has(continuationToken)) {
      Alert.alert(I18n.t("features.payments.transactions.csv.error"));
      setCollecting(false);
      return;
    }
    requested.current.add(continuationToken);
    dispatch(
      getPaymentsReceiptAction.request({
        noticeCategory,
        continuationToken,
        onSuccess: setContinuationToken
      })
    );
  }, [
    collecting,
    continuationToken,
    dispatch,
    isLoading,
    noticeCategory,
    transactionsPot
  ]);

  const renderLoadingFooter = () => (
    <>
      {isLoading && (
        <ContentWrapper>
          <ReceiptLoadingList showSectionTitleSkeleton={!continuationToken} />
        </ContentWrapper>
      )}
    </>
  );

  const emptyProps: OperationResultScreenContentProps =
    noticeCategory === "payer"
      ? {
          title: I18n.t("features.payments.transactions.list.emptyPayer.title"),
          pictogram: "empty"
        }
      : {
          title: I18n.t("features.payments.transactions.list.empty.title"),
          subtitle: I18n.t(
            "features.payments.transactions.list.empty.subtitle"
          ),
          pictogram: "emptyArchive"
        };

  const EmptyStateList = isEmpty ? (
    <ReceiptFadeInOutAnimationView>
      <OperationResultScreenContent
        isHeaderVisible
        testID="PaymentsTransactionsEmptyList"
        {...emptyProps}
      />
    </ReceiptFadeInOutAnimationView>
  ) : undefined;

  const openedItemRef = useRef<(() => void) | null>(null);

  return (
    <AnimatedSectionList
      contentContainerStyle={{
        paddingHorizontal: IoDimensions.padding.screen.default,
        minHeight: isEmpty ? "100%" : undefined,
        paddingBottom: insets.bottom + 24
      }}
      ItemSeparatorComponent={Divider}
      keyExtractor={(item: NoticeListItem, index: number) =>
        `transaction_${item.eventId}${index}`
      }
      ListEmptyComponent={EmptyStateList}
      ListFooterComponent={renderLoadingFooter}
      ListHeaderComponent={
        <>
          <ReceiptSectionListHeader
            onCategorySelected={handleCategorySelected}
            onLayout={getTitleHeight}
            selectedCategory={noticeCategory}
          />
          {pot.isSome(transactionsPot) &&
            transactionsPot.value.length > 0 &&
            (collecting || continuationToken ? (
              <IoButton
                label={
                  collecting
                    ? I18n.t("features.payments.transactions.csv.cancel")
                    : I18n.t("features.payments.transactions.csv.load")
                }
                onPress={() => {
                  requested.current.clear();
                  setCollecting(!collecting);
                }}
                variant="outline"
              />
            ) : !isLoading && !pot.isError(transactionsPot) ? (
              <ReceiptExport
                key={noticeCategory}
                receipts={transactionsPot.value}
              />
            ) : null)}
        </>
      }
      onEndReached={collecting ? undefined : fetchNextPage}
      onEndReachedThreshold={0.25}
      onRefresh={handleOnRefreshTransactionsList}
      onScroll={scrollHandler}
      refreshing={isRefreshing}
      renderItem={({ item }: { item: NoticeListItem }) => (
        <ReceiptFadeInOutAnimationView>
          <ReceiptListItemTransaction
            onPress={() => handleNavigateToTransactionDetails(item)}
            openedItemRef={openedItemRef}
            transaction={item}
          />
        </ReceiptFadeInOutAnimationView>
      )}
      renderSectionHeader={({
        section
      }: {
        section: SectionListData<NoticeListItem>;
      }) => <ListItemHeader label={section.title} />}
      scrollIndicatorInsets={{ right: 0 }}
      sections={
        pot.isSome(transactionsPot) && groupedTransactions
          ? groupedTransactions
          : []
      }
      stickySectionHeadersEnabled={false}
      testID="PaymentsTransactionsListTestID"
    />
  );
};

export { ReceiptListScreen };
