<script setup lang="ts">
import { toast } from "vue-sonner";

import { MAX_TAGS, createCardSchema } from "#shared/cards/schema";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { statusMeta, statusOrder, type CardStatus, type StudyCard } from "@/features/cards/types";
import { refreshCards } from "@/features/cards/useCards";
import { apiErrorMessage } from "@/lib/api-error";

/** 카드 추가와 수정이 함께 쓰는 폼. card를 넘기면 수정이다. */
const props = defineProps<{ card?: StudyCard }>();
const emit = defineEmits<{ saved: [] }>();

const form = reactive({
  title: props.card?.title ?? "",
  description: props.card?.description ?? "",
  status: (props.card?.status ?? "todo") as CardStatus,
  dueDate: props.card?.dueDate ?? "",
  tags: props.card?.tags.join(", ") ?? "",
});
/** 칸 이름 → 오류 문구. 서버가 거절한 까닭은 form에 담는다. */
const errors = ref<Record<string, string>>({});
const pending = ref(false);

async function handleSubmit() {
  if (pending.value) return;

  // 서버와 같은 규칙으로 먼저 검사해서, 틀린 칸을 바로 알려 준다
  const parsed = createCardSchema.safeParse({ ...form, tags: form.tags.split(","), dueDate: form.dueDate || null });
  errors.value = {};
  if (!parsed.success) {
    for (const issue of parsed.error.issues) errors.value[String(issue.path[0])] ??= issue.message;
    return;
  }

  pending.value = true;
  try {
    const { status, ...content } = parsed.data;
    if (props.card) await $fetch(`/api/cards/${props.card.id}`, { method: "PUT", body: content });
    else await $fetch("/api/cards", { method: "POST", body: { ...content, status } });
    await refreshCards();
    toast.success(props.card ? "카드를 고쳤어요." : "카드를 추가했어요.", { description: content.title });
    emit("saved");
  } catch (e) {
    errors.value.form = apiErrorMessage(e, "저장하지 못했어요. 다시 시도해 주세요.");
  }
  pending.value = false;
}
</script>

<template>
  <!-- .prevent: event.preventDefault()를 대신해 주는 수식어 -->
  <form novalidate @submit.prevent="handleSubmit">
    <DialogHeader>
      <DialogTitle>{{ card ? "카드 수정" : "카드 추가" }}</DialogTitle>
      <DialogDescription>
        {{ card ? "상태는 보드에서 카드를 옮겨 바꿉니다." : "공부할 주제를 카드로 만들어 보드에 추가하세요." }}
      </DialogDescription>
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

      <Field :data-invalid="errors.description ? true : undefined">
        <FieldLabel for="card-description">설명</FieldLabel>
        <Textarea
          id="card-description"
          v-model="form.description"
          name="description"
          placeholder="무엇을 어디까지 공부할지 적어 두세요."
          :rows="3"
          :aria-invalid="errors.description ? true : undefined"
        />
        <FieldError v-if="errors.description">{{ errors.description }}</FieldError>
      </Field>

      <div class="grid gap-4 sm:grid-cols-2">
        <Field v-if="!card">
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
        <Field :data-invalid="errors.dueDate ? true : undefined">
          <FieldLabel for="card-due">마감일</FieldLabel>
          <Input
            id="card-due"
            v-model="form.dueDate"
            name="dueDate"
            type="date"
            :aria-invalid="errors.dueDate ? true : undefined"
          />
          <FieldError v-if="errors.dueDate">{{ errors.dueDate }}</FieldError>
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

      <FieldError v-if="errors.form">{{ errors.form }}</FieldError>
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
