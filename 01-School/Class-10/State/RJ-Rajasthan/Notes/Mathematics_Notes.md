---
notes_for: school|RJ|Class-10
board: RBSE
level: Class 10 (Secondary / Board)
subject: Mathematics
textbook: Mathematics — Textbook for Class X (NCERT)
session: 2026-27
mnemonic_count: 29
last_written: 2026-10-08
---

# RBSE Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../RJ_Class-10.md` (section 3.3, Mathematics Code 09) · Textbook: Mathematics — Textbook for Class X (NCERT)*

## How to use these notes
Formulas are in plain text (x² means x squared, √ means square root). Every chapter or section in the syllabus table has its own `##` heading and every named sub-topic its own `###` heading, in syllabus order. Each sub-topic runs Definition, Key facts, Rules, Worked example, Common errors, then a mnemonic box where a list or sequence is worth memorising. Mnemonic boxes carry the marker and are decoded straight after the trigger; all are collected in the Master List at the end.

---

## Chapter 1 — Real Numbers (4 marks)

### 1.1 Euclid's division lemma

**Definition.** **Euclid's division lemma**: for any two positive integers a and b there exist unique whole numbers q and r such that a = bq + r, with 0 ≤ r < b. Here a is the dividend, b the divisor, q the quotient and r the remainder.

**Key facts**
1. If r = 0 then b divides a exactly, and b is a factor of a.
2. Euclid's division algorithm repeats the lemma to find the HCF of two numbers: HCF(a, b) = HCF(b, r).
3. The algorithm stops when the remainder becomes 0; the last non-zero divisor is the HCF.
4. Every positive integer can be written as 2q or 2q + 1; every odd integer as 4q + 1 or 4q + 3; squares leave remainder 0 or 1 on division by 3 and by 4.

**Rules**
- Take a > b. Write a = bq + r. If r ≠ 0, replace (a, b) by (b, r) and repeat.

**Worked example.** Find HCF(135, 225) by Euclid's algorithm.
225 = 135 × 1 + 90; 135 = 90 × 1 + 45; 90 = 45 × 2 + 0. Last divisor 45, so HCF = 45.

**Common errors**
- Starting with the smaller number as the dividend.
- Stopping when the remainder is 1 instead of 0 (HCF would then be 1 only if the last divisor is 1).
- Allowing a remainder equal to or larger than the divisor.

> **🧠 Mnemonic — Euclid's lemma**
> **"Dividend = Divisor × Quotient + Remainder"**
> a — dividend, b — divisor, q — quotient, r — remainder (r < b)
> *Why it sticks:* it is the school long-division check written as one line.

### 1.2 The Fundamental Theorem of Arithmetic

**Definition.** The **Fundamental Theorem of Arithmetic** states that every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique, apart from the order of the prime factors.

**Key facts**
1. 1 is neither prime nor composite; 2 is the only even prime.
2. Because the factorisation is unique, 4^n can never end in digit 0 (it has no factor 5); a number ends in 0 only if both 2 and 5 divide it.
3. A number like 7 × 11 × 13 + 13 is composite because 13 can be taken out as a common factor, giving more than two factors.
4. The theorem is the basis of the proofs in 1.3 and of the HCF/LCM method in 1.4.

**Rules**
- Factorise by repeated division by primes (factor tree): 140 = 2 × 2 × 5 × 7 = 2² × 5 × 7.

**Worked example.** Express 3825 as a product of primes. 3825 = 5 × 765 = 5 × 5 × 153 = 5² × 3² × 17.

**Common errors**
- Calling 1 a prime or stopping the factor tree at a composite number.
- Believing a different order of factors gives a different factorisation.
- Checking "ends in 0" only with 2 or only with 5.

### 1.3 Proofs of irrationality

**Definition.** An **irrational number** cannot be written as p/q with integers p and q (q ≠ 0). Their decimals are non-terminating and non-repeating.

**Key facts**
1. Theorem: if a prime p divides a², then p divides a.
2. √p is irrational for every prime p, so √2, √3, √5, √7 are irrational.
3. Rational + irrational, rational × irrational (non-zero) and the like are irrational, e.g. 3 + 2√5.
4. A rational number p/q in lowest terms has a terminating decimal exactly when q = 2^m × 5^n.

**Rules (proof by contradiction)**
1. Assume √p = a/b with a, b co-prime, b ≠ 0.
2. Square: p b² = a², so p divides a; put a = pc.
3. Then b² = p c², so p divides b.
4. a and b share the factor p: contradiction with co-prime.

**Worked example.** Prove 3 + 2√5 is irrational. Suppose it equals a rational r. Then √5 = (r − 3)/2 is rational, contradicting the irrationality of √5.

**Common errors**
- Not stating "co-prime" at the start, so no contradiction arises.
- Proving only "p divides a" and not "p divides b".
- Applying the template to √4 or √9 (4 and 9 are not primes; these numbers are rational).
- Claiming the sum of two irrationals is always irrational: √2 + (−√2) = 0.

> **🧠 Mnemonic — steps of the irrationality proof**
> **A-S-D-C**
> A — Assume √p = a/b, co-prime
> S — Square both sides: p b² = a²
> D — p Divides a, then p divides b
> C — Contradiction with co-prime
> *Why it sticks:* the same four-beat rhythm every time.

### 1.4 HCF and LCM by prime factorisation

**Definition.** The **HCF** of two numbers is the largest number dividing both; the **LCM** is the smallest positive number divisible by both.

**Key facts**
1. For two positive integers a and b: HCF(a, b) × LCM(a, b) = a × b (not valid for three numbers).
2. HCF divides LCM; for co-primes HCF = 1 and LCM = product.
3. Primes that occur in only one number are ignored for HCF but included for LCM.

**Rules**
- Write each number as a product of prime powers. HCF = product of each common prime to its lowest power; LCM = product of every prime to its highest power.

**Worked example.** Find HCF and LCM of 96 and 404. 96 = 2⁵ × 3; 404 = 2² × 101. HCF = 2² = 4; LCM = 2⁵ × 3 × 101 = 9696. Check: 4 × 9696 = 38784 = 96 × 404.

**Common errors**
- Using the product formula for three numbers.
- Taking the highest power for HCF or the lowest for LCM.
- Dropping a prime that appears in one number only when finding LCM.

> **🧠 Mnemonic — which power for HCF and LCM**
> **HCF-LOW, LCM-HIGH**
> H — HCF takes the lowest power of common primes
> L — LCM takes the largest power of all primes
> *Why it sticks:* "HCF is Humble (Least), LCM is Large (Largest)".

---

## Chapter 2 — Polynomials (4 marks)

### 2.1 Zeroes of a polynomial

**Definition.** A **polynomial** in x is an expression a_n xⁿ + … + a₁x + a₀ with whole-number powers; its **degree** is the highest power. A **zero** of p(x) is a number k with p(k) = 0.

**Key facts**
1. Degree 1: linear (one zero); degree 2: quadratic (at most 2 zeroes); degree 3: cubic (at most 3).
2. Geometrically, zeroes are the x-coordinates of the points where the graph of y = p(x) meets the x-axis.
3. A quadratic graph is a parabola: opening upward if a > 0, downward if a < 0; it may cut the x-axis at 2 points, touch it at 1 or miss it.
4. A cubic cuts the x-axis at 1, 2 or 3 points.

**Rules**
- To check whether k is a zero, substitute x = k and test for 0.

**Worked example.** Find the zeroes of 6x² − 7x − 3. Split −7x = −9x + 2x: 3x(2x − 3) + 1(2x − 3) = (3x + 1)(2x − 3). Zeroes: x = −1/3 and x = 3/2.

**Common errors**
- Not arranging the polynomial in standard form before factorising.
- Thinking every quadratic graph meets the x-axis.
- Counting the repeated touch-point as two separate intersections on the graph.

### 2.2 Relationship between zeroes and coefficients of a quadratic polynomial

**Definition.** For a quadratic ax² + bx + c with zeroes α and β, the zeroes and the coefficients are linked by fixed sum and product relations.

**Key facts**
1. Sum of zeroes α + β = −b/a.
2. Product of zeroes αβ = c/a.
3. For a cubic ax³ + bx² + cx + d: sum = −b/a, sum of products in pairs = c/a, product = −d/a.

**Rules**
- Quadratic from given zeroes: x² − (sum)x + (product), multiplied by any non-zero constant.

**Worked example.** Form a quadratic whose zeroes are 3 and −2. Sum = 1, product = −6, so x² − x − 6. Verification for 6x² − 7x − 3: sum = 7/6 = −(−7)/6 and product = −1/2 = −3/6.

**Common errors**
- Losing the sign: the sum is −b/a, not b/a.
- Writing the quadratic as x² + (sum)x + product.
- For the cubic, writing the product as d/a instead of −d/a.

> **🧠 Mnemonic — sum and product of zeroes**
> **"Minus B by A, C by A"**
> −b/a — sum of zeroes
> c/a — product of zeroes
> *Why it sticks:* read the letters as spoken; for a cubic add "minus D by A" for the triple product.

### 2.3 Division algorithm (as applicable)

**Definition.** The **division algorithm for polynomials**: if p(x) and g(x) are polynomials with g(x) ≠ 0, there exist polynomials q(x) and r(x) with p(x) = g(x) q(x) + r(x), where r(x) = 0 or deg r(x) < deg g(x).

**Key facts**
1. Divide by long division after arranging both polynomials in descending powers.
2. If r(x) = 0, then g(x) is a factor of p(x).
3. It is used to find the remaining zeroes of a cubic when one zero is known.

**Rules**
- Divide the leading term of the dividend by the leading term of the divisor; multiply back; subtract; repeat until the remainder has lower degree.

**Worked example.** Divide x³ − 3x² + 5x − 3 by x² − 2. First term x: subtract x³ − 2x, leaving −3x² + 7x − 3. Next −3: subtract −3x² + 6, leaving 7x − 9. So quotient x − 3, remainder 7x − 9.

**Common errors**
- Skipping a missing power (write 0·x term as a placeholder).
- Sign errors when subtracting the whole product.
- Continuing division when the remainder already has lower degree than the divisor.

---

## Chapter 3 — Pair of Linear Equations in Two Variables (5 marks)

### 3.1 Graphical solution

**Definition.** The **graphical solution** of a pair of linear equations is the point (or points) where the two straight lines drawn for the equations meet.

**Key facts**
1. Each equation ax + by + c = 0 is a straight line; two points are enough, three give a check.
2. Intersecting lines give one solution; coincident lines give infinitely many; parallel lines give none.
3. The coordinates of the intersection satisfy both equations.

**Rules**
- Make a table of (x, y) for each equation, plot, join, and read the common point.

**Worked example.** x + y = 5 and x − y = 1. Points of line 1: (0,5), (5,0), (2,3); of line 2: (0,−1), (1,0), (3,2). They meet at (3, 2): check 3 + 2 = 5 and 3 − 2 = 1.

**Common errors**
- Plotting with unequal scales on the axes.
- Reading a non-integer intersection loosely; verify in both equations.
- Plotting only two points and not checking a third.

### 3.2 Consistency and inconsistency

**Definition.** A pair is **consistent** if it has at least one solution (unique, or infinitely many) and **inconsistent** if it has none.

**Key facts**
1. Consistent: intersecting lines (unique) or coincident lines (dependent, infinitely many).
2. Inconsistent: parallel lines.

**Rules (for a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0)**
- a₁/a₂ ≠ b₁/b₂: unique solution.
- a₁/a₂ = b₁/b₂ = c₁/c₂: infinitely many solutions.
- a₁/a₂ = b₁/b₂ ≠ c₁/c₂: no solution.

**Worked example.** For what k does 3x + 2y = 5, 6x + ky = 10 have infinitely many solutions? 3/6 = 2/k = 5/10, so k = 4.

**Common errors**
- Comparing a₁/b₁ with a₂/b₂ instead of a₁/a₂ with b₁/b₂.
- Writing the equations without bringing everything to the form ax + by + c = 0 (so c has the wrong sign).

> **🧠 Mnemonic — consistency of a pair**
> **"Different = One, Same = Many, Almost same = None"**
> a₁/a₂ ≠ b₁/b₂ — one solution
> all three ratios equal — infinitely many
> first two equal, third different — none
> *Why it sticks:* "almost the same" lines are parallel and never meet.

### 3.3 Substitution method

**Definition.** In the **substitution method** one variable is expressed in terms of the other from one equation and substituted into the second.

**Key facts**
1. Choose the equation and variable that give the simplest expression.
2. The result is one linear equation in one variable.
3. Substitute back to find the second variable.

**Rules**
- Solve → Substitute → Back-substitute → Check.

**Worked example.** Solve 2x + 3y = 12 and x − y = 1. From the second, x = y + 1. Then 2(y + 1) + 3y = 12 gives 5y = 10, y = 2 and x = 3. Check: 2(3) + 3(2) = 12.

**Common errors**
- Substituting back into the same equation used to isolate the variable (this gives 0 = 0).
- Forgetting to distribute the bracket after substitution.

### 3.4 Elimination method

**Definition.** In the **elimination method** one variable is removed by making its coefficients equal in magnitude and then adding or subtracting the equations.

**Key facts**
1. Multiply one or both equations by suitable constants.
2. Same sign coefficients: subtract; opposite signs: add.
3. A false result (0 = 5) means no solution; 0 = 0 means infinitely many.

**Rules**
- Equalise → Add/Subtract → Solve → Back-substitute.

**Worked example.** 2x + 3y = 11, 2x − 4y = −24. Subtract: 7y = 35, y = 5. Then 2x + 15 = 11, x = −2. Check: 2(−2) − 4(5) = −24.

**Common errors**
- Subtracting only some terms of the second equation.
- Multiplying only one side of an equation.

### 3.5 Cross-multiplication method

**Definition.** The **cross-multiplication method** gives x and y directly from the coefficients of a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0.

**Key facts**
1. It works when a₁b₂ − a₂b₁ ≠ 0 (unique solution).
2. It is a shortcut obtained by elimination in general form.

**Rules**
- x / (b₁c₂ − b₂c₁) = y / (c₁a₂ − c₂a₁) = 1 / (a₁b₂ − a₂b₁).

**Worked example.** 2x + y − 5 = 0 and 3x − 2y − 4 = 0 (a₁=2, b₁=1, c₁=−5; a₂=3, b₂=−2, c₂=−4). b₁c₂ − b₂c₁ = −4 − 10 = −14; c₁a₂ − c₂a₁ = −15 + 8 = −7; a₁b₂ − a₂b₁ = −4 − 3 = −7. So x = −14/−7 = 2, y = −7/−7 = 1.

**Common errors**
- Not writing both equations with "= 0" so c is taken with the wrong sign.
- Mixing the order inside each bracket.

> **🧠 Mnemonic — cross-multiplication pattern**
> **"x over (b c), y over (c a), one over (a b)" — each time cross, then subtract**
> x — b₁c₂ − b₂c₁
> y — c₁a₂ − c₂a₁
> 1 — a₁b₂ − a₂b₁
> *Why it sticks:* the letter cycle b-c, c-a, a-b goes round the alphabet.

### 3.6 Equations reducible to linear form

**Definition.** Some non-linear-looking equations such as 2/x + 3/y = 13 become linear after a substitution of new variables.

**Key facts**
1. Put u = 1/x, v = 1/y (or similar) to get a linear pair.
2. After solving for u and v, find x = 1/u, y = 1/v.
3. Exclude values that make a denominator zero.

**Rules**
- Substitute → solve the linear pair → reverse the substitution.

**Worked example.** 2/x + 3/y = 13 and 5/x − 4/y = −2. Let u = 1/x, v = 1/y: 2u + 3v = 13, 5u − 4v = −2. Multiply first by 4, second by 3 and add: 23u = 46, u = 2; then v = 3. So x = 1/2, y = 1/3.

**Common errors**
- Stopping at u and v without converting back to x and y.
- Writing x = u instead of x = 1/u.

### 3.7 Word problems

**Definition.** A **word problem** is translated into a pair of linear equations by assigning variables to the two unknown quantities.

**Key facts**
1. Typical types: numbers and digits, ages, fractions, speed-distance-time (upstream/downstream), money and cost, geometry.
2. Two unknowns need two independent equations.

**Rules**
- Read → Define variables → Form equations → Solve → Answer in words with units.

**Worked example.** Sum of two numbers is 27 and their difference is 5. x + y = 27, x − y = 5; 2x = 32, x = 16, y = 11. Digits: a two-digit number is 10t + u; reversed 10u + t.

**Common errors**
- Not stating what x and y represent.
- Writing a two-digit number as tu (the product) rather than 10t + u.
- Not checking the answer against the words of the problem.

---

## Chapter 4 — Quadratic Equations (4 marks)

### 4.1 Standard form

**Definition.** A **quadratic equation** in x is an equation that can be written as ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0.

**Key facts**
1. It has degree 2 and at most two real roots; roots are the zeroes of the polynomial ax² + bx + c.
2. Simplify first: x(x + 1) + 8 = (x + 2)(x − 2) becomes x² + x + 8 = x² − 4, i.e. x = −12, which is linear, not quadratic.

**Rules**
- Bring all terms to one side, simplify, and check that the x² term survives.

**Worked example.** Is (x + 1)² = 2(x − 3) a quadratic? x² + 2x + 1 = 2x − 6 gives x² + 7 = 0: yes, with a = 1, b = 0, c = 7.

**Common errors**
- Leaving the equation unexpanded and misreading the degree.
- Saying x³ equations (after expansion) are quadratic.

### 4.2 Solution by factorisation

**Definition.** **Factorisation** solves ax² + bx + c = 0 by splitting the middle term and using the zero-product property: if PQ = 0 then P = 0 or Q = 0.

**Key facts**
1. Find two numbers whose sum is b and product is a·c.
2. Each linear factor gives one root.

**Rules**
- Split → group → factor → equate each factor to zero.

**Worked example.** 2x² − 7x + 3 = 0: split −7x = −6x − x: 2x(x − 3) − 1(x − 3) = (2x − 1)(x − 3) = 0, so x = 1/2 or 3.

**Common errors**
- Dividing both sides by x and thereby losing the root x = 0.
- Wrong signs in the split numbers.

### 4.3 Solution by the quadratic formula

**Definition.** The **quadratic formula** gives the roots of any quadratic ax² + bx + c = 0 (derived by completing the square).

**Key facts**
1. Works even when factorisation is not possible.
2. If b² − 4ac < 0 the formula gives no real roots.

**Rules**
- x = [−b ± √(b² − 4ac)] / 2a.

**Worked example.** x² − 4x + 1 = 0: D = 16 − 4 = 12, x = (4 ± 2√3)/2 = 2 ± √3.

**Common errors**
- Dividing only part of the numerator by 2a.
- Mis-signing −b when b is itself negative.

> **🧠 Mnemonic — quadratic formula song**
> **"x equals minus b, plus or minus the square root, of b squared minus four a c, all over two a"**
> −b ± √(b² − 4ac) over 2a
> *Why it sticks:* sung to "Pop Goes the Weasel" in many classrooms.

### 4.4 Nature of roots and the discriminant

**Definition.** The **discriminant** of ax² + bx + c = 0 is D = b² − 4ac; it decides the nature of the roots.

**Key facts**
1. D > 0: two distinct real roots.
2. D = 0: two equal real roots, x = −b/2a.
3. D < 0: no real roots.

**Rules**
- For "equal roots" questions, set D = 0 and solve for the unknown constant.

**Worked example.** For what k does kx(x − 2) + 6 = 0 have equal roots? kx² − 2kx + 6 = 0; D = 4k² − 24k = 4k(k − 6) = 0; k ≠ 0 so k = 6.

**Common errors**
- Accepting k = 0 (the equation would then not be quadratic).
- Forgetting the 4 in 4ac.

> **🧠 Mnemonic — nature of roots**
> **"Positive: Two, Zero: One (twice), Negative: None"**
> D > 0 — two real distinct roots
> D = 0 — one repeated real root
> D < 0 — no real roots
> *Why it sticks:* number of roots follows the sign of D.

### 4.5 Word problems

**Definition.** Many practical problems (areas, consecutive numbers, ages, speed-time, work) lead to a quadratic equation in one unknown.

**Key facts**
1. Reject roots that are negative for lengths, ages, counts or speeds.
2. Typical models: product of two consecutive integers, perimeter/area, time = distance/speed.

**Rules**
- Define x → form equation → solve → reject invalid roots → answer with units.

**Worked example.** Product of two consecutive positive integers is 306: x(x + 1) = 306, x² + x − 306 = 0, (x + 18)(x − 17) = 0, x = 17 (−18 rejected). The numbers are 17 and 18.

**Common errors**
- Keeping the negative root.
- Forming the equation for time using speed × distance.

---

## Chapter 5 — Arithmetic Progressions (5 marks)

### 5.1 Derivation of the nth term

**Definition.** An **arithmetic progression (AP)** is a list of numbers in which each term is obtained by adding a fixed number d, the **common difference**, to the preceding term.

**Key facts**
1. First term a; d = a₂ − a₁; d can be positive, negative or zero.
2. Derivation: a₁ = a, a₂ = a + d, a₃ = a + 2d, …, so a_n = a + (n − 1)d.
3. Three-term AP: a − d, a, a + d; four-term: a − 3d, a − d, a + d, a + 3d.

**Rules**
- nth term: a_n = a + (n − 1)d. nth term from the end: l − (n − 1)d.

**Worked example.** Which term of 3, 7, 11, … is 99? 3 + (n − 1)4 = 99, n − 1 = 24, n = 25.

**Common errors**
- Using n instead of n − 1.
- Taking d as a_n − a_(n+1).

> **🧠 Mnemonic — nth term**
> **"a plus (n minus one) d"**
> a_n = a + (n − 1)d
> *Why it sticks:* from the first term only n − 1 steps of size d are taken.

### 5.2 Sum of the first n terms

**Definition.** S_n is the sum of the first n terms of an AP.

**Key facts**
1. S_n = (n/2)[2a + (n − 1)d].
2. If the last term l is known: S_n = (n/2)(a + l).
3. a_n = S_n − S_(n−1).

**Rules**
- Pick the (a, d) form when the last term is unknown; use (a + l) otherwise.

**Worked example.** Sum of first 20 terms of 3, 7, 11, …: a = 3, d = 4: S₂₀ = 10[6 + 76] = 820. Sum of first 100 natural numbers: (100/2)(1 + 100) = 5050.

**Common errors**
- Using (a + l) when l is not the nth term.
- Confusing S_n with a_n.

> **🧠 Mnemonic — sum of an AP**
> **"Half n, two a plus n-minus-one d"**
> S_n = (n/2)[2a + (n − 1)d]
> *Why it sticks:* average of first and last term times the count.

### 5.3 Applications

**Definition.** Real-life situations with a constant increase or decrease (savings, instalments, seating rows, stacks of logs, prizes) are modelled as APs.

**Key facts**
1. Identify a, d and whether the question asks for a term or a sum.
2. Negative n or a fractional n has no meaning: reject it.

**Rules**
- Write a, d, n; apply a_n or S_n.

**Worked example.** A person saves ₹100 in month 1 and ₹20 more each month. Savings in 12 months: a = 100, d = 20: S₁₂ = 6[200 + 220] = ₹2520.

**Common errors**
- Treating a compound increase as an AP (APs add the same amount).
- Quadratic equations arising from S_n = given: forgetting to reject the negative root of n.


---

## Chapter 6 — Triangles (4 marks)

### 6.1 Similar figures

**Definition.** Two polygons with the same number of sides are **similar** if (i) their corresponding angles are equal and (ii) their corresponding sides are in the same ratio (proportion). Similar figures have the same shape but not necessarily the same size.

**Key facts**
1. All circles are similar; all squares are similar; all equilateral triangles are similar. Congruent figures are similar, but similar figures need not be congruent.
2. **Basic Proportionality Theorem (Thales):** a line drawn parallel to one side of a triangle, meeting the other two sides at distinct points, divides those sides in the same ratio. The converse is also true.
3. The mid-point theorem is a special case.

**Rules**
- In △ABC, if DE ∥ BC with D on AB and E on AC: AD/DB = AE/EC.

**Worked example.** DE ∥ BC, AD = 2 cm, DB = 3 cm, AE = 4 cm. AD/DB = AE/EC gives 2/3 = 4/EC, so EC = 6 cm.

**Common errors**
- Pairing wrong parts: AD/AB = AE/EC is incorrect (correct: AD/DB = AE/EC or AD/AB = AE/AC).
- Assuming two figures are similar just because their angles are equal (true for triangles, false for other polygons such as a square and a rectangle).

### 6.2 Criteria for similarity — AAA

**Definition.** **AAA (AA) criterion**: if in two triangles the corresponding angles are equal, the triangles are similar.

**Key facts**
1. If two angles are equal, the third is automatically equal, hence the "AA" form.
2. The corresponding sides are then proportional.

**Rules**
- △ABC ~ △PQR if ∠A = ∠P, ∠B = ∠Q, ∠C = ∠R; write vertices in matching order.

**Worked example.** In △ABC and △PQR, ∠A = ∠P = 50° and ∠B = ∠Q = 60°. So ∠C = ∠R = 70° and △ABC ~ △PQR by AA.

**Common errors**
- Writing the similarity in the wrong vertex order.
- Forgetting that "AAA" proves similarity, not congruence.

> **🧠 Mnemonic — similarity tests**
> **"AAA, SSS, SAS — never SSA"**
> AAA (AA) — equal angles
> SSS — three sides proportional
> SAS — two sides proportional with the included angle equal
> *Why it sticks:* same list as congruence tests, with "proportional" replacing "equal" for sides.

### 6.3 Criteria for similarity — SSS

**Definition.** **SSS criterion**: if the three sides of one triangle are proportional to the three sides of another, then the two triangles are similar (and their angles are equal).

**Key facts**
1. AB/PQ = BC/QR = CA/RP.
2. Compare the smallest with the smallest and the longest with the longest.

**Rules**
- Compute the three ratios; they must all be equal.

**Worked example.** Triangles with sides 3, 4, 5 and 6, 8, 10: 3/6 = 4/8 = 5/10 = 1/2, so they are similar.

**Common errors**
- Pairing the wrong sides (unsorted sides).
- Using only two ratios.

### 6.4 Criteria for similarity — SAS

**Definition.** **SAS criterion**: if one angle of a triangle equals one angle of another and the sides including these angles are proportional, the triangles are similar.

**Key facts**
1. The angle must be the **included** angle (between the proportional sides).
2. SSA (two sides and a non-included angle) is not a valid test.

**Rules**
- AB/PQ = AC/PR and ∠A = ∠P ⇒ △ABC ~ △PQR.

**Worked example.** AB = 6, AC = 9, ∠A = 40° and PQ = 4, PR = 6, ∠P = 40°. 6/4 = 9/6 = 3/2 and the included angles are equal, so △ABC ~ △PQR.

**Common errors**
- Using a non-included angle.
- Matching sides in the wrong order.

### 6.5 Areas of similar triangles

**Definition.** The **ratio of the areas** of two similar triangles is equal to the square of the ratio of their corresponding sides.

**Key facts**
1. It also equals the square of the ratio of corresponding altitudes, medians or angle bisectors, and perimeters' ratio squared.
2. Areas in ratio a² : b² means sides in ratio a : b.

**Rules**
- If △ABC ~ △PQR: ar(ABC)/ar(PQR) = (AB/PQ)² = (BC/QR)² = (CA/RP)².

**Worked example.** Areas 64 cm² and 121 cm²; a side of the first is 15.4 cm. (side ratio)² = 64/121, so ratio = 8/11, and the corresponding side of the second = 15.4 × 11/8 = 21.175 cm.

**Common errors**
- Not squaring the ratio, or squaring when comparing sides.
- Comparing triangles that are not similar.

> **🧠 Mnemonic — area ratio**
> **"Areas go as squares of sides"**
> ratio of areas = (ratio of sides)²
> *Why it sticks:* area is two-dimensional, so the scale factor is used twice.

### 6.6 Pythagoras theorem and its converse

**Definition.** **Pythagoras theorem**: in a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides. **Converse**: if in a triangle the square of one side equals the sum of the squares of the other two, the angle opposite the first side is a right angle.

**Key facts**
1. Proved by drawing the perpendicular from the right-angle vertex to the hypotenuse, which creates two triangles similar to the whole and to each other.
2. Common triples: 3-4-5, 5-12-13, 8-15-17, 7-24-25.
3. Used for diagonals, altitudes of equilateral triangles and ladder problems.

**Rules**
- Right angle at B: AC² = AB² + BC².
- Converse: test with the longest side as the hypotenuse.

**Worked example.** A ladder 10 m long reaches a window 8 m high. Distance of foot from the wall = √(100 − 64) = 6 m. Is a triangle with sides 7, 24, 25 right-angled? 49 + 576 = 625 = 25², yes.

**Common errors**
- Applying it to a non-right triangle.
- Putting a leg, not the longest side, on the left of the equation in the converse.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> each triple satisfies a² + b² = c²
> *Why it sticks:* in 3-4-5, 5-12-13 and 7-24-25 the hypotenuse is exactly one more than the middle number.

---

## Chapter 7 — Circles (6 marks)

### 7.1 Tangent to a circle at a point of contact

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point, called the **point of contact**. A **secant** meets the circle at two points.

**Key facts**
1. At any point of a circle there is exactly one tangent.
2. **Theorem 1:** the tangent at any point of a circle is perpendicular to the radius through the point of contact.
3. The perpendicular to a tangent at the point of contact passes through the centre.

**Rules**
- If OP is the radius and PT the tangent at P, then ∠OPT = 90°.

**Worked example.** From the centre O, OP = 5 cm radius, the tangent at P, and OQ = 13 cm to a point Q on the tangent: PQ = √(169 − 25) = 12 cm.

**Common errors**
- Forgetting the 90° at the point of contact.
- Saying a tangent meets the circle twice.

### 7.2 Number of tangents from a point

**Definition.** The number of tangents that can be drawn to a circle depends on the position of the point relative to the circle.

**Key facts**
1. Point inside the circle: no tangent.
2. Point on the circle: exactly one tangent.
3. Point outside the circle: exactly two tangents.

**Rules**
- Two parallel tangents can be drawn to a circle at the ends of a diameter.

**Worked example.** A point is 6 cm from the centre of a circle of radius 5 cm: outside, so 2 tangents. A point at 3 cm: inside, 0 tangents.

**Common errors**
- Assuming a tangent from an interior point exists.
- Counting more than 2 tangents from an external point.

> **🧠 Mnemonic — number of tangents**
> **"In 0, On 1, Out 2"**
> inside the circle — 0 tangents
> on the circle — 1 tangent
> outside the circle — 2 tangents
> *Why it sticks:* the position word and the number rise together.

### 7.3 Lengths of tangents

**Definition.** The **length of a tangent** from an external point is the distance from the point to the point of contact.

**Key facts**
1. **Theorem 2:** the lengths of tangents drawn from an external point to a circle are equal.
2. The centre lies on the bisector of the angle between the two tangents.
3. A quadrilateral circumscribing a circle has AB + CD = AD + BC; a parallelogram circumscribing a circle is a rhombus.
4. Angle between the tangents and angle at the centre (∠AOB) are supplementary.

**Rules**
- Tangent length PT = √(OP² − r²).

**Worked example.** Q is 25 cm from the centre of a circle of radius 7 cm. PQ = √(625 − 49) = 24 cm.

**Common errors**
- Using OP (distance to the centre) as the tangent length.
- Assuming the angle at the points of contact of a secant is 90°.

> **🧠 Mnemonic — tangent theorems**
> **"Perp and Equal"**
> Perpendicular to the radius at the point of contact
> Equal lengths from an external point
> *Why it sticks:* two theorems, two words.

### 7.4 Related constructions

**Definition.** The **construction of a tangent** to a circle from an external point: draw the circle, join the external point P to the centre O, bisect OP at M, draw a circle with centre M and radius MO; it cuts the given circle at A and B, and PA and PB are the tangents.

**Key facts**
1. The angle in a semicircle is 90°, so ∠OAP = 90°, which makes PA a tangent.
2. Tangent at a point on the circle: join the centre to the point and draw the perpendicular at the point.
3. The Constructions chapter as such is not a separate heading in the RJ mark scheme; the listed sub-topic is "related constructions" under Circles.

**Rules**
- Steps: join OP → bisect OP (M) → circle (M, MO) → mark A, B → join PA, PB.

**Worked example.** Draw tangents from a point P at 8 cm from the centre of a circle of radius 3 cm. Each tangent length = √(64 − 9) = √55 ≈ 7.4 cm; measure to check the constructed length.

**Common errors**
- Not bisecting OP exactly.
- Drawing the auxiliary circle with a radius other than MO (= MP).

> ⚠️ Unverified — the RJ syllabus lists "related constructions" without naming them; tangent from an external point is the standard NCERT construction and is the one covered here.

---

## Chapter 8 — Coordinate Geometry (7 marks)

### 8.1 Distance formula

**Definition.** The **distance** between P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ.

**Key facts**
1. Derived from Pythagoras on the right triangle with legs |x₂ − x₁| and |y₂ − y₁|.
2. Distance of P(x, y) from the origin = √(x² + y²).
3. Points on the x-axis have y = 0; on the y-axis x = 0.

**Rules**
- PQ = √[(x₂ − x₁)² + (y₂ − y₁)²].
- Collinear: AB + BC = AC. Equilateral: three equal sides. Right triangle: a² + b² = c². Parallelogram: diagonals bisect each other. Rhombus: all sides equal. Square: all sides and diagonals equal.

**Worked example.** Show A(1, 7), B(4, 2), C(−1, −1), D(−4, 4) form a square. AB = BC = CD = DA = √34; AC = BD = √68. All sides and both diagonals are equal, so ABCD is a square.

**Common errors**
- Forgetting the square root or the squares.
- Declaring a square without checking diagonals.

> **🧠 Mnemonic — distance formula**
> **"Difference of X squared, difference of Y squared, then Root"**
> square each coordinate difference, add, take root
> *Why it sticks:* Pythagoras on the grid.

### 8.2 Section formula (internal division)

**Definition.** A point P divides AB **internally** in the ratio m : n if P lies on AB with AP : PB = m : n.

**Key facts**
1. Midpoint is m = n = 1.
2. Trisection points use 1 : 2 and 2 : 1.
3. To find an unknown ratio, take k : 1 and solve from one coordinate.

**Rules**
- P = ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)).
- Midpoint: ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example.** Point dividing A(4, −3), B(8, 5) in the ratio 3 : 1: x = (24 + 4)/4 = 7, y = (15 − 3)/4 = 3, P(7, 3). Ratio in which the x-axis divides (2, −3) and (5, 6): put y = 0: (6k − 3)/(k + 1) = 0, k = 1/2, so 1 : 2.

**Common errors**
- Pairing m with x₁ instead of x₂.
- Forgetting the denominator m + n.

> **🧠 Mnemonic — section formula crossing**
> **"M with the far end, N with the near end"**
> m multiplies (x₂, y₂); n multiplies (x₁, y₁); divide by m + n
> *Why it sticks:* the larger share pulls P towards the far end.

### 8.3 Area of a triangle from coordinates

**Definition.** The **area of a triangle** with vertices A(x₁, y₁), B(x₂, y₂), C(x₃, y₃) is found directly from the coordinates.

**Key facts**
1. Area is always taken as a positive value (use the absolute value).
2. Area = 0 means the three points are collinear.
3. For a quadrilateral, split it into two triangles.

**Rules**
- Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.

**Worked example.** A(1, −1), B(−4, 6), C(−3, −5): ½|1(6 + 5) + (−4)(−5 + 1) + (−3)(−1 − 6)| = ½|11 + 16 + 21| = 24 sq. units. For (1, 2), (4, 6), (x, 10) to be collinear the area must be 0: 1(6 − 10) + 4(10 − 2) + x(2 − 6) = 0, −4 + 32 − 4x = 0, x = 7.

**Common errors**
- Leaving a negative answer.
- Swapping the order inside the brackets.

> **🧠 Mnemonic — area formula**
> **"x times next y minus next-next y, cyclically, half, mod"**
> ½ | x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂) |
> *Why it sticks:* the subscripts rotate 1-2-3, 2-3-1, 3-1-2.

---

## Chapter 9 — Introduction to Trigonometry (8 marks)

### 9.1 Trigonometric ratios of an acute angle

**Definition.** In a right triangle with acute angle A: sin A = opposite/hypotenuse, cos A = adjacent/hypotenuse, tan A = opposite/adjacent; cosec A, sec A, cot A are their reciprocals.

**Key facts**
1. Opposite and adjacent are relative to the chosen angle; hypotenuse is opposite the right angle.
2. Ratios depend only on the angle, not on the size of the triangle.
3. sin A and cos A lie between 0 and 1; sec A and cosec A are at least 1.

**Rules**
- sin A = P/H, cos A = B/H, tan A = P/B; cosec A = H/P, sec A = H/B, cot A = B/P.
- If one ratio is given, draw the triangle and get the third side by Pythagoras.

**Worked example.** tan A = 3/4: P = 3, B = 4, H = 5. sin A = 3/5, sec A = 5/4.

**Common errors**
- Mixing opposite and adjacent when the reference angle changes.
- Treating "sin A" as sin × A.

> **🧠 Mnemonic — the three ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* a chant; reciprocals are flipped fractions.

### 9.2 Trigonometric ratios of 0°, 30°, 45°, 60°, 90°

**Definition.** The **standard angles** have exact values of the ratios that must be memorised.

**Key facts**
1. tan 90° and sec 90° are not defined; cot 0° and cosec 0° are not defined.
2. As the angle goes 0° to 90°, sin increases 0 → 1, cos decreases 1 → 0.
3. 45-45-90 triangle sides 1 : 1 : √2; 30-60-90 triangle sides 1 : √3 : 2.

**Rules**

| Angle | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Worked example.** 2 tan² 45° + cos² 30° − sin² 60° = 2 + 3/4 − 3/4 = 2.

**Common errors**
- Swapping sin and cos columns.
- Writing tan 90° = 0 or ∞ as a value.

> **🧠 Mnemonic — sin table**
> **"0, 1, 2, 3, 4 under root, over 2"**
> sin = √0/2, √1/2, √2/2, √3/2, √4/2 for 0°, 30°, 45°, 60°, 90°; cos is the reverse
> *Why it sticks:* a counting pattern 0 to 4.

### 9.3 Relationships between the ratios

**Definition.** The six ratios are connected by reciprocal and quotient relations.

**Key facts**
1. cosec A = 1/sin A; sec A = 1/cos A; cot A = 1/tan A.
2. tan A = sin A / cos A; cot A = cos A / sin A.
3. If one ratio is known, all others can be found.

**Rules**
- sin A · cosec A = 1; cos A · sec A = 1; tan A · cot A = 1.

**Worked example.** If sin A = 5/13: cos A = 12/13, tan A = 5/12, cot A = 12/5, sec A = 13/12, cosec A = 13/5.

**Common errors**
- Writing sec A = 1/sin A.
- Mixing up which ratio is the reciprocal of which.

> **🧠 Mnemonic — reciprocal pairs**
> **"Sin-Cosec, Cos-Sec, Tan-Cot"**
> sin ↔ cosec, cos ↔ sec, tan ↔ cot
> *Why it sticks:* the "co" does not pair with the "co": cos pairs with sec.

### 9.4 Trigonometric identities

**Definition.** A **trigonometric identity** is an equation true for every value of the angle for which both sides are defined.

**Key facts**
1. All three come from P² + B² = H² divided by H², B² or P².
2. Prove an identity by working on the more complicated side and converting to sin and cos.
3. Never cross-multiply across the equals sign.

**Rules**
- sin²A + cos²A = 1; 1 + tan²A = sec²A; 1 + cot²A = cosec²A.

**Worked example.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1. LHS = sec²A × (1 − sin²A) = sec²A cos²A = 1.

**Common errors**
- Writing 1 + cot²A = sec²A.
- Cancelling terms across a sum.

> **🧠 Mnemonic — the three identities**
> **"t-s, c-c"**
> sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec²
> *Why it sticks:* tangent pairs with secant, cotangent with cosecant.

### 9.5 Trigonometric ratios of complementary angles

**Definition.** Two angles are **complementary** if their sum is 90°; ratios of A and 90° − A are related.

**Key facts**
1. Applies only to acute angles in the textbook.
2. A "co-ratio" of an angle equals the ratio of its complement.

**Rules**
- sin(90° − A) = cos A; cos(90° − A) = sin A; tan(90° − A) = cot A; cot(90° − A) = tan A; sec(90° − A) = cosec A; cosec(90° − A) = sec A.

**Worked example.** sin 67° + cos 75° = cos 23° + sin 15°. tan 26° · tan 64° = tan 26° · cot 26° = 1.

**Common errors**
- Thinking sin(90° − A) = sin A.
- Pairing tan with sec.

> **🧠 Mnemonic — complement flips the "co"**
> **"Co means complement"**
> sin ↔ cos, tan ↔ cot, sec ↔ cosec when the angle becomes 90° − A
> *Why it sticks:* the "co" in cosine is literally "co-sine", the sine of the complement.

---

## Chapter 10 — Some Applications of Trigonometry (5 marks)

### 10.1 Heights and distances

**Definition.** **Heights and distances** problems use right triangles to find an unknown height or distance from a measured angle and a known length. The **line of sight** is the line from the observer's eye to the object.

**Key facts**
1. Draw a neat figure, mark the right angle, the known angle and the known sides.
2. If observer's eye height is given, add it to the computed height.
3. Two observation points give two equations (subtract or equate the common height).

**Rules**
- Height = distance × tan(elevation).

**Worked example.** A tower casts a shadow of 30 m when the sun's elevation is 30°: h = 30 tan 30° = 30/√3 = 10√3 ≈ 17.3 m.

**Common errors**
- Misdrawing the figure.
- Rounding √3 too early.

> **🧠 Mnemonic — choosing the ratio**
> **"What you have and what you want"**
> height and base — tan; height and slant — sin; base and slant — cos
> *Why it sticks:* SOH-CAH-TOA as a decision rule.

### 10.2 Angle of elevation and angle of depression

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object **above** the observer's eye. The **angle of depression** is the angle between the horizontal and the line of sight to an object **below** the observer's eye.

**Key facts**
1. Both are measured from the horizontal, never from the vertical.
2. The angle of elevation of the observer from the object equals the angle of depression of the object from the observer (alternate angles).

**Rules**
- Elevation: look up from the observer. Depression: look down from the top.

**Worked example.** From the top of a 50 m building the angle of depression of a car is 45°. Horizontal distance = 50/tan 45° = 50 m.

**Common errors**
- Measuring depression from the vertical.
- Using the angle at the object instead of at the observer.

### 10.3 Problems limited to angles of 30°, 45° and 60°

**Definition.** Board problems use only the standard angles, so exact values of tan 30° = 1/√3, tan 45° = 1 and tan 60° = √3 are used.

**Key facts**
1. For two angles 30° and 60° on the same line, the nearer distance is half of the farther.
2. If a tower's top subtends 45°, height = distance.
3. Values: sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2.

**Rules**
- Double application: h = x tan 60° and h = (x + d) tan 30°.

**Worked example.** Elevation of a tower's top is 30° from P and 60° from Q, 20 m closer on the same line. h = x√3 and h = (x + 20)/√3, so 3x = x + 20, x = 10, h = 10√3 ≈ 17.3 m.

**Common errors**
- Using decimals too early.
- Using the angle for the wrong triangle.


---

## Chapter 11 — Areas Related to Circles (5 marks)

### 11.1 Area of a circle

**Definition.** The **area of a circle** of radius r is πr²; its **circumference** (perimeter) is 2πr.

**Key facts**
1. Use π = 22/7 unless told otherwise.
2. A ring (annulus) between radii R and r has area π(R² − r²).
3. Distance moved by a wheel in one revolution = circumference; revolutions = distance / circumference.

**Rules**
- Area = πr²; circumference = 2πr; semicircle area = ½πr²; semicircle perimeter = πr + 2r.

**Worked example.** Wheel of diameter 70 cm: circumference = 22/7 × 70 = 220 cm. In 1 km (100000 cm): 100000/220 ≈ 454.5 revolutions.

**Common errors**
- Using diameter as radius.
- Forgetting the diameter in a semicircle's perimeter.

### 11.2 Area of sectors and segments

**Definition.** A **sector** is the region enclosed by two radii and the arc between them; a **segment** is the region between a chord and its arc.

**Key facts**
1. A quadrant is a sector of 90°; a semicircle a sector of 180°.
2. Minor sector has angle θ < 180°; the major sector's angle is 360° − θ.
3. Perimeter of a sector = arc length + 2r.

**Rules**
- Arc length = (θ/360°) × 2πr.
- Area of sector = (θ/360°) × πr².
- Area of segment = area of sector − area of triangle formed by the radii and chord; for θ = 90° triangle = r²/2; for θ = 60° triangle = (√3/4)r².

**Worked example.** Sector radius 14 cm, angle 60°: area = (1/6)(22/7)(196) = 102.67 cm²; arc = (1/6)(2)(22/7)(14) = 14.67 cm. Segment for 60° and r = 6: (1/6)π36 − (√3/4)36 = 6π − 9√3 ≈ 3.26 cm².

**Common errors**
- Forgetting to subtract the triangle for a segment.
- Using 180 instead of 360.

> **🧠 Mnemonic — arc and sector**
> **"Theta over 360 times the whole"**
> arc = (θ/360) × circumference; sector = (θ/360) × area of circle
> *Why it sticks:* a sector is a fraction of the whole circle.

### 11.3 Areas of combinations of plane figures

**Definition.** A **combination** (shaded region, design, track, flower bed) is formed by adding or removing circles, sectors, triangles, squares and rectangles.

**Key facts**
1. Shaded area = area of bigger figure − area(s) of the smaller one(s), or a sum of parts.
2. Name each part and its dimensions before computing.
3. Convert units before adding.

**Rules**
- Area of square = a²; rectangle = lb; triangle = ½bh; equilateral triangle = (√3/4)a².

**Worked example.** A square of side 14 cm with a circle of diameter 14 cm inscribed: shaded = 196 − (22/7)(49) = 196 − 154 = 42 cm².

**Common errors**
- Adding when the figure should be subtracted.
- Using the diameter for a sector's radius.

---

## Chapter 12 — Surface Areas and Volumes (6 marks)

### 12.1 Surface areas and volumes of combinations of solids

**Definition.** The **curved surface area (CSA)** excludes flat bases; the **total surface area (TSA)** includes them; the **volume** is the space occupied. For a **combination** of solids (cone on a hemisphere, cylinder with hemispherical ends, a cube with a hemispherical cavity) add volumes and add only the exposed surfaces.

**Key facts**
1. Joined faces are not counted in the surface area of a combination.
2. Slant height of a cone: l = √(r² + h²).
3. Convert all dimensions to the same unit.

**Rules**

| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cuboid | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube | 4a² | 6a² | a³ |
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(r + l) | ⅓πr²h |
| Sphere | 4πr² | 4πr² | 4/3 πr³ |
| Hemisphere | 2πr² | 3πr² | 2/3 πr³ |

**Worked example.** Cone of height 12 cm and radius 5 cm on a hemisphere of radius 5 cm: volume = ⅓π25(12) + ⅔π125 = 100π + 250π/3 = 550π/3 ≈ 575.9 cm³. Exposed surface = cone CSA π(5)(13) + hemisphere CSA 2π(25) = 65π + 50π = 115π.

**Common errors**
- Using vertical height instead of slant height in cone CSA.
- Counting the joining circle twice.

> **🧠 Mnemonic — cone and sphere volumes**
> **"One-third for pointed, four-thirds for round"**
> cone = ⅓πr²h; sphere = 4/3 πr³; hemisphere = 2/3 πr³
> *Why it sticks:* pointed solids take a third of the cylinder; the hemisphere is half the sphere.

### 12.2 Conversion of one solid into another

**Definition.** When a solid is melted and recast into another shape, or liquid is poured from one container to another, the **volume is conserved**.

**Key facts**
1. Volume of original = volume of new solid(s) (number of small solids = big volume ÷ small volume).
2. Surface area is not conserved.
3. Water flowing through a pipe: volume = cross-section area × length (speed × time).

**Rules**
- n × (volume of one small solid) = volume of the large solid.

**Worked example.** A metal sphere of radius 3 cm is melted into a wire of radius 0.1 cm. 4/3 π 27 = π(0.01) L, so L = 3600 cm = 36 m.

**Common errors**
- Equating surface areas.
- Mixing cm and m.

### 12.3 Frustum of a cone

**Definition.** A **frustum of a cone** is the portion of a cone left when a smaller cone is cut off by a plane parallel to the base. With radii r₁ and r₂ (r₁ > r₂), height h and slant height l:

**Key facts**
1. Examples: bucket, glass tumbler, lampshade.
2. l = √(h² + (r₁ − r₂)²).
3. A bucket (open at top) has CSA + area of the bottom only.

**Rules**
- Volume = (πh/3)(r₁² + r₂² + r₁r₂).
- CSA = πl(r₁ + r₂).
- TSA = πl(r₁ + r₂) + πr₁² + πr₂².

**Worked example.** Frustum with r₁ = 8 cm, r₂ = 2 cm, h = 8 cm: l = √(64 + 36) = 10 cm; CSA = π × 10 × 10 = 100π cm²; volume = (π × 8/3)(64 + 4 + 16) = (8π/3)(84) = 224π cm³.

**Common errors**
- Using h instead of l in the CSA.
- Forgetting that a bucket has only one base.

> ⚠️ Unverified — frustum of a cone appears in the RJ list for this session but has been removed from the national rationalised syllabus; confirm with the board's current Anudeshika if a question depends on it.

---

## Chapter 13 — Statistics (13 marks)

### 13.1 Mean of grouped data

**Definition.** The **mean** of grouped data is the sum of (class mark × frequency) divided by total frequency. The **class mark** is (upper limit + lower limit)/2.

**Key facts**
1. Three methods: direct, assumed mean, step-deviation.
2. Choose assumed mean a near the middle class mark; class width h is common to all classes.
3. Statistics carries 13 marks in the RJ paper, the heaviest chapter.

**Rules**
- Direct: mean = Σ f x / Σ f.
- Assumed mean: mean = a + Σ f d / Σ f, d = x − a.
- Step-deviation: mean = a + h × Σ f u / Σ f, u = (x − a)/h.

**Worked example.** Classes 0-10, 10-20, 20-30 with f = 4, 6, 10: x = 5, 15, 25; Σfx = 20 + 90 + 250 = 360; Σf = 20; mean = 18.

**Common errors**
- Using class limits instead of class marks.
- Forgetting to multiply by h in step-deviation.

> **🧠 Mnemonic — three mean formulas**
> **"Direct, Assumed, Step: D-A-S"**
> D — Σfx / Σf; A — a + Σfd / Σf; S — a + h Σfu / Σf
> *Why it sticks:* the formulas grow in shortcut power in that order.

### 13.2 Median of grouped data

**Definition.** The **median** is the middle value; for grouped data it is estimated using cumulative frequency (cf) and the median class (the class where cf first reaches or exceeds n/2).

**Key facts**
1. Classes must be continuous (convert 10-19, 20-29 to 9.5-19.5, 19.5-29.5).
2. n = Σ f.

**Rules**
- Median = l + [(n/2 − cf)/f] × h, where l = lower limit of the median class, cf = cumulative frequency of the class before it, f = its frequency, h = class width.

**Worked example.** Classes 0-10, 10-20, 20-30, 30-40 with f = 5, 8, 12, 5 (n = 30): n/2 = 15; cf = 5, 13, 25, 30; median class 20-30; median = 20 + (15 − 13)/12 × 10 = 21.67.

**Common errors**
- Using the cf of the median class itself.
- Not making classes continuous.

### 13.3 Mode of grouped data

**Definition.** The **mode** is the most frequent value; for grouped data it is estimated from the **modal class** (the class with the highest frequency).

**Key facts**
1. Empirical relation: 3 Median = Mode + 2 Mean.
2. A distribution can be bimodal.

**Rules**
- Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h, f₁ = frequency of modal class, f₀ = class before, f₂ = class after.

**Worked example.** Same data: modal class 20-30 (f₁ = 12, f₀ = 8, f₂ = 5): mode = 20 + (4/11) × 10 = 23.64.

**Common errors**
- Swapping f₀ and f₂.
- Using the median class as the modal class.

> **🧠 Mnemonic — empirical relation**
> **"Mode = 3 Median − 2 Mean"**
> 3 Median = Mode + 2 Mean
> *Why it sticks:* three medians balance one mode and two means.

### 13.4 Cumulative frequency graph (ogive)

**Definition.** A **cumulative frequency curve (ogive)** is a graph of cumulative frequency against the class limits. A **less-than ogive** plots cf against upper limits; a **more-than ogive** plots against lower limits.

**Key facts**
1. Less-than ogive rises left to right; more-than ogive falls left to right.
2. The point of intersection of the two ogives gives the median (its x-coordinate).
3. Alternatively, locate n/2 on the cf axis, go across to the curve, then down to the x-axis.

**Rules**
- Plot points (upper limit, cf) and join with a smooth curve; start with (lower limit of first class, 0).

**Worked example.** Marks: less than 10: 5; less than 20: 13; less than 30: 25; less than 40: 30. Plot (10,5), (20,13), (30,25), (40,30); n/2 = 15 lies between 20 and 30; read x ≈ 21.7 as the median.

**Common errors**
- Plotting with class marks rather than limits.
- Not starting from zero.

---

## Chapter 14 — Probability (4 marks)

### 14.1 Classical definition

**Definition.** The **classical (theoretical) probability** of an event E, when all outcomes are equally likely, is P(E) = (number of favourable outcomes) / (total number of outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1; sure event = 1; impossible event = 0.
2. P(E) + P(not E) = 1.
3. Sample space: coin 2; die 6; two coins 4; two dice 36; deck 52.
4. Deck: 4 suits of 13; 26 red; 12 face cards; 4 aces.

**Rules**
- P(E) = n(E)/n(S); P(not E) = 1 − P(E).

**Worked example.** P(red face card from a deck) = 6/52 = 3/26; P(not an ace) = 1 − 4/52 = 12/13.

**Common errors**
- Writing a ratio (3:5) instead of a fraction (3/8).
- Giving probability above 1 or negative.

> **🧠 Mnemonic — probability**
> **"Favourable over Total, between Zero and One"**
> P = favourable / total; 0 ≤ P ≤ 1; P + P(not) = 1
> *Why it sticks:* a chance cannot be less than nothing or more than everything.

### 14.2 Simple problems on single events

**Definition.** Problems on a **single event**: one die, one coin, one card, one ball drawn from a bag, or a spinner.

**Key facts**
1. List total outcomes first.
2. Primes up to 6: 2, 3, 5 (1 is not prime).
3. "At random" means equally likely.

**Rules**
- Count favourable and total, then divide and simplify.

**Worked example.** A die is thrown once. P(prime) = 3/6 = 1/2. A bag has 3 red and 5 blue balls: P(blue) = 5/8, P(red) = 3/8, and the two sum to 1.

**Common errors**
- Counting 1 as prime.
- Forgetting that drawing without replacement changes the total.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Euclid's lemma | "Dividend = Divisor × Quotient + Remainder" | a — dividend, b — divisor, q — quotient, r — remainder (r < b) |
| 2 | steps of the irrationality proof | A-S-D-C | A — Assume √p = a/b, co-prime; S — Square both sides: p b² = a²; D — p Divides a, then p divides b; C — Contradiction with co-prime |
| 3 | which power for HCF and LCM | HCF-LOW, LCM-HIGH | H — HCF takes the lowest power of common primes; L — LCM takes the largest power of all primes |
| 4 | sum and product of zeroes | "Minus B by A, C by A" | −b/a — sum of zeroes; c/a — product of zeroes |
| 5 | consistency of a pair | "Different = One, Same = Many, Almost same = None" | a₁/a₂ ≠ b₁/b₂ — one solution; all three ratios equal — infinitely many; first two equal, third different — none |
| 6 | cross-multiplication pattern | "x over (b c), y over (c a), one over (a b)" — each time cross, then subtract | x — b₁c₂ − b₂c₁; y — c₁a₂ − c₂a₁; 1 — a₁b₂ − a₂b₁ |
| 7 | quadratic formula song | "x equals minus b, plus or minus the square root, of b squared minus four a c, all over two a" | −b ± √(b² − 4ac) over 2a |
| 8 | nature of roots | "Positive: Two, Zero: One (twice), Negative: None" | D > 0 — two real distinct roots; D = 0 — one repeated real root; D < 0 — no real roots |
| 9 | nth term | "a plus (n minus one) d" | a_n = a + (n − 1)d |
| 10 | sum of an AP | "Half n, two a plus n-minus-one d" | S_n = (n/2)[2a + (n − 1)d] |
| 11 | similarity tests | "AAA, SSS, SAS — never SSA" | AAA (AA) — equal angles; SSS — three sides proportional; SAS — two sides proportional with the included angle equal |
| 12 | area ratio | "Areas go as squares of sides" | ratio of areas = (ratio of sides)² |
| 13 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | each triple satisfies a² + b² = c² |
| 14 | number of tangents | "In 0, On 1, Out 2" | inside the circle — 0 tangents; on the circle — 1 tangent; outside the circle — 2 tangents |
| 15 | tangent theorems | "Perp and Equal" | Perpendicular to the radius at the point of contact; Equal lengths from an external point |
| 16 | distance formula | "Difference of X squared, difference of Y squared, then Root" | square each coordinate difference, add, take root |
| 17 | section formula crossing | "M with the far end, N with the near end" | m multiplies (x₂, y₂); n multiplies (x₁, y₁); divide by m + n |
| 18 | area formula | "x times next y minus next-next y, cyclically, half, mod" | ½ / x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂) / |
| 19 | the three ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse; CAH — Cosine = Adjacent / Hypotenuse; TOA — Tangent = Opposite / Adjacent |
| 20 | sin table | "0, 1, 2, 3, 4 under root, over 2" | sin = √0/2, √1/2, √2/2, √3/2, √4/2 for 0°, 30°, 45°, 60°, 90°; cos is the reverse |
| 21 | reciprocal pairs | "Sin-Cosec, Cos-Sec, Tan-Cot" | sin ↔ cosec, cos ↔ sec, tan ↔ cot |
| 22 | the three identities | "t-s, c-c" | sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec² |
| 23 | complement flips the "co" | "Co means complement" | sin ↔ cos, tan ↔ cot, sec ↔ cosec when the angle becomes 90° − A |
| 24 | choosing the ratio | "What you have and what you want" | height and base — tan; height and slant — sin; base and slant — cos |
| 25 | arc and sector | "Theta over 360 times the whole" | arc = (θ/360) × circumference; sector = (θ/360) × area of circle |
| 26 | cone and sphere volumes | "One-third for pointed, four-thirds for round" | cone = ⅓πr²h; sphere = 4/3 πr³; hemisphere = 2/3 πr³ |
| 27 | three mean formulas | "Direct, Assumed, Step: D-A-S" | D — Σfx / Σf; A — a + Σfd / Σf; S — a + h Σfu / Σf |
| 28 | empirical relation | "Mode = 3 Median − 2 Mean" | 3 Median = Mode + 2 Mean |
| 29 | probability | "Favourable over Total, between Zero and One" | P = favourable / total; 0 ≤ P ≤ 1; P + P(not) = 1 |

---

## Sources
- Parent syllabus: `01-School/Class-10/State/RJ-Rajasthan/RJ_Class-10.md`, section 3.3 (marks per chapter as listed there).
- NCERT, *Mathematics — Textbook for Class X*.
- Board of Secondary Education, Rajasthan (Ajmer), syllabus portal: https://rajeduboard.rajasthan.gov.in/
- Adapted in part from the CBSE Class 10 Mathematics notes in this repository, restructured to the RJ chapter and sub-topic list.
