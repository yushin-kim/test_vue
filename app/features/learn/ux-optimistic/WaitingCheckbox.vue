<script setup lang="ts">
import { toast } from "vue-sonner";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import { saveDone } from "./save-done";

/** 방법 1. 서버가 답한 뒤에 화면을 바꾼다: 누르고 1초 동안 멈춘 것처럼 느껴진다 */
const props = defineProps<{ shouldFail: boolean }>();
const done = ref(false);
const saving = ref(false);

async function toggle() {
  saving.value = true;
  try {
    await saveDone(props.shouldFail);
    done.value = !done.value;
  } catch {
    toast.error("저장하지 못했어요. 다시 시도해 주세요.");
  }
  saving.value = false;
}
</script>

<template>
  <div class="flex h-9 items-center gap-3">
    <!-- v-model 대신 값과 이벤트를 따로 이으면, 눌러도 done을 바꾸기 전까지 화면이 그대로다 -->
    <Checkbox id="waiting" :model-value="done" :disabled="saving" @update:model-value="toggle" />
    <Label for="waiting">복습 끝내기</Label>
  </div>
</template>
