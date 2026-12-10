---
notes_for: school|LD|Class-11|Commerce
board: Kerala State Board / DHSE (SCERT Kerala), Lakshadweep
level: Class 11 (Plus One, Higher Secondary First Year) — Commerce
subject: The fourth subject (Mathematics — code 36; Statistics — code 37; Political Science — code 38; Computer Applications — code 39)
textbook: Mathematics; Statistics; Political Science (two parts); Computer Applications — SCERT Kerala higher-secondary first-year books (editions to be confirmed)
session: 2026-27
mnemonic_count: 57
units_covered: Mathematics, Statistics, Political Science, Computer Applications (all four options)
last_written: 2026-10-12
---

# Lakshadweep Plus One Commerce — The Fourth Subject: Complete Study Notes
*Based on the syllabus in `../LD_Class-11_Commerce.md` §3.4 · A student takes only one option, fixed by the course code (36, 37, 38 or 39)*

## How to use these notes
One `##` section per row of the syllabus §3.4 table; each semicolon-separated content item of the row has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and a mnemonic wherever there is a list. For Political Science the row has two semicolon-separated groups (Indian Constitution at work; Political theory); each topic named inside them has its own `###` heading, prefixed with its group. Where an item spans several textbook sections, they follow one another under the same heading. Mnemonics are collected in **§ Mnemonics Master List**. Assessment: Mathematics and Political Science TE 80 + CE 20; Statistics and Computer Applications TE 60 + PE 20 + CE 20.

> ⚠️ Unverified — the syllabus lists only core content strings, not chapter titles; chapter order, edition and exact scope of the SCERT books could not be confirmed. Content follows standard Plus One / NCERT Class XI scope. Which fourth subjects are actually offered in Lakshadweep schools is not established here.

---

## Mathematics (code 36) — TE 80 + CE 20

*Syllabus core content:* Sets and functions; complex numbers; linear inequalities; permutations and combinations; binomial theorem; sequences and series; straight lines; conic sections; 3-D geometry; limits and derivatives; mathematical reasoning; statistics; probability

### 1.1 Sets and functions
**Definition.** A **set** is a well-defined collection of distinct objects; A ⊆ B if every element of A is in B.

**Key facts**
1. Roster and set-builder forms; empty, singleton, finite, infinite sets; universal set.
2. Operations: union, intersection, difference, complement.
3. Power set of n elements has 2ⁿ elements.

**Rules.** n(A∪B) = n(A) + n(B) − n(A∩B); De Morgan: (A∪B)′ = A′∩B′, (A∩B)′ = A′∪B′.

**Worked example.** n(A)=20, n(B)=15, n(A∩B)=5: n(A∪B) = 30.

**Common errors.** Treating {∅} as ∅; forgetting to subtract the intersection.

> **🧠 Mnemonic — Set operations**
> **UIDC**
> U — Union
> I — Intersection
> D — Difference
> C — Complement
> *Why it sticks:* "You Include Different Commons".

**Continued.**

**Definition.** A **relation** from A to B is a subset of A×B; a **function** assigns each element of A exactly one element of B.

**Key facts**
1. Domain, codomain, range.
2. n(A×B) = n(A)·n(B).
3. Types: one-one, onto, bijective; real functions: identity, constant, modulus, greatest integer.

**Rules.** Vertical line test for functions.

**Worked example.** f(x) = 2x + 1 on {1,2,3}: range {3,5,7}.

**Common errors.** Confusing range with codomain.

> **🧠 Mnemonic — Function terms**
> **DCR**
> D — Domain (inputs)
> C — Codomain (target)
> R — Range (actual outputs)
> *Why it sticks:* "Do Contain Results".

### 1.2 Complex numbers
**Definition.** A **complex number** is z = a + ib, i² = −1.

**Key facts**
1. Modulus |z| = √(a²+b²); conjugate a − ib.
2. Quadratic ax²+bx+c=0: x = (−b ± √(b²−4ac))/2a.
3. Discriminant D<0 gives complex roots.

**Rules.** i⁴ = 1.

**Worked example.** x²+1=0 gives x = ±i.

**Common errors.** Writing i² = 1.

> **🧠 Mnemonic — Powers of i**
> **i, −1, −i, 1**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1
> *Why it sticks:* the cycle of four repeats.

### 1.3 Linear inequalities
**Definition.** A **linear inequality** relates linear expressions with <, >, ≤, ≥.

**Key facts**
1. Multiplying or dividing by a negative reverses the sign.
2. Solutions of two variables are shown on a graph (half-plane).

**Rules.** Solve 3x−5 < 7: x < 4.

**Worked example.** −2x > 6 gives x < −3.

**Common errors.** Not reversing the sign.

> **🧠 Mnemonic — Negative flips**
> **NEG-FLIP**
> Multiply or divide by negative: flip the sign
> *Why it sticks:* a negative turns the sign over.

### 1.4 Permutations and combinations
**Definition.** **Permutation**: ordered arrangement; **combination**: selection.

**Key facts**
1. ⁿPᵣ = n!/(n−r)!; ⁿCᵣ = n!/(r!(n−r)!).
2. ⁿCᵣ = ⁿCₙ₋ᵣ.
3. Fundamental counting principle.

**Rules.** Order matters for P, not for C.

**Worked example.** ⁵C₂ = 10.

**Common errors.** Using P where order is irrelevant.

> **🧠 Mnemonic — P versus C**
> **P-Place, C-Choose**
> *Why it sticks:* "Permutation Places, Combination Chooses."

### 1.5 Binomial theorem
**Definition.** (a+b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ for positive integer n.

**Key facts**
1. n+1 terms; general term Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ.
2. Middle term(s) for even/odd n.

**Rules.** Coefficients from Pascal's triangle.

**Worked example.** (1+x)³ = 1 + 3x + 3x² + x³.

**Common errors.** Off-by-one in term number.

> **🧠 Mnemonic — General term**
> **T(r+1)**
> T — r+1 th term uses ⁿCᵣ
> *Why it sticks:* "Plus one for the term".

### 1.6 Sequences and series
**Definition.** An **A.P.** has a constant difference; a **G.P.** a constant ratio.

**Key facts**
1. A.P.: aₙ = a+(n−1)d; Sₙ = n/2[2a+(n−1)d].
2. G.P.: aₙ = arⁿ⁻¹; Sₙ = a(rⁿ−1)/(r−1); S∞ = a/(1−r), |r|<1.
3. AM ≥ GM.

**Rules.** AM = (a+b)/2, GM = √(ab).

**Worked example.** 2, 5, 8: Sum of 10 terms = 5[4+27] = 155.

**Common errors.** Mixing A.P. and G.P. formulas.

> **🧠 Mnemonic — AP vs GP**
> **A-Add, G-Grow**
> AP adds d; GP multiplies by r
> *Why it sticks:* "Add for AP, Grow for GP".

### 1.7 Straight lines
**Definition.** A **straight line** is a first-degree equation in x and y.

**Key facts**
1. Slope m = (y₂−y₁)/(x₂−x₁).
2. Forms: y = mx+c; y−y₁ = m(x−x₁); x/a + y/b = 1.
3. Parallel: m₁=m₂; perpendicular: m₁m₂ = −1.
4. Distance of point from line: |Ax₁+By₁+C|/√(A²+B²).

**Rules.** Angle formula tan θ = |(m₂−m₁)/(1+m₁m₂)|.

**Worked example.** Through (1,2) with slope 3: y−2=3(x−1).

**Common errors.** Dropping the absolute value.

> **🧠 Mnemonic — Line forms**
> **SPI**
> S — Slope-intercept
> P — Point-slope
> I — Intercept form
> *Why it sticks:* "Slope, Point, Intercept".

### 1.8 Conic sections
**Definition.** Conics are sections of a cone: circle, parabola, ellipse, hyperbola.

**Key facts**
1. Circle: (x−h)²+(y−k)² = r².
2. Parabola y² = 4ax (focus (a,0)).
3. Ellipse x²/a²+y²/b²=1; e<1. Hyperbola x²/a²−y²/b²=1; e>1.

**Rules.** Eccentricity e: circle 0, parabola 1.

**Worked example.** y²=8x: a=2, focus (2,0).

**Common errors.** Swapping ellipse and hyperbola signs.

> **🧠 Mnemonic — Eccentricity**
> **0-<1-1->1**
> Circle 0, Ellipse <1, Parabola 1, Hyperbola >1
> *Why it sticks:* increasing order of e.

### 1.9 3-D geometry
**Definition.** Introduction to 3D coordinates with three axes and eight octants.

**Key facts**
1. Distance √[(x₂−x₁)²+(y₂−y₁)²+(z₂−z₁)²].
2. Section formula in 3D.

**Rules.** Midpoint average each coordinate.

**Worked example.** Distance between (0,0,0) and (1,2,2) = 3.

**Common errors.** Forgetting the z term.

> **🧠 Mnemonic — Octants**
> **8 = 2³**
> *Why it sticks:* two signs for three axes.

### 1.10 Limits and derivatives
**Definition.** The **limit** is the value a function approaches; the **derivative** f′(x) = lim (f(x+h)−f(x))/h.

**Key facts**
1. lim sin x/x = 1; d/dx xⁿ = nxⁿ⁻¹; d/dx sin x = cos x; d/dx cos x = −sin x.
2. Product rule (uv)′ = u′v+uv′; quotient rule (u/v)′ = (u′v−uv′)/v².

**Rules.** Derivative of constant is 0.

**Worked example.** d/dx (x³) = 3x².

**Common errors.** Sign error for cos.

> **🧠 Mnemonic — Product rule**
> **First × d(second) + second × d(first)**
> *Why it sticks:* a spoken rule.

### 1.11 Mathematical reasoning
**Definition.** Study of statements, connectives and validity of arguments.

**Key facts**
1. Connectives: and, or, not, implies, if and only if.
2. Negation and converse, contrapositive.
3. Quantifiers: "for all", "there exists".

**Rules.** p ⇒ q is equivalent to ~q ⇒ ~p.

**Worked example.** Contrapositive of "if rain then wet" is "if not wet then no rain".

**Common errors.** Confusing converse with contrapositive.

> **🧠 Mnemonic — Forms of p⇒q**
> **CCN**
> C — Converse q⇒p
> C — Contrapositive ~q⇒~p
> N — Negation
> *Why it sticks:* "Converse swaps, Contra swaps and negates".

### 1.12 Statistics
**Definition.** Dispersion measures spread: range, mean deviation, variance, standard deviation.

**Key facts**
1. Variance σ² = Σ(x−x̄)²/n; σ = √variance.
2. Coefficient of variation = σ/x̄ × 100.

**Rules.** Smaller CV means more consistent.

**Worked example.** 2, 4, 6: σ² = 8/3.

**Common errors.** Reporting variance as SD.

> **🧠 Mnemonic — Dispersion measures**
> **RMVS**
> R — Range
> M — Mean deviation
> V — Variance
> S — Standard deviation
> *Why it sticks:* "Really Many Values Scatter".

### 1.13 Probability
**Definition.** **Probability** P(E) = favourable outcomes/total outcomes (equally likely).

**Key facts**
1. 0 ≤ P(E) ≤ 1; P(E′) = 1−P(E).
2. P(A∪B) = P(A)+P(B)−P(A∩B).
3. Mutually exclusive, exhaustive events.

**Rules.** Sample space lists all outcomes.

**Worked example.** Die, P(even) = 3/6 = 1/2.

**Common errors.** Adding probabilities for non-exclusive events without subtracting.

> **🧠 Mnemonic — Probability bounds**
> **0 to 1**
> Impossible 0, certain 1
> *Why it sticks:* never negative, never above one.

---

## Statistics (code 37) — TE 60 + PE 20 + CE 20

*Syllabus core content:* Nature and scope of statistics; collection, classification and presentation of data; central tendency and dispersion; moments, skewness and kurtosis; correlation and regression; index numbers; time series; elementary probability; theoretical distributions; vital statistics

### 2.1 Nature and scope of statistics
**Definition.** **Statistics** is the science of collecting, presenting, analysing and interpreting numerical data.

**Key facts**
1. Descriptive vs inferential statistics.
2. Population, sample, parameter, statistic, variable, attribute.
3. Limitations: groups only, can be misused.

**Rules.** Statistic describes a sample; parameter describes a population.

**Worked example.** Mean of 50 sampled students is a statistic.

**Common errors.** Interchanging parameter and statistic.

> **🧠 Mnemonic — Parameter vs statistic**
> **PP-SS**
> P — Parameter = Population
> S — Statistic = Sample
> *Why it sticks:* matching first letters.

### 2.2 Collection, classification and presentation of data
**Definition.** Steps from raw data to display.

**Key facts**
1. Primary and secondary data; census and sampling; questionnaires.
2. Frequency distribution; class limits; cumulative frequency.
3. Diagrams (bar, pie) and graphs (histogram, polygon, ogive).

**Rules.** Pie angle = (value/total)×360°.

**Worked example.** Class 10–20: width 10, mid-value 15.

**Common errors.** Overlapping classes.

> **🧠 Mnemonic — Graphs**
> **HPO**
> H — Histogram
> P — Polygon
> O — Ogive
> *Why it sticks:* "Hear Polygons Ogle".

### 2.3 Central tendency and dispersion
**Definition.** Averages that represent a data set: mean, median, mode (also GM, HM).

**Key facts**
1. x̄ = Σfx/Σf; Median = l + ((N/2−cf)/f)h; Mode = l + ((f1−f0)/(2f1−f0−f2))h.
2. AM ≥ GM ≥ HM.

**Rules.** Use median for skewed data.

**Worked example.** 4, 6, 8: mean 6.

**Common errors.** Wrong cumulative frequency.

> **🧠 Mnemonic — Averages**
> **AGH**
> A — Arithmetic
> G — Geometric
> H — Harmonic (in descending order of size)
> *Why it sticks:* "A Great Height".

**Continued.**

**Definition.** Measures of variability: range, QD, MD, SD, CV.

**Key facts**
1. QD = (Q3−Q1)/2; σ = √(Σfd²/Σf − (Σfd/Σf)²) (step deviation scaled).
2. CV = σ/x̄ × 100.

**Rules.** SD is unaffected by change of origin.

**Worked example.** Q3=60, Q1=40: QD=10.

**Common errors.** Forgetting root.

> **🧠 Mnemonic — Measures**
> **RQMSC**
> R — Range
> Q — Quartile deviation
> M — Mean deviation
> S — SD
> C — CV
> *Why it sticks:* "Really Quick Math, Simple Calculations".

### 2.4 Moments, skewness and kurtosis
**Definition.** **Moments** μr = Σf(x−x̄)^r/Σf; **skewness** is asymmetry; **kurtosis** is peakedness.

**Key facts**
1. μ1 = 0; μ2 = variance.
2. Karl Pearson: Sk = (Mean − Mode)/σ; Bowley: (Q3+Q1−2M)/(Q3−Q1).
3. β1 = μ3²/μ2³; β2 = μ4/μ2²; kurtosis: leptokurtic β2>3, mesokurtic 3, platykurtic <3.

**Rules.** Positive skew: mean > median > mode.

**Worked example.** Mean 50, mode 44, σ 12: Sk = 0.5.

**Common errors.** Reversing order of averages.

> **🧠 Mnemonic — Kurtosis**
> **LMP: >3, =3, <3**
> L — Leptokurtic (peaked)
> M — Mesokurtic (normal)
> P — Platykurtic (flat)
> *Why it sticks:* "Lepto Lifts, Platy Plains".

### 2.5 Correlation and regression
**Definition.** **Correlation** measures association; **regression** predicts one variable from another.

**Key facts**
1. Pearson r, Spearman rs = 1−6Σd²/n(n²−1).
2. Regression lines: y on x: y−ȳ = byx(x−x̄); byx = r·σy/σx; bxy = r·σx/σy.
3. r² = bxy·byx.

**Rules.** Regression coefficients have the same sign as r.

**Worked example.** r=0.8, σy=4, σx=2: byx=1.6.

**Common errors.** Swapping byx and bxy.

> **🧠 Mnemonic — Regression slopes**
> **YX: σy over σx**
> byx = r·(σy/σx)
> *Why it sticks:* the variable named first goes on top.

### 2.6 Index numbers
**Definition.** Measures of relative change in prices or quantities.

**Key facts**
1. Laspeyres Σp1q0/Σp0q0×100; Paasche Σp1q1/Σp0q1×100; Fisher = √(L×P).
2. Tests: time reversal, factor reversal; cost-of-living index.

**Rules.** Fisher's index satisfies both reversal tests.

**Worked example.** L=120, P=108: Fisher = √(12960) ≈ 113.8.

**Common errors.** Swapping L and P weights.

> **🧠 Mnemonic — Weights**
> **LB-PC**
> Laspeyres Base, Paasche Current
> *Why it sticks:* matching initials.

### 2.7 Time series
**Definition.** A **time series** is data over time; trend is long-term movement.

**Key facts**
1. Components: trend (T), seasonal (S), cyclical (C), irregular (I).
2. Models: additive Y=T+S+C+I; multiplicative Y=T×S×C×I.
3. Trend by freehand, semi-averages, moving averages, least squares.

**Rules.** Moving average smooths fluctuation.

**Worked example.** 3-year moving average of 10, 12, 14 = 12.

**Common errors.** Placing moving averages at wrong period.

> **🧠 Mnemonic — Components**
> **TSCI**
> T — Trend
> S — Seasonal
> C — Cyclical
> I — Irregular
> *Why it sticks:* "Time Sets Cycles, Irregularly".

### 2.8 Elementary probability
**Definition.** Probability measures chance of events.

**Key facts**
1. Classical definition; addition P(A∪B)=P(A)+P(B)−P(A∩B); multiplication P(A∩B)=P(A)P(B|A).
2. Independent events: P(A∩B)=P(A)P(B).
3. Bayes' theorem (introductory).

**Rules.** P(B|A) = P(A∩B)/P(A).

**Worked example.** Two coins, P(both heads) = 1/4.

**Common errors.** Treating dependent events as independent.

> **🧠 Mnemonic — Rules**
> **OR add, AND multiply**
> *Why it sticks:* "Or means plus, And means times".

### 2.9 Theoretical distributions
**Definition.** Probability distributions of random variables: binomial, Poisson, normal.

**Key facts**
1. Binomial: P(X=r)=ⁿCᵣ pʳ qⁿ⁻ʳ; mean np; variance npq.
2. Poisson: P(X=r)=e⁻ᵐ mʳ/r!; mean = variance = m.
3. Normal: bell-shaped, mean = median = mode; about 68–95–99.7% within 1, 2, 3 σ.

**Rules.** Poisson approximates binomial for large n, small p.

**Worked example.** Binomial n=10, p=0.5: mean 5.

**Common errors.** Using Poisson when n is small.

> **🧠 Mnemonic — Normal curve areas**
> **68-95-99.7**
> within 1σ, 2σ, 3σ
> *Why it sticks:* "Sixty-eight, ninety-five, ninety-nine point seven".

### 2.10 Vital statistics
**Definition.** **Vital statistics** are statistics relating to vital events of a population, namely births, deaths, marriages, divorces and migration, collected through civil registration, the census and sample surveys, and used to measure population change.

**Key facts**
1. Sources in India: Civil Registration System (births and deaths), the decennial Census, and the Sample Registration System (SRS) for sample-based estimates.
2. **Crude birth rate (CBR)** = (live births in the year / mid-year population) x 1000.
3. **Crude death rate (CDR)** = (deaths in the year / mid-year population) x 1000.
4. **Infant mortality rate (IMR)** = (deaths of children under 1 year / live births in the year) x 1000.
5. **General fertility rate (GFR)** = (live births / women aged 15-49 mid-year) x 1000.
6. **Natural rate of increase** = CBR - CDR (per thousand); migration is excluded.
7. Standardised death rate removes the effect of differing age structures when comparing two populations.

**Rules**
Rates are per thousand of the denominator and use the mid-year (average) population; IMR uses live births, not population.

**Worked example**
A town of mid-year population 2,50,000 recorded 5,000 live births and 2,000 deaths, of which 150 were infants. CBR = 5,000/2,50,000 x 1000 = 20; CDR = 2,000/2,50,000 x 1000 = 8; IMR = 150/5,000 x 1000 = 30; natural increase = 20 - 8 = 12 per thousand.

**Common errors**
1. Using the infant population instead of live births for IMR. 2. Forgetting to multiply by 1000. 3. Treating CDR as a measure of health without age adjustment.

> **🧠 Mnemonic — Vital rates**
> **BDIN**
> B — Birth rate (births/population)
> D — Death rate
> I — Infant mortality (per live births)
> N — Natural increase = B - D
> *Why it sticks:* All four are 'per thousand'.

---

## Political Science (code 38) — TE 80 + CE 20

*Syllabus core content:* Indian Constitution at work — constitution as a living document, rights in the Indian constitution, election and representation, executive, legislature, judiciary, federalism, local government, constitution as a means of social change; Political theory — freedom, equality, social justice, rights, citizenship, nationalism, secularism, peace, development

### 3.1 Indian Constitution at work — constitution as a living document
**Definition.** The constitution evolves through amendment and interpretation.

**Key facts**
1. Article 368 allows amendment; types: simple majority, special majority, special majority with state ratification.
2. Basic structure doctrine: Kesavananda Bharati (1973).

**Rules.** Parliament cannot alter the basic structure.

**Worked example.** 42nd Amendment (1976) added "socialist" and "secular".

**Common errors.** Saying the constitution cannot be amended.

> **🧠 Mnemonic — Amendment methods**
> **SSR**
> S — Simple majority
> S — Special majority
> R — Ratification by states
> *Why it sticks:* "Simple, Special, Ratified".

### 3.2 Indian Constitution at work — rights in the Indian constitution
**Definition.** Fundamental Rights are enforceable rights in Part III.

**Key facts**
1. Six: equality, freedom, against exploitation, freedom of religion, cultural and educational rights, constitutional remedies.
2. Article 32 is the remedy; writs: habeas corpus, mandamus, prohibition, certiorari, quo warranto.
3. Directive Principles (Part IV) are non-justiciable; Fundamental Duties Part IVA.

**Rules.** Right to Property is now a legal right (Article 300A).

**Worked example.** Habeas corpus produces an illegally detained person.

**Common errors.** Listing the right to property as fundamental.

> **🧠 Mnemonic — Six Fundamental Rights**
> **EFEFCC**
> E — Equality
> F — Freedom
> E — Against Exploitation
> F — Freedom of Religion
> C — Cultural & Educational
> C — Constitutional Remedies
> *Why it sticks:* "Every Free Educated Faithful Citizen Complains".

### 3.3 Indian Constitution at work — election and representation
**Definition.** Elections choose representatives; the Election Commission conducts them.

**Key facts**
1. Electoral system: first-past-the-post.
2. Universal adult franchise at 18.
3. Reserved constituencies for SC and ST.

**Rules.** Model Code of Conduct operates during elections.

**Worked example.** A candidate with the most votes wins, even without a majority.

**Common errors.** Believing India uses proportional representation for Lok Sabha.

> **🧠 Mnemonic — FPTP**
> **FPTP**
> F — First
> P — Past
> T — The
> P — Post
> *Why it sticks:* the winner is first at the post.

### 3.4 Indian Constitution at work — executive
**Definition.** The **executive** implements laws: President, Prime Minister, Council of Ministers.

**Key facts**
1. Parliamentary form; PM heads the Council, responsible to Lok Sabha.
2. President is the nominal head; elected indirectly.
3. Permanent executive: bureaucracy.

**Rules.** Collective responsibility to the Lok Sabha.

**Worked example.** A government falls if it loses a confidence vote.

**Common errors.** Calling the President the real executive.

> **🧠 Mnemonic — Executive**
> **PPC**
> P — President (nominal)
> P — Prime Minister (real)
> C — Council of Ministers
> *Why it sticks:* "Pres Presides, PM Controls".

### 3.5 Indian Constitution at work — legislature
**Definition.** The **Parliament** makes laws: Lok Sabha, Rajya Sabha and the President.

**Key facts**
1. Lok Sabha up to 552; Rajya Sabha up to 250; Lok Sabha term 5 years.
2. Money bill introduced only in Lok Sabha.
3. Functions: legislative, financial control, executive accountability, representation.

**Rules.** Rajya Sabha is permanent, one-third retire every two years.

**Worked example.** A money bill cannot be amended by Rajya Sabha.

**Common errors.** Saying both Houses are equally powerful.

> **🧠 Mnemonic — Functions**
> **LFEC**
> L — Law-making
> F — Finance control
> E — Executive accountability
> C — Constitutional amendment
> *Why it sticks:* "Laws Fund Every Change".

### 3.6 Indian Constitution at work — judiciary
**Definition.** The **judiciary** interprets law and protects rights.

**Key facts**
1. Single integrated system: Supreme Court, High Courts, district and subordinate courts.
2. Judicial review, independence, appointment through collegium, PIL.
3. Kerala High Court is at Ernakulam.

**Rules.** Supreme Court is the guardian of the Constitution.

**Worked example.** A PIL against environmental damage.

**Common errors.** Calling India's judiciary dual.

> **🧠 Mnemonic — Hierarchy**
> **SHD**
> S — Supreme Court
> H — High Courts
> D — District courts
> *Why it sticks:* "Sit High Down".

### 3.7 Indian Constitution at work — federalism
**Definition.** **Federalism** divides power between Centre and states.

**Key facts**
1. Three lists: Union, State, Concurrent.
2. Strong Centre: emergency, Governor, All-India Services.
3. Asymmetric provisions (e.g. Article 371).

**Rules.** Residuary powers lie with the Union.

**Worked example.** Defence is Union list; police is State list.

**Common errors.** Calling India purely federal.

> **🧠 Mnemonic — Lists**
> **USC**
> U — Union
> S — State
> C — Concurrent
> *Why it sticks:* "United States Count".

### 3.8 Indian Constitution at work — local government
**Definition.** Local governments are the third tier: panchayats (73rd Amendment, 1992) and municipalities (74th).

**Key facts**
1. Three-tier panchayati raj: gram panchayat, block, district.
2. State Election Commission, State Finance Commission, reservation for women (one-third; Kerala has 50%).
3. Kerala's People's Plan Campaign (1996) strengthened decentralisation.

> ⚠️ Unverified — Kerala's 50% reservation for women in local bodies is stated from general knowledge; confirm in the book.

**Rules.** Elections every five years.

**Worked example.** Gram sabha approves beneficiary lists.

**Common errors.** Mixing 73rd and 74th.

> **🧠 Mnemonic — 73 vs 74**
> **73 Village, 74 Town**
> *Why it sticks:* "Seven-Three Village, Seven-Four Town (Fore = urban)".

### 3.9 Indian Constitution at work — constitution as a means of social change
**Definition.** The values in the Preamble and structure.

**Key facts**
1. Preamble: Sovereign, Socialist, Secular, Democratic, Republic; Justice, Liberty, Equality, Fraternity.
2. Commitment to individual dignity and social change.

**Rules.** Preamble is part of the Constitution (Kesavananda).

**Worked example.** Reservation illustrates social justice.

**Common errors.** Omitting "Fraternity".

> **🧠 Mnemonic — Preamble words**
> **SSSDR**
> S — Sovereign
> S — Socialist
> S — Secular
> D — Democratic
> R — Republic
> *Why it sticks:* "Three S, D, R".

### 3.10 Political theory — freedom
**Definition.** **Freedom** is the absence of constraints and the capacity to act.

**Key facts**
1. Negative liberty (non-interference) and positive liberty (self-development).
2. Harm principle (J.S. Mill).

**Rules.** Liberty is limited by harm to others.

**Worked example.** Speech is free but not incitement.

**Common errors.** Treating freedom as absence of all rules.

> **🧠 Mnemonic — Two liberties**
> **N-P**
> Negative = No interference; Positive = Potential
> *Why it sticks:* matching letters.

### 3.11 Political theory — equality
**Definition.** **Equality** means equal worth and equal treatment.

**Key facts**
1. Political, social, economic equality; equality of opportunity.
2. Formal vs substantive; affirmative action.

**Rules.** Treat equals equally, unequals proportionately.

**Worked example.** Reservation for historically excluded groups.

**Common errors.** Sameness is not equality.

> **🧠 Mnemonic — Kinds**
> **PSE**
> P — Political
> S — Social
> E — Economic
> *Why it sticks:* "Please Seek Equality".

### 3.12 Political theory — social justice
**Definition.** **Social justice** is fair distribution of benefits and burdens.

**Key facts**
1. Principles: equal treatment, proportionality, recognition of special needs.
2. Rawls: veil of ignorance.

**Rules.** Fair procedures matter.

**Worked example.** Scholarships for the disadvantaged.

**Common errors.** Treating justice as charity.

> **🧠 Mnemonic — Principles**
> **EPS**
> E — Equal treatment
> P — Proportionality
> S — Special needs
> *Why it sticks:* "Equal, Proportional, Special".

### 3.13 Political theory — rights
**Definition.** **Rights** are claims necessary for dignity, recognised by society and state.

**Key facts**
1. Natural, moral, legal rights; positive and negative rights.
2. Rights come with duties.

**Rules.** Rights are limited by others' rights.

**Worked example.** Right to education.

**Common errors.** Confusing legal and moral rights.

> **🧠 Mnemonic — Kinds**
> **NML**
> N — Natural
> M — Moral
> L — Legal
> *Why it sticks:* "Nature, Morals, Law".

### 3.14 Political theory — citizenship
**Definition.** **Citizenship** is full membership of a political community.

**Key facts**
1. Equal rights, solidarity, global citizenship debate.
2. India: acquired by birth, descent, registration, naturalisation, incorporation of territory.

**Rules.** Governed by the Citizenship Act 1955.

**Worked example.** Naturalisation after residence.

**Common errors.** Mixing citizen and resident.

> **🧠 Mnemonic — Acquiring citizenship**
> **BDRNI**
> B — Birth
> D — Descent
> R — Registration
> N — Naturalisation
> I — Incorporation of territory
> *Why it sticks:* "Big Dreams Reach New India".

### 3.15 Political theory — nationalism
**Definition.** **Nationalism** is attachment to a nation and its self-determination.

**Key facts**
1. Right of self-determination; nation vs state.
2. Pros: unity; cons: exclusion and conflict.

**Rules.** National identity may be civic or ethnic.

**Worked example.** Anti-colonial nationalism.

**Common errors.** Equating nation and state.

> **🧠 Mnemonic — Nation vs state**
> **N-people, S-territory**
> *Why it sticks:* nation = people with bond; state = political structure.

### 3.16 Political theory — secularism
**Definition.** **Secularism** is separation of religion and state with equal respect for all faiths.

**Key facts**
1. Western: strict separation; Indian: principled distance.
2. Preamble term "secular" added in 1976.

**Rules.** State has no religion.

**Worked example.** State-funded religious-neutral education.

**Common errors.** Equating secularism with atheism.

> **🧠 Mnemonic — Indian secularism**
> **PD**
> P — Principled
> D — Distance
> *Why it sticks:* "Principled Distance".

### 3.17 Political theory — peace
**Definition.** **Peace** is the absence of war and structural violence.

**Key facts**
1. Negative peace vs positive peace.
2. Means: dialogue, non-violence, justice.

**Rules.** Violence has direct and structural forms.

**Worked example.** Gandhian non-violence.

**Common errors.** Reducing peace to absence of war.

> **🧠 Mnemonic — Peace kinds**
> **NP**
> N — Negative (no war)
> P — Positive (justice)
> *Why it sticks:* "No war vs Plus justice".

### 3.18 Political theory — development
**Definition.** **Development** is improvement in well-being, not just income growth.

**Key facts**
1. Growth vs development; human development; sustainability.
2. Critiques: displacement, environment.

**Rules.** Participation matters in decisions.

**Worked example.** Dam projects displacing communities.

**Common errors.** Equating development with GDP.

> **🧠 Mnemonic — Aspects**
> **GHS**
> G — Growth
> H — Human well-being
> S — Sustainability
> *Why it sticks:* "Grow Humanly, Sustainably".

---

## Computer Applications (code 39) — TE 60 + PE 20 + CE 20

*Syllabus core content:* Computer fundamentals and architecture; number systems and data representation; Boolean logic; operating systems; problem-solving and algorithm design; programming in a structured language — data types, operators, control structures, arrays, strings, functions; database concepts and SQL basics; networking and the internet; web design fundamentals; IT applications in business; cyber ethics and IT security

### 4.1 Computer fundamentals and architecture
**Definition.** A **computer** is an electronic device that accepts data, processes it and gives output under stored instructions.

**Key facts**
1. Components: input, CPU (ALU + CU + registers), memory, output, storage.
2. Memory: primary (RAM, ROM), secondary (HDD, SSD), cache.
3. Software: system, application, utility; hardware.

**Rules.** RAM is volatile; ROM non-volatile.

**Worked example.** Keyboard (input) -> CPU -> monitor (output).

**Common errors.** Confusing memory with storage.

> **🧠 Mnemonic — IPO + S**
> **IPOS**
> I — Input
> P — Processing
> O — Output
> S — Storage
> *Why it sticks:* "Input, Process, Output, Store".

### 4.2 Number systems and data representation
**Definition.** Computers store data as binary digits.

**Key facts**
1. Systems: binary (2), octal (8), decimal (10), hexadecimal (16).
2. Conversion by successive division/ place values.
3. Codes: ASCII, Unicode; 1 byte = 8 bits.

**Rules.** Decimal -> binary: divide by 2, read remainders upward.

**Worked example.** 13 = 1101₂.

**Common errors.** Reading remainders downward.

> **🧠 Mnemonic — Bases**
> **BODH: 2-8-10-16**
> B — Binary 2
> O — Octal 8
> D — Decimal 10
> H — Hex 16
> *Why it sticks:* "Big Old Dogs Howl".

### 4.3 Boolean logic
**Definition.** **Boolean logic** is the algebra of two-valued variables (true/false, 1/0) with operations AND, OR and NOT, used to design digital circuits and conditions in programs.

**Key facts**
1. AND (x . y) is 1 only if both inputs are 1; OR (x + y) is 1 if at least one input is 1; NOT (x') inverts the input.
2. NAND = NOT(AND) and NOR = NOT(OR) are universal gates (any circuit can be built from either alone); XOR is 1 when the inputs differ.
3. Basic laws: identity (x+0 = x; x.1 = x), null (x+1 = 1; x.0 = 0), idempotent (x+x = x), complement (x+x' = 1; x.x' = 0), double negation (x'' = x), commutative, associative, distributive.
4. **De Morgan's laws:** (x . y)' = x' + y'; (x + y)' = x' . y'.
5. A truth table lists the output for every combination of inputs; n inputs give 2^n rows.

**Rules**
Precedence: NOT, then AND, then OR (use brackets to be explicit).

**Worked example**
Prove (x + y)' = x' . y': for x=0,y=0: LHS 1, RHS 1; x=0,y=1: LHS 0, RHS 1.0 = 0; x=1,y=0: 0 and 0; x=1,y=1: 0 and 0. All rows agree, so the law holds.

**Common errors**
1. Treating OR as arithmetic addition (1+1 = 1 here). 2. Applying De Morgan's law without changing the operator. 3. Forgetting 2^n rows in a truth table.

> **🧠 Mnemonic — Basic gates**
> **AON**
> A — AND (both)
> O — OR (either)
> N — NOT (flip)
> *Why it sticks:* "A-O-N": all, one, none... of the input stays.

### 4.4 Operating systems
**Definition.** An **operating system (OS)** is system software that manages the hardware and software resources of a computer and provides an interface between the user and the hardware.

**Key facts**
1. Functions: process management, memory management, file management, device (I/O) management, security and access control, user interface.
2. Types: batch, multiprogramming, multitasking/time-sharing, real-time, single-user vs multi-user, distributed.
3. Examples: Windows, Linux, macOS (desktop); Android, iOS (mobile).
4. Interfaces: command line (CLI) and graphical user interface (GUI).
5. Booting: loading the OS kernel from storage into RAM at start-up.
6. A **file** is a named collection of data; a **folder (directory)** organises files in a hierarchy.

**Rules**
Scheduling example rule (FCFS): processes run in order of arrival; waiting time = start time - arrival time.

**Worked example**
Three processes arrive together with CPU bursts P1 = 5, P2 = 3, P3 = 2 ms. FCFS: P1 starts 0, P2 starts 5, P3 starts 8. Waiting times 0, 5, 8; average = 13/3 = 4.33 ms.

**Common errors**
1. Calling the OS application software. 2. Confusing GUI with the OS itself. 3. Mixing memory (RAM) and storage.

> **🧠 Mnemonic — Functions of an OS**
> **PMFDS**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security
> *Why it sticks:* The five jobs the OS does for every program.

### 4.5 Problem-solving and algorithm design
**Definition.** An **algorithm** is a finite, step-by-step procedure to solve a problem; a **flowchart** is its diagram.

**Key facts**
1. Steps: define, analyse, algorithm, code, test, document.
2. Flowchart symbols: terminal, process, decision, input/output, connector.
3. Properties: finiteness, definiteness, input, output, effectiveness.

**Rules.** Algorithm must terminate.

**Worked example.** Largest of two numbers: read a, b; if a > b, output a; else output b.

**Common errors.** Infinite loops.

> **🧠 Mnemonic — Problem-solving steps**
> **DAACTD**
> D — Define
> A — Analyse
> A — Algorithm
> C — Code
> T — Test
> D — Document
> *Why it sticks:* "Do All Analyses Carefully, Then Deliver".

### 4.6 Programming in a structured language — data types, operators, control structures, arrays, strings, functions
**Definition.** A **structured programming language** uses sequence, selection and iteration.

**Key facts**
1. Structure: header, main function, statements.
2. Translators: compiler, interpreter, assembler.
3. Tokens: keywords, identifiers, literals, operators, punctuators.

**Rules.** Compile, then run.

**Worked example.** A program printing "Hello".

**Common errors.** Missing statement terminators.

> **🧠 Mnemonic — Tokens**
> **KILOP**
> K — Keywords
> I — Identifiers
> L — Literals
> O — Operators
> P — Punctuators
> *Why it sticks:* "Keep It Logical, Orderly, Precise".

**Continued.**

**Definition.** Building blocks of programs.

**Key facts**
1. Data types: int, float, char, string, boolean.
2. Operators: arithmetic, relational, logical, assignment.
3. Control: if/else, switch (selection); for, while, do-while (loops).
4. Array: collection of same-type elements, zero-indexed; function: reusable block.

**Rules.** Array indices start at 0; function = name + parameters + body.

**Worked example.** Sum of 1..5 using a for loop = 15.

**Common errors.** Off-by-one in loops; = for ==.

> **🧠 Mnemonic — Control statements**
> **SSI**
> S — Sequence
> S — Selection
> I — Iteration
> *Why it sticks:* "Straight, Select, Iterate".

### 4.7 Database concepts and SQL basics
**Definition.** A **database** is an organised collection of data; a **DBMS** manages it.

**Key facts**
1. Terms: table (relation), tuple, attribute, primary key, foreign key.
2. Advantages: reduced redundancy, consistency, security.
3. Relational model.

**Rules.** Primary key unique and not null.

**Worked example.** Student table with RollNo as primary key.

**Common errors.** Using a non-unique field as a key.

> **🧠 Mnemonic — Relational terms**
> **TTAPF**
> T — Table
> T — Tuple
> A — Attribute
> P — Primary key
> F — Foreign key
> *Why it sticks:* "Tables Tell All, Primary First".

**Continued.**

**Definition.** **SQL** is the language for relational databases.

**Key facts**
1. DDL: CREATE, ALTER, DROP; DML: INSERT, UPDATE, DELETE, SELECT.
2. Clauses: WHERE, ORDER BY, GROUP BY; aggregates COUNT, SUM, AVG, MAX, MIN.

**Rules.** SELECT col FROM table WHERE condition.

**Worked example.** SELECT name FROM student WHERE marks > 80;

**Common errors.** Forgetting WHERE in UPDATE/DELETE.

> **🧠 Mnemonic — DML verbs**
> **ISUD**
> I — Insert
> S — Select
> U — Update
> D — Delete
> *Why it sticks:* "I Select, Update, Delete".

### 4.8 Networking and the internet
**Definition.** A **network** connects computers to share resources; the **internet** is a global network of networks.

**Key facts**
1. Types: LAN, MAN, WAN; topologies: bus, star, ring, mesh.
2. Devices: hub, switch, router, modem.
3. Internet services: WWW, e-mail, FTP; protocols: TCP/IP, HTTP.

**Rules.** Each device has an IP address.

**Worked example.** Computer lab: star-topology LAN.

**Common errors.** Mixing internet with the web.

> **🧠 Mnemonic — Network types**
> **LMW**
> L — LAN
> M — MAN
> W — WAN
> *Why it sticks:* "Local, Metro, Wide".

### 4.9 Web design fundamentals
**Definition.** **Web design** is the planning and creation of web pages using markup (HTML) and styling (CSS), which a browser requests from a web server and displays.

**Key facts**
1. HTML (HyperText Markup Language) describes structure using tags: html, head, title, body, h1-h6, p, a, img, ul/ol/li, table, form.
2. A **URL** identifies a resource: protocol://domain/path (e.g. https://www.example.com/page.html).
3. CSS (Cascading Style Sheets) controls colours, fonts and layout; it can be inline, internal or external.
4. Static pages are fixed; dynamic pages are generated by server/client scripts.
5. A hyperlink is created with the anchor tag: <a href="url">text</a>.
6. Browser = client program that requests pages; web server = program that supplies them (HTTP/HTTPS).

**Rules**
Most HTML elements have an opening and a closing tag; attributes go in the opening tag; the page skeleton is html > head (title) + body.

**Worked example**
<html><head><title>My Shop</title></head><body><h1>Welcome</h1><p>Open daily.</p><a href="menu.html">Menu</a></body></html> displays a heading, a paragraph and a link.

**Common errors**
1. Forgetting closing tags. 2. Putting page content in the head. 3. Confusing HTML (structure) and CSS (style).

> **🧠 Mnemonic — HTML page skeleton**
> **HHTB**
> H — html root
> H — head
> T — title
> B — body
> *Why it sticks:* Wrap everything in html, put the head and title first, the visible content in body.

> ⚠️ Unverified — the Lakshadweep syllabus lists "web design fundamentals" only by name; the depth of HTML/CSS coverage in the SCERT book was not confirmed.

### 4.10 IT applications in business
**Definition.** Use of IT in business functions.

**Key facts**
1. Examples: accounting software, ERP, CRM, MIS, spreadsheets, electronic fund transfer.
2. Benefits: speed, accuracy, reduced cost.

**Rules.** Choose software to match function.

**Worked example.** Billing software at a retail store.

**Common errors.** Treating IT as replacing management.

> **🧠 Mnemonic — IT systems**
> **ECM**
> E — ERP
> C — CRM
> M — MIS
> *Why it sticks:* "Every Customer Matters".

**Continued.**

**Definition.** **E-commerce** is buying/selling online; **e-business** covers all electronic business activities; **e-governance** is government services delivered electronically.

**Key facts**
1. Models: B2B, B2C, C2C, B2G.
2. E-governance: G2C, G2B, G2G.
3. Payment: cards, net banking, UPI.

**Rules.** E-commerce is a subset of e-business.

**Worked example.** Online filing of returns is G2C.

**Common errors.** Treating e-governance as e-commerce.

> **🧠 Mnemonic — Governance models**
> **G2C-G2B-G2G**
> Government to Citizen, Business, Government
> *Why it sticks:* "G2 three".

### 4.11 Cyber ethics and IT security
**Definition.** Rules and safeguards for responsible use of technology.

**Key facts**
1. Threats: virus, worm, trojan, phishing, hacking, ransomware.
2. Safeguards: antivirus, firewall, strong password, backup, encryption.
3. IT Act 2000 (amended 2008) recognises e-records and digital signatures and punishes cyber crime.
4. Ethics: respect for privacy, intellectual property, no plagiarism.

**Rules.** Report cyber crime on the national portal.

**Worked example.** A fake bank mail asking for OTP is phishing.

**Common errors.** Sharing OTP; using pirated software.

> **🧠 Mnemonic — Safeguards**
> **FABES**
> F — Firewall
> A — Antivirus
> B — Backup
> E — Encryption
> S — Strong password
> *Why it sticks:* "Fabulous Safe".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Set operations | UIDC | U — Union; I — Intersection; D — Difference; C — Complement |
| 2 | Function terms | DCR | D — Domain (inputs); C — Codomain (target); R — Range (actual outputs) |
| 3 | Powers of i | i, −1, −i, 1 | i¹ = i; i² = −1; i³ = −i; i⁴ = 1 |
| 4 | Negative flips | NEG-FLIP | Multiply or divide by negative: flip the sign |
| 5 | P versus C | P-Place, C-Choose |  |
| 6 | General term | T(r+1) | T — r+1 th term uses ⁿCᵣ |
| 7 | AP vs GP | A-Add, G-Grow | AP adds d; GP multiplies by r |
| 8 | Line forms | SPI | S — Slope-intercept; P — Point-slope; I — Intercept form |
| 9 | Eccentricity | 0-<1-1->1 | Circle 0, Ellipse <1, Parabola 1, Hyperbola >1 |
| 10 | Octants | 8 = 2³ |  |
| 11 | Product rule | First × d(second) + second × d(first) |  |
| 12 | Forms of p⇒q | CCN | C — Converse q⇒p; C — Contrapositive ~q⇒~p; N — Negation |
| 13 | Dispersion measures | RMVS | R — Range; M — Mean deviation; V — Variance; S — Standard deviation |
| 14 | Probability bounds | 0 to 1 | Impossible 0, certain 1 |
| 15 | Parameter vs statistic | PP-SS | P — Parameter = Population; S — Statistic = Sample |
| 16 | Graphs | HPO | H — Histogram; P — Polygon; O — Ogive |
| 17 | Averages | AGH | A — Arithmetic; G — Geometric; H — Harmonic (in descending order of size) |
| 18 | Measures | RQMSC | R — Range; Q — Quartile deviation; M — Mean deviation; S — SD; C — CV |
| 19 | Kurtosis | LMP: >3, =3, <3 | L — Leptokurtic (peaked); M — Mesokurtic (normal); P — Platykurtic (flat) |
| 20 | Regression slopes | YX: σy over σx | byx = r·(σy/σx) |
| 21 | Weights | LB-PC | Laspeyres Base, Paasche Current |
| 22 | Components | TSCI | T — Trend; S — Seasonal; C — Cyclical; I — Irregular |
| 23 | Rules | OR add, AND multiply |  |
| 24 | Normal curve areas | 68-95-99.7 | within 1σ, 2σ, 3σ |
| 25 | Vital rates | BDIN | B — Birth rate (births/population); D — Death rate; I — Infant mortality (per live births); N — Natural increase = B - D |
| 26 | Amendment methods | SSR | S — Simple majority; S — Special majority; R — Ratification by states |
| 27 | Six Fundamental Rights | EFEFCC | E — Equality; F — Freedom; E — Against Exploitation; F — Freedom of Religion; C — Cultural & Educational; C — Constitutional Remedies |
| 28 | FPTP | FPTP | F — First; P — Past; T — The; P — Post |
| 29 | Executive | PPC | P — President (nominal); P — Prime Minister (real); C — Council of Ministers |
| 30 | Functions | LFEC | L — Law-making; F — Finance control; E — Executive accountability; C — Constitutional amendment |
| 31 | Hierarchy | SHD | S — Supreme Court; H — High Courts; D — District courts |
| 32 | Lists | USC | U — Union; S — State; C — Concurrent |
| 33 | 73 vs 74 | 73 Village, 74 Town |  |
| 34 | Preamble words | SSSDR | S — Sovereign; S — Socialist; S — Secular; D — Democratic; R — Republic |
| 35 | Two liberties | N-P | Negative = No interference; Positive = Potential |
| 36 | Kinds | PSE | P — Political; S — Social; E — Economic |
| 37 | Principles | EPS | E — Equal treatment; P — Proportionality; S — Special needs |
| 38 | Kinds | NML | N — Natural; M — Moral; L — Legal |
| 39 | Acquiring citizenship | BDRNI | B — Birth; D — Descent; R — Registration; N — Naturalisation; I — Incorporation of territory |
| 40 | Nation vs state | N-people, S-territory |  |
| 41 | Indian secularism | PD | P — Principled; D — Distance |
| 42 | Peace kinds | NP | N — Negative (no war); P — Positive (justice) |
| 43 | Aspects | GHS | G — Growth; H — Human well-being; S — Sustainability |
| 44 | IPO + S | IPOS | I — Input; P — Processing; O — Output; S — Storage |
| 45 | Bases | BODH: 2-8-10-16 | B — Binary 2; O — Octal 8; D — Decimal 10; H — Hex 16 |
| 46 | Basic gates | AON | A — AND (both); O — OR (either); N — NOT (flip) |
| 47 | Functions of an OS | PMFDS | P — Process management; M — Memory management; F — File management; D — Device management; S — Security |
| 48 | Problem-solving steps | DAACTD | D — Define; A — Analyse; A — Algorithm; C — Code; T — Test; D — Document |
| 49 | Tokens | KILOP | K — Keywords; I — Identifiers; L — Literals; O — Operators; P — Punctuators |
| 50 | Control statements | SSI | S — Sequence; S — Selection; I — Iteration |
| 51 | Relational terms | TTAPF | T — Table; T — Tuple; A — Attribute; P — Primary key; F — Foreign key |
| 52 | DML verbs | ISUD | I — Insert; S — Select; U — Update; D — Delete |
| 53 | Network types | LMW | L — LAN; M — MAN; W — WAN |
| 54 | HTML page skeleton | HHTB | H — html root; H — head; T — title; B — body |
| 55 | IT systems | ECM | E — ERP; C — CRM; M — MIS |
| 56 | Governance models | G2C-G2B-G2G | Government to Citizen, Business, Government |
| 57 | Safeguards | FABES | F — Firewall; A — Antivirus; B — Backup; E — Encryption; S — Strong password |

---

## Sources
- Parent syllabus: `../LD_Class-11_Commerce.md` §3.4.
- SCERT Kerala higher-secondary first-year books for Mathematics, Statistics, Political Science, Computer Applications (editions unconfirmed).
- NCERT Class XI Mathematics, Statistics, Indian Constitution at Work, Political Theory, Computer Science (scope reference).
