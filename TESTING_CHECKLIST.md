# 🧪 Ball Catcher V2 - Testing Checklist

Use this checklist to verify all features are working correctly!

---

## 🔧 Pre-Test Setup

- [ ] **StartCube exists** in Creator Hub with name "StartCube"
- [ ] **Game Platform exists** in Creator Hub with name "Game Platform"
- [ ] Both entities have GLTF models assigned
- [ ] StartCube has a collider for interaction
- [ ] Project builds successfully (`npm run build`)
- [ ] Testing in Creator Hub (NOT `npm start`)

---

## ✅ Test Scenarios

### 1. Initial Scene Load
- [ ] Scene loads without errors
- [ ] Camera is in fixed top-down position (50° angle)
- [ ] Camera doesn't follow player movement (fixed position)
- [ ] StartCube is visible in the scene
- [ ] Game Platform is visible at ground level
- [ ] No balls are spawning yet

### 2. Game Start (Click StartCube)
- [ ] Can interact with StartCube (hover + E or click)
- [ ] "GET READY! Step on the platform!" appears
- [ ] Countdown shows: 5, 4, 3, 2, 1
- [ ] Countdown is yellow (changes to red at 2 or less)
- [ ] StartCube disappears during countdown
- [ ] Have 5 seconds to move onto platform

### 3. Platform Detection (During Pre-Game)
**Test A: Player ON platform**
- [ ] Stand on Game Platform during countdown
- [ ] Console shows "Player [address] is on the platform"
- [ ] Player state becomes ALIVE

**Test B: Player OFF platform**
- [ ] Stay off platform during countdown
- [ ] Console shows player is off platform
- [ ] Player becomes SPECTATOR
- [ ] Game ends immediately (spectators don't play)

### 4. Platform Rising (After Pre-Game)
- [ ] Platform starts rising smoothly
- [ ] Rise takes approximately 4 seconds
- [ ] Platform reaches ~8 meters height
- [ ] No jerky movements or glitches
- [ ] Player moves up with platform

### 5. Camera Animation
- [ ] Camera starts moving up with platform
- [ ] Camera maintains 50° angle throughout
- [ ] Camera movement is smooth (no jitter)
- [ ] Camera maintains fixed horizontal position
- [ ] Player movement doesn't affect camera
- [ ] Camera finishes at correct height

### 6. Game Start Countdown
- [ ] After platform reaches top, "3" appears
- [ ] Then "2" appears
- [ ] Then "1" appears
- [ ] Then "START!" appears
- [ ] "START!" shows for ~1 second
- [ ] Game HUD appears after "START!"

### 7. Gameplay (30 Seconds)
- [ ] Balls spawn from scene edges
- [ ] Balls spawn at platform height (not ground level)
- [ ] Balls move toward scene center
- [ ] Balls are visible and have correct color
- [ ] Touching balls increases score
- [ ] Score counter updates in real-time
- [ ] Timer counts down from 30
- [ ] Timer updates every second
- [ ] Player can move freely on platform

### 8. Fall Detection
**Test: Intentionally fall off platform**
- [ ] Jump/walk off platform edge
- [ ] Console shows "Player [address] fell off the platform!"
- [ ] Player state changes to DEAD
- [ ] (Future: Player excluded from scoring)

### 9. Game End (After 30 Seconds)
- [ ] Game stops automatically at 0 seconds
- [ ] All balls disappear from scene
- [ ] Game HUD disappears
- [ ] Leaderboard appears
- [ ] Leaderboard shows top 3 players
- [ ] Only ALIVE players appear on leaderboard
- [ ] DEAD and SPECTATOR players excluded
- [ ] Player scores are accurate
- [ ] StartCube reappears
- [ ] Can click StartCube to play again

### 10. Multiple Rounds
- [ ] Click StartCube again after game ends
- [ ] All phases repeat correctly
- [ ] Scores reset for new round
- [ ] Platform resets to ground level
- [ ] Camera resets to initial position
- [ ] Previous round data cleared

---

## 🐛 Debug Console Messages to Check

Look for these key messages in the console:

### Initialization
```
🎮 Ball Catcher Game V2 - ELEVATED PLATFORM EDITION!
Step 1: Setting up camera...
✅ Camera setup complete
Step 3: Finding Game Platform...
✅ Game Platform found and configured!
🎉 Ball Catcher Game V2 - READY TO PLAY!
```

### Pre-Game Phase
```
🎉 START BOX CLICKED!
Game starting - PRE_GAME phase (get on platform!)
Player [address] is on the platform.
```

### Platform Rising
```
⏰ Pre-game time up! Checking platform...
✅ Starting platform rise!
Starting platform rise animation...
Starting camera animation to follow platform...
```

### Game Start
```
🎯 Platform at top! Starting countdown!
⏰ Countdown: 3
⏰ Countdown: 2
⏰ Countdown: 1
📢 START! shown, waiting 1 second before starting...
🚀 Starting game now!
```

### Gameplay
```
Creating ball at position...
Player collided with ball! Score: X
```

### Fall Detection
```
Player [address] fell off the platform!
```

### Game End
```
Game ended
```

---

## ⚠️ Common Issues & Solutions

### Issue: StartCube not interactive
- **Check:** Does it have a MeshCollider?
- **Fix:** Add `MeshCollider.setBox()` in Creator Hub

### Issue: "Game Platform not found"
- **Check:** Is entity named exactly "Game Platform"?
- **Fix:** Rename entity in Creator Hub

### Issue: Platform doesn't rise
- **Check:** Does GamePlatform component exist?
- **Fix:** Verify `findGamePlatform()` in console logs

### Issue: Camera doesn't move
- **Check:** Is `CAMERA_FOLLOW_PLATFORM` set to `true`?
- **Fix:** Update `GAME_CONFIG` in `gameManager.ts`

### Issue: Balls spawn at ground level
- **Check:** Is `getPlatformHeight()` returning correct value?
- **Fix:** Verify platform position in Transform component

### Issue: Player always SPECTATOR
- **Check:** Is collision detection working?
- **Fix:** Adjust `PLATFORM_DETECTION_MARGIN` in config

### Issue: Camera shakes/jitters
- **Check:** Is camera following player?
- **Fix:** Ensure camera position is fixed (not following)

### Issue: Leaderboard shows dead players
- **Check:** Is filtering logic correct in UI?
- **Fix:** Verify `PlayerState` checks in `LeaderboardUI`

---

## 📊 Performance Checks

- [ ] Frame rate stays stable (check F3 debug info)
- [ ] No memory leaks after multiple rounds
- [ ] Ball spawning doesn't lag
- [ ] Max 25 balls on screen (check console)
- [ ] Smooth animations throughout

---

## 🎯 Final Acceptance Criteria

**The game is ready when:**

✅ All test scenarios pass  
✅ No critical console errors  
✅ Gameplay feels smooth and responsive  
✅ All animations work correctly  
✅ Player states tracked accurately  
✅ Leaderboard shows correct data  
✅ Multiple rounds work without issues  

---

## 📝 Testing Notes

**Date Tested:** _________________

**Tested By:** _________________

**Overall Status:** ⬜ PASS | ⬜ FAIL | ⬜ NEEDS FIXES

**Issues Found:**
```
(List any bugs or unexpected behavior)

1. 

2. 

3. 
```

**Additional Comments:**
```
(Any observations, suggestions, or ideas)


```

---

*Happy Testing! 🎮*

