<script setup lang="ts">
import { Check, Pencil, Trash2, X } from "@lucide/vue";
import type { ComponentPublicInstance } from "vue";
import { toast } from "vue-sonner";

import type { MemoJson } from "#shared/memos/types";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { apiErrorMessage } from "@/lib/api-error";

/** 한 줄의 U(완료·이름 바꾸기)와 D(삭제)를 처리한다 */
const props = defineProps<{ memo: MemoJson; refresh: () => Promise<void> }>();

const editing = ref(false);
const draft = ref("");
const pending = ref(false);
const input = useTemplateRef<ComponentPublicInstance>("input");

/** 요청 → 목록 다시 읽기까지 끝나야 pending이 풀린다. 그동안 이 줄은 흐리게 보이고 다시 누를 수 없다. */
async function run(request: () => Promise<unknown>, success?: string) {
  pending.value = true;
  try {
    await request();
    if (success) toast.success(success);
  } catch (e) {
    toast.error(apiErrorMessage(e, "저장하지 못했어요. 다시 시도해 주세요."));
  }
  await props.refresh();
  pending.value = false;
}

const url = computed(() => `/api/memos/${props.memo.id}`);
const update = (body: { title?: string; done?: boolean }, success?: string) =>
  run(() => $fetch(url.value, { method: "PATCH", body }), success);
const remove = () => run(() => $fetch(url.value, { method: "DELETE" }), "메모를 삭제했어요.");

async function startEditing() {
  draft.value = props.memo.title;
  editing.value = true;
  await nextTick(); // 입력칸이 화면에 나타난 뒤에 포커스를 준다
  (input.value?.$el as HTMLInputElement | undefined)?.focus();
}

function handleRename() {
  editing.value = false;
  void update({ title: draft.value }, "이름을 바꿨어요.");
}
</script>

<template>
  <li class="flex min-h-14 items-center gap-3 hover-row px-3 py-2" :class="{ 'opacity-60': pending }">
    <Checkbox
      :model-value="memo.done"
      :disabled="pending"
      :aria-label="`${memo.title} 완료`"
      @update:model-value="(v) => update({ done: v === true })"
    />

    <form v-if="editing" class="flex min-w-0 flex-1 gap-2" @submit.prevent="handleRename">
      <Input ref="input" v-model="draft" aria-label="메모 이름" @keydown.esc="editing = false" />
      <Button type="submit" variant="ghost" size="icon-lg" aria-label="저장">
        <Check />
      </Button>
      <Button type="button" variant="ghost" size="icon-lg" aria-label="취소" @click="editing = false">
        <X />
      </Button>
    </form>

    <template v-else>
      <span class="min-w-0 flex-1 truncate text-sm" :class="{ 'text-muted-foreground line-through': memo.done }">
        {{ memo.title }}
      </span>
      <Button
        variant="ghost"
        size="icon-lg"
        :aria-label="`${memo.title} 이름 바꾸기`"
        :disabled="pending"
        @click="startEditing"
      >
        <Pencil />
      </Button>
      <AlertDialog>
        <AlertDialogTrigger as-child>
          <Button variant="ghost" size="icon-lg" :aria-label="`${memo.title} 삭제`" :disabled="pending">
            <Trash2 />
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>메모를 삭제할까요?</AlertDialogTitle>
            <AlertDialogDescription>
              ‘{{ memo.title }}’ 메모가 DB에서 지워집니다. 되돌릴 수 없어요.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel size="lg">취소</AlertDialogCancel>
            <AlertDialogAction size="lg" variant="destructive" @click="remove">삭제</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </template>
  </li>
</template>
