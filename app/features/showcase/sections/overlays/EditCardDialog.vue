<script setup lang="ts">
import { PencilIcon } from "@lucide/vue";
import { ref, useId, watch } from "vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { wait } from "./shared";

const props = defineProps<{ triggerLabel: string; failOnSave?: boolean }>();

const fieldId = useId();
const open = ref(false);
const title = ref("React 훅 정리");
const saving = ref(false);
const titleError = ref(false);
const saveError = ref(false);

// 닫으면 오류 표시를 지워 다음에 깨끗한 상태로 연다.
watch(open, (isOpen) => {
  if (isOpen) return;
  titleError.value = false;
  saveError.value = false;
});

async function handleSubmit() {
  if (!title.value.trim()) {
    titleError.value = true;
    return;
  }
  titleError.value = false;
  saveError.value = false;
  saving.value = true;
  await wait(900);
  saving.value = false;
  if (props.failOnSave) {
    saveError.value = true;
    return;
  }
  open.value = false;
  toast.success("카드를 저장했어요.");
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <Button variant="outline" size="lg">
        <PencilIcon />
        {{ props.triggerLabel }}
      </Button>
    </DialogTrigger>
    <DialogContent class="sm:max-w-md">
      <form class="grid gap-4" @submit.prevent="handleSubmit">
        <DialogHeader>
          <DialogTitle>카드 수정</DialogTitle>
          <DialogDescription>제목, 설명, 태그, 마감일을 바꿀 수 있어요.</DialogDescription>
        </DialogHeader>
        <FieldGroup class="gap-4">
          <Field :data-invalid="titleError || undefined">
            <FieldLabel :for="`${fieldId}-title`">제목</FieldLabel>
            <Input
              :id="`${fieldId}-title`"
              v-model="title"
              :aria-invalid="titleError || undefined"
              placeholder="예: 알고리즘 DP 문제 5개 풀기"
            />
            <FieldError v-if="titleError">제목을 입력해 주세요.</FieldError>
          </Field>
          <Field>
            <FieldLabel :for="`${fieldId}-desc`">설명</FieldLabel>
            <Textarea
              :id="`${fieldId}-desc`"
              default-value="useEffect 의존성 배열과 커스텀 훅 패턴을 예제로 정리한다."
            />
          </Field>
          <Field>
            <FieldLabel :for="`${fieldId}-tags`">태그</FieldLabel>
            <Input :id="`${fieldId}-tags`" default-value="React, 프론트엔드" />
            <FieldDescription>쉼표로 구분해 최대 3개까지 입력하세요.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel :for="`${fieldId}-due`">마감일</FieldLabel>
            <Input :id="`${fieldId}-due`" type="date" default-value="2026-12-07" />
          </Field>
        </FieldGroup>
        <p v-if="saveError" role="alert" class="text-sm text-destructive">
          저장하지 못했어요. 네트워크 연결을 확인하고 다시 시도해 주세요.
        </p>
        <DialogFooter>
          <DialogClose as-child>
            <Button type="button" variant="outline" size="lg">취소</Button>
          </DialogClose>
          <Button type="submit" size="lg" :disabled="saving">
            {{ saving ? "저장 중..." : saveError ? "다시 시도" : "저장" }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
