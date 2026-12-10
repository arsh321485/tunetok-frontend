---
notes_for: open|TSOSS
board: TSOSS (Telangana Open School Society, TOSS)
level: SSC (Class 10 equivalent)
subject: Mathematics (211)
textbook: NIOS Secondary Mathematics (matching code 211)
session: 2026-27
units_covered: 6
last_written: 2026-10-21
---

# TSOSS SSC — Mathematics (211): Complete Study Notes

*Based on the syllabus in `../TSOSS.md` section 3.1 · 100 marks*

> ⚠️ Unverified — TOSS published no syllabus or textbook that could be retrieved. These notes follow the **NIOS Secondary Mathematics curriculum for the matching code 211**, exactly as the parent syllabus file does. Where TOSS study material exists, it governs.

## How to use these notes

Each module of the syllabus is a `##` section and every sub-topic in its table cell is its own `###`. Each gives a definition, key facts, rules, a worked example, common errors and (where a list exists) a 🧠 mnemonic. All mnemonics are collected at the end.

---

## Module 1 — Algebra

### 1.1 Number systems — natural, whole, integers, rational and irrational, real numbers

**Definition.** **Natural numbers** N = {1, 2, 3, …}; **whole numbers** W = {0, 1, 2, …}; **integers** Z = {…, −2, −1, 0, 1, 2, …}; **rational numbers** Q are numbers of the form p/q with p, q integers, q ≠ 0; **irrational numbers** cannot be so written; **real numbers** R = rationals together with irrationals.

**Key facts**
1. N ⊂ W ⊂ Z ⊂ Q ⊂ R.
2. A rational number has a terminating or non-terminating **recurring** decimal; an irrational has a non-terminating **non-recurring** decimal.
3. √2, √3, π are irrational; 22/7 is only an approximation of π.
4. Between any two rationals there are infinitely many rationals.

**Rules.** Every real number corresponds to exactly one point on the number line, and vice versa.

**Worked example.** Express 0.\overline{3} as p/q. Let x = 0.333…; 10x = 3.333…; 10x − x = 3 so 9x = 3, x = 1/3.

**Common errors.** Calling 0 a natural number (it is whole); calling √16 irrational (it equals 4); treating 22/7 as exactly π.

> **🧠 Mnemonic — number-set order**
> **"Nobody Wants Zero Quarrels, Right?"**
> N — Natural
> W — Whole
> Z — Integers
> Q — Rational
> R — Real
> *Why it sticks:* each set sits inside the next one, left to right.

### 1.2 Surds and rationalisation

**Definition.** A **surd** is an irrational root of a rational number, e.g. √2, ∛5. **Rationalisation** removes the surd from a denominator by multiplying with a suitable factor.

**Key facts / rules**
1. √a × √b = √(ab); √a / √b = √(a/b) (a, b > 0).
2. (a + √b)(a − √b) = a² − b — the **conjugate** pair.
3. 1/√a = √a / a.

**Worked example.** Rationalise 1/(3 + √2). Multiply top and bottom by (3 − √2): (3 − √2)/(9 − 2) = (3 − √2)/7.

**Common errors.** Writing √a + √b = √(a + b); multiplying by the same surd rather than the conjugate when the denominator is a binomial.

### 1.3 Exponents and radicals

**Definition.** aⁿ means a multiplied by itself n times; a^(1/n) is the **nth root** of a.

**Rules (a, b > 0)**
1. aᵐ × aⁿ = aᵐ⁺ⁿ
2. aᵐ ÷ aⁿ = aᵐ⁻ⁿ
3. (aᵐ)ⁿ = aᵐⁿ
4. (ab)ⁿ = aⁿbⁿ
5. a⁰ = 1; a⁻ⁿ = 1/aⁿ; a^(m/n) = (ⁿ√a)ᵐ

**Worked example.** Simplify 8^(2/3). Cube root of 8 is 2; 2² = 4.

**Common errors.** Adding exponents when multiplying different bases (2³ × 3² ≠ 6⁵); reading a⁻ⁿ as a negative number.

> **🧠 Mnemonic — laws of indices**
> **"Multiply — Add; Divide — Subtract; Power of power — Multiply"**
> *Why it sticks:* the operation on the bases is "one level down" on the exponents.

### 1.4 Algebraic expressions and polynomials — degree, zeroes, remainder and factor theorems, factorisation

**Definition.** A **polynomial** in x is a sum of terms of the form aₖxᵏ with whole-number powers; its **degree** is the highest power. A **zero** of p(x) is a value c with p(c) = 0.

**Key facts**
1. Degree 1: linear; 2: quadratic; 3: cubic. A constant is degree 0.
2. A polynomial of degree n has at most n zeroes.

**Rules**
- **Remainder theorem:** on dividing p(x) by (x − a), remainder = p(a).
- **Factor theorem:** (x − a) is a factor of p(x) iff p(a) = 0.
- Factorise by common factor, grouping, splitting the middle term, or the factor theorem.

**Worked example.** Factorise x³ − 6x² + 11x − 6. p(1) = 1 − 6 + 11 − 6 = 0, so (x − 1) is a factor. Dividing: x² − 5x + 6 = (x − 2)(x − 3). So p(x) = (x − 1)(x − 2)(x − 3).

**Common errors.** Using p(−a) for divisor (x − a); calling 1/x or √x terms polynomial terms.

> **🧠 Mnemonic — degree names**
> **"Lazy Quiet Cats"** — Linear (1), Quadratic (2), Cubic (3).
> *Why it sticks:* alphabetical order matches degree order.

### 1.5 Special products

**Rules**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (a + b)³ = a³ + 3a²b + 3ab² + b³
6. a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²)

**Worked example.** 103² = (100 + 3)² = 10000 + 600 + 9 = 10609.

**Common errors.** Dropping the middle term 2ab; wrong sign inside the second bracket of a³ ± b³.

> **🧠 Mnemonic — sign pattern in a³ ± b³**
> **"SOAP"** — Same, Opposite, Always Positive: the first bracket has the Same sign as the cube, the next Opposite, the last Always Positive.
> *Why it sticks:* a cleaning word you already know.

### 1.6 Linear equations in one and two variables

**Definition.** A **linear equation** has variables only to the first power. In two variables: ax + by + c = 0, whose graph is a straight line.

**Rules.** Solve a pair by **substitution**, **elimination** or **graph**. The pair a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0 has:
- a unique solution if a₁/a₂ ≠ b₁/b₂ (intersecting lines);
- no solution if a₁/a₂ = b₁/b₂ ≠ c₁/c₂ (parallel);
- infinitely many if all three ratios are equal (coincident).

**Worked example.** x + y = 5, x − y = 1. Add: 2x = 6, x = 3, y = 2.

**Common errors.** Not changing sign when moving a term across; not multiplying every term when scaling an equation.

### 1.7 Quadratic equations

**Definition.** ax² + bx + c = 0, a ≠ 0.

**Rules**
1. Factorisation; completing the square; **formula** x = (−b ± √(b² − 4ac)) / 2a.
2. **Discriminant** D = b² − 4ac: D > 0 two distinct real roots; D = 0 equal roots; D < 0 no real roots.
3. Sum of roots = −b/a; product = c/a.

**Worked example.** x² − 5x + 6 = 0: D = 25 − 24 = 1; x = (5 ± 1)/2 = 3 or 2.

**Common errors.** Forgetting the ± (losing one root); dividing both sides by x and losing the root x = 0.

> **🧠 Mnemonic — quadratic formula song**
> **"x equals minus b, plus or minus the square root of b squared minus four a c, all over two a."**
> *Why it sticks:* sung to any tune it fixes the order of every symbol.

### 1.8 Arithmetic progressions

**Definition.** An **AP** is a sequence in which each term exceeds the previous by a constant **common difference** d.

**Rules**
1. nth term: aₙ = a + (n − 1)d.
2. Sum of n terms: Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), l = last term.

**Worked example.** Sum of the first 20 terms of 3, 7, 11, …: a = 3, d = 4. S₂₀ = 10 [6 + 76] = 820.

**Common errors.** Using n·d instead of (n − 1)d; checking d only from one pair of terms.

---

## Module 2 — Commercial Mathematics

### 2.1 Ratio, proportion and percentage

**Definition.** **Ratio** a : b compares two like quantities; **proportion** states two ratios equal, a : b = c : d, so ad = bc. **Percentage** is a ratio per hundred.

**Rules.** x % of N = xN/100. Percentage change = (change / original) × 100. Quantities in the ratio a : b with total T: shares Ta/(a + b) and Tb/(a + b).

**Worked example.** Divide ₹ 560 in the ratio 3 : 5. Shares = 560 × 3/8 = ₹ 210 and 560 × 5/8 = ₹ 350.

**Common errors.** Taking the base as the new value when computing percentage change; ratios of unlike units.

### 2.2 Profit, loss and discount

**Rules**
1. Profit = SP − CP; Loss = CP − SP.
2. Profit % = Profit/CP × 100; Loss % = Loss/CP × 100 (always on **cost**).
3. Discount = Marked Price − SP; Discount % = Discount/MP × 100 (on **marked price**).

**Worked example.** MP ₹ 800 with 10% discount: SP = 720. If CP = 600, profit = 120, profit % = 20.

**Common errors.** Computing profit % on SP; discount % on SP.

> **🧠 Mnemonic — which base?**
> **"Profit on Cost, Discount on Marked"**
> *Why it sticks:* P-C and D-M are the only pairs you need.

### 2.3 Simple and compound interest

**Rules**
1. SI = P × R × T / 100; Amount A = P + SI.
2. CI: A = P (1 + R/100)ⁿ; CI = A − P.
3. Half-yearly compounding: rate R/2, periods 2n.

**Worked example.** ₹ 10,000 at 10% for 2 years: SI = 2000. CI: A = 10000 × 1.1² = 12100, so CI = 2100.

**Common errors.** Reporting A when CI is asked; using years where half-years are needed.

### 2.4 Instalment buying

**Definition.** Buying on payment of a down payment plus equal periodic instalments, which cost more than the cash price because interest is charged on the balance.

**Rules.** Balance = cash price − down payment. Interest = SI on the balance (as the question specifies). Total price = down payment + instalments.

**Worked example.** Cash price ₹ 5,000; ₹ 1,000 down, and ₹ 4,200 in total later. Total paid = 5,200; extra charge = ₹ 200.

**Common errors.** Charging interest on the full cash price instead of the unpaid balance.

### 2.5 Banking and taxation

**Key facts**
1. Accounts: savings, current, fixed (term) and recurring deposits.
2. Interest on deposits is SI or CI as per the scheme.
3. GST (goods and services tax) is levied on supply; tax is added to the price: price with GST = base price × (1 + rate/100).
4. Income tax is on taxable income after the permitted deductions.

**Worked example.** Item ₹ 2,000 + 18% GST = 2000 × 1.18 = ₹ 2,360.

**Common errors.** Subtracting GST instead of adding; treating recurring-deposit interest as on the full sum for the full time.

---

## Module 3 — Geometry

### 3.1 Lines and angles

**Key facts**
1. Linear pair: sum 180°. Vertically opposite angles are equal.
2. A transversal across parallel lines: corresponding, alternate interior angles equal; co-interior sum 180°.
3. Angle-sum of a triangle = 180°; exterior angle = sum of the two interior opposite angles.

**Worked example.** Co-interior angles are (2x + 10)° and (3x − 20)°: 5x − 10 = 180, x = 38.

**Common errors.** Applying parallel-line results when lines are not parallel.

> **🧠 Mnemonic — transversal angle shapes**
> **F, Z, C** — F = corresponding (equal), Z = alternate (equal), C = co-interior (supplementary).
> *Why it sticks:* the letter is literally the shape the lines draw.

### 3.2 Congruence of triangles

**Definition.** Two triangles are **congruent** when all corresponding sides and angles are equal.

**Rules.** Criteria: **SSS, SAS, ASA, AAS, RHS**. CPCT — corresponding parts of congruent triangles are equal.

**Worked example.** In an isosceles triangle ABC with AB = AC, the median AD gives △ABD ≅ △ACD (SSS), so ∠B = ∠C.

**Common errors.** "SSA" or "AAA" as a congruence test (neither is valid).

> **🧠 Mnemonic — congruence tests**
> **"SSS, SAS, ASA, AAS, RHS — and never a donkey's ASS"** (SSA is invalid).
> *Why it sticks:* the funny exception is what you remember.

### 3.3 Concurrent lines in a triangle

**Definition.** Lines meeting at one point are **concurrent**.

**Key facts**
1. Medians meet at the **centroid**, dividing each median 2 : 1 from the vertex.
2. Altitudes meet at the **orthocentre**.
3. Perpendicular bisectors of sides meet at the **circumcentre** (centre of the circumcircle).
4. Angle bisectors meet at the **incentre** (centre of the incircle).

**Common errors.** Mixing circumcentre and incentre.

> **🧠 Mnemonic — four centres**
> **"Median–Centroid, Altitude–Orthocentre, Bisector(perp.)–Circumcentre, Angle bisector–Incentre"** — "MA-BA" : **M**edian, **A**ltitude, **B**isector, **A**ngle-bisector.
> *Why it sticks:* the order follows the usual textbook sequence.

### 3.4 Quadrilaterals

**Key facts**
1. Angle sum = 360°.
2. Parallelogram: opposite sides and angles equal; diagonals bisect each other.
3. Rectangle: parallelogram with right angles, equal diagonals. Rhombus: all sides equal, diagonals perpendicular bisectors. Square: both.
4. **Mid-point theorem:** the segment joining midpoints of two sides of a triangle is parallel to the third and half of it.

**Worked example.** In a parallelogram, two adjacent angles are x and 2x: 3x = 180, so 60° and 120°.

**Common errors.** Saying a rhombus has equal diagonals; that is the rectangle.

### 3.5 Similarity of triangles

**Definition.** Triangles are **similar** if corresponding angles are equal and sides proportional.

**Rules**
1. Tests: AA, SAS (ratio), SSS (ratio).
2. **Basic proportionality (Thales) theorem:** a line parallel to one side divides the other two proportionally.
3. Ratio of areas = square of ratio of corresponding sides.
4. **Pythagoras:** in a right triangle, hyp² = base² + perp².

**Worked example.** Sides 3 : 5; area ratio 9 : 25. If the smaller area is 18 cm², the larger is 50 cm².

**Common errors.** Using the side ratio itself for areas.

### 3.6 Circles — chords, arcs, angles in a segment, cyclic quadrilaterals

**Key facts**
1. Equal chords subtend equal angles at the centre; the perpendicular from the centre bisects a chord.
2. The angle at the centre is **twice** the angle at the circumference on the same arc.
3. Angles in the same segment are equal; the angle in a semicircle is 90°.
4. In a **cyclic quadrilateral** opposite angles sum to 180°; the exterior angle equals the interior opposite angle.

**Worked example.** Arc subtends 80° at the centre, so 40° at the circumference.

**Common errors.** Halving when the question needs doubling; using the converse without cyclicity.

### 3.7 Tangents

**Key facts**
1. A tangent touches the circle at one point and is perpendicular to the radius there.
2. Two tangents from an external point are equal in length.
3. Tangent length = √(d² − r²), d = distance from the centre.

**Worked example.** d = 13, r = 5 gives tangent = √(169 − 25) = 12.

**Common errors.** Taking the tangent length as d − r.

### 3.8 Constructions

**Key facts.** Bisector of an angle or segment; perpendicular at a point; triangle from SSS, SAS, ASA; division of a segment in a given ratio; tangent from an external point.

**Rules.** Use only compass and ruler; leave arcs visible; write steps of construction.

**Common errors.** Changing compass width between arcs that must be equal; omitting the steps.

### 3.9 Coordinate geometry — distance and section formulae

**Rules**
1. Distance between (x₁, y₁), (x₂, y₂): d = √[(x₂ − x₁)² + (y₂ − y₁)²].
2. Section (internal, ratio m : n): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).
3. Midpoint: ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example.** Distance (1, 2) to (4, 6): √(9 + 16) = 5.

**Common errors.** Swapping the cross-multiplication in the section formula (m goes with the **second** point's coordinate).

> **🧠 Mnemonic — quadrant signs**
> **"All Students Take Chocolate"** — Quadrant I all (+,+); II (−,+); III (−,−); IV (+,−).
> *Why it sticks:* anticlockwise order, same as ASTC for trigonometry.

---

## Module 4 — Mensuration

### 4.1 Perimeter and area of plane figures

**Rules**

| Figure | Perimeter | Area |
|---|---|---|
| Rectangle | 2(l + b) | l × b |
| Square | 4a | a² |
| Triangle | a + b + c | ½ × base × height; √[s(s−a)(s−b)(s−c)], s = half perimeter |
| Parallelogram | 2(a + b) | base × height |
| Trapezium | sum of sides | ½ (a + b) h |
| Circle | 2πr | πr² |

**Worked example.** Triangle 13, 14, 15: s = 21; area = √(21·8·7·6) = 84.

**Common errors.** Using the slant side as height; mixing units.

### 4.2 Surface area and volume of the cube, cuboid, cylinder, cone and sphere

**Rules**

| Solid | Curved/lateral area | Total surface area | Volume |
|---|---|---|---|
| Cube | 4a² | 6a² | a³ |
| Cuboid | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(r + l) | ⅓πr²h |
| Sphere | — | 4πr² | 4/3 πr³ |

Cone: l² = r² + h².

**Worked example.** Cylinder r = 7, h = 10: volume = 22/7 × 49 × 10 = 1540.

**Common errors.** Using h for l in the cone area; forgetting the ⅓.

> **🧠 Mnemonic — cone vs cylinder volume**
> **"A cone is a third of its cylinder"** — three cones fill one cylinder of same base and height.
> *Why it sticks:* three ice-cream cones pour into one tub.

---

## Module 5 — Trigonometry

### 5.1 Trigonometric ratios of an acute angle

**Definition.** In a right triangle with angle θ: sin θ = perp/hyp, cos θ = base/hyp, tan θ = perp/base; cosec, sec, cot are their reciprocals.

**Rules.** tan θ = sin θ / cos θ.

**Worked example.** Triangle 3-4-5, θ opposite 3: sin = 3/5, cos = 4/5, tan = 3/4.

**Common errors.** Taking sides relative to the wrong angle.

> **🧠 Mnemonic — SOH-CAH-TOA**
> S — O/H; C — A/H; T — O/A.
> *Why it sticks:* the standard chant used everywhere.

### 5.2 Ratios of standard angles

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Common errors.** Swapping sin and cos columns.

> **🧠 Mnemonic — sin values**
> **√0/2, √1/2, √2/2, √3/2, √4/2** gives 0, 1/2, 1/√2, √3/2, 1 for 0°–90°; cos is the same list reversed.
> *Why it sticks:* a count from 0 to 4 under one root.

### 5.3 Identities

**Rules**
1. sin²θ + cos²θ = 1
2. 1 + tan²θ = sec²θ
3. 1 + cot²θ = cosec²θ
4. Complementary: sin(90° − θ) = cos θ; tan(90° − θ) = cot θ.

**Worked example.** Prove (1 − sin²θ) sec²θ = 1: cos²θ × 1/cos²θ = 1.

**Common errors.** Writing sin²θ as sin θ²; cancelling a function name.

### 5.4 Heights and distances

**Definition.** The **angle of elevation** is measured above the horizontal to an object; **depression** below the horizontal.

**Rules.** Draw the figure; mark the right triangle; use tan θ = height/distance.

**Worked example.** Angle of elevation of a tower top is 45° from 30 m away: height = 30 × tan 45° = 30 m.

**Common errors.** Measuring the angle from the vertical; forgetting the observer's eye height.

---

## Module 6 — Statistics

### 6.1 Data and its representation

**Definition.** **Data** are collected observations. **Raw data** are unorganised; a **frequency distribution** tabulates how often each value (or class) occurs.

**Key facts.** Class width = upper limit − lower limit; class mark = (lower + upper)/2; tally marks group counts in fives.

**Worked example.** Data 2, 3, 3, 4, 3: frequency table 2→1, 3→3, 4→1.

**Common errors.** Overlapping classes; missing items when tallying.

### 6.2 Bar graph, histogram, frequency polygon, ogive

**Key facts**
1. **Bar graph:** separate bars of equal width for discrete categories.
2. **Histogram:** touching rectangles for continuous classes; area proportional to frequency.
3. **Frequency polygon:** join mid-points of class tops (add empty classes at the ends).
4. **Ogive:** cumulative frequency plotted against upper (or lower) class limits; the median is read at N/2.

**Common errors.** Gaps between histogram bars; plotting an ogive against class marks.

> **🧠 Mnemonic — which graph?**
> **"Bars have Breaks, Histograms Hug"** — bars are spaced, histogram bars touch.
> *Why it sticks:* a visual contrast you can see.

### 6.3 Mean, median and mode

**Rules**
1. Mean = Σx / n; grouped: Σfx / Σf.
2. Median: middle value of ordered data; for even n, average of the two middle.
3. Mode: the most frequent value.
4. Empirical relation: Mode = 3 Median − 2 Mean.

**Worked example.** 2, 5, 5, 7, 11: mean 6; median 5; mode 5.

**Common errors.** Not ordering data before the median; dividing by number of classes instead of Σf.

> **🧠 Mnemonic — the three averages**
> **"Mean is Mean (calculated), Median is in the Middle, Mode is Most"**
> *Why it sticks:* the first letter tells the job.

### 6.4 Elementary probability

**Definition.** **Probability** of event E = number of favourable outcomes / total equally likely outcomes.

**Rules.** 0 ≤ P(E) ≤ 1; P(E) + P(not E) = 1; sure event 1, impossible event 0.

**Worked example.** A die: P(prime) = 3/6 = 1/2 (2, 3, 5).

**Common errors.** Counting 1 as prime; giving probability above 1.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-set order | Nobody Wants Zero Quarrels, Right? | N, W, Z, Q, R |
| 2 | Laws of indices | Multiply-Add, Divide-Subtract | exponent rules |
| 3 | Degree names | Lazy Quiet Cats | Linear, Quadratic, Cubic |
| 4 | Signs in a³ ± b³ | SOAP | Same, Opposite, Always Positive |
| 5 | Quadratic formula | Sung formula | x = (−b ± √(b²−4ac))/2a |
| 6 | Base for profit or discount | Profit on Cost, Discount on Marked | CP, MP bases |
| 7 | Transversal angles | F, Z, C | corresponding, alternate, co-interior |
| 8 | Congruence tests | SSS SAS ASA AAS RHS, no SSA | valid criteria |
| 9 | Triangle centres | MA-BA | median, altitude, bisector, angle bisector |
| 10 | Quadrant signs | All Students Take Chocolate | I–IV signs |
| 11 | Cone volume | A cone is a third of its cylinder | ⅓πr²h |
| 12 | Trig ratios | SOH-CAH-TOA | sin, cos, tan |
| 13 | Standard-angle sines | √0/2 … √4/2 | 0, ½, 1/√2, √3/2, 1 |
| 14 | Graph types | Bars have Breaks, Histograms Hug | spaced vs touching |
| 15 | Averages | Mean, Median-Middle, Mode-Most | definitions |

---

## Sources

Parent syllabus: `../TSOSS.md` section 3.1. Content follows the NIOS Secondary Mathematics curriculum for code 211 (unverified against TOSS material).
