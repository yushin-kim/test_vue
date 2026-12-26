<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { cn } from "@/lib/utils";

import type { StudyStatus } from "./study-data";

/** 상태 점(8px). 색만으로 상태를 전달하지 않도록 항상 텍스트와 함께 쓴다. */
const props = defineProps<{ status: StudyStatus; class?: HTMLAttributes["class"] }>();

const DOT_CLASS: Record<StudyStatus, string> = {
  todo: "bg-status-todo",
  doing: "bg-status-doing",
  done: "bg-status-done",
};
</script>

<template>
  <span aria-hidden="true" :class="cn('size-2 shrink-0 rounded-full', DOT_CLASS[props.status], props.class)" />
</template>
