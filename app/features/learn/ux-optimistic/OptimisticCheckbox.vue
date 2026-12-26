<script setup lang="ts">
import { toast } from "vue-sonner";

import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

import { saveDone } from "./save-done";

/** 방법 2. 성공할 것으로 보고 먼저 바꾼다. 실패하면 서버가 확인해 준 값으로 되돌린다. */
const props = defineProps<{ shouldFail: boolean }>();
const saved = ref(false); // 서버가 확인해 준 값
const shown = ref(false); // 화면에 보일 값
let latest = 0;

async function toggle() {
  const id = ++latest;
  const next = !shown.value;
  shown.value = next; // 바로 화면에 반영
  try {
    await saveDone(props.shouldFail);
    saved.value = next; // 확정
  } catch {
    toast.error("저장하지 못해 되돌렸어요. 다시 시도해 주세요."); // 되돌아가는 이유를 알려 준다
  }
  // 그사이 또 눌렀다면 되돌리지 않고, 마지막 요청이 끝났을 때 맞춘다
  if (id === latest) shown.value = saved.value;
}
</script>

<template>
  <div class="flex h-9 items-center gap-3">
    <Checkbox id="optimistic" :model-value="shown" @update:model-value="toggle" />
    <Label for="optimistic">복습 끝내기</Label>
  </div>
</template>
