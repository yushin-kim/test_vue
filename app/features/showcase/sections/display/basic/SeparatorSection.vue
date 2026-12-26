<script setup lang="ts">
import { Separator } from "@/components/ui/separator";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";
</script>

<template>
  <ShowcaseSection id="separator" title="Separator" description="가로(horizontal)·세로(vertical) 구분선.">
    <div class="max-w-md space-y-1">
      <p class="text-sm font-medium">StudyBoard</p>
      <p class="text-sm text-muted-foreground">학습 계획을 칸반으로 관리하세요.</p>
    </div>
    <Separator class="my-4" />
    <div class="flex h-5 items-center gap-4 text-sm">
      <span>보드</span>
      <Separator orientation="vertical" />
      <span>캘린더</span>
      <Separator orientation="vertical" />
      <span>통계</span>
      <Separator orientation="vertical" />
      <span class="text-muted-foreground">설정</span>
    </div>
  </ShowcaseSection>
</template>
