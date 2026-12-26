<script setup lang="ts">
/** 납작한 사각형 한 장. 가운데를 기준으로 놓은 뒤 transform으로 돌리고 밀어낸다. */
defineProps<{ width: number; height: number; transform: string }>();
</script>

<template>
  <div
    class="absolute flex items-center justify-center"
    :style="{
      width: `${width}px`,
      height: `${height}px`,
      left: `${-width / 2}px`,
      top: `${-height / 2}px`,
      transform,
    }"
  >
    <slot />
  </div>
</template>
