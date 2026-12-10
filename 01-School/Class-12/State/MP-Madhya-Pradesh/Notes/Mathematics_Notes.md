---
notes_for: school|MP|Class-12|Science-PCM
board: MPBSE (Madhya Pradesh Board of Secondary Education, Bhopal; NCERT-based)
level: Class 12 (Senior Secondary / HSSC Board)
subject: Mathematics (गणित)
textbook: Mathematics Part I and Part II — Textbook for Class XII (NCERT; MP Text Book Corporation edition)
session: 2026-27
mnemonic_count: 34
last_written: 2026-10-18
---

# MPBSE Class 12 Science (PCM) — Mathematics: Complete Study Notes

*Based on the syllabus in `../MP_Class-12_Science-PCM.md`, section 4.3 · Textbook: Mathematics Part I and Part II, Class XII (NCERT; MP Text Book Corporation edition)*

> ⚠️ Unverified — MPBSE publishes chapter-wise marks (below) but the exact question-level blueprint was not available; the parent syllabus also notes that planes (as a separate topic) and variance/standard deviation are not itemised. Notes follow the sub-topic list in the parent syllabus exactly.

## How to use these notes

The 13 chapters of the syllabus are `##` sections. Each sub-topic named in the parent syllabus has its own `###` heading numbered `chapter.topic`. Blocks: Definition, Key facts, Rules/formulas, Worked example, Common errors and a mnemonic block wherever there is a list, sequence or classification. All mnemonics are gathered in the Master List at the end.

**Weightage (80 marks):** Ch1 = 5, Ch2 = 6, Ch3 = 6, Ch4 = 6, Ch5 = 8, Ch6 = 6, Ch7 = 12, Ch8 = 3, Ch9 = 6, Ch10 = 7, Ch11 = 7, Ch12 = 3, Ch13 = 5. Calculus (Ch5-9) is about 35 marks.

**Paper pattern (80 marks):** 32 objective (1 mark) + 10 short (2) + 4 long (3) + 4 essay (4). Mathematics objective split: correct option 6, fill in the blank 6, true/false 6, match the pair 7, one sentence 7.

**Notation:** `√` root, `∫` integral, `Σ` sum, `A'` transpose, `|A|` determinant, `^` power, `⁻¹` inverse, `θ` theta, `π` pi. Vectors are written in bold-style letters a, b with unit vectors i, j, k.

---

## Chapter 1 — Relations and Functions

### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence

**Definition.** A **relation** R on a set A is a subset of A × A. R is **reflexive** if (a, a) ∈ R for all a; **symmetric** if (a, b) ∈ R ⟹ (b, a) ∈ R; **transitive** if (a, b), (b, c) ∈ R ⟹ (a, c) ∈ R; an **equivalence relation** if all three hold.

**Key facts**
1. Empty relation R = ∅; universal relation R = A × A (an equivalence relation).
2. An equivalence relation partitions A into disjoint **equivalence classes** [a] = {x : x R a}.
3. If |A| = n: number of relations = 2^(n²); reflexive relations = 2^(n²−n); symmetric = 2^(n(n+1)/2).
4. "Is parallel to", "same remainder mod 3", "is congruent to" are equivalence relations; "is less than" is only transitive; "is perpendicular to" is only symmetric.

**Rules.** To prove: take arbitrary elements and derive the property. To disprove: give one counter-example.

**Worked example.** On Z, R = {(a, b) : 5 divides a − b}. Reflexive: a − a = 0 = 5·0. Symmetric: a − b = 5m ⟹ b − a = 5(−m). Transitive: a − b = 5m, b − c = 5n ⟹ a − c = 5(m + n). So R is an equivalence relation with five classes [0], [1], [2], [3], [4].

**Common errors**
- Assuming symmetric + transitive ⟹ reflexive (false if some element is related to nothing: A = {1, 2}, R = {(1, 1)}).
- Forgetting that the empty relation is vacuously symmetric and transitive.

> **🧠 Mnemonic — conditions for an equivalence relation**
> **RST — "Really Sweet Tea"**
> R — Reflexive (a R a)
> S — Symmetric (a R b ⟹ b R a)
> T — Transitive (a R b, b R c ⟹ a R c)
> *Why it sticks:* a cup of Really Sweet Tea needs all three; drop one and it is not an equivalence.

### 1.2 Types of functions — one-one, onto, bijective

**Definition.** A function f : A → B gives each x ∈ A exactly one f(x) ∈ B; A is the domain, B the codomain, {f(x)} the range. f is **one-one** if f(x₁) = f(x₂) ⟹ x₁ = x₂; **onto** if range = codomain; **bijective** if both.

**Key facts**
1. Horizontal line test: one-one iff no horizontal line cuts the graph twice.
2. If |A| = m, |B| = n: total functions n^m; one-one (m ≤ n) = n!/(n−m)!; bijections (m = n) = n!.
3. For finite sets of equal size, one-one ⟺ onto.
4. f(x) = x² on R is neither; on R⁺ → R⁺ it is bijective. f(x) = 2x + 3 is bijective on R.

**Worked example.** Show f : R → R, f(x) = 3x − 5 is bijective. One-one: 3x₁ − 5 = 3x₂ − 5 ⟹ x₁ = x₂. Onto: for y, x = (y + 5)/3 ∈ R and f(x) = y. Hence bijective.

**Common errors**
- Declaring f(x) = x² onto R (negatives are never reached).
- Forgetting that the codomain, not the range, decides "onto".

> **🧠 Mnemonic — injective vs surjective**
> **"One-one = Inject once, Onto = Surjective covers"**
> Injective — each output used at most once (one-one)
> Surjective — every codomain element is hit (onto)
> Bijective — both, a perfect pairing
> *Why it sticks:* an injection goes in once; a surface is fully covered.

### 1.3 Composition of functions

**Definition.** For f : A → B and g : B → C, the **composition** g∘f : A → C is (g∘f)(x) = g(f(x)).

**Key facts**
1. Composition is generally **not commutative**: g∘f ≠ f∘g.
2. It is associative: (h∘g)∘f = h∘(g∘f).
3. If f and g are both one-one (onto), so is g∘f.
4. Identity function I_A(x) = x satisfies f∘I = I∘f = f.

**Worked example.** f(x) = 2x + 1, g(x) = x². (g∘f)(x) = (2x + 1)² ; (f∘g)(x) = 2x² + 1. At x = 2: 25 versus 9.

**Common errors**
- Reading g∘f as "g first"; f acts first, then g.
- Ignoring that the range of f must lie inside the domain of g.

> **🧠 Mnemonic — order in g∘f**
> **"Right to left, like Urdu"**
> g∘f — read from the right: apply f first, then g
> *Why it sticks:* the function nearest to x acts first.

### 1.4 Invertible functions

**Definition.** f : X → Y is **invertible** if there is g : Y → X with g∘f = I_X and f∘g = I_Y. Then g = f⁻¹.

**Key facts**
1. f is invertible ⟺ f is bijective.
2. The inverse is unique; (f⁻¹)⁻¹ = f.
3. (g∘f)⁻¹ = f⁻¹∘g⁻¹ (reverse order).
4. The graph of f⁻¹ is the reflection of the graph of f in y = x.

**Worked example.** f : R → R, f(x) = 3x − 5. Put y = 3x − 5, so x = (y + 5)/3. Hence f⁻¹(y) = (y + 5)/3. Check: f(f⁻¹(y)) = y.

**Common errors**
- Treating f⁻¹(x) as 1/f(x).
- Writing (g∘f)⁻¹ = g⁻¹∘f⁻¹.

> **🧠 Mnemonic — inverse of a composition**
> **"Socks and shoes"**
> Put on socks then shoes (f then g); to undo, remove shoes first then socks (g⁻¹ then f⁻¹)
> *Why it sticks:* a familiar daily order reverse.

---

## Chapter 2 — Inverse Trigonometric Functions

### 2.1 Definition, range, domain, principal value branches

**Definition.** The inverse of a trigonometric function is defined after restricting the function to a bijective interval. The restricted value set of the inverse is the **principal value branch**.

**Key facts (domain; principal value range)**
| Function | Domain | Principal range |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | R | (−π/2, π/2) |
| cot⁻¹ x | R | (0, π) |
| sec⁻¹ x | R − (−1, 1) | [0, π] − {π/2} |
| cosec⁻¹ x | R − (−1, 1) | [−π/2, π/2] − {0} |

**Worked example.** sin⁻¹(1/2) = π/6; cos⁻¹(−1/2) = π − π/3 = 2π/3; tan⁻¹(−1) = −π/4.

**Common errors**
- Giving sin⁻¹(sin 5π/6) as 5π/6; the answer is π/6 (principal value).
- Mixing the ranges of sin⁻¹ and cos⁻¹.

> **🧠 Mnemonic — principal ranges**
> **"Sin-Tan-Cosec go around zero; Cos-Cot-Sec go zero to pi"**
> sin⁻¹, tan⁻¹, cosec⁻¹ — symmetric about 0 (−π/2 to π/2)
> cos⁻¹, cot⁻¹, sec⁻¹ — 0 to π
> *Why it sticks:* the "co" functions begin at zero and run to pi; the sine family is centred.

### 2.2 Graphs

**Definition.** The graph of an inverse trigonometric function is the mirror image of the restricted trigonometric graph in the line y = x.

**Key facts**
1. sin⁻¹ x and tan⁻¹ x are increasing and odd; cos⁻¹ x and cot⁻¹ x are decreasing.
2. tan⁻¹ x has horizontal asymptotes y = ±π/2.
3. cos⁻¹ x passes through (1, 0), (0, π/2) and (−1, π).
4. sin⁻¹ x passes through (−1, −π/2), (0, 0), (1, π/2).

**Worked example.** Plot points for sin⁻¹ x: x = −1, −1/2, 0, 1/2, 1 give y = −π/2, −π/6, 0, π/6, π/2; join in a smooth S-curve.

**Common errors**
- Drawing the full periodic curve instead of the branch.
- Sketching tan⁻¹ with vertical asymptotes (those belong to tan, not tan⁻¹).

### 2.3 Elementary properties of inverse trigonometric functions

**Key facts and formulas**
1. sin(sin⁻¹ x) = x for x ∈ [−1, 1]; sin⁻¹(sin x) = x for x ∈ [−π/2, π/2]. Same pattern for others.
2. sin⁻¹(−x) = −sin⁻¹ x; tan⁻¹(−x) = −tan⁻¹ x; cos⁻¹(−x) = π − cos⁻¹ x.
3. sin⁻¹ x + cos⁻¹ x = π/2 (x ∈ [−1, 1]); tan⁻¹ x + cot⁻¹ x = π/2; sec⁻¹ x + cosec⁻¹ x = π/2.
4. sin⁻¹ x = cosec⁻¹(1/x); tan⁻¹ x = cot⁻¹(1/x) for x > 0.
5. tan⁻¹ x + tan⁻¹ y = tan⁻¹[(x + y)/(1 − xy)], xy < 1; tan⁻¹ x − tan⁻¹ y = tan⁻¹[(x − y)/(1 + xy)], xy > −1.
6. 2tan⁻¹ x = sin⁻¹[2x/(1 + x²)] = cos⁻¹[(1 − x²)/(1 + x²)] = tan⁻¹[2x/(1 − x²)] (suitable ranges).

**Worked example.** Show tan⁻¹(1/2) + tan⁻¹(1/3) = π/4. Product = 1/6 < 1, so sum = tan⁻¹[(1/2 + 1/3)/(1 − 1/6)] = tan⁻¹[(5/6)/(5/6)] = tan⁻¹ 1 = π/4.

**Common errors**
- Applying the tan⁻¹ addition formula when xy > 1 without adding π.
- Treating sin⁻¹(sin x) = x for all x.

> **🧠 Mnemonic — complementary pairs**
> **"Co-pairs make a right angle"**
> sin⁻¹ + cos⁻¹ = π/2
> tan⁻¹ + cot⁻¹ = π/2
> sec⁻¹ + cosec⁻¹ = π/2
> *Why it sticks:* each function and its co-function are complementary angles.

---

## Chapter 3 — Matrices

### 3.1 Concept, notation, order

**Definition.** A **matrix** is a rectangular array of numbers in m rows and n columns; its **order** is m × n. The element in row i, column j is a_ij. A matrix is written A = [a_ij]_(m×n).

**Key facts**
1. A matrix with m×n entries has mn elements.
2. Square: m = n; row matrix: m = 1; column matrix: n = 1.
3. Two matrices are **equal** if same order and equal corresponding elements.
4. For a 2×2 matrix with a_ij = i + j: [[2, 3], [3, 4]].

**Worked example.** Construct a 2×3 matrix with a_ij = 2i − j: row 1 = (1, 0, −1); row 2 = (3, 2, 1).

**Common errors**
- Writing order as columns × rows (it is rows × columns).

> **🧠 Mnemonic — order of a matrix**
> **"RC Cola"**
> R — Rows first
> C — Columns second
> *Why it sticks:* RC always in that order.

### 3.2 Types of matrices — zero, identity, diagonal, scalar, symmetric, skew-symmetric

**Definition.**
- **Zero matrix:** all elements 0.
- **Diagonal:** square, a_ij = 0 for i ≠ j.
- **Scalar:** diagonal with equal diagonal elements.
- **Identity I:** scalar with diagonal 1.
- **Symmetric:** A' = A. **Skew-symmetric:** A' = −A.

**Key facts**
1. Diagonal elements of a skew-symmetric matrix are all 0.
2. Every square matrix A = ½(A + A') + ½(A − A'): sum of a symmetric and a skew-symmetric matrix, uniquely.
3. For any A, A + A' is symmetric and A − A' is skew-symmetric.
4. Every identity is a scalar matrix; every scalar matrix is diagonal.

**Worked example.** A = [[1, 2], [4, 3]]. P = ½(A + A') = [[1, 3], [3, 3]], Q = ½(A − A') = [[0, −1], [1, 0]]; P + Q = A.

**Common errors**
- Treating a non-square matrix as diagonal or symmetric.
- Giving a skew-symmetric matrix non-zero diagonal.

> **🧠 Mnemonic — nesting of square matrix types**
> **"Identity ⊂ Scalar ⊂ Diagonal ⊂ Square"**
> I — Identity (1s on diagonal)
> S — Scalar (same on diagonal)
> D — Diagonal (zeros off diagonal)
> *Why it sticks:* each type is a special case of the next, like Russian dolls.

### 3.3 Operations — addition and scalar multiplication

**Definition.** For same-order matrices, (A + B)_ij = a_ij + b_ij. For scalar k, (kA)_ij = k·a_ij.

**Key facts**
1. Addition is commutative and associative; zero matrix is the additive identity; −A is the additive inverse.
2. k(A + B) = kA + kB; (k + l)A = kA + lA.
3. Addition requires equal order.

**Worked example.** A = [[1, 2], [3, 4]], B = [[0, 1], [2, 1]]. 2A − B = [[2, 3], [4, 7]].

**Common errors**
- Adding matrices of different order.
- Multiplying only one row by k.

### 3.4 Matrix multiplication and non-commutativity

**Definition.** If A is m×n and B is n×p, then AB is m×p with (AB)_ij = Σ_k a_ik b_kj (row of A times column of B).

**Key facts**
1. AB is defined only if columns of A = rows of B.
2. In general AB ≠ BA (BA may not even exist).
3. AB = O does not imply A = O or B = O.
4. Associative: (AB)C = A(BC); distributive: A(B + C) = AB + AC.
5. AI = IA = A.
6. (A + B)² = A² + AB + BA + B² (not A² + 2AB + B²).

**Worked example.** A = [[1, 2], [0, 1]], B = [[1, 0], [3, 1]]. AB = [[7, 2], [3, 1]]; BA = [[1, 2], [3, 7]]. Not equal.

**Common errors**
- Multiplying element by element.
- Cancelling AB = AC to B = C.

> **🧠 Mnemonic — compatibility for AB**
> **"Inner match, outer result"**
> (m × n)(n × p) → inner numbers n must match; outer numbers give result m × p
> *Why it sticks:* the inner pair "shakes hands", the outer pair is the answer.

### 3.5 Transpose

**Definition.** The **transpose** A' of A swaps rows and columns: (A')_ij = a_ji.

**Key facts**
1. (A')' = A; (kA)' = kA'; (A + B)' = A' + B'.
2. (AB)' = B'A' (reverse order).
3. Transpose of an m×n matrix is n×m.

**Worked example.** A = [[1, 2, 3], [4, 5, 6]] ⟹ A' = [[1, 4], [2, 5], [3, 6]].

**Common errors**
- Writing (AB)' = A'B'.

### 3.6 Invertible matrices

**Definition.** A square matrix A of order n is **invertible** if there exists B with AB = BA = I; then B = A⁻¹.

**Key facts**
1. The inverse, if it exists, is unique.
2. (AB)⁻¹ = B⁻¹A⁻¹; (A')⁻¹ = (A⁻¹)'.
3. A is invertible iff |A| ≠ 0 (see Ch.4).
4. Only square matrices can be invertible.

**Worked example.** A = [[2, 1], [1, 1]]; B = [[1, −1], [−1, 2]]. AB = [[2−1, −2+2], [1−1, −1+2]] = I, so B = A⁻¹.

**Common errors**
- Seeking an inverse for a non-square matrix.

### 3.7 Elementary row and column operations

**Definition.** Three elementary operations: (i) interchange two rows (Ri ↔ Rj); (ii) multiply a row by non-zero k (Ri → kRi); (iii) add k times one row to another (Ri → Ri + kRj). The same on columns.

**Rules.** To find A⁻¹: write A = IA and apply **row operations only** to the left side and to the I on the right until the left becomes I; the right-hand matrix is then A⁻¹. (Do not mix row and column operations.) If a zero row appears on the left, A⁻¹ does not exist.

**Worked example.** A = [[2, 1], [1, 1]]. [A | I]: R1 ↔ R2 gives [[1, 1 | 0, 1], [2, 1 | 1, 0]]; R2 → R2 − 2R1: [[1, 1 | 0, 1], [0, −1 | 1, −2]]; R2 → −R2: [[0, 1 | −1, 2]]; R1 → R1 − R2: [[1, 0 | 1, −1], [0, 1 | −1, 2]]. Hence A⁻¹ = [[1, −1], [−1, 2]].

**Common errors**
- Mixing row and column operations in one inversion.

> **🧠 Mnemonic — three elementary operations**
> **"SIM — Swap, Increase(multiply), Mix(add)"**
> S — Swap two rows
> I — scale a row (multiply by non-zero k)
> M — Mix: add a multiple of one row to another
> *Why it sticks:* three letters, three allowed moves.

---

## Chapter 4 — Determinants

### 4.1 Determinant of a square matrix up to 3×3

**Definition.** The **determinant** |A| is a scalar assigned to square A. For 2×2: |a b; c d| = ad − bc.

**Rules.** For 3×3, expand along row 1: |A| = a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁). Expansion along any row or column gives the same value, using the sign pattern + − + / − + − / + − +.

**Key facts**
1. |A| of a matrix is defined only for square matrices.
2. Expand along the row or column with most zeros.
3. |kA| = kⁿ|A| for order n.
4. |AB| = |A||B|.

**Worked example.** |1 2 3; 0 4 5; 1 0 6| = 1(24 − 0) − 2(0 − 5) + 3(0 − 4) = 24 + 10 − 12 = 22.

**Common errors**
- Wrong cofactor signs.
- Using |kA| = k|A|.

> **🧠 Mnemonic — sign pattern of cofactors**
> **"Chess-board starts plus"**
> + − +
> − + −
> + − +
> *Why it sticks:* alternating squares like a chess board with the top-left plus.

### 4.2 Properties of determinants

**Key facts**
1. |A'| = |A|.
2. Swapping two rows (columns) changes the sign.
3. Two identical rows (columns) give |A| = 0; so do proportional rows.
4. Multiplying a row by k multiplies |A| by k; a common factor can be taken out.
5. If each element of a row is a sum of two terms, |A| splits into the sum of two determinants.
6. Adding a multiple of one row to another leaves |A| unchanged.
7. Zero row or zero column gives |A| = 0.
8. Triangular matrix: |A| = product of the diagonal.

**Worked example.** Show |1 2 3; 4 5 6; 7 8 9| = 0. R3 → R3 − 2R2 gives (−1, −2, −3), proportional to R1, hence 0.

**Common errors**
- Multiplying the whole determinant by k when only one row is multiplied by k.
- Forgetting the sign change on a row swap.

> **🧠 Mnemonic — when a determinant is zero**
> **"ZIP — Zero row, Identical rows, Proportional rows"**
> Z — a zero row/column
> I — two identical rows/columns
> P — two proportional rows/columns
> *Why it sticks:* ZIP closes everything: the value becomes 0.

### 4.3 Area of a triangle

**Rules.** Area of triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃):
Δ = ½ |x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1| (take the absolute value).
Three points are **collinear** iff the determinant = 0.

**Worked example.** (1, 0), (6, 0), (4, 3): Δ = ½|1 0 1; 6 0 1; 4 3 1|. Expand along column 2: only the (3,2) entry is non-zero, with sign −: Δ = ½ × [−3 × (1·1 − 1·6)] = ½ × [−3 × (−5)] = 7.5 sq. units.

**Common errors**
- Leaving a negative area.
- Omitting the column of 1s.

### 4.4 Minors and cofactors

**Definition.** The **minor** M_ij of a_ij is the determinant of the submatrix deleting row i and column j. The **cofactor** is A_ij = (−1)^(i+j) M_ij.

**Key facts**
1. |A| = Σ a_ij A_ij along any row or column.
2. Σ a_ij A_kj = 0 for i ≠ k (elements of one row with cofactors of another).

**Worked example.** A = [[1, 2], [3, 4]]. M₁₁ = 4, M₁₂ = 3, M₂₁ = 2, M₂₂ = 1. A₁₁ = 4, A₁₂ = −3, A₂₁ = −2, A₂₂ = 1.

**Common errors**
- Dropping the (−1)^(i+j) factor.

### 4.5 Adjoint and inverse of a matrix

**Definition.** adj A is the transpose of the cofactor matrix [A_ij]'.

**Rules**
1. A(adj A) = (adj A)A = |A| I.
2. A⁻¹ = (1/|A|) adj A, |A| ≠ 0 (A is **non-singular**).
3. |adj A| = |A|^(n−1).
4. For 2×2 [[a, b], [c, d]]: adj A = [[d, −b], [−c, a]].

**Worked example.** A = [[2, 1], [1, 1]]; |A| = 1; adj A = [[1, −1], [−1, 2]]; A⁻¹ = adj A.

**Common errors**
- Forgetting the transpose when forming the adjoint.
- Dividing by |A| when |A| = 0.

> **🧠 Mnemonic — adjoint of a 2×2 matrix**
> **"Swap the diagonal, negate the off-diagonal"**
> a ↔ d swap places; b and c change sign
> *Why it sticks:* two actions only: swap, negate.

### 4.6 Consistency and inconsistency of a system of linear equations

**Definition.** A system is **consistent** if it has at least one solution, **inconsistent** if none.

**Rules.** For AX = B with square A:
- |A| ≠ 0: unique solution (consistent).
- |A| = 0 and (adj A)B ≠ O: inconsistent.
- |A| = 0 and (adj A)B = O: either infinitely many solutions or none; consistent if infinitely many.

**Worked example.** x + 2y = 3, 2x + 4y = 7. |A| = 0; adj A = [[4, −2], [−2, 1]]; (adj A)B = [12 − 14, −6 + 7] = [−2, 1] ≠ 0, so inconsistent.

**Common errors**
- Treating |A| = 0 as "no solution" always.

### 4.7 Solving a system of linear equations in two or three variables by the matrix method

**Rules.** Write the system as AX = B. If |A| ≠ 0, X = A⁻¹B.

**Worked example.** x + y + z = 6, y + 3z = 11, x − 2y + z = 0. |A| = 1(1+6) − 1(0−3) + 1(0−1) = 9. Solving gives (x, y, z) = (1, 2, 3). Check: 1+2+3 = 6, 2+9 = 11, 1−4+3 = 0.

**Common errors**
- Writing X = BA⁻¹ (order matters: X = A⁻¹B).

> **🧠 Mnemonic — matrix method of solving**
> **"A-X-B: Invert A, multiply from the left"**
> AX = B ⟹ X = A⁻¹B
> *Why it sticks:* inverse appears on the same side A stood.

---

## Chapter 5 — Continuity and Differentiability

### 5.1 Continuity and differentiability

**Definition.** f is **continuous at x = a** if lim(x→a) f(x) = f(a), i.e. LHL = RHL = f(a). f is **differentiable at a** if f'(a) = lim(h→0) [f(a + h) − f(a)]/h exists (left and right derivatives equal).

**Key facts**
1. Differentiable ⟹ continuous; the converse is false (f(x) = |x| at 0).
2. Sums, differences, products, quotients (denominator ≠ 0) and compositions of continuous functions are continuous.
3. Polynomials, sin, cos, exponentials are continuous everywhere; rational functions are continuous except where the denominator is 0.
4. Three kinds of discontinuity: removable, jump, infinite/essential.
5. Algebra of derivatives: (u ± v)' = u' ± v'; (uv)' = u'v + uv'; (u/v)' = (u'v − uv')/v²; chain rule dy/dx = (dy/du)(du/dx).

**Worked example.** Find k so that f(x) = kx + 1 (x ≤ 5), 3x − 5 (x > 5) is continuous at 5. LHL = 5k + 1, RHL = 10, f(5) = 5k + 1. Set 5k + 1 = 10 ⟹ k = 9/5.

**Common errors**
- Checking only one of LHL/RHL.
- Believing continuity implies differentiability.

> **🧠 Mnemonic — three-part continuity test**
> **"LRV — Left, Right, Value"**
> L — left-hand limit
> R — right-hand limit
> V — value f(a); all three equal
> *Why it sticks:* a tight chain of three equalities.

### 5.2 Derivative of composite functions, implicit functions and inverse trigonometric functions

**Rules**
- Chain rule: d/dx [f(g(x))] = f'(g(x)) g'(x).
- Implicit: differentiate both sides w.r.t. x, treat y as y(x), collect dy/dx.
- d/dx(sin⁻¹x) = 1/√(1 − x²); d/dx(cos⁻¹x) = −1/√(1 − x²)
- d/dx(tan⁻¹x) = 1/(1 + x²); d/dx(cot⁻¹x) = −1/(1 + x²)
- d/dx(sec⁻¹x) = 1/(|x|√(x² − 1)); d/dx(cosec⁻¹x) = −1/(|x|√(x² − 1)).

**Worked example.** x² + y² = 25: 2x + 2y y' = 0 ⟹ y' = −x/y. For y = tan⁻¹(2x): y' = 2/(1 + 4x²).

**Common errors**
- Forgetting the factor y' when differentiating y-terms.
- Sign errors with the co-functions.

> **🧠 Mnemonic — inverse trig derivatives**
> **"Co means minus"**
> Every co-inverse (cos⁻¹, cot⁻¹, cosec⁻¹) has the negative of its partner's derivative
> *Why it sticks:* three partners, a single sign rule.

### 5.3 Exponential and logarithmic functions

**Rules**
- d/dx(eˣ) = eˣ; d/dx(aˣ) = aˣ ln a (a > 0).
- d/dx(ln x) = 1/x; d/dx(log_a x) = 1/(x ln a).
- e^(ln x) = x; ln(ab) = ln a + ln b; ln(aᵇ) = b ln a.

**Worked example.** y = e^(sin x): y' = cos x · e^(sin x). y = 3^(x²): y' = 3^(x²) · ln 3 · 2x.

**Common errors**
- Treating d/dx(aˣ) as x aˣ⁻¹.
- Dropping ln a.

### 5.4 Logarithmic differentiation

**Rules.** For y = f(x)^(g(x)) or a long product/quotient: take ln, differentiate: (1/y)y' = d/dx[g ln f]; y' = y · d/dx[g ln f].

**Worked example.** y = x^x: ln y = x ln x; y'/y = ln x + 1; y' = x^x(1 + ln x). For y = x^(sin x): y' = x^(sin x)[cos x ln x + sin x/x].

**Common errors**
- Differentiating x^x as x·x^(x−1).
- Forgetting to multiply by y at the end.

### 5.5 Derivatives of functions in parametric form

**Rules.** If x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt), dx/dt ≠ 0.

**Worked example.** x = a(θ + sin θ), y = a(1 − cos θ). dy/dθ = a sin θ; dx/dθ = a(1 + cos θ). dy/dx = sin θ/(1 + cos θ) = tan(θ/2).

**Common errors**
- Differentiating the numerator and denominator wrongly instead of dividing the derivatives.

### 5.6 Second-order derivatives

**Definition.** d²y/dx² = d/dx(dy/dx).

**Rules.** For parametric: d²y/dx² = [d/dt(dy/dx)] / (dx/dt).

**Worked example.** y = x³ + sin x: y' = 3x² + cos x; y'' = 6x − sin x. For x = t², y = t³: dy/dx = 3t/2; d²y/dx² = (3/2)/(2t) = 3/(4t).

**Common errors**
- Writing d²y/dx² = (dy/dx)².

---

## Chapter 6 — Applications of Derivatives

### 6.1 Rate of change of quantities

**Definition.** dy/dx is the rate of change of y w.r.t. x. For related quantities use dy/dt = (dy/dx)(dx/dt).

**Key facts**
1. Area of circle A = πr²: dA/dt = 2πr dr/dt.
2. Volume of sphere V = (4/3)πr³: dV/dt = 4πr² dr/dt.
3. Positive rate means increasing, negative decreasing.

**Worked example.** Radius of a circle increases at 2 cm/s. Rate of increase of area when r = 5: dA/dt = 2π(5)(2) = 20π cm²/s.

**Common errors**
- Substituting the specific value before differentiating.

### 6.2 Increasing and decreasing functions

**Definition.** f is increasing on an interval if x₁ < x₂ ⟹ f(x₁) ≤ f(x₂); strictly increasing if <. Decreasing similarly.

**Rules.** If f' > 0 on (a, b), f is strictly increasing; f' < 0, strictly decreasing.

**Worked example.** f(x) = x² − 4x + 6: f' = 2x − 4. f' > 0 for x > 2 (increasing), f' < 0 for x < 2 (decreasing).

**Common errors**
- Ignoring the interval endpoints and domain.

### 6.3 Maxima and minima — first and second derivative tests, applied problems

**Definition.** A point c is a **local maximum** if f(c) ≥ f(x) nearby, **local minimum** if ≤. **Critical points** satisfy f'(c) = 0 or f' does not exist.

**Rules**
- **First derivative test:** f' changes + to − at c: local max; − to +: local min; no change: point of inflection.
- **Second derivative test:** f'(c) = 0 and f''(c) < 0: local max; f''(c) > 0: local min; f''(c) = 0: inconclusive (use the first test).
- On a closed interval [a, b], absolute max/min occur at critical points or endpoints.

**Worked example (applied).** Sum of two positive numbers is 20; find them if their product is maximum. P = x(20 − x); P' = 20 − 2x = 0 ⟹ x = 10; P'' = −2 < 0, maximum. Numbers: 10, 10; maximum product 100.

**Worked example 2.** f(x) = x³ − 3x: f' = 3x² − 3 = 0 ⟹ x = ±1; f'' = 6x: f''(1) = 6 > 0 minimum value −2; f''(−1) = −6 maximum value 2.

**Common errors**
- Treating every f' = 0 as a maximum or minimum.
- Forgetting to check endpoints on a closed interval.

> **🧠 Mnemonic — second derivative test**
> **"Smile = minimum, Frown = maximum"**
> f'' > 0 — concave up (smile) — minimum
> f'' < 0 — concave down (frown) — maximum
> *Why it sticks:* a face drawn on the curve.

---

## Chapter 7 — Integrals

### 7.1 Integration as the inverse of differentiation

**Definition.** If F'(x) = f(x), then ∫f(x) dx = F(x) + C (**indefinite integral**; C is the constant of integration).

**Key facts**
1. ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫(1/x) dx = ln|x| + C.
2. ∫eˣ dx = eˣ + C; ∫aˣ dx = aˣ/ln a + C.
3. ∫sin x = −cos x + C; ∫cos x = sin x + C; ∫sec²x = tan x + C; ∫cosec²x = −cot x + C; ∫sec x tan x = sec x + C; ∫cosec x cot x = −cosec x + C.
4. Linearity: ∫[af + bg] = a∫f + b∫g.

**Worked example.** ∫(3x² + 2 sin x − 1/x) dx = x³ − 2 cos x − ln|x| + C.

**Common errors**
- Omitting + C.
- ∫1/x dx written as x⁰/0.

### 7.2 Integration by substitution

**Rules.** Put t = g(x), dt = g'(x) dx. Then ∫f(g(x))g'(x) dx = ∫f(t) dt.
Standard: ∫tan x dx = ln|sec x| + C; ∫cot x dx = ln|sin x| + C; ∫sec x dx = ln|sec x + tan x| + C; ∫cosec x dx = ln|cosec x − cot x| + C.

**Worked example.** ∫2x cos(x²) dx: t = x², dt = 2x dx ⟹ ∫cos t dt = sin x² + C.

**Common errors**
- Not converting dx to dt.
- Leaving t in the final answer.

### 7.3 Integration by partial fractions

**Rules.** A proper rational function P(x)/Q(x) is split by the factors of Q:
- (px + q)/[(x − a)(x − b)] = A/(x − a) + B/(x − b);
- repeated factor (x − a)²: A/(x − a) + B/(x − a)²;
- irreducible quadratic: (Ax + B)/(x² + bx + c).
If degree P ≥ degree Q, divide first.

**Worked example.** ∫dx/[(x − 1)(x − 2)]: 1/[(x−1)(x−2)] = −1/(x−1) + 1/(x−2); integral = ln|(x − 2)/(x − 1)| + C.

**Common errors**
- Not dividing first when the fraction is improper.

> **🧠 Mnemonic — partial fraction forms**
> **"Linear, Repeated, Quadratic: A, A+B, Ax+B"**
> Linear factor — A/(x−a)
> Repeated factor — A/(x−a) + B/(x−a)²
> Quadratic factor — (Ax+B)/(x²+bx+c)
> *Why it sticks:* numerator grows by one degree less than its denominator.

### 7.4 Integration by parts

**Rules.** ∫u v dx = u ∫v dx − ∫[u' ∫v dx] dx. Choose u by **ILATE**; also ∫eˣ[f(x) + f'(x)] dx = eˣ f(x) + C.

**Worked example.** ∫x eˣ dx: u = x, v = eˣ: x eˣ − ∫eˣ dx = eˣ(x − 1) + C. ∫ln x dx = x ln x − x + C.

**Common errors**
- Picking u badly so the integral becomes harder.

> **🧠 Mnemonic — choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the earlier letter goes first as u.

### 7.5 Integrals of standard forms

**Key formulas**
1. ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C.
2. ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)| + C.
3. ∫dx/(a² − x²) = (1/2a) ln|(a + x)/(a − x)| + C.
4. ∫dx/√(a² − x²) = sin⁻¹(x/a) + C.
5. ∫dx/√(x² + a²) = ln|x + √(x² + a²)| + C; ∫dx/√(x² − a²) = ln|x + √(x² − a²)| + C.
6. ∫√(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C.
7. ∫√(x² ± a²) dx = (x/2)√(x² ± a²) ± (a²/2) ln|x + √(x² ± a²)| + C.
8. For ∫dx/(ax² + bx + c) or ∫dx/√(ax² + bx + c), complete the square first and then use the forms above.

**Worked example.** ∫dx/(x² + 4x + 13) = ∫dx/((x + 2)² + 9) = (1/3) tan⁻¹((x + 2)/3) + C.

**Common errors**
- Mixing the signs inside the log in forms 2 and 3.

> **🧠 Mnemonic — which standard form**
> **"Plus gives tan⁻¹, minus gives log, root-minus gives sin⁻¹"**
> x² + a² (no root) — tan⁻¹
> x² − a² or a² − x² (no root) — log
> √(a² − x²) in denominator — sin⁻¹
> *Why it sticks:* three short associations cover most routine problems.

### 7.6 Definite integrals as a limit of a sum

**Definition.** ∫ₐᵇ f(x) dx = lim(n→∞) h [f(a) + f(a + h) + … + f(a + (n−1)h)], where h = (b − a)/n.

**Key facts**
1. Useful sums: Σk = n(n+1)/2; Σk² = n(n+1)(2n+1)/6; Σk³ = [n(n+1)/2]².
2. Geometric meaning: area under the curve.

**Worked example.** ∫₀² x dx: h = 2/n; sum = h Σ (kh) = h² n(n−1)/2 = (4/n²)(n(n−1)/2) → 2. Answer 2.

**Common errors**
- Wrong upper limit of the sum (use n − 1 with left endpoints).

### 7.7 Fundamental Theorem of Calculus

**Rules**
1. **First theorem:** If A(x) = ∫ₐˣ f(t) dt, then A'(x) = f(x).
2. **Second theorem:** If F' = f, then ∫ₐᵇ f(x) dx = F(b) − F(a).

**Worked example.** ∫₁³ x² dx = [x³/3]₁³ = 9 − 1/3 = 26/3.

**Common errors**
- Subtracting in the wrong order, F(a) − F(b).

### 7.8 Evaluation of definite integrals by substitution

**Rules.** Put t = g(x); change the limits to g(a) and g(b), integrate in t; no need to revert to x.

**Worked example.** ∫₀¹ 2x/(1 + x²) dx: t = 1 + x²; limits t = 1 to 2: ∫₁² dt/t = ln 2.

**Common errors**
- Retaining old limits after substitution.

### 7.9 Properties of definite integrals

**Key facts**
1. ∫ₐᵇ f dx = −∫ᵇₐ f dx; ∫ₐᵇ f = ∫ₐᶜ f + ∫꜀ᵇ f.
2. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx.
3. ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.
4. ∫₋ₐᵃ f dx = 2∫₀ᵃ f dx if f is even; 0 if f is odd.
5. ∫₀²ᵃ f = 2∫₀ᵃ f if f(2a − x) = f(x); 0 if f(2a − x) = −f(x).

**Worked example.** ∫₀^(π/2) sin x/(sin x + cos x) dx = I; by property 3, I = ∫ cos x/(sin x + cos x); so 2I = π/2 and I = π/4.

**Common errors**
- Using the even/odd property on a non-symmetric interval.

> **🧠 Mnemonic — symmetric-limit shortcut**
> **"Even doubles, Odd vanishes"**
> ∫₋ₐᵃ f: even f ⟹ 2∫₀ᵃ f; odd f ⟹ 0
> *Why it sticks:* symmetric pieces either add up or cancel.

---

## Chapter 8 — Applications of the Integrals

### 8.1 Area under simple curves — lines, circles, parabolas, ellipses (standard form)

**Rules.** Area under y = f(x), a ≤ x ≤ b: A = ∫ₐᵇ y dx. Area w.r.t. y-axis: A = ∫ x dy.

**Key facts**
1. Area of circle x² + y² = a²: πa² (4 × quadrant area ∫₀ᵃ √(a² − x²) dx).
2. Area of ellipse x²/a² + y²/b² = 1: πab.
3. Area bounded by parabola y² = 4ax and its latus rectum x = a: 8a²/3.
4. Take absolute value; areas below the axis are positive.

**Worked example.** Area of ellipse quadrant: ∫₀ᵃ b√(1 − x²/a²) dx = πab/4; total πab.

**Common errors**
- Integrating across the axis without splitting.

### 8.2 Area between a curve and a line

**Rules.** Area between y = f(x) and y = g(x), f ≥ g on [a, b]: ∫ₐᵇ [f(x) − g(x)] dx. Find limits from the points of intersection.

**Worked example.** Area between y = x² and y = x: intersections x = 0, 1; A = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6.

**Common errors**
- Subtracting the lower curve from the upper in the wrong order.

---

## Chapter 9 — Differential Equations

### 9.1 Definition, order and degree

**Definition.** A **differential equation** involves derivatives of a dependent variable w.r.t. independent variables. **Order** = order of the highest derivative; **degree** = power of the highest-order derivative when the equation is a polynomial in derivatives.

**Key facts**
1. Degree is defined only when the equation is polynomial in derivatives.
2. (y'')² + y' = 0 has order 2, degree 2.
3. sin(y') + y = 0: degree not defined.

**Worked example.** (d³y/dx³)² + (dy/dx)⁴ + y = 0: order 3, degree 2.

**Common errors**
- Counting the degree of a lower-order derivative.

### 9.2 General and particular solutions

**Definition.** The **general solution** has arbitrary constants equal in number to the order; a **particular solution** has values assigned to the constants (by initial conditions).

**Worked example.** dy/dx = 2x gives y = x² + C (general); with y(0) = 3, y = x² + 3 (particular).

**Common errors**
- Not evaluating C from the given condition.

### 9.3 Solution by separation of variables

**Rules.** If dy/dx = f(x) g(y), write dy/g(y) = f(x) dx and integrate both sides.

**Worked example.** dy/dx = xy: dy/y = x dx ⟹ ln|y| = x²/2 + C ⟹ y = A e^(x²/2).

**Common errors**
- Dividing by a function that can be zero without comment.

### 9.4 Homogeneous differential equations of first order and first degree

**Definition.** dy/dx = F(x, y) is **homogeneous** if F(λx, λy) = F(x, y) (degree 0).

**Rules.** Put y = vx, so dy/dx = v + x dv/dx, then separate v and x.

**Worked example.** dy/dx = (x + y)/x: v + x v' = 1 + v ⟹ x v' = 1 ⟹ v = ln|x| + C ⟹ y = x(ln|x| + C).

**Common errors**
- Not simplifying to separable form before integrating.

### 9.5 Linear differential equations of the form dy/dx + Py = Q

**Rules.** Integrating factor IF = e^(∫P dx). Solution: y · IF = ∫ Q · IF dx + C. (For dx/dy + P₁x = Q₁: IF = e^(∫P₁ dy).)

**Worked example.** dy/dx + y = e^(−x): IF = eˣ; y eˣ = ∫1 dx = x + C ⟹ y = (x + C)e^(−x).

**Common errors**
- Forgetting to multiply the right-hand side by IF.
- Dividing to put the equation in standard form with coefficient of dy/dx equal to 1.

> **🧠 Mnemonic — steps for dy/dx + Py = Q**
> **"P-I-S: Pick P, Integrating factor, Solve"**
> P — read off P and Q
> I — IF = e^(∫P dx)
> S — y·IF = ∫Q·IF dx + C
> *Why it sticks:* three steps in order.

---

## Chapter 10 — Vector Algebra

### 10.1 Vectors and scalars

**Definition.** A **scalar** has magnitude only (mass, time, speed). A **vector** has magnitude and direction (displacement, velocity, force). A vector AB has initial point A and terminal point B.

**Key facts**
1. Vector quantities obey the triangle law of addition.
2. A vector is denoted a or AB.

**Worked example.** Classify: speed (scalar), velocity (vector), temperature (scalar), force (vector).

**Common errors**
- Calling speed a vector.

### 10.2 Magnitude and direction

**Definition.** For a = x i + y j + z k, magnitude |a| = √(x² + y² + z²). The direction is that of the line from initial to terminal point.

**Worked example.** a = 2i − 3j + 6k: |a| = √(4 + 9 + 36) = 7.

**Common errors**
- Forgetting to square negative components.

### 10.3 Direction cosines and ratios

**Definition.** If a makes angles α, β, γ with the x, y, z axes, then l = cos α, m = cos β, n = cos γ are its **direction cosines**; any numbers proportional to (l, m, n) are **direction ratios** (a, b, c).

**Key facts**
1. l² + m² + n² = 1.
2. For a = x i + y j + z k: l = x/|a|, m = y/|a|, n = z/|a|; unit vector â = l i + m j + n k.
3. Direction cosines from ratios: l = a/√(a² + b² + c²), etc.

**Worked example.** a = 2i − 3j + 6k: (l, m, n) = (2/7, −3/7, 6/7); check 4/49 + 9/49 + 36/49 = 1.

**Common errors**
- Treating direction ratios as direction cosines.

> **🧠 Mnemonic — direction cosines**
> **"Lmn squares to one"**
> l² + m² + n² = 1
> *Why it sticks:* the unit vector has length 1, so its three components squared add to 1.

### 10.4 Types of vectors — equal, unit, zero, parallel, collinear

**Definition**
- **Zero vector:** magnitude 0; **unit vector:** magnitude 1.
- **Equal vectors:** same magnitude and direction.
- **Collinear vectors:** parallel to the same line (a = λb).
- **Parallel vectors** are the same as collinear in this context.
- **Negative** of a is −a.

**Key facts**
1. Free vectors can be moved without changing magnitude and direction.
2. Unit vector along a: â = a/|a|.
3. Coplanar vectors lie in the same plane.

**Worked example.** a = i + 2j + 3k and b = 2i + 4j + 6k: b = 2a, hence collinear.

**Common errors**
- Equating equal vectors with the same magnitude only.

### 10.5 Position vector

**Definition.** The **position vector** of point P(x, y, z) relative to origin O is OP = x i + y j + z k. For A, B: AB = OB − OA ("tip minus tail").

**Worked example.** A(1, 2, 3), B(4, 6, 8): AB = 3i + 4j + 5k, |AB| = √50 = 5√2.

**Common errors**
- Writing AB = OA − OB.

> **🧠 Mnemonic — vector between two points**
> **"Tip minus Tail"**
> AB = (position of B, the tip) − (position of A, the tail)
> *Why it sticks:* the arrow's head minus its start.

### 10.6 Components

**Definition.** Any vector a = a₁ i + a₂ j + a₃ k, where a₁, a₂, a₃ are its **scalar components** along the axes and a₁ i, a₂ j, a₃ k its **vector components**.

**Key facts**
1. i, j, k are unit vectors along the axes; they are mutually perpendicular.
2. Two vectors are equal iff their corresponding components are equal.

**Worked example.** a = 3i + 2j − k, b = i − j + 4k: a + b = 4i + j + 3k.

### 10.7 Addition of vectors

**Rules**
1. **Triangle law:** AB + BC = AC.
2. **Parallelogram law:** diagonal OB = OA + OC.
3. Commutative: a + b = b + a; associative; a + 0 = a; a + (−a) = 0.
4. In component form, add corresponding components.
5. |a + b| ≤ |a| + |b|.

**Worked example.** |a| = 3, |b| = 4 perpendicular: |a + b| = 5.

**Common errors**
- Adding magnitudes instead of vectors.

### 10.8 Multiplication by a scalar

**Rules.** λa has magnitude |λ||a|; same direction if λ > 0, opposite if λ < 0. (λ + μ)a = λa + μa; λ(a + b) = λa + λb.

**Worked example.** If a = i + 2j, 3a = 3i + 6j; −2a = −2i − 4j.

### 10.9 Section formula

**Rules.** Point R dividing PQ in ratio m : n:
- **Internally:** R = (m b + n a)/(m + n).
- **Externally:** R = (m b − n a)/(m − n).
- **Midpoint:** (a + b)/2.

**Worked example.** P(1, 2, 3), Q(4, 5, 6), internally 1 : 2: R = (1·(4,5,6) + 2·(1,2,3))/3 = (2, 3, 4).

**Common errors**
- Swapping m and n.

> **🧠 Mnemonic — section formula**
> **"Cross the ratio"**
> The point near P gets the farther ratio part: R = (m·b + n·a)/(m + n)
> *Why it sticks:* m multiplies the far point b, n the near point a: criss-cross.

### 10.10 Scalar (dot) product and projection

**Definition.** a · b = |a||b| cos θ, 0 ≤ θ ≤ π. In components a · b = a₁b₁ + a₂b₂ + a₃b₃.

**Key facts**
1. a · b = 0 iff a ⟂ b (non-zero vectors). a · a = |a|².
2. i·i = j·j = k·k = 1; i·j = j·k = k·i = 0.
3. Commutative; distributive over addition.
4. cos θ = a·b/(|a||b|).
5. Projection of a on b = (a·b)/|b|; vector projection = [(a·b)/|b|²] b.

**Worked example.** a = i + 2j + 3k, b = 3i − 2j + k: a·b = 3 − 4 + 3 = 2. |a| = √14, |b| = √14, cos θ = 2/14 = 1/7. Projection of a on b = 2/√14.

**Common errors**
- Expecting a·b to be a vector.

> **🧠 Mnemonic — dot product table**
> **"Same is 1, mixed is 0"**
> i·i = j·j = k·k = 1
> i·j = j·k = k·i = 0
> *Why it sticks:* identical unit vectors give 1; perpendicular ones give 0.

### 10.11 Vector (cross) product

**Definition.** a × b = |a||b| sin θ n̂, where n̂ is the unit vector perpendicular to both by the right-hand rule. In components, a × b = |i j k; a₁ a₂ a₃; b₁ b₂ b₃|.

**Key facts**
1. a × b = 0 iff a ∥ b. a × a = 0.
2. Anti-commutative: a × b = −(b × a).
3. i × j = k, j × k = i, k × i = j.
4. |a × b| = area of the parallelogram with sides a, b; ½|a × b| = area of the triangle.
5. Unit vector perpendicular to a and b: ±(a × b)/|a × b|.

**Worked example.** a = i + j + k, b = 2i + j + 3k. a × b = i(3 − 1) − j(3 − 2) + k(1 − 2) = 2i − j − k. Area of parallelogram = √6.

**Common errors**
- Swapping the order (sign error).
- Expecting a scalar result.

> **🧠 Mnemonic — cyclic order of cross products**
> **"i → j → k → i is plus"**
> i × j = k; j × k = i; k × i = j; reversing order gives minus
> *Why it sticks:* going round the cycle in order is positive.

---

## Chapter 11 — Three-dimensional Geometry

### 11.1 Direction cosines and direction ratios of a line

**Definition.** The **direction cosines** of a line are cosines of the angles it makes with the positive axes: l, m, n with l² + m² + n² = 1. **Direction ratios** a, b, c are proportional numbers: l = a/√(a² + b² + c²).

**Key facts**
1. A line has two sets of direction cosines (l, m, n) and (−l, −m, −n); the reverse direction gives the negatives.
2. For the line through P(x₁, y₁, z₁) and Q(x₂, y₂, z₂): direction ratios x₂ − x₁, y₂ − y₁, z₂ − z₁.
3. Axes: x-axis (1, 0, 0), y-axis (0, 1, 0), z-axis (0, 0, 1).

**Worked example.** Points (1, 2, 3), (3, 6, 7): direction ratios (2, 4, 4); direction cosines (1/3, 2/3, 2/3).

**Common errors**
- Not normalising the ratios.

### 11.2 Cartesian and vector equation of a line

**Rules**
- Vector form through point a with direction b: r = a + λb.
- Cartesian form through (x₁, y₁, z₁) with ratios (a, b, c): (x − x₁)/a = (y − y₁)/b = (z − z₁)/c.
- Through two points: r = a + λ(b − a); (x − x₁)/(x₂ − x₁) = …

**Worked example.** Line through (1, 2, 3) with direction 2i − j + 4k: r = (i + 2j + 3k) + λ(2i − j + 4k); Cartesian (x − 1)/2 = (y − 2)/(−1) = (z − 3)/4.

**Common errors**
- Mistaking a point on the line for its direction vector.

> **🧠 Mnemonic — line equation**
> **"Point plus parameter times direction"**
> r = a + λb: a — a point; b — direction
> *Why it sticks:* start somewhere and walk along the direction.

### 11.3 Coplanar and skew lines

**Definition.** Two lines are **coplanar** if they lie in one plane (intersect or are parallel). **Skew lines** are non-parallel, non-intersecting lines, hence non-coplanar.

**Rules.** Lines r = a₁ + λb₁ and r = a₂ + μb₂ are coplanar iff (a₂ − a₁) · (b₁ × b₂) = 0. In Cartesian form, the determinant |x₂ − x₁, y₂ − y₁, z₂ − z₁; a₁, b₁, c₁; a₂, b₂, c₂| = 0.

**Worked example.** Lines through (0,0,0) direction (1,0,0) and through (0,1,0) direction (0,0,1): a₂ − a₁ = j; b₁ × b₂ = i × k = −j; dot = −1 ≠ 0, so they are skew.

**Common errors**
- Thinking non-intersecting lines must be parallel.

### 11.4 Angle between two lines

**Rules.** For lines with direction vectors b₁, b₂: cos θ = |b₁ · b₂|/(|b₁||b₂|). With direction ratios: cos θ = |a₁a₂ + b₁b₂ + c₁c₂|/(√(a₁²+b₁²+c₁²) √(a₂²+b₂²+c₂²)). Perpendicular iff a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel iff a₁/a₂ = b₁/b₂ = c₁/c₂.

**Worked example.** Direction ratios (1, 2, 2) and (2, 3, 6): dot = 2 + 6 + 12 = 20; magnitudes 3 and 7; cos θ = 20/21.

**Common errors**
- Dropping the modulus (acute angle intended).

> **🧠 Mnemonic — perpendicular vs parallel lines**
> **"Dot zero = Perpendicular; Ratios equal = Parallel"**
> a₁a₂ + b₁b₂ + c₁c₂ = 0 — perpendicular
> a₁/a₂ = b₁/b₂ = c₁/c₂ — parallel
> *Why it sticks:* two lines, two tests, no overlap.

### 11.5 Shortest distance between two lines

**Rules**
- Skew lines r = a₁ + λb₁, r = a₂ + μb₂: d = |(b₁ × b₂) · (a₂ − a₁)| / |b₁ × b₂|.
- Parallel lines r = a₁ + λb, r = a₂ + μb: d = |b × (a₂ − a₁)| / |b|.
- Intersecting/coplanar lines: d = 0.

**Worked example.** L1: r = i + 2j + 3k + λ(i − 3j + 2k); L2: r = 4i + 5j + 6k + μ(2i + 3j + k). b₁ × b₂ = (−3−6)i − (1−4)j + (3+6)k = −9i + 3j + 9k, |·| = √171 = 3√19. a₂ − a₁ = 3i + 3j + 3k; dot = −27 + 9 + 27 = 9. d = 9/(3√19) = 3/√19.

**Common errors**
- Forgetting the modulus on the numerator.

> **🧠 Mnemonic — shortest distance formula**
> **"Cross for the common perpendicular, dot with the gap"**
> d = |(b₁ × b₂) · (a₂ − a₁)| / |b₁ × b₂|
> *Why it sticks:* cross gives the direction perpendicular to both; dot projects the gap on it.

---

## Chapter 12 — Linear Programming

### 12.1 Introduction

**Definition.** **Linear programming (LP)** is a method of optimising (maximising or minimising) a linear objective function subject to linear inequality constraints.

**Key facts**
1. Used in manufacturing, diet and transportation problems.
2. LP problems here have two variables, so the graphical method applies.

**Worked example.** A firm makes products A and B; profit Z = 5x + 7y; constraints on labour and material are linear inequalities.

### 12.2 Related terminology — constraints, objective function, optimisation

**Definition**
- **Objective function:** the linear function Z = ax + by to optimise.
- **Constraints:** linear inequalities/equations restricting variables.
- **Non-negativity constraints:** x ≥ 0, y ≥ 0.
- **Optimisation problem:** finding the maximum or minimum value of Z.

**Worked example.** Max Z = 3x + 4y subject to x + y ≤ 5, x ≥ 0, y ≥ 0: objective Z; constraints three inequalities.

**Common errors**
- Omitting the non-negativity conditions.

> **🧠 Mnemonic — parts of an LP problem**
> **"OCN — Objective, Constraints, Non-negativity"**
> O — objective function
> C — constraints
> N — non-negativity
> *Why it sticks:* three ingredients to write down before solving.

### 12.3 Graphical method of solution for problems in two variables

**Rules (corner point method)**
1. Draw each constraint line, shade the correct half-plane (test the origin).
2. Find the feasible region (intersection of all half-planes).
3. Find its corner points.
4. Evaluate Z at each corner point.
5. Maximum/minimum is the largest/smallest value (bounded region). For unbounded regions, the maximum/minimum exists only if the half-plane check ax + by > M (or < m) has no common point with the feasible region.

**Worked example.** Max Z = 3x + 4y; x + y ≤ 5, x ≤ 3, x, y ≥ 0. Corners: (0, 0), (3, 0), (3, 2), (0, 5). Z = 0, 9, 17, 20. Maximum 20 at (0, 5).

**Common errors**
- Shading the wrong side.
- Reporting the corner point instead of the value of Z (or the reverse).

> **🧠 Mnemonic — corner point method steps**
> **"Draw, Shade, Corner, Test"**
> Draw the lines; Shade the region; find the Corners; Test Z at each
> *Why it sticks:* four verbs in order.

### 12.4 Feasible and infeasible regions (bounded and unbounded)

**Definition.** The **feasible region** is the set of points satisfying all constraints. If no point satisfies all, the region is **infeasible**. A feasible region is **bounded** if it can be enclosed in a circle; otherwise **unbounded**.

**Key facts**
1. Feasible region is convex.
2. A bounded region always has both a maximum and a minimum of Z at corner points.

**Worked example.** x + y ≥ 5 with x + y ≤ 2: no common points, infeasible.

### 12.5 Feasible and infeasible solutions, optimal solution

**Definition.** A **feasible solution** is a point in the feasible region; an **infeasible solution** is a point outside; an **optimal (feasible) solution** is a feasible point giving the optimum value of Z.

**Key facts**
1. Optimal solutions occur at corner points.
2. If two corner points give the same optimal value, every point on the segment joining them is optimal (multiple optimal solutions).
3. If the feasible region is empty, there is no solution.

**Worked example.** Max Z = x + y with x + y ≤ 4: every point on the line x + y = 4 within x, y ≥ 0 is optimal; Z = 4.

---

## Chapter 13 — Probability

### 13.1 Conditional probability

**Definition.** P(E|F) = P(E ∩ F)/P(F), P(F) ≠ 0 — the probability of E given F has occurred.

**Key facts**
1. P(E|F) lies between 0 and 1; P(S|F) = 1.
2. P(E' |F) = 1 − P(E|F).
3. P((E ∪ G)|F) = P(E|F) + P(G|F) − P((E ∩ G)|F).

**Worked example.** Two dice thrown. Given sum is 6 (5 cases: (1,5),(2,4),(3,3),(4,2),(5,1)), probability that one die shows 2: 2 cases, 2/5.

**Common errors**
- Mixing P(E|F) with P(F|E).

### 13.2 Multiplication theorem

**Rules.** P(E ∩ F) = P(E) P(F|E) = P(F) P(E|F). For three events: P(E ∩ F ∩ G) = P(E) P(F|E) P(G|E ∩ F).

**Worked example.** Two cards drawn without replacement from 52, both kings: (4/52)(3/51) = 1/221.

**Common errors**
- Using independence when sampling is without replacement.

### 13.3 Independent events

**Definition.** E and F are **independent** if P(E ∩ F) = P(E)P(F).

**Key facts**
1. If E and F are independent, so are E and F', E' and F, E' and F'.
2. Independent events are different from mutually exclusive events (mutually exclusive events with non-zero probabilities are never independent).
3. For three events, pairwise independence plus P(E ∩ F ∩ G) = P(E)P(F)P(G) is needed for mutual independence.

**Worked example.** P(A) = 1/2, P(B) = 1/3, P(A ∩ B) = 1/6 = P(A)P(B): independent.

**Common errors**
- Equating "independent" with "mutually exclusive".

> **🧠 Mnemonic — independent vs mutually exclusive**
> **"Independent multiplies, Exclusive adds"**
> Independent — P(A∩B) = P(A)P(B)
> Mutually exclusive — P(A∪B) = P(A) + P(B)
> *Why it sticks:* the pair of verbs matches the two rules.

### 13.4 Total probability

**Rules.** If E₁, …, Eₙ form a partition of the sample space (mutually exclusive, exhaustive, P(Eᵢ) > 0), then for any event A: P(A) = Σ P(Eᵢ) P(A|Eᵢ).

**Worked example.** Bag I: 3 red, 4 black; Bag II: 5 red, 6 black. A bag is chosen at random, a ball drawn. P(red) = ½ (3/7) + ½ (5/11) = 3/14 + 5/22 = (33 + 35)/154 = 68/154 = 34/77.

**Common errors**
- Not weighing each branch by the probability of choosing it.

### 13.5 Bayes' theorem

**Rules.** P(Eᵢ|A) = P(Eᵢ) P(A|Eᵢ) / Σ_j P(E_j) P(A|E_j).

**Worked example.** Continue the previous example: P(Bag I | red) = (3/14)/(34/77) = (3/14)(77/34) = 231/476 = 33/68.

**Common errors**
- Forgetting the denominator is the total probability of A.

> **🧠 Mnemonic — Bayes' theorem as a tree**
> **"Branch-times-branch over all branches"**
> Numerator — the one path through Eᵢ to A
> Denominator — sum of all paths to A
> *Why it sticks:* picture a probability tree; reverse the question at the leaf.

### 13.6 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function on the sample space. Its **probability distribution** lists values x₁, …, xₙ with probabilities p₁, …, pₙ, where each pᵢ ≥ 0 and Σ pᵢ = 1.

**Worked example.** Two coins; X = number of heads: P(0) = 1/4, P(1) = 1/2, P(2) = 1/4. Sum = 1.

**Common errors**
- Probabilities that do not add to 1.

### 13.7 Mean of a random variable

**Definition.** The **mean (expectation)** E(X) = μ = Σ xᵢ pᵢ.

**Worked example.** For the coin distribution above: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1.

**Common errors**
- Dividing by n after summing xᵢ pᵢ (the probabilities already act as weights).

> ⚠️ Unverified — the parent syllabus notes that variance/standard deviation and the binomial distribution are not itemised for 2026-27; they are therefore omitted here.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | conditions for an equivalence relation | RST — "Really Sweet Tea" | R — Reflexive (a R a); S — Symmetric (a R b ⟹ b R a); T — Transitive (a R b, b R c ⟹ a R c) |
| 2 | injective vs surjective | "One-one = Inject once, Onto = Surjective covers" | Injective — each output used at most once (one-one); Surjective — every codomain element is hit (onto); Bijective — both, a perfect pairing |
| 3 | order in g∘f | "Right to left, like Urdu" | g∘f — read from the right: apply f first, then g |
| 4 | inverse of a composition | "Socks and shoes" | Put on socks then shoes (f then g); to undo, remove shoes first then socks (g⁻¹ then f⁻¹) |
| 5 | principal ranges | "Sin-Tan-Cosec go around zero; Cos-Cot-Sec go zero to pi" | sin⁻¹, tan⁻¹, cosec⁻¹ — symmetric about 0 (−π/2 to π/2); cos⁻¹, cot⁻¹, sec⁻¹ — 0 to π |
| 6 | complementary pairs | "Co-pairs make a right angle" | sin⁻¹ + cos⁻¹ = π/2; tan⁻¹ + cot⁻¹ = π/2; sec⁻¹ + cosec⁻¹ = π/2 |
| 7 | order of a matrix | "RC Cola" | R — Rows first; C — Columns second |
| 8 | nesting of square matrix types | "Identity ⊂ Scalar ⊂ Diagonal ⊂ Square" | I — Identity (1s on diagonal); S — Scalar (same on diagonal); D — Diagonal (zeros off diagonal) |
| 9 | compatibility for AB | "Inner match, outer result" | (m × n)(n × p) → inner numbers n must match; outer numbers give result m × p |
| 10 | three elementary operations | "SIM — Swap, Increase(multiply), Mix(add)" | S — Swap two rows; I — scale a row (multiply by non-zero k); M — Mix: add a multiple of one row to another |
| 11 | sign pattern of cofactors | "Chess-board starts plus" | + − +; − + −; + − + |
| 12 | when a determinant is zero | "ZIP — Zero row, Identical rows, Proportional rows" | Z — a zero row/column; I — two identical rows/columns; P — two proportional rows/columns |
| 13 | adjoint of a 2×2 matrix | "Swap the diagonal, negate the off-diagonal" | a ↔ d swap places; b and c change sign |
| 14 | matrix method of solving | "A-X-B: Invert A, multiply from the left" | AX = B ⟹ X = A⁻¹B |
| 15 | three-part continuity test | "LRV — Left, Right, Value" | L — left-hand limit; R — right-hand limit; V — value f(a); all three equal |
| 16 | inverse trig derivatives | "Co means minus" | Every co-inverse (cos⁻¹, cot⁻¹, cosec⁻¹) has the negative of its partner's derivative |
| 17 | second derivative test | "Smile = minimum, Frown = maximum" | f'' > 0 — concave up (smile) — minimum; f'' < 0 — concave down (frown) — maximum |
| 18 | partial fraction forms | "Linear, Repeated, Quadratic: A, A+B, Ax+B" | Linear factor — A/(x−a); Repeated factor — A/(x−a) + B/(x−a)²; Quadratic factor — (Ax+B)/(x²+bx+c) |
| 19 | choosing u in integration by parts | ILATE | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 20 | which standard form | "Plus gives tan⁻¹, minus gives log, root-minus gives sin⁻¹" | x² + a² (no root) — tan⁻¹; x² − a² or a² − x² (no root) — log; √(a² − x²) in denominator — sin⁻¹ |
| 21 | symmetric-limit shortcut | "Even doubles, Odd vanishes" | ∫₋ₐᵃ f: even f ⟹ 2∫₀ᵃ f; odd f ⟹ 0 |
| 22 | steps for dy/dx + Py = Q | "P-I-S: Pick P, Integrating factor, Solve" | P — read off P and Q; I — IF = e^(∫P dx); S — y·IF = ∫Q·IF dx + C |
| 23 | direction cosines | "Lmn squares to one" | l² + m² + n² = 1 |
| 24 | vector between two points | "Tip minus Tail" | AB = (position of B, the tip) − (position of A, the tail) |
| 25 | section formula | "Cross the ratio" | The point near P gets the farther ratio part: R = (m·b + n·a)/(m + n) |
| 26 | dot product table | "Same is 1, mixed is 0" | i·i = j·j = k·k = 1; i·j = j·k = k·i = 0 |
| 27 | cyclic order of cross products | "i → j → k → i is plus" | i × j = k; j × k = i; k × i = j; reversing order gives minus |
| 28 | line equation | "Point plus parameter times direction" | r = a + λb: a — a point; b — direction |
| 29 | perpendicular vs parallel lines | "Dot zero = Perpendicular; Ratios equal = Parallel" | a₁a₂ + b₁b₂ + c₁c₂ = 0 — perpendicular; a₁/a₂ = b₁/b₂ = c₁/c₂ — parallel |
| 30 | shortest distance formula | "Cross for the common perpendicular, dot with the gap" | d = /(b₁ × b₂) · (a₂ − a₁)/ / /b₁ × b₂/ |
| 31 | parts of an LP problem | "OCN — Objective, Constraints, Non-negativity" | O — objective function; C — constraints; N — non-negativity |
| 32 | corner point method steps | "Draw, Shade, Corner, Test" | Draw the lines; Shade the region; find the Corners; Test Z at each |
| 33 | independent vs mutually exclusive | "Independent multiplies, Exclusive adds" | Independent — P(A∩B) = P(A)P(B); Mutually exclusive — P(A∪B) = P(A) + P(B) |
| 34 | Bayes' theorem as a tree | "Branch-times-branch over all branches" | Numerator — the one path through Eᵢ to A; Denominator — sum of all paths to A |

## Sources

- Mathematics Part I and Part II — Textbook for Class XII (NCERT), MP Text Book Corporation edition.
- Parent syllabus: `../MP_Class-12_Science-PCM.md`, section 4.3.
