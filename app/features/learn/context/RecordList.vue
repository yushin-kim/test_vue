<script setup lang="ts">
import RecordDuration from "./RecordDuration.vue";
import { useStudyPrefs } from "./study-prefs";

const records = [
  { id: 1, title: "컴포넌트와 props", minutes: 90, done: true },
  { id: 2, title: "watch와 정리", minutes: 60, done: true },
  { id: 3, title: "provide / inject", minutes: 45, done: false },
];

const { showDone } = useStudyPrefs();
const visible = computed(() => records.filter((r) => showDone.value || !r.done));
</script>

<template>
  <ul class="divide-y rounded-lg border">
    <li v-for="record in visible" :key="record.id" class="flex items-center justify-between gap-3 px-3 py-2.5">
      <span class="min-w-0 truncate text-sm" :class="{ 'text-muted-foreground line-through': record.done }">
        {{ record.title }}
      </span>
      <RecordDuration :minutes="record.minutes" />
    </li>
  </ul>
</template>
