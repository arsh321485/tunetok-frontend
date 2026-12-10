---
notes_for: school|GJ|Class-12|Commerce
board: GSEB
level: Class 12 (Senior Secondary / Board) — Commerce
subject: Statistics (આંકડાશાસ્ત્ર) Parts 1 and 2
textbook: Statistics Part 1 & 2 (GSSTB, Std 12)
session: 2026-27
units_covered: 8
mnemonic_count: 10
last_written: 2026-10-16
---

# Gujarat (GSEB) Class 12 Commerce — Statistics: Complete Study Notes
*Based on the syllabus in `../GJ_Class-12_Commerce.md` §3.3 · Textbook: Statistics Parts 1 & 2, GSSTB*

## How to use these notes
Eight units (Part 1: Units 1–4; Part 2: Units 5–8); every sub-topic in the syllabus table has its own `###`. All worked examples are computed in full.

> ⚠️ Unverified — the syllabus file states that the unit list is a structural reconstruction. Standard university-level definitions and formulae are used; where the Std 12 book may use different symbols or a different convention, the standard form is given.

---

## Unit 1 — Index Numbers

### 1.1 Meaning, uses and limitations

**Definition.** An **index number** is a statistical measure showing the average relative change in a variable (or group) over time or between places, with a base period taken as 100.

**Key facts**
1. Uses: measure changes in price level, cost of living, production; policy formulation; deflating money values; comparing economies.
2. Limitations: based on a sample; choice of base year and items; no index is perfect; errors in weights; not applicable outside the items covered.
3. Types: price, quantity and value index numbers.

**Rules.** Price relative = (p₁ / p₀) × 100.

**Common errors.** Reading a rise from 100 to 120 as "120% increase" (it is 20%).

### 1.2 Simple and weighted index numbers

**Definition.** In a **simple index** all items have equal importance; in a **weighted index** each item is weighted by its importance (quantity consumed).

**Rules.**
- Simple aggregative: P₀₁ = (Σp₁ / Σp₀) × 100.
- Simple average of price relatives: P₀₁ = Σ(p₁/p₀ × 100) / n.
- Weighted aggregative: P₀₁ = (Σp₁q / Σp₀q) × 100.

**Worked example.** Prices (₹) 2020: A 10, B 20, C 30 (Σp₀ = 60); 2024: 15, 25, 40 (Σp₁ = 80). Simple aggregative = 80/60 × 100 = **133.33**.

**Common errors.** Averaging prices of unlike units without weights.

### 1.3 Laspeyres, Paasche and Fisher price index

**Rules.**
- **Laspeyres** (base-year weights): L = (Σp₁q₀ / Σp₀q₀) × 100.
- **Paasche** (current-year weights): P = (Σp₁q₁ / Σp₀q₁) × 100.
- **Fisher** (geometric mean of L and P; "ideal"): F = √(L × P).
- Dorbish–Bowley = (L + P)/2 (arithmetic mean). Marshall–Edgeworth = Σp₁(q₀+q₁) / Σp₀(q₀+q₁) × 100.

**Worked example.** p₀ = 2, 4; q₀ = 10, 5; p₁ = 3, 5; q₁ = 12, 6. Σp₁q₀ = 30+25 = 55; Σp₀q₀ = 20+20 = 40 → L = 137.5. Σp₁q₁ = 36+30 = 66; Σp₀q₁ = 24+24 = 48 → P = 137.5. F = 137.5.

> **🧠 Mnemonic — Laspeyres vs Paasche**
> **"Laspeyres = Long-ago weights; Paasche = Present weights"**
> Laspeyres — base-year quantities (q₀)
> Paasche — present-year quantities (q₁)
> Fisher — geometric mean of both
> *Why it sticks:* **L**aspeyres = **L**ong ago; **P**aasche = **P**resent.

**Common errors.** Using q₁ in Laspeyres; taking the arithmetic mean instead of the geometric for Fisher.

### 1.4 Consumer price index / cost-of-living index

**Definition.** The **CPI** measures the average change in retail prices of goods and services consumed by a specified group.

**Rules.**
- Aggregate expenditure method: CPI = Σp₁q₀ / Σp₀q₀ × 100.
- Family budget method: CPI = ΣPW / ΣW, where P = (p₁/p₀) × 100 and W = p₀q₀.

**Worked example.** P = 120, 150, 110; W = 40, 30, 30. ΣPW = 4,800 + 4,500 + 3,300 = 12,600; ΣW = 100 → CPI = **126**.

**Common errors.** Using quantity as weight in the family budget method (weight is expenditure p₀q₀).

### 1.5 Wholesale price index

**Definition.** The **WPI** measures changes in the general price level of goods traded in bulk at the wholesale stage (in India published by the Office of the Economic Adviser, Ministry of Commerce).

**Key facts.** It excludes services; covers primary articles, fuel and power, manufactured products; used as an indicator of inflation.

> ⚠️ Unverified — the base year of WPI (2011–12 at the time of writing) and the weights are revised periodically; use the figure given in the question.

### 1.6 Index of industrial production

**Definition.** The **IIP** is a quantity index measuring changes in the volume of production of industrial goods over a period (mining, manufacturing, electricity).

**Rule.** IIP = Σ(Q₁ / Q₀ × W) / ΣW (quantity relatives weighted by value added).

**Worked example.** Quantity relatives 110, 120, 105 with weights 5, 3, 2 → (550+360+210)/10 = 112.

### 1.7 Deflating and purchasing power

**Rules.**
- Real income = (Money income / CPI) × 100.
- Purchasing power of money = 1 / Price index × 100 (or 100 / CPI).

**Worked example.** Money wage ₹24,000; CPI 120 → real wage 20,000. Purchasing power of ₹1 = 100/120 = ₹0.83.

**Common errors.** Multiplying by the index instead of dividing.

### 1.8 Inflation

**Definition.** **Inflation** is the sustained rise in the general price level.

**Rule.** Inflation rate = (Index_t − Index_{t−1}) / Index_{t−1} × 100.

**Worked example.** WPI 150 → 156: inflation = 4%.

> **🧠 Mnemonic — Index number formulae**
> **"L-P-F : Lower, Present, Fisher"**
> Laspeyres — base weights
> Paasche — current weights
> Fisher — √(L×P)
> *Why it sticks:* Laspeyres is usually larger than Paasche, with Fisher between them.

---

## Unit 2 — Linear Correlation

### 2.1 Meaning and types

**Definition.** **Correlation** is the statistical measure of the degree and direction of linear relationship between two variables.

**Key facts.** Types: positive / negative; simple / multiple / partial; linear / non-linear. r lies between −1 and +1.

### 2.2 Scatter diagram

**Definition.** A **scatter diagram** plots paired values (x, y) as points; the pattern shows the type and strength.

**Key facts.** Upward trend: positive; downward: negative; no pattern: zero; points on a straight line: perfect (±1).

### 2.3 Karl Pearson's coefficient of correlation and its properties

**Rules.**
- r = Cov(x, y) / (σx σy) = Σ(x − x̄)(y − ȳ) / √[Σ(x − x̄)² Σ(y − ȳ)²].
- Computational: r = [nΣxy − ΣxΣy] / √{[nΣx² − (Σx)²][nΣy² − (Σy)²]}.

**Properties.**
1. −1 ≤ r ≤ +1.
2. Independent of change of origin and scale (if scales have the same sign).
3. Symmetric: r_xy = r_yx.
4. If x and y are independent, r = 0 (converse not true).
5. r is a pure number (no units).

**Worked example.** x = 1,2,3,4,5; y = 2,4,5,4,5. n = 5; Σx = 15; Σy = 20; Σxy = 2+8+15+16+25 = 66; Σx² = 55; Σy² = 4+16+25+16+25 = 86. Numerator = 5×66 − 15×20 = 330 − 300 = 30. Denominator = √[(275−225)(430−400)] = √(50×30) = √1500 = 38.73. r = 0.775.

**Common errors.** Reading r = 0 as "no relationship" (it only rules out a linear one); r = 0.8 does not mean 80% association.

### 2.4 Spearman's rank correlation

**Rules.**
- ρ = 1 − [6Σd²] / [n(n² − 1)], where d = difference in ranks.
- With tied ranks: add a correction (m³ − m)/12 to Σd² for each tie group of m items.

**Worked example.** Ranks x: 1,2,3,4,5; y: 2,1,4,3,5. d = −1,1,−1,1,0; Σd² = 4. ρ = 1 − 6×4 / (5×24) = 1 − 24/120 = **0.8**.

**Common errors.** Forgetting that Σd must be 0 as a check; using a wrong n.

### 2.5 Probable error

**Rules.**
- PE = 0.6745 × (1 − r²) / √n.
- If |r| < PE: not significant; if |r| > 6 PE: significant; otherwise nothing definite.

**Worked example.** r = 0.8, n = 25: PE = 0.6745×0.36/5 = 0.0486; 6PE = 0.29 < 0.8 → significant.

### 2.6 Correlation and causation

**Key facts.** Correlation does not imply causation. Reasons for association without cause: both depend on a third variable; chance (spurious); reverse causality.

> **🧠 Mnemonic — Properties of r**
> **"B-S-U-I-S"** (read: "Between, Symmetric, Unit-free, Independent of origin & Scale")
> B — Between −1 and +1
> S — Symmetric
> U — Unit-free
> I — Independent of origin and scale (change)
> S — (zero for) Statistically independent variables
> *Why it sticks:* five properties in a nonsense word.

---

## Unit 3 — Linear Regression

### 3.1 Meaning and utility

**Definition.** **Regression** is the statistical method of estimating the average value of one variable from the known value of another.

**Key facts.** Utility: prediction and estimation; study of cause-effect functional relationship; in economics, demand forecasting.

### 3.2 Regression lines of Y on X and X on Y

**Rules.**
- Y on X: Y − ȳ = b_yx (X − x̄).
- X on Y: X − x̄ = b_xy (Y − ȳ).

**Key facts.** Both lines pass through (x̄, ȳ); their intersection gives the means. When r = ±1, the two lines coincide; when r = 0 they are perpendicular.

### 3.3 Regression coefficients and their properties

**Rules.**
- b_yx = r σy/σx = [nΣxy − ΣxΣy] / [nΣx² − (Σx)²].
- b_xy = r σx/σy = [nΣxy − ΣxΣy] / [nΣy² − (Σy)²].

**Properties.**
1. Both b_yx and b_xy have the same sign as r.
2. The product b_yx·b_xy = r².
3. Arithmetic mean of b_yx and b_xy ≥ r (in absolute value).
4. Regression coefficients are independent of change of origin but not of scale.
5. If one is greater than 1, the other must be less than 1.

> **🧠 Mnemonic — Regression coefficient properties**
> **"SPAIN"** (Same sign, Product r², AM ≥ r, Independent of origin, Not of scale)
> S — Same sign as r
> P — Product = r²
> A — AM ≥ r
> I — Independent of origin
> N — Not independent of scale
> *Why it sticks:* picture a trip to Spain.

### 3.4 Relation between correlation and regression coefficients

**Rule.** r = ±√(b_yx × b_xy); sign of r = sign of the b's.

**Worked example.** b_yx = 0.8, b_xy = 0.5 → r = √0.4 = 0.632.

### 3.5 Estimation and prediction

**Worked example.** x̄ = 10, ȳ = 20, σx = 2, σy = 4, r = 0.6. b_yx = 0.6×4/2 = 1.2. Y − 20 = 1.2 (X − 10). Estimate Y at X = 12: 20 + 2.4 = 22.4.

**Common errors.** Using the Y-on-X line to predict X; extrapolating beyond the data range.

---

## Unit 4 — Time Series

### 4.1 Components — secular trend, seasonal, cyclical and irregular variation

**Definition.** A **time series** is a set of observations arranged in time order.

**Key facts.** Components: **T** (long-term trend), **S** (seasonal, within one year), **C** (cyclical, more than one year, 3–10 years), **I** (irregular, random). Models: additive Y = T + S + C + I; multiplicative Y = T × S × C × I.

> **🧠 Mnemonic — Components of a time series**
> **"TSCI"** (read: "The Seasonal Cycle Irritates")
> T — Trend; S — Seasonal; C — Cyclical; I — Irregular
> *Why it sticks:* ordered from the longest-lasting to the least predictable (seasonal is short but regular).

### 4.2 Measurement of trend — graphic method

**Procedure.** Plot the data on a graph and draw a free-hand smooth curve through the points. Simple, but subjective.

### 4.3 Method of semi-averages

**Procedure.** Divide the data into two equal halves, find the mean of each, plot the two points at the middle of each half and join them.

**Worked example.** Sales for 6 years: 10, 12, 14, 16, 18, 20 → first half mean 12 (year 2), second half mean 18 (year 5); slope = (18 − 12)/3 = 2 per year.

### 4.4 Moving averages

**Procedure.** For a period of m, find the average of successive groups of m values, placing each at the middle of the group. For even m centre the averages.

**Worked example.** 3-year moving average of 5, 7, 9, 8, 11: (5+7+9)/3 = 7; (7+9+8)/3 = 8; (9+8+11)/3 = 9.33.

**Common errors.** Placing averages at the start rather than at the middle; losing ends is normal.

### 4.5 Least squares

**Rules.** Trend line Y = a + bX where, if X is measured from the middle year so that ΣX = 0, a = ΣY/n and b = ΣXY/ΣX².

**Worked example.** Years coded X = −2,−1,0,1,2; Y = 4,5,7,8,11 (ΣY = 35). a = 7; ΣXY = −8−5+0+8+22 = 17; ΣX² = 10; b = 1.7. Y = 7 + 1.7X; forecast X = 3: 12.1.

### 4.6 Seasonal indices (outline)

**Procedure (simple averages).** Average each season over years; divide by the grand average × 100. Index > 100 is a peak season; the sum of 12 monthly indices = 1200.

### 4.7 Uses in business forecasting

**Key facts.** Planning production, inventory, budgeting; evaluating performance; identifying cycles; limitations — past may not repeat.

---

## Unit 5 — Probability

### 5.1 Random experiment, sample space, event

**Definition.** A **random experiment** has more than one outcome and the result is uncertain; **sample space (S)** is the set of all outcomes; an **event** is a subset of S.

**Key facts.** Types of events: simple/compound, mutually exclusive, exhaustive, equally likely, independent, complementary.

### 5.2 Classical, empirical and axiomatic definitions

**Rules.**
- Classical: P(A) = m/n (favourable / equally likely total).
- Empirical (relative frequency): P(A) = lim (f/n).
- Axiomatic (Kolmogorov): 0 ≤ P(A) ≤ 1; P(S) = 1; for mutually exclusive A, B: P(A∪B) = P(A) + P(B).

**Worked example.** Draw a card; P(king) = 4/52 = 1/13.

### 5.3 Addition and multiplication theorems

**Rules.**
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For exclusive events P(A∩B) = 0.
- P(A ∩ B) = P(A) P(B | A); for independent events P(A)P(B).

**Worked example.** P(A) = 0.5, P(B) = 0.4, P(A∩B) = 0.2 → P(A∪B) = 0.7.

**Common errors.** Adding probabilities of events that are not mutually exclusive.

### 5.4 Conditional probability

**Rule.** P(A | B) = P(A ∩ B) / P(B), P(B) > 0.

**Worked example.** From above: P(A | B) = 0.2/0.4 = 0.5.

### 5.5 Independent events

**Definition.** A and B are independent if P(A∩B) = P(A) P(B) (equivalently P(A | B) = P(A)).

**Common errors.** Confusing mutually exclusive with independent (exclusive events with positive probability are dependent).

### 5.6 Bayes' theorem (outline)

**Rule.** For a partition A₁…Aₙ: P(Aᵢ | B) = P(Aᵢ) P(B | Aᵢ) / Σ P(Aⱼ) P(B | Aⱼ).

**Worked example.** Machine A makes 60% items with 2% defective, machine B 40% with 3% defective. Item defective: P(A | D) = 0.6×0.02 / (0.6×0.02 + 0.4×0.03) = 0.012/0.024 = **0.5**.

> **🧠 Mnemonic — Probability rules**
> **"OR adds, AND multiplies"**
> OR (union) — add, then subtract the overlap
> AND (intersection) — multiply (with conditional probability if dependent)
> *Why it sticks:* a two-word rule covering both theorems.

---

## Unit 6 — Probability Distributions

### 6.1 Random variable — discrete and continuous

**Definition.** A **random variable** assigns a real number to each outcome of a random experiment. **Discrete** takes countable values; **continuous** takes any value in an interval.

### 6.2 Probability distribution

**Definition.** The **probability distribution** of a discrete random variable lists each value xᵢ and its probability P(xᵢ), with P(xᵢ) ≥ 0 and ΣP = 1.

**Worked example.** X = number of heads in two tosses: P(0) = 1/4, P(1) = 1/2, P(2) = 1/4.

### 6.3 Mathematical expectation and variance

**Rules.**
- E(X) = Σ x P(x).
- Var(X) = E(X²) − [E(X)]²; σ = √Var.
- E(aX + b) = aE(X) + b; Var(aX + b) = a² Var(X).

**Worked example.** From above: E(X) = 0×1/4 + 1×1/2 + 2×1/4 = 1; E(X²) = 0 + 1/2 + 1 = 1.5; Var = 1.5 − 1 = 0.5.

### 6.4 Binomial distribution — conditions, mean and variance

**Conditions.** Fixed n; two outcomes (success/failure); constant p; independent trials.

**Rules.** P(X = x) = ⁿCₓ pˣ qⁿ⁻ˣ, x = 0,1,…,n; mean = np; variance = npq; q = 1 − p. Mean > variance.

**Worked example.** n = 5, p = 0.4: P(X = 2) = 10 × 0.16 × 0.216 = **0.3456**. Mean 2; variance 1.2.

> **🧠 Mnemonic — Binomial conditions (BINS)**
> **"BINS"**
> B — Binary outcomes
> I — Independent trials
> N — Number of trials fixed
> S — Same probability of success
> *Why it sticks:* four letters, four conditions.

### 6.5 Poisson distribution

**Rules.** P(X = x) = e^(−λ) λˣ / x!; mean = variance = λ; used for rare events; approximates binomial when n large and p small (λ = np).

**Worked example.** λ = 2: P(X = 0) = e⁻² = 0.1353; P(X = 1) = 2e⁻² = 0.2707.

### 6.6 Normal distribution — properties and standard normal curve

**Definition.** The **normal distribution** N(μ, σ²) has a bell-shaped symmetric density f(x) = (1/(σ√2π)) e^(−(x−μ)²/2σ²).

**Properties.**
1. Symmetric about μ; mean = median = mode.
2. Total area under the curve = 1.
3. Within μ ± σ: 68.27%; μ ± 2σ: 95.45%; μ ± 3σ: 99.73%.
4. Standard normal variable Z = (X − μ)/σ ~ N(0, 1).

**Worked example.** X ~ N(50, 10²). P(X > 60) = P(Z > 1) = 0.5 − 0.3413 = **0.1587**.

> **🧠 Mnemonic — Empirical rule**
> **"68–95–99.7"**
> 68% within 1σ; 95% within 2σ; 99.7% within 3σ
> *Why it sticks:* a three-number chant.

**Common errors.** Calling the binomial mean npq; forgetting the continuity of the normal.

---

## Unit 7 — Interpolation and Extrapolation

### 7.1 Meaning, assumptions and limitations

**Definition.** **Interpolation** estimates a value within the range of the data; **extrapolation** beyond it.

**Assumptions.** Data change with no sudden jumps; uniform rate of change; the function is smooth.

**Limitations.** Not exact; unsuitable when there are fluctuations; values should be equally spaced for difference methods.

### 7.2 Binomial expansion method

**Condition.** x-values equally spaced; one value (say y_x) missing.

**Rule.** If n values are known and one is missing: the (n)th difference of the full series is zero: (y − 1)ⁿ = 0 expanded with binomial coefficients. For 4 known values (with 5 terms): y₄ − 4y₃ + 6y₂ − 4y₁ + y₀ = 0.

**Worked example.** Series y₀ = 1, y₁ = 3, y₃ = 13, y₄ = 21 with y₂ missing (5 terms, so 4th differences vanish): 21 − 4×13 + 6 y₂ − 4×3 + 1 = 0 → 6y₂ = 42 → y₂ = 7. Check: 1, 3, 7, 13, 21 (second differences 2).

**Common errors.** Using the method with unequal spacing.

### 7.3 Newton's advancing difference method

**Rule.** y_x = y₀ + uΔy₀ + [u(u−1)/2!]Δ²y₀ + [u(u−1)(u−2)/3!]Δ³y₀ + …, where u = (x − x₀)/h.

**Worked example.** x: 0,1,2,3 ; y: 1,3,7,13 (differences 2,4,6; second 2,2). Find y at x = 1.5: u = 1.5. y = 1 + 1.5×2 + (1.5×0.5/2)×2 = 1 + 3 + 0.75 = **4.75**.

### 7.4 Use in estimating missing values

**Key facts.** Use the binomial method for missing values within the range; Newton's formula for intermediate values; for the value near the end use Newton's backward formula (outside this syllabus line).

> **🧠 Mnemonic — Binomial coefficients for missing values**
> **"1, 1 – 1, 2, 1 – 1, 3, 3, 1 – 1, 4, 6, 4, 1"** (Pascal's triangle, alternating signs)
> n = 2: y₂ − 2y₁ + y₀ = 0
> n = 3: y₃ − 3y₂ + 3y₁ − y₀ = 0
> n = 4: y₄ − 4y₃ + 6y₂ − 4y₁ + y₀ = 0
> *Why it sticks:* rows of Pascal's triangle with alternating signs.

---

## Unit 8 — Statistical Quality Control / Applications

> ⚠️ Unverified — the syllabus file notes that it could not be confirmed whether SQC is a prescribed unit. Content is limited to the three listed applications in outline.

### 8.1 Applications of statistics in business decision-making

**Key facts.** Market research (surveys), production planning (control charts), finance (risk assessment with standard deviation), human resources (productivity indices), quality control (X̄ and R charts).

### 8.2 Sampling

**Definition.** **Sampling** selects a part of the population to infer about the whole.

**Key facts.** Probability sampling: simple random, systematic, stratified, cluster. Non-probability: convenience, judgement, quota. Sampling error decreases as sample size grows.

> **🧠 Mnemonic — Probability sampling methods**
> **"SSSC"** (read: "Simple, Systematic, Stratified, Cluster")
> S — Simple random; S — Systematic; S — Stratified; C — Cluster
> *Why it sticks:* three S and a C.

### 8.3 Demand estimation

**Key facts.** Demand is estimated from past sales by regression or trend; correlation between price and quantity gives the elasticity; index numbers deflate sales figures.

**Worked example.** From the regression Y = 20 + 1.2X above, estimating sales Y when advertising X = 12 gives 22.4.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Laspeyres vs Paasche | "Laspeyres = Long-ago weights; Paasche = Present weights" | Laspeyres — base-year quantities (q₀); Paasche — present-year quantities (q₁); Fisher — geometric mean of both |
| 2 | Index number formulae | "L-P-F : Lower, Present, Fisher" | Laspeyres — base weights; Paasche — current weights; Fisher — √(L×P) |
| 3 | Properties of r | "B-S-U-I-S"** (read: "Between, Symmetric, Unit-free, Independent of origin & Scale") | B — Between −1 and +1; S — Symmetric; U — Unit-free; I — Independent of origin and scale (change); S — (zero for) Statistically independent variables |
| 4 | Regression coefficient properties | "SPAIN"** (Same sign, Product r², AM ≥ r, Independent of origin, Not of scale) | S — Same sign as r; P — Product = r²; A — AM ≥ r; I — Independent of origin; N — Not independent of scale |
| 5 | Components of a time series | "TSCI"** (read: "The Seasonal Cycle Irritates") | T — Trend; S — Seasonal; C — Cyclical; I — Irregular |
| 6 | Probability rules | "OR adds, AND multiplies" | OR (union) — add, then subtract the overlap; AND (intersection) — multiply (with conditional probability if dependent) |
| 7 | Binomial conditions (BINS) | "BINS" | B — Binary outcomes; I — Independent trials; N — Number of trials fixed; S — Same probability of success |
| 8 | Empirical rule | "68–95–99.7" | 68% within 1σ; 95% within 2σ; 99.7% within 3σ |
| 9 | Binomial coefficients for missing values | "1, 1 – 1, 2, 1 – 1, 3, 3, 1 – 1, 4, 6, 4, 1"** (Pascal's triangle, alternating signs) | n = 2: y₂ − 2y₁ + y₀ = 0; n = 3: y₃ − 3y₂ + 3y₁ − y₀ = 0; n = 4: y₄ − 4y₃ + 6y₂ − 4y₁ + y₀ = 0 |
| 10 | Probability sampling methods | "SSSC"** (read: "Simple, Systematic, Stratified, Cluster") | S — Simple random; S — Systematic; S — Stratified; C — Cluster |

---

## Sources
- GSSTB Std 12 *Statistics* Parts 1 & 2; Gupta, S.P., *Statistical Methods*; standard university statistics texts.
- Parent syllabus: `../GJ_Class-12_Commerce.md` §3.3.
