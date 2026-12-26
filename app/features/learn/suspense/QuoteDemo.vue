<script setup lang="ts">
import { TriangleAlert } from "@lucide/vue";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import QuoteCard from "./QuoteCard.vue";

const request = ref<{ id: number; ok: boolean } | null>(null);

function load(ok: boolean) {
  request.value = { id: (request.value?.id ?? 0) + 1, ok };
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex flex-wrap gap-2">
      <Button variant="outline" size="lg" @click="load(true)">불러오기</Button>
      <Button variant="ghost" size="lg" @click="load(false)">실패하는 요청 보내기</Button>
    </div>
    <!--
      NuxtErrorBoundary: 안쪽에서 난 오류를 잡아 이 부분만 바꿔 보여 준다. 페이지의 나머지는 그대로 동작한다.
      key가 바뀌면 새 요청으로 보고 처음부터 다시 그린다 → 이전 오류도 함께 사라진다.
    -->
    <NuxtErrorBoundary v-if="request" :key="request.id">
      <Suspense>
        <QuoteCard :ok="request.ok" />
        <template #fallback>
          <div role="status" aria-label="불러오는 중" class="space-y-2 rounded-lg border p-4">
            <Skeleton class="h-5 w-full" />
            <Skeleton class="h-4 w-20" />
          </div>
        </template>
      </Suspense>
      <template #error="{ error }">
        <Alert variant="destructive">
          <TriangleAlert />
          <AlertTitle>명언을 불러오지 못했어요</AlertTitle>
          <AlertDescription>
            <p>{{ error?.message ?? "알 수 없는 오류예요." }}</p>
            <Button variant="outline" size="lg" class="mt-2" @click="load(true)">다시 시도</Button>
          </AlertDescription>
        </Alert>
      </template>
    </NuxtErrorBoundary>
    <p v-else class="rounded-lg border border-dashed py-6 text-center text-sm text-muted-foreground">
      버튼을 눌러 명언을 불러와 보세요.
    </p>
  </div>
</template>
