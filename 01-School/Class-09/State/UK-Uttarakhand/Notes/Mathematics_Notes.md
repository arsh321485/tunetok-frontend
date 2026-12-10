---
notes_for: school|UK|Class-09
board: UBSE (Uttarakhand Board of School Education)
level: Class 9 (Secondary)
subject: Mathematics
textbook: Mathematics - Textbook for Class IX (NCERT)
session: 2026-27
units_covered: 6
mnemonic_count: 15
last_written: 2026-10-06
---

# Uttarakhand Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../UK_Class-09.md` §3.1 · Textbook: NCERT Mathematics Class IX*

## How to use these notes

Every unit and sub-topic of §3.1 has its own heading, in syllabus order. Each gives a definition, key facts, rules, a worked example, common errors and a mnemonic where there is something to memorise. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — The parent syllabus says UBSE's *HS Mathematics 2026-27* PDF was not opened and that Class 9 unit-wise marks are not published. These notes follow the standard NCERT Class IX content the syllabus lists; no unit weightage is asserted. Which NCERT edition UBSE prescribes under the phased NCF-SE rollout is also unconfirmed.

---

## Unit 1 — Number Systems

### 1.1 Rational and irrational numbers

**Definition.** A **rational number** is a number that can be written as p/q, where p and q are integers and q ≠ 0. An **irrational number** cannot be written in that form.

**Key facts**
1. Every integer is rational (n = n/1).
2. Between any two rational numbers there are infinitely many rational numbers.
3. √p is irrational for every prime p; π is irrational.
4. A non-zero rational plus or times an irrational is irrational. Two irrationals can give a rational: √2 × √2 = 2.

**Worked example.** Insert a rational number between 1/2 and 3/4. Mean = (1/2 + 3/4)/2 = (5/4)/2 = 5/8.

**Common errors**
- Taking 22/7 to be π; it is only an approximation.
- Calling √9 or √(4/25) irrational; they equal 3 and 2/5.

> **🧠 Mnemonic — number-set nesting**
> **"No Wonder Zebras Quietly Run"**
> N — Natural; W — Whole; Z — Integers; Q — Rational; R — Real
> *Why it sticks:* each set sits inside the next, like nested boxes.

### 1.2 Real numbers and their decimal expansions

**Definition.** **Real numbers** are all rational and irrational numbers together. Every real number has a decimal expansion.

**Key facts**
1. Rational: expansion is **terminating** (0.375) or **non-terminating recurring** (0.333…).
2. Irrational: expansion is **non-terminating non-recurring** (√2 = 1.41421…).
3. Every real number corresponds to exactly one point on the number line, and vice versa.

**Rules.** To convert a recurring decimal to p/q: let x = the decimal, multiply by 10^n (n = length of the repeating block), subtract, solve.

**Worked example.** x = 0.3535… ; 100x = 35.3535… ; 99x = 35 ; x = 35/99.

**Common errors**
- Treating a long non-terminating decimal as irrational without checking for a repeating block.
- Multiplying by 10 when the block has two digits.

> **🧠 Mnemonic — decimal behaviour**
> **"T-R rational, N-N irrational"**
> T — Terminating, R — Recurring → rational
> N — Non-terminating, N — Non-recurring → irrational
> *Why it sticks:* two letters per side; a pattern (repeat or stop) means rational.

### 1.3 Representation on the number line

**Rules**
1. **Successive magnification:** to place 5.37, zoom into 5–6, then 5.3–5.4, then 5.37.
2. **Spiral of square roots:** draw a right triangle with legs 1 and 1 → hypotenuse √2; then legs √2 and 1 → √3; continue.
3. Use a compass to transfer the hypotenuse length to the number line.

**Worked example.** Locate √3: OA = √2 on the line, AB = 1 perpendicular at A; OB = √(2 + 1) = √3. Arc with centre O, radius OB meets the line at √3.

**Common errors**
- Marking √2 by eye at 1.5.
- Drawing the unit segment not perpendicular to the previous hypotenuse.

### 1.4 Operations on real numbers

**Rules**
1. For a, b > 0: √(ab) = √a · √b; √(a/b) = √a / √b.
2. (√a + √b)(√a − √b) = a − b.
3. **Rationalising the denominator:** 1/(a + √b) = (a − √b)/(a² − b).

**Worked example.** Rationalise 1/(2 + √3). Multiply by (2 − √3)/(2 − √3): (2 − √3)/(4 − 3) = 2 − √3.

**Common errors**
- Writing √(a + b) = √a + √b.
- Multiplying only the denominator.

### 1.5 Laws of exponents for real numbers

**Rules** (a > 0; p, q rational)
1. aᵖ · aᵠ = aᵖ⁺ᵠ
2. (aᵖ)ᵠ = aᵖᵠ
3. aᵖ / aᵠ = aᵖ⁻ᵠ
4. aᵖ · bᵖ = (ab)ᵖ
5. a^(1/n) = ⁿ√a; a⁰ = 1; a⁻ⁿ = 1/aⁿ

**Worked example.** Simplify (64)^(2/3). 64 = 4³, so (4³)^(2/3) = 4² = 16.

**Common errors**
- Adding exponents when bases differ (2³ · 3² ≠ 6⁵).
- Multiplying exponents in aᵖ · aᵠ.

> **🧠 Mnemonic — exponent laws**
> **"Same base: Multiply → Add, Divide → Subtract, Power → Multiply"**
> M·A — multiplication adds exponents
> D·S — division subtracts exponents
> P·M — a power of a power multiplies exponents
> *Why it sticks:* the operation gets "one step down" (× → +, ÷ → −, power → ×).

---

## Unit 2 — Algebra

### 2.1 Polynomials in one variable — degree, zeroes

**Definition.** A **polynomial in one variable** x is an expression Σ aₙxⁿ with non-negative integer powers and real coefficients. Its **degree** is the highest power of x. A **zero** of p(x) is a number c with p(c) = 0.

**Key facts**
1. Degree 1 = linear, 2 = quadratic, 3 = cubic; degree 0 = constant; the zero polynomial has no defined degree.
2. A polynomial of degree n has at most n zeroes.
3. Expressions like x + 1/x or √x + 2 are not polynomials.

**Worked example.** Zero of p(x) = 2x − 6: 2x − 6 = 0, x = 3.

**Common errors**
- Counting 1/x as a polynomial term.
- Calling the degree of 5 "5" (it is 0).

> **🧠 Mnemonic — polynomial names by degree**
> **"Can Lions Quietly Cross"**
> C — Constant (0); L — Linear (1); Q — Quadratic (2); C — Cubic (3)
> *Why it sticks:* the order of the words is the order of the degrees.

### 2.2 Remainder theorem

**Definition.** If p(x) is divided by (x − a), the **remainder** is p(a).

**Rules.** For (ax − b), the remainder is p(b/a).

**Worked example.** Remainder when p(x) = x³ + 3x² + 3x + 1 is divided by x + 2: p(−2) = −8 + 12 − 6 + 1 = −1.

**Common errors**
- Using p(2) for divisor (x + 2); the correct value is p(−2).

### 2.3 Factor theorem

**Definition.** (x − a) is a factor of p(x) if and only if p(a) = 0.

**Rules.** To factorise a cubic, find a zero by trial among factors of the constant term, then divide.

**Worked example.** Is (x − 1) a factor of x³ − 6x² + 11x − 6? p(1) = 1 − 6 + 11 − 6 = 0, so yes.

**Common errors**
- Checking p(−a) instead of p(a) for factor (x − a).

### 2.4 Algebraic identities

**Rules**
1. (x + y)² = x² + 2xy + y²
2. (x − y)² = x² − 2xy + y²
3. x² − y² = (x + y)(x − y)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx
6. (x + y)³ = x³ + y³ + 3xy(x + y); (x − y)³ = x³ − y³ − 3xy(x − y)
7. x³ + y³ = (x + y)(x² − xy + y²); x³ − y³ = (x − y)(x² + xy + y²)
8. x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)

**Worked example.** 103² = (100 + 3)² = 10000 + 600 + 9 = 10609.

**Common errors**
- Forgetting the middle term 2xy.
- Sign slips in the cubic expansion.

> **🧠 Mnemonic — sum/difference of cubes signs**
> **"SOAP"**
> S — Same sign as the cube sign in the first bracket
> O — Opposite sign in the middle of the second bracket
> A — Always positive last term
> P — (i.e. x² ∓ xy + y²)
> *Why it sticks:* x³ + y³ = (x + y)(x² − xy + y²): same, opposite, always positive.

### 2.5 Factorisation

**Rules**
1. Take out the common factor first.
2. Group terms; use identities.
3. Split the middle term: for x² + bx + c find two numbers with sum b and product c.
4. For cubics use the factor theorem.

**Worked example.** x² + 7x + 12: numbers with sum 7 and product 12 are 3 and 4, so (x + 3)(x + 4).

**Common errors**
- Not checking the answer by expanding.
- Leaving a common factor un-extracted.

### 2.6 Linear equations in two variables — solutions

**Definition.** A **linear equation in two variables** has the form ax + by + c = 0 with a, b not both zero. A **solution** is a pair (x, y) satisfying it.

**Key facts**
1. It has infinitely many solutions.
2. Each solution is a point on a straight line.

**Worked example.** Find two solutions of 2x + y = 7: x = 0 gives y = 7 → (0, 7); x = 2 gives y = 3 → (2, 3).

**Common errors**
- Thinking there is just one solution.
- Writing the pair as (y, x).

### 2.7 Graph of a linear equation

**Rules**
1. Find at least two (preferably three) solutions; plot; join with a straight line.
2. x = a is a line parallel to the y-axis; y = b is parallel to the x-axis.
3. y = mx passes through the origin.

**Worked example.** Graph x + y = 4: points (0, 4), (4, 0), (2, 2); the line through them is the graph.

**Common errors**
- Joining only two points that were computed wrongly (use a third as check).
- Drawing x = 3 as horizontal.

---

## Unit 3 — Coordinate Geometry

### 3.1 The Cartesian plane

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines, the **x-axis** (horizontal) and **y-axis** (vertical), meeting at the **origin** O(0, 0).

**Key facts**
1. Each point has a unique ordered pair (x, y).
2. The axes divide the plane into four quadrants.

**Common errors**
- Treating (2, 3) and (3, 2) as the same point.

### 3.2 Abscissa and ordinate

**Definition.** In the point (x, y), x is the **abscissa** (distance from the y-axis) and y is the **ordinate** (distance from the x-axis).

**Key facts**
1. Point on the x-axis: (x, 0). Point on the y-axis: (0, y).
2. Abscissa is the x-coordinate, always written first.

**Worked example.** In (−4, 5): abscissa −4, ordinate 5.

**Common errors**
- Swapping the two names.

> **🧠 Mnemonic — abscissa vs ordinate**
> **"A before O, X before Y"**
> A — Abscissa = x (first)
> O — Ordinate = y (second)
> *Why it sticks:* alphabetical order A, O matches x, y order.

### 3.3 Plotting points

**Rules**
1. Start at the origin; move along the x-axis by the abscissa (right if +, left if −).
2. Then move parallel to the y-axis by the ordinate (up if +, down if −).

**Worked example.** Plot (−3, 2): 3 left, 2 up.

**Common errors**
- Counting from the wrong axis; mixing up the sign directions.

### 3.4 Quadrants

**Key facts**
1. I: (+, +); II: (−, +); III: (−, −); IV: (+, −).
2. Quadrants are numbered anticlockwise from the top right.
3. Points on an axis belong to no quadrant.

**Worked example.** (−2, −7) lies in Quadrant III.

**Common errors**
- Numbering clockwise.

> **🧠 Mnemonic — signs in quadrants**
> **"PP, MP, MM, PM" (Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus)**
> I — (+, +); II — (−, +); III — (−, −); IV — (+, −)
> *Why it sticks:* sign pairs read like going anticlockwise, flipping x first and then y.

---

## Unit 4 — Geometry

### 4.1 Euclid's definitions, axioms and postulates

**Definition.** **Axioms** are universal assumptions; **postulates** are assumptions specific to geometry; a **theorem** is a statement proved from them.

**Key facts**
1. Euclid's axioms include: things equal to the same thing are equal to one another; if equals are added to equals the wholes are equal; the whole is greater than the part.
2. Postulate 1: a straight line may be drawn from any point to any other point. Postulate 5: if a line falling on two lines makes interior angles on one side with sum less than two right angles, the two lines meet on that side.
3. Playfair's equivalent of Postulate 5: through a point not on a line there is exactly one line parallel to it.
4. Two distinct lines cannot have more than one point in common.

**Worked example.** If AB = CD and CD = EF, then AB = EF (axiom 1).

**Common errors**
- Confusing an axiom with a theorem.

> **🧠 Mnemonic — Euclid's five postulates (gist)**
> **"Line, Extend, Circle, Right, Parallel"**
> L — draw a line between two points; E — extend a line; C — draw a circle; R — all right angles are equal; P — the parallel postulate
> *Why it sticks:* five short verbs in the order of the postulates.

### 4.2 Intersecting and parallel lines, transversal angle pairs

**Definition.** A **transversal** is a line cutting two or more lines at distinct points.

**Key facts**
1. Linear pair: angles sum to 180°. Vertically opposite angles are equal.
2. If a transversal cuts parallel lines: corresponding angles are equal; alternate interior angles are equal; co-interior angles sum to 180°. The converses also hold.
3. Angle sum of a triangle = 180°; exterior angle = sum of the two interior opposite angles.
4. Lines parallel to the same line are parallel to each other.

**Worked example.** Two parallel lines are cut by a transversal; one co-interior angle is 110°. The other is 180° − 110° = 70°.

**Common errors**
- Using alternate-angle equality when the lines are not parallel.

> **🧠 Mnemonic — transversal angle shapes**
> **"F, Z, C"**
> F — corresponding angles equal; Z — alternate angles equal; C — co-interior angles sum to 180°
> *Why it sticks:* trace the letter shape between the parallel lines.

### 4.3 Congruence criteria (SAS, ASA, SSS, RHS)

**Definition.** Two triangles are **congruent** if they have exactly the same shape and size.

**Rules**
1. **SAS:** two sides and the included angle equal.
2. **ASA** (and AAS): two angles and the included side (or any side) equal.
3. **SSS:** three sides equal.
4. **RHS:** in right triangles, hypotenuse and one side equal.
5. Isosceles triangle: angles opposite equal sides are equal, and conversely.

**Worked example.** In triangles ABC and PQR, AB = PQ, BC = QR and ∠B = ∠Q; they are congruent by SAS.

**Common errors**
- Using **SSA** or **AAA** as criteria; they do not prove congruence.
- Using SAS with a non-included angle.

> **🧠 Mnemonic — valid congruence tests**
> **"SAS, ASA, SSS, RHS — not AAA, not SSA"**
> S — side; A — angle; R — right angle; H — hypotenuse
> *Why it sticks:* the "rude" combinations (SSA, AAA) are the invalid ones.

### 4.4 Inequalities in triangles

**Key facts**
1. If two sides of a triangle are unequal, the angle opposite the longer side is larger, and conversely.
2. The sum of any two sides is greater than the third.
3. The difference of two sides is less than the third.

**Worked example.** Can 3 cm, 4 cm, 8 cm form a triangle? 3 + 4 = 7 < 8, so no.

**Common errors**
- Checking only one pair of sides; check that the two shortest sum to more than the longest.

### 4.5 Properties of parallelograms

**Definition.** A **parallelogram** is a quadrilateral with both pairs of opposite sides parallel.

**Key facts**
1. Opposite sides equal; opposite angles equal.
2. Diagonals bisect each other; a diagonal divides it into two congruent triangles.
3. A quadrilateral is a parallelogram if: opposite sides equal; or opposite angles equal; or diagonals bisect each other; or one pair of opposite sides is equal and parallel.
4. Rectangle: diagonals equal. Rhombus: diagonals perpendicular. Square: both.
5. Parallelograms on the same base and between the same parallels have equal area.

**Worked example.** In a parallelogram, one angle is 70°; the adjacent angle is 110°, and the opposite angles are 70° and 110°.

**Common errors**
- Assuming diagonals are equal in every parallelogram.

> **🧠 Mnemonic — special parallelograms**
> **"RE-D, RH-P, SQ-both"**
> RE-D — Rectangle: Equal Diagonals; RH-P — Rhombus: Perpendicular diagonals; SQ — Square has both
> *Why it sticks:* matches each shape with its extra diagonal property.

### 4.6 Mid-point theorem

**Definition.** The line segment joining the mid-points of two sides of a triangle is **parallel to the third side** and **half of it**.

**Rules.** Converse: a line through the mid-point of one side parallel to another side bisects the third side.

**Worked example.** In △ABC, D and E are mid-points of AB and AC; BC = 10 cm. Then DE ∥ BC and DE = 5 cm.

**Common errors**
- Writing DE = 2·BC.

### 4.7 Chords and arcs

**Key facts**
1. Equal chords subtend equal angles at the centre, and conversely.
2. The perpendicular from the centre to a chord bisects the chord; the line from the centre to the mid-point of a chord is perpendicular to it.
3. Equal chords are equidistant from the centre, and conversely.
4. Equal arcs subtend equal angles at the centre; a circle through three non-collinear points is unique.

**Worked example.** A chord of length 16 cm is 6 cm from the centre. Radius = √(8² + 6²) = 10 cm.

**Common errors**
- Using the full chord instead of half the chord in the right triangle.

### 4.8 Cyclic quadrilaterals

**Definition.** A **cyclic quadrilateral** has all four vertices on a circle.

**Rules**
1. Opposite angles are supplementary (sum = 180°).
2. Converse: if opposite angles sum to 180°, the quadrilateral is cyclic.
3. An exterior angle equals the interior opposite angle.

**Worked example.** In a cyclic quadrilateral ABCD, ∠A = 85°; ∠C = 180° − 85° = 95°.

**Common errors**
- Applying the theorem to adjacent angles.

### 4.9 Angle subtended at centre and circumference

**Rules**
1. The angle subtended by an arc at the centre is **twice** the angle at any point on the remaining circle.
2. Angles in the same segment are equal.
3. The angle in a semicircle is 90°.

**Worked example.** An arc subtends 120° at the centre; the angle at the circumference is 60°.

**Common errors**
- Halving in the wrong direction.

> **🧠 Mnemonic — circle angle theorem**
> **"Centre is Double"**
> C — Centre angle; D — is Double the circumference angle
> *Why it sticks:* the centre is the "boss" with twice the angle.

---

## Unit 5 — Mensuration

### 5.1 Area of a triangle by Heron's formula

**Definition.** **Heron's formula** gives the area of a triangle from its three sides.

**Rules.** Area = √[ s(s − a)(s − b)(s − c) ], where a, b, c are the sides and s = (a + b + c)/2 (semi-perimeter). Unit: square units.

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84 cm².

**Common errors**
- Using perimeter instead of semi-perimeter.
- Forgetting the square root.

### 5.2 Surface area and volume of cubes and cuboids

**Rules** (l, b, h = length, breadth, height; a = edge of cube)
1. Cuboid: TSA = 2(lb + bh + hl); LSA = 2h(l + b); Volume = l × b × h; diagonal = √(l² + b² + h²).
2. Cube: TSA = 6a²; LSA = 4a²; Volume = a³; diagonal = a√3.

**Worked example.** Cuboid 5 × 4 × 3 cm: TSA = 2(20 + 12 + 15) = 94 cm²; volume = 60 cm³.

**Common errors**
- Writing volume in square units.

> **🧠 Mnemonic — LSA vs TSA**
> **"L is Lateral = sides only, T is Total = sides + top + bottom"**
> L — Lateral (curved/side faces); T — Total (all faces)
> *Why it sticks:* Total includes the lids.

### 5.3 Surface area and volume of cylinders

**Rules** (r = radius, h = height)
1. Curved surface area = 2πrh
2. Total surface area = 2πr(r + h)
3. Volume = πr²h
(Use π = 22/7 when the radius is a multiple of 7.)

**Worked example.** r = 7 cm, h = 10 cm: CSA = 2 × 22/7 × 7 × 10 = 440 cm²; volume = 22/7 × 49 × 10 = 1540 cm³.

**Common errors**
- Using diameter as radius.

### 5.4 Surface area and volume of cones

**Rules** (l = slant height)
1. l = √(r² + h²)
2. CSA = πrl
3. TSA = πr(l + r)
4. Volume = ⅓πr²h

**Worked example.** r = 3, h = 4: l = 5; CSA = π × 3 × 5 = 15π cm²; volume = ⅓ × π × 9 × 4 = 12π cm³.

**Common errors**
- Using h instead of l in CSA.
- Forgetting the ⅓ in volume.

### 5.5 Surface area and volume of spheres

**Rules**
1. Surface area = 4πr²
2. Volume = (4/3)πr³
3. Hemisphere: CSA = 2πr²; TSA = 3πr²; volume = (2/3)πr³

**Worked example.** r = 3.5 cm: area = 4 × 22/7 × 12.25 = 154 cm².

**Common errors**
- Confusing 4πr² (area) with 4/3 πr³ (volume).

> **🧠 Mnemonic — round-solid formulas**
> **"Cone is one-third of cylinder; sphere area is four circles"**
> Cone volume = ⅓ cylinder volume (same r, h); sphere surface = 4 × πr²
> *Why it sticks:* three cones fill a cylinder; four circle-faces wrap a sphere.

---

## Unit 6 — Statistics & Probability

### 6.1 Collection and presentation of data

**Definition.** **Data** are facts collected for a purpose; **primary data** are collected first-hand, **secondary data** come from existing sources. A **frequency distribution** lists values (or classes) with how often they occur.

**Key facts**
1. Tally marks count frequency; a **range** = highest − lowest.
2. **Class width** = upper limit − lower limit; **class mark** = (upper + lower)/2.
3. Inclusive classes (10–19) are converted to exclusive form (9.5–19.5) to make a histogram.

**Worked example.** Marks 4, 7, 4, 9, 7, 4: frequencies 4 → 3, 7 → 2, 9 → 1.

**Common errors**
- Missing tally groups of five.

### 6.2 Bar graphs, histograms and frequency polygons

**Key facts**
1. **Bar graph:** equal-width separate bars, height ∝ frequency (categorical data).
2. **Histogram:** continuous classes, bars touch, no gaps; area ∝ frequency.
3. **Frequency polygon:** join mid-points (class marks) of the tops of histogram bars, adding a class of zero frequency at each end.

**Worked example.** Classes 0–10, 10–20 with frequencies 3 and 5: draw adjacent bars of height 3 and 5; plot (5, 3), (15, 5) with end points (−5, 0), (25, 0).

**Common errors**
- Leaving gaps between histogram bars.
- Not closing the polygon at the axis.

### 6.3 Mean, median and mode of ungrouped data

**Rules**
1. **Mean** = (sum of observations) / (number of observations).
2. **Median:** arrange in order; if n is odd it is the (n + 1)/2-th value; if n is even it is the mean of the n/2-th and (n/2 + 1)-th values.
3. **Mode:** the most frequently occurring value.

**Worked example.** Data 3, 5, 5, 8, 9: mean = 30/5 = 6; median = 5; mode = 5.

**Common errors**
- Finding the median without sorting.
- Dividing by the number of distinct values instead of the number of observations.

> **🧠 Mnemonic — three averages**
> **"Mean = Mathematical, Median = Middle, Mode = Most"**
> Mean — add and divide; Median — middle after sorting; Mode — most frequent
> *Why it sticks:* the first letter of each word starts the job.

### 6.4 Empirical (experimental) probability

**Definition.** Empirical probability of an event E = (number of trials in which E happens) / (total number of trials).

**Key facts**
1. 0 ≤ P(E) ≤ 1; a sure event has P = 1, an impossible event has P = 0.
2. P(E) + P(not E) = 1.
3. As the number of trials grows, the empirical value tends to the theoretical value.

**Worked example.** A coin is tossed 100 times with 56 heads: P(head) = 56/100 = 0.56.

**Common errors**
- Giving probability above 1 or as a negative value.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | number-set nesting | "No Wonder Zebras Quietly Run" | N — Natural; W — Whole; Z — Integers; Q — Rational; R — Real |
| 2 | decimal behaviour | "T-R rational, N-N irrational" | T — Terminating, R — Recurring → rational; N — Non-terminating, N — Non-recurring → irrational |
| 3 | exponent laws | "Same base: Multiply → Add, Divide → Subtract, Power → Multiply" | M·A — multiplication adds exponents; D·S — division subtracts exponents; P·M — a power of a power multiplies exponents |
| 4 | polynomial names by degree | "Can Lions Quietly Cross" | C — Constant (0); L — Linear (1); Q — Quadratic (2); C — Cubic (3) |
| 5 | sum/difference of cubes signs | "SOAP" | S — Same sign as the cube sign in the first bracket; O — Opposite sign in the middle of the second bracket; A — Always positive last term; P — (i.e. x² ∓ xy + y²) |
| 6 | abscissa vs ordinate | "A before O, X before Y" | A — Abscissa = x (first); O — Ordinate = y (second) |
| 7 | signs in quadrants | "PP, MP, MM, PM" (Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus) | I — (+, +); II — (−, +); III — (−, −); IV — (+, −) |
| 8 | Euclid's five postulates (gist) | "Line, Extend, Circle, Right, Parallel" | L — draw a line between two points; E — extend a line; C — draw a circle; R — all right angles are equal; P — the parallel postulate |
| 9 | transversal angle shapes | "F, Z, C" | F — corresponding angles equal; Z — alternate angles equal; C — co-interior angles sum to 180° |
| 10 | valid congruence tests | "SAS, ASA, SSS, RHS — not AAA, not SSA" | S — side; A — angle; R — right angle; H — hypotenuse |
| 11 | special parallelograms | "RE-D, RH-P, SQ-both" | RE-D — Rectangle: Equal Diagonals; RH-P — Rhombus: Perpendicular diagonals; SQ — Square has both |
| 12 | circle angle theorem | "Centre is Double" | C — Centre angle; D — is Double the circumference angle |
| 13 | LSA vs TSA | "L is Lateral = sides only, T is Total = sides + top + bottom" | L — Lateral (curved/side faces); T — Total (all faces) |
| 14 | round-solid formulas | "Cone is one-third of cylinder; sphere area is four circles" | Cone volume = ⅓ cylinder volume (same r, h); sphere surface = 4 × πr² |
| 15 | three averages | "Mean = Mathematical, Median = Middle, Mode = Most" | Mean — add and divide; Median — middle after sorting; Mode — most frequent |

---

## Sources

- NCERT, *Mathematics* Textbook for Class IX (and Hindi edition *गणित* कक्षा 9).
- Parent syllabus: `../UK_Class-09.md` §3.1 (UBSE *HS Mathematics 2026-27*, Classes 9–10 combined; PDF not opened by the syllabus builder).
