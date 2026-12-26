<script setup lang="ts">
import { CheckIcon, CircleAlertIcon, FileTextIcon, LayoutListIcon, SearchIcon, SparklesIcon } from "@lucide/vue";

import { Spinner } from "@/components/ui/spinner";
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace";
</script>

<template>
  <Trace>
    <a href="#attachment">
      <TraceLine>
        <TraceIcon>
          <SearchIcon />
        </TraceIcon>
        <TraceTitle>보드에서 'Vue 컴포저블' 카드 4개 찾음</TraceTitle>
        <TraceDescription>0.4초</TraceDescription>
      </TraceLine>
    </a>
    <TraceCollapsible default-open>
      <TraceCollapsibleTrigger>
        <TraceLine>
          <TraceIcon>
            <FileTextIcon />
          </TraceIcon>
          <TraceTitle>Vue 컴포저블 정리.pdf 읽음</TraceTitle>
          <TraceDescription>12쪽</TraceDescription>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <ul class="list-disc space-y-1 pl-4 text-sm">
          <li>ref: .value로 읽고 쓰는 반응형 값</li>
          <li>watchEffect: 값이 바뀌면 동기화, 정리 함수</li>
          <li>컴포저블 규칙: setup 최상위에서만 호출</li>
        </ul>
      </TraceCollapsibleContent>
    </TraceCollapsible>
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine status="error">
          <TraceIcon>
            <CircleAlertIcon />
          </TraceIcon>
          <TraceTitle>모의고사 풀이.zip 열기 실패</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <p class="text-sm">파일이 20MB를 넘어서 읽지 못했어요. 압축을 풀어 PDF만 다시 올려 주세요.</p>
      </TraceCollapsibleContent>
    </TraceCollapsible>
    <TraceLine>
      <TraceIcon>
        <CheckIcon />
      </TraceIcon>
      <TraceTitle>요약 초안 작성</TraceTitle>
      <TraceDescription>1.8초</TraceDescription>
    </TraceLine>
    <TraceLine status="running">
      <TraceIcon>
        <Spinner />
      </TraceIcon>
      <TraceTitle>복습 퀴즈 3문항 만드는 중</TraceTitle>
    </TraceLine>
    <TraceLine status="pending">
      <TraceIcon>
        <LayoutListIcon />
      </TraceIcon>
      <TraceTitle>'완료' 칸에 정리 카드 추가</TraceTitle>
      <TraceIcon>
        <SparklesIcon />
      </TraceIcon>
    </TraceLine>
  </Trace>
</template>
