# 🚀 Quick Start - Ball Catcher Game

## Run the Game Right Now!

```bash
npm start
```

Then open: **http://localhost:8000**

## 🎮 How to Play

1. **Click the green glowing box** in the center
2. **Watch the countdown** (3, 2, 1, START!)
3. **Move around** with WASD to collect colorful balls
4. **Get high score** in 30 seconds!

## 📸 Best Camera Setup (Top-Down View)

For that **Diablo-style** experience:

1. **Scroll out** with mouse wheel
2. **Angle down** by right-clicking and dragging mouse
3. Look from above at ~45-60 degree angle

## 🎯 Tips

- **Stay near center** (16, 16) for best coverage
- **Keep moving** - don't let balls pass you
- **Watch the edges** - balls spawn from there
- Each ball = **1 point**

## 📂 What Was Built

✅ **4x4 Parcel Scene** (32x32 meters)  
✅ **Ball Spawning System** - Random spawns every 0.8s  
✅ **Collision Detection** - Touch balls to collect  
✅ **UI System** - Countdown, HUD, Leaderboard  
✅ **Game Loop** - 30 second rounds  
✅ **Leaderboard** - Top 3 players displayed  

## 🔧 Adjust Difficulty

Edit `src/gameManager.ts`:

```typescript
export const GAME_CONFIG = {
  GAME_DURATION: 30,        // ← Change game length
  BALL_SPAWN_INTERVAL: 0.8, // ← Change spawn speed
  BALL_SPEED: 4,             // ← Change ball speed
  MAX_BALLS: 25              // ← Change max balls
}
```

## 📚 Documentation

- **Full Game Manual:** `README_GAME.md`
- **Implementation Details:** `IMPLEMENTATION_SUMMARY.md`
- **Development Plan:** `GAME_PLAN.md`

## 🐛 Troubleshooting

**Game not starting?**
- Check console for errors (F12)
- Make sure you clicked the green box
- Verify `npm start` is running

**Balls not spawning?**
- Game must be in PLAYING state
- Check console logs
- Restart the game

**Can't see UI?**
- Check browser console
- Try refreshing page
- Ensure react-ecs is loaded

## 🎉 You're Ready!

The game is **100% complete and playable**!

Have fun and compete for high scores! 🏆

