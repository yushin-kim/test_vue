import { addDays, daysUntil, formatPastTime, formatShortDate, seoulDay, weekStart } from "./dates";
import { statusOrder, type CardStatus, type StudyCard } from "./types";

/** 카드 목록에서 숫자를 뽑는 함수 모음. 대시보드와 학습 통계가 함께 쓴다. */

export function groupByStatus(cards: StudyCard[]) {
  const pick = (status: CardStatus) => cards.filter((c) => c.status === status);
  return { todo: pick("todo"), doing: pick("doing"), done: pick("done") };
}

export function countByStatus(cards: StudyCard[]) {
  const groups = groupByStatus(cards);
  return Object.fromEntries(statusOrder.map((s) => [s, groups[s].length])) as Record<CardStatus, number>;
}

export type WeeklyStat = { week: string; completed: number };

/** 최근 몇 주 동안 주마다 완료한 카드 수. 주는 한국 시간 월요일에 시작한다. */
export function weeklyCompleted(cards: StudyCard[], today: string, weeks = 8): WeeklyStat[] {
  const counts = new Map<string, number>();
  for (const card of cards) {
    if (!card.completedAt) continue;
    const week = weekStart(seoulDay(card.completedAt));
    counts.set(week, (counts.get(week) ?? 0) + 1);
  }
  const thisWeek = weekStart(today);
  return Array.from({ length: weeks }, (_, i) => {
    const week = addDays(thisWeek, (i - weeks + 1) * 7);
    return { week: formatShortDate(week), completed: counts.get(week) ?? 0 };
  });
}

/** 카드에 남은 시각으로 만든 최근 활동. 칸을 옮긴 기록은 DB에 없어서 추가와 완료만 나온다. */
export function recentActivity(cards: StudyCard[], today: string, limit = 5) {
  return cards
    .flatMap((card) => [
      { id: `${card.id}-added`, at: card.createdAt, text: `‘${card.title}’ 카드를 추가했어요.` },
      ...(card.completedAt
        ? [{ id: `${card.id}-done`, at: card.completedAt, text: `‘${card.title}’ 카드를 완료했어요.` }]
        : []),
    ])
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, limit)
    .map(({ id, text, at }) => ({ id, text, time: formatPastTime(at, today) }));
}

const percent = (part: number, whole: number) => (whole === 0 ? null : Math.round((part / whole) * 100));

/** 완료율, 완료까지 걸린 날, 마감을 지킨 비율. 계산할 카드가 없으면 null */
export function completionStats(cards: StudyCard[]) {
  const done = cards.flatMap((c) => (c.completedAt ? [{ ...c, completedDay: seoulDay(c.completedAt) }] : []));
  const withDue = done.filter((c) => c.dueDate);
  const onTime = withDue.filter((c) => c.completedDay <= c.dueDate!);
  const days = done.reduce((sum, c) => sum + daysUntil(c.completedDay, seoulDay(c.createdAt)), 0);
  return {
    doneRate: percent(done.length, cards.length),
    averageDays: done.length === 0 ? null : Math.round((days / done.length) * 10) / 10,
    onTimeRate: percent(onTime.length, withDue.length),
    done: done.length,
    onTime: onTime.length,
    withDue: withDue.length,
  };
}

/** 태그별 카드 수와 완료 수. 카드가 많은 순서 */
export function tagStats(cards: StudyCard[]) {
  const stats = new Map<string, { tag: string; total: number; done: number }>();
  for (const card of cards) {
    for (const tag of card.tags) {
      const row = stats.get(tag) ?? { tag, total: 0, done: 0 };
      row.total++;
      if (card.status === "done") row.done++;
      stats.set(tag, row);
    }
  }
  return [...stats.values()].sort((a, b) => b.total - a.total || a.tag.localeCompare(b.tag, "ko"));
}
