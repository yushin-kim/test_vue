<script setup lang="ts">
import { VisAxis, VisGroupedBar, VisXYContainer } from "@unovis/vue";

import {
  ChartContainer,
  ChartCrosshair,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  componentToString,
  type ChartConfig,
} from "@/components/ui/chart";

type Datum = { day: string; completed: number; added: number };

const data: Datum[] = [
  { day: "월", completed: 3, added: 4 },
  { day: "화", completed: 5, added: 2 },
  { day: "수", completed: 2, added: 3 },
  { day: "목", completed: 6, added: 5 },
  { day: "금", completed: 4, added: 1 },
  { day: "토", completed: 7, added: 3 },
  { day: "일", completed: 1, added: 2 },
];

const config = {
  completed: { label: "완료한 카드", color: "var(--chart-1)" },
  added: { label: "추가한 카드", color: "var(--chart-4)" },
} satisfies ChartConfig;

// Unovis의 X축은 숫자라서 순번을 좌표로 쓰고, 눈금·툴팁에서 요일로 바꿔 보여 준다.
const x = (_: Datum, index: number) => index;
const y = [(d: Datum) => d.completed, (d: Datum) => d.added];
const colors = [config.completed.color, config.added.color];
const dayLabel = (index: number | Date) => data[Number(index)]?.day ?? "";

const tooltip = componentToString(config, ChartTooltipContent, { labelFormatter: dayLabel });
</script>

<template>
  <ChartContainer :config="config" class="aspect-auto h-64 w-full">
    <!-- min-h-0 flex-1: 차트가 범례 높이를 뺀 나머지만 차지하게 한다 -->
    <VisXYContainer
      :data="data"
      :margin="{ top: 5, right: 5, bottom: 5, left: 5 }"
      :y-domain="[0, 8]"
      aria-label="요일별 완료한 카드와 추가한 카드 수"
      class="min-h-0 flex-1"
    >
      <VisGroupedBar :x="x" :y="y" :color="colors" :rounded-corners="4" :group-padding="0.2" :bar-padding="0.1" />
      <VisAxis
        type="x"
        :tick-format="dayLabel"
        :tick-values="data.map((_, index) => index)"
        :tick-line="false"
        :domain-line="false"
        :grid-line="false"
        :min-max-ticks-only-when-width-is-less="0"
      />
      <VisAxis type="y" :tick-values="[0, 2, 4, 6, 8]" :tick-line="false" :domain-line="false" />
      <ChartTooltip />
      <ChartCrosshair :x="x" :y="y" :template="tooltip" color="#0000" />
    </VisXYContainer>
    <ChartLegendContent />
  </ChartContainer>
</template>
