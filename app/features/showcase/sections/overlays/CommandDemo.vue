<script setup lang="ts">
import { SearchIcon } from "@lucide/vue";
import { onBeforeUnmount, onMounted, ref } from "vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import { Command, CommandDialog, CommandInput, CommandList } from "@/components/ui/command";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import DemoRow from "@/features/showcase/DemoRow.vue";

import PaletteItems from "./PaletteItems.vue";

// 닫을 때 포커스는 reka-ui가 열기 직전에 포커스돼 있던 요소로 돌려준다. (단축키로 열어도 동일)
const open = ref(false);

function onShortcut(event: KeyboardEvent) {
  if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
  // 이미 열린 다른 dialog/sheet/drawer 위에 팔레트를 겹쳐 띄우지 않는다.
  if (
    !open.value &&
    document.querySelector('[role="dialog"][data-state="open"], [role="alertdialog"][data-state="open"]')
  ) {
    return;
  }
  event.preventDefault();
  open.value = !open.value;
}

onMounted(() => document.addEventListener("keydown", onShortcut));
onBeforeUnmount(() => document.removeEventListener("keydown", onShortcut));

function runFromDialog(message: string) {
  open.value = false;
  toast(message);
}
</script>

<template>
  <DemoRow label="인라인 팔레트 (검색어로 카드와 명령을 걸러요)">
    <Command class="max-w-md border">
      <CommandInput :auto-focus="false" placeholder="카드나 명령 검색..." />
      <CommandList>
        <PaletteItems @run="(message) => toast(message)" />
      </CommandList>
    </Command>
  </DemoRow>
  <DemoRow label="CommandDialog (⌘K / Ctrl+K로도 열 수 있어요)">
    <Button variant="outline" size="lg" @click="open = true">
      <SearchIcon />
      명령 팔레트 열기
      <KbdGroup class="ml-2">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </Button>
    <!-- CommandDialog가 Command까지 감싸고 있어 안에 다시 넣지 않는다. -->
    <CommandDialog v-model:open="open" title="명령 팔레트" description="카드를 찾거나 명령을 실행하세요.">
      <CommandInput placeholder="카드나 명령 검색..." />
      <CommandList>
        <PaletteItems @run="runFromDialog" />
      </CommandList>
    </CommandDialog>
  </DemoRow>
</template>
