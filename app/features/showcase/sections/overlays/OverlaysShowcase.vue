<script setup lang="ts">
import type { Component } from "vue";

import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import AlertDialogDemo from "./AlertDialogDemo.vue";
import CommandDemo from "./CommandDemo.vue";
import ContextMenuDemo from "./ContextMenuDemo.vue";
import DialogDemo from "./DialogDemo.vue";
import DrawerDemo from "./DrawerDemo.vue";
import DropdownMenuDemo from "./DropdownMenuDemo.vue";
import HoverCardDemo from "./HoverCardDemo.vue";
import MenubarDemo from "./MenubarDemo.vue";
import NavigationMenuDemo from "./NavigationMenuDemo.vue";
import PopoverDemo from "./PopoverDemo.vue";
import SheetDemo from "./SheetDemo.vue";
import SonnerDemo from "./SonnerDemo.vue";
import { overlaysToc } from "./toc";
import TooltipDemo from "./TooltipDemo.vue";

const SECTIONS: Record<string, { description: string; demo: Component }> = {
  dialog: {
    description: "화면 위에 떠서 한 가지 작업에 집중하게 해요. 카드 추가·수정 폼에 써요.",
    demo: DialogDemo,
  },
  "alert-dialog": {
    description: "삭제처럼 되돌릴 수 없는 동작을 하기 전에 한 번 더 확인받아요.",
    demo: AlertDialogDemo,
  },
  sheet: {
    description: "화면 가장자리에서 밀려 나오는 패널이에요. 보드를 가리지 않고 상세나 필터를 보여 줘요.",
    demo: SheetDemo,
  },
  drawer: {
    description: "모바일에서 아래에서 끌어 올리는 패널이에요. 손가락으로 끌어내려 닫을 수 있어요.",
    demo: DrawerDemo,
  },
  popover: {
    description: "버튼 옆에 작은 패널을 띄워 짧은 입력이나 선택을 받아요.",
    demo: PopoverDemo,
  },
  "hover-card": {
    description: "마우스를 올리면 태그나 사용자 정보를 미리 보여 줘요. 키보드 포커스로도 열려요.",
    demo: HoverCardDemo,
  },
  tooltip: {
    description: "아이콘 버튼의 이름이나 단축키처럼 짧은 도움말을 보여 줘요.",
    demo: TooltipDemo,
  },
  "dropdown-menu": {
    description: "버튼을 누르면 펼쳐지는 동작 목록이에요. 카드 메뉴, 보기 옵션, 사용자 메뉴에 써요.",
    demo: DropdownMenuDemo,
  },
  "context-menu": {
    description: "카드를 우클릭하면 그 자리에서 열리는 메뉴예요.",
    demo: ContextMenuDemo,
  },
  menubar: {
    description: "데스크톱 앱처럼 상단에 메뉴를 나란히 두고 방향키로 오가요.",
    demo: MenubarDemo,
  },
  "navigation-menu": {
    description: "사이트 상단 내비게이션이에요. 항목에 마우스를 올리면 하위 링크가 펼쳐져요.",
    demo: NavigationMenuDemo,
  },
  command: {
    description: "검색어로 카드와 명령을 빠르게 찾아 실행하는 팔레트예요.",
    demo: CommandDemo,
  },
  sonner: {
    description: "작업 결과를 잠깐 알려 주는 토스트예요. 실패는 원인과 다시 시도 버튼을 함께 보여 줘요.",
    demo: SonnerDemo,
  },
};
</script>

<template>
  <div class="space-y-12">
    <ShowcaseSection
      v-for="{ id, title } in overlaysToc"
      :id="id"
      :key="id"
      :title="title"
      :description="SECTIONS[id]?.description"
    >
      <component :is="SECTIONS[id]?.demo" />
    </ShowcaseSection>
  </div>
</template>
