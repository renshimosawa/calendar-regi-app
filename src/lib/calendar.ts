import dayjs, { type Dayjs } from "dayjs";
import { SITE_URL } from "@/lib/site";

export interface CalendarEvent {
  title: string;
  /** ISO 形式のローカル日時 (YYYY-MM-DDTHH:mm:ss) */
  startDate: string;
  /** ISO 形式のローカル日時 (YYYY-MM-DDTHH:mm:ss) */
  endDate: string;
  location: string;
}

/** 共有URLに載せる日時の形式。既に配布済みのURLと互換を保つため変えない */
const SHARE_DATE_FORMAT = "YYYY-MM-DDTHHmmss";
const ISO_LOCAL_FORMAT = "YYYY-MM-DDTHH:mm:ss";

type QueryValue = string | string[] | undefined;

const buildQuery = (params: Record<string, string>) =>
  Object.entries(params)
    .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
    .join("&");

const first = (value: QueryValue) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

export const buildShareUrl = (event: {
  title: string;
  start: Dayjs;
  end: Dayjs;
  location: string;
}) =>
  `${SITE_URL}/render/?${buildQuery({
    title: event.title,
    start: event.start.format(SHARE_DATE_FORMAT),
    end: event.end.format(SHARE_DATE_FORMAT),
    location: event.location,
  })}`;

export const parseShareQuery = (query: {
  title?: QueryValue;
  start?: QueryValue;
  end?: QueryValue;
  location?: QueryValue;
}): CalendarEvent => ({
  title: first(query.title),
  startDate: dayjs(first(query.start)).format(ISO_LOCAL_FORMAT),
  endDate: dayjs(first(query.end)).format(ISO_LOCAL_FORMAT),
  location: first(query.location),
});

const toCompactDate = (isoDate: string) => isoDate.replace(/[-:]/g, "");

export const googleCalendarUrl = (event: CalendarEvent) =>
  `https://calendar.google.com/calendar/u/0/r/eventedit?${buildQuery({
    text: event.title,
    dates: `${toCompactDate(event.startDate)}/${toCompactDate(event.endDate)}`,
    location: event.location,
  })}`;

/** TimeTree は日付しか指定できない */
export const timetreeUrl = (event: CalendarEvent) =>
  `https://timetreeapp.com/calendars/events/new?${buildQuery({
    title: event.title,
    date: event.startDate.split("T")[0],
  })}`;

export const outlookUrl = (event: CalendarEvent) =>
  `https://outlook.live.com/calendar/0/deeplink/compose?${buildQuery({
    subject: event.title,
    startdt: event.startDate,
    enddt: event.endDate,
    location: event.location,
  })}`;
