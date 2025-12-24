// Game Platform Entity - The elevated arena
import { engine, Transform, Name, MeshCollider } from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'
import { GamePlatform, PlatformMovement } from '../components'
import { GAME_CONFIG } from '../gameManager'

let platformEntity: any = null
let initialPlatformHeight = 0

export function findGamePlatform() {
  console.log('🔍 Searching for Game Platform entity...')
  
  // Search for entity named "Game Platform" from Creator Hub
  for (const [entity] of engine.getEntitiesWith(Name, Transform)) {
    const nameComponent = Name.get(entity)
    console.log(`   - Found entity named: "${nameComponent.value}"`)
    
    if (nameComponent.value === 'Game Platform' || nameComponent.value === 'GamePlatform') {
      platformEntity = entity
      
      // Get initial height
      const transform = Transform.get(entity)
      initialPlatformHeight = transform.position.y
      
      console.log('✅ Found Game Platform!')
      console.log(`📍 Initial position:`, transform.position)
      console.log(`📏 Initial height: ${initialPlatformHeight}`)
      
      // Don't add collider here - it's already set in Creator Hub!
      // The platform's collider should be configured in the Creator Hub editor
      
      // Add platform tag component
      GamePlatform.create(entity)
      
      // Initialize platform movement component
      PlatformMovement.create(entity, {
        startHeight: initialPlatformHeight,
        targetHeight: initialPlatformHeight + GAME_CONFIG.PLATFORM_RISE_HEIGHT,
        currentHeight: initialPlatformHeight,
        isMoving: false,
        duration: GAME_CONFIG.PLATFORM_RISE_DURATION,
        elapsed: 0
      })
      
      break
    }
  }
  
  if (!platformEntity) {
    console.error('❌ Game Platform not found!')
    console.error('💡 Make sure you created an entity named "Game Platform" in Creator Hub')
    return null
  }
  
  return platformEntity
}

export function getPlatformEntity() {
  return platformEntity
}

export function getPlatformHeight() {
  if (!platformEntity || !Transform.has(platformEntity)) {
    return initialPlatformHeight
  }
  
  return Transform.get(platformEntity).position.y
}

export function getInitialPlatformHeight() {
  return initialPlatformHeight
}

// Check if a position is on the platform
export function isOnPlatform(position: Vector3): boolean {
  if (!platformEntity || !Transform.has(platformEntity)) {
    return false
  }
  
  const platformTransform = Transform.get(platformEntity)
  const platformPos = platformTransform.position
  const platformHeight = platformPos.y
  
  // Check if position is at roughly platform height
  const heightDiff = Math.abs(position.y - platformHeight)
  if (heightDiff > 2) return false // Too far above/below
  
  // Check if within platform bounds (assume circular platform ~8m radius)
  const dx = position.x - platformPos.x
  const dz = position.z - platformPos.z
  const distance = Math.sqrt(dx * dx + dz * dz)
  
  return distance < 6 // Within platform radius
}

