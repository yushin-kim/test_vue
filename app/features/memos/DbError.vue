<script setup lang="ts">
import { DatabaseZap } from "@lucide/vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { apiErrorMessage } from "@/lib/api-error";

/** DB 연결·쿼리 실패 시 보여 줄 안내 (학습용이라 원인 메시지도 함께 보여 준다) */
withDefaults(defineProps<{ error: unknown; subject?: string }>(), { subject: "메모를" });
</script>

<template>
  <Alert variant="destructive">
    <DatabaseZap />
    <AlertTitle>DB에서 {{ subject }} 읽지 못했어요</AlertTitle>
    <AlertDescription>
      <p>
        PostgreSQL 서비스가 켜져 있는지, <code>.env</code>의 DATABASE_URL이 맞는지 확인해 주세요. 테이블이 없다면
        test-react 폴더에서 <code>npm run db:migrate</code>를 실행해 만들어 주세요.
      </p>
      <p class="font-mono text-xs break-all">{{ apiErrorMessage(error, String(error)) }}</p>
    </AlertDescription>
  </Alert>
</template>
