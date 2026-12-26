<script setup lang="ts">
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import CumulativeAreaChart from "./CumulativeAreaChart.vue";
import HoursLineChart from "./HoursLineChart.vue";
import WeeklyBarChart from "./WeeklyBarChart.vue";
</script>

<template>
  <ShowcaseSection
    id="chart"
    title="Chart"
    description="Unovis를 ChartContainer로 감싸 테마 색(--chart-1~5)과 툴팁 · 범례를 통일합니다. 막대에 마우스를 올리면 툴팁이 보입니다."
    class="space-y-8"
  >
    <!-- Unovis는 브라우저에서만 그릴 수 있어서 ClientOnly로 감싸고, 서버에서는 같은 높이의 자리만 잡아 둔다. -->
    <div class="space-y-2">
      <p class="text-sm font-medium">요일별 카드 수 (VisGroupedBar · 툴팁 · 범례)</p>
      <ClientOnly>
        <WeeklyBarChart />
        <template #fallback>
          <div class="h-64 w-full" />
        </template>
      </ClientOnly>
    </div>

    <div class="grid gap-8 md:grid-cols-2">
      <div class="space-y-2">
        <p class="text-sm font-medium">주간 학습 시간 (VisLine · indicator="line")</p>
        <ClientOnly>
          <HoursLineChart />
          <template #fallback>
            <div class="h-56 w-full" />
          </template>
        </ClientOnly>
      </div>

      <div class="space-y-2">
        <p class="text-sm font-medium">누적 완료 카드 (VisArea · indicator="dashed")</p>
        <ClientOnly>
          <CumulativeAreaChart />
          <template #fallback>
            <div class="h-56 w-full" />
          </template>
        </ClientOnly>
      </div>
    </div>
  </ShowcaseSection>
</template>
