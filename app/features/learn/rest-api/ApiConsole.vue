<script setup lang="ts">
import { Send } from "@lucide/vue";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";

/** Postman처럼 요청을 직접 만들어 보내 보는 작은 콘솔 */
const methods = ["GET", "POST", "PATCH", "DELETE"] as const;
type Method = (typeof methods)[number];
type Preset = { label: string; method: Method; path: string; body: string };

const presets: Preset[] = [
  { label: "목록", method: "GET", path: "/api/memos", body: "" },
  { label: "한 개", method: "GET", path: "/api/memos/1", body: "" },
  { label: "추가", method: "POST", path: "/api/memos", body: '{\n  "title": "API로 만든 메모"\n}' },
  { label: "수정", method: "PATCH", path: "/api/memos/1", body: '{\n  "done": true\n}' },
  { label: "삭제", method: "DELETE", path: "/api/memos/1", body: "" },
  { label: "잘못된 요청", method: "POST", path: "/api/memos", body: '{\n  "title": ""\n}' },
];

const method = ref<Method>("GET");
const path = ref("/api/memos");
const body = ref("");
const result = ref<{ status: number; statusText: string; body: string } | null>(null);
const sending = ref(false);

const hasBody = computed(() => method.value === "POST" || method.value === "PATCH");

/** 터미널에서 같은 요청을 보내는 명령 (PowerShell) */
const { origin } = useRequestURL();
const command = computed(() => {
  const base = `Invoke-RestMethod -Method ${method.value} ${origin}${path.value}`;
  if (!hasBody.value) return base;
  const oneLine = body.value.replace(/\s*\n\s*/g, " ").trim();
  return `${base} -ContentType "application/json; charset=utf-8" -Body '${oneLine}'`;
});

function applyPreset(p: Preset) {
  method.value = p.method;
  path.value = p.path;
  body.value = p.body;
  result.value = null;
}

async function send() {
  sending.value = true;
  try {
    const res = await fetch(path.value, {
      method: method.value,
      headers: hasBody.value ? { "Content-Type": "application/json" } : undefined,
      body: hasBody.value ? body.value : undefined,
    });
    const text = await res.text(); // 204는 본문이 비어 있다
    let pretty = text;
    try {
      pretty = JSON.stringify(JSON.parse(text), null, 2);
    } catch {
      // JSON이 아니면 받은 글자 그대로 보여 준다
    }
    result.value = { status: res.status, statusText: res.statusText, body: pretty || "(본문 없음)" };
  } catch (e) {
    result.value = { status: 0, statusText: "네트워크 오류", body: String(e) };
  }
  sending.value = false;
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap gap-2" role="group" aria-label="예시 요청">
      <Button v-for="p in presets" :key="p.label" variant="outline" size="lg" @click="applyPreset(p)">
        <span class="font-mono text-xs text-muted-foreground">{{ p.method }}</span>
        {{ p.label }}
      </Button>
    </div>

    <form class="space-y-3" @submit.prevent="send">
      <div class="flex flex-col gap-2 sm:flex-row">
        <NativeSelect v-model="method" aria-label="메서드" class="sm:w-32">
          <NativeSelectOption v-for="m in methods" :key="m" :value="m">{{ m }}</NativeSelectOption>
        </NativeSelect>
        <Input v-model="path" aria-label="주소" class="font-mono" />
        <Button type="submit" variant="secondary" size="lg" :disabled="sending">
          <Send />
          {{ sending ? "보내는 중..." : "보내기" }}
        </Button>
      </div>
      <Field v-if="hasBody">
        <FieldLabel for="api-body">본문 (JSON)</FieldLabel>
        <Textarea id="api-body" v-model="body" rows="4" class="font-mono text-xs" />
      </Field>
    </form>

    <div class="space-y-1.5">
      <p class="text-xs text-muted-foreground">PowerShell에서 같은 요청 보내기</p>
      <code class="block overflow-x-auto rounded-md bg-muted px-3 py-2 font-mono text-xs whitespace-pre">{{
        command
      }}</code>
    </div>

    <div v-if="result" class="space-y-2" aria-live="polite">
      <div class="flex items-center gap-2 text-sm">
        <span class="font-medium">응답</span>
        <Badge
          variant="outline"
          class="font-mono tabular-nums"
          :class="result.status >= 200 && result.status < 300 ? 'text-status-done' : 'text-destructive'"
        >
          {{ result.status }} {{ result.statusText }}
        </Badge>
      </div>
      <pre class="max-h-80 overflow-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{ result.body }}</pre>
    </div>
  </div>
</template>
