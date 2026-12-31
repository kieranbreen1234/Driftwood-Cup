# Driftwood Cup: notes for Claude

## How to work on this
- Explain changes in plain words, without coding or GitHub jargon, and say what to try on the phone after each one.
- Phone play comes first (iPhone Safari, portrait and landscape). Keyboard is a bonus.

## The game
- One file, `index.html`: HTML, CSS and JavaScript with Three.js r128 from cdnjs. No build step. Beside it stands `art/`, with one picture of the sky for each map.
- The numbers that control the feel are in `TUNE` near the top of the script. Rival levels are in `DIFF`.
- Five tracks, listed in `TRACKS`: Driftwood Beach (two islands and the sea floor between them. The tide picks the road, so each lap goes another way. Set in `SANDS`, `FARSIDE`, `SEAROAD`, `SEA` and `beachPlan()`. See "The tide"), Snowdrift Peak (a winding climb, the game's only glide, then an open slope of snow three roads wide that remembers where everyone drove, and an ordinary ramp on the way home. Set in `PEAK`, `RAMPS` and `peakPlan()`. See "The snow"), Lantern City (a harbor city on the night of its festival: trams to tuck in behind, a parade of paper floats, diving kites, a paper whale you drive through, and the game's only wall, all the way down a round tower. Set in `CITY`, `TRAMWAY`, `WHALE` and `cityPlan()`. See "The festival") and Mossfall Temple (jungle ruins by day: rows of glowing stones to drift over, stone frogs that leap to the drums, lily pads that bounce you on, and a mossy hill that turns out to be a giant frog. Set in `MOSS`, `GAPS`, `GLOW`, `LILY`, `GIANT`, `LICK` and `mossPlan()`. See "The giant") and Echo Canyon (a red canyon in golden morning light, with two roads side by side for almost the whole lap, places to change between them, and a wind that blows along one road at a time. Set in `RIM`, `RIVER`, `LINKS`, `MEET`, `GUST`, `HERDS` and `echoPlan()`. See "The two roads"). `useTrack()` swaps everything about a track at once. `useTrack(i, true)` gives the mirrored version.
- A track is built the first time it is picked, never before. Only the one on screen and the one before it stay in memory (`kept`, `unload`), and the same goes for their tunes. Anything new that a track loads must be let go in `unload`, or phones run out of memory after a lot of swiping. That goes for the plain copies that only throw shadows too (`cast`, `casters`, `herds`), because they don't hang in the map's own group. The 3D library's own count misses the numbers behind things drawn in great quantity, so count the graphics chip's buffers as well.
- What is on each track besides plain road (obstacles, glides, walls, split roads) is in `PIECES`, a list in each track's plan. See "Track pieces".
- Five drivers in `WHO` (the fifth, Bram the yak, is locked at first) and four kart designs in `LOOKS`.
- Everything must be original. No Nintendo characters, names, items, tracks or artwork.

## Driving rules the owner asked for. Do not break these
- A drift locks to one side. Steering in tightens it, steering away widens it. It never switches sides.
- A quick tap keeps the drift going until the next tap. A longer hold ends when released. Both give the boost earned.
- The steering pad never moves. Its middle is always the same spot.
- Steering, camera and bumps must feel smooth, with no sudden jumps.

## The cup
- Two cups of four races, in `CUPS`: the Cup is the first four tracks in order, and the Mirror cup is the same four flipped. Echo Canyon is in neither: the owner asked to leave the cups as they are for now. The two buttons at the top of the cup card pick one (`pref.cup`).
- One cup can be in progress at a time. The saved cup's `k` says which: 0 Cup, 1 Mirror cup. A cup saved before version 15 has no `k`, and finishes the old four races in `first` (beach, mountain, both mirrored). Keep `first` as it is, so nobody loses a cup.
- Points are in `POINTS`: 10, 7, 5, 3. A tie goes to whoever finished better in the last race.
- The driver, the three rivals and the rival level are fixed when a cup starts. Race speed and kart design can change between races.
- The finishing order is saved the moment the player crosses the line, so closing the game can't lose a race. Closing in the middle of a race means doing that race again.
- Winning either cup on Easy, Medium or Hard unlocks one design each (Deckchair, Shark, Comet). Hard also unlocks Bram. Designs change looks only, never speed.
- Rivals always come from the first four drivers, so single races stay as they were. If the player drives Bram, one of the four sits out.
- Saved on the phone as `dwc_cup` (cup in progress) and `dwc_won` (levels won). Best laps are in `dwc_best5` (beach with the tide), `dwc_best_peak4` (mountain with the snow) and `dwc_best_lantern3` (city with the festival) and `dwc_best_moss3` (temple with the giant) and `dwc_best_echo1` (canyon), each with `_mirror`. Never rename, reuse or delete `dwc_pref`, or the best laps from before that: `dwc_best_moss2`, `dwc_best4`, `dwc_best3`, `dwc_best_peak3`, `dwc_best_peak2`, `dwc_best_lantern2`, `dwc_best_lantern1`, `dwc_best_moss1`, `dwc_best2`, `dwc_best_peak`, `dwc_best2_mirror`, `dwc_best_peak_mirror`. Best times still shows the old ones as "Before this map changed" (`was` in `TRACKS` names the older lists).

## Track pieces
Built to be used again on new tracks: add an entry to the track's `PIECES` and everything else follows (rivals, items, friends, mirrored tracks, shadows). Places are steps round the lap (about 1.475 m each). Not every piece is used today: no map has a split road (`FORKS`), only the mountain has a glide and only the city a wall.
- **How it works:** karts always drive on a flat, unrolled road. `form()` works out how wide that road is at every step (`LAY`), and `road(s, l)` answers for any spot. Steering and drifting never know what the road looks like, so they feel the same everywhere. Never put tilt into the driving.
- **Obstacles, `TRAPS`:** `yeti` (his snowballs fly, land and roll away down the slope), `tram` and `float` (`run: true`: they drive along the road from step `s` to `e`, are solid, push karts aside and never hurt anyone), `kite` (dives at a painted cross with a prize on its tail), `hop` (stone frogs that leap over the road on the beat), `swap` (animals that change from one side of a narrow road to the other). They depend only on the race clock, so every phone sees them in the same place. Touching one is like being hit by an item, and a life ring blocks it. The beach has `crabs` (a line of hermit crabs that crosses), `march` (crabs that walk along the edge of the road) and `post` (solid and round: coral and masts). Not used by any track now: `swing` (crane load), `wash` (waves that slow you, `TUNE.wet`), `cross` (snowplow), `roll` (snowballs), `log` (swings across) and `door` (stone doors that slide shut, solid, `blocked` and `DOOR`).
- There must always be a way past at least 4 m wide, and obstacles must be much bigger than any item, and striped or lit.
- **Glides, `SAILS`:** a smooth path through the air, fixed by place and not by speed, so landings are always soft. Nobody goes slower than `TUNE.sail`. Leave plain road after the landing. Sunscreen can't be dropped in the air. `wide` lets karts spread out in the air, for a landing on an open slope.
- **Open ground, `OPEN`:** the road opens out to `w` metres either side and karts can really use all of it (`WIDE` only looks wide). It closes again gently over the last `out` steps.
- **Walls, `WALLS`:** the driving stays flat and only the picture folds up (`foldAt`, `foldP`, `leanAt`), camera included. Anything new that sits on the road must be placed with `foldP` or it floats. The tilt takes 27 or 28 steps. Quicker makes the camera feel jerky.
- **Gateways, `HALLS`:** solid walls right beside the road, as in the frog gate. The road's edges narrow gently before it.
- **Bridges:** gateways in `HALLS` with a `deck` number. `buildBridge` draws the deck, rails and either lamps or towers with cables. Nothing else may be put on that road (`onDeck`). Anything solid beside a road, also a road that runs below a bridge, stands at least 13.5 m from its middle, or karts and camera go through it (`foot` moves the towers' feet along the bridge).
- **Broken bridge, `GAPS`:** the same as a ramp in `RAMPS`, with a river under it. Any speed gets across.
- **Split roads, `FORKS`:** an island with a narrow quick side (gold sign with a bolt) and a wide safe side (blue sign). The island starts as a long thin point and pushes karts off it gradually (`iG`), so nobody is stopped dead. The quick side is worth about half a second a lap, a little more with a drift. `nose` gives a longer, thinner tip, for a split soon after a sharp corner. Without it karts arrive at an angle and bounce off the tip every lap.
- **Wide road, `WIDE`:** the road widens gently to `w` metres either side, as on the city's avenue. Karts can still go only as far aside as anywhere else.
- After placing a piece, look for hard bumps and quick camera moves with a good driver over many laps. The simple test drivers don't look at islands. A person can see one.
- Rivals look ahead for obstacles (`dodge`) and choose a side of a split road (`forkLine`, with `risk` in `DIFF`).
- Where they are. Beach (1,082 steps on every road): see "The tide". Mountain: see "The snow". City: see "The festival". Temple: see "The giant".
- An obstacle just after a corner hits people who are still drifting. The old beach crane hit people about once a race at 232 and almost never at 216, on the straight before the corner. Coral 24 m after a bend was hit twice as often as coral 32 m after it.
- Three snowballs close together, or a quick crane, hit people constantly. Test an obstacle with an average driver as well as a good one, and start its rhythm at a random moment each race, or the results mislead.

## The tide (Driftwood Beach)
- The beach has three roads, in `ROADS`: 0 high tide, 1 the sea floor, 2 the tide coming back. They have the same number of steps and are one and the same road outside steps 80 to 844 (`SEA.A`, `SEA.B`), so laps, places, the small map and friends all work as on any track. `onto(c)` switches everything to one of them, and each kart has its own in `k.c`. Anything that looks at the road for a kart must call `onto(k.c)` first and go back to `onto(me.c)` at the end.
- `tide()` runs it all. When the first kart starts lap 2 the water goes out, and at lap 3 it comes back (alone, the three laps repeat). The barrier where the roads part turns only when nobody is near it. On lap 3 the water waits until the last kart has left the far end of the sea floor. A kart always finishes on the road it is on.
- The sea road must meet the other road on the same line at both ends. `beachPlan()` puts its first and last corner straight ahead of and behind the joins. If two corners are too close for their size, the road folds back on itself and rivals jump: check with a list of the turn at every step.
- High tide, road 0: wooden bridge 140 to 188, crabs 222, wave 296 to 384 round the outside of Cockle Island, suspension bridge 564 to 616, crabs 630, waves 726 to 808 and 916 to 996.
- Low tide, road 1: under the first bridge (crabs 171), coral either side at 244, three coral gates at 363, 383 and 406 (the middle one has a tight gap with a speed pad on the left), under the second bridge about 450, crabs 594, inside the wreck 620 to 682 with masts at 634, 653 and 671, crabs 752.
- Coming back, road 2: the same coral garden with water and a wave along its right side (342 to 424), then floating boards from 482, crabs marching along the left edge 512 to 574, wave 496 to 574, up onto the wreck's deck, a small jump off its bow at 682, wave 716 to 790. Every lap: crabs at 1034.
- **Waves to ride, `SURF`:** a long crest that comes in over the road and moves slowly across it (`swell`). Stay on it and it carries you, up to 20% faster after 1.3 s. Falling off costs nothing. It doesn't add to a boost. A good driver rides about 5 s a race.
- **Coral and masts** turn a kart aside and slow it a little, never stop it, and never spin it (`round`). Coral must leave room for a kart on each side of it, or stand so close to the edge that a kart can only be on one side. Anything in between can pin a kart against the edge for good.
- After bumping something solid the camera carries on for a moment and settles (`kx` in `view`). Without it the picture jerks.
- The sea, the sea floor and the ground are drawn last (`renderOrder`), so the phone skips what is hidden. That made the beach about 5% quicker to draw than the version 16 one.
- The things on the sea floor and the wreck are built in `seaworks()`. `TRK.wet` moves them every frame. Small things down there (`det`) are hidden when the camera is far from the sea road.

## The snow (Snowdrift Peak)
- The lap is 1,039 steps: village 100 to 190, giant snowman about 270, snowdrifts across the climb at 226 to 240 and 334 to 348, observatory 400, ice cave 436 to 474, glide 538 to 622, open slope 622 to 812 (yeti at 704 on the right, great cowbell at 808), ramp over the frozen stream at 902.
- **It remembers.** `TRK.pack` holds how hard the snow is, 256 spots across by one row a step. Everything that crosses it presses it down (`tread`, `TREAD`): karts, skiers and snowballs. `firm(s, l)` reads it, `depth(s)` says where deep snow lies, `plough` works out what it does to a kart. Fresh snow is 14% slower than road (`PK.deep`), a hard track 10% quicker (`PK.fast`). It only changes speed, never steering or drifting.
- What you see is drawn from the same numbers: white is slow, blue is fast. Only the rows that changed are sent to the graphics chip.
- **The story** (`peak`): lap 1 fresh snow, lap 2 the tracks get faster, lap 3 the avalanche. The board over the start line lights the picture that counts. The parts begin when the first kart starts a lap (`chap` and `story`, shared by all maps. `chapAt` is the moment).
- **The avalanche** (`av`, `SLIDE`) breaks loose as the first kart jumps off the top on lap 3, 23 steps behind it, and rolls down at a little over plain road speed. Its arms run ahead along both sides, so whoever is in front sees it closing in. It wipes the tracks. Caught karts are carried as fast as the best track and shoved about (`inSlide`, `shove`). Nobody spins and drifts go on. It lies still once the last kart has left the slope. At 16% quicker than road it threw away everyone's lead, and winning became luck.
- `veil` keeps its lumps away from the kart, the road just ahead of it and the camera, also from behind. Without it they cover the whole screen.
- **Ski racers** (`SKI`, `skiers`) depend only on the race clock. They can't be hit: they somersault over karts. On lap 1 their tracks are the first quick line. No more start once the horn has gone.
- **The yeti** throws every 6.8 s (`YETI`), always to the same places. Eyes shut, always: waking a giant is the temple's story.
- Rivals look for tracks (`tracks`, how keenly is `tracks` in `DIFF`; Easy 0). That must come before the lines that make them leave room, or they shove each other all the way down.
- Everything that moves on the slope hides while the camera is more than 135 m from it (`slopeLife`).
- What only draws uses `forShow`, so it can't change how a race comes out.

## The festival (Lantern City)
- The lap is 1,043 steps: quay and old town 0 to 120, avenue 124 to 292, square with the great gong at its end, kite makers' streets 300 to 400, garden terraces 420 to 517 with the moon gate at 466, market street 553 to 690 (night market 569 to 643), stone bridge 712 to 776, tower wall 772 to 912, then out under the bridge's great arch and back to the quay. Bridge and wall are no wider than the road (`trim`).
- **The story** (`festival`): lap 1 the town gets ready and trams run, lap 2 the parade and the kites, lap 3 the whale. `whaleK` is how far the whale has come down (0 to 1). `bigs` holds every tram and float on the road at this moment.
- **Tucking in** (`TUCK`, `tuck`): within 25 m behind a tram or float the air pulls you along, up to 13% faster after a second, until 1.9 s after you pull out. It uses the numbers for riding a wave (`k.surf`). Worth about half a second a lap. Rivals do it too (`follow`).
- **Trams** (`TRAM`, `tramAt`) go round a ring of rails (`TRAMWAY`, `TRK.p.rail`) at 27 m a second and depend only on the race clock. They use the left lane of the avenue on lap 1 and of the market street always. The avenue is theirs only until the parade: no tram sets off down it after that.
- **Floats** (`PARADE`, `floats`) roll in threes down the avenue at 11.5 m a second, each three in another pattern. A ramp up the back carries a kart over the top with a small boost (`perch`), so there is always a choice: round, or over. They come down out of the sky at the start of the avenue and rise again at its end, so they never meet a kart by surprise.
- **Bumping one** (`brush`) moves a kart aside or slows it to the speed of what it hit. It never spins anyone. Rivals and test drivers must not cut back in before they are past it (`follow`).
- **Kites** (`KITE`): four spots, each marked with a cross, a mast, a sign and a yellow line before it. On laps 2 and 3 one dives there every 4.6 to 5.3 s. The golden ball on its tail gives an item and a short push (`snatch`), so it is worth going close. The ball is caught exactly where it is drawn, mirrored too.
- **The whale** (`WHALE`, `paperWhale`): lies over the avenue from 150 to 232 on lap 3, mouth open. Inside it everyone is pulled along, and more so the further behind the next kart they are, so they come out close together. It never comes down on anyone: it is there before the first kart, and leaves after the last.
- **Lights:** `U.fest` (0 on lap 1, 1 from the parade on) turns up the festival lanterns. Give such a part `FEST` as its `by`, or its lamp a negative size. Their light on the ground sits in the fourth layer of the glow picture.
- Moving things are drawn by `pageant()`, `floatG()` and `paperWhale()` as copies of one shape (`many`), and `seen()` leaves out what is behind the camera or far off. What only draws is inside `forShow`.
- Bollards near the camera are drawn in full, and all the others simply (`TRK.posts`).
- The last speed pad used to lie under the player's place on the grid, which gave a free start on one of the two versions. Keep pads off steps -20 to 5, and put the first one in the middle, so that normal and mirrored are equally fair.

## The giant (Mossfall Temple)
- The lap is 1,076 steps: start bend, broken bridge 164, frog gate 264 to 286, canyon road with the frogs 350 to 405, round the head of the lake 415 to 500 (stone arch 506), causeway straight at the mossy hill 505 to 614, all the way round behind the hill 615 to 745, up to the round temple and along the gallery behind its waterfall 755 to 799, then down through the ruins in one chain of bends. Only the broken bridge and the pads leave the ground.
- **Glowing stones** (`GLOW`, `stones`, `stoneL`): eight rows, 54 stones, on the best drift line through the bends. A stone counts if you drift over it. A whole row (one may be missed) gives 12% more speed for a second, more than half a row gives half of it (`ZEST`). It only changes speed (`k.snow`), never the drift. A good drifter fills nearly every row, an average one 15 to 50% of them. Rivals aim for them too (`heed`).
- **The story** (`drums`): lap 1 asleep, lap 2 the drums, lap 3 the giant. `chap` as on the other maps. `woke` is 0 asleep, 1 an eye open, 2 up. `padK`, `eyeK`, `upK` and `tonK` say how far the pads, his eye, his standing up and his tongue are.
- **Everything follows the drums.** The tune is 126 beats a minute. The frogs land on the beat, and `drumP` counts the music from the race clock, so they are in the same place on every phone. `keepTime` nudges the tune to stay with the race (by at most 1.2%). Heard and seen, they are within 0.05 s of each other. On lap 3 frogs and tune both go 12% quicker. That is why this map doesn't use the usual quicker final lap.
- **Frogs** (`TRAP.hop`, `HOP`): crossings at 378 and 396 from lap 2, and 360 only on lap 3 (`from`). Two frogs leap at once, from drum to drum across four stones in the road, and you drive between or under them: they are high in the air for a good part of each beat. The stone a frog is about to land on lights up. With all three crossings from lap 2, on wider beats, they hit a good driver nearly once a race, now about once in three.
- **Lily pads** (`LILY`, `lilies`, `HOPPY`): 530, 549 and 568 on the causeway, from lap 2. A hop with a small boost. On lap 3 the last one stays down, because the tongue lies there.
- **The giant** (`GIANT`, `giantFrog`): the hill at x 76, z -344. He opens his eyes as the first kart comes round the bend on lap 2 (492) and stands up on lap 3 (470), in time to be seen doing it. He sits down again only when nobody is near.
- **His tongue** (`LICK`, `lick`, `taken`, `arc`, `flung`): lies on the left of the causeway, tip at 588. Within 2.2 m of its middle it runs you up and throws you over him and the canyon, 1.75 s in the air with no steering, down at about 728. Nearer its edge he swallows you for a second and spits you out at 656, about a second lost. The road beside it stays open. A throw is worth about half a second to a good driver. The way through the air is worked out once from the clock, so friends see the same one (`k.toss`).
- While `k.toss` is set, `flung` moves the kart and nothing else does: no steering, bumps, items or hits. The camera goes along.
- Round the hill and past the drums the road's limits come closer (`trim`), so nobody drives into them.
- The hill, the drums and the frogs are drawn in `jungleLife()` and `giantFrog()`. Beyond 150 m he is a simple shape. His eyes follow the camera.

## The two roads (Echo Canyon)
- The lap is 1,113 steps. Two roads run side by side: the high road (`RIM`, number 0) over sunny ledges and rope bridges, in wide bends, and the low road (`RIVER`, number 1) beside the river, through caves and under arches, in tight ones. Both count the lap in the same steps, so places, the small map and friends work as on any map. They cross four times (219, 402, 762, 935), the high road always on top.
- They are one road only at the start (-36 to 38) and halfway (549 to 616), set in `MEET`. There the left half is the high road and the right half the low one, and crossing the middle line changes road.
- **Changing road, `LINKS`:** eight ways between the two (numbers 2 to 9): the Ramp (rocks at 161 and 193), the Bridge (350, 355), the Spiral (702, 740) and the Cave (882, 898), the first of each pair from the high road, the second from the low one. A lane opens beside your road, and the rock stands where the two part. Steer into the lane before the rock and you change, do nothing and you stay. The two shortcuts are ways too: 10, the plank bridge inside the high road's last bend (1006 to 1052), and 11, the slot through the rock inside the low road's first bend after halfway (588 to 660). In the last bends the slot saved nothing.
- **How it works:** all twelve are roads in `ROADS` (see "The tide"), each with its own bends, height, edges, items and speed pads. `ROADS.twin` is only there on this map, and the others must come out exactly the same without it. A kart keeps its road number in `k.c`. When it crosses the line between two roads that lie side by side, `rehome` gives it the other number. Its spot, speed, direction and drift stay exactly the same.
- **Who changes, `beyond`:** those who steer that way (`wish`, `k.side`) change at the line. Those who do nothing only when they are 1.2 m over it, and those who steer back only 3.4 m over it. From 45 steps before a rock a soft bank (`hold`) keeps the first kind on their road. The wish lasts while the kart is clearly heading over, also where the road bends the other way, until it is steered back firmly. And the thin tip of the rock waits about 5 steps longer for someone on the way over (`mean`). Once the rock stands there, the side of it a kart is on decides.
- **Nobody may be put somewhere else in one go** (`putBack`): rock and the edge of the road stop a kart at once, but the soft bank only holds or pulls. Someone who is past it because they changed their mind halfway slides back in a quarter of a second. It used to snap them back by up to 6 m.
- **Driving the wrong way round** (`k.contra`, `astray`): then a kart changes road right at the line, and gets onto the far end of a way as soon as there is rock between it and its own road.
- **Steering help here** (`keepTo`, `stayOn`): the firm help only holds a kart on the side where the other road runs (`kept`), and all help fades to a quarter when nobody has steered for 2 s (`k.idle`, `k.hands`). The high road bends so gently that the help alone drove a kart all the way round it, and help may only back the player up.
- Two things on neighboring roads: `offOf` and `latOf` say where one is, seen from the other's road. `apart` is true when there is rock between them. A kart on the other road can be seen, but not bumped, hit or followed. Items stay on the road they are used on (`stayIn`).
- **The wind, `GUST`, `gustAt`:** up to 19% faster on the road that has it, half of that during a boost. It starts 8 s after Go and changes every 20 s, on lap 3 every 13 s, with a warning 3 s before. It depends only on the race clock and the moment lap 3 began. Which road gets it first is chosen by chance in each race. Flags, windsocks, windmills, dust, the sound and the bar under the small map (`windBar`) show it.
- **The story** (`canyonDay`): lap 1 a clear morning, lap 2 a wall of dust on the horizon, lap 3 the sandstorm (`weather`, `STORM`). It takes the far view away, never the road.
- **Animals, `HERDS`, `TRAP.swap`:** a mountain goat on the plank bridge trots from edge to edge every 4 s, and three armadillos in the mouth of the slot roll from wall to wall. They depend on the race clock, and 4 m always stays free (`freeSide`). Only the shortcuts have them.
- **Speed pads, `CPADS`:** eight on the high road and seven on the low one, because the low road gives more drift boosts. `PACE` evens the two out over each part of the lap. After any change of layout measure both roads again.
- **Lap times** on Standard, alone, without shortcuts, for a good driver, an average one and one who never drifts: high road only 42.9, 44.0 and 43.6 s, low road only 43.2, 45.8 and 44.8 s, changing with the wind 41.2, 43.2 and 42.3 s. So choosing well is worth 1.5 to 2 s a lap. A shortcut is worth up to half a second.
- **Rivals:** `ponder` and `wants` look ahead at the wind (`windAhead`) and at who is where. How well each reads the wind is in `wind` in `DIFF`. Each of the three prefers something else (one the high road, one the low, one whichever has the wind), so they don't all follow each other. Easy ones hardly look at the wind.
- **No hints on the screen.** The signs, the arrows on the road, the bar under the small map, the flags and the chimes tell it all (see "On-screen messages").
- **Small map** (`twoMap`): both roads, orange for the high one and blue for the low one, everybody on their own, and the wind bar below it. On low screens held sideways it moves beside the pause button (`#hud.two`), only on this map.
- **After any change to the roads or the steering here,** test: a good driver who wants to change gets across every time and an average one nearly always, also mirrored and with each strength of help. Nobody changes by doing nothing. With nobody steering, the kart leaves the road from any place on both roads. Nobody's place jumps when they change. And no kart hops, in whole races and with a driver who weaves wildly from side to side, both ways round.

## Race feel
- Start boost (`TUNE.start`): the first Drift press in the countdown decides. From 0.55 s before Go to 0.12 s after is a quick start, worth about 0.3 s. Earlier is a slow start, which costs about 0.5 s. Holding Drift through Go never hops or drifts.
- Slipstream (`TUNE.slip`, `tow`): 1 second close behind a kart gives 7% more speed until 0.9 s after pulling out. It doesn't add to a boost. Worth about 0.5 to 1 s a race. White wind lines show it.
- Both must stay small. Drifting is worth about 8 s a race.
- The three boosts must look and sound different: blue puff, orange flames, pink roar with a glow round the screen edge.
- Sparks, smoke, flames, stars and lines are one set of flat pictures drawn together (`puff`, kinds `SPARK` to `POOL`). Add new effects there, so they cost no extra drawing.
- Bumps, hits and landings wobble the picture of the kart only (`k.j`), never its steering, path or the camera. The old random camera shake is gone. Don't bring it back.
- Nothing here changes steering, drifting or how fast a drift charges. To check: drive alone with the same steering in the old and new version, and every number must match.

## Looks
- Looks never change how anything drives. Scenery uses its own random numbers (`sr`, `sn`). Nothing new that only draws may call `Math.random`, or races come out differently.
- Beach: late, golden afternoon (see "The look: Golden light"). On land the road is a boardwalk, on the sea floor rippled wet sand. High tide: start arch with a tide clock, pier with a big wheel, wooden bridge, Cockle Island (harbor with painted houses, changing huts, rock arch, windmill), suspension bridge, lighthouse, surf village, sea arch, sandcastle. Low tide: boats lying on the sand, coral garden, the wreck, and the crowd down on the sea floor with buckets. Built in `beach()`, `landmarks()` and `seaworks()`. A harbor bell and draining water tell everyone when it changes.
- Mountain: icy dawn, with the low sun ahead as you come down the slope. Round the lap: start hut with a big stopwatch, village and clock tower, frozen waterfall, giant snowman, observatory, ice cave, skiers' huts at the top, the open slope with skiers' gates, the sleepy yeti in his nightcap and the great cowbell that rings for every kart, Cocoa Lodge, frozen stream and skating pond. The ski lift runs up beside the slope. Built in `mountain()`, `deepSnow()`, `slopeLife()`, `skiLift()`, `storyBoard()` and `peakMarks()`, with the main places in `PLACE`.
- Lantern City: a rainy night, the evening of the festival. Round the lap: quay with ships and lantern boats and the paper gate at the start (plain with two painters on lap 1, painted on lap 2, lit on lap 3), old town, Lantern Avenue with blossom trees and people carrying lanterns, the square with the great gong and half-built floats, the kite makers' streets with a great swallow kite, garden terraces with a moon gate and a tea house on a pond, night market, tram sheds, stone bridge with three arches, and the round tower with a giant lantern. Confetti covers the avenue from lap 2, and there are fireworks on lap 3. The paper whale swims in the sky over the harbor on lap 1 and over the square on lap 2. Built in `city()`, `harbour()`, `pageant()` and `paperWhale()`. `OPEN` lists the places without houses, and no house may stand on the rails (`railway`).
- Mossfall Temple: early morning, with the sun breaking through mist. Round the lap: river, broken bridge, the frog gate (you drive in through a giant stone frog's mouth), water wheel, the canyon road with its drums and stone frogs, a lake with falls down the cliff and frogs that spout from the far bank, an old stone arch with a golden frog on it, the causeway, the giant with palms and a ruined gate on his back, and the round temple with its waterfall. You drive along the gallery behind the falling water and burst out through it, a moment to keep. The road is mossy stone whose cracks begin to glow as the temple wakes (`U.wake`), and throb with the drums (`U.drum`). Two frog statues at the start light their eyes with 3, 2, 1 and turn green at Go. Small bright frogs beside the road puff out their throats to the drums. Built in `temple()`, `jungleLife()` and `giantFrog()`.
- Echo Canyon: a red canyon in early morning sun. Round the lap: stands full of people and a great stone arch at the start with a windmill for each road, stone arches over the river road (147, 301, 470, 686, 1034), rope bridges where the roads cross, a waterfall straight ahead at the halfway meeting (575), the narrow slot with its armadillos, Echo Rock at the Spiral (a tower full of holes that the wind plays on), two caves on the low road with glowing crystals (868 to 912, and 955 to 1000, where the sun comes in through a hole in the roof and the way down from the high road comes in with it), and the plank bridge with its goat before the finish. Hot-air balloons hang over it all and go down when the storm comes. Agaves, prickly pears and cottonwoods grow beside the roads. Lap 1 is clear, on lap 2 a wall of dust stands on the horizon, and on lap 3 the sandstorm is here. Built in `canyon()`, `built()`, `sights()`, `growth()`, `windsocks()`, `canyonLife()` and `weather()`. The land is cut out of rock from where the roads lie (`areas`, `carve`), so after a change of the roads the cliffs follow by themselves.
- The temple's, the city's and the canyon's skies are centred on the middle of their laps. Centred on the start line, the far side of the temple's lap was out of the camera's reach and showed black patches. Do the same for any wide track.
- The temple's ground is drawn after most other things (`renderOrder`), so the phone skips what is hidden. Leaves and ferns are hidden on Low.
- Light at night: there are no real lamps, because they are slow on a phone. Lamps go in `TRK.lamps`. Their light on the ground is drawn once into a picture (`bakeGlow`), the wet road shows them upside down (High only: `kLamps` and a small mirror picture. `mirrored` is the old way, for phones that can't draw the new look), and things that shine use `lMat`. Kerbs, corner boards, trams, items and karts are lit or shine by themselves, so they stay easy to see.
- Reflections are the dearest thing to draw on the city. Only plain copies of what stands close to the street go in them.
- Scenery shadows are drawn once into a picture of the ground when a track first loads (`bake`), then only looked up (`lit`). Anything new that should cast a shadow needs `cast` when it is added (`scatter`, `batch`). If a phone drops that picture in the background, it is drawn again.
- Kart shadows are the karts' real shapes, drawn from the sun into a small picture every frame (`shadows`). They slide away from the kart in a jump.
- Each kart is one jointed model (`JOINTS`, `rig`). `act` makes the driver lean into drifts, look at anyone close by, hold on over jumps and celebrate. `pastime` does the menu and podium. Keep drivers leaning into the drift, not out of it.
- Each design has three copies: full, a simpler one for karts further off, and a rough one for shadows (`model`).
- Moving scenery (palms, flags, crowd, boats) is moved by the graphics chip through `mv` on each point, so it costs nothing to run. Turning things and birds are in `TRK.tick`.
- What is far away is drawn more simply or left out (`far` in `scatter`, `thin`), and so are spectators, lanterns and blossom trees (`far` on a part, kept in groups of their own by `batch`). That is how the longer beach costs no more to draw than the short one. All tracks do this. Nothing may change shape nearer than about 15 m, so keep the first number in `far` at 15 or more.
- A long, narrow lap gets a wide picture of its shadows and a wide small map: the fourth number in `area`, and the last two in `map`.
- Scenery is split into areas so the phone skips what is out of sight. Long strips that go right round the lap go through `lengths`. Small plants and rocks use bigger areas, because many tiny pieces cost more than a few big ones.
- Shared scenery material `dMat`: every copy needs a colour, or the 3D library crashes. `scatter` sees to that.
- Graphics setting (`gfx` in `dwc_pref`): 1 High until the phone struggles, 0 Low, 2 High because the player chose it. Low hides everything in `TRK.hi`, drops blowing sand and snow, moving clouds and water sparkle, and draws less sharply.
- A slow phone first gets a slightly less sharp picture, then fewer extras, then Low (`smooth`). Each step is kept only if it helps, so an iPhone in Low Power Mode, which is held at 30 pictures a second, goes back to High.
- What each map costs to draw is at the end of "The look: Golden light". Count the shadow drawing too when measuring again.
- Keep the road, corner boards, rivals and items brighter or stronger in colour than what is behind them, also in shade.

## Items
- Five, in `ITEM`: soda, coconut, sunscreen, life ring, wave. `snow` in each is its name and picture on Snowdrift Peak (hot cocoa, snowball, ice patch, snow tube, snow wave), `city` is the same for Lantern City, `moss` for Mossfall Temple (chili pepper, jackfruit, tree sap, flower ring, frog stampede), and `echo` for Echo Canyon (cactus juice, geode, aloe gel, rope ring, tumbleweeds). They work exactly the same on every track.
- Life ring: blocks one coconut, sunscreen or wave, and lasts 16 s if nothing hits it (`RINGT`).
- Wave: rolls ahead for 2.7 s and pushes karts 2 to 3 m wide. It never spins anyone or ends a drift, and two can't stack.
- Chances are in `pick()`: the leader gets things to protect a lead, the last kart gets things to catch up with. Adding an item makes coconuts rarer, so check the hits and win rates again.
- Making an item look bigger must not change how close it has to be to hit.
- Their shapes are in `ballG`, `cocoG`, `slickG`, `waveG` and `ringG`, one for each map. Those of the four newer maps are made when the map is first picked (`shapeOf`). The canyon's tumbleweeds are copies of one shape that hang in the wave (`w.weeds`), because each has to roll by itself. What they are made of is in `SURF.thing`. You mostly see a wave from behind, so that side matters most, and its outline has to say what it is (a flat, striped back made the leaping frogs look like deck chairs. Knees out and eyes on top fixed it). Keep a thrown or dropped item under about 3,500 triangles and a wave under 13,000.

## Sound
- All sound is made by the game itself, with no files. Effects are in `SFX`. Music and sound have separate switches (`mus` and `snd` in `dwc_pref`). If `mus` was never set, it copies `snd`.
- The five tunes are written as notes in `SONGS` and are original. Keep any new one original too. Each is mixed during the countdown (`cook`), two bars at a time to keep it quick, then looped. The final lap plays 12% faster with extra drums, except at the temple, where the tune keeps to the race clock (see "The giant").
- iPhones only allow sound after a touch, and the silent switch can mute it.

## Menu and screens
- Home: a swipeable row of track pictures (`#trk`), rivals (Easy, Medium, Hard, or Alone to practise), one big Race button, then Cup and Friends. The two round buttons at the top are Best times and Settings. Keep it this simple. Anything new goes in Settings or on a card.
- The picture that stops in the middle is the picked track, and only then is it loaded. The small button on it races the track mirrored (`pref.flip`). `pref.solo` is Alone.
- The driver button opens a second page in the same white panel (`#garage`) with drivers, kart designs and the four bars.
- The cup card fits at 320 x 568 only because its picture row is hidden there once a cup is going, and its wording is short. Check it again after any change.
- Pause has only Resume, Restart, Settings and Main menu. Settings is one card (`#sets`), opened from the menu or from a paused race. How to play is inside it.
- During a race: place, lap, small map, item. The clock shows only when driving alone. Nothing pops up beside that (see "On-screen messages").
- Track pictures are in `PICS`: 384 x 214, made from the game itself with everything on screen hidden. They are very long lines, so cut the output short when searching the file.
- On the cards of Best times and Friends each picture shows one short word (`pics(on, flip, true)`): five full names don't fit there.
- Turning the phone moves the row of pictures, but must never pick another track (`beltW`, `spunAt`).
- Check at 320 x 568, 375 x 667, 390 x 680, 667 x 375 and 844 x 390, and with Safari's address bar showing at 667 x 331, 844 x 340 and 568 x 320. Everything on the menu must fit without scrolling.

## On-screen messages
- **No prompts during a race.** The owner asked to get rid of them all, because they get in the way (version 24). Nothing may pop up for what the player does or picks up: no names or explanations of items, no names of boosts, nothing about hits, blocks, slipstreams, waves or best laps, no hints, and no labels on the steering pad. The sounds, the effects and the picture on the item button say it. Never add one back, not even "the first few times only".
- The only words left in a race: 3, 2, 1, Go!, the name of the track during the countdown, Final lap, Wrong way, the red warning when something comes up from behind (`warn`), one line when the map changes (`news`), and in races with friends who left, who is back and a lost connection. If a slow phone is switched to Low, it says so once.
- How to play, in Settings, is the only place that explains anything.
- To check: full races on every map with nothing saved on the phone, listing every word that can be seen.
- Upright, messages sit just below the small map (`--mt` in the styles). Sideways, they sit between the lap counter and the map. Long ones shrink to fit (`fit`). Check new wording at 320, 375 and 390 wide, and 667 and 844 sideways.

## Rivals
- Easy is the original set-up and must stay exactly as it is. Easy rivals don't use start boosts or slipstreams, but they do get the new items. Medium and Hard were made harder in version 8.
- Aim for: a good drifter wins about half of Medium races and about 1 in 4 on Hard. Someone who never drifts comes 3rd or 4th on Medium.
- They are harder because they drive better (tighter lines, stronger drift boosts, speed pads, items saved for the right moment), not because they cheat. Their top speed is capped at `cap`, and hits on the player should stay at about 1 to 2 a race.
- On Medium and Hard, who is quickest changes every race, and rivals leave the player room when passing, going by where the player is heading. Closer racing means more contact, so check that shoves stay at about 1 to 1.5 a race.
- `beach` in `DIFF` sets the pace of Medium and Hard rivals there. Beach with the tide, 96 races a level with a good drifter: Medium 55% (45% mirrored), Hard 28% (25% mirrored), about 1.8 to 2 hits a race. An average player usually comes 4th on Medium, someone who never drifts comes 4th, and Easy is always won. The test driver bumps into coral about once every three races. Before the tide, the longer beach, 95 races a level with a good drifter: Medium 51% (39% mirrored), Hard 24% (25% mirrored), about 1.7 to 2 hits and waves a race. An average player comes 3rd or 4th on Medium, someone who never drifts comes 4th, and Easy is always won.
- Version 11, over 200 races a level with a good drifter: won 47% on Medium and 24% on Hard, with about 1.3 hits and waves a race.
- `peak` in `DIFF` is the same setting for the mountain. Easy is 1 on every track. Mountain with the snow, 80 races each with a good drifter: Medium 51% (50% mirrored), Hard 26% (21% mirrored), about 1.5 to 1.9 hits a race. An average player usually comes 3rd or 4th on Medium, and so does someone who never drifts. Easy is always won. Before the snow: Longer mountain, 80 to 95 races each with a good drifter: Medium 44% (50% mirrored), Hard 31% (19% mirrored), about 2 hits and waves a race. An average player comes 3rd or 4th on Medium and is hit about twice.
- Version 13, 100 to 200 races each with a good drifter: Medium 48% on the beach and 46% on the mountain, Hard 27% and 22%. Hits and waves about 1 a race on the beach and 2 on the mountain. Mirrored is about the same.
- `lantern` in `DIFF` is the same setting for the city. City with the festival, 96 races each with a good drifter: Medium is set between two paces that were measured, 40% (47% mirrored) and 60% (51% mirrored), Hard 31% (25% mirrored), about 1.7 to 1.9 hits a race. An average player and someone who never drifts usually come 4th on Medium, sometimes 3rd, and Easy is always won. Version 14, 150 races each with a good drifter: Medium 52% (47% mirrored), Hard 28% (26% mirrored), about 1.2 hits and waves a race. An average player comes 3rd or 4th on Medium, and Easy is always won.
- Longer city, 80 to 95 races each with a good drifter: Medium 54% (46% mirrored), Hard 31% (33% mirrored), about 1.7 hits and waves a race. An average player comes 4th on Medium, sometimes 3rd, and Easy is always won.
- `moss` in `DIFF` is the same setting for the temple. Temple with the giant, 96 races each with a good drifter: Medium 45% (49% mirrored), Hard 24% (30% mirrored), about 1.6 to 1.9 hits a race, of which the frogs 0.3 to 0.4. An average player usually comes 4th on Medium, sometimes 3rd, someone who never drifts comes 4th, and Easy is always won. Before that: Longer temple, 95 races each with a good drifter: Medium 45% (44% mirrored), Hard 27% (20% mirrored), about 2 hits and waves a race. An average player comes 3rd or 4th on Medium and is hit about 3 times, someone who never drifts comes 4th, and Easy is always won. Version 15, 250 races a level with a good drifter: Medium 49% (41% mirrored), Hard 31% (26% mirrored), about 1.7 hits and waves a race. An average player comes 3rd on Medium, someone who never drifts comes 4th, and Easy is always won.
- `echo` in `DIFF` is the same setting for the canyon, and `wind` there says how well rivals read it. 288 races each on Medium and 192 on Hard, with a good drifter who reads the wind right two times in three: Medium 47% (46% mirrored), Hard 22% (25% mirrored), about 1 hit a race. Someone who always reads it right wins 74% on Medium, someone who stays on the high road about 31%, on the low one 26%. So reading the wind counts as much as drifting there, and that is on purpose. An average player usually comes 4th on Medium, someone who never drifts 3rd or 4th, and Easy is always won. Strong shoves: about 1.5 a race.
- Changing a split road or a corner also changes how fast the rivals go. Measure the win rates again after any layout change.
- Test difficulty with at least 80 races a level. With 20, the win rate can swing by 10 to 15 points on luck alone.

## Shared best times
- Best laps go to a free Google Firebase list, one row per phone per list. There are 30 lists: 5 tracks, normal and mirrored, at 3 race speeds. Their names start `beach4`, `peak4`, `lantern3`, `moss3` and `echo1` (`list` in `TRACKS`). Race speed needs its own lists because it changes lap times.
- `ONLINE` near the top of that part of `index.html` holds the project name and web key. They are not secret. While they are empty, sharing is off and the card shows this phone's times only.
- `shared-times-rules.txt` is what keeps the lists fair: each phone can only change its own row, times can't get slower, and laps quicker than possible are refused. A change to it does nothing until the owner pastes it into Firebase (Firestore, Rules, Publish).
- If a change makes karts or boosts quicker, or a track shorter, lower the fastest possible laps in both places: `FLOOR` in the game and `fastest()` in the rules.
- A new track or race speed needs new list names in `fastest()` too.
- Nothing is sent until the player picks a nickname. A lap where the race speed changed part-way doesn't count. With no internet, laps wait in `dwc_send` and go later.
- Always put nicknames on the page as plain text, never as HTML, because other people type them.
- Saved on the phone as `dwc_times`, `dwc_send`, `dwc_nick`, `dwc_phone` (this phone's anonymous pass) and `dwc_looked`. Losing `dwc_phone` means the player can't update their old row.
- Test against the Firebase emulator (`firebase-tools`, needs Java 25), never by sending made-up laps to the real lists.

## Racing friends live
- 2 to 4 people, each on their own phone, in a room with a four-letter code. No rivals in these races. Friends button on the menu, all the code is under "racing friends live" in `index.html`.
- It uses Firebase's Realtime Database, in the same project as Best times (which uses Firestore). `ONLINE.db` holds its address. While that is empty, the Friends button is hidden and nothing is loaded.
- `friends-rules.txt` is pasted by the owner into Firebase (Realtime Database, Rules, Publish). Changing the file alone does nothing.
- Each phone drives its own kart, with the same code as racing alone. Never make the player's own kart wait for, or be moved by, messages from the internet.
- Phones report ten times a second. Friends' karts are drawn where they should be now (`glide`), then eased onto each new report (`heard`, `remote`). Don't switch to showing them late: karts side by side must look side by side on both phones.
- Whoever is hit decides it was a hit, on their own phone, and tells the others. Keep it that way, or items hit people who dodged.
- All phones share the database's clock (`sync`). A clock that is 50 ms out draws karts nearly 2 m wrong.
- The person who has the lowest place in the room is the host: they pick the track and start. If they leave, the next one takes over by itself.
- Two people can't have the same driver, because there is one model per driver.
- If someone drops out, their kart goes, and it comes back if they reconnect. If a phone goes quiet, its kart blinks and can't be bumped. 45 seconds after the first finish, time is called (`LIMIT`).
- If a change means phones with the old game can't race phones with the new one, raise `VERSION`. It is 9 since Echo Canyon. That needed no change to `friends-rules.txt`, which already allows up to ten tracks.
- The tide turns within 0.02 s on every phone. A friend race's clock starts a hair later than when alone, so to compare the same steering in both, take out what goes by the clock first (`SURF`, `TRAPS`, `SKI`, `GLOW`). Then the paths match exactly on all four maps.
- What was measured with three phones and a delay of 90 to 130 ms: every map changes within 0.03 s on all phones, the drums and frogs within 3 ms, the avalanche within 0.2 m, and the snow is clearly different on 2 to 7% of the tracks.
- In the canyon each report also says which road the friend is on and whether they mean to change (`k.wishT`: only a wish that lasts, not a flick of the thumb). Without it, friends jumped several meters where two roads part. Until their own phone says that they have changed, a friend is drawn on their old road (`fenced`). Items carry their road number too. Measured with three phones: the wind turns within .02 s on all of them, and friends are drawn .6 m out typically.
- A friend thrown or swallowed by the giant follows the same path at the same time by the shared clock (`from`), and lands by it too, without waiting for the next report. Before that they hung in the air for a third of a second at the end.
- When a wave catches someone or a life ring blocks something, that person's phone decides and tells the others, the same as for hits.
- Friends' karts are kept inside the road's limits too (`remote`), so they are never drawn inside an island. Which side of an island a friend is on comes only from the last place their own phone reported (`side`, `l0`), never from a guess. Guessing put someone who scraped along the island on the wrong side for up to a second.
- Test with the Firebase emulator (auth and database) and several browser pages in real time, with a made-up delay of about 80 to 140 ms each way. Expect friends' karts to be typically under 1 m out. The fake delay must keep messages in order.
- Also check: leaving, the host leaving, a dropout and return, joining late, a full room, a wrong code, and no internet.

## Things already learned
- A pad that follows or re-centers on the thumb made players steer the wrong way. Don't bring it back.
- The game runs in fixed 1/120 second steps, and the picture blends between them. Keep it that way.
- Steering help should back the player up, not drive. With nobody steering, the kart should leave the road.
- Drifting well should beat not drifting by several seconds a race.
- Hills: the ground's height depends only on how far round the lap you are, so the road is level from side to side and steering works the same on a slope. A kart's `y` is its height above the ground, not above sea level.
- Karts only leave the ground at ramps. Ordinary crests must not cause hops, because a hop pauses the drift charge.
- Landings ease down over the last metre or so, and the camera's height goes through springs. Keep both, or landings feel like a thud.
- Speed is the same uphill and downhill, so the driving feel matches the beach.
- Mirrored tracks are the same scenery flipped over, not a second copy, so they cost no extra loading. Any new sign with writing on it must be added to `TRK.signs`, or it reads backwards when mirrored. Painted shapes on the road have no writing for the same reason.
- A `//` note put in the middle of a long line switches off everything after it, without any error. It has cost real features three times (drifts following the bend, the speed zoom, friends' karts). Put notes on their own line, or at the very end of one.
- After any change near the driving code, drive a kart with the same steering in the old and new version on plain road and compare. Win rates alone did not show that drifting had changed.
- Before giving a kart a new value (`k.something`), search the whole file for that name. `k.held` already meant that the Drift button is held. Using it for something else broke drifting on every map, without any error. Only the win rates (4% instead of half) and lap times showed it.
- Look for hops with drivers who weave from side to side and change their mind, not only with ones who race well, and look at every kart. An average driver was snapped sideways about once a race on the canyon, at a limit no good driver ever touches.
- When comparing two versions of the game, load both tracks first, then set the same random numbers from the very first race. (Up to version 11, building a track used up random numbers.) The count of dropped sunscreens carries over from one race to the next and changes how rivals dodge.

## Before finishing any change
- Load the game at 390 x 680 and 844 x 390 and check for errors and overlapping buttons. Swipe through all the tracks twice and check that memory doesn't grow.
- Check that a drift holds its side with the thumb pushed fully each way.
- If the change touches a track piece: check it mirrored too, and that no kart or camera makes a sudden jump there.
- Run a full race on Medium, on every track.
- If the change touches the cup, the menu or saving: play a full cup, close and reopen halfway, and check a tie and each unlock.
- If a change isn't meant to affect the beach, check that a beach race with the same steering still comes out exactly the same.

## Lap times, and room for the big features
- All four maps were made longer in version 16, so a good driver takes 40 to 45 s a lap on Standard. Races stay at three laps. Good and average driver, in Medium races: beach 43.8 and 47 s (with the tide), mountain 43.2 and 44.9 s (with the snow), city 42.2 and 44.8 s (with the festival), temple 41.5 and 44.2 s (with the giant). The canyon by road: see "The two roads". Before: 23.9 and 25.3, 33.5 and 34.9, 30.5 and 32.3, 29.8 and 31.4.
- Something changes every 5 to 8 seconds: a corner, a new view or a choice. Keep it that way.

## The look: Golden light
The owner was shown three looks on the beach (hand-painted storybook, golden light, handmade miniature) and chose **golden light**. They played and approved Driftwood Beach (version 21). Version 22 gave the other three maps the same look, and they said yes to adding it. Echo Canyon (version 23) was built in it from the start. All five are in the main game. The pages in `style-tests/` are for reference and are not part of the game. The tools that make the skies and the menu pictures are in `style-tests/tools/`.

**In one line:** one low sun does all the work. Long soft shadows, light that glows through leaves, cloth, fur and water, shining paint, wet sand, warm light against cool shade.

**Rules for every map**
- Each map has its own hour and weather, so golden light does not mean sunset everywhere. Beach: late, golden afternoon. Mountain: icy dawn. City: rain at night. Temple: morning mist. Canyon: early morning sun, then a sandstorm. See "The maps" below.
- One low light, and everything follows from it: warm where it falls, cool (lilac, blue) in the shade. Shadows have the color of dusk, never black or gray.
- A small palette for each map. The world stays softer in color than karts, items, kerbs and obstacles.
- Nothing may look like flat plastic. Every part says what it is made of, and has a grain when you are close.
- Every view has something close by, something in the middle and something far off. Rather one good thing than five plain ones.
- One breathtaking view per map, where the road climbs or opens.
- Road, rivals, items and obstacles are easy to see at full speed, towards the sun above all. No flashing, no camera shake. Everything eases in and out.
- Looks never change how anything drives. The same steering must give exactly the same race as version 20.

**The maps**
- **Beach** (`GOLDEN`): honey-colored boards and sand, turquoise water, lilac clouds, coral red. Best view: the climb over the white bridge (564 to 616).
- **Mountain** (`DAWN`): the sun is just up. Peach light, blue-lilac shade, pink light on the peaks, a sea of cloud below the road (`cloudSea`). Snow lies thick and soft on roofs, walls, firs and rocks, and sparkles close by. Dark firs and red signs stand out against it. Best view: off the top, over the sea of cloud and down the open slope (538 to 640). Blue still means fast snow and white slow snow, so nothing else on the slope may be blue. The packed road is darker than the snow beside it. Behind the row of rocks at the landing stands a strip nobody sees that throws the shade below it (`TRK.cast2`), because the sun shone through the gaps.
- **City** (`RAIN`): the lanterns are the light, the moon hardly counts. Wet stones mirror lanterns, shops, trams and floats, rings spread in the puddles, rain falls through the lamplight. Deep blue and plum against amber, coral and mint. Spectators wear raincoats and carry paper umbrellas. Best view: the lit avenue with the whale over it. The road, kerbs, karts and items shine by themselves, or they are lost in the dark. Every kart has headlights: yours light the street ahead (`headlight()` before every picture, `kBeam` in the shared light), and rivals' lie on the road as pools of light (`trail`). Karts keep their own colors in the beam. Unlit lanterns on lap 1 are pale paper, not dark shapes, and nearly every window along the tower road is lit.
- **Temple** (`MORN`): sun through mist over a mossy ruin. Moss green, jade water, warm pale stone, gold light, cool blue-green shade. Coral red for frogs, flowers and kerbs. Mint belongs to what is awake: glowing stones, cracks and carvings. Best view: under the stone arch at 519, with the sun over the lake and the hill that is really a frog. Mist towards the sun must stay thin, or it hides the giant you drive at. Moss may never cover a sign, a painted part or a glazed tile.
- **Canyon** (`MESA`): early morning sun, low enough to lay long shadows across the road. You drive towards it on the first long side, and it comes from behind on the second. Rust red, apricot and cream rock in layers, turquoise water and sky, sage green. On lap 3 everything turns amber. Orange belongs to the high road and blue to the low one, on signs, kerbs, windsocks and the small map, so nothing else beside the road is painted in those two. The storm takes away what is far off and never the road, kerbs, karts or signs. Best view: halfway round, with the waterfall straight ahead (step 575).

**Giving a map the look** (`GOLD` is on while such a map is shown)
- Its entry in `TRACKS` gets `gold`, like `GOLDEN`, `DAWN`, `RAIN`, `MORN` and `MESA`. In it: the sun, the light from the sky, the ground, the sun's side and the other side (`sun`, `AU`, `AD`, `AW`, `AC`), what shiny things show below the horizon (`G0` to `G2`), the haze, the colors of the sky (`skyC` in `sky`), its picture (`pan`, with `land` rows of far land under the clouds, and `pk` for how bright it may get), the strength of shade in corners, glow, rays and dark edges (`end`), the color of the rays (`ray`), mist on low ground (`mist`, `mistC`), the height of the water that mirrors (`level`: a number, a function, or `false`), and what lies on top of walls (`top`: snow, moss). For a night: `night`, `wet`, `moon`. For a map with a mountain: `tall`, so that the sun's shadow picture follows the height of the ground. For powder and smoke: `puff`, their color and how much shape they have.
- The sky is one picture that goes all the way round, 100 to 200 KB, in `art/`. It is loaded only when that map is picked, and the game works without it (the sky is then clear). Keep `crossOrigin` on it, or a strict page host makes the sky go wrong. In a private preview, put the picture inside the page. The `art` folder must always sit beside `index.html`. `clouds-*.js` and `land-*.js` in the tools paint the clouds and the far land, and `join.py` puts them together. Light the clouds from the side where the map's sun is.
- What a part is made of is its `k`: `PAINT`, `WOOD`, `LEAF`, `CLOTH`, `ROCK`, `STRAW`, `METAL`, `GLASS`, `FUR`, `BARK`, `SHINE`, `CORALK`, `HULL`, `INSIDE`, `SAIL`, `PLASTER`, `WATER`, `FOAM`, and for the later maps `SNOWK`, `ICEK`, `FIR`, `ALP`, `LITWIN` (lit windows), `MASON`, `PAPERK` (lit paper), `CAPK`, `SCREEN`, `BLOOM`, `KITEK`, `UMBK`, `TRAMK`, `TRAMP`, `AZAL`, `CANOPY` (jungle crowns), `GLYPH` (carvings that glow), `ROLLK` (snow on something that rolls, so its grain turns with it), `TUMB` (the same, fading into the avalanche's powder). The items have their own: `PACK` (snow), `ICEI`, `DOUGH`, `SCALEK` (fish), `PAPR` (firecrackers), `SPARKY`, `EMBER`, `PUDDLE`, `RIND`, `AMBER`, `PETALK`, `FROGK`, `LEAFI`, `KNIT` (wool and rope), `GEMI` (crystal), `GELI` (gel). Without one it is guessed from its color. `SHINE` glows by itself.
- What each surface looks like is in `SURF`, one entry for each kind of ground and road (with the map's id in front when it is that map's own, like `'moss jungle'`), and one (`move`) for all the scenery. New materials are made with `gold(name, ...)`. One made by hand needs `isGold` set after it is made, which `goldS` does. Set among its options it is ignored, and the material is changed a second time and breaks. `LITH`, `LITV` and `LITW` are the shared start of a shader written by hand.
- Materials made while the page loads think the new look is on. The ones for the old look (phones without WebGL 2) use `patch0`.
- Many of the same thing go through `herd` (palms, grass, posts, firs, lanterns, jungle trees, frogs): full close by, simpler further off, and only what is in view. Rocks, islands, houses and crags have makers of their own (`rockM`, `isleG`, `house2`, `townhouse`, `cragG`, `craggM`). `meltG` grows one smooth skin over rounded shapes, which makes good animals (the frogs, the giant). `clumpG` packs a snowball in the same way, and `hugG` lays a stripe on a body's skin (the bands on the stone frogs). New shapes must not use up the scenery's random numbers (`sr`, `sn`), or everything after them moves: build them inside `aside`.
- The crowd and anything with a front must face the road: turn it by the road's direction plus a quarter turn on the right side of the road, and minus a quarter turn on the left. All maps do this now. Keep crowd groups about 60 m across.
- The picture on the menu (`PICS`) is 576 x 321, made with `menupic.js` and put in with `setpic.py`.

**What was learned**
- Bright colors in full sun turn pale, and strong reds turn flat. Hold a thing's own color back and let the light do the rest.
- Driving towards the sun, the shine of the boards turned the whole road ahead pale. So the shine of a road and its paint (`m.g`) fades out from 3 to 20 m ahead. Every road needs this, wet streets above all.
- Items, obstacles and karts stand in much less haze than the scenery, and give off a little light of their own.
- Shadows are thrown by simpler copies (`cast`), and the shadow picture moves in whole dots, or edges crawl.
- Where water meets sand near the road, the ground is cut into finer squares. Otherwise the shoreline looks like a saw.
- Anything dear to draw needs a plain copy (`far`) with the same outline, down to its lumps and branches, or it shows when the two change over. Groups must be small enough to change over at 50 to 60 m (each coral gate is a group of its own). Small things more than 240 m away aren't drawn at all (`end` in `batch`).
- Something that throws its shadow as a much plainer copy needs `back`, or it shades itself in patches.
- Fine grain must fade out before it is smaller than a dot on the screen. Bumps on a surface (`kBump`) otherwise turn into little blocks.
- Far islands may only be so hazy, or they vanish into the sky.
- After the phone drops its graphics memory, call `letGo()` first, then draw the shadow and sky pictures again.
- In the dark and in shade, bumps made with `kBump` turn into square blocks. Use `kTip` with `kLump` there. Straw on thin ropes sparkles, so ropes are cloth.
- Noise turns into stripes on steep walls when its coordinates are mixed. Choose them by which way the wall faces. A pattern of cells on a square grid shows as rows on leaves. Layered noise looks like leaves.
- Lines of moss or snow that follow every ledge look like a cartoon. Let them break up, and leave most of the stone bare. Cliffs and crags look natural with flat tops and blocky outlines, not as cones.
- Shine on small tiles must fade with distance, or roofs glitter.
- Falling water needs frayed edges, and foam and soft spray where it lands.
- A material that reads the mirror picture may never be drawn into it. Only things on layer 1 are, and those must be plain copies.
- On Low, anything that adds light to the picture must first take away the lifted black, or a pale square shows around it.
- `batch` puts loose pieces together only if they have a `far` copy, or `null` for "gone from further off". A piece without one is drawn separately, which costs more than its triangles. A group in which everything is gone from further off throws no shadow then, so don't ask it to.
- Long strips and the ground: a few big pieces. Statues and crowds: many small groups. The first saves draws, the second triangles.

- Flat see-through puffs cut hard shapes out of solid things that stand in them. Draw the puffs first, and let the solid thing fade into them by itself (the avalanche's lumps).
- A puff or a flame must fade out before the edge of its little picture, or it shows a straight cut.
- Snow powder lit from behind must let the light through, or it looks like dark smoke. Smoke at night needs some light of its own, or it looks like ink.
- The sun's shadow picture has to follow the ground. On the mountain it stayed at sea level, and a big shade went out all at once halfway through the glide.
- A net of cells looks like cracked skin on blossoms. Layered noise looks like petals. Foam on thin water is thin lines (the lace in the fourth channel of the wave picture, `kWav`), not blotches.
- Nothing may stand between the camera and the player's kart. Trams, floats, kites, the yeti's snowballs and the stone frogs dissolve while they do (`dissolve`, `shown`, `ghost`, and `fading` for one big thing). A wave that comes from behind runs low until it has passed. Anything new and big that moves on the road needs one of these. It happens mostly after a hit, so test whole races with an average driver too.
- Try every map on a phone without WebGL 2, not only the beach. In the mountain's builder a color was called `GOLD` too, and hid the switch for the new look, so that map had a black sky there. The color is called `GILT` now.
- Orange in full sun turns pink or looks like a traffic cone. Honey is a dark brown yellow with a bright rim.

**Karts and drivers**
- Built from soft shapes in `driver` and `body`, with 19 joints (`JOINTS`): chest, head, arms, wheels, steering wheel, then ears, tail and scarf, which swing by themselves (`sway`).
- Faces are `MOODS` (calm, race, drift, zoom, air, hit, pass, miss, win, glad, sad). `mood` eases from one to the next. Drivers grin at a boost, squint in a drift, gasp when hit, and look at whoever they pass.
- Fur is a few thin shells (`fur`), on High only and within 20 m. The simple model takes over beyond 26 m (14 m on Low).
- The pictures of the drivers on the menu are in `SNAPS`. Make them again if a driver changes.

**Effects**
- All in one set of flat pictures (`puff`, kinds `SPARK` to `POOL`), with ribbons behind the wheels (`streamer`), glows (`flare`) and light on the ground from flames (`hot`). Add new ones there.
- They grow with each boost level: blue, gold, then pink. The Drift button takes the same colors.
- Powder and rings follow the slope of the road (`gX`, `gZ`), and low rings lie flat on it. No ring may get so big that it fills the screen.
- What blows past belongs to the map (`bits` in `TRACKS`). `zip` stretches the edges of the picture at speed. The kart and the road ahead stay sharp.

**Fly-past and finish**
- `tour` in `TRACKS` gives the camera's path over the map, then it swings down behind the kart: about 7.5 s before single and cup races. A tap or any key skips it. There is none on Restart, with friends, when the phone asks for less motion, or on a map without a `tour`.
- At the line: a moment of slow motion (not with friends), a camera that comes round to the driver, paper cannons (more for a better place), and the results after 3.3 s or on a tap.

**Menu and race display**
- Ivory paper, sand, deep sea green for what is picked, coral for the main button. Shadows have the color of dusk. All of it is in the variables at the very top of the styles.
- Safari's address bar takes a lot of the height sideways: check 667 x 331 and 844 x 340 too, and 568 x 320. Low screens hide the picture row in the cup card and put the small map beside the pause button.
- While the page opens, the panel keeps room for the track pictures, and the map fades in (`awake`).

**High, Low and slow phones**
- High draws a picture from the sun for soft shadows, a mirror picture for the water, then glow, sun rays, shade in corners and the grading. Low uses the same surfaces in a simpler way (`lo`), without any of those extra pictures, and still shows planks, grain and simple shadows. Look at both after every change.
- A slow phone first gets a less sharp picture, then fewer extras (`spare`: 1 leaves out corner shade and the mirror picture, 2 makes shadows smaller as well), then Low. Each step is kept only if it helps, and settles within about 13 s. A phone held at 30 pictures a second goes back to full High.
- A phone without WebGL 2 shows all maps in the old look.
- Limits for a map: High 550,000 triangles and 200 separate draws at most, everything counted. Low 360,000 and 140.
- What each map costs, average over a lap and the busiest spot, in thousands of triangles and separate draws:

| | High sideways | High upright | Low sideways |
|---|---|---|---|
| Beach | 327 and 115, busiest 490 and 180 | 284 and 97, busiest 448 and 156 | 214 and 76, busiest 348 and 126 |
| Mountain | 335 and 125, busiest 526 and 169 | 280 and 103, busiest 468 and 143 | 200 and 90, busiest 327 and 132 |
| City | 322 and 118, busiest 448 and 154 | 278 and 100, busiest 400 and 134 | 247 and 89, busiest 344 and 124 |
| Temple | 354 and 139, busiest 458 and 186 | 293 and 117, busiest 376 and 142 | 243 and 90, busiest 347 and 134 |
| Canyon | 283 and 131, busiest 390 and 182 | 244 and 106, busiest 325 and 139 | 201 and 79, busiest 310 and 129 |

- Memory stays level: about 310 shapes and 68 MB on the graphics chip, however often you swipe through the maps. Copies drawn outside a map's own group (shadow copies, herds) have to be let go one by one in `unload` and `bake`.

## Four worlds: the plan the owner approved
Each map is its own world with its own way to race. Built one at a time, and all are done. Echo Canyon came later (version 23), from a brief and a drawing the owner said yes to. All five are in the main game.

**Tests every map must pass**
- One sentence describes it, and that sentence fits no other map.
- With the scenery taken away, it would still race differently from the others.
- Its obstacles are characters or things that live there, not objects placed on a road.
- It tells a story over three laps, so lap 3 looks and races differently from lap 1.
- It has one moment worth telling a friend about.

**Rules**
- No feature or obstacle type appears on two maps. Speed pads, items and simple jumps are fine.
- At least half of the features reward skill or offer a choice. Hits stay at 1 to 2 a race.
- The theme carries through the road surface, start line, crowd, sounds, and a clear signal when the map changes.
- A map changes when the first kart starts a new lap, at the same moment for everyone. It never closes a road on someone already using it: a road only closes once the last kart has left it.
- Steering and drifting stay exactly as they are. Laps of 40 to 45 s, the same rival win rates, smooth cameras, and no more to draw than now. Everything works mirrored, in both cups and in friend races.

**How you earn speed on each:** beach, catch a wave and stay on it. Mountain, pack down a line and stay in it. City, tuck in behind things that move. Temple, drift over the right stones. Canyon, be on the road that has the wind.

1. **Driftwood Beach** (built). The tide picks your road: over the bridges, across the sea floor, then home over the deck of a floating wreck.
   - Lap 1, high tide: both bridges and round Cockle Island. Waves run along the beach, and riding one gives speed. Lap 2, the sea drains away: a different road under both bridges, through a coral garden (pick a gap) in the middle of Cockle Island, then a tight squeeze through the inside of the wreck. Lap 3, the sea comes back: water pours into the garden from the sides with new waves to ride, and the wreck floats up, so you race over its deck.
   - Lives there: hermit crabs in buckets and teapots, crossing in lines. On lap 3 they run for high ground, which shows the dry line.
   - Stays: both bridges, Cockle Island (its outer road is only driven on lap 1). Goes: crane, ship wall, glide, sandcastle split, the old waves that slowed you.
   - Theme: boards, then rippled wet sand. A tide clock at the start line. The crowd follows the sea out with buckets. Harbor bell and draining water when it changes.
2. **Snowdrift Peak** (built). The mountain remembers where you drove, so everyone builds the fast line together, until an avalanche wipes it away.
   - Lap 1, fresh snow: the glide lands on an open slope three roads wide, slow everywhere. Follow a ski racer to use their track. Lap 2, packed tracks: karts, skiers and snowballs have all left tracks. Join the fast one or build your own. Lap 3, avalanche: outrun it, or let it carry you, fast but shoved around. Your own steering stays the same.
   - Lives there: ski racers weaving through gates, and a yeti who throws giant snowballs at the noise with his eyes shut. He never wakes up, because waking a giant is the temple's story.
   - Stays: the climb, the game's only glide, the ordinary ramp. Goes: snowplow, ice cave wall, village split.
   - Theme: snow that shows every track. A ski timing hut at the start. Skiers with cowbells. An alpine horn, then a rumble.
3. **Lantern City** (built). Race through the traffic of a festival parade: tuck in behind trams, weave past the floats, then drive through a whale.
   - Lap 1, getting ready: dark lanterns, half-built floats, trams that run beside you to tuck in behind. Lap 2, the parade: floats roll down the avenue in threes. Weave between them or drive up over them. Kites dive low with an item on their tail, a risk worth taking. Lap 3, the whale: the glowing paper whale swims down with its mouth open. Everyone inside is pulled along, so they burst out side by side before the sharpest corners.
   - Lives there: trams, floats, kites, the whale.
   - Stays: the avenue and the game's only wall drive, now all the way down the tower. Goes: glide, moon turtle split, trams that cross the road.
   - Theme: wet streets that fill with confetti. A paper gate that gets painted, then lit. Lantern carriers. Gong and fireworks.
4. **Mossfall Temple** (built). Drift over the glowing stones to wake the temple, then race to the drumbeat of a giant frog.
   - Lap 1, asleep: drift over a whole row of stones and it lights up and gives a push. There is a mossy hill in the lake. Lap 2, the drums start: stone frogs leap across the canyon road on the beat, and lily pads bounce you forward. The hill opens its eyes. Lap 3, the hill was a frog: it stands up and rolls out its tongue. Hit the middle and it flings you over the canyon, a short throw with no steering, so it isn't a second glide. Miss, and it swallows you for a second and spits you out. The road beside it stays open.
   - Lives there: stone frogs and the giant frog.
   - Stays: broken bridge, waterfall burst (now at the way out of the gallery behind the water), the frog gate without its doors. Goes: temple wall, glide, logs, doors, great tree split. Linked drift corners replace the straight they leave.
   - Theme: mossy stone with glowing cracks. Two frog statues whose eyes light up at the start. Tree frogs that join the drums. Drums.

5. **Echo Canyon** (built). Two roads side by side, and a wind that blows along one of them at a time. The drawing the owner said yes to is in the project's history, in `plans/echo-canyon/` (the slot has since moved to the bend after halfway, because it saved nothing at the end of the lap).
   - Lap 1, a clear morning: learn the two roads and the four places to change. Lap 2, dust on the horizon. Lap 3, the sandstorm: the wind turns every 13 s instead of 20.
   - Lives there: a mountain goat on the plank bridge, armadillos in the slot, tumbleweeds.
   - Theme: red earth and river sand, windmills and windsocks that show the wind, a stone arch at the start. Chimes ring before the wind turns, up the scale if it goes to the high road and down if it goes to the low one.

## Next steps, in order
1. The owner plays Echo Canyon, now in the main game, and says what to change. Ask above all whether the signs come early enough, whether the wind is easy to follow, and whether the road is easy to see in the sandstorm
2. See how the game runs on the owner's iPhone, and adjust High and Low if needed. It has only been measured on a computer without a graphics chip
3. Switch on shared best times and racing friends (both built, waiting for the owner's Firebase project), then check them against the real thing
