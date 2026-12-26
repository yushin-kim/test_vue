<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import QuoteDemo from "@/features/learn/suspense/QuoteDemo.vue";
import StatsDemo from "@/features/learn/suspense/StatsDemo.vue";

const goals = [
  "`<Suspense>`의 `#fallback`으로 아직 준비되지 않은 부분만 뼈대로 대신 보여 주기",
  "`<script setup>`에서 `await`로 결과를 기다리고, 오류 경계로 실패한 부분만 바꿔 보여 주기",
  "느린 부분을 각각 감싸면 준비된 순서대로 나타난다는 것",
];
const files = [
  "app/features/learn/suspense/StatsDemo.vue",
  "app/features/learn/suspense/SlowStat.vue",
  "app/features/learn/suspense/QuoteDemo.vue",
  "app/features/learn/suspense/QuoteCard.vue",
  "server/api/learn/slow-stat.get.ts",
];
const tryThis = [
  "예제 1의 세 칸을 `Suspense` 하나로 감싸 보세요. 가장 느린 것을 모두 함께 기다리게 됩니다.",
  "`StatsDemo`에서 `ClientOnly`를 지우고 새로고침해 보세요. Nuxt는 서버에서 모든 `await`가 끝난 뒤에 화면을 보내므로, 2.5초 동안 빈 화면을 보게 됩니다.",
  "`NuxtErrorBoundary`를 지우고 실패하는 요청을 보내 보세요. 오류가 어디까지 번지나요?",
  "페이지 전체의 오류 화면은 `app/error.vue`가 맡습니다. 없는 주소로 들어가 확인해 보세요.",
];
</script>

<template>
  <LessonShell slug="suspense" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제 1. 준비된 순서대로 나타나기"
      description="이 페이지를 새로고침해 보세요. 세 칸이 동시에 출발해서 0.5초, 1.5초, 2.5초에 하나씩 채워집니다."
    >
      <StatsDemo />
    </LessonExample>
    <LessonExample
      title="예제 2. await와 오류 경계"
      description="실패하는 요청을 보내도 이 카드 안에서만 오류가 보이고, 나머지 화면은 그대로입니다. 개발 서버에서는 화면 구석에 Nuxt의 오류 알림도 함께 뜹니다."
    >
      <QuoteDemo />
    </LessonExample>
  </LessonShell>
</template>
