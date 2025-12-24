# Ball Catcher Game - Implementation Plan (ARCHIVED - See GAME_PLAN_V2.md for latest)

## ⚠️ NOTE: This is the original plan. See GAME_PLAN_V2.md for the updated ELEVATED PLATFORM version!

---

# Original Ball Catcher Game - Implementation Plan

## 🎮 Game Concept
A fast-paced ball-catching game where players collect balls that spawn randomly and move towards them. Players compete for the highest score in 30 seconds, with a leaderboard showing the top 3 players.

## ✅ Feasibility Assessment
**100% DOABLE** - All features are supported by Decentraland SDK 7:
- ✅ 4x4 parcel configuration (scene.json modification)
- ✅ Dynamic entity spawning (balls)
- ✅ Movement systems (ball physics)
- ✅ Collision detection (player-ball interaction)
- ✅ UI elements (countdown, timer, score, leaderboard)
- ✅ Player data tracking (scores, rankings)
- ✅ Interactive 3D objects (start box)

---

## 📋 Implementation Phases

### **Phase 1: Scene Configuration** ⚙️
**Estimated Time: 5 minutes**

#### Tasks:
1. **Expand to 4x4 Parcels**
   - Modify `scene.json` to include 16 parcels (0,0 to 3,3)
   - Update spawn points for center positioning
   - Adjust camera target

2. **Install Dependencies**
   - Install `dcl-ui-toolkit` for UI components
   - Verify SDK 7 dependencies

3. **Setup Top-Down Camera (Diablo-style)**
   - Use CameraMode.CT_FIRST_PERSON with locked rotation
   - Position camera above player looking down
   - Angle approximately 45-60 degrees for isometric view
   - Lock camera rotation to prevent player control

**Files to Modify:**
- `scene.json`
- `package.json`
- `src/camera.ts` (new file)

---

### **Phase 2: Core Game Structure** 🏗️
**Estimated Time: 30 minutes**

#### Tasks:
1. **Create Game Manager Component**
   - Game states: IDLE, COUNTDOWN, PLAYING, ENDED
   - Timer management (30 seconds)
   - Score tracking
   - Player data storage

2. **Define Custom Components**
   - `Ball` component (velocity, direction, speed)
   - `GameState` component (state, timer, score)
   - `PlayerScore` component (playerAddress, score, timestamp)

3. **Create Systems**
   - `BallMovementSystem` - moves balls towards player
   - `BallSpawnSystem` - spawns balls randomly
   - `CollisionSystem` - detects ball-player collision
   - `TimerSystem` - manages game timer
   - `GameStateSystem` - manages game flow

**Files to Create:**
- `src/components.ts`
- `src/systems.ts`
- `src/gameManager.ts`

---

### **Phase 3: 3D Elements** 🎨
**Estimated Time: 20 minutes**

#### Tasks:
1. **Start Box**
   - Create interactive 3D box
   - Add pointer events
   - Add hover text: "Press E to Start Game"
   - Position at center of scene (8, 1, 8)

2. **Ball Entities**
   - Use sphere mesh renderer
   - Add material (bright colors for visibility)
   - Add collision box
   - Random spawn positions within scene bounds
   - Calculate direction vector to player on spawn

3. **Ground/Environment**
   - Add ground plane (optional)
   - Add boundary markers
   - Add decorative elements (optional)

**Files to Create/Modify:**
- `src/entities/startBox.ts`
- `src/entities/ball.ts`
- `src/entities/environment.ts`

---

### **Phase 4: Ball Mechanics** ⚽
**Estimated Time: 30 minutes**

#### Tasks:
1. **Ball Spawning Logic**
   - Random positions within scene bounds (0-32, 0-32)
   - Random Y height (between 1-5 meters)
   - Spawn rate: every 0.5-1 second during game
   - Max balls on screen: 20-30

2. **Ball Movement**
   - Calculate direction to player on spawn (fixed direction)
   - Constant speed movement (3-5 m/s)
   - No tracking after spawn (straight line)
   - Remove ball if out of bounds

3. **Ball Collection**
   - Collision detection with player (radius check)
   - Visual/audio feedback on collection
   - Increment score
   - Remove collected ball

**Files to Create:**
- `src/systems/ballSpawnSystem.ts`
- `src/systems/ballMovementSystem.ts`
- `src/systems/collisionSystem.ts`
- `src/utils/ballFactory.ts`

---

### **Phase 5: UI System** 🖥️
**Estimated Time: 45 minutes**

#### Tasks:
1. **Countdown UI**
   - Large center text: "3", "2", "1", "START!"
   - Each number displays for 1 second
   - Fade in/out animation
   - Auto-hide after START

2. **Game HUD**
   - Score counter (top-left)
   - Timer countdown (top-center): "Time: 30s"
   - Current ball count (optional)
   - Styling: clear, visible, non-intrusive

3. **Leaderboard UI**
   - Display after game ends
   - Show top 3 players:
     - Player avatar/name
     - Score
     - Rank (#1, #2, #3)
   - "Play Again" button
   - Semi-transparent background

4. **UI Toolkit Integration**
   - Use `dcl-ui-toolkit` for counters
   - Custom React components for countdown
   - Custom prompt for leaderboard

**Files to Create:**
- `src/ui/countdown.tsx`
- `src/ui/gameHud.tsx`
- `src/ui/leaderboard.tsx`
- `src/ui/index.tsx` (main UI export)

---

### **Phase 6: Game Logic** 🎯
**Estimated Time: 30 minutes**

#### Tasks:
1. **Game State Machine**
   ```
   IDLE → COUNTDOWN → PLAYING → ENDED → IDLE
   ```

2. **Start Game Flow**
   - Player clicks start box
   - Hide start box
   - Show countdown (3, 2, 1, START!)
   - Start spawning balls
   - Start 30-second timer
   - Show game HUD

3. **During Game**
   - Spawn balls continuously
   - Track player position
   - Detect collisions
   - Update score
   - Update timer
   - Check for game end

4. **End Game Flow**
   - Stop spawning balls
   - Remove remaining balls
   - Hide game HUD
   - Calculate rankings
   - Show leaderboard
   - Show start box again

**Files to Create:**
- `src/gameStateMachine.ts`
- `src/gameLoop.ts`

---

### **Phase 7: Player Data & Leaderboard** 📊
**Estimated Time: 30 minutes**

#### Tasks:
1. **Player Data Tracking**
   - Get player's wallet address
   - Store score in memory
   - Track all players in scene
   - Sort by score (descending)

2. **Leaderboard Logic**
   - Get top 3 players
   - Fetch player avatars (Decentraland API)
   - Display player names
   - Display scores
   - Highlight current player

3. **Data Persistence (Optional)**
   - Store scores in scene memory (session-based)
   - Could add server backend later for global leaderboard

**Files to Create:**
- `src/playerData.ts`
- `src/leaderboard/leaderboardManager.ts`

---

### **Phase 8: Polish & Testing** ✨
**Estimated Time: 30 minutes**

#### Tasks:
1. **Visual Polish**
   - Add particle effects on ball collection
   - Add sound effects (optional)
   - Improve materials/colors
   - Add lighting

2. **Game Balance**
   - Adjust ball spawn rate
   - Adjust ball speed
   - Adjust game duration
   - Test difficulty

3. **UI Polish**
   - Smooth transitions
   - Better colors/styling
   - Responsive layout
   - Clear feedback

4. **Testing**
   - Test single player
   - Test with multiple players
   - Test edge cases
   - Fix bugs

---

## 🎨 UI Elements in Scene

### How to Place UI Elements:

#### **1. Screen-Space UI (2D Overlay)**
```typescript
// Positioned relative to screen (pixels or percentages)
<UiEntity
  uiTransform={{
    positionType: 'absolute',
    position: { top: '10%', left: '10%' },
    width: 200,
    height: 50
  }}
>
  <Label value="Score: 0" fontSize={24} />
</UiEntity>
```

#### **2. World-Space UI (3D Text/Billboards)**
```typescript
// Positioned in 3D world space
import { TextShape } from '@dcl/sdk/ecs'

const text3D = engine.addEntity()
Transform.create(text3D, {
  position: Vector3.create(8, 3, 8)
})
TextShape.create(text3D, {
  text: "START",
  fontSize: 5,
  textColor: Color4.Yellow()
})
```

#### **3. UI Toolkit Components (Overlays)**
```typescript
import * as ui from 'dcl-ui-toolkit'

// Create counter in corner
const scoreCounter = ui.createCounter({
  value: 0,
  xOffset: 10,
  yOffset: 10
})

// Create custom prompt (modal)
const leaderboard = ui.createComponent(ui.CustomPrompt, {
  style: ui.PromptStyles.DARKSLANTED
})
```

---

## 📁 Final File Structure

```
FirstGamePrototype/
├── src/
│   ├── index.ts                    # Main entry point
│   ├── components.ts               # Custom ECS components
│   ├── gameManager.ts              # Core game manager
│   ├── gameStateMachine.ts         # State management
│   ├── playerData.ts               # Player tracking
│   ├── entities/
│   │   ├── startBox.ts            # Start game box
│   │   ├── ball.ts                # Ball factory
│   │   └── environment.ts         # Ground/decorations
│   ├── systems/
│   │   ├── ballSpawnSystem.ts     # Ball spawning logic
│   │   ├── ballMovementSystem.ts  # Ball movement
│   │   ├── collisionSystem.ts     # Collision detection
│   │   ├── timerSystem.ts         # Game timer
│   │   └── gameStateSystem.ts     # State management
│   ├── ui/
│   │   ├── countdown.tsx          # Countdown overlay
│   │   ├── gameHud.tsx           # Score/timer HUD
│   │   ├── leaderboard.tsx       # Leaderboard modal
│   │   └── index.tsx             # Main UI export
│   ├── utils/
│   │   ├── ballFactory.ts        # Ball creation helpers
│   │   ├── collision.ts          # Collision helpers
│   │   └── math.ts               # Math utilities
│   └── leaderboard/
│       └── leaderboardManager.ts  # Leaderboard logic
├── assets/
│   └── (any custom models/textures)
├── scene.json                     # Scene configuration
└── package.json                   # Dependencies
```

---

## 🚀 Next Steps

1. **Start with Phase 1** - Scene configuration (quick win!)
2. **Move to Phase 2** - Build core structure
3. **Implement Phase 3-4** - Get balls spawning and moving
4. **Add Phase 5** - Create UI
5. **Complete Phase 6-7** - Game logic and leaderboard
6. **Polish in Phase 8** - Make it beautiful!

---

## 💡 Key Technical Notes

### Player Position Tracking
```typescript
import { Transform } from '@dcl/sdk/ecs'
import { getPlayerPosition } from '@dcl/sdk/players'

// Get player position in system
const playerPos = getPlayerPosition()
```

### Ball Direction Calculation
```typescript
import { Vector3 } from '@dcl/sdk/math'

// Calculate direction from ball to player (fixed on spawn)
function calculateDirection(ballPos: Vector3, playerPos: Vector3): Vector3 {
  const direction = Vector3.subtract(playerPos, ballPos)
  return Vector3.normalize(direction)
}
```

### Collision Detection
```typescript
function isColliding(pos1: Vector3, pos2: Vector3, radius: number): boolean {
  const distance = Vector3.distance(pos1, pos2)
  return distance < radius
}
```

### Multiplayer Considerations
- Each player sees their own score
- Leaderboard is shared across all players
- Ball spawns are synchronized (server-authoritative)
- Use MessageBus for player communication (optional)

---

## 🎯 Success Criteria

- ✅ Scene is 4x4 parcels
- ✅ Balls spawn and move towards player
- ✅ Score increases when touching balls
- ✅ Start box triggers countdown
- ✅ 30-second game timer works
- ✅ Leaderboard shows top 3 players
- ✅ UI is clear and functional
- ✅ Game can be replayed

---

## 🔧 Troubleshooting Tips

1. **Balls not spawning?** - Check spawn system is added to engine
2. **Collision not working?** - Verify collision radius and player position
3. **UI not showing?** - Check ReactEcsRenderer.setUiRenderer() is called
4. **Leaderboard empty?** - Verify player data is being stored
5. **Performance issues?** - Limit max balls, optimize collision checks

---

## 📚 Reference Documentation

- SDK 7 Complete Reference: `dclcontext/sdk7-complete-reference.md`
- SDK 7 Examples: `dclcontext/sdk7-examples.mdc`
- UI Reference: `dclcontext/ui.mdc`
- Utils Reference: `dclcontext/utils.mdc`

---

**Ready to start coding? Let me know which phase you want to tackle first! 🚀**

