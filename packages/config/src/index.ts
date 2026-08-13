export const PLAYER_CONFIG = {
  HEIGHT: 1.6,
  SPEED: 4,
  MOUSE_SENSITIVITY: 0.002,
  INTERACTION_RANGE: 2.5,
} as const

export const ROOM_CONFIG = {
  WIDTH: 12,
  DEPTH: 10,
  HEIGHT: 3.5,
} as const

export const QUALITY_PRESETS = {
  low: { dpr: 0.75, shadows: false, antialias: false },
  medium: { dpr: 1, shadows: true, antialias: true },
  high: { dpr: 2, shadows: true, antialias: true },
  auto: { dpr: [0.75, 1, 2], shadows: true, antialias: true },
} as const
