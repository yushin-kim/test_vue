<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from "vue";
import { BotIcon, RotateCwIcon, SendIcon } from "@lucide/vue";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { Marker, MarkerContent } from "@/components/ui/marker";
import { Message, MessageAvatar, MessageContent, MessageHeader } from "@/components/ui/message";
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/components/ui/message-scroller";

type ChatMessage = { id: string; role: "user" | "assistant"; text: string };

const INITIAL_MESSAGES: ChatMessage[] = [
  { id: "m1", role: "user", text: "오늘은 Vue 반응형 API를 공부하려고 해요. 어디서부터 시작하면 좋을까요?" },
  {
    id: "m2",
    role: "assistant",
    text: "ref부터 시작해 보세요. 컴포넌트가 값을 기억하게 해 주는 가장 기본적인 API예요. 보드의 '할 일' 칸에 'ref 익히기' 카드를 추가해 두었어요.",
  },
  { id: "m3", role: "user", text: "ref로 값을 바꿨는데 화면이 바로 안 바뀌는 것 같아요." },
  {
    id: "m4",
    role: "assistant",
    text: "값은 바로 바뀌지만 화면(DOM)은 다음 틱에 모아서 갱신돼요. 같은 함수 안에서 DOM을 바로 읽으면 이전 모습이 보이는 게 정상이에요. 바뀐 DOM이 필요할 때는 await nextTick()으로 기다려 보세요.",
  },
  { id: "m5", role: "user", text: "그럼 watchEffect는 언제 써요?" },
  {
    id: "m6",
    role: "assistant",
    text: "반응형 값을 바깥 세계와 맞출 때 써요. 타이머, 구독, 브라우저 API 같은 것들이요. 단순히 값을 계산하는 데에는 computed면 충분해요.",
  },
];

const FOLLOW_UPS: { question: string; answer: string }[] = [
  {
    question: "computed는 꼭 써야 하나요?",
    answer: "다른 값에서 계산되는 값이라면 쓰는 게 좋아요. 의존하는 값이 바뀔 때만 다시 계산하고 결과를 기억해 줘요.",
  },
  {
    question: "컴포저블은 어떻게 만들어요?",
    answer:
      "use로 시작하는 함수 안에서 ref나 watch 같은 API를 쓰면 돼요. 예를 들어 공부 타이머 로직을 useStudyTimer로 묶을 수 있어요.",
  },
  {
    question: "오늘 배운 내용을 카드로 정리해 줄래요?",
    answer: "'완료' 칸에 'ref · watchEffect 기초' 카드를 만들었어요. 내일은 useTemplateRef를 이어서 보면 좋아요.",
  },
];

const messages = ref(INITIAL_MESSAGES);
const step = ref(0);
const waiting = ref(false);
const followUp = computed(() => FOLLOW_UPS[step.value]);

let answerTimer: ReturnType<typeof setTimeout> | undefined;

function ask() {
  const current = followUp.value;
  if (!current || waiting.value) return;
  const n = step.value;
  messages.value = [...messages.value, { id: `q${n}`, role: "user", text: current.question }];
  waiting.value = true;
  answerTimer = setTimeout(() => {
    messages.value = [...messages.value, { id: `a${n}`, role: "assistant", text: current.answer }];
    waiting.value = false;
    step.value = n + 1;
  }, 700);
}

onBeforeUnmount(() => clearTimeout(answerTimer));

function reset() {
  messages.value = INITIAL_MESSAGES;
  step.value = 0;
}
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <div class="h-80 rounded-lg border bg-background">
      <MessageScrollerProvider auto-scroll>
        <MessageScroller>
          <MessageScrollerViewport aria-label="학습 도우미 대화">
            <MessageScrollerContent class="p-4">
              <MessageScrollerItem>
                <Marker variant="separator">
                  <MarkerContent>12월 5일 (토)</MarkerContent>
                </Marker>
              </MessageScrollerItem>
              <MessageScrollerItem
                v-for="message in messages"
                :key="message.id"
                :message-id="message.id"
                :scroll-anchor="message.role === 'user'"
              >
                <Message v-if="message.role === 'user'" align="end">
                  <MessageContent>
                    <Bubble align="end">
                      <BubbleContent>{{ message.text }}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
                <Message v-else>
                  <MessageAvatar class="size-8">
                    <BotIcon class="size-4" />
                  </MessageAvatar>
                  <MessageContent>
                    <MessageHeader>학습 도우미</MessageHeader>
                    <Bubble variant="muted">
                      <BubbleContent>{{ message.text }}</BubbleContent>
                    </Bubble>
                  </MessageContent>
                </Message>
              </MessageScrollerItem>
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton direction="start" />
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <Button v-if="followUp" size="sm" :disabled="waiting" @click="ask">
        <SendIcon />
        {{ waiting ? "답변 기다리는 중..." : followUp.question }}
      </Button>
      <Button v-else size="sm" variant="outline" @click="reset">
        <RotateCwIcon />
        대화 처음으로
      </Button>
      <p class="text-xs text-muted-foreground">
        위로 스크롤하면 아래쪽 화살표 버튼이 나타나요. 새 질문을 보내면 그 질문이 보이도록 자동으로 스크롤돼요.
      </p>
    </div>
  </div>
</template>
