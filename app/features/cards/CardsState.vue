<script setup lang="ts">
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import DbError from "@/features/memos/DbError.vue";
import { apiErrorMessage } from "@/lib/api-error";

import type { StudyCard } from "./types";
import { refreshCards } from "./useCards";

/** 카드를 쓰는 화면의 오류·로딩·빈 상태. 카드가 있을 때만 slot을 보여 준다. */
defineProps<{ cards?: StudyCard[] | null; error?: unknown }>();

const pending = ref(false);

async function addSamples() {
  pending.value = true;
  try {
    await $fetch("/api/cards/samples", { method: "POST" });
    await refreshCards();
  } catch (e) {
    toast.error(apiErrorMessage(e, "예시 카드를 넣지 못했어요. 다시 시도해 주세요."));
  }
  pending.value = false;
}
</script>

<template>
  <DbError v-if="error" :error="error" subject="카드를" />

  <div v-else-if="!cards" class="grid gap-4 md:grid-cols-3" role="status" aria-label="카드 불러오는 중">
    <Skeleton v-for="i in 3" :key="i" class="h-40 w-full" />
  </div>

  <div
    v-else-if="cards.length === 0"
    class="flex flex-col items-center gap-4 rounded-lg border border-dashed px-4 py-12 text-center"
  >
    <p class="text-sm text-muted-foreground">
      아직 카드가 없어요. 위쪽 ‘카드 추가’로 첫 학습 주제를 추가하거나, 예시 카드로 먼저 둘러보세요.
    </p>
    <Button variant="outline" size="lg" :disabled="pending" @click="addSamples">
      {{ pending ? "넣는 중..." : "예시 카드 넣기" }}
    </Button>
  </div>

  <slot v-else />
</template>
