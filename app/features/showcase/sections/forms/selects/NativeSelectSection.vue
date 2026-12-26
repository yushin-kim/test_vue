<script setup lang="ts">
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOptGroup, NativeSelectOption } from "@/components/ui/native-select";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { STATUSES, SUBJECT_GROUPS } from "../data";
</script>

<template>
  <ShowcaseSection
    id="native-select"
    title="Native Select"
    description="브라우저 기본 select에 같은 스타일을 입힌 것. 모바일에서 OS 선택기를 쓰고 폼 제출에 그대로 들어갑니다. optgroup, size(sm, default)를 지원합니다."
  >
    <DemoRow label="기본 · optgroup">
      <div class="grid gap-2">
        <Label for="native-status">상태</Label>
        <NativeSelect id="native-status" model-value="doing">
          <NativeSelectOption v-for="s in STATUSES" :key="s.value" :value="s.value">{{ s.label }}</NativeSelectOption>
        </NativeSelect>
      </div>
      <div class="grid gap-2">
        <Label for="native-subject">과목</Label>
        <NativeSelect id="native-subject" model-value="">
          <NativeSelectOption value="" disabled>과목 선택</NativeSelectOption>
          <NativeSelectOptGroup v-for="group in SUBJECT_GROUPS" :key="group.value" :label="group.value">
            <NativeSelectOption v-for="item in group.items" :key="item" :value="item">{{ item }}</NativeSelectOption>
          </NativeSelectOptGroup>
        </NativeSelect>
      </div>
    </DemoRow>
    <DemoRow label="size=sm / disabled / aria-invalid">
      <NativeSelect size="sm" aria-label="정렬" model-value="due">
        <NativeSelectOption value="due">마감일 순</NativeSelectOption>
        <NativeSelectOption value="created">만든 날짜 순</NativeSelectOption>
      </NativeSelect>
      <NativeSelect disabled aria-label="상태 (비활성)" model-value="done">
        <NativeSelectOption value="done">완료</NativeSelectOption>
      </NativeSelect>
      <div class="grid gap-1.5">
        <NativeSelect aria-invalid="true" aria-label="칸 (오류)" model-value="">
          <NativeSelectOption value="" disabled>칸 선택</NativeSelectOption>
          <NativeSelectOption v-for="s in STATUSES" :key="s.value" :value="s.value">{{ s.label }}</NativeSelectOption>
        </NativeSelect>
        <p class="text-sm text-destructive">이동할 칸을 골라 주세요.</p>
      </div>
    </DemoRow>
  </ShowcaseSection>
</template>
