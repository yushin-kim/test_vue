<script setup lang="ts">
import { ref } from "vue";
import { BoldIcon, BookmarkIcon, EyeOffIcon, ItalicIcon, StarIcon, UnderlineIcon } from "@lucide/vue";

import { Toggle } from "@/components/ui/toggle";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const hideDone = ref(false);
</script>

<template>
  <ShowcaseSection
    id="toggle"
    title="Toggle"
    description="켜고 끄는 두 상태 버튼. variant(default, outline)와 size(sm, default, lg)를 지원합니다."
  >
    <DemoRow label="variant">
      <Toggle aria-label="중요 표시">
        <StarIcon />
      </Toggle>
      <Toggle variant="outline" aria-label="중요 표시" :default-value="true">
        <StarIcon />
      </Toggle>
      <Toggle variant="outline">
        <BookmarkIcon data-icon="inline-start" />
        북마크
      </Toggle>
    </DemoRow>
    <DemoRow label="size">
      <Toggle variant="outline" size="sm" aria-label="굵게">
        <BoldIcon />
      </Toggle>
      <Toggle variant="outline" aria-label="굵게">
        <BoldIcon />
      </Toggle>
      <Toggle variant="outline" size="lg" aria-label="굵게">
        <BoldIcon />
      </Toggle>
    </DemoRow>
    <DemoRow label="disabled">
      <Toggle variant="outline" disabled aria-label="기울임">
        <ItalicIcon />
      </Toggle>
      <Toggle variant="outline" disabled :default-value="true" aria-label="밑줄">
        <UnderlineIcon />
      </Toggle>
    </DemoRow>
    <DemoRow label="controlled (v-model)">
      <Toggle v-model="hideDone" variant="outline">
        <EyeOffIcon data-icon="inline-start" />
        완료된 카드 숨기기
      </Toggle>
      <span class="text-sm text-muted-foreground">
        {{ hideDone ? "완료 칸의 카드를 숨겼어요." : "모든 카드를 보여 주고 있어요." }}
      </span>
    </DemoRow>
  </ShowcaseSection>
</template>
