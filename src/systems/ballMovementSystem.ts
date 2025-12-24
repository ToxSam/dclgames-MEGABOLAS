// Ball Movement System - Moves balls in fixed direction
import { engine, Transform } from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'
import { Ball } from '../components'
import { removeBall, activeBalls } from '../entities/ball'
import { GAME_CONFIG } from '../gameManager'

export function createBallMovementSystem() {
  return function ballMovementSystem(dt: number) {
    // Iterate through all entities with Ball component
    for (const [entity] of engine.getEntitiesWith(Ball, Transform)) {
      const ball = Ball.get(entity)
      const transform = Transform.getMutable(entity)
      
      // Move ball based on velocity
      transform.position = Vector3.create(
        transform.position.x + ball.velocityX * dt,
        transform.position.y + ball.velocityY * dt,
        transform.position.z + ball.velocityZ * dt
      )
      
      // Check if ball is out of bounds
      if (isOutOfBounds(transform.position)) {
        removeBall(entity)
        console.log('Ball removed (out of bounds)')
      }
    }
  }
}

function isOutOfBounds(position: Vector3): boolean {
  const margin = 5 // Extra margin beyond scene boundaries
  const min = -margin
  const max = GAME_CONFIG.SCENE_SIZE + margin
  
  return (
    position.x < min ||
    position.x > max ||
    position.z < min ||
    position.z > max ||
    position.y < -5 || // Below ground
    position.y > 20    // Way above scene
  )
}

