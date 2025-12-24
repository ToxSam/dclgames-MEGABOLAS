// Ball Spawn System - Spawns balls during gameplay
import { engine, Transform } from '@dcl/sdk/ecs'
import { Vector3 } from '@dcl/sdk/math'
import { GameStateEnum } from '../components'
import { getGameState, GAME_CONFIG } from '../gameManager'
import { createBall, activeBalls, getRandomSpawnPosition } from '../entities/ball'
import { getPlatformHeight, getPlatformEntity } from '../entities/gamePlatform'

let spawnTimer = 0

export function createBallSpawnSystem() {
  return function ballSpawnSystem(dt: number) {
    const gameState = getGameState()
    if (!gameState) return
    
    // Only spawn during PLAYING state
    if (gameState.state !== GameStateEnum.PLAYING) {
      spawnTimer = 0
      gameHeight = 0 // Reset when not playing
      return
    }
    
    // Calculate difficulty multiplier based on time remaining
    // Early game (30s) = easy, Late game (0s) = hard
    const timeElapsed = GAME_CONFIG.GAME_DURATION - gameState.timeRemaining
    const difficultyProgress = timeElapsed / GAME_CONFIG.GAME_DURATION // 0.0 to 1.0
    
    // Calculate dynamic spawn interval (starts slow, gets INSANE)
    // Start: 0.8s, End: 0.15s (WAY MORE BALLS!)
    const currentSpawnInterval = GAME_CONFIG.BALL_SPAWN_INTERVAL * (1 - difficultyProgress * 0.8)
    
    // Check if we've reached max balls
    if (activeBalls.length >= GAME_CONFIG.MAX_BALLS) {
      return
    }
    
    // Increment spawn timer
    spawnTimer += dt
    
    // Spawn a ball at dynamic interval
    if (spawnTimer >= currentSpawnInterval) {
      spawnTimer = 0
      spawnBall(difficultyProgress)
    }
  }
}

// Store the game height when game starts (platform's elevated position!)
let gameHeight = 0

function spawnBall(difficultyProgress: number) {
  // Use the PLATFORM HEIGHT from when game started (not player position!)
  // This way balls always spawn at the game level, even if player is spectator
  if (gameHeight === 0) {
    // Get platform's current elevated height
    const platformY = getPlatformHeight()
    // Add offset for where players stand on top of platform
    gameHeight = platformY + 6 // Platform pivot + player height offset
    console.log(`⚽ Ball spawn height locked to: ${gameHeight.toFixed(2)}m (platform level)`)
  }
  
  // Random chance for SPECIAL BOSS BALL!
  const isBossBall = Math.random() < 0.15 // 15% chance
  
  let sizeMultiplier: number
  let speedMultiplier: number
  let isBoss = false
  
  if (isBossBall) {
    // BOSS BALL - Always huge and super fast!
    sizeMultiplier = 1.8 + Math.random() * 0.3 // 180-210% size
    speedMultiplier = 2.5 + Math.random() * 0.5 // 2.5-3x speed
    isBoss = true
  } else {
    // Normal difficulty scaling
    // Size: 100% → 150% (grows over time)
    sizeMultiplier = 1.0 + (difficultyProgress * 0.5)
    
    // Speed: 100% → 300% (TRIPLES by end!)
    speedMultiplier = 1.0 + (difficultyProgress * 2.0)
  }
  
  // Get platform's actual position (not hardcoded center!)
  const platformEntity = getPlatformEntity()
  let platformCenterX = GAME_CONFIG.SCENE_CENTER
  let platformCenterZ = GAME_CONFIG.SCENE_CENTER
  
  if (platformEntity && Transform.has(platformEntity)) {
    const platformTransform = Transform.get(platformEntity)
    platformCenterX = platformTransform.position.x
    platformCenterZ = platformTransform.position.z
  }
  
  // Get random spawn position around the platform (not scene edges!)
  const spawnRadius = 12 // Spawn 12m away from platform center
  const angle = Math.random() * Math.PI * 2 // Random angle
  const spawnX = platformCenterX + Math.cos(angle) * spawnRadius
  const spawnZ = platformCenterZ + Math.sin(angle) * spawnRadius
  
  // Spawn at chest height at the PLATFORM level (not spectator level!)
  const spawnPosition = Vector3.create(
    spawnX,
    gameHeight + 1 + Math.random() * 0.5, // Chest height ± 0.5m
    spawnZ
  )
  
  // Calculate direction towards platform center at game height
  const platformCenter = Vector3.create(
    platformCenterX,
    gameHeight + 1, // Chest height at platform level
    platformCenterZ
  )
  
  // Add some randomness to target position
  const randomOffset = Vector3.create(
    (Math.random() - 0.5) * 6, // Smaller offset now that we're targeting platform
    0,
    (Math.random() - 0.5) * 6
  )
  
  const targetPosition = Vector3.add(platformCenter, randomOffset)
  
  // Calculate direction vector
  const direction = Vector3.subtract(targetPosition, spawnPosition)
  
  // Create ball with DYNAMIC size and speed!
  const ballSpeed = GAME_CONFIG.BALL_SPEED * speedMultiplier
  const ballEntity = createBall(spawnPosition, direction, ballSpeed, sizeMultiplier, isBoss)
  
  // Log boss balls always, regular balls occasionally
  if (isBoss) {
    console.log(`💀 BOSS BALL! Size: ${(sizeMultiplier * 100).toFixed(0)}% | Speed: ${(speedMultiplier * 100).toFixed(0)}%`)
  } else if (activeBalls.length % 15 === 1) {
    console.log(`⚽ Balls: ${activeBalls.length} | Size: ${(sizeMultiplier * 100).toFixed(0)}% | Speed: ${(speedMultiplier * 100).toFixed(0)}%`)
  }
}

// Reset ball spawn height when game ends
export function resetBallSpawnHeight() {
  gameHeight = 0
  console.log('🔄 Ball spawn height reset')
}

// NEW: Spawn ball at specific height (for platform)
export function spawnBallAtHeight(height: number) {
  const basePosition = getRandomSpawnPosition()
  // Create new position with platform height
  const spawnPosition = Vector3.create(
    basePosition.x,
    height + Math.random() * 2, // Platform height + random offset
    basePosition.z
  )
  
  const sceneCenter = Vector3.create(
    GAME_CONFIG.SCENE_CENTER,
    height,
    GAME_CONFIG.SCENE_CENTER
  )
  
  const randomOffset = Vector3.create(
    (Math.random() - 0.5) * 10,
    0,
    (Math.random() - 0.5) * 10
  )
  
  const targetPosition = Vector3.add(sceneCenter, randomOffset)
  const direction = Vector3.subtract(targetPosition, spawnPosition)
  
  createBall(spawnPosition, direction, GAME_CONFIG.BALL_SPEED)
}

