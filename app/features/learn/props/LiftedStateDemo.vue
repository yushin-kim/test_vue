<script setup lang="ts">
import MinutesSlider from "./MinutesSlider.vue";
import WeeklySummary from "./WeeklySummary.vue";

/** 예제 2. 두 자식이 같은 값을 써야 하면 상태를 부모로 올린다 (상태 끌어올리기) */
const minutes = ref(60);
</script>

<template>
  <div class="space-y-5">
    <MinutesSlider :minutes="minutes" @change="(next) => (minutes = next)" />
    <WeeklySummary :minutes="minutes" />
  </div>
</template>
