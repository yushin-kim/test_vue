<script setup lang="ts">
import { ListFilterIcon } from "@lucide/vue";
import { ref } from "vue";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const showDesc = ref(true);
const showTags = ref(true);
const showDue = ref(false);
const sort = ref("due");
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger as-child>
      <Button variant="outline" size="lg">
        <ListFilterIcon />
        보기 옵션
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="w-52">
      <DropdownMenuLabel>카드에 표시</DropdownMenuLabel>
      <DropdownMenuGroup>
        <DropdownMenuCheckboxItem v-model="showDesc">설명</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem v-model="showTags">태그</DropdownMenuCheckboxItem>
        <DropdownMenuCheckboxItem v-model="showDue">마감일</DropdownMenuCheckboxItem>
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuLabel>정렬</DropdownMenuLabel>
      <DropdownMenuRadioGroup v-model="sort">
        <DropdownMenuRadioItem value="due">마감일 빠른 순</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="updated">최근 수정 순</DropdownMenuRadioItem>
        <DropdownMenuRadioItem value="title">제목 순</DropdownMenuRadioItem>
      </DropdownMenuRadioGroup>
    </DropdownMenuContent>
  </DropdownMenu>
</template>
