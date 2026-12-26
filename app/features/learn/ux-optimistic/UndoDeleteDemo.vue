<script setup lang="ts">
import { Trash2 } from "@lucide/vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";

/** 예제 2. "정말 삭제할까요?" 대신 바로 지우고 되돌릴 기회를 준다 */
type Card = { id: number; title: string };

const initialCards: Card[] = [
  { id: 1, title: "먼저 반영하기 읽기" },
  { id: 2, title: "토스트에 되돌리기 달기" },
  { id: 3, title: "확인 창을 줄이는 방법 정리" },
];

const cards = ref([...initialCards]);
const hiddenIds = ref<number[]>([]); // 화면에서만 숨긴 카드
const serverLog = ref("아직 서버에 보낸 삭제 요청이 없어요.");

const visible = computed(() => cards.value.filter((card) => !hiddenIds.value.includes(card.id)));

function remove(card: Card) {
  let settled = false; // 되돌리기와 확정 중 먼저 일어난 하나만 처리
  hiddenIds.value.push(card.id);

  // 토스트가 사라질 때 진짜로 지운다. 마우스를 올려 토스트가 오래 남으면 그만큼 되돌릴 시간도 늘어난다.
  const commit = () => {
    if (settled) return;
    settled = true;
    cards.value = cards.value.filter((c) => c.id !== card.id);
    serverLog.value = `서버에 삭제 요청을 보냈어요: ${card.title}`;
  };

  toast(`‘${card.title}’ 카드를 삭제했어요.`, {
    duration: 5000,
    onAutoClose: commit,
    onDismiss: commit,
    action: {
      label: "되돌리기",
      onClick: () => {
        if (settled) return;
        settled = true;
        hiddenIds.value = hiddenIds.value.filter((id) => id !== card.id); // 숨김만 풀면 원래 자리에 다시 나타난다
      },
    },
  });
}

function restoreSamples() {
  cards.value = [...initialCards];
  hiddenIds.value = [];
}
</script>

<template>
  <div class="space-y-3">
    <div
      v-if="visible.length === 0"
      class="flex flex-col items-center gap-3 rounded-lg border border-dashed py-8 text-center"
    >
      <p class="text-sm text-muted-foreground">카드를 모두 지웠어요.</p>
      <Button variant="outline" size="lg" :disabled="cards.length > 0" @click="restoreSamples">
        예시 카드 다시 넣기
      </Button>
    </div>
    <ul v-else class="divide-y rounded-lg border">
      <li v-for="card in visible" :key="card.id" class="flex items-center gap-3 hover-row px-3 py-1.5">
        <span class="min-w-0 flex-1 truncate text-sm">{{ card.title }}</span>
        <Button variant="ghost" size="icon-lg" :aria-label="`${card.title} 삭제`" @click="remove(card)">
          <Trash2 />
        </Button>
      </li>
    </ul>
    <p class="text-sm text-muted-foreground">{{ serverLog }}</p>
  </div>
</template>
