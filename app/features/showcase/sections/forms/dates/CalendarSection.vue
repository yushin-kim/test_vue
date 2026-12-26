<script setup lang="ts">
import { shallowRef } from "vue";
import { CalendarDate, isWeekend, type DateValue } from "@internationalized/date";
import type { DateRange } from "reka-ui";

import { ClientOnly } from "#components";
import { Calendar } from "@/components/ui/calendar";
import { Label } from "@/components/ui/label";
import { RangeCalendar } from "@/components/ui/range-calendar";
import { Skeleton } from "@/components/ui/skeleton";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";
import { cn } from "@/lib/utils";

import { BASE_DATE, dueClassName, formatDue, formatKoreanDate, LOCALE } from "../data";
import DueDatePicker from "./DueDatePicker.vue";

// 날짜 객체는 바뀌지 않고 통째로 교체되므로 shallowRef로 충분하다
const date = shallowRef<DateValue | undefined>(BASE_DATE.add({ days: 2 }));
const range = shallowRef<DateRange>({ start: BASE_DATE, end: BASE_DATE.add({ days: 9 }) });
const due = shallowRef<DateValue | undefined>(BASE_DATE.add({ days: 2 }));
const pastDue = shallowRef<DateValue | undefined>(BASE_DATE.subtract({ days: 3 }));

const MIN_MONTH = new CalendarDate(2026, 1, 1);
const MAX_MONTH = new CalendarDate(2027, 12, 31);

const isWeekendDate = (day: DateValue) => isWeekend(day, LOCALE);
const isBeforeBaseDate = (day: DateValue) => day.compare(BASE_DATE) < 0;
</script>

<template>
  <ShowcaseSection
    id="calendar"
    title="Calendar"
    description="Reka UI 기반 달력. Calendar(하루·multiple)와 RangeCalendar(기간), locale, layout(month-and-year 등), is-date-disabled로 막은 날짜를 지원합니다. Popover + Button과 묶으면 날짜 선택기가 됩니다."
  >
    <DemoRow label="날짜 선택기 (Popover + Calendar + Button)">
      <div class="grid gap-2">
        <Label for="due-picker">마감일</Label>
        <div class="flex items-center gap-3">
          <DueDatePicker id="due-picker" v-model="due" />
          <span v-if="due" :class="cn('text-sm tabular-nums', dueClassName(due))">{{ formatDue(due) }}</span>
        </div>
      </div>
      <div class="grid gap-2">
        <Label for="due-picker-past">지난 마감 (aria-invalid)</Label>
        <div class="flex items-center gap-3">
          <DueDatePicker id="due-picker-past" v-model="pastDue" invalid :clearable="false" />
          <span v-if="pastDue" :class="cn('text-sm tabular-nums', dueClassName(pastDue))">
            {{ formatDue(pastDue) }}
          </span>
        </div>
      </div>
      <div class="grid gap-2">
        <Label for="due-picker-disabled">완료된 카드</Label>
        <DueDatePicker id="due-picker-disabled" :model-value="BASE_DATE" disabled :clearable="false" />
      </div>
    </DemoRow>
    <!--
      달력은 그릴 때 실제 "오늘"을 계산해 표시한다. 서버와 브라우저의 날짜(시간대)가 다르면 HTML이 어긋나므로
      ClientOnly로 감싸 서버에서는 스켈레톤을, 브라우저에서는 실제 달력을 그린다.
    -->
    <DemoRow label="Calendar · locale=ko-KR · 주말 비활성" class="items-start gap-6">
      <div class="space-y-2">
        <ClientOnly>
          <Calendar
            v-model="date"
            :locale="LOCALE"
            :default-placeholder="BASE_DATE"
            :is-date-disabled="isWeekendDate"
            class="w-fit rounded-lg border"
          />
          <template #fallback><Skeleton class="h-72 w-64 rounded-lg" /></template>
        </ClientOnly>
        <p class="text-xs text-muted-foreground">
          {{ date ? `${formatKoreanDate(date)} 선택됨` : "날짜를 골라 주세요." }}
        </p>
      </div>
      <div class="space-y-2">
        <ClientOnly>
          <Calendar
            layout="month-and-year"
            :locale="LOCALE"
            :default-placeholder="BASE_DATE"
            :min-value="MIN_MONTH"
            :max-value="MAX_MONTH"
            :is-date-disabled="isBeforeBaseDate"
            class="w-fit rounded-lg border"
          />
          <template #fallback><Skeleton class="h-72 w-64 rounded-lg" /></template>
        </ClientOnly>
        <p class="text-xs text-muted-foreground">layout=month-and-year · 오늘 이전 비활성</p>
      </div>
    </DemoRow>
    <DemoRow label="RangeCalendar · number-of-months=2 (학습 기간)" class="block space-y-2">
      <ClientOnly>
        <RangeCalendar
          v-model="range"
          :locale="LOCALE"
          :number-of-months="2"
          :default-placeholder="BASE_DATE"
          class="w-fit rounded-lg border"
        />
        <template #fallback><Skeleton class="h-72 w-64 rounded-lg" /></template>
      </ClientOnly>
      <p class="text-xs text-muted-foreground">
        {{ range.start ? formatKoreanDate(range.start) : "시작일" }} ~
        {{ range.end ? formatKoreanDate(range.end) : "종료일" }}
      </p>
    </DemoRow>
  </ShowcaseSection>
</template>
