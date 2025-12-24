// Camera Animation System - Smooth camera following platform
import { Transform } from '@dcl/sdk/ecs'
import { Vector3, Quaternion } from '@dcl/sdk/math'
import { CameraAnimation } from '../components'
import { GAME_CONFIG } from '../gameManager'

let virtualCameraEntity: any = null
let cameraAnimationActive = false

export function setCameraEntity(entity: any) {
  virtualCameraEntity = entity
}

// Start camera animation to follow platform
export function startCameraAnimation(targetY: number) {
  if (!virtualCameraEntity || !Transform.has(virtualCameraEntity)) {
    console.error('Virtual camera not set!')
    return
  }
  
  const currentTransform = Transform.get(virtualCameraEntity)
  
  // Create or update animation component
  if (!CameraAnimation.has(virtualCameraEntity)) {
    CameraAnimation.create(virtualCameraEntity, {
      startY: currentTransform.position.y,
      targetY: targetY,
      isAnimating: true,
      duration: GAME_CONFIG.PLATFORM_RISE_DURATION,
      elapsed: 0
    })
  } else {
    const anim = CameraAnimation.getMutable(virtualCameraEntity)
    anim.startY = currentTransform.position.y
    anim.targetY = targetY
    anim.isAnimating = true
    anim.elapsed = 0
  }
  
  cameraAnimationActive = true
  console.log('📹 Camera animation started:', currentTransform.position.y, '→', targetY)
}

export function createCameraAnimationSystem() {
  return function cameraAnimationSystem(dt: number) {
    if (!virtualCameraEntity) return
    if (!CameraAnimation.has(virtualCameraEntity)) return
    
    const anim = CameraAnimation.get(virtualCameraEntity)
    if (!anim.isAnimating) return
    
    const animMut = CameraAnimation.getMutable(virtualCameraEntity)
    
    // Update elapsed time
    animMut.elapsed += dt
    
    // Calculate progress (0 to 1)
    const progress = Math.min(animMut.elapsed / animMut.duration, 1)
    
    // Easing for smooth movement
    const eased = easeInOutCubic(progress)
    
    // Calculate new Y position
    const newY = animMut.startY + (animMut.targetY - animMut.startY) * eased
    
    // Update camera position
    const transform = Transform.getMutable(virtualCameraEntity)
    transform.position = Vector3.create(
      transform.position.x,
      newY,
      transform.position.z
    )
    
    // Only log at 25%, 50%, 75%, 100%
    const progressPercent = Math.floor(progress * 100)
    if (progressPercent % 25 === 0 && animMut.elapsed > 0.1) {
      console.log(`📹 Camera: ${progressPercent}% (Y: ${newY.toFixed(2)}m)`)
    }
    
    // Check if complete
    if (progress >= 1) {
      animMut.isAnimating = false
      cameraAnimationActive = false
      console.log('✅ Camera reached top!')
    }
  }
}

// Easing function
function easeInOutCubic(t: number): number {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2
}

// Reset camera to starting position
export function resetCameraPosition() {
  if (!virtualCameraEntity || !Transform.has(virtualCameraEntity)) return

  const transform = Transform.getMutable(virtualCameraEntity)
  transform.position = Vector3.create(16, 14, 22) // Reset to slightly closer position
  transform.rotation = Quaternion.fromEulerDegrees(60, 360, 0) // 60° down, 360° horizontal TEST!

  if (CameraAnimation.has(virtualCameraEntity)) {
    const anim = CameraAnimation.getMutable(virtualCameraEntity)
    anim.isAnimating = false
  }

  cameraAnimationActive = false
  console.log('🔄 Camera reset to starting position')
}

