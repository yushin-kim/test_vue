<script setup lang="ts">
import { FolderOpenIcon, PlusIcon, SearchXIcon } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";
</script>

<template>
  <ShowcaseSection
    id="empty"
    title="Empty"
    description="데이터가 없을 때의 안내. 일러스트 없이 한 줄 안내와 행동 버튼을 둡니다."
    class="grid gap-4 md:grid-cols-2"
  >
    <Empty class="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderOpenIcon />
        </EmptyMedia>
        <EmptyTitle>아직 카드가 없어요</EmptyTitle>
        <EmptyDescription>첫 학습 주제를 추가해 보세요.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">
          <PlusIcon data-icon="inline-start" />
          카드 추가
        </Button>
      </EmptyContent>
    </Empty>
    <Empty class="border bg-muted/50">
      <EmptyHeader>
        <EmptyMedia>
          <SearchXIcon class="size-6 text-muted-foreground" />
        </EmptyMedia>
        <EmptyTitle>검색 결과가 없어요</EmptyTitle>
        <EmptyDescription> 다른 검색어를 입력하거나 <a href="#empty">필터를 초기화</a>해 보세요. </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm" variant="outline">필터 초기화</Button>
      </EmptyContent>
    </Empty>
  </ShowcaseSection>
</template>
