// Ambient audio types and constants

export interface AmbientConfig {
  roomTone: boolean
  rain: boolean
  coffeeMachine: boolean
}

export const DEFAULT_AMBIENT: AmbientConfig = {
  roomTone: true,
  rain: false,
  coffeeMachine: false,
}
