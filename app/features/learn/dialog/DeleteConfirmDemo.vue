<script setup lang="ts">
import { Trash2 } from "@lucide/vue";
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
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

/** 예제 2. 확인 대화상자 + 되돌리기 토스트 */
const deleted = ref(false);

function handleDelete() {
  deleted.value = true;
  toast("카드를 삭제했어요.", {
    action: { label: "되돌리기", onClick: () => (deleted.value = false) },
  });
}
</script>

<template>
  <div v-if="deleted" class="flex items-center justify-between gap-3 rounded-lg border border-dashed p-3">
    <p class="text-sm text-muted-foreground">삭제된 카드예요.</p>
    <Button variant="ghost" size="lg" @click="deleted = false">되돌리기</Button>
  </div>
  <div v-else class="flex items-center justify-between gap-3 rounded-lg border p-3">
    <p class="min-w-0 truncate font-medium">watch 정리하기</p>
    <!-- AlertDialog: 되돌리기 어려운 작업 전에 한 번 더 묻는다. 바깥을 눌러도 닫히지 않는다 -->
    <AlertDialog>
      <AlertDialogTrigger as-child>
        <Button variant="outline" size="lg">
          <Trash2 />
          삭제
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>카드를 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>‘watch 정리하기’ 카드가 삭제됩니다.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="lg">취소</AlertDialogCancel>
          <AlertDialogAction size="lg" variant="destructive" @click="handleDelete">삭제</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </div>
</template>
