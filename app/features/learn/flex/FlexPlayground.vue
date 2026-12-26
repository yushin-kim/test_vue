<script setup lang="ts">
import OptionGroup from "./OptionGroup.vue";

// Tailwind는 코드에 "완성된 클래스 이름"이 적혀 있어야 CSS를 만든다.
// `justify-${value}`처럼 조립하면 안 되고, 아래처럼 전체 이름을 적어 둔다.
const justifyClass = {
  start: "justify-start",
  center: "justify-center",
  between: "justify-between",
  end: "justify-end",
} as const;

const itemsClass = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
} as const;

const directionClass = { row: "flex-row", col: "flex-col" } as const;

const direction = ref<keyof typeof directionClass>("row");
const justify = ref<keyof typeof justifyClass>("start");
const items = ref<keyof typeof itemsClass>("start");

const classes = computed(
  () => `flex gap-3 ${directionClass[direction.value]} ${justifyClass[justify.value]} ${itemsClass[items.value]}`,
);

// 높이가 다른 상자 3개: items 정렬 차이가 잘 보이도록
const boxes = [
  { n: 1, size: "min-h-10 min-w-16" },
  { n: 2, size: "min-h-20 min-w-24" },
  { n: 3, size: "min-h-14 min-w-12" },
];
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap gap-4">
      <OptionGroup
        v-model="direction"
        label="방향"
        :options="[
          { value: 'row', label: '가로' },
          { value: 'col', label: '세로' },
        ]"
      />
      <OptionGroup
        v-model="justify"
        label="주축 정렬 (justify)"
        :options="[
          { value: 'start', label: 'start' },
          { value: 'center', label: 'center' },
          { value: 'between', label: 'between' },
          { value: 'end', label: 'end' },
        ]"
      />
      <OptionGroup
        v-model="items"
        label="교차축 정렬 (items)"
        :options="[
          { value: 'start', label: 'start' },
          { value: 'center', label: 'center' },
          { value: 'end', label: 'end' },
          { value: 'stretch', label: 'stretch' },
        ]"
      />
    </div>

    <code class="block overflow-x-auto rounded-md bg-muted px-3 py-2 font-mono text-xs">class="{{ classes }}"</code>

    <div :class="classes" class="h-64 rounded-lg border border-dashed p-3">
      <div
        v-for="box in boxes"
        :key="box.n"
        :class="box.size"
        class="flex items-center justify-center rounded-md bg-accent text-sm font-semibold text-accent-foreground"
      >
        {{ box.n }}
      </div>
    </div>
  </div>
</template>
