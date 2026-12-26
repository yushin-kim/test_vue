<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import UrlFilterDemo from "@/features/learn/url-state/UrlFilterDemo.vue";

const goals = [
  "필터·정렬·페이지 번호처럼 공유하고 싶은 상태는 `ref` 대신 주소에 두기",
  "`useRoute().query`로 읽고, `<NuxtLink>`나 `router.replace`로 바꾸기",
  "주소에서 읽은 값은 `computed`로 만들어, 주소가 바뀌면 화면도 따라 바뀌게 하기",
];
const files = ["app/features/learn/url-state/UrlFilterDemo.vue", "app/pages/learn/url-state.vue"];
const tryThis = [
  "난이도와 정렬을 고른 뒤 새로고침해 보세요. 그다음 주소를 복사해 새 탭에 붙여 넣어 보세요.",
  "난이도를 몇 번 바꾸고 뒤로 가기를 눌러 보세요. 정렬은 왜 뒤로 가기에 남지 않을까요? (replace와 push의 차이)",
  "주소를 `?level=abc`로 직접 고쳐 보세요. 화면이 깨지지 않는 이유를 코드에서 찾아보세요.",
  "검색어 입력칸을 만들고 검색어도 주소에 넣어 보세요. (글자마다 말고 제출하거나 입력이 멈췄을 때)",
];
</script>

<template>
  <LessonShell slug="url-state" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample
      title="예제. 주소에 남는 필터"
      description="아래 회색 칸은 지금 주소입니다. 필터를 바꾸면 함께 바뀝니다."
    >
      <UrlFilterDemo />
    </LessonExample>
  </LessonShell>
</template>
