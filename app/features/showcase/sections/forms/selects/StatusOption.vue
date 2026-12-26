<script setup lang="ts">
import { computed } from "vue";

import { STATUSES } from "../data";

/** Select 항목에 쓰는 상태 점 + 텍스트. 상태를 색만으로 구분하지 않도록 글자를 함께 둔다. */
const props = defineProps<{ value: string }>();

const status = computed(() => STATUSES.find((s) => s.value === props.value));
</script>

<template>
  <template v-if="status">
    <span :class="['size-2 shrink-0 rounded-full', status.dotClassName]" aria-hidden="true" />
    {{ status.label }}
  </template>
</template>
