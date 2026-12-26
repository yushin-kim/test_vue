<script setup lang="ts">
import { Plus } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { apiErrorMessage } from "@/lib/api-error";

/** C: 추가 폼. 저장한 뒤 refresh로 목록을 다시 읽는다 */
const props = defineProps<{ refresh: () => Promise<void> }>();

const title = ref("");
const error = ref<string | null>(null);
const pending = ref(false);

async function handleSubmit() {
  if (pending.value) return;
  pending.value = true;
  error.value = null;
  try {
    await $fetch("/api/memos", { method: "POST", body: { title: title.value } });
    title.value = ""; // 성공했을 때만 비운다. 오류가 나면 입력하던 값이 그대로 남는다.
    await props.refresh();
  } catch (e) {
    error.value = apiErrorMessage(e, "추가하지 못했어요. 다시 시도해 주세요.");
  }
  pending.value = false;
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <Field :data-invalid="error ? true : undefined">
      <div class="flex gap-2">
        <Input v-model="title" placeholder="새 메모" aria-label="새 메모" :aria-invalid="error ? true : undefined" />
        <Button type="submit" variant="outline" size="lg" :disabled="pending">
          <Plus />
          {{ pending ? "추가 중..." : "추가" }}
        </Button>
      </div>
      <FieldError v-if="error">{{ error }}</FieldError>
    </Field>
  </form>
</template>
