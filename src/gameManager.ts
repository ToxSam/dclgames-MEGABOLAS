// Game Manager - Central game state management
import { engine } from '@dcl/sdk/ecs'
import { GameState, GameStateEnum, PlayerScore } from './components'

// Game configuration
export const GAME_CONFIG = {
  GAME_DURATION: 30, // seconds
  BALL_SPAWN_INTERVAL: 0.8, // seconds between spawns
  BALL_SPEED: 4, // meters per second
  BALL_COLLISION_RADIUS: 1.5, // meters (increased for bigger balls!)
  MAX_BALLS: 25, // maximum balls on screen
  BALL_SPAWN_HEIGHT_MIN: 1,
  BALL_SPAWN_HEIGHT_MAX: 4,
  SCENE_SIZE: 32, // 4x4 parcels = 32x32 meters
  SCENE_CENTER: 16, // center of 4x4 parcel scene
  
  // NEW V2: Platform settings
  PRE_GAME_DURATION: 5, // seconds to get on platform
  PLATFORM_RISE_HEIGHT: 8, // meters to rise
  PLATFORM_RISE_DURATION: 4, // seconds for animation
  PLATFORM_DETECTION_MARGIN: 2, // meters around platform
  DEATH_HEIGHT: 0.5, // below this = death
  CAMERA_FOLLOW_PLATFORM: true // animate camera with platform
}

// Singleton game state entity
let gameStateEntity: any = null

export function initializeGameManager() {
  // Create game state entity
  gameStateEntity = engine.addEntity()
  
  GameState.create(gameStateEntity, {
    state: GameStateEnum.IDLE,
    timeRemaining: GAME_CONFIG.GAME_DURATION,
    score: 0,
    countdownValue: 3
  })
  
  console.log('Game Manager initialized')
  
  return gameStateEntity
}

export function getGameState() {
  if (!gameStateEntity) {
    console.error('Game state not initialized!')
    return null
  }
  return GameState.getMutable(gameStateEntity)
}

export function startGame() {
  const state = getGameState()
  if (!state) return
  
  // V2: Start with PRE_GAME instead of COUNTDOWN
  state.state = GameStateEnum.PRE_GAME
  state.countdownValue = 3
  state.score = 0
  state.timeRemaining = GAME_CONFIG.GAME_DURATION
  
  console.log('Game starting - PRE_GAME phase (get on platform!)')
}

export function startPlaying() {
  const state = getGameState()
  if (!state) return
  
  state.state = GameStateEnum.PLAYING
  state.timeRemaining = GAME_CONFIG.GAME_DURATION
  
  console.log('Game playing - balls will spawn')
}

export function endGame() {
  const state = getGameState()
  if (!state) return
  
  state.state = GameStateEnum.ENDED
  
  console.log('Game ended - final score:', state.score)
}

export function resetGame() {
  const state = getGameState()
  if (!state) return
  
  state.state = GameStateEnum.IDLE
  state.score = 0
  state.timeRemaining = GAME_CONFIG.GAME_DURATION
  
  console.log('Game reset to IDLE')
}

export function incrementScore() {
  const state = getGameState()
  if (!state) return
  
  state.score += 1
  console.log('Score:', state.score)
}

// Leaderboard data (stored in memory for this session)
export const leaderboardData: Array<{ address: string; score: number; timestamp: number }> = []

export function saveScore(playerAddress: string, score: number) {
  const timestamp = Date.now()
  
  // Add to leaderboard
  leaderboardData.push({
    address: playerAddress,
    score: score,
    timestamp: timestamp
  })
  
  // Sort by score (descending)
  leaderboardData.sort((a, b) => b.score - a.score)
  
  // Keep only top 10
  if (leaderboardData.length > 10) {
    leaderboardData.length = 10
  }
  
  console.log('Score saved to leaderboard:', playerAddress, score)
}

export function getTopPlayers(count: number = 3) {
  return leaderboardData.slice(0, count)
}

