/**
 * 날짜 표기 규칙 (DESIGN.md · Voice & Content Strategy)
 * - 날짜: "12월 5일 (토)"
 * - 마감 임박: "D-2", 당일: "D-day", 지난 마감: "3일 지남"
 *
 * 문자열(YYYY-MM-DD)을 UTC 자정으로 해석해 서버·브라우저 시간대와 무관하게 같은 결과를 낸다.
 */

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function toUtc(date: string) {
  const [y, m, d] = date.split("-").map(Number) as [number, number, number];
  return Date.UTC(y, m - 1, d);
}

export function formatDate(date: string) {
  const t = new Date(toUtc(date));
  return `${t.getUTCMonth() + 1}월 ${t.getUTCDate()}일 (${WEEKDAYS[t.getUTCDay()]})`;
}

export function daysUntil(date: string, today: string) {
  return Math.round((toUtc(date) - toUtc(today)) / DAY_MS);
}

export function addDays(date: string, days: number) {
  return new Date(toUtc(date) + days * DAY_MS).toISOString().slice(0, 10);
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
