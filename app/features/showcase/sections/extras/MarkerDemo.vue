<script setup lang="ts">
import { BookOpenIcon, HistoryIcon, UserPlusIcon } from "@lucide/vue";

import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";
import DemoRow from "@/features/showcase/DemoRow.vue";
</script>

<template>
  <DemoRow label='variant="default" + MarkerIcon' class="flex-col items-stretch">
    <Marker variant="default">
      <MarkerIcon>
        <UserPlusIcon />
      </MarkerIcon>
      <MarkerContent>학습 도우미가 대화에 참여했어요.</MarkerContent>
    </Marker>
    <Marker variant="default">
      <MarkerIcon>
        <BookOpenIcon />
      </MarkerIcon>
      <MarkerContent><a href="#attachment">Vue 컴포저블 정리.pdf</a>를 참고해서 답했어요.</MarkerContent>
    </Marker>
  </DemoRow>
  <DemoRow label='variant="separator"' class="flex-col items-stretch">
    <Marker variant="separator">
      <MarkerContent>12월 5일 (토)</MarkerContent>
    </Marker>
  </DemoRow>
  <DemoRow label='variant="border"' class="flex-col items-stretch">
    <Marker variant="border">
      <MarkerIcon>
        <HistoryIcon />
      </MarkerIcon>
      <MarkerContent>여기까지 지난 대화예요.</MarkerContent>
    </Marker>
  </DemoRow>
</template>
