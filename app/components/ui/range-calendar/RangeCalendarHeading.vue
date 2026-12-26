<script lang="ts" setup>
import type { RangeCalendarHeadingProps } from 'reka-ui'
import type { HTMLAttributes } from 'vue'
import { reactiveOmit } from '@vueuse/core'
import { cn } from 'cn'
import { injectRangeCalendarRootContext, RangeCalendarHeading, useForwardProps } from 'reka-ui'
import { computed } from 'vue'

const props = defineProps<RangeCalendarHeadingProps & { class?: HTMLAttributes['class'] }>()

defineSlots<{
  default: (props: { headingValue: string }) => any
}>()

const delegatedProps = reactiveOmit(props, 'class')

const forwardedProps = useForwardProps(delegatedProps)

// reka-ui는 두 달을 "월 연도" 순서로 이어 붙여 한국어에서 "12월 2026년"이 된다.
// 달마다 로케일에 맞는 순서("2026년 12월")로 만든 뒤 잇는다.
const { grid, locale } = injectRangeCalendarRootContext()
const heading = computed(() => {
  const format = new Intl.DateTimeFormat(locale.value, { year: 'numeric', month: 'long', timeZone: 'UTC' })
  const months = [grid.value[0], grid.value.length > 1 ? grid.value.at(-1) : undefined]
  return months.flatMap(m => (m ? [format.format(m.value.toDate('UTC'))] : [])).join(' - ')
})
</script>

<template>
  <RangeCalendarHeading
    data-slot="range-calendar-heading"
    :class="cn('text-sm font-medium', props.class)"
    v-bind="forwardedProps"
  >
    <slot :heading-value="heading">
      {{ heading }}
    </slot>
  </RangeCalendarHeading>
</template>
