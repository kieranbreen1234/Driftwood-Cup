# Driftwood Cup: notes for Claude

## How to work on this
- Explain changes in plain words, without coding or GitHub jargon, and say what to try on the phone after each one.
- Phone play comes first (iPhone Safari, portrait and landscape). Keyboard is a bonus.

## The game
- One file, `index.html`: HTML, CSS and JavaScript with Three.js r128 from cdnjs. No build step.
- The numbers that control the feel are in `TUNE` near the top of the script. Rival levels are in `DIFF`.
- Everything must be original. No Nintendo characters, names, items, tracks or artwork.

## Driving rules the owner asked for. Do not break these
- A drift locks to one side. Steering in tightens it, steering away widens it. It never switches sides.
- A quick tap keeps the drift going until the next tap. A longer hold ends when released. Both give the boost earned.
- The steering pad never moves. Its middle is always the same spot.
- Steering, camera and bumps must feel smooth, with no sudden jumps.

## Things already learned
- A pad that follows or re-centers on the thumb made players steer the wrong way. Don't bring it back.
- The game runs in fixed 1/120 second steps, and the picture blends between them. Keep it that way.
- Steering help should back the player up, not drive. With nobody steering, the kart should leave the road.
- Drifting well should beat not drifting by several seconds a race.

## Before finishing any change
- Load the game at 390 x 680 and 844 x 390 and check for errors and overlapping buttons.
- Check that a drift holds its side with the thumb pushed fully each way.
- Run a full race on Medium.

## Next steps, in order
1. Second track: snowy mountain with hills and jumps, or a night city (owner to choose)
2. Music, better sounds, start boost, slipstream
3. Cup with points, unlockable karts or drivers
4. Shared best times, then live multiplayer last
