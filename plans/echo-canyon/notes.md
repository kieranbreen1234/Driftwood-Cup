# Echo Canyon: the plan

Status: the owner has been shown the two pictures and has not answered yet. Nothing of this map is in the game. Wait for their OK before building. Delete this folder once the map is built and `CLAUDE.md` describes it.

- `1-map.png`, `2-switch.png`: what the owner was shown.
- `roads.json`: the finished shape. Corners of both roads (for `fromCorners`), the middle line of the eight ways between them, and where every switch lies.
- `best-w.json` and `tools/`: how the shape was found, timed and drawn. The scripts expect to lie beside each other in a scratch folder, with `lib.js`, `drivers.js` and `bot13.js` in a folder `t` next to it, and Three.js r128 in `three/package/build/`.

## What the owner asked for
- Two roads side by side for almost the whole lap. Choosing when to switch is the heart of the race.
- High road: sunny cliff ledges and rope bridges, wide sweeping corners, easier to drive fast. Low road: along the river, through caves and under rock arches, tighter corners with more chances for drift boosts.
- Close enough to often see karts on the other road. They cross over and under each other. Both take about the same time when driven well.
- Four or five switch points a lap (a ramp down, a spiral up, a bridge across, a cave exit). The roads meet briefly at the start line and once around the middle.
- Clear signs well before each switch. Staying is the default, switching is one easy, deliberate move. It costs little or no time and never means a sharp turn or a sudden stop.
- A strong wind blows along one road at a time and gives karts there a little extra speed. Flags, dust and sound show which. It changes at set times, the same for everyone, with a warning first.
- Each road has different item spots and one risky shortcut of its own.
- Lap 3: a sandstorm rolls in and the wind changes more often. The road stays easy to see.
- Everything original. No copy of any existing game's map, layout or look. No other map's special feature here.
- Steering and drifting unchanged. A good driver takes 40 to 45 s a lap on Standard, whichever road.
- Places stay fair and steady when karts are on different roads. The small map shows both roads and who is on each.
- Rivals use both roads, switch for good reasons and don't all follow each other. Win rates as in `CLAUDE.md`.
- Smooth on an iPhone, also on Low, with both roads in view. Works mirrored and in friend races. Own music, menu picture, best-time lists, fastest allowed laps, new `VERSION`.
- Leave the cups and the other maps alone.
- Order: plain roads and switching first, tested before any scenery. Time laps on high only, low only, and switching with the wind (switching well should win 1 to 2 s a lap). Then full races at each rival level, upright and sideways. Then update `CLAUDE.md` and tell the owner what to try on the phone.

## The shape
- One canyon, about 620 by 375 m, driven clockwise. The roads' middles lie about 32 m apart, the high road about 8 m above the low one.
- They swap sides four times, each time with the high road going over the low one. Every crossing is a switch point from both roads: 1 The Ramp, 2 The Bridge, 3 The Spiral (the way up swings round Echo Rock), 4 The Cave.
- That makes eight ways across, each 12 m wide and 137 to 158 m long, on the outer side of the crossing. A way goes nearly straight on while the main road bends away, so switching feels easier than staying. Tightest bend 42 m (up at 3), all others 51 m or wider.
- At 1 and 3 the high road's lane is on the left and the low road's on the right. At 2 and 4 it is the other way round.
- A lane opens over 36 m before the rock, and a way closes over 36 m after it joins. Between a way that joins and the next lane on the same side there are at least 71 m, so nobody who has just come up is taken down again by accident.
- Start and halfway: one road, left half high, right half low. Cross to the other half to change.
- Risky shortcuts: both in the last bends before the finish, after the last switch. High: a narrow plank bridge across the inside of the sweep. Low: a slot through the rock. The `FORKS` piece can do this, and no map uses it now.

## Both roads as real roads
- Ten roads in one `ROADS` list, all with the same number of steps (about 1,109): 0 high, 1 low, 2 to 9 the ways. Outside its own stretch a way is the same as the road it leaves or joins.
- The same step means the same place in the lap on every road: start, gates, joins and halfway lie on matching steps (`places` in `roads.json`). That keeps places steady.
- `k.c` says which road a kart is on, as on the beach. At the rock a kart that has steered into the lane (more than about 9.5 m from its road's middle) is handed over. Only its step and its distance from the middle are worked out again. Spot, speed, direction and drift stay. Everyone else is kept on their road by a soft push, as at an island (`iG`).
- Several places use `ROADS` to mean "the beach" (`surf`, `toWave`, `splashy`, `buildTraps`, `snags`, `drawMap`, `inner`, `apart`, `clear`). They need a version for this map, and a beach race must stay exactly the same.
- Steps are not equally long on every road (within a few percent), so what moves by steps needs the road's own length of a step.
- Friends' reports pack the road into 2 bits today. Ten roads need more.
- Karts on the other road can be seen but not bumped, and items stay on the road they are used on. A way counts as the road it leads to for the wind.

## Measured, with the real steering on bare, flat roads, without wind
| | Good driver | Never drifts |
|---|---|---|
| High road only | 45.3 s | 46.7 s |
| Low road only | 45.2 s | 48.8 s |
| Switching at all four, starting high | 45.9 s | 46.3 s |
| Switching at all four, starting low | 44.5 s | 48.4 s |

- The low road is 16 m longer, but every extra corner earns a drift boost. So the high road has seven speed pads (`pads` in `roads.json`, in meters), and the low road none in this test.
- The ways inside the loop (1 up, 2 down, 3 up, 4 down) are about 14 m shorter than staying. Soft sand at 0.9 of road speed evens that out. The other four have two pads each in this test.

## Only worked out, not driven yet
- Wind of 12%, turning every 15 s or so (10 s on lap 3) with a 3 s warning: about 43 s a lap for staying on one road, and 1.4 to 1.5 s a lap less for switching well, with about three switches a lap. At 10% it is 1.3 s, at 14% 1.7 s.

## Ideas for the rest
- The canyon sings: rock flutes whistle high when the high road has the wind, and hum deep when the low road has it.
- Tumbleweeds blow along the road that has the wind. Armadillos roll across the low road.
- Look: morning sun slanting in. High road in apricot light, low road in cool violet shade beside a turquoise river. Rust red, apricot, cream, turquoise, sage. Amber dust on lap 3 that stays away from the road ahead.
- Small map: two colored lines, a dot for each kart on its own road, and a glow on the road that has the wind.
