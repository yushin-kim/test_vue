<script setup lang="ts">
import { ref } from "vue";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import DemoRow from "@/features/showcase/DemoRow.vue";
import ShowcaseSection from "@/features/showcase/ShowcaseSection.vue";

import SlideBox from "./SlideBox.vue";

const SLIDES = ["선형대수", "React 19", "토익 LC", "운영체제", "알고리즘"];

const current = ref(1);

// 이벤트 구독은 Carousel이 사라질 때 embla가 destroy되면서 함께 정리된다.
function onInitApi(api: CarouselApi) {
  if (!api) return;
  const onSelect = () => {
    current.value = api.selectedScrollSnap() + 1;
  };
  api.on("select", onSelect);
  api.on("reInit", onSelect);
}
</script>

<template>
  <ShowcaseSection
    id="carousel"
    title="Carousel"
    description="Embla 기반 슬라이드. 좌우(세로형은 상하) 화살표 키로도 넘길 수 있고, init-api 이벤트로 받은 API로 현재 위치를 읽을 수 있습니다."
  >
    <DemoRow label="기본 (한 장씩) + init-api로 위치 표시" class="block px-12">
      <Carousel class="mx-auto w-full max-w-sm" @init-api="onInitApi">
        <CarouselContent>
          <CarouselItem v-for="(label, index) in SLIDES" :key="label">
            <SlideBox :index="index" :label="label" />
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      <p class="pt-2 text-center text-xs text-muted-foreground tabular-nums">{{ current }} / {{ SLIDES.length }}</p>
    </DemoRow>

    <DemoRow label="여러 장 보기 (basis-1/2 · md:basis-1/3, loop)" class="block px-12">
      <Carousel :opts="{ align: 'start', loop: true }" class="w-full">
        <CarouselContent>
          <CarouselItem v-for="(label, index) in SLIDES" :key="label" class="basis-1/2 md:basis-1/3">
            <SlideBox :index="index" :label="label" />
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </DemoRow>

    <DemoRow label='orientation="vertical"' class="block py-12">
      <Carousel orientation="vertical" :opts="{ align: 'start' }" class="mx-auto w-full max-w-xs">
        <CarouselContent class="h-52">
          <CarouselItem v-for="(label, index) in SLIDES" :key="label" class="basis-1/2">
            <SlideBox :index="index" :label="label" class="aspect-auto h-full" />
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </DemoRow>
  </ShowcaseSection>
</template>
