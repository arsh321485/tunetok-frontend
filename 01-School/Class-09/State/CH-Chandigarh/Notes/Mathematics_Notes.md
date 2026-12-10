---
notes_for: school|CH|Class-09
board: CBSE (Chandigarh UT, Department of School Education)
level: Class 9 (Secondary)
subject: Mathematics
textbook: Ganita Manjari Part 1 (NCERT, 2026)
session: 2026-27
units_covered: 8
mnemonic_count: 14
last_written: 2026-10-06
---

# Chandigarh Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../CH_Class-09.md` (Chandigarh follows the CBSE curriculum; compare `01-School/Class-09/National/CBSE/Notes/Mathematics_Notes.md`) · Textbook: **Ganita Manjari** Part 1, NCERT, 2026*

## How to use these notes

Each chapter of Part 1 is a `##` unit; each sub-topic named in the syllabus table is its own `###` heading. Mnemonics are marked with a Mnemonic block and collected at the end.

> ⚠️ Unverified — chapter-level detail for the new Class 9 books is provisional (publisher indexes, not the official NCERT PDFs). The notes teach the standard mathematics behind each sub-topic; the printed *Ganita Manjari* order, notation and depth may differ. Part 2 contents (Euclidean geometry, surface areas and volumes, statistics) could not be confirmed and are not covered here.

---

## Unit 1 — Orienting Yourself: The Use of Coordinates

### 1.1 Cartesian plane

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines, the **x-axis** (horizontal) and **y-axis** (vertical), meeting at the **origin O(0, 0)**. Every point has a unique ordered pair **(x, y)**.

**Key facts**
1. x is the **abscissa** (distance from the y-axis); y is the **ordinate** (distance from the x-axis).
2. The axes divide the plane into four **quadrants**, numbered anticlockwise.
3. Signs: I (+,+), II (−,+), III (−,−), IV (+,−).
4. A point on the x-axis is (x, 0); on the y-axis is (0, y).
5. (a, b) and (b, a) are different points unless a = b.

**Worked example.** Name the quadrant of A(−3, 5) and B(4, −2). A: x negative, y positive, so Quadrant II. B: x positive, y negative, so Quadrant IV.

**Common errors**
- Writing (y, x) instead of (x, y).
- Putting points on an axis into a quadrant; axis points belong to no quadrant.

> **🧠 Mnemonic — signs in the four quadrants**
> **"All Students Take Coffee"** (go anticlockwise from Quadrant I)
> A — All (x, y both positive) — I
> S — only Sin-type y positive (−,+) — II
> T — (−,−) — III
> C — (+,−) — IV
> *Why it sticks:* same sentence is reused for trigonometry later. Simpler hook: "x first, then y — walk along the corridor, then climb the stairs."


### 1.2 Axes and quadrants

**Definition.** The **x-axis** (horizontal) and **y-axis** (vertical) cross at the origin and split the plane into four **quadrants**, I to IV, numbered anticlockwise starting from the top-right.

**Key facts**
1. Quadrant I: (+, +); II: (−, +); III: (−, −); IV: (+, −).
2. Points on an axis lie in **no** quadrant.
3. The signs of x and y alone tell you the quadrant.

**Worked example.** Which quadrant for (−7, −1)? Both negative, so Quadrant III. For (0, 6)? On the y-axis, so no quadrant.

**Common errors**
- Numbering the quadrants clockwise.
- Assigning (0, y) or (x, 0) to a quadrant.

> **🧠 Mnemonic — which axis is which**
> **"X is a cross, Y reaches the sky"**
> X — x-axis runs across (horizontal)
> Y — y-axis rises to the sky (vertical)
> *Why it sticks:* a lying-down "cross" word for x, a tall stem for the letter y; also coordinates are always given across first, then up.

#1.3 Plotting points

**Definition.** **Plotting** a point (a, b) means starting at O, moving a units along the x-axis (right if positive, left if negative), then b units parallel to the y-axis (up if positive, down if negative).

**Key facts**
1. Use equal scale on both axes unless the question says otherwise.
2. Mark and label each point; join in order for a polygon.
3. Reflection of (a, b) in the x-axis is (a, −b); in the y-axis is (−a, b).

**Worked example.** Plot P(2, 3), Q(−2, 3), R(−2, −1), S(2, −1). Joining P→Q→R→S gives a figure with PQ = 4 and QR = 4, and all angles right angles, so it is a **square** of side 4.

**Common errors**
- Moving along y first.
- Mixing scales so that a square looks like a rectangle.


### 1.4 Coordinates as a tool for describing position

**Definition.** **Coordinate geometry** studies shapes using the coordinates of their points, converting geometry to algebra.

**Rules / formulas**
- **Distance formula:** d = √[(x₂ − x₁)² + (y₂ − y₁)²]  (distance between (x₁, y₁) and (x₂, y₂)).
- **Midpoint:** ((x₁ + x₂)/2, (y₁ + y₂)/2).
- Distance of (x, y) from the origin = √(x² + y²).

> ⚠️ Unverified — the distance and midpoint formulas are traditionally Class 10; the new Class 9 book may restrict itself to horizontal/vertical distances and plotting. They are given here as foundations.

**Worked example.** Distance between A(1, 2) and B(4, 6): d = √[(4−1)² + (6−2)²] = √(9 + 16) = √25 = **5**.

**Common errors**
- Forgetting to square the differences, or subtracting inside in an inconsistent order (fine if consistent, since squaring removes the sign).
- Adding the coordinates in the distance formula instead of subtracting.


**Everyday use.** A seat in a cinema (row, seat), a square on a chessboard (file, rank), or a point on a map grid all work like (x, y): two numbers fix one position. In Chandigarh's sector grid, a plot can likewise be located by a sector number and a plot number.

---

## Unit 2 — Introduction to Linear Polynomials

### 2.1 The idea of a polynomial

**Definition.** A **polynomial in x** is an expression of the form aₙxⁿ + … + a₁x + a₀ where the exponents are whole numbers and the a's are real coefficients.

**Key facts**
1. Each term is a number times a whole-number power of x.
2. By number of terms: monomial (1), binomial (2), trinomial (3).
3. By degree: constant (0), linear (1), quadratic (2), cubic (3).
4. 1/x, √x and x^(−2) are **not** polynomials (exponent not a whole number).

**Worked example.** p(x) = 4x³ − 2x + 7 has degree 3 and three terms. Value at x = 2: p(2) = 4(8) − 4 + 7 = **35**.

**Common errors**
- Taking the first term's power as the degree even if it is not the highest.
- Calling 2x + 1/x a polynomial.

### 2.2 Degree

**Definition.** The **degree** of a polynomial in one variable is the **highest power** of the variable that has a non-zero coefficient.

**Key facts**
1. Degree 0: constant (non-zero); 1: linear; 2: quadratic; 3: cubic.
2. The zero polynomial has no defined degree.
3. Degree is read from the highest power even if terms are written out of order.

**Worked example.** p(x) = 5 + x² − 3x⁴: highest power is 4, so degree = **4**, not 2 (the last-written power). Value at x = 1: 5 + 1 − 3 = **3**.

**Common errors**
- Reading the degree from the first-written term.
- Adding powers across terms (x² + x³ has degree 3, not 5).

> **🧠 Mnemonic — degree names**
> **"Con-Lin-Quad-Cub"**: Constant, Linear, Quadratic, Cubic = degree 0, 1, 2, 3.
> *Why it sticks:* the Latin roots: line, square (quad), cube.

### 2.3 Linear polynomials

**Definition.** A **linear polynomial** has degree 1: **p(x) = ax + b**, with a ≠ 0.

**Key facts**
1. It has exactly one zero.
2. a is the coefficient of x; b is the constant term.
3. Examples: 3x − 5, x + 2, −x/2.

**Worked example.** Is 5 − 2x linear? Yes, rewrite as −2x + 5, a = −2 ≠ 0.

**Common errors**
- Treating a constant like 7 as linear (its degree is 0).


### 2.4 Zeroes

**Definition.** A **zero** of p(x) is a number k with **p(k) = 0**.

**Rules**
- Zero of ax + b: set ax + b = 0, so **x = −b/a**.
- A constant non-zero polynomial has no zero; the zero polynomial has every number as a zero.

**Worked example.** Zero of 3x − 12: 3x = 12, x = **4**. Check: 3(4) − 12 = 0.

**Common errors**
- Writing x = b/a (sign dropped).
- Confusing "zero of a polynomial" with "the zero polynomial".

> **🧠 Mnemonic — zero of ax + b**
> **"Minus b over a"** (x = −b/a). Jingle: "Minus b, a below."
> *Why it sticks:* the b moves across the equals sign and changes sign; a ends up underneath.


### 2.5 Graphs of linear relationships

**Definition.** The graph of y = ax + b is a **straight line**.

**Key facts**
1. **x-intercept** (where y = 0) is the zero of the polynomial, (−b/a, 0).
2. **y-intercept** (where x = 0) is (0, b).
3. a gives the steepness (slope); a > 0 rises left to right, a < 0 falls.
4. Two points are enough to draw the line; a third checks it.

**Worked example.** Graph y = 2x − 4. Table: x = 0 gives y = −4; x = 2 gives y = 0; x = 3 gives y = 2. Points (0, −4), (2, 0), (3, 2) are collinear. The line cuts the x-axis at 2, which is the zero of 2x − 4.

**Common errors**
- Joining plotted points with a curve or a broken line.
- Misreading the x-intercept as the y-intercept.


---

## Unit 3 — The World of Numbers

### 3.1 Rational and irrational numbers

**Definition.** The **real numbers** R are all numbers on the number line: **rational** (p/q, q ≠ 0, p and q integers) together with **irrational**.

**Key facts**
1. Hierarchy: Natural N ⊂ Whole W ⊂ Integers Z ⊂ Rational Q ⊂ Real R.
2. Every real number corresponds to exactly one point on the number line, and vice versa.
3. Rational numbers have decimal expansions that terminate or repeat.
4. Between any two real numbers there are infinitely many rationals and irrationals.

**Worked example.** Express 0.363636… as p/q. Let x = 0.36̄. 100x = 36.3636…; subtract: 99x = 36, x = 36/99 = **4/11**.

**Common errors**
- Thinking 0.999… < 1 (it equals 1).
- Treating zero as a natural number (in the NCERT convention N starts at 1).

> **🧠 Mnemonic — number-set nesting**
> **"Nobody Wants Zero Quarrels, Really"** (N W Z Q R)
> N — Natural, W — Whole, Z — Integers (Zahlen), Q — Rational (Quotient), R — Real
> *Why it sticks:* each set sits inside the next, like nested boxes.


**Irrational numbers.** An **irrational number** cannot be written as p/q; its decimal expansion is **non-terminating and non-repeating**.

**Key facts**
1. Examples: √2, √3, √5, π, 0.101001000…
2. √n is irrational if n is not a perfect square.
3. Sum/product of a rational (non-zero for product) and an irrational is irrational.
4. Sum or product of two irrationals may be rational: √2 × √2 = 2.
5. Proof sketch that √2 is irrational: assume √2 = p/q in lowest terms; then p² = 2q², so p is even, so q is even too, a contradiction.

**Worked example.** Is 3 + √5 rational? √5 is irrational, so 3 + √5 is **irrational**.

**Common errors**
- Calling 22/7 irrational (it is rational; it only approximates π).
- Calling √16 irrational (it equals 4).

### 3.2 The real number line

**Definition.** The **real number line** is a straight line on which every real number, rational or irrational, has exactly one point, and every point stands for exactly one real number.

**Key facts**
1. Order: a is less than b if a lies to the left of b.
2. A terminating or recurring decimal is rational; a non-terminating, non-recurring decimal is irrational.
3. Between any two real numbers there is another real number, so the line has no gaps.
4. The distance of x from 0 is its absolute value |x|.

**Worked example.** Name a rational and an irrational between 1 and 2. Rational: 3/2 = 1.5. Irrational: √2 ≈ 1.414…, which lies between 1 and 2 since 1 < 2 < 4.

**Common errors**
- Saying the number line has "holes" at irrationals.
- Judging a number irrational because it looks long (3.14159 as a finite decimal is rational).

> **🧠 Mnemonic — decimal type and rationality**
> **"RE-RE: Rational = Repeats or Ends"**
> R — Rational: decimal ...
> E — ... Ends (terminates) or Repeats (recurs)
> *Why it sticks:* anything else (no end, no repeat) is the irrational "wild child".


### 3.3 Representation of irrationals

**Definition.** Real numbers can be represented as **decimal expansions** and as **points on the number line**.

**Key facts**
1. To locate a decimal on the number line, magnify successive intervals (successive magnification).
2. √2 can be located by constructing a right triangle with legs 1 and 1; its hypotenuse is √2. Using a compass at O places √2 on the line. Repeating with a perpendicular of length 1 gives √3, √4 …

**Worked example.** Locate √3: on the number line take OA = √2 (as above), draw a perpendicular AB = 1; OB = √(2 + 1) = √3. Arc from O with radius OB cuts the line at √3.

**Common errors**
- Not keeping the perpendicular length exactly 1.


### 3.4 Operations and laws of exponents for real numbers

**Rules (laws of exponents, a > 0, real p, q)**
1. aᵖ × aᵠ = aᵖ⁺ᵠ
2. (aᵖ)ᵠ = aᵖᵠ
3. aᵖ / aᵠ = aᵖ⁻ᵠ
4. aᵖ bᵖ = (ab)ᵖ
5. a^(1/n) = ⁿ√a

**Rationalising the denominator:** 1/(a + √b) = (a − √b)/(a² − b).

**Worked example.** Simplify 1/(2 + √3): multiply top and bottom by (2 − √3): (2 − √3)/(4 − 3) = **2 − √3**.

**Common errors**
- Writing aᵖ × aᵠ = aᵖᵠ (multiplying exponents instead of adding).
- Writing √a + √b = √(a + b).

> **🧠 Mnemonic — exponent laws**
> **"Multiply — Add; Divide — Subtract; Power of power — Multiply"**
> *Why it sticks:* the operation on the bases is "one level up" from the operation on the exponents.


---

## Unit 4 — Exploring Algebraic Identities

### 4.1 Standard algebraic identities

**Definition.** An **identity** is an equation true for **every** value of the variables (unlike an equation, true only for some).

**Rules / formulas**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca
6. (a + b)³ = a³ + 3a²b + 3ab² + b³
7. (a − b)³ = a³ − 3a²b + 3ab² − b³
8. a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²)
9. a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)

**Worked example.** Find 103². (100 + 3)² = 10000 + 600 + 9 = **10609**. Find 98 × 102 = (100 − 2)(100 + 2) = 10000 − 4 = **9996**.

**Common errors**
- (a + b)² = a² + b² (missing the middle term 2ab).
- Sign slip in (a − b)³: the signs alternate.

> **🧠 Mnemonic — sum/difference of cubes factor sign pattern**
> **"SOAP"**: Same, Opposite, Always Positive
> S — first bracket has the Same sign as the cube expression
> O — middle term of the second bracket has the Opposite sign
> AP — last term is Always Positive
> *Why it sticks:* a² − ab + b² has the "opposite" in the middle; a² + ab + b² only when the first sign was a minus.


### 4.2 Expansion

**Definition.** **Expansion** means removing brackets using an identity to write a product or power as a sum of terms.

**Worked example.** Expand (2x + 3y)²: a = 2x, b = 3y, so a² + 2ab + b² = 4x² + 12xy + 9y². Expand (x + 2)(x − 5) with (x + a)(x + b): x² + (2 − 5)x + (2)(−5) = x² − 3x − 10.

**Common errors**
- Dropping the coefficient when squaring (writing (2x)² = 2x²; it is 4x²).
- Forgetting the middle term 2ab.


### 4.3 Factorisation using identities

**Definition.** **Factorisation** writes an expression as a product of factors. Identities are used in both directions.

**Key facts**
1. Look for a common factor first.
2. Two terms: try difference of squares or sum/difference of cubes.
3. Three terms: try a perfect square, else split the middle term: x² + (a + b)x + ab = (x + a)(x + b).
4. Four terms: group in pairs.

**Worked example.** Factorise x² + 7x + 12: need two numbers with sum 7 and product 12, i.e. 3 and 4. So (x + 3)(x + 4). Factorise 8x³ + 27 = (2x)³ + 3³ = (2x + 3)(4x² − 6x + 9).

**Common errors**
- Stopping before the expression is fully factorised (e.g. leaving x² − 4 inside).
- Wrong sign for the product term in the split.


---

## Unit 5 — I'm Up and Down and Round and Round

> ⚠️ Unverified — the syllabus says only "circles and rotational ideas; angles in circles (conceptual/exploratory treatment)". Standard circle terminology and angle properties are given; the printed chapter may be more activity-based.

### 5.1 Circles and rotational ideas

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (the **radius**) from a fixed point (the **centre**).

**Key facts**
1. **Chord**: segment joining two points of the circle. **Diameter**: longest chord, through the centre = 2 × radius.
2. **Arc**: part of the circle. **Minor/major arc**: shorter/longer arc. **Semicircle**: half circle.
3. **Sector**: region between two radii and an arc. **Segment**: region between a chord and an arc.
4. A full rotation is 360°; a half turn 180°; a quarter turn 90°.
5. Equal chords are equidistant from the centre and subtend equal angles at the centre.
6. The perpendicular from the centre to a chord bisects the chord.

**Worked example.** A chord of length 16 cm lies 6 cm from the centre. Half chord = 8, so radius = √(8² + 6²) = √100 = **10 cm**.

**Common errors**
- Calling any chord a diameter.
- Mixing up sector (pizza slice) and segment (cap cut by a chord).

> **🧠 Mnemonic — parts of a circle**
> **"Sector = Slice; Segment = Sliced-off cap"**
> *Why it sticks:* a pizza slice has a point at the centre; a chord cuts a cap with no centre point.


### 5.2 Angles at the centre and circumference

**Rules**
1. The angle subtended by an arc at the centre is **double** the angle at any point on the remaining circle.
2. Angles in the **same segment** are equal.
3. The angle in a **semicircle** is 90°.
4. Opposite angles of a **cyclic quadrilateral** sum to 180°.

**Worked example.** Arc AB subtends 80° at the centre. The angle at any point on the major arc = 80° / 2 = **40°**. In a cyclic quadrilateral ABCD with ∠A = 105°, ∠C = 180° − 105° = **75°**.

**Common errors**
- Applying the "double" rule when the point is on the same arc as the angle at the centre.
- Forgetting the 180° condition applies only to a quadrilateral inscribed in a circle.

> **🧠 Mnemonic — angle facts in a circle**
> **"Centre Doubles, Same Stays, Semi is Straight-up (90°), Cyclic Pairs make 180°"**
> *Why it sticks:* four short phrases, one for each rule, in the order above.


### 5.3 Exploratory treatment of circle properties

**Definition.** An exploratory treatment discovers circle properties by drawing and measuring before proving them.

**Key facts**
1. Draw a circle, mark chord AB and measure the angle at the centre and at several points of the major arc; each circumference angle is half the centre angle.
2. Fold a paper circle in half along any diameter: the two halves coincide (a circle has infinitely many lines of symmetry).
3. Circumference = 2πr and area = πr², with π ≈ 22/7 or 3.14.
4. A wheel turning once covers a distance equal to its circumference.

**Worked example.** A wheel of radius 35 cm makes 100 turns. Circumference = 2 × 22/7 × 35 = 220 cm; distance = 100 × 220 = 22000 cm = **220 m**.

**Common errors**
- Using diameter in place of radius in πr².
- Confusing circumference (length, cm) with area (cm²).


---

## Unit 6 — Measuring Space: Perimeter and Area

### 6.1 Perimeter and area of triangles and quadrilaterals

**Rules / formulas**
| Figure | Perimeter | Area |
|---|---|---|
| Triangle | a + b + c | ½ × base × height |
| Equilateral triangle (side a) | 3a | (√3/4)a² |
| Rectangle (l, b) | 2(l + b) | l × b |
| Square (a) | 4a | a² |
| Parallelogram | 2(a + b) | base × height |
| Rhombus | 4a | ½ × d₁ × d₂ |
| Trapezium (parallel sides a, b; height h) | sum of sides | ½(a + b)h |

**Worked example.** A trapezium with parallel sides 10 cm and 6 cm and height 4 cm: area = ½ (10 + 6) × 4 = **32 cm²**.

**Common errors**
- Using the slant side instead of the perpendicular height.
- Forgetting the ½ in triangle, rhombus and trapezium area.
- Mixing units (cm with m); area is in square units.

> **🧠 Mnemonic — which area has ½**
> **"Three Halves Rule: Triangle, Trapezium, Rhombus"**
> *Why it sticks:* the three shapes that are "half of something" (half a parallelogram, half a rectangle of the diagonals).


### 6.2 Heron's formula

**Definition.** **Heron's formula** gives the area of a triangle from its three sides only, without the height.

**Rules**
- s = (a + b + c)/2 (semi-perimeter)
- **Area = √[s(s − a)(s − b)(s − c)]**
- For a quadrilateral, split by a diagonal into two triangles.

**Worked example.** Sides 13, 14, 15: s = 21. Area = √(21 × 8 × 7 × 6) = √7056 = **84 cm²**.

**Common errors**
- Using the perimeter instead of the semi-perimeter s.
- Arithmetic slips in (s − a), (s − b), (s − c).

> **🧠 Mnemonic — Heron's formula**
> **"S, S-A, S-B, S-C under a root"** — Square root of s(s−a)(s−b)(s−c).
> *Why it sticks:* read it aloud as a chant; the four factors always start with s.


### 6.3 Composite and irregular figures

**Definition.** A **composite figure** is made of two or more simple shapes joined together.

**Key facts**
1. Split into simple shapes (rectangles, triangles, semicircles).
2. Area of composite = sum of areas (or whole minus removed part).
3. Perimeter counts **only the outer boundary**, not the internal joins.

**Worked example.** A rectangle 8 m × 5 m with a right triangle (base 8, height 3) on top: area = 40 + ½ × 8 × 3 = 40 + 12 = **52 m²**.

**Irregular figures.** Trace the shape on squared paper; count full squares as 1 unit, half-or-more squares as 1, less than half as 0. The total gives an estimated area.

**Common errors**
- Counting the shared edge in the perimeter.
- Adding when the shape is a cut-out (subtract instead).


---

## Unit 7 — The Mathematics of Maybe: Introduction to Probability

### 7.1 Chance experiments

**Definition.** A **chance experiment** (random experiment) has outcomes that cannot be predicted with certainty, e.g. tossing a coin, rolling a die, drawing a card.

**Key facts**
1. **Outcome**: one possible result. **Event**: a set of outcomes.
2. Die: outcomes 1–6; coin: H, T.
3. As trials increase, empirical probability tends to settle near a fixed value.

**Worked example.** Rolling a die 60 times gave a 4 on 11 rolls: P(4) = 11/60. Theory says 1/6 = 10/60; close, and closer with more trials.

**Common errors**
- Believing a coin that landed heads five times is "due" tails.


### 7.2 Empirical probability

**Definition.** **Empirical (experimental) probability** of an event E = (number of trials in which E occurred) / (total number of trials).

**Key facts**
1. 0 ≤ P(E) ≤ 1.
2. P = 0: impossible event; P = 1: certain event.
3. Sum of probabilities of all outcomes of an experiment = 1.
4. P(not E) = 1 − P(E).

**Worked example.** A coin is tossed 100 times: 56 heads. P(head) = 56/100 = **0.56**; P(tail) = 1 − 0.56 = **0.44**.

**Common errors**
- Writing probability as greater than 1 or negative.
- Using favourable/unfavourable instead of favourable/total.

> **🧠 Mnemonic — probability formula**
> **"Favourable Over Total"**: P = F / T
> *Why it sticks:* the number you want sits on top; everything that could happen sits at the bottom.


### 7.3 Probability from collected data

**Definition.** **Data-based likelihood** is the probability estimated from a recorded data set (surveys, tallies, tables).

**Rules.** P(E) = frequency of E / total frequency.

**Worked example.** In a class of 40, 10 cycle to school. P(a random student cycles) = 10/40 = **1/4**.

**Common errors**
- Using a sample that is too small or biased and treating it as exact.


---

## Unit 8 — Predicting What Comes Next?: Exploring Sequences and Progressions

### 8.1 Sequences and patterns

**Definition.** A **sequence** is an ordered list of numbers following a rule: a₁, a₂, a₃, …, aₙ.

**Key facts**
1. aₙ is the **nth term** (general term).
2. Finite sequences end; infinite sequences continue.
3. Examples: 2, 4, 6, … (aₙ = 2n); 1, 4, 9, 16, … (aₙ = n²); Fibonacci: 1, 1, 2, 3, 5, …

**Worked example.** aₙ = 3n + 1: a₁ = 4, a₂ = 7, a₃ = 10. Next term a₄ = **13**.

**Common errors**
- Finding a rule from two terms only; check at least three.


### 8.2 Arithmetic progressions

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term is obtained by adding a fixed number, the **common difference d**, to the previous term.

**Rules / formulas** (a = first term)
- **nth term:** aₙ = a + (n − 1)d
- **Sum of first n terms:** Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l), where l is the last term
- d = a₂ − a₁

> ⚠️ Unverified — the syllabus notes AP moved down from Class 10; the textbook's exact treatment (e.g. whether Sₙ is included) is unconfirmed.

**Worked example.** AP: 5, 8, 11, … Find the 10th term and the sum of 10 terms. a = 5, d = 3. a₁₀ = 5 + 9 × 3 = **32**. S₁₀ = (10/2)(5 + 32) = 5 × 37 = **185**.

**Common errors**
- Using n instead of (n − 1) in aₙ = a + (n − 1)d.
- Getting d wrong sign for a decreasing AP (d is negative).

> **🧠 Mnemonic — nth term of an AP**
> **"A plus N-minus-one D"**: aₙ = a + (n − 1)d
> *Why it sticks:* the first term already counts, so only (n − 1) jumps of d are added. Say "a plus (n−1) dee".


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Signs in quadrants | All Students Take Coffee | I all positive; II y only; III both negative; IV x only |
| 2 | Degree names | Con-Lin-Quad-Cub | Degree 0, 1, 2, 3 |
| 3 | Zero of ax + b | Minus b over a | x = −b/a |
| 4 | Number-set nesting | Nobody Wants Zero Quarrels, Really | N, W, Z, Q, R |
| 5 | Exponent laws | Multiply-Add, Divide-Subtract, Power-Multiply | aᵖaᵠ = aᵖ⁺ᵠ etc. |
| 6 | Cube factor signs | SOAP | Same, Opposite, Always Positive |
| 7 | Parts of a circle | Sector = Slice; Segment = Cap | Sector has centre point; segment cut by chord |
| 8 | Circle angle theorems | Centre Doubles, Same Stays, Semi 90°, Cyclic 180° | Four angle rules |
| 9 | Shapes with ½ in area | Triangle, Trapezium, Rhombus | ½bh, ½(a+b)h, ½d₁d₂ |
| 10 | Heron's formula | S, S-A, S-B, S-C under a root | √[s(s−a)(s−b)(s−c)] |
| 11 | Probability | Favourable Over Total | P = F/T |
| 12 | AP nth term | A plus N-minus-one D | aₙ = a + (n−1)d |
| 13 | Axes | X is a cross, Y reaches the sky | x horizontal, y vertical |
| 14 | Rational decimals | RE-RE: Rational = Repeats or Ends | Terminating or recurring means rational |

---

## Sources

- Parent syllabus: `../CH_Class-09.md` (Chandigarh Class 9, 2026-27; CBSE curriculum applies in the UT)
- Sibling notes: `01-School/Class-09/National/CBSE/Notes/Mathematics_Notes.md`
- NCERT, *Ganita Manjari* Part 1 (2026), chapter titles per the syllabus; content from standard Class 9 mathematics and NCF-SE 2023.
- NCERT textbooks portal: https://ncert.nic.in/textbook.php
