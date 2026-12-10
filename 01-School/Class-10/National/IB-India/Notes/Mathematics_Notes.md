---
notes_for: school|IB-India|Class-10
board: IB MYP (International Baccalaureate Middle Years Programme)
level: Class 10 (MYP Year 5) - Standard and Extended pathways
subject: Mathematics
textbook: None prescribed by the IB; school-selected MYP mathematics course books (Standard / Extended)
session: 2026-27
mnemonic_count: 18
last_written: 2026-10-07
---

# IB MYP Year 5 (Class 10) — Mathematics: Complete Study Notes
*Based on the syllabus in `../IB-India_Class-10.md` §4.2 · No single textbook is prescribed by the IB; these are standard textbook-level notes.*

## How to use these notes

The parent syllabus §4.2 lists four branches (Number, Algebra, Geometry and Trigonometry, Statistics and Probability), each with a **Standard** row and an **Extended — additional** row. Each branch below is a `##` unit; every item in both rows is its own `###` heading. Items taken from the Extended row are tagged **[Extended]**; all others are **[Standard]**. Extended students study Standard *and* Extended content. Mnemonic blocks are marked "Mnemonic" and collected in the Master List at the end.

> ⚠️ Unverified — The IB publishes the MYP mathematics *framework* (branches, criteria, key and related concepts) but not a detailed topic list or textbook; the topic scope here is the one given in the parent syllabus §4.2, which itself describes it as the MYP framework scope with some items "school-dependent". The depth, notation and ordering used in a particular school's course may differ. The IB-prescribed part is the four branches and the four criteria (A Knowing and understanding; B Investigating patterns; C Communicating; D Applying mathematics in real-life contexts); the specific topics are school-illustrative within that framework.

---

## Unit 1 — Number

### 1.1 Number sets [Standard]

**Definition.** A **number set** is a collection of numbers sharing a property. The main sets are: **ℕ** natural numbers {1, 2, 3, …}; **ℤ** integers {…, −2, −1, 0, 1, 2, …}; **ℚ** rational numbers (numbers expressible as a/b with a, b integers, b ≠ 0); **ℝ** real numbers (all points on the number line). Real numbers that are not rational are **irrational**.

**Key facts**
1. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ (each set sits inside the next). Whether 0 belongs to ℕ is a convention; many MYP courses write ℕ = {0, 1, 2, …} or use ℤ⁺ for positive integers. Check your school's convention.
2. Rational numbers have decimal expansions that terminate or recur; irrational numbers (π, √2, e) neither terminate nor recur.
3. A **prime** has exactly two factors (1 and itself); 1 is not prime.
4. Set notation: ∈ "is an element of", ∉ "is not an element of", ∪ union, ∩ intersection, ∅ empty set.

**Rules.** HCF = product of common prime factors (lowest powers); LCM = product of all prime factors (highest powers). HCF × LCM = product of the two numbers (for two numbers only).

**Worked example.** Find HCF and LCM of 36 and 60. 36 = 2² × 3²; 60 = 2² × 3 × 5. HCF = 2² × 3 = 12. LCM = 2² × 3² × 5 = 180. Check: 12 × 180 = 2160 = 36 × 60. ✓

**Common errors**
- Calling 0.333… irrational (it equals 1/3, rational).
- Treating √16 as irrational (it is 4).
- Listing 1 as a prime.

> **🧠 Mnemonic — nested number sets**
> **"Nice Warm Zesty Quiche Rolls"** (N W Z Q R)
> N — **N**atural
> W — **W**hole (natural with 0)
> Z — Integers (from German *Zahlen*, ℤ)
> Q — **Q**uotient (rational, a/b)
> R — **R**eal
> *Why it sticks:* each word is bigger than the one before, like Russian dolls growing outward from N to R.

### 1.2 Indices including negative and fractional [Standard]

**Definition.** An **index** (exponent) tells how many times a **base** is multiplied by itself: aⁿ = a × a × … × a (n factors).

**Key facts**
1. a⁰ = 1 (a ≠ 0).
2. a⁻ⁿ = 1/aⁿ (a ≠ 0). A negative index means reciprocal, not a negative number.
3. a^(1/n) = ⁿ√a; a^(m/n) = (ⁿ√a)ᵐ = ⁿ√(aᵐ).

**Rules (same base a)**
- aᵐ × aⁿ = aᵐ⁺ⁿ
- aᵐ ÷ aⁿ = aᵐ⁻ⁿ
- (aᵐ)ⁿ = aᵐⁿ
- (ab)ⁿ = aⁿbⁿ; (a/b)ⁿ = aⁿ/bⁿ

**Worked example.** Evaluate 27^(2/3) and 2⁻³. 27^(2/3) = (∛27)² = 3² = 9. 2⁻³ = 1/2³ = 1/8. Simplify (3x²)³ ÷ x⁴ = 27x⁶ ÷ x⁴ = 27x².

**Common errors**
- Writing 2⁻³ = −8 or −6.
- Adding indices when bases differ (2³ × 3² ≠ 6⁵).
- Applying the power to only the letter: (3x²)³ ≠ 3x⁶.

> **🧠 Mnemonic — index laws**
> **"Mad Dogs Pounce"**
> M — **M**ultiply the terms → **add** the powers
> D — **D**ivide the terms → **subtract** the powers
> P — **P**ower of a power → **multiply** the powers
> *Why it sticks:* the operation on the terms is "one level up" from the operation on the powers (× → +, ÷ → −, power → ×).

### 1.3 Standard form [Standard]

**Definition.** A number is in **standard form** (scientific notation) when written as a × 10ⁿ, where 1 ≤ a < 10 and n is an integer.

**Key facts**
1. Large numbers have positive n; numbers between 0 and 1 have negative n.
2. Calculators display it as `E` notation (e.g. 3.2E5 = 3.2 × 10⁵).

**Rules.** Multiply: multiply the a-parts, add the n-parts, then re-adjust. Divide: divide the a-parts, subtract the n-parts. Add/subtract: first write both with the same power of 10.

**Worked example.** (3 × 10⁴) × (5 × 10⁻⁷) = 15 × 10⁻³ = 1.5 × 10⁻². And 0.00045 = 4.5 × 10⁻⁴.

**Common errors**
- Leaving 15 × 10⁻³ unadjusted (a must be less than 10).
- Giving 45 × 10⁻⁵ for 0.00045; the a-part is not between 1 and 10.
- Moving the decimal the wrong way for negative powers.

### 1.4 Surds [Standard]

**Definition.** A **surd** is an irrational root that cannot be simplified to a rational number, e.g. √2, √5, ∛7. √9 is not a surd.

**Key facts**
1. √(ab) = √a × √b (a, b ≥ 0); √(a/b) = √a / √b (b > 0).
2. √a × √a = a.
3. Like surds (same radical part) can be added: 3√2 + 5√2 = 8√2. √2 + √3 cannot be combined.
4. **Rationalising the denominator** removes a surd from the denominator.

**Rules.** For 1/√a multiply top and bottom by √a. For 1/(p + √q) multiply top and bottom by the **conjugate** (p − √q), using (p + √q)(p − √q) = p² − q.

**Worked example.** Simplify √72 = √(36 × 2) = 6√2. Rationalise 6/(3 − √3): multiply by (3 + √3)/(3 + √3) → 6(3 + √3)/(9 − 3) = 6(3 + √3)/6 = 3 + √3.

**Common errors**
- √(a + b) = √a + √b (false).
- Forgetting to simplify using the largest square factor.
- Changing only the denominator when rationalising.

### 1.5 Percentage change [Standard]

**Definition.** **Percentage change** expresses the change in a quantity as a percentage of its original value.

**Rules.** Percentage change = (new − original) ÷ original × 100%. To increase by r%: multiply by (1 + r/100). To decrease by r%: multiply by (1 − r/100). **Reverse percentage:** original = new ÷ multiplier.

**Worked example.** A price rises from ₹800 to ₹920: change = 120/800 × 100 = 15%. A jacket costs ₹1,020 after a 15% reduction; original = 1020 ÷ 0.85 = ₹1,200.

**Common errors**
- Dividing by the new value instead of the original.
- Reversing a 20% increase with a 20% decrease (120 → 96, not 100).
- Calculating reverse percentage by taking r% off the new amount.

### 1.6 Interest [Standard]

**Definition.** **Interest** is the amount paid for the use of money. **Simple interest** is calculated on the original principal only; **compound interest** is calculated on the principal plus interest already earned.

**Rules.** Simple: I = P r t / 100 (P principal, r % per year, t years). Compound: A = P(1 + r/100)ⁿ where n = number of compounding periods and r is the rate per period; interest = A − P.

**Worked example.** ₹10,000 at 5% p.a. compound for 3 years: A = 10000 × 1.05³ = 10000 × 1.157625 = ₹11,576.25; interest = ₹1,576.25. Simple interest for the same period = 10000 × 5 × 3/100 = ₹1,500.

**Common errors**
- Using n = years when interest compounds half-yearly (then use n = 2t and rate r/2).
- Reporting A instead of interest.
- Rounding intermediate values too early.

### 1.7 Error and bounds [Standard]

**Definition.** A measured or rounded value lies within **bounds**: the **lower bound** (LB) and **upper bound** (UB) of the interval of values that round to it. **Absolute error** = |measured − true|; **percentage error** = absolute error ÷ true value × 100.

**Key facts**
1. A value rounded to a given accuracy has error at most **half** the unit of accuracy. 7.3 (1 d.p.) → 7.25 ≤ x < 7.35.
2. Upper bound is not attained; it is the limit of the interval.

**Rules (a, b positive)**
- Max of a + b = UB(a) + UB(b); min = LB(a) + LB(b)
- Max of a − b = UB(a) − LB(b); min = LB(a) − UB(b)
- Max of a × b = UB(a) × UB(b)
- Max of a ÷ b = UB(a) ÷ LB(b); min = LB(a) ÷ UB(b)

**Worked example.** A rectangle is 8.4 cm by 5.2 cm, each to 1 d.p. Max area = 8.45 × 5.25 = 44.3625 cm²; min area = 8.35 × 5.15 = 43.0025 cm².

**Common errors**
- Using ±0.1 instead of ±0.05 for 1 d.p.
- For a − b, pairing UB with UB.
- Giving the bounds to fewer figures than the problem needs.

### 1.8 Direct and inverse variation [Standard]

**Definition.** y varies **directly** with x if y/x is constant (y = kx); y varies **inversely** with x if xy is constant (y = k/x). k is the **constant of proportionality**.

**Key facts**
1. Direct variation: straight-line graph through the origin.
2. Inverse variation: reciprocal (hyperbola) graph.
3. Other forms: y ∝ x² (y = kx²), y ∝ 1/x² (y = k/x²), y ∝ √x.

**Worked example.** y ∝ 1/x and y = 6 when x = 4. k = xy = 24. Find y when x = 8: y = 24/8 = 3. For y = kx² with y = 18 at x = 3, k = 2; at x = 5, y = 50.

**Common errors**
- Using y = kx for an inverse relationship.
- Skipping the step of finding k.
- Assuming "y doubles when x doubles" applies to every relationship (false for x²).

### 1.9 Logarithms and log laws [Extended]

**Definition.** The **logarithm** of N to base a is the power to which a must be raised to give N: log_a N = x ⇔ aˣ = N (a > 0, a ≠ 1, N > 0).

**Key facts**
1. log_a 1 = 0; log_a a = 1.
2. a^(log_a x) = x and log_a(aˣ) = x (log is the inverse of exponentiation).
3. log₁₀ is the "common log" (lg); ln is the log to base e (e ≈ 2.718).
4. The logarithm of zero or a negative number is undefined.

**Rules**
- log_a(xy) = log_a x + log_a y
- log_a(x/y) = log_a x − log_a y
- log_a(xᵏ) = k log_a x
- Change of base: log_a x = log_b x ÷ log_b a

**Worked example.** Solve 3ˣ = 20: x = log 20 ÷ log 3 = 1.3010 ÷ 0.4771 ≈ 2.73. Simplify log 8 + log 125 = log 1000 = 3.

**Common errors**
- log(x + y) = log x + log y (false).
- (log x)/(log y) = log(x/y) (false).
- Forgetting the domain restriction when solving log equations (reject negative arguments).

> **🧠 Mnemonic — log laws**
> **"Product → Plus, Quotient → Minus, Power → Pulls down"**
> P — **P**roduct becomes a sum
> Q — **Q**uotient becomes a difference
> P — **P**ower comes in front as a multiplier
> *Why it sticks:* logs "demote" each operation one level (× → +, ÷ → −, power → ×), just as in the index laws.

### 1.10 Irrational-number proof [Extended]

**Definition.** A **proof by contradiction** assumes the opposite of what you want to prove and shows it leads to an impossibility.

**Key facts**
1. Standard result: √2 is irrational.
2. Sum or product of a rational and an irrational (non-zero rational for the product) is irrational.

**Rules / method.** (1) Assume √2 = a/b in lowest terms (a, b integers with no common factor). (2) Square: a² = 2b², so a² is even, hence a is even. (3) Let a = 2k: 4k² = 2b² → b² = 2k², so b is even. (4) Both even contradicts "lowest terms". Hence √2 is irrational.

**Worked example.** Prove 3 + √2 is irrational. Suppose 3 + √2 = p/q (rational). Then √2 = p/q − 3 = (p − 3q)/q, rational, contradicting 1.10. ∎

**Common errors**
- "Proving" irrationality from a calculator's non-repeating digits.
- Not stating "in lowest terms" at the start.
- Stopping after showing a is even without the second step.

### 1.11 Recurring decimals [Extended]

**Definition.** A **recurring decimal** has an infinitely repeating block of digits, shown by a dot or bar, e.g. 0.333… = 0.\overline{3} and 1/7 = 0.\overline{142857} (overline marks the repeating block).

**Key facts**
1. Every recurring (or terminating) decimal is rational.
2. A fraction in lowest terms terminates only if the denominator has no prime factors other than 2 and 5.

**Rules.** Let x be the decimal. Multiply by 10ⁿ (n = length of recurring block) and subtract x to remove the repeating part.

**Worked example.** Write 0.\overline{36} as a fraction: x = 0.3636…; 100x = 36.3636…; 99x = 36; x = 36/99 = 4/11. For 0.1\overline{6}: x = 0.1666…; 10x = 1.666…; 100x = 16.666…; 90x = 15; x = 1/6.

**Common errors**
- Multiplying by 10 when the block has two digits.
- Not simplifying the final fraction.
- Misreading 0.1\overline{6} as 0.\overline{16}.

---

## Unit 2 — Algebra

### 2.1 Expansion [Standard]

**Definition.** **Expanding** means removing brackets by multiplying every term inside by every term outside.

**Key facts**
1. Identities: (a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; (a + b)(a − b) = a² − b².
2. A product of two binomials gives four products.

**Worked example.** (2x − 3)(x + 5) = 2x² + 10x − 3x − 15 = 2x² + 7x − 15. And (x − 4)² = x² − 8x + 16.

**Common errors**
- (a + b)² = a² + b² (missing the middle term 2ab).
- Sign errors with negative terms.
- Not collecting like terms.

> **🧠 Mnemonic — expanding two brackets**
> **FOIL**
> F — **F**irst terms
> O — **O**uter terms
> I — **I**nner terms
> L — **L**ast terms
> *Why it sticks:* it names the four products in order, so none is missed.

### 2.2 Factorisation [Standard]

**Definition.** **Factorising** writes an expression as a product of simpler expressions (the reverse of expanding).

**Key facts**
1. Order of attempts: common factor; grouping; difference of squares a² − b² = (a − b)(a + b); trinomial ax² + bx + c.
2. For x² + bx + c find two numbers with product c and sum b.
3. For ax² + bx + c find two numbers with product ac and sum b, split the middle term, factorise by grouping.

**Worked example.** Factorise 6x² + 11x − 10: ac = −60; numbers 15 and −4 (sum 11). 6x² + 15x − 4x − 10 = 3x(2x + 5) − 2(2x + 5) = (2x + 5)(3x − 2).

**Common errors**
- Not taking out the common factor first.
- Treating a² + b² as factorisable over the reals (it is not).
- Sign slips in the two numbers.

> **🧠 Mnemonic — factorising order**
> **"Can Dogs Track?"** — C D T
> C — **C**ommon factor first
> D — **D**ifference of two squares
> T — **T**rinomial (product-sum / split the middle)
> *Why it sticks:* the checklist runs from the easiest test to the hardest.

### 2.3 Algebraic fractions [Standard]

**Definition.** An **algebraic fraction** has algebraic expressions in the numerator and/or denominator.

**Key facts**
1. Cancel only common **factors**, never common terms.
2. A denominator cannot be zero; values making it zero are excluded.

**Rules.** Add/subtract: common denominator. Multiply: multiply numerators and denominators (after factorising and cancelling). Divide: multiply by the reciprocal.

**Worked example.** (x² − 9)/(x² + 3x) = (x − 3)(x + 3)/[x(x + 3)] = (x − 3)/x, x ≠ 0, −3. And 2/(x + 1) + 3/(x − 2) = [2(x − 2) + 3(x + 1)]/[(x + 1)(x − 2)] = (5x − 1)/[(x + 1)(x − 2)].

**Common errors**
- Cancelling x from (x + 3)/x to get 3.
- Adding fractions by adding denominators.
- Dropping brackets when subtracting a numerator.

### 2.4 Linear and quadratic equations [Standard]

**Definition.** A **linear equation** has the form ax + b = 0 (highest power 1); a **quadratic equation** has the form ax² + bx + c = 0, a ≠ 0.

**Key facts**
1. A linear equation has one solution; a quadratic has up to two real solutions (**roots**).
2. Methods for quadratics: factorising and the null factor law (if pq = 0 then p = 0 or q = 0), then (for Standard) the formula or calculator as the school allows.

**Worked example.** Solve x² − 5x + 6 = 0: (x − 2)(x − 3) = 0 → x = 2 or 3. Solve 3(x − 2) = 5x + 4: 3x − 6 = 5x + 4 → −10 = 2x → x = −5.

**Common errors**
- Dividing both sides by x and losing a root (x² = 5x → x = 0 or 5).
- Setting the product equal to a non-zero number before factorising.
- Forgetting to rearrange to "= 0".

### 2.5 Simultaneous linear equations [Standard]

**Definition.** **Simultaneous equations** are two or more equations whose common solution(s) satisfy all of them.

**Key facts**
1. Two linear equations in x and y are two straight lines; the solution is their intersection.
2. Parallel lines: no solution; same line: infinitely many.
3. Methods: elimination, substitution, graphing.

**Worked example.** 2x + 3y = 12 and x − y = 1. From the second x = y + 1; substitute: 2y + 2 + 3y = 12 → y = 2, x = 3. Check in the first: 6 + 6 = 12. ✓

**Common errors**
- Subtracting only one term when eliminating.
- Finding x and forgetting y.
- Not checking in both equations.

### 2.6 Inequalities [Standard]

**Definition.** An **inequality** compares expressions using <, >, ≤, ≥. The solution is usually a range of values.

**Key facts**
1. Solve like equations, **except** reverse the sign when multiplying or dividing by a negative number.
2. Number-line: open circle for < or >, closed circle for ≤ or ≥.
3. Quadratic inequalities: factorise, sketch the parabola, read off the region.

**Worked example.** −2x + 3 > 11 → −2x > 8 → x < −4. Solve x² − x − 6 < 0: (x − 3)(x + 2) < 0 → −2 < x < 3.

**Common errors**
- Forgetting to flip the sign.
- Giving x² < 9 as x < ±3 (correct: −3 < x < 3).
- Using the wrong circle type.

### 2.7 Arithmetic sequences [Standard]

**Definition.** An **arithmetic sequence** has a constant difference d between consecutive terms.

**Rules.** nth term: uₙ = u₁ + (n − 1)d. Sum of first n terms: Sₙ = n/2 [2u₁ + (n − 1)d] = n/2 (u₁ + uₙ).

**Worked example.** Sequence 7, 11, 15, …: d = 4; u₂₀ = 7 + 19 × 4 = 83; S₂₀ = 20/2 (7 + 83) = 900.

**Common errors**
- Using uₙ = u₁ + nd.
- Calculating d from the wrong pair of terms.
- Using the sum formula with n terms but the wrong last term.

### 2.8 Linear and quadratic functions, domain, range, intercepts, vertex [Standard]

**Definition.** A **function** assigns to each input x (the **domain**) exactly one output f(x); the set of outputs is the **range**. A **linear function** is f(x) = mx + c; a **quadratic function** is f(x) = ax² + bx + c.

**Key facts**
1. Linear: gradient m, y-intercept c. x-intercept at x = −c/m.
2. Quadratic graph is a **parabola**: opens upward if a > 0, downward if a < 0; y-intercept c; x-intercepts = roots; **axis of symmetry** x = −b/(2a); **vertex** at (−b/2a, f(−b/2a)).
3. Vertex form f(x) = a(x − h)² + k: vertex (h, k).
4. Range of a quadratic: y ≥ k (a > 0) or y ≤ k (a < 0).

**Worked example.** f(x) = x² − 6x + 5. y-intercept 5. Roots: (x − 1)(x − 5) → x = 1, 5. Axis x = 3; vertex (3, 9 − 18 + 5) = (3, −4). Range: y ≥ −4.

**Common errors**
- Using x = b/2a (sign lost).
- Reporting the vertex as the minimum *value* when asked for the point (give both coordinates).
- Confusing domain with range.

### 2.9 Graphing [Standard]

**Definition.** **Graphing** represents a function by plotting (x, f(x)) pairs on axes and joining them with a suitable line or curve.

**Key facts**
1. Make a table of values; choose a scale; label axes and the curve.
2. Straight lines need two points (three as a check); curves need smooth freehand joins, not ruler segments.
3. Intersection of two graphs gives the solution of the equation f(x) = g(x).
4. Use a graphing calculator/software to investigate, but interpret and communicate the result (Criteria B and C).

**Worked example.** To solve x² − 2x − 3 = 0 graphically, plot y = x² − 2x − 3 and read where it crosses the x-axis: x = −1 and 3.

**Common errors**
- Joining parabola points with straight segments.
- Uneven scale.
- Reading y values as solutions when the x values are asked for.

### 2.10 Quadratic formula, discriminant, completing the square [Extended]

**Definition.** The **quadratic formula** solves any ax² + bx + c = 0. The **discriminant** Δ = b² − 4ac determines the number of real roots. **Completing the square** rewrites the quadratic as a(x + p)² + q.

**Rules**
- x = [−b ± √(b² − 4ac)] ÷ 2a
- Δ > 0: two distinct real roots; Δ = 0: one repeated root; Δ < 0: no real roots.
- x² + bx + c = (x + b/2)² − (b/2)² + c

**Worked example.** 2x² − 3x − 4 = 0: Δ = 9 + 32 = 41 > 0. x = (3 ± √41)/4 ≈ 2.35 or −0.85. Completing the square for x² + 6x + 1: (x + 3)² − 9 + 1 = (x + 3)² − 8; vertex (−3, −8).

**Common errors**
- Writing −b ± √b² − 4ac with the root over only part of the expression.
- Using the wrong sign for −b when b is negative.
- Taking half of b but forgetting to subtract its square.

> **🧠 Mnemonic — quadratic formula and discriminant**
> **"Negative boy, plus or minus, square root of b-squared minus four a c, all over two a"**
> x = −b ± √(b² − 4ac) over 2a
> Discriminant: **"2-1-0"** — Δ > 0 → 2 roots; Δ = 0 → 1 root; Δ < 0 → 0 real roots.
> *Why it sticks:* the sentence is chanted aloud in the rhythm of the formula, and the digits 2-1-0 count down as Δ falls.

### 2.11 Simultaneous linear-quadratic systems [Extended]

**Definition.** A **linear-quadratic system** pairs a line with a parabola (or circle); the solutions are their intersection points.

**Key facts**
1. Substitution is the standard method: replace y in the quadratic with the linear expression.
2. The resulting quadratic has Δ > 0 (line cuts the curve twice), Δ = 0 (**tangent**), Δ < 0 (misses).

**Worked example.** y = x + 2 and y = x² − 4. x² − 4 = x + 2 → x² − x − 6 = 0 → x = 3 or −2. Points (3, 5) and (−2, 0).

**Common errors**
- Giving only the x-values.
- Substituting into the wrong equation and mis-pairing x and y.
- Squaring a bracket incorrectly after substitution.

### 2.12 Geometric sequences and series [Extended]

**Definition.** A **geometric sequence** has a constant ratio r between consecutive terms.

**Rules.** uₙ = u₁ rⁿ⁻¹. Sₙ = u₁(rⁿ − 1)/(r − 1) (r ≠ 1), equivalently u₁(1 − rⁿ)/(1 − r). If |r| < 1 the sum to infinity is S∞ = u₁/(1 − r).

**Worked example.** 3, 6, 12, …: r = 2; u₈ = 3 × 2⁷ = 384; S₈ = 3(2⁸ − 1)/1 = 765. For 8, 4, 2, …: r = ½; S∞ = 8/(1 − ½) = 16.

**Common errors**
- Using rⁿ instead of rⁿ⁻¹.
- Using S∞ when |r| ≥ 1.
- Confusing arithmetic (add d) with geometric (multiply r).

### 2.13 Exponential and reciprocal functions [Extended]

**Definition.** An **exponential function** is f(x) = a·bˣ (b > 0, b ≠ 1). A **reciprocal function** is f(x) = k/x (x ≠ 0).

**Key facts**
1. Exponential: passes through (0, a); growth if b > 1, decay if 0 < b < 1; has a horizontal **asymptote** y = 0 (for the basic form).
2. Reciprocal: a hyperbola with vertical asymptote x = 0 and horizontal asymptote y = 0; domain x ≠ 0; range y ≠ 0.
3. Real-life: population growth, compound interest, radioactive decay (exponential); inverse variation (reciprocal).

**Worked example.** A population of 500 grows 4% per year: P = 500(1.04)ᵗ. After 10 years P = 500 × 1.4802 ≈ 740.

**Common errors**
- Treating the asymptote as part of the graph.
- Using b = 4% = 0.04 instead of 1.04.
- Saying the range of 2ˣ includes zero.

### 2.14 Composite and inverse functions [Extended]

**Definition.** The **composite** f∘g (written f(g(x))) applies g first, then f. The **inverse** f⁻¹ reverses f: f⁻¹(f(x)) = x.

**Key facts**
1. (f∘g)(x) ≠ (g∘f)(x) in general.
2. To find f⁻¹: write y = f(x), swap x and y, solve for y.
3. The graph of f⁻¹ is the reflection of f in the line y = x.
4. Domain of f⁻¹ = range of f.

**Worked example.** f(x) = 2x + 3, g(x) = x². f(g(x)) = 2x² + 3; g(f(x)) = (2x + 3)². f⁻¹: y = 2x + 3 → x = (y − 3)/2 → f⁻¹(x) = (x − 3)/2.

**Common errors**
- Applying the functions in the wrong order.
- Confusing f⁻¹(x) with 1/f(x).
- Forgetting to restrict the domain when inverting x².

### 2.15 Transformations of graphs [Extended]

**Definition.** A **transformation** moves or reshapes the graph of y = f(x) by translation, reflection or stretch.

**Rules**
- y = f(x) + a: up a (translation (0, a))
- y = f(x + a): left a (translation (−a, 0))
- y = a f(x): vertical stretch, factor a
- y = f(ax): horizontal stretch, factor 1/a
- y = −f(x): reflection in the x-axis
- y = f(−x): reflection in the y-axis

**Worked example.** y = (x − 2)² + 3 is y = x² translated 2 right and 3 up; vertex (2, 3).

**Common errors**
- Moving f(x + 2) to the right (it moves left).
- Applying the horizontal factor as a rather than 1/a.
- Mixing up inside/outside changes.

> **🧠 Mnemonic — graph transformations**
> **"Inside is Sideways and Sneaky; Outside is Obvious."**
> Outside f (+a, ×a, −f): acts **vertically**, does what it says.
> Inside f (x + a, ax, −x): acts **horizontally**, does the *opposite* (x + a → left; ax → squash by 1/a).
> *Why it sticks:* "sneaky" reminds you the inside change is the opposite of what you expect.

---

## Unit 3 — Geometry and Trigonometry

### 3.1 Similarity and congruence [Standard]

**Definition.** Two figures are **congruent** if they have exactly the same shape and size (one maps onto the other by translation, rotation or reflection). Two figures are **similar** if they have the same shape: corresponding angles equal and corresponding sides in the same ratio (the **scale factor** k).

**Key facts**
1. Congruence tests for triangles: SSS, SAS, ASA (or AAS), RHS (right angle, hypotenuse, side). SSA is *not* a valid test in general.
2. Similarity tests: AA (two equal angles), SSS ratio, SAS ratio with included equal angle.
3. If the scale factor of lengths is k, then areas scale by k² and volumes by k³.

**Worked example.** Two similar prisms have lengths 4 cm and 6 cm; k = 1.5. Surface area of the smaller is 80 cm², so the larger is 80 × 1.5² = 180 cm². If the smaller volume is 64 cm³, the larger is 64 × 1.5³ = 216 cm³.

**Common errors**
- Applying k to areas instead of k².
- Matching sides in the wrong order (write similarity statements with vertices in corresponding order).
- Using SSA as a congruence proof.

> **🧠 Mnemonic — triangle congruence tests**
> **"Six Sheep Sat; Another Sheep Ate A Sandwich; Right Hungry Sheep"** → SSS, SAS, ASA, AAS, RHS
> SSS — three **S**ides equal
> SAS — two sides and the **included** angle
> ASA — two angles and the side between
> AAS — two angles and a non-included side
> RHS — **R**ight angle, **H**ypotenuse, one **S**ide
> *Why it sticks:* the silly sheep story keeps the five tests in a fixed order; remember "no SSA".

### 3.2 Pythagoras in 2-D and 3-D [Standard]

**Definition.** **Pythagoras' theorem:** in a right-angled triangle the square on the **hypotenuse** (side opposite the right angle) equals the sum of the squares on the other two sides: c² = a² + b².

**Key facts**
1. The converse holds: if c² = a² + b², the triangle is right-angled.
2. In a cuboid l × w × h, the space diagonal d = √(l² + w² + h²) (apply Pythagoras twice).
3. Common triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25) and their multiples.

**Worked example.** Find the diagonal of a 6 × 8 × 24 cm cuboid: base diagonal = √(36 + 64) = 10; space diagonal = √(100 + 576) = √676 = 26 cm.

**Common errors**
- Adding squares to find a shorter side (should subtract: a² = c² − b²).
- Forgetting to take the square root.
- Using the theorem in a non-right triangle.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> Odd leg, even leg, hypotenuse: (3,4,5), (5,12,13), (7,24,25) and (8,15,17).
> *Why it sticks:* read as a rising run of numbers; the hypotenuse is always one more than the even leg in the first three.

### 3.3 Perimeter, area, surface area and volume of composite solids [Standard]

**Definition.** **Perimeter** is the length around a plane figure; **area** the surface it covers; **surface area** the total area of the faces of a solid; **volume** the space it occupies. A **composite** figure/solid is made by joining or removing simpler ones.

**Rules**

| Shape | Area / Surface area | Volume |
|---|---|---|
| Rectangle | l × w | — |
| Triangle | ½ × base × height | — |
| Parallelogram | base × height | — |
| Trapezium | ½(a + b)h | — |
| Circle | πr² (circumference 2πr) | — |
| Cuboid | 2(lw + lh + wh) | lwh |
| Cylinder | 2πr² + 2πrh | πr²h |
| Cone | πr² + πrl (l slant height) | ⅓πr²h |
| Sphere | 4πr² | (4/3)πr³ |
| Prism | perimeter × length + 2 × end area | cross-section area × length |
| Pyramid | base + lateral faces | ⅓ × base area × h |

Arc length = (θ/360) × 2πr; sector area = (θ/360) × πr² (θ in degrees).

**Worked example.** A solid: hemisphere (r = 3 cm) on top of a cylinder (r = 3 cm, h = 10 cm). Volume = π × 9 × 10 + ½ × (4/3)π × 27 = 90π + 18π = 108π ≈ 339.3 cm³. Curved surface (excluding base) = 2π(3)(10) + 2π(9) = 60π + 18π = 78π; add one circular base 9π → 87π ≈ 273.3 cm².

**Common errors**
- Counting hidden joined faces in surface area.
- Mixing units (cm vs m; cm² vs cm³).
- Using the slant height for a cone's volume.

### 3.4 Right-angled trigonometry [Standard]

**Definition.** In a right-angled triangle, for an acute angle θ: sin θ = opposite/hypotenuse; cos θ = adjacent/hypotenuse; tan θ = opposite/adjacent.

**Key facts**
1. Label sides relative to θ: hypotenuse (opposite the right angle), opposite (across from θ), adjacent (next to θ).
2. tan θ = sin θ / cos θ; sin²θ + cos²θ = 1.
3. Use inverse functions (sin⁻¹, cos⁻¹, tan⁻¹) to find angles; check the calculator is in **degree** mode.
4. Exact values:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin θ | 0 | ½ | √2/2 | √3/2 | 1 |
| cos θ | 1 | √3/2 | √2/2 | ½ | 0 |
| tan θ | 0 | √3/3 | 1 | √3 | undefined |

**Worked example.** A ladder 5 m long makes 70° with the ground. Height reached = 5 sin 70° ≈ 4.70 m. If a right triangle has opposite 7, adjacent 24: θ = tan⁻¹(7/24) ≈ 16.3°.

**Common errors**
- Calculator in radian mode.
- Labelling opposite and adjacent from the wrong angle.
- Using sin when the data are adjacent and hypotenuse.

> **🧠 Mnemonic — the three trig ratios**
> **SOH-CAH-TOA**
> SOH — **S**in = **O**pposite / **H**ypotenuse
> CAH — **C**os = **A**djacent / **H**ypotenuse
> TOA — **T**an = **O**pposite / **A**djacent
> *Why it sticks:* a chant that sounds like a word; the standard worldwide mnemonic.

> **🧠 Mnemonic — exact sine values**
> **"0, 1, 2, 3, 4 — all square-rooted, over 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, ½, √2/2, √3/2, 1. Cosine reads the same list backwards.
> *Why it sticks:* counting 0 to 4 under the root sign and dividing by 2 reproduces the whole row.

### 3.5 Angles of elevation and depression [Standard]

**Definition.** The **angle of elevation** is the angle above the horizontal from the observer's eye up to an object; the **angle of depression** is the angle below the horizontal from the observer down to an object.

**Key facts**
1. Both are measured from the **horizontal**, not the vertical.
2. The angle of depression from A to B equals the angle of elevation from B to A (alternate angles between parallel horizontals).
3. Draw a diagram, mark the right angle and the horizontal line first.

**Worked example.** From the top of a 30 m building the angle of depression of a car is 25°. Horizontal distance d: tan 25° = 30/d → d = 30/tan 25° ≈ 64.3 m.

**Common errors**
- Measuring depression from the vertical.
- Using the depression angle inside the triangle at the wrong vertex (use the equal angle at the object).
- Ignoring the observer's eye height when stated.

### 3.6 Coordinate geometry: distance, midpoint, gradient, equations of lines [Standard]

**Definition.** **Coordinate geometry** describes geometric figures with coordinates and algebra.

**Rules** (points A(x₁, y₁), B(x₂, y₂))
- Distance AB = √[(x₂ − x₁)² + (y₂ − y₁)²]
- Midpoint M = ((x₁ + x₂)/2, (y₁ + y₂)/2)
- Gradient m = (y₂ − y₁)/(x₂ − x₁)
- Line forms: y = mx + c; y − y₁ = m(x − x₁); ax + by + d = 0
- Parallel lines: m₁ = m₂. Perpendicular lines: m₁ × m₂ = −1

**Worked example.** A(1, 2), B(5, 8). AB = √(16 + 36) = √52 = 2√13; M = (3, 5); m = 6/4 = 3/2. Line AB: y − 2 = 1.5(x − 1) → y = 1.5x + 0.5. A perpendicular line has gradient −2/3.

**Common errors**
- Subtracting coordinates in inconsistent order.
- Writing the perpendicular gradient as −m instead of −1/m.
- Vertical lines have an undefined gradient and equation x = k.

### 3.7 Sine and cosine rules [Extended]

**Definition.** The **sine rule** and **cosine rule** relate sides and angles of **any** triangle (labelled so side a is opposite angle A, etc.).

**Rules**
- Sine rule: a/sin A = b/sin B = c/sin C (use the inverted form for angles)
- Cosine rule: a² = b² + c² − 2bc cos A; cos A = (b² + c² − a²)/(2bc)

**Key facts.** Use the sine rule with a matching side-angle **pair** (AAS, ASA, or SSA). Use the cosine rule for **SAS** (find the third side) or **SSS** (find an angle). SSA can give the ambiguous case (two possible triangles).

**Worked example.** In triangle ABC, b = 7, c = 9 and A = 60°: a² = 49 + 81 − 2(7)(9)cos 60° = 130 − 63 = 67; a ≈ 8.19.

**Common errors**
- Using the sine rule when no side-angle pair is known.
- Forgetting the ambiguous case for SSA.
- Putting cos A inside the product incorrectly (compute 2bc cos A before subtracting).

> **🧠 Mnemonic — which rule?**
> **"Pair → Sine; Sandwich or Sides → Cosine"**
> Have a side-angle **pair** → sine rule.
> Have two sides with the angle **sandwiched** between (SAS), or all three **sides** (SSS) → cosine rule.
> *Why it sticks:* a "pair" is the sine rule's own ratio, and "sandwich" is the position of the included angle.

### 3.8 Area = ½ab sin C [Extended]

**Definition.** The area of any triangle with two sides a and b enclosing an angle C is Area = ½ ab sin C.

**Key facts**
1. It follows from area = ½ × base × height with height = a sin C (valid for acute and obtuse C).
2. It lets you find area without the perpendicular height.
3. sin C = sin(180° − C), so an obtuse angle works with the calculator value directly.

**Worked example.** Sides 8 and 11 enclose 40°: Area = ½ × 8 × 11 × sin 40° = 44 × 0.6428 ≈ 28.3 square units. Given area 30, a = 10, C = 30°: 30 = ½ × 10 × b × 0.5 → b = 12.

**Common errors**
- Using an angle that is not between the two sides.
- Omitting the ½.
- Calculator in radian mode.

### 3.9 Three-dimensional trigonometry [Extended]

**Definition.** **3-D trigonometry** finds lengths and angles in solids by extracting right-angled (or general) triangles.

**Key facts**
1. The angle between a line and a plane is the angle between the line and its **projection** (shadow) on the plane.
2. Identify the right-angled triangle containing the angle: the vertical edge, the horizontal projection, and the line.
3. The angle between two planes is measured perpendicular to their line of intersection.

**Worked example.** A rectangular box is 12 × 5 × 4 cm. Base diagonal = 13; space diagonal = √(169 + 16) = √185. Angle with the base: sin θ = 4/√185 → θ ≈ 17.1° (or tan θ = 4/13 → 17.1°).

**Common errors**
- Using the edge instead of the projection as the adjacent side.
- Drawing the 3-D figure but not redrawing the needed triangle in 2-D.
- Assuming the triangle is right-angled when it is not.

### 3.10 Circle theorems [Extended]

**Definition.** **Circle theorems** are proven angle and length relations for chords, tangents and arcs of a circle.

**Key facts**
1. Angle at the centre = 2 × angle at the circumference on the same arc.
2. Angles in the same segment are equal.
3. Angle in a semicircle = 90°.
4. Opposite angles of a cyclic quadrilateral sum to 180°.
5. A tangent is perpendicular to the radius at the point of contact.
6. Tangents from an external point are equal in length.
7. **Alternate segment theorem:** angle between a tangent and a chord = angle in the alternate segment.
8. A perpendicular from the centre to a chord bisects the chord.

**Worked example.** Angle AOB at the centre is 110°, subtended by arc AB. The angle at the circumference on the major arc = 55°. If ABCD is cyclic with ∠A = 95°, then ∠C = 85°.

**Common errors**
- Applying "double" in the wrong direction (centre is double, not half).
- Using the cyclic-quadrilateral rule for non-cyclic shapes.
- Giving a theorem name but no reasoning in a "prove/explain" question (Criterion C).

> **🧠 Mnemonic — eight circle theorems**
> **"Centre Doubles; Same Same; Semicircle Square; Cyclic Complements; Tangent Touches; Twin Tangents; Alternate Agrees; Perpendicular Parts"**
> Centre **D**oubles — centre angle = 2 × circumference angle
> **S**ame **S**egment — angles equal
> **S**emicircle → 90° (a "square" corner)
> **C**yclic quadrilateral → opposite angles **c**omplete 180°
> **T**angent **T**ouches radius at 90°
> **T**win tangents are equal
> **A**lternate segment theorem
> **P**erpendicular from centre **p**arts (bisects) the chord
> *Why it sticks:* each phrase uses one alliterating pair, in the order of the list above.

### 3.11 Vectors and vector geometry [Extended]

**Definition.** A **vector** has both magnitude and direction; a **scalar** has magnitude only. A **position vector** gives location relative to the origin O.

**Key facts**
1. Column form: **a** = (x, y); AB = **b** − **a** where **a**, **b** are position vectors of A, B.
2. Magnitude |**a**| = √(x² + y²).
3. Scalar multiple k**a** is parallel to **a**; vectors are parallel if one is a scalar multiple of the other.
4. Addition by the triangle rule: AB + BC = AC.
5. Collinear points: AB = k BC. Midpoint M of AB: OM = ½(**a** + **b**).

**Worked example.** A(1, 2), B(5, 8). AB = (4, 6); |AB| = √52. The midpoint has position vector ½(6, 10) = (3, 5). If C = (7, 11): BC = (2, 3) = ½ AB, so A, B, C are collinear.

**Common errors**
- Writing AB = **a** − **b** (it is **b** − **a**).
- Confusing a vector with its magnitude.
- Claiming collinearity from parallelism alone (need a shared point).

### 3.12 Radian intuition [Extended] (school-dependent)

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius. π radians = 180°.

**Key facts**
1. 2π rad = 360°; 1 rad ≈ 57.3°.
2. Conversion: degrees → radians multiply by π/180; radians → degrees multiply by 180/π.
3. In radians: arc length s = rθ; sector area = ½r²θ.
4. The parent syllabus lists this as school-dependent; it is introductory intuition only.

**Worked example.** Convert 150° to radians: 150 × π/180 = 5π/6. A sector with r = 6 cm and θ = 2 rad has arc length 12 cm and area ½ × 36 × 2 = 36 cm².

**Common errors**
- Using degree formulas with θ in radians.
- Calculator mode not switched.
- Thinking a radian is a fraction of 360.

> ⚠️ Unverified — The syllabus marks radians "school-dependent"; whether and how far a given MYP school covers them (versus staying in degrees) is not established by the IB framework.

---

## Unit 4 — Statistics and Probability

### 4.1 Sampling and bias [Standard]

**Definition.** A **population** is the whole group of interest; a **sample** is a subset chosen to represent it. **Bias** is a systematic tendency for the sample to misrepresent the population.

**Key facts**
1. **Random sampling**: every member has an equal chance. **Stratified**: proportional from sub-groups. **Systematic**: every kth member. **Convenience**: easily reached (often biased).
2. Sources of bias: unrepresentative sample, leading questions, non-response, self-selection.
3. Larger random samples reduce sampling variability but do not remove bias.

**Worked example.** A school has 600 Year 10 and 400 Year 9 students; a stratified sample of 50 needs 30 from Year 10 and 20 from Year 9 (proportional to 600 : 400).

**Common errors**
- Calling a large sample "unbiased" automatically.
- Choosing a stratified sample without proportion.
- Surveying a group that excludes part of the population (e.g. asking only at the gym).

### 4.2 Grouped data [Standard]

**Definition.** **Grouped data** are data collected into class intervals (e.g. 10–19, 20–29) with frequencies.

**Key facts**
1. **Class width** = upper boundary − lower boundary; the **mid-value** (midpoint) of a class represents it.
2. The **modal class** is the class with the highest frequency (for equal widths).
3. Estimate of the mean = Σ(f × midpoint) ÷ Σf — an **estimate** because exact values are lost.
4. The **median class** contains the (n/2)th value.

**Worked example.** Classes 0–10, 10–20, 20–30 with frequencies 4, 10, 6. Midpoints 5, 15, 25. Estimated mean = (20 + 150 + 150)/20 = 16.

**Common errors**
- Using class limits instead of midpoints.
- Quoting the mean of grouped data as exact.
- Choosing the class with the highest frequency when class widths differ (use frequency density).

### 4.3 Mean, median, mode, range, quartiles, IQR [Standard]

**Definition.** Measures of **centre**: **mean** (sum ÷ count), **median** (middle value when ordered), **mode** (most frequent). Measures of **spread**: **range** (max − min), **quartiles** Q₁, Q₂ (median), Q₃, and **interquartile range** IQR = Q₃ − Q₁.

**Key facts**
1. The mean is affected by extreme values (outliers); the median is **resistant**.
2. Q₁ is the median of the lower half; Q₃ the median of the upper half. Methods for odd n differ slightly between courses/calculators.
3. A common outlier rule: a value beyond Q₃ + 1.5 × IQR or below Q₁ − 1.5 × IQR.

**Worked example.** Data: 3, 5, 6, 8, 9, 11, 14. Mean = 56/7 = 8; median = 8; mode none; range = 11. Lower half 3, 5, 6 → Q₁ = 5; upper half 9, 11, 14 → Q₃ = 11; IQR = 6.

**Common errors**
- Finding the median without ordering data first.
- Giving the mean when asked for the most frequent value.
- Computing the IQR as Q₃ ÷ Q₁.

> **🧠 Mnemonic — the five-number summary**
> **"Many Quiet Monkeys Quietly Munch"**
> M — **M**inimum
> Q — **Q**₁, lower quartile
> M — **M**edian
> Q — **Q**₃, upper quartile
> M — **M**aximum
> *Why it sticks:* the capitals alternate M-Q-M-Q-M just like the five values rise in order — these are also the five numbers drawn on a box plot.

### 4.4 Histograms, cumulative frequency curves, box plots [Standard]

**Definition.** A **histogram** shows continuous grouped data with bars whose **area** is proportional to frequency. A **cumulative frequency curve** plots running totals against upper class boundaries. A **box plot** (box-and-whisker) shows the five-number summary.

**Rules**
- Frequency density = frequency ÷ class width (histogram height for unequal widths).
- Cumulative frequency points are plotted at the **upper class boundary**; join with a smooth curve (ogive).
- From the ogive, median at n/2, Q₁ at n/4, Q₃ at 3n/4.

**Worked example.** Class 10–30 (width 20) with frequency 30: frequency density = 1.5; class 30–40 (width 10) with frequency 25: FD = 2.5. For a total frequency of 120, the median is read at cumulative frequency 60.

**Common errors**
- Using frequency as the bar height when widths are unequal.
- Plotting cumulative frequency at midpoints.
- Not labelling the box plot scale.

> **🧠 Mnemonic — cumulative frequency**
> **"Cumulative at Upper"**
> C — **C**umulative frequency is plotted
> U — at the **U**pper class boundary
> Read median at **n/2**, quartiles at **n/4** and **3n/4**.
> *Why it sticks:* the running total is only complete at the top of each class.

### 4.5 Scatter graphs and correlation [Standard]

**Definition.** A **scatter graph** plots paired data (x, y). **Correlation** describes the linear relationship between the variables: **positive** (y rises as x rises), **negative** (y falls as x rises), or **none**.

**Key facts**
1. A **line of best fit** passes through (x̄, ȳ) and balances points on both sides.
2. Interpolation (within the data range) is reliable; extrapolation (outside it) is not.
3. **Correlation does not imply causation.**
4. Strength: strong, moderate, weak depending on how closely points cluster.

**Worked example.** Hours of study vs test score show points rising from lower-left to upper-right: positive correlation. Using the line y = 5x + 40 to predict a score at 6 hours gives 70 (interpolation if data span 1–8 hours).

**Common errors**
- Claiming that correlation proves one variable causes the other.
- Predicting far outside the data.
- Drawing a line of best fit that joins the first and last points.

### 4.6 Probability of single and combined events [Standard]

**Definition.** The **probability** of event A is P(A) = (number of favourable outcomes) ÷ (total equally likely outcomes), 0 ≤ P(A) ≤ 1.

**Rules**
- P(not A) = 1 − P(A)
- Mutually exclusive A, B: P(A or B) = P(A) + P(B)
- General: P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
- Independent A, B: P(A and B) = P(A) × P(B)
- Expected frequency = probability × number of trials

**Worked example.** Roll a fair die: P(even or > 4) = P{2, 4, 6, 5} = 4/6 = 2/3 (check: 3/6 + 2/6 − 1/6 = 4/6). Two rolls: P(6 then 6) = 1/36.

**Common errors**
- Adding probabilities for independent "and" events.
- Forgetting to subtract the overlap for non-exclusive events.
- Giving probability > 1 or expressing it as a ratio.

> **🧠 Mnemonic — combining probabilities**
> **"And = Times, Or = Plus"**
> AND (both happen, independent) → **multiply** along the branches
> OR (either; mutually exclusive) → **add** the branches
> *Why it sticks:* "and" builds a smaller joint chance (times of fractions shrink); "or" widens the chance (plus).

### 4.7 Venn and tree diagrams [Standard]

**Definition.** A **Venn diagram** uses overlapping regions inside a universal set ξ to show how sets intersect. A **tree diagram** shows successive events, with probabilities on branches.

**Key facts**
1. Venn: fill the intersection first, then the single-set parts, then outside.
2. Notation: A ∩ B (both), A ∪ B (either/both), A′ (complement).
3. Tree: probabilities on branches from one node sum to 1; multiply along a path; add the paths that make the event.

**Worked example.** In a class of 30, 18 play football (F), 12 play cricket (C), 5 play both. Only F = 13, only C = 7, neither = 30 − (13 + 5 + 7) = 5. P(F ∪ C) = 25/30 = 5/6. Tree: P(rain) = 0.3; then P(late | rain) = 0.5, P(late | no rain) = 0.1. P(late) = 0.3 × 0.5 + 0.7 × 0.1 = 0.22.

**Common errors**
- Putting the total of A in the "A only" region without subtracting the overlap.
- Forgetting the "neither" region.
- Adding along a path instead of multiplying.

### 4.8 Standard deviation [Extended]

**Definition.** The **standard deviation** σ measures the typical distance of data from the mean.

**Rules.** σ = √[Σ(x − x̄)²/n] (population form). For grouped/frequency data σ = √[Σf(x − x̄)²/Σf]. Equivalent form: σ = √[Σx²/n − x̄²].

**Key facts**
1. σ ≥ 0, and σ = 0 only if all values are equal.
2. Adding a constant to all data leaves σ unchanged; multiplying data by k multiplies σ by |k|.
3. A smaller σ means more consistent data. Variance = σ².
4. Calculators often have two keys (σₙ and sₙ₋₁); use the one your course specifies.

**Worked example.** Data 2, 4, 6, 8: x̄ = 5; deviations² = 9, 1, 1, 9 → sum 20; σ² = 5; σ = √5 ≈ 2.24.

**Common errors**
- Forgetting to square-root.
- Dividing by n − 1 when the course uses n (or vice versa).
- Using σ to compare two sets measured in different units.

> **🧠 Mnemonic — building standard deviation**
> **"Read RMS backwards"** — Square, Mean, Root
> S — **S**quare each deviation from the mean
> M — take the **M**ean of those squares
> R — take the square **R**oot
> *Why it sticks:* σ is a "root-mean-square" deviation; naming the steps in reverse gives the order you compute them.

### 4.9 Conditional probability [Extended]

**Definition.** **Conditional probability** P(A | B) is the probability of A given that B has occurred.

**Rules.** P(A | B) = P(A ∩ B) ÷ P(B), P(B) > 0. Hence P(A ∩ B) = P(B) × P(A | B). A and B are independent exactly when P(A | B) = P(A).

**Worked example.** Using the class above: P(plays cricket | plays football) = 5/18. In the tree: P(rain | late) = 0.15/0.22 = 15/22 ≈ 0.68.

**Common errors**
- Confusing P(A | B) with P(B | A).
- Using the total as the denominator instead of the "given" group.
- Assuming independence without checking.

### 4.10 Probability with and without replacement [Extended]

**Definition.** Drawing **with replacement** returns each item before the next draw (trials independent); **without replacement** does not (trials dependent; later probabilities change).

**Key facts**
1. With replacement: probabilities are the same on each draw.
2. Without replacement: numerator and denominator reduce after each draw.
3. Use a tree diagram; "at least one" is often easiest as 1 − P(none).

**Worked example.** A bag has 4 red and 6 blue counters. Two drawn. With replacement: P(RR) = 4/10 × 4/10 = 0.16. Without replacement: P(RR) = 4/10 × 3/9 = 12/90 = 2/15 ≈ 0.133. P(at least one red, without) = 1 − (6/10 × 5/9) = 1 − 1/3 = 2/3.

**Common errors**
- Keeping the denominator at 10 for the second draw.
- Reducing both numerator and denominator for the wrong colour.
- Calculating "at least one" by adding without checking overlaps.

### 4.11 Correlation coefficient and regression [Extended] (school-dependent)

**Definition.** The **Pearson correlation coefficient** r measures the strength and direction of **linear** association, −1 ≤ r ≤ 1. A **regression line** y = a + bx is the least-squares line used to predict y from x.

**Key facts**
1. r = +1 perfect positive; r = −1 perfect negative; r ≈ 0 no linear correlation.
2. The slope b = r × (s_y / s_x); the line passes through (x̄, ȳ).
3. Obtain r and the line by calculator or software in most MYP courses.
4. Regression is for prediction of y from x; extrapolation outside the data is unreliable. Correlation ≠ causation.

**Worked example.** Calculator gives r = 0.92 for study hours and score: strong positive linear association; with y = 40 + 5x, 7 hours predicts 75 marks.

**Common errors**
- Interpreting r = 0 as "no relationship" (there may be a non-linear one).
- Switching x and y when predicting.
- Reporting r > 1 or < −1 (impossible).

> ⚠️ Unverified — The syllabus marks this item "school-dependent"; the formulae are standard statistics, but whether students compute them by hand or by technology is a school decision.

---

## Unit 5 — Criterion B: Investigating Patterns (assessed across all four branches)

### 5.1 Investigating patterns: finding, generalising and proving a rule [Standard and Extended]

**Definition.** **Criterion B** requires you to select and apply mathematical problem-solving techniques to discover patterns, describe them as **general rules** consistent with findings, and **prove or verify** them. (This is IB-prescribed — the criterion is named in the parent syllabus §4.2.)

**Key facts / method**
1. **Collect** data from a systematic set of cases; tabulate.
2. **Describe** the pattern in words, then as a rule in algebra.
3. **Test** the rule on new cases (verification).
4. **Prove** the rule algebraically or by structure (justification), or state limits of the rule.

**Worked example.** Pattern: sum of the first n odd numbers. 1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9, so the guess is n². Verify n = 4: 1 + 3 + 5 + 7 = 16 ✓. Prove: this is an arithmetic series with u₁ = 1, d = 2: Sₙ = n/2 [2 + 2(n − 1)] = n/2 × 2n = n². ∎

**Common errors**
- Stating a rule from one or two cases without testing.
- Verifying (testing) but calling it a proof.
- Not stating the rule in general algebraic form.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Nested number sets (1.1) | Nice Warm Zesty Quiche Rolls | N Natural, W Whole, Z Integers, Q Rational (Quotient), R Real |
| 2 | Index laws (1.2) | Mad Dogs Pounce | Multiply terms → add powers; Divide → subtract; Power of power → multiply |
| 3 | Log laws (1.9) | Product → Plus, Quotient → Minus, Power → Pulls down | log(xy) = log x + log y; log(x/y) = log x − log y; log xᵏ = k log x |
| 4 | Expanding two brackets (2.1) | FOIL | First, Outer, Inner, Last |
| 5 | Factorising order (2.2) | Can Dogs Track? (C D T) | Common factor, Difference of squares, Trinomial |
| 6 | Quadratic formula and discriminant (2.10) | "Negative boy, plus or minus…" / 2-1-0 | x = (−b ± √(b² − 4ac))/2a; Δ > 0 two roots, = 0 one, < 0 none |
| 7 | Graph transformations (2.15) | Inside is Sideways and Sneaky; Outside is Obvious | Outside f: vertical, as written; inside f: horizontal, opposite sense |
| 8 | Triangle congruence tests (3.1) | Six Sheep Sat; Another Sheep Ate A Sandwich; Right Hungry Sheep | SSS, SAS, ASA, AAS, RHS (no SSA) |
| 9 | Pythagorean triples (3.2) | 3-4-5, 5-12-13, 8-15-17, 7-24-25 | Four common right-triangle triples |
| 10 | Trig ratios (3.4) | SOH-CAH-TOA | Sin = O/H, Cos = A/H, Tan = O/A |
| 11 | Exact sine values (3.4) | 0, 1, 2, 3, 4 — rooted, over 2 | sin 0°, 30°, 45°, 60°, 90° = √0/2 … √4/2 |
| 12 | Sine vs cosine rule (3.7) | Pair → Sine; Sandwich or Sides → Cosine | Side-angle pair: sine rule; SAS or SSS: cosine rule |
| 13 | Eight circle theorems (3.10) | Centre Doubles; Same Same; Semicircle Square; Cyclic Complements; Tangent Touches; Twin Tangents; Alternate Agrees; Perpendicular Parts | Centre angle = 2×; same segment equal; semicircle 90°; cyclic quad 180°; tangent ⟂ radius; equal tangents; alternate segment; perpendicular bisects chord |
| 14 | Five-number summary (4.3) | Many Quiet Monkeys Quietly Munch | Min, Q₁, Median, Q₃, Max |
| 15 | Cumulative frequency (4.4) | Cumulative at Upper | Plot at upper class boundary; median n/2, quartiles n/4, 3n/4 |
| 16 | Combining probabilities (4.6) | And = Times, Or = Plus | Independent AND → multiply; exclusive OR → add |
| 17 | Building standard deviation (4.8) | Read RMS backwards | Square deviations, Mean them, Root |

---

## Sources

- IB, *MYP: From principles into practice* and the MYP mathematics subject guide (framework: four branches, criteria A–D) — restricted/public summaries via https://ibo.org/programmes/middle-years-programme/curriculum/ (the subject guide itself was not read directly).
- Standard secondary-school mathematics (IGCSE/MYP-style Standard and Extended course content) for the topic teaching; no single textbook is prescribed.
- Parent syllabus: `01-School/Class-10/National/IB-India/IB-India_Class-10.md` §4.2.
