---
notes_for: school|JK|Class-10
board: JKBOSE
level: Class 10 (Secondary / Matric)
subject: Mathematics
textbook: Mathematics — Class X (JKBOSE, NCERT-derived)
session: 2026-27
units_covered: 15
mnemonic_count: 42
last_written: 2026-10-08
---

# JKBOSE Class 10 (Secondary) — Mathematics: Complete Study Notes

*Based on the syllabus in `../JK_Class-10.md` §3.2 · Textbook: Mathematics — Class X (JKBOSE, NCERT-derived)*

## How to use these notes

Every unit and sub-topic in §3.2 of the parent syllabus is a heading, in syllabus order. Each has Definition, Key facts, Rules, Worked example, Common errors and a mnemonic where something must be memorised. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — The parent syllabus is an NCERT-derived content base, not a transcription of JKBOSE's own document; JKBOSE's Class 10 syllabus (notified 08.06.2026) governs where it differs. Whether JKBOSE offers a Basic/Standard Mathematics split is unconfirmed and none is assumed.

---

## Unit 1 — Real Numbers

### 1.1 Fundamental Theorem of Arithmetic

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

### 1.2 HCF and LCM by prime factorisation

**Definition.** **HCF** (highest common factor) is the largest number dividing two or more numbers exactly; **LCM** is the smallest positive number divisible by each of them.

**Key facts**
1. By the Fundamental Theorem of Arithmetic write each number as a product of primes.
2. HCF = product of the **smallest** power of each **common** prime.
3. LCM = product of the **greatest** power of **every** prime that appears.
4. For two positive integers a and b: HCF(a, b) × LCM(a, b) = a × b (not valid for three numbers).

**Rules**
HCF × LCM = a × b, for two numbers only.

**Worked example**
Find HCF and LCM of 96 and 404.
96 = 2⁵ × 3; 404 = 2² × 101.
HCF = 2² = 4. LCM = 2⁵ × 3 × 101 = 9696.
Check: 4 × 9696 = 38784 = 96 × 404.

**Common errors**
- Taking the largest power of common primes for HCF (it is the smallest).
- Using HCF × LCM = product for three numbers.
- Dropping a prime that occurs in only one number when computing LCM.

> **🧠 Mnemonic — HCF versus LCM powers**
> **"Small-Common, Big-All"**
> Small-Common — HCF: smallest power of common primes
> Big-All — LCM: biggest power of all primes
> *Why it sticks:* HCF is the small, shared part; LCM is the big, everything-included part.

### 1.3 Proofs of irrationality of √2, √3, √5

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

### 1.4 Decimal expansions — terminating and non-terminating recurring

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

## Unit 2 — Polynomials

### 2.1 Zeroes of a polynomial and their geometrical meaning

**Definition.** The **zeroes** of a polynomial p(x) are the x-coordinates of the points where the graph y = p(x) cuts the x-axis.

**Key facts**
1. A linear polynomial has a straight-line graph cutting the x-axis at exactly 1 point.
2. A quadratic has a parabola: opens upward if a > 0, downward if a < 0.
3. A parabola cuts the x-axis at 2 points (2 zeroes), touches it at 1 point (equal zeroes) or misses it (no real zeroes).
4. A cubic graph cuts the x-axis at 1, 2 or 3 points; a polynomial of degree n has at most n zeroes.

**Rules**
Number of zeroes = number of times the graph meets the x-axis.

**Worked example**
The graph of y = x² − 4x + 3 cuts the x-axis at x = 1 and x = 3.
Check: x² − 4x + 3 = (x−1)(x−3), so the zeroes are 1 and 3, matching the two intersection points.

**Common errors**
- Reading the y-intercept as a zero.
- Saying a parabola that does not touch the x-axis has 'zero zeroes of value 0': it has no real zeroes.

> **🧠 Mnemonic — Parabola vs x-axis**
> **"Cut, Kiss, Miss"**
> Cut — two real zeroes
> Kiss — touches once: equal zeroes
> Miss — no real zero
> *Why it sticks:* A parabola either slices, kisses or misses the axis.

### 2.2 Relationship between zeroes and coefficients of a quadratic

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

## Unit 3 — Pair of Linear Equations in Two Variables

### 3.1 Graphical solution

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

### 3.4 Equations reducible to linear form

**Definition.** Some equations that are not linear in x and y become linear after a **substitution** of new variables, e.g. p = 1/x, q = 1/y.

**Key facts**
1. Put p = 1/x, q = 1/y so that a/x + b/y = c becomes ap + bq = c.
2. Solve the linear pair in p, q by elimination or substitution.
3. Return to x = 1/p and y = 1/q.
4. Note the restrictions x ≠ 0, y ≠ 0.

**Rules**
Substitute, solve, then back-substitute.

**Worked example**
Solve 2/x + 3/y = 13 and 5/x − 4/y = −2.
Let p = 1/x, q = 1/y: 2p + 3q = 13; 5p − 4q = −2.
Multiply first by 4, second by 3: 8p + 12q = 52; 15p − 12q = −6. Add: 23p = 46, p = 2; q = 3.
So x = ½, y = ⅓.

**Common errors**
- Stopping at p, q and giving them as the answer.
- Forgetting to take the reciprocal.

> **🧠 Mnemonic — Reducible equations**
> **"Flip, Solve, Flip back"**
> Flip — set p = 1/x, q = 1/y
> Solve — linear pair in p, q
> Flip back — x = 1/p, y = 1/q
> *Why it sticks:* The reciprocal is applied twice, so you end where you started.

### 3.5 Word problems

**Definition.** A **word problem on linear equations** is solved by choosing two unknowns, translating the statements into two linear equations and solving the pair.

**Key facts**
1. Typical themes: ages, digits of a number, fractions, speed (upstream/downstream), cost, geometry.
2. Step 1 define x and y; Step 2 form two equations; Step 3 solve; Step 4 check against the story.
3. Two-digit number with digits x (tens), y (units) = 10x + y; reversed = 10y + x.

**Rules**
Number of equations must equal number of unknowns.

**Worked example**
The sum of the digits of a two-digit number is 9; if 27 is added the digits reverse.
x + y = 9 and 10y + x = 10x + y + 27 → y − x = 3.
Add: 2y = 12, y = 6, x = 3. Number = 36.

**Common errors**
- Writing the number as xy instead of 10x + y.
- Not checking the answer in the original statement.

> **🧠 Mnemonic — Word-problem steps**
> **"DEFS"**
> D — Define unknowns
> E — form Equations
> F — Find solution
> S — Substitute back to check
> *Why it sticks:* Four moves in the same order every time.

---

## Unit 4 — Quadratic Equations

### 4.1 Standard form

**Definition.** A **quadratic equation** in standard form is ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0.

**Key facts**
1. Degree is exactly 2; it has at most two roots.
2. An equation is quadratic only if after simplification the highest power of x is 2.
3. (x + 1)² = 2(x − 3) simplifies to x² + 5 = 0, i.e. a quadratic with b = 0.
4. If a = 0 it is linear, not quadratic.

**Rules**
Standard form: ax² + bx + c = 0, a ≠ 0.

**Worked example**
Is x(x + 1) + 8 = (x + 2)(x − 2) quadratic?
Left: x² + x + 8; right: x² − 4. Subtract: x + 12 = 0, which is linear. So it is not quadratic.

**Common errors**
- Calling every equation containing x² quadratic without simplifying.
- Forgetting that a ≠ 0.

### 4.2 Solution by factorisation and by completing the square / quadratic formula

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

### 4.3 Nature of roots and the discriminant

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

### 4.4 Word problems

**Definition.** A **word problem on quadratic equations** gives a situation (consecutive numbers, areas, speed–time, age) that leads to ax² + bx + c = 0.

**Key facts**
1. Define the unknown, form the equation, solve, then reject roots that are not meaningful (negative length, age or time).
2. Consecutive integers: x, x+1; consecutive even integers: x, x+2.
3. Speed problems: time = distance / speed.

**Rules**
Reject negative or non-integer roots when the quantity cannot be so.

**Worked example**
The product of two consecutive positive integers is 306. Find them.
x(x+1) = 306 → x² + x − 306 = 0 → (x + 18)(x − 17) = 0.
x = 17 (−18 rejected). The numbers are 17 and 18.

**Common errors**
- Giving both roots when one is inadmissible.
- Setting up consecutive integers as x and 2x.

---

## Unit 5 — Arithmetic Progressions

### 5.1 nth term and sum of the first n terms of an AP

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

### 5.2 Applications

**Definition.** **Applications of AP** apply the nth-term formula aₙ = a + (n−1)d and the sum formula Sₙ = n/2[2a + (n−1)d] to real situations: savings, rows of seats, salary increments, staircases.

**Key facts**
1. Identify a (first term), d (common difference) and what is asked (term, position or sum).
2. If the last term l is known: Sₙ = n/2 (a + l).
3. To check whether a number is a term, solve a + (n−1)d = that number; n must be a positive integer.

**Rules**
aₙ = a + (n−1)d; Sₙ = n/2[2a + (n−1)d].

**Worked example**
Sum of the first 20 terms of 5, 8, 11, …
a = 5, d = 3, n = 20. S₂₀ = 10[10 + 57] = 670.

**Common errors**
- Using n instead of n−1 in aₙ.
- Accepting a fractional or negative n.

---

## Unit 6 — Triangles

### 6.1 Similarity criteria — AAA, SAS, SSS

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

### 6.2 Basic Proportionality (Thales) Theorem and its converse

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

### 6.4 Pythagoras Theorem and its converse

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

---

## Unit 7 — Coordinate Geometry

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

### 7.2 Section formula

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

**Definition.** The **midpoint** of the segment joining (x₁, y₁) and (x₂, y₂) is the point that divides it in the ratio 1 : 1.

**Key facts**
1. Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).
2. It is the section formula with m : n = 1 : 1.
3. The diagonals of a parallelogram bisect each other, so they share a midpoint.

**Rules**
M = ((x₁+x₂)/2, (y₁+y₂)/2).

**Worked example**
Midpoint of A(−2, 8) and B(6, −4) = (2, 2).

**Common errors**
- Subtracting instead of adding the coordinates.
- Dividing only one coordinate by 2.

> **🧠 Mnemonic — Midpoint**
> **"Average of the x, average of the y"**
> Add the two x-values and halve
> Add the two y-values and halve
> *Why it sticks:* A midpoint is just the average, coordinate by coordinate.

### 7.4 Area of a triangle from coordinates

**Definition.** The area of the triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) found directly from coordinates.

**Key facts**
1. Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.
2. Area = 0 ⇔ the three points are collinear.
3. Area of a quadrilateral = split by a diagonal into two triangles.

> ⚠️ Unverified — NCERT removed this topic from the Class 10 syllabus in the 2023-24 rationalisation; the parent syllabus lists its current status for checking. Learn it as an extra tool, especially for collinearity.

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

## Unit 8 — Introduction to Trigonometry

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

### 8.3 Trigonometric identities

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

### 8.4 Complementary angles

**Definition.** **Complementary angles** are two angles with sum 90°. The ratios of A and (90° − A) are related.

**Key facts**
1. sin(90° − A) = cos A; cos(90° − A) = sin A.
2. tan(90° − A) = cot A; cot(90° − A) = tan A.
3. sec(90° − A) = cosec A; cosec(90° − A) = sec A.
4. tan 0° = 0 and sec 0° = 1; tan and sec are undefined at 90°.

**Rules**
Co-function rule: a ratio of the complement is the co-ratio of the angle.

**Worked example**
Evaluate sin 35° / cos 55°. cos 55° = cos(90° − 35°) = sin 35°. Value = 1.

**Common errors**
- Applying the rule to angles that do not sum to 90°.
- Writing sin(90° − A) = sin A.

> **🧠 Mnemonic — Complementary ratios**
> **"Co goes with Co"**
> sin ↔ cos
> tan ↔ cot
> sec ↔ cosec
> *Why it sticks:* The prefix 'co' means 'of the complement', so each ratio swaps with its co-partner.

---

## Unit 9 — Some Applications of Trigonometry

### 9.1 Heights and distances — angle of elevation and depression; problems with a maximum of two right triangles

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

---

## Unit 10 — Circles

### 10.1 Tangent to a circle at a point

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

### 10.2 Number of tangents from an external point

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

### 10.3 Lengths of tangents from an external point are equal

**Definition.** **Lengths of the two tangents** drawn to a circle from an external point are equal.

**Key facts**
1. Theorem: if PA and PB are tangents from P to a circle with centre O, PA = PB.
2. Proof: OA ⊥ PA and OB ⊥ PB; OA = OB (radii), OP common; so △OAP ≅ △OBP (RHS), giving PA = PB.
3. OP bisects ∠APB and ∠AOB.
4. Quadrilateral OAPB has ∠APB + ∠AOB = 180°.

**Rules**
PA = PB (tangents from an external point).

**Worked example**
PA and PB are tangents from P and ∠APB = 80°. Find ∠PAB.
PA = PB so ∠PAB = ∠PBA = (180° − 80°)/2 = 50°.

**Common errors**
- Using the property for a point on or inside the circle.
- Forgetting that the radius to the point of contact is perpendicular to the tangent.

> **🧠 Mnemonic — Proof route**
> **"RHS-OP"**
> R — Right angles at contact points
> H — Hypotenuse OP common
> S — Side radius equal
> *Why it sticks:* RHS congruence gives equal tangents.

---

## Unit 11 — Constructions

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

### 11.2 Construction of a triangle similar to a given triangle

**Definition.** **Construction of a triangle similar to a given triangle** with a given scale factor m/n (ratio of new sides to old sides).

**Key facts**
1. Draw the base BC and an acute angle ∠CBX below it.
2. Mark the larger of m, n equal points on BX.
3. If m < n (shrinking), join the nth point to C and draw a parallel from the mth point to meet BC at C′; then draw C′A′ ∥ CA.
4. If m > n (enlarging), join the nth point to C and draw a parallel from the mth point to meet the extended BC at C′; then C′A′ ∥ CA.
5. Justification by Basic Proportionality (Thales) theorem.

**Rules**
Scale factor = new side / old side; parallels carry the ratio.

**Worked example**
Construct a triangle similar to △ABC with sides 5, 6, 7 cm and scale factor 3/4: draw BC = 6 cm, mark 4 points on BX, join 4th point to C, draw a line from the 3rd parallel to it meeting BC at C′ (BC′ = 4.5 cm), then C′A′ ∥ CA.

**Common errors**
- Marking the wrong number of points (use the larger of m, n).
- Joining the wrong point to C.

> **🧠 Mnemonic — Which point to join**
> **"Denominator joins, Numerator draws"**
> Denominator point (n) is joined to C
> Numerator point (m) gets the parallel
> *Why it sticks:* The bottom number anchors; the top number moves.

### 11.3 Tangents to a circle from an external point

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

## Unit 12 — Areas Related to Circles

### 12.1 Area and circumference

**Definition.** The **circumference** of a circle is C = 2πr and its **area** is A = πr², where r is the radius.

**Key facts**
1. Take π = 22/7 or 3.14 as the question states.
2. Area of a ring (annulus) = π(R² − r²).
3. Distance covered by a wheel in one revolution = circumference; in n revolutions = n × 2πr.
4. Perimeter of a semicircle = πr + 2r.

**Rules**
C = 2πr; A = πr².

**Worked example**
Find the area of a circle of circumference 44 cm. 2πr = 44 → r = 7. A = 22/7 × 49 = 154 cm².

**Common errors**
- Using diameter in place of radius.
- Writing the area in cm instead of cm².

> **🧠 Mnemonic — Circle formulas**
> **"Two Pie Are; Pie Are Squared"**
> 2πr — circumference
> πr² — area
> *Why it sticks:* 'Two pies are' gives the rim, 'pie R squared' fills the inside.

### 12.2 Area of a sector and a segment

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

### 12.3 Areas of combinations of plane figures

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

## Unit 13 — Surface Areas and Volumes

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

### 13.2 Conversion of one solid to another

**Definition.** **Conversion of one solid into another** (melting and recasting) keeps the volume constant.

**Key facts**
1. Volume of the original solid(s) = volume of the new solid(s).
2. Number of small solids made = volume of big solid / volume of one small solid.
3. Water displaced by a submerged solid equals its volume.
4. Surface area is not conserved, only volume.

**Rules**
V(old) = V(new); n = V(big) / V(small).

**Worked example**
A metal sphere of radius 4.2 cm is melted into a cylinder of radius 6 cm. Find the height.
4/3 π(4.2)³ = π(6)² h → h = 4(4.2)³ / (3 × 36) = 2.744 cm.

**Common errors**
- Equating surface areas instead of volumes.
- Ignoring that a recast solid may waste material (only if stated).

> **🧠 Mnemonic — Recasting**
> **"Same Volume, New Shape"**
> Same — the metal quantity is unchanged
> Volume — equate volumes
> New Shape — only the shape changes
> *Why it sticks:* The clay is the same; only the shape changes.

### 13.3 Frustum of a cone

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

---

## Unit 14 — Statistics

### 14.1 Mean, median and mode of grouped data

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

### 14.2 Cumulative frequency distribution and ogive — less-than and more-than type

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

## Unit 15 — Probability

### 15.1 Classical / theoretical probability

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

### 15.2 Simple problems on coins, dice and cards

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
| 1 | HCF vs LCM from prime powers | "HCF = Common-Smallest; LCM = All-Greatest" | H — HCF takes only common primes; C — with the smallest power; L — LCM takes all primes; M — with the greatest power |
| 2 | HCF versus LCM powers | "Small-Common, Big-All" | Small-Common — HCF: smallest power of common primes; Big-All — LCM: biggest power of all primes |
| 3 | Steps of an irrationality proof | "APSC — Assume, Square, Show, Contradict" | A — Assume √p = a/b in lowest terms; S — Square: pb² = a²; S — Show p divides a, then p divides b; C — Contradiction: common factor p |
| 4 | When does p/q terminate? | "Only 2 and 5 survive" (दो और पाँच) | 2 — denominator may contain 2; 5 — and 5; Other — any other prime makes it repeat |
| 5 | Parabola vs x-axis | "Cut, Kiss, Miss" | Cut — two real zeroes; Kiss — touches once: equal zeroes; Miss — no real zero |
| 6 | Sum and product of zeroes | "Minus-B over A; C over A" | S — Sum = −b/a; P — Product = c/a |
| 7 | Long-division cycle | "DMSB — Divide, Multiply, Subtract, Bring down" | D — Divide leading terms; M — Multiply the quotient term by the divisor; S — Subtract; B — Bring down the next term |
| 8 | Three cases of consistency | "Different, Same, Almost-same: 1, ∞, 0" | D — Different ratios a/a ≠ b/b → 1 solution; S — All three ratios Same → ∞ solutions; A — First two same, c differs ("Almost same") → 0 solutions |
| 9 | Reducible equations | "Flip, Solve, Flip back" | Flip — set p = 1/x, q = 1/y; Solve — linear pair in p, q; Flip back — x = 1/p, y = 1/q |
| 10 | Word-problem steps | "DEFS" | D — Define unknowns; E — form Equations; F — Find solution; S — Substitute back to check |
| 11 | Quadratic formula (song) | "x equals minus b, plus or minus the square root of b-squared minus four a c, all over two a" | x — the answer; −b ± — minus b, plus or minus; √(b²−4ac) — root of the discriminant; /2a — all over twice a |
| 12 | Discriminant cases | "Positive: Two; Zero: One; Negative: None" | P — D > 0: two distinct real roots; Z — D = 0: one repeated root; N — D < 0: none real |
| 13 | AP formulas | "a plus n-minus-one d; n-by-two times two-a plus n-minus-one d" | aₙ — a + (n−1)d; Sₙ — (n/2)[2a + (n−1)d] |
| 14 | Similarity tests | "AAA, SSS, SAS — a SAS-y similarity" | A — Angle-Angle(-Angle); S — Side-Side-Side (ratios); SAS — Side-Angle-Side (angle included, sides proportional) |
| 15 | BPT ratio | "Top over bottom, top over bottom" | AD/DB — top part over bottom part on one side; AE/EC — top part over bottom part on the other |
| 16 | Ratios of similar figures | "Area is squared, perimeter is plain" | L — length ratio k; P — perimeter ratio k; A — area ratio k² |
| 17 | Pythagorean triplets | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | 3-4-5 — the basic one (9+16=25); 5-12-13 — (25+144=169); 8-15-17 — (64+225=289); 7-24-25 — (49+576=625) |
| 18 | Distance formula | "Pythagoras in disguise" | Δx — horizontal leg; Δy — vertical leg; √ — hypotenuse = √(Δx² + Δy²) |
| 19 | Which ratio term goes with which point | "Cross-multiply: m goes to the far end" | m — multiplies x₂, y₂ (the far point B); n — multiplies x₁, y₁ (the near point A); ÷ — divide by m + n |
| 20 | Midpoint | "Average of the x, average of the y" | Add the two x-values and halve; Add the two y-values and halve |
| 21 | Area formula order | "x1 (y2 − y3), then rotate" | 1 — x₁ times (y₂ − y₃); 2 — x₂ times (y₃ − y₁); 3 — x₃ times (y₁ − y₂) |
| 22 | SOH-CAH-TOA | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 23 | sin values 0° to 90° | √0/2, √1/2, √2/2, √3/2, √4/2 | 0° — √0/2 = 0; 30° — √1/2 = 1/2; 45° — √2/2 = 1/√2; 60° — √3/2; 90° — √4/2 = 1 |
| 24 | The three identities | "One-One-One: 1 = sin²+cos²; sec² = 1+tan²; cosec² = 1+cot²" | 1 — sin² + cos² = 1 (the base); 2 — 1 + tan² = sec² (divide base by cos²); 3 — 1 + cot² = cosec² (divide base by sin²) |
| 25 | Complementary ratios | "Co goes with Co" | sin ↔ cos; tan ↔ cot; sec ↔ cosec |
| 26 | Elevation vs depression | "Elevator up, Depression down" | E — Elevation: looking up from horizontal; D — Depression: looking down from horizontal |
| 27 | Tangent facts | "Touch once, meet at right" | T — Touches at one point only; R — Radius ⟂ tangent (right angle at contact) |
| 28 | Tangent counts by position | "Out 2, On 1, In 0" | Out — outside the circle: 2 tangents; On — on the circle: 1 tangent; In — inside: 0 tangents |
| 29 | Proof route | "RHS-OP" | R — Right angles at contact points; H — Hypotenuse OP common; S — Side radius equal |
| 30 | Construction steps | "RAMP — Ray, Arcs, Meet, Parallel" | R — draw a Ray at an acute angle; A — mark m + n equal Arcs; M — Meet (join) the last point to B; P — draw the Parallel through the m-th point |
| 31 | Which point to join | "Denominator joins, Numerator draws" | Denominator point (n) is joined to C; Numerator point (m) gets the parallel |
| 32 | Tangent from external point | "Join, Bisect, Circle, Join" | J — Join O to P; B — Bisect OP at M; C — Circle centre M through O and P; J — Join P to the intersections A and B |
| 33 | Circle formulas | "Two Pie Are; Pie Are Squared" | 2πr — circumference; πr² — area |
| 34 | Sector and arc | "Theta over 360 times pi r squared (area), two pi r (arc)" | A — area uses πr²; L — length uses 2πr |
| 35 | Plane area formulas | "Pie are squared; half base height" | π r² — circle; ½ b h — triangle; l b — rectangle |
| 36 | Volume formulas | "Cyl π r² h; Cone one-third of it; Sphere four-thirds π r cubed" | Cylinder — πr²h; Cone — ⅓πr²h; Sphere — ⁴⁄₃πr³; Hemisphere — ⅔πr³ |
| 37 | Recasting | "Same Volume, New Shape" | Same — the metal quantity is unchanged; Volume — equate volumes; New Shape — only the shape changes |
| 38 | Frustum volume | "Third pi h, big-squared, small-squared, big-times-small" | ⅓πh — start; r₁² + r₂² + r₁r₂ — the three radius terms |
| 39 | Empirical relation | "Mode = 3 Median − 2 Mean" | 3 — three medians; 2 — less two means |
| 40 | Which limit to plot | "Less-than → Upper; More-than → Lower" | L-U — Less-than uses Upper limits; M-L — More-than uses Lower limits |
| 41 | Probability definition | "Favourable over Total" | F — Favourable outcomes; T — Total outcomes (equally likely) |
| 42 | Pack of 52 cards | "4 suits × 13 = 52; 12 face cards; 26 red + 26 black" | 4 — suits: hearts, diamonds (red); spades, clubs (black); 13 — cards per suit (A, 2–10, J, Q, K); 12 — face cards (J, Q, K × 4) |

---

## Sources

- NCERT, *Mathematics — Textbook for Class X*; JKBOSE Class X Mathematics (NCERT-derived).
- JKBOSE syllabus index: https://jkbose.nic.in/Syllabus-for-10th-class.html
- Parent syllabus file: `../JK_Class-10.md` §3.2.
- Adapted in part from `HP-Himachal-Pradesh/Notes/Mathematics_Notes.md`.
