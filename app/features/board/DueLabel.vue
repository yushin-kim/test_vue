<script setup lang="ts">
import { AlarmClock, CalendarDays, CircleAlert } from "@lucide/vue";

import { dueInfo, formatDate } from "@/features/cards/dates";
import { cn } from "@/lib/utils";

const props = defineProps<{ dueDate: string | null; today: string; withDate?: boolean }>();

const due = computed(() => (props.dueDate ? dueInfo(props.dueDate, props.today) : null));
const icon = { overdue: CircleAlert, soon: AlarmClock, normal: CalendarDays };
</script>

<template>
  <span v-if="!due" class="text-xs text-muted-foreground">마감일 없음</span>
  <span
    v-else
    :class="
      cn(
        'inline-flex items-center gap-1 text-xs tabular-nums',
        due.state === 'overdue' && 'font-medium text-overdue',
        due.state === 'soon' && 'font-medium text-due-soon',
        due.state === 'normal' && 'text-muted-foreground',
      )
    "
  >
    <component :is="icon[due.state]" class="size-3.5" aria-hidden="true" />
    {{ withDate && dueDate ? `${formatDate(dueDate)} · ${due.label}` : due.label }}
  </span>
</template>
