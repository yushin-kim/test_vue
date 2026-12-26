<script setup lang="ts">
/** 예제 3. slot: 태그 사이에 넣은 내용이 들어올 자리. 틀만 정하고 안쪽은 쓰는 쪽이 채운다. */
defineProps<{ title: string }>();
</script>

<template>
  <section class="rounded-lg border">
    <h4 class="border-b px-3 py-2 text-sm font-semibold">{{ title }}</h4>
    <div class="p-3 text-sm"><slot /></div>
    <!-- 이름 있는 slot. 쓰는 쪽이 채웠을 때만 아래 칸을 그린다 -->
    <div v-if="$slots.footer" class="flex justify-end border-t px-3 py-2"><slot name="footer" /></div>
  </section>
</template>
