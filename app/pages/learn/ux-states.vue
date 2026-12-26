<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import FourStatesDemo from "@/features/learn/ux-states/FourStatesDemo.vue";
import KeepContentDemo from "@/features/learn/ux-states/KeepContentDemo.vue";

const goals = [
  "데이터를 쓰는 화면은 성공만이 아니라 로딩, 빈 결과, 오류까지 네 가지 모습을 모두 만들기",
  "빈 화면에는 다음에 할 행동을, 오류에는 원인과 다시 시도 버튼을 함께 주기",
  "이미 보이는 내용은 지우지 않고 새로고침하고, 아주 짧은 로딩은 보여 주지 않기",
];
const files = [
  "app/features/learn/ux-states/FourStatesDemo.vue",
  "app/features/learn/ux-states/DelayedSkeleton.vue",
  "app/features/learn/ux-states/KeepContentDemo.vue",
];
const tryThis = [
  "`DelayedSkeleton`의 200을 0으로 바꾸고 ‘빠른 응답’을 여러 번 눌러 보세요. 어느 쪽이 더 빨라 보이나요?",
  "‘느린 응답’을 누르고 바로 ‘결과 없음’을 눌러 보세요. 늦게 도착한 응답을 버리는 코드를 지우면 어떻게 되나요?",
  "오류 문구를 ‘오류가 발생했습니다’로 바꿔 보고, 사용자가 무엇을 해야 할지 알 수 있는지 비교해 보세요.",
];
</script>

<template>
  <LessonShell slug="ux-states" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제 1. 네 가지 모습"
      description="버튼으로 서버의 응답을 골라 보세요. 화면이 비거나 멈춘 것처럼 보이는 순간이 없어야 합니다."
    >
      <FourStatesDemo />
    </LessonExample>
    <LessonExample
      title="예제 2. 하던 일을 끊지 않기"
      description="누른 버튼이 스스로 진행 상태를 알려 주고, 두 번 눌리지 않게 막습니다."
    >
      <KeepContentDemo />
    </LessonExample>
  </LessonShell>
</template>
