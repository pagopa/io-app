import * as Calendar from "expo-calendar";
import I18n from "i18next";
import { useCallback, useState } from "react";

import CalendarsListContainer from "../../../../components/CalendarsListContainer";
import LoadingSpinnerOverlay from "../../../../components/LoadingSpinnerOverlay";
import { IoScrollViewWithLargeHeader } from "../../../../components/ui/IoScrollViewWithLargeHeader";
import {
  preferredCalendarRemoveSuccess,
  preferredCalendarSaveSuccess
} from "../../../../store/actions/persistedPreferences";
import { useIODispatch } from "../../../../store/hooks";

/** Allows the user to select one of the device available Calendars */
const CalendarsPreferencesScreen = () => {
  const dispatch = useIODispatch();
  const [isLoading, setIsLoading] = useState(true);

  const preferredCalendarSaveSuccessDispatch = useCallback(
    (calendar: Calendar.ExpoCalendar) =>
      dispatch(
        preferredCalendarSaveSuccess({
          preferredCalendar: { id: calendar.id, title: calendar.title }
        })
      ),
    [dispatch]
  );

  const preferredCalendarRemoveSuccessDispatch = useCallback(
    () => dispatch(preferredCalendarRemoveSuccess()),
    [dispatch]
  );

  const onCalendarsLoaded = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <IoScrollViewWithLargeHeader
      description={I18n.t("messages.cta.reminderCalendarSelect")}
      headerActionsProp={{ showHelp: true }}
      includeContentMargins
      title={{
        label: I18n.t("profile.preferences.list.preferred_calendar.title")
      }}
    >
      <LoadingSpinnerOverlay isLoading={isLoading}>
        <CalendarsListContainer
          onCalendarRemove={preferredCalendarRemoveSuccessDispatch}
          onCalendarSelected={preferredCalendarSaveSuccessDispatch}
          onCalendarsLoaded={onCalendarsLoaded}
        />
      </LoadingSpinnerOverlay>
    </IoScrollViewWithLargeHeader>
  );
};

export default CalendarsPreferencesScreen;
