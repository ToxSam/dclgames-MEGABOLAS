// Collision System - Detects player-ball collisions
import { engine, Transform } from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'
import { Ball, PlayerState, PlayerStateEnum } from '../components'
import { GameStateEnum } from '../components'
import { getGameState, incrementScore } from '../gameManager'
import { removeBall } from '../entities/ball'

export function createCollisionSystem() {
  return function collisionSystem(dt: number) {
    const gameState = getGameState()
    if (!gameState || gameState.state !== GameStateEnum.PLAYING) {
      return
    }
    
    // Get player position from PlayerEntity
    const playerPosition = getPlayerPosition()
    if (!playerPosition) return
    
    // Check if player is ALIVE (not dead/spectator)
    const playerState = PlayerState.getOrNull(engine.PlayerEntity)
    if (!playerState || playerState.state !== PlayerStateEnum.ALIVE) {
      // Dead or spectator players can't collect balls
      return
    }
    
    // Check collision with all balls
    for (const [entity] of engine.getEntitiesWith(Ball, Transform)) {
      const ball = Ball.get(entity)
      const transform = Transform.get(entity)
      
      // Calculate distance between player and ball
      const distance = Vector3.distance(playerPosition, transform.position)
      
      // Check if collision occurred (bigger radius now!)
      if (distance < ball.collisionRadius) {
        // Collision detected!
        console.log('⚽ Ball collected! Score +1')
        
        // Increment score
        incrementScore()
        
        // Remove ball
        removeBall(entity)
      }
    }
  }
}

// Helper function to get player position using SDK7 PlayerEntity
function getPlayerPosition(): Vector3 | null {
  // Check if PlayerEntity has Transform component
  if (!Transform.has(engine.PlayerEntity)) {
    return null
  }
  
  // Get player position from PlayerEntity Transform
  const playerTransform = Transform.get(engine.PlayerEntity)
  return playerTransform.position
}

