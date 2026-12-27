<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

defineProps<{ items: { id: string; text: string; time: string }[] }>();
</script>

<template>
  <Card class="shadow-none ring-border">
    <CardHeader>
      <CardTitle class="text-lg leading-7">최근 활동</CardTitle>
      <CardDescription>카드를 추가하거나 완료한 기록</CardDescription>
    </CardHeader>
    <CardContent>
      <ol class="relative space-y-1 border-l pl-4">
        <li v-for="item in items" :key="item.id" class="group/item relative rounded-md hover-row px-2 py-1.5">
          <!-- 타임라인 점: 호버하면 포인트 색으로 -->
          <span
            aria-hidden="true"
            class="absolute top-3 -left-4.75 size-2 rounded-full bg-border ring-4 ring-card transition-colors group-hover/item:bg-primary"
          />
          <p class="text-sm leading-5.5">{{ item.text }}</p>
          <p class="text-xs text-muted-foreground">{{ item.time }}</p>
        </li>
      </ol>
    </CardContent>
  </Card>
</template>
