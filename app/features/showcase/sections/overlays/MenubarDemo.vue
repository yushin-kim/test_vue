<script setup lang="ts">
import {
  DownloadIcon,
  FolderKanbanIcon,
  PlusIcon,
  PrinterIcon,
  Redo2Icon,
  SearchIcon,
  Trash2Icon,
  Undo2Icon,
} from "@lucide/vue";
import { ref } from "vue";
import { toast } from "vue-sonner";

import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";
import DemoRow from "@/features/showcase/DemoRow.vue";

const showDone = ref(true);
const showDue = ref(true);
const density = ref("comfortable");
</script>

<template>
  <DemoRow label="보드 화면 상단 메뉴: 하위 메뉴, 체크박스, 라디오, 단축키, 삭제">
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>보드</MenubarTrigger>
        <MenubarContent class="w-56">
          <MenubarGroup>
            <MenubarItem @select="toast('새 카드를 만들었어요.')">
              <PlusIcon />
              새 카드
              <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem>
              <FolderKanbanIcon />
              새 칸 추가
            </MenubarItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>
              <DownloadIcon />
              내보내기
            </MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem @select="toast.success('CSV 파일로 내보냈어요.')">CSV</MenubarItem>
              <MenubarItem @select="toast.success('Markdown 파일로 내보냈어요.')">Markdown</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            <PrinterIcon />
            인쇄
            <MenubarShortcut>⌘P</MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>편집</MenubarTrigger>
        <MenubarContent class="w-56">
          <MenubarItem>
            <Undo2Icon />
            실행 취소
            <MenubarShortcut>⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarItem disabled>
            <Redo2Icon />
            다시 실행
            <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger>
              <SearchIcon />
              찾기
            </MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>카드 제목에서 찾기</MenubarItem>
              <MenubarItem>태그로 찾기</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem variant="destructive" @select="toast('선택한 카드를 삭제했어요.')">
            <Trash2Icon />
            선택한 카드 삭제
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>보기</MenubarTrigger>
        <MenubarContent class="w-52">
          <MenubarLabel>표시</MenubarLabel>
          <MenubarCheckboxItem v-model="showDone">완료 칸 표시</MenubarCheckboxItem>
          <MenubarCheckboxItem v-model="showDue">마감일 표시</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarLabel>카드 간격</MenubarLabel>
          <MenubarRadioGroup v-model="density">
            <MenubarRadioItem value="comfortable">기본</MenubarRadioItem>
            <MenubarRadioItem value="compact">촘촘하게</MenubarRadioItem>
          </MenubarRadioGroup>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>도움말</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>단축키 보기</MenubarItem>
          <MenubarItem>사용 가이드</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  </DemoRow>
</template>
