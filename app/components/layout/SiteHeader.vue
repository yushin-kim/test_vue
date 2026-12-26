<script setup lang="ts">
import { Search } from "@lucide/vue";

import { titleForPath } from "@/components/layout/nav";
import ThemeToggle from "@/components/layout/ThemeToggle.vue";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import AddCardDialog from "@/features/cards/AddCardDialog.vue";

const route = useRoute();
const title = computed(() => titleForPath(route.path.replace(/(.)\/$/, "$1")));
</script>

<!-- 상단 헤더 56px: 왼쪽 메뉴·제목, 가운데 검색, 오른쪽 "카드 추가"와 테마 (DESIGN.md Layout) -->
<template>
  <header class="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4 lg:px-6">
    <SidebarTrigger class="-ml-1" />
    <Separator orientation="vertical" class="mx-1 data-vertical:h-4 data-vertical:self-center" />
    <h1 class="truncate text-sm font-semibold">{{ title }}</h1>

    <div class="mx-auto hidden w-full max-w-sm md:block">
      <InputGroup>
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput type="search" placeholder="카드 검색" aria-label="카드 검색" />
        <InputGroupAddon align="inline-end">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </InputGroup>
    </div>

    <div class="ml-auto flex items-center gap-2 md:ml-0">
      <ThemeToggle />
      <AddCardDialog />
    </div>
  </header>
</template>
