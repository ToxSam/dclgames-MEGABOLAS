// Main UI Export - Combines all UI components with proper reactivity
import ReactEcs, { UiEntity, Label } from '@dcl/sdk/react-ecs'
import { Color4 } from '@dcl/sdk/math'
import { ReactEcsRenderer } from '@dcl/sdk/react-ecs'
import { engine } from '@dcl/sdk/ecs'
import { getGameState, getTopPlayers, resetGame } from '../gameManager'
import { GameStateEnum, PlayerState, PlayerStateEnum } from '../components'

// UI State - now uses functions to trigger re-renders
let uiUpdateTrigger = 0

// Force UI update
function triggerUIUpdate() {
  uiUpdateTrigger++
}

// Countdown state
let countdownValue = 0
let showCountdownFlag = false

// Game HUD state  
let currentScore = 0
let currentTime = 30

// Leaderboard state
let showLeaderboardFlag = false

// Pre-game state (NEW V2!)
let preGameTime = 5
let showPreGameFlag = false

// Initialize UI with reactive rendering
export function setupUI() {
  console.log('🎨 Setting up UI system...')
  
  // Set up the UI renderer to update on every frame
  ReactEcsRenderer.setUiRenderer(MainUI)
  
  // Add a system to continuously update UI based on game state
  engine.addSystem(() => {
    const gameState = getGameState()
    if (gameState) {
      currentScore = gameState.score
      currentTime = Math.ceil(gameState.timeRemaining)
      
      // Update countdown display during COUNTDOWN state
      if (gameState.state === GameStateEnum.COUNTDOWN && gameState.countdownValue > 0) {
        if (countdownValue !== gameState.countdownValue) {
          countdownValue = gameState.countdownValue
          showCountdownFlag = true
          triggerUIUpdate()
        }
      }
    }
  })
  
  console.log('✅ UI system initialized')
}

// Main UI Component - renders all UI elements
function MainUI() {
  return [
    PreGameUI(),
    CountdownUI(),
    GameHUD(),
    LeaderboardUI()
  ]
}

// Pre-Game UI Component (Get on platform!)
function PreGameUI() {
  if (!showPreGameFlag) return null
  
  return (
    <UiEntity
      uiTransform={{
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        positionType: 'absolute'
      }}
    >
      <Label
        value="GET READY!"
        fontSize={60}
        color={Color4.Yellow()}
        textAlign="middle-center"
        uiTransform={{ margin: { bottom: 20 } }}
      />
      <Label
        value="Step on the platform!"
        fontSize={40}
        color={Color4.White()}
        textAlign="middle-center"
        uiTransform={{ margin: { bottom: 30 } }}
      />
      <Label
        value={`${preGameTime}`}
        fontSize={100}
        color={preGameTime <= 2 ? Color4.Red() : Color4.Yellow()}
        textAlign="middle-center"
      />
    </UiEntity>
  )
}

// Countdown UI Component
function CountdownUI() {
  if (!showCountdownFlag) return null
  
  const displayText = countdownValue === -1 ? 'START!' : countdownValue.toString()
  
  return (
    <UiEntity
      uiTransform={{
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        positionType: 'absolute'
      }}
    >
      <Label
        value={displayText}
        fontSize={120}
        color={Color4.Yellow()}
        textAlign="middle-center"
      />
    </UiEntity>
  )
}

// Game HUD Component  
function GameHUD() {
  const gameState = getGameState()
  if (!gameState || gameState.state !== GameStateEnum.PLAYING) return null
  
  // Check if player is dead or spectator
  const playerState = PlayerState.getOrNull(engine.PlayerEntity)
  const isDead = playerState ? playerState.state === PlayerStateEnum.DEAD : false
  const isSpectator = playerState ? playerState.state === PlayerStateEnum.SPECTATOR : false
  
  // Debug logging (only once per second to avoid spam)
  if (Math.random() < 0.02) { // ~2% chance each frame = roughly once per second
    console.log(`🎮 HUD Check: PlayerState=${playerState ? (isDead ? 'DEAD' : isSpectator ? 'SPECTATOR' : 'ALIVE') : 'NULL'}`)
  }
  
  return (
    <UiEntity
      uiTransform={{
        width: '100%',
        height: '100%',
        positionType: 'absolute'
      }}
    >
      {/* Timer Display - Top Right */}
      <UiEntity
        uiTransform={{
          positionType: 'absolute',
          position: { top: '5%', right: '5%' },
          width: 200,
          height: 60,
          padding: 10
        }}
        uiBackground={{
          color: Color4.create(0, 0, 0, 0.7)
        }}
      >
        <Label
          value={`Time: ${currentTime}s`}
          fontSize={32}
          color={currentTime <= 5 ? Color4.Red() : Color4.White()}
          textAlign="middle-right"
        />
      </UiEntity>
      
      {/* Score Display - Below Timer */}
      <UiEntity
        uiTransform={{
          positionType: 'absolute',
          position: { top: '15%', right: '5%' },
          width: 200,
          height: 60,
          padding: 10
        }}
        uiBackground={{
          color: isDead || isSpectator ? Color4.create(1, 0, 0, 0.7) : Color4.create(0, 0, 0, 0.7)
        }}
      >
        <Label
          value={isDead ? '💀 DEAD' : isSpectator ? '👁️ SPECTATOR' : `Score: ${currentScore}`}
          fontSize={32}
          color={isDead || isSpectator ? Color4.Red() : Color4.Yellow()}
          textAlign="middle-right"
        />
      </UiEntity>
      
      {/* Center message for dead/spectator players */}
      {isDead && (
        <UiEntity
          uiTransform={{
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            positionType: 'absolute',
            padding: 20
          }}
        >
          <UiEntity
            uiTransform={{
              width: 500,
              height: 200,
              padding: 30
            }}
            uiBackground={{
              color: Color4.create(1, 0, 0, 0.8)
            }}
          >
            <Label
              value="💀 YOU DIED!\n\nYou fell off the platform!\nYou're out this round."
              fontSize={36}
              color={Color4.White()}
              textAlign="middle-center"
            />
          </UiEntity>
        </UiEntity>
      )}
      
      {isSpectator && (
        <UiEntity
          uiTransform={{
            width: '100%',
            height: '100%',
            justifyContent: 'center',
            alignItems: 'center',
            positionType: 'absolute',
            padding: 20
          }}
        >
          <UiEntity
            uiTransform={{
              width: 500,
              height: 200,
              padding: 30
            }}
            uiBackground={{
              color: Color4.create(0.5, 0.5, 0.5, 0.8)
            }}
          >
            <Label
              value="👁️ SPECTATING\n\nYou didn't make it to the platform!\nWatch the game from here."
              fontSize={36}
              color={Color4.White()}
              textAlign="middle-center"
            />
          </UiEntity>
        </UiEntity>
      )}
    </UiEntity>
  )
}

// Leaderboard UI Component
function LeaderboardUI() {
  if (!showLeaderboardFlag) return null
  
  const topPlayers = getTopPlayers(3)
  
  return (
    <UiEntity
      uiTransform={{
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        positionType: 'absolute'
      }}
      uiBackground={{
        color: Color4.create(0, 0, 0, 0.8)
      }}
    >
      <UiEntity
        uiTransform={{
          width: 600,
          height: 500,
          flexDirection: 'column',
          alignItems: 'center',
          padding: 30
        }}
        uiBackground={{
          color: Color4.create(0.1, 0.1, 0.2, 0.95)
        }}
      >
        {/* Title */}
        <Label
          value="🏆 LEADERBOARD 🏆"
          fontSize={48}
          color={Color4.Yellow()}
          textAlign="middle-center"
          uiTransform={{ margin: { bottom: 30 } }}
        />
        
        {/* Top Players */}
        {topPlayers.length === 0 ? (
          <Label
            value="No scores yet!"
            fontSize={24}
            color={Color4.White()}
            textAlign="middle-center"
          />
        ) : (
          topPlayers.map((player, index) => (
            <UiEntity
              key={`player-${index}`}
              uiTransform={{
                width: '90%',
                height: 80,
                margin: { bottom: 15 },
                padding: 15,
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
              uiBackground={{
                color: index === 0 
                  ? Color4.create(1, 0.84, 0, 0.3)  // Gold for 1st
                  : index === 1
                  ? Color4.create(0.75, 0.75, 0.75, 0.3)  // Silver for 2nd
                  : Color4.create(0.8, 0.5, 0.2, 0.3)  // Bronze for 3rd
              }}
            >
              <Label
                value={`#${index + 1}`}
                fontSize={32}
                color={Color4.White()}
                textAlign="middle-left"
              />
              <Label
                value={`Score: ${player.score}`}
                fontSize={28}
                color={Color4.Yellow()}
                textAlign="middle-center"
              />
            </UiEntity>
          ))
        )}
        
        {/* Play Again Button */}
        <UiEntity
          uiTransform={{
            width: 250,
            height: 60,
            margin: { top: 30 },
            padding: 10
          }}
          uiBackground={{
            color: Color4.Green()
          }}
          onMouseDown={() => {
            console.log('Play Again clicked')
            hideLeaderboard()
            resetGame()
          }}
        >
          <Label
            value="PLAY AGAIN"
            fontSize={24}
            color={Color4.White()}
            textAlign="middle-center"
          />
        </UiEntity>
      </UiEntity>
    </UiEntity>
  )
}

// UI Control Functions
export function updateCountdownUI(text: string) {
  console.log('📺 Updating countdown UI:', text)
  
  if (text === 'START!') {
    countdownValue = -1
  } else {
    countdownValue = parseInt(text) || 0
  }
  
  showCountdownFlag = true
  triggerUIUpdate()
}

export function hideCountdownUI() {
  console.log('📺 Hiding countdown UI')
  showCountdownFlag = false
  triggerUIUpdate()
}

export function updateGameHUD(score: number, time: number) {
  currentScore = score
  currentTime = time
  triggerUIUpdate()
}

export function hideGameHUD() {
  // HUD automatically hides when game state changes
  triggerUIUpdate()
}

export function showLeaderboard() {
  console.log('📺 Showing leaderboard')
  showLeaderboardFlag = true
  triggerUIUpdate()
}

export function hideLeaderboard() {
  console.log('📺 Hiding leaderboard')
  showLeaderboardFlag = false
  triggerUIUpdate()
}

export function updatePreGameUI(time: number) {
  preGameTime = time
  showPreGameFlag = true
  triggerUIUpdate()
}

export function hidePreGameUI() {
  showPreGameFlag = false
  triggerUIUpdate()
}
