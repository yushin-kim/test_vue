<script setup lang="ts">
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { cardsByStatus, STATUSES } from "../study-data";
import StatusLabel from "../StatusLabel.vue";
</script>

<template>
  <ShowcaseSection
    id="resizable"
    title="Resizable"
    description="패널 크기를 끌어서 조절합니다. 크기는 숫자로 쓰고 기본 단위는 '%'이며, size-unit='px'을 주면 px로 해석됩니다(reka-ui Splitter)."
    class="space-y-6"
  >
    <DemoRow label='direction="horizontal" · with-handle' class="block">
      <ResizablePanelGroup direction="horizontal" class="min-h-40 rounded-lg border">
        <template v-for="(status, index) in STATUSES" :key="status">
          <ResizableHandle v-if="index > 0" with-handle />
          <ResizablePanel :default-size="100 / STATUSES.length" :min-size="15">
            <div class="flex h-full flex-col items-center justify-center gap-1 p-4 text-sm">
              <StatusLabel :status="status" class="font-medium" />
              <span class="text-xs text-muted-foreground tabular-nums">카드 {{ cardsByStatus(status).length }}개</span>
            </div>
          </ResizablePanel>
        </template>
      </ResizablePanelGroup>
    </DemoRow>
    <DemoRow label='direction="vertical" + 중첩' class="block">
      <ResizablePanelGroup direction="horizontal" class="min-h-64 rounded-lg border">
        <ResizablePanel :default-size="30" :min-size="20">
          <div class="flex h-full items-center justify-center p-4 text-sm font-medium">과목 목록</div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel :default-size="70">
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel :default-size="60">
              <div class="flex h-full items-center justify-center p-4 text-sm font-medium">카드 상세</div>
            </ResizablePanel>
            <ResizableHandle with-handle />
            <ResizablePanel :default-size="40">
              <div class="flex h-full items-center justify-center p-4 text-sm text-muted-foreground">메모</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </DemoRow>
  </ShowcaseSection>
</template>
