<script setup lang="ts">
import { Send } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

/** 외부 스케줄러가 보내는 것과 같은 요청을 직접 보내 본다 */
const props = defineProps<{ jobs: { name: string; title: string }[] }>();

const name = ref(props.jobs[0]?.name ?? "");
const secret = ref("");
const sending = ref(false);
const result = ref<{ status: number; body: string } | null>(null);

async function send() {
  sending.value = true;
  try {
    const res = await fetch(`/api/cron/${name.value}`, {
      // 비밀 값은 주소(?secret=...)에 넣지 않는다. 주소는 서버 기록과 방문 기록에 남는다.
      // 헤더에는 영문·숫자·기호만 넣을 수 있어 한글을 입력하면 fetch가 오류를 던진다.
      headers: { Authorization: `Bearer ${secret.value}` },
    });
    result.value = { status: res.status, body: JSON.stringify(await res.json(), null, 2) };
  } catch (error) {
    result.value = { status: 0, body: `요청을 보내지 못했어요. ${error instanceof Error ? error.message : ""}` };
  }
  sending.value = false;
}
</script>

<template>
  <div class="grid gap-6 md:grid-cols-2">
    <form class="space-y-4" @submit.prevent="send">
      <FieldGroup>
        <Field>
          <FieldLabel for="cron-job">실행할 작업</FieldLabel>
          <NativeSelect id="cron-job" v-model="name">
            <NativeSelectOption v-for="job in jobs" :key="job.name" :value="job.name">{{
              job.title
            }}</NativeSelectOption>
          </NativeSelect>
        </Field>
        <Field>
          <FieldLabel for="cron-secret">CRON_SECRET</FieldLabel>
          <Input id="cron-secret" v-model="secret" type="password" autocomplete="off" />
          <FieldDescription>비워 두거나 틀린 값도 보내 보세요.</FieldDescription>
        </Field>
      </FieldGroup>
      <Button type="submit" variant="secondary" size="lg" :disabled="sending">
        <Send />
        {{ sending ? "보내는 중..." : "요청 보내기" }}
      </Button>
    </form>
    <div class="min-w-0 space-y-2" aria-live="polite">
      <div class="flex items-center gap-2 text-sm">
        <span class="font-medium">응답</span>
        <Badge
          v-if="result"
          variant="outline"
          class="font-mono"
          :class="result.status === 200 ? 'text-status-done' : 'text-destructive'"
        >
          {{ result.status || "오류" }}
        </Badge>
      </div>
      <pre class="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{
        result?.body ?? "아직 보낸 요청이 없어요."
      }}</pre>
    </div>
  </div>
</template>
