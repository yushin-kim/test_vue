<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import DebouncedSearchDemo from "@/features/learn/ux-search/DebouncedSearchDemo.vue";
import LessonFinderDemo from "@/features/learn/ux-search/LessonFinderDemo.vue";

const goals = [
  "입력이 멈춘 뒤에만 서버에 묻고(디바운스), 늦게 온 이전 결과는 버리기",
  "찾은 이유가 보이게 일치하는 글자를 강조하고, 결과가 없을 때 다음 행동을 알려 주기",
  "화살표와 Enter로 고를 수 있게 하고, 한글 조합 중의 키 입력을 구별하기",
];
const files = [
  "app/features/learn/ux-search/DebouncedSearchDemo.vue",
  "app/features/learn/ux-search/LessonFinderDemo.vue",
  "app/composables/useDebouncedValue.ts",
  "app/components/ui/input/Input.vue",
];
const tryThis = [
  "예제 1의 400을 100과 1500으로 바꿔 보세요. 너무 짧거나 길면 어떤 점이 불편한가요?",
  "예제 2에 `Home`, `End` 키로 처음과 끝으로 가는 동작을 추가해 보세요.",
  "`isComposing` 검사를 지우고 ‘목록’을 입력하자마자 Enter를 눌러 보세요. 브라우저마다 어떻게 다른가요?",
  "일반 `<input v-model>`은 한글을 조합하는 동안 값을 바꾸지 않아 검색이 한 글자 늦습니다. `Input.vue`가 이것을 어떻게 풀었는지 찾아보세요.",
];
</script>

<template>
  <LessonShell slug="ux-search" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 요청 줄이기" description="‘useFetch’를 빠르게 입력하고 두 숫자를 비교해 보세요.">
      <DebouncedSearchDemo />
    </LessonExample>
    <LessonExample
      title="예제 2. 키보드로 레슨 찾기"
      description="이미 받은 목록에서 찾는 것이라 기다림 없이 바로 걸러집니다."
    >
      <LessonFinderDemo />
    </LessonExample>
  </LessonShell>
</template>
