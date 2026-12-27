<script setup lang="ts">
import { Monitor, Moon, Sun } from "@lucide/vue";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import ProfileForm from "@/features/settings/ProfileForm.vue";
import { previewCounts, useSettings } from "@/features/settings/useSettings";

useHead({ title: "설정" });

const colorMode = useColorMode();
const { settings, save } = useSettings();

const themes = [
  { value: "light", label: "라이트", icon: Sun },
  { value: "dark", label: "다크", icon: Moon },
  { value: "system", label: "시스템", icon: Monitor },
];

function setPreviewCount(value: unknown) {
  const count = previewCounts.find((n) => String(n) === value);
  if (count) save({ previewCount: count }); // 선택된 버튼을 다시 누르면 빈 값이 온다
}
</script>

<template>
  <div class="mx-auto max-w-2xl space-y-6">
    <div class="space-y-1">
      <h2 class="text-2xl leading-8 font-bold tracking-tight">설정</h2>
      <p class="text-sm text-muted-foreground">설정은 이 브라우저에만 저장됩니다.</p>
    </div>

    <Card id="profile" class="scroll-mt-20 shadow-none ring-border">
      <CardHeader>
        <CardTitle class="text-lg leading-7">프로필</CardTitle>
        <CardDescription>메뉴 아래쪽에 보이는 이름과 소개입니다.</CardDescription>
      </CardHeader>
      <CardContent><ProfileForm /></CardContent>
    </Card>

    <Card class="shadow-none ring-border">
      <CardHeader>
        <CardTitle class="text-lg leading-7">화면</CardTitle>
        <CardDescription>고르면 바로 적용됩니다.</CardDescription>
      </CardHeader>
      <CardContent class="space-y-6">
        <div class="space-y-2">
          <p id="theme-label" class="text-sm font-medium">화면 테마</p>
          <!-- 어떤 테마를 골랐는지는 브라우저만 안다 -->
          <ClientOnly>
            <ToggleGroup
              type="single"
              variant="outline"
              size="lg"
              :model-value="colorMode.preference"
              aria-labelledby="theme-label"
              @update:model-value="(v) => v && (colorMode.preference = String(v))"
            >
              <ToggleGroupItem v-for="t in themes" :key="t.value" :value="t.value">
                <component :is="t.icon" />
                {{ t.label }}
              </ToggleGroupItem>
            </ToggleGroup>
            <template #fallback><Skeleton class="h-9 w-64" /></template>
          </ClientOnly>
        </div>

        <div class="space-y-2">
          <p id="preview-label" class="text-sm font-medium">대시보드 미리보기 카드 수</p>
          <ToggleGroup
            type="single"
            variant="outline"
            size="lg"
            :model-value="String(settings.previewCount)"
            aria-labelledby="preview-label"
            @update:model-value="setPreviewCount"
          >
            <ToggleGroupItem v-for="n in previewCounts" :key="n" :value="String(n)">{{ n }}개</ToggleGroupItem>
          </ToggleGroup>
          <p class="text-sm text-muted-foreground">대시보드의 ‘보드 미리보기’에서 칸마다 보여 줄 카드 수입니다.</p>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
