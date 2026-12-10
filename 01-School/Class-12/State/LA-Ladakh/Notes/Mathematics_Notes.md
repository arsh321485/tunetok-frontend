---
notes_for: school|LA|Class-12|Science-PCM
board: Ladakh (UT) - CBSE Mathematics (041)
level: Class 12 - Science (PCM)
subject: Mathematics
textbook: Mathematics Part I & II, NCERT (rationalised edition)
session: 2026-27
mnemonic_count: 12
last_written: 2026-10-17
---

# Ladakh (UT) Class 12 Science — Mathematics (041): Complete Study Notes
*Based on the syllabus in `../LA_Class-12_Science-PCM.md` §3.3 · Textbook: Mathematics Part I & II, NCERT (rationalised edition)*

> Scope note: theory 80 marks (3 h) + internal assessment 20. Unit marks: I Relations and Functions 8, II Algebra 10, III Calculus 35, IV Vectors and 3-D Geometry 14, V Linear Programming 5, VI Probability 8.

> ⚠️ Unverified — the 2026-27 blueprint was not checked against a live CBSE source. Proofs required in NCERT (e.g. derivative of standard functions, properties of definite integrals) are indicated but not reproduced in full.

## How to use these notes
Six `##` units follow the six units of §3.3; every sub-topic in the syllabus table has its own `###` heading with Definition, Key facts, Rules/formulas, a worked example, Common errors and (where there is a list or sequence) a mnemonic box with its expansion directly below. All mnemonics are collected in the Master List at the end.

---

## Unit I — Relations and Functions (Relations and Functions; Inverse Trigonometric Functions)

### 1.1 Types of relations — reflexive, symmetric, transitive

**Definition.** A **relation** R from A to B is a subset of A × B. A relation on A is **reflexive** if (a, a) ∈ R for all a ∈ A; **symmetric** if (a, b) ∈ R ⇒ (b, a) ∈ R; **transitive** if (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R.

**Key facts**
1. Empty relation R = ∅ and universal relation R = A × A are the trivial relations.
2. Number of relations from A to B with |A| = m, |B| = n: 2^{mn}.
3. On a set of n elements, the number of reflexive relations is 2^{n(n−1)}, symmetric relations 2^{n(n+1)/2}.
4. The empty relation on a non-empty set is symmetric and transitive but not reflexive.
5. Domain = set of first elements; range = set of second elements; codomain = B.

**Worked example.** On A = {1, 2, 3}, R = {(1,1), (2,2), (3,3), (1,2), (2,1)}: reflexive (all (a, a) present); symmetric ((1,2) ↔ (2,1)); transitive ((1,2),(2,1) → (1,1) present, etc.).

**Common errors**
- Claiming a relation is reflexive without checking every element of A.
- Treating "no pair violates the condition" as failure in the transitive test (vacuous truth holds).

### 1.2 Equivalence relations

**Definition.** A relation that is **reflexive, symmetric and transitive** is an **equivalence relation**. It partitions the set into disjoint **equivalence classes**.

**Key facts**
1. Classic examples: "is congruent to" on triangles; "is parallel to" on lines; "has the same remainder mod n" on integers; R = {(a, b): |a − b| is even}.
2. "Is a divisor of" is reflexive and transitive but not symmetric; "<" is only transitive; "is perpendicular to" is only symmetric.
3. The equivalence class [a] = {x : (x, a) ∈ R}. Any two classes are equal or disjoint.
4. Proof method: verify R, S, T separately.

**Worked example.** R on Z: (a, b) ∈ R iff 2 divides (a − b). Reflexive: a − a = 0. Symmetric: 2 | (a − b) ⇒ 2 | (b − a). Transitive: 2 | (a − b), 2 | (b − c) ⇒ 2 | (a − c). So R is an equivalence relation with two classes: evens and odds.

**Common errors**
- Proving only symmetry and transitivity (forgetting reflexivity).
- Assuming that symmetric plus transitive implies reflexive (it does not, if some element has no related partner).

> **🧠 Mnemonic — Equivalence relation**
> **RST**
> R — Reflexive (a R a)
> S — Symmetric (a R b ⇒ b R a)
> T — Transitive (a R b, b R c ⇒ a R c)
> *Why it sticks:* three consecutive letters R-S-T, as in the alphabet.

### 1.3 One-to-one and onto functions

**Definition.** A **function** f: A → B assigns each element of A exactly one element of B. f is **one-one (injective)** if f(x₁) = f(x₂) ⇒ x₁ = x₂; **onto (surjective)** if every element of B is an image (range = codomain); **bijective** if both.

**Key facts**
1. Test for one-one: assume f(x₁) = f(x₂) and prove x₁ = x₂ (or horizontal line test).
2. Test for onto: for arbitrary y ∈ B, solve y = f(x) for x ∈ A.
3. For finite sets with |A| = m, |B| = n: number of functions nᵐ; one-one functions n!/(n − m)! (m ≤ n); onto functions need m ≥ n; bijections n! (m = n).
4. If f: A → A with A finite: one-one ⇔ onto.
5. **Composition:** (g∘f)(x) = g(f(x)); in general f∘g ≠ g∘f; composition of two bijections is a bijection.
6. **Invertible function:** f has an inverse f⁻¹ iff f is bijective; (f⁻¹ ∘ f) = I_A, (f ∘ f⁻¹) = I_B; (g∘f)⁻¹ = f⁻¹∘g⁻¹.
7. **Binary operation** * on A: a function A × A → A; commutative if a*b = b*a; associative if (a*b)*c = a*(b*c); identity e: a*e = e*a = a; inverse b: a*b = e.

**Worked example.** f: R → R, f(x) = 2x + 3. One-one: 2x₁ + 3 = 2x₂ + 3 ⇒ x₁ = x₂. Onto: y = 2x + 3 ⇒ x = (y − 3)/2 ∈ R. So f is bijective with f⁻¹(y) = (y − 3)/2. Contrast g(x) = x² on R: g(1) = g(−1), so not one-one; range [0, ∞) ≠ R, not onto.

**Common errors**
- Showing one-one by checking a few values.
- Ignoring the codomain when testing onto (x² is onto [0, ∞) but not onto R).

### 1.4 Definition, range, domain and principal value branch of inverse trigonometric functions

**Definition.** Trigonometric functions are not one-one over R; restricting to a suitable interval makes them bijective, so the inverse exists. The restricted interval is the **principal value branch**.

**Key facts**

| Function | Domain | Range (principal value branch) |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | R | (−π/2, π/2) |
| cot⁻¹ x | R | (0, π) |
| sec⁻¹ x | R − (−1, 1) | [0, π] − {π/2} |
| cosec⁻¹ x | R − (−1, 1) | [−π/2, π/2] − {0} |

1. sin⁻¹x means the angle whose sine is x, not 1/sin x.
2. **Identities:** sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x; tan⁻¹(−x) = −tan⁻¹x; sin⁻¹x + cos⁻¹x = π/2 (x ∈ [−1, 1]); tan⁻¹x + cot⁻¹x = π/2; sec⁻¹x + cosec⁻¹x = π/2 (|x| ≥ 1).
3. sin(sin⁻¹x) = x for x ∈ [−1, 1]; sin⁻¹(sin x) = x only for x ∈ [−π/2, π/2].
4. **Sum/difference:** tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)] if xy < 1; = π + tan⁻¹[(x + y)/(1 − xy)] if x, y > 0, xy > 1.
5. 2tan⁻¹x = sin⁻¹[2x/(1 + x²)] (|x| ≤ 1) = cos⁻¹[(1 − x²)/(1 + x²)] (x ≥ 0) = tan⁻¹[2x/(1 − x²)] (|x| < 1).
6. 3sin⁻¹x = sin⁻¹(3x − 4x³).

**Worked example.** Find sin⁻¹(sin 2π/3): 2π/3 ∉ [−π/2, π/2]; sin(2π/3) = sin(π/3) = √3/2; principal value = π/3. Also cos⁻¹(−1/2) = π − cos⁻¹(1/2) = π − π/3 = 2π/3. tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹[(5/6)/(1 − 1/6)] = tan⁻¹ 1 = π/4.

**Common errors**
- Answering with an angle outside the principal range.
- Applying sin⁻¹(sin x) = x for any x.

> **🧠 Mnemonic — Principal value ranges**
> **"Sine-family Symmetric, Cosine-family from Zero"**
> sin⁻¹, cosec⁻¹ — [−π/2, π/2] (cosec⁻¹ excludes 0); tan⁻¹ — (−π/2, π/2)
> cos⁻¹, sec⁻¹ — [0, π] (sec⁻¹ excludes π/2); cot⁻¹ — (0, π)
> *Why it sticks:* functions without "co" are odd, so their range is symmetric about 0; the "co" functions start at 0.

### 1.5 Graphs of inverse trigonometric functions

**Definition.** The graph of an inverse trigonometric function is the mirror image of the restricted trigonometric graph in the line y = x.

**Key facts**
1. y = sin⁻¹x: increasing, odd, passes through (0,0), endpoints (−1, −π/2) and (1, π/2).
2. y = cos⁻¹x: decreasing, from (−1, π) through (0, π/2) to (1, 0).
3. y = tan⁻¹x: increasing, odd, horizontal asymptotes y = ±π/2.
4. y = cot⁻¹x: decreasing, asymptotes y = 0 and y = π.
5. y = sec⁻¹x: two branches, for x ≤ −1 (y ∈ (π/2, π]) and x ≥ 1 (y ∈ [0, π/2)); asymptote y = π/2.
6. y = cosec⁻¹x: two branches; asymptote y = 0; odd function.
7. Graphs of f and f⁻¹ are symmetric about y = x.

**Worked example.** Plotting tan⁻¹ x: points (0, 0), (1, π/4), (−1, −π/4), (√3, π/3); the curve flattens towards ±π/2.

**Common errors**
- Drawing cos⁻¹ as increasing.
- Joining the two branches of sec⁻¹.

---

## Unit II — Algebra (Matrices; Determinants)

### 2.1 Matrices — concept, notation, order, equality, types (zero and identity)

**Definition.** A **matrix** is a rectangular array of numbers (elements) in m rows and n columns; its **order** is m × n. Two matrices are **equal** if they have the same order and corresponding elements are equal.

**Key facts**
1. Types: row matrix (1 × n), column matrix (m × 1), square (m = n), diagonal (non-diagonal entries 0), scalar (diagonal with equal entries), **identity Iₙ** (diagonal 1s), **zero matrix O** (all 0).
2. Upper triangular (zeros below diagonal) and lower triangular.
3. Number of elements = m × n; number of possible matrices of order m × n with entries from a set of k elements = k^{mn}.
4. Element aᵢⱼ is in the i-th row, j-th column.

**Worked example.** If [[x + 3, 4], [−1, y − 2]] = [[5, 4], [−1, 7]] then x = 2, y = 9.

**Common errors**
- Equating matrices of different orders.
- Confusing identity (1s on the diagonal) with scalar matrices.

### 2.2 Transpose, symmetric and skew-symmetric matrices

**Definition.** The **transpose** Aᵀ interchanges rows and columns. A is **symmetric** if Aᵀ = A; **skew-symmetric** if Aᵀ = −A.

**Key facts**
1. (Aᵀ)ᵀ = A; (A + B)ᵀ = Aᵀ + Bᵀ; (kA)ᵀ = kAᵀ; (AB)ᵀ = BᵀAᵀ (reverse order).
2. Diagonal elements of a skew-symmetric matrix are all zero.
3. Any square matrix A = ½(A + Aᵀ) + ½(A − Aᵀ): sum of a symmetric and a skew-symmetric matrix (unique).
4. AAᵀ and AᵀA are symmetric.
5. A skew-symmetric matrix of odd order has determinant 0.

**Worked example.** For A = [[1, 3], [5, 7]]: P = ½(A + Aᵀ) = [[1, 4], [4, 7]] (symmetric); Q = ½(A − Aᵀ) = [[0, −1], [1, 0]] (skew-symmetric); P + Q = A.

**Common errors**
- Writing (AB)ᵀ = AᵀBᵀ.
- Putting non-zero entries on the diagonal of a skew-symmetric matrix.

### 2.3 Operations on matrices — addition, multiplication by a scalar, multiplication

**Definition.** **Addition** is defined for matrices of the same order (add corresponding elements). **Scalar multiplication** multiplies every element by k. **Matrix multiplication** AB is defined when the columns of A equal the rows of B: (AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ.

**Key facts**
1. If A is m × n and B is n × p, then AB is m × p.
2. Addition is commutative and associative; O is the additive identity; −A the additive inverse.
3. Multiplication is associative: (AB)C = A(BC); distributive: A(B + C) = AB + AC.
4. AI = IA = A.
5. Aⁿ defined for square A; (A + B)² = A² + AB + BA + B² (not 2AB unless AB = BA).

**Worked example.** A = [[1, 2], [3, 4]], B = [[0, 1], [1, 0]]: AB = [[1·0 + 2·1, 1·1 + 2·0], [3·0 + 4·1, 3·1 + 4·0]] = [[2, 1], [4, 3]].

**Common errors**
- Multiplying element-by-element.
- Multiplying matrices when the inner orders do not match.

### 2.4 Simple properties of matrix operations

**Definition.** The algebraic laws that matrix addition, scalar multiplication and multiplication obey.

**Key facts**
1. A + B = B + A; (A + B) + C = A + (B + C); k(A + B) = kA + kB; (k + l)A = kA + lA.
2. (AB)C = A(BC); A(B + C) = AB + AC; (A + B)C = AC + BC.
3. Cancellation law fails: AB = AC does not imply B = C.
4. (AB)ᵀ = BᵀAᵀ; (ABC)ᵀ = CᵀBᵀAᵀ.
5. A² = I does not imply A = ±I.

**Worked example.** (A + B)(A − B) = A² − AB + BA − B², equal to A² − B² only if AB = BA.

**Common errors**
- Applying (A + B)² = A² + 2AB + B² to non-commuting matrices.

### 2.5 Non-commutativity of matrix multiplication and existence of non-zero matrices whose product is the zero matrix

**Definition.** In general AB ≠ BA, and AB = O does not force A = O or B = O.

**Key facts**
1. AB may exist while BA does not (orders m × n and n × p, with m ≠ p).
2. If both AB and BA exist and are of the same order, they may still differ.
3. **Zero divisors:** A = [[1, 0], [0, 0]], B = [[0, 0], [0, 1]]: AB = O though A, B ≠ O.
4. Hence AB = O ⇏ A = O or B = O; and the law of cancellation fails.
5. A and B commute if AB = BA (e.g. a matrix and its powers, I).

**Worked example.** A = [[1, 2], [0, 1]], B = [[1, 0], [3, 1]]: AB = [[7, 2], [3, 1]]; BA = [[1, 2], [3, 7]]; AB ≠ BA.

**Common errors**
- Using the property ab = 0 ⇒ a = 0 or b = 0 for matrices.

### 2.6 Invertible matrices and uniqueness of the inverse (square matrices of order up to 3, real entries)

**Definition.** A square matrix A is **invertible** if there is a matrix B with AB = BA = I; B = A⁻¹.

**Key facts**
1. The inverse, if it exists, is **unique**: if B and C are both inverses, B = BI = B(AC) = (BA)C = IC = C.
2. A is invertible iff |A| ≠ 0 (non-singular).
3. (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ; (A⁻¹)⁻¹ = A.
4. Elementary row (or column) operations can find A⁻¹: reduce [A | I] to [I | A⁻¹]. Interchange Rᵢ ↔ Rⱼ; multiply Rᵢ by k ≠ 0; Rᵢ → Rᵢ + kRⱼ. (Do not mix row and column operations.)
5. If A is singular, no inverse exists.

**Worked example.** A = [[2, 1], [1, 1]]: |A| = 1 ≠ 0. A⁻¹ = (1/1)[[1, −1], [−1, 2]]. Check: A A⁻¹ = [[2−1, −2+2], [1−1, −1+2]] = I.

**Common errors**
- Trying to invert a non-square or singular matrix.
- Mixing row and column operations in one inversion.

### 2.7 Determinant of a square matrix (up to 3 × 3), minors, cofactors

**Definition.** The **determinant** |A| is a scalar associated with a square matrix. For 2 × 2: |a b; c d| = ad − bc. The **minor** Mᵢⱼ is the determinant obtained by deleting row i and column j; the **cofactor** Cᵢⱼ = (−1)^{i+j}Mᵢⱼ.

**Key facts**
1. 3 × 3 expansion along row 1: |A| = a₁₁C₁₁ + a₁₂C₁₂ + a₁₃C₁₃; the same along any row/column.
2. Sum of products of elements of a row with cofactors of another row is zero.
3. Properties: |Aᵀ| = |A|; swapping two rows changes the sign; two identical rows (columns) ⇒ |A| = 0; multiplying a row by k multiplies |A| by k; |kA| = kⁿ|A| for an n × n matrix; adding a multiple of one row to another leaves |A| unchanged; |AB| = |A||B|.
4. Triangular matrix: |A| = product of diagonal entries.
5. For a sign pattern of cofactors: + − + / − + − / + − +.

**Worked example.** |1 2 3; 0 4 5; 1 0 6| = 1(24 − 0) − 2(0 − 5) + 3(0 − 4) = 24 + 10 − 12 = 22.

**Common errors**
- Wrong sign pattern in cofactor expansion.
- |kA| = k|A| (should be kⁿ|A|).

> **🧠 Mnemonic — Cofactor sign pattern**
> **"Chessboard from plus"**
> Start + at top-left; signs alternate like a chessboard
> + − + / − + − / + − +
> *Why it sticks:* (−1)^{i+j} makes the corners all plus, like the dark squares of a chessboard.

### 2.8 Applications of determinants — area of a triangle

**Definition.** The area of the triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) is Δ = ½ |x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1| (absolute value).

**Key facts**
1. Three points are **collinear** iff the determinant is zero.
2. Area is always taken positive (take the modulus).
3. Equation of a line through (x₁, y₁), (x₂, y₂): |x y 1; x₁ y₁ 1; x₂ y₂ 1| = 0.
4. Expanding: Δ = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.

**Worked example.** Triangle (0, 0), (4, 0), (0, 3): Δ = ½ |0(0−3) + 4(3−0) + 0(0−0)| = ½ × 12 = 6 sq units. Points (1, 2), (2, 4), (3, 6): Δ = ½ |1(4−6) + 2(6−2) + 3(2−4)| = ½ |−2 + 8 − 6| = 0 ⇒ collinear.

**Common errors**
- Forgetting the ½ or the modulus.

### 2.9 Adjoint and inverse of a square matrix

**Definition.** The **adjoint** adj A is the transpose of the matrix of cofactors. **Inverse:** A⁻¹ = (1/|A|) adj A, |A| ≠ 0.

**Key facts**
1. A(adj A) = (adj A)A = |A|I.
2. |adj A| = |A|ⁿ⁻¹ (n × n); adj(adj A) = |A|ⁿ⁻²A.
3. For 2 × 2: A = [a b; c d] ⇒ adj A = [d −b; −c a].
4. adj(AB) = (adj B)(adj A); |A⁻¹| = 1/|A|.
5. Singular: |A| = 0 (no inverse); non-singular: |A| ≠ 0.

**Worked example.** A = [[1, 2, 3], [0, 1, 4], [5, 6, 0]]. |A| = 1(0 − 24) − 2(0 − 20) + 3(0 − 5) = −24 + 40 − 15 = 1. Cofactors: C₁₁ = −24, C₁₂ = 20, C₁₃ = −5, C₂₁ = 18, C₂₂ = −15, C₂₃ = 4, C₃₁ = 5, C₃₂ = −4, C₃₃ = 1. adj A = transpose = [[−24, 18, 5], [20, −15, −4], [−5, 4, 1]]; A⁻¹ = adj A (since |A| = 1).

**Common errors**
- Not transposing the cofactor matrix.
- Forgetting 1/|A|.

### 2.10 Consistency and inconsistency, number of solutions of a system of linear equations (by examples)

**Definition.** A system AX = B is **consistent** if it has at least one solution and **inconsistent** if it has none.

**Key facts**
1. If |A| ≠ 0: unique solution (consistent).
2. If |A| = 0: compute (adj A)B. If (adj A)B ≠ O: inconsistent (no solution). If (adj A)B = O: consistent with infinitely many solutions (or none, depending on rank; as per NCERT: infinitely many).
3. Homogeneous AX = O: always consistent (trivial solution X = O); non-trivial solutions iff |A| = 0.
4. Geometrically (2 variables): intersecting lines (unique), parallel (none), coincident (infinite).

**Worked example.** x + y = 2, 2x + 2y = 5: |A| = 0; (adj A)B = [[2, −1], [−2, 1]]·[2, 5]ᵀ = [−1, 1]ᵀ ≠ O ⇒ inconsistent.

**Common errors**
- Declaring infinite solutions as soon as |A| = 0 (must check (adj A)B).

### 2.11 Solving a system of linear equations in two or three variables (unique solution) using the inverse of a matrix

**Definition.** For AX = B with |A| ≠ 0, the unique solution is X = A⁻¹B.

**Key facts**
1. Write the coefficient matrix A, variable column X, constant column B.
2. Compute A⁻¹ = adj A/|A|, then X = A⁻¹B.
3. Word problems: translate into equations, set up the matrix form.
4. Check by substituting.

**Worked example.** Solve x + y + z = 6, y + 3z = 11, x − 2y + z = 0. A = [[1,1,1],[0,1,3],[1,−2,1]]; |A| = 1(1+6) − 1(0−3) + 1(0−1) = 7 + 3 − 1 = 9. X = A⁻¹B = (adj A)B/|A|, and the entries of (adj A)B are the numerators D_x, D_y, D_z: x = D_x/|A| with D_x = |6 1 1; 11 1 3; 0 −2 1| = 6(1+6) − 1(11−0) + 1(−22−0) = 42 − 11 − 22 = 9 ⇒ x = 1. D_y = |1 6 1; 0 11 3; 1 0 1| = 1(11−0) − 6(0−3) + 1(0−11) = 11 + 18 − 11 = 18 ⇒ y = 2. D_z = |1 1 6; 0 1 11; 1 −2 0| = 1(0+22) − 1(0−11) + 6(0−1) = 22 + 11 − 6 = 27 ⇒ z = 3. So (x, y, z) = (1, 2, 3). Check: 1+2+3 = 6 ✓; 2+9 = 11 ✓; 1−4+3 = 0 ✓.

**Common errors**
- Writing X = BA⁻¹ (wrong order); the correct form is X = A⁻¹B.

---

## Unit III — Calculus (Continuity and Differentiability; Applications of Derivatives; Integrals; Applications of the Integrals; Differential Equations)

### 3.1 Continuity and differentiability

**Definition.** f is **continuous at x = c** if lim_{x→c} f(x) = f(c), i.e. LHL = RHL = f(c). f is **differentiable at c** if f′(c) = lim_{h→0} [f(c + h) − f(c)]/h exists (LHD = RHD).

**Key facts**
1. Differentiable ⇒ continuous; the converse is false (f(x) = |x| at 0).
2. Sum, difference, product, quotient (denominator ≠ 0) and composition of continuous functions are continuous.
3. Polynomials, sin, cos, exp are continuous everywhere; rational functions where denominator ≠ 0; tan, sec at points where cos ≠ 0; log x on x > 0.
4. Standard derivatives: d/dx(xⁿ) = nxⁿ⁻¹; sin x → cos x; cos x → −sin x; tan x → sec²x; cot x → −cosec²x; sec x → sec x tan x; cosec x → −cosec x cot x; eˣ → eˣ; aˣ → aˣ ln a; ln x → 1/x; log_a x → 1/(x ln a).
5. Product rule: (uv)′ = u′v + uv′; quotient rule: (u/v)′ = (u′v − uv′)/v²; (cf)′ = cf′.
6. Continuity at endpoints: use one-sided limits. Greatest integer function [x] is discontinuous at every integer.
7. **Rolle's theorem / MVT** (statements): if f is continuous on [a, b], differentiable on (a, b), then ∃c with f′(c) = [f(b) − f(a)]/(b − a); Rolle: if also f(a) = f(b), f′(c) = 0.

**Worked example.** f(x) = x² sin(1/x) for x ≠ 0, f(0) = 0: |f(x)| ≤ x² → 0 so continuous at 0; f′(0) = lim h sin(1/h) = 0, differentiable at 0. Find k for continuity of f(x) = (sin 3x)/x, x ≠ 0, f(0) = k: lim = 3, so k = 3.

**Common errors**
- Concluding continuity from the existence of LHL and RHL only (they must also equal f(c)).
- Saying continuity implies differentiability.

### 3.2 The chain rule

**Definition.** If y = f(u) and u = g(x), then dy/dx = (dy/du)(du/dx).

**Key facts**
1. For composite f(g(h(x))): multiply derivatives step by step from the outside.
2. d/dx[f(g(x))] = f′(g(x))·g′(x).
3. Examples: d/dx sin(x²) = 2x cos(x²); d/dx (3x + 2)⁵ = 15(3x + 2)⁴; d/dx e^{x²} = 2x e^{x²}.
4. d/dx |x| = x/|x| (x ≠ 0).

**Worked example.** y = sin⁵(3x²): dy/dx = 5 sin⁴(3x²)·cos(3x²)·6x = 30x sin⁴(3x²) cos(3x²).

**Common errors**
- Forgetting the inner derivative.

### 3.3 Derivative of inverse trigonometric functions

**Definition.** Derivatives of inverse trig functions are obtained by implicit differentiation of the corresponding trig relations.

**Key facts**
1. d/dx sin⁻¹x = 1/√(1 − x²); d/dx cos⁻¹x = −1/√(1 − x²) (|x| < 1).
2. d/dx tan⁻¹x = 1/(1 + x²); d/dx cot⁻¹x = −1/(1 + x²).
3. d/dx sec⁻¹x = 1/(|x|√(x² − 1)); d/dx cosec⁻¹x = −1/(|x|√(x² − 1)) (|x| > 1).
4. Simplification by substitution: x = tan θ, sin θ, cos θ, etc. E.g. tan⁻¹[(√(1+x²) − 1)/x] = ½tan⁻¹x ⇒ derivative 1/[2(1 + x²)].
5. Cofunction pairs have derivatives differing by sign.

**Worked example.** y = sin⁻¹(2x√(1 − x²)): put x = sin θ ⇒ y = sin⁻¹(sin 2θ) = 2θ = 2sin⁻¹x (for |x| ≤ 1/√2) ⇒ dy/dx = 2/√(1 − x²).

**Common errors**
- Dropping the negative sign for cos⁻¹ and cot⁻¹.
- Using a substitution without restricting θ to the principal range.

> **🧠 Mnemonic — Signs for inverse-trig derivatives**
> **"Co- functions carry a minus"**
> cos⁻¹, cot⁻¹, cosec⁻¹ — negative of sin⁻¹, tan⁻¹, sec⁻¹ derivatives respectively
> *Why it sticks:* the "co" in the name flips the sign.

### 3.4 Derivative of implicit functions

**Definition.** An **implicit function** is defined by F(x, y) = 0; differentiate both sides with respect to x, treating y as a function of x, and solve for dy/dx.

**Key facts**
1. d/dx (yⁿ) = n yⁿ⁻¹ dy/dx; d/dx(xy) = y + x dy/dx.
2. Collect terms in dy/dx and solve.
3. Example: x² + y² = r² ⇒ dy/dx = −x/y.
4. The result usually contains both x and y.

**Worked example.** x³ + y³ = 3axy: 3x² + 3y² y′ = 3a(y + x y′) ⇒ y′(3y² − 3ax) = 3ay − 3x² ⇒ y′ = (ay − x²)/(y² − ax).

**Common errors**
- Forgetting dy/dx for terms containing y.

### 3.5 Concept of exponential and logarithmic functions

**Definition.** The **exponential function** y = aˣ (a > 0, a ≠ 1) and its inverse the **logarithmic function** y = log_a x (x > 0). The natural base is e ≈ 2.718, with eˣ and ln x.

**Key facts**
1. log(mn) = log m + log n; log(m/n) = log m − log n; log mⁿ = n log m; log_a b = ln b/ln a; a^{log_a x} = x.
2. ln x is increasing, domain (0, ∞), range R; eˣ domain R, range (0, ∞).
3. The graph of y = ln x is the mirror image of y = eˣ in the line y = x.
4. e = lim (1 + 1/n)ⁿ; lim_{x→0} (eˣ − 1)/x = 1; lim_{x→0} ln(1 + x)/x = 1.
5. eˣ is its own derivative.

**Worked example.** e^{ln 5} = 5; ln(8) − ln(2) = ln 4 = 2 ln 2.

**Common errors**
- Taking logs of non-positive numbers.

### 3.6 Derivatives of logarithmic and exponential functions

**Definition.** The derivatives follow from the limit definitions: d/dx(eˣ) = eˣ; d/dx(ln x) = 1/x.

**Key facts**
1. d/dx(aˣ) = aˣ ln a; d/dx(log_a x) = 1/(x ln a).
2. d/dx e^{f(x)} = f′(x)e^{f(x)}; d/dx ln f(x) = f′(x)/f(x).
3. d/dx ln|x| = 1/x for x ≠ 0.
4. Integrals follow: ∫eˣ dx = eˣ + C; ∫(1/x) dx = ln|x| + C.

**Worked example.** y = ln(sec x + tan x) ⇒ y′ = (sec x tan x + sec²x)/(sec x + tan x) = sec x.

**Common errors**
- Writing d/dx aˣ = x aˣ⁻¹ (that is the power rule).

### 3.7 Logarithmic differentiation

**Definition.** **Logarithmic differentiation** takes ln of both sides before differentiating; used when y = f(x)^{g(x)} or for products/quotients with many factors.

**Key facts**
1. For y = uᵛ: ln y = v ln u ⇒ (1/y)y′ = v′ ln u + v u′/u ⇒ y′ = uᵛ[v′ ln u + v u′/u].
2. Equivalent to adding derivatives of the "exponent" and "base" versions: d/dx(xˣ) = xˣ(1 + ln x).
3. Product of several factors: ln y = Σ ln fᵢ ⇒ y′/y = Σ fᵢ′/fᵢ.
4. Function must be positive for ln; otherwise use |y|.

**Worked example.** y = xˣ: ln y = x ln x ⇒ y′/y = ln x + 1 ⇒ y′ = xˣ(1 + ln x). For y = (sin x)ˣ: y′ = (sin x)ˣ[ln sin x + x cot x].

**Common errors**
- Differentiating xˣ using the power rule or the exponential rule alone.

### 3.8 Derivative of functions expressed in parametric form

**Definition.** If x = f(t), y = g(t), then dy/dx = (dy/dt)/(dx/dt), dx/dt ≠ 0.

**Key facts**
1. Second derivative: d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).
2. Common parametrisations: circle x = a cos t, y = a sin t; parabola x = at², y = 2at; ellipse x = a cos t, y = b sin t.
3. dy/dx = (dy/dt)/(dx/dt) ⇒ for the circle: −cot t.

**Worked example.** x = a(θ − sin θ), y = a(1 − cos θ) (cycloid): dy/dx = a sin θ / [a(1 − cos θ)] = cot(θ/2).

**Common errors**
- Dividing dx/dt by dy/dt.

### 3.9 Second-order derivatives

**Definition.** The **second derivative** d²y/dx² = d/dx(dy/dx) = f″(x).

**Key facts**
1. Used to test concavity: f″ > 0 convex (concave up), f″ < 0 concave down.
2. For implicit/parametric: differentiate dy/dx again with respect to x (use the chain rule).
3. Typical proof questions: show y = A sin x + B cos x satisfies y″ + y = 0; y = e^{mx} satisfies y″ − m²y = 0.
4. For y = f(x) when x = g(t): d²y/dx² = [d/dt(dy/dx)]/(dx/dt).

**Worked example.** y = sin⁻¹x ⇒ (1 − x²)y″ − x y′ = 0: y′ = (1 − x²)^{-1/2}; y″ = x(1 − x²)^{-3/2}; (1 − x²)y″ = x(1 − x²)^{-1/2} = x y′ ✓.

**Common errors**
- Forgetting the chain rule when differentiating dy/dx with respect to x for parametric equations.

### 3.10 Applications of derivatives — rate of change

**Definition.** dy/dx is the **rate of change** of y with respect to x. For related quantities, differentiate with respect to time t.

**Key facts**
1. Area of circle A = πr²: dA/dt = 2πr dr/dt. Sphere V = (4/3)πr³: dV/dt = 4πr² dr/dt; S = 4πr²: dS/dt = 8πr dr/dt. Cube V = a³.
2. Steps: write relation, differentiate w.r.t. t, substitute values.
3. Positive rate: quantity increasing; negative: decreasing.
4. Approximations: Δy ≈ (dy/dx)Δx; f(x + Δx) ≈ f(x) + f′(x)Δx.

**Worked example.** Radius of a circular oil spill increases at 5 cm/s. At r = 8 cm: dA/dt = 2π(8)(5) = 80π cm²/s. Approximate √25.3 ≈ 5 + (0.3)/(2×5) = 5.03.

**Common errors**
- Substituting the numerical value of r before differentiating with respect to t.

### 3.11 Applications of derivatives — increasing and decreasing functions

**Definition.** f is **increasing** on an interval if x₁ < x₂ ⇒ f(x₁) ≤ f(x₂) (strictly increasing: <); **decreasing** if f(x₁) ≥ f(x₂).

**Key facts**
1. f′(x) > 0 on (a, b) ⇒ strictly increasing; f′(x) < 0 ⇒ strictly decreasing.
2. To find intervals: solve f′(x) = 0 (critical points), test the sign of f′ on each interval.
3. Examples: eˣ increasing on R; x² decreasing on (−∞, 0), increasing on (0, ∞); sin x increasing on (−π/2, π/2).
4. A function with f′ ≥ 0 and zeros only at isolated points is still strictly increasing.

**Worked example.** f(x) = x³ − 3x: f′ = 3x² − 3 = 3(x − 1)(x + 1). f′ > 0 for x < −1 and x > 1 (increasing); f′ < 0 for −1 < x < 1 (decreasing).

**Common errors**
- Including critical points in the open interval of strict monotonicity improperly.

### 3.12 Applications of derivatives — maxima and minima (first derivative test and second derivative test)

**Definition.** A **local maximum** at c: f(c) ≥ f(x) for x near c; **local minimum**: f(c) ≤ f(x). **Critical point:** f′(c) = 0 or f′ undefined.

**Key facts**
1. **First derivative test:** if f′ changes from + to − at c: local maximum; from − to +: local minimum; no change: point of inflection.
2. **Second derivative test:** f′(c) = 0 and f″(c) < 0 ⇒ local max; f″(c) > 0 ⇒ local min; f″(c) = 0 ⇒ test fails (use the first derivative test).
3. **Absolute max/min** on [a, b]: compare f at critical points and endpoints.
4. Global max/min on R may not exist.
5. Points of inflection: concavity changes (f″ changes sign).

**Rules.** f′(c) = 0, f″(c) < 0 ⇒ max; f″(c) > 0 ⇒ min.

**Worked example.** f(x) = 2x³ − 9x² + 12x + 1 on [0, 3]: f′ = 6x² − 18x + 12 = 6(x − 1)(x − 2) ⇒ x = 1, 2. f″ = 12x − 18: f″(1) = −6 < 0 (max); f″(2) = 6 > 0 (min). Values: f(0) = 1, f(1) = 6, f(2) = 5, f(3) = 10. Absolute max 10 at x = 3, absolute min 1 at x = 0.

**Common errors**
- Using the second derivative test when f″(c) = 0.
- Forgetting endpoints in absolute extrema.

> **🧠 Mnemonic — Second derivative test**
> **"Smile = Minimum, Frown = Maximum"**
> f″ > 0 — curve is a smile (cup), minimum
> f″ < 0 — curve is a frown (cap), maximum
> *Why it sticks:* the shape of the curve at the point mimics the face.

### 3.13 Applications of derivatives — simple problems demonstrating basic principles

**Definition.** Optimisation applies maxima/minima to word problems; also tangents and normals.

**Key facts**
1. Steps: define variables, form the function of one variable, differentiate, find critical points, verify nature, answer.
2. **Tangent** at (x₁, y₁): y − y₁ = m(x − x₁), m = f′(x₁). **Normal:** slope −1/m.
3. Typical results: for a fixed perimeter rectangle, maximum area is a square; for a closed cylinder of fixed volume, minimum surface area when h = 2r; open box from sheet: cut squares of side x; rectangle in circle: square gives max area.
4. A tangent parallel to the x-axis: f′ = 0; parallel to the y-axis: f′ → ∞.

**Worked example.** Rectangle of perimeter 40 m: l + w = 20, A = l(20 − l); A′ = 20 − 2l = 0 ⇒ l = 10; A″ = −2 < 0 (max); A = 100 m².

**Common errors**
- Not verifying that the critical point is a maximum or minimum.
- Using the wrong slope for the normal.

### 3.14 Integrals as an inverse process of differentiation

**Definition.** If d/dx F(x) = f(x), then ∫f(x)dx = F(x) + C (**indefinite integral**; C the arbitrary constant).

**Key facts**
1. ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫(1/x)dx = ln|x| + C; ∫eˣdx = eˣ + C; ∫aˣdx = aˣ/ln a + C.
2. ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C; ∫sec²x dx = tan x + C; ∫cosec²x dx = −cot x + C; ∫sec x tan x dx = sec x + C; ∫cosec x cot x dx = −cosec x + C.
3. ∫dx/√(1 − x²) = sin⁻¹x + C; ∫dx/(1 + x²) = tan⁻¹x + C; ∫dx/(x√(x² − 1)) = sec⁻¹|x| + C.
4. Linearity: ∫[af + bg]dx = a∫f + b∫g.
5. Geometrically, the integral represents a family of curves, with parallel tangents at the same x.

**Worked example.** ∫(3x² + 2/x − 4 sin x)dx = x³ + 2 ln|x| + 4 cos x + C.

**Common errors**
- Omitting the constant C.
- Using xⁿ⁺¹/(n + 1) for n = −1.

### 3.15 Integration by substitution

**Definition.** To evaluate ∫f(g(x))g′(x)dx, put u = g(x): ∫f(u)du.

**Key facts**
1. Standard: ∫tan x dx = ln|sec x| + C; ∫cot x dx = ln|sin x| + C; ∫sec x dx = ln|sec x + tan x| + C; ∫cosec x dx = ln|cosec x − cot x| + C.
2. ∫f′(x)/f(x) dx = ln|f(x)| + C; ∫f′(x)[f(x)]ⁿdx = [f(x)]ⁿ⁺¹/(n + 1) + C.
3. Trigonometric substitutions: √(a² − x²): x = a sin θ; √(a² + x²): x = a tan θ; √(x² − a²): x = a sec θ.
4. Standard results: ∫dx/(x² + a²) = (1/a)tan⁻¹(x/a); ∫dx/(x² − a²) = (1/2a)ln|(x − a)/(x + a)|; ∫dx/(a² − x²) = (1/2a)ln|(a + x)/(a − x)|; ∫dx/√(x² ± a²) = ln|x + √(x² ± a²)|; ∫dx/√(a² − x²) = sin⁻¹(x/a).
5. Remember to change the variable back (indefinite) or the limits (definite).

**Worked example.** ∫2x cos(x²)dx: u = x², du = 2x dx ⇒ ∫cos u du = sin u + C = sin(x²) + C. ∫tan x sec²x dx = tan²x/2 + C.

**Common errors**
- Not converting dx fully to du.
- Leaving the answer in u.

### 3.16 Integration by partial fractions

**Definition.** Rational functions P(x)/Q(x) with deg P < deg Q are decomposed into simpler fractions before integrating.

**Key facts**
1. Linear distinct factors: 1/((x − a)(x − b)) = A/(x − a) + B/(x − b).
2. Repeated: A/(x − a) + B/(x − a)².
3. Irreducible quadratic: (Ax + B)/(x² + bx + c).
4. If deg P ≥ deg Q, divide first.
5. Use the cover-up method or equate coefficients.

**Worked example.** ∫(x + 3)/((x − 1)(x + 2))dx: (x + 3)/((x − 1)(x + 2)) = A/(x − 1) + B/(x + 2); cover-up at x = 1 gives A = (1 + 3)/(1 + 2) = 4/3; at x = −2 gives B = (−2 + 3)/(−2 − 1) = −1/3. Integral = (4/3)ln|x − 1| − (1/3)ln|x + 2| + C.

**Common errors**
- Not dividing when the degree of the numerator is not smaller.

### 3.17 Integration by parts

**Definition.** ∫u v dx = u∫v dx − ∫(u′ ∫v dx)dx. (Product rule in reverse.)

**Key facts**
1. Choose u by **ILATE**: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential (first in the list = u).
2. ∫ln x dx = x ln x − x + C (take 1 as the second function).
3. ∫eˣ[f(x) + f′(x)]dx = eˣf(x) + C.
4. ∫√(a² − x²)dx = (x/2)√(a² − x²) + (a²/2)sin⁻¹(x/a) + C; ∫√(x² + a²)dx = (x/2)√(x² + a²) + (a²/2)ln|x + √(x² + a²)| + C; ∫√(x² − a²)dx = (x/2)√(x² − a²) − (a²/2)ln|x + √(x² − a²)| + C.
5. Sometimes repeated twice (cyclic: ∫eˣ sin x dx).

**Worked example.** ∫x eˣ dx = x eˣ − ∫eˣ dx = (x − 1)eˣ + C. ∫eˣ(sin x + cos x)dx = eˣ sin x + C.

**Common errors**
- Choosing the wrong u (e.g. e^x as u in ∫x eˣ).

> **🧠 Mnemonic — Choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* ILATE reads like a word ("I ate"); the earlier the letter, the better the choice for u.

### 3.18 Evaluation of simple integrals of the standard types

**Definition.** Several standard forms are integrated by completing squares or splitting.

**Key facts**
1. ∫dx/(ax² + bx + c), ∫dx/√(ax² + bx + c): complete the square then use the standard formulas.
2. ∫(px + q)/(ax² + bx + c)dx: write px + q = A(2ax + b) + B.
3. ∫(px + q)/√(ax² + bx + c)dx: same.
4. ∫sin²x dx = x/2 − sin 2x/4 + C; ∫cos²x dx = x/2 + sin 2x/4 + C; ∫sinᵐ cosⁿ for odd power: substitute.
5. ∫dx/(a sin x + b cos x): use t = tan(x/2) or write as R sin(x + α).

**Worked example.** ∫dx/(x² + 4x + 13) = ∫dx/((x + 2)² + 3²) = (1/3)tan⁻¹((x + 2)/3) + C.

**Common errors**
- Forgetting to complete the square before applying standard forms.

### 3.19 Definite integrals as a limit of a sum

**Definition.** ∫ₐᵇ f(x)dx = lim_{n→∞} h[f(a) + f(a + h) + … + f(a + (n − 1)h)], h = (b − a)/n.

**Key facts**
1. Standard sums: Σk = n(n + 1)/2, Σk² = n(n + 1)(2n + 1)/6, Σk³ = [n(n + 1)/2]².
2. Geometrically the area under the curve as the limit of rectangle areas.
3. Used to evaluate simple integrals from first principles (∫ₐᵇ x dx, ∫₀² (x² + 1)dx).
4. As n → ∞, h → 0.

**Worked example.** ∫₀² (x + 1)dx: h = 2/n; sum = h Σ_{r=0}^{n−1} (rh + 1) = h²·n(n − 1)/2 + nh = (4/n²)·n(n − 1)/2 + 2 = 2(n − 1)/n + 2 → 2 + 2 = 4 as n → ∞. Check: [x²/2 + x]₀² = 2 + 2 = 4 ✓.

**Common errors**
- Using n instead of (n − 1) terms inconsistently.

### 3.20 Fundamental theorem of calculus (without proof)

**Definition.** **First FTC:** if A(x) = ∫ₐˣ f(t)dt then A′(x) = f(x). **Second FTC:** if F′ = f, then ∫ₐᵇ f(x)dx = F(b) − F(a).

**Key facts**
1. No constant of integration needed for definite integrals.
2. Leibniz-type: d/dx∫_{a}^{g(x)} f(t)dt = f(g(x))g′(x).
3. Substitution in definite integrals: change the limits.
4. The integral gives the net signed area.

**Worked example.** ∫₁² (3x² + 1)dx = [x³ + x]₁² = (8 + 2) − (1 + 1) = 8.

**Common errors**
- Evaluating F(a) − F(b) (wrong order).

### 3.21 Basic properties of definite integrals

**Definition.** Properties used to simplify definite integrals.

**Key facts**
1. ∫ₐᵇ f dx = −∫ᵦᵃ f dx; ∫ₐᵇ f dx = ∫ₐᶜ f dx + ∫ᶜᵇ f dx.
2. ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx; ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a − x)dx.
3. ∫₋ₐᵃ f dx = 2∫₀ᵃ f dx if f is even; = 0 if f is odd.
4. ∫₀²ᵃ f(x)dx = 2∫₀ᵃ f dx if f(2a − x) = f(x); = 0 if f(2a − x) = −f(x).
5. ∫₀^{π/2} sin x/(sin x + cos x)dx = π/4 (by property 2).

**Worked example.** ∫₋π/2^{π/2} sin³x dx = 0 (odd). ∫₀^π x sin x/(1 + cos²x)dx: by property 2, I = (π/2)∫₀^π sin x/(1 + cos²x)dx = (π/2)[−tan⁻¹(cos x)]₀^π = (π/2)(π/4 + π/4) = π²/4.

**Common errors**
- Applying the even/odd result to non-symmetric limits.

### 3.22 Applications of integrals — area under simple curves (lines, parabolas)

**Definition.** The area bounded by y = f(x), the x-axis and x = a, x = b is ∫ₐᵇ |y| dx. For x = g(y): ∫ |x| dy between y-limits.

**Key facts**
1. Area is non-negative: take the absolute value where the curve lies below the axis (split at roots).
2. Area between two curves y = f(x) and y = g(x), f ≥ g on [a, b]: ∫ₐᵇ [f − g]dx.
3. Area of triangle/trapezium formed by lines by integration; area of the region bounded by a parabola and a line: find intersections first.
4. Area enclosed by parabola y² = 4ax and the latus rectum x = a: (8/3)a².
5. Area between y² = 4ax and x² = 4ay: 16a²/3.
6. Sketch the region first.

**Worked example.** Area under y = x² from 0 to 3: ∫₀³ x²dx = 9 sq units. Area between y = x and y = x² from 0 to 1: ∫₀¹ (x − x²)dx = 1/2 − 1/3 = 1/6.

**Common errors**
- Treating negative integrals as areas without taking the modulus.

### 3.23 Applications of integrals — area of circles, parabolas and ellipses (standard form only)

**Definition.** Standard-form curves: circle x² + y² = a²; ellipse x²/a² + y²/b² = 1; parabola y² = 4ax.

**Key facts**
1. Area of circle: 4∫₀ᵃ√(a² − x²)dx = πa².
2. Area of ellipse: 4∫₀ᵃ (b/a)√(a² − x²)dx = πab.
3. Area enclosed by parabola y² = 4ax and chord/line: use intersection points.
4. Use symmetry: find the area in one quadrant and multiply.
5. Area in the first quadrant bounded by a circle and a line y = x: sector formula check.

**Worked example.** Area of the region bounded by x²/9 + y²/4 = 1: π × 3 × 2 = 6π. Area of the circle x² + y² = 4 in the first quadrant = ∫₀² √(4 − x²)dx = [x/2·√(4 − x²) + 2 sin⁻¹(x/2)]₀² = 0 + 2(π/2) = π.

**Common errors**
- Forgetting to multiply the quarter area by 4.

### 3.24 Differential equations — definition, order and degree, general and particular solutions

**Definition.** A **differential equation (DE)** contains derivatives of a dependent variable. **Order** = order of the highest derivative; **degree** = power of the highest-order derivative when the equation is a polynomial in derivatives (undefined otherwise).

**Key facts**
1. **General solution** contains arbitrary constants (as many as the order); **particular solution** has the constants fixed by initial conditions.
2. Forming a DE: differentiate the family of curves and eliminate arbitrary constants (n constants ⇒ n-th order).
3. Example: y = A sin x + B cos x ⇒ y″ + y = 0.
4. dy/dx + sin y = 0 has order 1 and degree 1; (y″)² + (y′)³ = 0 has order 2, degree 2; y′ + sin y′ = 0 has undefined degree.

**Worked example.** Family of circles x² + y² = a²: 2x + 2y y′ = 0 ⇒ x + y y′ = 0 (order 1, degree 1). General solution y = Ce^{2x} has one constant; with y(0) = 3, C = 3 (particular solution).

**Common errors**
- Counting the degree when the DE is not a polynomial in the derivatives.

### 3.25 Solution of differential equations by the method of separation of variables

**Definition.** If dy/dx = f(x)g(y), write dy/g(y) = f(x)dx and integrate both sides.

**Key facts**
1. Steps: separate variables, integrate, add the constant, apply conditions.
2. Equations of the form dy/dx = f(ax + by + c) reduce by the substitution z = ax + by + c.
3. Check for lost solutions (g(y) = 0).
4. Standard: dy/dx = ky ⇒ y = Ce^{kx} (growth/decay).

**Worked example.** dy/dx = (1 + y²)/(1 + x²): ∫dy/(1 + y²) = ∫dx/(1 + x²) ⇒ tan⁻¹y = tan⁻¹x + C. If y(0) = 1: C = π/4.

**Common errors**
- Putting the constant on both sides.

### 3.26 Homogeneous differential equations of the first order and first degree

**Definition.** dy/dx = F(x, y) is **homogeneous** if F(λx, λy) = F(x, y), i.e. a function of y/x.

**Key facts**
1. Substitute y = vx ⇒ dy/dx = v + x dv/dx, separate variables.
2. Alternatively for dx/dy = F(x/y) use x = vy.
3. Check homogeneity: each term has the same total degree.
4. After integration, replace v by y/x.

**Worked example.** (x² + y²)dx − 2xy dy = 0: dy/dx = (x² + y²)/(2xy); put y = vx: v + x dv/dx = (1 + v²)/(2v) ⇒ x dv/dx = (1 − v²)/(2v) ⇒ ∫2v dv/(1 − v²) = ∫dx/x ⇒ −ln|1 − v²| = ln|x| + C ⇒ x(1 − y²/x²) = C′ i.e. x² − y² = C′x.

**Common errors**
- Not verifying the homogeneity before substituting.

### 3.27 Linear differential equations dy/dx + Py = Q and dx/dy + Px = Q

**Definition.** A first-order **linear DE** has the form dy/dx + Py = Q, with P, Q functions of x (or constants). The **integrating factor** is IF = e^{∫P dx}.

**Key facts**
1. Solution: y·(IF) = ∫Q·(IF)dx + C.
2. For dx/dy + P₁x = Q₁ (P₁, Q₁ functions of y): IF = e^{∫P₁dy}; solution x·IF = ∫Q₁·IF dy + C.
3. Useful identities: e^{ln f} = f; e^{−ln x} = 1/x.
4. If dy/dx + y tan x = sec x: IF = sec x.

**Worked example.** dy/dx + y/x = x²: IF = e^{∫1/x dx} = x; yx = ∫x³dx = x⁴/4 + C ⇒ y = x³/4 + C/x.

**Common errors**
- Writing the IF as e^{P} instead of e^{∫P dx}.
- Dividing by the coefficient of dy/dx first (the standard form requires coefficient 1).

> **🧠 Mnemonic — Linear DE steps**
> **"P-IF-Q: Find P, make IF, integrate Q·IF"**
> P — read off P in dy/dx + Py = Q
> IF — e^{∫P dx}
> Q — y·IF = ∫Q·IF dx + C
> *Why it sticks:* the letters P, IF, Q follow the order in which you use them.

---

## Unit IV — Vectors and Three-Dimensional Geometry (Vector Algebra; Three-Dimensional Geometry)

### 4.1 Vectors and scalars; magnitude and direction of a vector

**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction. The vector from A to B is AB→ with magnitude |AB→| = AB.

**Key facts**
1. For a = xî + yĵ + zk̂: |a| = √(x² + y² + z²).
2. **Unit vector** in the direction of a: â = a/|a|.
3. Examples: scalars — mass, speed, time; vectors — velocity, force, displacement.
4. Triangle law: AB→ + BC→ = AC→.

**Worked example.** a = 2î − 3ĵ + 6k̂: |a| = √(4 + 9 + 36) = 7; â = (2î − 3ĵ + 6k̂)/7.

**Common errors**
- Treating the magnitude as a vector, or adding magnitudes for vector sums.

### 4.2 Direction cosines and direction ratios (of a vector)

**Definition.** If a vector makes angles α, β, γ with the x, y, z axes, then l = cos α, m = cos β, n = cos γ are its **direction cosines (DCs)**; any numbers a, b, c proportional to l, m, n are **direction ratios (DRs)**.

**Key facts**
1. l² + m² + n² = 1; cos²α + cos²β + cos²γ = 1.
2. For r = xî + yĵ + zk̂: l = x/|r|, m = y/|r|, n = z/|r|; so r̂ = lî + mĵ + nk̂.
3. DCs from DRs (a, b, c): l = a/√(a² + b² + c²) etc.
4. DCs of x-, y-, z-axes: (1,0,0), (0,1,0), (0,0,1).
5. A line has two sets of DCs (±) depending on direction.

**Worked example.** DRs (2, −1, −2): √(4 + 1 + 4) = 3 ⇒ DCs (2/3, −1/3, −2/3).

**Common errors**
- Using DRs directly in l² + m² + n² = 1.

### 4.3 Types of vectors — equal, unit, zero, parallel, collinear

**Definition.** Classification of vectors by relationship or size.

**Key facts**
1. **Zero vector:** magnitude 0, no definite direction. **Unit vector:** magnitude 1.
2. **Equal vectors:** same magnitude and direction. **Negative** of a: −a, same magnitude, opposite direction.
3. **Parallel (collinear) vectors:** a = λb for a scalar λ; the same or opposite direction.
4. **Coinitial** vectors share an initial point; **free vectors** can be moved parallel to themselves; **localised** are fixed.
5. **Coplanar** vectors lie in one plane (or are parallel to one plane).
6. Three points A, B, C are collinear iff AB→ = λ BC→.

**Worked example.** a = 2î − 4ĵ + 6k̂ and b = −î + 2ĵ − 3k̂: a = −2b ⇒ parallel (opposite directions).

**Common errors**
- Calling vectors with equal magnitude but different directions equal.

### 4.4 Position vector of a point; negative of a vector

**Definition.** The **position vector** of P(x, y, z) relative to the origin O is OP→ = xî + yĵ + zk̂.

**Key facts**
1. AB→ = (position vector of B) − (position vector of A) = b − a: head minus tail.
2. |OP→| = √(x² + y² + z²).
3. The negative of a vector reverses its direction: −a.
4. Subtraction a − b = a + (−b).

**Worked example.** A(1, 2, 3), B(4, 6, 8): AB→ = 3î + 4ĵ + 5k̂, |AB→| = √50 = 5√2.

**Common errors**
- Computing AB→ as a − b (tail minus head).

### 4.5 Components of a vector

**Definition.** Any vector in space is uniquely resolved along the axes: r = xî + yĵ + zk̂, where x, y, z are the **scalar components** and xî, yĵ, zk̂ the **vector components**.

**Key facts**
1. î, ĵ, k̂ are mutually perpendicular unit vectors along the axes.
2. If a = a₁î + a₂ĵ + a₃k̂ and b = b₁î + b₂ĵ + b₃k̂, then a = b iff a₁ = b₁, a₂ = b₂, a₃ = b₃.
3. Parallel vectors have proportional components: a₁/b₁ = a₂/b₂ = a₃/b₃.
4. Direction cosines via components (4.2).

**Worked example.** a = 3î + 2ĵ − k̂ and b = 6î + 4ĵ − 2k̂ have a₁/b₁ = a₂/b₂ = a₃/b₃ = 1/2 ⇒ parallel.

**Common errors**
- Equating a vector to a scalar.

### 4.6 Addition of vectors

**Definition.** Vector addition obeys the **triangle law** (a + b: place the tail of b at the head of a) and the **parallelogram law**.

**Key facts**
1. Component-wise: (a₁ + b₁)î + (a₂ + b₂)ĵ + (a₃ + b₃)k̂.
2. Commutative and associative; a + 0 = a; a + (−a) = 0.
3. |a + b| ≤ |a| + |b| (triangle inequality).
4. Polygon law for many vectors; if the vectors form a closed polygon the sum is 0.
5. Resultant magnitude: |a + b|² = |a|² + |b|² + 2a·b.

**Worked example.** a = î + 2ĵ − k̂, b = 2î − ĵ + 3k̂: a + b = 3î + ĵ + 2k̂.

**Common errors**
- Adding magnitudes for the resultant.

### 4.7 Multiplication of a vector by a scalar

**Definition.** For a scalar λ, λa has magnitude |λ||a| and the direction of a if λ > 0, opposite if λ < 0.

**Key facts**
1. λ(a + b) = λa + λb; (λ + μ)a = λa + μa; λ(μa) = (λμ)a.
2. Component form: λ(xî + yĵ + zk̂) = λxî + λyĵ + λzk̂.
3. a vector of given magnitude m in the direction of a: m·â.
4. If λ = 0, the result is the zero vector.

**Worked example.** Vector of magnitude 14 along a = 2î + 3ĵ + 6k̂: |a| = 7, so 14 × a/7 = 2a = 4î + 6ĵ + 12k̂.

**Common errors**
- Ignoring the sign of λ.

### 4.8 Position vector of a point dividing a line segment in a given ratio

**Definition.** If P divides AB in the ratio m : n, the position vector p of P is given by the **section formula**.

**Key facts**
1. Internal division: p = (m b + n a)/(m + n).
2. External division: p = (m b − n a)/(m − n).
3. Midpoint: p = (a + b)/2.
4. Centroid of a triangle: (a + b + c)/3.
5. In coordinates: ((mx₂ + nx₁)/(m + n), …).

**Worked example.** A(1, −2, 3), B(4, 1, −3): P divides AB internally in 2 : 1 ⇒ p = (2b + a)/3 = (2(4,1,−3) + (1,−2,3))/3 = (9, 0, −3)/3 = (3, 0, −1).

**Common errors**
- Swapping m and n (the ratio m : n gives m with b).

> **🧠 Mnemonic — Section formula**
> **"Cross-multiply: m goes with the far point"**
> m : n internal — p = (m·b + n·a)/(m + n)
> m is attached to the point B (second point), n to A
> *Why it sticks:* the nearer the point P is to B, the smaller the weight of A: "cross-weights".

### 4.9 Scalar (dot) product — definition, geometrical interpretation, properties and applications

**Definition.** a·b = |a||b| cos θ (θ = angle between the vectors, 0 ≤ θ ≤ π). A scalar.

**Key facts**
1. Component form: a·b = a₁b₁ + a₂b₂ + a₃b₃.
2. Properties: commutative; distributive; a·a = |a|²; î·î = ĵ·ĵ = k̂·k̂ = 1; î·ĵ = ĵ·k̂ = k̂·î = 0; (λa)·b = λ(a·b).
3. Perpendicular iff a·b = 0 (non-zero vectors).
4. cos θ = a·b/(|a||b|).
5. **Projection** of a on b = a·b/|b| (scalar); the projection vector = (a·b/|b|²)b.
6. Work done W = F·d.
7. |a + b|² = |a|² + |b|² + 2a·b; |a − b|² = |a|² + |b|² − 2a·b.
8. Cauchy–Schwarz: |a·b| ≤ |a||b|.

**Worked example.** a = î + ĵ + k̂, b = 2î − ĵ + 3k̂: a·b = 2 − 1 + 3 = 4; |a| = √3, |b| = √14; cos θ = 4/√42. Projection of a on b = 4/√14. Work done by F = 3î + 2ĵ along d = 2î − ĵ + k̂: 6 − 2 = 4 units.

**Common errors**
- Writing a dot product as a vector.
- Using a·b = |a||b| sin θ.

### 4.10 Vector (cross) product — definition, geometrical interpretation, properties and applications

**Definition.** a × b = |a||b| sin θ n̂, where n̂ is the unit vector perpendicular to both a and b in the right-hand sense.

**Key facts**
1. Component form: a × b = |î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃|.
2. Properties: anticommutative (a × b = −b × a); distributive; a × a = 0; î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.
3. Parallel iff a × b = 0.
4. |a × b| = area of the parallelogram with adjacent sides a and b; area of triangle = ½|a × b|; unit vector perpendicular to both = ±(a × b)/|a × b|.
5. Lagrange's identity: |a × b|² = |a|²|b|² − (a·b)².
6. Torque τ = r × F; angular velocity relations.
7. Scalar triple product [a b c] = a·(b × c) = volume of parallelepiped (extension).

**Worked example.** a = î + 2ĵ + 3k̂, b = 3î − 2ĵ + 5k̂: a × b = î(10 + 6) − ĵ(5 − 9) + k̂(−2 − 6) = 16î + 4ĵ − 8k̂; |a × b| = √(256 + 16 + 64) = √336 = 4√21. Area of parallelogram = 4√21.

**Common errors**
- Wrong sign for the ĵ component in the determinant expansion.
- Assuming a × b = b × a.

> **🧠 Mnemonic — Cross product of unit vectors**
> **"î ĵ k̂ î ĵ: forward positive, backward negative"**
> î × ĵ = k̂; ĵ × k̂ = î; k̂ × î = ĵ (cyclic order positive)
> ĵ × î = −k̂ etc. (reverse order negative)
> *Why it sticks:* walk round the cycle î → ĵ → k̂ → î: forwards positive, backwards negative.

### 4.11 Direction cosines and direction ratios of a line joining two points

**Definition.** For P(x₁, y₁, z₁) and Q(x₂, y₂, z₂), the DRs of PQ are (x₂ − x₁, y₂ − y₁, z₂ − z₁) and the DCs are these divided by PQ.

**Key facts**
1. DCs: l = (x₂ − x₁)/PQ etc., PQ = √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²].
2. DRs are not unique (any non-zero multiple).
3. The DRs of the vector r = xî + yĵ + zk̂ are (x, y, z).
4. For a line through the origin and (x, y, z): same.

**Worked example.** P(2, 3, −1), Q(4, 0, 5): DRs (2, −3, 6); PQ = 7; DCs (2/7, −3/7, 6/7).

**Common errors**
- Dividing by the wrong magnitude.

### 4.12 Cartesian and vector equation of a line

**Definition.** A line is determined by a point and a direction (or two points).

**Key facts**
1. **Vector form** through a with direction b: r = a + λb.
2. **Cartesian form** through (x₁, y₁, z₁) with DRs (a, b, c): (x − x₁)/a = (y − y₁)/b = (z − z₁)/c.
3. **Through two points** a and b: r = a + λ(b − a); (x − x₁)/(x₂ − x₁) = (y − y₁)/(y₂ − y₁) = (z − z₁)/(z₂ − z₁).
4. Converting: read a from the point and b from the denominators.
5. DCs of the line from DRs a, b, c.

**Worked example.** Line through A(1, 2, 3) and B(3, 2, −1): direction (2, 0, −4) ∝ (1, 0, −2); r = (î + 2ĵ + 3k̂) + λ(î − 2k̂); Cartesian: (x − 1)/1 = (y − 2)/0 = (z − 3)/(−2).

**Common errors**
- Writing zero in a denominator as an actual division (a zero DR just means y is constant).

### 4.13 Skew lines

**Definition.** **Skew lines** are lines in space that are neither parallel nor intersecting, hence non-coplanar.

**Key facts**
1. Two lines r = a₁ + λb₁ and r = a₂ + μb₂ are coplanar iff (a₂ − a₁)·(b₁ × b₂) = 0.
2. If b₁ × b₂ = 0, lines are parallel; if coplanar and not parallel, they intersect.
3. If the lines are not coplanar (and not parallel) they are skew.
4. Shortest distance between skew lines ≠ 0.

**Worked example.** L₁: r = (1,1,0) + λ(1,0,1); L₂: r = (0,0,1) + μ(0,1,0). b₁ × b₂ = (1,0,1) × (0,1,0) = (−1, 0, 1) ≠ 0; (a₂ − a₁) = (−1, −1, 1); dot with (−1,0,1) = 1 + 1 = 2 ≠ 0 ⇒ skew.

**Common errors**
- Declaring lines intersecting just because they are not parallel.

### 4.14 Shortest distance between two lines

**Definition.** The shortest distance is the length of the common perpendicular.

**Key facts**
1. **Skew lines:** d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|.
2. **Parallel lines** r = a₁ + λb and r = a₂ + μb: d = |b × (a₂ − a₁)| / |b|.
3. Cartesian form: d = |det[x₂−x₁, y₂−y₁, z₂−z₁; a₁ b₁ c₁; a₂ b₂ c₂]| / √[(b₁c₂−b₂c₁)² + (c₁a₂−c₂a₁)² + (a₁b₂−a₂b₁)²].
4. d = 0 for intersecting lines.

**Worked example.** Using the lines above: d = |2|/|(−1, 0, 1)| = 2/√2 = √2. Parallel lines r = (1,2,3) + λ(1,1,1) and r = (2,2,2) + μ(1,1,1): a₂ − a₁ = (1,0,−1); b × (a₂ − a₁) = (1,1,1) × (1,0,−1) = (−1, 2, −1); magnitude √6; d = √6/√3 = √2.

**Common errors**
- Forgetting the modulus on the triple product.
- Dividing by |b₁||b₂| instead of |b₁ × b₂|.

### 4.15 Angle between two lines

**Definition.** The angle between two lines is the angle between their direction vectors.

**Key facts**
1. Vector form: cos θ = |b₁·b₂|/(|b₁||b₂|).
2. Cartesian with DRs (a₁, b₁, c₁), (a₂, b₂, c₂): cos θ = |a₁a₂ + b₁b₂ + c₁c₂|/(√(a₁² + b₁² + c₁²)√(a₂² + b₂² + c₂²)).
3. With DCs: cos θ = |l₁l₂ + m₁m₂ + n₁n₂|.
4. Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel: a₁/a₂ = b₁/b₂ = c₁/c₂.
5. The angle between lines is taken acute (modulus).

**Worked example.** Lines with DRs (1, 2, 2) and (2, −2, 1): dot = 2 − 4 + 2 = 0 ⇒ perpendicular. DRs (1,1,0) and (0,1,1): cos θ = 1/(√2·√2) = 1/2 ⇒ θ = 60°.

**Common errors**
- Forgetting the modulus (obtuse angle given).

---

## Unit V — Linear Programming

### 5.1 Introduction and related terminology — constraints, objective function, optimisation

**Definition.** **Linear programming (LP)** optimises (maximises or minimises) a linear **objective function** Z = ax + by subject to linear inequalities called **constraints**.

**Key facts**
1. **Decision variables:** x, y. **Non-negativity constraints:** x ≥ 0, y ≥ 0.
2. **Optimisation** means finding the best (maximum/minimum) value of Z.
3. Types of LPP: manufacturing, diet, transportation.
4. Constraints arise from resources (machine hours, materials, money).
5. Formulation steps: choose variables; write Z; write constraints.

**Worked example.** A factory makes products A and B. Profit Z = 40x + 30y. Machine time: 2x + y ≤ 100; labour: x + y ≤ 80; x, y ≥ 0. This is a LPP to maximise Z.

**Common errors**
- Forgetting non-negativity constraints.

### 5.2 Graphical method of solution for problems in two variables

**Definition.** The **graphical method** plots the constraints, finds the feasible region, and evaluates Z at its corner points.

**Key facts**
1. Steps: (i) draw lines for each constraint (convert ≤, ≥ to =); (ii) shade the side satisfying the inequality (test with origin); (iii) mark the feasible region; (iv) find corner points; (v) compute Z at each; (vi) pick max/min.
2. **Corner point theorem:** if the feasible region is bounded, the optimum occurs at a corner point.
3. For an unbounded region: maximum/minimum of Z exists only if the half-plane ax + by > M (for max) or < M (for min) has no point common with the feasible region.
4. If two corner points give the same optimal value, every point on the segment joining them is optimal (multiple optimal solutions).

**Worked example.** Maximise Z = 3x + 2y subject to x + y ≤ 4, x ≤ 3, x, y ≥ 0. Corner points: (0,0) Z = 0; (3,0) Z = 9; (3,1) Z = 11; (0,4) Z = 8. Maximum Z = 11 at (3, 1).

**Common errors**
- Using non-corner points.
- Misidentifying intersection points of two constraints.

### 5.3 Feasible and infeasible regions (bounded or unbounded)

**Definition.** The **feasible region** is the set of points satisfying all constraints. It is **bounded** if enclosed in a circle; otherwise **unbounded**. If no point satisfies all constraints, the region is **infeasible**.

**Key facts**
1. The feasible region is always convex.
2. An infeasible problem has no solution.
3. For an unbounded region, Z may have a maximum or minimum or neither: check using the open half-plane test.
4. A bounded feasible region always yields both a max and a min.

**Worked example.** x + y ≤ 1 and x + y ≥ 3: no common points ⇒ infeasible. Region x ≥ 0, y ≥ 0, x + y ≥ 2: unbounded; Z = x + y has a minimum 2 but no maximum.

**Common errors**
- Claiming an unbounded region always has a maximum.

### 5.4 Feasible and infeasible solutions

**Definition.** A **feasible solution** is a point that satisfies all constraints (lies in the feasible region); an **infeasible solution** violates at least one constraint.

**Key facts**
1. Corner points are feasible solutions of special importance.
2. A feasible solution that gives optimum Z is an optimal solution.
3. Infeasible points lie outside the region.

**Worked example.** For constraints x + y ≤ 4, x, y ≥ 0: (1, 2) is feasible; (3, 3) is infeasible (sum = 6 > 4).

**Common errors**
- Treating points on the boundary as infeasible (they are feasible if the inequality is non-strict).

### 5.5 Optimal feasible solutions (up to three non-trivial constraints)

**Definition.** An **optimal feasible solution** is a feasible solution that gives the maximum (or minimum) value of the objective function.

**Key facts**
1. Compare Z at all corner points; the largest is the maximum and the smallest the minimum.
2. If the optimum occurs at two adjacent corner points, there are infinitely many optimal solutions on the edge.
3. Diet-type problems (minimise cost, nutrient constraints ≥): feasible region unbounded, minimum exists.
4. At most three constraints (besides non-negativity) are expected.

**Worked example.** Minimise Z = 3x + 5y subject to x + 3y ≥ 3, x + y ≥ 2, x, y ≥ 0. Corner points of the unbounded region: (0, 2): Z = 10; (3/2, 1/2): Z = 4.5 + 2.5 = 7; (3, 0): Z = 9. Minimum = 7 at (3/2, 1/2) (the half-plane 3x + 5y < 7 has no common point with the region).

**Common errors**
- Not verifying the open-half-plane test in unbounded cases.

> **🧠 Mnemonic — LPP procedure**
> **"FORM-DRAW-SHADE-CORNER-COMPARE"**
> FORM — write Z and constraints
> DRAW — plot the boundary lines
> SHADE — mark the feasible region
> CORNER — find corner points
> COMPARE — evaluate Z and choose max/min
> *Why it sticks:* the five verbs are the five steps in order.

---

## Unit VI — Probability

### 6.1 Conditional probability

**Definition.** The **conditional probability** of E given F is P(E|F) = P(E ∩ F)/P(F), P(F) ≠ 0: the probability of E when F is known to have occurred.

**Key facts**
1. 0 ≤ P(E|F) ≤ 1; P(S|F) = 1; P(E′|F) = 1 − P(E|F).
2. P((E ∪ G)|F) = P(E|F) + P(G|F) − P((E ∩ G)|F).
3. The sample space reduces to F.
4. Equally likely outcomes: P(E|F) = n(E ∩ F)/n(F).

**Worked example.** Two fair dice: given the sum is 8, probability that the outcomes are equal? F = {(2,6),(3,5),(4,4),(5,3),(6,2)}, E ∩ F = {(4,4)}; P(E|F) = 1/5.

**Common errors**
- Confusing P(E|F) with P(F|E).

### 6.2 Multiplication theorem on probability

**Definition.** P(E ∩ F) = P(E)P(F|E) = P(F)P(E|F).

**Key facts**
1. Extends: P(E ∩ F ∩ G) = P(E)P(F|E)P(G|E ∩ F).
2. Useful for sampling without replacement.
3. For independent events reduces to P(E)P(F).

**Worked example.** Draw two cards without replacement from a pack: P(both aces) = (4/52)(3/51) = 1/221.

**Common errors**
- Using P(E)P(F) when events are dependent.

### 6.3 Independent events

**Definition.** Events E and F are **independent** if P(E ∩ F) = P(E)P(F) (equivalently P(E|F) = P(E)).

**Key facts**
1. If E, F independent, so are (E, F′), (E′, F), (E′, F′).
2. Three events A, B, C are independent if the product rule holds pairwise and also P(A ∩ B ∩ C) = P(A)P(B)P(C).
3. Mutually exclusive events (with non-zero probabilities) are not independent.
4. P(at least one) = 1 − P(none) for independent events.

**Worked example.** P(A) = 0.6, P(B) = 0.5 independent: P(A ∩ B) = 0.3; P(A ∪ B) = 0.6 + 0.5 − 0.3 = 0.8; P(neither) = 0.4 × 0.5 = 0.2.

**Common errors**
- Equating "independent" with "mutually exclusive".

> **🧠 Mnemonic — Independent vs mutually exclusive**
> **"Independent = Multiply; Exclusive = Zero overlap"**
> Independent — P(A∩B) = P(A)P(B)
> Mutually exclusive — P(A∩B) = 0
> *Why it sticks:* independence uses multiplication; exclusive events never overlap.

### 6.4 Total probability

**Definition.** If E₁, E₂, …, Eₙ form a **partition** of the sample space (mutually exclusive, exhaustive, P(Eᵢ) > 0) and A is any event, then P(A) = Σ P(Eᵢ)P(A|Eᵢ).

**Key facts**
1. The tree diagram helps: multiply along branches, add over branches leading to A.
2. Σ P(Eᵢ) = 1.
3. Used as the denominator in Bayes' theorem.

**Worked example.** Bag I: 3 red, 4 black; Bag II: 5 red, 6 black. A bag is chosen at random and a ball drawn. P(red) = ½(3/7) + ½(5/11) = 3/14 + 5/22 = (33 + 35)/154 = 68/154 = 34/77.

**Common errors**
- Forgetting the probability of choosing each bag.

### 6.5 Bayes' theorem

**Definition.** **Bayes' theorem:** for a partition E₁, …, Eₙ and event A with P(A) > 0: P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ) / Σⱼ P(Eⱼ)P(A|Eⱼ).

**Key facts**
1. P(Eᵢ) are **priors**, P(Eᵢ|A) **posteriors**, P(A|Eᵢ) likelihoods.
2. Interpretation: revise probabilities of causes after observing an effect.
3. Typical problems: defective items from machines, medical tests, bag/urn selections.

**Worked example.** Machines A, B, C produce 50 %, 30 %, 20 % of items with defect rates 1 %, 2 %, 3 %. An item is defective. P(from A) = (0.5 × 0.01)/(0.5 × 0.01 + 0.3 × 0.02 + 0.2 × 0.03) = 0.005/(0.005 + 0.006 + 0.006) = 5/17.

**Common errors**
- Using only the numerator (forgetting the total probability in the denominator).

> **🧠 Mnemonic — Bayes' theorem structure**
> **"Cause × Chance over Everything"**
> Numerator — P(cause) × P(effect | cause)
> Denominator — Σ over all causes (total probability)
> *Why it sticks:* the posterior is that cause's share of the total.

### 6.6 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function defined on the sample space. Its **probability distribution** lists the values xᵢ with probabilities pᵢ = P(X = xᵢ).

**Key facts**
1. pᵢ ≥ 0 and Σ pᵢ = 1.
2. Discrete random variable takes countable values.
3. Tabulate: X: x₁ x₂ … xₙ; P(X): p₁ p₂ … pₙ.
4. For binomial trials (extension): P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ.
5. Cumulative probability: P(X ≤ k) = Σ pᵢ.

**Worked example.** Two coins tossed, X = number of heads: P(0) = 1/4, P(1) = 1/2, P(2) = 1/4; sum = 1. Find k if P(X) = k, 2k, 3k, 4k for X = 1..4: 10k = 1 ⇒ k = 1/10.

**Common errors**
- Probabilities that do not sum to 1.

### 6.7 Mean of a random variable

**Definition.** The **mean (expected value)** of X is E(X) = μ = Σ xᵢpᵢ.

**Key facts**
1. Variance Var(X) = Σ xᵢ²pᵢ − μ² = E(X²) − [E(X)]²; standard deviation = √Var.
2. E(aX + b) = aE(X) + b; Var(aX + b) = a²Var(X).
3. For a binomial B(n, p): mean = np, variance = npq.
4. The mean is the long-run average value.

**Worked example.** Two coins, X = heads: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1. E(X²) = 0 + 1/2 + 4/4 = 3/2; Var = 3/2 − 1 = 1/2.

**Common errors**
- Dividing by the number of values instead of using probabilities as weights.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Equivalence relation | RST | R — Reflexive (a R a); S — Symmetric (a R b ⇒ b R a); T — Transitive (a R b, b R c ⇒ a R c) |
| 2 | Principal value ranges | "Sine-family Symmetric, Cosine-family from Zero" | sin⁻¹, cosec⁻¹ — [−π/2, π/2] (cosec⁻¹ excludes 0); tan⁻¹ — (−π/2, π/2); cos⁻¹, sec⁻¹ — [0, π] (sec⁻¹ excludes π/2); cot⁻¹ — (0, π) |
| 3 | Cofactor sign pattern | "Chessboard from plus" | Start + at top-left; signs alternate like a chessboard; + − + / − + − / + − + |
| 4 | Signs for inverse-trig derivatives | "Co- functions carry a minus" | cos⁻¹, cot⁻¹, cosec⁻¹ — negative of sin⁻¹, tan⁻¹, sec⁻¹ derivatives respectively |
| 5 | Second derivative test | "Smile = Minimum, Frown = Maximum" | f″ > 0 — curve is a smile (cup), minimum; f″ < 0 — curve is a frown (cap), maximum |
| 6 | Choosing u in integration by parts | ILATE | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 7 | Linear DE steps | "P-IF-Q: Find P, make IF, integrate Q·IF" | P — read off P in dy/dx + Py = Q; IF — e^{∫P dx}; Q — y·IF = ∫Q·IF dx + C |
| 8 | Section formula | "Cross-multiply: m goes with the far point" | m : n internal — p = (m·b + n·a)/(m + n); m is attached to the point B (second point), n to A |
| 9 | Cross product of unit vectors | "î ĵ k̂ î ĵ: forward positive, backward negative" | î × ĵ = k̂; ĵ × k̂ = î; k̂ × î = ĵ (cyclic order positive); ĵ × î = −k̂ etc. (reverse order negative) |
| 10 | LPP procedure | "FORM-DRAW-SHADE-CORNER-COMPARE" | FORM — write Z and constraints; DRAW — plot the boundary lines; SHADE — mark the feasible region; CORNER — find corner points; COMPARE — evaluate Z and choose max/min |
| 11 | Independent vs mutually exclusive | "Independent = Multiply; Exclusive = Zero overlap" | Independent — P(A∩B) = P(A)P(B); Mutually exclusive — P(A∩B) = 0 |
| 12 | Bayes' theorem structure | "Cause × Chance over Everything" | Numerator — P(cause) × P(effect / cause); Denominator — Σ over all causes (total probability) |

---

## Sources
- NCERT, *Mathematics* Part I and Part II, Class XII (rationalised edition) — https://ncert.nic.in/textbook.php
- CBSE Senior Secondary Curriculum (Class XII Mathematics 041) — https://cbseacademic.nic.in/
- Parent syllabus: `../LA_Class-12_Science-PCM.md` §3.3
