<script setup lang="ts">
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import AddCardForm from "./AddCardForm.vue";

const DAYS = ["월", "화", "수", "목", "금", "토", "일"];

const TAG_ERRORS = [{ message: "같은 태그를 두 번 넣을 수 없어요." }, { message: "태그는 10자 이내로 입력해 주세요." }];
</script>

<template>
  <ShowcaseSection
    id="field"
    title="Field"
    description="라벨·설명·오류를 입력 요소와 묶는 폼 레이아웃. Field(orientation: vertical, horizontal, responsive), FieldSet/FieldLegend, FieldGroup, FieldSeparator, FieldError를 조합합니다."
  >
    <DemoRow label="vertical (기본) · 설명 · 오류 (data-invalid)" class="grid items-start gap-6 sm:grid-cols-2">
      <Field>
        <FieldLabel for="field-title">카드 제목</FieldLabel>
        <Input id="field-title" placeholder="예: 자료구조 트리 복습" />
        <FieldDescription>보드에서는 두 줄까지 보여요.</FieldDescription>
      </Field>
      <Field data-invalid="true">
        <FieldLabel for="field-title-invalid">카드 제목</FieldLabel>
        <Input id="field-title-invalid" aria-invalid="true" placeholder="예: 자료구조 트리 복습" />
        <FieldError>제목을 입력해 주세요.</FieldError>
      </Field>
    </DemoRow>
    <DemoRow label="FieldError errors 배열 (여러 오류는 목록으로)" class="block max-w-sm">
      <Field data-invalid="true">
        <FieldLabel for="field-tag-invalid">태그</FieldLabel>
        <Input id="field-tag-invalid" aria-invalid="true" default-value="시험,시험,아주아주긴태그이름입니다" />
        <FieldError :errors="TAG_ERRORS" />
      </Field>
    </DemoRow>
    <DemoRow label="horizontal / responsive (FieldGroup 폭이 md 이상이면 가로)" class="block">
      <FieldGroup class="max-w-xl">
        <Field orientation="horizontal">
          <Switch id="field-remind" :default-value="true" />
          <FieldLabel for="field-remind">마감 알림 받기</FieldLabel>
        </Field>
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel for="field-goal">하루 목표</FieldLabel>
            <FieldDescription>완료로 옮길 카드 수예요.</FieldDescription>
          </FieldContent>
          <Input id="field-goal" type="number" :default-value="3" min="1" class="@md/field-group:w-24" />
        </Field>
      </FieldGroup>
    </DemoRow>
    <DemoRow label="FieldSet + FieldLegend + 체크박스 그룹" class="block">
      <FieldSet>
        <FieldLegend variant="label">공부하는 요일</FieldLegend>
        <FieldDescription>고른 요일에만 오늘 할 일 알림을 보내요.</FieldDescription>
        <FieldGroup data-slot="checkbox-group" class="flex-row flex-wrap gap-4">
          <Field v-for="(day, i) in DAYS" :key="day" orientation="horizontal" class="w-auto">
            <Checkbox :id="`field-day-${i}`" :default-value="i < 5" />
            <FieldLabel :for="`field-day-${i}`" class="font-normal">{{ day }}</FieldLabel>
          </Field>
        </FieldGroup>
      </FieldSet>
    </DemoRow>
    <DemoRow label="조합 예시: 카드 추가 폼 (Field + Input + Textarea + Select + 날짜 선택기 + Combobox)" class="block">
      <AddCardForm />
    </DemoRow>
  </ShowcaseSection>
</template>
