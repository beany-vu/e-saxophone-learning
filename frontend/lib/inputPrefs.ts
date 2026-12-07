// What the input panel remembers between visits.
//
// The calibration offset has always been stored, but the source it belongs to
// was not: a reload silently fell back to USB MIDI, leaving a calibrated
// microphone switched off. Remembering the source and the voice makes the
// saved correction usable the moment the page comes back.

export type InputMode = 'midi' | 'mic'

export const MODE_STORAGE_KEY = 'yds120.inputMode'
export const VOICE_STORAGE_KEY = 'yds120.voiceId'

/** A stored source, or null when there is nothing usable to restore. */
export function parseMode(raw: string | null): InputMode | null {
  return raw === 'midi' || raw === 'mic' ? raw : null
}

/**
 * A stored voice id, but only one this build still knows about. A voice
 * removed from the table must not leave the app transposing by a stale value.
 */
export function parseVoiceId(raw: string | null, known: string[]): string | null {
  return raw !== null && known.includes(raw) ? raw : null
}
