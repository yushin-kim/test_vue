<script setup lang="ts">
type Stat = { label: string; value: string; ms: number };

const props = defineProps<{ name: string }>();

// setup에서 await를 쓰면, 결과가 올 때까지 이 컴포넌트의 화면이 멈추고 가장 가까운 <Suspense>의 fallback이 보인다
const stat = await $fetch<Stat>("/api/learn/slow-stat", { query: { name: props.name } });
</script>

<template>
  <div class="h-20 rounded-lg border p-3">
    <p class="text-xs text-muted-foreground">{{ stat.label }} · {{ stat.ms / 1000 }}초 걸림</p>
    <p class="mt-1 text-2xl font-bold tabular-nums">{{ stat.value }}</p>
  </div>
</template>
