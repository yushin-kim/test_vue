<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import PriorityDemo from "@/features/learn/ux-a11y/PriorityDemo.vue";
import ShortcutDemo from "@/features/learn/ux-a11y/ShortcutDemo.vue";

const goals = [
  "마우스 없이도 쓸 수 있게 Tab 순서와 화살표 이동을 만들기",
  "글 입력을 방해하지 않는 단축키 만들기 (입력 중 무시, 한글 자판 대응, 끄기)",
  "화면이 바뀐 것을 `aria-live`로 스크린 리더 사용자에게 알리기",
];
const files = [
  "app/features/learn/ux-a11y/PriorityDemo.vue",
  "app/features/learn/ux-a11y/ShortcutDemo.vue",
  "app/assets/css/main.css",
];
const tryThis = [
  "예제 1을 shadcn-vue의 RadioGroup이나 ToggleGroup으로 바꿔 보세요. 직접 만든 키보드 코드가 얼마나 줄어드나요?",
  "Windows에서 `Win + Ctrl + Enter`로 내레이터를 켜고 예제 2에서 할 일을 추가해 보세요. (같은 키로 끄기)",
  "`isTyping` 검사를 지우고 입력칸에 영어 n을 입력해 보세요.",
];
const checks = [
  "마우스를 치우고 Tab, Enter, Space, Esc만으로 모든 일을 할 수 있나요?",
  "지금 포커스가 어디에 있는지 눈에 보이나요?",
  "아이콘만 있는 버튼에 aria-label이 있나요?",
  "색을 구별하지 못해도 상태를 알 수 있나요? (글자나 아이콘을 함께 쓰기)",
  "브라우저 확대 200%에서도 글이 잘리거나 겹치지 않나요?",
  "운영체제의 ‘동작 줄이기’를 켜면 움직임이 멈추나요?",
];
</script>

<template>
  <LessonShell slug="ux-a11y" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제 1. 화살표로 고르기"
      description="원리를 보려고 직접 만들었습니다. 실제로는 이 동작이 들어 있는 shadcn-vue 컴포넌트를 쓰면 됩니다."
    >
      <PriorityDemo />
    </LessonExample>
    <LessonExample title="예제 2. 단축키와 알림" description="입력칸 바깥에서 N 키를 눌러 보세요.">
      <ShortcutDemo />
    </LessonExample>
    <LessonExample title="정리. 화면을 만든 뒤 확인할 것">
      <ul class="list-disc space-y-1 pl-5 text-sm leading-6">
        <li v-for="c in checks" :key="c">{{ c }}</li>
      </ul>
    </LessonExample>
  </LessonShell>
</template>
