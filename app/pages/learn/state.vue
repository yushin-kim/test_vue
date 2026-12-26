<script setup lang="ts">
import LessonExample from "@/features/learn/LessonExample.vue";
import LessonShell from "@/features/learn/LessonShell.vue";
import CounterDemo from "@/features/learn/state/CounterDemo.vue";
import LikeDemo from "@/features/learn/state/LikeDemo.vue";

// pages/ 안의 파일은 이름이 곧 주소가 된다(/learn/state). 예제 컴포넌트는 주소가 생기지 않게 features/에 둔다.
const goals = [
  "`ref`로 화면이 기억할 값(상태)을 만들고, 값이 바뀌면 그 값을 쓰는 화면이 다시 그려진다는 것",
  "`@click`에 식이나 함수를 넣어 버튼 클릭을 처리하는 법",
  "상태에 따라 `:disabled`, 아이콘, 글자를 바꾸는 조건부 렌더링",
];
const files = [
  "app/features/learn/state/CounterDemo.vue",
  "app/features/learn/state/LikeDemo.vue",
  "app/pages/learn/state.vue",
];
const tryThis = [
  "더하기 버튼을 누르면 2씩 올라가게 바꿔 보세요.",
  "10보다 크게 못 올라가게 더하기 버튼에도 `:disabled` 조건을 넣어 보세요.",
  "숫자가 5 이상이면 글자색을 `text-primary`로 바꿔 보세요. (`:class` 사용)",
];
</script>

<template>
  <LessonShell slug="state" :goals="goals" :files="files" :try-this="tryThis">
    <LessonExample title="예제 1. 숫자 세기" description="버튼을 누를 때마다 count 상태가 바뀝니다.">
      <CounterDemo />
    </LessonExample>
    <LessonExample title="예제 2. 좋아요 버튼" description="한 번의 클릭으로 상태 두 개(liked, likes)를 함께 바꿉니다.">
      <LikeDemo />
    </LessonExample>
  </LessonShell>
</template>
