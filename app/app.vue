<script setup lang="ts">
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import "vue-sonner/style.css";

const colorMode = useColorMode();

// 페이지 제목: "컨트롤 예제 | StudyBoard", 제목이 없으면 "StudyBoard"
useHead({ titleTemplate: (title) => (title && title !== "StudyBoard" ? `${title} | StudyBoard` : "StudyBoard") });
</script>

<template>
  <TooltipProvider>
    <NuxtLoadingIndicator color="var(--primary)" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <ClientOnly>
      <Toaster rich-colors close-button :theme="colorMode.value === 'dark' ? 'dark' : 'light'" />
    </ClientOnly>
  </TooltipProvider>
</template>
