// Player State System - Track player participation and status
import { engine, Transform } from '@dcl/sdk/ecs'
import { PlayerState, PlayerStateEnum } from '../components'
import { isOnPlatform } from '../entities/gamePlatform'

// Initialize player state (called at pre-game start)
export function initializePlayerState() {
  // For the main player
  if (!PlayerState.has(engine.PlayerEntity)) {
    PlayerState.create(engine.PlayerEntity, {
      state: PlayerStateEnum.SPECTATOR,
      wasOnPlatform: false,
      deathTime: 0,
      score: 0
    })
  } else {
    const state = PlayerState.getMutable(engine.PlayerEntity)
    state.state = PlayerStateEnum.SPECTATOR
    state.wasOnPlatform = false
    state.deathTime = 0
    state.score = 0
  }
  
  console.log('👥 Player state initialized')
}

// Check which players are on platform (called at end of pre-game)
export function checkPlayersOnPlatform() {
  if (!Transform.has(engine.PlayerEntity)) return
  
  const playerTransform = Transform.get(engine.PlayerEntity)
  const onPlatform = isOnPlatform(playerTransform.position)
  
  if (!PlayerState.has(engine.PlayerEntity)) {
    initializePlayerState()
  }
  
  const playerState = PlayerState.getMutable(engine.PlayerEntity)
  
  if (onPlatform) {
    playerState.state = PlayerStateEnum.ALIVE
    playerState.wasOnPlatform = true
    console.log('✅ Player is ON platform - Can play!')
  } else {
    playerState.state = PlayerStateEnum.SPECTATOR
    playerState.wasOnPlatform = false
    console.log('❌ Player is NOT on platform - Spectator mode')
  }
  
  return onPlatform
}

// Mark player as dead
export function markPlayerDead() {
  if (!PlayerState.has(engine.PlayerEntity)) return
  
  const playerState = PlayerState.getMutable(engine.PlayerEntity)
  playerState.state = PlayerStateEnum.DEAD
  playerState.deathTime = Date.now()
  
  console.log('💀 Player marked as DEAD')
}

// Check if player is alive and can score
export function canPlayerScore(): boolean {
  if (!PlayerState.has(engine.PlayerEntity)) return false
  
  const playerState = PlayerState.get(engine.PlayerEntity)
  return playerState.state === PlayerStateEnum.ALIVE
}

// Get player state
export function getPlayerState() {
  if (!PlayerState.has(engine.PlayerEntity)) return null
  return PlayerState.get(engine.PlayerEntity)
}

