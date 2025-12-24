// Top-Down Camera System - Fixed Camera (Brawl Stars style!)
import { Transform, VirtualCamera, engine, MainCamera } from '@dcl/sdk/ecs'
import { Vector3, Quaternion } from '@dcl/sdk/math'
import { setCameraEntity } from './systems/cameraAnimationSystem'

// Virtual camera entity for top-down view
let topDownCameraEntity: any = null
let isTopDownActive = false

export function setupTopDownCamera() {
  console.log('📷 Setting up FIXED top-down camera system...')
  
  // Create virtual camera entity
  topDownCameraEntity = engine.addEntity()
  
  // TEST: 60° down + 360° horizontal (full rotation!)
  Transform.create(topDownCameraEntity, {
    position: Vector3.create(16, 14, 22), // Slightly closer: was (16,15,16), now bit forward
    rotation: Quaternion.fromEulerDegrees(60, 0, 0) // 60° down, 360° horizontal TEST!
  })
  
  // Create virtual camera component
  VirtualCamera.create(topDownCameraEntity)
  
  console.log('✅ Fixed top-down camera created - slightly closer with joystick fix')
  console.log('📍 Camera will activate when game starts')
  
  // Connect to animation system
  setCameraEntity(topDownCameraEntity)
  
  return topDownCameraEntity
}

export function getCameraEntity() {
  return topDownCameraEntity
}

// Activate top-down camera (call when game starts)
export function activateTopDownCamera() {
  if (!topDownCameraEntity) {
    console.error('❌ Virtual camera not initialized!')
    return
  }
  
  console.log('🎥 Activating FIXED top-down camera...')
  
  try {
    // THIS IS THE KEY! Use MainCamera to activate the virtual camera
    if (MainCamera) {
      MainCamera.createOrReplace(engine.CameraEntity, {
        virtualCameraEntity: topDownCameraEntity
      })
      console.log('✅ Fixed top-down camera ACTIVATED!')
      isTopDownActive = true
    } else {
      console.log('⚠️  MainCamera component not available')
    }
  } catch (error) {
    console.error('❌ Error activating camera:', error)
  }
}

// Deactivate top-down camera (return to normal player camera)
export function deactivateTopDownCamera() {
  console.log('🎥 Deactivating top-down camera...')
  
  try {
    // Remove MainCamera to return to normal view
    if (MainCamera && MainCamera.deleteFrom) {
      MainCamera.deleteFrom(engine.CameraEntity)
      console.log('✅ Camera returned to normal player control')
    }
    isTopDownActive = false
  } catch (error) {
    console.error('⚠️  Error deactivating camera:', error)
  }
}

// Camera follow system - DISABLED to prevent jitter/shaking
// Camera is now FIXED at scene center for stable view
export function createCameraFollowSystem() {
  return function cameraFollowSystem(dt: number) {
    // Camera is FIXED - no following, no jitter!
    // Player moves freely, camera stays stable
  }
}
