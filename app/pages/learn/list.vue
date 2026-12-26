<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import TopicListDemo from "@/features/learn/list/TopicListDemo.vue";

const goals = [
  "`v-for`로 배열을 화면 목록으로 바꾸고, 각 항목에 `:key`를 주는 이유",
  "배열 상태 바꾸기: `push`로 추가하고, 항목의 값을 바로 고치고, `filter`로 삭제하기",
  "검색 결과나 개수처럼 상태에서 계산할 수 있는 값은 따로 저장하지 않고 `computed`로 만들기",
];
const files = ["app/features/learn/list/TopicListDemo.vue"];
const tryThis = [
  "‘완료 숨기기’ 스위치(Switch)를 추가해 완료한 주제를 목록에서 감춰 보세요.",
  "주제를 완료 안 한 것 → 완료한 것 순서로 정렬해 보세요. (`computed` 안에서는 원본을 바꾸지 않는 `toSorted`를 쓰세요)",
  '`:key="topic.id"`를 지우고 `npm run lint`를 실행하면 무엇을 알려 주는지 확인해 보세요.',
];
</script>

<template>
  <LessonShell slug="list" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제. 학습 주제 목록"
      description="메모리(상태)에만 저장되므로 새로고침하면 처음으로 돌아갑니다. DB에 저장하는 버전은 ‘DB CRUD’ 레슨에서 만듭니다."
    >
      <TopicListDemo />
    </LessonExample>
  </LessonShell>
</template>
