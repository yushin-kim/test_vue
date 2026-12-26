<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import FriendlyFormDemo from "@/features/learn/ux-form/FriendlyFormDemo.vue";

const goals = [
  "오류를 알맞은 때에 보여 주기: 입력하는 중이 아니라 칸을 벗어날 때, 고치면 바로 사라지게",
  "제출했을 때 고쳐야 할 첫 칸으로 포커스 옮기기 (`nextTick`으로 화면이 그려진 뒤에)",
  "쓰던 글을 잃지 않게 임시 저장하고, 글자 수 제한은 자르지 않고 알려 주기",
];
const files = ["app/features/learn/ux-form/FriendlyFormDemo.vue", "app/composables/useLocalStorage.ts"];
const tryThis = [
  "몇 글자 쓰고 새로고침해 보세요. 그대로 남아 있나요?",
  "`errorOf`가 항상 `allErrors.value[name]`을 돌려주게 바꿔 보세요. 화면을 열자마자 빨간 글이 보이면 어떤 느낌인가요?",
  "저장하지 않고 창을 닫으려 할 때 경고하도록 `onMounted`에서 `beforeunload` 이벤트를 구독해 보세요. 임시 저장이 있는데도 이 경고가 필요할까요?",
];
</script>

<template>
  <LessonShell slug="ux-form" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제. 학습 자료 추가"
      description="제목을 비운 채 저장하거나, 링크에 아무 글이나 쓰고 다른 칸으로 옮겨 보세요."
    >
      <FriendlyFormDemo />
    </LessonExample>
  </LessonShell>
</template>
