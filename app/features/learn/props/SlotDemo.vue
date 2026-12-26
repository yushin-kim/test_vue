<script setup lang="ts">
import { Button } from "@/components/ui/button";

import Panel from "./Panel.vue";

const read = ref(false);
</script>

<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <Panel title="글만 넣은 패널">
      <p>slot 자리에는 글, 목록, 다른 컴포넌트 등 무엇이든 들어갑니다.</p>
    </Panel>
    <Panel title="아래쪽 버튼까지 넣은 패널">
      <p>{{ read ? "읽었어요." : "아직 읽지 않았어요." }}</p>
      <template #footer>
        <Button variant="outline" size="lg" @click="read = !read">{{ read ? "안 읽음으로" : "읽음으로" }}</Button>
      </template>
    </Panel>
  </div>
</template>
