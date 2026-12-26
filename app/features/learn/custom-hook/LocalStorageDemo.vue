<script setup lang="ts">
import GoalEditor from "./GoalEditor.vue";

/** 예제 1. 이 컴포넌트와 GoalEditor가 같은 key를 쓴다. props로 잇지 않아도 값이 맞춰진다. */
const { value: goal } = useLocalStorage("learn:goal", "");
</script>

<template>
  <div class="space-y-3">
    <p class="rounded-lg bg-muted px-3 py-2.5 text-sm">
      <template v-if="goal"
        >오늘의 목표: <strong>{{ goal }}</strong></template
      >
      <span v-else class="text-muted-foreground">아직 목표가 없어요. 아래에 적어 보세요.</span>
    </p>
    <GoalEditor />
  </div>
</template>
