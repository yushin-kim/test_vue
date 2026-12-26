<script setup lang="ts">
import { ref } from "vue";
import { toast } from "vue-sonner";

import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const focusMode = ref(false);

function handleFocusModeChange(on: boolean) {
  focusMode.value = on;
  toast(on ? "집중 모드를 켰어요." : "집중 모드를 껐어요.");
}
</script>

<template>
  <ShowcaseSection
    id="switch"
    title="Switch"
    description="설정을 즉시 켜고 끄는 스위치. size(sm, default)와 disabled·aria-invalid 상태를 지원합니다."
  >
    <DemoRow label="size=default / size=sm · 꺼짐 / 켜짐">
      <Switch aria-label="기본 꺼짐" />
      <Switch aria-label="기본 켜짐" :default-value="true" />
      <Switch size="sm" aria-label="작은 꺼짐" />
      <Switch size="sm" aria-label="작은 켜짐" :default-value="true" />
    </DemoRow>
    <DemoRow label="disabled / aria-invalid">
      <Switch aria-label="비활성 꺼짐" disabled />
      <Switch aria-label="비활성 켜짐" disabled :default-value="true" />
      <Switch aria-label="오류" aria-invalid="true" />
    </DemoRow>
    <DemoRow label="설정 목록 (Field orientation=horizontal) · controlled" class="block">
      <FieldGroup class="max-w-md gap-4">
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel for="switch-focus">집중 모드</FieldLabel>
            <FieldDescription>진행 중 칸만 보여 주고 알림을 잠시 꺼요.</FieldDescription>
          </FieldContent>
          <Switch id="switch-focus" :model-value="focusMode" @update:model-value="handleFocusModeChange" />
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel for="switch-weekend">주말 마감 허용</FieldLabel>
            <FieldDescription>토·일요일도 마감일로 고를 수 있어요.</FieldDescription>
          </FieldContent>
          <Switch id="switch-weekend" :default-value="true" />
        </Field>
        <Field orientation="horizontal" data-disabled="true">
          <FieldContent>
            <FieldLabel for="switch-sync">캘린더 동기화</FieldLabel>
            <FieldDescription>곧 지원할 예정이에요.</FieldDescription>
          </FieldContent>
          <Switch id="switch-sync" disabled />
        </Field>
      </FieldGroup>
    </DemoRow>
  </ShowcaseSection>
</template>
