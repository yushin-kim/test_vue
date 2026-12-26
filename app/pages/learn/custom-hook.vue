<script setup lang="ts">
import DebounceDemo from "@/features/learn/custom-hook/DebounceDemo.vue";
import LocalStorageDemo from "@/features/learn/custom-hook/LocalStorageDemo.vue";
import MediaQueryDemo from "@/features/learn/custom-hook/MediaQueryDemo.vue";
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";

const goals = [
  "상태와 `watch`를 묶어 `use`로 시작하는 함수(컴포저블)로 만들고 여러 화면에서 다시 쓰기",
  "함수 안에서 만든 `ref`는 부르는 곳마다 따로 생기고, 함수 바깥에서 만든 `ref`는 모두가 함께 쓴다는 점",
  "브라우저에만 있는 값(localStorage, 창 폭)은 `onMounted` 뒤에 읽어야 서버가 그린 화면과 어긋나지 않는다는 것",
];
const files = [
  "app/composables/useDebouncedValue.ts",
  "app/composables/useLocalStorage.ts",
  "app/composables/useIsMobile.ts",
  "app/features/learn/custom-hook/LocalStorageDemo.vue",
];
const tryThis = [
  "`useToggle(initial)` 컴포저블을 만들어 `{ on, toggle }`을 돌려주게 하고, ‘상태와 이벤트’ 레슨의 좋아요 버튼에 써 보세요.",
  "예제 1을 연 채로 같은 페이지를 새 탭에서 열고 목표를 바꿔 보세요. 원래 탭도 바뀌나요?",
  "F12 → Application → Local Storage에서 `learn:goal` 값을 찾아보세요.",
  "이미 만들어진 컴포저블 모음인 VueUse(`@vueuse/core`)의 `useDebounce`로 예제 2를 바꿔 보세요.",
];
</script>

<template>
  <LessonShell slug="custom-hook" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제 1. useLocalStorage"
      description="새로고침해도 남아 있습니다. 두 컴포넌트가 같은 key를 써서 값이 항상 같습니다."
    >
      <LocalStorageDemo />
    </LessonExample>
    <LessonExample title="예제 2. useDebouncedValue" description="검색 UX와 폼 UX 레슨에서 이 컴포저블을 다시 씁니다.">
      <DebounceDemo />
    </LessonExample>
    <LessonExample
      title="예제 3. useIsMobile"
      description="이 앱의 사이드바도 이 컴포저블로 좁은 화면인지 확인합니다. 화면에 붙을 때 구독을 시작하고, 사라질 때 끊습니다."
    >
      <MediaQueryDemo />
    </LessonExample>
  </LessonShell>
</template>
