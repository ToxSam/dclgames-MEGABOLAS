// Main Entry Point - Ball Catcher Game V2 (Elevated Platform Edition!)
import { engine } from '@dcl/sdk/ecs'

// Import game manager
import { initializeGameManager } from './gameManager'

// Import camera setup
import { setupTopDownCamera, createCameraFollowSystem } from './camera'

// Import entities
import { createStartBox, createStartBoxRotationSystem } from './entities/startBox'
import { createEnvironment } from './entities/environment'
import { findGamePlatform } from './entities/gamePlatform'
import { findTriggers } from './entities/triggers'

// Import systems
import { createGameStateSystem, setStartBoxEntity } from './systems/gameStateSystem'
import { createBallSpawnSystem } from './systems/ballSpawnSystem'
import { createBallMovementSystem } from './systems/ballMovementSystem'
import { createCollisionSystem } from './systems/collisionSystem'
import { createPlatformAnimationSystem } from './systems/platformAnimationSystem'
import { createCameraAnimationSystem, setCameraEntity } from './systems/cameraAnimationSystem'
import { createFallDetectionSystem } from './systems/fallDetectionSystem'
import { initializePlayerState } from './systems/playerStateSystem'

// Import UI
import { setupUI } from './ui'

// Store virtual camera entity for animation system
let virtualCameraEntity: any = null

export function main() {
  console.log('🎮 Ball Catcher Game V2 - ELEVATED PLATFORM EDITION!')
  console.log('======================================')
  
  // 1. Initialize camera (top-down view)
  console.log('Step 1: Setting up camera...')
  setupTopDownCamera()
  console.log('✅ Camera setup complete')
  
  // 2. Create environment
  console.log('Step 2: Creating environment...')
  createEnvironment()
  console.log('✅ Environment created')
  
  // 3. Find Game Platform (NEW V2!)
  console.log('Step 3: Finding Game Platform...')
  const platformEntity = findGamePlatform()
  if (platformEntity) {
    console.log('✅ Game Platform found and configured!')
  } else {
    console.log('⚠️  Game Platform not found - game may not work correctly')
  }
  
  // 3.5. Find Trigger Areas (V2.1 - Trigger System!)
  console.log('Step 3.5: Finding trigger areas...')
  const triggers = findTriggers()
  if (triggers.triggerExpectatorEntity && triggers.triggerDeathEntity) {
    console.log('✅ Both trigger areas found!')
  } else {
    console.log('⚠️  Some triggers missing - player detection may not work')
  }
  
  // 4. Create start box
  console.log('Step 4: Setting up StartCube...')
  const startBox = createStartBox()
  setStartBoxEntity(startBox)
  console.log('✅ StartCube setup complete')
  
  // 5. Initialize game manager
  console.log('Step 5: Initializing game manager...')
  initializeGameManager()
  console.log('✅ Game manager initialized')
  
  // 6. Initialize player states (NEW V2!)
  console.log('Step 6: Initializing player states...')
  initializePlayerState()
  console.log('✅ Player states initialized')
  
  // 7. Setup UI
  console.log('Step 7: Setting up UI...')
  setupUI()
  console.log('✅ UI system initialized')
  
  // 8. Set camera entity for animations (NEW V2!)
  // Note: We'll need to get the actual virtual camera entity from camera.ts
  // For now, this is a placeholder
  
  // 9. Add all systems to engine
  console.log('Step 9: Adding systems to engine...')
  engine.addSystem(createGameStateSystem())
  engine.addSystem(createBallSpawnSystem())
  engine.addSystem(createBallMovementSystem())
  engine.addSystem(createCollisionSystem())
  engine.addSystem(createStartBoxRotationSystem(startBox))
  engine.addSystem(createCameraFollowSystem())
  engine.addSystem(createPlatformAnimationSystem()) // NEW V2!
  engine.addSystem(createCameraAnimationSystem())   // NEW V2!
  engine.addSystem(createFallDetectionSystem())     // NEW V2!
  console.log('✅ All systems added!')
  
  console.log('')
  console.log('🎉 Ball Catcher Game V2 - READY TO PLAY!')
  console.log('📍 Scene size: 4x4 parcels (32x32 meters)')
  console.log('🎯 Click the green box to start!')
  console.log('💡 NEW: Step on the platform before time runs out!')
  console.log('⚠️  Don\'t fall off the platform or you\'re out!')
}
