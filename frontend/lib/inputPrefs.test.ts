import { describe, it, expect } from 'vitest'
import { parseMode, parseVoiceId } from '@/lib/inputPrefs'

describe('parseMode', () => {
  it('restores a source that was saved', () => {
    expect(parseMode('mic')).toBe('mic')
    expect(parseMode('midi')).toBe('midi')
  })

  it('ignores a missing or corrupted entry rather than guessing', () => {
    expect(parseMode(null)).toBeNull()
    expect(parseMode('')).toBeNull()
    expect(parseMode('MIDI')).toBeNull()
    expect(parseMode('{"mode":"mic"}')).toBeNull()
  })
})

describe('parseVoiceId', () => {
  const known = ['alto', 'soprano', 'tenor']

  it('restores a voice the build still has', () => {
    expect(parseVoiceId('tenor', known)).toBe('tenor')
  })

  it('refuses a voice that is no longer listed', () => {
    expect(parseVoiceId('bass', known)).toBeNull()
    expect(parseVoiceId(null, known)).toBeNull()
  })
})
