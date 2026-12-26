<script setup lang="ts">
import { ref } from "vue";
import { AlertCircleIcon, BellIcon, InfoIcon, XIcon } from "@lucide/vue";

import { Alert, AlertAction, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

const dueAlertOpen = ref(true);
const reminderOn = ref(false);
</script>

<template>
  <ShowcaseSection
    id="alert"
    title="Alert"
    description="페이지 안에 머무르는 안내 문구. default와 destructive 두 가지 variant가 있습니다."
    class="space-y-3"
  >
    <Alert v-if="dueAlertOpen" data-testid="due-alert">
      <InfoIcon />
      <AlertTitle>마감이 가까운 카드가 2개 있어요</AlertTitle>
      <AlertDescription>“선형대수 3장 복습”은 D-2입니다. 오늘 계획에 넣어 보세요.</AlertDescription>
      <AlertAction>
        <Button size="icon-xs" variant="ghost" aria-label="알림 닫기" @click="dueAlertOpen = false">
          <XIcon />
        </Button>
      </AlertAction>
    </Alert>
    <Button v-else size="sm" variant="outline" @click="dueAlertOpen = true">닫은 알림 다시 보기</Button>
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>저장하지 못했어요</AlertTitle>
      <AlertDescription>네트워크 연결을 확인한 뒤 다시 시도해 주세요.</AlertDescription>
    </Alert>
    <Alert data-testid="reminder-alert">
      <BellIcon />
      <AlertTitle>매일 알림 {{ reminderOn ? "켜짐" : "꺼짐" }}</AlertTitle>
      <AlertDescription>
        {{
          reminderOn ? "매일 오전 9시에 오늘 할 카드를 알려 드려요." : "매일 오전 9시에 오늘 할 카드를 알려 드릴까요?"
        }}
      </AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline" :aria-pressed="reminderOn" @click="reminderOn = !reminderOn">
          {{ reminderOn ? "끄기" : "켜기" }}
        </Button>
      </AlertAction>
    </Alert>
    <Alert>
      <AlertTitle>아이콘 없는 Alert</AlertTitle>
      <AlertDescription>제목과 설명만으로 구성할 수도 있습니다.</AlertDescription>
    </Alert>
  </ShowcaseSection>
</template>
