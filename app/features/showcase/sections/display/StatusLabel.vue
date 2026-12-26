<script setup lang="ts">
import type { HTMLAttributes } from "vue";

import { cn } from "@/lib/utils";

import { STATUS_LABEL, type StudyStatus } from "./study-data";
import StatusDot from "./StatusDot.vue";

/** 점 + 텍스트로 된 상태 표시. */
const props = defineProps<{ status: StudyStatus; class?: HTMLAttributes["class"] }>();
</script>

<template>
  <span :class="cn('inline-flex items-center gap-1.5', props.class)">
    <StatusDot :status="props.status" />
    {{ STATUS_LABEL[props.status] }}
  </span>
</template>
