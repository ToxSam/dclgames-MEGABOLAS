// Custom ECS Components for Ball Catcher Game
import { Schemas, engine } from '@dcl/sdk/ecs'

// Ball component - stores ball movement data
export const Ball = engine.defineComponent('ball-component', {
  velocityX: Schemas.Float,
  velocityY: Schemas.Float,
  velocityZ: Schemas.Float,
  speed: Schemas.Float,
  collisionRadius: Schemas.Float
})

// Game state component (V2: Added platform states)
export enum GameStateEnum {
  IDLE = 0,
  PRE_GAME = 1,        // NEW: Get on platform countdown
  PLATFORM_RISING = 2, // NEW: Platform animation
  COUNTDOWN = 3,
  PLAYING = 4,
  ENDED = 5
}

export const GameState = engine.defineComponent('game-state', {
  state: Schemas.Int,
  timeRemaining: Schemas.Float,
  score: Schemas.Int,
  countdownValue: Schemas.Int
})

// Player score tracking for leaderboard
export const PlayerScore = engine.defineComponent('player-score', {
  playerAddress: Schemas.String,
  score: Schemas.Int,
  timestamp: Schemas.Float
})

// Tag component for the start box
export const StartBox = engine.defineComponent('start-box', {})

// Tag component to mark entities for cleanup
export const TemporaryEntity = engine.defineComponent('temporary-entity', {})

// NEW V2 COMPONENTS

// Player state for elevated platform game
export enum PlayerStateEnum {
  SPECTATOR = 0,  // Not on platform, not playing
  ALIVE = 1,       // On platform, actively playing
  DEAD = 2         // Fell off platform, eliminated
}

export const PlayerState = engine.defineComponent('player-state', {
  state: Schemas.Int,
  wasOnPlatform: Schemas.Boolean,
  deathTime: Schemas.Float,
  score: Schemas.Int
})

// Platform animation tracking
export const PlatformMovement = engine.defineComponent('platform-movement', {
  startHeight: Schemas.Float,
  targetHeight: Schemas.Float,
  currentHeight: Schemas.Float,
  isMoving: Schemas.Boolean,
  duration: Schemas.Float,
  elapsed: Schemas.Float
})

// Camera animation tracking
export const CameraAnimation = engine.defineComponent('camera-animation', {
  startY: Schemas.Float,
  targetY: Schemas.Float,
  isAnimating: Schemas.Boolean,
  duration: Schemas.Float,
  elapsed: Schemas.Float
})

// Tag for platform entity
export const GamePlatform = engine.defineComponent('game-platform', {})

