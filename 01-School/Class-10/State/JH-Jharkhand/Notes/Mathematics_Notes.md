---
notes_for: school|JAC|Class-10
board: JAC (Jharkhand Academic Council)
level: Class 10 (Secondary / Matric)
subject: Mathematics
textbook: JCERT Ganit, Class 10 (NCERT-pattern)
session: 2026-27
units_covered: 7
mnemonic_count: 40
last_written: 2026-10-08
---

# JAC Class 10 (Matric) — Mathematics: Complete Study Notes

*Based on the syllabus in `../JH_Class-10.md` §3.1 · Textbook: **JCERT Ganit, Class 10** (NCERT-pattern)*

## How to use these notes

Every unit and sub-topic in §3.1 is a heading, in syllabus order. Each has Definition, Key facts, Rules, Worked example, Common errors and a mnemonic where something must be memorised. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — The syllabus is the NCERT-pattern structure used by JCERT; the JAC unit-wise marks table (only Algebra at about 20 marks is corroborated) and the exact JAC treatment of "area of a triangle" and constructions are not confirmed. The JAC session syllabus governs where it differs.


---

## Unit I — Number Systems (Real Numbers)

### 1.1 Euclid's division lemma

**Definition.** **Euclid's division lemma**: for any two positive integers a and b there exist unique whole numbers q and r such that a = bq + r, 0 ≤ r < b.

**Key facts**
1. a is the dividend, b the divisor, q the quotient, r the remainder.
2. Repeated use (Euclid's division algorithm) gives HCF(a, b): HCF(a, b) = HCF(b, r).
3. The algorithm stops when the remainder is 0; the last non-zero divisor is the HCF.
4. Any positive integer is of the form 2q or 2q + 1; of the form 3q, 3q+1, 3q+2, etc.

**Rules.** a = bq + r with 0 ≤ r < b (b > 0, a ≥ b for the algorithm).

**Worked example.** HCF of 455 and 42.
455 = 42 × 10 + 35; 42 = 35 × 1 + 7; 35 = 7 × 5 + 0. Last divisor 7, so HCF = 7.

**Common errors**
- Dividing the smaller by the larger first.
- Taking the last remainder (0) as the HCF instead of the last non-zero divisor.
- Letting r equal or exceed b.

> **🧠 Mnemonic — Euclid's lemma form**
> **"DQR — Dividend = Divisor × Quotient + Remainder"**
> D — Dividend (a)
> Q — Divisor × Quotient (bq)
> R — plus Remainder (r), always smaller than the divisor
> *Why it sticks:* it is just the school division check turned into a formula.

### 1.2 Fundamental theorem of arithmetic

**Definition.** Every composite number can be expressed as a product of primes, and this factorisation is **unique** apart from the order of factors.

**Key facts**
1. HCF = product of the **smallest** power of each **common** prime; LCM = product of the **greatest** power of **every** prime present.
2. For two positive integers: HCF × LCM = a × b (not valid for three numbers).
3. 1 is neither prime nor composite.
4. A number ends in digit 0 only if both 2 and 5 divide it; 6ⁿ never ends in 0.

**Rules.** HCF(a, b) × LCM(a, b) = a × b.

**Worked example.** HCF and LCM of 12 and 18.
12 = 2² × 3; 18 = 2 × 3². HCF = 2 × 3 = 6; LCM = 2² × 3² = 36. Check 6 × 36 = 216 = 12 × 18.

**Common errors**
- Using the largest power for HCF.
- Dropping non-common primes when finding LCM.
- Applying HCF × LCM = product to three numbers.

> **🧠 Mnemonic — HCF vs LCM from prime powers**
> **"HCF = Common-Smallest; LCM = All-Greatest"**
> H — HCF takes only common primes
> C — with the smallest power
> L — LCM takes all primes
> M — with the greatest power
> *Why it sticks:* HCF is small and picky; LCM is large and greedy.

### 1.3 Irrationality proofs

**Definition.** An **irrational number** cannot be written as p/q with integers p, q, q ≠ 0.

**Key facts**
1. Theorem: if a prime p divides a², then p divides a.
2. Proof is by **contradiction**: assume √p = a/b in lowest terms and show p divides both.
3. √2, √3, √5 and √p for every prime p are irrational.
4. Non-zero rational + irrational, and non-zero rational × irrational, are irrational.

**Worked example.** Prove √3 is irrational.
Suppose √3 = a/b, a and b coprime, b ≠ 0. Then 3b² = a², so 3 | a², hence 3 | a. Let a = 3c: 3b² = 9c², b² = 3c², so 3 | b. Now 3 divides both a and b, contradicting coprimality. So √3 is irrational.

**Common errors**
- Not stating "a and b are coprime" at the start.
- Stopping at "3 divides a²" without invoking the theorem.
- Calling √4 or √9 irrational.

> **🧠 Mnemonic — Steps of an irrationality proof**
> **"APSC — Assume, Square, Show, Contradict"**
> A — Assume √p = a/b in lowest terms
> S — Square: pb² = a²
> S — Show p divides a, then p divides b
> C — Contradiction: common factor p
> *Why it sticks:* four verbs, always in the same order.

### 1.4 Decimal expansions

**Definition.** A rational number has a decimal expansion that is either **terminating** or **non-terminating repeating**; an irrational number has a **non-terminating non-repeating** expansion.

**Key facts**
1. For p/q in lowest terms, the decimal terminates iff q = 2ᵐ × 5ⁿ (m, n ≥ 0).
2. If q has any prime factor other than 2 or 5, the expansion is non-terminating repeating.
3. Number of decimal places for terminating p/q = max(m, n).

**Rules.** Reduce p/q to lowest terms first, then factorise q.

**Worked example.** Does 13/3125 terminate? 3125 = 5⁵, so yes; it has 5 decimal places: 13/3125 = 0.00416.
Does 17/6 terminate? 6 = 2 × 3 contains 3, so no.

**Common errors**
- Not reducing the fraction first (e.g. 21/14 has q = 14 but equals 3/2, which terminates).
- Thinking non-terminating means irrational; repeating decimals are rational.

> **🧠 Mnemonic — When does p/q terminate?**
> **"Only 2 and 5 survive" (दो और पाँच)**
> 2 — denominator may contain 2
> 5 — and 5
> Other — any other prime makes it repeat
> *Why it sticks:* 2 × 5 = 10, the base of our decimal system.


---

## Unit II — Algebra

### 2.1 Zeroes and coefficients (Polynomials)

**Definition.** A **zero** of a polynomial p(x) is a value k such that p(k) = 0. Geometrically, zeroes are the x-coordinates where the graph meets the x-axis. A polynomial of degree n has at most n zeroes.

**Key facts**
1. Linear ax + b: zero = −b/a.
2. Quadratic ax² + bx + c with zeroes α, β: **α + β = −b/a; αβ = c/a**.
3. Cubic ax³ + bx² + cx + d: α+β+γ = −b/a; αβ+βγ+γα = c/a; αβγ = −d/a.
4. Quadratic with given sum S and product P: x² − Sx + P.

**Worked example.** Find a quadratic whose zeroes sum to −3 and product to 2.
x² − (−3)x + 2 = x² + 3x + 2 = (x+1)(x+2), zeroes −1, −2.

**Common errors**
- Sign error: sum is −b/a, not b/a.
- Forgetting the cubic product is −d/a.

> **🧠 Mnemonic — Sum and product of zeroes**
> **"Minus-B over A; C over A"**
> S — Sum = −b/a
> P — Product = c/a
> *Why it sticks:* the sum has a minus (b is "in the middle" and loses its sign), the product has none.

### 2.2 Division algorithm for polynomials

**Definition.** For polynomials p(x) and g(x) with g(x) ≠ 0, there exist q(x) and r(x) with **p(x) = g(x) · q(x) + r(x)**, where r(x) = 0 or degree r < degree g.

**Key facts**
1. Divide term by term from the highest degree, as in long division.
2. If r(x) = 0, g(x) is a factor of p(x).
3. Use it to find the remaining zeroes when one or two zeroes are known.
4. Write both polynomials in descending powers, with zero coefficients for missing terms.

**Worked example.** Divide x³ − 3x² + 5x − 3 by x² − 2.
x³ ÷ x² = x; subtract x³ − 2x → −3x² + 7x − 3. −3x² ÷ x² = −3; subtract −3x² + 6 → 7x − 9. Quotient x − 3, remainder 7x − 9.

**Common errors**
- Not inserting 0x for missing terms.
- Sign slips when subtracting the product.
- Stopping while degree of remainder ≥ degree of divisor.

> **🧠 Mnemonic — Long-division cycle**
> **"DMSB — Divide, Multiply, Subtract, Bring down"**
> D — Divide leading terms
> M — Multiply the quotient term by the divisor
> S — Subtract
> B — Bring down the next term
> *Why it sticks:* identical to numerical long division.

### 2.3 Graphical and algebraic solution — substitution, elimination, cross-multiplication

**Definition.** A **pair of linear equations** a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 is solved by finding (x, y) satisfying both.

**Key facts**
1. Graphical: two lines; the solution is the intersection point.
2. **Substitution**: express one variable in terms of the other, substitute.
3. **Elimination**: equalise coefficients of one variable, add or subtract.
4. **Cross-multiplication**: x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁).

**Worked example.** Solve 2x + 3y = 11 and 2x − 4y = −24.
Subtract: 7y = 35, y = 5. Then 2x + 15 = 11, x = −2. Check: 2(−2) − 4(5) = −24. ✓.

**Common errors**
- Subtracting only one term of an equation.
- Wrong signs in cross-multiplication denominators (c must be on the same side as the equation = 0).
- Not verifying in both equations.

> **🧠 Mnemonic — Cross-multiplication pattern**
> **"Skip the unknown, cross, and subtract"**
> S — write coefficients in rows b, c, a, b
> C — cross-multiply downward then upward
> S — subtract (downward product − upward product)
> *Why it sticks:* the x-term skips a, the y-term skips b — each unknown is the one "missing" from its own numerator.

### 2.4 Consistency of pairs of linear equations

**Definition.** A pair is **consistent** if it has at least one solution, **inconsistent** if it has none.

**Key facts**
1. a₁/a₂ ≠ b₁/b₂ → intersecting lines → **unique solution** (consistent).
2. a₁/a₂ = b₁/b₂ = c₁/c₂ → coincident lines → **infinitely many solutions** (consistent, dependent).
3. a₁/a₂ = b₁/b₂ ≠ c₁/c₂ → parallel lines → **no solution** (inconsistent).

**Worked example.** For 3x + 2y = 5 and 6x + 4y = 10: ratios 3/6 = 2/4 = 5/10 = ½ → coincident, infinitely many solutions.

**Common errors**
- Comparing a₁/b₁ instead of a₁/a₂.
- Confusing "inconsistent" (no solution) with "dependent" (infinite).

> **🧠 Mnemonic — Three cases of consistency**
> **"Different, Same, Almost-same: 1, ∞, 0"**
> D — Different ratios a/a ≠ b/b → 1 solution
> S — All three ratios Same → ∞ solutions
> A — First two same, c differs ("Almost same") → 0 solutions
> *Why it sticks:* the more alike the lines, the more solutions — until parallel gives none.

### 2.5 Standard form of a quadratic equation

**Definition.** A **quadratic equation** in x is an equation that can be written in the **standard form** ax² + bx + c = 0, where a, b, c are real numbers and **a ≠ 0**.

**Key facts**
1. a is the coefficient of x², b of x, c the constant term.
2. A quadratic equation has at most two roots (zeroes of the quadratic polynomial).
3. Equations such as (x + 1)² = 2(x − 3) must be expanded and collected to standard form before the type is decided: x² + 2x + 1 = 2x − 6 gives x² + 7 = 0, which is quadratic (b = 0).
4. x(x + 1) + 8 = (x + 2)(x − 2) simplifies to x + 12 = 0, which is linear, not quadratic, because the x² terms cancel.

**Rules.** Test: after simplification the highest power of x is exactly 2 (a ≠ 0).

**Worked example.** Is (x − 2)² + 1 = 2x − 3 quadratic? Expand: x² − 4x + 4 + 1 = 2x − 3, so x² − 6x + 8 = 0. Here a = 1, b = −6, c = 8. Yes, quadratic.

**Common errors**
- Declaring an equation quadratic because it has an x² before simplifying.
- Forgetting that a = 0 destroys the quadratic.

> **🧠 Mnemonic — Standard form**
> **"A B C — x-square, x, alone"**
> A — coefficient of x-square (never zero)
> B — coefficient of x
> C — constant, the term standing alone
> *Why it sticks:* the letters run in the same order as the terms ax² + bx + c.

### 2.6 Solution by factorisation and the quadratic formula

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. Its **roots** are the values of x satisfying it.

**Key facts**
1. Factorisation (splitting the middle term): find two numbers with sum b and product ac.
2. **Quadratic formula**: x = [−b ± √(b² − 4ac)] / 2a.
3. Completing the square: x² + (b/a)x + c/a = 0 → (x + b/2a)² = (b² − 4ac)/4a².
4. Two roots at most.

**Worked example.** Solve 2x² − 7x + 3 = 0.
ac = 6; numbers with sum −7, product 6: −6, −1. 2x² − 6x − x + 3 = 2x(x−3) − 1(x−3) = (2x−1)(x−3). Roots x = ½, 3.

**Common errors**
- Forgetting the ± in the formula.
- Wrong sign for −b when b is negative.
- Dividing by 2 instead of 2a.

> **🧠 Mnemonic — Quadratic formula (song)**
> **"x equals minus b, plus or minus the square root of b-squared minus four a c, all over two a"**
> x — the answer
> −b ± — minus b, plus or minus
> √(b²−4ac) — root of the discriminant
> /2a — all over twice a
> *Why it sticks:* sung to the tune of "Pop Goes the Weasel" in classrooms worldwide.

### 2.7 Nature of roots

**Definition.** The **discriminant** is D = b² − 4ac; it decides the nature of the roots of ax² + bx + c = 0.

**Key facts**
1. D > 0 → two distinct real roots.
2. D = 0 → two equal real roots, x = −b/2a.
3. D < 0 → no real roots.
4. For rational a, b, c: if D is a perfect square the roots are rational.

**Worked example.** Find k so that kx² − 6x + 1 = 0 has equal roots. D = 36 − 4k = 0 → k = 9.

**Common errors**
- Putting D < 0 for "equal roots".
- Taking D = b² − 4ac with c's sign wrong when c is negative.

> **🧠 Mnemonic — Discriminant cases**
> **"Positive: Two; Zero: One; Negative: None"**
> P — D > 0: two distinct real roots
> Z — D = 0: one repeated root
> N — D < 0: none real
> *Why it sticks:* 2-1-0 roots as D drops.

### 2.8 Word problems on quadratic equations

**Definition.** A **word problem on quadratic equations** is a situation (numbers, ages, areas, speed–time, work) that is translated into ax² + bx + c = 0 and solved; roots that do not suit the context are rejected.

**Key facts**
1. Steps: choose a variable, form the equation from the given condition, simplify to standard form, solve, check against the context.
2. Lengths, ages, speeds, number of items cannot be negative; counts must be whole numbers.
3. Typical models: product of two consecutive integers; sum of a number and its reciprocal; area = length × breadth; time = distance ÷ speed; Pythagoras in right triangles.
4. A repeated or irrational root is acceptable only if the context allows it.

**Rules.** Time = distance/speed. For a stream: speed downstream = u + v, upstream = u − v (u = boat speed in still water, v = stream speed).

**Worked example.** The product of two consecutive positive integers is 306. Find them.
Let the integers be x and x + 1. x(x + 1) = 306, so x² + x − 306 = 0, i.e. (x + 18)(x − 17) = 0. x = 17 or −18. Reject −18 (not positive). The integers are 17 and 18.

**Common errors**
- Keeping a negative length or age as an answer.
- Forming the equation wrongly in speed–time problems (using speed × time = distance consistently avoids this).
- Not verifying with the original wording.

> **🧠 Mnemonic — Steps for a word problem**
> **"LET-FORM-SOLVE-CHECK"**
> LET — let the unknown be x
> FORM — form the equation from the condition
> SOLVE — factorise or use the formula
> CHECK — reject roots that do not fit the story
> *Why it sticks:* four verbs in the order you actually act.

### 2.9 nth term and sum of n terms of an AP

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term is obtained by adding a fixed number d (common difference) to the previous.

**Key facts**
1. aₙ = a + (n − 1)d.
2. Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), where l is the last term.
3. aₙ = Sₙ − Sₙ₋₁.
4. Three terms in AP: a − d, a, a + d. Middle term b satisfies 2b = a + c.

**Worked example.** Sum of the first 20 terms of 3, 7, 11, …
a = 3, d = 4, n = 20: S = 10 [6 + 19×4] = 10 × 82 = 820.

**Common errors**
- Using n instead of (n − 1) in aₙ.
- Forgetting the ½ in the sum formula.
- Mixing up a (first term) with aₙ.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d; n-by-two times two-a plus n-minus-one d"**
> aₙ — a + (n−1)d
> Sₙ — (n/2)[2a + (n−1)d]
> *Why it sticks:* the sum formula is the nth-term formula's pattern repeated inside the bracket.

### 2.10 Applications of arithmetic progressions

**Definition.** Applications of an **AP** are real situations in which quantities rise or fall by a constant amount (savings, rows of seats, instalments, prizes, stacks) and are modelled with aₙ = a + (n − 1)d and Sₙ = n/2 [2a + (n − 1)d].

**Key facts**
1. Identify a (first term), d (common difference) and n (number of terms) from the story.
2. Constant additional saving, a fixed rise in salary or a constant reduction in instalments give an AP.
3. If d is negative the terms decrease (e.g. falling instalments).
4. Sₙ = n/2 (a + l) when the last term l is known.

**Rules.** aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d]; n must be a positive integer.

**Worked example.** A person saves Rs 100 in month 1 and increases savings by Rs 20 every month. Savings in 12 months?
a = 100, d = 20, n = 12. S₁₂ = 12/2 [200 + 11 × 20] = 6 × 420 = Rs 2520.

**Common errors**
- Using n instead of (n − 1) with d in the nth term.
- Accepting a fractional or negative n.
- Mistaking an AP for a GP when the change is a percentage (multiplicative).

> **🧠 Mnemonic — Identify before applying**
> **"a, d, n — Add, Difference, Number"**
> a — first term ("Add" start)
> d — common Difference (constant step)
> n — Number of terms
> *Why it sticks:* every AP story hides these three; read them off first.


---

## Unit III — Coordinate Geometry

### 3.1 Distance formula

**Definition.** The distance between P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ.

**Key facts**
1. PQ = √[(x₂ − x₁)² + (y₂ − y₁)²].
2. Distance of P(x, y) from the origin = √(x² + y²).
3. Collinearity: three points A, B, C are collinear if AB + BC = AC.
4. Quadrilateral tests: square (4 equal sides + equal diagonals), rhombus (4 equal sides), rectangle (opposite sides equal + equal diagonals), parallelogram (opposite sides equal).

**Worked example.** Distance between (2, 3) and (4, 1): √[(4−2)² + (1−3)²] = √(4 + 4) = 2√2.

**Common errors**
- Forgetting the square root.
- Subtracting inconsistently (x₂ − x₁ with y₁ − y₂); squares hide the sign but mixing x and y is wrong.
- Using the distance formula as if it were the midpoint.

> **🧠 Mnemonic — Distance formula**
> **"Pythagoras in disguise"**
> Δx — horizontal leg
> Δy — vertical leg
> √ — hypotenuse = √(Δx² + Δy²)
> *Why it sticks:* the points form the hypotenuse of a right triangle on the grid.

### 3.2 Section formula

**Definition.** The point P dividing the segment joining A(x₁, y₁) and B(x₂, y₂) **internally** in the ratio m : n is given by the section formula.

**Key facts**
1. P = ( (mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n) ).
2. Midpoint (m = n): ((x₁ + x₂)/2, (y₁ + y₂)/2).
3. Centroid of a triangle: ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).
4. To find the ratio in which a line (e.g. the x-axis) divides AB, use k : 1 and set the relevant coordinate to 0.

**Worked example.** Point dividing (4, −3) and (8, 5) in 3 : 1.
x = (3×8 + 1×4)/4 = 7; y = (3×5 + 1×(−3))/4 = 3. P = (7, 3).

**Common errors**
- Swapping m and n (m multiplies the **second** point's coordinates).
- Dividing by m or n instead of m + n.

> **🧠 Mnemonic — Which ratio term goes with which point**
> **"Cross-multiply: m goes to the far end"**
> m — multiplies x₂, y₂ (the far point B)
> n — multiplies x₁, y₁ (the near point A)
> ÷ — divide by m + n
> *Why it sticks:* the point nearer to A is influenced more by A, so A gets the smaller weight n when m is small.

### 3.3 Area of a triangle

**Definition.** The area of the triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) found directly from coordinates.

**Key facts**
1. Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.
2. Area = 0 ⇔ the three points are collinear.
3. Area of a quadrilateral = split by a diagonal into two triangles.

> ⚠️ Unverified — NCERT removed this topic from the Class 10 syllabus in the 2023-24 rationalisation; the JAC syllabus lists it, so it is covered; confirm current status against the JAC session syllabus. Learn it as an extra tool, especially for collinearity.

**Worked example.** Vertices (1, −1), (−4, 6), (−3, −5): ½ |1(6+5) + (−4)(−5+1) + (−3)(−1−6)| = ½ |11 + 16 + 21| = 24 sq units.

**Common errors**
- Dropping the modulus (area cannot be negative).
- Forgetting the ½.

> **🧠 Mnemonic — Area formula order**
> **"x1 (y2 − y3), then rotate"**
> 1 — x₁ times (y₂ − y₃)
> 2 — x₂ times (y₃ − y₁)
> 3 — x₃ times (y₁ − y₂)
> *Why it sticks:* the subscripts rotate cyclically 1-2-3, 2-3-1, 3-1-2.


---

## Unit IV — Geometry

### 4.1 Similarity criteria

**Definition.** Two triangles are **similar** if their corresponding angles are equal and corresponding sides are proportional.

**Key facts**
1. **AAA** (equivalently AA): two angles equal suffices.
2. **SSS**: three pairs of sides in the same ratio.
3. **SAS**: one angle equal and the sides including it in proportion.
4. Similar ≠ congruent: similar figures have the same shape, not necessarily the same size.

**Worked example.** In ΔABC and ΔPQR, AB/PQ = AC/PR = 2/3 and ∠A = ∠P ⇒ ΔABC ~ ΔPQR by SAS. So BC/QR = 2/3 too.

**Common errors**
- Matching sides in the wrong order; the similarity statement ΔABC ~ ΔPQR fixes A↔P, B↔Q, C↔R.
- Using SAS with the angle **not** between the proportional sides.

> **🧠 Mnemonic — Similarity tests**
> **"AAA, SSS, SAS — a SAS-y similarity"**
> A — Angle-Angle(-Angle)
> S — Side-Side-Side (ratios)
> SAS — Side-Angle-Side (angle included, sides proportional)
> *Why it sticks:* same letters as congruence, but sides are ratios and RHS/ASA are not needed.

### 4.2 Basic proportionality theorem

**Definition.** **BPT (Thales)**: if a line is drawn parallel to one side of a triangle intersecting the other two sides, it divides those sides in the same ratio.

**Key facts**
1. In ΔABC with DE ∥ BC (D on AB, E on AC): AD/DB = AE/EC.
2. Converse: if a line divides two sides in the same ratio, it is parallel to the third side.
3. Corollary: AD/AB = AE/AC.
4. Used to prove the angle bisector theorem: AD/DC = AB/BC.

**Worked example.** DE ∥ BC, AD = 3, DB = 5, AE = 4.5; find EC. AD/DB = AE/EC ⇒ 3/5 = 4.5/EC ⇒ EC = 7.5.

**Common errors**
- Writing AD/AB = AE/EC (mixing part and whole).
- Applying BPT when the line is not parallel.

> **🧠 Mnemonic — BPT ratio**
> **"Top over bottom, top over bottom"**
> AD/DB — top part over bottom part on one side
> AE/EC — top part over bottom part on the other
> *Why it sticks:* same orientation on both sides, as in a ladder cut by a parallel rung.

### 4.3 Areas of similar triangles

**Definition.** The ratio of the areas of two similar triangles equals the **square of the ratio of their corresponding sides**.

**Key facts**
1. ar(ΔABC)/ar(ΔPQR) = (AB/PQ)² = (BC/QR)² = (CA/RP)².
2. Also equals the square of ratio of corresponding altitudes, medians, or angle bisectors.
3. Perimeters are in the ratio of the sides (not squared).

**Worked example.** Sides in ratio 3 : 5, area of smaller = 18 cm². Area of larger = 18 × 25/9 = 50 cm².

**Common errors**
- Using the side ratio directly for areas.
- Squaring the ratio of perimeters.

> **🧠 Mnemonic — Ratios of similar figures**
> **"Area is squared, perimeter is plain"**
> L — length ratio k
> P — perimeter ratio k
> A — area ratio k²
> *Why it sticks:* area is two-dimensional, so it picks up a square.

### 4.4 Pythagoras theorem and its converse

**Definition.** In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides. Its converse: if a² + b² = c² for the sides of a triangle, it is right-angled opposite c.

**Key facts**
1. AC² = AB² + BC² for right angle at B.
2. Common triplets: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25).
3. Proof via similarity: the altitude to the hypotenuse creates two triangles similar to the original and to each other.
4. In an equilateral triangle of side a, altitude = (√3/2) a.

**Worked example.** A ladder 13 m long reaches 12 m up a wall; its foot is √(169 − 144) = 5 m from the wall.

**Common errors**
- Applying it to non-right triangles.
- Adding instead of subtracting when finding a leg.

> **🧠 Mnemonic — Pythagorean triplets**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> 3-4-5 — the basic one (9+16=25)
> 5-12-13 — (25+144=169)
> 8-15-17 — (64+225=289)
> 7-24-25 — (49+576=625)
> *Why it sticks:* the hypotenuse always exceeds the middle number by 1 or 2 — spot them in exam figures.

### 4.5 Tangent properties (Circles)

**Definition.** A **tangent** is a line touching a circle at exactly one point (the point of contact).

**Key facts**
1. The tangent at any point is **perpendicular** to the radius through the point of contact.
2. A circle has exactly one tangent at a point, none from an inside point, two from an outside point.
3. A secant meets the circle at two points.
4. The tangent at a point is the limiting case of a secant.

**Worked example.** Tangent PT = 12 cm from P, with OP = 13 cm; radius r = √(13² − 12²) = 5 cm (∠OTP = 90°).

**Common errors**
- Forgetting the 90° angle and failing to use Pythagoras.
- Treating a chord as a tangent.

> **🧠 Mnemonic — Tangent facts**
> **"Touch once, meet at right"**
> T — Touches at one point only
> R — Radius ⟂ tangent (right angle at contact)
> *Why it sticks:* "touch once, right angle".

### 4.6 Number of tangents from an external point

**Definition.** From a point outside a circle exactly **two** tangents can be drawn.

**Key facts**
1. The lengths of the two tangents from an external point are **equal**: PA = PB.
2. The centre lies on the angle bisector of ∠APB.
3. Point on circle: 1 tangent; inside: 0; outside: 2.
4. For two parallel tangents, the contact points are ends of a diameter.

**Worked example.** PA and PB are tangents, ∠APB = 80°. Since PA = PB, ∠PAB = (180 − 80)/2 = 50°.

**Common errors**
- Assuming lengths are equal for tangents from different points.
- Forgetting ∠OAP = 90° when finding angles.

> **🧠 Mnemonic — Tangent counts by position**
> **"Out 2, On 1, In 0"**
> Out — outside the circle: 2 tangents
> On — on the circle: 1 tangent
> In — inside: 0 tangents
> *Why it sticks:* O-O-I rhyme with 2-1-0 descending.

### 4.7 Division of a line segment (Constructions)

**Definition.** Dividing a segment AB internally in the ratio m : n by construction, and constructing a triangle similar to a given triangle with a given scale factor.

**Key facts**
1. Draw ray AX at an acute angle to AB; mark m + n equal arcs A₁, A₂, … on it.
2. Join A_(m+n) to B; draw a line through A_m parallel to A_(m+n)B to meet AB at P. Then AP : PB = m : n (by BPT).
3. For a similar triangle with scale m/n: use n equal divisions on the ray and join the nth point.
4. Justification of every construction uses BPT/similarity.

**Worked example.** Divide AB = 7.6 cm in 5 : 8: mark 13 equal points on AX, join A₁₃ to B, draw parallel through A₅; the intersection P splits AB so AP : PB = 5 : 8.

**Common errors**
- Marking the wrong number of arcs (m + n, not m or n).
- Drawing the parallel from A_n instead of A_m.

> **🧠 Mnemonic — Construction steps**
> **"RAMP — Ray, Arcs, Meet, Parallel"**
> R — draw a Ray at an acute angle
> A — mark m + n equal Arcs
> M — Meet (join) the last point to B
> P — draw the Parallel through the m-th point
> *Why it sticks:* a ramp goes up one step at a time like arcs on the ray.

### 4.8 Constructing similar triangles

**Definition.** To **construct a triangle similar to a given triangle** with a given scale factor m/n, each side of the new triangle is m/n times the corresponding side of the given triangle.

**Key facts**
1. Scale factor < 1 gives a smaller triangle; > 1 gives a larger one.
2. Method (scale factor m/n, say 3/4): draw the base BC; draw a ray BX making an acute angle with BC; mark the larger of m, n (here 4) equal points B₁ … B₄ on BX; join B₄C; draw B₃C′ parallel to B₄C (m = 3) meeting BC at C′; draw C′A′ parallel to CA.
3. For scale factor > 1 (say 5/3), mark 5 points, join B₃ to C, and draw B₅C′ parallel to B₃C.
4. The proof uses the basic proportionality theorem and AAA similarity.

**Rules.** BC′/BC = m/n; all corresponding sides are in the ratio m/n and corresponding angles are equal.

**Worked example.** Construct a triangle with sides 4, 5, 6 cm and then one similar with scale factor 2/3: take 3 equal divisions on BX, join B₃ to C, draw B₂C′ ∥ B₃C, then C′A′ ∥ CA; the new triangle has sides 8/3, 10/3 and 4 cm.

**Common errors**
- Marking only m points instead of the larger of m and n.
- Joining the wrong point to C: for a factor less than 1 join the n-th (last) point; for a factor greater than 1 join the n-th point (the smaller index) and draw the parallel from the m-th point.

> **🧠 Mnemonic — Which point to join**
> **"Join n, draw from m"**
> n — the n-th (denominator) point is joined to C
> m — the m-th (numerator) point is where the parallel to that line starts
> *Why it sticks:* the numerator point m slides the line parallel to the one joined through n.

### 4.9 Constructing tangents to a circle

**Definition.** A **tangent to a circle** from an external point P is constructed using the fact that the radius to the point of contact is perpendicular to the tangent.

**Key facts**
1. Steps: join P to centre O; bisect OP at M; with M as centre and MO as radius draw a circle cutting the given circle at A and B; join PA and PB — these are the two tangents.
2. Proof: angle OAP lies in a semicircle, so it is 90 degrees; hence PA is perpendicular to the radius OA and is a tangent.
3. PA = PB (equal tangents from an external point).
4. For a tangent at a point on the circle: join the point to the centre, draw the perpendicular at that point.

**Rules.** Angle in a semicircle = 90 degrees; tangent perpendicular to radius at the point of contact.

**Worked example.** Circle of radius 3 cm, P at 7 cm from O. Tangent length = sqrt(7² − 3²) = sqrt(40) = 6.32 cm, which a correct construction should reproduce within measurement error.

**Common errors**
- Not bisecting OP accurately.
- Drawing the second circle with radius OP instead of MO.

> **🧠 Mnemonic — Tangent construction**
> **"JBDJ — Join, Bisect, Draw, Join"**
> J — Join P to O
> B — Bisect OP at M
> D — Draw circle with centre M, radius MO
> J — Join P to the two intersection points
> *Why it sticks:* four verbs, same order as the steps.


---

## Unit V — Trigonometry

### 5.1 Trigonometric ratios of acute angles

**Definition.** In a right triangle, for an acute angle θ: sin θ = opposite/hypotenuse; cos θ = adjacent/hypotenuse; tan θ = opposite/adjacent; cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.

**Key facts**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Ratios depend only on the angle, not on the triangle's size.
3. sin and cos never exceed 1; sec and cosec are never less than 1.
4. Complementary angles: sin(90° − θ) = cos θ; tan(90° − θ) = cot θ; sec(90° − θ) = cosec θ.

**Worked example.** If tan A = 3/4: hypotenuse = 5, so sin A = 3/5, cos A = 4/5.

**Common errors**
- Using sides of the wrong angle's perspective (opposite/adjacent swap).
- Writing sin θ = adjacent/hypotenuse.

> **🧠 Mnemonic — SOH-CAH-TOA**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a rhythmic chant used worldwide.

### 5.2 Values for 0°, 30°, 45°, 60°, 90°

**Definition.** Standard values of trigonometric ratios at these angles.

**Key facts**
| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

cosec, sec, cot are the reciprocals (cosec 0°, sec 90°, tan 90° and cot 0° are undefined).

**Worked example.** Evaluate sin 30° cos 60° + sin 60° cos 30° = ½·½ + (√3/2)(√3/2) = ¼ + ¾ = 1.

**Common errors**
- Writing tan 90° = ∞ as a number; it is "not defined".
- Swapping the sin and cos rows.

> **🧠 Mnemonic — sin values 0° to 90°**
> **√0/2, √1/2, √2/2, √3/2, √4/2**
> 0° — √0/2 = 0
> 30° — √1/2 = 1/2
> 45° — √2/2 = 1/√2
> 60° — √3/2
> 90° — √4/2 = 1
> *Why it sticks:* numerators 0,1,2,3,4 under a root; cos is the same list reversed.

### 5.3 Trigonometric identities

**Definition.** An **identity** is an equation true for every value of the angle for which both sides are defined.

**Key facts**
1. sin²θ + cos²θ = 1.
2. 1 + tan²θ = sec²θ.
3. 1 + cot²θ = cosec²θ.
4. Proof tips: convert everything to sin and cos; start from the more complicated side.

**Worked example.** Prove (1 + tan²θ)(1 − sin θ)(1 + sin θ) = 1.
LHS = sec²θ (1 − sin²θ) = sec²θ cos²θ = 1. ✓

**Common errors**
- Writing sin²θ as sin(θ²).
- Cancelling terms across a sum instead of factors.
- Moving terms across the equals sign while proving (assumes what is to be proved).

> **🧠 Mnemonic — The three identities**
> **"One-One-One: 1 = sin²+cos²; sec² = 1+tan²; cosec² = 1+cot²"**
> 1 — sin² + cos² = 1 (the base)
> 2 — 1 + tan² = sec² (divide base by cos²)
> 3 — 1 + cot² = cosec² (divide base by sin²)
> *Why it sticks:* learn one, derive the others by dividing.

### 5.4 Trigonometric ratios of complementary angles

**Definition.** Two angles are **complementary** if they add to 90 degrees. The ratio of an angle equals the co-ratio of its complement.

**Key facts**
1. sin(90° − A) = cos A; cos(90° − A) = sin A.
2. tan(90° − A) = cot A; cot(90° − A) = tan A.
3. sec(90° − A) = cosec A; cosec(90° − A) = sec A.
4. Valid for all acute angles A (0° ≤ A ≤ 90° where defined).
5. Used to simplify expressions such as sin 65° / cos 25° = 1.

**Rules.** Each ratio becomes its "co-" partner of the complement: sin–cos, tan–cot, sec–cosec.

**Worked example.** Evaluate tan 26° tan 64°.
tan 64° = tan(90° − 26°) = cot 26°. So tan 26° × cot 26° = 1.

**Common errors**
- Writing sin(90° − A) = sin A.
- Applying the rule to non-complementary angles (e.g. 40° and 60°).

> **🧠 Mnemonic — Co-function pairs**
> **"Sine–Cosine, Tan–Cot, Sec–Cosec swap at 90"**
> S — sin ↔ cos
> T — tan ↔ cot
> S — sec ↔ cosec
> *Why it sticks:* the "co" in cosine, cotangent, cosecant literally means "of the complement".

### 5.5 Heights and distances

**Definition.** The **angle of elevation** is the angle above the horizontal when looking up at an object; the **angle of depression** is the angle below the horizontal when looking down.

**Key facts**
1. Line of sight forms the hypotenuse; draw a right triangle.
2. Angle of elevation from the object to the observer's eye = angle of depression from the observer (alternate angles).
3. Use tan for height/base problems: tan θ = height/horizontal distance.
4. Take √3 = 1.732, √2 = 1.414 unless told otherwise.

**Worked example.** From a point 20 m from a tower's foot, the elevation of its top is 60°: height = 20 tan 60° = 20√3 ≈ 34.64 m.

**Common errors**
- Measuring the angle from the vertical.
- Confusing elevation and depression angles.
- Forgetting to add the observer's height.

> **🧠 Mnemonic — Elevation vs depression**
> **"Elevator up, Depression down"**
> E — Elevation: looking up from horizontal
> D — Depression: looking down from horizontal
> *Why it sticks:* an elevator goes up; depression is a low mood.

### 5.6 Angles of elevation and depression

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object above the observer's eye level. The **angle of depression** is the angle between the horizontal and the line of sight to an object below the observer's eye level.

**Key facts**
1. Both are measured from the horizontal, never from the vertical.
2. Angle of elevation from the ground to the top of a tower equals the angle of depression from the top to the observer (alternate angles between parallel horizontals).
3. Use tan θ = height / base for most problems; sin θ when the line of sight (hypotenuse) is involved.
4. Add the observer's height when the instrument is above the ground.

**Rules.** tan θ = opposite/adjacent; draw a labelled right-angled triangle first.

**Worked example.** From a point 30 m from a tower's base, the angle of elevation of its top is 45°. Height = 30 tan 45° = 30 m.

**Common errors**
- Measuring depression from the vertical.
- Forgetting that elevation at the bottom equals depression at the top.

> **🧠 Mnemonic — Elevation vs depression**
> **"Up = Elevation, Down = Depression; horizontal is home"**
> Up — object above eye: elevation
> Down — object below eye: depression
> Home — both measured from the horizontal
> *Why it sticks:* a lift goes up (elevator) while you press down (depress).


---

## Unit VI — Mensuration

### 6.1 Area of sector and segment

**Definition.** A **sector** is the region enclosed by two radii and an arc; a **segment** is the region between a chord and its arc.

**Key facts**
1. Area of sector = (θ/360°) × πr²; arc length = (θ/360°) × 2πr.
2. Area of segment = area of sector − area of triangle OAB = (θ/360)πr² − ½ r² sin θ.
3. For θ = 60°, triangle is equilateral: area = (√3/4) r².
4. Minor and major sectors/segments add to the whole circle.

**Worked example.** Sector of r = 21 cm, θ = 60°, π = 22/7: ⅙ × 22/7 × 441 = 231 cm².

**Common errors**
- Mixing up the sector fraction (θ/360) with the arc fraction when the question asks for area.
- Finding the sector instead of the segment.

> **🧠 Mnemonic — Sector and arc**
> **"Theta over 360 times pi r squared (area), two pi r (arc)"**
> A — area uses πr²
> L — length uses 2πr
> *Why it sticks:* same fraction θ/360, applied to area or circumference.

### 6.2 Combinations of plane figures

**Definition.** Area of a shape made by adding or subtracting basic figures (circles, squares, sectors, triangles).

**Key facts**
1. Area of rectangle = l × b; square = a²; triangle = ½bh; circle = πr²; semicircle = ½πr².
2. Shaded area = area of whole − area of removed part, or sum of parts.
3. Use π = 22/7 when radius is a multiple of 7; otherwise 3.14.
4. Ring (annulus) area = π(R² − r²).

**Worked example.** A square of side 14 cm with a circle of diameter 14 cm inscribed: shaded = 196 − 22/7 × 49 = 196 − 154 = 42 cm².

**Common errors**
- Using diameter as radius.
- Subtracting the wrong region.

> **🧠 Mnemonic — Plane area formulas**
> **"Pie are squared; half base height"**
> π r² — circle
> ½ b h — triangle
> l b — rectangle
> *Why it sticks:* the joke "pie are squared" locks πr².

### 6.3 Surface area and volume of combinations of solids

**Definition.** Total surface area (TSA) and volume of a solid formed by joining or hollowing out cone, cylinder, sphere and hemisphere.

**Key facts**
1. Cylinder: CSA = 2πrh; TSA = 2πr(r+h); V = πr²h.
2. Cone: l = √(r²+h²); CSA = πrl; TSA = πr(l + r); V = ⅓πr²h.
3. Sphere: SA = 4πr²; V = ⁴⁄₃πr³. Hemisphere: CSA = 2πr²; TSA = 3πr²; V = ⅔πr³.
4. When joined, the common faces vanish from TSA; volumes add. Melted-and-recast solids keep the same volume.

**Worked example.** A toy: cone (r = 3.5 cm, h = 15.5 cm) on a hemisphere of the same radius. Volume = ⅔π(3.5)³ + ⅓π(3.5)²(12) = 89.83 + 154 ≈ 243.8 cm³ (the cone height above the hemisphere is 15.5 − 3.5 = 12).

**Common errors**
- Counting the joined face area twice.
- Using total height as the cone height.
- Using slant height in volume formulas.

> **🧠 Mnemonic — Volume formulas**
> **"Cyl π r² h; Cone one-third of it; Sphere four-thirds π r cubed"**
> Cylinder — πr²h
> Cone — ⅓πr²h
> Sphere — ⁴⁄₃πr³
> Hemisphere — ⅔πr³
> *Why it sticks:* cone is one-third of its cylinder; hemisphere is half of the sphere.

### 6.4 Conversion of solids

**Definition.** **Conversion of solids** means melting or recasting one solid into another; the **volume is conserved** (surface area is not).

**Key facts**
1. Volume of old solid(s) = volume of new solid(s) (no loss assumed).
2. Number of small solids = volume of large solid ÷ volume of one small solid.
3. Formulae: sphere (4/3)πr³; cylinder πr²h; cone (1/3)πr²h; cuboid lbh.
4. A cylindrical pipe or wire of length h is a thin cylinder of volume πr²h.

**Rules.** V(before) = V(after).

**Worked example.** A metallic sphere of radius 4.2 cm is melted and recast into a cylinder of radius 6 cm. Find its height.
(4/3)π(4.2)³ = π(6)² h, so h = (4/3)(74.088)/36 = 2.744 cm.

**Common errors**
- Equating surface areas.
- Using diameter as radius.
- Not converting units before equating volumes.

> **🧠 Mnemonic — Recasting**
> **"Melt = same volume"**
> M — Material stays the same
> V — Volume before equals Volume after
> *Why it sticks:* clay reshaped by hand never changes how much clay you have.


---

## Unit VII — Statistics & Probability

### 7.1 Mean, median and mode of grouped data

**Definition.** For grouped data, the **mean** is the average of class marks weighted by frequency; the **median** is the middle value located through cumulative frequency; the **mode** is the most frequent value, estimated from the modal class.

**Key facts**
1. Direct mean = Σfx / Σf.
2. Assumed mean method: mean = a + Σfd/Σf, with d = x − a. Step deviation: mean = a + h (Σfu/Σf).
3. Median = l + [(n/2 − cf)/f] × h.
4. Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.
5. Empirical relation: Mode = 3 Median − 2 Mean.

**Rules.** l = lower limit of the median/modal class; cf = cumulative frequency before it; f = its frequency; h = class size; f₀, f₂ = frequencies before and after the modal class.

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 4, 10, 6 (n = 20). Median class: n/2 = 10, cf reaching 10 at 10–20: l = 10, cf = 4, f = 10, h = 10: median = 10 + (10−4)/10 × 10 = 16.

**Common errors**
- Using class limits instead of class marks.
- Wrong median class (using n instead of n/2).
- Not making classes continuous first.

> **🧠 Mnemonic — Empirical relation**
> **"Mode = 3 Median − 2 Mean"**
> 3 — three medians
> 2 — less two means
> *Why it sticks:* "3 Median minus 2 Mean — mode in between the tail" — "MMM" in order Mode, Median, Mean.

### 7.2 Cumulative frequency and ogive

**Definition.** The **cumulative frequency** of a class is the sum of frequencies of that class and all earlier classes. An **ogive** is the graph of cumulative frequency.

**Key facts**
1. **Less than** type: plot (upper limit, cf); **more than** type: plot (lower limit, cf).
2. Join points by a smooth curve.
3. The x-coordinate of the intersection of both ogives is the median.
4. Median can also be read at y = n/2 on the less-than ogive.

**Worked example.** For classes 0–10, 10–20, 20–30 with f = 4, 10, 6: less-than cf = 4, 14, 20 at upper limits 10, 20, 30. Plot (10,4), (20,14), (30,20).

**Common errors**
- Plotting against class midpoints.
- Using lower limits for less-than ogive.

> **🧠 Mnemonic — Which limit to plot**
> **"Less-than → Upper; More-than → Lower"**
> L-U — Less-than uses Upper limits
> M-L — More-than uses Lower limits
> *Why it sticks:* "less than" 20 means up to the upper limit 20.

### 7.3 Classical definition of probability

**Definition.** The **probability** of an event E is P(E) = (number of outcomes favourable to E)/(total number of equally likely outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1; sure event = 1; impossible event = 0.
2. P(E) + P(not E) = 1.
3. Sum of the probabilities of all elementary events = 1.
4. Standard sample spaces: coin (2), die (6), two dice (36), pack of cards (52: 26 red, 26 black, 4 suits, 12 face cards).

**Worked example.** P(getting a prime on a die) = {2,3,5}/6 = ½.

**Common errors**
- Expressing probability as greater than 1 or negative.
- Treating 1 is a prime.

> **🧠 Mnemonic — Probability definition**
> **"Favourable over Total"**
> F — Favourable outcomes
> T — Total outcomes (equally likely)
> *Why it sticks:* a fraction that can never exceed 1.

### 7.4 Simple problems on single events

**Definition.** Problems where one random experiment is performed once (one die, one card, one ball, one spin).

**Key facts**
1. List the sample space clearly; verify outcomes are equally likely.
2. "At least one", "not", "or" can be handled by counting or complement.
3. Cards: 4 kings, 4 queens, 4 jacks, 13 per suit, 2 red suits (hearts, diamonds), 2 black (spades, clubs).
4. Dice: P(sum 7 with two dice) = 6/36 = 1/6.

**Worked example.** A bag has 3 red and 5 blue balls. P(red) = 3/8; P(not red) = 5/8.

**Common errors**
- Counting 52 cards with the jokers.
- Not reducing the final fraction.

> **🧠 Mnemonic — Pack of 52 cards**
> **"4 suits × 13 = 52; 12 face cards; 26 red + 26 black"**
> 4 — suits: hearts, diamonds (red); spades, clubs (black)
> 13 — cards per suit (A, 2–10, J, Q, K)
> 12 — face cards (J, Q, K × 4)
> *Why it sticks:* 4 × 13 = 52, and 3 faces × 4 suits = 12.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Euclid's lemma form | "DQR — Dividend = Divisor × Quotient + Remainder" | D — Dividend (a); Q — Divisor × Quotient (bq); R — plus Remainder (r), always smaller than the divisor |
| 2 | HCF vs LCM from prime powers | "HCF = Common-Smallest; LCM = All-Greatest" | H — HCF takes only common primes; C — with the smallest power; L — LCM takes all primes; M — with the greatest power |
| 3 | Steps of an irrationality proof | "APSC — Assume, Square, Show, Contradict" | A — Assume √p = a/b in lowest terms; S — Square: pb² = a²; S — Show p divides a, then p divides b; C — Contradiction: common factor p |
| 4 | When does p/q terminate? | "Only 2 and 5 survive" (दो और पाँच) | 2 — denominator may contain 2; 5 — and 5; Other — any other prime makes it repeat |
| 5 | Sum and product of zeroes | "Minus-B over A; C over A" | S — Sum = −b/a; P — Product = c/a |
| 6 | Long-division cycle | "DMSB — Divide, Multiply, Subtract, Bring down" | D — Divide leading terms; M — Multiply the quotient term by the divisor; S — Subtract; B — Bring down the next term |
| 7 | Cross-multiplication pattern | "Skip the unknown, cross, and subtract" | S — write coefficients in rows b, c, a, b; C — cross-multiply downward then upward; S — subtract (downward product − upward product) |
| 8 | Three cases of consistency | "Different, Same, Almost-same: 1, ∞, 0" | D — Different ratios a/a ≠ b/b → 1 solution; S — All three ratios Same → ∞ solutions; A — First two same, c differs ("Almost same") → 0 solutions |
| 9 | Standard form | "A B C — x-square, x, alone" | A — coefficient of x-square (never zero); B — coefficient of x; C — constant, the term standing alone |
| 10 | Quadratic formula (song) | "x equals minus b, plus or minus the square root of b-squared minus four a c, all over two a" | x — the answer; −b ± — minus b, plus or minus; √(b²−4ac) — root of the discriminant; /2a — all over twice a |
| 11 | Discriminant cases | "Positive: Two; Zero: One; Negative: None" | P — D > 0: two distinct real roots; Z — D = 0: one repeated root; N — D < 0: none real |
| 12 | Steps for a word problem | "LET-FORM-SOLVE-CHECK" | LET — let the unknown be x; FORM — form the equation from the condition; SOLVE — factorise or use the formula; CHECK — reject roots that do not fit the story |
| 13 | AP formulas | "a plus n-minus-one d; n-by-two times two-a plus n-minus-one d" | aₙ — a + (n−1)d; Sₙ — (n/2)[2a + (n−1)d] |
| 14 | Identify before applying | "a, d, n — Add, Difference, Number" | a — first term ("Add" start); d — common Difference (constant step); n — Number of terms |
| 15 | Distance formula | "Pythagoras in disguise" | Δx — horizontal leg; Δy — vertical leg; √ — hypotenuse = √(Δx² + Δy²) |
| 16 | Which ratio term goes with which point | "Cross-multiply: m goes to the far end" | m — multiplies x₂, y₂ (the far point B); n — multiplies x₁, y₁ (the near point A); ÷ — divide by m + n |
| 17 | Area formula order | "x1 (y2 − y3), then rotate" | 1 — x₁ times (y₂ − y₃); 2 — x₂ times (y₃ − y₁); 3 — x₃ times (y₁ − y₂) |
| 18 | Similarity tests | "AAA, SSS, SAS — a SAS-y similarity" | A — Angle-Angle(-Angle); S — Side-Side-Side (ratios); SAS — Side-Angle-Side (angle included, sides proportional) |
| 19 | BPT ratio | "Top over bottom, top over bottom" | AD/DB — top part over bottom part on one side; AE/EC — top part over bottom part on the other |
| 20 | Ratios of similar figures | "Area is squared, perimeter is plain" | L — length ratio k; P — perimeter ratio k; A — area ratio k² |
| 21 | Pythagorean triplets | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | 3-4-5 — the basic one (9+16=25); 5-12-13 — (25+144=169); 8-15-17 — (64+225=289); 7-24-25 — (49+576=625) |
| 22 | Tangent facts | "Touch once, meet at right" | T — Touches at one point only; R — Radius ⟂ tangent (right angle at contact) |
| 23 | Tangent counts by position | "Out 2, On 1, In 0" | Out — outside the circle: 2 tangents; On — on the circle: 1 tangent; In — inside: 0 tangents |
| 24 | Construction steps | "RAMP — Ray, Arcs, Meet, Parallel" | R — draw a Ray at an acute angle; A — mark m + n equal Arcs; M — Meet (join) the last point to B; P — draw the Parallel through the m-th point |
| 25 | Which point to join | "Join n, draw from m" | n — the n-th (denominator) point is joined to C; m — the m-th (numerator) point is where the parallel to that line starts |
| 26 | Tangent construction | "JBDJ — Join, Bisect, Draw, Join" | J — Join P to O; B — Bisect OP at M; D — Draw circle with centre M, radius MO; J — Join P to the two intersection points |
| 27 | SOH-CAH-TOA | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 28 | sin values 0° to 90° | √0/2, √1/2, √2/2, √3/2, √4/2 | 0° — √0/2 = 0; 30° — √1/2 = 1/2; 45° — √2/2 = 1/√2; 60° — √3/2; 90° — √4/2 = 1 |
| 29 | The three identities | "One-One-One: 1 = sin²+cos²; sec² = 1+tan²; cosec² = 1+cot²" | 1 — sin² + cos² = 1 (the base); 2 — 1 + tan² = sec² (divide base by cos²); 3 — 1 + cot² = cosec² (divide base by sin²) |
| 30 | Co-function pairs | "Sine–Cosine, Tan–Cot, Sec–Cosec swap at 90" | S — sin ↔ cos; T — tan ↔ cot; S — sec ↔ cosec |
| 31 | Elevation vs depression | "Elevator up, Depression down" | E — Elevation: looking up from horizontal; D — Depression: looking down from horizontal |
| 32 | Elevation vs depression | "Up = Elevation, Down = Depression; horizontal is home" | Up — object above eye: elevation; Down — object below eye: depression; Home — both measured from the horizontal |
| 33 | Sector and arc | "Theta over 360 times pi r squared (area), two pi r (arc)" | A — area uses πr²; L — length uses 2πr |
| 34 | Plane area formulas | "Pie are squared; half base height" | π r² — circle; ½ b h — triangle; l b — rectangle |
| 35 | Volume formulas | "Cyl π r² h; Cone one-third of it; Sphere four-thirds π r cubed" | Cylinder — πr²h; Cone — ⅓πr²h; Sphere — ⁴⁄₃πr³; Hemisphere — ⅔πr³ |
| 36 | Recasting | "Melt = same volume" | M — Material stays the same; V — Volume before equals Volume after |
| 37 | Empirical relation | "Mode = 3 Median − 2 Mean" | 3 — three medians; 2 — less two means |
| 38 | Which limit to plot | "Less-than → Upper; More-than → Lower" | L-U — Less-than uses Upper limits; M-L — More-than uses Lower limits |
| 39 | Probability definition | "Favourable over Total" | F — Favourable outcomes; T — Total outcomes (equally likely) |
| 40 | Pack of 52 cards | "4 suits × 13 = 52; 12 face cards; 26 red + 26 black" | 4 — suits: hearts, diamonds (red); spades, clubs (black); 13 — cards per suit (A, 2–10, J, Q, K); 12 — face cards (J, Q, K × 4) |

---

## Sources

- JCERT, *Ganit, Class 10* (NCERT-pattern); NCERT *Mathematics — Textbook for Class X*.
- JAC model question papers (https://jac.jharkhand.gov.in/).
- Parent syllabus file: `../JH_Class-10.md` §3.1.
- Content adapted from the sibling Class-10 notes `../../HP-Himachal-Pradesh/Notes/Mathematics_Notes.md`, re-organised to JAC sub-topics.
