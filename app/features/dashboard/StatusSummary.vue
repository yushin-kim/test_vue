<script setup lang="ts">
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import StatusLabel from "@/features/board/StatusLabel.vue";
import { statusMeta, statusOrder, type CardStatus } from "@/features/cards/types";
import { cn } from "@/lib/utils";

const props = defineProps<{ counts: Record<CardStatus, number> }>();

const indicatorClass: Record<CardStatus, string> = {
  todo: "*:data-[slot=progress-indicator]:bg-status-todo",
  doing: "*:data-[slot=progress-indicator]:bg-status-doing",
  done: "*:data-[slot=progress-indicator]:bg-status-done",
};

const total = computed(() => statusOrder.reduce((sum, s) => sum + props.counts[s], 0));
const percent = (count: number) => (total.value === 0 ? 0 : Math.round((count / total.value) * 100));
const rows = computed(() =>
  statusOrder.map((status) => ({ status, count: props.counts[status], value: percent(props.counts[status]) })),
);
</script>

<template>
  <Card class="shadow-none ring-border">
    <CardHeader>
      <CardTitle class="text-lg leading-7">상태별 카드</CardTitle>
      <CardDescription>전체 {{ total }}개 중 완료 비율</CardDescription>
    </CardHeader>
    <CardContent class="space-y-5">
      <p class="text-3xl font-bold tabular-nums">
        {{ percent(counts.done) }}<span class="ml-0.5 text-base font-medium text-muted-foreground">%</span>
      </p>
      <ul class="space-y-1">
        <li v-for="row in rows" :key="row.status" class="-mx-2 space-y-1.5 rounded-md hover-row px-2 py-1.5">
          <div class="flex items-center justify-between">
            <StatusLabel :status="row.status" />
            <span class="text-xs text-muted-foreground tabular-nums">{{ row.count }}개 · {{ row.value }}%</span>
          </div>
          <Progress
            :model-value="row.value"
            :class="cn('h-2', indicatorClass[row.status])"
            :aria-label="`${statusMeta[row.status].label} 비율`"
          />
        </li>
      </ul>
    </CardContent>
    <!-- mt-auto: 옆 카드에 맞춰 높이가 늘어나도 바닥에 붙는다 -->
    <CardFooter class="mt-auto text-xs text-muted-foreground">완료한 카드는 보드의 ‘완료’ 칸에 모입니다.</CardFooter>
  </Card>
</template>
