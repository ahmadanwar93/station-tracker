import { haversineKm } from '@/lib/utils'
import type { Station, UserPosition } from '@/types'
import { computed, type Ref } from 'vue'

const THRESHOLD_KM = 0.3 // 300 m

export function useNearestStation(stations: Station[], coordinates: Ref<UserPosition | null>) {
  // use computed because nearest is aderived state
  // use computed here instead of outside, so that the reactive logic is encapsulated
  return computed((): Station | null => {
    let nearest: Station | null = null
    // so that the first iteration of the for loop would always replace the nearest, and minDistance
    let minDistance = Infinity
    if (!coordinates.value) {
      return null
    }

    for (const station of stations) {
      const distance = haversineKm(coordinates.value, station)
      if (distance < minDistance) {
        minDistance = distance
        nearest = station
      }
    }

    if (minDistance > THRESHOLD_KM) return null

    return nearest
  })
}
