<script setup lang="ts">
import { VisArea, VisAxis, VisXYContainer } from "@unovis/vue";

import {
  ChartContainer,
  ChartCrosshair,
  ChartTooltip,
  ChartTooltipContent,
  componentToString,
  type ChartConfig,
} from "@/components/ui/chart";

type Datum = { done: number };

// 값이 하나뿐일 때 툴팁이 날짜를 항목 안에 넣어 보여 주도록, 날짜는 데이터와 따로 둔다.
const DATES = ["12/1", "12/2", "12/3", "12/4", "12/5", "12/6", "12/7"];
const data: Datum[] = [{ done: 2 }, { done: 5 }, { done: 7 }, { done: 13 }, { done: 17 }, { done: 18 }, { done: 25 }];

const config = {
  done: { label: "누적 완료 카드", color: "var(--chart-1)" },
} satisfies ChartConfig;

const x = (_: Datum, index: number) => index;
const y = (d: Datum) => d.done;
const dateLabel = (index: number | Date) => DATES[Number(index)] ?? "";

const tooltip = componentToString(config, ChartTooltipContent, { indicator: "dashed", labelFormatter: dateLabel });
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
      :y-domain="[0, 28]"
      aria-label="날짜별 누적 완료 카드 수"
      class="min-h-0 flex-1"
    >
      <VisArea :x="x" :y="y" :color="config.done.color" :opacity="0.15" line :line-width="2" />
      <VisAxis
        type="x"
        :tick-format="dateLabel"
        :tick-values="data.map((_, index) => index)"
        :tick-line="false"
        :domain-line="false"
        :grid-line="false"
        :min-max-ticks-only-when-width-is-less="0"
      />
      <VisAxis type="y" :tick-values="[0, 7, 14, 21, 28]" :tick-line="false" :domain-line="false" />
      <ChartTooltip />
      <ChartCrosshair :x="x" :y="y" :color="config.done.color" :template="tooltip" />
    </VisXYContainer>
  </ChartContainer>
</template>
