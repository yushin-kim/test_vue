<script setup lang="ts">
/** 검색어와 일치하는 부분을 강조한다 */
const props = defineProps<{ text: string; query: string }>();

const parts = computed(() => {
  const start = props.query ? props.text.toLowerCase().indexOf(props.query.toLowerCase()) : -1;
  if (start === -1) return { before: props.text, match: "", after: "" };
  const end = start + props.query.length;
  return { before: props.text.slice(0, start), match: props.text.slice(start, end), after: props.text.slice(end) };
});
</script>

<template>
  <span
    >{{ parts.before
    }}<mark v-if="parts.match" class="rounded-sm bg-accent font-semibold text-accent-foreground">{{ parts.match }}</mark
    >{{ parts.after }}</span
  >
</template>
