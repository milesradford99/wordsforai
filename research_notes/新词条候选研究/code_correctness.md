# Candidate terms: correctness failures in AI-written code (backend, data, distributed systems)

Scope: terms for software-correctness defects that AI-generated code regularly ships in the kinds of systems people ask AI to build (CRUD apps, payment flows, SaaS backends, scripts). Every candidate below was run through the five-part admission test in AGENTS.md. Existing entries excluded: read-your-writes, deadlock-freedom, liveness, vacuously-true, debounce, optimistic-ui, graceful-degradation, etc.

Notation used below:
- "Verified locally" means I ran the snippet in this container (Node 22 / Python 3 / SQLite) and saw the output quoted. These are reproducible facts, not citations; an entry should still cite a doc for them.
- "UNVERIFIED" means I believe it but did not open a source in this session. Do not put it in an entry without opening the source.

## Shortlist and verdicts (overview)

### Takeaway
Eight candidates pass the admission test well enough to draft (six STRONG, two STRONG-with-caveats); five are MAYBE; the rest should be rejected or folded into a stronger entry as a check. Recommended order of drafting: idempotency key, check-then-act / lost update, half-open interval, grapheme cluster, minor units, jitter (backoff), keyset pagination, BOLA/IDOR.

### Cited Findings
- General evidence that AI code misses edge cases: in a manual analysis of 333 bugs from three LLMs (CodeGen, PanGu-Coder, Codex) on CoderEval, "Missing Corner Case" was the second most frequent of 10 bug patterns at 15.27% of labels (after Misinterpretation 20.77%); defined as "the generated code operates correctly, except for overlooking certain corner cases." — [Tambon et al., "Bugs in Large Language Models Generated Code: An Empirical Study", arXiv 2403.08937](https://arxiv.org/html/2403.08937v2)
- Security-side evidence: Veracode's July 2025 GenAI Code Security Report (80 tasks, 100+ LLMs) found about 45% of AI-generated code samples had OWASP Top 10 flaws; Java failure rate above 70%; Python/C#/JS 38–45%. A November 2025 update reported GPT-5 Mini at a 72% pass rate. — [Veracode press release](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/) (numbers taken from search summary of the press release and coverage; I did not open the full PDF report)

| # | Candidate (EN headword) | Suggested Chinese | Discipline (taxonomy.ts) | Verdict |
|---|---|---|---|---|
| 1 | idempotency key | 幂等键 | distributed-systems | STRONG |
| 2 | check-then-act (alias: lost update, TOCTOU) | 先查后改竞态 / 丢失更新 | distributed-systems › correctness | STRONG |
| 3 | half-open interval (alias: fencepost error) | 半开区间 | software-engineering | STRONG |
| 4 | grapheme cluster | 字素簇 | software-engineering (or web) | STRONG |
| 5 | minor units (alias: integer cents, money in smallest unit) | 最小货币单位 | software-engineering | STRONG |
| 6 | jitter (exponential backoff with jitter; alias: thundering herd) | 退避抖动 / 随机退避 | distributed-systems | STRONG |
| 7 | keyset pagination (alias: seek method, cursor pagination) | 键集分页 / 游标分页 | data-ai (or software-engineering) | STRONG (caveat: check plain-words test) |
| 8 | broken object level authorization (alias: IDOR) | 对象级越权 | security | STRONG (caveat: AI-specific evidence not found) |
| 9 | three-valued logic (SQL NULL) | 三值逻辑 | data-ai | MAYBE (good mechanism; source still to open) |
| 10 | N+1 query | N+1 查询 | data-ai | MAYBE |
| 11 | monotonic clock | 单调时钟 | software-engineering | MAYBE |
| 12 | wall time vs instant ("floating time", local time + zone ID) | 挂钟时间与时刻 | software-engineering | MAYBE (naming problem) |
| 13 | at-least-once delivery | 至少一次投递 | distributed-systems | FOLD into #1 |
| — | poison message, deadline propagation, Postel's law, unstable sort, soft-delete leak, ReDoS, mass assignment, integer overflow, banker's rounding, Unicode normalization, fencepost, thundering herd | — | — | REJECT or FOLD (see last section) |

### Inferences
- The two highest-leverage entries are payment/money-path ones (#1, #2): AI writes the shortest code, and the shortest code is the racy, non-idempotent one. Both have concrete fault-injection checks (send the same request twice; send N concurrent requests).
- Several candidates are best written with a sibling folded in as "Easily confused" rather than as separate entries (at-least-once delivery inside idempotency key; fencepost inside half-open interval; Unicode normalization inside grapheme cluster; banker's rounding inside minor units; thundering herd as the problem name inside jitter). This respects the "near duplicate" rule.

### Gaps
- No peer-reviewed study I found measures, per pattern, how often LLMs produce non-idempotent payment handlers, OFFSET pagination, grapheme-splitting truncation, or float money. Evidence for rule 1 on these is mostly practitioner posts plus first-principles reasoning (the default idiom in each language is the wrong one). A drafting agent could run its own small probe: ask 2–3 models for "a function to truncate a username to 20 characters" etc., and record the output.

## 1. Idempotency key (幂等键) — STRONG

### Takeaway
AI-written payment and order endpoints retry or get retried (double-click, client timeout, webhook redelivery) and execute the side effect twice. "Idempotency key" names the specific server-side mechanism (client-generated key, stored with the response, unique constraint, same key + different params = error) that "don't double charge" does not produce.

### Cited Findings
- Definition: an idempotent endpoint "can be called any number of times while guaranteeing that the side effects will occur only once"; an idempotency key is "a unique value that's generated by a client and sent to an API along with a request", sent in an `Idempotency-Key` header. — [Brandur Leach, "Implementing Stripe-like Idempotency Keys in Postgres" (2017-10-27)](https://brandur.org/idempotency-keys)
- Brandur's design: `idempotency_keys` table with unique index on `(user_id, idempotency_key)`; key locked by an in-progress request returns `409 Conflict`; reuse with different parameters returns `409`; finished key returns stored response without redoing work; keys recycled after "say 24 hours or so", reaper suggested at about 72 hours; "recovery points" (`started`, `ride_created`, `charge_created`, `finished`) let a retry resume from the last committed phase. — [brandur.org/idempotency-keys](https://brandur.org/idempotency-keys)
- Stripe: "Stripe saves the status code and body of the first request made with a given idempotency key ... Retries with the same key return the saved response, including `500` errors" (API v1); suggests "V4 UUIDs"; "Idempotency keys are up to 255 characters long"; keys can be pruned "after they're at least 24 hours old"; "The idempotency layer compares incoming parameters to those of the original request and errors if they're not the same"; results are not saved if validation fails or the request "conflicts with another request that's executing concurrently"; "Don't send idempotency keys in GET and DELETE requests ... These requests are idempotent by definition." — [Stripe API, Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- Consumer-side twin (at-least-once delivery): "Webhook endpoints might occasionally receive the same event more than once. You can guard against duplicated event receipts by logging the event IDs you've processed"; "Stripe attempts to deliver events ... for up to three days with an exponential back off in live mode"; "Stripe doesn't guarantee the delivery of events in the order that they're generated ... Don't use `created` to determine event order or whether you've already processed an event. Track event IDs"; endpoint must "quickly return a successful status code (2xx) before any complex logic that could cause a timeout." — [Stripe Docs, Webhooks](https://docs.stripe.com/webhooks)
- AI-failure evidence (practitioner/vendor, not academic): a security vendor's pattern page says "AI generators write the read-then-write pattern naturally" because "the unsafe version is the shortest version"; it cites an incident where coupon redemptions exceeded the issued count by 4x within 48 hours (no primary incident link). — [VIBE-EVAL, Race conditions in money paths](https://vibe-eval.com/patterns/race-conditions-in-money-paths/) (vendor marketing content; treat as weak evidence)
- Search surfaced several practitioner pieces arguing the key must be generated once per logical operation, outside the retry loop, and that check-then-insert on the key table itself races (fix: unique constraint / insert-if-not-exists). — [InfoWorld, "Why an idempotency key isn't an idempotency guarantee"](https://www.infoworld.com/article/4191741/why-an-idempotency-key-isnt-an-idempotency-guarantee.html) (seen only as a search result; not opened)

### Inferences
- Hidden mechanism (rule 5), three non-obvious parts: (a) the key is minted once per user intent (e.g. when the checkout page renders), not per HTTP attempt, otherwise every retry has a fresh key and the protection is void; (b) the key record must be claimed atomically (unique constraint), or two concurrent retries both see "no key yet"; (c) same key with different body must be rejected, not silently replayed. Plus Stripe's surprise that a cached 500 is replayed on v1.
- Plain-words test (rule 4): "make sure the customer can't be charged twice" typically yields a disabled submit button on the client. That fails on network retry, a second tab, or a webhook redelivery. The term moves the guarantee to the server.
- Checks (rule 2), all runnable:
  - Send the same POST /charges twice with the same `Idempotency-Key` → exactly 1 charge row, both responses byte-identical.
  - Send the two requests concurrently (e.g. `Promise.all`) → 1 charge; the loser gets 409 or the same stored response.
  - Same key, different amount → 4xx error, no charge.
  - Kill the handler after the payment provider call but before commit, then retry with the same key → no second provider call (requires passing the key through to the provider).
  - Deliver the same webhook event ID twice → one fulfilment.
- Etymology: "idempotent" from Latin idem (same) + potent (power), coined by Benjamin Peirce in algebra (1870) — UNVERIFIED, open Wikipedia "Idempotence" before using. HTTP spec (RFC 9110) defines PUT/DELETE as idempotent methods — UNVERIFIED, open RFC 9110 §9.2.2.
- Easily confused: "idempotent method" (HTTP semantics, a property of the verb) vs "idempotency key" (a mechanism to make a non-idempotent POST safe to retry); "exactly-once delivery" (generally impossible across a network; idempotent consumer + at-least-once delivery is how practitioners approximate it); "deduplication".
- In other fields: at-least-once message queues (SQS standard queues); `INSERT ... ON CONFLICT DO NOTHING`.
- Overlap: none with existing entries. Lever: `property`/`technique`.

### Gaps
- No academic study found quantifying non-idempotent handlers in LLM code. The VIBE-EVAL incident numbers have no primary source.
- Peirce etymology and RFC 9110 wording not opened.

## 2. Check-then-act race / lost update (先查后改竞态 / 丢失更新) — STRONG

### Takeaway
AI writes `read balance → if enough → write balance - amount` as three statements. Two concurrent requests both pass the check, so money is withdrawn twice, coupons are redeemed beyond their limit, and plan limits are exceeded. The fix (one conditional UPDATE, a row lock, or a version column) is rarely produced unless the user names the race.

### Cited Findings
- PostgreSQL Read Committed: for concurrent updates to the same row, "the would-be updater will wait for the first updating transaction to commit or roll back ... If the first updater commits, the second updater will ... attempt to apply its operation to the updated version of the row." Its own example is `UPDATE accounts SET balance = balance + 100.00 WHERE acctnum = 12345;`, which is safe because each command affects a predetermined row; "More complex usage can produce undesirable results in Read Committed mode." — [PostgreSQL docs, Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- In Repeatable Read the second writer gets `ERROR: could not serialize access due to concurrent update`, and "When an application receives this error message, it should abort the current transaction and retry the whole transaction from the beginning." — [PostgreSQL docs](https://www.postgresql.org/docs/current/transaction-iso.html)
- Serialization anomaly is defined as: "The result of successfully committing a group of transactions is inconsistent with all possible orderings of running those transactions one at a time." — [PostgreSQL docs](https://www.postgresql.org/docs/current/transaction-iso.html)
- Note: the Postgres page does NOT name or illustrate "lost update" for application-level read-then-write; that framing needs another source (Kleppmann DDIA ch. 7 or Berenson et al. 1995 "A Critique of ANSI SQL Isolation Levels", both UNVERIFIED, not opened).
- AI-specific (vendor) evidence: example `/withdraw` endpoint where two concurrent $50 withdrawals from $100 both succeed leaving $50; the page recommends a conditional UPDATE (`updateMany` with `balance: { gte: amount }`), `SELECT ... FOR UPDATE`, or a version column with 409 on conflict; test by sending "typically 5 to 50 simultaneous requests" and checking that the sum removed equals the sum of successful responses and coupons are used at most once. — [VIBE-EVAL](https://vibe-eval.com/patterns/race-conditions-in-money-paths/) (vendor; weak)

### Inferences
- Headword decision: practitioners use three names for overlapping things. "Lost update" (database literature; read-modify-write where one write overwrites the other), "check-then-act" (Java concurrency; the check's result is stale by the time you act; coined/popularised in Goetz, Java Concurrency in Practice, 2006 — UNVERIFIED), "TOCTOU" (security/filesystems). For AI-written web backends the shared failure is check-then-act on a database row. Suggest headword `check-then-act` with aliases `lost update`, `TOCTOU`, `time-of-check to time-of-use`, and a "lost update" Card. Alternatively headword `lost update` if the PR wants the database term; either way one entry, not two (near-duplicate rule).
- Hidden mechanism: a transaction alone does not fix it in the default isolation level (Read Committed in Postgres), which surprises people who "wrapped it in a transaction". Doing the arithmetic and the condition inside one UPDATE does fix it because the second writer re-evaluates against the new row version (quoted above).
- Checks with concrete inputs:
  - Balance 100; fire 10 concurrent withdrawals of 20 → exactly 5 succeed, final balance 0, never negative, ledger sum = 100.
  - Coupon with max_redemptions = 1; fire 20 concurrent redemptions → exactly 1 succeeds.
  - Plan limit 5 projects; 10 concurrent creates from 4 existing → exactly 1 succeeds.
  - Grep: no `SELECT` followed by `UPDATE` of the same column in application code without `FOR UPDATE`, a version predicate, or a conditional `WHERE`.
- Plain-words test: "make sure the balance can't go negative" gets an `if (balance < amount) throw` — which is exactly the racy check. The term names why that check is insufficient.
- Easily confused: deadlock (existing entry deadlock-freedom; locking too much vs too little), read-your-writes (existing; staleness for one user, not concurrent writers), write skew (two rows, each check valid alone), optimistic locking (one fix).
- Chinese: 先查后改（check-then-act）; 丢失更新 is the standard DB-textbook translation of lost update.

### Gaps
- No primary academic source opened for the "lost update" definition; open Berenson et al. 1995 or Kleppmann DDIA before drafting.
- No primary source for the 4x coupon incident.

## 3. Half-open interval (半开区间) — STRONG

### Takeaway
AI date-range code writes `BETWEEN '2026-01-01' AND '2026-01-31'` or `<= '23:59:59'`, which silently drops everything on the last day after midnight (or in the last fractional second). The half-open convention `[start, next_start)` fixes reports, billing periods, bookings and pagination at once.

### Cited Findings
- Dijkstra's four conventions for 2..12: a) `2 ≤ i < 13`, b) `1 < i ≤ 12`, c) `2 ≤ i ≤ 12`, d) `1 < i < 13`. For a) and b), "the difference between the bounds as mentioned equals the length of the subsequence", and adjacent ranges meet so "the upper bound of the one equals the lower bound of the other"; including the upper bound becomes unnatural "by the time the sequence has shrunk to the empty one." He prefers a). — [E. W. Dijkstra, "Why numbering should start at zero", EWD 831, 11 Aug 1982](https://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD831.html)
- Verified locally (SQLite 3, text timestamps): with rows at `2026-01-31 15:00:00` and `2026-01-15 10:00:00`, `WHERE ts BETWEEN '2026-01-01' AND '2026-01-31'` returns only the 15 Jan row; `WHERE ts >= '2026-01-01' AND ts < '2026-02-01'` returns both. (Mechanism: `'2026-01-31'` sorts before `'2026-01-31 15:00:00'`.) Behaviour in Postgres with `timestamp` columns is the same in effect because the date literal casts to midnight — UNVERIFIED in this session.

### Inferences
- Hidden mechanism: a closed end bound on a continuous quantity (time, price) either drops the tail (`BETWEEN ... '2026-01-31'` = midnight) or relies on a guess at precision (`23:59:59` misses `23:59:59.5`; `23:59:59.999` misses microseconds). Only `< next_start` is precision-free. Adjacent closed ranges double-count the boundary instant; adjacent half-open ranges tile with no gap and no overlap. Empty range is `start == end`.
- Checks: an order at `2026-01-31T15:00` appears in the January report; an order at `2026-02-01T00:00:00` appears in February and not January; sum of monthly reports for a year equals the yearly total; a booking ending 10:00 and one starting 10:00 do not conflict (`a.start < b.end && b.start < a.end`).
- Plain-words test: "include the whole last day" usually produces `<= 23:59:59`, which still fails on sub-second timestamps. The term produces `< next day`.
- Easily confused: fencepost / off-by-one error (the generic symptom; half-open intervals are the convention that prevents it — fold fencepost in as an alias or Card, not a separate entry); `range(a, b)` in Python and `slice(a, b)` in JS already use this convention, which is why mixing them with SQL `BETWEEN` breaks.
- In other fields: Python `range`, C++ iterators `[begin, end)`, music bars, calendar "end time" in iCalendar (DTEND is non-inclusive — UNVERIFIED, open RFC 5545).
- Discipline: software-engineering (or logic? Dijkstra is CS). Lever: `property`/`convention`.

### Gaps
- No study counts BETWEEN-on-timestamps bugs in LLM code; rule-1 evidence is first-principles. A quick probe of a model ("SQL for total sales in January 2026") would strengthen it.

## 4. Grapheme cluster (字素簇) — STRONG

### Takeaway
AI truncates, counts and reverses strings with `.length`/`.slice()`/`[:n]`, which count UTF-16 code units or code points, not what a user sees as a character. Result: emoji cut in half into a "�", character limits that reject a 3-character name, a family emoji counted as 8.

### Cited Findings
- `Intl.Segmenter` "enables locale-sensitive text segmentation, enabling you to get meaningful items (graphemes, words or sentences) from a string"; splitting on spaces fails for Japanese, Chinese, Thai etc. — [MDN, Intl.Segmenter](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter) (MDN does not itself give an emoji length example)
- Verified locally (Node): `"👨‍👩‍👧".length` → 8; `[..."👨‍👩‍👧"].length` → 5; `Intl.Segmenter` with `granularity: "grapheme"` → 1.
- Verified locally: `"Café 👍🏽 ok".slice(0, 6)` → `"Café \ud83d"` (a lone surrogate, renders as �); `.substring(0, 7)` → `"Café 👍"` (skin-tone modifier dropped, changes the emoji).
- Verified locally (normalization sibling): `"é".length` → 1, `"é".length` → 2, `"é" === "é"` → false, `"é".normalize("NFC") === "é"` → true.

### Inferences
- Hidden mechanism: three different "lengths" (code units 8, code points 5, graphemes 1 for the family emoji). `.length` is code units in JS/Java/C#; Python `len` is code points; neither is graphemes. Skin tones, flags (two regional indicators) and ZWJ sequences are multi-codepoint graphemes.
- Checks: truncate to N for N = 1..len over `"👨‍👩‍👧 Zoë 🇨🇳"` → output never contains a lone surrogate (`/[\uD800-\uDFFF]/` without pair) and never splits a grapheme; a 20-"character" username limit accepts 20 emoji; `"é"` (NFC) and `"é"` (NFD) usernames collide on uniqueness check after NFC normalization.
- Plain-words test: "don't break emoji when truncating" might get `Array.from(str)` (code points), which still splits ZWJ families and flags. The term points to `Intl.Segmenter` / UAX #29.
- Etymology: "extended grapheme cluster" is defined in Unicode Standard Annex #29, Text Segmentation — UNVERIFIED in this session; open https://www.unicode.org/reports/tr29/ before drafting.
- Easily confused: code point vs code unit vs grapheme; Unicode normalization (NFC/NFD) — fold as a Card, since its checks (equality, uniqueness) differ but share the root "a character is not one unit".
- Relevance for Chinese audience: CJK ideographs are single code units in the BMP so they mask the bug during local testing; emoji, rare characters in the CJK extension planes (e.g. 𠮷) are surrogate pairs — `"𠮷".length === 2` is UNVERIFIED here but follows from UTF-16 (astral plane).
- Discipline: software-engineering (or web). Lever: `unit`/`property`.

### Gaps
- No LLM-specific study of string-truncation bugs found. UAX #29 not opened.

## 5. Minor units (最小货币单位) — STRONG

### Takeaway
AI money code uses floats (`0.1 + 0.2`), `toFixed(2)` for rounding, assumes every currency has 2 decimals, and splits amounts so cents vanish. "Minor units" names the representation (integer count of the currency's smallest unit) and drags in the non-obvious cases: zero-decimal currencies, special-case currencies, and allocation.

### Cited Findings
- Stripe: "All API requests expect `amount` values in the currency's minor unit ... enter 1099 to charge 10.99 USD ... Enter 10 to charge 10 JPY (or any other zero-decimal currency)"; for zero-decimal currencies "to charge 500 JPY, provide an amount value of 500." — [Stripe Docs, Supported currencies](https://docs.stripe.com/currencies)
- Stripe special cases: ISK and UGX "transitioned to a zero-decimal currency, but backward compatibility requires you to represent it as a two-decimal value, where the decimal amount is always 00"; HUF and TWD are treated as zero-decimal for payouts, so payout amounts must be "evenly divisible by 100". — [Stripe Docs, Supported currencies](https://docs.stripe.com/currencies)
- Stripe maximums: card `amount` supports up to "12 digits for most card payments, for a maximum of 999,999,999,999 in minor units"; 8 digits for most non-card currencies. — [Stripe Docs](https://docs.stripe.com/currencies)
- Fowler: "Monetary calculations are often rounded to the smallest currency unit. When you do this it's easy to lose pennies (or your local equivalent) because of rounding errors." (The allocation algorithm itself is in PoEAA ch. 18, not on the page.) — [Martin Fowler, Money (PoEAA catalog)](https://martinfowler.com/eaaCatalog/money.html)
- Verified locally (Node): `0.1 + 0.2` → `0.30000000000000004`; `(1.005).toFixed(2)` → `"1.00"`; `Math.round(1.005 * 100) / 100` → `1`; `Number.MAX_SAFE_INTEGER` → `9007199254740991`.
- Verified locally (Python): `round(2.5)` → 2, `round(0.5)` → 0, `round(1.5)` → 2 (round-half-to-even, "banker's rounding"); `Decimal('1.005').quantize(Decimal('0.01'))` → `1.00` (default context also rounds half-even).

### Inferences
- Hidden mechanism: (a) minor-unit exponent differs per currency (JPY 0, USD 2, three-decimal currencies such as KWD/BHD 3 — the three-decimal list is UNVERIFIED here; the fetched Stripe page did not list them; open ISO 4217 table); (b) `1.005` cannot be represented exactly in binary, so round-half-up on floats rounds down; (c) default rounding in Python `round` and `Decimal` is half-even, so an invoice rounding rule must be explicit; (d) splitting 100.00 three ways with per-share rounding gives 99.99 — allocate the remainder (largest remainder method) so shares sum exactly.
- Checks: charge ¥500 → API `amount` = 500 (not 50000); $10.99 → 1099; split 10000 minor units into 3 → [3334, 3333, 3333], sum 10000; line items 0.1 + 0.2 shown as 0.30 and stored as 30; property test: for random carts, sum(line totals) == invoice total exactly.
- Plain-words test: "don't use floats for money" often gets `Decimal` but still assumes 2 decimals everywhere and rounds each share independently. The term (and its Stripe-style API convention) beats it on JPY and allocation.
- Easily confused: banker's rounding (a rounding mode; fold in as a Card/mistake), fixed-point decimal, "integer cents" (US-centric alias).
- Headword risk: "minor unit" is ISO 4217 vocabulary (the standard has a "minor unit" column) — UNVERIFIED in this session; open the ISO 4217 Wikipedia page or SIX Group list. Alternative headword "Money pattern" (Fowler) is a design pattern name, weaker as an acceptance criterion.
- Rule 1 caution: frontier models often already say "don't use floats for money". The leverage is in zero-decimal currencies and allocation; the entry should lead with those, not with 0.1 + 0.2.

### Gaps
- ISO 4217 minor-unit column and the three-decimal currency list not opened.
- No study measuring float-money in LLM code.

## 6. Jitter / exponential backoff with jitter (退避抖动) — STRONG

### Takeaway
AI retry loops use a fixed sleep or plain exponential backoff; when many clients fail together they retry together, in synchronized waves (thundering herd). Adding randomness ("full jitter") is the counter-intuitive fix and has published simulation numbers from AWS.

### Cited Findings
- "Capped exponential backoff means that clients multiply their backoff by a constant after each attempt, up to some maximum value." With backoff alone "there are still clusters of calls. Instead of reducing the number of clients competing in every round, we've just introduced times when no client is competing." — [Marc Brooker, "Exponential Backoff and Jitter", AWS Architecture Blog, 4 Mar 2015](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/)
- Simulation: network delay "with a mean of 10ms and variance of 4ms"; with N contending clients "the total amount of work done by the system increases with N²"; "In the case with 100 contending clients, we've reduced our call count by more than half" by adding jitter. — [AWS blog](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/)
- Comparison: "the number of calls is approximately the same for 'Full' and 'Equal' jitter, and higher for 'Decorrelated'"; "The no-jitter exponential backoff approach is the clear loser"; "'Equal Jitter' is the loser" among jittered approaches; "The 'Full Jitter' approach uses less work, but slightly more time"; "it should be considered a standard approach for remote clients." 2023 update: "Most AWS SDKs now support exponential backoff and jitter as part of their retry behavior." — [AWS blog](https://aws.amazon.com/blogs/architecture/exponential-backoff-and-jitter/)
- The exact formulas (Full Jitter: `sleep = random_between(0, min(cap, base * 2 ** attempt))`) appear as images on that page and were NOT captured in my text extraction — UNVERIFIED wording; confirm visually or via the Amazon Builders' Library article "Timeouts, retries, and backoff with jitter".
- Stripe itself retries webhook deliveries "for up to three days with an exponential back off in live mode." — [Stripe Docs, Webhooks](https://docs.stripe.com/webhooks)

### Inferences
- Hidden mechanism: randomness reduces load; backoff without jitter preserves the synchronization that caused the overload. Also: total work is O(N²) under contention regardless — jitter reduces the constant, not the order (quoted).
- Checks: unit test with a seeded RNG: 1,000 simulated clients failing at t=0 → no 100 ms bucket of retries holds more than X% (define X, e.g. ≤ 5%); delay for attempt k is in `[0, min(cap, base·2^k)]`; retries stop after max attempts; only retryable errors (429, 503, timeouts) are retried, never 400/401; `Retry-After` honoured when present. Combining with #1: a retried POST must carry the same idempotency key.
- Plain-words test: "add retries" yields `for i in range(3): try ... sleep(1)`. "Use exponential backoff" yields synchronized doubling. Only "full jitter" yields the random spread.
- Wrong-audience check: passes — people constantly ask AI to write retry wrappers around LLM/HTTP APIs with rate limits.
- Headword: "jitter" alone is ambiguous (network jitter = latency variance). Suggest headword `exponential backoff with jitter` or `full jitter`, alias `thundering herd` as the problem name. Chinese: 带抖动的指数退避.
- Easily confused: debounce (existing entry; delays user input events, not retries), rate limiting, circuit breaker.

### Gaps
- No evidence found specifically measuring how often LLM retry code omits jitter (first-principles + common observation only).
- Formula text not captured (images).

## 7. Keyset pagination (键集分页) — STRONG (with caveat)

### Takeaway
AI implements every list with `LIMIT x OFFSET y`. When rows are inserted between page fetches, items are duplicated or skipped, and deep pages get slow. Keyset (seek) pagination continues from the last seen sort key.

### Cited Findings
- "the database must still fetch these rows from the disk and bring them in order before it can send the following ones"; "big offsets impose a lot of work on the database"; "you'll get duplicates in case there were new rows inserted between fetching two pages"; "The idea to use the number of rows seen to skip over them later is simply wrong." — [Markus Winand, Use The Index, Luke: "We need tool support for keyset pagination" (2014, updated 2023)](https://use-the-index-luke.com/no-offset)
- The seek method "solves the problem of drifting results ... and is even faster than offset"; example `WHERE ... AND id < ?last_seen_id ORDER BY id DESC FETCH FIRST 10 ROWS ONLY`. — [use-the-index-luke.com/no-offset](https://use-the-index-luke.com/no-offset)

### Inferences
- Hidden mechanism: (a) OFFSET counts rows, not identity, so any insert/delete above the cursor shifts the page; (b) the sort key must be unique — sorting by `created_at` alone gives nondeterministic order among ties even with OFFSET, so keyset needs a tiebreaker `(created_at, id)` row comparison (row-value syntax not shown on the fetched page; Postgres supports `(a, b) < (x, y)` — UNVERIFIED here).
- Checks: load page 1 (20 items), insert 3 newer rows, load page 2 → no item appears twice and none is missing; delete 1 row on page 1 then load page 2 → no item skipped; 50 rows with identical `created_at` paginate to exactly 50 distinct ids; query plan for page 500 uses an index seek (EXPLAIN shows no large row discard).
- Plain-words test caveat: "the feed shows duplicates when I scroll" might get a client-side dedupe by id (masking duplicates but not fixing skips). The term fixes both and the performance. Passes, but the entry must lead with the skip case, since dedupe cannot recover a skipped item.
- Easily confused: cursor pagination (an API-level opaque token that usually encodes a keyset; alias), offset pagination, "infinite scroll" (UI pattern).
- Where the name comes from: Winand popularised "seek method"/"keyset pagination"; "#NoOffset" campaign on the same page.

### Gaps
- No LLM-specific evidence opened; rule 1 rests on the observation that ORM docs' first example is `.offset()`/`.skip()`.

## 8. Broken object level authorization / IDOR (对象级越权) — STRONG (caveat)

### Takeaway
AI-generated CRUD routes check that a user is logged in, then load `/orders/:id` by id without checking that the order belongs to that user. Any logged-in user can read or edit anyone's record by changing the number.

### Cited Findings
- Ranked first: "API1:2023 Broken Object Level Authorization"; every endpoint that receives an object ID and acts on the object should check that the logged-in user may perform the action on that object. — [OWASP API Security Top 10 2023, API1](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization)
- Example: a revenue-chart endpoint per shop; "With a simple script to manipulate the names in the list, replacing `{shopName}` in the URL," an attacker reaches sales data from thousands of stores. — [OWASP API1:2023](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization)
- Prevention: check authorization in every function that uses client input to access a record; "Prefer the use of random and unpredictable values as GUIDs for records' IDs"; write tests for the authorization mechanism and don't deploy changes that break them. The page does not mention IDOR. — [OWASP API1:2023](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization)
- General AI-security failure rate (not BOLA-specific): ~45% of AI-generated samples had OWASP Top 10 flaws. — [Veracode](https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/)

### Inferences
- Hidden mechanism: authentication middleware is global and visible, so it looks done; object-level authorization must be repeated in every query (`WHERE id = $1 AND owner_id = $current_user`). Random UUIDs reduce guessability but are not authorization (OWASP lists them as an additional measure, not the fix).
- Checks: two seeded users A and B; for every route with an `:id` param, A requesting B's object → 404 (or 403) for GET/PUT/PATCH/DELETE; automated: enumerate routes from the router and generate these tests; list endpoints never return another tenant's rows.
- Plain-words test: "make sure users can only see their own orders" may actually work for the one route named; the term's leverage is the rule "every function that takes a client-supplied ID", applied to all routes including nested ones (`/orders/:id/invoice`). Moderate pass of rule 4.
- Headword: OWASP's current name is BOLA; "IDOR" (Insecure Direct Object Reference) is the older OWASP Top 10 name (2007/2010 A4 — UNVERIFIED) and more widely recognised by developers. Suggest headword `IDOR` with alias BOLA, or vice versa; practitioners use both.
- Rule 3/wrong audience: passes (every SaaS). Discipline: security.

### Gaps
- No study found measuring BOLA specifically in LLM-generated CRUD code. Origin year of IDOR not verified.

## 9. Three-valued logic, SQL NULL (三值逻辑) — MAYBE

### Takeaway
AI SQL filters like `WHERE status != 'cancelled'` silently drop rows where status is NULL, and `NOT IN (subquery)` returns nothing if the subquery contains a NULL. Strong mechanism and concrete checks; needs a primary source opened before drafting.

### Cited Findings
- Verified locally (SQLite): table with statuses `'paid'`, `NULL`, `'cancelled'`: `WHERE status != 'cancelled'` → only the `paid` row (the NULL row is dropped); `WHERE status IS NOT 'cancelled'` → paid and NULL rows; `WHERE id NOT IN (SELECT NULL UNION SELECT 3)` → empty result.
- No documentation source opened in this session (Postgres "Comparison Functions and Operators" / `IS DISTINCT FROM` docs are the obvious citation — UNVERIFIED).

### Inferences
- Strong sibling of the existing vacuously-true entry (both are logic surprises in "all/none" checks); file under data-ai or logic. Check: seed one NULL in every filtered column and assert counts. Plain-words "include rows with no status" works only if the user already knows NULL is the cause — the term passes rule 4.
- MAYBE only because sources weren't opened and rule-1 evidence for LLMs is absent.

### Gaps
- Open Postgres docs on NULL comparison and `NOT IN` before drafting.

## 10. N+1 query (N+1 查询) — MAYBE

### Takeaway
Well-known term; AI ORM code often loops and lazy-loads relations, turning one page into 1 + N queries. Checkable by query counting. Rated MAYBE because evidence is anecdotal, it is a performance (not correctness) defect, and frontier models increasingly know the term already.

### Cited Findings
- A search turned up no study measuring N+1 frequency in LLM code; academic N+1 work is pre-LLM (e.g. a Sequelize static-analysis study reporting 44 N+1 pairs) and an LLM-inefficiency taxonomy (arXiv 2503.06327) that I did not open. — [arXiv 2503.06327](https://arxiv.org/html/2503.06327v2) (not opened; from search summary only)

### Inferences
- Check: render a list of 50 orders with customer names → ≤ 2 (or 3) SQL queries, asserted with a query counter (e.g. Django `assertNumQueries`, Rails Bullet). Hidden mechanism: lazy-loading property access hides the query. Passes rule 2, 4, 5; rule 1 evidence weak.

### Gaps
- No verified evidence of frequency in AI code.

## 11. Monotonic clock (单调时钟) — MAYBE

### Takeaway
AI measures elapsed time and timeouts with wall-clock time (`Date.now()`, `time.time()`), which jumps when NTP or a user resets the clock. Real mechanism and a clean fault-injection check, but the failure is rare in the apps people ask AI to build.

### Cited Findings
- `time.monotonic()`: "a clock that cannot go backwards. The clock is not affected by system clock updates. The reference point of the returned value is undefined, so that only the difference between the results of two calls is valid." `time.time()`: "can return a lower value than a previous call if the system clock has been set back between the two calls." — [Python docs, time](https://docs.python.org/3/library/time.html)
- "The system clock will never be set to a time that is in the distant past or the far future" is listed as falsehood #19. — [Noah Sussman, "Falsehoods programmers believe about time" (2012)](https://infiniteundo.com/post/25326999628/falsehoods-programmers-believe-about-time)

### Inferences
- Check: run a 30 s timeout, set the clock back 1 h after 5 s (fake clock in tests) → timeout still fires at 30 s; durations never negative. Equivalent in JS: `performance.now()`.
- Verdict MAYBE: wrong-audience risk; could be a Card in a broader time entry.

### Gaps
- No evidence of AI-specific frequency.

## 12. Wall time vs instant / "floating time" (挂钟时间与时刻) — MAYBE (naming)

### Takeaway
"Store everything in UTC" (AI's default advice) is wrong for future local events and recurring schedules: a daily 9:00 reminder stored as a UTC instant fires at 10:00 local after a DST change, and a future event shifts if the country changes its time-zone rules. The defect and check are excellent; the problem is the headword.

### Cited Findings
- Jon Skeet: "The general advice of 'just convert all local date/time data to UTC and store that' is overly broad in my view." He recommends storing local time + time-zone ID as the source data and treating UTC as derived and recomputable, optionally recording the tz rules version; example: a 9am Amsterdam conference on 10 July 2022 stored as 07:00Z would start an hour off if the Netherlands fixed its offset at UTC+1. — [Jon Skeet, "Storing UTC is not a silver bullet" (2019-03-27)](https://codeblog.jonskeet.uk/2019/03/27/storing-utc-is-not-a-silver-bullet/)
- "There are always 24 hours in a day" is falsehood #1; time-zone items 8–10 ("The machine that a program runs on will always be in the GMT time zone" etc.). — [Sussman, Falsehoods programmers believe about time](https://infiniteundo.com/post/25326999628/falsehoods-programmers-believe-about-time)
- Verified locally (Python zoneinfo): 09:00 Europe/Berlin = 08:00Z on 2026-03-28 and 07:00Z on 2026-03-29 and 2026-03-30 (EU DST start). So a reminder stored as "08:00Z daily" fires at 10:00 local from 29 March.

### Inferences
- Check: schedule "every day 09:00 Europe/Berlin"; simulate 2026-03-28 to 2026-03-30 → fires at 09:00 local each day (08:00Z, 07:00Z, 07:00Z); a 23-hour day (29 Mar) has 23 hourly buckets in the daily report.
- Headword options: "floating time" (iCalendar term for a time without zone — RFC 5545, UNVERIFIED), "wall-clock time" (also used for the non-monotonic clock in #11, confusing), "civil time", "LocalDateTime vs Instant" (java.time / Noda Time vocabulary). None is as crisp as "coyote time". Recommend: draft only if a clear practitioner name is chosen; otherwise fold the DST check into a broader time entry with #11 as a Card. Plain-words test is strong: "store dates in UTC" is exactly what produces the bug.

### Gaps
- RFC 5545 "floating" definition not opened.

## Rejected or folded candidates

### Takeaway
These either fail an admission rule or are better kept as checks inside a stronger entry.

### Cited Findings
- At-least-once delivery: Stripe says endpoints "might occasionally receive the same event more than once" and to track event IDs — [Stripe Docs, Webhooks](https://docs.stripe.com/webhooks). FOLD into #1 as the consumer-side Card (same check: deliver twice, act once).
- Banker's rounding: Python `round(2.5)` → 2 verified locally. FOLD into #5 as a common mistake (it is a rounding mode, not a defect name).
- Fencepost error: FOLD into #3 (generic symptom; half-open interval is the practitioner convention that prevents it; Dijkstra EWD 831 above).
- Thundering herd: FOLD into #6 as the problem name.
- Unicode normalization: FOLD into #4 (verified `"é" !== "é"`).

### Inferences
- Poison message: REJECT for now — wrong audience (queue consumers are rarer than webhook handlers); its check (one bad message must not block the queue; move to DLQ after N attempts) could be a mistake inside #1.
- Timeout budget / deadline propagation: REJECT — wrong audience (multi-hop microservices).
- Postel's law: REJECT — a maxim, not a term, and contested as advice.
- Unstable sort: REJECT — most mainstream runtimes now use stable sorts (JS `Array.prototype.sort` stable since ES2019 — UNVERIFIED), so AI rarely hits it; Node output in this session did not test stability.
- Soft-delete leak: REJECT — checklist item ("filter deleted_at IS NULL everywhere"); could be a Card under BOLA/IDOR.
- Mass assignment: MAYBE/REJECT — real (OWASP API3:2023 "Broken Object Property Level Authorization" merges it — UNVERIFIED), but plain-words "only allow these fields to be updated" gets the same result (fails rule 4).
- ReDoS / catastrophic backtracking: MAYBE/REJECT — good mechanism, measurable (match time on a 30-char adversarial input), but less common in AI-built apps than the above; revisit later.
- Integer overflow in money: REJECT as a separate entry — JS `Number.MAX_SAFE_INTEGER` = 9007199254740991 (verified locally) is far above Stripe's 12-digit max (999,999,999,999); keep as a sentence in #5.
- Linearizability, deadlock: already covered by read-your-writes and deadlock-freedom.

### Gaps
- Claims marked UNVERIFIED above (ES2019 sort stability, OWASP API3 merge, IDOR origin year, ISO 4217 minor-unit list, UAX #29, RFC 5545, Kleppmann/Berenson lost-update definition, Goetz check-then-act) need their sources opened before any of them enters an entry.
