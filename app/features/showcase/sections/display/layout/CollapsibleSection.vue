<script setup lang="ts">
import { ref } from "vue";
import { ChevronsUpDownIcon } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import StatusLabel from "../StatusLabel.vue";

const open = ref(false);
</script>

<template>
  <ShowcaseSection
    id="collapsible"
    title="Collapsible"
    description="한 영역을 접고 펼칩니다. v-model:open으로 제어할 수 있습니다."
  >
    <Collapsible v-model:open="open" class="max-w-sm space-y-2">
      <div class="flex items-center justify-between gap-4">
        <p class="text-sm font-medium">React 19 공식 문서 읽기 · 하위 할 일 3개</p>
        <CollapsibleTrigger as-child>
          <Button variant="ghost" size="icon-sm" :aria-label="open ? '하위 할 일 접기' : '하위 할 일 펼치기'">
            <ChevronsUpDownIcon />
          </Button>
        </CollapsibleTrigger>
      </div>
      <div class="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
        Actions 정리
        <StatusLabel status="done" class="text-xs text-muted-foreground" />
      </div>
      <CollapsibleContent class="space-y-2">
        <div class="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
          useOptimistic 예제 실습
          <StatusLabel status="doing" class="text-xs text-muted-foreground" />
        </div>
        <div class="flex items-center justify-between rounded-md border px-3 py-2 text-sm">
          use() 훅 정리
          <StatusLabel status="todo" class="text-xs text-muted-foreground" />
        </div>
      </CollapsibleContent>
      <p class="text-xs text-muted-foreground">상태: {{ open ? "펼침" : "접힘" }}</p>
    </Collapsible>
  </ShowcaseSection>
</template>
