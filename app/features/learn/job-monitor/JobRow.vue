<script setup lang="ts">
import { Play } from "@lucide/vue";
import { toast } from "vue-sonner";

import { intervalOptions } from "#shared/jobs/schema";
import type { JobJson, JobRunJson } from "#shared/jobs/types";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { timeAgo, timeUntil } from "@/features/jobs/format";
import { apiErrorMessage } from "@/lib/api-error";

type Settings = { enabled?: boolean; intervalSeconds?: number };

const props = defineProps<{ job: JobJson; now: string; refresh: () => Promise<void> }>();

const running = ref(false);
const busy = computed(() => running.value || props.job.lastRun?.status === "running");

// 스위치와 주기는 누르자마자 바뀌어 보이고, 저장에 실패하면 서버 값으로 돌아간다.
// draft: 아직 서버가 확인해 주지 않은 값. 비어 있으면 서버 값을 그대로 보여 준다.
const draft = ref<Settings>({});
const enabled = computed(() => draft.value.enabled ?? props.job.enabled);
const intervalSeconds = computed(() => draft.value.intervalSeconds ?? props.job.intervalSeconds);
let latest = 0;

async function save(change: Settings) {
  const id = ++latest;
  draft.value = { ...draft.value, ...change };
  try {
    await $fetch<unknown>(`/api/jobs/${props.job.name}`, { method: "PATCH", body: change });
  } catch (e) {
    toast.error(apiErrorMessage(e, "바꾸지 못했어요. 서버 연결을 확인하고 다시 시도해 주세요."));
  }
  await props.refresh(); // 새 값을 받은 뒤에 draft를 비워야 화면이 이전 값으로 깜빡이지 않는다
  if (id === latest) draft.value = {};
}

async function run() {
  running.value = true;
  try {
    const result = await $fetch<JobRunJson>(`/api/jobs/${props.job.name}/run`, { method: "POST" });
    const message = `${props.job.title}: ${result.message}`;
    if (result.status === "failed") toast.error(message);
    else toast.success(message);
  } catch (e) {
    const reason = apiErrorMessage(e, "실행하지 못했어요. 서버 연결을 확인하고 다시 시도해 주세요.");
    toast.error(`${props.job.title}: ${reason}`);
  }
  await props.refresh();
  running.value = false;
}
</script>

<template>
  <li class="space-y-3 p-4">
    <div class="flex items-start gap-3">
      <div class="min-w-0 flex-1">
        <p class="text-sm font-semibold">{{ job.title }}</p>
        <p class="text-sm text-muted-foreground">{{ job.description }}</p>
      </div>
      <Switch
        :model-value="enabled"
        :aria-label="`${job.title} 자동 실행`"
        @update:model-value="(next) => save({ enabled: next })"
      />
    </div>
    <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
      <NativeSelect
        :aria-label="`${job.title} 주기`"
        :model-value="intervalSeconds"
        @update:model-value="(next) => save({ intervalSeconds: Number(next) })"
      >
        <NativeSelectOption v-for="o in intervalOptions" :key="o.seconds" :value="o.seconds">
          {{ o.label }}
        </NativeSelectOption>
      </NativeSelect>
      <Button variant="outline" size="lg" :disabled="busy" @click="run">
        <Spinner v-if="busy" aria-hidden="true" />
        <Play v-else />
        {{ busy ? "실행 중..." : "지금 실행" }}
      </Button>
      <p class="text-sm text-muted-foreground tabular-nums">
        {{ enabled ? `다음 실행: ${timeUntil(job.nextRunAt, now)}` : "자동 실행이 꺼져 있어요"
        }}{{ job.lastRun ? ` · 마지막: ${timeAgo(job.lastRun.startedAt, now)}` : "" }}
      </p>
    </div>
  </li>
</template>
