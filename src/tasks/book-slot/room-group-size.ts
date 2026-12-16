/** Check group size against room capacity. Omitted values remain optional (R9). */
export function groupSizeError(raw: string | undefined, capacity: number | null | undefined): string | undefined {
  if (!raw) return undefined
  const size = Number(raw)
  if (!Number.isInteger(size) || size < 1 || size > 40) {
    return 'Enter a whole number from 1 to 40, or leave this field empty.'
  }
  if (typeof capacity === 'number' && Number.isFinite(capacity) && size > capacity) {
    return `This room has space for up to ${capacity} students. Choose a smaller group or a larger room.`
  }
  return undefined
}
