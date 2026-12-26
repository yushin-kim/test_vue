import { CalendarDate, getDayOfWeek, toCalendarDate, type DateValue } from "@internationalized/date";

/** 예제 전체에서 "오늘"로 쓰는 고정 날짜(2026년 12월 5일). 서버·클라이언트 렌더 결과를 같게 하려고 고정한다. */
export const BASE_DATE = new CalendarDate(2026, 12, 5);

/** 달력에 쓰는 로케일. 월 이름·요일과 한 주의 시작(일요일)이 여기서 정해진다. */
export const LOCALE = "ko-KR";

export const STATUSES = [
  { value: "todo", label: "할 일", dotClassName: "bg-status-todo" },
  { value: "doing", label: "진행 중", dotClassName: "bg-status-doing" },
  { value: "done", label: "완료", dotClassName: "bg-status-done" },
] as const;

export type StatusValue = (typeof STATUSES)[number]["value"];

export const SUBJECTS = [
  "자료구조",
  "알고리즘",
  "운영체제",
  "컴퓨터 네트워크",
  "데이터베이스",
  "선형대수",
  "확률과 통계",
  "영어 회화",
  "일본어 JLPT N2",
  "토익 RC",
];

export const SUBJECT_GROUPS = [
  { value: "전공", items: ["자료구조", "알고리즘", "운영체제", "컴퓨터 네트워크", "데이터베이스"] },
  { value: "수학", items: ["선형대수", "확률과 통계", "이산수학"] },
  { value: "어학", items: ["영어 회화", "일본어 JLPT N2", "토익 RC"] },
];

export const TAGS = ["시험", "과제", "복습", "예습", "스터디", "프로젝트", "자격증", "독서"];

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

/** "12월 5일 (토)" 형식. */
export function formatKoreanDate(date: DateValue) {
  return `${date.month}월 ${date.day}일 (${WEEKDAYS[getDayOfWeek(date, LOCALE, "sun")]})`;
}

/** 기준일부터 며칠 뒤인지. 지난 날짜면 음수. */
function diffInDays(date: DateValue, today: CalendarDate) {
  return toCalendarDate(date).compare(today);
}

/** 마감 표시: "D-2", "오늘 마감", "3일 지남". */
export function formatDue(date: DateValue, today: CalendarDate = BASE_DATE) {
  const diff = diffInDays(date, today);
  if (diff === 0) return "오늘 마감";
  if (diff > 0) return `D-${diff}`;
  return `${-diff}일 지남`;
}

export function dueClassName(date: DateValue, today: CalendarDate = BASE_DATE) {
  const diff = diffInDays(date, today);
  if (diff < 0) return "text-overdue";
  if (diff <= 3) return "text-due-soon";
  return "text-muted-foreground";
}
