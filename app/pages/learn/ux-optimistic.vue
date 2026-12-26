<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import OptimisticDemo from "@/features/learn/ux-optimistic/OptimisticDemo.vue";
import UndoDeleteDemo from "@/features/learn/ux-optimistic/UndoDeleteDemo.vue";

const goals = [
  "‘서버가 확인해 준 값’과 ‘화면에 보일 값’을 `ref` 두 개로 나눠, 응답 전에 화면을 먼저 바꾸고 실패하면 되돌리기",
  "확인 창으로 매번 막는 대신, 바로 실행하고 되돌릴 기회를 주기",
  "먼저 반영해도 되는 일(체크, 좋아요)과 기다려야 하는 일(결제, 메일 발송) 구별하기",
];
const files = [
  "app/features/learn/ux-optimistic/WaitingCheckbox.vue",
  "app/features/learn/ux-optimistic/OptimisticCheckbox.vue",
  "app/features/learn/ux-optimistic/UndoDeleteDemo.vue",
];
const tryThis = [
  "‘실패하게 하기’를 켜고 두 체크박스를 눌러 보세요. 되돌아갈 때 이유를 알려 주지 않으면 어떤 느낌일까요?",
  "‘DB CRUD’ 레슨의 메모 체크박스에 같은 방법을 적용해 보세요. 그 레슨에서는 저장 뒤 `memo.done`이 서버에서 새로 옵니다.",
  "삭제하고 5초 안에 브라우저를 새로고침하면 서버에는 어떤 일이 생길까요? 서버에 ‘삭제 예정 시각’을 저장하고 주기 작업으로 지우는 방법도 생각해 보세요. (백그라운드 작업 레슨)",
];
</script>

<template>
  <LessonShell slug="ux-optimistic" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제 1. 기다리기와 먼저 바꾸기"
      description="둘 다 저장에 1초가 걸립니다. 눌렀을 때의 느낌을 비교해 보세요."
    >
      <OptimisticDemo />
    </LessonExample>
    <LessonExample
      title="예제 2. 삭제하고 되돌리기"
      description="삭제하면 화면에서만 숨기고, 토스트가 사라질 때 진짜로 지웁니다."
    >
      <UndoDeleteDemo />
    </LessonExample>
  </LessonShell>
</template>
