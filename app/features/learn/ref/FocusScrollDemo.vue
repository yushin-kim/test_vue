<script setup lang="ts">
import { ArrowDownToLine, Eraser, Plus } from "@lucide/vue";
import type { ComponentPublicInstance } from "vue";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/** 예제 1. 템플릿 ref로 화면 요소(DOM)를 직접 다루기: 포커스, 스크롤 */
// 템플릿에서 ref="input"을 단 것을 가져온다. 화면에 그려진 뒤에 값이 들어오고, 그 전에는 null이다.
const input = useTemplateRef<ComponentPublicInstance>("input");
const list = useTemplateRef<HTMLUListElement>("list");

const text = ref("");
const lines = ref(["첫 번째 줄", "두 번째 줄", "세 번째 줄", "네 번째 줄", "다섯 번째 줄"]);

// Input은 컴포넌트이므로 $el로 그 안의 실제 <input> 요소를 꺼낸다
function focusInput() {
  (input.value?.$el as HTMLInputElement | undefined)?.focus();
}

function add() {
  if (!text.value.trim()) return;
  lines.value.push(text.value.trim());
  text.value = "";
  focusInput(); // 추가 버튼을 눌렀어도 바로 다음 줄을 입력할 수 있게
}

function scrollToLast() {
  list.value?.lastElementChild?.scrollIntoView({ block: "nearest" });
}

function clear() {
  text.value = "";
  focusInput();
}
</script>

<template>
  <div class="space-y-3">
    <form class="flex gap-2" @submit.prevent="add">
      <Input ref="input" v-model="text" placeholder="새 줄" aria-label="새 줄" />
      <Button type="submit" variant="outline" size="lg">
        <Plus />
        추가
      </Button>
    </form>
    <ul ref="list" tabindex="0" aria-label="줄 목록" class="h-36 divide-y overflow-y-auto rounded-lg border">
      <li v-for="(line, i) in lines" :key="i" class="px-3 py-2 text-sm">{{ line }}</li>
    </ul>
    <div class="flex flex-wrap gap-2">
      <Button variant="outline" size="lg" @click="scrollToLast">
        <ArrowDownToLine />
        마지막 줄로
      </Button>
      <Button variant="ghost" size="lg" @click="clear">
        <Eraser />
        입력칸 비우고 포커스
      </Button>
    </div>
  </div>
</template>
