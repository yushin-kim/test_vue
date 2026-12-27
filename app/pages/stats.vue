<script setup lang="ts">
import { CalendarCheck, CheckCircle2, Hourglass, Percent } from "@lucide/vue";

import CardsState from "@/features/cards/CardsState.vue";
import { completionStats, countByStatus, tagStats, weeklyCompleted } from "@/features/cards/summary";
import { useCards } from "@/features/cards/useCards";
import StatCards, { type Stat } from "@/features/dashboard/StatCards.vue";
import StatusSummary from "@/features/dashboard/StatusSummary.vue";
import WeeklyChart from "@/features/dashboard/WeeklyChart.vue";
import TagStats from "@/features/stats/TagStats.vue";

useHead({ title: "학습 통계" });

const today = useToday();
const { cards, error } = useCards();

const list = computed(() => cards.value ?? []);
const weekly = computed(() => weeklyCompleted(list.value, today.value));

const stats = computed<Stat[]>(() => {
  const s = completionStats(list.value);
  const thisWeek = weekly.value.at(-1)!.completed;
  return [
    {
      label: "완료율",
      value: s.doneRate ?? "-",
      unit: s.doneRate === null ? "" : "%",
      icon: Percent,
      hint: `전체 ${list.value.length}개 중 ${s.done}개`,
    },
    {
      label: "이번 주 완료",
      value: thisWeek,
      unit: "개",
      icon: CheckCircle2,
      delta: thisWeek - weekly.value.at(-2)!.completed,
      hint: "지난주 대비",
    },
    {
      label: "평균 완료 기간",
      value: s.averageDays ?? "-",
      unit: s.averageDays === null ? "" : "일",
      icon: Hourglass,
      hint: s.averageDays === null ? "완료한 카드가 없어요" : "카드를 추가한 날부터 완료까지",
    },
    {
      label: "마감 지킨 비율",
      value: s.onTimeRate ?? "-",
      unit: s.onTimeRate === null ? "" : "%",
      icon: CalendarCheck,
      hint: s.withDue === 0 ? "마감일이 있는 완료 카드가 없어요" : `마감일이 있던 ${s.withDue}개 중 ${s.onTime}개`,
    },
  ];
});
</script>

<template>
  <div class="space-y-6">
    <div class="space-y-1">
      <h2 class="text-2xl leading-8 font-bold tracking-tight">학습 통계</h2>
      <p class="text-sm text-muted-foreground">지금 보드에 있는 카드로 계산합니다. 삭제한 카드는 빠집니다.</p>
    </div>

    <CardsState :cards="cards" :error="error">
      <StatCards :stats="stats" />
      <div class="grid gap-4 lg:grid-cols-3">
        <div class="min-w-0 lg:col-span-2">
          <WeeklyChart :data="weekly" />
        </div>
        <StatusSummary :counts="countByStatus(list)" />
      </div>
      <TagStats :rows="tagStats(list)" />
    </CardsState>
  </div>
</template>
