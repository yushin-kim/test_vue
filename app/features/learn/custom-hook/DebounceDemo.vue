<script setup lang="ts">
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** 예제 2. 입력이 멈춘 뒤의 값만 받기 */
const text = ref("");
const settled = useDebouncedValue(text, 600);
</script>

<template>
  <div class="space-y-3">
    <div class="space-y-2">
      <Label for="debounce-input">아무 글이나 빠르게 입력해 보세요</Label>
      <Input id="debounce-input" v-model="text" />
    </div>
    <dl class="grid gap-2 text-sm sm:grid-cols-2">
      <div class="min-w-0 rounded-lg bg-muted px-3 py-2">
        <dt class="text-xs text-muted-foreground">지금 값</dt>
        <dd class="min-h-5 truncate">{{ text }}</dd>
      </div>
      <div class="min-w-0 rounded-lg bg-muted px-3 py-2">
        <dt class="text-xs text-muted-foreground">0.6초 동안 멈춘 뒤의 값</dt>
        <dd class="min-h-5 truncate">{{ settled }}</dd>
      </div>
    </dl>
  </div>
</template>
