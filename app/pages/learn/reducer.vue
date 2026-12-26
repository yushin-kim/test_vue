<script setup lang="ts">
import Code from "@/features/learn/Code.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import PlanDemo from "@/features/learn/reducer/PlanDemo.vue";

const goals = [
  "상태를 바꾸는 규칙을 `reducer` 함수 한 곳에 모으기 (Vue에 따로 있는 기능이 아니라, 함수 하나로 만드는 패턴)",
  "화면은 ‘무슨 일이 일어났는지’만 `dispatch(action)`으로 알리기",
  "`ref`를 바로 고쳐도 충분한 경우와 규칙을 모으는 것이 나은 경우 구별하기",
];
const files = ["app/features/learn/reducer/plan-reducer.ts", "app/features/learn/reducer/PlanDemo.vue"];
const tryThis = [
  '`{ type: "renamed", id, title }` action을 추가해 보세요. `PlanAction`에만 먼저 넣으면 TypeScript가 어디를 고치라고 알려 주나요?',
  "계획을 모두 60분으로 맞추는 버튼을 만들어 보세요.",
  "‘목록 렌더링’ 레슨의 코드와 비교해 보세요. 상태를 바꾸는 코드가 어디에 모여 있나요?",
];
</script>

<template>
  <LessonShell slug="reducer" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제. 학습 계획표"
      description="버튼을 누를 때마다 오른쪽에서 보낸 action과 그 결과 상태를 확인해 보세요."
    >
      <PlanDemo />
    </LessonExample>
    <LessonExample title="정리. 무엇을 쓸까요?">
      <ul class="list-disc space-y-1 pl-5 text-sm leading-6">
        <li><Code>ref</Code>를 바로 고치기: 값이 한두 개이고 바꾸는 방법이 단순할 때. 대부분 이것으로 충분합니다.</li>
        <li>리듀서 패턴: 여러 버튼이 같은 상태를 서로 다른 방법으로 바꾸거나, 함께 바뀌어야 하는 값이 여러 개일 때.</li>
        <li>여러 페이지가 함께 쓰는 상태라면 Vue 공식 상태 관리 도구인 Pinia를 쓰는 것이 보통입니다.</li>
      </ul>
    </LessonExample>
  </LessonShell>
</template>
