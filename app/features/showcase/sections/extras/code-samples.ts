// </script>가 들어간 예제를 .vue 파일 안에 쓰면 SFC가 거기서 끝난 것으로 읽히므로 별도 파일로 뺐다.

export const COUNTER_CODE = `<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);

function increase() {
  count.value = count.value + 1;
}
</script>

<template>
  <button type="button" @click="increase">오늘 푼 문제 {{ count }}개</button>
</template>
`;

export const DIFF_BEFORE = `count.value = count.value + 1;`;
export const DIFF_AFTER = `count.value++;`;

export const ERROR_LOG = `Error: Maximum recursive updates exceeded in component <StudyCounter>.
This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself.
    at StudyCounter (StudyCounter.vue:7:3)`;

export const TIMER_SNIPPET = `function useStudyTimer(minutes: number) {
  const left = ref(minutes * 60);
  let id: ReturnType<typeof setInterval> | undefined;

  onMounted(() => {
    id = setInterval(() => left.value--, 1000);
  });
  onUnmounted(() => clearInterval(id));

  return left;
}`;
