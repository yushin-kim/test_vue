<script setup lang="ts">
import { Pencil } from "@lucide/vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

/** 예제 1. 입력 대화상자: 열림 여부(open)를 직접 쥐고, 저장하면 닫는다 */
const title = ref("Vue 기초 다지기");
const open = ref(false);
const draft = ref(""); // 저장하기 전까지는 원래 제목을 건드리지 않는다

// 열 때마다 입력칸을 현재 제목으로 새로 시작한다
watch(open, (isOpen) => {
  if (isOpen) draft.value = title.value;
});

function handleSubmit() {
  const next = draft.value.trim();
  if (!next) return;
  title.value = next;
  open.value = false; // 저장했으면 직접 닫기
  toast.success("제목을 바꿨어요.");
}
</script>

<template>
  <div class="flex items-center justify-between gap-3 rounded-lg border p-3">
    <p class="min-w-0 truncate font-medium">{{ title }}</p>
    <!-- v-model:open: 대화상자의 open 값을 내 상태와 잇는다. 바깥을 누르거나 Esc를 눌러도 open이 함께 바뀐다 -->
    <Dialog v-model:open="open">
      <DialogTrigger as-child>
        <Button variant="outline" size="lg">
          <Pencil />
          이름 바꾸기
        </Button>
      </DialogTrigger>
      <DialogContent>
        <form class="grid gap-4" @submit.prevent="handleSubmit">
          <DialogHeader>
            <DialogTitle>학습 주제 이름 바꾸기</DialogTitle>
            <DialogDescription>새 이름을 입력하고 저장하세요.</DialogDescription>
          </DialogHeader>
          <Field>
            <FieldLabel for="learn-rename">이름</FieldLabel>
            <Input id="learn-rename" v-model="draft" />
          </Field>
          <DialogFooter>
            <DialogClose as-child>
              <Button size="lg" type="button" variant="outline">취소</Button>
            </DialogClose>
            <Button size="lg" type="submit">저장</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  </div>
</template>
