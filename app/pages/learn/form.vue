<script setup lang="ts">
import SignupFormDemo from "@/features/learn/form/SignupFormDemo.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "`v-model`로 입력창과 상태를 양쪽으로 잇기 (`:model-value` + `@update:model-value`를 줄여 쓴 것)",
  "`@submit.prevent`로 새로고침을 막고 직접 검사하기",
  "오류가 있는 칸에만 빨간 테두리와 안내 문구를 보여 주는 법 (aria-invalid)",
];
const files = ["app/features/learn/form/SignupFormDemo.vue"];
const tryThis = [
  "‘비밀번호’ 칸을 추가하고 8자 미만이면 오류를 보여 주세요.",
  "`watch(form, ...)`로 입력할 때마다 바로 검사하도록 바꿔 보고, 제출할 때만 검사하는 것과 비교해 보세요.",
  "가입한 뒤 입력칸을 모두 비우도록 해 보세요.",
];
</script>

<template>
  <LessonShell slug="form" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제. 가입 폼"
      description="오른쪽에서 입력할 때마다 상태 값이 어떻게 바뀌는지 확인해 보세요."
    >
      <SignupFormDemo />
    </LessonExample>
  </LessonShell>
</template>
