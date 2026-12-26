<script setup lang="ts">
import CourseRow from "./CourseRow.vue";

/** 예제 1. 같은 컴포넌트를 props만 바꿔 여러 번 쓴다 */
</script>

<template>
  <ul class="divide-y rounded-lg border">
    <!-- 앞에 :를 붙이면 글자가 아니라 자바스크립트 값(여기서는 숫자)을 넘긴다 -->
    <CourseRow title="템플릿과 컴포넌트" :percent="100" />
    <CourseRow title="상태와 이벤트" :percent="60" />
    <CourseRow title="서버 렌더링" :percent="10" tag="심화" />
  </ul>
</template>
