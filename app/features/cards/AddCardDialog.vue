<script setup lang="ts">
import { Plus } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import CardForm from "@/features/cards/CardForm.vue";

const open = ref(false);
</script>

<!-- 카드 추가 대화상자. 저장하면 지금 보고 있는 화면의 카드도 새로 읽힌다. -->
<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <Button size="lg">
        <Plus data-icon="inline-start" />
        카드 추가
      </Button>
    </DialogTrigger>
    <DialogContent class="sm:max-w-md">
      <!-- DialogContent는 닫히면 사라지므로, 폼 상태(오류·입력값)도 다시 열 때마다 초기화된다. -->
      <CardForm @saved="open = false" />
    </DialogContent>
  </Dialog>
</template>
