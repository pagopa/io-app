import * as Calendar from "expo-calendar";
import I18n from "i18next";

import {
  convertLocalCalendarName,
  findDeviceCalendarsTask,
  saveEventToDeviceCalendarTask
} from "../calendar";

jest.mock("expo-calendar", () => ({
  EntityTypes: { EVENT: "event", REMINDER: "reminder" },
  ExpoCalendar: class {
    static get = jest.fn();

    createEvent = jest.fn();
  },
  ExpoCalendarEvent: class {
    static get = jest.fn();

    delete = jest.fn();
  },
  getCalendars: jest.fn(),
  listEvents: jest.fn()
}));

describe("Convert calendar title to readable string", () => {
  const requestedCalendar = "calendar_displayname_local";
  const requestBadFormat = "caLeNdar_DisplaynAme_local ";
  const unknownCalendar = "Unknown Calendar";

  const resultCalendarString = I18n.t(
    "profile.preferences.calendar.local_calendar"
  );

  it("Should return the converted and translated calendar name", () => {
    expect(convertLocalCalendarName(requestedCalendar)).toStrictEqual(
      resultCalendarString
    );
  });

  it("Should return the converted and translated calendar name even if the key is written in a bad way", () => {
    expect(convertLocalCalendarName(requestBadFormat)).toStrictEqual(
      resultCalendarString
    );
  });

  it("Should return the same string we pass", () => {
    expect(convertLocalCalendarName(unknownCalendar)).toStrictEqual(
      unknownCalendar
    );
  });
});

describe("saveEventToDeviceCalendarTask", () => {
  const calendarId = "calendar-id";
  const title = "Promemoria per: Pagamento TARI";
  const dueDate = new Date("2026-10-20T00:00:00.000Z");
  const calendar = new Calendar.ExpoCalendar(calendarId);
  const createEvent = jest.mocked(calendar.createEvent);

  beforeEach(() => {
    createEvent.mockResolvedValue({
      id: "event-id"
    } as Calendar.ExpoCalendarEvent);
    jest.mocked(Calendar.ExpoCalendar.get).mockResolvedValue(calendar);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should create the event in the selected calendar, passing the title in the event details", async () => {
    const result = await saveEventToDeviceCalendarTask(
      calendarId,
      dueDate,
      title
    )();

    expect(Calendar.ExpoCalendar.get).toHaveBeenCalledWith(calendarId);
    expect(createEvent).toHaveBeenCalledTimes(1);
    expect(createEvent).toHaveBeenCalledWith({
      title,
      startDate: dueDate.toISOString(),
      endDate: dueDate.toISOString(),
      allDay: true,
      alarms: []
    });
    expect(result).toEqual({ _tag: "Right", right: "event-id" });
  });
});

describe("findDeviceCalendarsTask", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  // On iOS, omitting the entity type also returns Reminders lists, which
  // cannot host events
  it("should request only the calendars that can host events", async () => {
    jest.mocked(Calendar.getCalendars).mockResolvedValue([]);

    await findDeviceCalendarsTask();

    expect(Calendar.getCalendars).toHaveBeenCalledWith(
      Calendar.EntityTypes.EVENT
    );
  });
});
