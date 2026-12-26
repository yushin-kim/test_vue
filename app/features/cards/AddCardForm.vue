<script setup lang="ts">
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { statusMeta, statusOrder, type CardStatus } from "@/features/cards/types";

const emit = defineEmits<{ saved: [] }>();

const MAX_TAGS = 5;

const form = reactive({ title: "", description: "", status: "todo" as CardStatus, dueDate: "", tags: "" });
const errors = ref<{ title?: string; tags?: string }>({});
const pending = ref(false);

async function handleSubmit() {
  if (pending.value) return;
  const title = form.title.trim();
  const tags = form.tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  errors.value = {};
  if (!title) errors.value.title = "제목을 입력해 주세요.";
  if (tags.length > MAX_TAGS) errors.value.tags = `태그는 ${MAX_TAGS}개까지 넣을 수 있어요.`;
  if (errors.value.title || errors.value.tags) return;

  pending.value = true;
  // 서버 저장을 흉내 내는 지연. 보드 화면을 만들 때 $fetch("/api/cards")로 바꾼다.
  await new Promise((resolve) => setTimeout(resolve, 600));
  pending.value = false;
  toast.success("카드를 추가했어요.", { description: title });
  emit("saved");
}
</script>

<template>
  <!-- .prevent: event.preventDefault()를 대신해 주는 수식어 -->
  <form novalidate @submit.prevent="handleSubmit">
    <DialogHeader>
      <DialogTitle>카드 추가</DialogTitle>
      <DialogDescription>공부할 주제를 카드로 만들어 보드에 추가하세요.</DialogDescription>
    </DialogHeader>

    <FieldGroup class="py-4">
      <Field :data-invalid="errors.title ? true : undefined">
        <FieldLabel for="card-title">제목</FieldLabel>
        <Input
          id="card-title"
          v-model="form.title"
          name="title"
          placeholder="예: watch 정리 함수 이해하기"
          :aria-invalid="errors.title ? true : undefined"
          autofocus
        />
        <FieldError v-if="errors.title">{{ errors.title }}</FieldError>
      </Field>

      <Field>
        <FieldLabel for="card-description">설명</FieldLabel>
        <Textarea
          id="card-description"
          v-model="form.description"
          name="description"
          placeholder="무엇을 어디까지 공부할지 적어 두세요."
          :rows="3"
        />
      </Field>

      <div class="grid gap-4 sm:grid-cols-2">
        <Field>
          <FieldLabel for="card-status">상태</FieldLabel>
          <Select v-model="form.status" name="status">
            <SelectTrigger id="card-status" class="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem v-for="s in statusOrder" :key="s" :value="s">{{ statusMeta[s].label }}</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field>
          <FieldLabel for="card-due">마감일</FieldLabel>
          <Input id="card-due" v-model="form.dueDate" name="dueDate" type="date" />
        </Field>
      </div>

      <Field :data-invalid="errors.tags ? true : undefined">
        <FieldLabel for="card-tags">태그</FieldLabel>
        <Input
          id="card-tags"
          v-model="form.tags"
          name="tags"
          placeholder="Vue, 반응성"
          :aria-invalid="errors.tags ? true : undefined"
        />
        <FieldDescription>쉼표로 구분해 최대 {{ MAX_TAGS }}개까지 입력하세요.</FieldDescription>
        <FieldError v-if="errors.tags">{{ errors.tags }}</FieldError>
      </Field>
    </FieldGroup>

    <DialogFooter>
      <DialogClose as-child>
        <Button type="button" variant="outline" size="lg">취소</Button>
      </DialogClose>
      <Button type="submit" size="lg" :disabled="pending">
        <template v-if="pending">
          <Spinner data-icon="inline-start" />
          저장 중...
        </template>
        <template v-else>저장</template>
      </Button>
    </DialogFooter>
  </form>
</template>
