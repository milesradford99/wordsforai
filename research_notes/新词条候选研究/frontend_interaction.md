# Candidate terms: frontend, interaction design, web platform, accessibility

Scope: terms for things AI-built web apps (React/Next/Tailwind from Cursor, v0, Lovable, Bolt, Claude etc.) get wrong, screened against the five-part admission test in AGENTS.md. Existing entries checked by grep of `src/content/terms/en/` before each claim of novelty.

Summary of verdicts (detail in the sections below):

| Rank | Candidate (headword) | Suggested zh | Verdict |
|---|---|---|---|
| 1 | scroll chaining | 滚动穿透 / 滚动链 | STRONG |
| 2 | drag threshold (aliases: drag slop, touch slop, dead zone) | 拖拽阈值 | STRONG |
| 3 | focus trap (focus containment + focus return) | 焦点陷阱 / 焦点圈定 | STRONG |
| 4 | premature validation (inline validation timing; "reward early, punish late") | 过早校验 | STRONG |
| 5 | stacking context | 层叠上下文 | STRONG (AI-failure evidence is first-principles only) |
| 6 | roving tabindex | 游走式 tabindex / 漫游焦点 | MAYBE-STRONG |
| 7 | scroll restoration | 滚动位置恢复 | MAYBE |
| 8 | flash of incorrect theme / FOUC | 主题闪烁 / 无样式内容闪烁 | MAYBE |
| 9 | focus visible / focus not obscured | 焦点可见 | MAYBE (fold into focus trap as checks) |
| 10 | accessible name / label in name | 可访问名称 / 标签即名称 | MAYBE |
| – | INP, stale-response race, double submit, Doherty threshold, skeleton vs spinner, Fitts, Hick, Tesler, mystery meat, rage/dead clicks, layout thrashing, hysteresis, reduced motion, scroll anchoring, hit slop | – | REJECT or already covered |

Already covered by existing entries (grep results): INP ≤ 200 ms and 0.1 / 1 / 10 s limits and Doherty 400 ms are in `perceived-latency.mdx` (sources and "How to check it"); the out-of-order "hell"/"hello" stale-response race and AbortController are a Callout, a Common mistake and a check in `debounce.mdx`; "disable duplicate clicks within 100 ms" is in the `perceived-latency.mdx` Prompt; skeleton screens appear in `cumulative-layout-shift.mdx` and `empty-state.mdx`; hit slop is an alias of `touch-target.mdx`; `prefers-reduced-motion` appears in the `impact-frame.mdx` Prompt; focus-indicator 3:1 contrast appears in `just-noticeable-difference.mdx`.

## 1. Scroll chaining (滚动穿透 / 滚动链) — does it pass?

### Takeaway
STRONG. When a scrollable modal, drawer or chat panel reaches its end, the scroll gesture carries on to the page behind it ("scroll chaining"); the plain-words fix AI reaches for (`overflow: hidden` on body) causes a scrollbar layout shift, breaks sticky elements and still leaks on iOS Safari, which is exactly the hidden mechanism the entry can explain. Chinese developers already have the everyday name 滚动穿透, which strongly suggests the "so that's what it's called" reaction.

### Cited Findings
- MDN defines it: when a dialog with scrolling content reaches its scroll boundary, "the underlying page will then start to scroll — this is called scroll chaining." Values: `auto` (default, scrolling "may continue in another scroll container"), `contain` ("Prevents scrolling from continuing outside the scroll container. 'Bounce' effects may still occur."), `none` (also prevents bounce), `chain`. MDN marks the feature as not Baseline ("does not work in some of the most widely-used browsers") — [MDN, overscroll-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior)
- Chrome's guidance: set `overscroll-behavior: contain` on the dialog and give `dialog::backdrop { overflow: hidden; overscroll-behavior: contain; }` because `::backdrop` defaults to `overflow: visible` and must be made a scroll container. It advises against applying "`overflow: hidden` or `position: fixed` to `<html>` or `<body>`" because this removes the page scrollbar, causes horizontal layout shift, can jump the scroll position, and can break `position: sticky`. It also states `showModal()` blocks clicks and focus on the background but does not stop scrolling; scrolling over the backdrop moves the page, and scrolling inside the dialog chains once it cannot scroll further, or immediately if its content does not overflow — [Chrome for Developers, Prevent the page underneath a modal dialog from scrolling](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/prevent-page-scroll-under-modal-dialog)
- WebKit bug reports: `overflow: hidden` on body "works correctly on OS X Safari, but doesn't work correctly on iOS Safari" — [WebKit Bugzilla 153852](https://bugs.webkit.org/show_bug.cgi?id=153852); body with overflow hidden is scrollable on iOS PWA — [WebKit Bugzilla 259568](https://bugs.webkit.org/show_bug.cgi?id=259568) (seen via search snippets, not opened in full)
- The `body-scroll-lock` library warns the `position: fixed` approach resets body scroll and some approaches break momentum/rubber-band scrolling on iOS — [body-scroll-lock (GitHub)](https://github.com/initiumlab/body-scroll-lock) (search snippet, not opened)

### Inferences
- Rule 1 (AI gets it wrong): no AI-specific study found, but `showModal()`/Radix/shadcn `Dialog` do not stop chaining by themselves per Chrome's statement, and the plain-words request ("stop the page scrolling behind the modal") reliably produces `document.body.style.overflow = 'hidden'`, which Chrome explicitly calls the wrong fix. Same failure in side drawers, dropdown lists with their own scroll, chat widgets and map embeds.
- Rule 2 checks an AI can run (Playwright): open the modal at page scrollY = 800; `mouse.wheel(0, 3000)` over the modal content, then over the backdrop; expect `window.scrollY === 800` both times. Expect the dialog's `getBoundingClientRect().left` of page content to be unchanged when the modal opens (no scrollbar-gutter shift; use `scrollbar-gutter: stable` if locking). After closing, scrollY still 800. Inner list that does not overflow: wheel over it, page must not move.
- Rule 4 (plain words): "don't let the page scroll behind the modal" gets the body-overflow hack, which trades one defect for a layout shift (ties to `cumulative-layout-shift`). Naming scroll chaining plus `overscroll-behavior: contain` on both the dialog and `::backdrop` gets the fix that keeps the scrollbar.
- Rule 5 hidden mechanism: the scroll is not "leaking"; it is a specified handoff between nested scroll containers, and a container that does not overflow chains immediately (so a short modal scrolls the page on the very first wheel tick).
- Easily confused: scroll lock (the blunt fix), overscroll bounce / rubber-banding (`none` vs `contain`), scroll anchoring (browser keeps content stable when content above changes — different mechanism).
- Discipline: web (CSS spec term). Lever: property/pattern. Related: cumulative-layout-shift, focus trap (same modal).

### Gaps
- No direct community post found showing an AI-generated modal with scroll chaining; evidence for rule 1 is inferential.
- MDN says not Baseline; exact current Safari support for `overscroll-behavior` on `::backdrop` was not verified. The WebKit "since Safari 26" regression report (bug 299084) appeared only in a search snippet.
- Origin of the term in the CSS Overscroll Behavior spec was not opened.

## 2. Drag threshold (拖拽阈值) — does it pass?

### Takeaway
STRONG. A click is never perfectly still, so any drag-and-drop UI needs a few pixels of movement (or a hold time, on touch) before a press becomes a drag; without it, cards in AI-built kanban boards cannot be clicked. The number is not guessable and the platform has named it for decades (Windows' "drag rectangle", Android's "touch slop").

### Cited Findings
- Windows `SM_CXDRAG`/`SM_CYDRAG`: "The number of pixels on either side of a mouse-down point that the mouse pointer can move before a drag operation begins. This allows the user to click and release the mouse button easily without unintentionally starting a drag operation." — [Microsoft Learn, GetSystemMetrics](https://learn.microsoft.com/en-us/windows/win32/api/winuser/nf-winuser-getsystemmetrics) (page gives no default value)
- Android `getScaledTouchSlop()`: "Distance in pixels a touch can wander before we think the user is scrolling"; also `getScaledDoubleTapSlop`, `getScaledHoverSlop` ("Distance in pixels a hover can wander while it is still considered 'stationary'"), and `getTapTimeout` ("wait to see if a touch event is a tap or a scroll") — [Android ViewConfiguration](https://developer.android.com/reference/android/view/ViewConfiguration) (page gives no default dp value)
- dnd-kit Pointer sensor: distance constraint is "the distance, in pixels, by which the pointer needs to be moved before a drag start event is emitted"; delay constraint requires the item to be held before drag start, with a tolerance "particularly useful for touch input"; constraints are mutually exclusive; set "`touch-action` property to `none` for draggable elements" — "the only way to reliably prevent scrolling for pointer events" — and in scrollable lists put `none` only on a drag handle — [dnd-kit docs, Pointer sensor](https://dndkit.com/api-documentation/sensors/pointer)
- A framework recipe for a dnd-kit kanban board: "`PointerSensor` needs `activationConstraint: { distance: 5 }`. Without it, every click on a draggable starts a drag, and click handlers on the card stop firing." — [Zite developer docs, Kanban board recipe](https://developers.zite.com/recipes/kanban-board)
- GitLab issue "Issue card in board view is too sensitive to drag event": "If an issue card on a board moves by even 1px, the UI thinks that a drag event is being initiated"; reporter asks for "a reasonable distance threshold" (no value given) — [GitLab issue 6686](https://gitlab.com/gitlab-org/gitlab/-/issues/6686)
- Axure forum answer suggests the drag "only fires after the cursor moves 6 vertical pixels" — [Axure forum](https://forum.axure.com/t/set-to-drag-a-minimum-distance-before-drop-actions-occur-too-sensitive-if-move-one-pixel-while-trying-to-click-element-in-drop-card-initiates-drop-actions/74072) (search snippet only)
- dnd-kit changelog example: delay 250 ms with 5 px tolerance for touch; newer `@dnd-kit/dom` PointerSensor defaults reported as 200 ms delay + 10 px tolerance for non-mouse pointers and 5 px distance — [dnd-kit CHANGELOG via unpkg](https://unpkg.com/browse/@dnd-kit/core@6.3.1/CHANGELOG.md) (search snippets, not opened; treat as unverified)

### Inferences
- Rule 1: dnd-kit `useSensor(PointerSensor)` with no constraint is the default copy-paste setup; the Zite recipe exists precisely because that default kills clicks. GitLab shipping the bug shows humans miss it too. Also affects sortable lists, sliders inside draggable cards, resizable panels, swipe-to-dismiss.
- Rule 2 checks (Playwright): `mouse.down()` on a card, move 3 px, `mouse.up()` → the card's detail view opens and the column order is unchanged; move 3 px then 30 px → a drag starts and drop reorders. On touch emulation: a vertical swipe starting on a card scrolls the list (does not pick up the card); a 250 ms press then move picks it up. Buttons inside a card (menu, checkbox) still respond to clicks.
- Rule 4 plain words: "make the cards draggable and clickable" usually yields no threshold or a `setTimeout` hack; naming the drag threshold with a pixel value gets the right constraint.
- Rule 5 hidden mechanism: clicks drift 1–4 px; touch must also disambiguate scroll vs drag (delay + tolerance + `touch-action`), a different rule from mouse; and the threshold creates hysteresis (once dragging, it does not "un-drag" when returning inside the radius).
- Name: Windows docs say "drag rectangle"; Android says "slop"; designers say drag threshold / dead zone. Suggest headword "drag threshold", aliases [drag slop, touch slop, drag dead zone, activation distance, SM_CXDRAG]. Family: forgiveness (sits next to coyote-time, safe-triangle, touch-target). Discipline: interaction-design. Lever: parameter.
- Easily confused: touch target (size of the area, not movement tolerance); debounce (time, not distance); double-click rectangle (`SM_CXDOUBLECLK`, same idea for the second click).

### Gaps
- No primary source opened for the default numeric values (Windows default is commonly said to be 4 px; Android default touch slop commonly said to be 8 dp; neither verified). The entry needs a source that states a number; dnd-kit/Zite 5 px and the dnd-kit touch defaults need direct confirmation from the docs or source code.
- No AI-specific post found; evidence is the default-setup failure plus the Zite recipe.

## 3. Focus trap (焦点陷阱 / 焦点圈定) — does it pass?

### Takeaway
STRONG. Modals generated by AI frequently let Tab walk out of the dialog into the dimmed page, ignore Escape, and drop focus on `<body>` when closed. The APG gives a precise, testable contract (focus in on open, Tab/Shift+Tab wrap, Escape closes, focus returns to the invoker), and the hidden mechanism is that the "trap" is required while a WCAG "keyboard trap" is a Level A failure — the difference is the exit.

### Cited Findings
- APG modal dialog contract: "When a dialog opens, focus moves to an element contained in the dialog"; Tab "Moves focus to the next tabbable element inside the dialog. If focus is on the last tabbable element inside the dialog, moves focus to the first"; Shift+Tab wraps the other way; Escape "Closes the dialog"; "When a dialog closes, focus returns to the element that invoked the dialog unless either: The invoking element no longer exists" or the workflow makes another target more logical (e.g., first cell of a newly added row). Content outside is inert; `aria-modal="true"` only when outside interaction is really prevented, because it "can prevent users of some assistive technologies from perceiving content outside the dialog" — [W3C ARIA APG, Dialog (Modal) Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- WCAG 2.1.2 No Keyboard Trap (Level A): if focus can move to a component by keyboard, "then focus can be moved away from that component using only a keyboard interface"; the Understanding doc says "There may be times when it's appropriate for a web page to restrict focus to a subsection of the content" as long as users can leave (Esc is a standard exit) — [W3C, Understanding SC 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html)
- axe-core run on a Claude Sonnet-generated confirmation modal found zero violations, yet pressing Tab "focus walks right off the 'Delete' button" and nothing listened for Escape; "axe audits a tree, not a runtime." The same run found the generated login form did have `focus:ring-2` and the close button had `aria-label="Close"` — [AgentKit, "We Ran Axe-Core On AI-Generated UI Code", DEV Community (2026)](https://dev.to/agentkit/we-ran-axe-core-on-ai-generated-ui-code-the-findings-surprised-us-111m)
- Silktide lists "Focus return on close" as missing from an AI-generated modal and says "AI almost never handles focus correctly" — [Silktide, "The AI Elephant in the Room"](https://silktide.com/accessibility-guide/developing/the-ai-elephant-in-the-room/)
- Vercel's accessibility prompt guidance says ARIA attributes don't supply missing keyboard behaviour and recommends containing focus in modals and restoring it on close — [Vercel KB, Improve app accessibility](https://vercel.com/kb/prompts/improve-app-accessibility) (search summary, not opened)
- accessiBe audit of two AI-built storefronts: a generated popup left focus on the page behind it; a size-guide modal had no role, label or focus management — [accessiBe, gen-AI e-commerce audit](https://accessibe.com/accessibility-platform/reports/gen-ai-ecommerce/accessibility-audit) (search summary, not opened; vendor source)

### Inferences
- Rule 1: confirmed by two independent AI-code tests (AgentKit, Silktide) plus vendor audits. Notably AI does the "visible" a11y (aria-label, focus ring) by default and misses the runtime behaviour — which is why automated scanners do not catch it and the word matters.
- Rule 2 checks (Playwright): focus the trigger with Tab and press Enter → `document.activeElement` is inside the dialog; press Tab N+1 times (N = tabbables in dialog) → still inside, wrapped to first; Shift+Tab on first → last; Escape → dialog gone and `activeElement === trigger`; while open, `page.locator('main').evaluate(el => el.inert)` true or background unreachable by Tab; delete-the-trigger case → focus lands on a sensible element, not `body`.
- Rule 4 plain words: "make the modal accessible" yields aria attributes (as the AgentKit run shows). "Trap focus in the modal and return it to the trigger on close; Esc closes" yields the behaviour.
- Rule 5 hidden mechanism: (a) trapping is mandatory for modals but a trap without an exit is a WCAG A failure; (b) focus return is the half everyone forgets, and it matters most for keyboard and screen-reader users who otherwise restart from the top of the page; (c) native `<dialog>.showModal()` gives inertness and Esc, so the cheapest correct implementation is the platform one.
- Headword choice: "focus trap" is what practitioners search for (focus-trap npm library, Radix `FocusScope trapped`), aliases [focus containment, focus lock, return focus, focus restoration]. Easily confused: keyboard trap (the WCAG failure). Fold "focus not obscured" (WCAG 2.4.11) and "focus visible" in as checks rather than separate entries. Discipline: accessibility under interaction-design or web (check taxonomy). Lever: pattern.

### Gaps
- Whether native `<dialog>` restores focus to the previously focused element on close in all current browsers was not verified from a primary source.
- Vercel and accessiBe pages were only seen through search summaries.

## 4. Premature validation / inline validation timing (过早校验) — does it pass?

### Takeaway
STRONG. The timing rule is counter-intuitive and measured: show an error only after the user leaves the field (or the input reaches its expected length), but remove it on the very keystroke that fixes it. AI form code tends to pick one mode for both (validate on every change, or only on submit), which yields red errors on the first letter of an email or errors that linger after correction.

### Cited Findings
- Wroblewski's study (A List Apart, Sept 1, 2009): inline validation vs control gave success rates +22%, errors −22%, satisfaction +31%, completion time −42%. "After" (on blur) validation let participants finish the first half 7–10 seconds faster than "while" (on keypress) validation; premature errors made people type one character and wait; a participant: "It's frustrating that you don't get the chance to put anything in [the field] before it's flashing red at you." The "before and while" variant (validate on focus) performed worst — [Luke Wroblewski, "Inline Validation in Web Forms", A List Apart (2009)](https://alistapart.com/article/inline-validation-in-web-forms/)
- Baymard (Edward Scott, Jan 9, 2024): 31% of benchmarked sites have no inline validation (32% in the video summary); "overly aggressive premature validation negatively impacts the overall experience"; "the validity of each field input should be checked when the user leaves the field" (with exceptions for fixed-length inputs such as ZIP, phone, card number); and "the error message must live update on a keystroke level" so it clears as soon as the entry becomes valid. Tester quote: "Why are you telling me my email address is wrong, I haven't had a chance to fill it all out yet!" — [Baymard, "Usability Testing of Inline Form Validation: 31% Don't Have It, 4% Get It Wrong"](https://baymard.com/blog/inline-form-validation)

### Inferences
- Rule 1: no AI-specific evidence found. First-principles: react-hook-form's `mode` and Zod-in-onChange patterns make the AI choose a single trigger; "validate on blur, revalidate on change" requires two different triggers (react-hook-form `mode: 'onTouched'` or `mode: 'onBlur'` + `reValidateMode: 'onChange'`; option names from memory, verify).
- Rule 2 checks (Playwright): type "a" in the email field → no error text, no `aria-invalid="true"`; Tab away → error shown and linked via `aria-describedby`; focus back and type until valid → error disappears on that keystroke without blurring; submit an empty form → all errors shown and focus moves to the first invalid field; card number field shows error once 16 digits are typed, not before.
- Rule 4 plain words: "add validation to the form" gives either mode; "don't show errors while typing" gives on-blur only, and errors then linger during correction. The term (and its asymmetric rule) is what beats the plain request — practitioners call the asymmetry "reward early, punish late" (Mihael Konjević, 2014 — not opened; a maxim, so use it as a phrase in the entry, not the headword).
- Headword options: "premature validation" (Baymard's anti-pattern name, fits lever anti-pattern) or "inline validation" (Wroblewski's 2009 term, more established). Recommend "inline validation" with aliases [premature validation, validate on blur, reward early punish late] — but rule 4 risk: "inline validation" alone is a plain phrase; the entry's value is the timing rule. Discipline: interaction-design (forms). Related: happy-talk, empty-state.

### Gaps
- Konjević's "reward early, punish late" article not opened.
- No measured data on what AI form generators default to.
- react-hook-form option names not verified.

## 5. Stacking context (层叠上下文) — does it pass?

### Takeaway
STRONG on mechanism, weaker on direct AI evidence. Dropdowns, tooltips and popovers that render under a neighbouring card or sticky header are a defect; the plain-words request ("put it on top") produces `z-index: 9999`, which cannot work because z-index only competes inside the nearest stacking context, and transforms, opacity, filters, sticky/fixed positioning and `will-change` silently create new ones.

### Cited Findings
- Josh W. Comeau, "What The Heck, z-index??" (Feb 22, 2021, updated Sept 13, 2024): a stacking context is "a group around this element and all of its children"; "An element inside one stacking context can never be compared against elements in another." Example: a tooltip with z-index 999999 inside `<main>` (z-index 1) stays under a header with z-index 2. Properties that create a context: positioned + z-index, opacity < 1, `position: fixed`/`sticky`, `mix-blend-mode` other than normal, z-index on a flex/grid child, `transform`, `filter`, `clip-path`, `perspective`, `will-change` (opacity/transform), `isolation: isolate`. Advice: `isolation: isolate` for components, remove unnecessary z-index, treat z-index as "an escape hatch" — [Josh W. Comeau, What The Heck, z-index??](https://www.joshwcomeau.com/css/stacking-contexts/)

### Inferences
- Rule 1: Tailwind/shadcn layouts are full of `transform` (hover:scale, animations from framer-motion), `backdrop-blur` (filter), `sticky` headers and `opacity` transitions, each creating a context; AI-generated custom dropdowns that are not portalled are likely to be trapped. No direct AI evidence found.
- Rule 2 checks (Playwright): open every popover/dropdown/tooltip; `document.elementFromPoint(cx, cy)` at the centre and at each corner of the floating element returns the element or a descendant; repeat with the trigger inside a card that has `hover:scale-105` hovered; static check: no z-index above the project's z-index scale (e.g., > 50), no `z-[9999]`. Also overflow clipping: popover not cut by an `overflow: hidden` ancestor (top-layer via `popover`/`<dialog>` or a portal).
- Rule 4 plain words: "make the dropdown appear above everything" → bigger z-index (fails). "The dropdown is trapped in a stacking context created by the card's transform; render it in a portal or the top layer, and keep z-index on a 0–50 scale" → fixes it.
- Rule 5 hidden mechanism: that opacity < 1 or a transform on an ancestor changes layering is unguessable from the name z-index.
- Quality not taste: a clipped menu is a functional defect. Wrong audience: no, every app has dropdowns. Discipline: web (CSS spec term, "stacking context" in CSS 2.1). Easily confused: z-index scale (the token convention), top layer (the platform escape), overflow clipping (different cause with same symptom).

### Gaps
- No HN/Reddit post found documenting AI-generated `z-index: 9999` failures; needs community evidence before writing.
- CSS 2.1 Appendix E / MDN stacking-context page not opened for the canonical definition.

## 6. Roving tabindex (游走式 tabindex / 漫游焦点) — does it pass?

### Takeaway
MAYBE-STRONG. In a composite widget (tabs, toolbar, radio group, menu, listbox, grid) Tab should enter and leave the widget in one stop, and arrow keys move inside it; only one item has `tabindex="0"`. When asked to "make the tabs keyboard accessible", the natural fix is to make every tab a Tab stop, which is the opposite of the pattern. Strong mechanism, but no direct AI evidence found.

### Cited Findings
- APG: "the tab and shift + tab keys move focus from one UI component to another" while "other keys, primarily the arrow keys, move focus inside of components that include multiple focusable elements." Roving tabindex: "set `tabindex="0"` on the element that will initially be included in the tab sequence" and `tabindex="-1"` on the rest; on arrow key, move the 0 to the newly focused element and focus it. Alternative: `aria-activedescendant` on the container. Rationale: skipping elements "reduces the number of key presses required to complete a task"; usability "is heavily influenced by how readily users can guess where focus will land after a navigation key is pressed." — [W3C ARIA APG, Developing a Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)
- Silktide on AI code: a `<div onClick>` with "No onKeyPress, no tabindex, no nothing" and a div "pretending to be a button" — [Silktide, "The AI Elephant in the Room"](https://silktide.com/accessibility-guide/developing/the-ai-elephant-in-the-room/) (evidence of keyboard neglect generally, not of roving tabindex specifically)

### Inferences
- Rule 2 checks (Playwright): from the element before a 6-tab tablist, Tab once → focus on the selected tab; Tab once more → focus leaves the tablist (into the panel); inside, ArrowRight/ArrowLeft move and wrap, Home/End jump; exactly one `[role=tab][tabindex="0"]` at all times; after leaving and re-entering, focus returns to the last active tab. Count of Tab presses to cross a 10-button toolbar = 1, not 10.
- Rule 4 plain words: "make tabs keyboard accessible" tends to yield more tab stops; the term names the specific technique and the count (one stop per widget).
- Rule 5: one tab stop per widget is non-obvious; the "roving" 0 is the mechanism; it interacts with focus return (remember last active item).
- Risk: if the AI uses Radix/shadcn Tabs/ToggleGroup/RadioGroup, roving focus is built in (Radix exposes `RovingFocusGroup`; from memory, verify), so rule 1 applies mostly to hand-rolled widgets. Discipline: web/accessibility. Lever: pattern.

### Gaps
- No community evidence that AI-generated tabs/toolbars lack arrow-key navigation; need an example (e.g., run a generation and check, or find a post).
- Radix built-in roving focus not verified.

## 7. Scroll restoration (滚动位置恢复) — does it pass?

### Takeaway
MAYBE. Going back from a detail page to a long list should land where you were; in client-rendered apps the browser restores the offset before the data has re-rendered, so you land at the top. Real and checkable, but direct AI evidence and a good numeric source are missing.

### Cited Findings
- Paul Lewis (Chrome): scroll positions are "stored and then, more importantly, restored whenever you traverse the history"; `history.scrollRestoration = 'auto'` "keeps everything as it is today (and is its default value)", `'manual'` means you "take ownership of any scroll changes"; automatic restoration "often means unsightly jumps", "especially so if your app does transitions, or changes the contents of the page in any way" — [Chrome Developers, History API: Scroll Restoration](https://developer.chrome.com/blog/history-api-scroll-restoration)
- React Router `<ScrollRestoration>` "Emulates the browser's scroll restoration on location changes"; `getKey` defaults to `location.key`; positions stored in sessionStorage under `"react-router-scroll-positions"` — [React Router, ScrollRestoration](https://reactrouter.com/api/components/ScrollRestoration)
- Community write-up: infinite-scroll content held in client state is lost on navigation; a URL-addressable modal lets you "return to your exact position in the list" — [DEV Community, Solving browser back resets infinite scroll with a Next.js URL-addressable modal](https://dev.to/derarion/solving-browser-back-resets-infinite-scroll-with-a-nextjs-url-addressable-modal-1doa) (search snippet, not opened)

### Inferences
- Rule 2 check (Playwright): scroll a 100-item list until item 60 is at the top, click it, `page.goBack()` → item 60 is in the viewport and `|scrollY − saved| ≤ 1 row height`; repeat with "Load more"/infinite scroll after loading page 3; repeat with network throttled so the list fetch takes 1 s. Also: forward navigation to a new page starts at top (the opposite failure).
- Rule 5 hidden mechanism: the browser restores early, before async content exists, so the page is too short to scroll to the saved offset and the browser clamps to the top; the fix is caching the list data (so the list renders synchronously on back) or manual restoration after data loads.
- Risk on rule 4: "keep my scroll position when I go back" is a plain request that probably gets a decent result; the term's leverage is the mechanism (cached data, `scrollRestoration`). Could also merge with read-your-writes? No — different check.

### Gaps
- No published threshold; no direct AI evidence; Next.js App Router behaviour not checked.

## 8. Flash of incorrect theme / FOUC (主题闪烁 / 无样式内容闪烁) — does it pass?

### Takeaway
MAYBE. Dark-mode apps that read the saved theme in a React effect paint the light theme first and then switch. Next.js documents the mechanism and the fix (synchronous inline script in `<head>` before first paint). The check is clean; the question is headword (FOUC is older and broader; "FART" is a jokey CSS-Tricks coinage) and whether AI already does it right via `next-themes`.

### Cited Findings
- Next.js: "User preferences, browser settings, and client-side storage aren't available during server rendering... Correcting it after the browser has painted can produce a flash of unstyled content (FOUC)." "Updating state in `useEffect` after hydration avoids the error but can introduce a visible flash." Fix: an inline script "that runs synchronously as the browser parses the HTML" to "update the DOM before the first paint"; theme example sets `data-theme` on `<html>` from localStorage or a cookie, with `suppressHydrationWarning`. `useLayoutEffect` "prevents the flash between hydration and paint, but not the flash between the HTML arriving and React hydrating" — [Next.js docs, How to prevent flash before hydration (updated 2026-12-01)](https://nextjs.org/docs/app/guides/preventing-flash-before-hydration)
- CSS-Tricks coined "Flash of inAccurate coloR Theme (FART)" for the case where a stored preference no longer matches — [CSS-Tricks](https://css-tricks.com/flash-of-inaccurate-color-theme-fart/) (page blocked by a bot check; seen only via search summary; author/date unverified)
- Several guides note CSS transitions on theme colours animate the initial theme application on page load — search summary of [DEV Community, How to prevent the flash of wrong theme](https://dev.to/137foundry/how-to-prevent-the-flash-of-wrong-theme-when-implementing-dark-mode-2pg1) (not opened)

### Inferences
- Rule 2 check (Playwright): `addInitScript(() => localStorage.setItem('theme','dark'))`, record video or use `page.on('framenavigated')` + screenshot at first paint; assert `document.documentElement.dataset.theme === 'dark'` at `DOMContentLoaded` (before hydration) and the first frame's background luminance is dark; repeat with `colorScheme: 'dark'` and no stored value; repeat with JS disabled (CSS `prefers-color-scheme` fallback). No `transition` on background-color during load.
- Rule 1 uncertain: if the AI uses `next-themes`, the script is injected for it; hand-rolled ThemeContext with useEffect is the failure case. Wider family (locale-formatted dates, persisted accordions) is the same mechanism, so headword could be "flash of unstyled content" with theme as main example, or "hydration flash". Rule 3: a flash is a defect, not taste.

### Gaps
- Original FOUC coinage (early-2000s) not sourced; CSS-Tricks FART page not opened.
- No AI-specific evidence.

## 9. Focus visible / focus not obscured (焦点可见) — does it pass?

### Takeaway
MAYBE, recommend folding into the focus-trap entry as checks. Removing outlines with `focus:outline-none` without a `focus-visible` replacement is a known Tailwind hazard, and sticky headers hiding the focused element is a WCAG 2.2 AA failure, but the plain-words request ("keep visible focus rings") probably gets the same result, and one AI test found AI emits `focus:ring-2` by default.

### Cited Findings
- WCAG 2.4.13 Focus Appearance (AAA): focus indicator area "at least as large as the area of a 2 CSS pixel thick perimeter of the unfocused component" and "a contrast ratio of at least 3:1 between the same pixels in the focused and unfocused states" — [W3C, Understanding SC 2.4.13](https://www.w3.org/WAI/WCAG22/Understanding/focus-appearance.html)
- WCAG 2.4.11 Focus Not Obscured (Minimum), AA: "When a user interface component receives keyboard focus, the component is not entirely hidden due to author-created content"; failures include sticky headers/footers (F110) and cookie banners; technique C43 "Using CSS scroll-padding to un-obscure content" — [W3C, Understanding SC 2.4.11](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
- Tailwind docs on `outline-none`: "It is highly recommended to apply your own focus styling for accessibility when using this utility" — [Tailwind v3, outline-style](https://v3.tailwindcss.com/docs/outline-style) (search snippet)
- APG: "The visual focus indicator must always be visible"; authors should "rely on the default focus indicators provided by browsers" — [W3C ARIA APG, Developing a Keyboard Interface](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/)
- Counter-evidence: in the AgentKit test, the AI-generated login form had visible `focus:ring-2` styles — [DEV Community](https://dev.to/agentkit/we-ran-axe-core-on-ai-generated-ui-code-the-findings-surprised-us-111m)

### Inferences
- Most useful hidden mechanism is "focus not obscured": with a 64 px sticky header, tabbing backwards scrolls the focused link under the header; fix `scroll-padding-top: 64px` (+ margin). Check: Tab through the page, for every focused element `elementFromPoint` at its centre returns it.
- Rule 4 failure for "focus visible" alone; keep as checks inside focus trap or a future keyboard-navigation entry.

### Gaps
- No data on how often AI output removes outlines.

## 10. Accessible name / label in name (可访问名称 / 标签即名称) — does it pass?

### Takeaway
MAYBE. Icon-only buttons without names are common in hand-written code, but AI already adds `aria-label="Close"` by default (per the AgentKit test). The more interesting hidden mechanism is WCAG 2.5.3: when `aria-label` differs from the visible text, voice-control users saying the visible word cannot activate the control — "add aria-labels" can make things worse.

### Cited Findings
- WCAG 2.5.3 Label in Name (Level A): for components with text labels, "the name contains the text that is presented visually"; "People who operate with voice interaction use the visible labels in their commands"; "A best practice is to have the text of the label at the start of the name." — [W3C, Understanding SC 2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)
- Silktide flags "Redundant ARIA" and a fabricated `aria-role="submit"` in AI output: "Not even real" — [Silktide](https://silktide.com/accessibility-guide/developing/the-ai-elephant-in-the-room/)
- AgentKit: AI close button had `aria-label="Close"`; decorative checkmark SVGs lacked `aria-hidden="true"`, so screen readers announced "graphic" before each feature — [DEV Community](https://dev.to/agentkit/we-ran-axe-core-on-ai-generated-ui-code-the-findings-surprised-us-111m)

### Inferences
- Check: for every element with role button/link and visible text, `getByRole(role, { name })` name starts with the visible text; axe `button-name`, `link-name`, `label-content-name-mismatch` (rule id from memory, verify) pass; decorative SVGs `aria-hidden`.
- Rule 1 is mixed (AI does the basic case), rule 4 is weak for "accessible name" but stronger for "label in name". Hold unless another researcher covers accessibility broadly.

### Gaps
- axe rule id for label-in-name not verified; accname computation order not sourced.

## 11. Rejected or already covered ideas — why

### Takeaway
Most remaining ideas fail on duplication with existing entries (rule "near duplicate"), on rule 2 (no self-runnable check), on rule 4 (maxim or plain-words equivalent), or on "wrong audience".

### Cited Findings
- INP ≤ 200 ms and Nielsen 0.1/1/10 s and Doherty 400 ms are already sources and checks in the existing perceived-latency entry (`perceived-latency.mdx`, sources include [web.dev INP](https://web.dev/articles/inp) and [NN/g response times](https://www.nngroup.com/articles/response-times-3-important-limits/)).
- Stale-response race ("hell" answer arriving after "hello"), AbortController, "drop any answer whose query no longer matches" are a Callout, a Common mistake and a check in `debounce.mdx`.
- Duplicate-click prevention within 100 ms is in the `perceived-latency.mdx` Prompt; server-side idempotency keys are backend vocabulary (suggest the backend researcher evaluate "idempotency key").
- Skeleton screens are discussed in `cumulative-layout-shift.mdx` (skeleton must match final height) and `empty-state.mdx`.
- Hit slop is an alias in `touch-target.mdx`; Fitts's law's checkable part (target size) is covered there.
- Mystery-meat navigation and rage/dead clicks are covered by `signifier.mdx`; rage clicks need analytics (fails "checks AI can run").

### Inferences
- Hick's law, Tesler's law: maxims with no pass/fail check an AI can run on output (rules 2 and the "maxim, not a term" rule).
- Layout thrashing / forced synchronous layout: real, but React apps rarely interleave manual DOM reads/writes; failure surfaces as INP, already covered (wrong audience + near duplicate).
- Hysteresis: a general control concept; its UI instances are already safe-triangle and the drag-threshold candidate; mention there as "In other fields".
- Reduced motion (`prefers-reduced-motion`): plain-words test fails (the request is the term itself); keep as a check inside motion entries (already in impact-frame).
- Scroll anchoring: browsers do it by default (`overflow-anchor`); the related AI-chat failure ("stick to bottom" yanking the reader down while they read earlier messages) is real and common in AI-built chat UIs, but I found no standard practitioner name or source; possible future candidate if a source turns up.
- Double submit: real, but checks overlap perceived-latency; consider as a check in a future "idempotency key" entry.

### Gaps
- Did not find community threads (HN/Reddit) specifically cataloguing these failures in vibe-coded apps; a targeted search of HN "Show HN" comment threads could strengthen rule-1 evidence for scroll chaining, drag threshold and stacking context.
