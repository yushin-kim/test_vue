<script setup lang="ts">
import { Trash2Icon } from "@lucide/vue";
import { toast } from "vue-sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import DemoRow from "@/features/showcase/DemoRow.vue";
</script>

<template>
  <DemoRow label="기본 크기 + 아이콘 (되돌릴 수 없는 삭제)">
    <AlertDialog>
      <AlertDialogTrigger as-child>
        <Button variant="destructive" size="lg">
          <Trash2Icon />
          카드 삭제
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia class="bg-destructive/10 text-destructive">
            <Trash2Icon />
          </AlertDialogMedia>
          <AlertDialogTitle>카드를 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>
            &lsquo;React 훅 정리&rsquo; 카드와 체크리스트 3개가 영구히 삭제돼요. 이 작업은 되돌릴 수 없어요.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="lg">취소</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            size="lg"
            @click="toast('카드를 삭제했어요.', { description: 'React 훅 정리' })"
          >
            삭제
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </DemoRow>
  <DemoRow label='size="sm" (버튼 2열)'>
    <AlertDialog>
      <AlertDialogTrigger as-child>
        <Button variant="outline" size="lg">완료 칸 비우기</Button>
      </AlertDialogTrigger>
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>완료 칸을 비울까요?</AlertDialogTitle>
          <AlertDialogDescription>완료된 카드 12개가 모두 삭제되고 되돌릴 수 없어요.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel size="lg">취소</AlertDialogCancel>
          <AlertDialogAction variant="destructive" size="lg" @click="toast('완료 칸을 비웠어요.')">
            비우기
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  </DemoRow>
</template>
