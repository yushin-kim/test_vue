<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core";
import {
  SliderRange,
  SliderRoot,
  SliderThumb,
  SliderTrack,
  useForwardPropsEmits,
  type SliderRootEmits,
  type SliderRootProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

import { cn } from "@/lib/utils";

/**
 * 손잡이에 이름을 붙일 수 있는 슬라이더. 모양은 components/ui/slider와 같다.
 * 키보드로 조작하는 것은 손잡이(role="slider")인데 ui/slider는 aria-label을 바깥 요소에만 붙여
 * 스크린 리더가 이름을 읽지 못한다. 그래서 여기서는 이름을 손잡이에 직접 붙인다.
 */
const props = defineProps<
  SliderRootProps & {
    class?: HTMLAttributes["class"];
    ariaLabel?: string;
    ariaLabelledby?: string;
    /** 범위 슬라이더에서 손잡이마다 붙일 이름 (예: ["최소 시간", "최대 시간"]) */
    thumbLabels?: string[];
  }
>();
const emits = defineEmits<SliderRootEmits>();

const delegatedProps = reactiveOmit(props, "class", "ariaLabel", "ariaLabelledby", "thumbLabels");
const forwarded = useForwardPropsEmits(delegatedProps, emits);
</script>

<template>
  <SliderRoot
    v-slot="{ modelValue }"
    data-slot="slider"
    v-bind="forwarded"
    :class="
      cn(
        'relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:min-h-40 data-vertical:w-auto data-vertical:flex-col',
        props.class,
      )
    "
  >
    <SliderTrack
      data-slot="slider-track"
      class="relative grow overflow-hidden rounded-full bg-muted data-horizontal:h-1 data-horizontal:w-full data-vertical:h-full data-vertical:w-1"
    >
      <SliderRange
        data-slot="slider-range"
        class="absolute bg-primary select-none data-horizontal:h-full data-vertical:w-full"
      />
    </SliderTrack>
    <SliderThumb
      v-for="(_, index) in modelValue"
      :key="index"
      data-slot="slider-thumb"
      :aria-label="props.thumbLabels?.[index] ?? props.ariaLabel"
      :aria-labelledby="props.thumbLabels?.[index] ? undefined : props.ariaLabelledby"
      class="relative block size-3 shrink-0 rounded-full border border-ring bg-white ring-ring/50 transition-[color,box-shadow] select-none after:absolute after:-inset-2 hover:ring-3 focus-visible:ring-3 focus-visible:outline-hidden active:ring-3 disabled:pointer-events-none disabled:opacity-50"
    />
  </SliderRoot>
</template>
