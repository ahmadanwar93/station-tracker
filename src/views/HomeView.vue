<script setup lang="ts">
import ButtonGroup from '@/components/ui/button-group/ButtonGroup.vue'
import Button from '@/components/ui/button/Button.vue'
import { LINE_METADATA, type LineId } from '@/data/line-registry'
import { getLineMetadata } from '@/lib/lines'
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

const router = useRouter()
const { t, locale } = useI18n()
const selectedLineId = ref<LineId | null>(null)
const selectedDirection = ref<string | null>(null)

const availableLines = Object.values(LINE_METADATA)
const availableDirections = computed(() => {
  if (!selectedLineId.value) return []
  const line = getLineMetadata(selectedLineId.value)
  if (!line) return []

  return Object.entries(line.directions).map(([key, label]) => ({
    key,
    label,
  }))
})

// we have to do watch here, because we want to invalidate the selectedDirection
// in React we can useEffect but <script> runs only once in Vue
watch(selectedLineId, () => {
  selectedDirection.value = null
})

function startJourney() {
  if (!selectedLineId.value || !selectedDirection.value) return

  router.push({
    name: 'journey',
    params: {
      lineId: selectedLineId.value,
      direction: selectedDirection.value,
    },
  })
}

function toggleLocale(lang: 'en' | 'ms') {
  locale.value = lang
  localStorage.setItem('locale', locale.value)
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-6">
    <div class="bg-white rounded-2xl shadow-sm border p-8 w-full max-w-md">
      <div class="flex justify-between py-2 items-center">
        <h1 class="text-2xl font-bold mb-2">LRT Door Tracker</h1>
        <div class="flex items-center space-x-2">
          <ButtonGroup>
            <Button :variant="locale === 'en' ? 'default' : 'outline'" @click="toggleLocale('en')"
              >en</Button
            >
            <Button :variant="locale === 'ms' ? 'default' : 'outline'" @click="toggleLocale('ms')"
              >ms</Button
            >
          </ButtonGroup>
        </div>
      </div>
      <p class="text-gray-500 text-sm mb-4">{{ $t('homepage_description') }}</p>

      <div class="space-y-2 mb-6">
        <label class="text-sm font-medium">{{ $t('select_line') }}</label>
        <div class="space-y-2">
          <label
            v-for="line in availableLines"
            :key="line.id"
            class="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition"
            :class="{ 'border-gray-900 bg-gray-50': selectedLineId === line.id }"
          >
            <input type="radio" :value="line.id" v-model="selectedLineId" class="sr-only" />
            <span
              class="w-3 h-3 rounded-full shrink-0"
              :style="{ backgroundColor: line.color }"
            ></span>
            <span class="text-sm font-medium">{{ line.name }}</span>
          </label>
        </div>
      </div>

      <div v-if="selectedLineId" class="space-y-2 mb-8">
        <label class="text-sm font-medium">{{ $t('select_direction') }}</label>
        <div class="space-y-2">
          <label
            v-for="direction in availableDirections"
            :key="direction.key"
            class="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-gray-50 transition"
            :class="{ 'border-gray-900 bg-gray-50': selectedDirection === direction.key }"
          >
            <input
              type="radio"
              :value="direction.key"
              v-model="selectedDirection"
              class="sr-only"
            />
            <span class="text-sm"
              >{{ $t('towards') }} <strong>{{ direction.label }}</strong></span
            >
          </label>
        </div>
      </div>

      <button
        @click="startJourney"
        :disabled="!selectedLineId || !selectedDirection"
        class="w-full py-3 px-4 bg-gray-900 text-white rounded-lg font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-700 transition"
      >
        {{ $t('start_journey') }}
      </button>
      <p class="text-xs text-gray-400 text-center mt-4">
        Station coordinates ©
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          class="underline hover:text-gray-600"
          >OpenStreetMap contributors</a
        >, available under the
        <a
          href="https://opendatacommons.org/licenses/odbl/"
          target="_blank"
          rel="noopener noreferrer"
          class="underline hover:text-gray-600"
          >Open Database License</a
        >
      </p>
    </div>
  </div>
</template>
