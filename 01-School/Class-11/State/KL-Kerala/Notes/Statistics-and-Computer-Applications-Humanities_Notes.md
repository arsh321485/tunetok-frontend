---
notes_for: school|KL|Class-11|Humanities-Arts
board: Kerala State Board (SCERT Kerala / DHSE)
level: Class 11 (Higher Secondary First Year, Plus One), Humanities
subject: Statistics (Humanities) and Computer Applications (Humanities)
textbook: Statistics (Humanities) and Computer Applications (Humanities), SCERT Kerala, revised 2026
session: 2026-27
mnemonic_count: 25
last_written: 2026-10-11
---

# Kerala Class 11 (Humanities) — Statistics and Computer Applications: Complete Study Notes
*Based on Section 3.7 of `../KL_Class-11_Humanities-Arts.md` · Textbooks: SCERT Kerala Humanities editions (revised 2026)*

## How to use these notes
Two `##` sections follow: **Statistics (Humanities)** and **Computer Applications (Humanities)**. Each item in the syllabus "core content" has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and a Mnemonic. Mnemonics are decoded directly below the trigger and gathered in the § Mnemonics Master List. Assessment for both subjects: TE 60 + PE 20 + CE 20.

> ⚠️ Unverified — The notes follow the syllabus core-content list and standard textbook theory. The exact chapter order, titles and any Kerala-specific data in the 2026 SCERT books were not available for checking; confirm against the textbook. Programming examples use Python-style and C++-style syntax as commonly met in Kerala Plus One; if your textbook uses a different language, the logic carries over.

---

## Statistics (Humanities)

### S1 Nature and scope of statistics in social science

**Definition.** **Statistics** is the science of collecting, organising, presenting, analysing and interpreting numerical data to support decisions. In the plural sense, statistics are the numerical facts themselves; in the singular sense, it is the method.

**Key facts**
1. Characteristics of statistics (plural sense): aggregates of facts, affected by many causes, numerically expressed, reasonably accurate, collected systematically for a predetermined purpose, placed in relation to each other.
2. Branches: **descriptive** (summarise data: averages, graphs) and **inferential** (draw conclusions about a population from a sample).
3. Scope in social science: economics (national income, prices), sociology (family size, crime), political science (election results), geography (rainfall, population), psychology (test scores), history (census trends).
4. Functions: simplification of complex data, comparison, formulation of policy, forecasting, testing hypotheses.
5. Limitations: studies aggregates not individuals, true only on average, deals with quantitative data only, can be misused.

**Rules.** A statistical study moves through: define problem, collect data, organise, present, analyse, interpret.

**Worked example.** "The average literacy rate of Kerala is higher than that of India" is a statistical statement because it is numerical, about a group, and comparative. "Ravi is tall" is not, because it is a single, non-numerical remark.

**Common errors.** Treating one data point as "statistics"; claiming statistics proves individual cases; forgetting that conclusions are only true on average.

> **🧠 Mnemonic — Steps of a statistical study**
> **CCOPAI**
> C — Collection
> C — Classification (organising)
> O — Organisation into tables
> P — Presentation (graphs)
> A — Analysis
> I — Interpretation
> *Why it sticks:* "Collect, Classify, Organise, Present, Analyse, Interpret" is the natural order of a survey report.

### S2 Collection, classification and presentation of data

**Overview.** Raw data pass through three stages: gathering (S2a), grouping (S2b) and display (S2c). The order matters: you cannot classify what you have not collected, nor chart what you have not classified.

#### S2a Collection of data

**Definition.** **Data collection** is gathering raw facts for a study. **Primary data** is collected first-hand by the investigator; **secondary data** is already collected by someone else and is used again.

**Key facts**
1. Methods of primary collection: direct personal interview, indirect oral interview, questionnaire/schedule (by mail or enumerators), observation, telephone/online surveys.
2. Secondary sources: published (Census of India, Economic Review of Kerala, NSSO/NSO reports, RBI bulletins) and unpublished (office records).
3. **Census** (complete enumeration) covers every unit; **sample survey** covers a part. Census is accurate but costly and slow; sampling is cheap and fast.
4. Qualities of a good questionnaire: short, clear, unambiguous questions, logical order, no leading or personal questions.
5. **Pilot survey** tests the questionnaire on a small group before the main survey.
6. Population (universe) = whole group studied; sample = part selected.

**Worked example.** A student collects the heights of classmates with a tape: primary data. She then uses the Census 2011 literacy table: secondary data.

**Common errors.** Confusing "schedule" (filled by the enumerator) with "questionnaire" (filled by the respondent); assuming secondary data needs no checking for suitability and accuracy.

> **🧠 Mnemonic — Primary data methods**
> **I-Q-O-T**
> I — Interview (direct/indirect)
> Q — Questionnaire/schedule
> O — Observation
> T — Telephone/online survey
> *Why it sticks:* "I Quit Out of Trouble" — each word starts with the method.

#### S2b Classification of data

**Definition.** **Classification** is arranging data into groups or classes according to common characteristics. A **frequency distribution** shows how many observations fall in each class.

**Key facts**
1. Bases: geographical, chronological, qualitative (attributes: sex, religion), quantitative (heights, marks).
2. **Variable**: a measurable characteristic. **Discrete** takes isolated values (number of children); **continuous** takes any value in a range (height).
3. Class limits (lower, upper); **class interval** = upper − lower limit; **class mark (mid-value)** = (lower + upper)/2.
4. **Exclusive** method: upper limit of one class = lower limit of next, and the upper limit is excluded (10–20, 20–30). **Inclusive** method: both limits included (10–19, 20–29); convert to exclusive by subtracting 0.5 from lower and adding 0.5 to upper limits.
5. **Cumulative frequency**: less-than and more-than types.
6. Number of classes roughly 5 to 15; Sturges' rule k = 1 + 3.322 log10 N.

**Rules.** Width = Range / number of classes, where Range = largest − smallest value.

**Worked example.** Marks of 20 students: 12, 25, 31, 18, 44, 37, 22, 29, 15, 41, 33, 27, 19, 38, 46, 24, 30, 35, 21, 28. Range = 46 − 12 = 34; take classes of width 10 (exclusive): 10–20: 12, 18, 15, 19 = 4; 20–30: 25, 22, 29, 27, 24, 21, 28 = 7; 30–40: 31, 37, 33, 38, 30, 35 = 6; 40–50: 44, 41, 46 = 3. Total = 4 + 7 + 6 + 3 = 20. Classes begin at 10 because the smallest value is 12.

**Common errors.** Placing a boundary value (30) in the lower class under the exclusive method — it belongs to the next class; leaving gaps between inclusive classes when computing boundaries.

> **🧠 Mnemonic — Bases of classification**
> **GCQQ**
> G — Geographical
> C — Chronological
> Q — Qualitative
> Q — Quantitative
> *Why it sticks:* "Get Classes Quickly, Quietly."

#### S2c Presentation of data

**Definition.** **Presentation** displays classified data as tables, diagrams and graphs for quick understanding.

**Key facts**
1. **Tabulation** parts: table number, title, caption (column heads), stub (row heads), body, head note, footnote, source note.
2. Diagrams: simple, multiple and component (sub-divided) **bar diagrams**; **pie diagram** (angle = value/total × 360°); pictograms.
3. Graphs of frequency distributions: **histogram** (adjacent rectangles, continuous classes, area proportional to frequency), **frequency polygon** (join mid-points), **frequency curve**, **ogive** (cumulative frequency curve; less-than and more-than).
4. Median can be read from the intersection of the two ogives.
5. **Time series** data are shown on a line graph.

**Rules.** Pie: angle of a sector = (component / total) × 360°.

**Worked example.** Household spending of ₹10,000: food 4,000, rent 2,500, education 2,000, others 1,500. Angles: food 4000/10000 × 360 = 144°; rent 90°; education 72°; others 54°. Sum = 144 + 90 + 72 + 54 = 360°.

**Common errors.** Leaving gaps between histogram bars; plotting ogive at class mid-points instead of upper (less-than) limits; unequal bar widths.

> **🧠 Mnemonic — Parts of a table**
> **TCSBHFS**
> T — Title (with number)
> C — Caption
> S — Stub
> B — Body
> H — Head note
> F — Foot note
> S — Source note
> *Why it sticks:* "Tables Can Show Big Helpful Facts, Sourced."

### S3 Measures of central tendency and dispersion

**Definition.** A **measure of central tendency (average)** is a single value representing the centre of a distribution. A **measure of dispersion** shows how far values are spread about that centre.

#### Central tendency

**Key facts**
1. **Arithmetic mean** (x̄): sum of values / number of values. Properties: sum of deviations from the mean is zero; affected by extreme values.
2. **Median**: middle value of the ordered data; not affected by extremes; best for skewed data.
3. **Mode**: most frequent value; a distribution may have no mode or several.
4. **Geometric mean** (growth rates, index numbers) and **harmonic mean** (average of rates such as speed) are other means.
5. Empirical relation for moderately skewed data: Mode = 3 Median − 2 Mean.
6. Positional averages: quartiles Q1, Q3, deciles, percentiles.

**Rules / formulas**
- Individual: x̄ = Σx / n. Discrete: x̄ = Σfx / Σf. Continuous: x̄ = Σfm / Σf (m = mid-value). Step-deviation: x̄ = A + (Σfd / Σf) × h, where d = (m − A)/h.
- Median (individual): value at (n+1)/2 th position in ordered data. Continuous: Median = L + [(N/2 − cf)/f] × h.
- Mode (continuous): Mode = L + [(f1 − f0)/(2f1 − f0 − f2)] × h.
  (L = lower limit of the median/modal class, cf = cumulative frequency before it, f = its frequency, h = width, f0/f2 = frequencies of the classes before/after the modal class.)

**Worked example (median and mean).** Marks: class 0–10, 10–20, 20–30, 30–40, 40–50 with f = 5, 8, 15, 16, 6 (N = 50).
Mid-values m: 5, 15, 25, 35, 45. fm: 25, 120, 375, 560, 270; Σfm = 1350. Mean = 1350/50 = 27.
Cumulative f: 5, 13, 28, 44, 50. N/2 = 25 lies in 20–30 (cf before = 13, f = 15). Median = 20 + (25 − 13)/15 × 10 = 20 + 8 = 28.
Modal class = 30–40 (f1 = 16, f0 = 15, f2 = 6). Mode = 30 + (16 − 15)/(32 − 15 − 6) × 10 = 30 + 10/11 = 30.91.

#### Dispersion

**Key facts**
1. **Range** = L − S; coefficient = (L − S)/(L + S).
2. **Quartile deviation** QD = (Q3 − Q1)/2; coefficient = (Q3 − Q1)/(Q3 + Q1).
3. **Mean deviation** about mean/median = Σ|x − A| / n.
4. **Standard deviation** σ = √[Σ(x − x̄)²/n] = √[Σx²/n − x̄²]; **variance** = σ². Not affected by change of origin, but affected by change of scale.
5. **Coefficient of variation** CV = (σ / x̄) × 100; the series with the smaller CV is more consistent. Coefficient of dispersion is unit-free, so it allows comparison across different units.

**Worked example (SD).** Data: 2, 4, 4, 4, 5, 5, 7, 9. n = 8, Σx = 40, x̄ = 5. Deviations: −3, −1, −1, −1, 0, 0, 2, 4; squares: 9, 1, 1, 1, 0, 0, 4, 16; sum = 32. σ² = 32/8 = 4, σ = 2. CV = 2/5 × 100 = 40%.

**Common errors.** Taking the median position as n/2 for odd n; forgetting to arrange data in order; using class limits instead of mid-values; using SD of a sample with n instead of n − 1 in textbooks that define sample SD that way (the Plus One book generally uses n).

> **🧠 Mnemonic — Averages and their traits**
> **MMM = "Mean Median Mode"**
> Mean — Most affected by extremes
> Median — Middle position
> Mode — Most frequent
> *Why it sticks:* three M's; each defining word also starts with M.

> **🧠 Mnemonic — Measures of dispersion**
> **R-Q-M-S**
> R — Range
> Q — Quartile deviation
> M — Mean deviation
> S — Standard deviation
> *Why it sticks:* ordered from crudest (Range) to best (SD) — "Rarely Quit, Mostly Stay".

### S4 Correlation and regression

**Definition.** **Correlation** measures the strength and direction of a linear relationship between two variables. **Regression** gives the equation to estimate one variable from the other.

**Key facts**
1. Types: positive, negative, zero; linear and non-linear; simple and multiple.
2. **Scatter diagram** shows the pattern visually: upward slope = positive, downward = negative, shapeless = none.
3. Karl Pearson's coefficient r lies between −1 and +1; r = +1 perfect positive, r = −1 perfect negative, r = 0 no linear correlation. r is independent of change of origin and scale (positive scale).
4. **Spearman's rank correlation** ρ is used for ranked or qualitative data.
5. Two regression lines: **y on x** (estimate y from x) and **x on y**. Both pass through (x̄, ȳ). If r = ±1 the lines coincide; if r = 0 they are perpendicular.
6. Regression coefficients: byx = r σy/σx, bxy = r σx/σy; **r² = byx × bxy**, and byx, bxy and r all have the same sign.
7. Correlation does not imply causation.

**Rules / formulas**
- r = [nΣxy − ΣxΣy] / √{[nΣx² − (Σx)²][nΣy² − (Σy)²]}
- Spearman: ρ = 1 − 6Σd² / [n(n² − 1)], d = rank difference.
- Line y on x: y − ȳ = byx (x − x̄), with byx = [nΣxy − ΣxΣy]/[nΣx² − (Σx)²].

**Worked example.** x: 1, 2, 3, 4, 5; y: 2, 4, 5, 4, 5. n = 5, Σx = 15, Σy = 20, Σxy = 2 + 8 + 15 + 16 + 25 = 66, Σx² = 55, Σy² = 4 + 16 + 25 + 16 + 25 = 86.
Numerator = 5×66 − 15×20 = 330 − 300 = 30. Denominator = √[(5×55 − 225)(5×86 − 400)] = √(50 × 30) = √1500 = 38.73. r = 30/38.73 = 0.775 (strong positive).
byx = 30/50 = 0.6; x̄ = 3, ȳ = 4; line: y − 4 = 0.6(x − 3), i.e. y = 0.6x + 2.2. Estimate at x = 6: y = 5.8.
Rank example: d = 1, 0, 2, 1, 2 gives Σd² = 10; ρ = 1 − 60/(5×24) = 0.5.

**Common errors.** Reading r = 0 as "no relationship" (only no linear one); mixing up the two regression lines; r outside [−1, 1]; confusing correlation with causation.

> **🧠 Mnemonic — Range of r**
> **"Minus one to plus one"**
> −1 — perfect negative
> 0 — none
> +1 — perfect positive
> *Why it sticks:* a thermometer image: cold (−1), mild (0), hot (+1).

### S5 Index numbers

**Definition.** An **index number** is a statistical measure showing the relative change in a variable (price, quantity, value) over time or place, compared with a **base period** taken as 100.

**Key facts**
1. Types: price index, quantity index, value index.
2. Methods: **simple aggregate**, simple average of price relatives, **weighted aggregate** (Laspeyres, Paasche, Fisher), weighted average of relatives.
3. **Laspeyres** uses base-year quantities (q0) as weights; **Paasche** uses current-year quantities (q1); **Fisher's ideal** = geometric mean of the two.
4. Uses: Consumer Price Index (CPI) measures cost of living and inflation; Wholesale Price Index (WPI); Index of Industrial Production (IIP); Sensex for share prices.
5. **Base shifting**: new index = old index / index of new base year × 100. **Deflating**: real income = money income / price index × 100.
6. Tests of adequacy: time reversal and factor reversal tests; Fisher satisfies both.

> ⚠️ Unverified — The India-specific base years of CPI/WPI/IIP change periodically; check current official values before quoting.

**Rules / formulas**
- Simple aggregate index P01 = (Σp1 / Σp0) × 100.
- Laspeyres P01 = (Σp1q0 / Σp0q0) × 100. Paasche P01 = (Σp1q1 / Σp0q1) × 100. Fisher = √(Laspeyres × Paasche).

**Worked example.** Item A: p0 = 10, q0 = 5, p1 = 12, q1 = 6. Item B: p0 = 20, q0 = 2, p1 = 25, q1 = 3.
Σp1q0 = 12×5 + 25×2 = 110; Σp0q0 = 50 + 40 = 90. Laspeyres = 110/90 × 100 = 122.2.
Σp1q1 = 72 + 75 = 147; Σp0q1 = 60 + 60 = 120. Paasche = 147/120 × 100 = 122.5.
Fisher = √(122.2 × 122.5) = 122.4. Prices rose about 22%.

**Common errors.** Using q1 in Laspeyres; dividing by current instead of base values; forgetting ×100; saying base year index is 1 instead of 100.

> **🧠 Mnemonic — Laspeyres vs Paasche weights**
> **"L = Last-year's old, P = Present"**
> L — Laspeyres, base-year (old) quantities
> P — Paasche, present-year quantities
> F — Fisher, geometric mean of both
> *Why it sticks:* the first letter tells the weight year.

### S6 Time series

**Definition.** A **time series** is a set of observations of a variable recorded at successive, equally spaced points of time.

**Key facts**
1. Components: **Secular trend (T)**, **Seasonal variation (S)**, **Cyclical variation (C)**, **Irregular/random variation (I)**.
2. Models: additive Y = T + S + C + I; multiplicative Y = T × S × C × I.
3. Trend measurement: freehand, semi-average, **moving average**, least squares.
4. Seasonal variation repeats within a year (monsoon rainfall, Onam sales); cyclical lasts more than a year (business cycles); irregular variation is unpredictable (floods, strikes).
5. Uses: forecasting, planning, comparing patterns.

**Rules.** 3-year moving average: add three consecutive values, divide by 3, place against the middle year. Odd-period averages need no centring; even-period averages must be centred.
Least squares trend: Y = a + bX, with a = ΣY/n and b = ΣXY/ΣX² when X is measured from the middle (ΣX = 0).

**Worked example.** Sales 20, 24, 22, 28, 30 (years 1 to 5). 3-yr moving totals: 66, 74, 80; averages: 22.0 (yr 2), 24.67 (yr 3), 26.67 (yr 4). First and last years have no value.
Least squares, X = −2, −1, 0, 1, 2: ΣY = 124, a = 24.8; ΣXY = −40 − 24 + 0 + 28 + 60 = 24; ΣX² = 10; b = 2.4. Trend Y = 24.8 + 2.4X; forecast for year 6 (X = 3) = 32.0.

**Common errors.** Losing the end values and reporting them anyway; calling a festival-season peak "cyclical"; mixing the additive and multiplicative models.

> **🧠 Mnemonic — Components of time series**
> **TSCI**
> T — Trend
> S — Seasonal
> C — Cyclical
> I — Irregular
> *Why it sticks:* "Time Shows Clear Intervals" — rhymes with the abbreviation.

### S7 Vital statistics and demographic measures

**Definition.** **Vital statistics** are numerical records of vital events in a population: births, deaths, marriages, divorces and migration. **Demography** studies population size, structure and change.

**Key facts**
1. Sources: Census (every 10 years; first synchronous census 1881, independent India's first 1951), Civil/Sample Registration System (registration of births and deaths), National Family Health Survey.
2. **Crude Birth Rate (CBR)** = (births in a year / mid-year population) × 1000.
3. **Crude Death Rate (CDR)** = (deaths in a year / mid-year population) × 1000.
4. **Natural growth rate** = CBR − CDR (per 1000), ignoring migration.
5. **Infant Mortality Rate (IMR)** = (deaths of children under 1 year / live births in the year) × 1000.
6. **General Fertility Rate (GFR)** = (births / women aged 15–49) × 1000. **Total Fertility Rate (TFR)**: average number of children a woman would bear during her reproductive life.
7. **Maternal Mortality Ratio (MMR)** = (maternal deaths / live births) × 100,000.
8. **Sex ratio** (India convention) = females per 1000 males. Kerala is the only major state with a sex ratio above 1000 (Census 2011: 1084).
9. Density of population = persons per sq km. Literacy rate = literates / population aged 7+ × 100 (Census convention).
10. Standardised death rate corrects for age structure when comparing populations; age-specific rates show variation by age.

> ⚠️ Unverified — Census 2011 Kerala figures (sex ratio 1084, literacy about 94%) are quoted from memory of published census data; confirm against the textbook table. Census 2021 was postponed, so 2011 remains the last full census in most textbooks.

**Worked example.** A town has mid-year population 50,000; births 1,200; deaths 400; infant deaths 36.
CBR = 1200/50000 × 1000 = 24. CDR = 400/50000 × 1000 = 8. Natural growth = 24 − 8 = 16 per 1000 = 1.6%.
IMR = 36/1200 × 1000 = 30 per 1000 live births.

**Common errors.** Dividing IMR by total population instead of live births; forgetting ×1000 (×100,000 for MMR); stating India's sex ratio as males per female.

> **🧠 Mnemonic — Demographic rates and their denominators**
> **BDIM**
> B — Birth rate: per 1000 mid-year population
> D — Death rate: per 1000 mid-year population
> I — Infant mortality: per 1000 live births
> M — Maternal mortality: per 100,000 live births
> *Why it sticks:* "Big Dials Indicate Mortality": only the last dial (M) jumps to 100,000.

### S8 Sampling

**Definition.** **Sampling** is selecting a part (**sample**) of a **population** so that conclusions about the whole can be drawn. A **parameter** describes the population; a **statistic** describes the sample.

**Key facts**
1. Why sample: saves time and cost, and is the only option when testing destroys the unit (bulbs, blood tests).
2. **Probability (random) sampling**: simple random (lottery, random number tables), systematic (every k-th item, k = N/n), stratified (population divided into homogeneous strata, random sample from each), cluster (whole groups chosen), multistage.
3. **Non-probability sampling**: convenience, judgement (purposive), quota, snowball.
4. **Sampling error**: difference between statistic and parameter, falls as sample size rises. **Non-sampling errors** (response, recording, non-response) occur even in a census.
5. **Bias**: a systematic error from poor design (for example, surveying only those found at a bus stop).
6. Sampling with replacement (SRSWR): N^n possible samples; without replacement (SRSWOR): NCn samples.

**Rules.** Sampling interval k = N/n. Probability of any one unit being selected in SRS = n/N.

**Worked example.** From a school of 600 students a systematic sample of 30 is needed. k = 600/30 = 20. Pick a random start between 1 and 20, say 7; sample: 7, 27, 47, … , 587 (30 values). For stratified sampling of 30 from 360 girls and 240 boys proportionally: girls 30 × 360/600 = 18; boys 30 × 240/600 = 12.
Number of SRSWOR samples of size 2 from N = 5: 5C2 = 10.

**Common errors.** Calling a convenience sample "random"; believing a larger biased sample is better than a small random one; confusing strata (homogeneous inside) with clusters (heterogeneous inside, similar to each other).

> **🧠 Mnemonic — Probability sampling methods**
> **SSSC-M**
> S — Simple random
> S — Systematic
> S — Stratified
> C — Cluster
> M — Multistage
> *Why it sticks:* "Three S's, a C and an M" — say "Sir Sees Students, Clearly, Mostly".

### S9 Elementary probability

**Definition.** **Probability** of an event A is P(A) = (number of outcomes favourable to A) / (total number of equally likely outcomes in the sample space), a number from 0 to 1.

**Key facts**
1. **Random experiment**: outcomes cannot be predicted with certainty (tossing a coin). **Sample space S**: set of all outcomes. **Event**: subset of S.
2. Types of events: sure (P = 1), impossible (P = 0), mutually exclusive (cannot occur together), exhaustive, independent, complementary.
3. 0 ≤ P(A) ≤ 1; P(S) = 1; P(∅) = 0.
4. **Complement**: P(A′) = 1 − P(A).
5. **Addition rule**: P(A ∪ B) = P(A) + P(B) − P(A ∩ B); for mutually exclusive events, P(A ∪ B) = P(A) + P(B).
6. **Multiplication rule** for independent events: P(A ∩ B) = P(A) × P(B). Conditional probability: P(A|B) = P(A ∩ B)/P(B).
7. Approaches: classical, empirical (relative frequency), subjective (axiomatic is the formal one).
8. Two dice: 36 outcomes; three coins: 8 outcomes; a deck: 52 cards (13 in each of 4 suits, 26 red, 12 face cards, 4 aces).

**Worked example.** Two dice thrown; find P(sum = 8): favourable (2,6), (3,5), (4,4), (5,3), (6,2) = 5, so P = 5/36. P(sum ≠ 8) = 31/36.
One card drawn from 52: P(king or heart). P(K) = 4/52, P(H) = 13/52, P(K ∩ H) = 1/52; P = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.
Two coins: P(both heads) = ½ × ½ = ¼.

**Common errors.** Treating "king or heart" as exclusive (the king of hearts is counted twice); multiplying probabilities of dependent events; listing (3,5) and (5,3) as the same outcome; answers larger than 1.

> **🧠 Mnemonic — Addition rule**
> **"OR means ADD, minus the overlap; AND means MULTIPLY (if independent)"**
> OR — add, subtract A ∩ B
> AND — multiply
> NOT — one minus
> *Why it sticks:* three keywords map to three operations: OR +, AND ×, NOT 1−.

### S10 Interpretation of official statistics

**Definition.** **Official statistics** are data collected, compiled and published by government agencies; **interpretation** means reading them critically, in context, to draw valid conclusions.

**Key facts**
1. Sources in India: Census of India (Registrar General), National Statistical Office (NSO) under the Ministry of Statistics and Programme Implementation (MoSPI), including national income estimates, CPI, IIP and the Periodic Labour Force Survey; Reserve Bank of India; Economic Survey; and, for Kerala, the Department of Economics and Statistics and the State Planning Board's *Economic Review*.
2. Kerala's official statistical agency: Directorate of Economics and Statistics (Thiruvananthapuram). Kerala Statistical Institute and the Centre for Development Studies are also notable data users and producers (⚠️ confirm institutional roles in the textbook).
3. Reading a table: check title, units (lakh, crore, per 1000), base year, period, source, definitions.
4. Real vs nominal values: adjust money values with a price index.
5. Percentage change = (new − old)/old × 100; percentage-point change is a different quantity.
6. Watch for: change of base year, revised definitions, sampling error, misleading axes in graphs, averages hiding inequality.

**Rules.** Compare like with like: same units, same period, same definitions. Distinguish rate (per 1000) from absolute number.

**Worked example.** Literacy rose from 90% to 94%. Increase = 4 percentage points; percentage change = 4/90 × 100 = 4.4%. A report saying "literacy rose by 4%" is ambiguous; state which one. Money wages rose from ₹200 to ₹250 while the price index rose from 100 to 150; real wage = 250/150 × 100 = ₹166.7, below the earlier ₹200: real wages fell.

**Common errors.** Mistaking percentage points for percent; ignoring the base year; comparing absolute numbers for populations of different sizes; accepting an average without checking dispersion.

> **🧠 Mnemonic — Checklist for reading a statistical table**
> **TUBS-PD**
> T — Title
> U — Units
> B — Base year
> S — Source
> P — Period
> D — Definitions
> *Why it sticks:* "Always TUB-S (tub's) contents first": check the tub before you drink.

---

## Computer Applications (Humanities)

### C1 Computer fundamentals and components

**Definition.** A **computer** is an electronic device that accepts data (input), processes it according to stored instructions, stores it and produces information (output). **Hardware** is the physical part; **software** is the set of programs.

**Key facts**
1. Basic functional units: input unit, **CPU** (ALU + control unit + registers), memory, output unit. The CPU is the "brain".
2. **ALU** does arithmetic and logic operations; **control unit** directs the flow of instructions; registers are very fast small stores.
3. Input devices: keyboard, mouse, scanner, microphone, webcam, touch screen. Output: monitor, printer, speaker, plotter.
4. Memory: **primary** (RAM volatile, ROM non-volatile, cache) and **secondary** (hard disk, SSD, pen drive, CD/DVD). Memory units: 8 bits = 1 byte; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
5. Software: **system software** (operating system, language translators, utilities, device drivers) and **application software** (word processor, spreadsheet, browser). Free and open-source software (for example GNU/Linux, which Kerala schools use through the IT@School distribution) permits study, modification and sharing.
6. Generations: vacuum tubes (1st), transistors (2nd), integrated circuits (3rd), microprocessors (4th), AI/parallel processing (5th).
7. Operating system functions: process, memory, file and device management; user interface.

> ⚠️ Unverified — The textbook may name the Kerala school Linux distribution (IT@School GNU/Linux); confirm the current name in the book.

**Worked example.** A 4 GB pen drive holds how many 2 MB photos? 4 GB = 4 × 1024 MB = 4096 MB; 4096 / 2 = 2048 photos.

**Common errors.** Calling RAM permanent memory; treating the CPU as the whole computer box; assuming 1 KB = 1000 bytes in textbook calculations; confusing system and application software.

> **🧠 Mnemonic — Computer functions (IPO-S)**
> **IPOS**
> I — Input
> P — Process
> O — Output
> S — Store
> *Why it sticks:* "I Panic Over Studies" fits the cycle of any computer task.

### C2 Data representation

**Definition.** **Data representation** is how a computer encodes numbers, text and media as binary digits (bits, 0 and 1).

**Key facts**
1. Number systems: decimal (base 10), **binary** (2), **octal** (8), **hexadecimal** (16; digits 0 to 9 and A to F, A = 10 … F = 15).
2. One octal digit = 3 bits; one hex digit = 4 bits.
3. Character codes: **ASCII** (7-bit, 128 characters; 'A' = 65, 'a' = 97, '0' = 48), **Unicode** (covers Malayalam and all scripts), ISCII (Indian scripts).
4. Negative numbers: sign-magnitude, 1's complement, 2's complement.
5. Images are pixel grids with colour (RGB); sound is sampled amplitudes; video is a sequence of frames.

**Rules**
- Decimal to binary: repeatedly divide by 2, read remainders upward.
- Binary to decimal: sum of digit × 2^position.
- 2's complement = 1's complement + 1.

**Worked example.** Convert 45 to binary: 45 ÷ 2 = 22 r 1; 22 ÷ 2 = 11 r 0; 11 ÷ 2 = 5 r 1; 5 ÷ 2 = 2 r 1; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1. Read upward: 101101.
Check: 32 + 8 + 4 + 1 = 45. Binary to hex: 0010 1101 = 2D. Binary addition: 1011 + 0110 = 10001 (11 + 6 = 17).
8-bit 2's complement of 5 (00000101): 1's complement 11111010, plus 1 gives 11111011 = −5.

**Common errors.** Reading remainders downward; writing hex letters wrongly (B = 11, not 12); forgetting carries in binary addition (1 + 1 = 10).

> **🧠 Mnemonic — Number system bases and groupings**
> **"B-O-D-H = 2-8-10-16"**
> B — Binary, base 2
> O — Octal, base 8 (3 bits)
> D — Decimal, base 10
> H — Hexadecimal, base 16 (4 bits)
> *Why it sticks:* "Big Old Dogs Howl": bases rise in order 2, 8, 10, 16.

### C3 Problem solving and algorithms

**Definition.** An **algorithm** is a finite, ordered sequence of unambiguous steps that solves a problem. A **flowchart** is its graphical form; **pseudocode** is its structured English form.

**Key facts**
1. Problem-solving phases: analysis, algorithm design, coding, testing and debugging, documentation and maintenance.
2. Qualities of a good algorithm: finiteness, definiteness, input, output, effectiveness.
3. Flowchart symbols: oval = start/stop; parallelogram = input/output; rectangle = process; diamond = decision; arrows = flow; circle = connector.
4. Errors: **syntax** (violating language rules), **logical** (wrong result), **runtime** (during execution, for example division by zero).
5. Programming approaches: top-down and bottom-up design, modularity.

**Worked example (pseudocode).** Largest of three numbers:
```
1. Start
2. Read a, b, c
3. max = a
4. If b > max then max = b
5. If c > max then max = c
6. Print max
7. Stop
```
Trace a = 4, b = 9, c = 6: max = 4, then 9, and 6 is not greater than 9; output 9.

**Common errors.** Steps that are vague ("do something suitable"); an infinite loop; mixing logical and syntax errors; using a rectangle for a decision.

> **🧠 Mnemonic — Flowchart symbols**
> **"O-P-R-D"**
> O — Oval: Start/Stop
> P — Parallelogram: input/output
> R — Rectangle: process
> D — Diamond: decision
> *Why it sticks:* "Only Pupils Read Daily".

### C4 Introduction to programming

**Definition.** A **program** is a set of instructions in a programming language. Languages are **machine**, **assembly** (low-level) and **high-level**; translators are the **compiler**, **interpreter** and **assembler**.

**Key facts**
1. A compiler translates the whole program and reports all errors together; an interpreter translates line by line. Python is interpreted; C++ is compiled.
2. Basic elements: character set, tokens (keywords, identifiers, literals, operators, punctuators), variables, constants.
3. Data types: integer, floating point, character, string, boolean.
4. Operators: arithmetic (+ − * / % //), relational (< > == !=), logical (and, or, not), assignment (=).
5. Input/output: `input()` and `print()` in Python (`cin`/`cout` in C++).
6. Keyword cannot be an identifier; identifiers start with a letter or underscore, with no spaces.

**Worked example (Python).**
```python
a = int(input("First number: "))
b = int(input("Second number: "))
print("Sum =", a + b)
print("Average =", (a + b) / 2)
print("Remainder of a/b =", a % b)
```
For a = 7, b = 2: Sum = 9, Average = 4.5, Remainder = 1.

**Common errors.** Using `=` instead of `==` in comparisons; forgetting `int()` so that `"7" + "2"` gives `"72"`; naming a variable `class` or `if`.

> ⚠️ Unverified — The Humanities textbook may use C++ or Python; examples here use Python.

> **🧠 Mnemonic — Tokens**
> **KILOP**
> K — Keywords
> I — Identifiers
> L — Literals
> O — Operators
> P — Punctuators
> *Why it sticks:* "Kids In Lines Obey Politely".

### C5 Control structures and functions

**Definition.** **Control structures** decide the order in which statements run: **sequence**, **selection** (branching) and **iteration** (looping). A **function** is a named block of code that performs a task and can be reused.

**Key facts**
1. Selection: `if`, `if-else`, `if-elif-else`, nested if.
2. Iteration: `for` (known count), `while` (condition-controlled); `break` exits a loop; `continue` skips to the next iteration. `range(a, b, step)` excludes b.
3. Functions: defined with `def`, can take **parameters** (formal) and be called with **arguments** (actual), and may `return` a value.
4. Built-in functions (`len`, `abs`, `max`), library functions (`math.sqrt`) and user-defined functions.
5. **Scope**: local variables exist only inside the function; global ones are visible everywhere.
6. Benefits of functions: reuse, modularity, easier debugging.

**Worked example.**
```python
def is_even(n):
    return n % 2 == 0

total = 0
for i in range(1, 11):
    if is_even(i):
        total += i
print(total)
```
Even numbers 2 + 4 + 6 + 8 + 10 = 30, so the output is 30.
Factorial with while: `f=1; n=5; while n>0: f*=n; n-=1` gives 120.

**Common errors.** Wrong indentation; forgetting the colon; `range(1, 10)` ending at 9; confusing parameters with arguments; never updating the loop variable (infinite loop).

> **🧠 Mnemonic — Control structures**
> **SSI**
> S — Sequence
> S — Selection
> I — Iteration
> *Why it sticks:* "Sequence, Select, Iterate" — straight, choose, repeat.

### C6 Database concepts, DBMS and SQL

**Definition.** A **database** is an organised collection of related data. A **DBMS** (Database Management System) is software to create, store, retrieve and control access to the database (MySQL, Oracle, MS Access). **SQL** (Structured Query Language) is the standard language for relational databases.

**Key facts**
1. Relational model terms: **table (relation)**, **row (tuple/record)**, **column (attribute/field)**, **domain**, **degree** (number of columns), **cardinality** (number of rows).
2. **Primary key**: uniquely identifies a row, cannot be NULL. **Candidate key**: any column set that could be primary. **Foreign key**: refers to the primary key of another table. **Alternate key**: candidate not chosen as primary.
3. DBMS advantages: reduced redundancy, consistency, security, sharing, integrity.
4. SQL categories: **DDL** (CREATE, ALTER, DROP), **DML** (INSERT, UPDATE, DELETE, SELECT), **DCL** (GRANT, REVOKE), **TCL** (COMMIT, ROLLBACK).
5. Data types: INT, DECIMAL, CHAR(n), VARCHAR(n), DATE.
6. Constraints: NOT NULL, UNIQUE, PRIMARY KEY, DEFAULT, FOREIGN KEY.
7. Clauses: WHERE, ORDER BY, GROUP BY, HAVING; aggregates: COUNT, SUM, AVG, MAX, MIN; operators: BETWEEN, IN, LIKE (`%` any string, `_` one character), IS NULL.

**Worked example.**
```sql
CREATE TABLE student (
  adm_no INT PRIMARY KEY,
  name   VARCHAR(30) NOT NULL,
  class  CHAR(4),
  mark   INT
);
INSERT INTO student VALUES (101, 'Anu', '11A', 82);
INSERT INTO student VALUES (102, 'Ravi', '11B', 67);
INSERT INTO student VALUES (103, 'Meera', '11A', 91);

SELECT name, mark FROM student WHERE mark > 70 ORDER BY mark DESC;
SELECT class, AVG(mark) FROM student GROUP BY class;
UPDATE student SET mark = 70 WHERE adm_no = 102;
DELETE FROM student WHERE adm_no = 101;
```
First query gives Meera 91, Anu 82. Second gives 11A: 86.5 and 11B: 67. `name LIKE 'A%'` selects names beginning with A.

**Common errors.** Missing quotes around text; `= NULL` instead of `IS NULL`; UPDATE or DELETE without WHERE (affects every row); using WHERE on aggregate results (use HAVING).

> **🧠 Mnemonic — SQL command categories**
> **DDL-DML-DCL-TCL**
> DDL — Define: CREATE, ALTER, DROP
> DML — Manipulate: INSERT, UPDATE, DELETE, SELECT
> DCL — Control access: GRANT, REVOKE
> TCL — Transactions: COMMIT, ROLLBACK
> *Why it sticks:* "Dogs Don't Drink Tea": the second letter of each pair walks D, M, C, T.

> **🧠 Mnemonic — Order of SELECT clauses**
> **"Some Foxes Walk Gracefully, Hunting Out"**
> S — SELECT
> F — FROM
> W — WHERE
> G — GROUP BY
> H — HAVING
> O — ORDER BY
> *Why it sticks:* clauses must be written in this order or the query fails.

### C7 Networks and the internet

**Definition.** A **computer network** is a set of interconnected devices that share data and resources. The **internet** is the worldwide network of networks using the TCP/IP protocol suite.

**Key facts**
1. Types by size: **PAN, LAN, MAN, WAN**.
2. Topologies: bus, star, ring, mesh, tree. Star: all nodes connect to a central hub/switch; failure of one node does not stop the rest, but the hub is a single point of failure.
3. Devices: NIC, hub, **switch**, **router** (connects networks), modem, bridge, gateway, access point.
4. Media: twisted pair, coaxial, optical fibre; wireless (Wi-Fi, Bluetooth, microwave, satellite).
5. **IP address** identifies a host (IPv4 has 32 bits, written as four numbers 0 to 255; IPv6 has 128 bits). **DNS** converts domain names to IP addresses. **URL** locates a resource (protocol://domain/path).
6. Protocols: HTTP/HTTPS (web), FTP (file transfer), SMTP/POP3/IMAP (email), TCP/IP.
7. Internet services: www, email, search, e-commerce, video conferencing, cloud storage. Browsers: Firefox, Chrome, Edge.
8. Web vs internet: the web is one service (linked pages) running on the internet.
9. Kerala context: K-FON (Kerala Fibre Optic Network) is a state broadband project. ⚠️ Unverified — confirm current status before citing.

**Worked example.** IPv4 address 192.168.1.10: four decimals, each up to 255, stored in 4 × 8 = 32 bits. 256 is invalid in an octet. The URL `https://www.example.in/news/index.html` splits as protocol https, domain www.example.in, path /news/index.html.

**Common errors.** Calling the web "the internet"; confusing a hub (broadcasts to all) with a switch (sends to the intended device); thinking a router is the same as a modem.

> **🧠 Mnemonic — Network types by size**
> **PLMW**
> P — Personal Area Network
> L — Local Area Network
> M — Metropolitan Area Network
> W — Wide Area Network
> *Why it sticks:* "Please Let MeWin": smallest to largest.

### C8 Web page authoring

**Definition.** **Web page authoring** is creating web pages with **HTML** (HyperText Markup Language), which uses **tags** to structure content; **CSS** controls its appearance.

**Key facts**
1. Basic structure: `<html>` contains `<head>` (with `<title>`) and `<body>`.
2. Tags are in pairs `<tag>…</tag>` except empty tags like `<br>`, `<hr>`, `<img>`.
3. Headings `<h1>` to `<h6>`; paragraph `<p>`; bold `<b>`, italic `<i>`, underline `<u>`; lists `<ul>` (bullets), `<ol>` (numbered), `<li>`; link `<a href>`; image `<img src alt>`; table `<table> <tr> <th> <td>`; form `<form>`, `<input>`.
4. **Attributes** give extra information (href, src, width, colspan).
5. Static page vs dynamic page; web server, browser, hosting, domain name.
6. File saved with .html or .htm extension and opened in a browser.

**Worked example.**
```html
<html>
<head><title>My Class</title></head>
<body>
  <h1>Welcome to Plus One</h1>
  <p>Subjects:</p>
  <ol>
    <li>Statistics</li>
    <li>Computer Applications</li>
  </ol>
  <a href="https://www.kerala.gov.in">Kerala Government</a>
  <img src="logo.png" alt="School logo" width="100">
</body>
</html>
```
The browser shows a heading, a numbered list of two items, a link and an image.

**Common errors.** Not closing tags; text outside `<body>`; a missing quote in an attribute; mixing up `<ul>` and `<ol>`; `src` path wrong so the image does not appear.

> **🧠 Mnemonic — Skeleton of an HTML page**
> **HHTB**
> H — `<html>` wraps everything
> H — `<head>` for information
> T — `<title>` inside head
> B — `<body>` for visible content
> *Why it sticks:* "Head Holds Title, Body Behind".

### C9 IT applications in the social sciences and media

**Definition.** **IT applications** are uses of computers and communication technology to collect, process, analyse and share information in social-science fields and in media.

**Key facts**
1. Social sciences: **spreadsheets** and statistical software for analysis of survey and census data; **GIS** (Geographic Information System) for mapping population, land use and disasters; **databases** for records; online surveys; simulation and data visualisation.
2. Media: desktop publishing (page layout), image and video editing, audio editing, digital photography, online and social media, podcasts, digital archives.
3. Governance (**e-governance**): online services for citizens, for example Akshaya centres and the e-District portal in Kerala ⚠️ Unverified — confirm names in the textbook; Digital India; DigiLocker; UPI.
4. Other services: e-learning (SAMVIDHA/Kite Victers in Kerala schools ⚠️ Unverified), e-commerce, e-banking, telemedicine, e-health, online voting experiments.
5. Open data and big data support policy research. AI tools help text translation, transcription and recommendation.
6. Issues: digital divide, misinformation, privacy, job changes.

**Worked example.** A researcher records household income for 200 families in a spreadsheet, applies the formulas `=AVERAGE(B2:B201)` and `=MEDIAN(B2:B201)`, and builds a chart; the data are then plotted by ward in a GIS to find low-income clusters. A newsroom uses DTP software to lay out a page and an image editor to crop photos.

**Common errors.** Believing that digitising an old record automatically makes it reliable; ignoring the digital divide; treating social media posts as verified sources.

> **🧠 Mnemonic — IT tools for social science work**
> **"S-G-D-V"**
> S — Spreadsheet (calculate)
> G — GIS (map)
> D — Database (store)
> V — Visualisation (chart)
> *Why it sticks:* "Students Gather Data Visually".

### C10 Digital documentation and data presentation

**Definition.** **Digital documentation** is preparing text and data documents using software such as a word processor, spreadsheet and presentation program; **data presentation** is displaying data through tables, charts and slides.

**Key facts**
1. **Word processor** (LibreOffice Writer / MS Word): typing, formatting, styles, tables, headers/footers, page numbers, mail merge, spell check, table of contents, track changes.
2. **Spreadsheet** (LibreOffice Calc / Excel): cells identified as column letter + row number (A1); formulas start with `=`; functions SUM, AVERAGE, MAX, MIN, COUNT, IF; relative (A1), absolute ($A$1) and mixed references; charts (column, line, pie).
3. **Presentation software** (LibreOffice Impress / PowerPoint): slides, layouts, transitions, animations, slide master, speaker notes.
4. File formats: .odt/.docx, .ods/.xlsx, .odp/.pptx, .pdf; open standard OpenDocument.
5. Good presentation: one idea per slide, readable fonts, contrast, few words, labelled charts.
6. Mail merge combines a main document with a data source (letters to many people).

**Worked example (spreadsheet).** Marks in B2:B6 = 40, 55, 70, 85, 100. `=SUM(B2:B6)` = 350; `=AVERAGE(B2:B6)` = 70; `=MAX(B2:B6)` = 100; `=IF(B2>=50,"Pass","Fail")` gives "Fail". Copying `=B2*$D$1` down a column keeps $D$1 fixed (absolute) while B2 changes to B3, B4 (relative).

**Common errors.** Forgetting `=` at the start; not anchoring a fixed cell with `$`; typing numbers manually rather than using formulas; overcrowded slides.

> **🧠 Mnemonic — Office suite triple**
> **WSP**
> W — Writer (documents)
> S — Spreadsheet/Calc (numbers)
> P — Presentation/Impress (slides)
> *Why it sticks:* "Write, Sum, Present."

### C11 Cyber ethics, privacy, security and IT law

**Definition.** **Cyber ethics** is the moral code of responsible online behaviour. **Cyber security** protects systems and data from unauthorised access, damage or theft. **IT law** is the legal framework governing digital activity.

**Key facts**
1. Netiquette: be respectful, do not spread rumours, credit sources, do not share others' private data.
2. **Malware**: virus (needs a host file), worm (self-replicates over networks), trojan (disguised as useful), ransomware, spyware, adware. Defence: antivirus, updates, firewall, backups.
3. Attacks: **phishing** (fake messages that steal credentials), hacking, spoofing, denial of service, identity theft, cyber bullying and stalking, online fraud.
4. Security measures: strong passwords (long, mixed, unique), two-factor authentication, encryption, firewall, HTTPS, caution with public Wi-Fi and unknown links.
5. **Intellectual property**: copyright, patent, trademark; plagiarism is presenting others' work as one's own; open licences (Creative Commons, GPL).
6. **Information Technology Act, 2000** (India): gives legal recognition to electronic records and digital signatures and defines cyber offences (amended in 2008). The **Digital Personal Data Protection Act, 2023** governs processing of personal data.
7. Cyber crime can be reported on the national portal cybercrime.gov.in and helpline 1930 ⚠️ Unverified — confirm current helpline.
8. **E-waste**: dispose of electronic goods through authorised recyclers; green computing saves energy.
9. Digital footprint: everything you leave online is traceable.

**Worked example.** An SMS says "Your bank account will be blocked, click this link and enter your OTP." This is phishing: the bank never asks for an OTP. Correct action: do not click, do not share the OTP, report the message and inform the bank. Password choice: "ravi123" is weak; "Tr33!Blue#Monsoon9" is longer and mixed, and better still with two-factor authentication.

**Common errors.** Confusing virus with worm; believing deleted files are gone forever; sharing OTPs; thinking copying from the internet is free of copyright; treating the IT Act as a criminal code only (it also validates e-contracts and signatures).

> **🧠 Mnemonic — Malware types**
> **VWT-RSA**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> S — Spyware
> A — Adware
> *Why it sticks:* "Very Wicked Trolls Rob Sleeping Aunts".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Steps of a statistical study | CCOPAI | Collection, Classification, Organisation, Presentation, Analysis, Interpretation |
| 2 | Primary data methods | I-Q-O-T | Interview, Questionnaire, Observation, Telephone/online |
| 3 | Bases of classification | GCQQ | Geographical, Chronological, Qualitative, Quantitative |
| 4 | Parts of a table | TCSBHFS | Title, Caption, Stub, Body, Head note, Foot note, Source note |
| 5 | Averages and their traits | MMM | Mean (affected by extremes), Median (middle), Mode (most frequent) |
| 6 | Measures of dispersion | R-Q-M-S | Range, Quartile deviation, Mean deviation, Standard deviation |
| 7 | Range of r | Minus one to plus one | −1 perfect negative, 0 none, +1 perfect positive |
| 8 | Laspeyres vs Paasche | L = Last/old, P = Present | Base-year weights vs current-year weights; Fisher = geometric mean |
| 9 | Components of time series | TSCI | Trend, Seasonal, Cyclical, Irregular |
| 10 | Demographic rates denominators | BDIM | Birth/Death per 1000 population, Infant per 1000 live births, Maternal per 100,000 |
| 11 | Probability sampling methods | SSSC-M | Simple random, Systematic, Stratified, Cluster, Multistage |
| 12 | Probability rules | OR add, AND multiply, NOT 1− | Addition (minus overlap), multiplication (independent), complement |
| 13 | Reading a statistical table | TUBS-PD | Title, Units, Base year, Source, Period, Definitions |
| 14 | Computer functions | IPOS | Input, Process, Output, Store |
| 15 | Number system bases | B-O-D-H | Binary 2, Octal 8, Decimal 10, Hexadecimal 16 |
| 16 | Flowchart symbols | O-P-R-D | Oval, Parallelogram, Rectangle, Diamond |
| 17 | Tokens | KILOP | Keywords, Identifiers, Literals, Operators, Punctuators |
| 18 | Control structures | SSI | Sequence, Selection, Iteration |
| 19 | SQL command categories | DDL-DML-DCL-TCL | Define, Manipulate, Control, Transaction |
| 20 | SELECT clause order | Some Foxes Walk Gracefully, Hunting Out | SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY |
| 21 | Network types by size | PLMW | Personal, Local, Metropolitan, Wide |
| 22 | HTML page skeleton | HHTB | html, head, title, body |
| 23 | IT tools in social science | S-G-D-V | Spreadsheet, GIS, Database, Visualisation |
| 24 | Office suite | WSP | Writer, Spreadsheet, Presentation |
| 25 | Malware types | VWT-RSA | Virus, Worm, Trojan, Ransomware, Spyware, Adware |

---

## Sources
- SCERT Kerala, *Statistics (Humanities), Higher Secondary First Year* and *Computer Applications (Humanities), Higher Secondary First Year* (revised 2026); content here reflects standard textbook theory because the books themselves were not available for line-by-line checking.
- Census of India (definitions of birth rate, death rate, sex ratio, literacy); Information Technology Act, 2000 (as amended 2008); Digital Personal Data Protection Act, 2023.
- Parent syllabus: `../KL_Class-11_Humanities-Arts.md`, Section 3.7.
