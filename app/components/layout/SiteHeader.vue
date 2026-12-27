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
const searchForm = useTemplateRef<HTMLFormElement>("searchForm");
const keyword = ref("");

/** 보드로 옮겨 검색어를 넘긴다. 그다음부터는 보드의 검색칸이 맡으므로 여기는 비운다. */
async function search() {
  const q = keyword.value.trim();
  if (!q) return;
  keyword.value = "";
  await navigateTo({ path: "/board", query: { q } });
}

/** "/"를 누르면 검색창으로. 글자를 입력하는 중이거나 대화상자가 열려 있으면 그냥 둔다. */
function focusSearch(event: KeyboardEvent) {
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey) return;
  const target = event.target as HTMLElement | null;
  if (target?.closest("input, textarea, select, [contenteditable], [role=dialog], [role=alertdialog]")) return;
  const input = searchForm.value?.querySelector("input");
  if (!input?.offsetParent) return; // 좁은 화면에서는 검색창이 숨어 있다
  event.preventDefault();
  input.focus();
}
onMounted(() => window.addEventListener("keydown", focusSearch));
onUnmounted(() => window.removeEventListener("keydown", focusSearch));

const title = computed(() => titleForPath(route.path.replace(/(.)\/$/, "$1")));
</script>

<!-- 상단 헤더 56px: 왼쪽 메뉴·제목, 가운데 검색, 오른쪽 "카드 추가"와 테마 (DESIGN.md Layout) -->
<template>
  <header class="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4 lg:px-6">
    <SidebarTrigger class="-ml-1" />
    <Separator orientation="vertical" class="mx-1 data-vertical:h-4 data-vertical:self-center" />
    <h1 class="truncate text-sm font-semibold">{{ title }}</h1>

    <form ref="searchForm" role="search" class="mx-auto hidden w-full max-w-sm md:block" @submit.prevent="search">
      <InputGroup>
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupInput v-model="keyword" type="search" placeholder="카드 검색" aria-label="카드 검색" />
        <InputGroupAddon align="inline-end">
          <Kbd>/</Kbd>
        </InputGroupAddon>
      </InputGroup>
    </form>

    <div class="ml-auto flex items-center gap-2 md:ml-0">
      <ThemeToggle />
      <AddCardDialog />
    </div>
  </header>
</template>
