<script setup lang="ts">
import { Pause, Play, RotateCcw } from "@lucide/vue";

import { Button } from "@/components/ui/button";

/** 예제 1. 스톱워치: running이 true인 동안만 타이머(Vue 바깥의 것)를 켜 둔다 */
const running = ref(false);
const seconds = ref(0);

// watch(볼 값, 바뀌면 할 일)
watch(running, (isRunning) => {
  if (!isRunning) return;
  const timer = setInterval(() => seconds.value++, 1000);
  // 정리 함수: running이 또 바뀌거나 화면에서 사라질 때 실행된다. 없으면 타이머가 계속 쌓인다.
  onWatcherCleanup(() => clearInterval(timer));
});

const mm = computed(() => String(Math.floor(seconds.value / 60)).padStart(2, "0"));
const ss = computed(() => String(seconds.value % 60).padStart(2, "0"));

function reset() {
  running.value = false;
  seconds.value = 0;
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <span role="timer" class="w-28 text-3xl font-bold tabular-nums">{{ mm }}:{{ ss }}</span>
    <Button variant="outline" size="lg" @click="running = !running">
      <Pause v-if="running" />
      <Play v-else />
      {{ running ? "멈추기" : "시작" }}
    </Button>
    <Button variant="ghost" size="lg" :disabled="seconds === 0" @click="reset">
      <RotateCcw />
      초기화
    </Button>
  </div>
</template>
