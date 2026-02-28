<script setup lang="ts">
import type { Station } from '@/types'
import StationRow from './StationRow.vue'
import { computed, ref } from 'vue'
import Sheet from './ui/sheet/Sheet.vue'
import { SheetContent } from './ui/sheet'
import { LINE_METADATA } from '@/data/line-registry'
import { useGeolocation } from '@/composables/useGeolocation'
import { useNearestStation } from '@/composables/useNearestStation'
import { Info } from 'lucide-vue-next'

const props = defineProps<{
  stations: Station[]
  lineColor: string
  direction: string
}>()

const isSheetOpen = ref(false)
function handleInterchangeClick() {
  isSheetOpen.value = true
}

const geo = useGeolocation()
// const isLoading = computed(() => {
//   return geo?.coordinates.value && geo?.error.value
// })

const nearestStation = useNearestStation(props.stations, geo.coordinates)
const nearestIndex = computed(() =>
  nearestStation.value ? props.stations.findIndex((s) => s.id === nearestStation.value!.id) : -1,
)
</script>
<template>
  <div class="bg-white rounded-lg p-6 relative">
    <div class="flex items-center gap-2">
      <h2 class="text-xl font-semibold">{{ $t('stations') }}</h2>
      <div v-if="!nearestStation" class="flex items-center gap-1 text-sm text-gray-500">
        <Info class="w-4 h-4 shrink-0" />
        <p>{{ $t('distance_error') }}</p>
      </div>
    </div>

    <span class="absolute top-24 bottom-13 w-0.5 bg-gray-200" :style="{ left: '73px' }"></span>
    <ul>
      <li
        v-for="(station, index) in stations"
        :key="station.id"
        class="px-3 hover:bg-gray-50 transition"
      >
        <StationRow
          :station="station"
          :status="index < nearestIndex ? 'past' : index === nearestIndex ? 'current' : 'upcoming'"
          :line-color="lineColor"
          :direction="direction"
          @interchange-click="handleInterchangeClick"
        />
      </li>
    </ul>
    <Sheet v-model:open="isSheetOpen">
      <SheetContent side="bottom">
        <div class="w-full max-w-2xl mx-auto py-6 px-17">
          <h3 class="text-sm font-semibold text-gray-500 uppercase mb-4">
            {{ $t('transfer_lines') }}
          </h3>
          <ul class="space-y-3">
            <li v-for="line in LINE_METADATA" :key="line.id" class="flex items-center gap-3">
              <div class="w-3 h-3 rounded-full shrink-0" :style="{ backgroundColor: line.color }" />
              <p class="text-sm font-medium">{{ line.name }}</p>
            </li>
          </ul>
        </div>
      </SheetContent>
    </Sheet>
  </div>
</template>
