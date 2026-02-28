<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps<{
  side: 'left' | 'right'
  variant: 'past' | 'current' | 'upcoming'
}>()

const icon = computed(() => (props.side == 'left' ? ChevronLeft : ChevronRight))

const variantClass = computed(() => ({
  'opacity-30': props.variant === 'past',
  'opacity-60': props.variant === 'upcoming',
}))
</script>

<template>
  <component :is="icon" :class="[variantClass, 'size-8']" />
</template>
