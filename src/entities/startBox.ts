// Start Box Entity - Interactive box to start the game
import { engine, Transform, Name, MeshCollider } from '@dcl/sdk/ecs'
import { Vector3, Quaternion } from '@dcl/sdk/math'
import { StartBox } from '../components'
import { pointerEventsSystem, InputAction } from '@dcl/sdk/ecs'
import { startGame } from '../gameManager'
import { activateTopDownCamera } from '../camera'

export function createStartBox() {
  // Find the "StartCube" entity created in Creator Hub
  let startBox: any = null
  
  console.log('🔍 Searching for StartCube entity...')
  console.log('📋 All entities with Name component:')
  
  // Search for entity with Name "StartCube"
  for (const [entity] of engine.getEntitiesWith(Name, Transform)) {
    const nameComponent = Name.get(entity)
    console.log(`   - Found entity named: "${nameComponent.value}"`)
    
    if (nameComponent.value === 'StartCube') {
      startBox = entity
      console.log('✅ Found StartCube entity from Creator Hub!')
      break
    }
  }
  
  // If not found, log error
  if (!startBox) {
    console.error('❌ StartCube not found! Make sure you created a cube named "StartCube" in Creator Hub.')
    console.error('💡 Check the exact name in Creator Hub - it must be exactly "StartCube" (case-sensitive)')
    // Create a fallback entity to prevent errors
    startBox = engine.addEntity()
    Transform.create(startBox, {
      position: Vector3.create(16, 1, 16),
      scale: Vector3.create(0, 0, 0) // Hidden
    })
    return startBox
  }
  
  // CRITICAL: Add MeshCollider for pointer events to work!
  // This is required for any entity to be clickable
  if (!MeshCollider.has(startBox)) {
    console.log('🔧 Adding MeshCollider to StartCube...')
    MeshCollider.setBox(startBox)
    console.log('✅ MeshCollider added!')
  } else {
    console.log('✅ StartCube already has a collider')
  }
  
  // Add tag component to mark it as the start box
  StartBox.create(startBox)
  
  // Add pointer events for interaction
  console.log('🎯 Adding pointer events to StartCube...')
  pointerEventsSystem.onPointerDown(
    {
      entity: startBox,
      opts: {
        button: InputAction.IA_POINTER,
        hoverText: '🎮 START GAME'
      }
    },
    () => {
      console.log('🎉 START BOX CLICKED!')
      
      // Activate camera IMMEDIATELY when game starts
      console.log('🎥 Activating top-down camera...')
      activateTopDownCamera()
      
      startGame()
      
      // Hide start box during game
      hideStartBox(startBox)
    }
  )
  
  console.log('✅ Pointer events added successfully!')
  console.log('✅ StartCube is now interactive!')
  console.log('💡 Hover over the cube and press E or Click to start the game')
  
  return startBox
}

export function hideStartBox(startBox: any) {
  if (!Transform.has(startBox)) return
  const transform = Transform.getMutable(startBox)
  transform.scale = Vector3.create(0, 0, 0) // Hide by scaling to 0
}

export function showStartBox(startBox: any) {
  if (!Transform.has(startBox)) return
  const transform = Transform.getMutable(startBox)
  // Restore original scale (adjust if your cube is a different size)
  transform.scale = Vector3.create(1, 1, 1)
}

// Animated rotation for the start box
export function createStartBoxRotationSystem(startBox: any) {
  return function startBoxRotation(dt: number) {
    if (!Transform.has(startBox)) return
    
    const transform = Transform.getMutable(startBox)
    const currentRotation = transform.rotation
    
    // Rotate slowly on Y axis
    const rotationSpeed = 30 // degrees per second
    const newRotation = Quaternion.multiply(
      currentRotation,
      Quaternion.fromEulerDegrees(0, rotationSpeed * dt, 0)
    )
    
    transform.rotation = newRotation
  }
}

