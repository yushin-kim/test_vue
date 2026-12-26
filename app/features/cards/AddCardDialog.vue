<script setup lang="ts">
import { Plus } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import AddCardForm from "@/features/cards/AddCardForm.vue";

const open = ref(false);
</script>

<!-- 카드 추가 대화상자. 지금은 화면 연습용이라 저장하지 않고 토스트만 띄운다. -->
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
      <AddCardForm @saved="open = false" />
    </DialogContent>
  </Dialog>
</template>
