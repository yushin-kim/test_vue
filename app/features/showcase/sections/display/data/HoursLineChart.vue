<script setup lang="ts">
import { VisAxis, VisLine, VisScatter, VisXYContainer } from "@unovis/vue";

import {
  ChartContainer,
  ChartCrosshair,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  componentToString,
  type ChartConfig,
} from "@/components/ui/chart";

type Datum = { week: string; planned: number; actual: number };

const data: Datum[] = [
  { week: "1주", planned: 10, actual: 8 },
  { week: "2주", planned: 12, actual: 11 },
  { week: "3주", planned: 12, actual: 13 },
  { week: "4주", planned: 14, actual: 10 },
  { week: "5주", planned: 14, actual: 15 },
  { week: "6주", planned: 16, actual: 14 },
];

const config = {
  planned: { label: "계획 시간", color: "var(--chart-4)" },
  actual: { label: "실제 시간", color: "var(--chart-1)" },
} satisfies ChartConfig;

const x = (_: Datum, index: number) => index;
const planned = (d: Datum) => d.planned;
const actual = (d: Datum) => d.actual;
const weekLabel = (index: number | Date) => data[Number(index)]?.week ?? "";

const tooltip = componentToString(config, ChartTooltipContent, { indicator: "line", labelFormatter: weekLabel });
</script>

<template>
  <ChartContainer
    :config="config"
    cursor
    class="aspect-auto h-56 w-full [--vis-crosshair-line-stroke-color:var(--border)]"
  >
    <VisXYContainer
      :data="data"
      :margin="{ top: 5, right: 12, bottom: 5, left: 4 }"
      :y-domain="[0, 16]"
      aria-label="주차별 계획 시간과 실제 학습 시간"
      class="min-h-0 flex-1"
    >
      <VisLine :x="x" :y="planned" :color="config.planned.color" :line-width="2" :line-dash-array="[4, 4]" />
      <VisLine :x="x" :y="actual" :color="config.actual.color" :line-width="2" />
      <!-- 실제 시간 선에만 흰 바탕의 점(반지름 4px)을 찍는다 -->
      <VisScatter :x="x" :y="actual" :size="8" color="#fff" :stroke-color="config.actual.color" :stroke-width="2" />
      <VisAxis
        type="x"
        :tick-format="weekLabel"
        :tick-values="data.map((_, index) => index)"
        :tick-line="false"
        :domain-line="false"
        :grid-line="false"
        :min-max-ticks-only-when-width-is-less="0"
      />
      <VisAxis type="y" :tick-values="[0, 4, 8, 12, 16]" :tick-line="false" :domain-line="false" />
      <ChartTooltip />
      <ChartCrosshair
        :x="x"
        :y="[planned, actual]"
        :color="[config.planned.color, config.actual.color]"
        :template="tooltip"
      />
    </VisXYContainer>
    <ChartLegendContent />
  </ChartContainer>
</template>
