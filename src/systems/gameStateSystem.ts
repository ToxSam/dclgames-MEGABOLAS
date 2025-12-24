// Game State System - Manages game flow and countdown
import { engine, Transform } from '@dcl/sdk/ecs'
import { GameState, GameStateEnum, PlatformMovement, PlayerState, PlayerStateEnum } from '../components'
import { getGameState, startPlaying, endGame, GAME_CONFIG, saveScore } from '../gameManager'
import { removeAllBalls } from '../entities/ball'
import { showStartBox } from '../entities/startBox'
import { updateCountdownUI, hideCountdownUI, updateGameHUD, hideGameHUD, showLeaderboard, updatePreGameUI, hidePreGameUI } from '../ui'
import { activateTopDownCamera, deactivateTopDownCamera, getCameraEntity } from '../camera'
import { startPlatformRise, resetPlatform } from './platformAnimationSystem'
import { startCameraAnimation, resetCameraPosition } from './cameraAnimationSystem'
import { checkPlayersOnPlatform } from './playerStateSystem'
import { getPlatformEntity, getInitialPlatformHeight } from '../entities/gamePlatform'
import { getTriggerExpectator, getTriggerDeath, isPlayerInTrigger } from '../entities/triggers'

let countdownTimer = 0
let startBoxEntity: any = null
let startTimer = 0
let preGameTimer = 0

// Check player position using TRIGGER AREAS!
function checkPlayerPositionForGameStart() {
  if (!Transform.has(engine.PlayerEntity)) {
    console.log('❌ No player entity transform!')
    return
  }
  
  const playerTransform = Transform.get(engine.PlayerEntity)
  const playerPos = playerTransform.position
  
  console.log(`🔍 Checking player position: (${playerPos.x.toFixed(2)}, ${playerPos.y.toFixed(2)}, ${playerPos.z.toFixed(2)})`)
  
  // Get the TriggerExpectator area
  const triggerExpectator = getTriggerExpectator()
  
  if (!triggerExpectator) {
    console.log('⚠️ TriggerExpectator not found - cannot check player state!')
    return
  }
  
  // Debug: Show trigger bounds
  if (Transform.has(triggerExpectator)) {
    const triggerTransform = Transform.get(triggerExpectator)
    console.log(`   Trigger pos: (${triggerTransform.position.x.toFixed(2)}, ${triggerTransform.position.y.toFixed(2)}, ${triggerTransform.position.z.toFixed(2)})`)
    console.log(`   Trigger scale: (${triggerTransform.scale.x.toFixed(2)}, ${triggerTransform.scale.y.toFixed(2)}, ${triggerTransform.scale.z.toFixed(2)})`)
  }
  
  // If player is INSIDE TriggerExpectator → SPECTATOR
  // If player is OUTSIDE TriggerExpectator → ALIVE (made it to platform!)
  const isInSpectatorZone = isPlayerInTrigger(playerPos, triggerExpectator)
  
  console.log(`   Is in spectator zone? ${isInSpectatorZone}`)
  
  if (isInSpectatorZone) {
    console.log(`❌ Player is in SPECTATOR ZONE - SPECTATOR!`)
    PlayerState.createOrReplace(engine.PlayerEntity, {
      state: PlayerStateEnum.SPECTATOR,
      wasOnPlatform: false,
      deathTime: 0,
      score: 0
    })
    console.log(`   PlayerState set to SPECTATOR`)
  } else {
    console.log(`✅ Player is OUT of spectator zone - ON PLATFORM - ALIVE!`)
    PlayerState.createOrReplace(engine.PlayerEntity, {
      state: PlayerStateEnum.ALIVE,
      wasOnPlatform: true,
      deathTime: 0,
      score: 0
    })
    console.log(`   PlayerState set to ALIVE`)
  }
  
  // Verify the state was set
  const verifyState = PlayerState.getOrNull(engine.PlayerEntity)
  if (verifyState) {
    console.log(`   ✅ Verified PlayerState: ${verifyState.state === PlayerStateEnum.SPECTATOR ? 'SPECTATOR' : verifyState.state === PlayerStateEnum.ALIVE ? 'ALIVE' : 'DEAD'}`)
  } else {
    console.log(`   ❌ PlayerState not set!`)
  }
}

export function setStartBoxEntity(entity: any) {
  startBoxEntity = entity
}

export function createGameStateSystem() {
  return function gameStateSystem(dt: number) {
    const gameState = getGameState()
    if (!gameState) return
    
    switch (gameState.state) {
      case GameStateEnum.IDLE:
        // Waiting for player to start
        break
        
      case GameStateEnum.PRE_GAME:
        handlePreGame(dt, gameState)
        break
        
      case GameStateEnum.PLATFORM_RISING:
        handlePlatformRising(dt, gameState)
        break
        
      case GameStateEnum.COUNTDOWN:
        handleCountdown(dt, gameState)
        break
        
      case GameStateEnum.PLAYING:
        handlePlaying(dt, gameState)
        break
        
      case GameStateEnum.ENDED:
        handleEnded(gameState)
        break
    }
  }
}

function handlePreGame(dt: number, gameState: any) {
  preGameTimer += dt
  
  // Update pre-game UI with countdown
  const timeLeft = Math.ceil(GAME_CONFIG.PRE_GAME_DURATION - preGameTimer)
  updatePreGameUI(timeLeft)
  
  // When time's up, ALWAYS start platform rise (don't check player position yet!)
  if (preGameTimer >= GAME_CONFIG.PRE_GAME_DURATION) {
    console.log('⏰ Pre-game time up! Platform rising...')
    hidePreGameUI()
    
    // ALWAYS proceed with platform rise
    gameState.state = GameStateEnum.PLATFORM_RISING
    
    const platformEntity = getPlatformEntity()
    if (platformEntity) {
      console.log('🚀 Starting platform animation...')
      startPlatformRise(platformEntity)
      
      // Start camera animation if enabled - camera should rise a bit more than platform for overhead view!
      if (GAME_CONFIG.CAMERA_FOLLOW_PLATFORM) {
        // Get current camera Y position (user may have adjusted it)
        const cameraEntity = getCameraEntity()
        if (cameraEntity && Transform.has(cameraEntity)) {
          const currentCameraY = Transform.get(cameraEntity).position.y
          // Camera rises 1.2x the platform height - sweet spot!
          const cameraRiseAmount = GAME_CONFIG.PLATFORM_RISE_HEIGHT * 1.2 // 8m * 1.2 = 9.6m
          const targetCameraY = currentCameraY + cameraRiseAmount
          console.log(`📹 Starting camera animation: ${currentCameraY.toFixed(2)} → ${targetCameraY.toFixed(2)} (+${cameraRiseAmount}m)`)
          startCameraAnimation(targetCameraY)
        }
      }
    } else {
      console.error('❌ Platform entity not found!')
    }
    
    preGameTimer = 0
  }
}

function handlePlatformRising(dt: number, gameState: any) {
  // Check if platform finished rising
  const platformEntity = getPlatformEntity()
  if (!platformEntity || !PlatformMovement.has(platformEntity)) {
    // No platform or no movement component - skip to countdown
    gameState.state = GameStateEnum.COUNTDOWN
    gameState.countdownValue = 3
    return
  }
  
  const platformMovement = PlatformMovement.get(platformEntity)
  
  if (!platformMovement.isMoving) {
    // Platform reached top - NOW check who made it on the platform!
    console.log('🎯 Platform at top! Checking who made it...')
    checkPlayerPositionForGameStart()
    
    // Start regular countdown!
    gameState.state = GameStateEnum.COUNTDOWN
    gameState.countdownValue = 3
    countdownTimer = 0
  }
}

function handleCountdown(dt: number, gameState: any) {
  // Check if we're waiting to start after showing START!
  if (gameState.countdownValue === -1) {
    startTimer += dt
    if (startTimer >= 1.0) {
      console.log('🚀 Starting game now!')
      
      // Player state already checked when platform finished rising
      
      startPlaying()
      hideCountdownUI()
      startTimer = 0
      return
    }
  }
  
  // Normal countdown logic
  countdownTimer += dt
  
  // Update countdown every second
  if (countdownTimer >= 1.0) {
    countdownTimer = 0
    gameState.countdownValue -= 1
    
    console.log(`⏰ Countdown: ${gameState.countdownValue}`)
    
    // Update UI
    if (gameState.countdownValue > 0) {
      updateCountdownUI(gameState.countdownValue.toString())
    } else if (gameState.countdownValue === 0) {
      updateCountdownUI('START!')
      gameState.countdownValue = -1 // Mark as shown, will wait 1 second
      startTimer = 0
      console.log('📢 START! shown, waiting 1 second before starting...')
    }
  }
}

function handlePlaying(dt: number, gameState: any) {
  // Decrease timer
  gameState.timeRemaining -= dt
  
  // Update HUD
  updateGameHUD(gameState.score, Math.ceil(gameState.timeRemaining))
  
  // Check if time is up
  if (gameState.timeRemaining <= 0) {
    gameState.timeRemaining = 0
    endGame()
  }
}

function handleEnded(gameState: any) {
  // Deactivate top-down camera
  deactivateTopDownCamera()
  
  // Clean up balls
  removeAllBalls()
  
  // Hide HUD
  hideGameHUD()
  
  // Reset platform to ground level
  const platformEntity = getPlatformEntity()
  if (platformEntity) {
    console.log('🔄 Resetting platform to ground...')
    resetPlatform(platformEntity)
  }
  
  // Reset camera to starting position
  resetCameraPosition()
  
  // Save score to leaderboard
  // Note: In a real implementation, we'd get the actual player address
  const playerAddress = 'player_' + Date.now() // Placeholder
  saveScore(playerAddress, gameState.score)
  
  // Show leaderboard
  showLeaderboard()
  
  // Show start box again
  if (startBoxEntity) {
    showStartBox(startBoxEntity)
  }
  
  // Reset to IDLE immediately (leaderboard will remain visible until dismissed)
  gameState.state = GameStateEnum.IDLE
}

