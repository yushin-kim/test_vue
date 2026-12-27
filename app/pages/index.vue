<script setup lang="ts">
import { AlarmClock, CheckCircle2, Layers, Timer } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import BoardColumn from "@/features/board/BoardColumn.vue";
import CardsState from "@/features/cards/CardsState.vue";
import { DUE_SOON_DAYS, daysUntil, formatDate } from "@/features/cards/dates";
import { countByStatus, groupByStatus, recentActivity, weeklyCompleted } from "@/features/cards/summary";
import { statusOrder, type StudyCard } from "@/features/cards/types";
import { useCards } from "@/features/cards/useCards";
import RecentActivity from "@/features/dashboard/RecentActivity.vue";
import StatCards, { type Stat } from "@/features/dashboard/StatCards.vue";
import StatusSummary from "@/features/dashboard/StatusSummary.vue";
import UpcomingTable from "@/features/dashboard/UpcomingTable.vue";
import WeeklyChart from "@/features/dashboard/WeeklyChart.vue";
import { useSettings } from "@/features/settings/useSettings";

// 메인 대시보드. 카드 목록 하나를 읽어서 나머지 숫자는 모두 여기서 계산한다.
const today = useToday();
const { settings } = useSettings();
const { cards, error } = useCards();

const list = computed(() => cards.value ?? []);
const byStatus = computed(() => groupByStatus(list.value));
const counts = computed(() => countByStatus(list.value));
const weekly = computed(() => weeklyCompleted(list.value, today.value));

const upcoming = computed(() =>
  list.value
    .filter((c): c is StudyCard & { dueDate: string } => c.status !== "done" && !!c.dueDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate)),
);

const stats = computed<Stat[]>(() => {
  const thisWeek = weekly.value.at(-1)!.completed;
  const daysLeft = upcoming.value.map((c) => daysUntil(c.dueDate, today.value));
  const overdue = daysLeft.filter((d) => d < 0).length;
  return [
    {
      label: "전체 카드",
      value: list.value.length,
      unit: "개",
      icon: Layers,
      hint: `할 일 ${counts.value.todo} · 완료 ${counts.value.done}`,
    },
    { label: "진행 중", value: counts.value.doing, unit: "개", icon: Timer, hint: "지금 공부하고 있는 주제" },
    {
      label: "이번 주 완료",
      value: thisWeek,
      unit: "개",
      icon: CheckCircle2,
      delta: thisWeek - weekly.value.at(-2)!.completed,
      hint: "지난주 대비",
    },
    {
      label: "마감 임박·지남",
      value: daysLeft.filter((d) => d <= DUE_SOON_DAYS).length,
      unit: "개",
      icon: AlarmClock,
      tone: "warning",
      hint: overdue > 0 ? `그중 ${overdue}개는 마감이 지났어요` : `${DUE_SOON_DAYS}일 이내 마감`,
    },
  ];
});
</script>

<template>
  <div class="space-y-6">
    <div class="space-y-1">
      <h2 class="text-2xl leading-8 font-bold tracking-tight">오늘의 학습 현황</h2>
      <p class="text-sm text-muted-foreground">{{ formatDate(today) }} 기준</p>
    </div>

    <CardsState :cards="cards" :error="error">
      <StatCards :stats="stats" />

      <div class="grid gap-4 lg:grid-cols-3">
        <div class="min-w-0 lg:col-span-2">
          <WeeklyChart :data="weekly" />
        </div>
        <StatusSummary :counts="counts" />
      </div>

      <section class="space-y-3" aria-labelledby="board-preview-title">
        <div class="flex items-end justify-between gap-4">
          <div>
            <h2 id="board-preview-title" class="text-lg leading-7 font-semibold">보드 미리보기</h2>
            <p class="text-sm text-muted-foreground">
              칸마다 최근 카드를 {{ settings.previewCount }}개까지 보여 줍니다.
            </p>
          </div>
          <Button as-child variant="outline" size="lg">
            <NuxtLink to="/board">보드 열기</NuxtLink>
          </Button>
        </div>
        <div class="grid gap-4 md:grid-cols-3">
          <BoardColumn
            v-for="status in statusOrder"
            :key="status"
            :status="status"
            :cards="byStatus[status]"
            :today="today"
            :limit="settings.previewCount"
          />
        </div>
      </section>

      <div class="grid gap-4 lg:grid-cols-3">
        <div class="min-w-0 lg:col-span-2">
          <UpcomingTable :cards="upcoming" :today="today" />
        </div>
        <RecentActivity :items="recentActivity(list, today)" />
      </div>
    </CardsState>
  </div>
</template>
