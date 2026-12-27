import { DAY_MS, addDays, seoulDay, toUtc } from "#shared/cards/day";

/**
 * 날짜 표기 규칙 (DESIGN.md · Voice & Content Strategy)
 * - 날짜: "12월 5일 (토)"
 * - 마감 임박: "D-2", 당일: "D-day", 지난 마감: "3일 지남"
 *
 * 문자열(YYYY-MM-DD)을 UTC 자정으로 해석해 서버·브라우저 시간대와 무관하게 같은 결과를 낸다.
 */

export { addDays, seoulDay };

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

/** "12월 5일" */
export function formatShortDate(date: string) {
  const t = new Date(toUtc(date));
  return `${t.getUTCMonth() + 1}월 ${t.getUTCDate()}일`;
}

export function formatDate(date: string) {
  return `${formatShortDate(date)} (${WEEKDAYS[new Date(toUtc(date)).getUTCDay()]})`;
}

const timeFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit" });

/** 지난 시각: "오늘 14:20", "어제 21:10", 그 전은 "12월 5일 (토)" */
export function formatPastTime(time: string, today: string) {
  const day = seoulDay(time);
  const diff = daysUntil(today, day);
  if (diff > 1) return formatDate(day);
  return `${diff === 1 ? "어제" : "오늘"} ${timeFormat.format(new Date(time))}`;
}

export function daysUntil(date: string, today: string) {
  return Math.round((toUtc(date) - toUtc(today)) / DAY_MS);
}

/** 그 날짜가 든 주의 월요일 */
export function weekStart(date: string) {
  return addDays(date, -((new Date(toUtc(date)).getUTCDay() + 6) % 7));
}

export type DueState = "overdue" | "soon" | "normal";

/** 마감 3일 이내면 임박으로 본다. */
export const DUE_SOON_DAYS = 3;

export function dueInfo(dueDate: string, today: string): { label: string; state: DueState } {
  const diff = daysUntil(dueDate, today);
  if (diff < 0) return { label: `${-diff}일 지남`, state: "overdue" };
  if (diff === 0) return { label: "D-day", state: "soon" };
  return { label: `D-${diff}`, state: diff <= DUE_SOON_DAYS ? "soon" : "normal" };
}
