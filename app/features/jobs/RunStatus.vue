<script setup lang="ts">
import { CircleAlert, CircleCheck } from "@lucide/vue";

import type { JobRunJson } from "#shared/jobs/types";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";

/** 실행 상태 배지. 색만으로 구분하지 않도록 아이콘과 글자를 함께 쓴다. */
defineProps<{ status: JobRunJson["status"] }>();
</script>

<template>
  <Badge v-if="status === 'running'" variant="outline" class="text-status-doing">
    <Spinner aria-hidden="true" />
    실행 중
  </Badge>
  <Badge v-else-if="status === 'failed'" variant="outline" class="text-destructive">
    <CircleAlert />
    실패
  </Badge>
  <Badge v-else variant="outline" class="text-status-done">
    <CircleCheck />
    성공
  </Badge>
</template>
