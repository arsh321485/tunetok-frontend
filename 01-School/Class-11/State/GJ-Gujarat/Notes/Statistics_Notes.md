---
notes_for: school|GJ|Class-11|Commerce
board: GSEB
level: Class 11 (Higher Secondary, Commerce)
subject: Statistics (આંકડાશાસ્ત્ર)
textbook: Statistics (GSSTB, Standard 11)
session: 2026-27
mnemonic_count: 15
last_written: 2026-10-11
---

# GSEB Class 11 Commerce — Statistics: Complete Study Notes
*Based on the syllabus in `../GJ_Class-11_Commerce.md` §3.3 · Textbook: Statistics (GSSTB, Standard 11)*

## How to use these notes
Each row (unit) of the syllabus table has its own `###` heading; sub-topics are bold labels inside. Formulas are written in plain text (Σ = sum of, N = total frequency, h = class width). Every numerical formula is followed by a worked example with the arithmetic shown. Mnemonics are marked 🧠 and collected in the Master List at the end.

> ⚠️ Unverified — the precise unit list and running order of the GSSTB Standard 11 Statistics book could not be confirmed against an official GSEB PDF, and the inclusion of Probability and of Interpolation/Extrapolation at Standard 11 (rather than Standard 12) is not confirmed. These notes cover every row of the syllabus file; if the official syllabus omits a unit, simply skip it.

---

### 1. Introduction to Statistics

**Definition.** **Statistics** is the science of collecting, organising, presenting, analysing and interpreting numerical data to support decisions. In the plural sense it means data (numerical facts); in the singular sense it means the method.

**Meaning, scope, importance.**
1. Scope: descriptive statistics (summarising data) and inferential statistics (drawing conclusions about a population from a sample).
2. Importance: simplifies complex data, helps planning and policy, comparison, forecasting, testing of hypotheses.

**Statistics in economics and business.** Economics: national income, prices, consumption, demand analysis, planning. Business: sales forecasting, quality control, market research, inventory management, risk assessment.

**Limitations.** Deals with aggregates, not individuals; deals only with quantitative data; results are true on average; can be misused; requires expertise; only a means, not a solution.

**Primary and secondary data.**

| Basis | Primary data | Secondary data |
|---|---|---|
| Source | Collected first-hand by the investigator | Already collected by others |
| Cost/time | High | Low |
| Reliability | Original, suited to the purpose | May not suit the purpose |
| Example | Own survey of 100 shoppers | Census report, RBI bulletin |

**Census and sample methods.** **Census** (complete enumeration): every unit of the population is studied; accurate but costly and time-consuming. **Sample**: a part of the population is studied; cheaper and faster but subject to sampling error. A sample is appropriate when the population is large, testing is destructive, or time/cost is limited.

**Sampling techniques.**
1. *Probability (random):* simple random (lottery/random numbers), systematic (every kth unit), stratified (population divided into homogeneous strata, a random sample from each), cluster (whole clusters chosen at random).
2. *Non-probability:* judgement (purposive), convenience, quota.

**Worked example.** A Surat textile association wants the average wage of 10,000 workers across five mills. Stratify by mill, then pick 100 workers at random from each (proportionately): stratified random sampling. For a systematic sample of 200 from 10,000, k = 10,000 ÷ 200 = 50; pick a random start (say 17) and then every 50th unit: 17, 67, 117, …

**Common errors.** Calling a sample "census". Saying statistics has no limitations. Treating primary and secondary data as differing in nature rather than in the source.

> **🧠 Mnemonic — Probability sampling methods**
> **"SSSC" — "Some Sampling Surely Counts"**
> S — Simple random
> S — Systematic
> S — Stratified
> C — Cluster
> *Why it sticks:* three S-methods and one C-method.

> **🧠 Mnemonic — Limitations of statistics**
> **"AQAMS"** — "Always Question Average, Misuse Struggles"
> A — Averages / aggregates only
> Q — Quantitative data only
> A — Average truth, not individual truth
> M — Misuse possible
> S — Specialist skill needed
> *Why it sticks:* an examiner's checklist when asked for four limitations.

---

### 2. Collection, Organisation and Presentation of Data

**Definition.** **Classification** is arranging data into groups or classes according to common characteristics; **tabulation** is the systematic arrangement of classified data in rows and columns.

**Methods of collecting primary data.** Direct personal investigation; indirect oral investigation; questionnaires and schedules (by post, e-mail or enumerators); local sources/correspondents; observation; telephone and online surveys; pilot survey. **Sources of secondary data.** Published: government reports (Census of India, NSSO/NSO, RBI Handbook, Economic Survey, Socio-economic Review of Gujarat), international bodies (UN, World Bank), journals and newspapers, trade association reports. Unpublished: records of offices, research institutions.

**Classification.** Types: geographical, chronological, qualitative, quantitative.

**Frequency distribution.**
1. **Discrete:** each value is shown with its frequency (e.g. number of children: 0, 1, 2, 3).
2. **Continuous (class intervals):** values grouped into classes.
   - **Class limits:** lower and upper limits (inclusive method: 10–19, 20–29; exclusive method: 10–20, 20–30 where the upper limit is excluded).
   - **Class interval (width, h)** = upper limit − lower limit (exclusive) or difference between consecutive lower limits.
   - **Class mark (mid-point)** = (lower limit + upper limit) ÷ 2.
   - **Conversion:** inclusive to exclusive: subtract 0.5 from the lower limits and add 0.5 to the upper limits (correction factor = (lower limit of the next class − upper limit of the class) ÷ 2).
   - **Number of classes** is about 1 + 3.322 log N (Sturges' rule); range ÷ classes gives the width.
   - **Cumulative frequency:** less-than and more-than.

**Tabulation.** Parts of a table: table number, title, caption (column heads), stub (row heads), body, head note, footnote, source note. Types: simple (one characteristic) and complex (two or more).

**Diagrammatic presentation.**
1. **Bar diagram:** simple, multiple, sub-divided (component), percentage; bars of equal width, height proportional to the value.
2. **Pie diagram:** a circle divided into sectors; angle = (value ÷ total) × 360°.

**Graphic presentation.**
1. **Histogram:** adjacent rectangles for a continuous frequency distribution; the mode can be located graphically.
2. **Frequency polygon:** join mid-points of the tops of the histogram bars (closed at both ends on the X-axis).
3. **Frequency curve:** smoothing of the polygon.
4. **Ogive (cumulative frequency curve):** less-than ogive rises; more-than ogive falls; they intersect at the median.

**Worked example.** Expenditure on a school budget ₹1,00,000: books 40,000, uniforms 25,000, sports 20,000, other 15,000. Pie angles: 40,000/1,00,000 × 360 = 144°; 25,000 → 90°; 20,000 → 72°; 15,000 → 54°. Total 144 + 90 + 72 + 54 = 360°. For the class 10–19 (inclusive) and next class 20–29: correction = (20 − 19) ÷ 2 = 0.5, so the exclusive classes are 9.5–19.5 and 19.5–29.5.

**Common errors.** Drawing a histogram with gaps (inclusive classes must be converted first). Mixing the class mark and class width. Plotting the ogive against the class mid-point instead of the upper limit.

> **🧠 Mnemonic — Parts of a table**
> **"T-C-S-B-H-F-S" — "The Cat Sat Beside Her Fat Sister"**
> T — Title (and Table number)
> C — Caption
> S — Stub
> B — Body
> H — Head note
> F — Footnote
> S — Source note
> *Why it sticks:* a silly sentence in the same order as the table from top to bottom.

> **🧠 Mnemonic — Graphs of a frequency distribution**
> **"H-P-C-O"**
> H — Histogram
> P — Polygon
> C — Curve
> O — Ogive
> *Why it sticks:* "Hot Pizza Cools Off" — from bars to the cumulative line.

---

### 3. Measures of Central Tendency

**Definition.** A **measure of central tendency** (average) is a single value that represents the whole distribution and shows where the data cluster.

**Arithmetic mean (AM).**
- Individual series: x̄ = Σx ÷ n.
- Discrete series: x̄ = Σfx ÷ N, where N = Σf.
- Continuous series (direct method): x̄ = Σfm ÷ N, m = class mark.
- Step-deviation method: x̄ = A + (Σfd ÷ N) × h, where d = (m − A) ÷ h and A = assumed mean.
- **Weighted mean:** x̄w = Σwx ÷ Σw.
- **Combined mean:** x̄12 = (n1·x̄1 + n2·x̄2) ÷ (n1 + n2).
- Property: Σ(x − x̄) = 0.

**Worked example (AM).** Continuous series: class 0–10, 10–20, 20–30, 30–40; f = 5, 8, 12, 5. m = 5, 15, 25, 35; fm = 25, 120, 300, 175; Σfm = 620; N = 30. Mean = 620 ÷ 30 = 20.67. Weighted: marks 60, 70, 80 with weights 1, 2, 3: Σwx = 60 + 140 + 240 = 440; Σw = 6; mean = 73.33. Combined: 20 students with mean 50 and 30 with mean 60: (1,000 + 1,800) ÷ 50 = 56.

**Median.** The middle value when the data are arranged in order.
- Individual/discrete: size of the (N + 1) ÷ 2-th item.
- Continuous: Median = L + [(N/2 − c.f.) ÷ f] × h, where L = lower limit of the median class, c.f. = cumulative frequency before it, f = frequency of the median class.
- **Quartiles:** Q1 = L + [(N/4 − c.f.) ÷ f] × h; Q3 = L + [(3N/4 − c.f.) ÷ f] × h. Similarly deciles and percentiles.
- **Graphical:** the intersection of the less-than and more-than ogives (its abscissa is the median).

**Worked example (median).** Same data: cumulative frequency 5, 13, 25, 30. N/2 = 15 → median class 20–30; L = 20, c.f. = 13, f = 12, h = 10. Median = 20 + (15 − 13) ÷ 12 × 10 = 21.67. Q1: N/4 = 7.5 → class 10–20; Q1 = 10 + (7.5 − 5) ÷ 8 × 10 = 13.13.

**Mode.** The most frequent value.
- Continuous: Mode = L + [(f1 − f0) ÷ (2f1 − f0 − f2)] × h, where f1 = frequency of the modal class, f0 = frequency before it, f2 = after it.
- **Empirical relation:** Mode = 3 Median − 2 Mean (for a moderately skewed distribution).

**Worked example (mode).** Modal class 20–30 (f1 = 12); f0 = 8; f2 = 5. Mode = 20 + (12 − 8) ÷ (24 − 8 − 5) × 10 = 20 + 4/11 × 10 = 23.64. Check: 3(21.67) − 2(20.67) = 23.67, very close.

**Geometric mean (GM)** = (x1·x2·…·xn)^(1/n); used for ratios, rates and growth. For two numbers, GM = √(xy): GM of 2 and 8 = 4.
**Harmonic mean (HM)** = n ÷ Σ(1/x); used for rates such as speed. HM of 2 and 4 = 2 ÷ (1/2 + 1/4) = 2.67.
Relation: AM ≥ GM ≥ HM.

**Merits and limitations.**

| Average | Merits | Limitations |
|---|---|---|
| Mean | Rigidly defined; uses all items; amenable to algebra | Affected by extremes; not usable for open-end classes without assumption |
| Median | Not affected by extremes; usable with open-end classes; graphically found | Not based on all items; needs arrangement |
| Mode | Easy; shows the most common; not affected by extremes | May be ill-defined/multiple; not algebraic |
| GM | Based on all items; suited to ratios | Cannot be used with zero/negative values |
| HM | Based on all items; suited to rates | Affected by small items; complicated |

**Common errors.** Using the class limit instead of the class mark. Using the (N + 1)/2 rule in a continuous series (use N/2). Forgetting to check that the cumulative frequency is "just greater than N/2". Using the mode formula without arranging the classes of equal width.

> **🧠 Mnemonic — Averages**
> **"M³GH" — "Mean, Median, Mode, Geometric, Harmonic"**
> Mean, Median, Mode — positional trio
> G — Geometric (growth, ratios)
> H — Harmonic (speed, rates)
> *Why it sticks:* the order from common to special averages.

> **🧠 Mnemonic — Median formula**
> **"L + (N/2 − cf) over f times h"**
> L — Lower limit of median class
> N/2 − cf — how far we must move into the class
> f — class frequency
> h — class width
> *Why it sticks:* "Lazy Nobody Cares For Hard work" gives L, N/2, cf, f, h in order.

> **🧠 Mnemonic — Empirical relation**
> **"Mode = 3 Median − 2 Mean"**
> *Why it sticks:* "Mode is Three Median minus Two Mean" — the multipliers are 3 then 2, with Median first and Mean second.

---

### 4. Measures of Dispersion

**Definition.** **Dispersion** is the extent to which the observations scatter around a central value. An **absolute measure** carries the unit of the data; a **relative measure** (coefficient) is a pure number used for comparison.

**Range.** Range = L − S (largest minus smallest); Coefficient of range = (L − S) ÷ (L + S).

**Quartile deviation (QD).** QD = (Q3 − Q1) ÷ 2; Coefficient of QD = (Q3 − Q1) ÷ (Q3 + Q1).

**Mean deviation (MD).** MD about mean = Σ|x − x̄| ÷ n (or Σf|x − x̄| ÷ N); MD about median = Σ|x − M| ÷ n; Coefficient of MD = MD ÷ the average used. MD is least when taken about the median.

**Standard deviation (SD) and variance.**
- σ = √[Σ(x − x̄)² ÷ n]; Variance = σ².
- Discrete/continuous: σ = √[Σf(x − x̄)² ÷ N] = √[Σfx²/N − (Σfx/N)²].
- Step-deviation: σ = h × √[Σfd²/N − (Σfd/N)²].
- Properties: not changed by a change of origin, changed by a change of scale.

**Coefficient of variation (CV).** CV = (σ ÷ x̄) × 100. The series with the lower CV is more consistent (less variable).

**Lorenz curve.** A graph for the distribution of income or wealth. Plot the cumulative percentage of population (X-axis) against the cumulative percentage of income (Y-axis). The 45° line is the line of equal distribution; the farther the curve sags away, the more the inequality.

**Worked example.** Data 2, 4, 6, 8, 10. Mean = 6. Deviations: −4, −2, 0, 2, 4; squares 16, 4, 0, 4, 16, Σ = 40. Variance = 40 ÷ 5 = 8; SD = √8 = 2.83. Range = 10 − 2 = 8; coefficient = 8 ÷ 12 = 0.67. MD about mean = (4 + 2 + 0 + 2 + 4) ÷ 5 = 2.4. Q1 = 3 (size of 1.5th item), Q3 = 9 (4.5th item); QD = 3; coefficient = 6 ÷ 12 = 0.5. CV = 2.83 ÷ 6 × 100 = 47.1%.
Compare: Firm A has mean 50 with SD 10 (CV 20%); Firm B mean 80 with SD 20 (CV 25%). A is more consistent.

**Common errors.** Taking SD with n − 1 in a population problem. Using absolute SD to compare series with different units. Ignoring signs inside the MD (take modulus).

> **🧠 Mnemonic — Measures of dispersion**
> **"R-Q-M-S-C"** — "Rabbits Quietly Make Sound Choices"
> R — Range
> Q — Quartile deviation
> M — Mean deviation
> S — Standard deviation
> C — Coefficient of variation
> *Why it sticks:* from the crudest measure to the most refined.

> **🧠 Mnemonic — SD formula**
> **"Root of mean of squares minus square of mean"**
> σ = √[ Σfx²/N − (Σfx/N)² ]
> *Why it sticks:* "RMS − SM": mean of squares first, then subtract the square of the mean.

---

### 5. Correlation

**Definition.** **Correlation** is the statistical relationship between two variables such that a change in one is accompanied by a change in the other.

**Types.**
1. **Positive** (both move in the same direction) and **negative** (opposite directions).
2. **Linear** (constant ratio of change, a straight line) and **non-linear** (curvilinear).
3. Simple, partial and multiple (by number of variables).

**Scatter diagram.** The pairs (x, y) are plotted as dots. Rising dots → positive; falling → negative; no pattern → no correlation; tight on a line → high degree.

**Karl Pearson's coefficient of correlation (r).**
- r = Σ(x − x̄)(y − ȳ) ÷ √[Σ(x − x̄)² × Σ(y − ȳ)²] = Σdxdy ÷ √(Σdx² × Σdy²).
- Range: −1 ≤ r ≤ +1. r = +1 perfect positive; −1 perfect negative; 0 no linear relation. r is independent of the change of origin and scale (with the same sign of scale).

**Spearman's rank correlation (R).**
- R = 1 − [6Σd² ÷ n(n² − 1)], where d = difference of ranks.
- Used for qualitative variables or when ranks are given.
- Tied ranks: assign the average rank and add a correction m(m² − 1)/12 to Σd² for each tied group of m items.

**Interpretation.** About 0.7 to 1.0 strong; 0.3 to 0.7 moderate; below 0.3 weak (conventional guide; not an official GSEB cut-off).

**Correlation and causation.** Correlation does not imply causation. A high r may arise from a common cause, chance, or a third variable.

**Worked example (Pearson).** x: 1, 2, 3, 4, 5; y: 2, 4, 5, 4, 5. x̄ = 3; ȳ = 4. dx = −2, −1, 0, 1, 2; dy = −2, 0, 1, 0, 1. Σdxdy = 4 + 0 + 0 + 0 + 2 = 6; Σdx² = 10; Σdy² = 4 + 0 + 1 + 0 + 1 = 6. r = 6 ÷ √60 = 6 ÷ 7.746 = 0.77.
**Worked example (Spearman).** Ranks x: 1, 2, 3, 4, 5; ranks y: 2, 1, 4, 3, 5. d = −1, 1, −1, 1, 0; Σd² = 4. R = 1 − (6 × 4) ÷ (5 × 24) = 1 − 0.2 = 0.8.

**Common errors.** Using Σd² with unranked data. Reporting r outside −1 to +1. Confusing "no correlation" with "no relationship" (r = 0 can hide a curved relation). Reading causation into correlation.

> **🧠 Mnemonic — Properties of r**
> **"−1 to +1, Zero is None"**
> +1 — perfect positive
> −1 — perfect negative
> 0 — no linear correlation
> *Why it sticks:* a number line with the middle meaning "none".

> **🧠 Mnemonic — Spearman's formula**
> **"1 minus 6 d-squared over n n-squared-minus-one"**
> R = 1 − 6Σd² ÷ n(n² − 1)
> *Why it sticks:* chant "one minus six dee-square on n into n square minus one".

---

### 6. Index Numbers

**Definition.** An **index number** is a statistical measure showing the average relative change in a variable (price, quantity, value) over time or place against a base period taken as 100.

**Meaning and uses.** Barometers of the economy; measure inflation and the cost of living; used in wage and dearness-allowance fixation, policy-making, deflating national income, and comparing production.

**Simple index numbers.**
1. *Simple aggregative:* P01 = (Σp1 ÷ Σp0) × 100.
2. *Simple average of price relatives:* P01 = Σ(p1/p0 × 100) ÷ n.

**Weighted index numbers.**
1. **Laspeyres (base-year weights):** P01 = (Σp1q0 ÷ Σp0q0) × 100.
2. **Paasche (current-year weights):** P01 = (Σp1q1 ÷ Σp0q1) × 100.
3. **Fisher's ideal:** P01 = √(Laspeyres × Paasche) — the geometric mean of the two; satisfies the time-reversal and factor-reversal tests.
(Laspeyres tends to overstate and Paasche to understate the true change.)

**Worked example.** Two items. Base price p0: 10, 20; current p1: 15, 24; base quantity q0: 4, 2; current q1: 5, 3.
- Σp0q0 = 40 + 40 = 80; Σp1q0 = 60 + 48 = 108. Laspeyres = 108 ÷ 80 × 100 = 135.
- Σp0q1 = 50 + 60 = 110; Σp1q1 = 75 + 72 = 147. Paasche = 147 ÷ 110 × 100 = 133.64.
- Fisher = √(135 × 133.64) = √18,041 ≈ 134.3.
- Simple aggregative = (15 + 24) ÷ (10 + 20) × 100 = 130.

**Consumer Price Index (CPI) / cost-of-living index.**
- Aggregate expenditure method: CPI = (Σp1q0 ÷ Σp0q0) × 100.
- Family budget method: CPI = ΣWI ÷ ΣW, where I = (p1/p0) × 100, W = p0q0 (the weight).
- Example: items with indices 120 and 150 and weights 3 and 2: (360 + 300) ÷ 5 = 132.
- Used to fix dearness allowance and measure inflation for the consumer.

**Wholesale price index (WPI).** Measures the change in the prices of goods traded in bulk at the wholesale level (in India, the Office of the Economic Adviser, DPIIT, publishes it). It excludes services and the retail margin.
**Index of industrial production (IIP).** Measures the change in the volume of industrial output relative to the base.

**Inflation and index numbers.** Rate of inflation = [(Index in current year − Index in previous year) ÷ Index in previous year] × 100. A rising index signals inflation. Real wage = (Money wage ÷ CPI) × 100.

**Limitations.** Choice of base year, commodities and weights is subjective; sampling errors; formula errors; they cannot be an exact measure for all groups; base-year changes; quality changes are ignored.

> ⚠️ Unverified — the current base years of the CPI, WPI and IIP series in India are revised periodically; this book gives the method, not a particular base year.

**Common errors.** Using q1 weights for Laspeyres. Forgetting to multiply by 100. Taking Fisher as an arithmetic mean. Confusing WPI with CPI.

> **🧠 Mnemonic — Laspeyres vs Paasche**
> **"L for Legacy (base year), P for Present (current year)"**
> L — Laspeyres uses base-year (q0) weights: Σp1q0 / Σp0q0
> P — Paasche uses current-year (q1) weights: Σp1q1 / Σp0q1
> F — Fisher is the geometric mean of the two
> *Why it sticks:* "L for Legacy (old), P for Present".

> **🧠 Mnemonic — Index number types**
> **"S-W-C-W-I"** — "Simple, Weighted, Consumer, Wholesale, Industrial"
> S — Simple
> W — Weighted
> C — CPI
> W — WPI
> I — IIP
> *Why it sticks:* from the basic to the economy's three barometers.

---

### 7. Probability (introductory)

**Definition.** **Probability** is the numerical measure of the likelihood that an event will occur, between 0 (impossible) and 1 (certain).

**Basic terms.**
1. **Random experiment** — an experiment whose outcome cannot be predicted with certainty but whose possible outcomes are known (tossing a coin, rolling a die).
2. **Sample space (S)** — set of all possible outcomes (die: {1, 2, 3, 4, 5, 6}).
3. **Event** — a subset of the sample space. Types: simple, compound, sure, impossible, mutually exclusive, exhaustive, independent, complementary.

**Definitions.**
1. **Classical:** P(A) = number of favourable outcomes ÷ total number of equally likely outcomes = m/n.
2. **Empirical (relative frequency):** P(A) = number of times A occurred ÷ total number of trials, for a large number of trials.
Properties: 0 ≤ P(A) ≤ 1; P(S) = 1; P(Ā) = 1 − P(A).

**Addition rule.**
- Mutually exclusive: P(A or B) = P(A) + P(B).
- General: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

**Multiplication rule (outline).**
- Independent events: P(A and B) = P(A) × P(B).
- General: P(A ∩ B) = P(A) × P(B | A).

**Worked example.** A die is rolled: P(even) = 3/6 = 1/2. A card is drawn from 52: P(king or heart) = 4/52 + 13/52 − 1/52 = 16/52 = 4/13. Two coins are tossed: P(both heads) = 1/2 × 1/2 = 1/4. A factory tests 500 bulbs and finds 20 defective: empirical P(defective) = 20/500 = 0.04.

**Common errors.** Adding probabilities of events that are not mutually exclusive without subtracting the overlap. Treating dependent events as independent. Giving a probability greater than 1 or negative.

> **🧠 Mnemonic — Addition vs multiplication**
> **"OR adds, AND multiplies"**
> OR — add: P(A) + P(B) (subtract the overlap if not exclusive)
> AND — multiply: P(A) × P(B) (for independent events)
> *Why it sticks:* "OR = +, AND = ×" — a pair of one-liners.

---

### 8. Interpolation and Extrapolation

**Definition.** **Interpolation** is estimating an unknown value that lies within the range of the given data; **extrapolation** is estimating a value outside the range.

**Assumptions.**
1. There is no sudden jump or fall in the values (continuity).
2. The values change in a regular manner, i.e. a definite trend is present and given by a polynomial.
3. Values of the independent variable are equally spaced (for the binomial and Newton's methods).
4. No outside influences (wars, floods) distort the trend.

**Binomial expansion method.** Use when the independent variable (usually the year) has equal intervals and one or more values are missing. If n values are known (and the number of terms is n + 1 with the missing one included), expand (y − 1)^n = 0 and substitute the known values. For one missing value with four known values: y4 − 4y3 + 6y2 − 4y1 + y0 = 0. For two known values (three terms): y2 − 2y1 + y0 = 0.

**Worked example.** Production (thousand tonnes): 2000 = 10, 2001 = 12, 2002 = 15, 2003 = missing, 2004 = 25. Treat years as y0, y1, y2, y3, y4 and use (y − 1)^4 = 0:
y4 − 4y3 + 6y2 − 4y1 + y0 = 0 → 25 − 4y3 + 90 − 48 + 10 = 0 → 77 = 4y3 → y3 = 19.25.
So production in 2003 ≈ 19.25 thousand tonnes.

**Newton's method (in outline).** For equally spaced x, Newton's forward-difference formula estimates y at x = x0 + ph:
y = y0 + pΔy0 + [p(p − 1)/2!]Δ²y0 + [p(p − 1)(p − 2)/3!]Δ³y0 + …, where Δ is the forward difference and p = (x − x0) ÷ h. It is used for a value near the beginning of the table (the backward formula for the end).

**Extrapolation caution.** Reliability falls as the point moves farther from the data.

**Common errors.** Applying the binomial method to unequally spaced years. Using the wrong power for the number of known values. Expecting a unique answer for a non-polynomial trend.

> **🧠 Mnemonic — Binomial expansion coefficients (Pascal's triangle)**
> **"1 · 1 1 · 1 2 1 · 1 3 3 1 · 1 4 6 4 1"**
> (y − 1)^1: y1 − y0
> (y − 1)^2: y2 − 2y1 + y0
> (y − 1)^3: y3 − 3y2 + 3y1 − y0
> (y − 1)^4: y4 − 4y3 + 6y2 − 4y1 + y0
> *Why it sticks:* each row of Pascal's triangle with signs alternating, starting positive on the highest y.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Probability sampling methods | SSSC | Simple random, Systematic, Stratified, Cluster |
| 2 | Limitations of statistics | AQAMS | Aggregates, Quantitative, Average truth, Misuse, Specialist |
| 3 | Parts of a table | The Cat Sat Beside Her Fat Sister | Title, Caption, Stub, Body, Head note, Footnote, Source note |
| 4 | Graphs of frequency distribution | H-P-C-O | Histogram, Polygon, Curve, Ogive |
| 5 | Averages | M³GH | Mean, Median, Mode, Geometric, Harmonic |
| 6 | Median formula | L + (N/2 − cf)/f × h | Lower limit, half total, cumulative frequency, frequency, width |
| 7 | Empirical relation | Mode = 3 Median − 2 Mean | For moderately skewed data |
| 8 | Measures of dispersion | R-Q-M-S-C | Range, QD, MD, SD, CV |
| 9 | SD formula | RMS − SM | Mean of squares minus square of mean, then root |
| 10 | Range of r | −1 to +1, Zero is None | Perfect negative to perfect positive |
| 11 | Spearman's formula | 1 − 6Σd² / n(n²−1) | Rank correlation |
| 12 | Laspeyres vs Paasche | L = Legacy, P = Present | Base-year vs current-year weights |
| 13 | Index number types | S-W-C-W-I | Simple, Weighted, CPI, WPI, IIP |
| 14 | Addition and multiplication rules | OR adds, AND multiplies | Probability rules |
| 15 | Binomial expansion coefficients | Pascal's triangle | 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1 |

---

## Sources
- Statistics, Standard 11, Gujarat State School Textbook Board (GSSTB).
- Standard references for formulas: Gupta, S.P., *Statistical Methods*; NCERT *Statistics for Economics* (Class 11) for cross-checking definitions.
- Parent syllabus file: `01-School/Class-11/State/GJ-Gujarat/GJ_Class-11_Commerce.md` §3.3.
