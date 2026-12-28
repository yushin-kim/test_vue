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
import { apiErrorMessage } from "@/lib/api-error";

import type { StudyCard } from "./types";
import { refreshCards } from "./useCards";

/** 삭제를 확인하고 지운다. 보드와 카드 상세가 함께 쓴다. */
const props = defineProps<{ card?: StudyCard }>();
const emit = defineEmits<{ deleted: [] }>();
const open = defineModel<boolean>("open", { required: true });

async function remove() {
  if (!props.card) return;
  const { id, title } = props.card;
  try {
    await $fetch(`/api/cards/${id}`, { method: "DELETE" });
    toast.success("카드를 삭제했어요.", { description: title });
    emit("deleted");
  } catch (e) {
    toast.error(apiErrorMessage(e, "삭제하지 못했어요. 다시 시도해 주세요."));
  }
  await refreshCards();
}
</script>

<template>
  <AlertDialog v-model:open="open">
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>카드를 삭제할까요?</AlertDialogTitle>
        <AlertDialogDescription>
          ‘{{ card?.title }}’ 카드가 DB에서 지워집니다. 되돌릴 수 없어요.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel size="lg">취소</AlertDialogCancel>
        <AlertDialogAction size="lg" variant="destructive" @click="remove">삭제</AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>
