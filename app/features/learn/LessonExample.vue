<script setup lang="ts">
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

import RichText from "./RichText.vue";

/** 예제 하나를 담는 카드 */
defineProps<{ title: string; description?: string }>();
</script>

<template>
  <Card class="shadow-none ring-border">
    <CardHeader>
      <CardTitle class="text-lg leading-7">{{ title }}</CardTitle>
      <CardDescription v-if="description"><RichText :text="description" /></CardDescription>
    </CardHeader>
    <CardContent class="min-w-0"><slot /></CardContent>
  </Card>
</template>
