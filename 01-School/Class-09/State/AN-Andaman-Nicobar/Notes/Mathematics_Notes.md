---
notes_for: school|AN|Class-09
board: CBSE-affiliated / A&N Directorate of Education
level: Class 9 (Secondary)
subject: Mathematics
textbook: Ganita Manjari Part 1 (NCERT, 2026)
session: 2026-27
units_covered: 8
mnemonic_count: 11
last_written: 2026-10-06
---

# A&N Islands Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../AN_Class-09.md` §3.1 · Textbook: **Ganita Manjari** Part 1, NCERT, 2026*

## How to use these notes

Every chapter and sub-topic listed in §3.1 of the parent syllabus appears as its own heading, in the same order. Each section gives a definition, key facts, rules, a worked example, common errors and (where there is something to memorise) a mnemonic. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — The parent syllabus states that chapter sub-topics are inferred from chapter titles and publisher indexes, not from page-by-page reading of *Ganita Manjari*. These notes therefore teach the standard, well-established mathematics behind each listed sub-topic. The new book's own notation, order of ideas and exercises may differ; check against the textbook. Part 2 (and what it contains) is not covered here.

---

## Unit 1 — Orienting Yourself: The Use of Coordinates

### 1.1 Cartesian plane

**Definition.** The **Cartesian plane** is a flat surface on which every point is located by a pair of numbers, using two perpendicular number lines that meet at a point called the **origin**.

**Key facts**
1. The horizontal number line is the **x-axis**; the vertical one is the **y-axis**.
2. The axes cross at the **origin O**, with coordinates (0, 0).
3. Every point corresponds to exactly one ordered pair, and every ordered pair to exactly one point.
4. Positive x is to the right of O, negative x to the left; positive y is above O, negative y below.

**Worked example.** Locate (3, −2): start at O, move 3 units right along the x-axis, then 2 units down. The point lies below the x-axis, to the right of the y-axis.

**Common errors**
- Treating the plane as just "a grid of boxes"; coordinates name the *point* at a grid intersection.
- Starting the count from 1 instead of from the origin.

### 1.2 Axes and quadrants

**Definition.** The two axes divide the plane into four regions called **quadrants**, numbered I to IV going **anticlockwise** from the top-right region.

**Key facts**

| Quadrant | Sign of x | Sign of y |
|---|---|---|
| I | + | + |
| II | − | + |
| III | − | − |
| IV | + | − |

1. A point on the x-axis has y = 0, i.e. form (a, 0).
2. A point on the y-axis has x = 0, i.e. form (0, b).
3. Points on the axes belong to **no quadrant**.

**Worked example.** In which quadrant is (−4, 5)? x negative, y positive → Quadrant II. And (7, 0)? On the x-axis, so no quadrant.

**Common errors**
- Numbering quadrants clockwise.
- Putting a point such as (0, −3) into Quadrant III or IV; it lies on the y-axis.

> **🧠 Mnemonic — signs in the four quadrants**
> **"All Students Take Coffee"**
> A — Quadrant I: **A**ll positive (+, +)
> S — Quadrant II: only **S**in-type (y) positive (−, +)
> T — Quadrant III: only **T**an-type (both negative, ratio positive) (−, −)
> C — Quadrant IV: only **C**os-type (x) positive (+, −)
> *Why it sticks:* read the letters anticlockwise starting top-right, the same direction as the quadrant numbers.

> ⚠️ Unverified — "All Students Take Coffee" is a trigonometry sign mnemonic (ASTC) borrowed here only for the anticlockwise order and the sign pattern; trigonometry itself is not part of this chapter.

### 1.3 Plotting and reading points

**Rules**
1. A point is written as **(x, y)** — the **abscissa** (x, horizontal distance) first, the **ordinate** (y, vertical distance) second.
2. To plot (a, b): go along the x-axis to a, then parallel to the y-axis to b.
3. To read a point: drop a perpendicular to the x-axis (gives x) and to the y-axis (gives y).
4. (a, b) and (b, a) are different points unless a = b.

**Worked example.** Plot A(2, 3), B(−2, 3), C(−2, −3), D(2, −3). Joining them gives a rectangle with sides 4 units (AB) and 6 units (BC); its area is 4 × 6 = 24 square units. The point where its diagonals meet is the origin.

**Common errors**
- Swapping x and y.
- Forgetting the sign of the coordinate when the point is left of or below the origin.

> **🧠 Mnemonic — order of coordinates**
> **"Walk before you climb"** — x (walk along) first, y (climb up) second.
> *Why it sticks:* you cannot climb a ladder before you reach the wall.

### 1.4 Coordinate geometry foundations

**Definition.** **Coordinate geometry** uses coordinates to describe geometric figures with numbers.

**Rules**
- **Distance of a point from the axes:** distance of (x, y) from the y-axis is |x|; from the x-axis is |y|.
- **Distance between points on a line parallel to an axis:** if two points share y, the distance is |x₂ − x₁|; if they share x, it is |y₂ − y₁|.

> ⚠️ Unverified — The general distance formula √((x₂−x₁)² + (y₂−y₁)²) is a standard result, but it is not confirmed that *Ganita Manjari* Part 1 introduces it in this chapter; it is given here as supporting knowledge.

**Worked example.** Distance between P(2, 1) and Q(2, 6): same x, so distance = |6 − 1| = 5 units.

**Common errors**
- Subtracting without taking the absolute value, producing a negative length.
- Applying |x₂ − x₁| to two points that differ in both coordinates.

---

## Unit 2 — Introduction to Linear Polynomials

### 2.1 The polynomial idea

**Definition.** A **polynomial in one variable x** is an expression of the form a₀ + a₁x + a₂x² + … + aₙxⁿ, where the coefficients a₀, a₁, … are numbers and the powers of x are whole numbers (0, 1, 2, …).

**Key facts**
1. The **degree** is the highest power of x with a non-zero coefficient.
2. Each part such as 5x² is a **term**; the number multiplying the variable is its **coefficient**.
3. Expressions like 1/x or √x are **not** polynomials because the power of x is not a whole number.
4. A polynomial of degree 0 is a non-zero constant; degree 1 is **linear**.

**Worked example.** p(x) = 4x³ − x + 7. Degree 3. Coefficients: x³ → 4, x² → 0, x → −1, constant → 7. Value at x = 2: 4(8) − 2 + 7 = 37.

**Common errors**
- Calling x + 1/x a polynomial.
- Reading the degree from the first term written rather than the highest power.

### 2.2 Linear polynomials

**Definition.** A **linear polynomial** has degree 1: p(x) = ax + b, where a ≠ 0.

**Key facts**
1. Examples: 3x + 2, x − 5, −2x.
2. The constant a is the **coefficient of x**; b is the **constant term**.
3. Linear polynomials model situations of steady change, e.g. cost = rate × quantity + fixed charge.

**Worked example.** A taxi charges ₹20 plus ₹12 per km. Cost after x km: p(x) = 12x + 20. For 5 km: 12(5) + 20 = ₹80.

**Common errors**
- Allowing a = 0 (then it is a constant, not linear).

### 2.3 Zeroes

**Definition.** A **zero** of a polynomial p(x) is a number k such that p(k) = 0.

**Rule.** For p(x) = ax + b (a ≠ 0): ax + b = 0 ⇒ **x = −b/a**. A linear polynomial has exactly **one** zero.

**Worked example.** Find the zero of 3x − 12. 3x − 12 = 0 ⇒ x = 12/3 = 4. Check: 3(4) − 12 = 0 ✓.

**Common errors**
- Sign slip: the zero of 2x + 6 is −3, not +3.
- Confusing "value of the polynomial at 0" (the constant term) with "zero of the polynomial".

> **🧠 Mnemonic — zero of ax + b**
> **"Minus b over a"** — "bad becomes −b/a: put the constant, flipped, over the coefficient."
> *Why it sticks:* the constant crosses the equals sign and changes sign; then you divide by what multiplies x.

### 2.4 Graphs of linear relationships

**Key facts**
1. The graph of y = ax + b is a **straight line**.
2. The graph crosses the **y-axis at (0, b)** and the **x-axis at (−b/a, 0)**, which is the zero of the polynomial.
3. Two points are enough to draw the line; a third point is a useful check.
4. If a > 0 the line rises left to right; if a < 0 it falls.

**Worked example.** Draw y = 2x − 4. Table: x = 0 → y = −4; x = 2 → y = 0; x = 3 → y = 2. Plot (0, −4), (2, 0), (3, 2): all fall on one line, cutting the x-axis at 2, which is the zero of 2x − 4.

**Common errors**
- Joining points with a curve or a segment that stops short; the line extends indefinitely both ways.
- Misreading the x-intercept as the y-intercept.

---

## Unit 3 — The World of Numbers

### 3.1 Real numbers

**Definition.** The **real numbers** are all numbers that can be marked on the number line: the rationals together with the irrationals.

**Key facts**
1. Natural numbers N ⊂ whole numbers W ⊂ integers Z ⊂ rationals Q ⊂ reals R.
2. Every real number corresponds to exactly one point on the number line, and every point to one real number.
3. Between any two distinct real numbers there are infinitely many rationals and infinitely many irrationals.

> **🧠 Mnemonic — number-system nesting**
> **"Nobody Wants Zero Quarrels, Right?"**
> N — Natural; W — Whole; Z — Integers; Q — Rational; R — Real
> *Why it sticks:* each letter is the next bigger set, in the order of the alphabet-like growth N, W, Z, Q, R.

### 3.2 Rationals and irrationals

**Definition.** A **rational number** can be written as p/q, with p, q integers and q ≠ 0. An **irrational number** cannot be written in that form.

**Key facts**
1. Examples of rationals: 3/4, −5, 0.25, 0.333…
2. Examples of irrationals: √2, √3, π (well-known results).
3. The square root of any natural number that is not a perfect square is irrational.
4. Sum or product of a non-zero rational and an irrational is irrational.

**Worked example.** Classify: 49/7, √16, √5, 0.101001… (pattern continues). 49/7 = 7 → rational. √16 = 4 → rational. √5 → irrational. 0.101001… (non-terminating, non-repeating) → irrational.

**Common errors**
- Calling √16 irrational because it has a root sign.
- Treating 22/7 as equal to π; it is only an approximation.

### 3.3 Decimal representations

**Rules**
1. A rational number has a decimal expansion that is either **terminating** (e.g. 3/8 = 0.375) or **non-terminating repeating** (e.g. 1/3 = 0.3̄, 1/7 = 0.142857 repeating).
2. An irrational number has a decimal expansion that is **non-terminating and non-repeating**.
3. To convert a repeating decimal x = 0.3̄ to a fraction: x = 0.333…, 10x = 3.333…, subtract: 9x = 3, x = 1/3.

**Worked example.** Express 0.6̄ as p/q. Let x = 0.666…; 10x = 6.666…; 10x − x = 6 ⇒ 9x = 6 ⇒ x = 2/3.

**Common errors**
- Thinking a long non-terminating decimal is automatically irrational; if it repeats, it is rational.
- Subtracting without matching the repeating blocks (use 10ⁿ where n is the block length).

> **🧠 Mnemonic — which decimals are rational**
> **"Stop or Loop → Rational; Neither → Irrational"**
> Stop — terminates; Loop — repeats forever.
> *Why it sticks:* a decimal that either stops or loops is predictable, so it hides a fraction.

### 3.4 Operations and laws of exponents

**Rules (a > 0, m and n rational numbers)**

| Law | Statement |
|---|---|
| Product | aᵐ × aⁿ = aᵐ⁺ⁿ |
| Quotient | aᵐ ÷ aⁿ = aᵐ⁻ⁿ |
| Power of a power | (aᵐ)ⁿ = aᵐⁿ |
| Product of bases | aᵐ × bᵐ = (ab)ᵐ |
| Zero exponent | a⁰ = 1 |
| Negative exponent | a⁻ⁿ = 1/aⁿ |
| Rational exponent | a^(1/n) = ⁿ√a |

**Worked example.** Simplify (2⁵ × 2³) ÷ 2⁴. Numerator: 2⁸. Then 2⁸ ÷ 2⁴ = 2⁴ = 16.
Also: 8^(2/3) = (8^(1/3))² = 2² = 4.

**Common errors**
- Multiplying exponents in a product of the same base (2³ × 2⁴ = 2⁷, not 2¹²).
- Treating (a + b)ⁿ as aⁿ + bⁿ.
- Writing a⁻ⁿ as −aⁿ.

> **🧠 Mnemonic — which operation on the exponent**
> **"Multiply → Add, Divide → Subtract, Power → Multiply"**
> *Why it sticks:* the exponent works one level "down" from the operation on the base.

---

## Unit 4 — Exploring Algebraic Identities

### 4.1 Standard identities

**Definition.** An **identity** is an equation true for *all* values of the variables.

**Rules (standard identities of Class 9 algebra)**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca
6. (a + b)³ = a³ + b³ + 3ab(a + b)
7. (a − b)³ = a³ − b³ − 3ab(a − b)
8. a³ + b³ = (a + b)(a² − ab + b²)
9. a³ − b³ = (a − b)(a² + ab + b²)

> ⚠️ Unverified — it is not confirmed which of identities 5–9 the new *Ganita Manjari* Part 1 treats in this chapter; all are standard Class 9 algebra.

**Worked example.** Evaluate 102² using (a + b)². 102² = (100 + 2)² = 10000 + 400 + 4 = 10404.

**Common errors**
- Dropping the middle term: (a + b)² ≠ a² + b².
- Sign error in a³ + b³ (the middle term in the second bracket is −ab).

> **🧠 Mnemonic — sign pattern in cube sum/difference**
> **"SOAP"** — **S**ame, **O**pposite, **A**lways **P**ositive
> In a³ ± b³ = (a ± b)(a² ∓ ab + b²): first bracket has the **Same** sign as the original; middle sign of the second bracket is **Opposite**; last term is **Always Positive**.
> *Why it sticks:* a single word replaces the sign rule you would otherwise mix up.

### 4.2 Expansion and factorisation using identities

**Rules**
- **Expansion:** read the identity left to right.
- **Factorisation:** read it right to left; look for a perfect square (a² ± 2ab + b²), a difference of squares, or sum/difference of cubes.
- Always take out a **common factor** first.

**Worked example.** Factorise 4x² − 25. = (2x)² − 5² = (2x + 5)(2x − 5).
Factorise 27y³ + 8 = (3y)³ + 2³ = (3y + 2)(9y² − 6y + 4).

**Common errors**
- Using a² − b² for a sum (x² + 9 does not factorise over the reals).
- Stopping before the factors are fully factorised, e.g. x⁴ − 16 = (x² + 4)(x + 2)(x − 2).

---

## Unit 5 — I'm Up and Down and Round and Round

> ⚠️ Unverified — The parent syllabus lists only "Circles and rotational ideas; angles in circles (exploratory treatment)". The details below are the standard circle vocabulary and theorems from Class 9 geometry; the book's exploratory approach may differ, and which theorems it states formally is not confirmed.

### 5.1 Circles and rotational ideas

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (the **radius**) from a fixed point (the **centre**).

**Key facts**
1. **Chord:** a segment joining two points on the circle. **Diameter:** a chord through the centre; diameter = 2 × radius.
2. **Arc:** a part of the circle; **sector:** region between two radii and an arc; **segment:** region between a chord and an arc.
3. **Circumference = 2πr**; **Area = πr²** (r = radius).
4. A full rotation about the centre is 360°.
5. Equal chords of a circle subtend equal angles at the centre (standard theorem).

**Worked example.** A wheel has radius 7 cm. Circumference = 2 × (22/7) × 7 = 44 cm. After one full turn it moves 44 cm along the ground.

**Common errors**
- Using diameter in place of radius in πr².
- Confusing circumference (length) with area (square units).

### 5.2 Angles in circles

**Key facts (standard theorems)**
1. The angle subtended by an arc at the centre is **twice** the angle it subtends at any point on the remaining part of the circle.
2. Angles in the same segment are equal.
3. The angle in a **semicircle** is a right angle (90°).
4. Opposite angles of a **cyclic quadrilateral** add up to 180°.

**Worked example.** Arc AB subtends 80° at the centre. Angle at the circumference = 80 ÷ 2 = 40°.

**Common errors**
- Halving when you should double (or vice versa).
- Applying the cyclic-quadrilateral rule when the four vertices do not all lie on one circle.

> **🧠 Mnemonic — angle at centre vs circumference**
> **"Centre is Double, Circle is Half"** — centre angle = 2 × circumference angle.
> *Why it sticks:* the centre is the "big boss" angle; the rim angle is its smaller half.

---

## Unit 6 — Measuring Space: Perimeter and Area

### 6.1 Areas of triangles and quadrilaterals

**Rules**

| Figure | Perimeter | Area |
|---|---|---|
| Rectangle (l, b) | 2(l + b) | l × b |
| Square (a) | 4a | a² |
| Triangle (base b, height h) | sum of sides | ½ × b × h |
| Parallelogram (base b, height h) | 2(a + b) | b × h |
| Rhombus (diagonals d₁, d₂) | 4 × side | ½ × d₁ × d₂ |
| Trapezium (parallel sides a, b; height h) | sum of sides | ½ × (a + b) × h |

Units: perimeter in cm, m, etc.; area in cm², m², etc.

**Worked example.** A trapezium has parallel sides 12 cm and 8 cm and height 5 cm. Area = ½ × (12 + 8) × 5 = 50 cm².

**Common errors**
- Using a slant side instead of the perpendicular height.
- Writing area in cm rather than cm².

### 6.2 The Heron's-formula strand

**Rule.** For a triangle with sides a, b, c and **semi-perimeter** s = (a + b + c)/2:

**Area = √[ s (s − a)(s − b)(s − c) ]**

Used when all three sides are known but the height is not. For an **equilateral** triangle of side a: Area = (√3/4) a².

**Worked example.** Sides 13, 14, 15 cm. s = 42/2 = 21. Area = √[21 × 8 × 7 × 6] = √7056 = **84 cm²**.

**Common errors**
- Putting the perimeter (not the semi-perimeter) in the formula.
- Forgetting the square root at the end.
- Leaving out s inside the product (s × (s−a)(s−b)(s−c) has four factors).

> **🧠 Mnemonic — Heron's formula**
> **"Square root of S times S-minus-A, S-minus-B, S-minus-C"**
> *Why it sticks:* say it as a rhythm, "S, S-A, S-B, S-C", four factors under one root.

### 6.3 Composite figures

**Rules.** Split a composite figure into simple shapes (rectangles, triangles, semicircles), find each area, and **add**; or enclose it in a bigger shape and **subtract** the cut-out parts. Perimeter counts only the **outer boundary**.

**Worked example.** A rectangle 10 m × 6 m has a semicircle (diameter 6 m, on the 6 m side) attached. Take π = 22/7. Area = 60 + ½ × (22/7) × 3² = 60 + 14.14 ≈ **74.14 m²**.

**Common errors**
- Counting internal joining edges in the perimeter.
- Using the diameter as the radius for the semicircle.

---

## Unit 7 — The Mathematics of Maybe: Introduction to Probability

### 7.1 Empirical probability

**Definition.** The **empirical (experimental) probability** of an event E is

**P(E) = (number of trials in which E happened) ÷ (total number of trials)**

**Key facts**
1. 0 ≤ P(E) ≤ 1.
2. P(impossible event) = 0; P(sure event) = 1.
3. Sum of the probabilities of all possible outcomes of an experiment = 1.
4. P(not E) = 1 − P(E).

**Worked example.** A coin is tossed 50 times: 28 heads. P(head) = 28/50 = 0.56; P(tail) = 1 − 0.56 = 0.44.

**Common errors**
- Writing a probability greater than 1 or negative.
- Using the count of favourable outcomes divided by the number of *unfavourable* outcomes.

### 7.2 Chance experiments

**Definition.** A **chance (random) experiment** has more than one possible outcome and the result of a single trial cannot be predicted in advance (tossing a coin, rolling a die, drawing a card).

**Key facts**
1. An **outcome** is one possible result; an **event** is a set of outcomes.
2. A fair die has 6 outcomes: 1–6. A coin has 2: H, T.
3. Increasing the number of trials makes the empirical probability settle towards a steady value.

**Worked example.** A die is rolled 60 times; 4 appears 9 times. P(4) = 9/60 = 0.15.

**Common errors**
- Believing a coin that gave 5 heads is "due" a tail (each toss is independent).
- Counting trials incorrectly (use a tally table).

### 7.3 Data-based likelihood

**Rules.** Collect data in a frequency table, then P(category) = frequency ÷ total frequency. Likelihood words map to numbers: impossible 0, unlikely close to 0, even chance 0.5, likely close to 1, certain 1.

**Worked example.** In a class survey of 40 students, 14 cycle to school. P(a random student cycles) = 14/40 = 0.35.

**Common errors**
- Using a small sample to make firm claims.
- Dividing by the number of categories instead of the number of observations.

> **🧠 Mnemonic — probability scale**
> **"Zero = Never, Half = Fair, One = Sure"**
> *Why it sticks:* three anchor points give the whole 0-to-1 scale a shape.

---

## Unit 8 — Predicting What Comes Next?: Exploring Sequences and Progressions

> ⚠️ Unverified — The parent syllabus notes that arithmetic progressions are "moved down from Class 10". The depth to which the book develops AP (nth term, sum) in Class 9 is not confirmed; the standard results are given below.

### 8.1 Sequences

**Definition.** A **sequence** is a list of numbers arranged in a definite order by some rule; each number is a **term**.

**Key facts**
1. Terms are written a₁, a₂, a₃, …, aₙ, with aₙ the **nth term** (general term).
2. A sequence may be defined by a rule such as aₙ = 3n + 1 or by a recurrence such as aₙ₊₁ = aₙ + 2.
3. A sequence can be finite or infinite.

**Worked example.** aₙ = n² + 1. First three terms: a₁ = 2, a₂ = 5, a₃ = 10. Next term a₄ = 17.

**Common errors**
- Confusing the position n with the value of the term.
- Assuming the pattern from the first three terms is the only one possible; state the rule.

### 8.2 Arithmetic progressions

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term after the first is obtained by adding a fixed number, the **common difference d**.

**Rules**
1. First term a, common difference d = aₙ₊₁ − aₙ.
2. **nth term: aₙ = a + (n − 1)d**.
3. **Sum of first n terms: Sₙ = (n/2)[2a + (n − 1)d]** (also Sₙ = (n/2)(a + l), l = last term).

**Worked example.** AP: 5, 8, 11, … Find the 10th term and S₁₀. Here a = 5, d = 3. a₁₀ = 5 + 9 × 3 = 32. S₁₀ = (10/2)(5 + 32) = 5 × 37 = **185**.

**Common errors**
- Using n instead of (n − 1) in the nth-term formula.
- Taking d as aₙ − aₙ₊₁ (negative of the true value).
- Calling 1, 2, 4, 8 an AP (differences are not constant).

> **🧠 Mnemonic — nth term of an AP**
> **"First plus (n minus one) jumps"** — aₙ = a + (n − 1)d
> *Why it sticks:* to reach term n you take only n − 1 jumps of size d from the start.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Quadrant sign order | All Students Take Coffee | A: all +; S: (−,+); T: (−,−); C: (+,−) — anticlockwise |
| 2 | Order of coordinates | Walk before you climb | x first, then y |
| 3 | Zero of ax + b | Minus b over a | x = −b/a |
| 4 | Number-set nesting | Nobody Wants Zero Quarrels, Right? | N, W, Z, Q, R |
| 5 | Rational decimals | Stop or Loop | Terminating or repeating = rational; neither = irrational |
| 6 | Laws of exponents | Multiply→Add, Divide→Subtract, Power→Multiply | Operation on base vs action on exponent |
| 7 | Cube identity signs | SOAP | Same, Opposite, Always Positive |
| 8 | Angle at centre | Centre is Double, Circle is Half | Centre angle = 2 × circumference angle |
| 9 | Heron's formula | S, S-A, S-B, S-C under a root | √[s(s−a)(s−b)(s−c)] |
| 10 | Probability scale | Zero = Never, Half = Fair, One = Sure | 0 impossible, 0.5 even, 1 certain |
| 11 | nth term of AP | First plus (n minus one) jumps | aₙ = a + (n − 1)d |

---

## Sources

- Parent syllabus: `01-School/Class-09/State/AN-Andaman-Nicobar/AN_Class-09.md` §3.1
- National reference: `01-School/Class-09/National/CBSE/CBSE_Class-09.md`
- *Ganita Manjari* Part 1, NCERT, 2026 (chapter titles only, via the parent syllabus; content not read page-by-page)
- Standard Class 9 mathematics (NCERT-style) for the underlying definitions, identities and formulas
- NCF-SE 2023, NCERT
