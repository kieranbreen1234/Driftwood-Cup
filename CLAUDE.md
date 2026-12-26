# Driftwood Cup: notes for Claude

## How to work on this
- Explain changes in plain words, without coding or GitHub jargon, and say what to try on the phone after each one.
- Phone play comes first (iPhone Safari, portrait and landscape). Keyboard is a bonus.

## The game
- One file, `index.html`: HTML, CSS and JavaScript with Three.js r128 from cdnjs. No build step.
- The numbers that control the feel are in `TUNE` near the top of the script. Rival levels are in `DIFF`.
- Two tracks, listed in `TRACKS`: Driftwood Beach (flat) and Snowdrift Peak (hills and two ramps, set in `PEAK` and `RAMPS`). `useTrack()` swaps everything about a track at once.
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
- Hills: the ground's height depends only on how far round the lap you are, so the road is level from side to side and steering works the same on a slope. A kart's `y` is its height above the ground, not above sea level.
- Karts only leave the ground at ramps. Ordinary crests must not cause hops, because a hop pauses the drift charge.
- Landings ease down over the last metre or so, and the camera's height goes through springs. Keep both, or landings feel like a thud.
- Speed is the same uphill and downhill, so the driving feel matches the beach.

## Before finishing any change
- Load the game at 390 x 680 and 844 x 390 and check for errors and overlapping buttons.
- Check that a drift holds its side with the thumb pushed fully each way.
- Run a full race on Medium, on both tracks.
- If a change isn't meant to affect the beach, check that a beach race with the same steering still comes out exactly the same.

## Next steps, in order
1. Music, better sounds, start boost, slipstream
2. Cup with points, unlockable karts or drivers
3. Shared best times, then live multiplayer last

Maybe later: a night city track
