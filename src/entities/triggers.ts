// Trigger Areas - TriggerExpectator and TriggerDeath
import { engine, Transform, Name } from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'

let triggerExpectatorEntity: any = null
let triggerDeathEntity: any = null

// Find trigger entities from Creator Hub
export function findTriggers() {
  console.log('🔍 Searching for trigger areas...')
  
  for (const [entity] of engine.getEntitiesWith(Name, Transform)) {
    const nameComponent = Name.get(entity)
    
    if (nameComponent.value === 'TriggerExpectator' || nameComponent.value === 'triggerExpectator') {
      triggerExpectatorEntity = entity
      console.log('✅ Found TriggerExpectator!')
    }
    
    if (nameComponent.value === 'TriggerDeath' || nameComponent.value === 'TriggerDeathArea') {
      triggerDeathEntity = entity
      console.log('✅ Found TriggerDeath!')
    }
  }
  
  if (!triggerExpectatorEntity) {
    console.log('⚠️ TriggerExpectator not found!')
  }
  if (!triggerDeathEntity) {
    console.log('⚠️ TriggerDeath not found!')
  }
  
  return { triggerExpectatorEntity, triggerDeathEntity }
}

// Check if player position is inside a trigger's bounding box
export function isPlayerInTrigger(playerPos: Vector3, triggerEntity: any): boolean {
  if (!triggerEntity || !Transform.has(triggerEntity)) return false
  
  const triggerTransform = Transform.get(triggerEntity)
  const triggerPos = triggerTransform.position
  const triggerScale = triggerTransform.scale
  
  // Calculate trigger bounding box
  const minX = triggerPos.x - (triggerScale.x / 2)
  const maxX = triggerPos.x + (triggerScale.x / 2)
  const minY = triggerPos.y - (triggerScale.y / 2)
  const maxY = triggerPos.y + (triggerScale.y / 2)
  const minZ = triggerPos.z - (triggerScale.z / 2)
  const maxZ = triggerPos.z + (triggerScale.z / 2)
  
  // Check if player is inside bounds
  const isInsideX = playerPos.x >= minX && playerPos.x <= maxX
  const isInsideY = playerPos.y >= minY && playerPos.y <= maxY
  const isInsideZ = playerPos.z >= minZ && playerPos.z <= maxZ
  
  return isInsideX && isInsideY && isInsideZ
}

export function getTriggerExpectator() {
  return triggerExpectatorEntity
}

export function getTriggerDeath() {
  return triggerDeathEntity
}

