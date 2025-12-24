// Platform Animation System - Smooth platform rising
import { engine, Transform } from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'
import { PlatformMovement, GamePlatform } from '../components'

export function createPlatformAnimationSystem() {
  return function platformAnimationSystem(dt: number) {
    // Iterate all platforms with movement component
    for (const [entity] of engine.getEntitiesWith(PlatformMovement, Transform, GamePlatform)) {
      const movement = PlatformMovement.get(entity)
      
      // Only animate if moving
      if (!movement.isMoving) continue
      
      const movementMut = PlatformMovement.getMutable(entity)
      
      // Update elapsed time
      movementMut.elapsed += dt
      
      // Calculate progress (0 to 1)
      const progress = Math.min(movementMut.elapsed / movementMut.duration, 1)
      
      // Easing function (ease-in-out for smooth start and end)
      const eased = easeInOutCubic(progress)
      
      // Calculate current height
      const newHeight = movementMut.startHeight + (movementMut.targetHeight - movementMut.startHeight) * eased
      movementMut.currentHeight = newHeight
      
      // Update platform position
      const transform = Transform.getMutable(entity)
      transform.position = Vector3.create(
        transform.position.x,
        newHeight,
        transform.position.z
      )
      
      // Only log at 25%, 50%, 75%, 100%
      const progressPercent = Math.floor(progress * 100)
      if (progressPercent % 25 === 0 && movementMut.elapsed > 0.1) {
        console.log(`📊 Platform: ${progressPercent}% (Y: ${newHeight.toFixed(2)}m)`)
      }
      
      // Check if animation complete
      if (progress >= 1) {
        movementMut.isMoving = false
        movementMut.elapsed = 0
        console.log('✅ Platform reached top!')
      }
    }
  }
}

// Easing function for smooth animation
function easeInOutCubic(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Start platform rise animation
export function startPlatformRise(platformEntity: any) {
  if (!PlatformMovement.has(platformEntity)) {
    console.error('Platform has no movement component!')
    return
  }
  
  const movement = PlatformMovement.getMutable(platformEntity)
  movement.isMoving = true
  movement.elapsed = 0
  
  console.log('🚀 Platform rising from', movement.startHeight, 'to', movement.targetHeight)
}

// Reset platform to starting height
export function resetPlatform(platformEntity: any) {
  if (!PlatformMovement.has(platformEntity)) return
  
  const movement = PlatformMovement.getMutable(platformEntity)
  movement.currentHeight = movement.startHeight
  movement.isMoving = false
  movement.elapsed = 0
  
  // Update transform
  if (Transform.has(platformEntity)) {
    const transform = Transform.getMutable(platformEntity)
    transform.position = Vector3.create(
      transform.position.x,
      movement.startHeight,
      transform.position.z
    )
  }
  
  console.log('🔄 Platform reset to starting height:', movement.startHeight)
}

