// Ball Factory - Creates ball entities
import { engine, Transform, MeshRenderer, Material } from '@dcl/sdk/ecs'
import { Vector3, Color4 } from '@dcl/sdk/math'
import { Ball, TemporaryEntity } from '../components'
import { GAME_CONFIG } from '../gameManager'

// Array to store all active balls
export const activeBalls: any[] = []

export function createBall(position: Vector3, direction: Vector3, speed: number, sizeMultiplier: number = 1.0, isBoss: boolean = false) {
  const ball = engine.addEntity()
  
  // Base size (0.6) multiplied by dynamic size multiplier!
  const baseSize = 0.6
  const finalSize = baseSize * sizeMultiplier
  
  // Position with DYNAMIC size
  Transform.create(ball, {
    position: position,
    scale: Vector3.create(finalSize, finalSize, finalSize)
  })
  
  // Visual appearance
  MeshRenderer.setSphere(ball)
  
  // Boss balls are BLACK with red glow, normal balls are colorful
  let ballColor: Color4
  
  if (isBoss) {
    // BOSS BALL - Black with red ominous glow
    ballColor = Color4.create(0.1, 0, 0, 1) // Dark red/black
    Material.setPbrMaterial(ball, {
      albedoColor: ballColor,
      metallic: 1.0,
      roughness: 0.0,
      emissiveColor: Color4.Red(),
      emissiveIntensity: 1.5 // BRIGHT red glow!
    })
  } else {
    // Normal colorful balls
    const colors = [
      Color4.Red(),
      Color4.Blue(),
      Color4.Yellow(),
      Color4.Magenta(),
      Color4.create(0, 1, 1, 1), // Cyan
      Color4.create(1, 0.5, 0, 1), // Orange
    ]
    ballColor = colors[Math.floor(Math.random() * colors.length)]
    
    Material.setPbrMaterial(ball, {
      albedoColor: ballColor,
      metallic: 0.9,
      roughness: 0.1,
      emissiveColor: ballColor,
      emissiveIntensity: 0.3
    })
  }
  
  // Normalize direction and apply speed
  const normalizedDirection = Vector3.normalize(direction)
  
  // Ball component with velocity and DYNAMIC collision radius
  const collisionRadius = GAME_CONFIG.BALL_COLLISION_RADIUS * sizeMultiplier
  
  Ball.create(ball, {
    velocityX: normalizedDirection.x * speed,
    velocityY: normalizedDirection.y * speed,
    velocityZ: normalizedDirection.z * speed,
    speed: speed,
    collisionRadius: collisionRadius // Scales with size!
  })
  
  // Mark as temporary for cleanup
  TemporaryEntity.create(ball)
  
  // Add to active balls array
  activeBalls.push(ball)
  
  return ball
}

export function removeBall(ball: any) {
  // Remove from active balls array
  const index = activeBalls.indexOf(ball)
  if (index > -1) {
    activeBalls.splice(index, 1)
  }
  
  // Remove entity
  engine.removeEntity(ball)
}

export function removeAllBalls() {
  // Remove all balls
  for (const ball of [...activeBalls]) {
    removeBall(ball)
  }
  
  activeBalls.length = 0
  console.log('All balls removed')
}

// Helper to generate random spawn position on scene edges
export function getRandomSpawnPosition(): Vector3 {
  const sceneSize = GAME_CONFIG.SCENE_SIZE
  const heightMin = GAME_CONFIG.BALL_SPAWN_HEIGHT_MIN
  const heightMax = GAME_CONFIG.BALL_SPAWN_HEIGHT_MAX
  
  // Random height
  const y = heightMin + Math.random() * (heightMax - heightMin)
  
  // Random side (0 = left, 1 = right, 2 = front, 3 = back)
  const side = Math.floor(Math.random() * 4)
  
  let x = 0
  let z = 0
  
  switch (side) {
    case 0: // Left edge
      x = 0
      z = Math.random() * sceneSize
      break
    case 1: // Right edge
      x = sceneSize
      z = Math.random() * sceneSize
      break
    case 2: // Front edge
      x = Math.random() * sceneSize
      z = 0
      break
    case 3: // Back edge
      x = Math.random() * sceneSize
      z = sceneSize
      break
  }
  
  return Vector3.create(x, y, z)
}

