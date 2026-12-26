<script setup lang="ts">
import { AspectRatio } from "@/components/ui/aspect-ratio";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const ITEMS = [
  { ratio: 16 / 9, label: "16 : 9", caption: "강의 영상 썸네일" },
  { ratio: 4 / 3, label: "4 : 3", caption: "필기 사진" },
  { ratio: 1, label: "1 : 1", caption: "과목 아이콘" },
];
</script>

<template>
  <ShowcaseSection
    id="aspect-ratio"
    title="Aspect Ratio"
    description="콘텐츠의 가로세로 비율을 고정합니다. 강의 썸네일이나 첨부 미리보기에 씁니다."
  >
    <div class="grid gap-4 sm:grid-cols-3">
      <figure v-for="item in ITEMS" :key="item.label" class="space-y-2">
        <AspectRatio :ratio="item.ratio" class="overflow-hidden rounded-md bg-muted">
          <div
            class="flex size-full items-center justify-center text-sm font-medium text-muted-foreground tabular-nums"
          >
            {{ item.label }}
          </div>
        </AspectRatio>
        <figcaption class="text-xs text-muted-foreground">{{ item.caption }}</figcaption>
      </figure>
    </div>
  </ShowcaseSection>
</template>
