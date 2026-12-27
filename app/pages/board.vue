<script setup lang="ts">
import { toast } from "vue-sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import BoardCard from "@/features/board/BoardCard.vue";
import BoardColumn from "@/features/board/BoardColumn.vue";
import BoardFilterBar from "@/features/board/BoardFilterBar.vue";
import { useBoardFilter } from "@/features/board/useBoardFilter";
import CardForm from "@/features/cards/CardForm.vue";
import CardsState from "@/features/cards/CardsState.vue";
import { groupByStatus } from "@/features/cards/summary";
import { statusMeta, statusOrder, type CardStatus, type StudyCard } from "@/features/cards/types";
import { refreshCards, useCards } from "@/features/cards/useCards";
import { apiErrorMessage } from "@/lib/api-error";
import { cn } from "@/lib/utils";

useHead({ title: "보드" });

const today = useToday();
const { cards, error, moving, moveCard } = useCards();
const { q, tag, tags, filtered, active } = useBoardFilter(() => cards.value ?? []);
const columns = computed(() => groupByStatus(filtered.value));

/** 좁은 화면에서 보고 있는 칸 */
const tab = ref<CardStatus>("todo");

// 끌어서 옮기기. 메뉴로 옮길 때와 같은 moveCard를 부른다.
const dragging = ref<StudyCard | null>(null);
const over = ref<CardStatus | null>(null);

function startDrag(event: DragEvent, card: StudyCard) {
  dragging.value = card;
  event.dataTransfer?.setData("text/plain", card.title); // Firefox는 데이터가 있어야 끌기를 시작한다
}
function endDrag() {
  dragging.value = null;
  over.value = null;
}
function dragOver(event: DragEvent, status: CardStatus) {
  if (!dragging.value) return; // 파일처럼 카드가 아닌 것은 받지 않는다
  event.preventDefault(); // 여기에 놓을 수 있다고 브라우저에 알린다
  over.value = status;
}
function drop(event: DragEvent, status: CardStatus) {
  if (!dragging.value) return;
  event.preventDefault();
  void moveCard(dragging.value, status);
  endDrag();
}

// 대화상자는 화면에 하나씩만 두고, 어떤 카드를 다루는지만 바꾼다.
// 닫히는 동안에도 내용이 남도록, 열림 여부와 카드를 따로 둔다.
const editing = ref<StudyCard>();
const editOpen = ref(false);
const removing = ref<StudyCard>();
const removeOpen = ref(false);

function openEdit(card: StudyCard) {
  editing.value = card;
  editOpen.value = true;
}
function openRemove(card: StudyCard) {
  removing.value = card;
  removeOpen.value = true;
}

async function remove() {
  const card = removing.value;
  if (!card) return;
  try {
    await $fetch(`/api/cards/${card.id}`, { method: "DELETE" });
    toast.success("카드를 삭제했어요.", { description: card.title });
  } catch (e) {
    toast.error(apiErrorMessage(e, "삭제하지 못했어요. 다시 시도해 주세요."));
  }
  await refreshCards();
}
</script>

<template>
  <div class="space-y-6">
    <div class="space-y-1">
      <h2 class="text-2xl leading-8 font-bold tracking-tight">보드</h2>
      <p class="text-sm text-muted-foreground">카드를 끌어 놓거나 카드의 메뉴를 눌러 다른 칸으로 옮기세요.</p>
    </div>

    <CardsState :cards="cards" :error="error">
      <BoardFilterBar v-model:q="q" v-model:tag="tag" :tags="tags" />

      <!-- 768px 미만에서는 칸을 하나씩 골라 본다 (DESIGN.md Layout) -->
      <ToggleGroup
        type="single"
        variant="outline"
        size="lg"
        class="w-full md:hidden"
        :model-value="tab"
        aria-label="볼 칸"
        @update:model-value="(v) => v && (tab = v as CardStatus)"
      >
        <ToggleGroupItem v-for="s in statusOrder" :key="s" :value="s" class="flex-1">
          {{ statusMeta[s].label }}
          <span class="text-muted-foreground tabular-nums">{{ columns[s].length }}</span>
        </ToggleGroupItem>
      </ToggleGroup>

      <!-- p-1 -m-1: 가로로 스크롤되는 영역은 넘치는 부분을 자르므로, 칸의 테두리 표시가 잘리지 않게 여유를 둔다 -->
      <div class="-m-1 flex items-start gap-4 overflow-x-auto p-1">
        <BoardColumn
          v-for="s in statusOrder"
          :key="s"
          :status="s"
          :cards="columns[s]"
          :today="today"
          :empty-text="active ? '조건에 맞는 카드가 없어요.' : undefined"
          :class="
            cn(
              'w-full md:flex md:w-80 md:shrink-0',
              tab !== s && 'hidden',
              over === s && dragging?.status !== s && 'ring-2 ring-primary',
            )
          "
          @dragover="dragOver($event, s)"
          @drop="drop($event, s)"
        >
          <template #default="{ card }">
            <BoardCard
              :card="card"
              :today="today"
              :moving="moving.has(card.id)"
              @move="(status) => moveCard(card, status)"
              @edit="openEdit(card)"
              @remove="openRemove(card)"
              @dragstart="startDrag($event, card)"
              @dragend="endDrag"
            />
          </template>
        </BoardColumn>
      </div>
    </CardsState>

    <Dialog v-model:open="editOpen">
      <DialogContent class="sm:max-w-md">
        <CardForm :card="editing" @saved="editOpen = false" />
      </DialogContent>
    </Dialog>

    <AlertDialog v-model:open="removeOpen">
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>카드를 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>
            ‘{{ removing?.title }}’ 카드가 DB에서 지워집니다. 되돌릴 수 없어요.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="lg">취소</AlertDialogCancel>
          <AlertDialogAction size="lg" variant="destructive" @click="remove">삭제</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
</template>
