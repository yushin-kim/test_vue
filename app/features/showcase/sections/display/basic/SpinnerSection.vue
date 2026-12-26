<script setup lang="ts">
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";
</script>

<template>
  <ShowcaseSection
    id="spinner"
    title="Spinner"
    description="짧은 대기 표시. DESIGN.md 규칙상 스피너는 주로 버튼 안에서만 씁니다."
  >
    <DemoRow label="size">
      <Spinner class="size-3" />
      <Spinner />
      <Spinner class="size-6" />
      <Spinner class="size-8 text-muted-foreground" />
    </DemoRow>
    <DemoRow label="버튼 안 (저장 중 비활성)">
      <Button disabled>
        <Spinner data-icon="inline-start" />
        저장 중...
      </Button>
      <Button variant="outline" disabled>
        <Spinner data-icon="inline-start" />
        불러오는 중...
      </Button>
      <Button variant="secondary" size="sm" disabled>
        <Spinner data-icon="inline-start" />
        동기화 중
      </Button>
    </DemoRow>
    <DemoRow label="Badge 안">
      <Badge variant="outline">
        <Spinner data-icon="inline-start" />
        업로드 중
      </Badge>
    </DemoRow>
  </ShowcaseSection>
</template>
