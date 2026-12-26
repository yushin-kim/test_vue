<script setup lang="ts">
import Code from "./Code.vue";

/** 설명 글에서 `백틱`으로 감싼 부분을 코드 모양으로 바꿔 보여 준다 */
const props = defineProps<{ text: string }>();

// "a `b` c"를 백틱으로 자르면 홀수 번째 조각이 코드다. HTML로 바꾸지 않으므로(v-html 없음) 안전하다.
const parts = computed(() => props.text.split("`").map((text, i) => ({ text, isCode: i % 2 === 1 })));
</script>

<template>
  <template v-for="(part, i) in parts" :key="i"
    ><Code v-if="part.isCode">{{ part.text }}</Code
    ><template v-else>{{ part.text }}</template></template
  >
</template>
