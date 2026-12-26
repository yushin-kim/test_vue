<script setup lang="ts">
/** 예제 3. 브라우저 창의 폭을 구독하는 컴포저블 */
const isMobile = useIsMobile();
</script>

<template>
  <p class="text-sm">
    지금 화면은 <strong>{{ isMobile ? "좁은 화면 (768px 미만)" : "넓은 화면 (768px 이상)" }}</strong>이에요. 창 폭을
    줄여 보세요.
  </p>
</template>
