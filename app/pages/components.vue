<script setup lang="ts">
import DisplayShowcase from "@/features/showcase/sections/display/DisplayShowcase.vue";
import { displayToc } from "@/features/showcase/sections/display/toc";
import ExtrasShowcase from "@/features/showcase/sections/extras/ExtrasShowcase.vue";
import { extrasToc } from "@/features/showcase/sections/extras/toc";
import FormsShowcase from "@/features/showcase/sections/forms/FormsShowcase.vue";
import { formsToc } from "@/features/showcase/sections/forms/toc";
import OverlaysShowcase from "@/features/showcase/sections/overlays/OverlaysShowcase.vue";
import { overlaysToc } from "@/features/showcase/sections/overlays/toc";

useHead({ title: "컨트롤 예제" });

const groups = [
  {
    id: "group-forms",
    title: "입력·폼",
    description: "버튼, 입력창, 선택 컨트롤처럼 사용자가 값을 넣거나 동작을 실행하는 컴포넌트",
    toc: formsToc,
    showcase: FormsShowcase,
  },
  {
    id: "group-display",
    title: "표시·레이아웃",
    description: "데이터를 보여 주거나 화면을 나누는 컴포넌트",
    toc: displayToc,
    showcase: DisplayShowcase,
  },
  {
    id: "group-overlays",
    title: "오버레이·메뉴",
    description: "화면 위에 겹쳐 뜨는 대화상자, 패널, 메뉴, 알림",
    toc: overlaysToc,
    showcase: OverlaysShowcase,
  },
  {
    id: "group-extras",
    title: "신규·기타",
    description: "최근 shadcn에 추가된 대화형·AI 화면용 컴포넌트",
    toc: extrasToc,
    showcase: ExtrasShowcase,
  },
];
const total = groups.reduce((sum, g) => sum + g.toc.length, 0);
</script>

<template>
  <div class="flex gap-10">
    <div class="min-w-0 flex-1 space-y-12">
      <header class="space-y-3">
        <h2 class="text-2xl leading-8 font-bold tracking-tight">컨트롤 예제</h2>
        <p class="max-w-2xl text-sm text-muted-foreground">
          이 프로젝트에 설치된 shadcn-vue 컴포넌트 {{ total }}개를 DESIGN.md 토큰으로 렌더링한 모음입니다. 각 섹션 제목
          옆의 이름이 <code class="font-mono text-xs">app/components/ui/</code> 아래 폴더 이름이고, 예제 코드는
          <code class="font-mono text-xs">app/features/showcase/sections/</code>에 있습니다.
        </p>
        <nav aria-label="분류" class="flex flex-wrap gap-2 xl:hidden">
          <a
            v-for="g in groups"
            :key="g.id"
            :href="`#${g.id}`"
            class="rounded-full border hover-accent px-3 py-1 text-xs font-medium"
          >
            {{ g.title }} <span class="text-muted-foreground tabular-nums">{{ g.toc.length }}</span>
          </a>
        </nav>
      </header>

      <section
        v-for="g in groups"
        :id="g.id"
        :key="g.id"
        :aria-labelledby="`${g.id}-title`"
        class="scroll-mt-20 space-y-8"
      >
        <div class="space-y-1 border-b pb-3">
          <h2 :id="`${g.id}-title`" class="text-xl leading-7 font-bold">{{ g.title }}</h2>
          <p class="text-sm text-muted-foreground">{{ g.description }}</p>
        </div>
        <component :is="g.showcase" />
      </section>
    </div>

    <aside class="hidden w-52 shrink-0 xl:block">
      <nav
        aria-label="컴포넌트 목차"
        class="sticky top-20 max-h-[calc(100svh-6rem)] space-y-5 overflow-y-auto pb-6 text-sm"
      >
        <div v-for="g in groups" :key="g.id" class="space-y-1.5">
          <a :href="`#${g.id}`" class="block text-xs font-semibold hover-text text-muted-foreground">{{ g.title }}</a>
          <ul class="space-y-1 border-l">
            <li v-for="item in g.toc" :key="item.id">
              <a
                :href="`#${item.id}`"
                class="-ml-px block border-l border-transparent py-0.5 pl-3 hover-text text-muted-foreground hover:border-foreground"
              >
                {{ item.title }}
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </aside>
  </div>
</template>
