<script setup lang="ts">
import { computed, ref } from "vue";
import {
  BookOpenIcon,
  ChevronRightIcon,
  LayoutDashboardIcon,
  ListChecksIcon,
  PlusIcon,
  SettingsIcon,
  StarIcon,
} from "@lucide/vue";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import { cardsByStatus, STATUS_LABEL, STATUSES, type StudyStatus } from "../study-data";
import StatusDot from "../StatusDot.vue";

const INITIAL_SUBJECTS = ["운영체제", "선형대수", "알고리즘"];

const active = ref("전체 보드");
const extraTodo = ref(0);
const majorOpen = ref(true);
const subjects = ref([...INITIAL_SUBJECTS]);
const starred = ref(false);

const counts = computed<Record<StudyStatus, number>>(() => ({
  todo: cardsByStatus("todo").length + extraTodo.value,
  doing: cardsByStatus("doing").length,
  done: cardsByStatus("done").length,
}));

function addSubject() {
  subjects.value.push(`새 과목 ${subjects.value.length - INITIAL_SUBJECTS.length + 1}`);
  majorOpen.value = true;
}
</script>

<template>
  <ShowcaseSection
    id="sidebar"
    title="Sidebar"
    description="앱 사이드바. 이 페이지는 이미 실제 사이드바 안에 있으므로, 여기서는 collapsible='none'으로 상자 안에 그린 축소 예시입니다. 메뉴를 누르면 선택이 바뀌고, '전공'은 Collapsible로 접고 펼칩니다."
    class="p-0"
  >
    <div class="h-120 overflow-hidden rounded-lg">
      <SidebarProvider class="h-full min-h-0">
        <Sidebar collapsible="none" class="h-full border-r max-sm:w-full max-sm:border-r-0">
          <SidebarHeader>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" @click="active = '전체 보드'">
                  <div class="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <BookOpenIcon />
                  </div>
                  <div class="grid flex-1 text-left leading-tight">
                    <span class="truncate font-semibold">StudyBoard</span>
                    <span class="truncate text-xs text-muted-foreground">2학기 학습 계획</span>
                  </div>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            <SidebarInput placeholder="카드 검색" aria-label="카드 검색" />
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>보드</SidebarGroupLabel>
              <!-- SidebarGroupAction은 기본 태그가 div라서 as="button"을 꼭 지정한다 -->
              <SidebarGroupAction as="button" type="button" title="할 일 카드 추가" @click="extraTodo++">
                <PlusIcon />
                <span class="sr-only">할 일 카드 추가</span>
              </SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton :is-active="active === '전체 보드'" @click="active = '전체 보드'">
                      <LayoutDashboardIcon />
                      <span>전체 보드</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem v-for="status in STATUSES" :key="status">
                    <SidebarMenuButton
                      :is-active="active === STATUS_LABEL[status]"
                      @click="active = STATUS_LABEL[status]"
                    >
                      <StatusDot :status="status" class="mx-1" />
                      <span>{{ STATUS_LABEL[status] }}</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge :data-testid="`count-${status}`">{{ counts[status] }}</SidebarMenuBadge>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>과목</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <Collapsible v-model:open="majorOpen" as-child>
                    <SidebarMenuItem>
                      <CollapsibleTrigger as-child>
                        <SidebarMenuButton>
                          <ListChecksIcon />
                          <span>전공</span>
                          <ChevronRightIcon
                            class="ml-auto transition-transform duration-200 group-data-[state=open]/menu-item:rotate-90"
                          />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          <SidebarMenuSubItem v-for="(subject, index) in subjects" :key="subject">
                            <SidebarMenuSubButton
                              href="#sidebar"
                              :size="index === 2 ? 'sm' : 'md'"
                              :is-active="active === subject"
                              @click.prevent="active = subject"
                            >
                              <span>{{ subject }}</span>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </SidebarMenuItem>
                  </Collapsible>
                  <SidebarMenuItem>
                    <SidebarMenuButton :is-active="active === '교양'" @click="active = '교양'">
                      <BookOpenIcon />
                      <span>교양</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction
                      show-on-hover
                      :aria-label="starred ? '교양 즐겨찾기 해제' : '교양 즐겨찾기'"
                      :aria-pressed="starred"
                      @click="starred = !starred"
                    >
                      <StarIcon :class="{ 'fill-current': starred }" />
                    </SidebarMenuAction>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton size="sm" variant="outline" @click="addSubject">
                      <PlusIcon />
                      <span>과목 추가 (outline · sm)</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarGroup>
              <SidebarGroupLabel>불러오는 중</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuSkeleton show-icon />
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuSkeleton />
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg" :is-active="active === '설정'" @click="active = '설정'">
                  <Avatar>
                    <AvatarFallback>김</AvatarFallback>
                  </Avatar>
                  <div class="grid flex-1 text-left leading-tight">
                    <span class="truncate font-medium">김민지</span>
                    <span class="truncate text-xs text-muted-foreground">minji@studyboard.app</span>
                  </div>
                  <SettingsIcon class="ml-auto" />
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>
        <div class="hidden min-w-0 flex-1 flex-col gap-3 p-6 sm:flex">
          <p class="text-sm font-medium" data-testid="sidebar-active">{{ active }}</p>
          <div class="flex flex-wrap gap-2">
            <Badge v-for="status in STATUSES" :key="status" variant="outline">
              <StatusDot :status="status" />
              {{ STATUS_LABEL[status] }} <span class="tabular-nums">{{ counts[status] }}</span>
            </Badge>
          </div>
          <p class="text-sm text-muted-foreground">
            왼쪽 사이드바는 SidebarProvider + Sidebar collapsible="none"으로 이 상자 안에만 그려집니다.
          </p>
        </div>
      </SidebarProvider>
    </div>
  </ShowcaseSection>
</template>
