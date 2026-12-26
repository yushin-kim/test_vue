<script setup lang="ts">
import { ref } from "vue";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { STATUSES, type StatusValue } from "../data";

const STATUS_DESCRIPTIONS: Record<StatusValue, string> = {
  todo: "아직 시작하지 않은 카드",
  doing: "지금 공부하고 있는 카드",
  done: "학습을 마친 카드",
};

const status = ref<StatusValue>("doing");
</script>

<template>
  <ShowcaseSection
    id="radio-group"
    title="Radio Group"
    description="여러 선택지 중 하나만 고릅니다. 기본은 세로 grid이며, class로 가로 배치하거나 FieldLabel로 감싸 선택 카드로 만들 수 있습니다."
  >
    <DemoRow label="세로 (기본) / 가로 / 개별 disabled">
      <RadioGroup default-value="due" aria-label="정렬 기준" class="w-auto">
        <div class="flex items-center gap-2">
          <RadioGroupItem id="sort-due" value="due" />
          <Label for="sort-due">마감일 순</Label>
        </div>
        <div class="flex items-center gap-2">
          <RadioGroupItem id="sort-created" value="created" />
          <Label for="sort-created">만든 날짜 순</Label>
        </div>
        <div class="flex items-center gap-2">
          <RadioGroupItem id="sort-priority" value="priority" disabled />
          <Label for="sort-priority">중요도 순 (준비 중)</Label>
        </div>
      </RadioGroup>
      <RadioGroup default-value="week" aria-label="보기 기간" class="flex w-auto gap-4">
        <div class="flex items-center gap-2">
          <RadioGroupItem id="range-day" value="day" />
          <Label for="range-day">오늘</Label>
        </div>
        <div class="flex items-center gap-2">
          <RadioGroupItem id="range-week" value="week" />
          <Label for="range-week">이번 주</Label>
        </div>
        <div class="flex items-center gap-2">
          <RadioGroupItem id="range-month" value="month" />
          <Label for="range-month">이번 달</Label>
        </div>
      </RadioGroup>
    </DemoRow>
    <DemoRow label="선택 카드 (FieldLabel > Field) · v-model" class="block">
      <RadioGroup v-model="status" aria-label="카드 상태" class="grid gap-3 sm:grid-cols-3">
        <FieldLabel v-for="s in STATUSES" :key="s.value" :for="`status-${s.value}`">
          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>
                <span :class="['size-2 rounded-full', s.dotClassName]" aria-hidden="true" />
                {{ s.label }}
              </FieldTitle>
              <FieldDescription>{{ STATUS_DESCRIPTIONS[s.value] }}</FieldDescription>
            </FieldContent>
            <RadioGroupItem :id="`status-${s.value}`" :value="s.value" />
          </Field>
        </FieldLabel>
      </RadioGroup>
    </DemoRow>
    <DemoRow label="aria-invalid (FieldSet + FieldError)" class="block">
      <FieldSet data-invalid="true">
        <FieldLegend variant="label">반복 주기</FieldLegend>
        <RadioGroup aria-label="반복 주기" aria-invalid="true" class="w-auto">
          <Field orientation="horizontal" data-invalid="true">
            <RadioGroupItem id="repeat-daily" value="daily" aria-invalid="true" />
            <FieldLabel for="repeat-daily" class="font-normal">매일</FieldLabel>
          </Field>
          <Field orientation="horizontal" data-invalid="true">
            <RadioGroupItem id="repeat-weekly" value="weekly" aria-invalid="true" />
            <FieldLabel for="repeat-weekly" class="font-normal">매주</FieldLabel>
          </Field>
        </RadioGroup>
        <FieldError>반복 주기를 골라 주세요.</FieldError>
      </FieldSet>
    </DemoRow>
  </ShowcaseSection>
</template>
