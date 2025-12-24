# 🎮 Ball Catcher Game

A fast-paced multiplayer ball-catching game for Decentraland! Collect as many balls as you can in 30 seconds and compete for the top spot on the leaderboard.

## 🎯 Game Overview

**Objective:** Catch as many colored balls as possible within 30 seconds!

### How It Works:
1. **Start the Game:** Click the glowing green box in the center of the scene
2. **Countdown:** Watch for the "3, 2, 1, START!" countdown
3. **Collect Balls:** Balls spawn randomly around the edges and move towards you in a straight line
4. **Score Points:** Walk into the balls to collect them - each ball = 1 point
5. **Race the Clock:** You have 30 seconds to get the highest score
6. **Leaderboard:** After the game ends, see how you rank against other players!

## 🕹️ Controls

- **WASD or Arrow Keys** - Move your avatar
- **Mouse** - Look around
- **Mouse Wheel** - Zoom in/out (for better top-down view)
- **E Key** - Interact with the start box

## 📸 Camera Tips

For the best **Diablo-style top-down experience**:
1. Zoom out using your **mouse wheel**
2. Angle the camera down by holding **right-click** and moving the mouse
3. Find your preferred viewing angle that gives you the best gameplay perspective

The game is designed to work well from any camera angle, so adjust to your preference!

## 🎨 Features

- ✅ **4x4 Parcel Scene** (32x32 meters of gameplay area)
- ✅ **Dynamic Ball Spawning** - Balls appear randomly and move in fixed directions
- ✅ **Colorful Visuals** - Balls in multiple vibrant colors with glowing effects
- ✅ **Real-time Score Tracking** - See your score update instantly
- ✅ **30-Second Timer** - Fast-paced rounds keep the action intense
- ✅ **Multiplayer Leaderboard** - Compete with other players in the scene
- ✅ **Top 3 Display** - Show off when you reach the podium!
- ✅ **Instant Replay** - Click "Play Again" to jump back into action

## 🏗️ Technical Details

### Built With:
- **Decentraland SDK 7** - Latest ECS architecture
- **dcl-ui-toolkit** - Professional UI components
- **React ECS** - Reactive UI system
- **TypeScript** - Type-safe game logic

### Architecture:
- **Entity-Component-System (ECS)** - High-performance game architecture
- **Custom Components** - Ball physics, game state, player scores
- **Systems** - Ball spawning, movement, collision detection, game state management
- **UI Layers** - Countdown, HUD, and leaderboard interfaces

## 🚀 Running the Game

### Development Mode:
```bash
npm start
```
This starts a local preview at `http://localhost:8000`

### Build for Deployment:
```bash
npm run build
```

### Deploy to Decentraland:
```bash
npm run deploy
```

## 🎮 Game Mechanics

### Ball Behavior:
- **Spawn Rate:** New ball every 0.8 seconds
- **Max Balls:** Up to 25 balls on screen simultaneously
- **Ball Speed:** 4 meters per second
- **Spawn Location:** Random positions on scene edges (at heights 1-4m)
- **Movement:** Straight line towards scene center with randomization
- **Collection Radius:** 1 meter from player

### Scoring:
- **Each Ball:** 1 point
- **No Penalties:** Missing balls doesn't reduce your score
- **Strategy:** Position yourself centrally for best coverage

### Leaderboard:
- **Top 3 Players:** Displayed after each game
- **Session-Based:** Scores persist during the current session
- **Rank Display:** Gold, Silver, and Bronze styling for #1, #2, #3

## 📁 Project Structure

```
FirstGamePrototype/
├── src/
│   ├── index.ts                  # Main entry point
│   ├── components.ts             # ECS components (Ball, GameState, etc.)
│   ├── gameManager.ts            # Game state management
│   ├── camera.ts                 # Camera setup
│   ├── entities/
│   │   ├── startBox.ts          # Interactive start box
│   │   ├── ball.ts              # Ball factory and management
│   │   └── environment.ts       # Ground and boundaries
│   ├── systems/
│   │   ├── gameStateSystem.ts   # Game flow and countdown
│   │   ├── ballSpawnSystem.ts   # Ball spawning logic
│   │   ├── ballMovementSystem.ts # Ball physics
│   │   └── collisionSystem.ts   # Player-ball collision
│   └── ui/
│       └── index.tsx            # All UI components
├── scene.json                    # Scene configuration (4x4 parcels)
└── package.json                  # Dependencies
```

## 🎨 Customization

### Adjust Game Difficulty:
Edit `GAME_CONFIG` in `src/gameManager.ts`:
```typescript
export const GAME_CONFIG = {
  GAME_DURATION: 30,           // Game length in seconds
  BALL_SPAWN_INTERVAL: 0.8,    // Time between spawns
  BALL_SPEED: 4,                // Ball movement speed
  MAX_BALLS: 25,                // Max balls on screen
  BALL_COLLISION_RADIUS: 1.0,  // Collection distance
}
```

### Change Visual Style:
- **Ball Colors:** Edit colors array in `src/entities/ball.ts`
- **Start Box:** Modify appearance in `src/entities/startBox.ts`
- **UI Colors:** Update UI components in `src/ui/index.tsx`

## 🐛 Troubleshooting

### Balls not appearing?
- Check console for errors
- Ensure game state is "PLAYING"
- Verify ball spawn system is running

### Score not updating?
- Check collision detection radius
- Verify player position tracking
- Look for collision messages in console

### UI not showing?
- Confirm `setupUI()` is called
- Check React renderer initialization
- Verify UI state variables

### Camera not top-down?
- Manually adjust camera with mouse
- Use mouse wheel to zoom out
- Right-click and drag to angle down

## 🎯 Tips for High Scores

1. **Stay Central:** Position yourself near the center (16, 16) for maximum coverage
2. **Watch the Edges:** Balls spawn from scene edges, so scan the perimeter
3. **Keep Moving:** Don't stay still - actively pursue balls
4. **Learn Patterns:** Balls move towards center, predict their paths
5. **Don't Chase:** Let balls come to you while positioning strategically

## 🏆 Leaderboard

- **Session-Based:** Scores are tracked for the current play session
- **Top 3 Display:** Only the best 3 players are shown
- **Your Rank:** See where you place among all players
- **Play Again:** Compete to improve your ranking

## 📊 Performance

- **Optimized Spawning:** Max 25 balls prevents performance issues
- **Efficient Collision:** Distance-based checks for fast detection
- **Cleanup System:** Removes balls that go out of bounds
- **Smooth UI:** Reactive updates without frame drops

## 🔮 Future Enhancements

Potential additions (not yet implemented):
- ⭐ Power-ups (speed boost, score multiplier)
- ⭐ Different ball types (worth different points)
- ⭐ Particle effects on collection
- ⭐ Sound effects and music
- ⭐ Difficulty levels
- ⭐ Global persistent leaderboard
- ⭐ Player avatars on leaderboard
- ⭐ Combo system for consecutive catches

## 📝 Notes

- **Camera Control:** Players have full control over their camera angle
- **Multiplayer:** Game works in multiplayer scenes, each player gets their own experience
- **Performance:** Optimized for smooth gameplay even with many players
- **Compatibility:** Works in both browser and desktop Decentraland clients

## 🎉 Credits

Built with Decentraland SDK 7 and passion for fun, arcade-style gameplay!

---

**Have fun and may the highest scorer win! 🏆**

