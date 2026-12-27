<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { statusMeta, type CardStatus, type StudyCard } from "@/features/cards/types";
import { cn } from "@/lib/utils";

import CardItem from "./CardItem.vue";

/** 칸(Column): muted 바탕, 제목 옆 상태 점과 카드 개수 (DESIGN.md Components) */
const props = defineProps<{
  status: CardStatus;
  cards: StudyCard[];
  today: string;
  /** 대시보드 미리보기처럼 일부만 보여 줄 때 */
  limit?: number;
  /** 카드가 없을 때의 문구 */
  emptyText?: string;
  class?: HTMLAttributes["class"];
}>();

const meta = computed(() => statusMeta[props.status]);
const shown = computed(() => (props.limit ? props.cards.slice(0, props.limit) : props.cards));
const hidden = computed(() => props.cards.length - shown.value.length);
</script>

<template>
  <section :aria-label="`${meta.label} 칸`" :class="cn('flex flex-col gap-2 rounded-lg bg-muted p-3', props.class)">
    <header class="flex items-center gap-2 px-1 pb-1">
      <span aria-hidden="true" :class="cn('size-2 rounded-full', meta.dotClass)" />
      <h3 class="text-sm font-semibold">{{ meta.label }}</h3>
      <span class="text-xs text-muted-foreground tabular-nums">{{ cards.length }}</span>
    </header>
    <p v-if="shown.length === 0" class="px-1 py-6 text-center text-xs text-muted-foreground">
      {{ emptyText ?? "아직 카드가 없어요." }}
    </p>
    <!-- 카드 모양을 바꾸고 싶은 화면(보드)은 slot으로 바꿔 끼운다 -->
    <template v-for="card in shown" :key="card.id">
      <slot :card="card"><CardItem :card="card" :today="today" /></slot>
    </template>
    <p v-if="hidden > 0" class="px-1 text-xs text-muted-foreground">외 {{ hidden }}개</p>
  </section>
</template>
