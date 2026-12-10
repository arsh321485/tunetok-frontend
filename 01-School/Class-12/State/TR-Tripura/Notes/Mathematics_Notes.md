---
notes_for: school|TR|Class-12|Science-PCM
board: TBSE
level: Class 12 (Higher Secondary, Science-PCM stream)
subject: Mathematics
textbook: Not named by TBSE; content matches NCERT Mathematics Textbook for Class XII, Parts I and II
session: 2026-27
mnemonic_count: 35
last_written: 2026-10-19
---

# Tripura (TBSE) Class 12 Science-PCM — Mathematics: Complete Study Notes
*Based on the syllabus in `../TR_Class-12_Science-PCM.md` §3.3 · Textbook: not named by TBSE (NCERT Mathematics, Class XII, Parts I and II is the conventional match)*

## How to use these notes
Six units, 240 periods, 80 written marks + 20 internal. Every unit, chapter and printed sub-topic in TBSE's course structure has its own `###`. Each runs Definition, Key facts, Rules, Worked example, Common errors, Mnemonic (a block is omitted only where inapplicable). Every mnemonic is decoded in place and collected in the Master List at the end. Calculus carries 35 of 80 marks, so Unit III is the longest section. Arithmetic in worked examples is shown line by line; check it yourself while revising.

> ⚠️ Unverified — TBSE names no textbook in the document read. Content below is the standard NCERT Class XII treatment. The Half-Yearly course is reduced (see the note at the end of Unit VI); the Board Final covers everything here.

---

## Unit I — Relations and Functions (8 marks, 30 periods)

### 1.1 Types of relations: reflexive

**Definition.** A **relation** R on a set A is a subset of A × A. R is **reflexive** if (a, a) ∈ R for every a ∈ A.

**Key facts**
1. The **empty relation** (no pair) and the **universal relation** (all of A × A) are the two trivial relations; the universal one is reflexive, the empty one is not (unless A is empty).
2. The **identity relation** {(a, a) : a ∈ A} is the smallest reflexive relation.
3. If |A| = n, the number of relations is 2^(n²); the number of reflexive relations is 2^(n² − n).

**Rules.** To test reflexivity, check each element against itself. One missing (a, a) is enough to fail.

**Worked example.** A = {1, 2, 3}, R = {(1,1), (2,2), (1,2)}. (3,3) is missing, so R is not reflexive. Adding (3,3) gives a reflexive relation. Count for n = 3: 2^(9 − 3) = 2^6 = 64 reflexive relations.

**Common errors**
- Declaring a relation reflexive after checking only the pairs listed, rather than every element of A.
- Confusing "reflexive" with "contains (a, b) and (b, a)", which is symmetry.

> **🧠 Mnemonic — three properties of a relation**
> **"R-S-T"** (the equivalence trio)
> R — Reflexive: every element related to itself
> S — Symmetric: if a→b then b→a
> T — Transitive: if a→b and b→c then a→c
> *Why it sticks:* the letters run in the order you test them, and "RST" is the same trio that defines an equivalence relation.

### 1.2 Types of relations: symmetric

**Definition.** R on A is **symmetric** if (a, b) ∈ R implies (b, a) ∈ R, for all a, b ∈ A.

**Key facts**
1. Symmetric relations are "two-way": friendship, "is a sibling of", "is parallel to".
2. The empty and universal relations are both symmetric (the empty one vacuously).
3. The number of symmetric relations on an n-element set is 2^(n(n+1)/2).
4. **Antisymmetric** is different: (a,b) and (b,a) in R forces a = b. (≤ on numbers is antisymmetric, not symmetric.)

**Rules.** Check every listed pair has its mirror. Diagonal pairs (a, a) are their own mirrors.

**Worked example.** On Z, R = {(a, b) : a − b is even}. If a − b = 2k, then b − a = −2k = 2(−k), which is even. So (b, a) ∈ R and R is symmetric. For n = 3, symmetric relations: 2^(3×4/2) = 2^6 = 64.

**Common errors**
- Treating "less than" as symmetric: 2 < 3 does not give 3 < 2.
- Forgetting that a relation with a pair like (1,2) but no (2,1) fails even if all other pairs are mirrored.

### 1.3 Types of relations: transitive

**Definition.** R on A is **transitive** if (a, b) ∈ R and (b, c) ∈ R together imply (a, c) ∈ R.

**Key facts**
1. "<", "≤", "=", "divides" and "is parallel to" are transitive on suitable sets.
2. "Is perpendicular to" is symmetric but not transitive (a ⟂ b and b ⟂ c gives a ∥ c).
3. "Is a friend of" is usually symmetric but not transitive.
4. If no chain (a,b),(b,c) exists, transitivity holds vacuously.

**Rules.** Look for every chain (a,b),(b,c) and confirm (a,c). One failed chain breaks transitivity.

**Worked example.** A = {1, 2, 3}, R = {(1,2), (2,3)}. Chain (1,2),(2,3) demands (1,3), which is absent. Not transitive. Add (1,3): R = {(1,2),(2,3),(1,3)} is now transitive since no new chain demands anything further.

**Common errors**
- Skipping chains that use the same element twice, such as (a,a),(a,b) (these are always satisfied, so they are harmless, but students waste time on them).
- Checking only (a,b),(b,a) pairs, which is symmetry's test.

### 1.4 Equivalence relations

**Definition.** A relation that is **reflexive, symmetric and transitive** is an **equivalence relation**. It partitions A into disjoint **equivalence classes**.

**Key facts**
1. Equivalence class of a: [a] = {x ∈ A : (x, a) ∈ R}.
2. Any two classes are equal or disjoint; the union of all classes is A.
3. Classic examples: congruence modulo n on Z; "has the same remainder"; "is similar to" for triangles; "same birthday".
4. The relation "a − b is divisible by n" yields n classes: [0], [1], …, [n−1].

**Rules.** Proof template: (i) reflexive, (ii) symmetric, (iii) transitive; write each in a separate line with the reason.

**Worked example.** On Z, R = {(a, b) : 3 divides a − b}.
(i) a − a = 0 = 3×0, so (a, a) ∈ R.
(ii) If a − b = 3k then b − a = 3(−k).
(iii) If a − b = 3k and b − c = 3m, then a − c = 3(k + m).
So R is an equivalence relation. Classes: [0] = {…, −3, 0, 3, …}, [1] = {…, −2, 1, 4, …}, [2] = {…, −1, 2, 5, …}. Hence three classes.

**Common errors**
- Proving only two of the three properties.
- Using specific numbers to "prove" a property; a proof must be for arbitrary a, b, c.

> **🧠 Mnemonic — proving equivalence**
> **"RST in order, then name the classes"**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* a three-line board answer that earns three marks in sequence.

### 1.5 One-to-one and onto functions

**Definition.** A **function** f : A → B assigns to each element of A exactly one element of B. f is **one-one (injective)** if f(x₁) = f(x₂) implies x₁ = x₂. f is **onto (surjective)** if every element of B is an image of some element of A, i.e. range = codomain. A function that is both is **bijective**.

**Key facts**
1. Domain A, codomain B, range = {f(x) : x ∈ A} ⊆ B.
2. Horizontal line test: a graph is one-one if no horizontal line meets it twice.
3. If |A| = m, |B| = n: total functions n^m; one-one functions n!/(n−m)! (m ≤ n); onto functions need m ≥ n.
4. For finite sets of equal size, one-one if and only if onto.
5. Bijective functions have an inverse. (Composition and inverse of functions are not printed in the TBSE sub-topic list; they are the usual companions.)

**Rules.** One-one: assume f(x₁) = f(x₂) and derive x₁ = x₂. Onto: take arbitrary y in B and solve y = f(x) for x in A.

**Worked example.** f : R → R, f(x) = 2x + 3.
One-one: 2x₁ + 3 = 2x₂ + 3 gives x₁ = x₂.
Onto: y = 2x + 3 gives x = (y − 3)/2, which is real, so every y has a preimage. f is bijective.
Contrast g(x) = x²: g(2) = g(−2) = 4, so not one-one; y = −1 has no real x, so not onto R.

**Common errors**
- Calling x² one-one on R; restrict to [0, ∞) to make it so.
- Forgetting that onto depends on the stated codomain.

> **🧠 Mnemonic — one-one vs onto**
> **"One-one: no sharing. Onto: no leftovers."**
> One-one — no two inputs share an output
> Onto — no output in the codomain is left without an input
> *Why it sticks:* a seating image: one-one means no two guests share a chair, onto means no chair is empty.

### 1.6 Inverse trigonometric functions: definition, range, domain, principal value branch

**Definition.** Because trigonometric functions are many-one on R, each is restricted to a branch where it is bijective. The inverse on that branch is the **inverse trigonometric function**, and its value is the **principal value**.

**Key facts** (principal value branches, NCERT)
| Function | Domain | Range (principal value) |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | R | (−π/2, π/2) |
| cot⁻¹ x | R | (0, π) |
| sec⁻¹ x | R − (−1, 1) | [0, π] − {π/2} |
| cosec⁻¹ x | R − (−1, 1) | [−π/2, π/2] − {0} |

**Rules.**
- sin⁻¹(sin x) = x for x ∈ [−π/2, π/2]; cos⁻¹(cos x) = x for x ∈ [0, π]; tan⁻¹(tan x) = x for x ∈ (−π/2, π/2).
- sin(sin⁻¹ x) = x for x ∈ [−1, 1].
- sin⁻¹(−x) = −sin⁻¹ x; tan⁻¹(−x) = −tan⁻¹ x; cos⁻¹(−x) = π − cos⁻¹ x.
- sin⁻¹ x + cos⁻¹ x = π/2; tan⁻¹ x + cot⁻¹ x = π/2 (appropriate x).
- 2 tan⁻¹ x = sin⁻¹(2x/(1+x²)) = cos⁻¹((1−x²)/(1+x²)) = tan⁻¹(2x/(1−x²)) with the usual domain limits.
- tan⁻¹ x + tan⁻¹ y = tan⁻¹((x+y)/(1−xy)), xy < 1.
- 1/sin⁻¹ x is not cosec⁻¹ x; the −1 is a function symbol, not a power.

**Worked example.** Find sin⁻¹(sin 5π/6). 5π/6 lies outside [−π/2, π/2]. sin(5π/6) = sin(π − π/6) = sin(π/6) = 1/2. So the answer is sin⁻¹(1/2) = π/6, not 5π/6.
Another: cos⁻¹(−1/2) = π − cos⁻¹(1/2) = π − π/3 = 2π/3.

**Common errors**
- Applying sin⁻¹(sin x) = x without checking the branch.
- Writing sin⁻¹ x as (sin x)⁻¹.
- Giving a general solution instead of the single principal value.

> **🧠 Mnemonic — principal ranges**
> **"S-T-C: Sine and Tan Symmetric around zero; Cos and Cot Climb from zero"**
> sin⁻¹, cosec⁻¹ — [−π/2, π/2] (zero excluded for cosec⁻¹)
> tan⁻¹ — (−π/2, π/2)
> cos⁻¹, sec⁻¹ — [0, π] (π/2 excluded for sec⁻¹); cot⁻¹ — (0, π)
> *Why it sticks:* the functions starting with "co" (cos, cot) never go negative, they run 0 to π; the others straddle zero. Sec joins cos, cosec joins sin.

### 1.7 Graphs of inverse trigonometric functions

**Definition.** The graph of y = f⁻¹(x) is the reflection of the graph of y = f(x) (restricted to its principal branch) in the line y = x.

**Key facts**
1. sin⁻¹ x: increasing curve from (−1, −π/2) through (0, 0) to (1, π/2).
2. cos⁻¹ x: decreasing curve from (−1, π) through (0, π/2) to (1, 0).
3. tan⁻¹ x: increasing S-curve through the origin with horizontal asymptotes y = ±π/2.
4. cot⁻¹ x: decreasing curve through (0, π/2) with asymptotes y = 0 and y = π.
5. sec⁻¹ x: two branches for x ≤ −1 (y from π/2 exclusive to π) and x ≥ 1 (y from 0 to π/2 exclusive); asymptote y = π/2.
6. cosec⁻¹ x: two branches, asymptote y = 0.

**Rules.** Reflect the branch in y = x: swap x and y; domain and range exchange roles. The graph of cos⁻¹ x = π/2 − sin⁻¹ x is sin⁻¹ x reflected vertically and shifted up by π/2.

**Worked example.** Plot key points for sin⁻¹ x: x = −1, −1/2, 0, 1/2, 1 gives y = −π/2, −π/6, 0, π/6, π/2 (about −1.57, −0.52, 0, 0.52, 1.57). Join smoothly; the slope is steepest at the endpoints (derivative 1/√(1−x²) tends to infinity there).

**Common errors**
- Extending sin⁻¹ beyond [−1, 1].
- Drawing tan⁻¹ with vertical asymptotes; its asymptotes are horizontal.

---

## Unit II — Algebra (10 marks, 50 periods)

### 2.1 Matrices: concept, notation, order, equality

**Definition.** A **matrix** is a rectangular array of numbers (real entries here) arranged in m rows and n columns; its **order** is m × n. The entry in row i, column j is aᵢⱼ, and A = [aᵢⱼ]. Two matrices are **equal** if they have the same order and equal corresponding entries.

**Key facts**
1. A matrix with m × n entries holds mn elements.
2. The number of matrices of order m × n with entries from a set of k values is k^(mn).
3. Row matrix: 1 × n. Column matrix: m × 1. Square: m = n.
4. Equality of matrices gives simultaneous equations in the unknown entries.

**Rules.** A = B if and only if order(A) = order(B) and aᵢⱼ = bᵢⱼ for all i, j.

**Worked example.** [x+y, 2; 5, x−y] = [7, 2; 5, 1] (rows separated by semicolons). Equate: x + y = 7 and x − y = 1. Add: 2x = 8, so x = 4; then y = 3.

**Common errors**
- Writing order as columns × rows; it is rows × columns.
- Comparing matrices of different order and calling them "equal" because the entries look similar.

### 2.2 Types of matrices; zero and identity matrix

**Definition.** A **zero (null) matrix** O has every entry 0. A **diagonal matrix** is square with all off-diagonal entries 0. A **scalar matrix** is diagonal with equal diagonal entries. The **identity matrix** Iₙ is the scalar matrix with diagonal entries 1; it satisfies AI = IA = A.

**Key facts**
1. Upper triangular: zeros below the diagonal. Lower triangular: zeros above it.
2. Every identity matrix is scalar, every scalar is diagonal, every diagonal is square: a nested classification.
3. A + O = A and A·O = O (orders compatible).
4. Identity is the multiplicative neutral element for square matrices of its order.

**Rules.** Iₙ = [δᵢⱼ] where δᵢⱼ = 1 if i = j and 0 otherwise.

**Worked example.** A = [3, 0; 0, 3] is scalar (k = 3). 3I₂ = [3,0;0,3], so A = 3I₂. A·B for any 2×2 B equals 3B.

**Common errors**
- Calling a non-square matrix "diagonal".
- Believing the zero matrix and the number 0 behave identically in products (see 2.5).

> **🧠 Mnemonic — nesting of square matrices**
> **"Identity ⊂ Scalar ⊂ Diagonal ⊂ Square" — "I Sit Down Slowly"**
> I — Identity
> S — Scalar
> D — Diagonal
> S — Square
> *Why it sticks:* each word is a special case of the next; read left to right as narrowing from the general square matrix down to I.

### 2.3 Transpose; symmetric and skew-symmetric matrices

**Definition.** The **transpose** Aᵀ of A = [aᵢⱼ] of order m × n is the n × m matrix with (Aᵀ)ⱼᵢ = aᵢⱼ. A square matrix is **symmetric** if Aᵀ = A and **skew-symmetric** if Aᵀ = −A.

**Key facts**
1. (Aᵀ)ᵀ = A; (A + B)ᵀ = Aᵀ + Bᵀ; (kA)ᵀ = kAᵀ; (AB)ᵀ = BᵀAᵀ (order reverses).
2. In a skew-symmetric matrix, aᵢᵢ = −aᵢᵢ, so every diagonal entry is 0.
3. For any square A, A + Aᵀ is symmetric and A − Aᵀ is skew-symmetric.
4. Every square matrix is uniquely P + Q with P = ½(A + Aᵀ) symmetric and Q = ½(A − Aᵀ) skew-symmetric.

**Rules.** Symmetric: aᵢⱼ = aⱼᵢ. Skew: aᵢⱼ = −aⱼᵢ.

**Worked example.** A = [1, 2; 4, 3]. Aᵀ = [1, 4; 2, 3].
P = ½(A + Aᵀ) = ½[2, 6; 6, 6] = [1, 3; 3, 3] (symmetric).
Q = ½(A − Aᵀ) = ½[0, −2; 2, 0] = [0, −1; 1, 0] (skew-symmetric).
Check: P + Q = [1, 2; 4, 3] = A.

**Common errors**
- Writing (AB)ᵀ = AᵀBᵀ; the order reverses.
- Giving a skew-symmetric matrix a nonzero diagonal.

> **🧠 Mnemonic — transpose of a product**
> **"Socks and Shoes"** — (AB)ᵀ = BᵀAᵀ
> Put on socks (A) then shoes (B); to undo, remove shoes first, then socks.
> *Why it sticks:* the same image works for (AB)⁻¹ = B⁻¹A⁻¹.

### 2.4 Addition, multiplication, scalar multiplication and simple properties

**Definition.** For same-order matrices, A + B = [aᵢⱼ + bᵢⱼ]. kA = [k·aᵢⱼ]. For A of order m × n and B of order n × p, the product AB is m × p with (AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ.

**Key facts**
1. Addition is commutative and associative; O is the additive identity; −A is the additive inverse.
2. Multiplication is associative: (AB)C = A(BC); distributive: A(B + C) = AB + AC.
3. AB exists only when columns of A = rows of B.
4. k(A + B) = kA + kB; (k + l)A = kA + lA.

**Rules.** Row-by-column rule: entry (i, j) of AB is the dot of row i of A with column j of B.

**Worked example.** A = [1, 2; 3, 4], B = [0, 1; 2, 3].
AB: (1,1) = 1×0 + 2×2 = 4; (1,2) = 1×1 + 2×3 = 7; (2,1) = 3×0 + 4×2 = 8; (2,2) = 3×1 + 4×3 = 15.
AB = [4, 7; 8, 15].

**Common errors**
- Adding matrices of different order.
- Multiplying entry by entry (that is not matrix multiplication).
- Mis-stating the order of the product.

> **🧠 Mnemonic — can I multiply?**
> **"Inner match, outer result"**
> (m × n)(n × p) → inner numbers (n, n) must match; outer numbers give the result m × p.
> *Why it sticks:* it is a visual sandwich: the inner pair meets, the outer pair survives.

### 2.5 Non-commutativity of multiplication; non-zero matrices with zero product (order 2)

**Definition.** Matrix multiplication is **non-commutative**: in general AB ≠ BA, even when both exist. Also, AB = O does not imply A = O or B = O.

**Key facts**
1. AB may exist while BA does not (e.g. 2×3 times 3×4).
2. Even for square matrices, AB ≠ BA usually.
3. Consequently (A + B)² = A² + AB + BA + B², not A² + 2AB + B², unless AB = BA.
4. The cancellation law fails: AB = AC does not give B = C.

**Rules.** Never rearrange factors; keep the order.

**Worked example.**
A = [1, 2; 3, 4], B = [0, 1; 2, 3]: AB = [4, 7; 8, 15] (from 2.4).
BA: (1,1) = 0×1 + 1×3 = 3; (1,2) = 0×2 + 1×4 = 4; (2,1) = 2×1 + 3×3 = 11; (2,2) = 2×2 + 3×4 = 16. BA = [3, 4; 11, 16] ≠ AB.
Zero product: P = [1, 0; 0, 0], Q = [0, 0; 0, 1]. PQ = [1×0+0×0, 1×0+0×1; 0, 0] = [0, 0; 0, 0] = O though P ≠ O and Q ≠ O.

**Common errors**
- Expanding (A + B)² as a real-number identity.
- Concluding "A = O or B = O" from AB = O.

> **🧠 Mnemonic — what fails for matrices**
> **"N-Z-C"** — "No Zero-product rule, No Cancellation, No Commuting"
> N — No commutativity (AB ≠ BA)
> Z — Zero product does not force a zero factor
> C — Cancellation law fails
> *Why it sticks:* three "no"s to hang on one hook before each matrix proof.

### 2.6 Invertible matrices and uniqueness of the inverse

**Definition.** A square matrix A of order n is **invertible** if there is a square matrix B of order n with AB = BA = I. B is the **inverse** A⁻¹.

**Key facts**
1. **Uniqueness proof.** Suppose B and C are both inverses of A. Then B = BI = B(AC) = (BA)C = IC = C. So the inverse is unique.
2. (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ; (A⁻¹)⁻¹ = A.
3. A is invertible if and only if |A| ≠ 0 (nonsingular).
4. Only square matrices have inverses.

**Rules.** By the elementary-operation route, [A | I] → [I | A⁻¹] (row operations only). In the determinant route see 2.10.

**Worked example.** Show A = [2, 1; 1, 1] has inverse B = [1, −1; −1, 2].
AB: (1,1) = 2×1 + 1×(−1) = 1; (1,2) = 2×(−1) + 1×2 = 0; (2,1) = 1×1 + 1×(−1) = 0; (2,2) = 1×(−1) + 1×2 = 1. AB = I. Similarly BA = I.

**Common errors**
- Writing the inverse of a non-square or singular matrix.
- Using (AB)⁻¹ = A⁻¹B⁻¹.

### 2.7 Determinant of a square matrix (up to 3 × 3)

**Definition.** The **determinant** |A| (or det A) is a scalar associated with a square matrix. For 2 × 2: |a b; c d| = ad − bc. For 3 × 3, expand along any row or column with alternating signs.

**Key facts**
1. |Aᵀ| = |A|; |AB| = |A||B|; |kA| = kⁿ|A| for order n.
2. Swapping two rows (or columns) changes the sign.
3. If two rows are identical or proportional, |A| = 0; a zero row gives |A| = 0.
4. Adding a multiple of one row to another leaves |A| unchanged.
5. Singular matrix: |A| = 0. Non-singular: |A| ≠ 0.

**Rules.** Expansion along row 1: |A| = a₁₁M₁₁ − a₁₂M₁₂ + a₁₃M₁₃, where Mᵢⱼ is the 2 × 2 minor.

**Worked example.** A = |1 2 3; 0 4 5; 1 0 6|.
Expand along row 1:
1×(4×6 − 5×0) − 2×(0×6 − 5×1) + 3×(0×0 − 4×1)
= 1×24 − 2×(−5) + 3×(−4)
= 24 + 10 − 12 = 22.

**Common errors**
- Wrong sign pattern in the expansion (+ − +).
- Writing |kA| = k|A| for 3 × 3; it is k³|A|.

> **🧠 Mnemonic — cofactor sign chessboard**
> **"+ − + / − + − / + − +"** — sign of (i, j) is (−1)^(i+j)
> Corners and centre are plus; edge-middles are minus.
> *Why it sticks:* it looks like the dark and light squares of a chessboard starting with a dark corner.

### 2.8 Minors and cofactors

**Definition.** The **minor** Mᵢⱼ of aᵢⱼ is the determinant left after deleting row i and column j. The **cofactor** is Aᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Key facts**
1. Determinant = sum of (entry × its cofactor) along any row or column.
2. Sum of (entry × cofactor of a different row) = 0.
3. A 3 × 3 matrix has nine minors and nine cofactors.

**Rules.** |A| = a₁₁A₁₁ + a₁₂A₁₂ + a₁₃A₁₃, while a₁₁A₂₁ + a₁₂A₂₂ + a₁₃A₂₃ = 0.

**Worked example.** For A of 2.7, take a₂₁ = 0. Delete row 2 and column 1 leaves |2 3; 0 6| = 12 − 0 = 12. Cofactor A₂₁ = (−1)^(2+1) × 12 = −12.

**Common errors**
- Forgetting the (−1)^(i+j) factor when passing from minor to cofactor.
- Deleting the wrong row or column.

### 2.9 Application of determinants: area of a triangle

**Definition.** The area of the triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) is the absolute value of ½ |x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1|.

**Key facts**
1. Area is non-negative, so take the modulus.
2. Three points are collinear if and only if this determinant is 0.
3. The same determinant, set to 0, gives the equation of the line through two points.

**Rules.** Δ = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.

**Worked example.** Vertices (1, 0), (6, 0), (4, 3).
Δ = ½ |1(0 − 3) + 6(3 − 0) + 4(0 − 0)| = ½ |−3 + 18 + 0| = ½ × 15 = 7.5 square units.
Check with base 5 and height 3: ½ × 5 × 3 = 7.5.

**Common errors**
- Omitting the ½.
- Leaving a negative area.
- Forgetting that a given area leads to two sign cases when solving for an unknown coordinate (±).

### 2.10 Adjoint and inverse of a matrix

**Definition.** The **adjoint** adj A is the transpose of the cofactor matrix. For nonsingular A, A⁻¹ = (1/|A|) adj A.

**Key facts**
1. A·(adj A) = (adj A)·A = |A| I.
2. |adj A| = |A|^(n−1) for order n (so |A|² for n = 3, |A| for n = 2).
3. For 2 × 2: A = [a b; c d], adj A = [d, −b; −c, a].
4. (AB)⁻¹ = B⁻¹A⁻¹; |A⁻¹| = 1/|A|.

**Rules.** Steps: compute |A|; if 0 stop (no inverse); compute all cofactors; transpose; divide by |A|.

**Worked example.** A = [2, 3; 1, 4]. |A| = 8 − 3 = 5. adj A = [4, −3; −1, 2]. A⁻¹ = (1/5)[4, −3; −1, 2].
Check: A·adj A = [2×4 + 3×(−1), 2×(−3) + 3×2; 1×4 + 4×(−1), 1×(−3) + 4×2] = [5, 0; 0, 5] = 5I.

**Common errors**
- Forgetting to transpose the cofactor matrix.
- Forgetting 1/|A|.
- In 2 × 2, forgetting to swap the diagonal and negate the off-diagonal entries.

> **🧠 Mnemonic — inverse of 2 × 2**
> **"Swap the main, negate the cross, divide by det"**
> Swap a and d; negate b and c; divide by ad − bc.
> *Why it sticks:* a three-step chant that you can say while writing.

### 2.11 Consistency, inconsistency and number of solutions of a system of linear equations (by examples)

**Definition.** A system AX = B is **consistent** if it has at least one solution and **inconsistent** if it has none.

**Key facts** (square system)
1. If |A| ≠ 0: unique solution X = A⁻¹B (consistent).
2. If |A| = 0 and (adj A)B ≠ O: no solution (inconsistent).
3. If |A| = 0 and (adj A)B = O: infinitely many solutions or none; with the textbook treatment, infinitely many (consistent).
4. Homogeneous AX = O always has the trivial solution; non-trivial solutions exist if and only if |A| = 0.

**Rules.** Compute |A| first; it decides the case.

**Worked example.** x + 2y = 3, 2x + 4y = 7.
|A| = |1 2; 2 4| = 4 − 4 = 0. adj A = [4, −2; −2, 1]. (adj A)B = [4×3 − 2×7; −2×3 + 1×7] = [−2; 1] ≠ O. So the system is inconsistent (parallel lines).
Change the second to 2x + 4y = 6: (adj A)B = [12 − 12; −6 + 6] = O, so infinitely many solutions (identical lines).

**Common errors**
- Declaring |A| = 0 always means no solution.
- Skipping the check of (adj A)B.

> ⚠️ Unverified — The printed text says "by examples"; the (adj A)B test is the NCERT method but TBSE may only expect elimination-based illustrations.

### 2.12 Solving a system in two or three variables (unique solution) using the inverse

**Definition.** Write the system as AX = B; if |A| ≠ 0, then X = A⁻¹B.

**Key facts**
1. Works for 2 or 3 variables with a unique solution.
2. Matrix method equals Cramer's rule in answer, differs in route.
3. Word problems (cost of items, mixtures, investments) translate to AX = B.

**Rules.** X = A⁻¹B = (1/|A|)(adj A)B. Multiply in this order, not B A⁻¹.

**Worked example.** Solve x + y + z = 6, 2y + z = 7, x − y + z = 2.
A = [1 1 1; 0 2 1; 1 −1 1], B = [6; 7; 2].
|A| = 1(2 + 1) − 1(0 − 1) + 1(0 − 2) = 3 + 1 − 2 = 2.
Cofactors: A₁₁ = 3, A₁₂ = 1, A₁₃ = −2; A₂₁ = −(1 + 1) = −2, A₂₂ = (1 − 1) = 0, A₂₃ = −(−1 − 1) = 2; A₃₁ = (1 − 2) = −1, A₃₂ = −(1 − 0) = −1, A₃₃ = 2.
adj A = transpose = [3, −2, −1; 1, 0, −1; −2, 2, 2].
(adj A)B = [3×6 − 2×7 − 1×2; 1×6 + 0 − 1×2; −2×6 + 2×7 + 2×2] = [18 − 14 − 2; 6 − 2; −12 + 14 + 4] = [2; 4; 6].
X = ½[2; 4; 6] = [1; 2; 3]. So x = 1, y = 2, z = 3. Check eq. 1: 1 + 2 + 3 = 6. Eq. 3: 1 − 2 + 3 = 2.

**Common errors**
- Computing A⁻¹ before checking |A| ≠ 0.
- Multiplying B·A⁻¹.

---

## Unit III — Calculus (35 marks, 80 periods)

### Chapter 3A — Continuity and Differentiability (20 periods)

### 3.1 Continuity and differentiability

**Definition.** f is **continuous at x = c** if lim(x→c) f(x) exists and equals f(c), i.e. LHL = RHL = f(c). f is **differentiable at c** if f′(c) = lim(h→0) [f(c+h) − f(c)]/h exists (left and right derivatives equal).

**Key facts**
1. Differentiable implies continuous; the converse is false (|x| at 0).
2. Sum, difference, product, quotient (denominator non-zero) and composition of continuous functions are continuous.
3. Polynomials, sin, cos, exponentials are continuous everywhere; rational functions are continuous except where the denominator is 0; tan x is discontinuous at odd multiples of π/2.
4. Greatest integer function [x] is discontinuous at every integer.
5. Standard derivatives: d/dx(xⁿ) = nxⁿ⁻¹, (sin x)′ = cos x, (cos x)′ = −sin x, (tan x)′ = sec²x, (cot x)′ = −cosec²x, (sec x)′ = sec x tan x, (cosec x)′ = −cosec x cot x.
6. Product rule (uv)′ = u′v + uv′; quotient rule (u/v)′ = (u′v − uv′)/v².

**Rules.** To test continuity at c, compute LHL, RHL and f(c). To find an unknown constant k, equate them.

**Worked example.** f(x) = kx + 1 for x ≤ 5, 3x − 5 for x > 5. Continuous at 5.
LHL = 5k + 1; RHL = 3×5 − 5 = 10; f(5) = 5k + 1.
Equate: 5k + 1 = 10, so k = 9/5.

**Common errors**
- Checking only the value f(c), not both limits.
- Claiming |x| is differentiable at 0: left slope −1, right slope +1.

> **🧠 Mnemonic — three conditions for continuity**
> **"L-R-V"** — Left limit, Right limit, Value
> L — Left-hand limit exists
> R — Right-hand limit equals it
> V — Value f(c) equals both
> *Why it sticks:* all three must meet at one point, like a bridge whose two ends and middle line up.

### 3.2 Chain rule

**Definition.** If y = f(u) and u = g(x), then **dy/dx = (dy/du)(du/dx)**. For three layers, dy/dx = (dy/du)(du/dv)(dv/dx).

**Key facts**
1. Differentiate outer function first, leaving the inner intact, then multiply by the derivative of the inner.
2. d/dx[f(g(x))] = f′(g(x))·g′(x).
3. d/dx[sin(ax + b)] = a cos(ax + b); d/dx[(ax + b)ⁿ] = na(ax + b)ⁿ⁻¹.

**Rules.** Identify layers from outside in; peel one layer per multiplication.

**Worked example.** y = sin(x²). Outer sin u, inner u = x². dy/dx = cos(x²) × 2x = 2x cos(x²).
y = (3x + 1)⁵: dy/dx = 5(3x + 1)⁴ × 3 = 15(3x + 1)⁴.

**Common errors**
- Omitting the inner derivative.
- Differentiating the inner function inside the outer (sin(x²) → cos(2x)).

> **🧠 Mnemonic — chain rule order**
> **"Outer-in, inner-out"** — differentiate outer (keep inner), then multiply by the inner's derivative
> *Why it sticks:* like peeling an onion from the outside, one layer at a time.

### 3.3 Derivatives of inverse trigonometric functions (sin⁻¹x, cos⁻¹x, tan⁻¹x)

**Definition.** Using implicit differentiation on the inverse relations.

**Key facts**
1. d/dx(sin⁻¹ x) = 1/√(1 − x²), for |x| < 1.
2. d/dx(cos⁻¹ x) = −1/√(1 − x²), for |x| < 1.
3. d/dx(tan⁻¹ x) = 1/(1 + x²), for all real x.
4. (Companions) cot⁻¹: −1/(1 + x²); sec⁻¹: 1/(|x|√(x² − 1)); cosec⁻¹: −1/(|x|√(x² − 1)).
5. Each "co" function has the negative of its partner.

**Rules.** Derivation: y = sin⁻¹ x gives sin y = x; cos y · dy/dx = 1; dy/dx = 1/cos y = 1/√(1 − sin²y) = 1/√(1 − x²) (cos y ≥ 0 on the principal branch).

**Worked example.** y = tan⁻¹(2x). Chain rule: dy/dx = 1/(1 + (2x)²) × 2 = 2/(1 + 4x²).
Simplification trick: y = tan⁻¹[(√(1+x²) − 1)/x]. Put x = tan θ: (sec θ − 1)/tan θ = tan(θ/2), so y = θ/2 = ½ tan⁻¹ x, dy/dx = 1/(2(1 + x²)).

**Common errors**
- Dropping the negative sign for cos⁻¹.
- Writing 1/√(1 + x²) for sin⁻¹.

> **🧠 Mnemonic — inverse trig derivatives**
> **"Sine-Root, Tan-Plus, Co-Negative"**
> sin⁻¹ → 1/√(1 − x²) (root in the denominator)
> tan⁻¹ → 1/(1 + x²) (plus, no root)
> cos⁻¹ → the negative of sin⁻¹'s
> *Why it sticks:* sin and cos share the root, tan stands alone with a plus; "co" always flips the sign.

### 3.4 Derivatives of implicit functions

**Definition.** An **implicit function** is given by a relation F(x, y) = 0 in which y is not isolated. Differentiate both sides with respect to x, treating y as a function of x.

**Key facts**
1. d/dx(yⁿ) = n yⁿ⁻¹ dy/dx; d/dx(xy) = y + x dy/dx.
2. Collect all dy/dx terms on one side and solve.
3. Result usually contains both x and y.

**Rules.** Differentiate term by term; apply chain rule to every y.

**Worked example.** x² + y² = 25. 2x + 2y dy/dx = 0, so dy/dx = −x/y. At (3, 4): slope = −3/4.
x³ + y³ = 3xy: 3x² + 3y² y′ = 3y + 3x y′. y′(3y² − 3x) = 3y − 3x², so y′ = (y − x²)/(y² − x).

**Common errors**
- Forgetting dy/dx after differentiating a y-term.
- Differentiating xy as 1 × 1.

### 3.5 Exponential and logarithmic functions and their derivatives

**Definition.** eˣ is the function equal to its own derivative; ln x is its inverse (x > 0).

**Key facts**
1. d/dx(eˣ) = eˣ; d/dx(aˣ) = aˣ ln a; d/dx(ln x) = 1/x; d/dx(logₐ x) = 1/(x ln a).
2. ln(ab) = ln a + ln b; ln(a/b) = ln a − ln b; ln aᵇ = b ln a; e^(ln x) = x.
3. Chain: d/dx(e^(f(x))) = f′(x) e^(f(x)); d/dx(ln f(x)) = f′(x)/f(x).
4. Change of base: logₐ x = ln x / ln a.

**Rules.** For aˣ, write as e^(x ln a) if in doubt.

**Worked example.** y = e^(x²) ln x. Product rule: y′ = 2x e^(x²) ln x + e^(x²)/x = e^(x²)(2x ln x + 1/x).
y = 5^(3x): y′ = 5^(3x) × ln 5 × 3 = 3 ln 5 · 5^(3x).

**Common errors**
- Differentiating aˣ as x aˣ⁻¹ (power rule misapplied).
- Forgetting ln a in d/dx(aˣ).

### 3.6 Logarithmic differentiation

**Definition.** Take ln on both sides before differentiating; used when the variable appears in both base and exponent (f(x))^g(x), or for long products/quotients.

**Key facts**
1. Steps: y = ... ; ln y = ... ; differentiate: (1/y) y′ = ...; multiply by y.
2. d/dx(xˣ) = xˣ(1 + ln x).
3. Needs y > 0 (otherwise use |y|).

**Rules.** y = uᵛ gives y′ = uᵛ[v′ ln u + v u′/u].

**Worked example.** y = xˣ. ln y = x ln x. (1/y) y′ = ln x + x(1/x) = ln x + 1. y′ = xˣ(1 + ln x).
y = (sin x)^x: ln y = x ln sin x; y′/y = ln sin x + x cot x; y′ = (sin x)^x (ln sin x + x cot x).

**Common errors**
- Treating xˣ as xⁿ rule giving x·x^(x−1).
- Forgetting to multiply back by y.

> **🧠 Mnemonic — logarithmic differentiation**
> **"T-D-M: Take log, Differentiate, Multiply back by y"**
> T — Take ln both sides
> D — Differentiate implicitly
> M — Multiply by y to isolate y′
> *Why it sticks:* three verbs in the order of the working.

### 3.7 Derivatives of functions in parametric form

**Definition.** If x = f(t) and y = g(t), then **dy/dx = (dy/dt)/(dx/dt)**, provided dx/dt ≠ 0.

**Key facts**
1. Second derivative: d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).
2. Standard curves: circle x = a cos t, y = a sin t; parabola x = at², y = 2at; ellipse x = a cos t, y = b sin t.
3. Eliminate t only when simple.

**Rules.** Differentiate each coordinate separately with respect to the parameter, then divide.

**Worked example.** x = a cos θ, y = a sin θ. dx/dθ = −a sin θ, dy/dθ = a cos θ. dy/dx = a cos θ/(−a sin θ) = −cot θ.
x = at², y = 2at: dy/dx = 2a/(2at) = 1/t.

**Common errors**
- Dividing dx/dt by dy/dt (inverted).
- Treating d²y/dx² as (d²y/dt²)/(d²x/dt²).

### 3.8 Second-order derivatives

**Definition.** The **second derivative** f″(x) = d²y/dx² = d/dx(dy/dx).

**Key facts**
1. Notation: f″(x), y₂, y″, d²y/dx².
2. Second derivative measures the rate of change of the slope; f″ > 0 means concave up.
3. Used in the second derivative test and in verifying differential equations.

**Rules.** Differentiate twice; apply product or chain rule at each stage.

**Worked example.** y = x² eˣ. y′ = 2x e^x + x² e^x = e^x(x² + 2x). y″ = e^x(x² + 2x) + e^x(2x + 2) = e^x(x² + 4x + 2).
Verify: y = A cos(log x) + B sin(log x) gives x²y″ + xy′ + y = 0 (standard proof by differentiating twice; each step uses the chain rule on log x).

**Common errors**
- Squaring the first derivative instead of differentiating it again.
- Dropping the product rule in the second pass.

### Chapter 3B — Applications of Derivatives (10 periods)

### 3.9 Rate of change of quantities

**Definition.** dy/dx is the **rate of change** of y with respect to x. If quantities depend on time t, related rates use dy/dt = (dy/dx)(dx/dt).

**Key facts**
1. Area of circle A = πr², dA/dt = 2πr dr/dt. Volume of sphere V = 4πr³/3, dV/dt = 4πr² dr/dt.
2. Surface area of sphere 4πr²; cube volume a³, surface 6a².
3. An increase corresponds to a positive rate, a decrease to a negative rate.

**Rules.** Write the relation, differentiate with respect to t, substitute the instantaneous values.

**Worked example.** A spherical balloon's radius grows at 2 cm/s. Find the rate of change of volume when r = 5 cm.
V = 4πr³/3, dV/dt = 4πr² dr/dt = 4π × 25 × 2 = 200π cm³/s ≈ 628.3 cm³/s (π ≈ 3.1416).

**Common errors**
- Substituting values before differentiating.
- Missing the dr/dt factor.

### 3.10 Increasing and decreasing functions

**Definition.** f is **increasing** on an interval if x₁ < x₂ implies f(x₁) ≤ f(x₂) (strictly if <); **decreasing** if x₁ < x₂ implies f(x₁) ≥ f(x₂).

**Key facts**
1. If f′(x) > 0 on (a, b), f is strictly increasing there; if f′(x) < 0, strictly decreasing.
2. Critical points (f′ = 0 or undefined) split the domain into intervals.
3. Test the sign of f′ on each interval.

**Rules.** Solve f′(x) = 0; sign chart; state the intervals.

**Worked example.** f(x) = x³ − 3x. f′(x) = 3x² − 3 = 3(x − 1)(x + 1). f′ > 0 for x < −1 and x > 1; f′ < 0 for −1 < x < 1. Increasing on (−∞, −1) and (1, ∞); decreasing on (−1, 1).

**Common errors**
- Mixing the sign of f′ with the sign of f.
- Stating the answer as a union that spans a critical point.

> **🧠 Mnemonic — slope sign**
> **"Positive Prosper, Negative Nosedive"**
> f′ > 0 — graph climbs (increasing)
> f′ < 0 — graph falls (decreasing)
> *Why it sticks:* matches the up and down of a mountain path.

### 3.11 Maxima and minima: first derivative test and second derivative test

**Definition.** A **local maximum** at c: f(c) ≥ f(x) near c; **local minimum**: f(c) ≤ f(x) near c. A **critical point** has f′(c) = 0 or f′ does not exist.

**Key facts**
1. **First derivative test (geometrically motivated):** if f′ changes + to − at c, local max; − to +, local min; no change, a point of inflexion.
2. **Second derivative test:** if f′(c) = 0 and f″(c) < 0, local max; f″(c) > 0, local min; f″(c) = 0, the test fails (use first derivative test).
3. Absolute extrema on [a, b]: compare f at critical points and at endpoints.
4. A local maximum is not necessarily larger than every value on the domain.

**Rules.** Find f′; solve f′ = 0; classify using f″ or sign change; compute the value.

**Worked example.** f(x) = x³ − 6x² + 9x + 15 on [0, 5].
f′ = 3x² − 12x + 9 = 3(x − 1)(x − 3), so critical x = 1, 3. f″ = 6x − 12.
f″(1) = −6 < 0: local max, f(1) = 1 − 6 + 9 + 15 = 19.
f″(3) = 6 > 0: local min, f(3) = 27 − 54 + 27 + 15 = 15.
Endpoints: f(0) = 15, f(5) = 125 − 150 + 45 + 15 = 35. Absolute max 35 at x = 5; absolute min 15 at x = 0 and x = 3.

**Common errors**
- Concluding an extremum from f′ = 0 alone (x³ at 0).
- Trusting f″ = 0 as "no extremum".
- Ignoring endpoints for absolute extrema.

> **🧠 Mnemonic — second derivative test**
> **"Smiley is min, Frowny is max"**
> f″ > 0 — curve cups up like a smile — minimum
> f″ < 0 — curve cups down like a frown — maximum
> *Why it sticks:* a face drawn at the turning point.

### 3.12 Simple problems illustrating basic principles and real-life situations

**Definition.** Optimisation word problems: form a function of one variable from the situation, then find its maximum or minimum.

**Key facts**
1. Typical: maximise area for given perimeter, minimise surface area for given volume, maximise profit, shortest distance.
2. Use constraint to eliminate extra variables.
3. State domain restrictions and check by the second derivative.

**Rules.** Steps: (i) define variables, (ii) write the quantity to optimise, (iii) eliminate to one variable, (iv) differentiate and solve, (v) verify, (vi) answer with units.

**Worked example.** A rectangle has perimeter 40 m. Maximise area. Let sides x and 20 − x. A = x(20 − x) = 20x − x². A′ = 20 − 2x = 0, so x = 10. A″ = −2 < 0, a maximum. A = 10 × 10 = 100 m²; the rectangle is a square.
Second: closed cylinder of volume V with least surface area has h = 2r (standard result): S = 2πr² + 2V/r, S′ = 4πr − 2V/r² = 0 gives V = 2πr³, and V = πr²h gives h = 2r.

**Common errors**
- Forgetting the constraint.
- Not checking that the critical value is a max or min.
- Missing units.

---

### Chapter 3C — Integrals (20 periods)

### 3.13 Integration as the inverse of differentiation

**Definition.** If d/dx F(x) = f(x), then **∫ f(x) dx = F(x) + C**, the **indefinite integral**; C is the constant of integration.

**Key facts**
1. ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1); ∫(1/x) dx = ln|x| + C.
2. ∫eˣ dx = eˣ + C; ∫aˣ dx = aˣ/ln a + C.
3. ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C.
4. ∫sec²x dx = tan x + C; ∫cosec²x dx = −cot x + C; ∫sec x tan x dx = sec x + C; ∫cosec x cot x dx = −cosec x + C.
5. ∫dx/√(1 − x²) = sin⁻¹ x + C; ∫dx/(1 + x²) = tan⁻¹ x + C; ∫dx/(x√(x² − 1)) = sec⁻¹ x + C.
6. Linearity: ∫[af + bg] dx = a∫f dx + b∫g dx.
7. Also: ∫tan x dx = ln|sec x| + C; ∫cot x dx = ln|sin x| + C; ∫sec x dx = ln|sec x + tan x| + C; ∫cosec x dx = ln|cosec x − cot x| + C.

**Rules.** Check any integral by differentiating the answer.

**Worked example.** ∫(3x² + 2 cos x − 1/x) dx = x³ + 2 sin x − ln|x| + C. Check: derivative = 3x² + 2 cos x − 1/x. ✓

**Common errors**
- Omitting + C.
- Writing ∫(1/x) dx = x⁰/0 (the power rule excludes n = −1).
- Applying ∫uv = ∫u ∫v (no such rule).

> **🧠 Mnemonic — standard trig integrals via signs**
> **"Co-sine's integral is positive, Sine's is negative"**
> ∫cos x = + sin x; ∫sin x = − cos x
> *Why it sticks:* differentiating gives the reverse pair (sin → cos, cos → −sin); integration undoes it.

### 3.14 Integration by substitution

**Definition.** Replace a function by a new variable t so that the integral becomes standard: ∫f(g(x)) g′(x) dx = ∫f(t) dt, t = g(x).

**Key facts**
1. Works when the integrand contains a function and its derivative.
2. ∫f′(x)/f(x) dx = ln|f(x)| + C.
3. ∫[f(x)]ⁿ f′(x) dx = [f(x)]ⁿ⁺¹/(n+1) + C.
4. Trigonometric substitutions: x = a sin θ for √(a² − x²); x = a tan θ for a² + x²; x = a sec θ for √(x² − a²).
5. For definite integrals, change the limits with the variable.

**Rules.** Pick t, compute dt, rewrite entirely in t, integrate, substitute back.

**Worked example.** ∫ 2x cos(x²) dx. Let t = x², dt = 2x dx. Integral = ∫cos t dt = sin t + C = sin(x²) + C.
∫ tan x dx = ∫ sin x/cos x dx; t = cos x, dt = −sin x dx; = −∫dt/t = −ln|cos x| + C = ln|sec x| + C.

**Common errors**
- Leaving dx in the integrand after substitution.
- Forgetting to return to x.

### 3.15 Integration by partial fractions

**Definition.** Split a proper rational function P(x)/Q(x) into simpler fractions, based on the factors of Q.

**Key facts**
1. Linear factor (x − a): A/(x − a). Repeated (x − a)²: A/(x − a) + B/(x − a)².
2. Irreducible quadratic (x² + bx + c): (Ax + B)/(x² + bx + c).
3. If degree P ≥ degree Q, divide first.
4. Find constants by comparing coefficients or the cover-up (substitution) method.

**Rules.** Write the form, clear denominators, solve for constants, integrate each term.

**Worked example.** ∫ (x + 3)/((x − 1)(x + 2)) dx. Write A/(x − 1) + B/(x + 2).
x + 3 = A(x + 2) + B(x − 1). x = 1: 4 = 3A, A = 4/3. x = −2: 1 = −3B, B = −1/3.
Integral = (4/3) ln|x − 1| − (1/3) ln|x + 2| + C.

**Common errors**
- Not dividing when the fraction is improper.
- Using a single A/(x − a)² term for a repeated factor, omitting A/(x − a).

> **🧠 Mnemonic — partial fraction forms**
> **"Linear: One over; Repeat: One each power; Quadratic: Ax plus B"**
> (x − a) → A/(x − a)
> (x − a)² → A/(x − a) + B/(x − a)²
> (x² + bx + c) → (Ax + B)/(x² + bx + c)
> *Why it sticks:* the numerator is always one degree lower than its denominator.

### 3.16 Integration by parts

**Definition.** For two functions u and v: **∫u v dx = u ∫v dx − ∫[u′ ∫v dx] dx**.

**Key facts**
1. Choose u by ILATE: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential; the earlier letter is u.
2. ∫eˣ[f(x) + f′(x)] dx = eˣ f(x) + C.
3. ∫ln x dx = x ln x − x + C (take 1 as the second function).
4. Repeat parts when the algebraic factor has degree 2 or more.

**Rules.** Choose u by ILATE, integrate v, assemble.

**Worked example.** ∫x eˣ dx: u = x, v = eˣ. = x eˣ − ∫eˣ dx = x eˣ − eˣ + C = eˣ(x − 1) + C.
Second: ∫ln x dx: u = ln x, v = 1: = x ln x − ∫(1/x) x dx = x ln x − x + C.

**Common errors**
- Wrong choice of u that makes the integral harder.
- Sign slip in the subtracted integral.

> **🧠 Mnemonic — choosing u in parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the word "ILATE" reads like "I ate"; whichever comes first on the plate is u.

### 3.17 The standard integral types listed in the syllabus

**Definition.** The syllabus lists nine standard types, treated by completing the square and reducing to the forms below.

> ⚠️ Unverified — The exact nine forms are not reproduced in the course text read; the NCERT standard list is given.

**Key facts**
1. ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)| + C.
2. ∫dx/(a² − x²) = (1/2a) ln|(a + x)/(a − x)| + C.
3. ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C.
4. ∫dx/√(x² − a²) = ln|x + √(x² − a²)| + C.
5. ∫dx/√(a² − x²) = sin⁻¹(x/a) + C.
6. ∫dx/√(x² + a²) = ln|x + √(x² + a²)| + C.
7. ∫√(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C.
8. ∫√(x² − a²) dx = (x/2)√(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.
9. ∫√(x² + a²) dx = (x/2)√(x² + a²) + (a²/2) ln|x + √(x² + a²)| + C.
10. Extensions: ∫dx/(ax² + bx + c), ∫dx/√(ax² + bx + c), ∫(px + q)dx/(ax² + bx + c), ∫(px + q)dx/√(ax² + bx + c) by completing the square.

**Rules.** Complete the square: ax² + bx + c = a[(x + b/2a)² + (c/a − b²/4a²)], then match a form above.

**Worked example.** ∫dx/(x² + 4x + 13). x² + 4x + 13 = (x + 2)² + 9. Integral = (1/3) tan⁻¹((x + 2)/3) + C.
∫dx/√(5 − 4x − x²): 5 − 4x − x² = 9 − (x + 2)². = sin⁻¹((x + 2)/3) + C.

**Common errors**
- Missing the 1/a factor in the tan⁻¹ form.
- Mixing the sign inside the log in forms 1 and 2.

> **🧠 Mnemonic — which form?**
> **"Minus root = log; Plus root = log; a² − x² root = arcsine"**
> Under √ with x² ± a² → log form; with a² − x² → sin⁻¹; no root with plus → tan⁻¹.
> *Why it sticks:* only the circle-shaped a² − x² gives an angle (sin⁻¹).

### 3.18 Fundamental Theorem of Calculus (without proof)

**Definition.** (i) If F(x) = ∫ₐˣ f(t) dt for continuous f, then F′(x) = f(x). (ii) If ∫f dx = G, then **∫ₐᵇ f(x) dx = G(b) − G(a)**.

**Key facts**
1. Definite integral is the limit of Riemann sums; it equals the signed area under the curve.
2. No constant C is needed in the definite integral.
3. The theorem is given without proof in the syllabus.

**Rules.** Find an antiderivative G, evaluate at the upper and lower limits, subtract.

**Worked example.** ∫₁³ (2x + 1) dx = [x² + x]₁³ = (9 + 3) − (1 + 1) = 12 − 2 = 10.

**Common errors**
- Subtracting in the wrong order.
- Forgetting to change limits after substitution.

### 3.19 Basic properties of definite integrals and their evaluation

**Definition.** Properties used to simplify definite integrals.

**Key facts**
1. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(t) dt; ∫ₐᵇ = −∫ᵦᵃ.
2. ∫ₐᵇ f = ∫ₐᶜ f + ∫꜀ᵇ f for a < c < b.
3. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx.
4. ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.
5. ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f is even, and 0 if f is odd.
6. ∫₀²ᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f(2a − x) = f(x), and 0 if f(2a − x) = −f(x).

**Rules.** Use property 3/4 when the integrand is symmetric in x and a − x; use the odd/even test for limits −a to a.

**Worked example.** I = ∫₀^(π/2) sin x/(sin x + cos x) dx. By property 4, I = ∫₀^(π/2) cos x/(cos x + sin x) dx. Adding: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4.
∫₋₁¹ x³ dx = 0 because x³ is odd.

**Common errors**
- Applying the even/odd shortcut to limits that are not symmetric.
- Forgetting the factor 2 for even functions.

> **🧠 Mnemonic — symmetric limits**
> **"Even doubles, Odd vanishes"**
> ∫₋ₐᵃ f = 2∫₀ᵃ f for even f; = 0 for odd f
> *Why it sticks:* even means mirror (two equal halves), odd means the halves cancel.

### Chapter 3D — Applications of Integrals (15 periods)

### 3.20 Area under simple curves: lines, circles, parabolas, ellipses (standard form only)

**Definition.** The area bounded by y = f(x), the x-axis and x = a, x = b (f ≥ 0) is **A = ∫ₐᵇ y dx**; about the y-axis, A = ∫꜀ᵈ x dy.

**Key facts**
1. Area between two curves y = f(x) and y = g(x) with f ≥ g: ∫ₐᵇ [f(x) − g(x)] dx.
2. Area of the circle x² + y² = a²: πa². Area of the ellipse x²/a² + y²/b² = 1: πab.
3. Area under the upper half of the parabola y² = 4ax from x = 0 to a: ∫₀ᵃ 2√a √x dx = 2√a × (2/3)a^(3/2) = (4/3)a².
4. Area of the region bounded by y² = 4ax and its latus rectum x = a: 2 × (4/3)a² = (8/3)a².
5. Areas below the x-axis are taken as positive (use the modulus).

**Rules.** Sketch, find intersections, choose strips (vertical or horizontal), integrate.

**Worked example.** Area of the circle x² + y² = 16 by integration: A = 4∫₀⁴ √(16 − x²) dx = 4[(x/2)√(16 − x²) + 8 sin⁻¹(x/4)]₀⁴ = 4[0 + 8 × π/2 − 0] = 16π. ✓ (π × 4² = 16π)
Area between y = x and y = x² from 0 to 1: ∫₀¹ (x − x²) dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6.

**Common errors**
- Subtracting the lower curve from the upper in the wrong order, giving negative area.
- Not splitting the integral where the curves cross or the sign changes.
- Using only one quadrant and forgetting the multiplier 4 for symmetric figures.

> **🧠 Mnemonic — setting up the area**
> **"Top minus Bottom, Right minus Left"**
> Vertical strips: ∫(top − bottom) dx; horizontal strips: ∫(right − left) dy
> *Why it sticks:* you always subtract the smaller position from the larger one.

### Chapter 3E — Differential Equations (15 periods)

### 3.21 Definition, order and degree

**Definition.** A **differential equation** contains derivatives of an unknown function. Its **order** is the order of the highest derivative; its **degree** is the power of the highest-order derivative once the equation is a polynomial in derivatives (undefined if not polynomial).

**Key facts**
1. dy/dx + y = 0: order 1, degree 1.
2. (d²y/dx²)³ + (dy/dx)² = 0: order 2, degree 3.
3. d²y/dx² + sin(dy/dx) = 0: order 2, degree not defined.
4. Order and degree are positive integers.

**Rules.** Remove radicals and fractions of derivatives first, then read off the power of the highest derivative.

**Worked example.** y′ = √(1 + y″)? Square: (y′)² = 1 + y″. Highest order is 2 (y″), power 1. Order 2, degree 1.

**Common errors**
- Reading degree from the first derivative's power instead of the highest-order derivative's.
- Assigning degree to non-polynomial equations.

### 3.22 General and particular solutions

**Definition.** The **general solution** contains arbitrary constants (as many as the order). A **particular solution** has the constants fixed by initial or boundary conditions.

**Key facts**
1. A first-order equation has one constant; a second-order has two.
2. Geometrically, the general solution is a family of curves; a particular solution is one member.
3. To verify a solution, differentiate and substitute.

**Rules.** Solve generally, then use the given condition to find C.

**Worked example.** dy/dx = 2x. General solution y = x² + C. Given y(1) = 3: 3 = 1 + C, C = 2, so y = x² + 2.

**Common errors**
- Including an arbitrary constant in a particular solution.
- Using more or fewer constants than the order.

### 3.23 Solution by separation of variables

**Definition.** If dy/dx = f(x) g(y), then dy/g(y) = f(x) dx, and each side is integrated separately.

**Key facts**
1. Applicable when the variables can be isolated on opposite sides.
2. Typical: growth/decay dy/dx = ky gives y = Ce^(kx).
3. Keep one arbitrary constant.

**Rules.** Rearrange, integrate both sides, add C once, simplify, apply conditions.

**Worked example.** dy/dx = xy, y(0) = 2. dy/y = x dx, ln|y| = x²/2 + C. y = A e^(x²/2). Using y(0) = 2: A = 2. y = 2e^(x²/2).

**Common errors**
- Dividing by y without noting y = 0 may be a solution.
- Adding a constant to both sides.

### 3.24 Homogeneous differential equations of the first order and first degree

**Definition.** dy/dx = F(x, y) is **homogeneous** if F(λx, λy) = F(x, y), i.e. a function of y/x.

**Key facts**
1. Substitute y = vx, so dy/dx = v + x dv/dx.
2. The equation becomes separable in v and x.
3. Finally replace v by y/x.

**Rules.** Check homogeneity of degree zero, substitute, separate, integrate, revert.

**Worked example.** dy/dx = (x + y)/x = 1 + y/x. Put y = vx: v + x dv/dx = 1 + v, so x dv/dx = 1, dv = dx/x, v = ln|x| + C. y = x(ln|x| + C).

**Common errors**
- Failing to test homogeneity.
- Forgetting the v term in dy/dx = v + x dv/dx.

> **🧠 Mnemonic — homogeneous equation**
> **"VX substitution: y = vx, dy = v + x·dv"**
> y = vx
> dy/dx = v + x dv/dx
> separate v and x, integrate, put v = y/x
> *Why it sticks:* "VX" is the only substitution you need here.

### 3.25 Linear differential equations (two standard types)

**Definition.** Type 1: **dy/dx + Py = Q** (P, Q functions of x). Type 2: **dx/dy + P′x = Q′** (P′, Q′ functions of y).

**Key facts**
1. **Integrating factor** I.F. = e^(∫P dx) (type 1), e^(∫P′ dy) (type 2).
2. Solution: y × I.F. = ∫ Q × I.F. dx + C (type 1); x × I.F. = ∫ Q′ × I.F. dy + C (type 2).
3. e^(ln f) = f is used to simplify I.F.

**Rules.** Put in standard form first (coefficient of dy/dx equal to 1).

**Worked example.** dy/dx + 2y = e^(−x). P = 2, I.F. = e^(2x). y e^(2x) = ∫ e^(−x) e^(2x) dx = ∫ eˣ dx = eˣ + C. y = e^(−x) + C e^(−2x).
Check: y′ + 2y = −e^(−x) − 2Ce^(−2x) + 2e^(−x) + 2Ce^(−2x) = e^(−x) ✓.

**Common errors**
- Not dividing through so the coefficient of dy/dx is 1.
- Using e^(∫Q dx) as the I.F.
- Forgetting C.

> **🧠 Mnemonic — linear DE solution**
> **"IF then Y·IF = ∫Q·IF + C"**
> I — Integrating factor e^(∫P dx)
> F — Form the product y × IF
> = ∫(Q × IF) dx + C
> *Why it sticks:* the integrating factor is the key that turns the left side into one derivative d(y·IF)/dx.

---

## Unit IV — Vectors and Three-Dimensional Geometry (14 marks, 30 periods)

### Chapter 4A — Vectors (15 periods)

### 4.1 Vectors and scalars; magnitude and direction

**Definition.** A **scalar** has magnitude only (mass, speed, temperature). A **vector** has magnitude and direction (displacement, velocity, force). A vector from A to B is written AB (with an arrow) or **a**; its **magnitude** is |a|.

**Key facts**
1. For a = x î + y ĵ + z k̂, |a| = √(x² + y² + z²).
2. Unit vector in the direction of a: â = a/|a|, with |â| = 1.
3. Vector AB = (position vector of B) − (position vector of A).
4. A vector has no fixed location; only magnitude and direction.

**Rules.** Magnitude is always non-negative; direction comes from the unit vector.

**Worked example.** a = 2î − 3ĵ + 6k̂. |a| = √(4 + 9 + 36) = √49 = 7. â = (2î − 3ĵ + 6k̂)/7.
A(1, 2, 3), B(4, 6, 15): AB = 3î + 4ĵ + 12k̂, |AB| = √(9 + 16 + 144) = √169 = 13.

**Common errors**
- Subtracting in the wrong order (A − B instead of B − A).
- Dividing by |a|² for the unit vector.

### 4.2 Direction cosines and direction ratios

**Definition.** If a vector (or line) makes angles α, β, γ with the positive x, y, z axes, then **l = cos α, m = cos β, n = cos γ** are its **direction cosines**. Any numbers a, b, c proportional to l, m, n are **direction ratios**.

**Key facts**
1. l² + m² + n² = 1.
2. For a = x î + y ĵ + z k̂, DCs are x/|a|, y/|a|, z/|a|; so DRs are x, y, z.
3. From DRs a, b, c: l = a/√(a²+b²+c²), and similarly m, n.
4. A line has two sets of DCs: (l, m, n) and (−l, −m, −n); DRs are unique only up to a non-zero multiple.
5. x-axis has DCs (1, 0, 0); y-axis (0, 1, 0); z-axis (0, 0, 1).

**Rules.** Divide DRs by √(a² + b² + c²) to get DCs.

**Worked example.** DRs 2, −1, −2. √(4 + 1 + 4) = 3. DCs = (2/3, −1/3, −2/3). Check: 4/9 + 1/9 + 4/9 = 1 ✓.

**Common errors**
- Treating DRs as DCs without normalising.
- Forgetting that l² + m² + n² = 1 fails for DRs.

> **🧠 Mnemonic — DC vs DR**
> **"DCs are Cosines on a Circle (sum of squares = 1); DRs are Random multiples"**
> l² + m² + n² = 1 holds only for direction cosines
> *Why it sticks:* cosines are tied to the unit sphere; ratios can be scaled freely.

### 4.3 Types of vectors: equal, unit, zero, parallel, collinear

**Definition.** **Equal** vectors have the same magnitude and direction. **Unit**: magnitude 1. **Zero** vector 0: magnitude 0 (no definite direction). **Parallel** (collinear) vectors: a = λb for a scalar λ. **Co-initial**: same starting point. **Negative** of a: −a, same magnitude, opposite direction.

**Key facts**
1. Collinear vectors lie along the same or parallel lines; same as parallel.
2. Two vectors are parallel if their components are proportional.
3. Coplanar vectors lie in one plane.
4. Three points A, B, C are collinear if AB = λ·BC (parallel and share B).

**Rules.** To test parallelism, compare ratios x₁/x₂ = y₁/y₂ = z₁/z₂.

**Worked example.** a = 2î + 4ĵ − 6k̂, b = î + 2ĵ − 3k̂. Ratios 2/1 = 4/2 = −6/−3 = 2, so a = 2b, parallel.

**Common errors**
- Calling vectors equal because magnitudes match.
- Giving the zero vector a direction.

### 4.4 Position vector, components, negative of a vector, addition, multiplication by a scalar

**Definition.** The **position vector** of P(x, y, z) is OP = x î + y ĵ + z k̂ with respect to origin O. **Components** are the coefficients x, y, z.

**Key facts**
1. **Triangle law:** AB + BC = AC. **Parallelogram law:** the diagonal gives the sum.
2. Vector addition is commutative and associative; a + 0 = a; a + (−a) = 0.
3. Scalar multiplication: λa has magnitude |λ||a|; direction same as a if λ > 0, opposite if λ < 0.
4. Component-wise: (a₁î + a₂ĵ + a₃k̂) + (b₁î + b₂ĵ + b₃k̂) = (a₁+b₁)î + (a₂+b₂)ĵ + (a₃+b₃)k̂.
5. Distributive: λ(a + b) = λa + λb; (λ + μ)a = λa + μa.

**Rules.** Add or subtract components in matching directions; multiply every component by the scalar.

**Worked example.** a = 3î + 2ĵ − k̂, b = î − ĵ + 2k̂. a + b = 4î + ĵ + k̂. 2a − 3b = (6 − 3)î + (4 + 3)ĵ + (−2 − 6)k̂ = 3î + 7ĵ − 8k̂.

**Common errors**
- Treating |a + b| as |a| + |b|; the triangle inequality gives |a + b| ≤ |a| + |b|.
- Forgetting to scale all three components.

> **🧠 Mnemonic — triangle law**
> **"Head-to-Tail, close with the Chord"**
> Place the head of the first vector at the tail of the next; the sum runs from the first tail to the last head.
> *Why it sticks:* walking route: AB then BC equals the direct path AC.

### 4.5 Position vector of a point dividing a line segment in a given ratio

**Definition.** If P divides AB in ratio m : n, then with a, b the position vectors of A, B, the position vector of P is given by the **section formula**.

**Key facts**
1. Internal division: **r = (n a + m b)/(m + n)**.
2. External division: **r = (m b − n a)/(m − n)**.
3. Midpoint (m = n = 1): r = (a + b)/2.
4. Centroid of a triangle: (a + b + c)/3.

**Rules.** The ratio m : n means AP : PB = m : n; the larger weight multiplies the farther endpoint, i.e. m pairs with b.

**Worked example.** A(1, 2, 3), B(7, 8, 9); P divides AB internally in 2 : 1. r = (1×a + 2×b)/3 = [(1,2,3) + (14,16,18)]/3 = (15,18,21)/3 = (5, 6, 7).
Midpoint: (4, 5, 6).

**Common errors**
- Swapping m and n.
- Using the internal formula for external division.

> **🧠 Mnemonic — section formula**
> **"Cross-multiply: m goes with B, n goes with A"**
> r = (n·a + m·b)/(m + n)
> *Why it sticks:* the nearer point gets the larger weight in the other term, so the cross pairing keeps P closer to the endpoint with the smaller share.

### 4.6 Scalar (dot) product: definition, geometrical interpretation, properties, applications

**Definition.** **a · b = |a||b| cos θ**, θ the angle between them (0 ≤ θ ≤ π). The result is a scalar.

**Key facts**
1. a · b = a₁b₁ + a₂b₂ + a₃b₃.
2. Commutative: a · b = b · a; distributive over addition.
3. a · a = |a|²; î·î = ĵ·ĵ = k̂·k̂ = 1; î·ĵ = ĵ·k̂ = k̂·î = 0.
4. a ⟂ b (non-zero) iff a · b = 0.
5. Projection of a on b: (a · b)/|b|; projection vector: [(a · b)/|b|²] b.
6. cos θ = (a · b)/(|a||b|).
7. |a + b|² = |a|² + |b|² + 2a · b.
8. Work done: W = F · d.

**Rules.** Use component form for calculation, angle form for geometry.

**Worked example.** a = 2î + 3ĵ + k̂, b = î − 2ĵ + 2k̂.
a · b = 2 − 6 + 2 = −2. |a| = √14, |b| = 3. cos θ = −2/(3√14) ≈ −2/11.225 ≈ −0.178, θ ≈ 100.3°.
Projection of a on b = −2/3.

**Common errors**
- Calling a · b a vector.
- Concluding "a = 0 or b = 0" from a · b = 0 (they may be perpendicular).

> **🧠 Mnemonic — unit-vector dot products**
> **"Same-same is 1, different is 0"**
> î·î = 1, ĵ·ĵ = 1, k̂·k̂ = 1; î·ĵ = ĵ·k̂ = k̂·î = 0
> *Why it sticks:* perpendicular axes share nothing; a vector shares everything with itself.

### 4.7 Vector (cross) product: definition, geometrical interpretation, properties, applications

**Definition.** **a × b = |a||b| sin θ n̂**, where n̂ is the unit vector perpendicular to both a and b in the right-handed sense. The result is a vector.

**Key facts**
1. Determinant form: a × b = |î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃|.
2. a × b = −(b × a) (anti-commutative); a × a = 0.
3. î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.
4. a ∥ b (non-zero) iff a × b = 0.
5. |a × b| = area of the parallelogram with adjacent sides a and b; triangle area = ½|a × b|.
6. Lagrange's identity: |a × b|² + (a · b)² = |a|²|b|².
7. Unit vector perpendicular to a and b: ±(a × b)/|a × b|.

**Rules.** Expand the determinant along the first row.

**Worked example.** a = î + 2ĵ + 3k̂, b = 3î − ĵ + 2k̂.
a × b = î(2×2 − 3×(−1)) − ĵ(1×2 − 3×3) + k̂(1×(−1) − 2×3)
= î(4 + 3) − ĵ(2 − 9) + k̂(−1 − 6) = 7î + 7ĵ − 7k̂.
|a × b| = 7√3. Parallelogram area = 7√3 ≈ 12.12; triangle area = 7√3/2.

**Common errors**
- Dropping the minus sign on the ĵ term.
- Writing a × b = b × a.

> **🧠 Mnemonic — cross product cycle**
> **"î→ĵ→k̂→î: forward cycle is positive"**
> î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ (reverse order negates)
> *Why it sticks:* the right-hand rule is a clock-face cycle I-J-K, repeating.

### Chapter 4B — Three-Dimensional Geometry (15 periods)

### 4.8 Direction cosines and ratios of a line joining two points

**Definition.** For P(x₁, y₁, z₁) and Q(x₂, y₂, z₂), the line PQ has direction ratios **x₂ − x₁, y₂ − y₁, z₂ − z₁**.

**Key facts**
1. DCs = DRs divided by √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²] (the distance PQ).
2. Distance formula PQ = √[(x₂−x₁)² + (y₂−y₁)² + (z₂−z₁)²].
3. Reversing the direction negates all three.

**Rules.** Subtract coordinates, then normalise if DCs are required.

**Worked example.** P(2, 3, −1), Q(5, 7, 11). DRs: 3, 4, 12. Distance √(9 + 16 + 144) = 13. DCs = (3/13, 4/13, 12/13). Check: (9 + 16 + 144)/169 = 1 ✓.

**Common errors**
- Subtracting only two coordinates.
- Using the distance as the DR.

### 4.9 Cartesian and vector equations of a line in space

**Definition.** A line through the point with position vector a, parallel to vector b: **r = a + λb** (λ ∈ R).

**Key facts**
1. Cartesian: (x − x₁)/a = (y − y₁)/b = (z − z₁)/c, with (a, b, c) DRs and (x₁, y₁, z₁) a point on the line.
2. Line through two points a and b (position vectors): r = a + λ(b − a); Cartesian (x − x₁)/(x₂ − x₁) = (y − y₁)/(y₂ − y₁) = (z − z₁)/(z₂ − z₁).
3. Conversion: λ = common value of the three fractions.
4. A zero DR gives a numerator equation like y = y₁.

**Rules.** Identify a point and direction; write; convert by equating λ.

**Worked example.** Line through (1, 2, 3) parallel to 2î + 3ĵ − k̂: vector r = (î + 2ĵ + 3k̂) + λ(2î + 3ĵ − k̂). Cartesian (x − 1)/2 = (y − 2)/3 = (z − 3)/(−1).
Through (1, 2, 3) and (3, 5, 2): DRs 2, 3, −1 gives the same line.

**Common errors**
- Writing (x + x₁) in the numerator.
- Swapping the DR order.

> **🧠 Mnemonic — line equation**
> **"Point plus lambda times direction"**
> r = a + λb → a is the point, b the direction
> *Why it sticks:* start at a point and walk λ steps along b.

### 4.10 Skew lines and shortest distance between two lines

**Definition.** **Skew lines** are non-parallel, non-intersecting lines in space. The **shortest distance** is the length of the common perpendicular.

**Key facts**
1. For r = a₁ + λb₁ and r = a₂ + μb₂: **d = |(b₁ × b₂) · (a₂ − a₁)| / |b₁ × b₂|**.
2. Parallel lines r = a₁ + λb and r = a₂ + μb: **d = |b × (a₂ − a₁)| / |b|**.
3. If d = 0, the lines intersect (coplanar, non-parallel).
4. Cartesian form uses the determinant of (x₂−x₁, y₂−y₁, z₂−z₁; a₁, b₁, c₁; a₂, b₂, c₂) over √[(b₁c₂−b₂c₁)² + (c₁a₂−c₂a₁)² + (a₁b₂−a₂b₁)²].

**Rules.** Compute b₁ × b₂, then dot with a₂ − a₁, take the modulus, divide.

**Worked example.** Line 1: r = (î + ĵ) + λ(2î − ĵ + k̂). Line 2: r = (2î + ĵ − k̂) + μ(3î − 5ĵ + 2k̂).
b₁ × b₂ = î((−1)(2) − (1)(−5)) − ĵ((2)(2) − (1)(3)) + k̂((2)(−5) − (−1)(3)) = î(−2 + 5) − ĵ(4 − 3) + k̂(−10 + 3) = 3î − ĵ − 7k̂.
|b₁ × b₂| = √(9 + 1 + 49) = √59.
a₂ − a₁ = î + 0ĵ − k̂. Dot: 3×1 + (−1)(0) + (−7)(−1) = 3 + 7 = 10.
d = 10/√59 ≈ 1.30 units.

**Common errors**
- Dropping the modulus in the numerator.
- Using the formula for parallel lines on skew lines.

> **🧠 Mnemonic — shortest distance recipe**
> **"Cross the directions, dot the gap, divide by the cross"**
> d = |(b₁ × b₂) · (a₂ − a₁)| / |b₁ × b₂|
> *Why it sticks:* three verbs equal three operations.

### 4.11 Angle between two lines

**Definition.** The angle θ between two lines is the angle between their direction vectors.

**Key facts**
1. Vector form: cos θ = |b₁ · b₂|/(|b₁||b₂|).
2. DR form: cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁²+b₁²+c₁²) √(a₂²+b₂²+c₂²)).
3. DC form: cos θ = |l₁l₂ + m₁m₂ + n₁n₂|.
4. Perpendicular iff a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel iff a₁/a₂ = b₁/b₂ = c₁/c₂.
5. The acute angle is usually requested; the modulus ensures this.

**Rules.** Take the DRs, apply the formula, then θ = cos⁻¹.

**Worked example.** Lines with DRs (1, 2, 2) and (2, 3, 6): dot = 2 + 6 + 12 = 20; magnitudes 3 and 7; cos θ = 20/21, θ ≈ 17.75°.

**Common errors**
- Omitting the modulus and obtaining an obtuse angle for lines.
- Using position vectors instead of direction vectors.

---

## Unit V — Linear Programming (5 marks, 20 periods)

### 5.1 Introduction: constraints, objective function, optimisation

**Definition.** **Linear programming** optimises (maximises or minimises) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities) and the **non-negative restrictions** x ≥ 0, y ≥ 0.

**Key facts**
1. Decision variables: x, y.
2. Constraints come from resources (time, labour, money, material).
3. Typical problems: diet, manufacturing, transportation.
4. "Optimisation" means finding the best value of Z.

**Rules.** Steps: (i) define variables, (ii) write Z, (iii) list constraints and x, y ≥ 0, (iv) graph, (v) evaluate Z at corner points.

**Worked example.** A factory makes tables (x) and chairs (y). Profit Rs 50 per table and Rs 30 per chair; carpentry hours 2x + y ≤ 100; finishing hours x + y ≤ 70; x, y ≥ 0. Model: maximise Z = 50x + 30y subject to 2x + y ≤ 100, x + y ≤ 70, x, y ≥ 0.

**Common errors**
- Omitting x, y ≥ 0.
- Forming Z with wrong coefficients.

### 5.2 Graphical method of solution for problems in two variables

**Definition.** Plot the constraint lines, shade the intersection region, and examine its corner points.

**Key facts**
1. For a line ax + by = c, find the intercepts and test (0,0) to decide the side of the inequality.
2. **Fundamental theorem:** if the feasible region is bounded, the optimum of Z occurs at a corner point.
3. If unbounded, a maximum or minimum may or may not exist; check by the half-plane test.
4. If two corner points give the same optimum, every point on the segment joining them is optimal (multiple solutions).

**Rules.** List corner points, compute Z at each, pick largest/smallest.

**Worked example.** Continue 5.1. Corner points: (0, 0); (50, 0) from 2x + y = 100, y = 0; (0, 70); and the intersection of 2x + y = 100 with x + y = 70: subtract: x = 30, y = 40.
Z(0, 0) = 0; Z(50, 0) = 2500; Z(0, 70) = 2100; Z(30, 40) = 1500 + 1200 = 2700.
Maximum Z = 2700 at (30, 40).

**Common errors**
- Using non-corner points.
- Shading the wrong half-plane.

> **🧠 Mnemonic — LPP steps**
> **"F-P-C-O: Formulate, Plot, Corner-points, Optimum"**
> F — Formulate Z and constraints
> P — Plot and shade the region
> C — Compute Z at each corner
> O — Opt for the largest/smallest
> *Why it sticks:* "FPCO" is read in the order the working is written.

### 5.3 Feasible and infeasible regions; feasible and infeasible solutions; optimal feasible solutions (up to three non-trivial constraints)

**Definition.** The **feasible region** is the set of points satisfying all constraints. A **feasible solution** is a point in it; otherwise it is **infeasible**. An **optimal feasible solution** gives the best value of Z. A region is **bounded** if it fits inside a circle, otherwise **unbounded**.

**Key facts**
1. If no common region exists, the problem is infeasible.
2. Up to three non-trivial constraints (besides x, y ≥ 0) are examined in the syllabus.
3. Convex region: any segment joining two feasible points lies inside.
4. In an unbounded region: for maximum, if the open half-plane ax + by > M has no common point with the region, M is the maximum; similarly for minimum.

**Rules.** Verify feasibility by checking that the corner points lie in the intersection.

**Worked example.** Minimise Z = 3x + 4y subject to x + y ≥ 4, x + 3y ≥ 6, x, y ≥ 0 (unbounded).
Corner points: (0, 4), (3, 1), (6, 0). Intersection of x + y = 4 and x + 3y = 6: 2y = 2, y = 1, x = 3.
Z(0, 4) = 16; Z(3, 1) = 9 + 4 = 13; Z(6, 0) = 18. Smallest is 13. Check: 3x + 4y < 13 has no point in the feasible region (half-plane test), so the minimum is 13 at (3, 1).

**Common errors**
- Taking the smallest corner value as the minimum without the half-plane test for unbounded regions.
- Calling an empty intersection "bounded".

---

## Unit VI — Probability (8 marks, 30 periods)

### 6.1 Conditional probability

**Definition.** The **conditional probability** of E given F (with P(F) ≠ 0) is **P(E | F) = P(E ∩ F)/P(F)**.

**Key facts**
1. 0 ≤ P(E | F) ≤ 1; P(S | F) = 1; P(E′ | F) = 1 − P(E | F).
2. P((A ∪ B) | F) = P(A | F) + P(B | F) − P((A ∩ B) | F).
3. F becomes the new sample space.
4. P(E | F) is not generally equal to P(F | E).

**Rules.** In equally likely outcomes, P(E | F) = n(E ∩ F)/n(F).

**Worked example.** Two dice are thrown. E: sum is 8; F: at least one die shows 4. F has 11 outcomes. E ∩ F: sum 8 containing a 4: (4,4) only. P(E | F) = 1/11.
Another: P(A) = 0.6, P(B) = 0.3, P(A ∩ B) = 0.2. P(A | B) = 0.2/0.3 = 2/3; P(B | A) = 0.2/0.6 = 1/3.

**Common errors**
- Dividing by P(E) instead of the given event.
- Mixing P(E | F) and P(F | E).

### 6.2 Multiplication theorem on probability

**Definition.** **P(E ∩ F) = P(E) P(F | E) = P(F) P(E | F)**, provided the conditioning event has non-zero probability.

**Key facts**
1. Extends: P(E ∩ F ∩ G) = P(E) P(F | E) P(G | E ∩ F).
2. Used for sampling without replacement.
3. For independent events reduces to P(E)P(F).

**Rules.** Multiply along the branches of a tree diagram.

**Worked example.** A bag has 4 red and 6 black balls. Two are drawn without replacement. P(both red) = (4/10)(3/9) = 12/90 = 2/15.
P(first red, second black) = (4/10)(6/9) = 24/90 = 4/15.

**Common errors**
- Keeping the same denominator after removing an item (without replacement).
- Adding probabilities instead of multiplying along a path.

### 6.3 Independent events

**Definition.** Events E and F are **independent** if **P(E ∩ F) = P(E) P(F)**.

**Key facts**
1. If E, F are independent, so are E and F′, E′ and F, E′ and F′.
2. Independent is not the same as mutually exclusive; if both have positive probability, mutually exclusive events are dependent.
3. Three events are independent only if pairwise and also P(A∩B∩C) = P(A)P(B)P(C).
4. For independent events: P(at least one) = 1 − P(none) = 1 − P(E′)P(F′).

**Rules.** Test: compute P(E ∩ F) and compare with P(E)P(F).

**Worked example.** P(A) = 1/2, P(B) = 1/3, P(A ∩ B) = 1/6. P(A)P(B) = 1/6 = P(A ∩ B), so independent.
Two independent shooters hit with probabilities 0.6 and 0.7. P(at least one hits) = 1 − 0.4×0.3 = 1 − 0.12 = 0.88.

**Common errors**
- Equating independence with disjointness.
- Applying P(A)P(B) when events are dependent.

> **🧠 Mnemonic — independent vs mutually exclusive**
> **"Independent: AND multiplies; Exclusive: OR adds"**
> Independent: P(A ∩ B) = P(A)P(B)
> Mutually exclusive: P(A ∪ B) = P(A) + P(B)
> *Why it sticks:* "and" gives product, "or" gives sum.

### 6.4 Total probability

**Definition.** If E₁, E₂, …, Eₙ form a **partition** of the sample space (mutually exclusive, exhaustive, each of non-zero probability), then for any event A: **P(A) = Σ P(Eᵢ) P(A | Eᵢ)**.

**Key facts**
1. Σ P(Eᵢ) = 1.
2. Useful for "which source" problems: bags, machines, factories.
3. Multiply along each branch, then add across branches.

**Rules.** Draw a tree: first stage Eᵢ, second stage A.

**Worked example.** Machine M₁ makes 60% of items with 2% defective; M₂ makes 40% with 5% defective. P(defective) = 0.6×0.02 + 0.4×0.05 = 0.012 + 0.020 = 0.032.

**Common errors**
- Forgetting a branch.
- Using probabilities of partition that do not add to 1.

### 6.5 Bayes' theorem

**Definition.** For a partition E₁, …, Eₙ and event A with P(A) > 0: **P(Eᵢ | A) = P(Eᵢ) P(A | Eᵢ) / Σⱼ P(Eⱼ) P(A | Eⱼ)**.

**Key facts**
1. The P(Eᵢ) are priors; P(Eᵢ | A) are posteriors.
2. Denominator = total probability of A.
3. Reverse-conditioning: from effect to cause.

**Rules.** Compute the numerator for the cause asked and the denominator by total probability.

**Worked example.** Continuing 6.4: given an item is defective, probability it came from M₁ = (0.6×0.02)/0.032 = 0.012/0.032 = 3/8 = 0.375. From M₂: 0.020/0.032 = 5/8. The posteriors add to 1.

**Common errors**
- Using P(A | Eᵢ) as the answer.
- Forgetting the denominator.

> **🧠 Mnemonic — Bayes' theorem**
> **"Branch over Total"**
> P(cause | effect) = (branch of that cause) ÷ (total of all branches ending in the effect)
> *Why it sticks:* on the tree diagram, take your branch and divide by the sum of all branches that reach the observed outcome.

### 6.6 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function defined on the sample space of an experiment. Its **probability distribution** lists each value xᵢ with probability pᵢ = P(X = xᵢ).

**Key facts**
1. 0 ≤ pᵢ ≤ 1 and Σ pᵢ = 1.
2. X is discrete if it takes finitely many (or countably many) values.
3. Example: number of heads in two tosses: X ∈ {0, 1, 2} with probabilities 1/4, 1/2, 1/4.
4. P(X ≥ k) is obtained by adding probabilities.

**Rules.** Find the sample space, list X values, compute P(X = xᵢ), verify they sum to 1.

**Worked example.** Let X = number of heads in three tosses of a fair coin. Sample space 8 outcomes. P(0) = 1/8, P(1) = 3/8, P(2) = 3/8, P(3) = 1/8. Sum = 8/8 = 1 ✓.

**Common errors**
- Probabilities not summing to 1.
- Listing a value of X with zero probability as impossible.

### 6.7 Mean of a random variable

**Definition.** The **mean (expectation)** of X is **E(X) = μ = Σ xᵢ pᵢ**.

**Key facts**
1. E(X) is the long-run average.
2. E(aX + b) = aE(X) + b.
3. Variance Var(X) = E(X²) − [E(X)]², standard deviation √Var (variance is the usual companion; the TBSE text prints only the mean).
4. Mean need not be a value that X can take.

**Rules.** Multiply each value by its probability and add.

**Worked example.** From 6.6: E(X) = 0×1/8 + 1×3/8 + 2×3/8 + 3×1/8 = (0 + 3 + 6 + 3)/8 = 12/8 = 1.5.
E(X²) = (0 + 3 + 12 + 9)/8 = 24/8 = 3; Var = 3 − 2.25 = 0.75.

**Common errors**
- Dividing by the number of values rather than weighting by probabilities.
- Computing E(X)² instead of E(X²).

> **🧠 Mnemonic — expectation**
> **"Value times Chance, then sum"**
> E(X) = Σ x·p
> *Why it sticks:* like a shopkeeper's weighted average: each price weighted by how often it happens.

> ⚠️ Unverified — The Half-Yearly course is a reduced paper (Bayes' theorem, random variables, determinants, inverse trigonometric functions, applications of derivatives and integrals are excluded there per the parent file); the Board Final examines all sub-topics above.

---

## Internal Assessment (20 marks)

### 7.1 Internal assessment and project work

**Definition.** Mathematics is a non-practical subject: 80 marks written and 20 internal assessment, not 70 + 30.

**Key facts**
1. The printed Tripura document lists the 20 marks but does not itemise their components in the section read.
2. In the CBSE-style scheme that NCERT-based boards commonly follow, internal marks cover periodic tests, a notebook/portfolio, subject enrichment (activities or a project) and maths lab-type activities.
3. A project typically has a statement of aim, data/method, working, result and conclusion.
4. Keep original working and cite sources; the teacher assesses understanding, not copying.

**Rules.** Keep records regular and evidence-based: dates, steps and reflections.

**Worked example.** Project idea: "Maximising garden area for a fixed fence" using optimisation. With 40 m of fence the square 10 m × 10 m gives 100 m² (see 3.12); record steps, graph of A = x(20 − x), conclusion.

**Common errors**
- Copying a project without personal working.
- Missing deadlines for periodic tests and records.

> ⚠️ Unverified — The component-wise split of the 20 internal marks is not printed in the section read; the CBSE-style split above is inference from the Board's pattern, not a quoted TBSE rule.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | three properties of a relation | "R-S-T"** (the equivalence trio) | R — Reflexive: every element related to itself S — Symmetric: if a→b then b→a T — Transitive: if a→b and b→c then a→c |
| 2 | proving equivalence | "RST in order, then name the classes" | R — Reflexive S — Symmetric T — Transitive |
| 3 | one-one vs onto | "One-one: no sharing. Onto: no leftovers." | One-one — no two inputs share an output Onto — no output in the codomain is left without an input |
| 4 | principal ranges | "S-T-C: Sine and Tan Symmetric around zero; Cos and Cot Climb from zero" | sin⁻¹, cosec⁻¹ — [−π/2, π/2] (zero excluded for cosec⁻¹) tan⁻¹ — (−π/2, π/2) cos⁻¹, sec⁻¹ — [0, π] (π/2 excluded for sec⁻¹); cot⁻¹ — (0, π) |
| 5 | nesting of square matrices | "Identity ⊂ Scalar ⊂ Diagonal ⊂ Square" — "I Sit Down Slowly" | I — Identity S — Scalar D — Diagonal S — Square |
| 6 | transpose of a product | "Socks and Shoes"** — (AB)ᵀ = BᵀAᵀ | Put on socks (A) then shoes (B); to undo, remove shoes first, then socks. |
| 7 | can I multiply? | "Inner match, outer result" | (m × n)(n × p) → inner numbers (n, n) must match; outer numbers give the result m × p. |
| 8 | what fails for matrices | "N-Z-C"** — "No Zero-product rule, No Cancellation, No Commuting" | N — No commutativity (AB ≠ BA) Z — Zero product does not force a zero factor C — Cancellation law fails |
| 9 | cofactor sign chessboard | "+ − + / − + − / + − +"** — sign of (i, j) is (−1)^(i+j) | Corners and centre are plus; edge-middles are minus. |
| 10 | inverse of 2 × 2 | "Swap the main, negate the cross, divide by det" | Swap a and d; negate b and c; divide by ad − bc. |
| 11 | three conditions for continuity | "L-R-V"** — Left limit, Right limit, Value | L — Left-hand limit exists R — Right-hand limit equals it V — Value f(c) equals both |
| 12 | chain rule order | "Outer-in, inner-out"** — differentiate outer (keep inner), then multiply by the inner's derivative |  |
| 13 | inverse trig derivatives | "Sine-Root, Tan-Plus, Co-Negative" | sin⁻¹ → 1/√(1 − x²) (root in the denominator) tan⁻¹ → 1/(1 + x²) (plus, no root) cos⁻¹ → the negative of sin⁻¹'s |
| 14 | logarithmic differentiation | "T-D-M: Take log, Differentiate, Multiply back by y" | T — Take ln both sides D — Differentiate implicitly M — Multiply by y to isolate y′ |
| 15 | slope sign | "Positive Prosper, Negative Nosedive" | f′ > 0 — graph climbs (increasing) f′ < 0 — graph falls (decreasing) |
| 16 | second derivative test | "Smiley is min, Frowny is max" | f″ > 0 — curve cups up like a smile — minimum f″ < 0 — curve cups down like a frown — maximum |
| 17 | standard trig integrals via signs | "Co-sine's integral is positive, Sine's is negative" | ∫cos x = + sin x; ∫sin x = − cos x |
| 18 | partial fraction forms | "Linear: One over; Repeat: One each power; Quadratic: Ax plus B" | (x − a) → A/(x − a) (x − a)² → A/(x − a) + B/(x − a)² (x² + bx + c) → (Ax + B)/(x² + bx + c) |
| 19 | choosing u in parts | ILATE | I — Inverse trigonometric L — Logarithmic A — Algebraic T — Trigonometric E — Exponential |
| 20 | which form? | "Minus root = log; Plus root = log; a² − x² root = arcsine" | Under √ with x² ± a² → log form; with a² − x² → sin⁻¹; no root with plus → tan⁻¹. |
| 21 | symmetric limits | "Even doubles, Odd vanishes" | ∫₋ₐᵃ f = 2∫₀ᵃ f for even f; = 0 for odd f |
| 22 | setting up the area | "Top minus Bottom, Right minus Left" | Vertical strips: ∫(top − bottom) dx; horizontal strips: ∫(right − left) dy |
| 23 | homogeneous equation | "VX substitution: y = vx, dy = v + x·dv" | y = vx dy/dx = v + x dv/dx separate v and x, integrate, put v = y/x |
| 24 | linear DE solution | "IF then Y·IF = ∫Q·IF + C" | I — Integrating factor e^(∫P dx) F — Form the product y × IF = ∫(Q × IF) dx + C |
| 25 | DC vs DR | "DCs are Cosines on a Circle (sum of squares = 1); DRs are Random multiples" | l² + m² + n² = 1 holds only for direction cosines |
| 26 | triangle law | "Head-to-Tail, close with the Chord" | Place the head of the first vector at the tail of the next; the sum runs from the first tail to the last head. |
| 27 | section formula | "Cross-multiply: m goes with B, n goes with A" | r = (n·a + m·b)/(m + n) |
| 28 | unit-vector dot products | "Same-same is 1, different is 0" | î·î = 1, ĵ·ĵ = 1, k̂·k̂ = 1; î·ĵ = ĵ·k̂ = k̂·î = 0 |
| 29 | cross product cycle | "î→ĵ→k̂→î: forward cycle is positive" | î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ (reverse order negates) |
| 30 | line equation | "Point plus lambda times direction" | r = a + λb → a is the point, b the direction |
| 31 | shortest distance recipe | "Cross the directions, dot the gap, divide by the cross" | d = /(b₁ × b₂) · (a₂ − a₁)/ / /b₁ × b₂/ |
| 32 | LPP steps | "F-P-C-O: Formulate, Plot, Corner-points, Optimum" | F — Formulate Z and constraints P — Plot and shade the region C — Compute Z at each corner O — Opt for the largest/smallest |
| 33 | independent vs mutually exclusive | "Independent: AND multiplies; Exclusive: OR adds" | Independent: P(A ∩ B) = P(A)P(B) Mutually exclusive: P(A ∪ B) = P(A) + P(B) |
| 34 | Bayes' theorem | "Branch over Total" | P(cause / effect) = (branch of that cause) ÷ (total of all branches ending in the effect) |
| 35 | expectation | "Value times Chance, then sum" | E(X) = Σ x·p |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/TR-Tripura/TR_Class-12_Science-PCM.md` (§3.3 Mathematics)
- NCERT, Mathematics Textbook for Class XII, Part I and Part II (conventional match; not named by TBSE)
- NCERT Exemplar and Class XII Mathematics syllabus structure for standard integral forms and principal value branches
- TBSE Class XII Mathematics course structure and blueprint, via the parent file
