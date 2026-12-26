<script setup lang="ts">
import { useStudyPrefs } from "./study-prefs";

/** 가장 안쪽 컴포넌트: 단위가 필요하지만, 부모(RecordList)에게 props로 받지 않고 바로 꺼내 쓴다 */
defineProps<{ minutes: number }>();
const { unit } = useStudyPrefs();
</script>

<template>
  <span class="text-sm text-muted-foreground tabular-nums">
    {{ unit === "hours" ? `${(minutes / 60).toFixed(1)}시간` : `${minutes}분` }}
  </span>
</template>
