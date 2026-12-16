import { describe, expect, it } from 'vitest'
import { groupSizeError } from './room-group-size'

describe('group size for a study room', () => {
  it('accepts no group size and a valid group', () => {
    expect(groupSizeError(undefined, 4)).toBeUndefined()
    expect(groupSizeError('', 4)).toBeUndefined()
    expect(groupSizeError('4', 4)).toBeUndefined()
  })
  it('rejects invalid numbers and groups larger than the room', () => {
    for (const value of ['0', '2.5', '-1', '99', 'abc']) {
      expect(groupSizeError(value, 4)).toBeDefined()
    }
    expect(groupSizeError('5', 4)).toContain('up to 4 students')
  })
  it('keeps older records with no capacity compatible with R9', () => {
    expect(groupSizeError('3', undefined)).toBeUndefined()
  })
})
