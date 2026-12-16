# Lessons Learned

## 1. Furniture Collision & Perspective Walkable Floor (2026-12-15)
- **Failure Pattern**: Defined `WALKABLE_FLOOR` as a single large axis-aligned rectangle (`minX..maxX, minY..maxY`) and placed `standPoint` targets (`experience` at `1125, 615`) on top of perspective furniture (the dual-monitor desk and rolling chair), causing the character sprite to walk over the desk.
- **Root Cause**: A rectangular floor bounding box does not exclude foreground/right-side furniture in a 1-point perspective room.
- **Prevention Rule**:
  1. Define explicit collision obstacle boxes (`FURNITURE_COLLIDERS`) matching every solid object in the room (bookshelf, dresser, bed, rolling chair, desk + monitors + PC + right plant).
  2. Enforce `isPointWalkable(x, y)` and axis-separated sliding collision in both manual movement (`WASD`/Arrows), click-to-walk clamping (`findNearestWalkablePoint`), and autonomous routing.
  3. Ensure every `standPoint` for furniture inspection lies strictly outside `FURNITURE_COLLIDERS` (except dedicated seat animations `sitting_desk` and `sitting_bed` which enter/exit via valid adjacent floor points).

## 2. Consistent Walk Cycle Sprites (2026-12-15)
- **Failure Pattern**: Alternated between `charles-walk.png` (no coffee mug, wide stride) and `charles-stand.png` (holding coffee mug, standing still) during the walk loop, causing a jarring pose/prop flicker.
- **Prevention Rule**: Never mix an idle/prop-holding sprite into a walk cycle. Every frame of the walk animation must belong to the same continuous walk sequence (same props/clothing/orientation, only legs and arms cycling smoothly).

## 3. Clear Walking State Immediately on Key Release (2026-12-15)
- **Failure Pattern**: Manual `WASD` movement set `activity = "walking"` with empty `waypoints`, and when keys were released `tickCharacterAI` left `activity = "walking"` until the idle timer expired, causing Charles to walk in place.
- **Prevention Rule**: Transition `"walking"` with `waypoints.length === 0` immediately to `"idle"` in the AI tick, and clear pressed-key sets on `window.blur`.

## 4. Never Substitute a Bed-Sitting Sprite onto the Desk Chair (2026-12-15)
- **Failure Pattern**: When `image-generator` returned 503 while trying to upgrade the seated-in-chair image quality, I replaced the seated-in-chair composite with `charles-sit.png` + `desk-fg.png`, which re-introduced the "sitting over the chair" bug because `charles-sit.png` is a front-facing bed pose not tucked behind the chair armrest or reaching onto the keyboard.
- **Prevention Rule**: Never re-introduce a previously rejected visual bug as a fallback. Keep the properly seated-in-chair composite (backrest behind, arm on keyboard, legs inside chair) and solve sharpness on that pose directly (native-res generation or lossless PNG processing).

## 5. Never Ship Manual Pixel Hacks for Pose/Hand Edits on 429 Quota (2026-12-15)
- **Failure Pattern**: When `image-generator` hit HTTP 429 quota exhaustion while removing the phone, I attempted to manually repaint the hand/chest/shirt boundary in PowerShell, ruining the seated-in-chair hand and leaving chest glow artifacts.
- **Prevention Rule**: Report the quota block immediately and offer to revert to the last clean generated artwork instead of shipping manual anatomy/pose pixel approximations.

