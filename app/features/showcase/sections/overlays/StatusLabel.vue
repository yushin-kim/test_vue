<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { cn } from "@/lib/utils";

import { type CardStatus, STATUS_LABEL } from "./shared";

/** 상태는 색만으로 구분하지 않도록 점 + 텍스트를 함께 보여 준다. */
const props = defineProps<{ status: CardStatus; class?: HTMLAttributes["class"] }>();

const STATUS_DOT: Record<CardStatus, string> = {
  todo: "bg-status-todo",
  doing: "bg-status-doing",
  done: "bg-status-done",
};
</script>

<template>
  <span :class="cn('inline-flex items-center gap-1.5 text-xs text-muted-foreground', props.class)">
    <span aria-hidden="true" :class="cn('size-2 rounded-full', STATUS_DOT[props.status])" />
    {{ STATUS_LABEL[props.status] }}
  </span>
</template>
