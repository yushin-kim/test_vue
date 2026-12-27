<script lang="ts">
import type { LucideIcon } from "@lucide/vue";

export type Stat = {
  label: string;
  /** 계산할 수 없으면 "-" */
  value: number | string;
  unit: string;
  icon: LucideIcon;
  /** 지난주 대비 증감. 없으면 표시하지 않는다. */
  delta?: number;
  hint: string;
  tone?: "default" | "warning";
};
</script>

<script setup lang="ts">
import { TrendingDown, TrendingUp } from "@lucide/vue";

import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

defineProps<{ stats: Stat[] }>();
</script>

<template>
  <div class="grid grid-cols-2 gap-4 xl:grid-cols-4">
    <Card v-for="stat in stats" :key="stat.label" class="group/stat hover-card shadow-none ring-border">
      <CardHeader>
        <CardDescription>{{ stat.label }}</CardDescription>
        <CardTitle class="text-2xl leading-8 font-bold tabular-nums">
          {{ stat.value }}<span class="ml-1 text-sm font-medium text-muted-foreground">{{ stat.unit }}</span>
        </CardTitle>
        <CardAction>
          <component
            :is="stat.icon"
            aria-hidden="true"
            :class="
              cn(
                'size-5 text-muted-foreground transition-colors group-hover/stat:text-primary',
                stat.tone === 'warning' && 'text-due-soon group-hover/stat:text-due-soon',
              )
            "
          />
        </CardAction>
      </CardHeader>
      <CardFooter class="gap-1.5 text-xs text-muted-foreground">
        <span
          v-if="stat.delta !== undefined"
          :class="
            cn(
              'inline-flex items-center gap-0.5 font-medium tabular-nums',
              stat.delta >= 0 ? 'text-status-done' : 'text-overdue',
            )
          "
        >
          <component :is="stat.delta >= 0 ? TrendingUp : TrendingDown" class="size-3.5" aria-hidden="true" />
          {{ stat.delta >= 0 ? "+" : "" }}{{ stat.delta }}
        </span>
        <span>{{ stat.hint }}</span>
      </CardFooter>
    </Card>
  </div>
</template>
