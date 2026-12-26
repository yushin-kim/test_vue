<script setup lang="ts">
import { computed, ref } from "vue";

import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldContent, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const CHECKLIST = [
  { id: "read", label: "교재 4장 읽기" },
  { id: "summary", label: "핵심 개념 요약 노트 만들기" },
  { id: "quiz", label: "연습 문제 10개 풀기" },
];

const done = ref<string[]>(["read"]);

/** 전체 선택 체크박스. 값은 done에서 계산하고, 바꾸면 done 전체를 채우거나 비운다. */
const allDone = computed<boolean | "indeterminate">({
  get() {
    if (done.value.length === CHECKLIST.length) return true;
    return done.value.length > 0 ? "indeterminate" : false;
  },
  set(checked) {
    done.value = checked === true ? CHECKLIST.map((item) => item.id) : [];
  },
});

function setDone(id: string, checked: boolean | "indeterminate") {
  done.value = checked === true ? [...done.value, id] : done.value.filter((doneId) => doneId !== id);
}
</script>

<template>
  <ShowcaseSection
    id="checkbox"
    title="Checkbox"
    description="여러 항목을 독립적으로 켜고 끕니다. v-model은 true / false / 'indeterminate' 세 가지 값을 가질 수 있습니다."
  >
    <DemoRow label="상태: 꺼짐 / 켜짐 / indeterminate / disabled / aria-invalid">
      <Checkbox aria-label="꺼짐" />
      <Checkbox aria-label="켜짐" :default-value="true" />
      <Checkbox aria-label="일부 선택" model-value="indeterminate" />
      <Checkbox aria-label="비활성" disabled />
      <Checkbox aria-label="비활성 켜짐" disabled :default-value="true" />
      <Checkbox aria-label="오류" aria-invalid="true" />
    </DemoRow>
    <DemoRow label="체크리스트 (전체 선택 = indeterminate)" class="block">
      <div class="max-w-sm space-y-3 rounded-lg border p-3">
        <div class="flex items-center gap-2 border-b pb-3">
          <Checkbox id="check-all" v-model="allDone" />
          <Label for="check-all">오늘 할 일 전체</Label>
          <span class="ml-auto text-xs text-muted-foreground tabular-nums">
            {{ done.length }}/{{ CHECKLIST.length }}
          </span>
        </div>
        <div v-for="item in CHECKLIST" :key="item.id" class="flex items-center gap-2">
          <Checkbox
            :id="`check-${item.id}`"
            :model-value="done.includes(item.id)"
            @update:model-value="setDone(item.id, $event)"
          />
          <Label
            :for="`check-${item.id}`"
            :class="done.includes(item.id) ? 'font-normal text-muted-foreground line-through' : 'font-normal'"
          >
            {{ item.label }}
          </Label>
        </div>
      </div>
    </DemoRow>
    <DemoRow label="Field와 함께 (설명 · 오류)" class="block">
      <FieldGroup class="max-w-md gap-4">
        <Field orientation="horizontal">
          <Checkbox id="check-remind" :default-value="true" />
          <FieldContent>
            <FieldLabel for="check-remind">마감 알림 받기</FieldLabel>
            <FieldDescription>마감 하루 전 오전 9시에 알려 드려요.</FieldDescription>
          </FieldContent>
        </Field>
        <Field orientation="horizontal" data-invalid="true">
          <Checkbox id="check-terms" aria-invalid="true" />
          <FieldContent>
            <FieldLabel for="check-terms">스터디 그룹 규칙에 동의합니다</FieldLabel>
            <FieldError>그룹에 참여하려면 규칙에 동의해 주세요.</FieldError>
          </FieldContent>
        </Field>
      </FieldGroup>
    </DemoRow>
  </ShowcaseSection>
</template>
