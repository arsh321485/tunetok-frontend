---
notes_for: school|GA|Class-10
board: GBSHSE
level: Class 10 (Secondary / Board)
subject: Mathematics
textbook: Mathematics — Textbook for Class X (NCERT), as adopted by GBSHSE
session: 2026-27
units_covered: 15
mnemonic_count: 59
last_written: 2026-10-07
---

# Goa Class 10 (GBSHSE) — Mathematics: Complete Study Notes

*Based on the syllabus in `../GA_Class-10.md` §3.1 · Textbook: **Mathematics — Textbook for Class X**, NCERT (as adopted by GBSHSE)*

## How to use these notes

Each chapter in §3.1 is a `##` unit; each named sub-topic is a `###` heading in syllabus order. Every sub-topic has definition, key facts, rules, a worked example, common errors and a mnemonic. All mnemonics are gathered in the Master List at the end. Paper: 80 marks external + 20 internal.

> ⚠️ Unverified — The syllabus lists topics, not page numbers. These notes teach standard NCERT Class 10 mathematics for each sub-topic; check notation against your copy of the textbook.

---

## Unit 1 — Real Numbers (5 marks)

### 1.1 Euclid's division lemma and algorithm

**Definition.** **Euclid's division lemma:** for positive integers a and b there exist unique integers q and r with a = bq + r, 0 ≤ r < b. **Euclid's algorithm** repeats the lemma until the remainder is 0; the last non-zero divisor is the HCF.

**Key facts**
1. a = dividend, b = divisor, q = quotient, r = remainder.
2. HCF(a, b) = HCF(b, r).
3. Any positive integer is of the form 3q, 3q+1 or 3q+2; any odd integer is 2q+1.

**Rules.** Step: a = bq + r; if r ≠ 0 apply to (b, r); stop when r = 0.

**Worked example.** HCF of 135 and 225.
225 = 135 × 1 + 90; 135 = 90 × 1 + 45; 90 = 45 × 2 + 0. HCF = 45.

**Common errors**
- Dividing the smaller by the larger first (start with the larger number).
- Taking the last remainder (0) instead of the last non-zero divisor.

> **🧠 Mnemonic — Euclid's division statement**
> **"a = bq + r"**
> **D**ividend = **D**ivisor × **Q**uotient + **R**emainder
> *Why it sticks:* "Dividend equals Divisor times Quotient plus Remainder" is the school long-division check you already know.

### 1.2 Fundamental Theorem of Arithmetic

**Definition.** Every composite number can be expressed as a product of primes, and this factorisation is **unique** apart from the order of the factors.

**Key facts**
1. Prime: exactly two factors (1 and itself). 1 is neither prime nor composite.
2. Example: 32760 = 2³ × 3² × 5 × 7 × 13.
3. A number ends in 0 only if its factorisation has both 2 and 5.
4. 4ⁿ can never end in 0 (no factor 5).

**Rules.** Use a factor tree or repeated division by primes 2, 3, 5, 7…

**Worked example.** Factorise 140: 140 = 2 × 70 = 2 × 2 × 35 = 2² × 5 × 7.

**Common errors**
- Treating 1 as prime.
- Stopping at a composite factor (e.g. leaving 35).

> **🧠 Mnemonic — Test for ending in zero**
> **"Two and Five make Zero"**
> 2 — needs a factor 2
> 5 — and a factor 5
> *Why it sticks:* 2 × 5 = 10, the source of every trailing zero.

### 1.3 HCF and LCM by prime factorisation

**Definition.** **HCF** = greatest number dividing both; **LCM** = smallest positive number divisible by both.

**Key facts**
1. HCF = product of the **smallest** power of each **common** prime.
2. LCM = product of the **greatest** power of **every** prime present.
3. For two positive integers: HCF × LCM = a × b (not for three numbers).

**Rules.** LCM = (a × b) / HCF.

**Worked example.** 12 = 2² × 3, 18 = 2 × 3². HCF = 2 × 3 = 6; LCM = 2² × 3² = 36. Check: 6 × 36 = 216 = 12 × 18.

**Common errors**
- Using the greatest power for HCF.
- Applying HCF × LCM = product to three numbers.

> **🧠 Mnemonic — HCF versus LCM powers**
> **"HCF = Honest Common Few; LCM = Largest of Many"**
> H, C — HCF: only the common primes, smallest power
> L, M — LCM: all primes, greatest power
> *Why it sticks:* HCF is the smaller number, LCM the bigger.

### 1.4 Irrationality proofs

**Definition.** A number is **irrational** if it cannot be written as p/q (p, q integers, q ≠ 0). 

**Key facts**
1. Theorem: if a prime p divides a², then p divides a.
2. Proofs are by contradiction: assume p/q in lowest terms (coprime).
3. √2, √3, √5, √p (p prime) are irrational; a non-zero rational plus/times an irrational is irrational.

**Rules.** Assume √p = a/b coprime → pb² = a² → p | a → a = pc → b² = pc² → p | b, contradiction.

**Worked example.** Prove √3 irrational. Assume √3 = a/b, coprime. 3b² = a², so 3 | a; a = 3c; 3b² = 9c², b² = 3c², so 3 | b. Both divisible by 3, contradicting coprimality. Hence √3 is irrational.

**Common errors**
- Omitting "a and b are coprime" at the start.
- Calling √4 or √9 irrational (they are rational).

> **🧠 Mnemonic — Steps of an irrationality proof**
> **"A-S-C-D-C"**
> A — Assume rational, p/q coprime
> S — Square both sides
> C — prime divides square, so divides number (Conclude p | a)
> D — Deduce it divides q too
> C — Contradiction with coprime
> *Why it sticks:* the five beats repeat in every proof.

### 1.5 Decimal expansions of rationals

**Definition.** A rational p/q (lowest terms) has either a **terminating** or a **non-terminating repeating** decimal expansion.

**Key facts**
1. p/q terminates iff the prime factorisation of q is of the form 2ᵐ5ⁿ.
2. Otherwise the expansion is non-terminating repeating.
3. Irrationals have non-terminating **non-repeating** expansions.

**Rules.** Reduce p/q to lowest terms first, then factorise q.

**Worked example.** 13/3125: 3125 = 5⁵, so terminates. 17/6: 6 = 2 × 3, has factor 3, so non-terminating repeating.

**Common errors**
- Not reducing to lowest terms first (e.g. 21/35 = 3/5 terminates).
- Confusing "repeating" with "irrational".

> **🧠 Mnemonic — Terminating test**
> **"Only 2 and 5 may stay"**
> 2 — denominator may contain 2
> 5 — and 5, nothing else
> *Why it sticks:* 2 and 5 are the prime factors of 10, the base of decimals.

---

## Unit 2 — Polynomials (5 marks)

### 2.1 Geometrical meaning of zeroes

**Definition.** A **zero** of p(x) is a value k with p(k) = 0; geometrically the x-coordinate of a point where the graph of y = p(x) meets the x-axis.

**Key facts**
1. Linear polynomial: straight line, one zero.
2. Quadratic: parabola, 0, 1 or 2 zeroes (opens up if a > 0, down if a < 0).
3. Cubic: at most 3 zeroes. A polynomial of degree n has at most n zeroes.

**Rules.** Number of zeroes = number of x-axis intersections.

**Worked example.** p(x) = x² − 4 meets the x-axis at x = 2 and −2, so the zeroes are 2 and −2.

**Common errors**
- Reading y-intercept as the zero.
- Saying a parabola must have two zeroes.

> **🧠 Mnemonic — Graph shape by degree**
> **"1 Line, 2 Parabola, 3 Wiggle"**
> 1 — degree 1: line
> 2 — degree 2: parabola
> 3 — degree 3: S-shaped curve
> *Why it sticks:* the count of the degree is the count of bends plus one.

### 2.2 Relationship between zeroes and coefficients

**Definition.** For a polynomial with zeroes α, β (quadratic) or α, β, γ (cubic), the zeroes are linked to the coefficients by fixed sums and products.

**Key facts**
1. Quadratic ax² + bx + c: α + β = −b/a; αβ = c/a.
2. Cubic ax³ + bx² + cx + d: α+β+γ = −b/a; αβ+βγ+γα = c/a; αβγ = −d/a.
3. Quadratic with sum S and product P: x² − Sx + P.

**Rules.** Signs alternate: −b/a, +c/a, −d/a.

**Worked example.** x² − 5x + 6: sum = 5, product = 6 → zeroes 2, 3. Check: 2 + 3 = 5, 2 × 3 = 6.

**Common errors**
- Forgetting the minus in −b/a.
- Writing x² + Sx + P instead of x² − Sx + P.

> **🧠 Mnemonic — Sign pattern of coefficient relations**
> **"Minus b, Plus c, Minus d — over a"**
> −b/a — sum of zeroes
> +c/a — product (quadratic) / pair-sum (cubic)
> −d/a — product of three zeroes
> *Why it sticks:* signs alternate − + − just like the alternating terms in the factored form.

### 2.3 Division algorithm for polynomials

**Definition.** For polynomials p(x) and g(x) ≠ 0 there exist q(x) and r(x) with p(x) = g(x)·q(x) + r(x), where r(x) = 0 or degree r < degree g.

**Key facts**
1. Arrange both in descending powers (insert 0 coefficients for missing terms).
2. If r(x) = 0, g(x) is a factor of p(x).
3. Dividing by a linear polynomial: remainder is a constant.

**Rules.** Divide the leading term of the current dividend by the leading term of g; subtract; repeat.

**Worked example.** Divide x² + 3x + 2 by x + 1. x² ÷ x = x; subtract x² + x → 2x + 2; 2x ÷ x = 2; subtract 2x + 2 → 0. Quotient x + 2, remainder 0.

**Common errors**
- Not subtracting the full product (sign errors).
- Stopping while degree of remainder is still ≥ degree of divisor.

> **🧠 Mnemonic — Long-division cycle**
> **"DMSB"** — Divide, Multiply, Subtract, Bring down
> D — divide leading terms
> M — multiply divisor by quotient term
> S — subtract
> B — bring down next term
> *Why it sticks:* "Does McDonald's Sell Burgers" — same cycle as numbers.

---

## Unit 3 — Pair of Linear Equations in Two Variables (7 marks)

### 3.1 Graphical solution and consistency

**Definition.** A pair a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0 is **consistent** if it has at least one solution, **inconsistent** if none. Graphically each is a straight line.

**Key facts**
1. a₁/a₂ ≠ b₁/b₂: intersecting lines, unique solution, consistent.
2. a₁/a₂ = b₁/b₂ = c₁/c₂: coincident lines, infinitely many solutions, consistent (dependent).
3. a₁/a₂ = b₁/b₂ ≠ c₁/c₂: parallel lines, no solution, inconsistent.

**Rules.** Compare the three ratios.

**Worked example.** x + 2y = 4 and 2x + 4y = 12: 1/2 = 2/4 = 1/2 but c: 4/12 = 1/3 ≠ 1/2 → parallel, no solution.

**Common errors**
- Comparing a₁/b₁ instead of a₁/a₂.
- Forgetting the c ratio when the first two are equal.

> **🧠 Mnemonic — Ratio test for consistency**
> **"Different = One, All same = Many, Last differs = None"**
> a/a ≠ b/b — one solution (intersect)
> all three equal — many solutions (coincide)
> c ratio differs — no solution (parallel)
> *Why it sticks:* scan the three ratios left to right and the last mismatch means "never meet".

### 3.2 Substitution method

**Definition.** Express one variable in terms of the other from one equation and substitute into the second.

**Key facts**
1. Choose the equation/variable with coefficient 1 where possible.
2. The result is a single-variable linear equation.
3. Substitute back to find the second variable.

**Rules.** x = (c − by)/a → put into the other equation.

**Worked example.** x + y = 5, x − y = 1. x = 5 − y; (5 − y) − y = 1 → y = 2, x = 3.

**Common errors**
- Not substituting into the *other* equation.
- Sign slip when moving terms.

> **🧠 Mnemonic — Substitution steps**
> **"Isolate, Insert, Evaluate"**
> I — Isolate a variable
> I — Insert into the other equation
> E — Evaluate and back-substitute
> *Why it sticks:* three I-I-E beats.

### 3.3 Elimination method

**Definition.** Multiply the equations by suitable numbers so one variable has equal coefficients, then add or subtract to eliminate it.

**Key facts**
1. Same sign coefficients: subtract; opposite signs: add.
2. Solve for the remaining variable, then back-substitute.
3. A resulting 0 = 0 means infinitely many solutions; 0 = non-zero means none.

**Rules.** Make coefficients of one variable numerically equal.

**Worked example.** 2x + 3y = 11, 2x − 4y = −24. Subtract: 7y = 35, y = 5; 2x = 11 − 15 = −4, x = −2.

**Common errors**
- Multiplying only one side of an equation.
- Subtracting with wrong signs.

> **🧠 Mnemonic — Add or subtract?**
> **"Same signs Subtract, Opposite signs Add"**
> S — Same → Subtract
> O — Opposite → Add
> *Why it sticks:* the letters S–S and O–A match alphabetically as you say it.

### 3.4 Cross-multiplication method

**Definition.** For a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 with a₁b₂ − a₂b₁ ≠ 0:
x/(b₁c₂ − b₂c₁) = y/(c₁a₂ − c₂a₁) = 1/(a₁b₂ − a₂b₁).

**Key facts**
1. Equations must be written with the constant on the left (= 0 form).
2. If a₁b₂ − a₂b₁ = 0 there is no unique solution.

**Rules.** x = (b₁c₂ − b₂c₁)/(a₁b₂ − a₂b₁); y = (c₁a₂ − c₂a₁)/(a₁b₂ − a₂b₁).

**Worked example.** 2x + y − 5 = 0; 3x − 2y − 4 = 0. a₁b₂ − a₂b₁ = −4 − 3 = −7; b₁c₂ − b₂c₁ = −4 − 10 = −14, x = 2; c₁a₂ − c₂a₁ = −15 + 8 = −7, y = 1.

**Common errors**
- Writing equations as "= c" and not "+ c = 0".
- Mixing the order in the y numerator.

> **🧠 Mnemonic — Cross pattern**
> **"x: b c, y: c a, 1: a b"**
> x — b₁c₂ − b₂c₁
> y — c₁a₂ − c₂a₁
> 1 — a₁b₂ − a₂b₁
> *Why it sticks:* letters cycle b→c→a→b: bc, ca, ab.

### 3.5 Equations reducible to linear form

**Definition.** Equations such as 2/x + 3/y = 13 become linear on substituting p = 1/x, q = 1/y.

**Key facts**
1. Substitute, solve for p, q, then invert.
2. Also applies to forms with 1/(x+y) and 1/(x−y).
3. Exclude values making a denominator zero.

**Rules.** p = 1/x ⇒ x = 1/p.

**Worked example.** 2/x + 3/y = 13, 5/x − 4/y = −2. Let p = 1/x, q = 1/y: 2p + 3q = 13, 5p − 4q = −2. Multiply: 8p + 12q = 52, 15p − 12q = −6; add 23p = 46, p = 2, q = 3. x = 1/2, y = 1/3.

**Common errors**
- Stopping at p, q without finding x, y.
- Splitting 1/(x+y) as 1/x + 1/y.

> **🧠 Mnemonic — Reducible equations**
> **"Flip to p-q, solve, flip back"**
> F — Flip (substitute reciprocals)
> S — Solve as linear
> F — Flip back
> *Why it sticks:* a double flip returns the original variable.

### 3.6 Word problems

**Definition.** Translate situations into two linear equations in two unknowns and solve.

**Key facts**
1. Types: numbers (digits), ages, fractions, speed-distance (upstream/downstream), geometry, cost.
2. Two-digit number: 10x + y; reversed: 10y + x.
3. Upstream speed = u − v; downstream = u + v.

**Rules.** Define variables → form two equations → solve → verify against the story.

**Worked example.** Sum of digits of a two-digit number is 9; reversed number is 27 more. x + y = 9; (10y + x) − (10x + y) = 27 → y − x = 3. y = 6, x = 3; number 36.

**Common errors**
- Not defining the variables.
- Writing 10x + y as xy.

> **🧠 Mnemonic — Word-problem routine**
> **"RUDE"**
> R — Read carefully
> U — Unknowns named
> D — Draw up two equations
> E — Evaluate and check
> *Why it sticks:* don't be rude to the question, read it.

---

## Unit 4 — Quadratic Equations (8 marks)

### 4.1 Standard form

**Definition.** A **quadratic equation** in x is ax² + bx + c = 0, a ≠ 0, with a, b, c real.

**Key facts**
1. It has at most two roots.
2. a is the coefficient of x², b of x, c the constant.
3. If a = 0 it becomes linear.

**Rules.** Rearrange everything to one side before identifying a, b, c.

**Worked example.** (x + 1)² = 2(x − 3) → x² + 2x + 1 − 2x + 6 = 0 → x² + 7 = 0: a = 1, b = 0, c = 7. It is quadratic.

**Common errors**
- Calling x(x² + 1) = 0 quadratic (it is cubic).
- Leaving the equation unsimplified when checking the degree.

> **🧠 Mnemonic — Standard form letters**
> **"A-B-C of the quadratic"**
> a — with x²
> b — with x
> c — alone
> *Why it sticks:* alphabetical order matches falling powers.

### 4.2 Solution by factorisation

**Definition.** Split the middle term so that ax² + bx + c = (px + q)(rx + s); roots come from setting each factor to zero.

**Key facts**
1. Find two numbers with product ac and sum b.
2. Zero-product property: AB = 0 ⇒ A = 0 or B = 0.
3. Roots are the zeroes of the polynomial.

**Rules.** Split bx into mx + nx with mn = ac, m + n = b.

**Worked example.** x² − 5x + 6 = 0: split −5x = −2x − 3x → x(x − 2) − 3(x − 2) = (x − 2)(x − 3). Roots 2, 3.

**Common errors**
- Writing root as x = −2 for factor (x − 2).
- Dividing both sides by x and losing a root.

> **🧠 Mnemonic — Splitting the middle term**
> **"Product ac, Sum b"**
> P — Product of the two numbers = a × c
> S — Sum = b
> *Why it sticks:* "PS" like the postscript at the end of your equation.

### 4.3 Solution by completing the square

**Definition.** Rewrite ax² + bx + c = 0 as (x + b/2a)² = (b² − 4ac)/4a².

**Key facts**
1. Divide by a so the x² coefficient is 1.
2. Add (half the coefficient of x)² to both sides.
3. Take square roots (both signs).

**Rules.** x² + px = (x + p/2)² − (p/2)².

**Worked example.** x² + 6x − 7 = 0 → x² + 6x + 9 = 16 → (x + 3)² = 16 → x + 3 = ±4 → x = 1, −7.

**Common errors**
- Adding the square on one side only.
- Taking only the positive square root.

> **🧠 Mnemonic — Completing the square**
> **"Half it, Square it, Add it"**
> H — Half the x coefficient
> S — Square it
> A — Add to both sides
> *Why it sticks:* three verbs in the order you do them.

### 4.4 Quadratic formula

**Definition.** For ax² + bx + c = 0, a ≠ 0, b² − 4ac ≥ 0: x = [−b ± √(b² − 4ac)] / 2a.

**Key facts**
1. Derived by completing the square.
2. Sum of roots = −b/a, product = c/a.
3. Works for every quadratic with real roots.

**Rules.** Substitute a, b, c with signs; compute discriminant first.

**Worked example.** 2x² − 7x + 3 = 0: D = 49 − 24 = 25; x = (7 ± 5)/4 = 3 or 1/2.

**Common errors**
- Writing −b as b when b is negative (−(−7) = +7).
- Dividing only part of the numerator by 2a.

> **🧠 Mnemonic — Quadratic formula song**
> **"x equals minus b, plus or minus the square root of b squared minus four a c, all over two a"**
> −b ± √(b² − 4ac) over 2a
> *Why it sticks:* sing it to "Pop Goes the Weasel"; the rhythm fixes the order.

### 4.5 Nature of roots from the discriminant

**Definition.** The **discriminant** D = b² − 4ac decides the nature of the roots.

**Key facts**
1. D > 0: two distinct real roots.
2. D = 0: two equal real roots (−b/2a each).
3. D < 0: no real roots.

**Rules.** Condition for real roots: D ≥ 0.

**Worked example.** For kx² − 6x + 1 = 0 to have equal roots: 36 − 4k = 0, k = 9.

**Common errors**
- Using b² + 4ac.
- Forgetting a ≠ 0 in condition problems.

> **🧠 Mnemonic — Discriminant cases**
> **"Positive Two, Zero One, Negative None"**
> D > 0 — two real roots
> D = 0 — one repeated root
> D < 0 — none (real)
> *Why it sticks:* sign of D equals count of crossings of the x-axis.

### 4.6 Applied problems

**Definition.** Word problems that lead to a quadratic equation.

**Key facts**
1. Typical: consecutive numbers, area/perimeter, speed-time, work, ages, rate problems.
2. Reject roots that are negative or non-integer when a length, age or count is required.
3. Time = distance/speed.

**Rules.** Form → solve → validate roots against the context.

**Worked example.** Product of two consecutive positive integers is 306. x(x + 1) = 306 → x² + x − 306 = 0 → (x + 18)(x − 17) = 0; x = 17 (reject −18). Numbers 17, 18.

**Common errors**
- Keeping negative lengths.
- Incorrect expressions such as "x + 1 more" for speed.

> **🧠 Mnemonic — Check the roots**
> **"Reject the Rogue"**
> R — Reject roots that make no physical sense
> *Why it sticks:* the "rogue" root is usually the negative one.

---

## Unit 5 — Arithmetic Progressions (5 marks)

### 5.1 nth term

**Definition.** An **AP** is a sequence where each term after the first is obtained by adding a fixed **common difference d**.

**Key facts**
1. aₙ = a + (n − 1)d.
2. d = a₂ − a₁ = aₙ₊₁ − aₙ.
3. Last term l = a + (n − 1)d; counting terms: n = (l − a)/d + 1.

**Rules.** a = first term, d = common difference, n = position.

**Worked example.** Which term of 3, 8, 13, … is 78? d = 5; 78 = 3 + (n − 1)5 → n − 1 = 15, n = 16.

**Common errors**
- Using n instead of (n − 1).
- Taking d as a₁ − a₂.

> **🧠 Mnemonic — nth term**
> **"a plus n-minus-one d"**
> a — first term
> (n − 1) — steps taken
> d — each step
> *Why it sticks:* to reach term n you take n − 1 steps, not n.

### 5.2 Sum of first n terms

**Definition.** Sₙ is the sum of the first n terms of an AP.

**Key facts**
1. Sₙ = n/2 [2a + (n − 1)d].
2. Sₙ = n/2 (a + l) when the last term is known.
3. aₙ = Sₙ − Sₙ₋₁.

**Rules.** Sum of first n natural numbers = n(n + 1)/2.

**Worked example.** Sum of the first 20 terms of 2, 5, 8,…: a = 2, d = 3; S₂₀ = 10[4 + 57] = 610.

**Common errors**
- Writing n/2 [a + (n − 1)d].
- Using Sₙ for aₙ.

> **🧠 Mnemonic — Sum formula**
> **"Half n times first-plus-last"**
> n/2 — half the count
> (a + l) — first plus last
> *Why it sticks:* Gauss's trick: pair first with last, each pair sums the same.

### 5.3 Applications

**Definition.** Real situations modelled by APs: savings, seating, stacking, instalments, prizes.

**Key facts**
1. Identify a, d from the first two quantities.
2. Decide whether aₙ or Sₙ is asked.
3. n must be a positive integer.

**Rules.** Match each quantity to a, d, n, l, S.

**Worked example.** Rs 500 is saved in the first month, increasing by Rs 50 each month. Savings over 12 months: a = 500, d = 50, S₁₂ = 6[1000 + 550] = Rs 9300.

**Common errors**
- Counting n incorrectly (inclusive of both ends).
- Mixing units.

> **🧠 Mnemonic — Which formula?**
> **"One term = a-n; Total = S-n"**
> aₙ — a single term
> Sₙ — the total
> *Why it sticks:* "Sum" begins with S, "term" is a lowercase one.

---

## Unit 6 — Triangles (5 marks)

### 6.1 Similarity criteria (AAA, SSS, SAS)

**Definition.** Two triangles are **similar** if corresponding angles are equal and corresponding sides are proportional.

**Key facts**
1. AAA (or AA): two equal angles suffice.
2. SSS: all three sides proportional.
3. SAS: one equal angle between two proportional sides.

**Rules.** Write the similarity with vertices in matching order: △ABC ~ △PQR.

**Worked example.** In △ABC and △PQR, AB/PQ = AC/PR = 1/2 and ∠A = ∠P → SAS, so △ABC ~ △PQR.

**Common errors**
- Using SSA (not a valid criterion).
- Writing corresponding vertices in the wrong order.

> **🧠 Mnemonic — Similarity tests**
> **"AAA, SSS, SAS — the ratio trio"**
> A — angles equal
> S — sides proportional
> S-A-S — included angle equal
> *Why it sticks:* all three also work for congruence, with "equal" replaced by "proportional".

### 6.2 Basic Proportionality Theorem and its converse

**Definition.** **BPT (Thales):** a line parallel to one side of a triangle intersecting the other two sides divides them in the same ratio.

**Key facts**
1. DE ∥ BC ⇒ AD/DB = AE/EC.
2. Converse: if AD/DB = AE/EC then DE ∥ BC.
3. Also AD/AB = AE/AC.

**Rules.** Ratio of corresponding segments on the two sides.

**Worked example.** DE ∥ BC, AD = 3, DB = 6, AE = 2; AD/DB = 1/2 = AE/EC → EC = 4.

**Common errors**
- Writing AD/DB = EC/AE (inverted).
- Applying BPT without parallel lines.

> **🧠 Mnemonic — BPT ratio**
> **"Top over Bottom is the same on both sides"**
> AD/DB — top part over bottom part, left
> AE/EC — top part over bottom part, right
> *Why it sticks:* say "top over bottom" on each side and they match.

### 6.3 Areas of similar triangles

**Definition.** The ratio of the areas of two similar triangles equals the square of the ratio of their corresponding sides.

**Key facts**
1. ar(△ABC)/ar(△PQR) = (AB/PQ)² = (BC/QR)² = (AC/PR)².
2. Also equals the square of the ratio of corresponding altitudes or medians.
3. Perimeters are in the first-power ratio.

**Rules.** Area ratio = (side ratio)².

**Worked example.** Sides 4 cm and 6 cm correspond; area of the first is 16 cm². Ratio = (4/6)² = 4/9; area of second = 16 × 9/4 = 36 cm².

**Common errors**
- Forgetting to square.
- Squaring when the question is about perimeter.

> **🧠 Mnemonic — Area vs side ratio**
> **"Area is Always a Square of the side"**
> A — Area ratio
> A — Always
> S — Square of side ratio
> *Why it sticks:* area is two-dimensional, so the factor is squared.

### 6.4 Pythagoras Theorem and its converse

**Definition.** In a right triangle the square of the hypotenuse equals the sum of squares of the other two sides. Converse: if c² = a² + b², the triangle is right-angled opposite c.

**Key facts**
1. Common triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25).
2. Hypotenuse is opposite the right angle and longest.
3. In △ABC right-angled at B: AC² = AB² + BC².

**Rules.** c² = a² + b².

**Worked example.** Ladder 13 m long, foot 5 m from wall: height = √(169 − 25) = 12 m.

**Common errors**
- Adding the hypotenuse to a side.
- Using the theorem on non-right triangles.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> 3, 4, 5 — smallest
> 5, 12, 13 — next
> 8, 15, 17 and 7, 24, 25 — then these
> *Why it sticks:* in the (odd, even, odd) pattern, hypotenuse is one more than the even leg.

---

## Unit 7 — Co-ordinate Geometry (5 marks)

### 7.1 Distance formula

**Definition.** Distance between P(x₁, y₁) and Q(x₂, y₂).

**Key facts**
1. PQ = √[(x₂ − x₁)² + (y₂ − y₁)²].
2. Distance of P(x, y) from the origin = √(x² + y²).
3. Collinear if sum of two distances equals the third.

**Rules.** Square the differences, add, take root.

**Worked example.** Distance between (2, 3) and (6, 6) = √(16 + 9) = 5.

**Common errors**
- Subtracting x from y.
- Forgetting the square root.

> **🧠 Mnemonic — Distance**
> **"Pythagoras on the grid"**
> Δx — horizontal leg
> Δy — vertical leg
> √(Δx² + Δy²) — hypotenuse
> *Why it sticks:* the distance is just the hypotenuse of a right triangle.

### 7.2 Section formula

**Definition.** The point dividing the line joining (x₁, y₁), (x₂, y₂) internally in the ratio m : n.

**Key facts**
1. P = ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).
2. The ratio m : n has m next to the second point.
3. Trisection points use ratios 1:2 and 2:1.

**Rules.** m multiplies x₂, y₂; n multiplies x₁, y₁.

**Worked example.** Divide (1, 7) and (6, −3) in 2:3: x = (12 + 3)/5 = 3; y = (−6 + 21)/5 = 3. P(3, 3).

**Common errors**
- Pairing m with x₁.
- Dividing by m or n instead of m + n.

> **🧠 Mnemonic — Section formula cross**
> **"m goes with the far end"**
> m — multiplies the second point
> n — multiplies the first point
> *Why it sticks:* the point nearer to A is influenced more by A's weight n.

### 7.3 Midpoint

**Definition.** The point halfway between two given points (section ratio 1 : 1).

**Key facts**
1. M = ((x₁ + x₂)/2, (y₁ + y₂)/2).
2. Diagonals of a parallelogram bisect each other.
3. The centroid of a triangle = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3).

**Rules.** Average the coordinates.

**Worked example.** Midpoint of (−2, 8) and (4, 2) = (1, 5).

**Common errors**
- Dividing by 2 only one coordinate.
- Subtracting instead of adding.

> **🧠 Mnemonic — Midpoint**
> **"Mean of x, mean of y"**
> x̄ — average of the x's
> ȳ — average of the y's
> *Why it sticks:* a midpoint is just the mean.

### 7.4 Area of a triangle

**Definition.** Area of the triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃).

**Key facts**
1. Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.
2. Area = 0 ⇒ the points are collinear.
3. Area of a quadrilateral: split into two triangles.

**Rules.** Use the absolute value.

**Worked example.** A(1, 1), B(4, 5), C(7, 1): ½|1(4) + 4(0) + 7(−4)| = ½|4 − 28| = 12 sq units.

**Common errors**
- Forgetting the modulus.
- Dropping the ½.

> **🧠 Mnemonic — Triangle area**
> **"x times next-y minus next-next-y"**
> x₁ × (y₂ − y₃), then rotate 1→2→3→1
> *Why it sticks:* cyclic rotation gives all three terms.

---

## Unit 8 — Introduction to Trigonometry (7 marks)

### 8.1 Trigonometric ratios

**Definition.** In a right triangle, for acute angle θ the ratios of sides: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent.

**Key facts**
1. cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.
2. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
3. Ratios depend only on the angle, not on the triangle size.

**Rules.** Identify the hypotenuse first, then opposite/adjacent relative to θ.

**Worked example.** If sin A = 3/5: opposite 3, hypotenuse 5, adjacent 4; cos A = 4/5, tan A = 3/4.

**Common errors**
- Treating opposite/adjacent relative to the wrong angle.
- Confusing sec with cosec pairing (sec ↔ cos).

> **🧠 Mnemonic — SOH-CAH-TOA**
> **SOH-CAH-TOA**
> S — Sine = Opposite / Hypotenuse
> C — Cosine = Adjacent / Hypotenuse
> T — Tangent = Opposite / Adjacent
> *Why it sticks:* a standard chant used worldwide.

### 8.2 Ratios of 0°, 30°, 45°, 60°, 90°

**Definition.** Standard values of the six ratios at these angles.

**Key facts**
1. sin: 0, ½, 1/√2, √3/2, 1.
2. cos: 1, √3/2, 1/√2, ½, 0.
3. tan: 0, 1/√3, 1, √3, not defined.

**Rules.** sin values = √0/2, √1/2, √2/2, √3/2, √4/2; cos is the reverse.

**Worked example.** sin 30° cos 60° + sin 60° cos 30° = ½·½ + (√3/2)(√3/2) = ¼ + ¾ = 1.

**Common errors**
- Swapping sin and cos columns.
- Writing tan 90° = 0 (it is undefined).

> **🧠 Mnemonic — sin table**
> **"0, 1, 2, 3, 4 over 2, under the root"**
> √0/2 = 0, √1/2 = ½, √2/2, √3/2, √4/2 = 1 for 0°, 30°, 45°, 60°, 90°
> *Why it sticks:* counting 0–4 under the root gives sin; reverse the order for cos.

### 8.3 Ratios of complementary angles

**Definition.** Angles A and 90° − A are complementary.

**Key facts**
1. sin(90° − A) = cos A; cos(90° − A) = sin A.
2. tan(90° − A) = cot A; cot(90° − A) = tan A.
3. sec(90° − A) = cosec A; cosec(90° − A) = sec A.

**Rules.** Each ratio becomes its co-ratio.

**Worked example.** sin 63°/cos 27° = sin 63°/sin 63° = 1.

**Common errors**
- Writing sin(90° − A) = sin A.
- Applying to non-complementary angles.

> **🧠 Mnemonic — Co-function**
> **"Co swaps with non-Co at 90 minus"**
> sin ↔ cos
> tan ↔ cot
> sec ↔ cosec
> *Why it sticks:* "co-" literally means complementary.

### 8.4 Trigonometric identities

**Definition.** Equations true for every permissible angle.

**Key facts**
1. sin²θ + cos²θ = 1.
2. 1 + tan²θ = sec²θ.
3. 1 + cot²θ = cosec²θ.

**Rules.** Convert everything to sin and cos to prove an identity; work on one side.

**Worked example.** Prove (1 + tan²θ)cos²θ = 1: sec²θ·cos²θ = 1. ✓

**Common errors**
- Writing sin²θ + cos²θ = 0.
- Cancelling terms across a plus sign.

> **🧠 Mnemonic — Three identities**
> **"1 + tan² = sec²; 1 + cot² = cosec²; sin² + cos² = 1"**
> The first two use "1 +"; the pairs are tan-sec, cot-cosec
> *Why it sticks:* divide sin²+cos²=1 by cos² or sin² to get the other two.

---

## Unit 9 — Some Applications of Trigonometry (3 marks)

### 9.1 Heights and distances

**Definition.** Use trigonometric ratios of right triangles to find inaccessible heights or distances. The **line of sight** is the line from the observer's eye to the object.

**Key facts**
1. Draw a figure with the right triangle(s).
2. tan θ = height / horizontal distance.
3. Use √3 = 1.732 and √2 = 1.414 as given.

**Rules.** Choose the ratio that links the known and unknown sides.

**Worked example.** A tower casts a shadow of 20 m when the sun's elevation is 60°: h = 20 tan 60° = 20√3 ≈ 34.64 m.

**Common errors**
- Forgetting to add the observer's eye height.
- Using sin when tan is needed.

> **🧠 Mnemonic — Picking the ratio**
> **"Height and ground → tan"**
> Opp. and adj. known → tan
> Opp. and hyp. → sin
> Adj. and hyp. → cos
> *Why it sticks:* most height problems give ground distance, so tan wins.

### 9.2 Angles of elevation and depression

**Definition.** **Angle of elevation:** angle between the horizontal and the line of sight when looking up. **Angle of depression:** angle between the horizontal and the line of sight when looking down.

**Key facts**
1. Both are measured from the horizontal.
2. Angle of depression from A = angle of elevation from B (alternate angles).
3. Elevation increases as you approach an object.

**Rules.** Draw the horizontal through the observer's eye.

**Worked example.** From a 30 m building, depression of a car is 30°: distance = 30/tan 30° = 30√3 ≈ 51.96 m.

**Common errors**
- Measuring depression from the vertical.
- Using the angle at the top as the angle of elevation of the base.

> **🧠 Mnemonic — Up or down**
> **"Elevation Eyes up, Depression Down-eyes"**
> E — Elevation: looking up
> D — Depression: looking down
> *Why it sticks:* an elevator goes up, depression feels down.

---

## Unit 10 — Circles (3 marks)

### 10.1 Tangent to a circle

**Definition.** A **tangent** is a line touching the circle at exactly one point, the **point of contact**. A **secant** meets it at two points.

**Key facts**
1. At each point of the circle there is exactly one tangent.
2. Parallel lines can be tangents on opposite ends of a diameter.
3. A circle has infinitely many tangents.

**Rules.** The tangent is the limiting position of a secant.

**Worked example.** A line is 5 cm from the centre of a circle of radius 5 cm: distance = radius, so it is a tangent.

**Common errors**
- Confusing tangent with secant.
- Thinking a tangent can touch at two points.

> **🧠 Mnemonic — Tangent vs secant**
> **"Tangent Touches once, Secant Splits twice"**
> T — Tangent: Touch (1 point)
> S — Secant: Splits (2 points)
> *Why it sticks:* same first letter, same meaning.

### 10.2 Number of tangents from an external point

**Definition.** Tangents drawn from a point outside the circle.

**Key facts**
1. Exactly two tangents from an external point.
2. Their lengths are equal: PA = PB.
3. One tangent from a point on the circle; none from an interior point.

**Rules.** The two tangents are equally inclined to the line joining the point to the centre.

**Worked example.** PT = 12 cm, OP = 13 cm → radius OT = √(169 − 144) = 5 cm.

**Common errors**
- Saying only one tangent from an external point.
- Using OP as the radius.

> **🧠 Mnemonic — Tangent count**
> **"Out = 2, On = 1, In = 0"**
> Outside — 2 tangents
> On the circle — 1
> Inside — 0
> *Why it sticks:* a countdown 2-1-0 as you move toward the centre.

### 10.3 Tangent–radius perpendicularity

**Definition.** The tangent at any point is perpendicular to the radius through the point of contact.

**Key facts**
1. ∠OTP = 90°.
2. The radius is the shortest distance from the centre to the tangent.
3. The perpendicular at the point of contact passes through the centre.

**Rules.** Triangle OTP right-angled at T: OP² = OT² + PT².

**Worked example.** Tangent PQ at Q, O centre, ∠POQ = 60°: ∠OPQ = 180° − 90° − 60° = 30°.

**Common errors**
- Assuming the tangent passes through the centre.
- Placing the right angle at P.

> **🧠 Mnemonic — Right angle at touch**
> **"Touch makes 90"**
> T — Tangent point, T — Ticks a right angle with the radius
> *Why it sticks:* the right-angle mark sits at the touching point.

---

## Unit 11 — Constructions (6 marks)

### 11.1 Division of a line segment in a given ratio

**Definition.** Dividing a segment AB internally in a ratio m : n.

**Key facts**
1. Draw a ray AX at an acute angle to AB.
2. Mark m + n equal points on AX.
3. Join the last point to B and draw a parallel from the m-th point.

**Rules.** Uses Basic Proportionality Theorem.

**Worked example.** Divide AB = 7 cm in 3 : 2: mark 5 equal arcs on AX; join A₅B; draw a line from A₃ parallel to A₅B meeting AB at P. AP : PB = 3 : 2.

**Common errors**
- Uneven arcs.
- Joining the wrong point to B.

> **🧠 Mnemonic — Segment division steps**
> **"Ray, Mark, Join, Parallel"**
> R — Ray at an acute angle
> M — Mark m + n points
> J — Join last to B
> P — Parallel from the m-th point
> *Why it sticks:* four-word recipe.

### 11.2 Construction of similar triangles

**Definition.** Construct a triangle similar to a given one with scale factor m/n.

**Key facts**
1. Scale factor < 1: new triangle is smaller; > 1: larger.
2. Draw the base, then use a ray from the base to mark points (the larger of m, n).
3. Join and draw parallels.

**Rules.** Sides of new triangle = scale factor × corresponding sides.

**Worked example.** Triangle with scale 3/4: draw a ray, mark 4 points, join A₄ to B, parallel from A₃ to B′ on the base, then parallel to the other side at B′.

**Common errors**
- Confusing which point to join for scale factors > 1 (join the smaller index, extend).
- Not extending the base.

> **🧠 Mnemonic — Scale factor m/n on the ray**
> **"Mark the Bigger, Join the Denominator, Parallel from the Numerator"**
> M — mark the larger of m and n points on the ray
> J — join the n-th (denominator) point to the base end
> P — draw the parallel from the m-th (numerator) point
> *Why it sticks:* denominator n is the divisor and decides the join; numerator m is the count you keep.

### 11.3 Construction of tangents

**Definition.** Draw tangents to a circle from an external point.

**Key facts**
1. Join P to centre O, bisect OP at M.
2. With M as centre and MO as radius, draw an arc cutting the circle at T and T′.
3. PT and PT′ are tangents (∠OTP is an angle in a semicircle = 90°).

**Rules.** The circle on OP as diameter meets the given circle at the contact points.

**Worked example.** Circle radius 3 cm, point P 7 cm from O: bisect OP, draw the semicircle, join PT, PT′. Each tangent = √(49 − 9) ≈ 6.32 cm.

**Common errors**
- Not bisecting accurately.
- Drawing a tangent through the centre.

> **🧠 Mnemonic — Tangent from a point**
> **"Join, Bisect, Arc, Join"**
> J — Join OP
> B — Bisect it
> A — Arc with M as centre
> J — Join P to the meeting points
> *Why it sticks:* the arc is the semicircle on OP, giving 90° at T.

---

## Unit 12 — Areas Related to Circles (5 marks)

### 12.1 Area and perimeter of a circle

**Definition.** Circumference (perimeter) is the length of the boundary; area is the region enclosed.

**Key facts**
1. Circumference = 2πr; area = πr².
2. π = 22/7 or 3.14 as the question states.
3. Semicircle perimeter = πr + 2r.

**Rules.** r = d/2.

**Worked example.** r = 7 cm: C = 2 × 22/7 × 7 = 44 cm; A = 22/7 × 49 = 154 cm².

**Common errors**
- Using diameter as radius.
- Mixing 2πr and πr².

> **🧠 Mnemonic — Circle formulas**
> **"Cherry pie: two pi r; Apple pie: pi r squared"**
> C — circumference, 2πr
> A — area, πr²
> *Why it sticks:* the classic pun — "pie are squared" is wrong, pie are round.

### 12.2 Areas of sectors and segments

**Definition.** A **sector** is the region between two radii and the arc; a **segment** is the region between a chord and the arc.

**Key facts**
1. Sector area = (θ/360) × πr²; arc length = (θ/360) × 2πr.
2. Triangle (△OAB) area = ½ r² sin θ; for θ = 90°: ½ r².
3. Segment area = sector area − triangle area (minor segment).

**Rules.** θ is in degrees.

**Worked example.** r = 14 cm, θ = 90°: sector = ¼ × 22/7 × 196 = 154 cm²; triangle = ½ × 196 = 98; minor segment = 56 cm².

**Common errors**
- Dividing by 180 instead of 360.
- Adding rather than subtracting the triangle for a minor segment.

> **🧠 Mnemonic — Sector and segment**
> **"Sector = slice of pizza; Segment = slice minus the triangle"**
> Sector — θ/360 × πr²
> Segment — sector − triangle
> *Why it sticks:* pizza slice with the tip cut off.

### 12.3 Combinations of plane figures

**Definition.** Areas of shapes made by joining or removing circles, squares, triangles, sectors.

**Key facts**
1. Shaded area = total − unshaded.
2. Diagonal of a square of side a = a√2.
3. Quadrant = ¼ circle.

**Rules.** Break into standard shapes; add or subtract.

**Worked example.** A square of side 14 cm with an inscribed circle: shaded = 196 − 154 = 42 cm².

**Common errors**
- Using the wrong radius (e.g. half the diagonal).
- Counting the same region twice.

> **🧠 Mnemonic — Shaded area**
> **"Big minus Small"**
> B — Big shape
> S — minus Small shape
> *Why it sticks:* most shaded areas are an outer figure with an inner one removed.

---

## Unit 13 — Surface Areas and Volumes (6 marks)

### 13.1 Cylinder

**Definition.** A solid with two parallel circular bases and a curved surface.

**Key facts**
1. CSA = 2πrh; TSA = 2πr(r + h); Volume = πr²h.
2. Hollow cylinder volume = πh(R² − r²).
3. Capacity is in litres (1000 cm³ = 1 L).

**Rules.** h = height, r = base radius.

**Worked example.** r = 7, h = 10: V = 22/7 × 49 × 10 = 1540 cm³.

**Common errors**
- Including bases in CSA.
- Not converting units.

> **🧠 Mnemonic — Cylinder**
> **"Volume = base times height"**
> πr² — base area
> h — height
> *Why it sticks:* every prism-like solid is base × height.

### 13.2 Cone

**Definition.** A solid with a circular base tapering to an apex.

**Key facts**
1. Slant height l = √(r² + h²).
2. CSA = πrl; TSA = πr(l + r); Volume = ⅓πr²h.
3. Volume of cone = ⅓ cylinder of same base and height.

**Rules.** Use l in CSA, h in volume.

**Worked example.** r = 3, h = 4: l = 5; CSA = π × 3 × 5 = 15π; V = ⅓π × 9 × 4 = 12π.

**Common errors**
- Using h for l in CSA.
- Forgetting ⅓.

> **🧠 Mnemonic — Cone**
> **"Slant for skin, Height for hold"**
> l — curved surface area uses slant height
> h — volume uses vertical height
> *Why it sticks:* the skin lies along the slant.

### 13.3 Sphere

**Definition.** A solid whose every surface point is equidistant from the centre.

**Key facts**
1. Surface area = 4πr²; Volume = 4/3 πr³.
2. A sphere's surface = 4 × area of the great circle.
3. Surface is curved only.

**Rules.** r = d/2.

**Worked example.** r = 3: SA = 36π; V = 36π.

**Common errors**
- Using r² in volume.
- Using the diameter as r.

> **🧠 Mnemonic — Sphere**
> **"Four pi r squared to cover; four-thirds pi r cubed to fill"**
> 4πr² — surface (cover)
> 4/3 πr³ — volume (fill)
> *Why it sticks:* area has 2 as exponent, volume 3.

### 13.4 Hemisphere

**Definition.** Half a sphere.

**Key facts**
1. CSA = 2πr²; TSA = 3πr²; Volume = ⅔πr³.
2. TSA includes the flat circular top (πr²).
3. Half of the sphere's results for CSA and volume.

**Rules.** TSA = CSA + base.

**Worked example.** r = 7: TSA = 3 × 22/7 × 49 = 462 cm².

**Common errors**
- Using 4πr² for CSA.
- Omitting the base in TSA.

> **🧠 Mnemonic — Hemisphere**
> **"Two, Three, Two-thirds"**
> 2πr² — curved
> 3πr² — total
> ⅔πr³ — volume
> *Why it sticks:* three numbers in a row.

### 13.5 Frustum

**Definition.** The portion of a cone left after cutting off the top by a plane parallel to the base.

**Key facts**
1. Slant height l = √(h² + (R − r)²).
2. CSA = π(R + r)l; TSA = π(R + r)l + πR² + πr².
3. Volume = ⅓πh(R² + r² + Rr).

**Rules.** R = large radius, r = small radius.

**Worked example.** R = 4, r = 2, h = 4: V = ⅓π × 4 (16 + 4 + 8) = 112π/3 cm³.

**Common errors**
- Using R − r where R + r is needed.
- Forgetting the base circles in TSA.

> **🧠 Mnemonic — Frustum**
> **"R-plus-r times slant"**
> π(R + r)l — curved area
> ⅓πh(R² + r² + Rr) — volume
> *Why it sticks:* R and r always appear together as a pair.

### 13.6 Combinations of solids

**Definition.** Objects formed by joining solids (cone on hemisphere, cylinder with hemispherical ends).

**Key facts**
1. Total volume = sum of volumes.
2. TSA = sum of exposed curved surfaces (not the joined faces).
3. Same r for matching radii.

**Rules.** Add areas of visible surfaces only.

**Worked example.** A toy is a cone (h = 12 cm) on a hemisphere (r = 3.5 cm). Volume = ⅔π(3.5)³ + ⅓π(3.5)²(12) = π(3.5)²[⅔(3.5) + 4] = 38.5π × 6.333 ≈ 765.9 cm³.

**Common errors**
- Adding the joined base twice.
- Using different radii.

> **🧠 Mnemonic — Visible only**
> **"If you can't see it, don't paint it"**
> Add only exposed faces
> *Why it sticks:* surface area is the paint needed.

### 13.7 Conversion of one solid to another

**Definition.** Recasting a solid into another shape; volume is conserved.

**Key facts**
1. V(original) = V(new) (number of new items × single volume).
2. Number of small items = total volume / volume of one.
3. Melting does not change volume, only shape.

**Rules.** n × V₁ = V₂.

**Worked example.** A sphere r = 3 cm melted into small spheres of r = 1 cm: n = (4/3π27)/(4/3π) = 27.

**Common errors**
- Equating surface areas instead of volumes.
- Forgetting to cube the radii.

> **🧠 Mnemonic — Recasting**
> **"Volume stays, shape strays"**
> V same, shape changes
> *Why it sticks:* a rhyming reminder that volume is conserved.

---

## Unit 14 — Statistics (7 marks)

### 14.1 Mean of grouped data

**Definition.** The average of grouped data using class marks.

**Key facts**
1. Direct: x̄ = Σfx/Σf; class mark x = (lower + upper)/2.
2. Assumed mean: x̄ = a + Σfd/Σf, d = x − a.
3. Step-deviation: x̄ = a + h·(Σfu/Σf), u = (x − a)/h.

**Rules.** Choose a near the centre; h is the class width.

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 2, 5, 3: x = 5, 15, 25; Σfx = 10 + 75 + 75 = 160; Σf = 10; mean = 16.

**Common errors**
- Using class limits instead of class marks.
- Forgetting to multiply by h in step-deviation.

> **🧠 Mnemonic — Mean methods**
> **"Direct, Assumed, Step"**
> D — Σfx/Σf
> A — a + Σfd/Σf
> S — a + h Σfu/Σf
> *Why it sticks:* each method just simplifies the numbers further.

### 14.2 Median of grouped data

**Definition.** The middle value, found using cumulative frequency.

**Key facts**
1. Median = l + [(n/2 − cf)/f] × h.
2. l = lower limit of the median class; cf = cumulative frequency before it; f = its frequency; h = width.
3. Median class: first class whose cf ≥ n/2.

**Rules.** Find n/2 first.

**Worked example.** n = 50; median class has l = 20, cf = 18, f = 12, h = 10: median = 20 + (25 − 18)/12 × 10 ≈ 25.83.

**Common errors**
- Using n instead of n/2.
- Using cf of the median class rather than the preceding one.

> **🧠 Mnemonic — Median formula**
> **"Little Nice Cat Fed Hay"**  (l + (n/2 − cf)/f × h)
> L — l, N — n/2, C — cf, F — f, H — h
> *Why it sticks:* a silly story orders the five symbols.

### 14.3 Mode of grouped data

**Definition.** The value occurring most often; for grouped data, estimated from the modal class.

**Key facts**
1. Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.
2. f₁ = frequency of modal class; f₀ before it; f₂ after.
3. Modal class has the greatest frequency.

**Rules.** Empirical: Mode = 3 Median − 2 Mean.

**Worked example.** l = 30, f₁ = 15, f₀ = 10, f₂ = 8, h = 10: mode = 30 + 5/12 × 10 = 34.17.

**Common errors**
- Swapping f₀ and f₂ (only matters for sign of the numerator).
- Using wrong denominator (2f₁ − f₀ − f₂).

> **🧠 Mnemonic — Empirical relation**
> **"3 Median minus 2 Mean = Mode"**
> Mode = 3·Median − 2·Mean
> *Why it sticks:* mean-median-mode in alphabetical order M-M-M, 3 and 2 after.

### 14.4 Cumulative frequency curve (ogive)

**Definition.** A graph of cumulative frequencies against class limits; **less than** and **more than** ogives.

**Key facts**
1. Less-than ogive: plot (upper limit, cf).
2. More-than ogive: plot (lower limit, cf).
3. The x-coordinate of their intersection is the median.

**Rules.** Draw a smooth curve; read n/2 on the y-axis.

**Worked example.** Mark n/2 = 25 on the y-axis, go right to the curve, drop down: the foot is the median.

**Common errors**
- Plotting cf against class marks.
- Using lower limits for a less-than ogive.

> **🧠 Mnemonic — Ogive points**
> **"Less-than uses Upper, More-than uses Lower"**
> L-T — Upper limits
> M-T — Lower limits
> *Why it sticks:* "less than 20" is an upper bound.

---

## Unit 15 — Probability (3 marks)

### 15.1 Classical definition

**Definition.** **Probability** of an event E: P(E) = (number of favourable outcomes)/(total number of equally likely outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1.
2. Impossible event: 0; sure event: 1.
3. P(E) + P(not E) = 1.

**Rules.** Outcomes must be equally likely.

**Worked example.** A die rolled once: P(prime) = 3/6 = ½ (2, 3, 5).

**Common errors**
- Writing probability > 1.
- Counting unequal outcomes (e.g. "sum" outcomes of two dice) as equally likely.

> **🧠 Mnemonic — Probability**
> **"Favourable over Total"**
> F — Favourable
> T — Total
> *Why it sticks:* F/T gives a fraction never above one.

### 15.2 Simple problems on single events

**Definition.** Problems with one random experiment: coin, die, cards, bag of balls.

**Key facts**
1. Coin: 2 outcomes. Die: 6. Deck: 52 cards (26 red, 26 black, 4 suits of 13, 12 face cards).
2. Complement: P(not E) = 1 − P(E).
3. Sum of probabilities of all outcomes = 1.

**Rules.** Count favourable and total carefully.

**Worked example.** A card drawn from 52: P(king of hearts or any ace) = 1/52 + 4/52 = 5/52.

**Common errors**
- Forgetting complements.
- Mis-stating the deck composition.

> **🧠 Mnemonic — Deck of cards**
> **"52 = 4 suits × 13; 12 face cards"**
> 4 — suits (♠ ♥ ♦ ♣)
> 13 — cards each
> 12 — J, Q, K in four suits
> *Why it sticks:* 4 × 13 = 52 like weeks in a year.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Euclid's division statement | "a = bq + r" | **D**ividend = **D**ivisor × **Q**uotient + **R**emainder |
| 2 | Test for ending in zero | "Two and Five make Zero" | 2 — needs a factor 2; 5 — and a factor 5 |
| 3 | HCF versus LCM powers | "HCF = Honest Common Few; LCM = Largest of Many" | H, C — HCF: only the common primes, smallest power; L, M — LCM: all primes, greatest power |
| 4 | Steps of an irrationality proof | "A-S-C-D-C" | A — Assume rational, p/q coprime; S — Square both sides; C — prime divides square, so divides number (Conclude p / a); D — Deduce it divides q too; C — Contradiction with coprime |
| 5 | Terminating test | "Only 2 and 5 may stay" | 2 — denominator may contain 2; 5 — and 5, nothing else |
| 6 | Graph shape by degree | "1 Line, 2 Parabola, 3 Wiggle" | 1 — degree 1: line; 2 — degree 2: parabola; 3 — degree 3: S-shaped curve |
| 7 | Sign pattern of coefficient relations | "Minus b, Plus c, Minus d — over a" | −b/a — sum of zeroes; +c/a — product (quadratic) / pair-sum (cubic); −d/a — product of three zeroes |
| 8 | Long-division cycle | "DMSB"** — Divide, Multiply, Subtract, Bring down | D — divide leading terms; M — multiply divisor by quotient term; S — subtract; B — bring down next term |
| 9 | Ratio test for consistency | "Different = One, All same = Many, Last differs = None" | a/a ≠ b/b — one solution (intersect); all three equal — many solutions (coincide); c ratio differs — no solution (parallel) |
| 10 | Substitution steps | "Isolate, Insert, Evaluate" | I — Isolate a variable; I — Insert into the other equation; E — Evaluate and back-substitute |
| 11 | Add or subtract? | "Same signs Subtract, Opposite signs Add" | S — Same → Subtract; O — Opposite → Add |
| 12 | Cross pattern | "x: b c, y: c a, 1: a b" | x — b₁c₂ − b₂c₁; y — c₁a₂ − c₂a₁; 1 — a₁b₂ − a₂b₁ |
| 13 | Reducible equations | "Flip to p-q, solve, flip back" | F — Flip (substitute reciprocals); S — Solve as linear; F — Flip back |
| 14 | Word-problem routine | "RUDE" | R — Read carefully; U — Unknowns named; D — Draw up two equations; E — Evaluate and check |
| 15 | Standard form letters | "A-B-C of the quadratic" | a — with x²; b — with x; c — alone |
| 16 | Splitting the middle term | "Product ac, Sum b" | P — Product of the two numbers = a × c; S — Sum = b |
| 17 | Completing the square | "Half it, Square it, Add it" | H — Half the x coefficient; S — Square it; A — Add to both sides |
| 18 | Quadratic formula song | "x equals minus b, plus or minus the square root of b squared minus four a c, all over two a" | −b ± √(b² − 4ac) over 2a |
| 19 | Discriminant cases | "Positive Two, Zero One, Negative None" | D > 0 — two real roots; D = 0 — one repeated root; D < 0 — none (real) |
| 20 | Check the roots | "Reject the Rogue" | R — Reject roots that make no physical sense |
| 21 | nth term | "a plus n-minus-one d" | a — first term; (n − 1) — steps taken; d — each step |
| 22 | Sum formula | "Half n times first-plus-last" | n/2 — half the count; (a + l) — first plus last |
| 23 | Which formula? | "One term = a-n; Total = S-n" | aₙ — a single term; Sₙ — the total |
| 24 | Similarity tests | "AAA, SSS, SAS — the ratio trio" | A — angles equal; S — sides proportional; S-A-S — included angle equal |
| 25 | BPT ratio | "Top over Bottom is the same on both sides" | AD/DB — top part over bottom part, left; AE/EC — top part over bottom part, right |
| 26 | Area vs side ratio | "Area is Always a Square of the side" | A — Area ratio; A — Always; S — Square of side ratio |
| 27 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | 3, 4, 5 — smallest; 5, 12, 13 — next; 8, 15, 17 and 7, 24, 25 — then these |
| 28 | Distance | "Pythagoras on the grid" | Δx — horizontal leg; Δy — vertical leg; √(Δx² + Δy²) — hypotenuse |
| 29 | Section formula cross | "m goes with the far end" | m — multiplies the second point; n — multiplies the first point |
| 30 | Midpoint | "Mean of x, mean of y" | x̄ — average of the x's; ȳ — average of the y's |
| 31 | Triangle area | "x times next-y minus next-next-y" | x₁ × (y₂ − y₃), then rotate 1→2→3→1 |
| 32 | SOH-CAH-TOA | SOH-CAH-TOA | S — Sine = Opposite / Hypotenuse; C — Cosine = Adjacent / Hypotenuse; T — Tangent = Opposite / Adjacent |
| 33 | sin table | "0, 1, 2, 3, 4 over 2, under the root" | √0/2 = 0, √1/2 = ½, √2/2, √3/2, √4/2 = 1 for 0°, 30°, 45°, 60°, 90° |
| 34 | Co-function | "Co swaps with non-Co at 90 minus" | sin ↔ cos; tan ↔ cot; sec ↔ cosec |
| 35 | Three identities | "1 + tan² = sec²; 1 + cot² = cosec²; sin² + cos² = 1" | The first two use "1 +"; the pairs are tan-sec, cot-cosec |
| 36 | Picking the ratio | "Height and ground → tan" | Opp. and adj. known → tan; Opp. and hyp. → sin; Adj. and hyp. → cos |
| 37 | Up or down | "Elevation Eyes up, Depression Down-eyes" | E — Elevation: looking up; D — Depression: looking down |
| 38 | Tangent vs secant | "Tangent Touches once, Secant Splits twice" | T — Tangent: Touch (1 point); S — Secant: Splits (2 points) |
| 39 | Tangent count | "Out = 2, On = 1, In = 0" | Outside — 2 tangents; On the circle — 1; Inside — 0 |
| 40 | Right angle at touch | "Touch makes 90" | T — Tangent point, T — Ticks a right angle with the radius |
| 41 | Segment division steps | "Ray, Mark, Join, Parallel" | R — Ray at an acute angle; M — Mark m + n points; J — Join last to B; P — Parallel from the m-th point |
| 42 | Scale factor m/n on the ray | "Mark the Bigger, Join the Denominator, Parallel from the Numerator" | M — mark the larger of m and n points on the ray; J — join the n-th (denominator) point to the base end; P — draw the parallel from the m-th (numerator) point |
| 43 | Tangent from a point | "Join, Bisect, Arc, Join" | J — Join OP; B — Bisect it; A — Arc with M as centre; J — Join P to the meeting points |
| 44 | Circle formulas | "Cherry pie: two pi r; Apple pie: pi r squared" | C — circumference, 2πr; A — area, πr² |
| 45 | Sector and segment | "Sector = slice of pizza; Segment = slice minus the triangle" | Sector — θ/360 × πr²; Segment — sector − triangle |
| 46 | Shaded area | "Big minus Small" | B — Big shape; S — minus Small shape |
| 47 | Cylinder | "Volume = base times height" | πr² — base area; h — height |
| 48 | Cone | "Slant for skin, Height for hold" | l — curved surface area uses slant height; h — volume uses vertical height |
| 49 | Sphere | "Four pi r squared to cover; four-thirds pi r cubed to fill" | 4πr² — surface (cover); 4/3 πr³ — volume (fill) |
| 50 | Hemisphere | "Two, Three, Two-thirds" | 2πr² — curved; 3πr² — total; ⅔πr³ — volume |
| 51 | Frustum | "R-plus-r times slant" | π(R + r)l — curved area; ⅓πh(R² + r² + Rr) — volume |
| 52 | Visible only | "If you can't see it, don't paint it" | Add only exposed faces |
| 53 | Recasting | "Volume stays, shape strays" | V same, shape changes |
| 54 | Mean methods | "Direct, Assumed, Step" | D — Σfx/Σf; A — a + Σfd/Σf; S — a + h Σfu/Σf |
| 55 | Median formula | "Little Nice Cat Fed Hay"**  (l + (n/2 − cf)/f × h) | L — l, N — n/2, C — cf, F — f, H — h |
| 56 | Empirical relation | "3 Median minus 2 Mean = Mode" | Mode = 3·Median − 2·Mean |
| 57 | Ogive points | "Less-than uses Upper, More-than uses Lower" | L-T — Upper limits; M-T — Lower limits |
| 58 | Probability | "Favourable over Total" | F — Favourable; T — Total |
| 59 | Deck of cards | "52 = 4 suits × 13; 12 face cards" | 4 — suits (♠ ♥ ♦ ♣); 13 — cards each; 12 — J, Q, K in four suits |

---

## Sources
- NCERT, *Mathematics — Textbook for Class X*.
- GBSHSE published chapter-wise marking scheme, reproduced in the parent syllabus `../GA_Class-10.md` §3.1.
