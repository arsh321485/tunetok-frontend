---
notes_for: school|MZ|Class-09
board: MBSE
level: Class 9 (Secondary)
subject: Mathematics
textbook: Learning Maths — Bilingual Textbook for Class 9 (Frank Educational Aids, Noida)
session: 2026-27
mnemonic_count: 40
last_written: 2026-10-06
---

# Mizoram (MBSE) Class 9 — Mathematics: Complete Study Notes
*Based on the syllabus in `../MZ_Class-09.md` §3.3 · Textbook: Learning Maths — Bilingual Textbook for Class 9*

## How to use these notes
Each `##` heading is a unit as named in the parent syllabus; each `###` is a named sub-topic. Read Definition, learn Rules, redo the Worked example on paper. Every mnemonic is marked with the brain symbol and collected in the Master List at the end.

> ⚠️ Unverified — unit-wise marks weightage is not published in the parent syllabus, so none is given here. Chapter numbering in the prescribed textbook was not confirmed; notes follow the syllabus table.

---

## Unit I — Number System

### 1.1 Irrational numbers as non-terminating non-repeating decimals
**Definition.** An **irrational number** is a number that cannot be written as p/q (p, q integers, q ≠ 0); its decimal expansion is **non-terminating and non-repeating**.

**Key facts**
1. Rational numbers have decimals that either terminate (1/4 = 0.25) or repeat (1/3 = 0.333…).
2. Examples of irrationals: √2, √3, √5, π, 0.1010010001…
3. Sum/product of a rational (non-zero) and an irrational is irrational.
4. √n is irrational when n is not a perfect square.

**Rules**
- Terminating or recurring decimal → rational; neither → irrational.
- A recurring decimal 0.ab̄ is converted: let x = 0.7878…, 100x − x = 78, x = 78/99 = 26/33.

**Worked example.** Classify 22/7 and π. 22/7 = 3.142857142857… repeats, so it is rational (only an approximation of π). π = 3.14159265… never repeats, so irrational.

**Common errors**
- Treating 22/7 as equal to π. It is only an approximation.
- Calling 0.101010… irrational; it repeats, so it is rational.
- (Syllabus note: *proving* a number irrational is excluded.)

> **🧠 Mnemonic — what makes a decimal irrational**
> **NNR = "No-No-Repeat"**
> N — Non-terminating (never ends)
> N — Non-repeating (no block recurs)
> R — Real but not Rational
> *Why it sticks:* an irrational says "no" twice and never repeats itself.

### 1.2 Real numbers and the real number line
**Definition.** The **real numbers** R are all rational and irrational numbers together; every real number corresponds to exactly one point on the **real number line**, and every point to one real number.

**Key facts**
1. N ⊂ W ⊂ Z ⊂ Q ⊂ R.
2. Between any two reals there are infinitely many rationals and irrationals.
3. Syllabus restriction: represent irrationals on the line only for **√2, √3, √5**.

**Rules — locating √2, √3, √5 (spiral method)**
- √2: draw right triangle with legs 1 and 1 from 0; hypotenuse = √2; swing an arc to the line.
- √3: on the √2 length draw a perpendicular of length 1; hypotenuse = √(2+1) = √3.
- √5: use legs 2 and 1 (or continue the spiral): √(4+1) = √5.

**Worked example.** Mark √5. Take OA = 2 units on the line, AB = 1 perpendicular at A. OB² = 4 + 1 = 5, so OB = √5. With centre O and radius OB, arc to the line gives √5.

**Common errors**
- Starting the spiral from a point other than 0.
- Assuming a point on the line between two decimals must be rational.

> **🧠 Mnemonic — chain of number sets**
> **"Naughty Wizards Zap Quiet Rats"**
> N — Natural
> W — Whole
> Z — Integers (Zahlen)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each set sits inside the next, like nested boxes in this order.

### 1.3 Surds and rationalisation of surds
**Definition.** A **surd** is an irrational root of a rational number, written √[n]{a} (e.g. √2, ∛5). **Rationalisation** removes the surd from a denominator by multiplying with a suitable factor.

**Key facts**
1. √a × √b = √(ab); √a / √b = √(a/b) (a, b > 0).
2. (√a + √b)(√a − √b) = a − b.
3. √a × √a = a.
4. √4, √9 are not surds (rational values).

**Rules**
- 1/√a = √a/a.
- 1/(√a + √b) = (√a − √b)/(a − b).
- Multiply numerator and denominator by the **conjugate**.

**Worked example.** Rationalise 1/(3 + √2).
Multiply by (3 − √2)/(3 − √2): numerator 3 − √2; denominator 9 − 2 = 7. Answer (3 − √2)/7.

**Common errors**
- Multiplying only the denominator.
- Writing √a + √b = √(a+b).
- Wrong sign in the conjugate.

> **🧠 Mnemonic — rationalising a binomial denominator**
> **"FLIP the sign"**
> F — Find the conjugate
> L — Like-for-like: multiply the numerator by it too
> I — Identity (a+b)(a−b)
> P — Produce a² − b², rational
> *Why it sticks:* flipping the middle sign is the one move that cancels the surd.

### 1.4 Sets — revision; representation, equal sets, subsets, power set, universal set
**Definition.** A **set** is a well-defined collection of distinct objects. A **subset** A ⊆ B means every element of A is in B. The **power set** P(A) is the set of all subsets of A. The **universal set** U contains all elements under discussion.

**Key facts**
1. Representation: roster form {1, 2, 3}; set-builder form {x : x is a natural number < 4}.
2. **Equal sets:** A = B if A ⊆ B and B ⊆ A (same elements).
3. Empty set ∅ is a subset of every set.
4. If n(A) = m, then number of subsets = 2^m; proper subsets = 2^m − 1.
5. Union A ∪ B, intersection A ∩ B, complement A′ = U − A.

**Worked example.** A = {a, b, c}. P(A) = {∅, {a}, {b}, {c}, {a,b}, {a,c}, {b,c}, {a,b,c}}; 2³ = 8 subsets.

**Common errors**
- Forgetting ∅ and A itself in the power set.
- Writing {1,2} ∈ A instead of ⊆.
- Counting repeated elements, e.g. {1,1,2} has 2 elements.

> **🧠 Mnemonic — subsets count**
> **"Two to the Members"**
> 2 — base always 2
> to — raised to
> Members — number of elements n
> *Why it sticks:* each element has two choices — in or out — so 2 × 2 × … n times.

---

## Unit II — Commercial Mathematics

### 2.1 Compound interest — yearly and half-yearly; growth and depreciation
**Definition.** **Compound interest (CI)** is interest calculated on the principal plus interest already accumulated.

**Key facts**
1. Syllabus restriction: conversion period ≤ 4, rates 4%, 5% or 10%.
2. CI = A − P.

**Rules**
- Yearly: A = P(1 + r/100)ⁿ.
- Half-yearly: A = P(1 + r/200)^(2n) (rate halved, periods doubled).
- Growth (population etc.): A = P(1 + r/100)ⁿ.
- Depreciation: A = P(1 − r/100)ⁿ.

**Worked example.** CI on ₹10,000 at 10% p.a. for 2 years, yearly. A = 10000 × 1.1² = 10000 × 1.21 = ₹12,100. CI = ₹2,100.

**Common errors**
- Using n years in the half-yearly formula without doubling.
- Reporting A as CI.
- Using (1 + r) instead of (1 + r/100).

> **🧠 Mnemonic — compound-interest formula pieces**
> **"A Pays Rent Nightly"**
> A — Amount
> P — Principal
> R — Rate (÷100)
> N — Number of periods (as a power)
> *Why it sticks:* A = P(1 + R/100)^N — the sentence lists the letters in the order they appear.

### 2.2 Ratio and proportion — direct variation, simple word problems
**Definition.** A **ratio** a : b compares two quantities of the same kind. **Proportion** states two ratios are equal: a : b = c : d. In **direct variation**, y increases (decreases) as x increases (decreases) with y/x constant.

**Key facts**
1. In a : b :: c : d, a and d are **extremes**, b and c **means**.
2. Product of extremes = product of means: ad = bc.
3. Direct variation: y = kx, k constant.

**Worked example.** 8 pens cost ₹40. Cost of 20 pens? Direct variation: 8/40 = 20/x → x = 40 × 20 / 8 = ₹100.

**Common errors**
- Treating inverse situations (workers vs days) as direct.
- Mixing units inside a ratio.

> **🧠 Mnemonic — extremes and means**
> **"EM-EM: Ends Multiply = Middles Multiply"**
> E — Extremes (outer terms)
> M — Means (inner terms)
> *Why it sticks:* the outer pair and inner pair have equal products — cross-multiplication.

### 2.3 Cost of Living Index — weighted aggregate method
**Definition.** The **Cost of Living Index (CLI)** measures the change in the price of a basket of goods relative to a base period.

**Rules (weighted aggregate method only)**
- CLI = (Σ p₁w / Σ p₀w) × 100, where p₀ = base price, p₁ = current price, w = weight (quantity or importance).

**Worked example.** Items: rice (w = 5, p₀ = 20, p₁ = 24), dal (w = 2, p₀ = 60, p₁ = 75). Σp₀w = 100 + 120 = 220. Σp₁w = 120 + 150 = 270. CLI = 270/220 × 100 = 122.7.

**Common errors**
- Forgetting to multiply price by weight.
- Swapping base and current prices (gives < 100 when prices rose).

> **🧠 Mnemonic — which price goes on top**
> **"New over Old"**
> New — current-year prices × weights (numerator)
> Old — base-year prices × weights (denominator)
> *Why it sticks:* an index above 100 means prices rose, so the new total must be on top.

### 2.4 Sales tax — computation including inverse problems
**Definition.** **Sales tax** is a tax charged on the sale of goods, added to the marked (list) price.

**Rules**
- Tax = (rate/100) × price.
- Bill amount = price + tax = price × (1 + rate/100).
- **Inverse:** price = bill ÷ (1 + rate/100).

**Worked example.** A shirt is billed ₹1,120 with 12% sales tax. Price = 1120 ÷ 1.12 = ₹1,000; tax = ₹120.

**Common errors**
- Subtracting 12% of the bill to get the price (it should be divided by 1.12).
- Applying tax before a discount instead of after.

> **🧠 Mnemonic — direction of the tax calculation**
> **"Times to add, Divide to undo"**
> Times — price × (1 + r/100) gives the bill
> Divide — bill ÷ (1 + r/100) gives the price
> *Why it sticks:* the inverse operation of multiplication is division, exactly what an inverse problem asks.

---

## Unit III — Algebra

### 3.1 Polynomials — definition in one variable, coefficients, terms, zero polynomial
**Definition.** A **polynomial in one variable x** is an expression aₙxⁿ + … + a₁x + a₀ where exponents are non-negative integers and aᵢ are real **coefficients**. Each aᵢxⁱ is a **term**. The **zero polynomial** is the constant 0.

**Key facts**
1. x + 1/x and √x + 2 are **not** polynomials (negative / fractional powers).
2. A non-zero constant (e.g. 7) is a polynomial of degree 0.
3. The zero polynomial has no defined degree.

**Worked example.** In 3x³ − 5x + 2: terms 3x³, −5x, 2; coefficients 3, −5, 2 (coefficient of x² is 0).

**Common errors**
- Treating 1/x as a term of a polynomial.
- Saying degree of the zero polynomial is 0.

> **🧠 Mnemonic — what a polynomial may not contain**
> **"No Roots, No Bottoms"**
> Roots — no variable under a root sign (fractional powers)
> Bottoms — no variable in a denominator (negative powers)
> *Why it sticks:* only whole-number powers of x survive.

### 3.2 Degree; constant, linear, quadratic, cubic; monomials, binomials, trinomials
**Definition.** The **degree** is the highest power of the variable with non-zero coefficient.

**Key facts**
| Degree | Name | Example |
|---|---|---|
| 0 | Constant | 5 |
| 1 | Linear | 2x + 3 |
| 2 | Quadratic | x² − 4x + 1 |
| 3 | Cubic | x³ − 1 |

By number of terms: 1 term **monomial**, 2 **binomial**, 3 **trinomial**.

**Worked example.** 4x³ − x + 7 is a cubic trinomial.

**Common errors**
- Reading degree from the first-written term rather than the highest power.
- Confusing the degree of a polynomial with the number of its terms.

> **🧠 Mnemonic — names by degree**
> **"Cats Like Quiet Cushions"**
> C — Constant (0)
> L — Linear (1)
> Q — Quadratic (2)
> C — Cubic (3)
> *Why it sticks:* the initials run in increasing degree 0, 1, 2, 3.

### 3.3 Factors and multiples; zeros/roots of a polynomial
**Definition.** If p(x) = q(x)·r(x), then q(x) and r(x) are **factors** and p(x) is a **multiple**. A **zero** (root) of p(x) is a number a such that p(a) = 0.

**Key facts**
1. A linear polynomial ax + b has exactly one zero: −b/a.
2. A polynomial of degree n has at most n zeros.
3. A constant non-zero polynomial has no zero.

**Worked example.** Zero of p(x) = 2x − 6: 2x − 6 = 0, x = 3; check p(3) = 0.

**Common errors**
- Forgetting the sign: zero of x + 5 is −5.
- Saying every polynomial has a zero among the reals.

> **🧠 Mnemonic — zero of a linear polynomial**
> **"Minus b over a"**
> b — the constant term
> a — the coefficient of x
> *Why it sticks:* ax + b = 0 gives x = −b/a — say it as a chant.

### 3.4 Remainder Theorem
**Definition.** **Remainder Theorem:** if p(x) is divided by (x − a), the remainder is p(a).

**Rules**
- For (x + a): remainder p(−a). For (ax − b): remainder p(b/a).
- Statement and motivation only (proof not required).

**Worked example.** Remainder when x³ + 3x² + 3x + 1 is divided by x + 2: p(−2) = −8 + 12 − 6 + 1 = −1.

**Common errors**
- Substituting +2 for divisor x + 2.
- Mixing up remainder and quotient.

> **🧠 Mnemonic — which value to substitute**
> **"Set the divisor to zero"**
> Divisor — x − a
> Zero — solve x − a = 0, so x = a
> Substitute — put that x in p(x)
> *Why it sticks:* the divisor's own zero is the number you plug in.

### 3.5 Factor Theorem
**Definition.** **Factor Theorem:** (x − a) is a factor of p(x) if and only if p(a) = 0.

**Proof (statement and proof required).** By the Remainder Theorem, p(x) = (x − a)q(x) + p(a). If p(a) = 0 then p(x) = (x − a)q(x), so (x − a) is a factor. Conversely if (x − a) is a factor, p(x) = (x − a)q(x) gives p(a) = 0.

**Worked example.** Show x − 1 divides x³ − 6x² + 11x − 6: p(1) = 1 − 6 + 11 − 6 = 0. Yes.

**Common errors**
- Testing only one direction.
- Trying a value that does not divide the constant term first (candidates are factors of the constant term).

> **🧠 Mnemonic — Factor Theorem in one line**
> **"Zero remainder, Factor winner"**
> Zero remainder — p(a) = 0
> Factor — then (x − a) is a factor
> *Why it sticks:* it is the Remainder Theorem's special case with remainder 0.

### 3.6 Factorisation of ax² + bx + c and of cubic polynomials by the Factor Theorem
**Definition.** **Factorisation** writes a polynomial as a product of lower-degree polynomials.

**Rules**
- **Splitting the middle term:** find two numbers with sum b and product ac.
- Cubics: find a root a by trial (±factors of the constant term), divide by (x − a), then factorise the quadratic quotient.

**Worked example.** Factorise 6x² + 5x − 6. ac = −36; numbers with sum 5: 9 and −4. 6x² + 9x − 4x − 6 = 3x(2x + 3) − 2(2x + 3) = (2x + 3)(3x − 2).

Cubic: x³ − 6x² + 11x − 6, p(1) = 0 so (x − 1) is a factor; quotient x² − 5x + 6 = (x − 2)(x − 3). Result (x − 1)(x − 2)(x − 3).

**Common errors**
- Choosing the pair with the right product but wrong sum.
- Stopping before the quadratic quotient is fully factorised.

> **🧠 Mnemonic — splitting the middle term**
> **"Sum is B, Product is AC"**
> Sum — two numbers add to b
> Product — they multiply to a × c
> *Why it sticks:* Sum goes with the middle (B), Product with the ends (AC).

### 3.7 Identities — (x+y+z)², (x±y)³, x³±y³, x³+y³+z³−3xyz and their use in factorisation
**Definition.** An **identity** is an equation true for all values of the variables.

**Rules**
- (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx
- (x + y)³ = x³ + y³ + 3xy(x + y); (x − y)³ = x³ − y³ − 3xy(x − y)
- x³ + y³ = (x + y)(x² − xy + y²); x³ − y³ = (x − y)(x² + xy + y²)
- x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)
- If x + y + z = 0, then x³ + y³ + z³ = 3xyz.

**Worked example.** Factorise 8a³ + 27b³ = (2a)³ + (3b)³ = (2a + 3b)(4a² − 6ab + 9b²).

**Common errors**
- Sign slips in the quadratic factor of x³ ± y³.
- Dropping the middle cross terms.

> **🧠 Mnemonic — signs in the sum/difference of cubes**
> **"SOAP"**
> S — Same sign as the original in the first bracket
> O — Opposite sign in the second bracket (middle term)
> A — Always positive last term
> P — Positive: y² is added
> *Why it sticks:* x³ + y³ = (x + y)(x² − xy + y²): same, opposite, always positive.

### 3.8 G.C.D. and L.C.M. of polynomials by factorisation
**Definition.** The **GCD (HCF)** of polynomials is the highest-degree polynomial dividing all of them. The **LCM** is the lowest-degree polynomial divisible by all.

**Rules**
- Factorise each polynomial completely.
- GCD = product of common factors with the **lowest** powers (and gcd of numeric coefficients).
- LCM = product of all factors with the **highest** powers.
- For two polynomials, GCD × LCM = product of the polynomials.

**Worked example.** p = x² − 1 = (x − 1)(x + 1); q = x² + 2x + 1 = (x + 1)². GCD = x + 1. LCM = (x − 1)(x + 1)².

**Common errors**
- Taking highest power for the GCD.
- Leaving a factor uncancelled because the polynomial was not fully factorised.

> **🧠 Mnemonic — GCD vs LCM powers**
> **"GL: Group Lowest, Largest Lot"**
> G — GCD takes the lowest powers of common factors
> L — LCM takes the largest (highest) powers of all factors
> *Why it sticks:* G pairs with "low", L with "large".

### 3.9 Linear equations in two variables — recall of one variable
**Definition.** A **linear equation in one variable** has form ax + b = 0 (a ≠ 0) with one solution x = −b/a.

**Key facts**
1. Same operation on both sides keeps balance.
2. Transposition changes sign.

**Worked example.** 3x − 7 = 11 → 3x = 18 → x = 6.

**Common errors**
- Forgetting to apply the operation to both sides.
- Sign errors on transposing.

> **🧠 Mnemonic — solving one-variable equations**
> **"BAL: Balance Always Level"**
> B — Brackets expand first
> A — Add/subtract to isolate x term
> L — Last, divide by the coefficient
> *Why it sticks:* a balance scale stays level only if both sides get the same change.

### 3.10 Infinitely many solutions and ordered pairs
**Definition.** A **linear equation in two variables** is ax + by + c = 0 (a, b not both 0). A solution is an **ordered pair (x, y)** satisfying it; there are **infinitely many**.

**Key facts**
1. (a, b) ≠ (b, a) in general: order matters.
2. Each solution is a point on the line of the equation.

**Worked example.** x + 2y = 6: (0, 3), (2, 2), (6, 0) are solutions; pick any x and solve for y.

**Common errors**
- Treating the equation as having a single answer.
- Writing the pair as (y, x).

> **🧠 Mnemonic — order in an ordered pair**
> **"X comes before Y in the alphabet"**
> X — first number (horizontal)
> Y — second number (vertical)
> *Why it sticks:* alphabetical order fixes the order of the pair.

### 3.11 Systems of linear equations
**Definition.** A **system** is two linear equations in the same two variables; a solution satisfies both.

**Key facts**
1. Lines intersect at one point: unique solution.
2. Lines coincide: infinitely many solutions.
3. Lines parallel: no solution.

**Worked example.** x + y = 5 and x − y = 1 meet at (3, 2): 3 + 2 = 5, 3 − 2 = 1.

**Common errors**
- Checking the solution in only one equation.
- Thinking parallel lines have a common solution.

> **🧠 Mnemonic — three outcomes for two lines**
> **"One, Many, None"**
> One — intersecting lines
> Many — coincident lines
> None — parallel lines
> *Why it sticks:* three counts for three line positions.

### 3.12 Solution by substitution
**Definition.** **Substitution method:** express one variable in terms of the other from one equation and substitute into the second.

**Rules**
1. Solve one equation for x (or y).
2. Substitute in the other equation.
3. Solve the single-variable equation.
4. Back-substitute, then verify.

**Worked example.** 2x + y = 7; x − y = 2. From the second, x = y + 2. Then 2(y + 2) + y = 7 → 3y = 3 → y = 1, x = 3.

**Common errors**
- Substituting back into the same equation you rearranged (it gives 0 = 0).
- Sign errors when expanding brackets.

> **🧠 Mnemonic — steps of substitution**
> **"Pick, Plug, Pop, Prove"**
> Pick — isolate a variable
> Plug — substitute in the other equation
> Pop — solve for the remaining variable
> Prove — verify in both equations
> *Why it sticks:* four P-words, four steps.

### 3.13 Simple word problems
**Definition.** A **word problem** is translated into equations by naming unknowns and forming relations.

**Rules**
- Let unknowns be x, y; translate each sentence into one equation; solve; check against the story.

**Worked example.** The sum of two numbers is 50 and their difference is 10. x + y = 50, x − y = 10 → x = 30, y = 20.

**Common errors**
- Not writing what x and y represent.
- Giving the answer without units.

> **🧠 Mnemonic — word-problem routine**
> **"NEST"**
> N — Name the unknowns
> E — Equations from sentences
> S — Solve
> T — Test against the story
> *Why it sticks:* a nest holds all four steps together.

---

## Unit IV — Geometry

### 4.1 Lines and angles — 8 results on parallel lines and transversals
**Definition.** A **transversal** is a line cutting two or more lines at distinct points.

**Key facts — the results**
1. Linear pair axiom: angles of a linear pair sum to 180°.
2. If two lines intersect, vertically opposite angles are equal.
3. Parallel lines + transversal: corresponding angles are equal (and conversely).
4. Parallel lines + transversal: alternate interior angles are equal (and conversely).
5. Parallel lines + transversal: interior angles on the same side are supplementary (and conversely).
6. Lines parallel to the same line are parallel to each other.
7. Angle sum of a triangle = 180°.
8. Exterior angle of a triangle = sum of the two interior opposite angles.

**Worked example.** In triangle ABC, ∠A = 50°, ∠B = 60°. Exterior angle at C = 50° + 60° = 110°; ∠C = 70°, and 70° + 110° = 180°.

**Common errors**
- Applying parallel-line results when the lines are not parallel.
- Calling co-interior angles equal (they sum to 180°).

> **🧠 Mnemonic — angle pairs with parallel lines**
> **"F, Z, C"**
> F — Corresponding angles (F-shape): equal
> Z — Alternate angles (Z-shape): equal
> C — Co-interior angles (C-shape): add to 180°
> *Why it sticks:* the letter shape traced on the diagram names the pair.

### 4.2 Triangles — 6 congruence and isosceles results
**Definition.** Two triangles are **congruent** if all corresponding sides and angles are equal.

**Key facts**
1. **SAS:** two sides and the included angle.
2. **ASA** (and AAS): two angles and a side.
3. **SSS:** three sides.
4. **RHS:** right angle, hypotenuse, one side.
5. Angles opposite equal sides are equal (isosceles).
6. Sides opposite equal angles are equal.

**Worked example.** In triangle ABC, AB = AC, AD bisects ∠A meeting BC at D. Triangles ABD and ACD: AB = AC, ∠BAD = ∠CAD, AD common; SAS gives ∆ABD ≅ ∆ACD, so ∠B = ∠C.

**Common errors**
- Using "SSA" (not a valid criterion except as RHS).
- Matching vertices in the wrong order.

> **🧠 Mnemonic — valid congruence criteria**
> **"SAS, ASA, SSS, RHS — and never ASS"**
> SAS — side, included angle, side
> ASA — angle, side, angle
> SSS — three sides
> RHS — right angle, hypotenuse, side
> *Why it sticks:* the list of four is the whole allowed set; "SSA" is the one not on it.

### 4.3 Concurrent lines in a triangle — angle bisectors, perpendicular bisectors, medians (2:1), altitudes
**Definition.** Lines that pass through one point are **concurrent**.

**Key facts**
| Lines | Meeting point | Property |
|---|---|---|
| Angle bisectors | **Incentre** | Equidistant from the sides; centre of incircle |
| Perpendicular bisectors of sides | **Circumcentre** | Equidistant from vertices; centre of circumcircle |
| Medians | **Centroid** | Divides each median 2 : 1 from the vertex |
| Altitudes | **Orthocentre** | — |

**Worked example.** Median AD = 12 cm; centroid G divides AG : GD = 2 : 1, so AG = 8 cm, GD = 4 cm.

**Common errors**
- Putting the 2 part next to the side rather than the vertex.
- Mixing incentre and circumcentre.

> **🧠 Mnemonic — four triangle centres**
> **"I Can Make Orange"**
> I — Incentre = angle bisectors
> C — Circumcentre = perpendicular bisectors
> M — Medians = centroid
> O — Orthocentre = altitudes
> *Why it sticks:* the initials I, C, M, O follow the four line types in order.

### 4.4 Quadrilaterals and parallelograms — 7 results, mid-point theorem, triangle inequalities
**Definition.** A **parallelogram** is a quadrilateral with both pairs of opposite sides parallel.

**Key facts**
1. Diagonal divides a parallelogram into two congruent triangles.
2. Opposite sides equal; opposite angles equal.
3. Diagonals bisect each other.
4. Quadrilateral with a pair of opposite sides equal and parallel is a parallelogram.
5. Diagonals of a rectangle are equal and bisect each other.
6. Diagonals of a rhombus bisect each other at right angles; of a square they are equal and bisect at right angles.
7. **Mid-point theorem:** the line joining the mid-points of two sides of a triangle is parallel to the third side and half of it; **converse:** the line through the mid-point of one side parallel to another bisects the third.
8. **Triangle inequality:** sum of any two sides > third; the greater side is opposite the greater angle.

**Worked example.** In ∆ABC, D and E are mid-points of AB and AC; BC = 10 cm. Then DE ∥ BC and DE = 5 cm.

**Common errors**
- Using the mid-point theorem when the points are not both mid-points.
- Saying rectangle diagonals are perpendicular.

> **🧠 Mnemonic — diagonals of special quadrilaterals**
> **"RR-S: Rectangle Equal, Rhombus Right, Square Both"**
> Rectangle — diagonals equal
> Rhombus — diagonals at right angles
> Square — both equal and at right angles
> *Why it sticks:* the square inherits both properties.

### 4.5 Area — parallelograms and triangles on the same base between the same parallels
**Definition.** Figures on the same base and between the same parallels lie between the same two parallel lines with the base on one of them.

**Key facts**
1. Parallelograms on the same base and between the same parallels have equal area.
2. Area of a parallelogram = base × height.
3. Triangles on the same base between the same parallels have equal area.
4. Area of a triangle = ½ × base × height.
5. A triangle's area is half that of a parallelogram on the same base between the same parallels.
6. Triangles with equal areas and the same base have equal corresponding altitudes.

**Worked example.** Parallelogram ABCD with area 60 cm² and triangle ABE on base AB with E on CD: area of ∆ABE = 30 cm².

**Common errors**
- Using the slant side instead of the perpendicular height.
- Forgetting "same parallels" in the conditions.

> **🧠 Mnemonic — conditions for equal area**
> **"Same Base, Same Parallels"**
> Same base — one common side
> Same parallels — apexes on one parallel line
> *Why it sticks:* repeating "same, same" reminds you both conditions are needed.

### 4.6 Constructions — 5 constructions (ruler and compasses only)
**Definition.** A **construction** is a geometric drawing using only an unmarked ruler and compasses (proofs not required).

**Key facts — the five**
1. Bisector of a given angle.
2. Perpendicular bisector of a line segment.
3. Angles of 60° and 90° (and so 30°, 45°).
4. A triangle given its base, sum of other two sides and one base angle.
5. A triangle given its perimeter and base angles.

> ⚠️ Unverified — the exact list of five constructions is not itemised in the parent syllabus; the above follows the standard Class 9 set.

**Worked example (angle bisector).** Draw arc from vertex cutting both arms at P, Q; from P and Q draw equal arcs meeting at R; ray from vertex through R bisects the angle.

**Common errors**
- Changing compass width between the two intersecting arcs.
- Erasing construction arcs.

> **🧠 Mnemonic — compass-only construction rule**
> **"Arc, Arc, Cross, Join"**
> Arc — arc from the vertex
> Arc — equal arcs from the two cut points
> Cross — they intersect
> Join — draw the line
> *Why it sticks:* the movements are the same for angle and segment bisectors.

### 4.7 Circles — 7 results on chords, subtended angles, perpendicular from the centre
**Definition.** A **circle** is the set of points at a fixed distance (radius) from a fixed point (centre). A **chord** joins two points of the circle.

**Key facts**
1. Equal chords subtend equal angles at the centre.
2. If angles subtended at the centre are equal, the chords are equal.
3. The perpendicular from the centre to a chord bisects the chord (and the converse).
4. Equal chords are equidistant from the centre (and conversely).
5. **One and only one circle** passes through three non-collinear points.
6. Angle subtended by an arc at the centre is double that at any point on the remaining circle.
7. Angles in the same segment of a circle are equal.

**Worked example.** Chord AB = 8 cm in a circle of radius 5 cm. Perpendicular from the centre bisects AB: 4 cm; distance = √(25 − 16) = 3 cm.

**Common errors**
- Applying the "double angle" result to a point on the minor arc.
- Forgetting the centre must be joined to chord ends.

> **🧠 Mnemonic — circle theorems list**
> **"E-E-P-E-1-D-S"**
> E — Equal chords, equal angles at centre
> E — Equal angles, equal chords (converse)
> P — Perpendicular from centre bisects chord
> E — Equal chords equidistant from centre
> 1 — One circle through three non-collinear points
> D — Double angle at centre
> S — Same segment, equal angles
> *Why it sticks:* seven letters for seven results, in textbook order.

---

## Unit V — Coordinate Geometry

### 5.1 Cartesian plane; coordinates of a point; terms and notation
**Definition.** The **Cartesian plane** is formed by a horizontal **x-axis** and vertical **y-axis** meeting at the **origin O(0, 0)**. A point is named by its **coordinates (x, y)**: **abscissa** x and **ordinate** y.

**Key facts**
1. The axes divide the plane into four **quadrants**.
2. Signs: I (+, +); II (−, +); III (−, −); IV (+, −).
3. Points on the x-axis: (x, 0); on the y-axis: (0, y).

**Worked example.** (−3, 4) lies in quadrant II: 3 units left, 4 up.

**Common errors**
- Swapping abscissa and ordinate.
- Placing a point on an axis in a quadrant.

> **🧠 Mnemonic — quadrant signs**
> **"Anticlockwise: PP, MP, MM, PM"**
> PP — quadrant I: x positive, y positive
> MP — quadrant II: x negative, y positive
> MM — quadrant III: both negative
> PM — quadrant IV: x positive, y negative
> *Why it sticks:* quadrants are numbered anticlockwise from top right; signs follow that walk.

### 5.2 Plotting points
**Definition.** **Plotting** locates a point from its coordinates.

**Rules**
1. Start at origin.
2. Move x units along the x-axis (right if positive, left if negative).
3. Move y units parallel to the y-axis.
4. Mark and label the point.

**Worked example.** Plot A(2, −3): 2 right, 3 down — quadrant IV.

**Common errors**
- Moving vertically first.
- Unequal scales on the axes.

> **🧠 Mnemonic — order of movement**
> **"Walk before you climb"**
> Walk — along x first (horizontal)
> Climb — then y (vertical)
> *Why it sticks:* you walk along a corridor before climbing the stairs.

### 5.3 Graph of linear equations — ax + by + c = 0 as y = mx + c
**Definition.** The graph of a linear equation in two variables is a **straight line**.

**Rules**
- Rearrange to y = mx + c (m = slope, c = y-intercept). Syllabus focus links this to the algebra unit.
- Make a table of at least 3 points; join with a straight line.
- Lines: y = k parallel to x-axis; x = k parallel to y-axis; y = mx passes through the origin.

**Worked example.** Draw 2x + y = 4. y = 4 − 2x: (0, 4), (1, 2), (2, 0). Join. Intersection with the axes: (0, 4) and (2, 0).

**Common errors**
- Plotting only two points and not checking with a third.
- Drawing a segment rather than an infinite line.

> **🧠 Mnemonic — slope-intercept**
> **"y = mx + c: My Xylophone Costs"**
> m — slope (steepness)
> x — the variable
> c — cuts the y-axis
> *Why it sticks:* c tells you where the line cuts the y-axis.

---

## Unit VI — Trigonometry

### 6.1 Trigonometric ratios — angles by rotation, positive and negative angles, ratios of an acute angle
**Definition.** An angle is formed by rotating a ray about its end-point; anticlockwise rotation gives a **positive** angle, clockwise a **negative** one. In a right triangle with acute angle θ:

**Rules**
- sin θ = opposite / hypotenuse; cos θ = adjacent / hypotenuse; tan θ = opposite / adjacent.
- cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.
- tan θ = sin θ / cos θ.

**Worked example.** Right triangle with sides 3, 4, 5; for the angle opposite 3: sin = 3/5, cos = 4/5, tan = 3/4.

**Common errors**
- Using the wrong side as "opposite" (it is relative to the angle).
- Taking a ratio greater than 1 for sin or cos (impossible for acute angles).

> **🧠 Mnemonic — SOH-CAH-TOA**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard chant says the three ratios in one breath.

### 6.2 Ratios of 0°, 30°, 45°, 60°, 90°
**Key facts**
| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Rules**
- sin θ = √k / 2 for k = 0, 1, 2, 3, 4 at 0°, 30°, 45°, 60°, 90°; cos is the same list reversed.
- tan = sin / cos.

**Worked example.** sin 30° cos 60° + sin 60° cos 30° = ½·½ + (√3/2)(√3/2) = ¼ + ¾ = 1.

**Common errors**
- Swapping sin 30° and cos 30°.
- Giving tan 90° = ∞ as a value; it is undefined.

> **🧠 Mnemonic — the sine row**
> **"0, 1, 2, 3, 4 — root over 2"**
> 0 → √0/2 = 0 (sin 0°)
> 1 → √1/2 = 1/2 (sin 30°)
> 2 → √2/2 = 1/√2 (sin 45°)
> 3 → √3/2 (sin 60°)
> 4 → √4/2 = 1 (sin 90°)
> *Why it sticks:* count 0 to 4 under a root, divide by 2; cosine reads the row backwards.

### 6.3 Finding all ratios from one; sides and angles of a right triangle
**Rules**
- Given one ratio, draw the right triangle, find the third side by Pythagoras (a² + b² = c²), then read the other ratios.
- To find an unknown side or angle, choose the ratio that links the known and unknown parts.

**Worked example.** If sin A = 5/13, adjacent = √(169 − 25) = 12, so cos A = 12/13, tan A = 5/12.

A ladder 10 m long makes 60° with the ground: height = 10 sin 60° = 5√3 ≈ 8.66 m.

**Common errors**
- Forgetting the square root in the Pythagoras step.
- Using calculator in the wrong mode (degrees vs radians).

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17"**
> 3-4-5 — 9 + 16 = 25
> 5-12-13 — 25 + 144 = 169
> 8-15-17 — 64 + 225 = 289
> *Why it sticks:* these three triples cover most exam triangles.

### 6.4 Trigonometric identities — very simple identity proofs
**Rules**
- sin²θ + cos²θ = 1
- 1 + tan²θ = sec²θ
- 1 + cot²θ = cosec²θ

**Worked example.** Prove (1 − sin²θ) sec²θ = 1. LHS = cos²θ × (1/cos²θ) = 1 = RHS.

**Common errors**
- Writing sin²θ as sin θ².
- Moving terms across the equals sign while proving (work on one side only).

> **🧠 Mnemonic — three identities**
> **"One plus the other is the square"**
> sin²+cos² — equals 1
> 1+tan² — equals sec²
> 1+cot² — equals cosec²
> *Why it sticks:* the "1 + something" always equals the square of the reciprocal of the first ratio (sec for tan, cosec for cot).

---

## Unit VII — Mensuration

### 7.1 Areas — area of a triangle by Hero's formula and its use for quadrilaterals
**Definition.** **Hero's formula** gives the area of a triangle from its three sides a, b, c, without needing the height.

**Rules**
- s = (a + b + c)/2.
- Area = √[s(s − a)(s − b)(s − c)] (stated without proof).
- For a quadrilateral, split along a diagonal into two triangles and add areas.

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84 cm².

**Common errors**
- Using the perimeter instead of the semi-perimeter.
- Dropping the final square root.

> **🧠 Mnemonic — Hero's formula**
> **"s, s-a, s-b, s-c: Square root of all four"**
> s — semi-perimeter
> s−a, s−b, s−c — the three slacks
> root — root of the product of the four
> *Why it sticks:* four factors under one root.

### 7.2 Surface areas and volumes — cubes, cuboids, spheres, hemispheres, cylinders, cones
**Key facts**
| Solid | CSA / LSA | TSA | Volume |
|---|---|---|---|
| Cube (side a) | 4a² | 6a² | a³ |
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, slant l) | πrl | πr(l + r) | ⅓πr²h |
| Sphere (r) | 4πr² | 4πr² | (4/3)πr³ |
| Hemisphere (r) | 2πr² | 3πr² | (2/3)πr³ |

**Rules**
- Slant height l = √(r² + h²).
- Use π = 22/7 unless told otherwise.
- Volume units are cubic; area units square.

**Worked example.** Cylinder r = 7 cm, h = 10 cm. CSA = 2 × 22/7 × 7 × 10 = 440 cm². Volume = 22/7 × 49 × 10 = 1,540 cm³.

**Common errors**
- Using h instead of l in cone surface area.
- Mixing units (m with cm).
- Using diameter as radius.

> **🧠 Mnemonic — volumes of round solids**
> **"Cylinder 1, Cone ⅓, Hemisphere ⅔, Sphere 4/3"**
> Cylinder — πr²h
> Cone — a third of the cylinder
> Hemisphere — two thirds πr³
> Sphere — four thirds πr³
> *Why it sticks:* the multipliers 1, ⅓, ⅔, 4/3 climb in a pattern of thirds.

---

## Unit VIII — Statistics and Probability

### 8.1 Statistics — introduction; collection and presentation of data
**Definition.** **Statistics** deals with collecting, organising, presenting, analysing and interpreting data. **Raw data** is unorganised; a **frequency** is the number of times an observation occurs.

**Key facts**
1. Presentation: tabular form, ungrouped and grouped frequency distributions.
2. **Bar graph** — equal-width bars with gaps.
3. **Histogram** — continuous class intervals, no gaps; with varying class widths, bar height = frequency ÷ class width × (smallest class width).
4. **Frequency polygon** — join mid-points of class tops (add classes of zero frequency at each end).
5. Class width = upper limit − lower limit; class mark = (upper + lower)/2.

**Worked example.** Class 10–20 has frequency 8 and width 10; class 20–40 has frequency 12 and width 20. With smallest width 10, adjusted height = 12/20 × 10 = 6.

**Common errors**
- Leaving gaps between histogram bars.
- Using frequency as height when widths differ.

> **🧠 Mnemonic — graphs of data**
> **"Bars Have gaps, Histograms Hug"**
> Bars — gaps, discrete data
> Histograms — touching, continuous classes
> Polygon — join mid-points
> *Why it sticks:* histograms "hug" their neighbours.

### 8.2 Mean, median and mode of ungrouped data
**Definition.** **Mean** = average; **median** = middle value of ordered data; **mode** = most frequent value.

**Rules**
- Mean = (sum of observations) / (number of observations).
- Median: n odd → the ((n+1)/2)th value; n even → average of the (n/2)th and (n/2 + 1)th values.
- Mode: highest frequency (may be none or many).
- Order data first for the median.

**Worked example.** Data 3, 5, 7, 7, 8, 10. Mean = 40/6 ≈ 6.67. Median = (7 + 7)/2 = 7. Mode = 7.

**Common errors**
- Not sorting before finding the median.
- Dividing by the number of distinct values, not total count.

> **🧠 Mnemonic — three averages**
> **"Mean is Mean, Median is Middle, Mode is Most"**
> Mean — add up and share (average)
> Median — middle after ordering
> Mode — most frequent
> *Why it sticks:* the M-words are alliterative, with their meanings built in.

### 8.3 Probability — history; repeated experiments and observed-frequency (empirical) approach
**Definition.** The **empirical probability** of an event E = (number of trials in which E happened) / (total number of trials).

**Key facts**
1. Probability lies between 0 and 1: 0 ≤ P(E) ≤ 1.
2. Impossible event has P = 0; sure event P = 1.
3. P(E) + P(not E) = 1.
4. Sum of probabilities of all outcomes of an experiment = 1.
5. With more trials, the empirical probability stabilises.
6. History: the subject began in the 16th–17th century from gambling problems (Cardano, Pascal, Fermat). Syllabus focus: empirical probability through real-life group activities.

**Worked example.** A coin tossed 100 times shows heads 54 times. P(head) = 54/100 = 0.54; P(tail) = 0.46.

**Common errors**
- Giving a probability greater than 1 or negative.
- Assuming 10 tosses must give exactly 5 heads.

> **🧠 Mnemonic — range of probability**
> **"Never Below Zero, Never Above One"**
> Zero — impossible event
> One — certain event
> Between — everything else
> *Why it sticks:* a rhyme sets the two walls of the probability scale.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | what makes a decimal irrational | NNR = "No-No-Repeat" | N — Non-terminating (never ends) ; N — Non-repeating (no block recurs) ; R — Real but not Rational |
| 2 | chain of number sets | "Naughty Wizards Zap Quiet Rats" | N — Natural ; W — Whole ; Z — Integers (Zahlen) ; Q — Rational (Quotient) ; R — Real |
| 3 | rationalising a binomial denominator | "FLIP the sign" | F — Find the conjugate ; L — Like-for-like: multiply the numerator by it too ; I — Identity (a+b)(a−b) ; P — Produce a² − b², rational |
| 4 | subsets count | "Two to the Members" | 2 — base always 2 ; to — raised to ; Members — number of elements n |
| 5 | compound-interest formula pieces | "A Pays Rent Nightly" | A — Amount ; P — Principal ; R — Rate (÷100) ; N — Number of periods (as a power) |
| 6 | extremes and means | "EM-EM: Ends Multiply = Middles Multiply" | E — Extremes (outer terms) ; M — Means (inner terms) |
| 7 | which price goes on top | "New over Old" | New — current-year prices × weights (numerator) ; Old — base-year prices × weights (denominator) |
| 8 | direction of the tax calculation | "Times to add, Divide to undo" | Times — price × (1 + r/100) gives the bill ; Divide — bill ÷ (1 + r/100) gives the price |
| 9 | what a polynomial may not contain | "No Roots, No Bottoms" | Roots — no variable under a root sign (fractional powers) ; Bottoms — no variable in a denominator (negative powers) |
| 10 | names by degree | "Cats Like Quiet Cushions" | C — Constant (0) ; L — Linear (1) ; Q — Quadratic (2) ; C — Cubic (3) |
| 11 | zero of a linear polynomial | "Minus b over a" | b — the constant term ; a — the coefficient of x |
| 12 | which value to substitute | "Set the divisor to zero" | Divisor — x − a ; Zero — solve x − a = 0, so x = a ; Substitute — put that x in p(x) |
| 13 | Factor Theorem in one line | "Zero remainder, Factor winner" | Zero remainder — p(a) = 0 ; Factor — then (x − a) is a factor |
| 14 | splitting the middle term | "Sum is B, Product is AC" | Sum — two numbers add to b ; Product — they multiply to a × c |
| 15 | signs in the sum/difference of cubes | "SOAP" | S — Same sign as the original in the first bracket ; O — Opposite sign in the second bracket (middle term) ; A — Always positive last term ; P — Positive: y² is added |
| 16 | GCD vs LCM powers | "GL: Group Lowest, Largest Lot" | G — GCD takes the lowest powers of common factors ; L — LCM takes the largest (highest) powers of all factors |
| 17 | solving one-variable equations | "BAL: Balance Always Level" | B — Brackets expand first ; A — Add/subtract to isolate x term ; L — Last, divide by the coefficient |
| 18 | order in an ordered pair | "X comes before Y in the alphabet" | X — first number (horizontal) ; Y — second number (vertical) |
| 19 | three outcomes for two lines | "One, Many, None" | One — intersecting lines ; Many — coincident lines ; None — parallel lines |
| 20 | steps of substitution | "Pick, Plug, Pop, Prove" | Pick — isolate a variable ; Plug — substitute in the other equation ; Pop — solve for the remaining variable ; Prove — verify in both equations |
| 21 | word-problem routine | "NEST" | N — Name the unknowns ; E — Equations from sentences ; S — Solve ; T — Test against the story |
| 22 | angle pairs with parallel lines | "F, Z, C" | F — Corresponding angles (F-shape): equal ; Z — Alternate angles (Z-shape): equal ; C — Co-interior angles (C-shape): add to 180° |
| 23 | valid congruence criteria | "SAS, ASA, SSS, RHS — and never ASS" | SAS — side, included angle, side ; ASA — angle, side, angle ; SSS — three sides ; RHS — right angle, hypotenuse, side |
| 24 | four triangle centres | "I Can Make Orange" | I — Incentre = angle bisectors ; C — Circumcentre = perpendicular bisectors ; M — Medians = centroid ; O — Orthocentre = altitudes |
| 25 | diagonals of special quadrilaterals | "RR-S: Rectangle Equal, Rhombus Right, Square Both" | Rectangle — diagonals equal ; Rhombus — diagonals at right angles ; Square — both equal and at right angles |
| 26 | conditions for equal area | "Same Base, Same Parallels" | Same base — one common side ; Same parallels — apexes on one parallel line |
| 27 | compass-only construction rule | "Arc, Arc, Cross, Join" | Arc — arc from the vertex ; Arc — equal arcs from the two cut points ; Cross — they intersect ; Join — draw the line |
| 28 | circle theorems list | "E-E-P-E-1-D-S" | E — Equal chords, equal angles at centre ; E — Equal angles, equal chords (converse) ; P — Perpendicular from centre bisects chord ; E — Equal chords equidistant from centre ; 1 — One circle through three non-collinear points ; D — Double angle at centre ; S — Same segment, equal angles |
| 29 | quadrant signs | "Anticlockwise: PP, MP, MM, PM" | PP quadrant I ; MP quadrant II ; MM quadrant III ; PM quadrant IV |
| 30 | order of movement | "Walk before you climb" | Walk — along x first (horizontal) ; Climb — then y (vertical) |
| 31 | slope-intercept | "y = mx + c: My Xylophone Costs" | m — slope (steepness) ; x — the variable ; c — cuts the y-axis |
| 32 | SOH-CAH-TOA | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse ; CAH — Cosine = Adjacent / Hypotenuse ; TOA — Tangent = Opposite / Adjacent |
| 33 | the sine row | "0, 1, 2, 3, 4 — root over 2" | 0 → √0/2 = 0 (sin 0°) ; 1 → √1/2 = 1/2 (sin 30°) ; 2 → √2/2 = 1/√2 (sin 45°) ; 3 → √3/2 (sin 60°) ; 4 → √4/2 = 1 (sin 90°) |
| 34 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17" | 3-4-5 — 9 + 16 = 25 ; 5-12-13 — 25 + 144 = 169 ; 8-15-17 — 64 + 225 = 289 |
| 35 | three identities | "One plus the other is the square" | sin²+cos² — equals 1 ; 1+tan² — equals sec² ; 1+cot² — equals cosec² |
| 36 | Hero's formula | "s, s-a, s-b, s-c: Square root of all four" | s — semi-perimeter ; s−a, s−b, s−c — the three slacks ; root — root of the product of the four |
| 37 | volumes of round solids | "Cylinder 1, Cone ⅓, Hemisphere ⅔, Sphere 4/3" | Cylinder — πr²h ; Cone — a third of the cylinder ; Hemisphere — two thirds πr³ ; Sphere — four thirds πr³ |
| 38 | graphs of data | "Bars Have gaps, Histograms Hug" | Bars — gaps, discrete data ; Histograms — touching, continuous classes ; Polygon — join mid-points |
| 39 | three averages | "Mean is Mean, Median is Middle, Mode is Most" | Mean — add up and share (average) ; Median — middle after ordering ; Mode — most frequent |
| 40 | range of probability | "Never Below Zero, Never Above One" | Zero — impossible event ; One — certain event ; Between — everything else |


---

## Sources
- Parent syllabus: `01-School/Class-09/State/MZ-Mizoram/MZ_Class-09.md` §3.3 (MBSE High School Curriculum 2009).
- Learning Maths — Bilingual Textbook for Class 9 (Frank Educational Aids, Noida), as prescribed in MBSE textbook list 2026-27.
- Standard secondary-level mathematics (NCERT Class 9/10 treatment of the same results).
