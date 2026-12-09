# Writing, editing, linguistics, rhetoric and translation: candidate terms for AI text failures

Scope: candidate glossary entries for text that AI writes badly (articles, emails, docs, UI microcopy, translations, Chinese writing), tested against the five-question admission test in AGENTS.md. Existing entries metadiscourse (hedges, boosters, frame announcements) and happy-talk (UI and slide filler) are already taken, so candidates that only restate them are rejected or folded in.

Summary of verdicts (detail below):

| Candidate | Suggested Chinese name | Verdict |
|---|---|---|
| Nominalization (zombie nouns, smothered verbs) | 名词化（僵尸名词） | STRONG |
| Translationese (Europeanized Chinese) | 翻译腔（欧化中文） | STRONG, especially for the Chinese site |
| Elegant variation (in docs and UI: term consistency) | 刻意换词（优雅变体） | STRONG for docs and UI copy; weaker for prose |
| Present participial clause ("-ing tail", Wikipedia's "superficial analysis") | 分词尾巴（现在分词附加语） | MAYBE, leaning strong |
| Tricolon (rule of three) / 排比 | 三联句（排比滥用） | MAYBE |
| Given-new contract (old before new) | 已知—新信息契约（旧信息在前） | MAYBE (mechanism strong, AI evidence thin) |
| BLUF / inverted pyramid | 结论先行（倒金字塔） | MAYBE, weak (rule 4 risk) |
| Front-loading / first two words | 关键词前置 | REJECT as an entry: fold into information-scent |
| Peacock terms / puffery | 孔雀词 | REJECT: overlaps metadiscourse boosters; Wikipedia now calls it historical |
| Weasel words / vague attribution | 黄鼠狼词（含糊归因） | REJECT as entry: fold into metadiscourse |
| Negative parallelism ("not X but Y") | 否定式排比 | REJECT: trend word |
| Readability formulas, lexical density, type-token ratio | 可读性公式 | REJECT: not quality measures |
| Sycophancy, mixed metaphor, register mismatch | — | REJECT: not text checks, or no pass/fail |

## What do AI texts actually get wrong? Evidence from community guides and corpus studies

### Takeaway
The best evidence is not the "AI slop" word lists but corpus linguistics. Reinhart et al. compared six LLMs with matched human continuations and found grammatical differences: more nominalizations, many more present participial clauses, and less agentless passive. Wikipedia's editor guide supplies the community view and also shows which tells are fading, so the site should not build entries on them.

### Cited Findings
- Reinhart et al., "Do LLMs write like humans? Variation in grammatical and rhetorical styles": instruction-tuned models "use nominalizations at 1.5 to 2 times the rate of humans". In the Results, GPT-4o uses them "2.1 times as often" as humans — [arXiv 2410.16107v2](https://arxiv.org/html/2410.16107v2)
- Same paper: instruction-tuned models use present participial clauses "at 2 to 5 times the rate of human text"; GPT-4o "at 5.3 times the rate of humans" — [arXiv 2410.16107v2](https://arxiv.org/html/2410.16107v2)
- Same paper: "GPT-4o uses the agentless passive voice at roughly half the rate as human texts". GPT-4o also uses "that" clauses as subject 2.6× and phrasal coordination 1.9× as often as humans — [arXiv 2410.16107v2](https://arxiv.org/html/2410.16107v2)
- Method: the HAP-E corpus has 12,000 human texts in six genres (academic, news, fiction, spoken, blogs, TV/movie scripts), each split into ~500-word chunks. Six LLMs (GPT-4o, GPT-4o Mini, four Llama 3 variants) continued the first chunk, and the output was compared with the human second chunk using Biber's feature set. 8,290 texts remained after filtering. The authors are Alex Reinhart, Ben Markey, Michael Laudenbach, Kachatad Pantusen, Ronald Yurko, Gordon Weinberg and David West Brown (Carnegie Mellon). The arXiv v2 (Aug 2025) uses a PNAS template, but I could not confirm the PNAS volume — [arXiv 2410.16107v2](https://arxiv.org/html/2410.16107v2); [CMU news](https://www.cmu.edu/news/stories/archives/2025/february/is-it-human-or-is-it-ai)
- A 2026 register-aware replication reportedly found that all models use present participle clauses and nominalizations more than humans, except Qwen on WritingPrompts (seen only in a search snippet; not opened) — [arXiv 2605.23651](https://arxiv.org/pdf/2605.23651)
- Wikipedia "Signs of AI writing" lists the following. "Superficial analyses", with words to watch "highlighting/underscoring", "contributing to", "align/resonate with". "Undue emphasis on significance, legacy" ("stands/serves as", "is a testament"). "Vague attributions" ("Experts argue", flagged as outdated). "Avoidance of basic copulatives" ("serves as", "boasts", flagged as outdated). "Negative parallelisms". "Rule of three". "Outline-like conclusions about challenges" — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- The same guide's "Rule of three" section says LLMs overuse forms like "adjective, adjective, adjective" or "short phrase, short phrase, and short phrase", and that the structure makes superficial analyses look more comprehensive — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- The guide moves several tells to "Historical indicators". Promotional language ("this blatant promotional tone became less common in AI output starting around 2024"), section summaries, em dashes (2022–Sept 2026) and "Lexical diversity/elegant variation" ("Older AI models may include a repetition penalty, meant to discourage it from reusing words too often") are all there — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Under "Ineffective indicators", perfect grammar, mixed registers, bland prose and fancy prose are listed as unreliable tells, and overused transitions ("Additionally", "Notably") are noted as common in human writing too — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- "Signs of human writing": humans use more simple "is/has" phrases, plainer synonyms ("wrote" rather than "authored"), and fewer wordy constructions ("in order to", "the fact that") — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- A cited study (geng2-29) reports an over 10% drop in "is"/"are" use in academic writing in 2023, as reported in the guide — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

### Inferences
- For an entry, a grammatical feature with a corpus multiplier is better evidence than a word list. Nominalization and the participial clause both have measured multipliers.
- Fading tells (puffery, em dashes, elegant variation in prose, vague attribution) are risky as headwords, because rule 1 ("AI really gets it wrong") may stop holding. Entries should lean on mechanisms that come from instruction tuning (Reinhart attributes the noun-heavy style to it) rather than on one model generation's quirks.
- The passive-voice finding is itself a "hidden mechanism". The folk fix ("avoid passive voice") targets the wrong feature. AI already under-uses the agentless passive. It hides the actor through nominalization instead.

### Gaps
- No PNAS volume or page confirmed for Reinhart et al. (only arXiv v2 with a PNAS template). The CMU press release suggests 2025 publication.
- The 2026 replication (arXiv 2605.23651) was seen only as a search snippet.

## Candidate 1: Nominalization (zombie nouns, smothered verbs) — STRONG

### Takeaway
AI text turns actions into nouns ("the implementation of", "provides an overview of", 进行优化) 1.5–2× as often as people do. The hidden mechanism is that the noun deletes the actor and the tense, so the sentence stops saying who does what. The usual fix ("use active voice") misses it, because GPT-4o already uses half the human rate of agentless passive.

### Cited Findings
- Nominalizations at 1.5–2× the human rate in instruction-tuned LLMs; GPT-4o 2.1× — [Reinhart et al., arXiv 2410.16107v2](https://arxiv.org/html/2410.16107v2)
- Agentless passive at roughly half the human rate in GPT-4o, so the actor goes missing through some other route — [Reinhart et al.](https://arxiv.org/html/2410.16107v2)
- Reinhart et al. link instruction tuning to a "particular informationally dense, noun-heavy style" (as reported in the search summary of the CMU coverage and preprint) — [CMU news](https://www.cmu.edu/news/stories/archives/2025/february/is-it-human-or-is-it-ai)
- Wikipedia's guide lists "avoidance of basic copulatives" ("serves as", "boasts", "features", "offers"). This is the same habit of swapping a simple verb for a weightier construction — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

### Inferences
- Check that an AI can run. (a) For each sentence, find the grammatical subject and main verb. Pass if the subject is the actor (a person, system or component) and the verb is the action. Fail on "the X-tion of Y" subjects followed by weak verbs (is, occurs, provides, enables). (b) Count suffix nominalizations (-tion, -ment, -ance/-ence, -ity, -ness, -al) per 100 words, compare with the human-edited baseline of the same document, and flag any light-verb plus noun pair ("make a decision", "perform an analysis", "provide support"). In Chinese, flag 形式动词 + verbal noun: 进行/作出/加以/给予 + V (进行讨论 → 讨论; 作出决定 → 决定).
- Plain-words request it beats: "write more simply / less wordy". That request shortens text but keeps the noun skeleton, or it triggers the wrong fix (passive voice). Naming nominalization and the actor-as-subject rule gives a pass/fail per sentence.
- Easily confused: passive voice (different feature; AI under-uses it), jargon (word choice, not grammar), metadiscourse (talk about the text, not the content).
- Where the name comes from: "nominalization" is standard grammar terminology. "Zombie nouns" is Helen Sword's popular label (NYT Opinionator, 2012; I could not open the page). Joseph M. Williams' Style is the main editing source ("characters as subjects, actions as verbs" is his principle, cited from memory and NOT verified here).
- Discipline: linguistics (grammar) or Media & arts › Writing. Williams and Sword are writing and editing sources, so Writing is the better fit.
- Good room for "In other fields": in legal drafting, smothered verbs; in Chinese, 形式动词 (进行/加以). The Chinese angle gives a natural Chinese entry.

### Gaps
- No published absolute threshold (e.g. "≤ N nominalizations per 100 words"). Helen Sword's Writer's Diet test gives per-category thresholds, but I did not open it, so it is unverified. The entry should use a relative check (actor-as-subject per sentence; before/after count) unless a threshold source is opened.
- The Sword NYT article could not be fetched (archive.nytimes.com blocked).
- No published study on nominalization rates in LLM Chinese output was found.

## Candidate 2: Translationese / Europeanized Chinese (翻译腔 / 欧化中文) — STRONG (Chinese-specific)

### Takeaway
LLM Chinese, whether translated or written from scratch, carries English syntax. The tells are chains of 的 (余光中's 的的不休), non-adversative 被 (金圣华's 被被不绝), 当…的时候 for "when", explicit pronouns where Chinese drops them, and literal collocations (遭受夜盲症). Measured translationese rates are high: 45% of LLM English→Chinese document translations in one study.

### Cited Findings
- Li et al., "Lost in Literalism: How Supervised Training Shapes Translationese in LLMs" (Westlake Univ. et al., arXiv 2503.04369, March 2025): "an average of 45.0% and 51.1% of document-level translations displaying translationese for English-Chinese and German-English" — [arXiv 2503.04369](https://arxiv.org/html/2503.04369v1)
- Same paper, definition: "translated texts display linguistic characteristics that diverge from the typical patterns of the target language". It attributes the cause to supervised fine-tuning, finding that over 34% of sampled training instances showed translationese patterns — [arXiv 2503.04369](https://arxiv.org/html/2503.04369v1)
- Examples from the same paper: "猫将遭受夜盲症" (literal "suffer") → "猫会患上夜盲症"; "展示了显著的改进" for "demonstrated remarkable improvements"; "信用风险管理尤为核心" — [arXiv 2503.04369](https://arxiv.org/html/2503.04369v1)
- Search summary (not opened): Mistral-7B had the highest English-Chinese translationese rate at 76% — [arXiv 2503.04369](https://arxiv.org/html/2503.04369) (unverified; seen only in a search summary)
- Guo et al., "Do Large Language Models Have an English 'Accent'?" (arXiv 2410.15956, 2024): "LLMs often generate unnatural outputs in non-English languages". The paper finds Chinese has the largest lexical gap; Chinese lexical divergence is human 25.91 vs. Llama-3.1 33.29 and Qwen1.5 41.00, and syntactic divergence is human 2.93 vs. Llama-3.1 10.32 and Qwen1.5 23.33. It identifies English-like patterns such as (PRON, AUX, VERB) passive and auxiliary constructions in Chinese output — [arXiv 2410.15956](https://arxiv.org/html/2410.15956v1)
- Kong and Macken (MT Summit 2025), per a search snippet: machine translationese in English→Chinese news shows shorter sentences and more adversative conjunctions, with no significant difference between Chinese-developed and foreign LLMs (not opened) — [arXiv 2506.22050](https://arxiv.org/html/2506.22050v1)
- 余光中 coined "的的不休" in his keynote "论的的不休" at the 1996 CUHK translation conference: writers who don't know concision "很容易陷入'的的不休'" — [金圣华, 谭译 via Sohu/英语世界, 2018](https://www.sohu.com/a/227434716_256852)
- 金圣华's rewrites: "她不得不正视有关她的家族的几个尴尬的事实" (three 的) → "她不得不正视有关她家的几桩尴尬事"; "有很多的餐馆可以成为厌烦购物的人的去处" → "厌烦购物的人有很多餐馆可去"; "一个大的荔枝的核" is ambiguous. On 被: "最近她被委任去委员会工作" → "她最近获委任为委员会成员"; "他无法掩饰他被打扰的愠怒脸色" → "他因受扰而难掩怒色" (also flags the repeated 他). Chinese has other passive markers (遇, 见, 蒙, 承, 获) and uses the passive far less than English — [Sohu](https://www.sohu.com/a/227434716_256852)
- 思果 (蔡思果) is quoted: "'劣译体'中文，劣得已经比最劣的翻译还要不像中文" — [Sohu](https://www.sohu.com/a/227434716_256852)
- Secondary summaries (bilibili reposts, not verified against the original) attribute two more points to 余光中: replacing "当…的时候" ("当你把稿子写好了之后" → "你稿子一写好"), and English "and" pushing out 而/又/且 — [bilibili 余光中: 论中文之西化](https://www.bilibili.com/opus/426945102418980826)

### Inferences
- Checks an AI can run on Chinese output: (1) noun phrases with ≥3 的 in one modifier chain → 0; (2) 被 used for non-adverse events (被委任, 被认为, 被发布) → rewrite with 获/由/active voice or topic-comment; (3) 当…的时候/之后 for English "when" → 0; (4) a pronoun (他/她/它/我们) repeated as subject in consecutive clauses where it could be dropped (zero anaphora, 零形回指) → flag; (5) 进行/作出 + verbal noun → 0 (shared with candidate 1); (6) 一个 before a non-countable or generic noun → flag; (7) the back-translation test: if a sentence can be put back into English word for word in the same order, review it. No published numeric thresholds were found, so these are 0-count or flag rules.
- Plain-words request it beats: "写得自然一点 / 别像翻译的". Models then swap words but keep the English skeleton (的-chains, 被, pronouns). Naming the sub-patterns makes each one countable.
- Headword choice: in English, "translationese" (translation studies; Gellerstam 1986 is the standard attribution, from memory and NOT verified). In Chinese, 翻译腔 is the everyday name and 欧化（中文/句法） the scholarly one. The rules require the practitioner name, so 翻译腔/欧化 qualifies because it long predates LLMs (余光中 1987/1996, 思果).
- Discipline: linguistics (translation studies). The site has no Translation discipline yet, so use linguistics › general.
- In other fields: "calque" (word-for-word borrowing) is a near-sibling; "English accent" in LLM multilingual output (Guo et al.).
- The entry probably needs to be written Chinese-first in spirit even though AGENTS.md says English file first. The English page can frame it as "translationese, and its Chinese form, Europeanized Chinese".

### Gaps
- No numeric threshold for 的 density or 被 frequency from a published source. I found no study counting 被 rates in LLM Chinese specifically.
- I could not open 余光中's original essays (《论的的不休》, 《怎样改进英式中文》1987); only secondary reprints.
- The Kong & Macken and Mistral 76% figures were not opened (search snippets only).

## Candidate 3: Elegant variation (one term per concept) — STRONG for docs and UI, weaker for prose

### Takeaway
Elegant variation (Fowler, 1906) is swapping synonyms to avoid repetition. In prose it is a style fault. In docs, UI copy and specs it is a correctness bug, because readers assume a new word means a new thing ("workspace / project / space"). Wikipedia names a sampling mechanism behind the AI version, the repetition penalty, but also files the tell as historical for encyclopedic prose.

### Cited Findings
- Definition: "the use of synonyms to avoid repetition or add variety". H. W. and F. G. Fowler introduced the term in The King's English (1906). Fowler's 1926 Modern English Usage says "there are few literary faults so prevalent". Fowler's Times example calls one person "The Emperor", "His Majesty", "the Monarch", and readers end up "wondering what the King will be called next time" — [Wikipedia: Elegant variation](https://en.wikipedia.org/wiki/Elegant_variation)
- Other names: Guardian sub-editors' "povs" ("popular orange vegetables"), Bryan Garner's "inelegant variation", the "Burly Detective" Syndrome (Turkey City Lexicon) — [Wikipedia: Elegant variation](https://en.wikipedia.org/wiki/Elegant_variation)
- AI mechanism: "Older AI models may include a repetition penalty, meant to discourage it from reusing words too often." Listed under Historical indicators "Lexical diversity/elegant variation"; the guide notes non-native writers taught to avoid repetition (e.g. Italian schooling) do it too — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- Google Technical Writing One: "If you change the name of a variable midway through a method, your code won't compile. Similarly, if you rename a term in the middle of a document, your ideas won't compile (in your users' heads)." "apply the same unambiguous word or term consistently throughout your document." Its example is "Protocol Buffers" later called "protobufs"; the fix is to introduce the short name once in parentheses — [Google Technical Writing: Words](https://developers.google.com/tech-writing/one/words)
- The same page says to "Only use a pronoun after you've introduced the noun". Its ambiguous-"It" example is "Python is interpreted, while C++ is compiled. It has an almost cult-like following." — [Google Technical Writing: Words](https://developers.google.com/tech-writing/one/words)
- Plain Language (US government) guidance, per search summary: using a different term "may cause the reader to wonder if you're referring to the same group" ("senior citizens" vs "the elderly"). The page redirected to digital.gov and was not opened — [PlainLanguage.gov (archived)](https://webarchive.library.unt.edu/eot2008/20080916060226/http:/plainlanguage.gov/howto/guidelines/bigdoc/writeTermUse.cfm) (not opened)

### Inferences
- Check an AI can run: extract every noun phrase that names a product object, role, setting or action. Cluster them by referent. Pass if each referent has exactly 1 name (plus at most one abbreviation introduced once with the full form). In UI, the button label, the confirmation dialog, the toast and the docs use the identical string ("Delete project" → "Project deleted", not "Workspace removed"). This is fully countable: number of referents with more than 1 name = 0.
- Hidden mechanism: (1) readers apply the inference "different word, different thing", so variation creates phantom objects; (2) the AI cause is sampling or training pressure toward lexical diversity, so the model breaks consistency even when it "knows" the term; (3) the human editor's instinct (schoolteachers' "don't repeat words") is wrong for technical text.
- Plain-words request it beats: "be consistent" is too vague (rule 4's "consistent" is a listed non-term). "Use one term per concept; list every concept and its single name" is what the term delivers. The glossary or term-inventory step is the non-obvious part.
- Rule 1 caveat: Wikipedia calls the prose tell historical, so the entry should centre on UI and docs (multi-turn or multi-file generation, where each screen or section is generated separately and names drift). That scenario is first-principles reasoning; I found no study measuring term drift in AI-generated UIs.
- Discipline: Media & arts › Writing (Fowler, usage). The technical-writing check could also sit under Design › interaction design, but ancestry is Fowler, so file under Writing.

### Gaps
- No study measuring terminology inconsistency in LLM-generated software UI or docs.
- The Plain Language and MIT/Avaya/MongoDB guide quotes came via search summary only; only the Google page was opened.

## Candidate 4: Present participial clause ("-ing tail", Wikipedia's "superficial analysis") — MAYBE, leaning strong

### Takeaway
The single largest measured grammatical gap is that GPT-4o uses present participial clauses at 5.3× the human rate. Wikipedia editors independently flagged the sentence-final form (", highlighting its importance", ", underscoring…", ", contributing to…") as "superficial analysis". The mechanism is that a participle clause has no subject and no tense of its own, so it can assert a causal or evaluative link without committing to it.

### Cited Findings
- Present participial clauses at 2–5× the human rate; GPT-4o 5.3× — [Reinhart et al.](https://arxiv.org/html/2410.16107v2)
- Wikipedia "Superficial analyses": "AI chatbots tend to insert superficial analysis of information"; words to watch "highlighting/underscoring", "contributing to", "valuable insights", "align/resonate with" — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

### Inferences
- Check: count sentence-final ", V-ing …" clauses. For each one, ask whether it states a fact with its own source or number, or only an evaluation or link ("highlighting the importance of"). Pass: 0 evaluative participle tails. Delete-the-tail test: no fact is lost.
- Plain-words request it beats: "don't add fluffy commentary". The model rephrases the commentary rather than removing the grammatical slot. Naming the construction lets a regex or parser catch it.
- Weakness: practitioners don't have a catchy standard name for the sentence-final -ing tail. Biber's "present participial clause" is a corpus-linguistics label, and "dangling participle" is a different error. It risks failing "so that's what it's called". It could be folded into candidate 1 as a sibling check ("noun-heavy style: nominalizations and participle tails"), or into metadiscourse.

### Gaps
- No editing-tradition source using a name for the evaluative -ing tail was found.

## Candidate 5: Tricolon (rule of three; Chinese 排比) — MAYBE

### Takeaway
LLMs overuse triads, and Wikipedia says the structure "makes superficial analyses look more comprehensive". The classical name is tricolon. The defect is a padded third item that carries no new information. Rule 3 (quality, not taste) is the risk, because tricolon is also a legitimate device.

### Cited Findings
- Wikipedia's guide says LLMs overuse the rule of three ("adjective, adjective, adjective", "short phrase, short phrase, and short phrase"), and the sign is stronger in edit summaries — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)

### Inferences
- Check: count triads per paragraph. For each triad, are the three items non-synonymous, and does each have its own supporting fact? Delete-one test: removing an item loses no fact → fail. In Chinese, the same check on 排比 and four-character stacks (高效、便捷、安全).
- Plain-words request: "stop listing three things". It is fairly effective, so rule 4 is borderline. The hidden mechanism (rhythm demands a third slot, so the model fills it with a synonym) is real but small.
- Overlaps with elegant variation (synonym padding) and with "superficial analysis". Probably better as a check inside another entry.

### Gaps
- I did not open a rhetoric source for "tricolon", and found no corpus multiplier for LLM triads.

## Candidate 6: Given-new contract (old information before new) — MAYBE

### Takeaway
Clark & Haviland's given-new contract (1977) says each sentence should start from something the reader already has (given) and end with what is new. Readers search memory for the antecedent of the given part and attach the new part. The mechanism is strong and Williams-style editing uses it ("topic strings"). However, I found no evidence that English LLM prose systematically breaks it. The likelier failure is in Chinese translationese, where English end-weight clashes with Chinese topic-comment order.

### Cited Findings
- Herbert H. Clark and Susan E. Haviland, "Comprehension and the Given-New Contract", in Freedle (ed.), Discourse Production and Comprehension (Ablex, 1977), pp. 1–40. The speaker builds Given and New so the listener can find "the unique intended Antecedent" in memory and attach the New (per search summary; PDF hosted by Clark, not opened) — [Stanford PDF](https://web.stanford.edu/~clark/1970s/Clark,%20H.H.%20_%20Haviland,%20S.E.%20_Comprehension%20and%20the%20given-new%20contract_%201977.pdf)
- Listener procedure (secondary): split the sentence into given and new, search memory for a unique antecedent, attach the new — [MSU dissertation](https://d.lib.msu.edu/etd/41917/FULL_TEXT/view) (not opened)

### Inferences
- Check: for each sentence after the first, the grammatical subject or first noun phrase refers to an entity already mentioned (or the paragraph topic). Pass ≥ some share; no published threshold. Mark the subjects as a "topic string" and look for breaks.
- Weak on rule 1 for English AI prose (LLMs are generally cohesive). Could be strong in translation-out-of-English. Keep as a possible "In other fields" or check inside translationese.

### Gaps
- No study found on given-new violations in LLM text. The Clark & Haviland PDF was not opened.

## Candidate 7: BLUF / inverted pyramid (burying the lede) — MAYBE, weak

### Takeaway
AI emails and summaries open with context and pleasantries before the ask. The journalism term is the inverted pyramid and the military term is BLUF. Both offer a clean check (truncation test), but the plain-words request "put the main point first" probably works, so the entry risks failing rule 4. It also overlaps happy-talk's "throat-clearing".

### Cited Findings
- No source opened for this candidate in this session.

### Inferences
- Check: truncate after the first sentence (emails) or the first paragraph (articles). The reader must know the ask or answer, the deadline and the decision needed. Inverted-pyramid test: delete paragraphs from the bottom; the piece still stands.
- Hidden mechanism (why the pyramid exists): editors cut from the bottom to fit space, so importance had to be ordered top-down. That is a good "where the name comes from" story, but it needs a sourced citation.

### Gaps
- No primary source (AP or journalism handbook, US Army BLUF guidance) opened. No evidence of AI rate.

## Rejected or folded candidates

### Takeaway
Several obvious candidates fail the admission test: they duplicate existing entries, are trend words, are fading tells, or are not quality measures.

### Cited Findings
- Front-loading / first two words: Nielsen's study (80 participants, 20 links truncated to 11 characters) found "Users typically see about 2 words for most list items". 35% of links left users with no idea where they led. Winning links "Front-load user- and action-oriented terms"; Chase's "Introducing" opener got 0 correct predictions. The guide warns against "Starting with blah-blah and deferring the information-carrying text to the end" — [NN/g, Jakob Nielsen, 6 Apr 2009](https://www.nngroup.com/articles/first-2-words-a-signal-for-scanning/). Verdict: REJECT as a separate entry, because it is a check within the existing information-scent entry (same mechanism: scent of a link label). Suggest adding a check there: the first 11 characters of every link, heading and bullet contain the information-carrying word; 0 openers like "Introducing", "Learn how to", "Click here".
- Peacock terms / puffery: Wikipedia now lists promotional language as a historical indicator, saying "this blatant promotional tone became less common in AI output starting around 2024" — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). It overlaps metadiscourse (boosters and attitude markers) and the Morkes/Nielsen "objective language" finding already cited in happy-talk. REJECT.
- Weasel words / vague attribution ("Experts argue", "Industry reports"): Wikipedia flags it as outdated with examples from summer 2025 on — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). The hedging half is metadiscourse. REJECT as an entry; possible check inside metadiscourse (every attribution names a source).
- Negative parallelism ("not X, but Y", "It's not…, it's…"): Wikipedia says it "is common among human writers" but "stereotypically an 'AI sign'", and newer variants such as "Y rather than X" and "should not be confused with" appeared in mid-2026 — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). This is a trend word under AGENTS.md. The classical rhetoric names (antithesis, correctio) describe a device, not a defect. REJECT; possible check "no denial of a claim nobody made" inside another entry.
- Readability formulas, lexical density, type-token ratio: Wikipedia lists "Lexical diversity" as historical and "fancy prose" or "bland prose" as ineffective indicators — [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing). These metrics don't separate defect from style (rule 3). REJECT. Possible use: a "common mistakes" line in nominalization (Flesch-style formulas reward short words and sentences but do not detect a missing actor). That is my inference, not sourced.
- Sycophancy is a model behaviour, not a text property with a pass/fail check. Mixed metaphor and register mismatch have no countable check (Wikipedia lists "mixed registers" as an ineffective indicator). Parallel structure in lists: AI generally does it by default (first-principles; no source). All REJECT.

### Inferences
- The final shortlist for drafting, in priority order: (1) nominalization; (2) translationese / 欧化中文; (3) elegant variation (docs and UI framing). Fold participle tails and tricolon into (1) or metadiscourse as checks. Keep given-new as a translationese "In other fields" or check. The front-loading check goes into information-scent.
- None of the three strong candidates duplicates metadiscourse or happy-talk. Those are about extra text; these are about grammar (nominalization), cross-language syntax (translationese) and reference (elegant variation).

### Gaps
- I could not open Joseph Williams' Style, Pinker's The Sense of Style, or Helen Sword's Writer's Diet, so no numbers or quotes from them are included. Any entry that cites them must open them first.
- No Hacker News, r/editors or Language Log threads were opened in this session (tool budget). The community evidence here rests on Wikipedia's editor guide.
