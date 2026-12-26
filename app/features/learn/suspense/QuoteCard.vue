<script setup lang="ts">
import { wait } from "@/features/learn/fake-server";

const props = defineProps<{ ok: boolean }>();

/** 1.2초 걸리는 서버를 흉내 낸다 */
async function loadQuote(ok: boolean) {
  await wait(1200);
  if (!ok) throw new Error("서버가 응답하지 않았어요.");
  return { text: "먼저 동작하게 만들고, 그다음 바르게 만들고, 그다음 빠르게 만들어라.", by: "켄트 벡" };
}

/**
 * 기다리는 중 → 가장 가까운 <Suspense>의 fallback이 보임
 * 실패       → 가장 가까운 오류 경계가 보임
 * 그래서 이 컴포넌트에는 isLoading도 error도 없다. 성공한 모습만 그리면 된다.
 */
const quote = await loadQuote(props.ok);
</script>

<template>
  <blockquote class="space-y-1 rounded-lg border p-4">
    <p class="text-sm">{{ quote.text }}</p>
    <footer class="text-xs text-muted-foreground">{{ quote.by }}</footer>
  </blockquote>
</template>
