<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { RotateCwIcon, SparklesIcon } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeBlockToken,
  useHighlightedCode,
} from "@/components/ui/code-block";

import { TIMER_SNIPPET } from "./code-samples";

/**
 * 학습 도우미가 코드를 몇 글자씩 "작성"하는 상황을 흉내 낸다.
 * useHighlightedCode 컴포저블은 새로 늘어난 줄만 이어서 하이라이트한다.
 */
const length = ref(TIMER_SNIPPET.length);
const done = computed(() => length.value >= TIMER_SNIPPET.length);
const lines = useHighlightedCode(() => TIMER_SNIPPET.slice(0, length.value), "typescript");

// 길이가 바뀔 때마다 다음 조각을 예약한다. 언마운트되면 onCleanup이 타이머를 지운다.
watch(length, (current, _previous, onCleanup) => {
  if (done.value) return;
  const timeout = setTimeout(() => (length.value = Math.min(current + 4, TIMER_SNIPPET.length)), 30);
  onCleanup(() => clearTimeout(timeout));
});
</script>

<template>
  <div class="flex w-full flex-col items-start gap-3">
    <CodeBlock>
      <CodeBlockHeader>
        <CodeBlockTitle>
          <SparklesIcon />
          {{ done ? "학습 도우미가 작성한 코드" : "학습 도우미가 작성하는 중..." }}
        </CodeBlockTitle>
        <CodeBlockActions>
          <CodeBlockCopyButton type="button" :value="TIMER_SNIPPET" :disabled="!done" />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent line-numbers>
        <CodeBlockLine v-for="(line, index) in lines" :key="index">
          <CodeBlockToken v-for="(token, tokenIndex) in line" :key="tokenIndex" :token="token" />
        </CodeBlockLine>
      </CodeBlockContent>
    </CodeBlock>
    <Button variant="outline" size="sm" :disabled="!done" @click="length = 0">
      <RotateCwIcon />
      다시 작성하기
    </Button>
  </div>
</template>
