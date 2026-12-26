<script setup lang="ts">
import { BookOpenCheck, ChevronsUpDown, LogOut, UserRound } from "@lucide/vue";

import { mainNav, plannedNav } from "@/components/layout/nav";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { lessonHref, lessonParts, lessons } from "@/features/learn/lessons";

const route = useRoute();
const { setOpenMobile } = useSidebar();

// 끝의 "/"가 있어도 같은 주소로 본다
const path = computed(() => route.path.replace(/(.)\/$/, "$1"));

const lessonGroups = lessonParts.map((part) => ({ ...part, lessons: lessons.filter((l) => l.part === part.id) }));

// 모바일에서는 메뉴가 화면을 덮으므로, 다른 화면으로 이동하면 닫는다
watch(path, () => setOpenMobile(false));
</script>

<template>
  <Sidebar collapsible="icon">
    <SidebarHeader>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton size="lg" as-child>
            <NuxtLink to="/">
              <div class="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <BookOpenCheck class="size-4" />
              </div>
              <div class="grid flex-1 text-left leading-tight">
                <span class="truncate text-sm font-semibold">StudyBoard</span>
                <span class="truncate text-xs text-muted-foreground">학습 계획 보드</span>
              </div>
            </NuxtLink>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarHeader>

    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>메뉴</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in mainNav" :key="item.href">
              <SidebarMenuButton as-child :is-active="path === item.href" :tooltip="item.title">
                <NuxtLink :to="item.href">
                  <component :is="item.icon" />
                  <span>{{ item.title }}</span>
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup v-for="group in lessonGroups" :key="group.id">
        <SidebarGroupLabel>학습 · {{ group.title }}</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="lesson in group.lessons" :key="lesson.slug">
              <SidebarMenuButton as-child :is-active="path === lessonHref(lesson.slug)" :tooltip="lesson.title">
                <NuxtLink :to="lessonHref(lesson.slug)">
                  <component :is="lesson.icon" />
                  <span>{{ lesson.title }}</span>
                </NuxtLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>

      <SidebarGroup>
        <SidebarGroupLabel>로드맵 단계별 예정</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in plannedNav" :key="item.href">
              <SidebarMenuButton disabled aria-disabled="true" :tooltip="`${item.title} (예정)`">
                <component :is="item.icon" />
                <span>{{ item.title }}</span>
              </SidebarMenuButton>
              <SidebarMenuBadge>예정</SidebarMenuBadge>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>

    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger as-child>
              <SidebarMenuButton size="lg">
                <Avatar class="size-8 rounded-md">
                  <AvatarFallback class="rounded-md">YK</AvatarFallback>
                </Avatar>
                <div class="grid flex-1 text-left leading-tight">
                  <span class="truncate text-sm font-medium">yskim</span>
                  <span class="truncate text-xs text-muted-foreground">Vue 학습 중</span>
                </div>
                <ChevronsUpDown class="ml-auto size-4" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="start" class="w-56">
              <DropdownMenuLabel>내 계정</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem disabled>
                <UserRound />
                프로필 (예정)
              </DropdownMenuItem>
              <DropdownMenuItem disabled>
                <LogOut />
                로그아웃 (예정)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
</template>
