<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { WeeklyStat } from "@/features/cards/summary";

import WeeklyChartPlot from "./WeeklyChartPlot.vue";

const props = defineProps<{ data: WeeklyStat[] }>();

const total = computed(() => props.data.reduce((sum, d) => sum + d.completed, 0));
</script>

<template>
  <Card class="shadow-none ring-border">
    <CardHeader>
      <CardTitle class="text-lg leading-7">주간 완료 추이</CardTitle>
      <CardDescription>
        최근 {{ data.length }}주 동안 완료한 카드
        <span class="font-medium text-foreground tabular-nums">{{ total }}개</span>
      </CardDescription>
    </CardHeader>
    <CardContent>
      <!-- 차트는 화면 폭을 재서 그리므로 브라우저에서만 그린다. 그 전에는 같은 높이의 뼈대를 보여 준다. -->
      <ClientOnly>
        <WeeklyChartPlot :data="data" />
        <template #fallback>
          <Skeleton class="h-64 w-full" />
        </template>
      </ClientOnly>
    </CardContent>
  </Card>
</template>
