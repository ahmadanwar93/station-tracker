import type { Line } from '@/types'
import { kelanaJayaStations } from './kelana-jaya'

export const LINE_IDS = {
  KELANA_JAYA: 'kelana-jaya',
  AMPANG: 'ampang',
  SRI_PETALING: 'sri-petaling',
  MRT_KAJANG: 'mrt-kajang',
  MRT_PUTRAJAYA: 'mrt-putrajaya',
  KL_MONORAIL: 'kl-monorail',
} as const
// use as const here for deep immutability

// we still need the outermost typeof because we want to convert to type space
export type LineId = (typeof LINE_IDS)[keyof typeof LINE_IDS]

export interface LineMetadata {
  id: LineId
  name: string
  color: string
  // not the best design of the structure. But we need it for the home page, instead of getting the direction from the lines
  directions: Record<string, string>
}

// TODO: get the actual color
export const LINE_METADATA: Record<LineId, LineMetadata> = {
  [LINE_IDS.KELANA_JAYA]: {
    id: LINE_IDS.KELANA_JAYA,
    name: 'LRT Kelana Jaya Line',
    color: '#E0115F',
    directions: {
      towards_putra_heights: 'Putra Heights',
      towards_gombak: 'Gombak',
    },
  },
  [LINE_IDS.AMPANG]: {
    id: LINE_IDS.AMPANG,
    name: 'LRT Ampang Line',
    color: '#FF6A13',
    directions: {
      towards_ampang: 'Ampang',
      towards_sentul_timur: 'Sentul Timur',
    },
  },
  [LINE_IDS.SRI_PETALING]: {
    id: LINE_IDS.SRI_PETALING,
    name: 'LRT Sri Petaling Line',
    color: '#DA251D',
    directions: {
      towards_sentul_timur: 'Sentul Timur',
      towards_putra_heights: 'Putra Heights',
    },
  },
  [LINE_IDS.MRT_KAJANG]: {
    id: LINE_IDS.MRT_KAJANG,
    name: 'MRT Kajang Line',
    color: '#138B7B',
    directions: {
      towards_kwasa_damansara: 'Kwasa Damansara',
      towards_kajang: 'Kajang',
    },
  },
  [LINE_IDS.MRT_PUTRAJAYA]: {
    id: LINE_IDS.MRT_PUTRAJAYA,
    name: 'MRT Putrajaya Line',
    color: '#FFC600',
    directions: {
      towards_kwasa_damansara: 'Kwasa Damansara',
      towards_putrajaya_sentral: 'Putrajaya Sentral',
    },
  },
  [LINE_IDS.KL_MONORAIL]: {
    id: LINE_IDS.KL_MONORAIL,
    name: 'KL Monorail',
    color: '#90EE90',
    directions: {
      towards_kl_sentral: 'KL Sentral',
      towards_titiwangsa: 'Titiwangsa',
    },
  },
}

export const lines: Line[] = [
  {
    ...LINE_METADATA[LINE_IDS.KELANA_JAYA],
    stations: kelanaJayaStations,
  },
]
