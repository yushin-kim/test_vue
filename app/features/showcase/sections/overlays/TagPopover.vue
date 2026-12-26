<script setup lang="ts">
import { PlusIcon, TagIcon } from "@lucide/vue";
import { ref, useId } from "vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const inputId = useId();
const tagName = ref("");
const error = ref(false);

function handleSubmit() {
  const name = tagName.value.trim();
  error.value = !name;
  if (!name) return;
  toast.success(`'${name}' 태그를 추가했어요.`);
  tagName.value = "";
}
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <Button variant="outline" size="lg">
        <TagIcon />
        태그 추가
      </Button>
    </PopoverTrigger>
    <PopoverContent align="start">
      <form class="grid gap-2.5" @submit.prevent="handleSubmit">
        <PopoverHeader>
          <PopoverTitle>새 태그</PopoverTitle>
          <PopoverDescription>카드 하나에 태그는 최대 3개까지 보여요.</PopoverDescription>
        </PopoverHeader>
        <div class="grid gap-1.5">
          <Label :for="inputId" class="sr-only">태그 이름</Label>
          <Input :id="inputId" v-model="tagName" placeholder="예: 자료구조" :aria-invalid="error || undefined" />
          <p v-if="error" class="text-xs text-destructive">태그 이름을 입력해 주세요.</p>
        </div>
        <Button type="submit" variant="secondary" size="lg">
          <PlusIcon />
          추가
        </Button>
      </form>
    </PopoverContent>
  </Popover>
</template>
