<script setup lang="ts">
import { AlarmClock, CheckCircle2, Layers, Timer } from "@lucide/vue";

import BoardColumn from "@/features/board/BoardColumn.vue";
import { DUE_SOON_DAYS, daysUntil, formatDate } from "@/features/cards/dates";
import { SAMPLE_TODAY, recentActivity, sampleCards, weeklyStats } from "@/features/cards/sample-data";
import { statusOrder, type CardStatus, type StudyCard } from "@/features/cards/types";
import RecentActivity from "@/features/dashboard/RecentActivity.vue";
import StatCards, { type Stat } from "@/features/dashboard/StatCards.vue";
import StatusSummary from "@/features/dashboard/StatusSummary.vue";
import UpcomingTable from "@/features/dashboard/UpcomingTable.vue";
import WeeklyChart from "@/features/dashboard/WeeklyChart.vue";

// 메인 대시보드. 지금은 샘플 데이터를 쓴다. DB로 바꿀 때는 useFetch로 읽고 아래 계산을 computed로 감싸면 된다.
const today = SAMPLE_TODAY;
const cards = sampleCards;

const pick = (status: CardStatus) => cards.filter((c) => c.status === status);
const byStatus: Record<CardStatus, StudyCard[]> = { todo: pick("todo"), doing: pick("doing"), done: pick("done") };
const counts = { todo: byStatus.todo.length, doing: byStatus.doing.length, done: byStatus.done.length };

const open = cards.filter((c): c is StudyCard & { dueDate: string } => c.status !== "done" && !!c.dueDate);
const upcoming = [...open].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
const dueSoon = open.filter((c) => daysUntil(c.dueDate, today) <= DUE_SOON_DAYS);
const overdue = open.filter((c) => daysUntil(c.dueDate, today) < 0);

const thisWeek = weeklyStats.at(-1)!;
const lastWeek = weeklyStats.at(-2)!;

const stats: Stat[] = [
  {
    label: "전체 카드",
    value: cards.length,
    unit: "개",
    icon: Layers,
    hint: `할 일 ${counts.todo} · 완료 ${counts.done}`,
  },
  { label: "진행 중", value: counts.doing, unit: "개", icon: Timer, hint: "지금 공부하고 있는 주제" },
  {
    label: "이번 주 완료",
    value: thisWeek.completed,
    unit: "개",
    icon: CheckCircle2,
    delta: thisWeek.completed - lastWeek.completed,
    hint: "지난주 대비",
  },
  {
    label: "마감 임박·지남",
    value: dueSoon.length,
    unit: "개",
    icon: AlarmClock,
    tone: "warning",
    hint: overdue.length > 0 ? `그중 ${overdue.length}개는 마감이 지났어요` : `${DUE_SOON_DAYS}일 이내 마감`,
  },
];
</script>

<template>
  <div class="space-y-6">
    <div class="space-y-1">
      <h2 class="text-2xl leading-8 font-bold tracking-tight">오늘의 학습 현황</h2>
      <p class="text-sm text-muted-foreground">{{ formatDate(today) }} 기준 · 샘플 데이터</p>
    </div>

    <StatCards :stats="stats" />

    <div class="grid gap-4 lg:grid-cols-3">
      <div class="min-w-0 lg:col-span-2">
        <WeeklyChart :data="weeklyStats" />
      </div>
      <StatusSummary :counts="counts" />
    </div>

    <section class="space-y-3" aria-labelledby="board-preview-title">
      <div>
        <h2 id="board-preview-title" class="text-lg leading-7 font-semibold">보드 미리보기</h2>
        <p class="text-sm text-muted-foreground">칸마다 최근 카드 3개를 보여 줍니다.</p>
      </div>
      <div class="grid gap-4 md:grid-cols-3">
        <BoardColumn
          v-for="status in statusOrder"
          :key="status"
          :status="status"
          :cards="byStatus[status]"
          :today="today"
          :limit="3"
        />
      </div>
    </section>

    <div class="grid gap-4 lg:grid-cols-3">
      <div class="min-w-0 lg:col-span-2">
        <UpcomingTable :cards="upcoming" :today="today" />
      </div>
      <RecentActivity :items="recentActivity" />
    </div>
  </div>
</template>
