<script setup lang="ts">
import { ArrowLeft, Pencil, Trash2 } from "@lucide/vue";
import { toast } from "vue-sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import DueLabel from "@/features/board/DueLabel.vue";
import StatusLabel from "@/features/board/StatusLabel.vue";
import CardForm from "@/features/cards/CardForm.vue";
import { formatDate, formatPastTime } from "@/features/cards/dates";
import DeleteCardDialog from "@/features/cards/DeleteCardDialog.vue";
import { statusMeta, statusOrder, type CardStatus, type StudyCard } from "@/features/cards/types";
import { cardTransitionName, saveCardStatus } from "@/features/cards/useCards";
import DbError from "@/features/memos/DbError.vue";
import { apiErrorMessage } from "@/lib/api-error";

// 이 화면으로 올 때만 전환 효과를 켠다. 누른 카드의 제목이 이 화면의 제목 자리로 이어진다.
definePageMeta({ viewTransition: true });

const route = useRoute();
const today = useToday();
const id = String(route.params.id);

// 다른 화면과 달리 lazy를 쓰지 않는다. 카드가 있는지 알아야 화면과 404 중 무엇을 보여 줄지 정할 수 있다.
const {
  data: card,
  error,
  refresh,
} = await useFetch<StudyCard>(`/api/cards/${encodeURIComponent(id)}`, { key: `card-${id}` });

// 없는 번호(404)와 번호가 아닌 주소(400)는 모두 없는 페이지다. DB 오류는 아래에서 따로 안내한다.
if ([400, 404].includes(error.value?.statusCode ?? 0)) {
  throw createError({ statusCode: 404, statusMessage: "Card Not Found", fatal: true });
}

useHead({ title: () => card.value?.title ?? "카드 상세" });

const saving = ref(false);
const editOpen = ref(false);
const deleteOpen = ref(false);

async function changeStatus(status: CardStatus) {
  if (saving.value || card.value?.status === status) return;
  saving.value = true;
  try {
    card.value = await saveCardStatus(Number(id), status);
  } catch (e) {
    toast.error(apiErrorMessage(e, "상태를 바꾸지 못했어요."), {
      action: { label: "다시 시도", onClick: () => void changeStatus(status) },
    });
  }
  saving.value = false;
}

async function handleSaved() {
  editOpen.value = false;
  await refresh();
}

const times = computed(() => {
  if (!card.value) return [];
  const { createdAt, completedAt, updatedAt } = card.value;
  return [
    { label: "추가", at: createdAt },
    ...(completedAt ? [{ label: "완료", at: completedAt }] : []),
    { label: "마지막 변경", at: updatedAt },
  ].map(({ label, at }) => ({ label, at, text: formatPastTime(at, today.value) }));
});
</script>

<template>
  <div class="mx-auto max-w-180 space-y-6">
    <Button as-child variant="ghost" size="lg" class="-ml-2.5">
      <NuxtLink to="/board">
        <ArrowLeft data-icon="inline-start" />
        보드로
      </NuxtLink>
    </Button>

    <DbError v-if="error" :error="error" subject="카드를" />

    <article v-else-if="card" class="space-y-6">
      <header class="space-y-3">
        <h2
          class="w-fit text-2xl leading-8 font-bold tracking-tight wrap-anywhere"
          :style="{ viewTransitionName: cardTransitionName(card.id) }"
        >
          {{ card.title }}
        </h2>
        <ul v-if="card.tags.length > 0" class="flex flex-wrap gap-x-1.5" aria-label="태그">
          <li v-for="tag in card.tags" :key="tag">
            <NuxtLink
              :to="{ path: '/board', query: { tag } }"
              class="group/tag block rounded-full py-2 outline-none"
              :aria-label="`보드에서 ${tag} 태그 보기`"
            >
              <Badge
                variant="secondary"
                class="hover-accent group-focus-visible/tag:ring-3 group-focus-visible/tag:ring-ring/50"
              >
                {{ tag }}
              </Badge>
            </NuxtLink>
          </li>
        </ul>
      </header>

      <Card class="shadow-none ring-border">
        <CardContent>
          <dl class="grid gap-x-6 gap-y-5 sm:grid-cols-2">
            <div class="space-y-2 sm:col-span-2">
              <dt id="status-label" class="text-xs text-muted-foreground">상태</dt>
              <dd>
                <ToggleGroup
                  type="single"
                  variant="outline"
                  size="lg"
                  :model-value="card.status"
                  :disabled="saving"
                  aria-labelledby="status-label"
                  @update:model-value="(v) => v && changeStatus(v as CardStatus)"
                >
                  <ToggleGroupItem v-for="s in statusOrder" :key="s" :value="s" :aria-label="statusMeta[s].label">
                    <StatusLabel :status="s" />
                  </ToggleGroupItem>
                </ToggleGroup>
              </dd>
            </div>
            <div class="space-y-1">
              <dt class="text-xs text-muted-foreground">마감일</dt>
              <!-- 완료한 카드는 남은 기간을 세지 않는다 -->
              <dd v-if="card.status === 'done' && card.dueDate">{{ formatDate(card.dueDate) }}</dd>
              <dd v-else><DueLabel :due-date="card.dueDate" :today="today" with-date /></dd>
            </div>
            <div v-for="time in times" :key="time.label" class="space-y-1">
              <dt class="text-xs text-muted-foreground">{{ time.label }}</dt>
              <dd class="tabular-nums">
                <time :datetime="time.at">{{ time.text }}</time>
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>

      <section class="space-y-2" aria-labelledby="description-title">
        <h3 id="description-title" class="text-lg leading-7 font-semibold">설명</h3>
        <p v-if="card.description" class="text-sm leading-6 wrap-anywhere whitespace-pre-wrap">
          {{ card.description }}
        </p>
        <p v-else class="text-sm text-muted-foreground">설명이 없어요. ‘수정’을 눌러 공부할 범위를 적어 보세요.</p>
      </section>

      <div class="flex gap-2 border-t pt-4">
        <Button variant="outline" size="lg" @click="editOpen = true">
          <Pencil data-icon="inline-start" />
          수정
        </Button>
        <Button variant="destructive" size="lg" @click="deleteOpen = true">
          <Trash2 data-icon="inline-start" />
          삭제
        </Button>
      </div>

      <Dialog v-model:open="editOpen">
        <DialogContent class="sm:max-w-md">
          <CardForm :card="card" @saved="handleSaved" />
        </DialogContent>
      </Dialog>
      <DeleteCardDialog v-model:open="deleteOpen" :card="card" @deleted="navigateTo('/board', { replace: true })" />
    </article>
  </div>
</template>
