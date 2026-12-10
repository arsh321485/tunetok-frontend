---
notes_for: school|LA|Class-10
board: CBSE (Ladakh government schools)
level: Class 10 (Secondary / Board)
subject: Mathematics
textbook: Mathematics (NCERT, rationalised edition)
session: 2026-27
mnemonic_count: 24
last_written: 2026-10-08
---

# Ladakh (UT) Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../LA_Class-10.md` (section 3.1) · Textbook: Mathematics (NCERT, rationalised edition)*

## How to use these notes

Every unit and sub-topic listed in the parent syllabus appears here as its own heading, in syllabus order. Each section gives the definition, key facts, rules, a worked example, common errors and a memory trigger. Mnemonics are marked 🧠 and collected into one revision table at the end. Ladakh government schools follow the CBSE Secondary curriculum on NCERT books (2023-rationalised editions); this is the last session before the NCF-SE reset reaches Class 10.

---

## Unit I — Number Systems (6 marks)

### 1.1 Euclid's division lemma (motivating)

**Definition.** **Euclid's division lemma:** for any two positive integers a and b there exist unique whole numbers q and r such that a = bq + r, with 0 ≤ r < b.

**Key facts**

1. a is the dividend, b the divisor, q the quotient, r the remainder.
2. If r = 0, b divides a exactly.
3. Repeated use of the lemma is **Euclid's division algorithm**, which finds HCF(a, b).

**Rules**

- Algorithm: apply the lemma to a and b; if r ≠ 0, apply it to b and r; continue until the remainder is 0. The last non-zero divisor is HCF(a, b).
- Every positive integer is of the form 2q or 2q + 1; every odd integer is 4q + 1 or 4q + 3.

**Worked example.** Find HCF(225, 135).
225 = 135 × 1 + 90; 135 = 90 × 1 + 45; 90 = 45 × 2 + 0. The last divisor is 45, so HCF = 45.

**Common errors**

- Stopping at the first non-zero remainder; the HCF is the divisor when the remainder reaches 0.
- Letting the remainder be equal to or larger than the divisor (r must be < b).

> **🧠 Mnemonic — the lemma a = bq + r**
> **DDQR**
> D — Dividend (a)
> D — equals Divisor (b)
> Q — times Quotient (q)
> R — plus Remainder (r)
> *Why it sticks:* it is the long-division check you already do: "divisor times quotient, plus what is left".

### 1.2 Fundamental Theorem of Arithmetic

**Definition.** The **Fundamental Theorem of Arithmetic:** every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order in which the prime factors occur.

**Key facts**

1. A prime has exactly two factors (1 and itself); 1 is neither prime nor composite.
2. 2 is the only even prime.
3. Prime factorisation of 32760 = 2³ × 3² × 5 × 7 × 13.
4. A number ending in 0 has both 2 and 5 among its prime factors. If 4ⁿ ended in 0 it would need 5 as a factor; its only prime factor is 2, so 4ⁿ never ends in 0.

**Worked example.** Factorise 140: 140 = 2 × 70 = 2 × 2 × 35 = 2² × 5 × 7.

**Common errors**

- Treating 1 as prime.
- Stopping while a factor is still composite (e.g. leaving 4 or 6 in the product).

> **🧠 Mnemonic — what FTA says**
> **PUP**
> P — Primes are the building blocks
> U — Unique factorisation
> P — Product (order does not matter)
> *Why it sticks:* every number is a "pup" of primes, with one unique parentage.

### 1.3 Proofs of irrationality of √2, √3, √5

**Definition.** An **irrational number** cannot be written as p/q with integers p, q and q ≠ 0. A **rational number** can.

**Key facts**

1. Theorem: if a prime p divides a², then p divides a (follows from FTA).
2. √2, √3, √5 (indeed √p for every prime p) are irrational.
3. The sum or difference of a rational and an irrational number is irrational; a non-zero rational times an irrational is irrational.

**Rules (proof by contradiction, for √2)**

1. Assume √2 = p/q in lowest terms (p, q co-prime, q ≠ 0).
2. Then 2q² = p², so 2 divides p², hence 2 divides p. Write p = 2m.
3. Then 2q² = 4m², so q² = 2m², hence 2 divides q.
4. Now 2 divides both p and q, contradicting co-primality. So √2 is irrational. For √3 and √5 replace 2 by 3 or 5.

**Worked example.** Prove 3 + 2√5 is irrational. Assume it equals a rational r. Then √5 = (r − 3)/2, a rational; this contradicts √5 being irrational. Hence 3 + 2√5 is irrational.

**Common errors**

- Forgetting to state that p/q is in lowest terms; the contradiction depends on it.
- Claiming √4 or √9 are irrational: perfect squares have rational roots.

> **🧠 Mnemonic — steps of the irrationality proof**
> **ALCC**
> A — Assume √p = a/b in lowest terms
> L — Lift: square both sides, p·b² = a²
> C — Conclude p divides a, then p divides b
> C — Contradiction with co-prime
> *Why it sticks:* "Assume, Lift, Conclude, Contradict" is the whole proof in four beats.

### 1.4 HCF and LCM

**Definition.** The **HCF** of two numbers is the largest number that divides both; the **LCM** is the smallest positive number divisible by both.

**Key facts**

1. By prime factorisation: HCF = product of the smallest power of each common prime; LCM = product of the greatest power of each prime appearing.
2. For two positive integers a and b: **HCF(a, b) × LCM(a, b) = a × b**.
3. The relation does not extend to three numbers.

**Worked example.** Find HCF and LCM of 6 and 20 by factorisation.
6 = 2 × 3; 20 = 2² × 5. HCF = 2; LCM = 2² × 3 × 5 = 60. Check: 2 × 60 = 120 = 6 × 20.

**Common errors**

- Taking the greatest power of common primes only when computing LCM (must include all primes).
- Using HCF × LCM = product for three numbers.

> **🧠 Mnemonic — HCF vs LCM powers**
> **LS-HG**
> L — LCM
> S — Square-up: greatest power of every prime
> H — HCF
> G — Gets only common primes at the smallest power
> *Why it sticks:* HCF is stingy (small, common); LCM is greedy (big, everything).

---

## Unit II — Algebra (20 marks)

### 2.1 Zeroes and coefficients

**Definition.** A **polynomial** in x is an expression of the form a₀ + a₁x + … + aₙxⁿ with aₙ ≠ 0; n is its **degree**. A **zero** of p(x) is a real number k with p(k) = 0.

**Key facts**

1. Degree 1 is linear, 2 quadratic, 3 cubic.
2. A polynomial of degree n has at most n zeroes.
3. Geometrically the zeroes are the x-coordinates of the points where y = p(x) meets the x-axis. A parabola can cut the x-axis at 2, 1 or 0 points.

**Rules**

- Quadratic ax² + bx + c with zeroes α, β: **α + β = −b/a**, **αβ = c/a**.
- Cubic ax³ + bx² + cx + d: α + β + γ = −b/a; αβ + βγ + γα = c/a; αβγ = −d/a.
- Polynomial with given sum S and product P of zeroes: k[x² − Sx + P].

**Worked example.** Zeroes of x² − 3x − 4: factorise (x − 4)(x + 1), zeroes 4 and −1. Sum = 3 = −(−3)/1 ✓. Product = −4 = −4/1 ✓.

**Common errors**

- Forgetting the minus sign in −b/a.
- Writing the polynomial as x² + Sx + P instead of x² − Sx + P.

> **🧠 Mnemonic — zeroes and coefficients of a quadratic**
> **"Sum is minus b over a; product is c over a"**
> S — Sum of zeroes = −b/a
> P — Product of zeroes = c/a
> *Why it sticks:* "Sum is Sad (negative sign), Product is Positive c/a".

### 2.2 Pair of linear equations — graphical solution

**Definition.** A **pair of linear equations in two variables** is a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. Graphically each is a straight line.

**Key facts**

1. Intersecting lines: exactly one solution (the point of intersection).
2. Coincident lines: infinitely many solutions.
3. Parallel lines: no solution.

**Rules.** Draw a table of at least two (preferably three) points for each line, plot, and read the intersection.

**Worked example.** x + y = 5 and x − y = 1. Points of first: (0,5), (5,0), (2,3). Points of second: (1,0), (0,−1), (3,2). They meet at (3, 2). Check: 3 + 2 = 5 and 3 − 2 = 1.

**Common errors**

- Plotting only two points and mis-reading a slightly wrong line; a third point serves as a check.
- Reading the intersection as (y, x).

### 2.3 Algebraic solution — substitution

**Definition.** The **substitution method** solves one equation for one variable and substitutes that expression into the other equation.

**Rules**

1. Express x (or y) from one equation.
2. Substitute in the other, solving the single-variable equation.
3. Back-substitute to get the second variable.

**Worked example.** x + y = 14, x − y = 4. From the first, x = 14 − y. Then 14 − y − y = 4, so y = 5, and x = 9. Check: 9 − 5 = 4 ✓.

**Common errors**

- Dropping a bracket when substituting a negative expression.
- Forgetting to find the second variable.

### 2.4 Algebraic solution — elimination

**Definition.** The **elimination method** multiplies equations by suitable numbers so that one variable has equal coefficients, then adds or subtracts to remove it.

**Rules.** Make the coefficients of one variable numerically equal; subtract if the signs are the same, add if they are opposite; solve, then back-substitute.

**Worked example.** 3x + 2y = 11 and 2x + 3y = 4. Multiply first by 3, second by 2: 9x + 6y = 33 and 4x + 6y = 8. Subtract: 5x = 25, x = 5. Then 15 + 2y = 11, y = −2. Check: 10 − 6 = 4 ✓.

**Common errors**

- Adding when the signs are the same (should subtract).
- Multiplying only one side of an equation.

> **🧠 Mnemonic — which method to pick**
> **SE**
> S — Substitution when one variable has coefficient 1
> E — Elimination when both coefficients are awkward
> *Why it sticks:* "Substitute for simple, Eliminate for everything else".

### 2.5 Consistency of a pair of linear equations

**Definition.** A pair is **consistent** if it has at least one solution and **inconsistent** if it has none.

**Rules**

| Condition | Lines | Solutions |
|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | Intersecting | Exactly one (consistent) |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | Coincident | Infinitely many (consistent, dependent) |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Parallel | None (inconsistent) |

**Worked example.** 2x + 3y = 9 and 4x + 6y = 18: 2/4 = 3/6 = 9/18 = 1/2, so infinitely many solutions. For 2x + 3y = 9 and 4x + 6y = 20 the last ratio differs, so no solution.

**Common errors**

- Comparing a₁/b₁ with a₂/b₂ instead of a₁/a₂ with b₁/b₂.
- Calling "infinitely many solutions" inconsistent.

> **🧠 Mnemonic — consistency conditions**
> **"Not equal: One; all equal: Many; two equal, third not: None"**
> N — a₁/a₂ ≠ b₁/b₂ gives One solution
> A — all three ratios equal gives Many (infinite)
> T — two ratios equal, third different gives None
> *Why it sticks:* count how many ratios are the same: 0 or 1 equal pair → one/none; the third decides.

### 2.6 Quadratic equations — standard form ax² + bx + c = 0

**Definition.** A **quadratic equation** in x is one that can be written ax² + bx + c = 0 with a, b, c real and **a ≠ 0**. Its solutions are its **roots**.

**Key facts**

1. A quadratic has at most two roots.
2. A root k satisfies ak² + bk + c = 0.
3. Equations such as x(x + 1) + 8 = (x + 2)(x − 2) are quadratic only after simplification (this one reduces to a linear equation, so it is not).

**Worked example.** Is (x − 2)² + 1 = 2x − 3 quadratic? Expand: x² − 4x + 5 = 2x − 3, so x² − 6x + 8 = 0. Yes, a = 1.

**Common errors**

- Calling an equation quadratic before simplifying (cubic terms may cancel).
- Forgetting a ≠ 0.

### 2.7 Solving by factorisation

**Definition.** **Factorisation method:** split the middle term bx into two terms whose product is a·c and sum is b, factorise by grouping, and set each factor to zero.

**Rules.** If (px + q)(rx + s) = 0, then x = −q/p or x = −s/r (zero-product property).

**Worked example.** 2x² − 5x + 3 = 0. a·c = 6; split −5x = −2x − 3x. 2x(x − 1) − 3(x − 1) = (2x − 3)(x − 1) = 0, so x = 3/2 or x = 1.

**Common errors**

- Choosing split terms that multiply to c instead of a·c.
- Writing roots with the wrong sign (the factor x − 1 gives root +1).

### 2.8 Solving by the quadratic formula

**Definition.** The **quadratic formula** gives the roots of ax² + bx + c = 0 (a ≠ 0) obtained by completing the square.

**Rules.** x = [−b ± √(b² − 4ac)] / 2a, valid when b² − 4ac ≥ 0.

**Worked example.** 2x² − 7x + 3 = 0: a = 2, b = −7, c = 3. D = 49 − 24 = 25. x = (7 ± 5)/4, so x = 3 or x = 1/2.

**Common errors**

- Using −b as b when b is already negative (−(−7) = +7).
- Dividing only the square-root term by 2a.

> **🧠 Mnemonic — the quadratic formula**
> **"Minus b, plus or minus root b-square minus four a c, all over two a"**
> M — Minus b
> ± — plus or minus
> R — root of (b² − 4ac)
> O — all Over 2a
> *Why it sticks:* chant it to a tune; it is the rhythm of the formula itself.

### 2.9 Discriminant and nature of roots

**Definition.** The **discriminant** of ax² + bx + c = 0 is **D = b² − 4ac**; its sign tells the nature of the roots.

**Rules**

| D | Roots |
|---|---|
| D > 0 | Two distinct real roots |
| D = 0 | Two equal real roots, x = −b/2a |
| D < 0 | No real roots |

**Worked example.** Find k so that kx(x − 2) + 6 = 0 has equal roots. kx² − 2kx + 6 = 0: D = 4k² − 24k = 4k(k − 6) = 0, so k = 6 (k = 0 rejected as a ≠ 0). Also 2x² − 4x + 3: D = 16 − 24 = −8 < 0, no real roots.

**Common errors**

- Accepting k = 0 when a = k must be non-zero.
- Saying "no roots" instead of "no real roots".

> **🧠 Mnemonic — sign of D and roots**
> **"Positive Two, Zero Same, Negative None"**
> P — D > 0: Two distinct real roots
> Z — D = 0: Same (equal) real roots
> N — D < 0: None real
> *Why it sticks:* three words, three signs, in the order +, 0, −.

### 2.10 Arithmetic Progressions — nth term

**Definition.** An **arithmetic progression (AP)** is a list in which each term after the first is obtained by adding a fixed number d, the **common difference**.

**Rules**

- General form: a, a + d, a + 2d, …
- **aₙ = a + (n − 1)d**; the last term l = a + (n − 1)d.
- d = a₂ − a₁ (can be positive, negative or zero).

**Worked example.** Which term of 3, 8, 13, … is 78? a = 3, d = 5: 3 + (n − 1)5 = 78, n − 1 = 15, n = 16.

**Common errors**

- Using n·d instead of (n − 1)d.
- Computing d as a₁ − a₂.

### 2.11 Arithmetic Progressions — sum of n terms

**Definition.** Sₙ is the sum of the first n terms of an AP.

**Rules**

- **Sₙ = (n/2)[2a + (n − 1)d]**
- **Sₙ = (n/2)(a + l)** when the last term l is known.
- Sum of first n natural numbers = n(n + 1)/2. Also aₙ = Sₙ − Sₙ₋₁.

**Worked example.** Sum of first 22 terms of 8, 3, −2, …: a = 8, d = −5. S₂₂ = 11[16 + 21(−5)] = 11(−89) = −979. Check: first 100 natural numbers: 100 × 101/2 = 5050.

**Common errors**

- Using (n − 1)/2 as the outer factor.
- Losing the negative sign of d.

> **🧠 Mnemonic — AP formulas**
> **"n-th: a plus n-minus-one d; Sum: half n times (first plus last)"**
> N — aₙ = a + (n − 1)d
> S — Sₙ = n/2 (a + l)
> *Why it sticks:* Gauss pairing: first + last repeated n/2 times.

---

## Unit III — Coordinate Geometry (6 marks)

### 3.1 Distance formula

**Definition.** The **distance** between P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ in the Cartesian plane.

**Rules**

- **PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]**
- Distance of P(x, y) from the origin = √(x² + y²).
- Three points are collinear if the largest of the three distances equals the sum of the other two. A triangle is isosceles if two sides are equal, equilateral if all three are, right-angled if the Pythagoras relation holds.

**Worked example.** Distance between (2, 3) and (4, 1): √[(4 − 2)² + (1 − 3)²] = √(4 + 4) = 2√2. Second: find x such that (x, 0) is equidistant from (2, −5) and (−2, 9): (x − 2)² + 25 = (x + 2)² + 81, so −8x = 56, x = −7.

**Common errors**

- Forgetting the square root, or adding instead of squaring the differences.
- Sign slips with negative coordinates; always write (x₂ − x₁) in brackets.

### 3.2 Section formula (internal division)

**Definition.** A point P divides the segment joining A(x₁, y₁) and B(x₂, y₂) **internally** in the ratio m₁ : m₂ if P lies on AB between A and B with AP : PB = m₁ : m₂.

**Rules**

- **P = ( (m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂) )**
- Mid-point (ratio 1 : 1): ((x₁ + x₂)/2, (y₁ + y₂)/2).
- Cross-multiply: the first ratio term goes with the second point.

**Worked example.** Point dividing (4, −3) and (8, 5) internally in 3 : 1: x = (3·8 + 1·4)/4 = 7; y = (3·5 + 1·(−3))/4 = 3. Point: (7, 3).

**Common errors**

- Pairing m₁ with x₁ (it must pair with x₂).
- Using the ratio m₁/m₂ as a fraction instead of m₁ + m₂ in the denominator.

> **🧠 Mnemonic — section formula pairing**
> **"Cross the ratio: m₁ meets x₂"**
> C — Cross-multiply: m₁ with the far point x₂
> D — Denominator is the sum m₁ + m₂
> *Why it sticks:* the nearer a point is to A, the smaller m₁ is, so the weight on B's coordinate is small.

### 3.3 Graphs of linear equations

**Definition.** The graph of a linear equation ax + by + c = 0 (a, b not both zero) is a **straight line**; every point on it is a solution.

**Key facts**

1. Two points fix a line; a third point is a check.
2. x-intercept: put y = 0; y-intercept: put x = 0.
3. x = k is a vertical line; y = k is a horizontal line.
4. The area of the triangle bounded by a line and the axes = ½ × |x-intercept| × |y-intercept|.

**Worked example.** Graph 2x + y = 6. x = 0 gives y = 6; y = 0 gives x = 3; x = 2 gives y = 2. Points (0, 6), (3, 0), (2, 2) are collinear. Area with the axes = ½ × 3 × 6 = 9 square units.

**Common errors**

- Plotting (y, x) instead of (x, y).
- Joining only two points of a "line" that was computed with an arithmetic slip; use the third point.

---

## Unit IV — Geometry (15 marks)

### 4.1 Similarity criteria (AAA, SSS, SAS)

**Definition.** Two polygons are **similar** if corresponding angles are equal and corresponding sides are in the same ratio. Similar figures have the same shape, not necessarily the same size.

**Key facts**

1. **AAA (equiangular):** if corresponding angles of two triangles are equal, the triangles are similar (AA suffices, since the third angle is then equal).
2. **SSS:** if corresponding sides are proportional, the triangles are similar.
3. **SAS:** if one angle is equal and the sides including it are proportional, the triangles are similar.
4. Ratio of areas of similar triangles = (ratio of corresponding sides)².

**Worked example.** Triangles with sides 3, 4, 5 and 6, 8, 10: 3/6 = 4/8 = 5/10 = 1/2, so similar by SSS. Their areas are in ratio 1 : 4 (6 and 24).

**Common errors**

- Writing similarity with the vertices in the wrong order (△ABC ~ △DEF means A↔D).
- Applying the side-ratio instead of the squared ratio to areas.
- Treating congruent as the only equal-shape case; similar ≠ congruent.

> **🧠 Mnemonic — similarity criteria**
> **A-S-S**
> A — AAA (angles equal)
> S — SSS (sides proportional)
> S — SAS (one equal angle, including sides proportional)
> *Why it sticks:* not to be confused with congruence: similarity has no "RHS" or "ASA"; just these three, all with "proportional".

### 4.2 Basic Proportionality Theorem (Thales)

**Definition.** **BPT:** if a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, it divides those sides in the same ratio.

**Rules**

- In △ABC with DE ∥ BC (D on AB, E on AC): **AD/DB = AE/EC**.
- **Converse:** if a line divides two sides of a triangle in the same ratio, it is parallel to the third side.
- Also AD/AB = AE/AC = DE/BC (by similarity).

**Worked example.** DE ∥ BC, AD = 2 cm, DB = 3 cm, AE = 4 cm. Then 2/3 = 4/EC, so EC = 6 cm.

**Common errors**

- Using AD/AB = AE/EC (mixing part-to-whole with part-to-part).
- Applying BPT when the line is not known to be parallel.

> **🧠 Mnemonic — BPT**
> **"Parallel parts, proportional pairs"**
> P — Parallel line to a side
> P — Parts of the two sides
> P — Proportional: AD/DB = AE/EC
> *Why it sticks:* three Ps, and the ratio is always part : part on the same side.

### 4.3 Tangent to a circle

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point, the **point of contact**. A **secant** meets it in two points.

**Key facts**

1. The tangent at any point is **perpendicular to the radius** through the point of contact.
2. The tangent is the limiting position of a secant as its two intersection points merge.
3. The perpendicular to a tangent at its point of contact passes through the centre.

**Worked example.** From a point Q, OQ = 5 cm and the radius is 3 cm; Q is outside the circle and the tangent QP satisfies OP ⊥ PQ. So PQ = √(5² − 3²) = 4 cm.

**Common errors**

- Calling a line meeting the circle twice a tangent.
- Forgetting the right angle at the point of contact when using Pythagoras.

### 4.4 Number of tangents from an external point

**Definition.** For a point P and a circle, the number of tangents that can be drawn depends on the position of P.

**Key facts**

1. P inside the circle: **0** tangents.
2. P on the circle: **1** tangent.
3. P outside the circle: **2** tangents, of equal length.
4. Parallel tangents: a circle has exactly two tangents parallel to a given line.

**Worked example.** A point is 13 cm from the centre of a circle of radius 5 cm. Two tangents are possible, each of length √(169 − 25) = 12 cm.

**Common errors**

- Saying an interior point has one tangent.
- Counting a tangent and its extension as two.

> **🧠 Mnemonic — tangents from a point**
> **"In-0, On-1, Out-2"**
> I — Inside: 0 tangents
> O — On the circle: 1 tangent
> O — Outside: 2 tangents
> *Why it sticks:* the numbers climb 0, 1, 2 as the point moves from in to out.

### 4.5 Theorems and their applications (Circles)

**Definition.** Two prescribed theorems: (i) the tangent at a point is perpendicular to the radius; (ii) **the lengths of the tangents drawn from an external point to a circle are equal.**

**Key facts**

1. If PA and PB are tangents from P to a circle with centre O, then PA = PB and ∠OPA = ∠OPB; OP bisects ∠APB and bisects chord AB at right angles.
2. ∠APB + ∠AOB = 180°.
3. For a quadrilateral circumscribing a circle, the sum of opposite sides is equal: AB + CD = AD + BC.
4. Pairs of tangents drawn at the ends of a diameter are parallel.

**Worked example.** Tangents PA and PB meet at P with ∠APB = 80°. Then ∠AOB = 180° − 80° = 100°. As PA = PB, ∠PAB = ∠PBA = (180° − 80°)/2 = 50°.

**Common errors**

- Assuming ∠APB = ∠AOB; they are supplementary, not equal.
- Using the theorem when the lines are chords or secants, not tangents.

> **🧠 Mnemonic — properties of tangent pairs**
> **E-S-B**
> E — Equal lengths (PA = PB)
> S — Supplementary angles (∠P + ∠O = 180°)
> B — Bisector: OP bisects ∠APB
> *Why it sticks:* a tangent pair is a kite; kites give all three.

---

## Unit V — Trigonometry (12 marks)

### 5.1 Trigonometric ratios

**Definition.** In a right triangle with acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent. cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.

**Key facts**

1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Ratios depend only on the angle, not on the size of the triangle (similar triangles).
3. sin θ and cos θ are never greater than 1; sec and cosec are ≥ 1.
4. Complementary angles: sin(90° − θ) = cos θ; cos(90° − θ) = sin θ; tan(90° − θ) = cot θ; sec(90° − θ) = cosec θ.

**Worked example.** If sin A = 3/5 then, by Pythagoras, adjacent = 4: cos A = 4/5, tan A = 3/4. Evaluate sin 25°/cos 65° = sin 25°/sin 25° = 1.

**Common errors**

- Using the wrong side as "opposite" (it is relative to the angle).
- Writing sin A = 3/5 and then claiming A = 3/5.

> **🧠 Mnemonic — the three basic ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard chant, said as one Hawaiian-sounding word.

### 5.2 Trigonometric ratios of 0°, 30°, 45°, 60°, 90°

**Definition.** The standard-angle values are exact numbers used throughout the chapter.

**Key facts**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |
| cosec | not defined | 2 | √2 | 2/√3 | 1 |
| sec | 1 | 2/√3 | √2 | 2 | not defined |
| cot | not defined | √3 | 1 | 1/√3 | 0 |

**Worked example.** Evaluate sin 60° cos 30° + sin 30° cos 60° = (√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1.

**Common errors**

- Swapping the sin and cos rows.
- Writing tan 90° = 0 or ∞ as a number; it is not defined.

> **🧠 Mnemonic — sine values**
> **"√0, √1, √2, √3, √4 over 2"**
> 0° — √0/2 = 0
> 30° — √1/2 = 1/2
> 45° — √2/2 = 1/√2
> 60° — √3/2
> 90° — √4/2 = 1
> *Why it sticks:* the numerators count 0 to 4; cos is the same list backwards; tan = sin ÷ cos.

### 5.3 Trigonometric identities

**Definition.** An **identity** is an equation true for all values of the angle for which both sides are defined.

**Rules**

1. **sin²θ + cos²θ = 1**
2. **1 + tan²θ = sec²θ**
3. **1 + cot²θ = cosec²θ**

Derived from Pythagoras: dividing identity 1 by cos²θ gives 2; dividing by sin²θ gives 3.

**Worked example.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1. LHS = sec²A (1 − sin²A) = sec²A cos²A = 1 = RHS.

**Common errors**

- Writing sin²θ as sin θ².
- Cancelling "sin" from sin A / sin B as though it were a number.
- Working both sides at once when proving; transform one side to the other.

> **🧠 Mnemonic — Pythagorean identities**
> **"S²C, T²Sec, C²Cosec"**
> S²C — sin² + cos² = 1
> T²Sec — 1 + tan² = sec²
> C²Cosec — 1 + cot² = cosec²
> *Why it sticks:* the "1 +" appears with tan and cot; the squared partner is sec or cosec.

### 5.4 Heights and distances (angle of elevation and depression)

**Definition.** The **angle of elevation** is the angle between the horizontal line through the observer's eye and the line of sight up to an object. The **angle of depression** is the angle between the horizontal and the line of sight down to an object.

**Key facts**

1. The angle of depression from the top equals the angle of elevation from the bottom (alternate angles).
2. Questions use at most two right triangles, with angles 30°, 45° or 60°.
3. Heights are measured from the ground; add the observer's height when it is given.
4. tan θ = height/horizontal distance is the usual ratio.

**Worked example.** From a point 20 m from the foot of a tower, the angle of elevation of the top is 60°. Height = 20 tan 60° = 20√3 ≈ 34.64 m. Another: from the top of a 30 m building the angle of depression of a car is 45°, so distance = 30 / tan 45° = 30 m.

**Common errors**

- Measuring the angle from the vertical instead of the horizontal.
- Forgetting to draw and label a neat figure first.

> **🧠 Mnemonic — which angle is which**
> **"Elevation Eye-up, Depression Down-dip"**
> E — Elevation: eye looks up from the horizontal
> D — Depression: eye looks down from the horizontal
> *Why it sticks:* both angles are always measured from the horizontal line.

---

## Unit VI — Mensuration (10 marks)

### 6.1 Area of sector and segment

**Definition.** A **sector** is the region of a circle enclosed by two radii and the arc between them. A **segment** is the region between a chord and the arc it cuts off.

**Rules**

- Area of sector = **(θ/360°) × πr²**; length of arc = (θ/360°) × 2πr.
- Area of segment = area of sector − area of triangle formed by the radii and the chord.
- Triangle area = ½r² sin θ; for θ = 90°, ½r²; for θ = 60°, (√3/4)r².
- Area of the major segment = πr² − area of minor segment. Perimeter of a sector = 2r + arc length.

**Worked example.** Sector of radius 21 cm, θ = 60°: area = (1/6) × (22/7) × 441 = 231 cm². Segment for r = 10 cm, θ = 90° (π = 3.14): sector = 78.5; triangle = ½ × 10 × 10 = 50; segment = 28.5 cm².

**Common errors**

- Using diameter in place of radius.
- Forgetting to subtract the triangle for a segment.
- Leaving out the radii when asked for the perimeter of a sector.

> **🧠 Mnemonic — sector vs segment**
> **"Sector = slice of pizza; Segment = sliced-off cap"**
> S — Sector: two radii and arc, area (θ/360)πr²
> S — Segment: chord and arc, sector minus triangle
> *Why it sticks:* a pizza slice has a point at the centre; a segment has none.

### 6.2 Surface area and volume of combinations of solids

**Definition.** A **combination of solids** joins two or more of cube, cuboid, sphere, hemisphere, cylinder and cone. The solids are also converted: a solid melted and recast keeps the same volume.

**Key facts**

| Solid | CSA/LSA | TSA | Volume |
|---|---|---|---|
| Cuboid | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube | 4a² | 6a² | a³ |
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(r + l) | ⅓πr²h |
| Sphere | — | 4πr² | ⁴⁄₃πr³ |
| Hemisphere | 2πr² | 3πr² | ⅔πr³ |

Slant height l = √(r² + h²).

**Rules**

- Total surface area of a combined solid = sum of the curved/outer areas of the parts; the faces joined together are **not** counted.
- Volume of a combined solid = sum of the volumes of the parts.
- Melting and recasting: volume is conserved. Number of small solids = volume of large ÷ volume of small.

**Worked example.** A toy is a cone mounted on a hemisphere of radius 3.5 cm; total height 15.5 cm. Cone height = 15.5 − 3.5 = 12 cm; l = √(144 + 12.25) = 12.5 cm. CSA of cone = (22/7)(3.5)(12.5) = 137.5; CSA of hemisphere = 2(22/7)(12.25) = 77. Total surface area = 214.5 cm².

**Common errors**

- Adding the full TSA of each part (the joined faces vanish).
- Using total height as the height of the cone.
- Forgetting the slant height when computing the curved surface of a cone.

> **🧠 Mnemonic — solid formulas**
> **"Cylinder 2πrh; cone πrl; sphere 4πr²; hemisphere half is 2πr²"**
> C — Cylinder CSA = 2πrh
> C — Cone CSA = πrl
> S — Sphere = 4πr²
> H — Hemisphere CSA = half of the sphere = 2πr²
> *Why it sticks:* the 2 (cylinder), 1 (cone), 4 (sphere) and half-of-4 (hemisphere) are all you need.

### 6.3 Frustum of a cone

**Definition.** A **frustum** is the portion of a cone left when a smaller cone is cut off by a plane parallel to the base. r₁ and r₂ are the radii of the two circular ends (r₁ > r₂), h is the perpendicular height and l the slant height.

**Rules**

- **Volume = (πh/3)(r₁² + r₂² + r₁r₂)**
- **CSA = π(r₁ + r₂)l**, where **l = √[h² + (r₁ − r₂)²]**
- **TSA = π(r₁ + r₂)l + πr₁² + πr₂²**

**Worked example.** r₁ = 10 cm, r₂ = 4 cm, h = 8 cm. l = √(64 + 36) = 10 cm. CSA = (22/7)(14)(10) = 440 cm². Volume = (22/7)(8/3)(100 + 16 + 40) = (22/7)(8)(52) = 1307.4 cm³ (approx).

**Common errors**

- Using h in place of l for CSA.
- Forgetting both circular end areas in the TSA of a closed frustum (a bucket, being open, omits the top).

> **🧠 Mnemonic — frustum formulas**
> **"Pi-h-by-3, squares and a cross"**
> V — Volume: πh/3 × (r₁² + r₂² + r₁r₂)
> C — CSA: π(r₁ + r₂)l
> L — l = √(h² + (r₁ − r₂)²)
> *Why it sticks:* the "cross term" r₁r₂ is what separates it from the cylinder-like sum.

---

## Unit VII — Statistics & Probability (11 marks)

### 7.1 Mean, median and mode of grouped data

**Definition.** For grouped (class-interval) data, the **mean** is the average computed from class marks (mid-points), the **median** the middle value found through cumulative frequency, and the **mode** the value with the highest frequency (modal class).

**Rules**

- Class mark = (upper limit + lower limit)/2.
- **Mean (direct):** x̄ = Σfx / Σf. **Assumed mean:** x̄ = a + Σfd / Σf, with d = x − a. **Step-deviation:** x̄ = a + h·Σfu / Σf, with u = (x − a)/h.
- **Median = l + [ (n/2 − cf) / f ] × h**; l = lower limit of median class, n = Σf, cf = cumulative frequency of the class before, f = its frequency, h = class size.
- **Mode = l + [ (f₁ − f₀) / (2f₁ − f₀ − f₂) ] × h**; f₁ = modal-class frequency, f₀ and f₂ = frequencies of the classes before and after.
- Empirical relation: **3 Median = Mode + 2 Mean**.

**Worked example.** Classes 0-10, 10-20, 20-30, 30-40 with f = 1, 3, 4, 2 (n = 10). Class marks 5, 15, 25, 35: Σfx = 5 + 45 + 100 + 70 = 220, mean = 22. Cumulative frequency 1, 4, 8, 10; n/2 = 5 lies in 20-30: median = 20 + (5 − 4)/4 × 10 = 22.5. Modal class 20-30: mode = 20 + (4 − 3)/(8 − 3 − 2) × 10 = 23.33. Check: 3 × 22.5 = 67.5 vs 23.33 + 44 = 67.33, close.

**Common errors**

- Using class limits instead of class marks.
- Taking the median class as the one with n/2 in frequency rather than in cumulative frequency.
- Using exclusive class intervals without checking they are continuous (convert inclusive to exclusive classes first).

> **🧠 Mnemonic — three averages of grouped data**
> **"Mean = Mid-points; Median = cumulative Middle; Mode = Maximum frequency"**
> M — Mean uses class Marks (mid-points)
> M — Median uses the Middle of cumulative frequency (n/2)
> M — Mode uses the Maximum frequency (modal class)
> *Why it sticks:* all three begin with M, and each M tells you where to look in the table.

### 7.2 Classical definition of probability

**Definition.** The **theoretical (classical) probability** of an event E is **P(E) = (number of outcomes favourable to E) / (total number of equally likely outcomes)**.

**Key facts**

1. 0 ≤ P(E) ≤ 1.
2. A **sure** event has probability 1; an **impossible** event has probability 0.
3. P(E) + P(not E) = 1; the complement is written Ē.
4. The probabilities of all elementary events of an experiment sum to 1.
5. Standard sample spaces: coin (2 outcomes), die (6), two dice (36), pack of 52 cards (4 suits × 13; 26 red, 26 black; 12 face cards; 4 aces).

**Worked example.** A die is thrown once. P(a prime) = outcomes {2, 3, 5} = 3/6 = 1/2. P(not prime) = 1 − 1/2 = 1/2.

**Common errors**

- Giving a probability greater than 1 or negative.
- Counting unequally likely outcomes (e.g. "sum of two dice is 2 to 12": 11 outcomes but not equally likely).
- Forgetting that the ace belongs to a card suit (not a face card in NCERT's count).

> **🧠 Mnemonic — probability of an event**
> **"P = F over T"**
> P — Probability
> F — Favourable outcomes
> T — Total outcomes
> *Why it sticks:* "F over T" fits on a postage stamp; always between 0 and 1.

### 7.3 Simple problems on single events

**Definition.** A **single-event problem** asks for the probability of one event from one experiment (one throw, one draw, one spin).

**Rules**

- List the sample space, count favourable outcomes, divide.
- "At least one" and "not" type events often use P(E) = 1 − P(Ē).
- Draws without replacement change the total for the next draw, but a single draw does not.

**Worked example.** A bag has 3 red and 5 blue balls. One ball is drawn at random. P(red) = 3/8; P(blue) = 5/8; P(green) = 0; P(red or blue) = 1. A card is drawn from a pack of 52: P(king of hearts) = 1/52; P(a red face card) = 6/52 = 3/26.

**Common errors**

- Using 3/5 (red : blue) instead of 3/8 (red : total).
- Counting cards of a different pack size.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | the lemma a = bq + r | DDQR | D — Dividend (a); D — equals Divisor (b); Q — times Quotient (q); R — plus Remainder (r) |
| 2 | what FTA says | PUP | P — Primes are the building blocks; U — Unique factorisation; P — Product (order does not matter) |
| 3 | steps of the irrationality proof | ALCC | A — Assume √p = a/b in lowest terms; L — Lift: square both sides, p·b² = a²; C — Conclude p divides a, then p divides b; C — Contradiction with co-prime |
| 4 | HCF vs LCM powers | LS-HG | L — LCM; S — Square-up: greatest power of every prime; H — HCF; G — Gets only common primes at the smallest power |
| 5 | zeroes and coefficients of a quadratic | "Sum is minus b over a; product is c over a" | S — Sum of zeroes = −b/a; P — Product of zeroes = c/a |
| 6 | which method to pick | SE | S — Substitution when one variable has coefficient 1; E — Elimination when both coefficients are awkward |
| 7 | consistency conditions | "Not equal: One; all equal: Many; two equal, third not: None" | N — a₁/a₂ ≠ b₁/b₂ gives One solution; A — all three ratios equal gives Many (infinite); T — two ratios equal, third different gives None |
| 8 | the quadratic formula | "Minus b, plus or minus root b-square minus four a c, all over two a" | M — Minus b; ± — plus or minus; R — root of (b² − 4ac); O — all Over 2a |
| 9 | sign of D and roots | "Positive Two, Zero Same, Negative None" | P — D > 0: Two distinct real roots; Z — D = 0: Same (equal) real roots; N — D < 0: None real |
| 10 | AP formulas | "n-th: a plus n-minus-one d; Sum: half n times (first plus last)" | N — aₙ = a + (n − 1)d; S — Sₙ = n/2 (a + l) |
| 11 | section formula pairing | "Cross the ratio: m₁ meets x₂" | C — Cross-multiply: m₁ with the far point x₂; D — Denominator is the sum m₁ + m₂ |
| 12 | similarity criteria | A-S-S | A — AAA (angles equal); S — SSS (sides proportional); S — SAS (one equal angle, including sides proportional) |
| 13 | BPT | "Parallel parts, proportional pairs" | P — Parallel line to a side; P — Parts of the two sides; P — Proportional: AD/DB = AE/EC |
| 14 | tangents from a point | "In-0, On-1, Out-2" | I — Inside: 0 tangents; O — On the circle: 1 tangent; O — Outside: 2 tangents |
| 15 | properties of tangent pairs | E-S-B | E — Equal lengths (PA = PB); S — Supplementary angles (∠P + ∠O = 180°); B — Bisector: OP bisects ∠APB |
| 16 | the three basic ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 17 | sine values | "√0, √1, √2, √3, √4 over 2" | 0° — √0/2 = 0; 30° — √1/2 = 1/2; 45° — √2/2 = 1/√2; 60° — √3/2; 90° — √4/2 = 1 |
| 18 | Pythagorean identities | "S²C, T²Sec, C²Cosec" | S²C — sin² + cos² = 1; T²Sec — 1 + tan² = sec²; C²Cosec — 1 + cot² = cosec² |
| 19 | which angle is which | "Elevation Eye-up, Depression Down-dip" | E — Elevation: eye looks up from the horizontal; D — Depression: eye looks down from the horizontal |
| 20 | sector vs segment | "Sector = slice of pizza; Segment = sliced-off cap" | S — Sector: two radii and arc, area (θ/360)πr²; S — Segment: chord and arc, sector minus triangle |
| 21 | solid formulas | "Cylinder 2πrh; cone πrl; sphere 4πr²; hemisphere half is 2πr²" | C — Cylinder CSA = 2πrh; C — Cone CSA = πrl; S — Sphere = 4πr²; H — Hemisphere CSA = half of the sphere = 2πr² |
| 22 | frustum formulas | "Pi-h-by-3, squares and a cross" | V — Volume: πh/3 × (r₁² + r₂² + r₁r₂); C — CSA: π(r₁ + r₂)l; L — l = √(h² + (r₁ − r₂)²) |
| 23 | three averages of grouped data | "Mean = Mid-points; Median = cumulative Middle; Mode = Maximum frequency" | M — Mean uses class Marks (mid-points); M — Median uses the Middle of cumulative frequency (n/2); M — Mode uses the Maximum frequency (modal class) |
| 24 | probability of an event | "P = F over T" | P — Probability; F — Favourable outcomes; T — Total outcomes |

---

## Sources

- NCERT, Mathematics, Class 10 (rationalised edition), Chapters 1-15
- Parent syllabus: `01-School/Class-10/State/LA-Ladakh/LA_Class-10.md`
- CBSE Academic, Secondary Curriculum 2026-27 — https://cbseacademic.nic.in/
- NCERT textbooks (Class 10) — https://ncert.nic.in/textbook.php
