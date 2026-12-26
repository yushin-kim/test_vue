<script setup lang="ts">
import { TabsContent } from "@/components/ui/tabs";

import { cardsByStatus, STATUSES } from "../study-data";
</script>

<template>
  <TabsContent v-for="status in STATUSES" :key="status" :value="status" class="rounded-lg border p-3">
    <ul class="space-y-1">
      <li v-for="card in cardsByStatus(status)" :key="card.id" class="flex justify-between gap-4">
        <span>{{ card.title }}</span>
        <span class="text-muted-foreground">{{ card.due }}</span>
      </li>
    </ul>
  </TabsContent>
</template>
