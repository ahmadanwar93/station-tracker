<script setup lang="ts">
import StationTimeline from '@/components/StationTimeline.vue'
import { ButtonGroup } from '@/components/ui/button-group'
import Button from '@/components/ui/button/Button.vue'
import type { LineId } from '@/data/line-registry'
import { getLineById, getLineMetadata } from '@/lib/lines'
import { ArrowLeft } from 'lucide-vue-next'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const lineId = route.params.lineId as LineId
const direction = route.params.direction as string
const { t, locale } = useI18n()

const line = getLineById(lineId)
if (!line) {
  router.replace({ name: 'home' })
  // we need to throw this to type narrow
  throw new Error('Invalid line params')
}
const isValidDirection = direction in line.directions
if (!isValidDirection) {
  router.replace({ name: 'home' })
  throw new Error('Invalid direction params')
}
// derived value to be used in template or other logic, use computed.
// for side effects in response to state change, use watch
const stations = computed(() => {
  const originalDirection = Object.keys(line.directions)[0]
  return direction === originalDirection ? [...line.stations] : [...line.stations].reverse()
})

function toggleLocale(lang: 'en' | 'ms') {
  locale.value = lang
  localStorage.setItem('locale', locale.value)
}

function returnHome() {
  router.push({
    name: 'home',
  })
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-2xl mx-auto">
      <div>
        <div class="flex items-center justify-between">
          <Button variant="ghost" @click="returnHome" class="cursor-pointer">
            <ArrowLeft />
            {{ $t('home') }}
          </Button>
          <ButtonGroup>
            <Button :variant="locale === 'en' ? 'default' : 'outline'" @click="toggleLocale('en')"
              >en</Button
            >
            <Button :variant="locale === 'ms' ? 'default' : 'outline'" @click="toggleLocale('ms')"
              >ms</Button
            >
          </ButtonGroup>
        </div>
        <div class="flex items-center gap-3 mb-6">
          <span class="w-6 h-6 rounded-full" :style="{ backgroundColor: line.color }"></span>
          <div>
            <h1 class="text-2xl font-bold">{{ line.name }}</h1>
            <p class="text-sm text-gray-500">
              {{ $t('towards') }} {{ line.directions[direction] }}
            </p>
          </div>
        </div>
      </div>
      <StationTimeline :stations="stations" :line-color="line.color" :direction="direction" />
    </div>
  </div>
</template>
