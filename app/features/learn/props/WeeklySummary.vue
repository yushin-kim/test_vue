<script setup lang="ts">
/** 자식 2: 같은 값을 받아 계산해서 보여 주기만 한다 */
const props = defineProps<{ minutes: number }>();
const total = computed(() => props.minutes * 7);
</script>

<template>
  <p class="text-sm">
    하루 <strong class="tabular-nums">{{ minutes }}분</strong>이면 일주일에
    <strong class="tabular-nums">{{ Math.floor(total / 60) }}시간 {{ total % 60 }}분</strong>이에요.
  </p>
</template>
