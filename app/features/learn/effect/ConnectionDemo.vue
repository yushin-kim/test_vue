<script setup lang="ts">
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";

import ChatRoom from "./ChatRoom.vue";

/** 예제 2. 연결과 정리의 순서 보기 */
const open = ref(false);
const room = ref("Vue");
const log = ref<{ id: number; text: string }[]>([]);

function addLog(text: string) {
  log.value = [{ id: (log.value[0]?.id ?? 0) + 1, text }, ...log.value].slice(0, 6);
}
</script>

<template>
  <div class="grid gap-6 md:grid-cols-2">
    <div class="space-y-4">
      <div class="flex h-9 items-center gap-2">
        <Switch id="chat-open" v-model="open" />
        <Label for="chat-open">채팅방 열기</Label>
      </div>
      <NativeSelect v-model="room" aria-label="방 고르기">
        <NativeSelectOption v-for="name in ['Vue', 'Nuxt', 'PostgreSQL']" :key="name" :value="name">
          {{ name }}
        </NativeSelectOption>
      </NativeSelect>
      <ChatRoom v-if="open" :room="room" @log="addLog" />
      <p v-else class="text-sm text-muted-foreground">채팅방이 닫혀 있어요. 스위치를 켜 보세요.</p>
    </div>
    <div class="space-y-2">
      <p class="text-sm font-medium">연결 기록 (최근 것이 위)</p>
      <p v-if="log.length === 0" class="text-sm text-muted-foreground">아직 기록이 없어요.</p>
      <ol v-else class="space-y-1 font-mono text-xs">
        <li v-for="entry in log" :key="entry.id" class="rounded-md bg-muted px-2 py-1.5">
          {{ entry.id }}. {{ entry.text }}
        </li>
      </ol>
    </div>
  </div>
</template>
