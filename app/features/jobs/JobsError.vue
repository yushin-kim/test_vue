<script setup lang="ts">
import { TriangleAlert } from "@lucide/vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

defineProps<{ message: string }>();
</script>

<template>
  <Alert variant="destructive">
    <TriangleAlert />
    <AlertTitle>작업 상태를 불러오지 못했어요</AlertTitle>
    <AlertDescription>{{ message }} 연결되면 자동으로 다시 보여 드려요.</AlertDescription>
  </Alert>
</template>
