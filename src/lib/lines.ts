import { LINE_METADATA, lines, type LineId, type LineMetadata } from '@/data/line-registry'
import type { Line } from '@/types'

export function getLineById(id: LineId): Line | undefined {
  return lines.find((line) => line.id === id)
}

export function getAllLineIds(): LineId[] {
  return lines.map((line) => line.id)
}

export function getLineMetadata(id: LineId): LineMetadata | undefined {
  return LINE_METADATA[id]
}
