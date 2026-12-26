<script setup lang="ts">
import { BotIcon, FileTextIcon } from "@lucide/vue";

import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message";
</script>

<template>
  <MessageGroup class="gap-6">
    <Message align="end">
      <MessageContent>
        <Attachment size="sm">
          <AttachmentMedia>
            <FileTextIcon />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>Vue 컴포저블 정리.pdf</AttachmentTitle>
            <AttachmentDescription>PDF · 2.4MB</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
        <Bubble>
          <BubbleContent>이 자료에서 watchEffect 부분만 요약해 줄래요?</BubbleContent>
        </Bubble>
        <MessageFooter>오후 3:12 · 읽음</MessageFooter>
      </MessageContent>
    </Message>

    <Message>
      <MessageAvatar class="size-8">
        <BotIcon class="size-4" />
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>학습 도우미</MessageHeader>
        <Bubble variant="muted">
          <BubbleContent>
            watchEffect는 반응형 값을 바깥 세계(타이머, 구독, 브라우저 API)와 동기화할 때 써요. 안에서 읽은 값이 바뀔
            때마다 다시 실행되고, 정리 함수는 다음 실행 전과 언마운트될 때 불려요.
          </BubbleContent>
        </Bubble>
        <MessageFooter>오후 3:12</MessageFooter>
      </MessageContent>
    </Message>

    <Message>
      <MessageAvatar class="size-8">
        <BotIcon class="size-4" />
      </MessageAvatar>
      <MessageContent>
        <MessageHeader>학습 도우미 · ghost 말풍선</MessageHeader>
        <Bubble variant="ghost">
          <BubbleContent>
            긴 설명은 배경 없는 ghost 말풍선으로 보여 주면 문서처럼 읽기 편해요. 요약을 'watchEffect 정리' 카드 메모에
            붙여 둘까요?
          </BubbleContent>
        </Bubble>
      </MessageContent>
    </Message>
  </MessageGroup>
</template>
