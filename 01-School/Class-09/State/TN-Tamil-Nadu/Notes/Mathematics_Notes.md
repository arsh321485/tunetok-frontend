---
notes_for: school|TN|Class-09
board: Tamil Nadu State Board (SCERT TN)
level: Class 9 (Secondary)
subject: Mathematics
textbook: Mathematics, Standard Nine (SCERT Tamil Nadu / TNTBESC, 2018 revised edition)
session: 2026-27
mnemonic_count: 21
last_written: 2026-10-06
---

# Tamil Nadu Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../TN_Class-09.md`, section 3.1 · Textbook: **Mathematics, Standard Nine**, SCERT Tamil Nadu / TNTBESC (2018 revised edition)*

## How to use these notes

Every unit and sub-topic of the syllabus table appears as its own heading, in syllabus order. Each section gives definition, key facts, rules, a short worked example, common errors and (where a list or sequence exists) a memory trigger. Mnemonics are marked 🧠 and collected in the Master List at the end.

---

## Unit 1 — Set Language

### 1.1 Sets and representation

**Definition.** A **set** is a well-defined collection of distinct objects (elements). "Well-defined" means we can decide for any object whether it belongs.

**Key facts**
1. Notation: capital letters name sets; `x ∈ A` means x belongs to A; `x ∉ A` means it does not.
2. **Roster (tabular) form:** list elements in braces, `A = {1, 2, 3}`. **Set-builder form:** `A = {x : x is a natural number, x < 4}`.
3. Order of listing and repetition do not change a set.
4. Standard sets: N (natural), W (whole), Z (integers), Q (rational), R (real).

**Worked example.** Write `{x : x is a prime less than 12}` in roster form. Primes below 12: 2, 3, 5, 7, 11 → `{2, 3, 5, 7, 11}`.

**Common errors.** Writing `{1,1,2}` as having 3 elements (it has 2). Calling "the collection of tall students" a set (not well-defined).

### 1.2 Types of sets

**Definition.** Sets are classified by size and relation.

**Key facts**
1. **Empty (null) set** `∅` or `{}`: no elements. `{0}` is NOT empty.
2. **Singleton:** exactly one element.
3. **Finite / infinite:** counting of elements ends / does not end.
4. **Equal sets:** same elements. **Equivalent sets:** same number of elements.
5. **Universal set U:** contains all objects under discussion.
6. **Disjoint sets:** no common element, `A ∩ B = ∅`.

**Worked example.** A = {1,2,3}, B = {a,b,c}: equivalent (3 each) but not equal.

**Common errors.** Writing `∅ = {0}`; mixing up equal and equivalent.

### 1.3 Subsets and power set

**Definition.** `A ⊆ B` (A is a **subset** of B) if every element of A is in B. A is a **proper subset** (`A ⊂ B`) if also `A ≠ B`. The **power set** P(A) is the set of all subsets of A.

**Key facts**
1. `∅` is a subset of every set; every set is a subset of itself.
2. If A has n elements: number of subsets = `2ⁿ`; proper subsets = `2ⁿ − 1`.
3. n(P(A)) = 2ⁿ.

**Worked example.** A = {a, b}. P(A) = {∅, {a}, {b}, {a,b}} → 2² = 4 subsets.

**Common errors.** Forgetting ∅ and A itself in the power set; writing `a ⊂ A` instead of `a ∈ A` (elements belong, sets are contained).

> **🧠 Mnemonic — Counting subsets**
> **"Two to the n"**
> Each element has 2 choices — IN or OUT — so n elements give 2 × 2 × … (n times) = 2ⁿ.
> *Why it sticks:* picture each element at a door with two options.

### 1.4 Set operations — union, intersection, difference, symmetric difference, complement

**Definition.**
- **Union** `A ∪ B` = elements in A or B (or both).
- **Intersection** `A ∩ B` = elements in both.
- **Difference** `A − B` = elements in A but not in B.
- **Symmetric difference** `A Δ B = (A − B) ∪ (B − A)` = elements in exactly one of A, B.
- **Complement** `A′ = U − A`.

**Key facts**
1. `A − B ≠ B − A` in general.
2. `A Δ B = (A ∪ B) − (A ∩ B)`.
3. Commutative: `A ∪ B = B ∪ A`, `A ∩ B = B ∩ A`. Associative and distributive: `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`.
4. `(A′)′ = A`, `U′ = ∅`, `∅′ = U`.

**Worked example.** A = {1,2,3,4}, B = {3,4,5}. A ∪ B = {1,2,3,4,5}; A ∩ B = {3,4}; A − B = {1,2}; B − A = {5}; A Δ B = {1,2,5}.

**Common errors.** Thinking union lists repeated elements twice; confusing `A − B` with `B − A`.

> **🧠 Mnemonic — Union vs intersection symbols**
> **"U for Union; ∩ is a cap on the 'and'"**
> ∪ looks like the letter U (Union = everything, "or"). ∩ looks like an arch/cap — "and" (only the overlap).
> *Why it sticks:* U is a cup that holds everything.

### 1.5 De Morgan's laws

**Definition.** Laws linking complement with union and intersection.

**Rules**
1. `(A ∪ B)′ = A′ ∩ B′`
2. `(A ∩ B)′ = A′ ∪ B′`

**Worked example.** U = {1..6}, A = {1,2}, B = {2,3}. A ∪ B = {1,2,3}; (A ∪ B)′ = {4,5,6}. A′ = {3,4,5,6}, B′ = {1,4,5,6}; A′ ∩ B′ = {4,5,6} ✓.

**Common errors.** Keeping the same operation after taking the complement. 

> **🧠 Mnemonic — De Morgan's rule**
> **"Break the bar, change the sign"**
> Complement bar over a union becomes separate bars joined by intersection, and vice versa.
> *Why it sticks:* breaking the bar flips the symbol.

### 1.6 Venn diagrams

**Definition.** A **Venn diagram** represents sets as regions (usually circles) inside a rectangle that stands for U.

**Key facts**
1. Overlapping circles show `A ∩ B`; disjoint circles show no common elements.
2. Subset: circle A drawn wholly inside circle B.
3. Shade the required region to show `A ∪ B`, `A − B`, `A′`, `A Δ B`.

**Worked example.** To show `A − B`, shade the part of A outside the overlap with B.

**Common errors.** Omitting the rectangle (universal set); shading the overlap for A − B.

### 1.7 Cardinality and problems on two and three sets

**Definition.** The **cardinality** n(A) is the number of elements of a finite set A.

**Rules**
1. `n(A ∪ B) = n(A) + n(B) − n(A ∩ B)`
2. `n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)`
3. `n(A − B) = n(A) − n(A ∩ B)`; `n(A′) = n(U) − n(A)`.

**Worked example.** In a class of 40, 25 like tea, 20 like coffee, 8 both. Either = 25 + 20 − 8 = 37; neither = 40 − 37 = 3.

**Common errors.** Adding n(A) + n(B) without subtracting the overlap; in three sets, forgetting to add back the triple intersection.

> **🧠 Mnemonic — Inclusion–exclusion signs**
> **"Singles add, pairs subtract, triple adds"**
> + singles, − pairs, + the triple overlap.
> *Why it sticks:* signs alternate +, −, +.

---

## Unit 2 — Real Numbers

### 2.1 Rational and irrational numbers

**Definition.** A **rational number** is one expressible as `p/q` with p, q integers, q ≠ 0. An **irrational number** cannot be so written.

**Key facts**
1. Examples of irrationals: √2, √3, π.
2. Rational + irrational = irrational; non-zero rational × irrational = irrational.
3. Sum or product of two irrationals may be rational (√2 × √2 = 2).
4. Between any two real numbers there are infinitely many rationals and irrationals.
5. √n is irrational when n is not a perfect square.

**Worked example.** Is 0.5 rational? Yes, 1/2. Is √16 rational? Yes, 4.

**Common errors.** Calling π = 22/7 exact (22/7 is only an approximation); thinking every square root is irrational.

### 2.2 Decimal representation — terminating and recurring

**Definition.** A decimal either **terminates** (ends, e.g. 0.25) or **recurs** (repeats, e.g. 0.333… = 0.3̄). Irrationals have non-terminating, non-recurring decimals.

**Key facts**
1. A rational p/q (lowest terms) terminates iff q has only 2 and/or 5 as prime factors.
2. Recurring decimal to fraction: let x = 0.3̄; 10x − x = 3 → x = 1/3.

**Worked example.** Convert 0.5̄7̄ (= 0.575757…) to a fraction. x = 0.5757…; 100x = 57.5757…; 99x = 57; x = 57/99 = 19/33.

**Common errors.** Multiplying by 10 when the repeating block has two digits (use 100).

### 2.3 Representation on the number line

**Definition.** Every real number corresponds to exactly one point on the **number line**, and every point to one real number.

**Key facts**
1. Terminating decimals are located by successive magnification (divide the interval into 10 parts).
2. √2 is located by constructing a right triangle with legs 1, 1 (hypotenuse √2) and swinging an arc onto the line; √3 uses legs √2 and 1, etc. (spiral).

**Worked example.** To plot √2: draw OA = 1 on the line, AB = 1 perpendicular at A; OB = √2; with centre O, radius OB, cut the line at P; P is √2.

**Common errors.** Taking the arc radius as AB instead of OB.

### 2.4 Operations on real numbers

**Definition.** Real numbers are closed under +, −, ×, ÷ (except by 0) in the sense of staying real, but irrationals are not closed under these.

**Key facts**
1. Properties hold: commutative, associative, distributive, identity, inverse.
2. Order: for a, b real exactly one of a < b, a = b, a > b holds.
3. To compare surds, square them or bring to common index.

**Worked example.** Compare √5 + √3 and √7 + √2: squares 8 + 2√15 ≈ 15.75 and 9 + 2√14 ≈ 16.48; so √5 + √3 < √7 + √2.

**Common errors.** Writing √a + √b = √(a+b).

### 2.5 Radicals and surds

**Definition.** A **radical** is an expression `ⁿ√a` (n = index, a = radicand). A **surd** is an irrational radical, i.e. `ⁿ√a` with a rational and the root irrational.

**Rules**
1. `√a × √b = √(ab)`; `√a ÷ √b = √(a/b)` (a, b ≥ 0).
2. `(√a)² = a`; `(√a + √b)(√a − √b) = a − b`.
3. Like surds (same radicand) can be added/subtracted: `3√2 + 5√2 = 8√2`.
4. Simplify: `√72 = √(36×2) = 6√2`.

**Worked example.** Simplify √50 + √18 = 5√2 + 3√2 = 8√2.

**Common errors.** Adding unlike surds (√2 + √3 ≠ √5); not extracting square factors.

### 2.6 Rationalising the denominator

**Definition.** **Rationalising** means removing the surd from the denominator by multiplying numerator and denominator by a suitable factor.

**Rules**
1. 1/√a → multiply by √a/√a → √a/a.
2. 1/(a + √b) → multiply by (a − √b)/(a − √b) (the **conjugate**) → (a − √b)/(a² − b).

**Worked example.** 1/(3 + √2) = (3 − √2)/(9 − 2) = (3 − √2)/7.

**Common errors.** Multiplying only the denominator; using the same sign instead of the conjugate sign.

### 2.7 Scientific notation

**Definition.** A number is in **scientific (standard) form** if written `a × 10ⁿ` with 1 ≤ a < 10 and n an integer.

**Key facts**
1. Large numbers: positive n (3,50,000 = 3.5 × 10⁵). Small: negative n (0.00042 = 4.2 × 10⁻⁴).
2. n = number of places the decimal point moves.

**Worked example.** Speed of light ≈ 300000000 m/s = 3 × 10⁸ m/s.

**Common errors.** Writing 35 × 10⁴ (a must be below 10); wrong sign of n for small numbers.

### 2.8 Laws of exponents

**Definition.** For `aⁿ`, a is the **base** and n the **exponent**.

**Rules** (a, b ≠ 0)
1. `aᵐ × aⁿ = aᵐ⁺ⁿ`
2. `aᵐ ÷ aⁿ = aᵐ⁻ⁿ`
3. `(aᵐ)ⁿ = aᵐⁿ`
4. `aᵐ bᵐ = (ab)ᵐ`; `aᵐ / bᵐ = (a/b)ᵐ`
5. `a⁰ = 1`; `a⁻ⁿ = 1/aⁿ`; `a^(1/n) = ⁿ√a`; `a^(m/n) = (ⁿ√a)ᵐ`

**Worked example.** 8^(2/3) = (∛8)² = 2² = 4.

**Common errors.** Adding exponents when multiplying different bases (2³ × 3² ≠ 6⁵); `(a + b)ⁿ ≠ aⁿ + bⁿ`; 0⁰ treated as 1 carelessly.

> **🧠 Mnemonic — Exponent laws**
> **"Multiply — add; divide — subtract; power of power — multiply"**
> Same base × : add powers. Same base ÷ : subtract. (aᵐ)ⁿ: multiply powers.
> *Why it sticks:* the operation drops one level down (× → +, ÷ → −, power → ×).

---

## Unit 3 — Algebra

### 3.1 Polynomials — degree, types, zeros

**Definition.** A **polynomial** in x is an expression `aₙxⁿ + … + a₁x + a₀` with non-negative integer powers and real coefficients. The **degree** is the highest power of x. A **zero** of p(x) is a value k with p(k) = 0.

**Key facts**
1. By number of terms: monomial (1), binomial (2), trinomial (3).
2. By degree: constant (0), linear (1), quadratic (2), cubic (3).
3. A linear polynomial ax + b has exactly one zero, −b/a. The zero polynomial has no defined degree.
4. 1/x, √x, x^(1/2) are not polynomials.

**Worked example.** Zero of p(x) = 3x − 6: 3x − 6 = 0 → x = 2.

**Common errors.** Stating degree of x²y³ as 2 (for a single variable only; in two variables it is 5 as a term); calling a constant's zero "0".

### 3.2 Remainder theorem and factor theorem

**Definition.** **Remainder theorem:** if p(x) is divided by (x − a), the remainder is p(a). **Factor theorem:** (x − a) is a factor of p(x) iff p(a) = 0.

**Rules**
1. Divisor (ax + b): remainder = p(−b/a).
2. To factorise a cubic, find a root by trial among factors of the constant term.

**Worked example.** Is (x − 1) a factor of x³ − 6x² + 11x − 6? p(1) = 1 − 6 + 11 − 6 = 0 → yes.

**Common errors.** Using p(−a) for (x − a); forgetting sign when divisor is (x + a) → use p(−a).

### 3.3 Algebraic identities

**Definition.** An **identity** is an equation true for all values of the variables.

**Rules**
1. `(a + b)² = a² + 2ab + b²`; `(a − b)² = a² − 2ab + b²`
2. `a² − b² = (a + b)(a − b)`
3. `(x + a)(x + b) = x² + (a + b)x + ab`
4. `(a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca`
5. `(a + b)³ = a³ + 3a²b + 3ab² + b³`; `(a − b)³ = a³ − 3a²b + 3ab² − b³`
6. `a³ + b³ = (a + b)(a² − ab + b²)`; `a³ − b³ = (a − b)(a² + ab + b²)`
7. If a + b + c = 0 then a³ + b³ + c³ = 3abc; in general `a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca)`.

**Worked example.** 102² = (100 + 2)² = 10000 + 400 + 4 = 10404.

**Common errors.** `(a + b)² = a² + b²` (missing 2ab); sign errors in a³ ± b³ expansion.

> **🧠 Mnemonic — Sum/difference of cubes signs**
> **"SOAP"**
> S — Same sign as the original (first bracket)
> O — Opposite sign (middle term of the quadratic)
> AP — Always Positive (last term)
> *Why it sticks:* a³ + b³ = (a + b)(a² − ab + b²): Same, Opposite, Always Positive.

### 3.4 Factorisation

**Definition.** **Factorising** writes a polynomial as a product of polynomials of lower degree.

**Key facts**
1. Methods: common factor; grouping; identities; splitting the middle term; factor theorem.
2. Splitting the middle term of `ax² + bx + c`: find two numbers with product ac and sum b.

**Worked example.** x² + 7x + 12: numbers with product 12, sum 7 → 3, 4 → (x + 3)(x + 4).

**Common errors.** Stopping before complete factorisation (e.g. leaving x² − 4 unfactored); sign errors when the constant is negative.

### 3.5 Synthetic division

**Definition.** **Synthetic division** is a shortcut to divide a polynomial by a linear divisor (x − a) using only coefficients.

**Rules**
1. Write coefficients in descending order (insert 0 for missing powers).
2. Bring down the first coefficient; multiply by a; add to next coefficient; repeat. Last number = remainder; others = quotient coefficients (degree one less).

**Worked example.** Divide x³ − 6x² + 11x − 6 by (x − 1): coefficients 1, −6, 11, −6; a = 1. Bring 1; 1 → −6 + 1 = −5; −5 → 11 − 5 = 6; 6 → −6 + 6 = 0. Quotient x² − 5x + 6, remainder 0.

**Common errors.** Omitting zero coefficients; using −a for divisor (x − a) wrongly (for x + 2 use a = −2).

### 3.6 GCD of polynomials

**Definition.** The **GCD (HCF)** of polynomials is the polynomial of greatest degree that divides each of them exactly.

**Rules**
1. Factorise each; take common factors with the lowest power.
2. Alternatively use the division algorithm repeatedly (dividend = divisor × quotient + remainder).
3. `GCD × LCM = product of the two polynomials`.

**Worked example.** GCD of x² − 4 and x² + 4x + 4: (x − 2)(x + 2) and (x + 2)² → GCD = x + 2.

**Common errors.** Taking the highest power instead of the lowest; ignoring numeric common factors.

### 3.7 Linear equations in two variables — graphical and algebraic solution

**Definition.** A **linear equation in two variables** has the form `ax + by + c = 0` (a, b not both 0); its graph is a straight line.

**Key facts**
1. It has infinitely many solutions (points on the line).
2. Graphical method: plot at least 2 (preferably 3) points per line; the intersection is the solution.
3. Algebraic methods: substitution, elimination, cross-multiplication.

**Worked example.** x + y = 5, x − y = 1. Add: 2x = 6 → x = 3; y = 2. Check: 3 + 2 = 5 ✓.

**Common errors.** Solving for one variable and not substituting back; wrong sign when subtracting equations.

### 3.8 Consistency of a pair of linear equations

**Definition.** A pair `a₁x + b₁y + c₁ = 0`, `a₂x + b₂y + c₂ = 0` is **consistent** if it has at least one solution, and **inconsistent** if none.

**Rules**
1. `a₁/a₂ ≠ b₁/b₂` → intersecting lines, unique solution (consistent).
2. `a₁/a₂ = b₁/b₂ = c₁/c₂` → coincident lines, infinitely many solutions (consistent, dependent).
3. `a₁/a₂ = b₁/b₂ ≠ c₁/c₂` → parallel lines, no solution (inconsistent).

**Worked example.** 2x + 3y = 6 and 4x + 6y = 18: 2/4 = 3/6 = 1/2 ≠ 6/18 = 1/3 → inconsistent.

**Common errors.** Comparing a₁/b₁ with a₂/b₂; forgetting to bring the equations to the form with c on the same side.

> **🧠 Mnemonic — Consistency conditions**
> **"Different slopes meet; same all-through merge; same slope, different c never meet"**
> a₁/a₂ ≠ b₁/b₂: one point. All three ratios equal: infinite. First two equal, third different: none.
> *Why it sticks:* think of two roads — crossing, overlapping, or parallel.

---

## Unit 4 — Geometry

### 4.1 Triangles — congruence and inequality

**Definition.** Two triangles are **congruent** if all corresponding sides and angles are equal (same shape and size).

**Key facts**
1. Congruence criteria: **SSS, SAS, ASA, AAS (or SAA), RHS**.
2. SSA (or ASS) does not prove congruence in general; AAA proves similarity, not congruence.
3. CPCT: corresponding parts of congruent triangles are equal.
4. Isosceles triangle: angles opposite equal sides are equal, and converse.
5. Exterior angle = sum of two interior opposite angles; angle sum = 180°.
6. **Inequalities:** the larger side is opposite the larger angle and vice versa; sum of any two sides > third side; perpendicular is the shortest segment from a point to a line.

**Worked example.** Sides 3, 4, 8: 3 + 4 = 7 < 8 → no triangle possible.

**Common errors.** Claiming SSA congruence; matching sides in the wrong order when writing congruence statements.

> **🧠 Mnemonic — Congruence rules**
> **"SSS, SAS, ASA, AAS, RHS — but never 'ASS'"**
> Side-Side-Side, Side-Angle-Side, Angle-Side-Angle, Angle-Angle-Side, Right-angle–Hypotenuse–Side.
> *Why it sticks:* the banned combination is the one to avoid (SSA is not a valid test).

### 4.2 Quadrilaterals and their properties

**Definition.** A **quadrilateral** is a closed figure with four sides; its angle sum is 360°.

**Key facts**
1. **Parallelogram:** opposite sides parallel; opposite sides and angles equal; diagonals bisect each other.
2. **Rectangle:** parallelogram with all angles 90°; diagonals equal.
3. **Rhombus:** parallelogram with all sides equal; diagonals bisect at right angles.
4. **Square:** rectangle + rhombus; diagonals equal, perpendicular, bisect.
5. **Trapezium:** one pair of parallel sides. **Kite:** two pairs of adjacent equal sides.

**Worked example.** Angles of a quadrilateral are x, 2x, 3x, 4x: 10x = 360 → x = 36°; angles 36°, 72°, 108°, 144°.

**Common errors.** Saying "diagonals of a parallelogram are equal"; forgetting a square is also a rhombus and a rectangle.

> **🧠 Mnemonic — Quadrilateral family**
> **"A square is a Rectangle-Rhombus Parallelogram"**
> Square ⊂ Rectangle and Rhombus ⊂ Parallelogram ⊂ Quadrilateral.
> *Why it sticks:* it gets stricter as you go down: each type inherits all the properties above it.

### 4.3 Parallelograms and theorems

**Definition.** Theorems on parallelograms formalise their properties.

**Key facts**
1. Opposite sides equal ⇔ parallelogram; opposite angles equal ⇔ parallelogram.
2. One pair of opposite sides equal and parallel ⇔ parallelogram.
3. Diagonals bisect each other ⇔ parallelogram.
4. **Mid-point theorem:** the segment joining mid-points of two sides of a triangle is parallel to the third side and half of it.
5. Parallelograms on the same base and between the same parallels have equal area; a triangle on the same base/parallels has half that area.

**Worked example.** In ΔABC, D, E are mid-points of AB, AC; BC = 10 cm → DE = 5 cm and DE ∥ BC.

**Common errors.** Applying the mid-point theorem when only one point is a mid-point.

### 4.4 Circles — chord and arc properties, cyclic quadrilaterals

**Definition.** A **chord** joins two points of a circle; an **arc** is a part of the circumference. A **cyclic quadrilateral** has all four vertices on a circle.

**Key facts**
1. Equal chords subtend equal angles at the centre; and conversely. Equal chords are equidistant from the centre.
2. The perpendicular from the centre to a chord bisects it; the line from the centre to the mid-point of a chord is perpendicular to it.
3. Angle subtended by an arc at the centre = twice that at any point on the remaining circle.
4. Angles in the same segment are equal; angle in a semicircle = 90°.
5. Opposite angles of a cyclic quadrilateral are supplementary (sum 180°); exterior angle = interior opposite angle.

**Worked example.** Cyclic quad ABCD, ∠A = 70° → ∠C = 180° − 70° = 110°.

**Common errors.** Forgetting that the central angle is double (not equal to) the angle at the circumference; applying the cyclic property to non-cyclic quads.

### 4.5 Constructions — centroid, orthocentre, circumcentre, incentre

**Definition.** The four **triangle centres** are points where special lines meet.

**Key facts**
1. **Centroid:** meeting point of the medians; divides each median 2 : 1 from the vertex.
2. **Orthocentre:** meeting point of the altitudes.
3. **Circumcentre:** meeting point of the perpendicular bisectors of the sides; centre of the circumcircle.
4. **Incentre:** meeting point of the angle bisectors; centre of the incircle.
5. Obtuse triangle: orthocentre and circumcentre lie outside; right triangle: orthocentre at the right-angle vertex, circumcentre at the hypotenuse mid-point.

**Worked example (steps, circumcentre).** Draw perpendicular bisectors of AB and BC with compass; their intersection is O; with radius OA draw the circumcircle.

**Common errors.** Mixing up which line gives which centre; bisecting angles instead of sides for the circumcentre.

> **🧠 Mnemonic — Centre ↔ line**
> **"MAP-B: Medians-Altitudes-Perpendicular bisectors-Bisectors → C-O-C-I"**
> Centroid — Medians; Orthocentre — Altitudes; Circumcentre — Perpendicular bisectors; Incentre — angle Bisectors.
> *Why it sticks:* the order C-O-C-I matches M-A-P-B in the same sequence.

---

## Unit 5 — Coordinate Geometry

### 5.1 Cartesian plane and quadrants

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines: the horizontal **x-axis** and vertical **y-axis**, meeting at the **origin** O(0, 0). The axes divide the plane into four **quadrants**.

**Key facts**
1. Quadrant I: (+, +); II: (−, +); III: (−, −); IV: (+, −).
2. Points on the x-axis have y = 0; on the y-axis have x = 0.
3. The first number of an ordered pair is the **abscissa** (x), the second the **ordinate** (y).

**Worked example.** (−3, 5) lies in Quadrant II; (4, 0) lies on the x-axis.

**Common errors.** Reversing x and y; saying axis points belong to a quadrant.

> **🧠 Mnemonic — Quadrant order and signs**
> **"All Stations To Chennai"** (ASTC, counter-clockwise from QI)
> All positive (I); Sine positive (II); Tangent positive (III); Cosine positive (IV) — and in coordinates: (+,+), (−,+), (−,−), (+,−).
> *Why it sticks:* quadrants run anticlockwise, the same direction as angle measure.

### 5.2 Plotting points

**Definition.** To **plot** (a, b): start at O, move a units along x (right if a > 0, left if a < 0), then b units parallel to y.

**Key facts**
1. Choose a suitable scale on both axes; mark points with a dot and label.
2. Distinct ordered pairs give distinct points: (2, 3) ≠ (3, 2).

**Worked example.** Plot A(2, 3), B(−2, 3), C(−2, −3), D(2, −3): they form a rectangle of sides 4 and 6.

**Common errors.** Unequal or inconsistent scales; counting the origin as a unit.

### 5.3 Distance formula

**Definition.** The distance between P(x₁, y₁) and Q(x₂, y₂) follows from Pythagoras' theorem.

**Rules**
1. `PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]`
2. Distance from origin: `√(x² + y²)`.

**Worked example.** A(1, 2), B(4, 6): AB = √(9 + 16) = √25 = 5.

**Common errors.** Forgetting the square root; subtracting x from y; losing a negative sign inside the square (it disappears after squaring).

### 5.4 Section formula (internal and external)

**Definition.** A point P divides AB in the ratio m : n. **Internally** P lies between A and B; **externally** it lies on the line outside the segment.

**Rules**
1. Internal: `P = ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n))`
2. External: `P = ((m x₂ − n x₁)/(m − n), (m y₂ − n y₁)/(m − n))`

**Worked example.** Divide A(1, 2), B(7, 8) internally 1 : 2: x = (1×7 + 2×1)/3 = 3; y = (1×8 + 2×2)/3 = 4 → (3, 4).

**Common errors.** Swapping m and n (m goes with the second point's coordinates); using the internal formula for external division.

> **🧠 Mnemonic — Section formula pattern**
> **"Cross multiply the ratio, add over the total"**
> m with the far point (x₂), n with the near point (x₁), divide by m + n.
> *Why it sticks:* the ratio part is crossed over — m pairs with B, n with A.

### 5.5 Midpoint

**Definition.** The **midpoint** of AB divides it in the ratio 1 : 1.

**Rules**
1. `M = ((x₁ + x₂)/2, (y₁ + y₂)/2)`

**Worked example.** Midpoint of (−2, 3) and (4, 7) = (1, 5).

**Common errors.** Subtracting the coordinates instead of adding.

### 5.6 Centroid of a triangle

**Definition.** The **centroid** G is the meeting point of the medians; it divides each median 2 : 1.

**Rules**
1. `G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3)`

**Worked example.** Vertices (0, 0), (6, 0), (3, 9): G = (9/3, 9/3) = (3, 3).

**Common errors.** Dividing by 2 instead of 3.

### 5.7 Collinearity

**Definition.** Points are **collinear** if they lie on one straight line.

**Rules**
1. Three points A, B, C are collinear if the largest of AB, BC, CA equals the sum of the other two (AB + BC = AC).
2. Equivalently, the slopes AB and BC are equal; equivalently, the area of triangle ABC is zero.

**Worked example.** A(1, 1), B(2, 2), C(4, 4): AB = √2, BC = 2√2, AC = 3√2; √2 + 2√2 = 3√2 → collinear.

**Common errors.** Adding the two shorter distances to the wrong side; arithmetic errors with squares.

---

## Unit 6 — Trigonometry

### 6.1 Trigonometric ratios of an acute angle

**Definition.** In a right triangle with acute angle θ: `sin θ = opposite/hypotenuse`, `cos θ = adjacent/hypotenuse`, `tan θ = opposite/adjacent`. Reciprocals: cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.

**Key facts**
1. `tan θ = sin θ / cos θ`; `sin² θ + cos² θ = 1`; `1 + tan² θ = sec² θ`; `1 + cot² θ = cosec² θ`.
2. Ratios depend only on the angle, not on the triangle's size.
3. Pythagorean triples (3, 4, 5), (5, 12, 13), (8, 15, 17) help find ratios quickly.

**Worked example.** If sin θ = 3/5, hypotenuse 5, opposite 3, adjacent 4 → cos θ = 4/5, tan θ = 3/4.

**Common errors.** Taking "opposite" and "adjacent" relative to the wrong angle; writing sin²θ as sin θ².

> **🧠 Mnemonic — Ratio definitions**
> **"SOH-CAH-TOA"**
> Sin = Opposite/Hypotenuse; Cos = Adjacent/Hypotenuse; Tan = Opposite/Adjacent.
> *Why it sticks:* the standard universal trigger, said as one word.

### 6.2 Ratios of 0°, 30°, 45°, 60°, 90°

**Definition.** Standard-angle values come from the 30-60-90 and 45-45-90 triangles.

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Key facts**
1. sin rises 0 → 1; cos falls 1 → 0; tan rises from 0 and is undefined at 90°.
2. cosec 30° = 2, sec 60° = 2, cot 45° = 1.

**Worked example.** sin 30° cos 60° + sin 60° cos 30° = ¼ + ¾ = 1.

**Common errors.** Swapping the sin and cos rows; writing tan 90° = ∞ as a number.

> **🧠 Mnemonic — Sine table**
> **"√0, √1, √2, √3, √4 all over 2"**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, ½, 1/√2, √3/2, 1. Cos is the same list reversed.
> *Why it sticks:* counting 0 to 4 under the root.

### 6.3 Complementary angles

**Definition.** Two angles are **complementary** if they sum to 90°.

**Rules**
1. `sin(90° − θ) = cos θ`; `cos(90° − θ) = sin θ`
2. `tan(90° − θ) = cot θ`; `cot(90° − θ) = tan θ`
3. `sec(90° − θ) = cosec θ`; `cosec(90° − θ) = sec θ`

**Worked example.** sin 65° / cos 25° = cos 25° / cos 25° = 1.

**Common errors.** Using (180° − θ) instead of (90° − θ); not noticing the co-function pair.

> **🧠 Mnemonic — Co-functions**
> **"Co means complement"**
> sin ↔ cos, tan ↔ cot, sec ↔ cosec: the "co-" ratio of the complement equals the original.
> *Why it sticks:* the name itself says "of the complement".

### 6.4 Trigonometric tables

**Definition.** A **trigonometric table** lists the values of the ratios for angles (usually every 1°, to four decimals).

**Key facts**
1. Look up by angle in the left column and ratio in the top row; for minutes use the "mean difference" columns (add for sin, tan; subtract for cos).
2. Values are approximations.
3. Table values: sin 30° = 0.5, sin 45° ≈ 0.7071, sin 60° ≈ 0.8660.

**Worked example.** Find sin 42° from the table: row 42, column sin → 0.6691. ⚠️ Unverified — the table in the textbook may round to four places; use the book's table for exam answers.

**Common errors.** Adding the mean difference for cosine (it is subtracted since cos decreases).

### 6.5 Simple applications

**Definition.** Trigonometry finds heights and distances using the **angle of elevation** (looking up from the horizontal) and **angle of depression** (looking down from the horizontal).

**Key facts**
1. Draw a right triangle; mark the known angle and side.
2. tan θ = height/distance is the most-used ratio.
3. Angle of elevation from the object to the observer equals the angle of depression from the observer's high point to the object (alternate angles).

**Worked example.** A pole casts a 10 m shadow when the sun's elevation is 45°. tan 45° = h/10 → h = 10 m.

**Common errors.** Measuring the angle from the vertical instead of the horizontal; ignoring the observer's eye height.

---

## Unit 7 — Mensuration

### 7.1 Heron's formula

**Definition.** **Heron's formula** gives the area of a triangle from its three sides a, b, c without the height.

**Rules**
1. `s = (a + b + c)/2` (semi-perimeter).
2. `Area = √[s(s − a)(s − b)(s − c)]`.

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21×8×7×6) = √7056 = 84 cm².

**Common errors.** Using the perimeter instead of the semi-perimeter; omitting the final square root.

> **🧠 Mnemonic — Heron's formula**
> **"S times S-minus-a, S-minus-b, S-minus-c, all under the root"**
> s = half the perimeter; multiply s by each (s − side), then take √.
> *Why it sticks:* repeated "S-minus" chant.

### 7.2 Area of a triangle and quadrilateral

**Definition.** The area of a figure is the surface it covers, in square units.

**Rules**
1. Triangle: `½ × base × height`; equilateral: `(√3/4) a²`; right-angled: ½ × product of legs.
2. Quadrilateral: split by a diagonal into two triangles and add; or `½ × d × (h₁ + h₂)` where h₁, h₂ are perpendiculars to the diagonal d.
3. Parallelogram `b × h`; rhombus `½ d₁ d₂`; trapezium `½ (a + b) h`; rectangle `l × b`; square `a²`.

**Worked example.** Quadrilateral with diagonal 20 cm, offsets 6 cm and 4 cm: area = ½ × 20 × (6 + 4) = 100 cm².

**Common errors.** Using the slant side as height; forgetting to use square units.

### 7.3 Surface area and volume of the cuboid and cube

**Definition.** **Surface area** is the total area of faces; **volume** is the space enclosed. The **lateral surface area** (LSA) excludes top and bottom.

**Rules** (cuboid l, b, h; cube edge a)
1. Cuboid: `TSA = 2(lb + bh + hl)`; `LSA = 2h(l + b)`; `V = l × b × h`; diagonal `√(l² + b² + h²)`.
2. Cube: `TSA = 6a²`; `LSA = 4a²`; `V = a³`; diagonal `a√3`.

**Worked example.** Cuboid 5 × 4 × 3 cm: TSA = 2(20 + 12 + 15) = 94 cm²; V = 60 cm³.

**Common errors.** Mixing units (cm with m); giving volume in square units.

> **🧠 Mnemonic — Cuboid areas**
> **"Pairs of faces: lb, bh, hl — double them"**
> Three different face pairs: length×breadth, breadth×height, height×length; TSA = 2 × (sum).
> *Why it sticks:* three pairs of opposite faces in a box.

### 7.4 Conversion of units

**Definition.** Converting a measure from one unit to another keeps the quantity the same.

**Key facts**
1. Length: 1 m = 100 cm; 1 km = 1000 m.
2. Area: 1 m² = 10,000 cm².
3. Volume: 1 m³ = 10,00,000 cm³; 1 litre = 1000 cm³; 1 m³ = 1000 litres.

**Worked example.** A tank 2 m × 1 m × 1 m holds 2 m³ = 2000 litres.

**Common errors.** Using 100 instead of 10,000 (or 10⁶) for area/volume conversions.

---

## Unit 8 — Statistics

### 8.1 Collection and organisation of data

**Definition.** **Data** are collected facts or numbers. **Primary data** are collected first-hand (survey, experiment); **secondary data** come from existing records. **Raw (ungrouped) data** are unorganised observations.

**Key facts**
1. **Range** = highest value − lowest value.
2. **Tally marks** (bundles of five: ||||/) help count frequencies.
3. Arranging data in ascending or descending order is the first step.

**Worked example.** Marks 5, 8, 5, 7, 8, 5 → ascending 5, 5, 5, 7, 8, 8; range = 8 − 5 = 3.

**Common errors.** Miscounting tallies; computing range with a negative result (always high − low).

### 8.2 Frequency distribution

**Definition.** A **frequency distribution** lists each value (or class) with the number of times it occurs, the **frequency** f.

**Key facts**
1. **Class interval** = a range like 10–20; **class width** = upper limit − lower limit; **class mark** = (upper + lower)/2.
2. **Cumulative frequency** (cf) = running total of frequencies.
3. Inclusive classes (10–19, 20–29) are converted to exclusive (9.5–19.5, …) by adjusting by half the gap.
4. Sum of frequencies = total number of observations N.

**Worked example.** Class 10–20, 20–30: class marks 15 and 25; width 10.

**Common errors.** Putting a boundary value in two classes (upper limit is excluded in exclusive classes); wrong cumulative additions.

### 8.3 Graphical representation — histogram, frequency polygon, ogive

**Definition.** A **histogram** is a set of adjacent rectangles with class intervals on the x-axis and frequencies on the y-axis. A **frequency polygon** joins the mid-points of tops of histogram bars (class marks vs. frequencies) with an extra class at each end of zero frequency. An **ogive** (cumulative frequency curve) plots cumulative frequency against class boundaries.

**Key facts**
1. Histogram bars have no gaps (unlike bar graphs).
2. "Less than" ogive uses upper limits; "more than" ogive uses lower limits; the intersection of the two gives the median.
3. If classes are unequal, bar height should be proportional to frequency per unit width.

**Worked example.** To draw a "less than" ogive, plot points (upper limit, cf) such as (20, 5), (30, 12), (40, 20) and join them with a smooth curve.

**Common errors.** Leaving gaps in histograms; plotting cf against class marks instead of upper limits.

> **🧠 Mnemonic — Graph types**
> **"Histogram = Hugging bars; Polygon = Peaks joined; Ogive = Over-the-top cumulative"**
> H — bars touch (no gap); P — join mid-tops; O — cumulative curve (S-shape).
> *Why it sticks:* the first letter signals the key feature.

### 8.4 Measures of central tendency — mean, median, mode for raw, grouped and ungrouped data

**Definition.** A **measure of central tendency** is a single value representing the centre of the data. **Mean** = average; **median** = middle value when arranged in order; **mode** = most frequent value.

**Rules**
1. Raw data: `Mean = Σx / n`.
2. Ungrouped frequency table: `Mean = Σfx / Σf`.
3. Grouped data (direct method): `Mean = Σfx / Σf`, x = class mark. Assumed-mean method: `Mean = A + Σfd / Σf`, d = x − A.
4. Median (raw, n values sorted): n odd → the ((n + 1)/2)th value; n even → average of the (n/2)th and (n/2 + 1)th values.
5. Median (grouped): `l + [(N/2 − cf)/f] × h` (l = lower boundary of median class, cf = cumulative frequency before it, f = its frequency, h = class width). ⚠️ Unverified — whether the Class 9 TN syllabus asks for the grouped-median formula or only the ogive method; confirm in the textbook.
6. Mode: highest frequency value (raw); for grouped, `l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h`, with f₀, f₂ frequencies before/after the modal class.
7. Empirical relation: `Mode = 3 Median − 2 Mean`.

**Worked example.** Data 3, 5, 5, 7, 10: mean = 30/5 = 6; median = 5; mode = 5.

**Common errors.** Not sorting before finding the median; dividing Σfx by the number of classes rather than Σf; reporting "no mode" when two values tie (it is bimodal).

> **🧠 Mnemonic — Three Ms**
> **"Mean = Mathematical average; Median = Middle; Mode = Most"**
> Mean — add and share; Median — middle of the ordered list; Mode — most often.
> *Why it sticks:* all three begin with M and the second word gives the job.

---

## Unit 9 — Probability

### 9.1 Random experiment

**Definition.** A **random experiment** is a process whose outcome is uncertain but whose possible outcomes are known beforehand, and which can be repeated under the same conditions.

**Key facts**
1. Examples: tossing a coin, rolling a die, drawing a card.
2. Each repetition is a **trial**; a result is an **outcome**.

**Worked example.** Tossing a coin: outcomes H or T; which one occurs cannot be predicted.

**Common errors.** Calling a fixed-outcome act (e.g. heating water to 100°C at sea level) random.

### 9.2 Sample space

**Definition.** The **sample space** S is the set of all possible outcomes of a random experiment.

**Key facts**
1. Coin: S = {H, T}; two coins: {HH, HT, TH, TT}; die: S = {1, 2, 3, 4, 5, 6}.
2. A pack of cards: 52 cards; 4 suits (♠ ♣ red ♥ ♦) × 13; 12 face cards; 26 red, 26 black.
3. n(S) for n coins = 2ⁿ; for two dice = 36.

**Worked example.** Tossing a coin and rolling a die: n(S) = 2 × 6 = 12.

**Common errors.** Missing HT and TH as separate outcomes.

> **🧠 Mnemonic — Cards in a deck**
> **"4 suits × 13 = 52; 3 faces × 4 = 12"**
> Face cards: Jack, Queen, King in each of 4 suits. Colours: 26 red, 26 black.
> *Why it sticks:* the multiplication is the entire deck structure.

### 9.3 Events

**Definition.** An **event** E is a subset of the sample space (a collection of outcomes of interest).

**Key facts**
1. **Sure (certain) event** = S, probability 1; **impossible event** = ∅, probability 0.
2. **Elementary event:** exactly one outcome.
3. **Complementary event** E′ (not E): all outcomes not in E.
4. **Mutually exclusive events** cannot occur together.

**Worked example.** Rolling a die, E = "even number" = {2, 4, 6}; E′ = {1, 3, 5}.

**Common errors.** Confusing an outcome with an event; treating non-exclusive events as exclusive.

### 9.4 Empirical probability

**Definition.** **Empirical (experimental) probability** of an event E = number of trials in which E occurred ÷ total number of trials.

**Rules**
1. `P(E) = (number of trials with E) / (total trials)`
2. 0 ≤ P(E) ≤ 1; `P(E) + P(not E) = 1`.
3. Sum of probabilities of all elementary events = 1.
4. With more trials, empirical probability approaches the theoretical probability.

**Worked example.** A coin tossed 100 times shows 56 heads: P(head) = 56/100 = 0.56.

**Common errors.** Using the number of favourable outcomes instead of trials; giving a probability above 1 or negative.

> **🧠 Mnemonic — Probability bounds**
> **"Zero to one, never more; one minus it gives the other"**
> 0 ≤ P ≤ 1; P(not E) = 1 − P(E).
> *Why it sticks:* a short rhyme covers range and complement.

### 9.5 Simple problems

**Definition.** Problems that apply `P(E) = n(E)/n(S)` (equally likely outcomes) or empirical frequencies to find the chance of a simple event.

**Rules**
1. `P(E) = (favourable outcomes) / (total outcomes)`.
2. `P(E) = 1 − P(E′)`.

**Worked example.** One die rolled; P(number greater than 4) = outcomes {5, 6} → 2/6 = 1/3.

**Common errors.** Not reducing fractions; assuming outcomes are equally likely when they are not.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number of subsets | Two to the n | 2 choices (in/out) per element → 2ⁿ |
| 2 | Union vs intersection symbols | U for Union; ∩ is a cap | ∪ = or/all; ∩ = and/overlap |
| 3 | De Morgan's laws | Break the bar, change the sign | Complement of ∪ → ∩ of complements, and vice versa |
| 4 | Inclusion–exclusion | Singles add, pairs subtract, triple adds | +, −, + signs |
| 5 | Exponent laws | Multiply–add; divide–subtract; power–multiply | aᵐaⁿ = aᵐ⁺ⁿ; aᵐ/aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ |
| 6 | Sum/difference of cubes | SOAP | Same, Opposite, Always Positive |
| 7 | Consistency of linear pair | Different slopes meet; all same merge; same slope different c never meet | Ratio conditions for unique / infinite / no solution |
| 8 | Congruence rules | SSS, SAS, ASA, AAS, RHS | Valid tests; SSA not valid |
| 9 | Quadrilateral family | Square is a Rectangle-Rhombus Parallelogram | Square inherits all properties above it |
| 10 | Triangle centres | MAP-B → C-O-C-I | Medians–centroid; Altitudes–orthocentre; Perpendicular bisectors–circumcentre; angle Bisectors–incentre |
| 11 | Quadrant signs | All Stations To Chennai | (+,+), (−,+), (−,−), (+,−) anticlockwise; ASTC for trig signs |
| 12 | Section formula | Cross multiply the ratio, add over the total | m with x₂, n with x₁, over m + n |
| 13 | Trig ratios | SOH-CAH-TOA | Sin = O/H; Cos = A/H; Tan = O/A |
| 14 | Standard sine values | √0 … √4 over 2 | 0, ½, 1/√2, √3/2, 1 |
| 15 | Complementary angles | Co means complement | sin(90° − θ) = cos θ etc. |
| 16 | Heron's formula | S times S-minus-a, b, c under the root | √[s(s−a)(s−b)(s−c)] |
| 17 | Cuboid TSA | Pairs of faces: lb, bh, hl — double them | 2(lb + bh + hl) |
| 18 | Graph types | Histogram bars hug; Polygon peaks; Ogive over-the-top | Touching bars; mid-top joins; cumulative curve |
| 19 | Central tendency | Mean = Mathematical average; Median = Middle; Mode = Most | Definitions of the three Ms |
| 20 | Pack of cards | 4 × 13 = 52; 3 × 4 = 12 | Suits × ranks; face cards |
| 21 | Probability bounds | Zero to one, never more | 0 ≤ P ≤ 1; P(E′) = 1 − P(E) |

---

## Sources

- *Mathematics, Standard Nine*, SCERT Tamil Nadu / TNTBESC (2018 revised edition).
- Parent syllabus: `../TN_Class-09.md`, section 3.1 Mathematics.
- Standard secondary-school mathematics references (general textbook knowledge); formulae to be checked against the prescribed textbook.
