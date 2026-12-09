# Candidate terms outside software and design: data visualisation, statistics, science, business, law, health

Scope: candidate entries for wordsforai that pass the five-part admission test in AGENTS.md. I calibrated against vacuously-true.mdx and just-noticeable-difference.mdx and checked the taxonomy in src/data/taxonomy.ts. I grepped the existing entries for overlapping checks: notan.mdx already owns "convert to greyscale" and contrast-ratio checks.

Summary of verdicts (details below):

| # | Term (zh) | Suggested filing | Verdict |
|---|---|---|---|
| 1 | Lie factor (谎言因子) | science-math › statistics (statistical graphics); see filing note | STRONG |
| 2 | Natural frequencies (自然频数) | humanities › psychology, or health › clinical | STRONG |
| 3 | Number needed to treat / absolute risk reduction (需治数 / 绝对风险降低) | health › clinical | STRONG; risk of merging with 2 |
| 4 | Simpson's paradox (辛普森悖论) | science-math › statistics | STRONG; rule-1 evidence is first-principles only |
| 5 | Regression to the mean (均值回归 / 向均值回归) | science-math › statistics | STRONG |
| 6 | Look-ahead bias (前视偏差) | business › finance | STRONG |
| 7 | Banking to 45° (45° 倾斜法 / 斜率定标到 45°) | science-math › statistics (Cleveland, statistical graphics) | MAYBE+ |
| 8 | Perceptually uniform colour map (感知均匀色图) | design › visual-design, or statistics | MAYBE: partial overlap with notan |
| 9 | Survivorship bias (幸存者偏差) | business › finance | MAYBE: widely known, may fail rule 4; better as a check inside look-ahead bias or a "point-in-time data" family |
| — | Rejected: data-ink ratio, dual-axis chart, small multiples, Goodhart's law, one-way door, Benford's law, garden of forking paths, one thing per page (GOV.UK), hard-coded numbers / FAST standard, false precision | — | REJECT or not researched (see the gaps under the last question) |

## Q1. What exactly does AI output get wrong? (concrete evidence per candidate)

### Takeaway
Only a few candidates have direct, published evidence that AI-generated output makes the error. Leakage in ML-based science is well documented, and multimodal LLMs are fooled by truncated axes. For the rest, rule 1 rests on first-principles reasoning about default behaviour: pooled rates, relative-risk phrasing, before/after comparisons, library-default aspect ratios. The PR description should flag this as a gap. Studies that benchmark LLM data-analysis agents exist, but none I found isolate Simpson's paradox, regression to the mean or look-ahead bias.

### Cited Findings
- Studies so far test LLMs reading misleading charts, not generating them. One benchmark tested 16 multimodal models on charts with misleaders such as truncated axes, inverted axes, dual axes and 3D effects, and found truncated axes are among the most common misleaders in the real world. Extracting the data table and giving it to the model improved accuracy by about 15–20 percentage points. (Search snippet only; I did not open the paper.) — [arXiv 2502.20503](https://arxiv.org/pdf/2502.20503v2)
- According to a search snippet I did not verify, VisEval categorises errors in LLM-generated visualisations as invalid code, illegal transformations and readability problems. It does not focus on truncated axes. — [VisEval, arXiv 2407.00981](https://arxiv.org/pdf/2407.00981)
- Kapoor & Narayanan (Princeton): "We find 41 papers from 30 fields where errors have been found, collectively affecting 648 papers." Their pitfalls include "No train-test split", "Pre-processing on train and test sets together", "Temporal leakage" and "Illegitimate features". This is human-written ML science, so it shows the error is common and easy to miss, not that AI makes it. — [Leakage and the Reproducibility Crisis in ML-based Science, Patterns 2023](https://reproducible.cs.princeton.edu/)
- According to a search snippet I did not verify, BLADE found that LLM agents covered fewer than 13% of the expert ground-truth statistical models. This is evidence that agents miss analytic decisions experts would make. — [BLADE, arXiv 2408.09667](https://arxiv.org/html/2408.09667v1)
- Borland & Taylor (2007) reported that each year 40–59% of papers using pseudocolouring used a rainbow colour map. This figure is from search snippets about the paper; I did not open the full text. — [Borland & Taylor, "Rainbow Color Map (Still) Considered Harmful", IEEE CG&A 27(2), 2007 (index page)](https://sci.utah.edu/~kpotter/Library/Papers/borland:2007:RCCH/index.html)
- Relative risk reductions are perceived as larger and are more persuasive than the same effect stated in absolute terms, and the review found "no differences between health professionals and consumers". (Search snippet, attributed to a Cochrane-style review: Akl et al. 2011, Cochrane CD006776, as cited on Wikipedia.) — [PMC10047602 / Cochrane summary via search](https://pmc.ncbi.nlm.nih.gov/articles/PMC10047602); [Wikipedia, Base rate fallacy (cites Akl 2011)](https://en.wikipedia.org/wiki/Base_rate_fallacy)
- The usual look-ahead failure is fundamentals joined on the period-end date instead of the date the filing became public. — [DEV Community, Pichichero (practitioner blog)](https://dev.to/tradevodata/your-backtest-saw-the-future-lookahead-bias-in-fundamental-data-measured-across-313562-rows-4cba)

### Inferences
- Lie factor: AI chart code (matplotlib, Plotly, Recharts) usually auto-scales the y-axis to the data range. On a bar chart this gives a non-zero baseline and a lie factor well above 1. This follows from library autoscaling behaviour; I have no source for how often AI output does it, so a quick empirical test would strengthen the entry. The failure to cite: "ask an AI for a bar chart of 51% vs 49%; the bars come out 2:1 or worse."
- Natural frequencies and NNT: when asked "what does a positive test mean?", LLMs tend to restate sensitivity and specificity as percentages, or quote a relative risk from an abstract ("cuts risk by 50%") without the baseline. That is exactly the format the research says misleads. (Inference only; no LLM-specific study found.)
- Simpson's paradox: a naive `df.groupby('treatment').success.mean()` is the default first move in AI-written pandas analysis, and it reports the pooled rate. The kidney-stone data reverses under that exact operation (numbers in Q2).
- Regression to the mean: "Before/after for the 10 worst-performing stores that got the intervention" is a typical AI-built analysis that reports improvement without a control. (Inference.)
- Look-ahead bias: AI-written backtests in pandas often compute a signal on day t's close and trade at day t's close (no `.shift(1)`), or merge quarterly fundamentals on period end. (Inference, supported by the practitioner sources above.)
- Banking to 45°: AI charts use the library's default figure size whatever the data's slopes are. (Inference; I did not verify library defaults in this session.)

### Gaps
- I found no study that measures how often LLM-generated charts have truncated bar baselines (as opposed to LLMs reading them). The NeurIPS 2026 case report "Seven Instrument Defects Found in a Synthetic Benchmark for Data-Analysis Agents" ([neurips.cc](https://neurips.cc/virtual/2026/172607)) might cover statistical errors, but I only saw its title.
- I found no LLM-specific study on Simpson's paradox, regression to the mean, look-ahead bias or risk framing. A small self-run experiment (prompt five models, record outputs) would give rule-1 evidence that can be quoted in the PR.

## Q2. What check gives pass/fail with a number or runnable test? (source, URL, quote)

### Takeaway
Every STRONG candidate has a runnable check with a number:
- lie factor 0.95–1.05 (bar baseline = 0);
- probabilities restated as "N out of 1,000" (16% → 46% correct Bayesian answers);
- ARR and NNT = 1/ARR stated next to any relative risk;
- a stratified-versus-pooled sign test;
- a randomised or untreated control for any selected-on-extremes comparison;
- every feature timestamp ≤ decision timestamp, plus a lag test.

Banking to 45° has a closed-form check (median |slope| = 1), but its own authors say it cannot be fully automated.

### Cited Findings

Lie factor
- The lie factor is "size of effect shown in graphic / size of effect in data". In this source, a lie factor of 1 means accurate, above 1 exaggerates change and between 0 and 1 obscures it (cites Craven 2000). — [Wikipedia, Misleading graph](https://en.wikipedia.org/wiki/Misleading_graph)
- Threshold, from a course slide deck: "Lie Factor = 1 implies that the graphic represents the data reasonably accurately • Lie Factors > 1.05 or <0.95 indicates substantial inaccuracies". The deck's Tufte examples: "Lie Factor = 14.8" (a 53% change drawn in perspective), and 15.1, 9.4 and 9.5 for the OPEC oil-price graphics. — [USF CS686 Graphical Integrity slides (pdf)](https://www.cs.usfca.edu/~apjoshi/cs686-grad-vis/lectures/Graphical_Integrity.pdf). The 0.95/1.05 figure is a secondary restatement of Tufte, not checked against the book; the AGENTS.md "source you opened" rule needs the book itself.
- Origin: Tufte, The Visual Display of Quantitative Information (Graphics Press, 1983), p. 57. In the fuel-economy example the data goes from 18 to 27.5 mpg, a 53% change; the graphic's lines grow 783% (0.6 to 5.3); 783/53 = 14.8. The year 1983 comes from the reference list of Heer & Agrawala 2006; the page number and figures come from comments on Tufte's own site. — [edwardtufte.com, "Computing Lie Factor by Dividing Percentages"](https://www.edwardtufte.com/notebook/computing-lie-factor-by-dividing-percentages/)
- Known dispute, useful for "common mistakes": Lebedev argues that dividing percentages exaggerates the factor and that b/a is the right formula. Heimer replies that under Tufte's definition (percent change) 14.8 is correct. The entry should fix one formula and say which. — [same thread](https://www.edwardtufte.com/notebook/computing-lie-factor-by-dividing-percentages/)
- A related metric, the Graph Discrepancy Index: GDI = 100(Lie factor − 1); outside "±5% margin is considered to be distorted". The source gives the date of Steinbart's paper inconsistently (1998 vs 1989). — [Wikipedia, Misleading graph](https://en.wikipedia.org/wiki/Misleading_graph)
- Truncated axes: "Truncated diagrams will always distort the underlying numbers visually". People still overestimated differences even when told the axis was truncated (Hanel, Maio & Manstead 2019). — [Wikipedia, Misleading graph](https://en.wikipedia.org/wiki/Misleading_graph)
- Area-scaled pictograms: viewers read the area, so a doubling drawn by scaling both sides looks like a fourfold change (Utts 2005; Weiss 1993). — [Wikipedia, Misleading graph](https://en.wikipedia.org/wiki/Misleading_graph)
- Proposed checks:
  - parse the rendered chart's y-domain; for bars, assert `ymin == 0`;
  - compute (graphic change % / data change %) from the pixel lengths of the first and last marks, and assert 0.95 ≤ LF ≤ 1.05;
  - for bubbles and icons, assert that area, not radius, ∝ value.

Natural frequencies
- "Natural frequencies are the frequencies that naturally result if a sample is taken from a population." With information in natural frequencies, "the percentage of correct (i.e., Bayesian) inferences tripled, specifically, from 16 to 46%" (describing Gigerenzer & Hoffrage 1995). — [Hoffrage et al., Frontiers in Psychology 2015](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.00642/full)
- Primary citation: Gigerenzer, G. & Hoffrage, U. (1995), "How to improve Bayesian reasoning without instruction: Frequency formats", Psychological Review 102(4): 684. Also Hoffrage, Lindsey, Hertwig & Gigerenzer (2000), Science 290: 2261–2262. — [Wikipedia, Base rate fallacy](https://en.wikipedia.org/wiki/Base_rate_fallacy)
- Across 15 Bayesian tasks, correct answers rose from about 10–20% to about 50%. (Search snippet only.) — [PMC4549558](https://pmc.ncbi.nlm.nih.gov/articles/PMC4549558)
- Caveat for the entry: a later study of 342 students replicated the effect but found the benefit less consistent. (Search snippet only.) — [Cambridge, "Numeracy, frequency, and Bayesian reasoning"](https://www.cambridge.org/core/product/7197DAAA5CC39185A3E4E02FD36A6FD0/core-reader)
- Worked example in the base-rate article: at 2% prevalence, 69 people test positive and 20 are truly infected, so P(infected | positive) = 29%. — [Wikipedia, Base rate fallacy](https://en.wikipedia.org/wiki/Base_rate_fallacy)
- Proposed check: grep the explanation. Every conditional probability (sensitivity, PPV, risk) must also appear as an integer count out of a stated reference population, e.g. "of 1,000 people tested, 20 are sick and test positive, 49 are healthy and test positive". The counts must reproduce the computed PPV to ±1 percentage point.

NNT / absolute risk reduction
- Wegwarth & Gigerenzer: a relative increase of 10% can mean 0.6% → 0.66% or 60 → 66 per 1,000. Their remedy is to give the absolute frequencies with and without treatment, plus group sizes. (Search snippet only.) — [Deutsches Ärzteblatt, "Risikokommunikation"](https://www.aerzteblatt.de/archiv/81375/Risikokommunikation-Nutzen-und-Risiken-richtig-verstehen)
- NNT is "the number of patients to whom a clinician would need to administer a particular treatment to prevent 1 patient from having an adverse outcome over a predefined period of time". The relative risk reduction can stay at 25% while the ARR falls to 2.5% at low event rates. (Search snippets only.) — [CMAJ 171(4):353](https://cmaj.ca/content/171/4/353); [PubMed 12201860](https://pubmed.ncbi.nlm.nih.gov/12201860/)
- Proposed check: any "X% lower risk" sentence must be accompanied by the baseline risk, the ARR and the NNT (= 1/ARR, rounded up), with a time horizon. Recompute NNT from the stated rates; pass only if they match.

Simpson's paradox
- Definition: "a trend appears in several groups of data but disappears or reverses when the groups are combined." Simpson 1951; earlier Pearson 1899 and Yule 1903; "The name Simpson's paradox was introduced by Colin R. Blyth in 1972." — [Wikipedia, Simpson's paradox](https://en.wikipedia.org/wiki/Simpson%27s_paradox)
- Kidney stones:
  - small stones: A 93% (81/87) vs B 87% (234/270);
  - large stones: A 73% (192/263) vs B 69% (55/80);
  - combined: A 78% (273/350) vs B 83% (289/350).
  - Stone size is the confounder. — [same](https://en.wikipedia.org/wiki/Simpson%27s_paradox)
- Berkeley 1973: 44% of men (8,442 applicants) vs 35% of women (4,321) admitted overall; by department, a "small but statistically significant bias in favor of women". — [same](https://en.wikipedia.org/wiki/Simpson%27s_paradox)
- Resolution is causal, not statistical. Pearl's back-door criterion decides which variable to condition on; "No variable can be affected by X". The same table can fit different causal graphs. — [same](https://en.wikipedia.org/wiki/Simpson%27s_paradox)
- Proposed check: for any pooled comparison of rates between groups, recompute within each level of the obvious candidate confounders (segment, size, region, cohort, period). Fail if the sign differs and the report states only the pooled result. Unit test: run the analysis on the kidney-stone table; it must conclude that A is better within each stratum and explain the reversal.

Regression to the mean
- Definition: "the next sampling of the same random variable is likely to be closer to its mean". Galton (1886), "Regression towards mediocrity in hereditary stature". For standardised scores, ŷ = r·x with |r| < 1. — [Wikipedia, Regression toward the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean)
- Kahneman's flight instructors: praise seemed to backfire and punishment seemed to work only because of regression to the mean. UK speed cameras: "failure to take into account the effects of regression to the mean results in the beneficial effects being overstated" (black spots are picked for high counts). — [same](https://en.wikipedia.org/wiki/Regression_toward_the_mean)
- Remedy: randomly split into a treated and an untreated group; the treatment counts only if the treated group improves more. — [same](https://en.wikipedia.org/wiki/Regression_toward_the_mean)
- Proposed checks:
  - if units were selected for being extreme on measurement 1, the analysis must include a comparable untreated group selected the same way, or select on an independent measurement;
  - simulation test: run the analysis pipeline on pure noise (two independent draws per unit, no treatment). It must report no effect. A naive before/after on the bottom decile reports a large "improvement".

Look-ahead bias
- "Look-ahead bias is the bias created by using information or data that were unknown or unavailable" at the time being simulated. The "seven sins" list comes from Luo et al. (2014), Deutsche Bank Markets Research. A moving-average strategy's apparent performance "vanishes completely under a proper backtest" (citing Glabadanidis 2015 and Zakamulin 2018). — [Palomar, Portfolio Optimization book §8.2](https://portfoliooptimizationbook.com/book/8.2-seven-sins.html)
- Point-in-time data: time-stamp every input with its first public release and use it only after that stamp. — [Vontobel, "Backtesting gone wrong"](https://am.vontobel.com/insights/backtesting-gone-wrong)
- Practitioner check: re-run with fundamentals lagged to period-end + 90 days; a large drop in Sharpe or CAGR exposes look-ahead. (Practitioner blog; the 90-day figure is that author's rule of thumb, not a standard.) — [DEV Community, Pichichero](https://dev.to/tradevodata/your-backtest-saw-the-future-lookahead-bias-in-fundamental-data-measured-across-313562-rows-4cba)
- Proposed checks:
  - assert `feature.available_at <= decision_time` for every row;
  - shift test: shift all signals one more bar into the past. If performance collapses (for example the Sharpe ratio falls by more than half; the threshold is mine), the original used same-bar information;
  - truncation test: re-run the backtest on data cut at date T. Decisions before T must be identical.
- ML version of the same idea: "Temporal leakage" in Kapoor & Narayanan's taxonomy. — [reproducible.cs.princeton.edu](https://reproducible.cs.princeton.edu/)

Survivorship bias (finance form)
- "Survivorship bias happens when you do not take into account stocks that you know in advance" will underperform. Dropping stocks with missing data can also mislead. — [Palomar §8.2](https://portfoliooptimizationbook.com/book/8.2-seven-sins.html)
- Fix: a point-in-time universe that includes firms that were later delisted (CRSP and Compustat provide this). — [WID blog](https://wid-blog.github.io/en/posts/daily/investment/backtest-pitfalls-case-study/)
- Check: the universe on each date must equal the historical index constituents for that date; the count of delisted names must be > 0.

Banking to 45°
- Heer & Agrawala 2006: "Cleveland et al. [1] conducted human-subject experiments showing that viewers judge the ratio of the slopes of two adjacent line segments most accurately when the orientation resolution between them is maximized … the resolution is maximized when the absolute value of the orientation midangle … is 45°." — [Heer & Agrawala, "Multi-Scale Banking to 45°", IEEE InfoVis 2006 (pdf)](https://homes.cs.washington.edu/~jheer/files/2006-Banking-InfoVis.pdf)
- Median-absolute-slope rule: "choosing the aspect ratio that sets the median absolute slope of the line segments to 1 … setting α = M Rx / Ry", where α = w/h and M = median |sᵢ|. — [same](https://homes.cs.washington.edu/~jheer/files/2006-Banking-InfoVis.pdf)
- Origin: Cleveland, McGill & McGill, "The Shape Parameter of a Two-Variable Graph", JASA 83:289–300, 1988; Cleveland, The Elements of Graphing Data, 1994. (Reference list of the paper above.)
- Caveats: Talbot et al. (Tableau, InfoVis 2012) found that slope-ratio errors are not minimised around 45° in general. Cleveland et al. also said the technique "cannot be used in a fully automated way". Conventions differ: Heer uses w/h, which is the reciprocal of Cleveland's. (Search summary of SAS and Tableau pages; not opened.) — [Tableau Research, Empirical model of slope ratio comparisons](https://www.tableau.com/research/publications/empirical-model-slope-ratio-comparisons); [SAS blog](https://blogs.sas.com/content/iml/2016/01/20/banking-to-45-aspect-ratio-time-series.html)
- Proposed check: compute physical slopes of the rendered segments (in pixels). Pass if the median |slope| is within, say, 0.7–1.4 (i.e. about 35°–55°; the tolerance is mine, not sourced). R's ggthemes `bank_slopes()` computes the target. — [ggthemes docs](https://www.rdocumentation.org/packages/ggthemes/versions/6.0.0/topics/bank_slopes)

Perceptually uniform colour map
- The rainbow map "is certainly ordered—from a shorter to longer wavelength of light … but it's not perceptually ordered". (Search snippet of Borland & Taylor 2007.) — [Utah index page](https://sci.utah.edu/~kpotter/Library/Papers/borland:2007:RCCH/index.html)
- In a perceptually uniform map, the change in colour equals the change in data. Viridis is the standard example. — [data.europa.eu data visualisation guide, "perceptual uniformity"](https://data.europa.eu/apps/data-visualisation-guide/perceptual-uniformity)
- Counterpoint: NOAA argues that well-designed rainbows can address the three critiques (nonmonotonic luminance, perceptual nonuniformity, hue banding). A 2021 study notes contradictory findings. — [NOAA report](https://repository.library.noaa.gov/view/noaa/58953/noaa_58953_DS1.pdf); [HESS 2021](https://hess.copernicus.org/articles/25/4549/2021/hess-25-4549-2021.pdf)
- Proposed check: sample the colormap at 256 steps and convert to CIELAB (or CAM02-UCS). For sequential data, L* must be strictly monotonic. ΔE between equal data steps should be roughly constant (e.g. coefficient of variation below some threshold; I have no sourced number for it).

### Inferences
- These checks become an AI-runnable test once the chart's spec (Vega-Lite or Plotly JSON) or the matplotlib Axes is inspected: y-domain, mark lengths, colormap name or samples, figure aspect ratio. That is the same shape as the site's existing "measure against a threshold" checks.
- The 0.95–1.05 lie-factor band and its formula must be quoted from Tufte's 1983 book before publication, because the online restatements disagree on the formula.

### Gaps
- I did not open Tufte's book. The 0.95/1.05 threshold is from a university slide deck restating Tufte.
- I did not open Gigerenzer & Hoffrage 1995 itself; 16% → 46% comes from Hoffrage et al. 2015 describing it.
- Three sources were seen only as search summaries: the Cochrane review on relative-versus-absolute framing, the CMAJ NNT article and Borland & Taylor's 40–59% figure.
- I found no sourced tolerance for "banked enough" or for colormap ΔE uniformity.

## Q3. What plain-words request does each term beat, and why?

### Takeaway
The terms that clearly beat plain words are the ones whose mechanism defeats the obvious fix:
- Simpson's paradox: "just compare the rates" is the bug;
- regression to the mean: "show before vs after" is the bug;
- look-ahead bias: "use all the data" is the bug;
- natural frequencies: "explain it simply" still yields percentages;
- lie factor: "make the chart accurate" says nothing about baselines or area.

Banking to 45°, perceptually uniform colour maps and survivorship bias are weaker on this axis.

### Cited Findings
- Natural frequencies beat a plain "explain it clearly" because format, not clarity, drives the effect: the same information as counts triples correct inferences (16 → 46%). — [Frontiers 2015](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2015.00642/full)
- Relative framing persuades professionals as much as consumers, so "be honest about the benefit" does not trigger absolute numbers. — [Cochrane summary via search, PMC10047602](https://pmc.ncbi.nlm.nih.gov/articles/PMC10047602)
- For regression to the mean, the natural request "show whether the intervention helped by comparing before and after" is exactly the analysis that overstates the effect (speed cameras). — [Wikipedia, Regression toward the mean](https://en.wikipedia.org/wiki/Regression_toward_the_mean)
- For Simpson's paradox, "compare success rates of A and B" gives B (83% vs 78%) when A is better in every stratum. — [Wikipedia, Simpson's paradox](https://en.wikipedia.org/wiki/Simpson%27s_paradox)
- Readers still overestimate differences on truncated axes even when told about the truncation, so "add a note that the axis is truncated" (the obvious fix) fails. — [Wikipedia, Misleading graph (Hanel et al. 2019)](https://en.wikipedia.org/wiki/Misleading_graph)

### Inferences (plain-words test per term)
| Term | Plain request a non-specialist types | Why the term does better |
|---|---|---|
| Lie factor | "Make the chart not misleading" / "start the axis at zero" | "Start at zero" covers only bars. The lie factor also catches area-scaled bubbles and icons, 3D perspective and stretched or cropped axes, and gives one number (0.95–1.05) for all of them. Hidden mechanism: area encodes the square. |
| Natural frequencies | "Explain what a positive test means in simple terms" | The plain request yields simplified percentages. The term demands counts from one reference population, the format that measurably works (16 → 46%). |
| NNT / ARR | "Tell me how much the drug helps" | The plain request returns "cuts risk by 50%". The term forces baseline + ARR + NNT = 1/ARR. Hidden mechanism: the same RRR maps to very different NNTs depending on baseline risk. |
| Simpson's paradox | "Compare the success rates" | The plain request is the bug. The term makes the AI stratify and reason about which variable to condition on (back-door criterion). |
| Regression to the mean | "Did the coaching help the worst performers?" | The plain request yields before/after. The term demands a control group or independent selection. Pure-noise simulation shows the "effect". |
| Look-ahead bias | "Backtest this strategy" / "make sure it's realistic" | "Realistic" does not say "point-in-time". The term demands availability timestamps and the shift test. |
| Banking to 45° | "Make the chart a good shape" | Only partly beats it: the term gives a number (median slope = 1), but experts dispute it (Talbot 2012) and Cleveland says it cannot be fully automated. Rule 3 (quality, not taste) is arguable. |
| Perceptually uniform colour map | "Use a better colour scheme" / "use viridis" | A user who says "use viridis" gets the same result, so the term's leverage is mostly the L*-monotonic check. Overlaps notan's greyscale check. |
| Survivorship bias | "Include companies that went bust" | Once someone thinks of it, the plain request works as well as the term. The term is already widely known to non-specialists, so "so that's what it's called" is weak. Fails rule 4; keep as a check inside look-ahead bias, or file both under a family "backtest biases". |

### Gaps
- No user test of these prompts against an AI was run. Running each vague/term prompt pair through two models and recording the result would give the PR's "plain-words request it beats" evidence directly.

## Q4. Filing in the taxonomy, etymology, easily confused terms, and verdicts

### Takeaway
The current tree fits Simpson's paradox, regression to the mean and the lie factor under Science & mathematics › Probability & statistics. It fits NNT under Health › Clinical, look-ahead and survivorship bias under Business › Finance, and natural frequencies under Humanities › Psychology (Gigerenzer is a psychologist). There is no "data visualisation" discipline. Lie factor and banking to 45° were coined by statisticians (Tufte, Cleveland), so by the ancestry rule they go under statistics. If three or more chart terms are admitted, the statistics discipline could later open a "statistical graphics" topic (three terms: lie factor, banking to 45°, and a third). Perceptually uniform colour maps came from visualisation and colour science; Design › Visual design is the closest fit.

### Cited Findings
- Taxonomy rules: file by the discipline where the word was coined; open a topic only when two terms share it and a third can be named. Existing disciplines: statistics, logic, physics, finance, product, operations, clinical, pharma, psychology, economics, law, policy. — /home/user/wordsforai/src/data/taxonomy.ts (local file)
- Etymology: Simpson 1951, named by Blyth 1972; Pearson 1899 and Yule 1903 earlier — [Wikipedia](https://en.wikipedia.org/wiki/Simpson%27s_paradox). Galton 1886, "regression towards mediocrity" — [Wikipedia](https://en.wikipedia.org/wiki/Regression_toward_the_mean). Tufte 1983, VDQI p. 57 — [Tufte site thread](https://www.edwardtufte.com/notebook/computing-lie-factor-by-dividing-percentages/). Cleveland, McGill & McGill 1988 — [Heer & Agrawala 2006](https://homes.cs.washington.edu/~jheer/files/2006-Banking-InfoVis.pdf). Natural frequencies: Kleiter 1994 (natural sampling), Gigerenzer & Hoffrage 1995 — [Wikipedia, Base rate fallacy](https://en.wikipedia.org/wiki/Base_rate_fallacy). Luo et al. 2014 "Seven Sins of Quantitative Investing" — [Palomar](https://portfoliooptimizationbook.com/book/8.2-seven-sins.html).
- Existing-entry overlap: notan.mdx already uses "Convert to greyscale … every pair of status colours, are still told apart" and the 4.5:1 contrast check. A colour-map entry must use a different check: L* monotonic across the ramp, not pairwise contrast. — /home/user/wordsforai/src/content/terms/en/notan.mdx (local file)

### Per-candidate verdicts

1. Lie factor (谎言因子; alias: graph discrepancy index, truncated axis) — STRONG.
   - Filing: science-math › statistics.
   - lever: metric.
   - Easily confused:
     - non-zero baseline (one cause);
     - dual-axis chart (a different distortion, folded in as a common mistake);
     - data-ink ratio (Tufte's taste metric, rejected).
   - In other fields: map projection area distortion (Mercator); audio loudness normalisation.
   - Needs: the book quote for 0.95/1.05 and the formula.
2. Natural frequencies (自然频数; alias: frequency format) — STRONG.
   - Filing: humanities › psychology (coined by cognitive psychologists). Health › clinical is the alternative if the site prefers to file by where it is applied, but ancestry points to psychology.
   - lever: rule.
   - Easily confused:
     - base rate neglect (the bias it fixes);
     - relative frequencies / normalised percentages (which do not help);
     - PPV.
   - In other fields: spam filters and fraud alerts (false-alarm counts per 1,000).
3. Number needed to treat (需治数; alias: absolute risk reduction, ARR, NNH) — STRONG, but check the near-duplicate rule against 2.
   - Different check (baseline + 1/ARR) from natural frequencies (counts from one population), so two entries are defensible. If only one is admitted, keep natural frequencies and put NNT in its checks.
   - Filing: health › clinical (evidence-based medicine vocabulary).
   - lever: metric.
   - Easily confused: relative risk reduction, odds ratio.
4. Simpson's paradox (辛普森悖论; alias: Yule–Simpson effect, amalgamation paradox) — STRONG.
   - Filing: science-math › statistics.
   - lever: property (a fact about aggregation that people misuse, not a named mistake; same reasoning as vacuous truth).
   - Easily confused: confounding (the cause); ecological fallacy (group-to-individual inference); Berkson's paradox.
   - Rule-1 evidence is inferential.
5. Regression to the mean (均值回归; alias: regression toward mediocrity, regression fallacy) — STRONG.
   - Filing: science-math › statistics.
   - lever: property.
   - Easily confused:
     - mean reversion in finance (a claimed market dynamic, different);
     - placebo effect;
     - Sports Illustrated cover jinx.
   - In other fields: Kahneman's flight instructors (management feedback), speed cameras (public policy).
6. Look-ahead bias (前视偏差; alias: peeking, temporal leakage, data snooping in time) — STRONG.
   - Filing: business › finance.
   - lever: anti-pattern (a named mistake).
   - Easily confused:
     - data leakage (the ML umbrella; target leakage is a sibling);
     - overfitting / data snooping (multiple testing, different);
     - survivorship bias.
   - Hidden mechanism: the period-end vs filing-date join; same-bar execution without `.shift(1)`.
7. Banking to 45° (45° 倾斜法; alias: aspect-ratio banking, median-absolute-slope banking) — MAYBE+.
   - Real practitioner term, numeric, with a surprising mechanism.
   - Weakened by the Talbot 2012 dispute, by "not fully automatable" (Cleveland), and by a possible rule-3 (taste) objection.
   - Filing: science-math › statistics.
8. Perceptually uniform colour map (感知均匀色图; alias: rainbow colour map considered harmful, viridis) — MAYBE.
   - Numeric check (monotonic L*). Rule 1 is uncertain: matplotlib's default is reportedly viridis, so AI only fails when it explicitly picks jet or rainbow (default not verified in this session).
   - Partial overlap with notan.
   - Filing: design › visual-design.
9. Survivorship bias (幸存者偏差) — MAYBE leaning REJECT as a standalone term.
   - Too well known to pass "so that's what it's called" (rule 4).
   - Better as a check inside look-ahead bias or a shared "point-in-time data" (时点数据) entry.

Rejected (reason from AGENTS.md):
- Data-ink ratio: taste (rule 3); Tufte's own critics treat it as style.
- Dual-axis chart: a checklist item ("don't use two y-axes"); the plain request equals the term. Fold into the lie factor's common mistakes.
- Small multiples: the plain request "split it into separate small charts with the same axes" gets the same result (rule 4). Usable as a fix inside another entry.
- Goodhart's law: a maxim with no pass/fail check on an output (rules 2 and 5).
- One-way door: no check (rule 2).
- Benford's law: wrong audience. Fraud forensics is rarely asked of AI, and it applies only to certain distributions.
- Garden of forking paths / p-hacking: the check (pre-registration) cannot be run on a finished output (rule 2). Partly testable via a multiple-comparisons correction. MAYBE at best; not researched further.
- One thing per page (GOV.UK): the plain request "one question per page" equals the term (rule 4). The GOV.UK page cites no research for it. — [GOV.UK Service Manual, Structuring forms](https://www.gov.uk/service-manual/design/form-structure). Its own reasons ("recover easily from form errors", "use the service on a mobile device") are checklist-level.

### Gaps
- Not researched in this session (no sources opened, so no verdict beyond a hunch):
  - FAST standard / hard-coded numbers in spreadsheet formulas;
  - balance-sheet plugs;
  - circular references;
  - false precision / significant figures (Ehrenberg's two-significant-digit rule);
  - dimensional analysis / units mismatch;
  - denominator neglect.
  - Hunches: "plug" (balance-sheet plug number, 配平数) and false precision (虚假精度) look like the most promising follow-ups for Business › Finance and Statistics respectively. Dimensional analysis may fail rule 4, since "check the units" is close to the term.
- Not verified:
  - matplotlib's and Plotly's default colormaps and figure aspect ratios;
  - the exact Tufte 0.95/1.05 wording;
  - the full text of the Cochrane review on relative vs absolute framing.
