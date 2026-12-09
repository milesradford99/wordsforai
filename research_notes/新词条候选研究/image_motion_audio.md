# Candidate terms: image-making, painting, animation, motion, audio and video

Scope: practitioner words a person could not ask an AI for before knowing them, tested against the five-part admission test in AGENTS.md (AI gets it wrong; pass/fail check; quality not taste; beats the plain-words request; hidden mechanism). Existing entries (notan, impact-frame, hitstop, etc.) excluded. Each H2 below is one candidate and answers the key questions (what AI gets wrong, the check, the plain-words request it beats, classification, verdict). The last two H2s cover rejected ideas and a ranked summary.

Primary sources actually opened in this session: Spotify loudness page, Wikipedia "Audio-to-video synchronization", Wikipedia "EBU R 128", Farid "Perspective (In)consistency of Paint by Text" (ar5iv), alemangui "Web Audio: the ugly click and the human ear", Gurney Journey "Tangencies" (2009), Animator Island "Defining the Art: Twinning", and Lasseter (1987) "Principles of Traditional Animation Applied to 3D Computer Animation" (PDF, text extracted with pdftotext). Other findings come from search-result snippets and are marked as such.

## Candidate 1: Loudness normalization (integrated loudness, LUFS, true peak) — STRONG

Suggested Chinese name: 响度标准化（积分响度 / 真峰值）
Classification: Media & arts › Sound & music (`sound`), general topic. Coined by broadcast audio engineers (ITU-R BS.1770, EBU R 128).
Lever: property (or pattern). Aliases: LUFS, integrated loudness, true peak, dBTP, loudness war.

### Takeaway
The strongest audio candidate: it has hard, machine-checkable numbers (−14 LUFS integrated and ≤ −1 dBTP for streaming; −23 LUFS ±0.5 LU and ≤ −1 dBTP for EBU broadcast), a hidden mechanism (peak level is not loudness, and sample peaks miss inter-sample peaks), and a plain-words request ("make all clips the same volume") that predictably produces peak normalization instead.

### Cited Findings
- Spotify normalizes to "-14 dB LUFS, according to the ITU 1770 standard"; louder masters get negative gain, softer masters get positive gain — [Spotify for Artists, Loudness normalization](https://support.spotify.com/us/artists/article/loudness-normalization/)
- Spotify advises "Keep it below -1dB TP (True Peak) max", and for masters louder than −14 LUFS "keep True Peak below -2dB" — [Spotify](https://support.spotify.com/us/artists/article/loudness-normalization/)
- Spotify leaves 1 dB headroom when boosting: a track at −20 LUFS with −5 dB true peak is only raised to −16 LUFS (so a quiet master with high peaks stays quiet) — [Spotify](https://support.spotify.com/us/artists/article/loudness-normalization/)
- EBU R 128: programme target −23 LUFS integrated, tolerance ±0.5 LU (±1 LU for live), whole programme ≤ −1 dBTP — [Wikipedia, EBU R 128](https://en.wikipedia.org/wiki/EBU_R_128); also EBU PDFs via search snippets ([EBU R128 2014](https://tech.ebu.ch/docs/r/r128-2014.pdf), [R128 s1 short-form: −23 LUFS ±0.2 LU, ≤ −1 dBTP](https://tech.ebu.ch/docs/r/r128s1.pdf)) — the PDFs themselves were not opened, only their search snippets.
- True peak estimates the inter-sample peak (the level that can occur between two samples) by oversampling, catching peaks that sample-level metering misses — [Wikipedia, EBU R 128](https://en.wikipedia.org/wiki/EBU_R_128)
- Integrated loudness is K-weighted and gated: absolute gate at −70 LUFS, relative gate 10 LU below the running integrated value (so silence does not drag the number down) — [Wikipedia, EBU R 128](https://en.wikipedia.org/wiki/EBU_R_128)
- Mechanism/history: before R 128, normalization used peak levels, which produced large loudness differences; compression and limiting raise average loudness without raising peak level, fuelling the loudness war; viewers complained about jumps between programmes and commercials — [Wikipedia, EBU R 128](https://en.wikipedia.org/wiki/EBU_R_128)
- AI-music evidence (weak, commercial sources, conflicting): one guide says many Suno tracks land between −8 and −12 LUFS (too loud for streaming targets); another lists "quiet level under −14 LUFS" as a fault of raw Suno exports — [Dynamoi guide](https://dynamoi.com/learn/ai-music-distribution/how-to-master-ai-music-for-streaming), [AI Musicpreneur](https://www.aimusicpreneur.com/ai-tools-news/best-ai-mastering-tools-for-suno/) (both via search snippets; both sell mastering services)

### Inferences
- What AI gets wrong (first-principles, not community-verified): when asked to "normalize" or "make all the sound effects the same volume" in code (Web Audio, pydub, ffmpeg scripts), the obvious implementation is peak normalization (scale so max |sample| = 1.0 / 0 dBFS). That equalizes peaks, not loudness, and a 0 dBFS sample peak can exceed 0 dBTP after resampling or lossy encoding. This is exactly the failure R 128 was written to replace, so the term carries a real hidden mechanism.
- Check AI can run: `ffmpeg -i out.wav -af ebur128=peak=true -f null -` (or `loudnorm` print_format=json) → integrated within −14 ±1 LUFS (streaming) or −23 ±0.5 LU (broadcast); true peak ≤ −1 dBTP; for a set of clips, all integrated values within ±1 LU of each other. (ffmpeg filter names from general knowledge, not opened this session — verify against ffmpeg docs before citing.)
- Plain-words request it beats: "make every clip the same volume and as loud as possible" → peak-normalized, inconsistent loudness, inter-sample overs. Saying "normalize to −14 LUFS integrated, true peak ≤ −1 dBTP" yields something a meter can verify.
- "Easily confused": peak normalization; RMS; dBFS vs dBTP; LUFS vs LU; loudness range (LRA). "In other fields": TV commercial loudness laws (CALM Act — not opened, verify).

### Gaps
- No Reddit/Gearspace thread found documenting AI-written code peak-normalizing; the AI-failure claim rests on reasoning plus the commercial Suno guides. A drafter should find one concrete example (e.g. ask an AI to normalize clips and capture the output).
- YouTube/Apple Music targets were only seen in a commercial snippet (Apple ≈ −16 LUFS); not verified at primary source.

## Candidate 2: Arcs (path of action) — STRONG

Suggested Chinese name: 弧线运动（运动弧线）
Classification: Media & arts › Animation (`animation`). One of Disney's 12 principles; Lasseter 1987 is the computer-animation primary source.
Lever: pattern. Aliases: path of action, arc of motion.

### Takeaway
Tweened motion (CSS keyframes, SVG/SMIL, GSAP, AI-generated motion code) moves in straight lines between keyframes; Lasseter (1987) explains why: when the same spline controls timing and path, "the faster the action, the flatter the arc". The hidden mechanism and the fix (separate the path from the timing) are exactly what a non-specialist cannot ask for.

### Cited Findings
- "The visual path of action from one extreme to another is always described by an arc... such arcs are used extensively, for they make animation much smoother and less stiff than a straight line for the path of action. In certain cases, an arc may resolve itself into a straight path, as for a falling object, but usually, even in a straight line action, the object rotates." — [Lasseter 1987, SIGGRAPH Computer Graphics 21(4)](https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf)
- "In most 3D keyframe computer animation systems, the path of action from one extreme to another is controlled by the same spline that controls the timing (slow in and out)... when the action is fast, the arc flattens out: the faster the action, the flatter the arc... Straight inbetweens can completely kill the essence of an action." — [Lasseter 1987](https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf)
- Fix: "The spline that defines the path of action should be separate from the spline that defines the timing or spacing of the inbetweens... so that the arc of a fast action doesn't flatten out; so that you can adjust the timing of the inbetweens without effecting the path of action" — [Lasseter 1987](https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf)
- Mechanical movement is the usual exception (moves in straight lines); lack of arcs makes something feel "cold, weightless and mechanical" — [Game Developer, Adding weight to your game design part 7: arcs](https://gamedeveloper.com/design/adding-weight-to-your-game-design-part-7-arcs) (search snippet only)
- Course note: "with computer animation the inbetween frames may follow straight lines" — [search snippet, Cornell CS4620 / UW CSE457 animation lectures](https://courses.cs.washington.edu/courses/cse457/16sp/assets/lectures/animation-principles-1pp.pdf) (snippet only)

### Inferences
- What AI gets wrong: AI-written CSS animates `transform: translate(x, y)` between two keyframes with one timing function, which is a straight line by construction (first-principles; matches Lasseter's mechanism exactly). A bouncing ball, a thrown card, a "fly to cart" icon come out on rails.
- Check AI can run: sample the element's centre every frame (e.g. Playwright + getBoundingClientRect at 60 fps, or compute from keyframes); for organic motion, maximum perpendicular distance of the path from the start-end chord must be > 0 (suggest ≥ 10% of chord length — this threshold is NOT sourced, it is a proposed house rule); and the path keeps its bend when duration is halved (Lasseter's "faster = flatter" failure). Implementation hints: CSS `offset-path`, or animate X and Y on separate properties/elements with different timing functions.
- Plain-words request it beats: "make the motion feel more natural" → AI adds easing (ease-in-out) on the same straight path; "make it move in an arc" works only if you know to say it, which is the point of the term. The extra knowledge (separate path from timing; fast actions flatten) is the hidden mechanism.
- Easily confused: easing / slow in slow out (spacing along the path, not the path's shape); line of action (a pose's curve, not a trajectory).

### Gaps
- No community thread found showing AI-generated animations specifically lacking arcs; Richard Williams' Animator's Survival Kit wording was not opened (only Lasseter, who cites Thomas & Johnston).

## Candidate 3: Twins / twinning — STRONG (pair with arcs or stand alone)

Suggested Chinese name: 孪生姿势（双胞胎动作）
Classification: Media & arts › Animation (`animation`). Lever: anti-pattern (it is a named mistake).
Aliases: twinning, mirrored pose, symmetrical posing.

### Takeaway
A named mistake with a primary pre-AI source (Lasseter 1987: avoid "twins", where both arms and legs do the same thing) and a cheap fix with a number-like rule ("just a few frames difference"). Checkable on keyframe data: no pair of mirrored parts shares identical keyframe times and mirrored values.

### Cited Findings
- "In creating an appealing pose for a character, one thing to avoid is called 'twins', where both arms and both legs are in the same position, doing the same thing. This gives the pose a stiff, wooden, unappealing quality. If each part of the body varies in some way from its corresponding part, the character will look more natural... Likewise one side of a face should never mirror the other." — [Lasseter 1987](https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf)
- "Twinning is when your character (or scene) is chock full of symmetry"; fix: lead with one hand then the other — "Just a few frames difference will break things up nicely"; symmetric simultaneous action can be used deliberately for force (both fists slamming down) — [Animator Island, Defining the Art: Twinning](https://www.animatorisland.com/defining-the-art-twinning/)
- Other sources describe twinning as flattening a shot's energy and recommend offsetting one arm/leg or tilting the whole pose; some argue it should be used consciously rather than treated as always evil — [Animator Island, Twinning 102](https://www.animatorisland.com/?p=2053), [Animation Mentor blog](https://animationmentor.com/?p=4836) (search snippets only)

### Inferences
- What AI gets wrong (first-principles): AI-generated SVG/CSS character or mascot animation typically applies one keyframe set to both arms (mirrored with `scaleX(-1)`) and starts them at the same time; AI-generated character images often default to frontal, symmetric "presentation" poses. Neither claim has community evidence collected here.
- Check AI can run: for every left/right pair of parts, keyframe times differ by ≥ 2 frames at 24 fps (≈ 83 ms) OR their rotation/position values are not mirror images; for still poses, mirror the figure about its vertical axis and compare limb angles (difference must exceed a set threshold). The "2 frames" number is an interpretation of "a few frames", not a sourced figure.
- Plain-words request it beats: "make the character less stiff" → AI adds more motion or bounce, still mirrored. "Avoid twinning: offset left and right by 2–4 frames and vary the angles" is verifiable.
- In other fields: figure drawing contrapposto (unverified link, mention as card).

### Gaps
- Richard Williams' treatment of twinning not verified. Community evidence of AI image models defaulting to symmetric poses not collected.

## Candidate 4: Cast-shadow and perspective consistency (single light source / vanishing points) — MAYBE (STRONG as a check, doubtful as a prompt for image models)

Suggested Chinese names: 投影一致性（单一光源）; 灭点一致性
Classification: Media & arts › Painting & visual art (`visual-art`). Also photo forensics. Lever: property.

### Takeaway
The best-evidenced AI failure in this whole set: in Farid's tests, 25 of 25 DALL·E-2 kitchens had inconsistent vanishing points and 25 of 25 sunny-sidewalk cube scenes had cast shadows inconsistent with one light source. The check is a pure geometric image operation. Weakness: saying the word to an image model probably does not fix it (rule 4/revision-prompt direction), so the entry would work best for code-drawn graphics (SVG illustrations, UI shadows, 3D scenes) and as an acceptance check for generated images.

### Cited Findings
- Cast-shadow test: rays connecting object points to their shadow points must intersect at a single point, the projection of the light source — [Farid 2022, Perspective (In)consistency of Paint by Text, arXiv:2206.14617](https://ar5iv.labs.arxiv.org/html/2206.14617)
- Results: kitchen vanishing-point inconsistency "found in each of 25 synthesized kitchen images"; cubes on a sunny sidewalk: "in all cases, the cast shadows are not physically consistent with a scene illuminated by a single light source" (25/25); mirror reflections obviously disconnected in all but 3 of 25, and the remaining ones failed the geometric test — [Farid 2022](https://ar5iv.labs.arxiv.org/html/2206.14617)
- Perspective test: parallel lines converge to one vanishing point; vanishing points of the same plane lie on one vanishing line; the floor was locally but not globally consistent — [Farid 2022](https://ar5iv.labs.arxiv.org/html/2206.14617)
- Companion paper on lighting: [Farid 2022, Lighting (In)consistency of Paint by Text, arXiv:2207.13744](https://arxiv.org/abs/2207.13744v2) (abstract not read)
- A separate study reports generated images have lines differing from real images (likely vanishing-point alignment problems) and object–shadow relations that differ reliably from real images — [arXiv:2311.17138](https://arxiv.org/pdf/2311.17138.pdf) (search snippet only; authorship not confirmed)
- Farid: today's AI-generated images "seem to struggle to produce perspectively correct shadows and reflections" — [Content Authenticity Initiative blog](https://contentauthenticity.org/blog/photo-forensics-from-lighting-shadows-and-reflections) (search snippet only)

### Inferences
- For code-generated graphics the term has real leverage: AI-written UIs mix `box-shadow` offsets pointing in different directions, and AI SVG illustrations give each object its own shadow direction (first-principles; not evidenced here). Check: all shadow offset vectors in a view share one direction (angle spread ≤ a few degrees) and lengths scale with elevation.
- Headword problem (AGENTS.md "a maxim, not a term"): "single light source" / "consistent lighting" reads as a maxim. Painter vocabulary for this is "light logic" or "cast shadow"; forensic vocabulary is "shadow constraint". Recommend the coordinator decide whether the entry is "cast shadow" (painter term; check = shadow rays converge) with vanishing-point consistency as a related card, or drop it.
- Plain-words request: "make the lighting realistic" — neither words nor term reliably fix diffusion output; for SVG/CSS, "one light source at top-left; every shadow offset points down-right, longer for higher elevation" is verifiable.

### Gaps
- No evidence that naming the term improves a second attempt from an image model. No painter-side source opened (Gurney on light logic not fetched).

## Candidate 5: Tangent (tangency) — MAYBE leaning STRONG

Suggested Chinese name: 相切（构图切线）
Classification: Media & arts › Painting & visual art (`visual-art`). Lever: anti-pattern. Aliases: tangency, kissing edges, near tangent.

### Takeaway
A long-standing painter/illustrator term (Gurney, Pyle-era illustration teaching) with a true hidden mechanism: edges that just touch "cancel out the illusion of depth" because the eye cannot tell which shape is in front. The fix (overlap clearly or separate clearly) is checkable as an image/vector operation. Missing: direct evidence that AI images or AI SVG illustrations produce tangents more than humans.

### Cited Findings
- "A tangency is a point of contact between one shape and another so that they just touch without overlapping"; a tangency also occurs when a shape touches the frame — [Gurney Journey, Tangencies (2009)](https://gurneyjourney.blogspot.com/2009/05/tangencies.html?m=1)
- "Tangencies cancel out the illusion of depth"; they "reinforce the flatness of a picture", "call attention to themselves", and are "often regarded as a common beginner's mistake"; Gurney counts seven in a Howard Pyle picture (hat meeting the top edge, ship meeting the shore, shovel tip meeting the frame) — [Gurney Journey](https://gurneyjourney.blogspot.com/2009/05/tangencies.html?m=1)
- Common examples: horizon line aligned with a figure's chin; profile lined up with the frame edge; cropping figures at joints. Fix: "either overlap the shapes or put some space between them" — [Will Kemp Art School](https://willkempartschool.com/?p=3042), [Ctrl+Paint, Avoiding visual tangents](https://Ctrlpaint.com/videos/avoiding-visual-tangents) (search snippets only)
- Deliberate near-tangent: Michelangelo's Creation of Adam — [3D Artist substack](https://3dartist.substack.com/p/the-art-of-tangents-mastering-intentional-alignment-in-composition) (snippet only)
- Gurney also has a post on tangencies in real life — [Gurney Journey 2010](https://gurneyjourney.blogspot.com/2010/11/tangencies-in-real-life.html?m=1) (not opened)

### Inferences
- Check AI can run on vector output (SVG illustration, layout): for every pair of shapes on different depth layers, the minimum distance between outlines is either clearly negative (overlap ≥ N px) or clearly positive (gap ≥ N px), never in the 0–2 px "kiss" band; no important contour within ~1% of the frame edge unless cropped decisively. Threshold numbers are proposed, not sourced.
- For raster images: edge-detect, then flag points where two edge contours from different regions meet with collinear tangents. Feasible but not a standard tool; keep human-inspection row secondary.
- Plain-words request it beats: "make the composition feel less flat / less awkward" → AI adds detail or shading. The hidden mechanism (just-touching = depth ambiguity) is what the plain request lacks.
- Ancestry is clearly painting/illustration, so file under visual-art; also applies to UI (icon touching container edge), which could be an "In other fields" card.

### Gaps
- No community thread found showing AI images systematically contain tangents. This is the main risk for rule 1; a drafter should collect examples (e.g. AI landscape with tree tips touching the frame, horizon through heads) before admitting.

## Candidate 6: Contact shadow (occlusion shadow) — MAYBE

Suggested Chinese name: 接触阴影（闭塞阴影）
Classification: Media & arts › Painting & visual art (`visual-art`); real-time 3D also uses the name (Unreal "Contact Shadows"). Lever: pattern. Aliases: occlusion shadow, ambient occlusion at contact, grounding shadow.

### Takeaway
The thin, darkest shadow exactly where an object meets a surface is what anchors it; a soft detached drop shadow alone makes objects float. Good mechanism and a checkable image operation (darkest value adjacent to the contact line), but the plain-words request ("make it sit on the ground") may already get much of the way, so rule 4 is uncertain.

### Cited Findings
- A contact cast shadow anchors an object to the ground; a detached cast shadow makes it appear to float; "a few marks on the ground that suggest a darkening of the area at the contact point are in general enough" — [The art of the float (review, PMC10434713)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10434713/) (search snippet only)
- Cast shadows can signal that an object is in contact with the surface; indirect lighting "clearly complements shadowing in establishing a sense of contact" — [Utah tech report UUCS-98-007](https://users.cs.utah.edu/docs/techreports/1998/pdf/UUCS-98-007.pdf) (snippet only)
- Image-compositing research builds dedicated soft-shadow networks because composited objects need shadow detail "especially near the object-ground contact points" — [SSN: Soft Shadow Network for Image Compositing (Sheng et al., CVPR 2021)](https://www.cs.purdue.edu/homes/bbenes/papers/Sheng21CVPR.pdf) (snippet only)
- Game engines ship a feature called "Contact Shadows" — [Unreal Engine docs](https://dev.epicgames.com/documentation/unreal-engine/contact-shadows-in-unreal-engine) (not opened)

### Inferences
- What AI gets wrong (unverified): AI product shots/composites and AI SVG/CSS illustrations use one blurred ellipse or `drop-shadow` offset from the object, with no dark occlusion line at contact, so objects hover. Check: sample luminance along a line perpendicular to the contact; the minimum must lie within a few px of the contact edge and be darker than the rest of the cast shadow.
- Could be merged into Candidate 4 as "cast shadow" with contact/occlusion as a sub-rule; that may make one stronger painting entry than two thin ones.

### Gaps
- No primary painting source opened (only research-paper snippets). No community evidence of AI floating objects gathered.

## Candidate 7: Click (discontinuity) / zero crossing / de-click fade — MAYBE leaning STRONG

Suggested Chinese name: 爆音（咔哒声）与过零点 / 去爆音淡出
Classification: Media & arts › Sound & music (`sound`). Lever: anti-pattern (click) or pattern (declick fade). Headword options: "zero crossing" (standard audio-editing vocabulary), or "click" with aliases pop, declick.

### Takeaway
Stopping or starting a sound by switching gain instantly cuts the waveform away from a zero crossing and produces an audible click in every browser; the fix is a short gain fade (setTargetAtTime with a 15 ms time constant in one well-known write-up). Very relevant to AI-written Web Audio/game code, measurable offline (max sample-to-sample jump at note on/off), but "remove the clicks" in plain words may already prompt the fix, so rule 4 needs testing.

### Cited Findings
- A click is heard every time an oscillator is stopped, in every browser tested; cause: "cutting the sound wave at a point other than the natural zero crossing" — [alemangui, Web Audio: the ugly click and the human ear](https://alemangui.github.io/ramp-to-value)
- Fix: route through a GainNode and fade before stopping, `gainNode.gain.setTargetAtTime(0, context.currentTime, 0.015)`; each time constant drops gain by about two-thirds; alternative is stopping only at zero crossings — [alemangui](https://alemangui.github.io/ramp-to-value)
- Exponential ramps cannot reach exactly 0 (use ~0.0001); anchor the ramp with `setValueAtTime(gain.value, currentTime)` because a ramp starts from the last scheduled event — [alemangui](https://alemangui.github.io/ramp-to-value) and [W3C public-audio list, Chris Wilson](https://lists.w3.org/Archives/Public/public-audio/2014JulSep/0112.html) (the latter via search snippet)
- Firefox has had gain-ramp bugs; a "much more pronounced pop" on Firefox than Chrome is reported — [Mozilla bug 1232644](https://bugzilla.mozilla.org/show_bug.cgi?id=1232644), [phpied, Web Audio Deep Note part 5](https://phpied.com/?p=2016) (snippets only)

### Inferences
- Hidden mechanism worth an entry: (a) the click comes from the waveform discontinuity, not the browser; (b) the obvious fix `gain.value = 0` or `linearRampToValueAtTime` without anchoring still clicks because the ramp starts from the last scheduled value; (c) `osc.stop()` must be scheduled after the fade ends.
- Check AI can run: render with OfflineAudioContext, find note-on/off positions, assert the maximum |x[n] − x[n−1]| there is no larger than the steady-state maximum (no step), and that the gain envelope reaches < 0.001 before stop. Suggested fade 5–30 ms; only the 15 ms time constant is sourced.
- Name risk: "click" is plain English, so rule 4 is borderline; the term that adds knowledge is "zero crossing" (and "declick fade"). Recommend the drafter test whether "fix the clicks" alone gets the anchored-ramp fix from current models.

### Gaps
- No evidence collected that AI-written Web Audio code omits the fade (very plausible; needs one captured example). MDN Web Audio best-practices page found but not opened.

## Candidate 8: Lip sync / audio-to-video sync tolerance — MAYBE

Suggested Chinese name: 音画同步（唇形同步容差）
Classification: Media & arts › Film & video (`film`) or Sound. Lever: property.

### Takeaway
The asymmetric tolerance is a genuine "number nobody guesses": viewers detect audio that leads video at 45 ms but audio that lags only at 125 ms (ITU-R BT.1359), and ATSC asks for ≤ 15 ms lead / ≤ 45 ms lag. Good check, but AI-failure evidence was not found, and the people asking AI for this (video pipelines, players) are fewer.

### Cited Findings
- ITU-R BT.1359-1: "the threshold for detectability is 45 ms lead to 125 ms lag" (expert viewers) — [Wikipedia, Audio-to-video synchronization](https://en.wikipedia.org/wiki/Audio-to-video_synchronization)
- ATSC IS-191: "audio should lead video by no more than 15 ms and audio should lag video by no more than 45 ms" — [Wikipedia](https://en.wikipedia.org/wiki/Audio-to-video_synchronization)
- EBU R37: end-to-end within +40 ms / −60 ms (positive = audio leads); each stage within +5 / −15 ms — [Wikipedia](https://en.wikipedia.org/wiki/Audio-to-video_synchronization)
- Film: no more than 22 ms in either direction (attributed to EBU R37 and SMPTE) — [Wikipedia](https://en.wikipedia.org/wiki/Audio-to-video_synchronization)
- The article does not explain why lag is better tolerated; it notes video is more often delayed by processing — [Wikipedia](https://en.wikipedia.org/wiki/Audio-to-video_synchronization)

### Inferences
- The usual explanation (sound travels slower than light, so the brain expects sound to arrive late) is NOT sourced here; a drafter must find a source before using it.
- Check: clap/flash test clip; measure offset from waveform onset vs flash frame; pass if −45 ms ≤ offset ≤ +15 ms (ATSC).
- Rule 1 risk: no evidence that AI-written ffmpeg/player code or AI video-with-audio generation drifts out of sync. Rule "wrong audience" risk.

### Gaps
- No AI-failure evidence; primary ITU/ATSC documents not opened (Wikipedia only).

## Candidate 9: Banding and dithering (gradients) — MAYBE

Suggested Chinese name: 色带（色阶断层）与抖动
Classification: arguably Design › Visual design, or Computing › Web (the word comes from digital imaging/printing). Lever: anti-pattern (banding) / pattern (dithering).

### Takeaway
AI-generated landing pages love large, dark, subtle gradients, which band visibly (and browser-dependently: Chrome dithers, Safari and Firefox historically did not). The fix (add noise/dither) is non-obvious. Weak points: no verified numeric threshold, and the failure depends on the browser rather than the AI's choice.

### Cited Findings
- Safari on macOS was "severely banded" while Chrome applies dithering — [WebKit bug 162930](https://bugs.webkit.org/show_bug.cgi?id=162930) (snippet); Firefox "is banding while Chrome is dithering" — [Mozilla bug 1943302](https://bugzilla.mozilla.org/show_bug.cgi?id=1943302) (snippet); dark gradients still band with WebRender — [Mozilla bug 1840447](https://bugzilla.mozilla.org/show_bug.cgi?id=1840447) (snippet)
- Noise overlay is the common fix: "adding subtle noise can also be useful to combat banding when you use long gradients with subtle color changes" — [CSS-Tricks](https://css-tricks.com/?p=351302) (snippet); trade-off: lower noise opacity reduces the banding fix — [Frontend Masters, Grainy Gradients](https://frontendmasters.com/blog/grainy-gradients/) (snippet)

### Inferences
- Mechanism (general knowledge, not sourced this session): 8 bits = 256 levels per channel; a dark gradient that spans only ~15–20 levels across a 1440 px hero gives ~70–100 px flat steps, and the eye exaggerates their edges (Mach bands). Needs a source before use.
- Check: screenshot the gradient region in the target browsers; count distinct values along the gradient axis and the widest run of identical pixels; fail if any run exceeds N px (N to be sourced or set as house rule) or if a high-pass/edge filter shows straight step lines.

### Gaps
- No AI-specific evidence gathered; no sourced perceptual threshold; ancestry/classification unclear (digital imaging). Probably lower priority than 1–5.

## Rejected or deferred ideas

### Takeaway
Most other ideas fail one of: AI does it by default, near duplicate of notan, too broad, no pass/fail check, or no AI-failure evidence.

### Cited Findings
- Slow in / slow out: Lasseter defines it as the spacing of inbetweens, "second- and third-order continuity of motion", achieved by spline tension/bias — [Lasseter 1987](https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf). AI motion code already defaults to `ease`/`ease-in-out`, so rule 1 ("AI does it by default") fails. Lasseter's spline-overshoot problem (heavy base dipping below the floor before a hop) is a nice hidden mechanism but too niche. REJECT (could be a card under arcs).
- Follow-through and overlapping action: "Appendages or loose parts... drag behind the leading part... The heavier they are the farther behind they drag and the longer they take to settle" — [Lasseter 1987](https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf). Checkable (child offsets in frames, settle time ∝ weight) but AI UI code already uses stagger utilities widely (inference), and plain words "stagger the parts" get it. MAYBE-low; could be a section of twinning/arcs.
- Silhouette readability: notan already has a "silhouette" Easily-confused card and shares the threshold check ([existing notan entry](/home/user/wordsforai/src/content/terms/en/notan.mdx)). REJECT as near duplicate.
- Atmospheric perspective: AGENTS.md itself lists it as "AI does it by default". REJECT.

### Inferences
- REJECT (no pass/fail check or taste): lost-and-found edges, focal point / hierarchy of contrast (too broad), form vs cast shadow (teaching vocabulary; fold into Candidate 4/6), colour temperature consistency (fold into Candidate 4), frequency masking (too broad, no simple check), line of action (check is subjective).
- REJECT (model limitation, not leverage): hands/anatomy proportions, kerning of text inside generated images, moiré.
- DEFER (good vocabulary, weak AI evidence in reach): 180-degree rule / axis of action and 30-degree rule / jump cut. They matter for multi-shot AI video and AI-assisted editing; checks exist (screen direction of eyelines consistent across a cut; camera angle change ≥ 30° between consecutive shots of the same subject) but I opened no source for the numbers or for AI failures.
- DEFER: seamless loop / cycle hookup (duplicate first/last frame causes a hitch in a looping animation) — plausible strong hidden mechanism for AI CSS loops, but no source opened.
- Anticipation: plain words "add a wind-up before the jump" get the same result. REJECT on rule 4.

### Gaps
- Did not open Richard Williams, Bruce Block, Walter Murch, Drawabox, or r/StableDiffusion / r/midjourney threads within the tool budget; community evidence for AI failures is the weakest part of these notes across all candidates.

## Ranked summary for the report writer

### Takeaway
Recommend drafting, in order: (1) loudness normalization (LUFS / true peak), (2) arcs, (3) twins/twinning, (4) tangent, then decide whether cast-shadow consistency (with contact shadow folded in) is admitted as a painting entry. Click/zero crossing is a good fifth if a test shows "fix the clicks" alone fails. Lip-sync tolerance and banding are MAYBE pending AI-failure evidence.

### Cited Findings
- Loudness: −14 LUFS, ≤ −1 dBTP (Spotify); −23 LUFS ±0.5 LU, ≤ −1 dBTP (EBU R 128) — [Spotify](https://support.spotify.com/us/artists/article/loudness-normalization/), [Wikipedia EBU R 128](https://en.wikipedia.org/wiki/EBU_R_128)
- Arcs and twins: Lasseter 1987 primary quotes — [Lasseter](https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf)
- Tangency: Gurney's definition and "cancel out the illusion of depth" — [Gurney Journey](https://gurneyjourney.blogspot.com/2009/05/tangencies.html?m=1)
- Shadow/perspective: 25/25 failures in DALL·E-2 tests — [Farid 2022](https://ar5iv.labs.arxiv.org/html/2206.14617)
- Click: 15 ms setTargetAtTime fade — [alemangui](https://alemangui.github.io/ramp-to-value)
- AV sync: 45 ms lead / 125 ms lag detectability; ATSC 15/45 — [Wikipedia](https://en.wikipedia.org/wiki/Audio-to-video_synchronization)

### Inferences
- Taxonomy: loudness, click → `sound`; arcs, twins → `animation` (with impact-frame already there, a topic is not yet warranted: open "principles of animation" only once a third term exists); tangent, cast shadow, contact shadow → `visual-art`; AV sync → `film`; banding → `visual-design` or `web` (unclear).
- Proposed one-line plain-words tests:
  - Loudness: "make all the clips the same volume" → peak normalization; beaten by "−14 LUFS integrated, true peak ≤ −1 dBTP".
  - Arcs: "make the motion more natural" → easing on a straight line; beaten by "move along an arc; path separate from timing; path must still bend at half duration".
  - Twins: "make the character less stiff" → more motion, still mirrored; beaten by "no twins: offset left/right by 2–4 frames and vary angles".
  - Tangent: "make the composition less flat" → more detail; beaten by "no tangents: shapes either overlap clearly or keep a clear gap; nothing kisses the frame edge".

### Gaps
- Every candidate except cast-shadow/perspective (Farid) lacks a captured, concrete example of AI output failing. Before opening PRs, the drafter should generate and record one failing AI output per term (rule 1 asks the entry to name the concrete failure).
- Numeric thresholds marked "proposed" (arc deviation ≥ 10% of chord, twin offset ≥ 2 frames, tangent kiss band 0–2 px, fade length 5–30 ms, banding step width) are not from sources and must be sourced or explicitly framed as house rules.
