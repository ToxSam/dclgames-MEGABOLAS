// Death Detection System - Uses TriggerDeath area!
import { engine, Transform } from '@dcl/sdk/ecs'
import { PlayerState, PlayerStateEnum, GameStateEnum } from '../components'
import { getGameState } from '../gameManager'
import { getTriggerDeath, isPlayerInTrigger } from '../entities/triggers'
import { markPlayerDead } from './playerStateSystem'

let checkTimer = 0

export function createFallDetectionSystem() {
  return function deathDetectionSystem(dt: number) {
    const gameState = getGameState()
    if (!gameState || gameState.state !== GameStateEnum.PLAYING) {
      checkTimer = 0
      return // Only check during gameplay
    }
    
    // Check every 0.5 seconds
    checkTimer += dt
    if (checkTimer < 0.5) return
    checkTimer = 0
    
    // Check if player entered TriggerDeath zone
    if (!Transform.has(engine.PlayerEntity)) return
    
    const playerTransform = Transform.get(engine.PlayerEntity)
    const playerPos = playerTransform.position
    
    // Get the death trigger
    const triggerDeath = getTriggerDeath()
    if (!triggerDeath) return // No death trigger configured
    
    // Check if player is inside death zone
    const isInDeathZone = isPlayerInTrigger(playerPos, triggerDeath)
    
    // Get player state
    const playerState = PlayerState.getOrNull(engine.PlayerEntity)
    if (!playerState) return
    
    // If player is ALIVE and entered death zone → DEAD!
    if (playerState.state === PlayerStateEnum.ALIVE && isInDeathZone) {
      console.log('💀 PLAYER ENTERED DEATH ZONE!')
      markPlayerDead()
    }
  }
}

