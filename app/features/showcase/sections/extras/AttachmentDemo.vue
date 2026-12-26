<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";
import type { Component } from "vue";
import {
  FileArchiveIcon,
  FileTextIcon,
  ImageIcon,
  NotebookPenIcon,
  PaperclipIcon,
  RotateCwIcon,
  XIcon,
} from "@lucide/vue";

import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import DemoRow from "@/features/showcase/DemoRow.vue";

type FileKind = "pdf" | "image" | "note" | "archive";
type StudyFile = { id: string; name: string; size: string; kind: FileKind };

const INITIAL_FILES: StudyFile[] = [
  { id: "f1", name: "Vue 컴포저블 정리.pdf", size: "2.4MB", kind: "pdf" },
  { id: "f2", name: "watchEffect 흐름도.png", size: "820KB", kind: "image" },
  { id: "f3", name: "3주차 강의 노트.md", size: "12KB", kind: "note" },
  { id: "f4", name: "모의고사 풀이.zip", size: "5.1MB", kind: "archive" },
];

const FILE_ICONS: Record<FileKind, Component> = {
  pdf: FileTextIcon,
  image: ImageIcon,
  note: NotebookPenIcon,
  archive: FileArchiveIcon,
};

const RETRY_DESCRIPTIONS = {
  error: "업로드하지 못했어요. 다시 시도해 주세요.",
  uploading: "다시 올리는 중...",
  done: "ZIP · 5.1MB",
};

const SIZES = ["default", "sm", "xs"] as const;

const files = ref(INITIAL_FILES);
const opened = ref<string | null>(null);
const retryState = ref<keyof typeof RETRY_DESCRIPTIONS>("error");

let retryTimer: ReturnType<typeof setTimeout> | undefined;

function retry() {
  retryState.value = "uploading";
  retryTimer = setTimeout(() => (retryState.value = "done"), 1200);
}

onBeforeUnmount(() => clearTimeout(retryTimer));

function removeFile(id: string) {
  files.value = files.value.filter((file) => file.id !== id);
}

function refill() {
  files.value = INITIAL_FILES;
  opened.value = null;
}
</script>

<template>
  <DemoRow label="상태 (state) — done · uploading · processing · error · idle">
    <Attachment state="done">
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Vue 컴포저블 정리.pdf</AttachmentTitle>
        <AttachmentDescription>PDF · 2.4MB</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
    <Attachment state="uploading">
      <AttachmentMedia>
        <Spinner />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>watchEffect 흐름도.png</AttachmentTitle>
        <AttachmentDescription>업로드 중 · 64%</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
    <Attachment state="processing">
      <AttachmentMedia>
        <NotebookPenIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>3주차 강의 노트.md</AttachmentTitle>
        <AttachmentDescription>내용 분석 중</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
    <Attachment :state="retryState">
      <AttachmentMedia>
        <Spinner v-if="retryState === 'uploading'" />
        <FileArchiveIcon v-else />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>모의고사 풀이.zip</AttachmentTitle>
        <AttachmentDescription>{{ RETRY_DESCRIPTIONS[retryState] }}</AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions v-if="retryState === 'error'">
        <AttachmentAction type="button" aria-label="다시 시도" @click="retry">
          <RotateCwIcon />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
    <Attachment state="idle">
      <AttachmentMedia>
        <PaperclipIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>파일 첨부</AttachmentTitle>
        <AttachmentDescription>PDF, 이미지, 노트</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  </DemoRow>

  <DemoRow label="크기 (size) — default · sm · xs">
    <Attachment v-for="size in SIZES" :key="size" :size="size">
      <AttachmentMedia>
        <FileTextIcon />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>Vue 컴포저블 정리.pdf</AttachmentTitle>
        <AttachmentDescription>{{ size }}</AttachmentDescription>
      </AttachmentContent>
    </Attachment>
  </DemoRow>

  <DemoRow
    label="세로 방향 + AttachmentGroup (가로 스크롤) — 카드를 누르면 열고, X로 삭제"
    class="flex-col items-stretch"
  >
    <AttachmentGroup v-if="files.length > 0">
      <Attachment v-for="file in files" :key="file.id" orientation="vertical">
        <AttachmentTrigger type="button" :aria-label="`${file.name} 열기`" @click="opened = file.name" />
        <AttachmentMedia>
          <component :is="FILE_ICONS[file.kind]" />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>{{ file.name }}</AttachmentTitle>
          <AttachmentDescription>{{ file.size }}</AttachmentDescription>
        </AttachmentContent>
        <AttachmentActions>
          <AttachmentAction
            type="button"
            variant="outline"
            :aria-label="`${file.name} 삭제`"
            @click="removeFile(file.id)"
          >
            <XIcon />
          </AttachmentAction>
        </AttachmentActions>
      </Attachment>
    </AttachmentGroup>
    <div v-else class="flex items-center gap-3 text-sm text-muted-foreground">
      첨부한 학습 자료가 없어요.
      <Button variant="outline" size="sm" @click="refill">
        <RotateCwIcon />
        다시 채우기
      </Button>
    </div>
    <p class="text-xs text-muted-foreground">{{ opened ? `열린 파일: ${opened}` : "아직 연 파일이 없어요." }}</p>
  </DemoRow>
</template>
