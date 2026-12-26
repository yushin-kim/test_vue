<script setup lang="ts">
import { computed } from "vue";
import { FileCodeIcon, TerminalIcon } from "@lucide/vue";

import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockFooter,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
  CodeBlockToken,
  highlightCode,
} from "@/components/ui/code-block";
import type { HighlightedToken } from "@/components/ui/code-block";
import { Skeleton } from "@/components/ui/skeleton";
import DemoRow from "@/features/showcase/DemoRow.vue";

import { COUNTER_CODE, DIFF_AFTER, DIFF_BEFORE, ERROR_LOG } from "./code-samples";

const counterCode = COUNTER_CODE.replace(/\n$/, "");

/**
 * shiki 하이라이트를 서버에서 미리 계산해 토큰만 페이로드로 넘긴다.
 * await하지 않으므로 클라이언트에서 페이지를 옮겨 왔을 때는 계산하는 동안 Skeleton이 보인다.
 */
const { data, status } = useAsyncData("showcase-code-block", async () => {
  const [counter, before, after] = await Promise.all([
    highlightCode(counterCode, "vue"),
    highlightCode(DIFF_BEFORE, "typescript"),
    highlightCode(DIFF_AFTER, "typescript"),
  ]);
  return { counter, before, after };
});

const loading = computed(() => status.value === "idle" || status.value === "pending");

/** 하이라이트에 실패하면 색 없는 글자 그대로 보여 준다. */
function toPlainLines(code: string): HighlightedToken[][] {
  return code.split("\n").map((line) => (line ? [{ content: line }] : []));
}

const counterLines = computed(() => data.value?.counter ?? toPlainLines(counterCode));
const beforeLine = computed(() => data.value?.before?.[0] ?? [{ content: DIFF_BEFORE }]);
const afterLine = computed(() => data.value?.after?.[0] ?? [{ content: DIFF_AFTER }]);
</script>

<template>
  <Skeleton v-if="loading" class="h-64 w-full" />
  <template v-else>
    <DemoRow label="헤더 + 줄 번호 + 강조 줄 (서버에서 shiki로 하이라이트)" class="flex-col items-stretch">
      <CodeBlock>
        <CodeBlockHeader>
          <CodeBlockTitle>
            <FileCodeIcon />
            StudyCounter.vue
          </CodeBlockTitle>
          <CodeBlockActions>
            <CodeBlockCopyButton type="button" :value="COUNTER_CODE" />
          </CodeBlockActions>
        </CodeBlockHeader>
        <CodeBlockContent line-numbers>
          <CodeBlockLine
            v-for="(line, index) in counterLines"
            :key="index"
            :variant="index === 3 ? 'highlighted' : 'default'"
          >
            <CodeBlockToken v-for="(token, tokenIndex) in line" :key="tokenIndex" :token="token" />
          </CodeBlockLine>
        </CodeBlockContent>
        <CodeBlockFooter class="text-xs">4번째 줄: ref는 .value로 읽고 쓰는 반응형 객체를 돌려줘요.</CodeBlockFooter>
      </CodeBlock>
    </DemoRow>

    <DemoRow label='변경 비교 (added / removed) · size="sm" · 호버 시 복사 버튼' class="flex-col items-stretch">
      <CodeBlock size="sm">
        <CodeBlockContent line-numbers :start-line="7">
          <CodeBlockLine variant="removed">
            <CodeBlockToken v-for="(token, index) in beforeLine" :key="index" :token="token" />
          </CodeBlockLine>
          <CodeBlockLine variant="added">
            <CodeBlockToken v-for="(token, index) in afterLine" :key="index" :token="token" />
          </CodeBlockLine>
        </CodeBlockContent>
        <CodeBlockActions>
          <CodeBlockCopyButton type="button" :value="DIFF_AFTER" />
        </CodeBlockActions>
      </CodeBlock>
    </DemoRow>

    <DemoRow label='variant="destructive" + 줄바꿈(wrap)' class="flex-col items-stretch">
      <CodeBlock variant="destructive" size="sm">
        <CodeBlockHeader>
          <CodeBlockTitle>
            <TerminalIcon />
            콘솔 오류
          </CodeBlockTitle>
        </CodeBlockHeader>
        <CodeBlockContent wrap>{{ ERROR_LOG }}</CodeBlockContent>
      </CodeBlock>
    </DemoRow>
  </template>
</template>
