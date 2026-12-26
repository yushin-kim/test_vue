<script setup lang="ts">
import { ArchiveIcon, BookOpenIcon, ChartColumnIcon, FolderKanbanIcon, UsersIcon } from "@lucide/vue";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import DemoRow from "@/features/showcase/DemoRow.vue";

const BOARD_LINKS = [
  { title: "내 보드", description: "혼자 관리하는 학습 계획", icon: FolderKanbanIcon },
  { title: "팀 보드", description: "스터디원과 함께 쓰는 보드", icon: UsersIcon },
  { title: "보관함", description: "끝난 카드와 지난 보드", icon: ArchiveIcon },
];

const GUIDE_LINKS = [
  { title: "보드 시작하기", description: "칸을 만들고 첫 카드를 추가해요." },
  { title: "태그 활용법", description: "과목과 난이도로 카드를 묶어요." },
  { title: "마감일 관리", description: "D-day와 지난 마감을 한눈에 봐요." },
  { title: "단축키 모음", description: "마우스 없이 보드를 다뤄요." },
];
</script>

<template>
  <DemoRow label="앱 상단 내비게이션 (링크는 이 섹션으로 이동)" class="min-h-80 items-start">
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>보드</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="grid w-72 gap-1 p-1">
              <li v-for="{ title, description, icon } in BOARD_LINKS" :key="title">
                <NavigationMenuLink href="#navigation-menu" class="items-start">
                  <component :is="icon" class="mt-0.5" />
                  <span class="grid gap-0.5">
                    <span class="font-medium">{{ title }}</span>
                    <span class="text-xs text-muted-foreground">{{ description }}</span>
                  </span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger>학습 가이드</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="grid w-80 gap-1 p-1 md:w-md md:grid-cols-2">
              <li v-for="{ title, description } in GUIDE_LINKS" :key="title">
                <NavigationMenuLink href="#navigation-menu" class="flex-col items-start gap-0.5">
                  <span class="inline-flex items-center gap-2 font-medium">
                    <BookOpenIcon />
                    {{ title }}
                  </span>
                  <span class="text-xs text-muted-foreground">{{ description }}</span>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#navigation-menu" :class="navigationMenuTriggerStyle()">
            <ChartColumnIcon />
            통계
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  </DemoRow>
</template>
