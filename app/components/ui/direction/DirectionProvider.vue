<script setup lang="ts">
import { ConfigProvider } from "reka-ui";

/** 안쪽 컴포넌트의 글 방향(ltr/rtl)을 정한다. shadcn-vue에 없어 reka-ui의 ConfigProvider를 감싸 만들었다. */
defineProps<{ dir: "ltr" | "rtl" }>();
</script>

<template>
  <ConfigProvider :dir="dir">
    <slot />
  </ConfigProvider>
</template>
