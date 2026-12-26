<script setup lang="ts">
import { ref, shallowRef } from "vue";
import type { DateValue } from "@internationalized/date";
import { PlusIcon } from "@lucide/vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";

import { BASE_DATE, formatKoreanDate, STATUSES, type StatusValue } from "../data";
import DueDatePicker from "../dates/DueDatePicker.vue";
import StatusOption from "../selects/StatusOption.vue";
import TagCombobox from "../selects/TagCombobox.vue";

type Errors = Partial<Record<"title" | "due", string>>;

const title = ref("");
const description = ref("");
const status = ref<StatusValue>("todo");
const due = shallowRef<DateValue>();
const tags = ref<string[]>(["복습"]);
const errors = ref<Errors>({});
const saving = ref(false);

function reset() {
  title.value = "";
  description.value = "";
  status.value = "todo";
  due.value = undefined;
  tags.value = ["복습"];
  errors.value = {};
}

function handleSubmit() {
  const next: Errors = {};
  if (!title.value.trim()) next.title = "제목을 입력해 주세요.";
  if (due.value && due.value.compare(BASE_DATE) < 0) next.due = "마감일은 오늘 이후로 골라 주세요.";
  errors.value = next;
  if (Object.keys(next).length > 0) return;

  saving.value = true;
  setTimeout(() => {
    saving.value = false;
    const statusLabel = STATUSES.find((s) => s.value === status.value)?.label;
    toast.success(`"${title.value.trim()}" 카드를 ${statusLabel} 칸에 추가했어요.`, {
      description: due.value ? `마감 ${formatKoreanDate(due.value)}` : undefined,
    });
    reset();
  }, 1200);
}
</script>

<template>
  <form novalidate class="max-w-xl rounded-lg border p-4" @submit.prevent="handleSubmit">
    <FieldSet :disabled="saving">
      <FieldLegend>카드 추가</FieldLegend>
      <FieldDescription>새 학습 주제를 보드에 올려요.</FieldDescription>
      <FieldGroup>
        <Field :data-invalid="!!errors.title || undefined">
          <FieldLabel for="add-title">제목 <span class="text-destructive">*</span></FieldLabel>
          <Input
            id="add-title"
            v-model="title"
            placeholder="예: 운영체제 5장 스케줄링"
            :aria-invalid="!!errors.title || undefined"
          />
          <FieldError v-if="errors.title">{{ errors.title }}</FieldError>
        </Field>
        <Field>
          <FieldLabel for="add-description">설명</FieldLabel>
          <Textarea id="add-description" v-model="description" placeholder="무엇을, 어디까지 공부할지 적어 주세요." />
        </Field>
        <div class="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel for="add-status">상태</FieldLabel>
            <Select v-model="status" :disabled="saving">
              <SelectTrigger id="add-status" class="w-full">
                <SelectValue><StatusOption :value="status" /></SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem v-for="s in STATUSES" :key="s.value" :value="s.value">
                  <StatusOption :value="s.value" />
                </SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field :data-invalid="!!errors.due || undefined">
            <FieldLabel for="add-due">마감일</FieldLabel>
            <DueDatePicker id="add-due" v-model="due" :invalid="!!errors.due" :disabled="saving" />
            <FieldError v-if="errors.due">{{ errors.due }}</FieldError>
          </Field>
        </div>
        <Field>
          <FieldLabel for="add-tags">태그</FieldLabel>
          <TagCombobox id="add-tags" v-model="tags" />
          <FieldDescription>보드 카드에는 태그가 최대 3개까지 보여요.</FieldDescription>
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal" class="justify-end">
          <Button type="button" variant="ghost" @click="reset">취소</Button>
          <Button type="submit" :disabled="saving">
            <Spinner v-if="saving" data-icon="inline-start" />
            <PlusIcon v-else data-icon="inline-start" />
            {{ saving ? "저장 중..." : "카드 추가" }}
          </Button>
        </Field>
      </FieldGroup>
    </FieldSet>
  </form>
</template>
