<script setup lang="ts">
import { ArrowRightIcon } from "@lucide/vue";
import { toast } from "vue-sonner";

import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import DemoRow from "@/features/showcase/DemoRow.vue";

import CardDetailBody from "./CardDetailBody.vue";
</script>

<template>
  <DemoRow label="모바일 카드 상세 (아래에서 올라옴, 끌어내려 닫기)">
    <Drawer>
      <DrawerTrigger as-child>
        <Button variant="outline" size="lg">카드 상세 열기</Button>
      </DrawerTrigger>
      <DrawerContent>
        <div class="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>DP 문제 5개 풀기</DrawerTitle>
            <DrawerDescription>할 일 칸 · 3일 전에 만듦</DrawerDescription>
          </DrawerHeader>
          <CardDetailBody />
          <DrawerFooter>
            <Button size="lg" @click="toast.success('진행 중 칸으로 옮겼어요.')">
              진행 중으로 옮기기
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            <DrawerClose as-child>
              <Button variant="outline" size="lg">닫기</Button>
            </DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  </DemoRow>
  <DemoRow label='swipe-direction="right"'>
    <Drawer swipe-direction="right">
      <DrawerTrigger as-child>
        <Button variant="outline" size="lg">오른쪽 드로어 열기</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>DP 문제 5개 풀기</DrawerTitle>
          <DrawerDescription>할 일 칸 · 3일 전에 만듦</DrawerDescription>
        </DrawerHeader>
        <CardDetailBody />
        <DrawerFooter>
          <DrawerClose as-child>
            <Button variant="outline" size="lg">닫기</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  </DemoRow>
</template>
