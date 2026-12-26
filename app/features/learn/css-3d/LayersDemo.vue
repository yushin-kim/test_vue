<script setup lang="ts">
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

/** 예제 2. translateZ로 겹쳐 있던 층을 떼어 놓기 */
const layers = [
  { file: "app/app.vue", desc: "글꼴, 테마" },
  { file: "app/layouts/default.vue", desc: "사이드바, 헤더" },
  { file: "pages/learn/css-3d.vue", desc: "이 페이지의 글" },
  { file: "css-3d/LayersDemo.vue", desc: "움직이는 예제" },
];

const gap = ref(50);
</script>

<template>
  <div class="space-y-4">
    <div class="relative h-80 overflow-hidden rounded-lg border sm:h-96">
      <div class="absolute inset-0 scale-75 perspective-distant sm:scale-100">
        <div class="absolute top-1/2 left-1/2 transform-3d" style="transform: rotateX(55deg) rotateZ(-35deg)">
          <!-- z는 화면 앞쪽으로 나오는 방향. 가운데를 기준으로 위아래로 벌린다 -->
          <div
            v-for="(layer, i) in layers"
            :key="layer.file"
            :class="
              cn(
                'absolute -top-20 -left-28 flex h-40 w-56 flex-col justify-end rounded-lg border bg-card p-3 text-card-foreground opacity-90',
                i === layers.length - 1 && 'border-primary',
              )
            "
            :style="{ transform: `translateZ(${(i - 1.5) * gap}px)` }"
          >
            <p class="truncate font-mono text-xs font-medium">{{ layer.file }}</p>
            <p class="text-xs text-muted-foreground">{{ layer.desc }}</p>
          </div>
        </div>
      </div>
    </div>
    <div class="max-w-sm space-y-3">
      <Label id="gap-label">층 사이 벌리기 {{ gap }}px</Label>
      <Slider
        aria-labelledby="gap-label"
        :min="0"
        :max="70"
        :step="5"
        :model-value="[gap]"
        @update:model-value="(values) => values && (gap = values[0]!)"
      />
    </div>
  </div>
</template>
