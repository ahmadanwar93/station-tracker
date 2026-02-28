import type { ClassValue } from 'clsx'
import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
interface coords {
  lat: number
  lng: number
}

export function haversineKm(coords1: coords, coords2: coords): number {
  const R = 6371
  const dLat = ((coords1.lat - coords2.lat) * Math.PI) / 180
  const dLng = ((coords1.lng - coords2.lng) * Math.PI) / 180
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((coords1.lat * Math.PI) / 180) *
      Math.cos((coords2.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}
