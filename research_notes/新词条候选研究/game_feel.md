# Game design / game feel / game programming: candidate terms

Scope: candidate entries for the wordsforai glossary that AI-written games (vibe-coded HTML5/Unity/Godot platformers, shooters, puzzle games) typically get wrong. Existing entries already cover coyote-time, hitstop, impact-frame, perceived-latency and debounce, so those and near duplicates are excluded. The existing taxonomy has one game topic: Media & arts › Game design › Game feel (`src/data/taxonomy.ts` line 61). The game-programming candidates (fixed timestep, tunnelling) may need a different home; see the per-term notes.

Method note: 16 tool calls. Primary sources opened: the Celeste Player.cs source (downloaded and grepped), Maddy Thorson's "Celeste & Forgiveness", Gaffer On Games "Fix Your Timestep", the Bevy 2D screen-shake example (which says it follows Eiserloh's GDC talk), Itay Keren's "Scroll Back" article, the Box2D simulation docs, the tekminewe game-feel cheatsheet (already a source for coyote-time), and GDQuest's kinematic jump formulas. I did NOT open the GDC Vault videos (Eiserloh 2016, Pittman 2016, Keren 2015), so no numbers below are attributed to them directly. Community evidence that AI-built games specifically lack these features is thin in what I found; see the Gaps section of question 1.

Summary ranking:

| Rank | Candidate | Suggested zh | Verdict |
|---|---|---|---|
| 1 | fixed timestep (frame-rate independence; spiral of death as a common mistake) | 固定时间步长 | STRONG |
| 2 | tunnelling (continuous collision detection) | 穿隧（高速穿模） | STRONG (home in taxonomy to be decided) |
| 3 | corner correction | 边角修正 | STRONG |
| 4 | jump buffering (input buffering) | 跳跃缓冲 / 输入缓冲 | STRONG on the test, but near-duplicate risk with coyote-time |
| 5 | camera window (dead zone) + forward focus | 镜头窗口（死区）/ 前向留白 | MAYBE-STRONG |
| 6 | trauma-based screen shake | 创伤值震屏 | MAYBE |
| 7 | variable jump height (with apex hang folded in) | 可变跳跃高度（含顶点半重力） | MAYBE |
| 8 | invincibility frames | 无敌帧 | MAYBE (no number sourced) |
| - | spiral of death, apex hang, juice, easing, telegraphing, rubber banding, input latency / frame pacing | - | REJECT as standalone entries (reasons below) |

---

## 1. What exactly does AI output get wrong, and is there community evidence?

### Takeaway
The failures are well documented as generic beginner bugs: per-frame movement constants that speed up on 144 Hz monitors, fast objects passing through walls, head-bonking on ledge corners, and jumps without buffering or variable height. Direct, citable evidence that AI-generated games make these specific mistakes is weak in what I found. Most of the rule-1 case rests on first principles plus a few general reports that vibe-coded games play badly.

### Cited Findings
- Frame-rate dependence is a common shipped bug. An itch.io developer reports the run and jump were "hard coded to 1/60 instead of deltaTime", and commenters on that kind of thread report games running faster on 144 Hz monitors. (Search-result snippet; I did not open the individual itch.io posts.) — [itch.io post](https://itch.io/post/7546260)
- Gaffer: feeding the measured frame time straight into the simulation makes results depend on frame rate, "as extreme as your spring simulation exploding to infinity". Milder cases change how the game feels, and fast objects can tunnel through walls. — [Gaffer On Games, Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- Box2D: "rigid bodies can move by a large amount in one time step… This effect is called tunneling." CCD runs by default only for dynamic bodies against static ones: "Normally CCD is not used between dynamic bodies." — [Box2D docs, Simulation](https://box2d.org/documentation/md_simulation.html)
- TechRadar's editor asked Claude to recreate his 1980s platformer from screenshots. Per the search snippet, the result "didn't play like it" and "was essentially unplayable". (Snippet only; article not opened.) — [TechRadar](https://www.techradar.com/computing/artificial-intelligence/i-asked-ai-to-recreate-my-classic-1980s-platform-game-and-it-failed-miserably-but-im-still-impressed-by-the-tech)
- a16z's Josh Lu (19 Mar 2025): "Vibe coding is going to create a lot of shitty games. Making "fun" games is not easy." He says polish ("a really small but impactful animation") becomes more important. Robin Guo: "You can't just spin up Cursor, input "make flappy birds," and one shot a game." — [speedrun (a16z), 8 Hot Takes on Vibe-Coding Games](https://speedrun.substack.com/p/8-hot-takes-on-vibe-coding-games)
- A LinkedIn post (snippet only, not opened) argues that identical physics at 60 and 240 Hz should be enforced with tests, "since an agent can't argue with a failing test". — [LinkedIn snippet](https://uk.linkedin.com/in/asalim7)

### Inferences
- First-principles reasoning on typical AI game code: an LLM asked for "a platformer" usually writes `velocity.y += gravity` per `requestAnimationFrame` tick, or multiplies by `dt` without a fixed step. It treats a jump as one impulse (fixed height, no buffer), resolves collisions as plain AABB pushback (head-bonks on corners, no CCD), and follows the player with a centre-locked camera (often a lerp). None of the forgiveness or framing systems appears unless asked for by name. This matches the default tutorial code these models learn from, but it is my inference, not a measured study.
- The best rule-1 evidence the entries could use is reproducible: generate a platformer with a plain prompt and run each entry's check against it. I recommend the entry author do this and record the result, because published evidence is thin.

### Gaps
- I found no Reddit or Hacker News thread that specifically documents AI-generated games lacking jump buffering, corner correction or a camera window. The searches returned general "vibe-coded games are bad" commentary, not per-mechanic reports.
- The TechRadar and LinkedIn items are search snippets I did not open. Treat them as unverified.

---

## 2. Per-candidate evaluation: measurable parameter, published number, and runnable check

### Takeaway
The candidates with sourced numbers and checks an AI can run are fixed timestep (dt = 1/60 s, frame-time clamp 0.25 s), tunnelling (the v·dt > thickness rule; Box2D bullets), corner correction (4 px in Celeste), jump buffering (≈120 ms; Celeste's 0.08 s is unverified) and trauma shake (shake = trauma², per the Bevy example that follows Eiserloh). Camera window and variable jump height have relational checks rather than universal numbers.

### Cited Findings

#### A. Fixed timestep — 固定时间步长 — STRONG
- Mechanism: Gaffer's accumulator. The renderer "produces time and the simulation consumes it". Fixed `dt` steps run while the accumulator ≥ dt, and the leftover carries over. The render blends the previous and current states with alpha = accumulator / dt. — [Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- Numbers: dt is "like 1/60th of a second" in the examples. The interpolation code clamps frameTime to 0.25 (shown in code, without a prose explanation). — [Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- Spiral of death (fold in as a common mistake): when a physics step takes more real time than it simulates, "being behind causes your update to simulate more steps to catch up". The fix is CPU headroom, or a cap on steps per frame so the game slows down instead of locking up. — [Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- Box2D also recommends a fixed step: "a time step of 1/30 seconds (30Hz) or smaller"; "1/60 seconds (60Hz) will usually deliver a high quality simulation". — [Box2D docs](https://box2d.org/documentation/md_simulation.html)
- Hidden mechanism (rule 5): the obvious fix, multiplying by delta time, is not enough. Semi-implicit Euler with a variable dt still gives different jump apexes at different frame rates. The accumulator needs the clamp, or a long frame triggers the spiral. Without interpolation the motion judders when refresh rate ≠ sim rate.
- Check an AI can run: simulate the same input script (hold right 1 s, press jump at t = 0.5 s) at 30, 60, 144 and 240 Hz render rates, and assert that apex height and landing x agree within 1 px (or bit-identical with a fixed step). Inject a 500 ms stall and assert no spiral: steps per frame are capped and the frame time is clamped to 0.25 s.
- Plain-words request it beats: "make the game run the same speed on every monitor". That usually gets `* dt` sprinkled in, which leaves jump height frame-rate dependent. The term names the accumulator pattern.
- Etymology: "fix your timestep" is Glenn Fiedler's 2004 article title. "Fixed timestep" is standard engine vocabulary (Unity `FixedUpdate`, Godot `_physics_process`). Easily confused: vsync, frame cap, delta time (variable timestep).
- Taxonomy: coined in game programming and physics simulation, not game feel. It may belong under a software or engineering discipline, or a new "Game programming" topic if two or three siblings exist (tunnelling is a natural sibling).

#### B. Tunnelling / continuous collision detection — 穿隧（高速穿模） — STRONG
- Box2D quotes as above. "Fast moving objects in Box2D can be configured as bullets." "Bullets will perform CCD with all body types, but not other bullets." "I recommend using bullets sparingly." — [Box2D docs](https://box2d.org/documentation/md_simulation.html)
- Gaffer lists tunnelling through walls as a symptom of variable dt. — [Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- Rule/number: a discrete check misses whenever displacement per step exceeds the thickness of the thinner object, i.e. speed × dt > wall thickness + object size. (This is a standard derivation; I found no single source stating it in these words.)
- Check an AI can run: fire a projectile at 3000 px/s at a 16 px wall with the step at 1/30 s (100 px per step); it must stop at the wall. Repeat with a dropped frame (dt = 0.1 s). Also test the CCD-between-dynamics hole: two fast dynamic bodies.
- Hidden mechanism: the obvious fix, smaller dt or thicker walls, only moves the threshold. The proper fixes are swept tests and raycasts from the previous to the current position, or engine CCD flags (Box2D `isBullet`, Unity `CollisionDetectionMode.Continuous`, Godot `continuous_cd`). Box2D does not do CCD between dynamic bodies by default, which surprises people.
- Plain-words request: "bullets shouldn't go through walls". That might actually work if the model knows the term already, so the plain-words test is borderline. The term's value is the speed × dt threshold, which turns "sometimes passes through" into a reproducible test.
- Taxonomy: physics engine vocabulary, the same home as fixed timestep.

#### C. Corner correction — 边角修正 — STRONG
- Celeste source: `private const int UpwardCornerCorrection = 4;` and `private const int DashCornerCorrection = 4;`. When moving upward and blocked, the player tries offsets of 1..4 px sideways (and 1 px up). The side tried depends on `Speed.X` sign (≤0 tries left, ≥0 tries right). — [NoelFB/Celeste Player.cs](https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs) (lines 53, 82, 2585–2611 in the master copy I downloaded)
- Thorson: "If you bonk your head on a corner, the game tries to wiggle you to the side around it." — [Celeste & Forgiveness](https://maddymakesgames.com/articles/celeste_and_forgiveness/)
- Check an AI can run: place a ceiling block whose edge overlaps the player's head by 1, 2, 3 and 4 px, then jump straight up. The player must slide past and keep upward speed. At 5 px overlap (or with a 4 px limit) the player bonks and loses upward velocity. Also test that correction never pushes the player into another solid.
- Hidden mechanism: only on the way up (and during dashes). It is a positional nudge of a few pixels, not a rounded hitbox. Rounding the collider corners, the obvious fix, makes the player slide off ledges when landing.
- Plain-words request: "don't let me get stuck on ceiling corners". It might get a rounded or shrunk hitbox instead, which causes ledge slip-offs. The term with "≤ 4 px, upward only" beats it.
- Etymology: Celeste source names the constants; "corner correction" is the platformer community's name. In other fields: "magnetism" or snap tolerance in UI drag-and-drop.
- Fits game-design › game-feel, family "forgiveness windows" with coyote time.

#### D. Jump buffering / input buffering — 跳跃缓冲 / 输入缓冲 — STRONG on the test, but near-duplicate risk
- Thorson: "If you press and hold the jump button a short time before landing, you will jump on the exact frame that you land." (No number given.) — [Celeste & Forgiveness](https://maddymakesgames.com/articles/celeste_and_forgiveness/)
- tekminewe cheatsheet: "treat it as live for about 0.12 s"; the demo's Buffer control defaults to 120 ms. — [Game feel cheatsheet](https://www.tekminewe.com/cheatsheets/game-feel)
- UNVERIFIED: Celeste's `Input.Jump` is commonly cited as a VirtualButton with a 0.08 s buffer. The NoelFB/Celeste GitHub repo only includes Player source; `Source/Input.cs` returned 14 bytes (not present), so I could not confirm this.
- Check an AI can run: press jump 100 ms before landing → jumps on the landing frame. Press it 200 ms before → no jump. Press during the window and release before landing → decide and test whether a short hop fires. The buffer is consumed once. Run at 60 and 144 fps.
- Near-duplicate issue: the coyote-time entry already names jump buffering in its callout and in Easily confused, with the same "forgiveness windows" family and a mirror-image check. AGENTS.md says to merge entries that share a check. The checks differ (before landing vs after leaving), but a reviewer may see it as the same concept. Options: (a) a standalone entry framed as input buffering in general (it also covers attack and dodge buffering in action games; hitstop's "Common mistakes" already relies on an input buffer), or (b) deepen coyote-time's callout. I lean to (a) with the broader headword "input buffering", so hitstop and coyote-time both link to it.

#### E. Camera window (dead zone) and forward focus — 镜头窗口（死区）/ 前向留白 — MAYBE-STRONG
- Keren (Game Developer, 11 May 2015) glossary: camera-window = "Push camera position as the player hits the window edge"; platform-snapping = "Camera snaps to the player only as it lands on a platform"; static-forward-focus = "Extra view space in the principal progression direction"; dual-forward-focus = "Player direction changes switch camera focus to enable wide forward view"; lerp-smoothing is "probably the most effective and ubiquitous smoothing technique". Position-locking is "basic but still very useful", e.g. Terraria. — [Scroll Back](https://www.gamedeveloper.com/design/scroll-back-the-theory-and-practice-of-cameras-in-side-scrollers)
- Keren on discomfort: "conflicting sensory signals (Visual vs. Vestibular) may lead to discomfort and nausea", which applies to 2D too. — [Scroll Back](https://www.gamedeveloper.com/design/scroll-back-the-theory-and-practice-of-cameras-in-side-scrollers)
- Search-snippet claim (article fetch did not confirm the wording): in Rastan Saga the window is about as tall as a standard jump, so jumps don't move the camera vertically. — [search result referencing Scroll Back](https://www.gamedeveloper.com/design/scroll-back-the-theory-and-practice-of-cameras-in-side-scrollers)
- tekminewe: "aim at the player position plus velocity × 0.3 s"; demo defaults Smoothing 0.20 s, Look-ahead 0.35 s. — [Game feel cheatsheet](https://www.tekminewe.com/cheatsheets/game-feel)
- Check an AI can run: a standing jump on flat ground must not move the camera's y at all (vertical window ≥ max jump height, or platform snapping). Running right at max speed must put the player ≥ X% left of centre (forward focus). Reversing direction must not snap the camera instantly (transition ≥ N ms). These are relational checks; I found no universal number for window size.
- Hidden mechanism: a camera locked to the player, the obvious approach, bobs vertically on every jump. Lerp alone lags behind the direction of travel, so you see less of where you're going. The fix is a window plus platform snapping plus lead.
- Plain-words request: "make the camera smoother". That gets a lerp, which is exactly the lagging camera. "Camera window + platform snapping + forward focus" is materially different.
- Naming concern: Keren's catalogue terms are not all universal. "Dead zone" (Cinemachine) and "camera window" are both used; "lookahead" is common but not Keren's word. Pick "camera window" as the headword with "dead zone" and "lookahead" as aliases, or split. Camera work may also be "too broad" (rule: if the check is a list of unrelated things, narrow it). The tightest single term is camera window, with platform snapping as the vertical rule.

#### F. Trauma-based screen shake — 创伤值震屏 — MAYBE
- Bevy example, which states "It follows the GDC talk "Math for Game Programmers: Juicing Your Cameras With Math" by Squirrel Eiserloh". Code: `TRAUMA_EXPONENT = 2.0`, "Camera shakes don't feel punchy when they go up linearly, so we use an exponent of 2.0". `TRAUMA_DECAY_PER_SECOND = 0.5` ("a full trauma of 1.0 will decay to 0.0 in 2 seconds"), `MAX_ANGLE = 10°`, `MAX_TRANSLATION = 20 px`, `NOISE_SPEED = 20`; `shake = powf(trauma, exponent)`. — [Bevy 2D screen shake example](https://bevy.org/examples/camera/2d-screen-shake/)
- tekminewe: "take off roughly 1.2 × dt every frame, and add 0.2–0.7 on each impact, by its size"; noise "sampled at about 20 Hz". — [Game feel cheatsheet](https://www.tekminewe.com/cheatsheets/game-feel)
- GDC Vault session exists: Eiserloh, "Math for Game Programmers: Juicing Your Cameras With Math" (GDC 2016). Not watched. — [GDC Vault](https://gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing)
- Check an AI can run: trauma 0.5 → offset amplitude ≤ 25% of max. Two hits stack additively but clamp at 1. Trauma reaches 0 in exactly 1/decay seconds independent of fps. Offsets come from smooth noise, so the frame-to-frame delta is bounded, not `Math.random()` each frame. The camera's base position is untouched (shake is a render offset, so it doesn't feed back into following).
- Hidden mechanism: squaring makes small hits nearly invisible and big hits violent. Random-per-frame shake is frame-rate dependent and reads as jitter. Shaking the actual camera position corrupts the follow logic.
- Rule-check concerns: "screen shake" itself is common and AI adds it when asked. The headword "trauma" is Eiserloh's coinage (2016). It is used in practitioner circles (Bevy, Godot recipes) but is less universal than coyote time. Hitstop's entry already lists screen shake under "Easily confused". Possible rule-3 issue: shake intensity is partly taste. Accessibility is a defect angle (a reduce-motion setting should zero it), but that check is generic.

#### G. Variable jump height (jump cut) with apex hang folded in — 可变跳跃高度（含顶点半重力） — MAYBE
- Celeste: `VarJumpTime = .2f`. While `varJumpTimer > 0` and jump is held, `Speed.Y = Math.Min(Speed.Y, varJumpSpeed)`, which holds the launch speed. Releasing sets the timer to 0. Apex: `float mult = (Math.Abs(Speed.Y) < HalfGravThreshold && Input.Jump.Check) ? .5f : 1f;` with `HalfGravThreshold = 40f`, `Gravity = 900f`, `JumpSpeed = -105f`, `MaxFall = 160f`. — [Celeste Player.cs](https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs)
- Thorson: "If you hold the jump button, the top of your jump has half gravity applied." — [Celeste & Forgiveness](https://maddymakesgames.com/articles/celeste_and_forgiveness/)
- tekminewe (the jump-cut variant): on release "multiply its upward velocity by 0.5 one time"; the demo's "Speed kept on release" defaults to 40%. — [Game feel cheatsheet](https://www.tekminewe.com/cheatsheets/game-feel)
- GDQuest: design the jump from height and time to peak, v0 = 2h / t_peak and g = 2h / t_peak². "In many games, the jump has different gravity when going up vs. going down", with fall gravity = 2h / t_descent². — [GDQuest kinematic jump formulas](https://www.gdquest.com/library/kinematic_jump_formulas)
- Kyle Pittman, "Math for Game Programmers: Building A Better Jump" (GDC 2016) exists. A blog summary says a pure parabola "feels 'floaty'". The talk's formulas were not verified by me. — [GDC Vault](https://gdcvault.com/play/1023148/contactUs)
- Check an AI can run: a tap (one frame) gives an apex ≤ 50% of a full hold. Release applies the cut once and never pushes downward if already falling. Fall time < rise time when fall gravity > rise gravity. Apex vs t_peak matches the design values within 1 px at all frame rates.
- Plain-words test: "let me control jump height by how long I hold the button" probably gets a working variable jump, so the term adds less (rule 4 is borderline). The hidden mechanism is real (two implementations, cut once, asymmetric gravity, design by h and t_peak), but this may be better as one entry on jump arcs. "Jump arc" is not a standard term, though. Recommendation: MAYBE. Fold apex hang and fall multiplier into it rather than making them separate entries.

#### H. Invincibility frames — 无敌帧 — MAYBE
- No numeric source opened. Common lore says ~1–2 s of post-hit invulnerability with flashing in action games, but I did not verify this.
- Likely AI failure: damage is applied every frame of overlap, so touching an enemy drains all health in one contact. The check is easy: hold the player overlapping an enemy for 1 s, and health drops by exactly one hit.
- Concern: rule 4. The plain request "don't take damage every frame while touching an enemy" may get the same result. Rule 5: the hidden mechanism (flashing communicates the state; i-frames on dodge rolls as a skill window) is weaker. Needs a sourced number before admission.

#### Rejected as standalone
- Spiral of death: a failure mode of fixed timestep. Fold it in as a common mistake (near duplicate). — [Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- Apex hang / half-gravity apex: the name is not standardized. Celeste just calls it a gravity multiplier under `HalfGravThreshold`. Fold it into variable jump height.
- Juice / easing: too broad. The honest check is a list of unrelated things, and "juice" is closer to a trend word.
- Telegraphing / wind-up: a real term, but I found no number, and the check is largely judgement ("readable"). It fails rule 2 unless an anticipation-frame count can be sourced.
- Rubber banding: a design choice (taste), not a defect AI makes by default. Fails rule 3.
- Input latency / frame pacing: overlaps the existing perceived-latency entry. Frame pacing would need its own sources; not researched.

### Inferences
- The strongest new-territory entries are the game-programming pair (fixed timestep, tunnelling). Their checks are fully automatable (run at several frame rates, fire at a set speed), and their hidden mechanisms are counter-intuitive: `* dt` is not enough, and Box2D has no CCD between dynamic bodies by default. They need a taxonomy decision because game-feel is the only game topic.
- Corner correction is the best game-feel addition. It has an exact number from published source (4 px), a pass/fail geometry test, and an obvious fix that fails (rounded hitbox).
- Input buffering should probably be framed broadly (jump, attack, dodge) to escape the coyote-time duplicate problem. That would give the game-feel topic a natural hub linking coyote-time and hitstop.

### Gaps
- Pittman's, Eiserloh's and Keren's GDC talks were not watched. The trauma² exponent is attributed via Bevy's code, which cites the talk, not via the talk itself.
- Celeste's 0.08 s input buffer is unverified: Input.cs is not in the public repo.
- No sourced number for i-frame duration or telegraph wind-up length.
- No universal number for camera window size. The Rastan Saga "window ≈ jump height" claim is from a search snippet, not the fetched article text.

---

## 3. Plain-words test, etymology and taxonomy fit (summary)

### Takeaway
Corner correction, fixed timestep, tunnelling and camera window beat their plain-words requests because the plain request leads to a different, worse fix: rounded hitboxes, `* dt`, thicker walls, lerp smoothing. Variable jump height and i-frames are borderline on rule 4. All game-feel candidates fit game-design › game-feel. Fixed timestep and tunnelling likely need a new topic or a different discipline.

### Cited Findings
- Plain request "make the camera smoother" leads to lerp, which Keren calls the "most effective and ubiquitous smoothing technique" but which lags at speed: "the camera can hit the screen edge before catching up" for large, fast characters (paraphrased from the fetch). — [Scroll Back](https://www.gamedeveloper.com/design/scroll-back-the-theory-and-practice-of-cameras-in-side-scrollers)
- Plain request "make it run the same on all monitors" leads to `* dt`. Gaffer shows variable dt still changes behaviour and can explode springs. — [Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- "Trauma" as a shake parameter traces to Eiserloh's 2016 GDC talk, per Bevy's attribution. — [Bevy example](https://bevy.org/examples/camera/2d-screen-shake/)
- Corner correction constants are named in Celeste's published source. — [Celeste Player.cs](https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs)
- Taxonomy currently has Game design with a single topic, game-feel. — repo file `src/data/taxonomy.ts` line 61 (local)

### Inferences
- If fixed timestep and tunnelling are admitted, the AGENTS.md topic rule ("open one only when at least two terms already share it and you can name a third") would support a "Game programming" or "Simulation" topic: fixed timestep, tunnelling, and a third such as interpolation or determinism. Otherwise file them under game-design › General.
- Suggested "In other fields" pairings: fixed timestep ↔ fixed-step ODE solvers and sample-rate-locked audio DSP; tunnelling ↔ Nyquist aliasing (sampling too slowly misses events); corner correction ↔ snap tolerance in drag-and-drop UIs; input buffering ↔ typeahead in terminals and keyboard buffers.

### Gaps
- Chinese names are my suggestions. I have not checked them against Chinese game-dev usage (e.g. whether 穿隧 or 穿模 is more idiomatic; 穿模 often means visual clipping generally).
