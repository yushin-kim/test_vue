<script setup lang="ts">
import { ArrowRight, CheckCircle2 } from "@lucide/vue";

import { Card } from "@/components/ui/card";
import type { StudyCard } from "@/features/cards/types";
import { cardTransitionName } from "@/features/cards/useCards";

import DueLabel from "./DueLabel.vue";
import TagList from "./TagList.vue";

defineProps<{ card: StudyCard; today: string }>();
</script>

<template>
  <Card size="sm" class="relative gap-2 hover-card px-3 shadow-none ring-border">
    <div class="flex items-start gap-1">
      <!-- after:inset-0: 카드 전체를 누를 수 있게 넓힌다. draggable=false: 링크 주소가 아니라 카드가 끌리게 한다. -->
      <NuxtLink
        :to="`/cards/${card.id}`"
        draggable="false"
        :style="{ viewTransitionName: cardTransitionName(card.id) }"
        class="line-clamp-2 min-w-0 flex-1 text-sm leading-5 font-semibold wrap-anywhere transition-colors outline-none group-hover/card:text-accent-foreground after:absolute after:inset-0 after:rounded-xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"
      >
        {{ card.title }}
      </NuxtLink>
      <!-- 보드에서는 화살표 대신 메뉴 버튼이 들어간다 -->
      <slot name="action">
        <ArrowRight
          class="mt-0.5 size-4 shrink-0 text-muted-foreground transition group-hover/card:translate-x-0.5 group-hover/card:text-primary"
          aria-hidden="true"
        />
      </slot>
    </div>
    <TagList v-if="card.tags.length > 0" :tags="card.tags" />
    <span v-if="card.status === 'done'" class="inline-flex items-center gap-1 text-xs text-status-done">
      <CheckCircle2 class="size-3.5" aria-hidden="true" />
      완료
    </span>
    <DueLabel v-else :due-date="card.dueDate" :today="today" />
  </Card>
</template>
