<script setup lang="ts">
import { TabsTrigger } from "@/components/ui/tabs";

import { STATUS_LABEL, STATUSES } from "../study-data";
import StatusDot from "../StatusDot.vue";
</script>

<template>
  <TabsTrigger v-for="status in STATUSES" :key="status" :value="status">
    <StatusDot :status="status" />
    {{ STATUS_LABEL[status] }}
  </TabsTrigger>
</template>
