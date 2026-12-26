<script setup lang="ts">
import { Plus } from "@lucide/vue";
import type { ComponentPublicInstance } from "vue";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

/** 예제 2. 단축키와 소리로 알리기 */
const enabled = ref(true);
const items = ref(["단축키 정하기"]);
const text = ref("");
const announcement = ref("");
const input = useTemplateRef<ComponentPublicInstance>("input");

/** 글을 쓰는 중이면 단축키로 처리하지 않는다 */
function isTyping(target: EventTarget | null) {
  return target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select"));
}

function handleShortcut(event: KeyboardEvent) {
  if (!enabled.value) return;
  // Ctrl+N 같은 브라우저 단축키와 글 입력은 건드리지 않는다
  if (event.ctrlKey || event.metaKey || event.altKey || isTyping(event.target)) return;
  // 한글 자판이면 event.key가 "ㅜ"가 되므로, 자판의 위치를 뜻하는 code로 비교한다
  if (event.code !== "KeyN") return;
  event.preventDefault();
  (input.value?.$el as HTMLInputElement | undefined)?.focus();
}

// 화면에 있는 동안만 창 전체의 키 입력을 듣는다. 서버에는 window가 없으므로 onMounted 안에서 쓴다.
onMounted(() => window.addEventListener("keydown", handleShortcut));
onUnmounted(() => window.removeEventListener("keydown", handleShortcut));

function leaveInput(event: KeyboardEvent) {
  if (!event.isComposing) (event.currentTarget as HTMLElement).blur();
}

function add() {
  const title = text.value.trim();
  if (!title) return;
  items.value.push(title);
  text.value = "";
  announcement.value = `${title} 추가됨. 모두 ${items.value.length}개.`;
}
</script>

<template>
  <div class="space-y-4">
    <!-- 글자 하나짜리 단축키는 음성 입력 사용자가 실수로 누르기 쉬워, 끌 수 있게 해 둔다 -->
    <div class="flex h-9 items-center gap-2">
      <Switch id="shortcut-on" v-model="enabled" />
      <Label for="shortcut-on">단축키 <Kbd>N</Kbd> 으로 입력칸 열기</Label>
    </div>
    <form class="flex gap-2" @submit.prevent="add">
      <Input
        ref="input"
        v-model="text"
        aria-label="할 일"
        :aria-keyshortcuts="enabled ? 'N' : undefined"
        placeholder="할 일 (Esc로 나가기)"
        @keydown.esc="leaveInput"
      />
      <Button type="submit" variant="outline" size="lg">
        <Plus />
        추가
      </Button>
    </form>
    <ul class="list-disc space-y-1 pl-5 text-sm">
      <li v-for="(item, i) in items" :key="i">{{ item }}</li>
    </ul>
    <div class="rounded-lg bg-muted px-3 py-2 text-sm">
      <p class="text-xs text-muted-foreground">스크린 리더가 읽어 줄 문장 (보통은 sr-only로 숨깁니다)</p>
      <!-- aria-live: 이 안의 글이 바뀌면 포커스가 다른 곳에 있어도 읽어 준다 -->
      <p aria-live="polite" class="min-h-5">{{ announcement }}</p>
    </div>
  </div>
</template>
