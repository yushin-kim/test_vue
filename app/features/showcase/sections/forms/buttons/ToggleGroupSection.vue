<script setup lang="ts">
import { ref } from "vue";
import {
  BoldIcon,
  CalendarDaysIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  ColumnsIcon,
  ItalicIcon,
  ListIcon,
  UnderlineIcon,
} from "@lucide/vue";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const view = ref("board");
const statuses = ref<string[]>(["todo", "doing"]);

/** 켜진 항목을 다시 누르면 빈 값이 온다. 보기 방식은 하나가 꼭 골라져 있어야 하므로 무시한다. */
function handleViewChange(value: unknown) {
  if (typeof value === "string" && value) view.value = value;
}
</script>

<template>
  <ShowcaseSection
    id="toggle-group"
    title="Toggle Group"
    description="여러 토글을 묶어 하나(type=single) 또는 여러 개(type=multiple)를 고릅니다. spacing=0이면 경계가 붙은 세그먼트 모양이 됩니다."
  >
    <DemoRow label="type=single · variant=outline · spacing=0">
      <!-- orientation을 적어야 data-orientation이 붙어 붙은 모서리·경계선 스타일이 적용된다 -->
      <ToggleGroup
        type="single"
        variant="outline"
        orientation="horizontal"
        :spacing="0"
        :model-value="view"
        aria-label="보기 방식"
        @update:model-value="handleViewChange"
      >
        <ToggleGroupItem value="board">
          <ColumnsIcon data-icon="inline-start" />
          보드
        </ToggleGroupItem>
        <ToggleGroupItem value="list">
          <ListIcon data-icon="inline-start" />
          목록
        </ToggleGroupItem>
        <ToggleGroupItem value="calendar">
          <CalendarDaysIcon data-icon="inline-start" />
          캘린더
        </ToggleGroupItem>
      </ToggleGroup>
      <span class="text-sm text-muted-foreground">현재 보기: {{ view }}</span>
    </DemoRow>
    <DemoRow label="type=multiple · spacing=2 (상태 필터)">
      <ToggleGroup v-model="statuses" type="multiple" variant="outline" :spacing="2" aria-label="상태 필터">
        <ToggleGroupItem value="todo">
          <CircleDashedIcon data-icon="inline-start" class="text-status-todo" />
          할 일
        </ToggleGroupItem>
        <ToggleGroupItem value="doing">
          <CircleDotIcon data-icon="inline-start" class="text-status-doing" />
          진행 중
        </ToggleGroupItem>
        <ToggleGroupItem value="done">
          <CircleCheckIcon data-icon="inline-start" class="text-status-done" />
          완료
        </ToggleGroupItem>
      </ToggleGroup>
      <span class="text-sm text-muted-foreground tabular-nums">{{ statuses.length }}개 상태 선택됨</span>
    </DemoRow>
    <DemoRow label="size=sm / size=lg · variant=default">
      <ToggleGroup
        v-for="size in ['sm', 'lg'] as const"
        :key="size"
        type="multiple"
        :size="size"
        :spacing="2"
        aria-label="글자 서식"
      >
        <ToggleGroupItem value="bold" aria-label="굵게">
          <BoldIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="기울임">
          <ItalicIcon />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="밑줄">
          <UnderlineIcon />
        </ToggleGroupItem>
      </ToggleGroup>
    </DemoRow>
    <DemoRow label="orientation=vertical / disabled">
      <ToggleGroup
        type="single"
        variant="outline"
        orientation="vertical"
        :spacing="0"
        default-value="week"
        aria-label="기간"
      >
        <ToggleGroupItem value="day">오늘</ToggleGroupItem>
        <ToggleGroupItem value="week">이번 주</ToggleGroupItem>
        <ToggleGroupItem value="month">이번 달</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup
        type="single"
        variant="outline"
        disabled
        :spacing="2"
        default-value="board"
        aria-label="보기 방식 (비활성)"
      >
        <ToggleGroupItem value="board">보드</ToggleGroupItem>
        <ToggleGroupItem value="list">목록</ToggleGroupItem>
      </ToggleGroup>
    </DemoRow>
  </ShowcaseSection>
</template>
