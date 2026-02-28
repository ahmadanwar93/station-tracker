<script setup lang="ts">
import { getLineMetadata } from '@/lib/lines'
import type { Station } from '@/types'
import DoorSideIcon from './DoorSideIcon.vue'

const props = defineProps<{
  station: Station
  status: 'past' | 'current' | 'upcoming'
  lineColor: string
  direction: string
}>()

const emit = defineEmits<{
  'interchange-click': []
}>()

const isLeft = props.station.doorSide[props.direction] === 'left'
</script>

<template>
  <div
    class="flex justify-between items-center"
    :class="{ 'cursor-pointer': station.interchanges.length > 0 }"
    @click="station.interchanges.length > 0 && emit('interchange-click')"
  >
    <DoorSideIcon :class="[{ invisible: !isLeft }]" side="left" variant="past" />
    <div class="flex-1 flex items-center gap-3 py-4">
      <span
        class="w-3 h-3 rounded-full z-10"
        :style="status === 'current' ? { backgroundColor: lineColor } : {}"
        :class="{
          'bg-gray-300': status === 'past',
          'border-2 border-gray-400 bg-white': status === 'upcoming',
        }"
      ></span>
      <p class="font-medium">{{ station.name }}</p>
      <div v-if="station.interchanges.length > 0" class="flex gap-2 items-center ml-3">
        <div
          v-for="(interchange, idx) in station.interchanges"
          :key="idx"
          class="size-3 rounded-full"
          :style="{
            backgroundColor: getLineMetadata(interchange.lineId)?.color,
          }"
        ></div>
      </div>
    </div>
    <DoorSideIcon :class="{ invisible: isLeft }" side="right" :variant="status" />
  </div>
</template>
