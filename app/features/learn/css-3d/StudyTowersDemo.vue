<script setup lang="ts">
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";

import StudyTower from "./StudyTower.vue";
import TowerFace from "./TowerFace.vue";

const week = [
  { day: "월", minutes: 40 },
  { day: "화", minutes: 75 },
  { day: "수", minutes: 30 },
  { day: "목", minutes: 90 },
  { day: "금", minutes: 55 },
  { day: "토", minutes: 120 },
  { day: "일", minutes: 65 },
];
const best = week.reduce((a, b) => (b.minutes > a.minutes ? b : a));
const description = `요일별 학습 시간. ${week.map((d) => `${d.day} ${d.minutes}분`).join(", ")}`;

const GAP = 44; // 기둥 사이 거리(px)
const towerX = (index: number) => (index - 3) * GAP;

const normalize = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180; // -180 ~ 180으로 맞추기
const clampTilt = (deg: number) => Math.min(80, Math.max(5, deg));

const turn = ref(-30); // 좌우로 돌린 각도
const tilt = ref(25); // 위에서 내려다보는 각도
const spinning = ref(false);

// 끌기를 시작한 위치. 화면에 보여 줄 값이 아니므로 ref가 아닌 보통 변수로 둔다
let drag: { x: number; y: number; turn: number; tilt: number } | null = null;

function startDrag(e: PointerEvent) {
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); // 밖으로 나가도 계속 따라오게
  drag = { x: e.clientX, y: e.clientY, turn: turn.value, tilt: tilt.value };
}
function moveDrag(e: PointerEvent) {
  if (!drag) return;
  turn.value = normalize(drag.turn + (e.clientX - drag.x) * 0.5);
  tilt.value = clampTilt(drag.tilt + (e.clientY - drag.y) * 0.3);
}
function endDrag() {
  drag = null;
}

// 자동 회전: 화면을 그릴 때마다(requestAnimationFrame) 지난 시간만큼 돌린다
watch(spinning, (on, _, onCleanup) => {
  if (!on) return;
  let last = performance.now();
  let frame = requestAnimationFrame(function step(now) {
    const elapsed = now - last;
    last = now;
    if (!drag) turn.value = normalize(turn.value + elapsed * 0.03); // 1초에 30도
    frame = requestAnimationFrame(step);
  });
  onCleanup(() => cancelAnimationFrame(frame)); // 스위치를 끄거나 페이지를 떠나면 멈춘다
});
</script>

<template>
  <div class="space-y-4">
    <!-- 3D 그림은 스크린 리더가 읽을 수 없으므로, 전체를 그림 하나로 보고 내용을 글로 설명한다 -->
    <div
      role="img"
      :aria-label="description"
      class="relative h-80 cursor-grab touch-pan-y overflow-hidden rounded-lg border select-none active:cursor-grabbing sm:h-96"
      @pointerdown="startDrag"
      @pointermove="moveDrag"
      @pointerup="endDrag"
      @pointercancel="endDrag"
    >
      <div class="absolute inset-0 scale-75 sm:scale-100">
        <!-- perspective: 보는 사람과 화면 사이의 거리. 자식에게 원근감을 준다 -->
        <div class="absolute inset-0 perspective-distant">
          <!-- transform-3d: 자식을 납작하게 누르지 않고 같은 3D 공간에 둔다 -->
          <div
            class="absolute top-3/5 left-1/2 transform-3d"
            :style="{ transform: `rotateX(${-tilt}deg) rotateY(${turn}deg)` }"
          >
            <TowerFace
              :width="GAP * 7 + 24"
              :height="130"
              transform="rotateX(90deg)"
              class="rounded-lg border bg-muted"
            />
            <div v-for="(d, i) in week" :key="d.day" class="transform-3d">
              <StudyTower :x="towerX(i)" :height="d.minutes" :highlight="d === best" />
              <!-- 바닥에 눕힌 글자. 바닥과 겹쳐 깜빡이지 않게 1px 띄운다 -->
              <TowerFace
                :width="GAP"
                :height="20"
                :transform="`translate3d(${towerX(i)}px, -1px, 40px) rotateX(90deg)`"
                class="text-xs font-medium"
              >
                {{ d.day }}
              </TowerFace>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 끌기를 못 하는 사람도 키보드로 똑같이 돌려 볼 수 있어야 한다 -->
    <div class="grid gap-4 sm:grid-cols-3 sm:items-end">
      <div class="space-y-3">
        <Label id="turn-label">좌우로 돌리기 {{ Math.round(turn) }}°</Label>
        <Slider
          aria-labelledby="turn-label"
          :min="-180"
          :max="180"
          :step="5"
          :model-value="[turn]"
          @update:model-value="(values) => values && (turn = values[0]!)"
        />
      </div>
      <div class="space-y-3">
        <Label id="tilt-label">내려다보기 {{ Math.round(tilt) }}°</Label>
        <Slider
          aria-labelledby="tilt-label"
          :min="5"
          :max="80"
          :step="5"
          :model-value="[tilt]"
          @update:model-value="(values) => values && (tilt = values[0]!)"
        />
      </div>
      <div class="flex h-9 items-center gap-2">
        <Switch id="spin" v-model="spinning" />
        <Label for="spin">자동으로 돌리기</Label>
      </div>
    </div>
    <p class="text-sm text-muted-foreground">
      가장 많이 공부한 날은 색이 다른 기둥이에요: {{ best.day }}요일 {{ best.minutes }}분
    </p>
  </div>
</template>
