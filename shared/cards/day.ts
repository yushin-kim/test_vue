/** 화면과 서버가 함께 쓰는 날짜 계산. 날짜는 모두 "YYYY-MM-DD" 문자열로 다룬다. */

export const DAY_MS = 24 * 60 * 60 * 1000;

// en-CA는 날짜를 YYYY-MM-DD로 쓴다. 시간대를 정해 두면 서버와 브라우저의 설정이 달라도 같은 날짜가 나온다.
const seoulFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul" });

/** 시각이 한국 시간으로 며칠인지 */
export function seoulDay(time: Date | string) {
  return seoulFormat.format(new Date(time));
}

/** 날짜 문자열을 UTC 자정으로 해석한다 */
export function toUtc(day: string) {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  return Date.UTC(y, m - 1, d);
}

export function addDays(day: string, days: number) {
  return new Date(toUtc(day) + days * DAY_MS).toISOString().slice(0, 10);
}
