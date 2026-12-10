---
notes_for: school|KA|Class-10
board: KSEAB
level: Class 10 (SSLC)
subject: Mathematics
textbook: Mathematics — 10th Standard, Part 1 and Part 2 (KTBS)
session: 2026-27
units_covered: 15
mnemonic_count: 39
last_written: 2026-10-08
---

# KSEAB Karnataka Class 10 (SSLC) — Mathematics: Complete Study Notes
*Based on the syllabus in `../KA_Class-10.md` §3.1 · Textbook: Mathematics — 10th Standard, Part 1 and Part 2 (KTBS)*

## How to use these notes
Every chapter and sub-topic in §3.1 of the parent syllabus is a heading, in the syllabus order of the sub-topic table (the exam weightage in marks is noted per chapter). Each sub-topic is a heading in syllabus order with Definition, Key facts, Rules, Worked example, Common errors and a mnemonic where something must be memorised. Mnemonics are decoded in place and collected in the Master List at the end.

---

## Unit 1 — Real Numbers (4 marks)


### 1.1 Euclid's division lemma and algorithm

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


### 1.2 The fundamental theorem of arithmetic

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


### 1.3 HCF and LCM by prime factorisation

**Definition.** **HCF** (highest common factor) is the greatest number dividing all the given numbers; **LCM** is the least number divisible by all of them. Prime factorisation gives both quickly.

**Key facts**
1. HCF = product of the smallest power of each common prime
2. LCM = product of the greatest power of every prime appearing
3. For two positive integers, HCF x LCM = product of the numbers (not true for three)

**Rules**
- HCF(a,b) x LCM(a,b) = a x b

**Worked example**
Find HCF and LCM of 96 and 404.
96 = 2^5 x 3; 404 = 2^2 x 101.
HCF = 2^2 = 4. LCM = 2^5 x 3 x 101 = 9696.
Check: 4 x 9696 = 38784 = 96 x 404.

**Common errors**
- Taking the greatest power for HCF (it is the smallest)
- Omitting primes that are not common when finding LCM
- Applying HCF x LCM = product to three numbers

> **🧠 Mnemonic — HCF vs LCM powers**
> **"Small-Common, Great-All"**
> HCF — Smallest power of Common primes only
> LCM — Greatest power of All primes present
> *Why it sticks:* two phrases, one per quantity, each pairing power with which primes count


### 1.4 Revisiting irrational numbers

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


### 1.5 Decimal expansions of rational numbers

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

## Unit 2 — Polynomials (6 marks)


### 2.1 Zeroes of a polynomial and their geometrical meaning

**Definition.** A **zero** of a polynomial p(x) is a real number k with p(k) = 0. Geometrically, the zeroes are the x-coordinates of the points where the graph y = p(x) meets the x-axis.

**Key facts**
1. A linear polynomial has 1 zero (straight line cuts x-axis once)
2. A quadratic has at most 2 zeroes (parabola: opens upward if a > 0, downward if a < 0)
3. A cubic has at most 3 zeroes
4. A polynomial of degree n has at most n zeroes

**Worked example**
Zeroes of p(x) = x^2 - 3x - 4.
x^2 - 4x + x - 4 = (x - 4)(x + 1), so zeroes are 4 and -1; the parabola cuts the x-axis at (4,0) and (-1,0).

**Common errors**
- Reading the y-intercept as a zero
- Forgetting that a parabola touching the x-axis has one (repeated) zero and one not meeting it has none


### 2.2 Relationship between zeroes and coefficients of quadratic and cubic polynomials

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


### 2.3 Division algorithm for polynomials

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


---

## Unit 3 — Pair of Linear Equations in Two Variables (8 marks)


### 3.1 Graphical method of solution

**Definition.** Each linear equation in two variables represents a straight line; the **graphical solution** of a pair is the point where the two lines intersect.

**Key facts**
1. Plot at least two (preferably three) points per line
2. Intersecting lines: one solution
3. Parallel lines: no solution
4. Coincident lines: infinitely many solutions

**Worked example**
x + y = 5 and x - y = 1.
Points for line 1: (0,5),(5,0),(2,3). Line 2: (1,0),(0,-1),(3,2).
The lines meet at (3,2), so x = 3, y = 2.

**Common errors**
- Plotting only two points and mis-drawing the line
- Not checking the solution in both equations


### 3.2 Consistency and inconsistency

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


### 3.3 Algebraic methods — substitution, elimination, cross-multiplication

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


### 3.4 Equations reducible to a pair of linear equations

**Definition.** Some non-linear-looking equations, e.g. 2/x + 3/y = 13, become linear on substituting p = 1/x and q = 1/y.

**Key facts**
1. Substitute reciprocals (or similar) by new variables
2. Solve the linear pair
3. Resubstitute to find x and y

**Worked example**
2/x + 3/y = 13; 5/x - 4/y = -2.
Let p = 1/x, q = 1/y: 2p + 3q = 13; 5p - 4q = -2.
Multiply first by 4, second by 3 and add: 23p = 46, p = 2; then q = 3.
x = 1/2, y = 1/3.

**Common errors**
- Forgetting to go back from p, q to x, y
- Not stating restrictions x, y not equal to 0


### 3.5 Word problems

**Definition.** A **word problem** is translated to a pair of linear equations by assigning variables to the two unknown quantities.

**Key facts**
1. Typical types: numbers and digits
2. ages
3. speed-distance-time (upstream/downstream)
4. fractions
5. geometry (angles, perimeters)
6. cost problems

**Rules**
- Step 1: let unknowns be x, y
- Step 2: form two equations
- Step 3: solve
- Step 4: verify and state the answer with units

**Worked example**
Sum of two numbers is 27 and difference 5.
x + y = 27, x - y = 5, so x = 16, y = 11.

**Common errors**
- Writing the equation from the wrong sentence order ("5 less than x" is x - 5)
- Omitting units in the answer

> **🧠 Mnemonic — Steps of a word problem**
> **LESV**
> L — Let the unknowns be x and y
> E — Equate: form the equations
> S — Solve by a suitable method
> V — Verify and write the answer with units
> *Why it sticks:* it is the order you would naturally attack any problem


---

## Unit 4 — Quadratic Equations (6 marks)


### 4.1 Standard form

**Definition.** A **quadratic equation** in standard form is ax^2 + bx + c = 0, where a, b, c are real numbers and a is not 0.

**Key facts**
1. Degree is exactly 2
2. Maximum two real roots
3. Roots are values of x that satisfy the equation
4. Rewrite any equation in standard form before solving

**Worked example**
(x + 1)^2 = 2(x - 3) becomes x^2 + 2x + 1 = 2x - 6, i.e. x^2 + 7 = 0 (a = 1, b = 0, c = 7).

**Common errors**
- Treating (x + 1)(x - 2) = x^2 + 1 etc. by expanding wrongly
- Allowing a = 0


### 4.2 Solution by factorisation and by completing the square

**Definition.** **Factorisation** splits the middle term so that ax^2 + bx + c = (px + q)(rx + s); **completing the square** rewrites the equation as (x + b/2a)^2 = (b^2 - 4ac)/4a^2.

**Key facts**
1. Zero product property: if AB = 0 then A = 0 or B = 0
2. Split middle term b into two numbers whose product is ac and sum is b
3. Completing the square: divide by a, add (b/2a)^2 to both sides

**Worked example**
6x^2 - x - 2 = 0 -> 6x^2 - 4x + 3x - 2 = 2x(3x - 2) + 1(3x - 2) = (3x - 2)(2x + 1).
Roots: x = 2/3, x = -1/2.

**Common errors**
- Wrong sign when splitting the middle term
- Forgetting to add the square to both sides when completing the square


### 4.3 The quadratic formula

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


### 4.4 The discriminant and the nature of roots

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


### 4.5 Applications

**Definition.** Quadratic equations model areas, consecutive numbers, speed-time and age problems.

**Rules**
- Form the equation in one variable
- Solve
- Reject roots that are negative or non-integral where the context demands (lengths, counts)

**Worked example**
Product of two consecutive positive integers is 306.
x(x + 1) = 306, x^2 + x - 306 = 0, (x + 18)(x - 17) = 0; x = 17 (reject -18). Numbers 17 and 18.

**Common errors**
- Not rejecting invalid roots
- Using the same variable for two different quantities


---

## Unit 5 — Arithmetic Progressions (6 marks)


### 5.1 The nth term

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


### 5.2 Sum of the first n terms

**Definition.** The **sum of the first n terms** of an AP with first term a and common difference d is S_n = n/2 [2a + (n - 1)d] = n/2 (a + l) where l is the last term.

**Key facts**
1. S_n - S_(n-1) = a_n
2. Sum of first n natural numbers = n(n+1)/2
3. Sum of first n odd numbers = n^2

**Worked example**
Sum of the first 22 terms of 8, 3, -2, ...
a = 8, d = -5, n = 22. S = 11 [16 + 21(-5)] = 11 x (-89) = -979.

**Common errors**
- Using n instead of n/2
- Substituting l for a_n incorrectly when l is not given

> **🧠 Mnemonic — Sum of an AP**
> **S = n/2 (first + last)**
> n/2 — half the number of terms
> (a + l) — first plus last term
> also n/2 [2a + (n-1)d] when l is unknown
> *Why it sticks:* sum = number of terms x average of first and last


### 5.3 Applications to real-life situations

**Definition.** Situations with a constant addition (savings, stacking, instalments, prizes) are modelled as APs.

**Worked example**
A person saves Rs 100 in month 1 and Rs 20 more each month. Savings in 12 months: a = 100, d = 20, n = 12; S = 6[200 + 220] = Rs 2520.

**Common errors**
- Mixing up term number and value
- Not recognising whether the problem asks for a_n or S_n


---

## Unit 6 — Triangles (8 marks)


### 6.1 Similar figures

**Definition.** Two figures are **similar** if they have the same shape (not necessarily same size): corresponding angles are equal and corresponding sides are in the same ratio.

**Key facts**
1. All congruent figures are similar, not vice versa
2. All circles are similar; all squares are similar
3. Two polygons are similar if corresponding angles equal and sides proportional

**Common errors**
- Assuming equal angles alone make polygons (e.g. rectangle vs square) similar


### 6.2 Criteria for similarity of triangles — AAA, SSS, SAS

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


### 6.3 Areas of similar triangles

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


### 6.4 The Pythagoras theorem and its converse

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


### 6.5 The basic proportionality (Thales) theorem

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


---

## Unit 7 — Coordinate Geometry (5 marks)


### 7.1 Distance formula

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


### 7.2 Section formula (internal division)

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


### 7.3 Midpoint

**Definition.** The **midpoint** of the segment joining (x1,y1) and (x2,y2) is ((x1 + x2)/2, (y1 + y2)/2); it is the section formula with ratio 1:1.

**Worked example**
Midpoint of (3,4) and (-1,6) is (1,5).

**Common errors**
- Subtracting coordinates instead of adding


### 7.4 Area of a triangle from coordinates

**Definition.** The area of the triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) found directly from coordinates.

**Key facts**
1. Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.
2. Area = 0 ⇔ the three points are collinear.
3. Area of a quadrilateral = split by a diagonal into two triangles.

> ⚠️ Unverified — NCERT removed this topic from the Class 10 syllabus in the 2023-24 rationalisation; the HP syllabus file flags its current status for checking. Learn it as an extra tool, especially for collinearity.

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


### 7.5 Collinearity

**Definition.** Three points are **collinear** if they lie on a single straight line; equivalently the triangle they form has area 0.

**Rules**
- Area = 1/2 |x1(y2 - y3) + x2(y3 - y1) + x3(y1 - y2)| = 0
- or AB + BC = AC with distances

**Worked example**
(1,5), (2,3), (-2,-11): area = 1/2 |1(3+11) + 2(-11-5) + (-2)(5-3)| = 1/2 |14 - 32 - 4| = 11, not 0, so not collinear.

**Common errors**
- Dropping the modulus sign and reporting a negative area


---

## Unit 8 — Introduction to Trigonometry (5 marks)


### 8.1 Trigonometric ratios of an acute angle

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


### 8.2 Ratios of 0°, 30°, 45°, 60°, 90°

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


### 8.3 Trigonometric ratios of complementary angles

**Definition.** Angles A and (90° - A) are **complementary**; sin(90° - A) = cos A, cos(90° - A) = sin A, tan(90° - A) = cot A, cot(90° - A) = tan A, sec(90° - A) = cosec A, cosec(90° - A) = sec A.

**Worked example**
sin 65° / cos 25° = sin 65° / sin(90° - 25°) = sin 65°/sin 65° = 1.

**Common errors**
- Writing sin(90° - A) = sin A
- Mixing the pairs (sin-cos, tan-cot, sec-cosec)

> **🧠 Mnemonic — Complementary-angle pairs**
> **sin-cos, tan-cot, sec-cosec**
> sin(90° — A) - cos A
> tan(90° — A) - cot A
> sec(90° — A) - cosec A
> *Why it sticks:* each function swaps with its 'co-' partner when the angle is replaced by its complement


### 8.4 Trigonometric identities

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


---

## Unit 9 — Some Applications of Trigonometry (4 marks)


### 9.1 Heights and distances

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


### 9.2 Angle of elevation and angle of depression

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object above the observer's eye level; the **angle of depression** is the angle between the horizontal and the line of sight to an object below.

**Key facts**
1. Both are measured from the horizontal
2. Angle of depression from the top = angle of elevation from the bottom (alternate angles)
3. Draw the right triangle first

**Worked example**
From the top of a 30 m tower the angle of depression of a car is 45°. Distance of car from base: tan 45° = 30/d, d = 30 m.

**Common errors**
- Measuring the angle from the vertical
- Using the line of sight as the horizontal


### 9.3 Problems with not more than two right triangles

**Definition.** Problems where two observations (two angles) create two right triangles sharing a common side.

**Rules**
- Write tan for each triangle
- Eliminate the common length
- Solve for the unknown

**Worked example**
Angles of elevation of the top of a tower from two points 4 m and 9 m from the base (collinear) are complementary. Then h^2 = 4 x 9 = 36, h = 6 m.

**Common errors**
- Treating the two triangles independently when they share a side


---

## Unit 10 — Circles (included under Constructions / Areas weights)


### 10.1 Tangent to a circle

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


### 10.2 The tangent at any point is perpendicular to the radius

**Definition.** **Theorem:** the tangent at any point of a circle is perpendicular to the radius through the point of contact.

**Key facts**
1. Only one tangent at a point on the circle
2. The perpendicular at the point of contact to the tangent passes through the centre
3. Use right angle at contact to apply Pythagoras

**Worked example**
Tangent length from a point 13 cm from the centre of a circle of radius 5 cm: sqrt(13^2 - 5^2) = 12 cm.

**Common errors**
- Drawing the tangent not perpendicular to the radius


### 10.3 The lengths of tangents drawn from an external point are equal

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


---

## Unit 11 — Constructions (5 marks)


### 11.1 Division of a line segment in a given ratio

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


### 11.2 Construction of a triangle similar to a given triangle by a given scale factor

**Definition.** Construct a triangle similar to a given triangle ABC with each side m/n times the corresponding side of ABC (scale factor m/n).

**Rules**
- Scale factor < 1: draw ray BX below BC, mark m points on BX, join B_n to C, draw parallel from B_m
- Scale factor > 1: mark m points (m > n), join B_n to C, draw parallel from B_m to extended BC
- Then draw parallel to AC

**Worked example**
Triangle ABC with BC = 6, similar triangle with scale 3/4: mark 4 equal points on BX, join B4C, from B3 draw parallel to B4C to meet BC at C'; then C'A' parallel to CA.

**Common errors**
- Using the wrong point (B_m vs B_n) for the join
- Confusing scale factor greater and less than 1


### 11.3 Construction of tangents to a circle from an external point

**Definition.** Construction of tangents from an external point, and at a point on a circle.

**Key facts**
1. From external P: join OP, bisect to get midpoint M, draw a circle with centre M and radius MO (= MP); it cuts the given circle at A and B; PA and PB are the tangents.
2. Justification: ∠OAP is an angle in a semicircle = 90°, so PA ⟂ OA.
3. At a point T on the circle: draw radius OT; draw a perpendicular to OT at T.
4. Tangents length = √(OP² − r²).

**Worked example.** Circle r = 3 cm, OP = 7 cm: tangent length = √(49 − 9) = √40 ≈ 6.32 cm; the construction yields PA, PB of that length.

**Common errors**
- Drawing the bisector circle with the wrong radius.
- Constructing a tangent that is not perpendicular to the radius.

> **🧠 Mnemonic — Tangent from external point**
> **"Join, Bisect, Circle, Join"**
> J — Join O to P
> B — Bisect OP at M
> C — Circle centre M through O and P
> J — Join P to the intersections A and B
> *Why it sticks:* the semicircle on OP forces the 90° angle.


---

## Unit 12 — Areas Related to Circles (3 marks)


### 12.1 Area of a sector and a segment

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


### 12.2 Areas of combinations of plane figures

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


---

## Unit 13 — Surface Areas and Volumes (7 marks)


### 13.1 Surface area and volume of combinations of solids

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


### 13.2 Frustum of a cone

**Definition.** The **frustum** is the portion of a cone left after a smaller cone is cut off by a plane parallel to the base.

**Key facts**
1. Radii r₁ (bottom) and r₂ (top), height h, slant height l = √[h² + (r₁ − r₂)²].
2. V = ⅓πh (r₁² + r₂² + r₁r₂).
3. CSA = π(r₁ + r₂) l; TSA = π(r₁ + r₂)l + πr₁² + πr₂².
4. Practical objects: bucket, glass, lampshade.

**Worked example.** Bucket: h = 24, r₁ = 15, r₂ = 5, π = 22/7: V = ⅓ × 22/7 × 24 × (225 + 25 + 75) = 8 × 22/7 × 325 ≈ 8171.4 cm³.

**Common errors**
- Using a single radius.
- Adding the top circle area to an open bucket's surface.

> **🧠 Mnemonic — Frustum volume**
> **"Third pi h, big-squared, small-squared, big-times-small"**
> ⅓πh — start
> r₁² + r₂² + r₁r₂ — the three radius terms
> *Why it sticks:* if r₂ = 0 it collapses to cone volume ⅓πr₁²h.


### 13.3 Conversion of one solid shape into another

**Definition.** When a solid is melted and recast into another, its **volume remains constant**.

**Rules**
- Volume of original solid(s) = volume of new solid(s) x number of pieces
- Surface area changes

**Worked example**
A metallic sphere of radius 4.2 cm is melted and recast into a cylinder of radius 6 cm. Height: 4/3 pi (4.2)^3 = pi (6)^2 h gives h = 2.744 cm (approximately).

**Common errors**
- Equating surface areas instead of volumes
- Not converting units consistently


---

## Unit 14 — Statistics (6 marks)


### 14.1 Mean of grouped data — direct, assumed-mean and step-deviation methods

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


### 14.2 Mode of grouped data

**Definition.** The **mode** is the value occurring most frequently; for grouped data, mode = l + [(f1 - f0)/(2 f1 - f0 - f2)] x h.

**Key facts**
1. Modal class = class with the highest frequency
2. l = lower limit of modal class, h = class size
3. f1 = frequency of modal class, f0 = preceding, f2 = succeeding

**Worked example**
Modal class 40-50, f1 = 30, f0 = 18, f2 = 22, h = 10: mode = 40 + (12/(60 - 40)) x 10 = 40 + 6 = 46.

**Common errors**
- Using wrong f0 and f2
- Not making class intervals continuous

> **🧠 Mnemonic — Grouped mode formula**
> **Mode = l + (f1 - f0)/(2f1 - f0 - f2) x h**
> f1 — f0 - top: modal class minus the class before it
> 2f1 — f0 - f2 - bottom: twice the modal frequency minus both neighbours
> h — class width multiplies
> *Why it sticks:* the numerator is the 'lead over the previous class'; the denominator is that lead plus the lead over the next class


### 14.3 Median of grouped data

**Definition.** The **median** of grouped data is the value that divides the distribution into two equal halves: median = l + [(n/2 - cf)/f] x h.

**Key facts**
1. Median class = class whose cumulative frequency first exceeds n/2
2. cf = cumulative frequency of class preceding the median class
3. f = frequency of median class
4. Mean, median, mode: 3 Median = Mode + 2 Mean (empirical)

**Worked example**
n = 100; median class 30-40 with cf = 37 before, f = 20, h = 10: median = 30 + ((50 - 37)/20) x 10 = 36.5.

**Common errors**
- Using n instead of n/2
- Picking the class with highest frequency as the median class


### 14.4 Cumulative frequency curves (ogives)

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


---

## Unit 15 — Probability (3 marks)


### 15.1 Classical (theoretical) probability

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


### 15.2 Simple problems on single events — coins, dice, cards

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
| 3 | HCF vs LCM powers | "Small-Common, Great-All" | HCF — Smallest power of Common primes only; LCM — Greatest power of All primes present |
| 4 | Steps of an irrationality proof | "APSC — Assume, Square, Show, Contradict" | A — Assume √p = a/b in lowest terms; S — Square: pb² = a²; S — Show p divides a, then p divides b; C — Contradiction: common factor p |
| 5 | When does p/q terminate? | "Only 2 and 5 survive" (दो और पाँच) | 2 — denominator may contain 2; 5 — and 5; Other — any other prime makes it repeat |
| 6 | Sum and product of zeroes | "Minus-B over A; C over A" | S — Sum = −b/a; P — Product = c/a |
| 7 | Long-division cycle | "DMSB — Divide, Multiply, Subtract, Bring down" | D — Divide leading terms; M — Multiply the quotient term by the divisor; S — Subtract; B — Bring down the next term |
| 8 | Three cases of consistency | "Different, Same, Almost-same: 1, ∞, 0" | D — Different ratios a/a ≠ b/b → 1 solution; S — All three ratios Same → ∞ solutions; A — First two same, c differs ("Almost same") → 0 solutions |
| 9 | Cross-multiplication pattern | "Skip the unknown, cross, and subtract" | S — write coefficients in rows b, c, a, b; C — cross-multiply downward then upward; S — subtract (downward product − upward product) |
| 10 | Steps of a word problem | LESV | L — Let the unknowns be x and y; E — Equate: form the equations; S — Solve by a suitable method; V — Verify and write the answer with units |
| 11 | Quadratic formula (song) | "x equals minus b, plus or minus the square root of b-squared minus four a c, all over two a" | x — the answer; −b ± — minus b, plus or minus; √(b²−4ac) — root of the discriminant; /2a — all over twice a |
| 12 | Discriminant cases | "Positive: Two; Zero: One; Negative: None" | P — D > 0: two distinct real roots; Z — D = 0: one repeated root; N — D < 0: none real |
| 13 | AP formulas | "a plus n-minus-one d; n-by-two times two-a plus n-minus-one d" | aₙ — a + (n−1)d; Sₙ — (n/2)[2a + (n−1)d] |
| 14 | Sum of an AP | S = n/2 (first + last) | n/2 — half the number of terms; (a + l) — first plus last term; also n/2 [2a + (n-1)d] when l is unknown |
| 15 | Similarity tests | "AAA, SSS, SAS — a SAS-y similarity" | A — Angle-Angle(-Angle); S — Side-Side-Side (ratios); SAS — Side-Angle-Side (angle included, sides proportional) |
| 16 | Ratios of similar figures | "Area is squared, perimeter is plain" | L — length ratio k; P — perimeter ratio k; A — area ratio k² |
| 17 | Pythagorean triplets | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | 3-4-5 — the basic one (9+16=25); 5-12-13 — (25+144=169); 8-15-17 — (64+225=289); 7-24-25 — (49+576=625) |
| 18 | BPT ratio | "Top over bottom, top over bottom" | AD/DB — top part over bottom part on one side; AE/EC — top part over bottom part on the other |
| 19 | Distance formula | "Pythagoras in disguise" | Δx — horizontal leg; Δy — vertical leg; √ — hypotenuse = √(Δx² + Δy²) |
| 20 | Which ratio term goes with which point | "Cross-multiply: m goes to the far end" | m — multiplies x₂, y₂ (the far point B); n — multiplies x₁, y₁ (the near point A); ÷ — divide by m + n |
| 21 | Area formula order | "x1 (y2 − y3), then rotate" | 1 — x₁ times (y₂ − y₃); 2 — x₂ times (y₃ − y₁); 3 — x₃ times (y₁ − y₂) |
| 22 | SOH-CAH-TOA | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 23 | sin values 0° to 90° | √0/2, √1/2, √2/2, √3/2, √4/2 | 0° — √0/2 = 0; 30° — √1/2 = 1/2; 45° — √2/2 = 1/√2; 60° — √3/2; 90° — √4/2 = 1 |
| 24 | Complementary-angle pairs | sin-cos, tan-cot, sec-cosec | sin(90° — A) - cos A; tan(90° — A) - cot A; sec(90° — A) - cosec A |
| 25 | The three identities | "One-One-One: 1 = sin²+cos²; sec² = 1+tan²; cosec² = 1+cot²" | 1 — sin² + cos² = 1 (the base); 2 — 1 + tan² = sec² (divide base by cos²); 3 — 1 + cot² = cosec² (divide base by sin²) |
| 26 | Elevation vs depression | "Elevator up, Depression down" | E — Elevation: looking up from horizontal; D — Depression: looking down from horizontal |
| 27 | Tangent facts | "Touch once, meet at right" | T — Touches at one point only; R — Radius ⟂ tangent (right angle at contact) |
| 28 | Tangent counts by position | "Out 2, On 1, In 0" | Out — outside the circle: 2 tangents; On — on the circle: 1 tangent; In — inside: 0 tangents |
| 29 | Construction steps | "RAMP — Ray, Arcs, Meet, Parallel" | R — draw a Ray at an acute angle; A — mark m + n equal Arcs; M — Meet (join) the last point to B; P — draw the Parallel through the m-th point |
| 30 | Tangent from external point | "Join, Bisect, Circle, Join" | J — Join O to P; B — Bisect OP at M; C — Circle centre M through O and P; J — Join P to the intersections A and B |
| 31 | Sector and arc | "Theta over 360 times pi r squared (area), two pi r (arc)" | A — area uses πr²; L — length uses 2πr |
| 32 | Plane area formulas | "Pie are squared; half base height" | π r² — circle; ½ b h — triangle; l b — rectangle |
| 33 | Volume formulas | "Cyl π r² h; Cone one-third of it; Sphere four-thirds π r cubed" | Cylinder — πr²h; Cone — ⅓πr²h; Sphere — ⁴⁄₃πr³; Hemisphere — ⅔πr³ |
| 34 | Frustum volume | "Third pi h, big-squared, small-squared, big-times-small" | ⅓πh — start; r₁² + r₂² + r₁r₂ — the three radius terms |
| 35 | Empirical relation | "Mode = 3 Median − 2 Mean" | 3 — three medians; 2 — less two means |
| 36 | Grouped mode formula | Mode = l + (f1 - f0)/(2f1 - f0 - f2) x h | f1 — f0 - top: modal class minus the class before it; 2f1 — f0 - f2 - bottom: twice the modal frequency minus both neighbours; h — class width multiplies |
| 37 | Which limit to plot | "Less-than → Upper; More-than → Lower" | L-U — Less-than uses Upper limits; M-L — More-than uses Lower limits |
| 38 | Probability definition | "Favourable over Total" | F — Favourable outcomes; T — Total outcomes (equally likely) |
| 39 | Pack of 52 cards | "4 suits × 13 = 52; 12 face cards; 26 red + 26 black" | 4 — suits: hearts, diamonds (red); spades, clubs (black); 13 — cards per suit (A, 2–10, J, Q, K); 12 — face cards (J, Q, K × 4) |

---

## Sources
- Parent syllabus: `../KA_Class-10.md` §3.1 (KSEAB SSLC blueprint, subject code 81E/81K).
- Karnataka Textbook Society (KTBS), Mathematics 10th Standard Parts 1 and 2; DSERT Karnataka.
- Content structure aligned with the NCERT Class 10 Mathematics course; sibling notes `../../HP-Himachal-Pradesh/Notes/Mathematics_Notes.md` were adapted where content matches.
