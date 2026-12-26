<script setup lang="ts">
import { RotateCw } from "@lucide/vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { wait } from "@/features/learn/fake-server";

/** 예제 2. 이미 보이는 내용은 지우지 않고 새로고침, 저장 버튼은 진행 상태를 직접 보여 준다 */
const refreshing = ref(false);
const saving = ref(false);
const version = ref(1);

async function refresh() {
  refreshing.value = true;
  await wait(1500);
  version.value++;
  refreshing.value = false;
}

async function save() {
  saving.value = true;
  await wait(1200);
  saving.value = false;
  toast.success("저장했어요.");
}
</script>

<template>
  <div class="space-y-4">
    <div :aria-busy="refreshing" class="rounded-lg border p-4">
      <p class="text-sm" :class="{ 'opacity-60': refreshing }">
        학습 요약 {{ version }}번째 버전입니다. 새로고침하는 동안에도 계속 읽을 수 있어요.
      </p>
    </div>
    <div class="flex flex-wrap gap-2">
      <Button variant="outline" size="lg" :disabled="refreshing" @click="refresh">
        <Spinner v-if="refreshing" aria-hidden="true" />
        <RotateCw v-else />
        {{ refreshing ? "새로고침 중..." : "새로고침" }}
      </Button>
      <Button variant="secondary" size="lg" :disabled="saving" @click="save">
        <Spinner v-if="saving" aria-hidden="true" />
        {{ saving ? "저장 중..." : "저장" }}
      </Button>
    </div>
  </div>
</template>
