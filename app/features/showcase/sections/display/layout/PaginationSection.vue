<script setup lang="ts">
import { computed, ref } from "vue";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const TOTAL_PAGES = 10;

const page = ref(1);

// 현재 페이지 앞뒤로 한 칸씩만 보여 주고 나머지는 생략 표시로 줄인다.
const pages = computed<(number | "ellipsis-start" | "ellipsis-end")[]>(() => {
  const current = page.value;
  if (current <= 3) return [1, 2, 3, 4, "ellipsis-end", TOTAL_PAGES];
  if (current >= TOTAL_PAGES - 2)
    return [1, "ellipsis-start", TOTAL_PAGES - 3, TOTAL_PAGES - 2, TOTAL_PAGES - 1, TOTAL_PAGES];
  return [1, "ellipsis-start", current - 1, current, current + 1, "ellipsis-end", TOTAL_PAGES];
});
</script>

<template>
  <ShowcaseSection
    id="pagination"
    title="Pagination"
    description="페이지 이동. is-active로 현재 페이지를 표시하고, 긴 범위는 PaginationEllipsis로 줄입니다."
  >
    <DemoRow label="v-model:page로 제어 (이전 / 다음 · 생략)" class="block">
      <Pagination v-model:page="page" :items-per-page="1" :total="TOTAL_PAGES" aria-label="페이지 이동">
        <PaginationContent as="ul">
          <li>
            <PaginationPrevious aria-label="이전 페이지" />
          </li>
          <li v-for="item in pages" :key="item">
            <PaginationItem
              v-if="typeof item === 'number'"
              :value="item"
              :is-active="item === page"
              :aria-label="`${item} 페이지`"
            >
              {{ item }}
            </PaginationItem>
            <PaginationEllipsis v-else />
          </li>
          <li>
            <PaginationNext aria-label="다음 페이지" />
          </li>
        </PaginationContent>
      </Pagination>
      <p class="pt-2 text-center text-xs text-muted-foreground tabular-nums">{{ page }} / {{ TOTAL_PAGES }} 페이지</p>
    </DemoRow>
    <DemoRow label="간단형 (숫자만, size='icon-sm' 링크)">
      <Pagination :page="2" :items-per-page="1" :total="3" aria-label="간단한 페이지 이동">
        <PaginationContent as="ul">
          <li v-for="n in 3" :key="n">
            <PaginationLink href="#pagination" size="icon-sm" :is-active="n === 2">{{ n }}</PaginationLink>
          </li>
        </PaginationContent>
      </Pagination>
    </DemoRow>
  </ShowcaseSection>
</template>
