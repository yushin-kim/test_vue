<script setup lang="ts">
import { CheckCircle2 } from "@lucide/vue";

import { Card } from "@/components/ui/card";
import type { StudyCard } from "@/features/cards/types";

import DueLabel from "./DueLabel.vue";
import TagList from "./TagList.vue";

defineProps<{ card: StudyCard; today: string }>();
</script>

<template>
  <Card size="sm" class="gap-2 hover-card px-3 shadow-none ring-border">
    <div class="flex items-start gap-1">
      <p
        class="line-clamp-2 min-w-0 flex-1 text-sm leading-5 font-semibold wrap-anywhere transition-colors group-hover/card:text-accent-foreground"
      >
        {{ card.title }}
      </p>
      <!-- 보드에서는 여기에 메뉴 버튼이 들어간다 -->
      <slot name="action" />
    </div>
    <TagList v-if="card.tags.length > 0" :tags="card.tags" />
    <span v-if="card.status === 'done'" class="inline-flex items-center gap-1 text-xs text-status-done">
      <CheckCircle2 class="size-3.5" aria-hidden="true" />
      완료
    </span>
    <DueLabel v-else :due-date="card.dueDate" :today="today" />
  </Card>
</template>
