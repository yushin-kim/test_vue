<script setup lang="ts">
import { ref } from "vue";
import { AlertCircleIcon, ChevronRightIcon, ClockIcon, TagIcon, XIcon } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { STATUS_LABEL, STATUSES } from "../study-data";
import StatusDot from "../StatusDot.vue";

const DEFAULT_FILTERS = ["영어", "수학", "마감 임박"];

const filters = ref([...DEFAULT_FILTERS]);

function removeFilter(filter: string) {
  filters.value = filters.value.filter((f) => f !== filter);
}

function resetFilters() {
  filters.value = [...DEFAULT_FILTERS];
}
</script>

<template>
  <ShowcaseSection
    id="badge"
    title="Badge"
    description="태그, 상태, 개수처럼 짧은 정보를 표시합니다. 태그는 secondary, 상태는 점 + 텍스트로 씁니다."
  >
    <DemoRow label="variant">
      <Badge>default</Badge>
      <Badge variant="secondary">secondary</Badge>
      <Badge variant="destructive">destructive</Badge>
      <Badge variant="outline">outline</Badge>
      <Badge variant="ghost">ghost</Badge>
      <Badge variant="link">link</Badge>
    </DemoRow>
    <DemoRow label="태그 (secondary, 최대 3개 + 나머지 개수)">
      <Badge variant="secondary">수학</Badge>
      <Badge variant="secondary">복습</Badge>
      <Badge variant="secondary">시험 대비</Badge>
      <Badge variant="outline">+2</Badge>
    </DemoRow>
    <DemoRow label="상태 (outline + 점 + 텍스트)">
      <Badge v-for="status in STATUSES" :key="status" variant="outline">
        <StatusDot :status="status" />
        {{ STATUS_LABEL[status] }}
      </Badge>
    </DemoRow>
    <DemoRow label="아이콘 (inline-start / inline-end)">
      <Badge variant="outline" class="text-due-soon">
        <ClockIcon data-icon="inline-start" />
        D-2
      </Badge>
      <Badge variant="destructive">
        <AlertCircleIcon data-icon="inline-start" />
        3일 지남
      </Badge>
      <Badge variant="secondary">
        <TagIcon data-icon="inline-start" />
        프론트엔드
      </Badge>
      <Badge>
        <Spinner data-icon="inline-start" />
        동기화 중
      </Badge>
    </DemoRow>
    <DemoRow label="지울 수 있는 필터 배지">
      <Badge v-for="filter in filters" :key="filter" variant="secondary" data-testid="filter-badge">
        필터: {{ filter }}
        <button
          type="button"
          :aria-label="`${filter} 필터 지우기`"
          data-icon="inline-end"
          class="rounded-full outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring"
          @click="removeFilter(filter)"
        >
          <XIcon class="size-3" />
        </button>
      </Badge>
      <span v-if="filters.length === 0" class="text-xs text-muted-foreground">적용된 필터가 없어요.</span>
      <Button size="xs" variant="ghost" :disabled="filters.length === DEFAULT_FILTERS.length" @click="resetFilters">
        필터 되돌리기
      </Button>
    </DemoRow>
    <DemoRow label="개수 · as-child 링크">
      <Badge variant="secondary" class="tabular-nums">12</Badge>
      <Badge class="min-w-5 px-1 tabular-nums">3</Badge>
      <Badge as-child variant="outline">
        <a href="#badge">
          전체 보기
          <ChevronRightIcon data-icon="inline-end" />
        </a>
      </Badge>
    </DemoRow>
  </ShowcaseSection>
</template>
