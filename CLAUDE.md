# Driftwood Cup: notes for Claude

## How to work on this
- Explain changes in plain words, without coding or GitHub jargon, and say what to try on the phone after each one.
- Phone play comes first (iPhone Safari, portrait and landscape). Keyboard is a bonus.

## The game
- One file, `index.html`: HTML, CSS and JavaScript with Three.js r128 from cdnjs. No build step.
- The numbers that control the feel are in `TUNE` near the top of the script. Rival levels are in `DIFF`.
- Two tracks, listed in `TRACKS`: Driftwood Beach (flat) and Snowdrift Peak (hills and two ramps, set in `PEAK` and `RAMPS`). `useTrack()` swaps everything about a track at once. `useTrack(i, true)` gives the mirrored version.
- Five drivers in `WHO` (the fifth, Bram the yak, is locked at first) and four kart designs in `LOOKS`.
- Everything must be original. No Nintendo characters, names, items, tracks or artwork.

## Driving rules the owner asked for. Do not break these
- A drift locks to one side. Steering in tightens it, steering away widens it. It never switches sides.
- A quick tap keeps the drift going until the next tap. A longer hold ends when released. Both give the boost earned.
- The steering pad never moves. Its middle is always the same spot.
- Steering, camera and bumps must feel smooth, with no sudden jumps.

## The cup
- Four races, set in `CUP`: beach, mountain, then both mirrored. Points are in `POINTS`: 10, 7, 5, 3. A tie goes to whoever finished better in the last race.
- The driver, the three rivals and the rival level are fixed when a cup starts. Race speed and kart design can change between races.
- The finishing order is saved the moment the player crosses the line, so closing the game can't lose a race. Closing in the middle of a race means doing that race again.
- Winning on Easy, Medium or Hard unlocks one design each (Deckchair, Shark, Comet). Hard also unlocks Bram. Designs change looks only, never speed.
- Rivals always come from the first four drivers, so single races stay as they were. If the player drives Bram, one of the four sits out.
- Saved on the phone as `dwc_cup` (cup in progress), `dwc_won` (levels won), `dwc_best2_mirror` and `dwc_best_peak_mirror`. Never rename or reuse the older ones: `dwc_pref`, `dwc_best2`, `dwc_best_peak`. That would wipe the owner's settings and best laps.

## Rivals
- Easy is the original set-up and must stay exactly as it is. Medium and Hard were made harder in version 8.
- Aim for: a good drifter wins about half of Medium races and about 1 in 4 on Hard. Someone who never drifts comes 3rd or 4th on Medium.
- They are harder because they drive better (tighter lines, stronger drift boosts, speed pads, items saved for the right moment), not because they cheat. Their top speed is capped at `cap`, and hits on the player should stay at about 1 to 2 a race.
- On Medium and Hard, who is quickest changes every race, and rivals leave the player room when passing, going by where the player is heading. Closer racing means more contact, so check that shoves stay at about 1 to 1.5 a race.
- Test difficulty with at least 80 races a level. With 20, the win rate can swing by 10 to 15 points on luck alone.

## Shared best times
- Best laps go to a free Google Firebase list, one row per phone per list. There are 12 lists: 2 tracks, normal and mirrored, at 3 race speeds. Race speed needs its own lists because it changes lap times.
- `ONLINE` near the top of that part of `index.html` holds the project name and web key. They are not secret. While they are empty, sharing is off and the card shows this phone's times only.
- `shared-times-rules.txt` is what keeps the lists fair: each phone can only change its own row, times can't get slower, and laps quicker than possible are refused. A change to it does nothing until the owner pastes it into Firebase (Firestore, Rules, Publish).
- If a change makes karts or boosts quicker, or a track shorter, lower the fastest possible laps in both places: `FLOOR` in the game and `fastest()` in the rules.
- A new track or race speed needs new list names in `fastest()` too.
- Nothing is sent until the player picks a nickname. A lap where the race speed changed part-way doesn't count. With no internet, laps wait in `dwc_send` and go later.
- Always put nicknames on the page as plain text, never as HTML, because other people type them.
- Saved on the phone as `dwc_times`, `dwc_send`, `dwc_nick`, `dwc_phone` (this phone's anonymous pass) and `dwc_looked`. Losing `dwc_phone` means the player can't update their old row.
- Test against the Firebase emulator (`firebase-tools`, needs Java 25), never by sending made-up laps to the real lists.

## Things already learned
- A pad that follows or re-centers on the thumb made players steer the wrong way. Don't bring it back.
- The game runs in fixed 1/120 second steps, and the picture blends between them. Keep it that way.
- Steering help should back the player up, not drive. With nobody steering, the kart should leave the road.
- Drifting well should beat not drifting by several seconds a race.
- Hills: the ground's height depends only on how far round the lap you are, so the road is level from side to side and steering works the same on a slope. A kart's `y` is its height above the ground, not above sea level.
- Karts only leave the ground at ramps. Ordinary crests must not cause hops, because a hop pauses the drift charge.
- Landings ease down over the last metre or so, and the camera's height goes through springs. Keep both, or landings feel like a thud.
- Speed is the same uphill and downhill, so the driving feel matches the beach.
- Mirrored tracks are the same scenery flipped over, not a second copy, so they cost no extra loading. Any new sign with writing on it must be added to `TRK.signs`, or it reads backwards when mirrored.
- The menu is almost full at 390 x 680. Held sideways, the kart designs sit under the kart instead of in the white panel. Anything new on the menu needs something else to give way.
- When comparing two versions of the game, use the same random numbers from the very first race. The count of dropped sunscreens carries over from one race to the next and changes how rivals dodge.

## Before finishing any change
- Load the game at 390 x 680 and 844 x 390 and check for errors and overlapping buttons.
- Check that a drift holds its side with the thumb pushed fully each way.
- Run a full race on Medium, on both tracks.
- If the change touches the cup, the menu or saving: play a full cup, close and reopen halfway, and check a tie and each unlock.
- If a change isn't meant to affect the beach, check that a beach race with the same steering still comes out exactly the same.

## Next steps, in order
1. Music, better sounds, start boost, slipstream
2. Switch on shared best times (built, waiting for the owner's Firebase project), then live multiplayer last

Maybe later: a night city track
