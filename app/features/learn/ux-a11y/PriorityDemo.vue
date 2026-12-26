<script setup lang="ts">
import { Kbd } from "@/components/ui/kbd";

/** 예제 1. 묶음 안에서는 화살표로 이동한다. Tab은 묶음 전체를 한 번에 지나간다 (roving tabindex). */
const priorities = ["낮음", "보통", "높음", "긴급"];
const selected = ref(1);
const group = useTemplateRef<HTMLDivElement>("group");

function handleKeydown(event: KeyboardEvent) {
  const last = priorities.length - 1;
  const current = selected.value;
  let next: number;
  if (event.key === "ArrowRight" || event.key === "ArrowDown") next = current === last ? 0 : current + 1;
  else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = current === 0 ? last : current - 1;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = last;
  else return;

  event.preventDefault(); // 화살표로 페이지가 스크롤되는 것을 막는다
  selected.value = next;
  (group.value?.children[next] as HTMLElement | undefined)?.focus();
}
</script>

<template>
  <div class="space-y-3">
    <div
      ref="group"
      role="radiogroup"
      aria-label="우선순위"
      class="inline-flex gap-1 rounded-lg border p-1"
      @keydown="handleKeydown"
    >
      <!-- tabindex: 고른 것 하나만 Tab으로 들어올 수 있다 -->
      <button
        v-for="(label, i) in priorities"
        :key="label"
        type="button"
        role="radio"
        :aria-checked="i === selected"
        :tabindex="i === selected ? 0 : -1"
        class="h-9 cursor-pointer rounded-md hover-accent px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        :class="{ 'bg-accent font-medium text-accent-foreground': i === selected }"
        @click="selected = i"
      >
        {{ label }}
      </button>
    </div>
    <p class="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
      <Kbd>Tab</Kbd> 들어가기 <Kbd>←</Kbd><Kbd>→</Kbd> 고르기 <Kbd>Home</Kbd><Kbd>End</Kbd> 처음·끝
    </p>
  </div>
</template>
