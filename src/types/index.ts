import type { LineId, LineMetadata } from '@/data/line-registry'

export interface Interchange {
  lineId: LineId
}

export interface Station {
  id: string
  name: string
  lat: number
  lng: number
  doorSide: {
    [directionKey: string]: 'left' | 'right'
  }
  interchanges: Interchange[]
}

export interface Line extends LineMetadata {
  stations: Station[]
}

export interface UserPosition {
  lat: number
  lng: number
  accuracy: number
}
