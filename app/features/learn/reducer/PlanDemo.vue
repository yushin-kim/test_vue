<script setup lang="ts">
import { Minus, Plus, RotateCcw, Trash2 } from "@lucide/vue";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { initialPlan, MAX_MINUTES, MIN_MINUTES, planReducer, type PlanAction } from "./plan-reducer";

// 규칙(planReducer)이 늘 새 객체를 돌려주므로, 통째로 바뀌는 것만 지켜보는 shallowRef면 충분하다
const plan = shallowRef(initialPlan);
const title = ref("");
const lastAction = ref<PlanAction | null>(null);

const total = computed(() => plan.value.items.reduce((sum, item) => sum + item.minutes, 0));

/** 상태를 바꾸는 유일한 통로. 화면은 "무슨 일이 일어났는지"만 알린다. */
function dispatch(action: PlanAction) {
  plan.value = planReducer(plan.value, action);
  lastAction.value = action; // 보낸 action을 화면에도 보여 준다 (학습용)
}

function handleAdd() {
  if (!title.value.trim()) return;
  dispatch({ type: "added", title: title.value.trim() });
  title.value = "";
}
</script>

<template>
  <div class="grid gap-6 lg:grid-cols-5">
    <div class="space-y-4 lg:col-span-3">
      <form class="flex gap-2" @submit.prevent="handleAdd">
        <Input v-model="title" placeholder="할 공부" aria-label="할 공부" />
        <Button type="submit" variant="outline" size="lg" :disabled="!title.trim()">
          <Plus />
          추가
        </Button>
      </form>

      <p
        v-if="plan.items.length === 0"
        class="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground"
      >
        계획이 없어요. 위에서 추가해 보세요.
      </p>
      <ul v-else class="divide-y rounded-lg border">
        <li v-for="item in plan.items" :key="item.id" class="flex items-center gap-1 hover-row px-3 py-2">
          <span class="min-w-0 flex-1 truncate text-sm">{{ item.title }}</span>
          <Button
            variant="ghost"
            size="icon-lg"
            :aria-label="`${item.title} 10분 줄이기`"
            :disabled="item.minutes <= MIN_MINUTES"
            @click="dispatch({ type: 'minutesChanged', id: item.id, by: -10 })"
          >
            <Minus />
          </Button>
          <span class="w-12 text-center text-sm tabular-nums">{{ item.minutes }}분</span>
          <Button
            variant="ghost"
            size="icon-lg"
            :aria-label="`${item.title} 10분 늘리기`"
            :disabled="item.minutes >= MAX_MINUTES"
            @click="dispatch({ type: 'minutesChanged', id: item.id, by: 10 })"
          >
            <Plus />
          </Button>
          <Button
            variant="ghost"
            size="icon-lg"
            :aria-label="`${item.title} 삭제`"
            @click="dispatch({ type: 'removed', id: item.id })"
          >
            <Trash2 />
          </Button>
        </li>
      </ul>

      <div class="flex items-center justify-between">
        <p class="text-sm text-muted-foreground tabular-nums">합계 {{ total }}분</p>
        <Button variant="ghost" size="lg" @click="dispatch({ type: 'reset' })">
          <RotateCcw />
          처음으로
        </Button>
      </div>
    </div>

    <div class="space-y-3 lg:col-span-2">
      <p class="text-sm font-medium">마지막으로 보낸 action</p>
      <!-- 객체를 {{ }}에 넣으면 Vue가 보기 좋은 JSON으로 바꿔 준다 -->
      <pre class="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{
        lastAction ?? "아직 없어요"
      }}</pre>
      <p class="text-sm font-medium">지금 상태</p>
      <pre class="max-h-64 overflow-auto rounded-lg bg-muted p-3 font-mono text-xs leading-5">{{ plan }}</pre>
    </div>
  </div>
</template>
