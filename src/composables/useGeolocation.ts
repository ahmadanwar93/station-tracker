import type { UserPosition } from '@/types'
import { onUnmounted, ref } from 'vue'

export function useGeolocation() {
  const coordinates = ref<UserPosition | null>(null)
  const successCb = (position: GeolocationPosition) => {
    coordinates.value = {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
      accuracy: position.coords.accuracy,
    }
  }

  const error = ref<GeolocationPositionError | null>(null)
  const errorCb = (err: GeolocationPositionError) => {
    error.value = err
  }
  if (!navigator.geolocation) {
    return { coordinates, error }
  }

  const watchId = navigator.geolocation.watchPosition(successCb, errorCb)

  onUnmounted(() => {
    navigator.geolocation.clearWatch(watchId)
  })

  // will expose the error, and let the consumer handle the error
  return { coordinates, error }
}
