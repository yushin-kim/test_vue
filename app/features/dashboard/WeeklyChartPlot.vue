<script setup lang="ts">
import { VisAxis, VisGroupedBar, VisXYContainer } from "@unovis/vue";

import {
  ChartContainer,
  ChartCrosshair,
  ChartTooltip,
  ChartTooltipContent,
  componentToString,
  type ChartConfig,
} from "@/components/ui/chart";
import type { WeeklyStat } from "@/features/cards/summary";

/** 차트가 그려지는 부분. componentToString은 브라우저에서만 동작하므로 반드시 <ClientOnly> 안에서 쓴다. */
const props = defineProps<{ data: WeeklyStat[] }>();

const config = { completed: { label: "완료 카드", color: "var(--chart-1)" } } satisfies ChartConfig;

const activeIndex = ref<number | null>(null);

// 가로축은 0, 1, 2... 순번이고, 눈금 글자만 주 이름으로 바꿔 보여 준다
const x = (_: WeeklyStat, i: number) => i;
const weekLabel = (i: number | Date) => props.data[Number(i)]?.week ?? "";
// 카드가 적은 주에도 세로축이 정수로만 나뉘게 최소 4까지 보여 준다
const yMax = computed(() => Math.max(4, ...props.data.map((d) => d.completed)));
const integerLabel = (value: number | Date) => (Number.isInteger(Number(value)) ? String(value) : "");
const ticks = computed(() => props.data.map((_, i) => i));

// 툴팁은 Vue 컴포넌트를 HTML 문자열로 바꿔 차트 라이브러리(unovis)에 넘긴다
const tooltip = componentToString(config, ChartTooltipContent, { labelFormatter: weekLabel });

// 호버한 막대만 진하게, 나머지는 흐리게.
// 차트 라이브러리는 함수가 새것으로 바뀌어야 다시 그리므로, activeIndex가 바뀔 때마다 새 함수를 만든다.
const barStyle = computed(() => {
  const active = activeIndex.value;
  return (_: WeeklyStat, i: number) => ({ opacity: active === null || active === i ? 1 : 0.4 });
});
</script>

<template>
  <ChartContainer :config="config" class="aspect-auto h-64 w-full" @mouseleave="activeIndex = null">
    <VisXYContainer :data="data" :margin="{ left: 4, right: 8 }" :y-domain="[0, yMax]">
      <VisGroupedBar
        :x="x"
        :y="(d: WeeklyStat) => d.completed"
        color="var(--color-completed)"
        :rounded-corners="6"
        :group-max-width="36"
        :bar-style="barStyle"
      />
      <VisAxis
        type="x"
        :tick-values="ticks"
        :tick-format="weekLabel"
        :tick-line="false"
        :domain-line="false"
        :grid-line="false"
      />
      <VisAxis type="y" :num-ticks="5" :tick-format="integerLabel" :tick-line="false" :domain-line="false" />
      <ChartTooltip />
      <ChartCrosshair
        :template="tooltip"
        color="transparent"
        :on-crosshair-move="(_x?: unknown, _d?: unknown, i?: number) => (activeIndex = i ?? null)"
      />
    </VisXYContainer>
  </ChartContainer>
</template>
