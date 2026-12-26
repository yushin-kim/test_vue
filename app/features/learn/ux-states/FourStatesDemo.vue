<script setup lang="ts">
import { Plus, RotateCw, TriangleAlert } from "@lucide/vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { wait } from "@/features/learn/fake-server";

import DelayedSkeleton from "./DelayedSkeleton.vue";

type Scenario = "fast" | "slow" | "empty" | "error";

const scenarios: { value: Scenario; label: string }[] = [
  { value: "slow", label: "느린 응답 (2초)" },
  { value: "fast", label: "빠른 응답 (0.1초)" },
  { value: "empty", label: "결과 없음" },
  { value: "error", label: "오류" },
];

async function loadTopics(scenario: Scenario) {
  await wait(scenario === "fast" ? 100 : scenario === "slow" ? 2000 : 800);
  if (scenario === "error") throw new Error("서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요.");
  return scenario === "empty" ? [] : ["컴포넌트와 props", "watch와 정리", "Suspense와 오류 경계"];
}

/**
 * 화면이 가질 수 있는 모습을 하나의 타입으로 적는다.
 * isLoading, error, data를 따로 두면 "로딩 중인데 오류도 있는" 이상한 조합이 생길 수 있다.
 */
type View =
  { kind: "idle" } | { kind: "loading" } | { kind: "error"; message: string } | { kind: "success"; topics: string[] };

const view = ref<View>({ kind: "idle" });
let latest = 0; // 화면에 보이지 않는 값이라 일반 변수로 둔다

async function load(scenario: Scenario) {
  const id = ++latest;
  view.value = { kind: "loading" };
  try {
    const topics = await loadTopics(scenario);
    // 기다리는 동안 다른 버튼을 눌렀다면 늦게 온 응답은 버린다
    if (id === latest) view.value = { kind: "success", topics };
  } catch (error) {
    const message = error instanceof Error ? error.message : "알 수 없는 오류예요.";
    if (id === latest) view.value = { kind: "error", message };
  }
}
</script>

<template>
  <div class="space-y-4">
    <div role="group" aria-label="서버 응답 고르기" class="flex flex-wrap gap-2">
      <Button v-for="s in scenarios" :key="s.value" variant="outline" size="lg" @click="load(s.value)">
        {{ s.label }}
      </Button>
    </div>

    <div class="min-h-40">
      <p v-if="view.kind === 'idle'" class="text-sm text-muted-foreground">
        위에서 서버가 어떻게 응답할지 골라 보세요.
      </p>

      <DelayedSkeleton v-else-if="view.kind === 'loading'" />

      <Alert v-else-if="view.kind === 'error'" variant="destructive">
        <TriangleAlert />
        <AlertTitle>목록을 불러오지 못했어요</AlertTitle>
        <AlertDescription>
          <p>{{ view.message }}</p>
          <Button variant="outline" size="lg" class="mt-2" @click="load('slow')">
            <RotateCw />
            다시 시도
          </Button>
        </AlertDescription>
      </Alert>

      <div
        v-else-if="view.topics.length === 0"
        class="flex flex-col items-center gap-3 rounded-lg border border-dashed py-8 text-center"
      >
        <p class="text-sm text-muted-foreground">아직 학습 주제가 없어요. 첫 주제를 추가해 보세요.</p>
        <Button variant="outline" size="lg" @click="view = { kind: 'success', topics: ['나의 첫 학습 주제'] }">
          <Plus />
          주제 추가
        </Button>
      </div>

      <ul v-else class="space-y-2">
        <li v-for="topic in view.topics" :key="topic" class="flex h-10 items-center rounded-md border px-3 text-sm">
          {{ topic }}
        </li>
      </ul>
    </div>
  </div>
</template>
