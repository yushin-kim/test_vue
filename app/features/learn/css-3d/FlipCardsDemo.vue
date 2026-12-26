<script setup lang="ts">
import FlipCard from "./FlipCard.vue";

const cards = [
  { question: "perspective는 어디에 붙이나요?", answer: "3D로 움직일 요소의 부모" },
  { question: "transform-3d는 무엇을 하나요?", answer: "자식들을 같은 3D 공간에 둔다" },
  { question: "뒤집힌 면을 숨기려면?", answer: "backface-hidden" },
];
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-3">
    <FlipCard v-for="card in cards" :key="card.question" v-bind="card" />
  </div>
</template>
