---
notes_for: school|SK|Class-09
board: Sikkim state school system on the CBSE secondary curriculum
level: Class 9 (Secondary)
subject: Mathematics
textbook: Ganita Manjari Part 1 (NCERT, 2026)
session: 2026-27
units_covered: 8
mnemonic_count: 14
last_written: 2026-10-06
---

# Sikkim Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../SK_Class-09.md` §3.1 · Textbook: **Ganita Manjari** Part 1, NCERT, 2026*

## How to use these notes

Every chapter and sub-topic in §3.1 of the parent syllabus has its own heading, in the same order. Each gives a definition, key facts, rules, a worked example, common errors and a mnemonic where there is something to memorise. All mnemonics are collected in the Master List at the end. The annual exam is school-set on the CBSE 80 + 20 template.

> ⚠️ Unverified — The parent syllabus says sub-topics are inferred from chapter titles and publisher indexes, not read from *Ganita Manjari*. These notes teach the standard mathematics behind each listed sub-topic; the book's notation, order and exercises may differ. Part 2 (likely Euclidean geometry, statistics) is not covered. Unit-wise weightage is not officially published.

---

## Unit 1 — Orienting Yourself: The Use of Coordinates

### 1.1 Cartesian plane

**Definition.** The **Cartesian plane** is a flat surface where every point is located by an ordered pair of numbers, using two perpendicular number lines (axes) that meet at the **origin**.

**Key facts**
1. Horizontal line = **x-axis**; vertical line = **y-axis**; they cross at **O(0, 0)**.
2. Each point has exactly one ordered pair; each ordered pair gives exactly one point.
3. Right of O and above O are positive; left and below are negative.
4. The axes split the plane into four **quadrants**, numbered anticlockwise from the top-right.

| Quadrant | x | y |
|---|---|---|
| I | + | + |
| II | − | + |
| III | − | − |
| IV | + | − |

**Worked example.** (−4, 5): x negative, y positive, so Quadrant II. (7, 0) lies on the x-axis, so it is in no quadrant.

**Common errors**
- Numbering quadrants clockwise.
- Placing a point on an axis, such as (0, −3), inside a quadrant.

> **🧠 Mnemonic — quadrant signs**
> **++ , −+ , −− , +−**
> I — (+, +)
> II — (−, +)
> III — (−, −)
> IV — (+, −)
> *Why it sticks:* the sign pair goes around like a clock-hand turning anticlockwise: both happy, x flips, y flips, x flips back.

### 1.2 Plotting points

**Definition.** To **plot** (a, b) is to mark the point a units along the x-axis and b units parallel to the y-axis. a is the **abscissa**, b the **ordinate**.

**Key facts**
1. (a, b) ≠ (b, a) unless a = b.
2. Points on the x-axis: (a, 0). Points on the y-axis: (0, b).
3. Distance of (x, y) from the y-axis is |x|; from the x-axis is |y|.

**Worked example.** Plot A(2, 3), B(−2, 3), C(−2, −3), D(2, −3). ABCD is a rectangle with AB = 4, BC = 6, so area = 24 sq units; its diagonals meet at the origin.

**Common errors**
- Swapping x and y.
- Dropping the negative sign for points left of or below O.

> **🧠 Mnemonic — order of coordinates**
> **"Walk, then Climb"**
> W — walk along x first
> C — climb up/down y second
> *Why it sticks:* you walk to the wall before you climb the ladder; alphabetically x comes before y too.

### 1.3 Foundations of coordinate geometry

**Definition.** **Coordinate geometry** describes geometric figures using coordinates and algebra.

**Rules / formulas**
- Points sharing y: distance = |x₂ − x₁|. Points sharing x: distance = |y₂ − y₁|.
- General distance: d = √[(x₂−x₁)² + (y₂−y₁)²] (from Pythagoras).
- Midpoint of (x₁, y₁), (x₂, y₂) = ((x₁+x₂)/2, (y₁+y₂)/2).

> ⚠️ Unverified — Distance and midpoint formulas are standard but it is not confirmed that Part 1 introduces them in this chapter.

**Worked example.** Distance between P(1, 2) and Q(4, 6): √(3² + 4²) = √25 = 5. Midpoint = (2.5, 4).

**Common errors**
- Forgetting to square, or forgetting the square root.
- Adding coordinates in the distance formula instead of subtracting.

---

## Unit 2 — Introduction to Linear Polynomials

### 2.1 The polynomial idea

**Definition.** A **polynomial in x** is an expression a₀ + a₁x + a₂x² + … + aₙxⁿ with numerical coefficients and **whole-number** powers of x.

**Key facts**
1. **Degree** = highest power of x with non-zero coefficient.
2. Degree 0: constant; 1: linear; 2: quadratic; 3: cubic.
3. √x, 1/x and x^(1/2) are **not** polynomials (power not a whole number).
4. A **term** is a piece like 5x²; its number part is the **coefficient**.

**Worked example.** 3x³ − 2x + 7: degree 3, three terms, coefficients 3, −2, 7 (the x² coefficient is 0).

**Common errors**
- Calling 2x + 1/x a polynomial.
- Reading the degree from the first term written rather than the highest power.

> **🧠 Mnemonic — names by degree**
> **"Can Lions Quietly Climb"**
> C — Constant (0)
> L — Linear (1)
> Q — Quadratic (2)
> C — Cubic (3)
> *Why it sticks:* the letters run in order of degree 0, 1, 2, 3.

### 2.2 Linear polynomials

**Definition.** A **linear polynomial** has degree 1: p(x) = ax + b, with a ≠ 0.

**Key facts**
1. The **value** of p at x = c is p(c): substitute c for x.
2. Its graph is a straight line.
3. a is the coefficient of x; b is the constant term.

**Worked example.** p(x) = 3x − 5. p(2) = 6 − 5 = 1; p(0) = −5; p(−1) = −8.

**Common errors**
- Allowing a = 0, which makes it a constant, not linear.
- Sign slips when substituting a negative value.

### 2.3 Zeroes

**Definition.** A **zero** of p(x) is a number c with p(c) = 0.

**Rules**
- Zero of ax + b is x = −b/a (exactly one).
- Geometrically, it is where the graph meets the x-axis.

**Worked example.** p(x) = 4x − 12. Set 4x − 12 = 0, so x = 3. Check: p(3) = 12 − 12 = 0.

**Common errors**
- Writing x = b/a, losing the minus sign.
- Confusing the zero (an x-value) with p(0) (the y-intercept).

> **🧠 Mnemonic — zero of a linear polynomial**
> **"Minus b over a"** — x = −b/a
> *Why it sticks:* say "negative b, divided by a" like a rhythm; matches ax + b = 0 → ax = −b.

### 2.4 Graphs of linear relationships

**Definition.** The graph of y = mx + c is a straight line, **m** being the slope (steepness) and **c** the **y-intercept**.

**Key facts**
1. m > 0 rises left to right; m < 0 falls; m = 0 is horizontal.
2. Two points determine the line; a third point is a useful check.
3. Where it cuts the x-axis, y = 0: this x is the zero of mx + c.

> ⚠️ Unverified — Use of the word "slope" in Part 1 is not confirmed; the idea is standard.

**Worked example.** y = 2x − 4. Points: (0, −4), (2, 0), (3, 2). Line through them cuts the x-axis at x = 2, the zero of 2x − 4.

**Common errors**
- Joining plotted points with a curve.
- Reading the x-intercept as the y-intercept.

---

## Unit 3 — The World of Numbers

### 3.1 Real numbers

**Definition.** **Real numbers** are all rational and irrational numbers together; they fill the whole number line.

**Key facts**
1. N ⊂ W ⊂ Z ⊂ Q ⊂ R.
2. **Rational**: p/q with integers p, q, q ≠ 0. Decimal form terminates or repeats.
3. Between any two real numbers there are infinitely many rationals and irrationals.

**Worked example.** 0.333… = 1/3 rational. To write 0.7777… as a fraction: x = 0.777…, 10x = 7.777…, 9x = 7, x = 7/9.

**Common errors**
- Thinking a repeating decimal is irrational.
- Thinking 0 is not rational (0 = 0/1 is).

> **🧠 Mnemonic — number-set order**
> **"Nobody Will Zip Quickly Round"**
> N — Natural
> W — Whole
> Z — Integers (Zahlen)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each set sits inside the next one.

### 3.2 Irrational numbers

**Definition.** An **irrational number** cannot be written as p/q; its decimal never ends and never repeats.

**Key facts**
1. Examples: √2, √3, √5, π (all non-perfect-square roots of integers are irrational).
2. Rational + irrational = irrational; non-zero rational × irrational = irrational.
3. Sum or product of two irrationals can be rational: √2 × √2 = 2.
4. π ≈ 3.14159… (22/7 is only an approximation).

**Worked example.** Show √2 is irrational. Suppose √2 = p/q in lowest terms. Then 2q² = p², so p² is even, so p is even, p = 2k. Then 2q² = 4k², q² = 2k², so q is even. Both even contradicts "lowest terms". Hence √2 is irrational.

**Common errors**
- Treating 22/7 or 3.14 as exactly π.
- Assuming √4 or √9 is irrational.

### 3.3 Representation on the number line

**Definition.** Every real number corresponds to one point on the number line; irrationals like √n can be located by construction.

**Rules** (to locate √2): draw a right triangle with both legs 1 unit; hypotenuse = √2; with a compass, swing an arc of that length from 0 onto the line. Next, a leg of length √2 and a leg of 1 gives √3, and so on (spiral of square roots).

**Worked example.** Locate √5: right triangle with legs 2 and 1 gives hypotenuse √(4 + 1) = √5; mark it with the compass from 0.

**Common errors**
- Using a ruler reading instead of the compass arc.
- Putting √2 at 1.5 (it is about 1.414).

### 3.4 Operations on real numbers

**Rules / laws** (for positive a, b)
1. √a × √b = √(ab); √a / √b = √(a/b)
2. (√a + √b)(√a − √b) = a − b
3. **Rationalising**: 1/(√a + √b) = (√a − √b)/(a − b)
4. Laws of exponents: aᵐ·aⁿ = aᵐ⁺ⁿ; (aᵐ)ⁿ = aᵐⁿ; aᵐ/aⁿ = aᵐ⁻ⁿ; a⁰ = 1; a⁻ⁿ = 1/aⁿ; a^(1/n) = ⁿ√a.

**Worked example.** Rationalise 1/(√3 + √2): multiply top and bottom by (√3 − √2) → (√3 − √2)/(3 − 2) = √3 − √2.

**Common errors**
- √a + √b = √(a + b) (false).
- (a + b)ⁿ = aⁿ + bⁿ (false).

> **🧠 Mnemonic — laws of exponents**
> **"Multiply = Add, Power = Multiply, Divide = Subtract"**
> aᵐ·aⁿ — add the powers
> (aᵐ)ⁿ — multiply the powers
> aᵐ/aⁿ — subtract the powers
> *Why it sticks:* the same-base operation always moves one level down (multiply to add, power to multiply, divide to subtract).

---

## Unit 4 — Exploring Algebraic Identities

### 4.1 Standard identities

**Definition.** An **identity** is an equation true for every value of its variables.

**Key facts / formulas**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (a + b)³ = a³ + 3a²b + 3ab² + b³
6. (a − b)³ = a³ − 3a²b + 3ab² − b³
7. a³ + b³ = (a + b)(a² − ab + b²)
8. a³ − b³ = (a − b)(a² + ab + b²)
9. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca

> ⚠️ Unverified — The cubic identities and the three-variable square are standard Class 9 content but whether Part 1 includes all of them is not confirmed.

**Worked example.** 103² = (100 + 3)² = 10000 + 600 + 9 = 10609. And 97 × 103 = (100 − 3)(100 + 3) = 10000 − 9 = 9991.

**Common errors**
- (a + b)² = a² + b² (missing the middle term 2ab).
- Wrong sign in the middle of a³ − b³ factor: (a² + ab + b²), not (a² − ab + b²).

> **🧠 Mnemonic — sum and difference of cubes**
> **SOAP**
> S — Same sign as the cube sign in the first bracket
> O — Opposite sign in the middle of the second bracket
> AP — Always Positive at the end of the second bracket
> *Why it sticks:* a³ + b³ = (a + b)(a² − ab + b²): Same, Opposite, Always Positive.

### 4.2 Expansion and factorisation using identities

**Definition.** **Expansion** writes a product as a sum of terms; **factorisation** is the reverse, writing a sum as a product.

**Rules**
1. Take out the common factor first.
2. Spot a perfect square (a² ± 2ab + b²) or difference of squares.
3. For x² + px + q, find two numbers with sum p and product q.
4. If a + b + c = 0 then a³ + b³ + c³ = 3abc.

**Worked example.** Factorise x² + 7x + 12: find numbers with sum 7, product 12 → 3 and 4. So (x + 3)(x + 4). Factorise 8x³ − 27 = (2x)³ − 3³ = (2x − 3)(4x² + 6x + 9).

**Common errors**
- Not extracting the common factor first.
- Using the wrong signs for the middle pair when product is negative.

> **🧠 Mnemonic — splitting the middle term**
> **"Sum to the middle, Product to the end"**
> Sum — two numbers add to coefficient of x
> Product — two numbers multiply to the constant
> *Why it sticks:* a two-line checklist you can chant while factorising.

---

## Unit 5 — I'm Up and Down and Round and Round

### 5.1 Circles and rotational ideas

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (**radius**) from a fixed point (**centre**).

**Key facts**
1. Terms: chord, diameter (longest chord = 2r), arc, sector, segment, tangent, secant.
2. Circumference C = 2πr; area A = πr².
3. A full turn is 360°; a half-turn 180°; a quarter-turn 90°.
4. Equal chords are equidistant from the centre; the perpendicular from the centre to a chord bisects it.

> ⚠️ Unverified — Chord properties are standard Class 9 geometry; whether this chapter, described as exploratory, covers them formally is not confirmed.

**Worked example.** Circle of radius 7 cm: C = 2 × 22/7 × 7 = 44 cm; A = 22/7 × 49 = 154 cm².

**Common errors**
- Mixing up radius and diameter in formulas.
- Giving area units as cm instead of cm².

> **🧠 Mnemonic — circle formulas**
> **"Circumference is 2 pi r; area is pi r squared"** — "Two pi r goes around, pi r squared fills the ground."
> *Why it sticks:* a rhyme separating the boundary (length) from the inside (area).

### 5.2 Angles in circles (exploratory treatment)

**Key facts**
1. Angle subtended by an arc at the centre is **twice** the angle at any point on the remaining circle.
2. Angles in the same segment are equal.
3. Angle in a semicircle = 90°.
4. Opposite angles of a cyclic quadrilateral sum to 180°.

> ⚠️ Unverified — The parent syllabus calls the treatment exploratory, so formal proofs of these theorems may not be required in Part 1.

**Worked example.** An arc subtends 70° at the centre. At the circumference it subtends 35°. In a cyclic quadrilateral with one angle 85°, the opposite angle = 180° − 85° = 95°.

**Common errors**
- Halving where doubling is needed, or the reverse.
- Applying the cyclic-quadrilateral rule to a quadrilateral not inscribed in a circle.

> **🧠 Mnemonic — circle angle facts**
> **"Centre Double, Semicircle Right, Cyclic Straight"**
> Centre Double — centre angle = 2 × circumference angle
> Semicircle Right — angle in a semicircle = 90°
> Cyclic Straight — opposite angles of a cyclic quad sum to 180° (a straight line)
> *Why it sticks:* three short phrases for the three theorems.

---

## Unit 6 — Measuring Space: Perimeter and Area

### 6.1 Areas of triangles and quadrilaterals

**Rules / formulas**
| Figure | Perimeter | Area |
|---|---|---|
| Triangle | a + b + c | ½ × base × height |
| Rectangle | 2(l + b) | l × b |
| Square | 4a | a² |
| Parallelogram | 2(a + b) | base × height |
| Rhombus | 4a | ½ × d₁ × d₂ |
| Trapezium | sum of sides | ½ (a + b) × h |

**Definition.** **Area** is the measure of surface enclosed by a figure; **perimeter** is the length of its boundary.

**Worked example.** Trapezium with parallel sides 8 cm, 12 cm and height 5 cm: area = ½ × (8 + 12) × 5 = 50 cm².

**Common errors**
- Using the slant side instead of the perpendicular height.
- Forgetting the ½ in triangle and trapezium areas.

> **🧠 Mnemonic — area formulas**
> **"Half Base Height for the Triangle; Half Diagonals for the Rhombus; Half Sum Height for the Trapezium"**
> *Why it sticks:* all three non-rectangular formulas begin with "half".

### 6.2 The Heron's-formula strand

**Definition.** **Heron's formula** gives the area of a triangle from its three sides alone.

**Rules**
- s = (a + b + c)/2 (semi-perimeter)
- Area = √[s(s − a)(s − b)(s − c)]

**Worked example.** Sides 13, 14, 15: s = 21. Area = √(21 × 8 × 7 × 6) = √7056 = 84 sq units.

**Common errors**
- Using the perimeter instead of the semi-perimeter s.
- Computing s − a correctly but missing one factor.

> **🧠 Mnemonic — Heron's formula**
> **"S, S-a, S-b, S-c, then root"**
> Four factors under the root: s itself and the three differences.
> *Why it sticks:* chant the four factors, then press the root key.

### 6.3 Composite figures

**Definition.** A **composite figure** is made of two or more simple shapes joined together.

**Rules**
1. Split into rectangles, triangles, semicircles, etc.
2. Area = sum of parts (or whole minus removed part).
3. Perimeter counts only the outer boundary, not the shared edges.

**Worked example.** A rectangle 10 × 6 with a semicircle (diameter 6) on one short side: area = 60 + ½ × (22/7) × 3² = 60 + 14.14 ≈ 74.14 sq units.

**Common errors**
- Counting the shared edge in the perimeter.
- Mixing units, e.g. cm with m.

---

## Unit 7 — The Mathematics of Maybe: Introduction to Probability

### 7.1 Empirical probability

**Definition.** **Empirical (experimental) probability** of an event E = (number of trials in which E occurred) / (total number of trials).

**Key facts**
1. 0 ≤ P(E) ≤ 1; impossible event 0; sure event 1.
2. Sum of probabilities of all outcomes of an experiment = 1.
3. P(not E) = 1 − P(E).
4. More trials give a more reliable estimate.

**Worked example.** A coin is tossed 200 times: 118 heads. P(head) = 118/200 = 0.59; P(tail) = 0.41.

**Common errors**
- Giving a probability above 1 or negative.
- Treating a short run of trials as the "true" probability.

> **🧠 Mnemonic — probability formula**
> **"Hits over Tries"**
> H — number of Hits (times event occurred)
> T — total Tries (trials)
> *Why it sticks:* it is a batting average.

### 7.2 Chance experiments

**Definition.** A **chance experiment** is one whose outcome cannot be predicted with certainty but whose possible outcomes are known (coin toss, die roll, drawing a card).

**Key facts**
1. **Outcome**: one possible result; **event**: a set of outcomes.
2. **Equally likely** outcomes: fair coin (H, T), fair die (1–6).
3. Repeated trials let us record **frequency** in a table.

**Worked example.** Roll a die 60 times; frequencies of 1–6: 8, 10, 9, 12, 11, 10. P(a 4) = 12/60 = 1/5.

**Common errors**
- Calling outcomes equally likely without a fair device.
- Believing past results "balance out" the next toss.

### 7.3 Data-based likelihood

**Definition.** **Data-based likelihood** is estimating the chance of an event from observed data such as survey counts or records.

**Rules**
- P(E) ≈ (frequency of E in data) / (total observations).
- Convert to a percentage by × 100 when asked.

**Worked example.** In a class of 40, 6 are left-handed. P(a randomly chosen student is left-handed) = 6/40 = 0.15 = 15%. P(not left-handed) = 0.85.

**Common errors**
- Dividing by the wrong total (e.g. by number of groups instead of observations).
- Applying one sample's result to a very different population without caution.

---

## Unit 8 — Predicting What Comes Next?: Exploring Sequences and Progressions

### 8.1 Sequences

**Definition.** A **sequence** is an ordered list of numbers following a rule; a₁ is the first term, aₙ the nth term.

**Key facts**
1. Finite sequences end; infinite ones do not.
2. A rule may give aₙ directly (aₙ = n² gives 1, 4, 9, …) or by recursion (aₙ₊₁ = 2aₙ).
3. Fibonacci: each term is the sum of the two before it.

**Worked example.** aₙ = 3n + 2: 5, 8, 11, 14, …. 10th term = 32.

**Common errors**
- Mixing up the term number n with the term value.
- Guessing the rule from one or two terms only.

### 8.2 Arithmetic progressions (moved down from Class 10)

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term is obtained by adding a fixed number, the **common difference d**, to the previous term.

**Rules / formulas**
- nth term: aₙ = a + (n − 1)d
- Sum of n terms: Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), where l is the last term
- d = a₂ − a₁ (can be negative or zero)

**Worked example.** AP 5, 9, 13, …: a = 5, d = 4. 20th term = 5 + 19 × 4 = 81. S₂₀ = 20/2 × (5 + 81) = 860.

**Common errors**
- Using n instead of (n − 1) in the nth-term formula.
- Subtracting terms in the wrong order to find d.

> **🧠 Mnemonic — AP formulas**
> **"A plus N-minus-one D"**; **"N over two, first plus last"**
> aₙ = a + (n − 1)d
> Sₙ = n/2 (a + l)
> *Why it sticks:* Gauss pairing: the first and last, second and second-last, all add to the same total, n/2 pairs.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Quadrant signs | ++ , −+ , −− , +− | Quadrants I to IV, anticlockwise |
| 2 | Order of coordinates | Walk, then Climb | x first, y second |
| 3 | Polynomial names by degree | Can Lions Quietly Climb | Constant, Linear, Quadratic, Cubic |
| 4 | Zero of ax + b | Minus b over a | x = −b/a |
| 5 | Number sets | Nobody Will Zip Quickly Round | N, W, Z, Q, R |
| 6 | Exponent laws | Multiply = Add, Power = Multiply, Divide = Subtract | aᵐ·aⁿ, (aᵐ)ⁿ, aᵐ/aⁿ |
| 7 | Cube sum/difference factors | SOAP | Same, Opposite, Always Positive |
| 8 | Factorising x² + px + q | Sum to the middle, Product to the end | Two numbers: sum p, product q |
| 9 | Circle formulas | Two pi r goes around, pi r squared fills the ground | C = 2πr, A = πr² |
| 10 | Circle angle theorems | Centre Double, Semicircle Right, Cyclic Straight | 2×, 90°, 180° |
| 11 | Area formulas with half | Half Base Height / Half Diagonals / Half Sum Height | Triangle, rhombus, trapezium |
| 12 | Heron's formula | S, S-a, S-b, S-c, then root | √[s(s−a)(s−b)(s−c)] |
| 13 | Empirical probability | Hits over Tries | Occurrences / total trials |
| 14 | AP formulas | A plus N-minus-one D; N over two, first plus last | aₙ and Sₙ |

---

## Sources

- Parent syllabus: `01-School/Class-09/State/SK-Sikkim/SK_Class-09.md` §3.1
- NCERT *Ganita Manjari* Part 1 (2026); NCF-SE 2023; CBSE Secondary Curriculum 2026-27
- Standard NCERT Class 9 Mathematics content for supporting results (formulas)
