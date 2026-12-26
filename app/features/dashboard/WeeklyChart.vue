<script setup lang="ts">
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

import WeeklyChartPlot, { type Metric, type WeeklyStat } from "./WeeklyChartPlot.vue";

const props = defineProps<{ data: WeeklyStat[] }>();

const metric = ref<Metric>("completed");

const label = computed(() => (metric.value === "completed" ? "완료 카드" : "학습 시간"));
const unit = computed(() => (metric.value === "completed" ? "개" : "시간"));
const total = computed(() => props.data.reduce((sum, d) => sum + d[metric.value], 0));
</script>

<template>
  <Card class="shadow-none ring-border">
    <CardHeader>
      <CardTitle class="text-lg leading-7">주간 학습 추이</CardTitle>
      <CardDescription>
        최근 8주 {{ label }} 합계
        <span class="font-medium text-foreground tabular-nums">{{ total }}{{ unit }}</span>
      </CardDescription>
      <CardAction>
        <!-- 선택된 버튼을 다시 누르면 빈 값이 오므로, 값이 있을 때만 바꾼다 -->
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          :model-value="metric"
          aria-label="차트 지표"
          @update:model-value="(v) => v && (metric = v as Metric)"
        >
          <ToggleGroupItem value="completed">완료 카드</ToggleGroupItem>
          <ToggleGroupItem value="hours">학습 시간</ToggleGroupItem>
        </ToggleGroup>
      </CardAction>
    </CardHeader>
    <CardContent>
      <!-- 차트는 화면 폭을 재서 그리므로 브라우저에서만 그린다. 그 전에는 같은 높이의 뼈대를 보여 준다. -->
      <ClientOnly>
        <WeeklyChartPlot :data="data" :metric="metric" />
        <template #fallback>
          <Skeleton class="h-64 w-full" />
        </template>
      </ClientOnly>
    </CardContent>
  </Card>
</template>
