---
notes_for: school|LD|Class-12|Science-PCM
board: Kerala DHSE (Plus Two) as followed in Lakshadweep (UT); CBSE-track schools use NCERT
level: Class 12 (Plus Two) - Science (PCM)
subject: Mathematics
textbook: Mathematics - Part I and Part II, Class XII (SCERT Kerala, KBPS)
session: 2026-27
mnemonic_count: 26
last_written: 2026-10-17
---

# Kerala Plus Two (Class 12) Science PCM — Mathematics: Complete Study Notes
*Based on the syllabus in `../LD_Class-12_Science-PCM.md` §3.3 · Textbook: SCERT Kerala Mathematics Part I and Part II, Class XII (KBPS)*

## How to use these notes
Six units, in syllabus order; every sub-topic in the §3.3 table has its own `###` heading. Each gives Definition, Key facts, Rules/formulae, a worked example with arithmetic, Common errors and (where there is a list) a mnemonic. All mnemonics are collected in the Master List at the end. Exam pattern: TE 80 + CE 20; no practical in Kerala Mathematics.

> ⚠️ Unverified — the SCERT Kerala text and 2026-27 blueprint were not retrieved directly. Content follows the standard Class XII (NCERT-aligned) treatment of each listed sub-topic. Where the syllabus lumps several ideas into one semicolon item, they are kept together under one heading. Apart from the standard trig and calculus tables, results are quoted only where textbook-standard.

---

## Unit I — Relations and Functions

### 1.1 Types of relation — reflexive, symmetric, transitive, equivalence

**Definition.** A **relation** R from A to B is a subset of A × B; on a set A it is a subset of A × A. R on A is **reflexive** if (a, a) ∈ R for all a ∈ A; **symmetric** if (a, b) ∈ R ⇒ (b, a) ∈ R; **transitive** if (a, b), (b, c) ∈ R ⇒ (a, c) ∈ R. R is an **equivalence relation** if it is reflexive, symmetric and transitive.

**Key facts**
1. Empty relation: R = ∅. Universal relation: R = A × A (both are equivalence relations).
2. An equivalence relation partitions A into disjoint **equivalence classes**.
3. If |A| = n, number of relations on A = 2^(n²).

**Worked example.** On Z, R = {(a, b): a − b is divisible by 3}. Reflexive: a − a = 0 = 3×0. Symmetric: if a − b = 3k then b − a = 3(−k). Transitive: a − b = 3k, b − c = 3m ⇒ a − c = 3(k + m). So R is an equivalence relation.

**Common errors.** Saying "symmetric and transitive ⇒ reflexive" (fails if some element is related to nothing); checking transitivity with only one pair; forgetting that on A = {1,2,3}, R = {(1,2),(2,1)} is symmetric but not reflexive or transitive (needs (1,1)).

> **🧠 Mnemonic — Equivalence relation**
> **RST**
> R — Reflexive (a, a)
> S — Symmetric (a, b) ⇒ (b, a)
> T — Transitive (a, b),(b, c) ⇒ (a, c)
> *Why it sticks:* "RST" are consecutive letters; a relation must "rest" on all three to be an equivalence.

### 1.2 One-one and onto functions

**Definition.** A **function** f: A → B assigns to each x ∈ A exactly one f(x) ∈ B. f is **one-one (injective)** if f(x₁) = f(x₂) ⇒ x₁ = x₂. f is **onto (surjective)** if every y ∈ B equals f(x) for some x ∈ A (range = codomain). **Bijective** = one-one and onto.

**Key facts**
1. Test one-one: assume f(x₁) = f(x₂) and deduce x₁ = x₂. Test onto: for y in codomain, solve y = f(x) for x and check x lies in the domain.
2. For finite sets with |A| = |B|: one-one ⇔ onto.
3. If |A| = m, |B| = n: number of functions = n^m; one-one functions = n!/(n − m)! (m ≤ n); bijections = n! when m = n.

**Worked example.** f: R → R, f(x) = 3x + 5. One-one: 3x₁ + 5 = 3x₂ + 5 ⇒ x₁ = x₂. Onto: y = 3x + 5 ⇒ x = (y − 5)/3 ∈ R. So f is bijective. By contrast f(x) = x² on R is neither: f(2) = f(−2), and −1 has no pre-image.

**Common errors.** Ignoring the stated domain/codomain (x² is onto [0, ∞) but not R); proving one-one by plugging numbers.

> **🧠 Mnemonic — Injective vs surjective**
> **"One-one = Injection = Individual outputs; Onto = Surjection = Spread over all"**
> Injective — no two inputs share an output
> Surjective — every codomain element is hit
> *Why it sticks:* an injection is one needle per spot; "sur" suggests covering the whole target.

### 1.3 Composite and invertible functions

**Definition.** For f: A → B and g: B → C, the **composite** gof: A → C is (gof)(x) = g(f(x)). f: A → B is **invertible** if there is g: B → A with gof = I_A and fog = I_B; g = f⁻¹.

**Key facts**
1. f is invertible ⇔ f is bijective.
2. Composition is associative: (hog)of = ho(gof); generally not commutative: gof ≠ fog.
3. (f⁻¹)⁻¹ = f; (gof)⁻¹ = f⁻¹ o g⁻¹.
4. Composition of two one-one (onto) functions is one-one (onto).

**Worked example.** f(x) = 2x + 1, g(x) = x². gof(x) = (2x + 1)²; fog(x) = 2x² + 1. At x = 2: gof = 25, fog = 9. For f⁻¹: y = 2x + 1 ⇒ x = (y − 1)/2, so f⁻¹(x) = (x − 1)/2.

**Common errors.** Reading gof as "g first" is wrong: f acts first; (gof)⁻¹ = f⁻¹og⁻¹ (order reversed); calling a non-bijective function invertible.

> **🧠 Mnemonic — Inverse of a composite**
> **"Socks and Shoes"**
> Put on socks (f) then shoes (g): gof
> To undo: remove shoes (g⁻¹) first, then socks (f⁻¹)
> *Why it sticks:* you cannot take off socks before shoes — order reverses.

### 1.4 Binary operations

**Definition.** A **binary operation** * on a set A is a function *: A × A → A, i.e. a * b ∈ A for all a, b ∈ A (closure).

**Key facts**
1. **Commutative** if a * b = b * a; **associative** if (a * b) * c = a * (b * c).
2. **Identity** e: a * e = e * a = a. Identity, if it exists, is unique.
3. **Inverse** of a: element b with a * b = b * a = e. Inverse, in an associative operation, is unique.
4. On a set of n elements, number of binary operations = n^(n²).

**Worked example.** On Q, a * b = a + b − ab. Commutative (symmetric expression). Identity e: a + e − ae = a ⇒ e(1 − a) = 0 ⇒ e = 0. Inverse of a (a ≠ 1): a + b − ab = 0 ⇒ b = a/(a − 1). Check a = 2: b = 2; 2 + 2 − 4 = 0. ✔

**Common errors.** Omitting closure (a − b on N is not binary); assuming identity exists; solving for the inverse without using the identity found.

> **🧠 Mnemonic — Properties to test on a binary operation**
> **CCAII**
> C — Closure
> C — Commutative
> A — Associative
> I — Identity
> I — Inverse
> *Why it sticks:* "see-see-A-I-I" — tick each in order.

### 1.5 Definition, domain, range and principal value branch of inverse trigonometric functions

**Definition.** Trig functions are many-one on R, so to define inverses their domains are restricted to a **principal value branch** on which they are bijective. sin⁻¹ x is the unique y in [−π/2, π/2] with sin y = x, and so on.

| Function | Domain | Range (principal value branch) |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | R | (−π/2, π/2) |
| cot⁻¹ x | R | (0, π) |
| sec⁻¹ x | R − (−1, 1) | [0, π] − {π/2} |
| cosec⁻¹ x | R − (−1, 1) | [−π/2, π/2] − {0} |

**Key facts**
1. sin⁻¹ x ≠ (sin x)⁻¹ = 1/sin x.
2. Principal value is the value in the branch above.

**Worked example.** Find sin⁻¹(1/2) and cos⁻¹(−1/2). sin(π/6) = 1/2 and π/6 ∈ [−π/2, π/2], so sin⁻¹(1/2) = π/6. cos(2π/3) = −1/2 and 2π/3 ∈ [0, π], so cos⁻¹(−1/2) = 2π/3.

**Common errors.** Giving 5π/6 for sin⁻¹(1/2) (outside the branch); mixing the cos and sec ranges; writing tan⁻¹ range with closed brackets.

> **🧠 Mnemonic — Ranges of inverse trig functions**
> **"Sin, Tan, Cosec go right-of-zero-to-left (−π/2 to π/2); Cos, Cot, Sec go 0 to π"**
> sin⁻¹, tan⁻¹, cosec⁻¹ — symmetric about 0: −π/2 to π/2
> cos⁻¹, cot⁻¹, sec⁻¹ — 0 to π
> *Why it sticks:* sin, tan, cosec form the symmetric group around 0; the remaining three (cos, cot, sec) all start at 0 and end at π. Exclusions: π/2 for sec, 0 for cosec.

### 1.6 Graphs

**Definition.** The graph of an inverse trig function is the mirror image of the graph of the corresponding trig function (restricted to its principal branch) in the line y = x.

**Key facts**
1. sin⁻¹ x: increasing, passes through (0, 0), (−1, −π/2), (1, π/2); odd function.
2. cos⁻¹ x: decreasing, from (−1, π) through (0, π/2) to (1, 0).
3. tan⁻¹ x: increasing, odd, horizontal asymptotes y = ±π/2.
4. cot⁻¹ x: decreasing, asymptotes y = 0 and y = π, passes (0, π/2).
5. sec⁻¹ x and cosec⁻¹ x are defined only for |x| ≥ 1 (two separate branches).

**Worked example.** To sketch y = tan⁻¹ x: plot points x = 0, y = 0; x = 1, y = π/4 ≈ 0.785; x = −1, y = −π/4; draw an increasing odd curve flattening towards ±π/2 ≈ ±1.571.

**Common errors.** Drawing sin⁻¹ outside [−1, 1]; showing cos⁻¹ as increasing; forgetting y = x reflection swaps domain and range.

### 1.7 Elementary properties

**Definition.** Identities satisfied by inverse trig functions on their domains.

**Rules**
1. sin(sin⁻¹ x) = x for x ∈ [−1, 1]; sin⁻¹(sin x) = x for x ∈ [−π/2, π/2] (similar for others on their branches).
2. sin⁻¹(−x) = −sin⁻¹ x; tan⁻¹(−x) = −tan⁻¹ x; cos⁻¹(−x) = π − cos⁻¹ x.
3. sin⁻¹ x + cos⁻¹ x = π/2 (x ∈ [−1, 1]); tan⁻¹ x + cot⁻¹ x = π/2; sec⁻¹ x + cosec⁻¹ x = π/2 (|x| ≥ 1).
4. tan⁻¹ x + tan⁻¹ y = tan⁻¹[(x + y)/(1 − xy)] for xy < 1; = π + tan⁻¹[(x + y)/(1 − xy)] if xy > 1, x, y > 0.
5. 2 tan⁻¹ x = sin⁻¹[2x/(1 + x²)] (|x| ≤ 1) = cos⁻¹[(1 − x²)/(1 + x²)] (x ≥ 0) = tan⁻¹[2x/(1 − x²)] (|x| < 1).

**Worked example.** Evaluate tan⁻¹ 1 + tan⁻¹ 2 + tan⁻¹ 3. tan⁻¹2 + tan⁻¹3: xy = 6 > 1, so = π + tan⁻¹[5/(1 − 6)] = π + tan⁻¹(−1) = π − π/4 = 3π/4. Add tan⁻¹1 = π/4: total = π.

**Common errors.** Applying rule 1 outside the branch (sin⁻¹(sin 5π/6) = π/6, not 5π/6); dropping the π when xy > 1.

> **🧠 Mnemonic — Complementary pairs**
> **"Co-functions add to a right angle"**
> sin⁻¹ + cos⁻¹ = π/2
> tan⁻¹ + cot⁻¹ = π/2
> sec⁻¹ + cosec⁻¹ = π/2
> *Why it sticks:* a function and its "co" partner are complementary angles.

---

## Unit II — Algebra

### 2.1 Concept, notation, order, equality and types of matrix — zero, identity, symmetric, skew-symmetric

**Definition.** A **matrix** is a rectangular array of numbers in m rows and n columns, written A = [aᵢⱼ] of **order** m × n (aᵢⱼ = element in i-th row, j-th column). Two matrices are **equal** if they have the same order and all corresponding elements are equal.

**Key facts**
1. **Zero (null) matrix** O: all elements 0. **Identity matrix** I: square, aᵢⱼ = 1 if i = j, else 0. **Diagonal**: aᵢⱼ = 0 for i ≠ j. **Scalar**: diagonal with equal diagonal entries.
2. **Symmetric**: Aᵀ = A (aᵢⱼ = aⱼᵢ). **Skew-symmetric**: Aᵀ = −A (aᵢⱼ = −aⱼᵢ), so all diagonal entries are 0.
3. Any square matrix A = ½(A + Aᵀ) + ½(A − Aᵀ): symmetric + skew-symmetric.
4. A matrix with m rows and n columns has mn elements.

**Worked example.** A = [[1, 2], [4, 3]]. ½(A + Aᵀ) = ½[[2, 6], [6, 6]] = [[1, 3], [3, 3]] (symmetric). ½(A − Aᵀ) = ½[[0, −2], [2, 0]] = [[0, −1], [1, 0]] (skew). Sum = [[1, 2], [4, 3]] ✔.

**Common errors.** Writing order as columns × rows; claiming a skew-symmetric matrix can have non-zero diagonal; calling a non-square matrix symmetric.

> **🧠 Mnemonic — Order of a matrix**
> **"RC Cola"**
> R — Rows first
> C — Columns second
> *Why it sticks:* Row × Column, always in that order (m × n).

### 2.2 Addition, multiplication and scalar multiplication and their properties

**Definition.** For A, B of the same order, (A + B)ᵢⱼ = aᵢⱼ + bᵢⱼ. For scalar k, (kA)ᵢⱼ = k·aᵢⱼ. For A (m × n) and B (n × p), AB is m × p with (AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ.

**Key facts / rules**
1. Addition is commutative and associative; O is the additive identity; −A is the additive inverse.
2. k(A + B) = kA + kB; (k + l)A = kA + lA.
3. Multiplication is associative: (AB)C = A(BC); distributive: A(B + C) = AB + AC; AI = IA = A.
4. AB is defined only when columns of A = rows of B.

**Worked example.** A = [[1, 2], [3, 4]], B = [[2, 0], [1, 3]]. AB = [[1·2 + 2·1, 1·0 + 2·3], [3·2 + 4·1, 3·0 + 4·3]] = [[4, 6], [10, 12]].

**Common errors.** Multiplying element by element; multiplying unequal-compatibility matrices; adding matrices of different orders.

> **🧠 Mnemonic — Matrix multiplication rule**
> **"Row meets Column, Run across and down"**
> Take row i of A, column j of B
> Multiply pairs and add
> *Why it sticks:* the i-th row runs across while the j-th column goes down.

### 2.3 Non-commutativity of matrix multiplication

**Definition.** In general AB ≠ BA, even when both products exist.

**Key facts**
1. AB may exist while BA does not (A is 2 × 3, B is 3 × 4).
2. If both exist they may differ in order or in value.
3. AB = O does not imply A = O or B = O.
4. (A + B)² = A² + AB + BA + B² (not A² + 2AB + B²).

**Worked example.** A = [[1, 2], [0, 1]], B = [[1, 0], [3, 1]]. AB = [[1 + 6, 0 + 2], [3, 1]] = [[7, 2], [3, 1]]. BA = [[1, 2], [3, 6 + 1]] = [[1, 2], [3, 7]]. Hence AB ≠ BA.

**Common errors.** Using (A + B)² = A² + 2AB + B²; cancelling A in AB = AC.

### 2.4 Transpose

**Definition.** The **transpose** Aᵀ of an m × n matrix A is the n × m matrix obtained by interchanging rows and columns: (Aᵀ)ᵢⱼ = aⱼᵢ.

**Rules**
1. (Aᵀ)ᵀ = A.
2. (A + B)ᵀ = Aᵀ + Bᵀ.
3. (kA)ᵀ = kAᵀ.
4. (AB)ᵀ = BᵀAᵀ (order reversed).

**Worked example.** A = [[1, 2], [3, 4]], B = [[0, 1], [2, 5]]. AB = [[4, 11], [8, 23]] so (AB)ᵀ = [[4, 8], [11, 23]]. BᵀAᵀ = [[0, 2], [1, 5]]·[[1, 3], [2, 4]] = [[4, 8], [11, 23]] ✔.

**Common errors.** Writing (AB)ᵀ = AᵀBᵀ; forgetting AAᵀ is always symmetric.

### 2.5 Invertible matrices and uniqueness of inverse

**Definition.** A square matrix A is **invertible** if there is a square matrix B of the same order with AB = BA = I; B = A⁻¹.

**Key facts**
1. If inverse exists it is **unique** (if B and C both work: B = BI = B(AC) = (BA)C = IC = C).
2. (A⁻¹)⁻¹ = A; (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ.
3. A is invertible ⇔ |A| ≠ 0 (non-singular).

**Worked example.** A = [[2, 1], [1, 1]]. B = [[1, −1], [−1, 2]]. AB = [[2 − 1, −2 + 2], [1 − 1, −1 + 2]] = [[1, 0], [0, 1]] = I. So A⁻¹ = B.

**Common errors.** Believing every square matrix has an inverse; writing (AB)⁻¹ = A⁻¹B⁻¹.

### 2.6 Determinant of a square matrix up to 3 × 3

**Definition.** The **determinant** |A| (or det A) is a scalar associated with a square matrix.

**Rules**
1. 2 × 2: |a b; c d| = ad − bc.
2. 3 × 3 expanding along row 1: a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁).
3. Value is the same along any row or column (with the sign pattern + − + / − + − / + − +).

**Worked example.** |1 2 3; 0 4 5; 1 0 6| = 1(24 − 0) − 2(0 − 5) + 3(0 − 4) = 24 + 10 − 12 = 22.

**Common errors.** Missing the alternating signs; sign error on the middle term.

> **🧠 Mnemonic — Cofactor sign pattern**
> **"Chessboard, + in the corner"**
> + − +
> − + −
> + − +
> *Why it sticks:* sign of (i, j) is (−1)^(i+j); top-left is +, then alternate like chessboard squares.

### 2.7 Properties of determinants

**Rules**
1. |Aᵀ| = |A|.
2. Interchanging two rows (columns) changes the sign.
3. Two identical (or proportional) rows/columns ⇒ |A| = 0; a zero row ⇒ |A| = 0.
4. Multiplying one row by k multiplies |A| by k; hence |kA| = kⁿ|A| for order n.
5. If a row is a sum of two, the determinant splits as a sum.
6. Adding a multiple of one row to another leaves |A| unchanged.
7. |AB| = |A||B|; for triangular matrices |A| = product of diagonal entries.

**Worked example.** |1 2 3; 4 5 6; 7 8 9|: R₂ → R₂ − R₁, R₃ → R₃ − R₂ gives rows (1 2 3), (3 3 3), (3 3 3) → identical rows 2, 3 ⇒ |A| = 0. Check: 1(45 − 48) − 2(36 − 42) + 3(32 − 35) = −3 + 12 − 9 = 0 ✔.

**Common errors.** Taking |kA| = k|A|; using |A + B| = |A| + |B|; forgetting the sign change when swapping rows.

### 2.8 Minors and cofactors

**Definition.** **Minor** Mᵢⱼ = determinant of the submatrix after deleting row i and column j. **Cofactor** Aᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Key facts**
1. |A| = Σⱼ aᵢⱼAᵢⱼ (expansion along row i).
2. Σⱼ aᵢⱼ Aₖⱼ = 0 for i ≠ k (elements of one row with cofactors of another).

**Worked example.** A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]]. M₁₁ = 24 − 0 = 24, A₁₁ = +24. M₁₂ = 0 − 5 = −5, A₁₂ = −(−5) = 5. M₁₃ = 0 − 4 = −4, A₁₃ = −4. |A| = 1·24 + 2·5 + 3·(−4) = 22 ✔.

**Common errors.** Forgetting (−1)^(i+j); using an element's own row when deleting.

### 2.9 Area of a triangle

**Rule.** Triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃): Area = ½ |x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1| (take absolute value). Three points are **collinear** iff the determinant = 0.

**Worked example.** (0, 0), (4, 0), (0, 3): determinant |0 0 1; 4 0 1; 0 3 1| expanded along row 1 = 1·(4·3 − 0·0) = 12. Area = ½ × 12 = 6 sq units ✔ (½ × 4 × 3).

**Common errors.** Leaving a negative area; omitting the ½; dropping the column of 1s.

### 2.10 Adjoint and inverse

**Definition.** **Adjoint** adj A = transpose of the cofactor matrix.

**Rules**
1. A(adj A) = (adj A)A = |A| I.
2. A⁻¹ = (1/|A|) adj A, |A| ≠ 0.
3. |adj A| = |A|^(n−1); (for 2 × 2 adj A: swap the diagonal, change signs of off-diagonal).
4. |A⁻¹| = 1/|A|.

**Worked example.** A = [[2, 3], [1, 4]]. |A| = 8 − 3 = 5. adj A = [[4, −3], [−1, 2]]. A⁻¹ = (1/5)[[4, −3], [−1, 2]]. Check first row × first column of A: (2·4 + 3·(−1))/5 = 5/5 = 1 ✔.

**Common errors.** Forgetting to transpose the cofactor matrix; dividing by |A| when |A| = 0; switching signs of diagonal rather than off-diagonal in the 2 × 2 case.

> **🧠 Mnemonic — 2 × 2 adjoint shortcut**
> **"Swap the Main, Sign the Other"**
> Swap — leading-diagonal entries
> Sign — change signs of off-diagonal entries
> *Why it sticks:* two verbs, two diagonals.

### 2.11 Consistency and inconsistency

**Definition.** A system AX = B is **consistent** if it has at least one solution, **inconsistent** if it has none.

**Rules** (square system, n unknowns)
1. |A| ≠ 0 ⇒ unique solution X = A⁻¹B (consistent).
2. |A| = 0 and (adj A)B ≠ O ⇒ no solution (inconsistent).
3. |A| = 0 and (adj A)B = O ⇒ either no solution or infinitely many (consistent in the latter case).
4. Homogeneous AX = O always consistent: |A| ≠ 0 ⇒ only trivial solution; |A| = 0 ⇒ non-trivial solutions as well.

**Worked example.** x + y = 2, 2x + 2y = 5. |A| = 1·2 − 1·2 = 0. adj A = [[2, −1], [−2, 1]]; (adj A)B = [2·2 − 5, −2·2 + 5] = [−1, 1] ≠ O ⇒ inconsistent.

**Common errors.** Concluding "no solution" whenever |A| = 0 without testing (adj A)B.

### 2.12 Solution of systems of linear equations in two or three variables by the matrix method

**Rule.** Write AX = B. If |A| ≠ 0, X = A⁻¹B = (1/|A|)(adj A)B.

**Worked example.** 2x + y = 5, x + y = 3. A = [[2, 1], [1, 1]], |A| = 1. A⁻¹ = [[1, −1], [−1, 2]]. X = A⁻¹B = [1·5 − 1·3, −1·5 + 2·3] = [2, 1]. So x = 2, y = 1. Check: 2·2 + 1 = 5 ✔.

**Common errors.** Writing X = BA⁻¹ (order must be A⁻¹B); mismatched variable order in the coefficient matrix.

> **🧠 Mnemonic — Solving AX = B**
> **"Inverse goes in Front"**
> X = A⁻¹B, never BA⁻¹
> *Why it sticks:* pre-multiply both sides — the inverse sits to the left where A sat.

---

## Unit III — Calculus

### 3.1 Continuity and differentiability

**Definition.** f is **continuous at x = a** if lim(x→a) f(x) = f(a), i.e. LHL = RHL = f(a). f is **differentiable at a** if f′(a) = lim(h→0) [f(a + h) − f(a)]/h exists (LHD = RHD).

**Key facts**
1. Differentiable ⇒ continuous; the converse is false (f(x) = |x| at 0).
2. Sum, difference, product, quotient (denominator ≠ 0) and composite of continuous functions are continuous.
3. Polynomials, sin, cos, exponential are continuous everywhere; |x| is continuous everywhere, not differentiable at 0.

**Worked example.** f(x) = 2x + 3 for x ≤ 1, = kx² + 1 for x > 1. Continuity at 1: LHL = 2 + 3 = 5; RHL = k + 1. So k + 1 = 5, k = 4.

**Common errors.** Checking only the limit and not f(a); thinking continuity implies differentiability.

> **🧠 Mnemonic — Three conditions for continuity at a**
> **"LRV"**
> L — Left-hand limit exists
> R — Right-hand limit equals it
> V — Value f(a) equals both
> *Why it sticks:* Left, Right, Value must all agree.

### 3.2 Derivative of composite, implicit and inverse trigonometric functions

**Rules**
1. **Chain rule:** if y = f(u), u = g(x), then dy/dx = (dy/du)(du/dx).
2. **Implicit:** differentiate both sides with respect to x, treating y as y(x), then solve for dy/dx.
3. d/dx (sin⁻¹x) = 1/√(1 − x²); d/dx (cos⁻¹x) = −1/√(1 − x²); d/dx (tan⁻¹x) = 1/(1 + x²); d/dx (cot⁻¹x) = −1/(1 + x²); d/dx (sec⁻¹x) = 1/(|x|√(x² − 1)); d/dx (cosec⁻¹x) = −1/(|x|√(x² − 1)).

**Worked example.** x² + y² = 25 ⇒ 2x + 2y(dy/dx) = 0 ⇒ dy/dx = −x/y. At (3, 4): −3/4. Also d/dx[sin⁻¹(2x)] = 2/√(1 − 4x²).

**Common errors.** Forgetting dy/dx when differentiating y terms; losing the inner derivative in the chain rule.

> **🧠 Mnemonic — Inverse trig derivatives**
> **"Co- means minus"**
> Every "co" function (cos⁻¹, cot⁻¹, cosec⁻¹) has the same derivative as its partner with a minus sign
> *Why it sticks:* the derivatives of cos, cot, cosec in ordinary trig are negative too.

### 3.3 Exponential and logarithmic functions

**Rules**
1. d/dx (eˣ) = eˣ; d/dx (aˣ) = aˣ ln a; d/dx (ln x) = 1/x; d/dx (log_a x) = 1/(x ln a).
2. d/dx (e^f(x)) = e^f(x)·f′(x); d/dx (ln f(x)) = f′(x)/f(x).

**Worked example.** y = e^(3x²). dy/dx = e^(3x²)·6x = 6x e^(3x²). At x = 1: 6e³.

**Common errors.** d/dx(aˣ) = x·a^(x−1) (that is the power rule, wrong here); forgetting ln a.

### 3.4 Logarithmic differentiation

**Method.** For y = [f(x)]^g(x) or long products/quotients, take ln of both sides, differentiate implicitly: (1/y)(dy/dx) = d/dx[ln y], so dy/dx = y · d/dx[ln y].

**Worked example.** y = xˣ. ln y = x ln x. (1/y)y′ = ln x + x·(1/x) = ln x + 1. y′ = xˣ(1 + ln x). At x = 2: 4(1 + 0.693) ≈ 6.77.

**Common errors.** Using the power rule on xˣ; forgetting to multiply by y at the end.

### 3.5 Derivatives in parametric form

**Rule.** If x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt), provided dx/dt ≠ 0.

**Worked example.** x = a cos t, y = a sin t. dy/dt = a cos t, dx/dt = −a sin t. dy/dx = −cot t. At t = π/4: −1.

**Common errors.** Inverting the ratio; differentiating y w.r.t. x directly.

### 3.6 Second-order derivatives

**Definition.** d²y/dx² = d/dx(dy/dx). Parametric: d²y/dx² = [d/dt(dy/dx)]/(dx/dt).

**Worked example.** y = x³ + 2x. y′ = 3x² + 2, y″ = 6x. At x = 2: y″ = 12. For parametric x = t², y = t³: dy/dx = 3t²/2t = 3t/2; d/dt = 3/2; ÷ dx/dt = 2t ⇒ y″ = 3/(4t).

**Common errors.** Dividing by dx/dt only once (parametric); confusing y″ with (y′)².

### 3.7 Rolle's and Lagrange's mean value theorems and their geometric interpretation

**Statements**
1. **Rolle's theorem:** if f is continuous on [a, b], differentiable on (a, b) and f(a) = f(b), then there exists c ∈ (a, b) with f′(c) = 0. Geometric meaning: some tangent is horizontal (parallel to the x-axis).
2. **Lagrange's MVT:** if f is continuous on [a, b] and differentiable on (a, b), then there exists c ∈ (a, b) with f′(c) = [f(b) − f(a)]/(b − a). Geometric meaning: some tangent is parallel to the chord joining (a, f(a)) and (b, f(b)).
3. Rolle's is the special case of MVT with f(a) = f(b).

**Worked example.** f(x) = x² on [1, 3]. f′(c) = 2c; (9 − 1)/(3 − 1) = 4 ⇒ 2c = 4 ⇒ c = 2 ∈ (1, 3) ✔.

**Common errors.** Verifying only the equation and not the three conditions; f(x) = |x| on [−1, 1] satisfies f(a) = f(b) but is not differentiable at 0, so Rolle fails.

> **🧠 Mnemonic — Conditions of Rolle's theorem**
> **"CDE"**
> C — Continuous on [a, b]
> D — Differentiable on (a, b)
> E — Equal ends f(a) = f(b)
> *Why it sticks:* drop the E and you get Lagrange's theorem.

### 3.8 Rate of change

**Rule.** dy/dx is the rate of change of y with respect to x. If x and y both depend on t: dy/dt = (dy/dx)(dx/dt) (related rates).

**Worked example.** The radius of a circle increases at 2 cm/s. Rate of area change when r = 5: A = πr², dA/dt = 2πr·dr/dt = 2π·5·2 = 20π ≈ 62.8 cm²/s.

**Common errors.** Substituting the value of r before differentiating; wrong units.

### 3.9 Increasing and decreasing functions

**Definition.** f is **increasing** on an interval if x₁ < x₂ ⇒ f(x₁) ≤ f(x₂) (strictly: <), **decreasing** if x₁ < x₂ ⇒ f(x₁) ≥ f(x₂).

**Rule.** On an interval (a, b): f′(x) > 0 ⇒ strictly increasing; f′(x) < 0 ⇒ strictly decreasing.

**Worked example.** f(x) = x² − 4x. f′(x) = 2x − 4 > 0 for x > 2 (increasing on (2, ∞)); < 0 for x < 2 (decreasing on (−∞, 2)).

**Common errors.** Reading the sign of f instead of f′; ignoring the domain.

### 3.10 Tangents and normals

**Rules**
1. Slope of tangent at (x₁, y₁) = (dy/dx) at that point = m. Tangent: y − y₁ = m(x − x₁).
2. Normal (perpendicular): slope = −1/m; y − y₁ = −(1/m)(x − x₁).
3. Horizontal tangent: m = 0 (normal vertical); vertical tangent: dy/dx → ∞.

**Worked example.** Tangent and normal to y = x² at (2, 4): m = 2x = 4. Tangent: y − 4 = 4(x − 2) ⇒ 4x − y − 4 = 0. Normal: y − 4 = −(1/4)(x − 2) ⇒ x + 4y − 18 = 0.

**Common errors.** Using the normal's slope for the tangent; evaluating m at the wrong point.

### 3.10A Approximation (differentials)

**Definition.** For y = f(x), the **differential** dy = f′(x)·dx approximates the actual change Δy when Δx = dx is small.

**Key facts**
1. f(x + Δx) ≈ f(x) + f′(x)·Δx.
2. Absolute error = Δy ≈ dy; relative error = dy/y; percentage error = (dy/y) × 100.

**Worked example.** Find √25.3 approximately. Let f(x) = √x, x = 25, Δx = 0.3. f′(x) = 1/(2√x) = 1/10. So √25.3 ≈ 5 + (1/10)(0.3) = 5.03.

**Common errors.** Taking a large Δx (the approximation needs Δx small); forgetting to choose x as a nearby perfect value.

### 3.11 Maxima and minima by first and second derivative tests

**Rules**
1. **Critical point:** f′(c) = 0.
2. **First derivative test:** f′ changes + to − at c ⇒ local maximum; − to + ⇒ local minimum; no change ⇒ neither.
3. **Second derivative test:** f′(c) = 0 and f″(c) < 0 ⇒ local max; f″(c) > 0 ⇒ local min; f″(c) = 0 ⇒ test fails (use the first derivative test).
4. Absolute max/min on [a, b]: compare values at critical points and at the end points.

**Worked example.** f(x) = x³ − 3x. f′ = 3x² − 3 = 0 ⇒ x = ±1. f″ = 6x. f″(1) = 6 > 0 ⇒ local min f(1) = −2. f″(−1) = −6 < 0 ⇒ local max f(−1) = 2.

**Common errors.** Calling every critical point an extremum (x³ at 0); omitting end points for absolute extrema.

> **🧠 Mnemonic — Second derivative test**
> **"Smile = Min, Frown = Max"**
> f″ > 0 (concave up, smile) ⇒ minimum
> f″ < 0 (concave down, frown) ⇒ maximum
> *Why it sticks:* a smiling curve holds a minimum at the bottom of the smile.

### 3.12 Integration as the inverse of differentiation

**Definition.** If d/dx F(x) = f(x), then ∫ f(x) dx = F(x) + C, the **indefinite integral** (C = constant of integration).

**Key facts**
1. ∫ [f + g] dx = ∫ f dx + ∫ g dx; ∫ k f dx = k ∫ f dx.
2. Two antiderivatives of the same function differ by a constant.
3. d/dx ∫ f dx = f(x).

**Worked example.** ∫ (3x² + 2x + 1) dx = x³ + x² + x + C. Check: derivative = 3x² + 2x + 1 ✔.

**Common errors.** Omitting +C; integrating a product as the product of integrals.

### 3.13 Integration by substitution, by partial fractions and by parts

**Rules**
1. **Substitution:** put u = g(x), du = g′(x)dx.
2. **Partial fractions:** proper rational function P/Q: factors (x − a) → A/(x − a); repeated (x − a)² → A/(x − a) + B/(x − a)²; irreducible quadratic (x² + bx + c) → (Ax + B)/(x² + bx + c). If degree P ≥ degree Q, divide first.
3. **By parts:** ∫ u v dx = u ∫ v dx − ∫ (u′ ∫ v dx) dx.
4. ∫ eˣ[f(x) + f′(x)] dx = eˣ f(x) + C.

**Worked examples**
(a) ∫ 2x cos(x²) dx: u = x², du = 2x dx ⇒ sin(x²) + C.
(b) ∫ 1/[(x − 1)(x − 2)] dx: 1/[(x−1)(x−2)] = A/(x−1) + B/(x−2); A = 1/(1−2) = −1, B = 1/(2−1) = 1. Integral = ln|x − 2| − ln|x − 1| + C = ln|(x−2)/(x−1)| + C.
(c) ∫ x eˣ dx: u = x, v = eˣ ⇒ x eˣ − ∫ eˣ dx = (x − 1)eˣ + C.

**Common errors.** Not changing back to x after substitution; skipping the division step for improper fractions; choosing u badly (it should simplify on differentiating).

> **🧠 Mnemonic — Choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the function earliest in ILATE is taken as u (first function).

### 3.14 Integrals of standard forms

**Rules** (+C understood)
1. ∫ xⁿ dx = xⁿ⁺¹/(n + 1) (n ≠ −1); ∫ 1/x dx = ln|x|; ∫ eˣ dx = eˣ; ∫ aˣ dx = aˣ/ln a.
2. ∫ sin x = −cos x; ∫ cos x = sin x; ∫ sec²x = tan x; ∫ cosec²x = −cot x; ∫ sec x tan x = sec x; ∫ cosec x cot x = −cosec x.
3. ∫ tan x = ln|sec x|; ∫ cot x = ln|sin x|; ∫ sec x = ln|sec x + tan x|; ∫ cosec x = ln|cosec x − cot x|.
4. ∫ dx/√(a² − x²) = sin⁻¹(x/a); ∫ dx/(a² + x²) = (1/a) tan⁻¹(x/a); ∫ dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)|; ∫ dx/(a² − x²) = (1/2a) ln|(a + x)/(a − x)|; ∫ dx/√(x² ± a²) = ln|x + √(x² ± a²)|.
5. ∫ √(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a).

**Worked example.** ∫ dx/(x² + 4) = (1/2) tan⁻¹(x/2) + C (a = 2). ∫₀¹ 3x² dx = [x³]₀¹ = 1.

**Common errors.** Missing 1/a factor; confusing the signs in the ± in the log forms.

### 3.15 Definite integral as a limit of a sum

**Definition.** ∫ₐᵇ f(x) dx = lim(n→∞) h [f(a) + f(a + h) + … + f(a + (n−1)h)], where h = (b − a)/n.

**Useful sums:** Σk = n(n+1)/2; Σk² = n(n+1)(2n+1)/6.

**Worked example.** ∫₀² x dx: h = 2/n, sum = h Σ f(kh) = h² Σk (k = 0 to n−1) = (4/n²)·(n−1)n/2 = 2(n−1)/n → 2 as n → ∞. Check: [x²/2]₀² = 2 ✔.

**Common errors.** Using n terms starting at f(a + h) when the formula starts at f(a) (limit unaffected, but must be consistent); forgetting the factor h.

### 3.16 Fundamental theorem of calculus

**Statements**
1. **First FTC:** if A(x) = ∫ₐˣ f(t) dt, with f continuous, then A′(x) = f(x).
2. **Second FTC:** if F′ = f on [a, b], then ∫ₐᵇ f(x) dx = F(b) − F(a).

**Worked example.** ∫₁³ 2x dx = [x²]₁³ = 9 − 1 = 8.

**Common errors.** Reversing the limits (F(a) − F(b)); adding C in a definite integral.

### 3.17 Properties of definite integrals

**Rules**
1. ∫ₐᵇ f dx = ∫ₐᵇ f(t) dt; ∫ₐᵇ = −∫ᵇₐ.
2. ∫ₐᵇ f = ∫ₐᶜ f + ∫ᶜᵇ f (a < c < b).
3. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx.
4. ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.
5. ∫₋ₐᵃ f dx = 2∫₀ᵃ f dx if f even; = 0 if f odd.
6. ∫₀²ᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f(2a − x) = f(x); = 0 if f(2a − x) = −f(x).

**Worked example.** I = ∫₀^(π/2) sin x/(sin x + cos x) dx. By P4 I = ∫ cos x/(cos x + sin x) dx. Add: 2I = ∫₀^(π/2) 1 dx = π/2 ⇒ I = π/4. Also ∫₋₁¹ x³ dx = 0 (odd).

**Common errors.** Applying the even/odd rule to non-symmetric limits; not checking f(−x).

> **🧠 Mnemonic — Even/odd symmetric limits**
> **"Even doubles, Odd zeroes"**
> f(−x) = f(x): 2 × ∫₀ᵃ
> f(−x) = −f(x): 0
> *Why it sticks:* even = pairs up, odd = cancels.

### 3.18 Area under simple curves — lines, circles, parabolas, ellipses

**Rules**
1. Area under y = f(x) from a to b (f ≥ 0): ∫ₐᵇ y dx. Area w.r.t. y-axis: ∫ x dy.
2. Take the modulus when the curve is below the axis.
3. Circle x² + y² = a²: area = πa². Ellipse x²/a² + y²/b² = 1: area = πab. Parabola y² = 4ax, area between the curve and the latus rectum x = a: (8/3)a².

**Worked example.** Area under y = x² from x = 0 to 3: ∫₀³ x² dx = 27/3 = 9. Quarter ellipse (first quadrant) of x²/9 + y²/4 = 1: ¼ × π × 3 × 2 = 3π/2 ≈ 4.71.

**Common errors.** Not multiplying quadrant results by 4; mixing dx and dy limits.

### 3.19 Area between two curves

**Rule.** Area between y = f(x) (upper) and y = g(x) (lower) from a to b: ∫ₐᵇ [f(x) − g(x)] dx. Find the limits by solving f(x) = g(x).

**Worked example.** Between y = x and y = x²: x = x² ⇒ x = 0, 1. Upper curve is y = x on (0, 1). Area = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6.

**Common errors.** Subtracting upper from lower (negative area); missing intersection points.

### 3.20 Order and degree of a differential equation

**Definition.** **Order** = order of the highest derivative present. **Degree** = power of the highest-order derivative, once the equation is a polynomial in the derivatives (free of radicals/fractions in derivatives); not defined if not polynomial in derivatives.

**Worked example.** (d²y/dx²)³ + (dy/dx)⁴ + y = 0 has order 2, degree 3. sin(dy/dx) + y = 0 has order 1, degree not defined.

**Common errors.** Taking the degree from the first-order term; not clearing radicals before reading the degree.

### 3.21 Formation of a differential equation

**Method.** For a family with n arbitrary constants, differentiate n times and eliminate the constants. The resulting equation has order n.

**Worked example.** y = Ax² (one constant A). Differentiate: dy/dx = 2Ax. Eliminate A = y/x²: dy/dx = 2y/x, i.e. x dy/dx = 2y (order 1, one constant).

**Common errors.** Not eliminating all constants; getting the order wrong.

### 3.22 Solution of differential equations by separation of variables

**Method.** If dy/dx = f(x)g(y), write dy/g(y) = f(x)dx and integrate both sides.

**Worked example.** dy/dx = xy. dy/y = x dx ⇒ ln|y| = x²/2 + c ⇒ y = Ke^(x²/2). With y(0) = 2: K = 2.

**Common errors.** Dividing by a variable factor without noting y = 0 may also be a solution; forgetting the constant.

### 3.23 Homogeneous differential equations of first order and first degree

**Definition.** dy/dx = F(x, y) is **homogeneous** if F(λx, λy) = F(x, y) (degree 0), i.e. F is a function of y/x.

**Method.** Put y = vx so dy/dx = v + x dv/dx; separate v and x; integrate; replace v by y/x.

**Worked example.** dy/dx = (x + y)/x = 1 + y/x. With y = vx: v + x v′ = 1 + v ⇒ x dv/dx = 1 ⇒ dv = dx/x ⇒ v = ln|x| + C ⇒ y = x(ln|x| + C).

**Common errors.** Forgetting that dy/dx = v + x dv/dx (not just x dv/dx); skipping the substitution back.

### 3.24 Linear differential equation dy/dx + Py = Q

**Method.** P, Q functions of x. **Integrating factor** IF = e^(∫P dx). Solution: y · IF = ∫ Q · IF dx + C.

**Worked example.** dy/dx + y = x. P = 1, IF = eˣ. y eˣ = ∫ x eˣ dx = (x − 1)eˣ + C ⇒ y = x − 1 + Ce⁻ˣ.

**Common errors.** Not writing the equation in standard form (coefficient of dy/dx must be 1); dropping the IF from the right side.

> **🧠 Mnemonic — Steps for a first-order linear DE**
> **"PIQ"**
> P — identify P
> I — find the Integrating factor e^∫P dx
> Q — multiply Q by IF and integrate
> *Why it sticks:* say "pick" — pick P, pick IF, pick Q.

---

## Unit IV — Vectors and Three-Dimensional Geometry

### 4.1 Vectors and scalars

**Definition.** A **scalar** has magnitude only (mass, speed, time); a **vector** has magnitude and direction (displacement, velocity, force). A vector is written a⃗ or AB⃗ (A = initial point, B = terminal point).

**Key facts**
1. Vectors: a⃗ = x î + y ĵ + z k̂, where î, ĵ, k̂ are unit vectors along the axes.
2. Angle between vectors, scalar multiples and sums are vector operations; speed is a scalar, velocity a vector.

**Worked example.** Classify: 5 kg (scalar), 10 m/s due east (vector), 30 °C (scalar), 20 N downward (vector).

**Common errors.** Treating a vector quantity with only a number; writing AB⃗ = BA⃗ (it is −BA⃗).

### 4.2 Magnitude and direction

**Rule.** For a⃗ = x î + y ĵ + z k̂: |a⃗| = √(x² + y² + z²). The direction is described by the direction cosines (next sub-topic).

**Worked example.** a⃗ = 2î − 3ĵ + 6k̂ ⇒ |a⃗| = √(4 + 9 + 36) = √49 = 7. Unit vector â = a⃗/|a⃗| = (2î − 3ĵ + 6k̂)/7.

**Common errors.** Omitting the square root; using |x| + |y| + |z|.

### 4.3 Direction cosines and ratios

**Definition.** If a vector makes angles α, β, γ with the x-, y-, z-axes, then l = cos α, m = cos β, n = cos γ are its **direction cosines**. Numbers a, b, c proportional to (l, m, n) are **direction ratios**.

**Rules**
1. l² + m² + n² = 1.
2. For a⃗ = x î + y ĵ + z k̂: l = x/|a⃗|, m = y/|a⃗|, n = z/|a⃗|; so (x, y, z) are direction ratios.
3. From ratios a, b, c: l = a/√(a² + b² + c²), etc.

**Worked example.** a⃗ = 2î − 3ĵ + 6k̂, |a⃗| = 7. Direction cosines (2/7, −3/7, 6/7). Check: 4/49 + 9/49 + 36/49 = 1 ✔.

**Common errors.** Believing direction cosines are unique for a line (they come in ± pairs); forgetting normalisation.

> **🧠 Mnemonic — Direction cosines identity**
> **"lmn squared makes one"**
> l² + m² + n² = 1 (cos²α + cos²β + cos²γ = 1)
> *Why it sticks:* like the unit vector (l, m, n) — its length is 1.

### 4.4 Equal, unit, zero, parallel and collinear vectors

**Definitions**
1. **Equal:** same magnitude and direction. **Unit:** magnitude 1. **Zero:** magnitude 0 (no definite direction).
2. **Parallel (collinear) vectors:** a⃗ = λ b⃗ for some scalar λ; same line of action or parallel lines.
3. **Free vectors:** can be moved parallel to themselves. **Negative** of a⃗ is −a⃗.

**Worked example.** a⃗ = 2î + 4ĵ − 6k̂ and b⃗ = î + 2ĵ − 3k̂: a⃗ = 2b⃗, so parallel. Three points A, B, C are collinear if AB⃗ = λ BC⃗.

**Common errors.** Calling vectors with the same magnitude "equal"; forgetting parallel includes opposite directions (λ < 0).

### 4.5 Position vector and section formula

**Definition.** The **position vector** of P(x, y, z) relative to the origin O is OP⃗ = x î + y ĵ + z k̂. AB⃗ = position vector of B − position vector of A.

**Section formula.** Point R dividing AB in the ratio m : n:
- Internally: r⃗ = (m b⃗ + n a⃗)/(m + n)
- Externally: r⃗ = (m b⃗ − n a⃗)/(m − n)
- Midpoint: r⃗ = (a⃗ + b⃗)/2.

**Worked example.** a⃗ = î + 2ĵ, b⃗ = 4î + 5ĵ. Point dividing in 1 : 2 internally: r⃗ = (1·b⃗ + 2·a⃗)/3 = (4î + 5ĵ + 2î + 4ĵ)/3 = (6î + 9ĵ)/3 = 2î + 3ĵ.

**Common errors.** Swapping m and n (ratio m : n means m is next to B's weight); external formula sign.

> **🧠 Mnemonic — Section formula weights**
> **"Opposite weights: m goes with b, n goes with a"**
> r⃗ = (m b⃗ + n a⃗)/(m + n)
> *Why it sticks:* each weight multiplies the opposite end's vector; m = 1, n = 2 puts R closer to A.

### 4.6 Addition of vectors

**Rules**
1. **Triangle law:** AB⃗ + BC⃗ = AC⃗. **Parallelogram law:** the diagonal gives the sum.
2. Component form: (a₁î + a₂ĵ + a₃k̂) + (b₁î + b₂ĵ + b₃k̂) = (a₁ + b₁)î + (a₂ + b₂)ĵ + (a₃ + b₃)k̂.
3. Commutative, associative; a⃗ + 0⃗ = a⃗; a⃗ + (−a⃗) = 0⃗.
4. |a⃗ + b⃗| ≤ |a⃗| + |b⃗| (triangle inequality).

**Worked example.** (2î + 3ĵ − k̂) + (î − 2ĵ + 4k̂) = 3î + ĵ + 3k̂; magnitude √(9 + 1 + 9) = √19.

**Common errors.** Adding magnitudes instead of vectors.

### 4.7 Multiplication by a scalar

**Rules.** λ a⃗ has magnitude |λ||a⃗|; same direction if λ > 0, opposite if λ < 0. Component form: λ(x î + y ĵ + z k̂) = λx î + λy ĵ + λz k̂. Unit vector in direction of a⃗: a⃗/|a⃗|. A vector of magnitude m along a⃗: m a⃗/|a⃗|.

**Worked example.** Vector of magnitude 14 along a⃗ = 2î + 3ĵ + 6k̂ (|a⃗| = 7): 14·a⃗/7 = 2a⃗ = 4î + 6ĵ + 12k̂.

**Common errors.** Forgetting to divide by |a⃗| to obtain the unit vector.

### 4.8 Scalar (dot) product and projection

**Definition.** a⃗ · b⃗ = |a⃗||b⃗| cos θ (θ = angle between, 0 ≤ θ ≤ π). In components: a₁b₁ + a₂b₂ + a₃b₃.

**Rules**
1. a⃗ · b⃗ = b⃗ · a⃗; a⃗ · a⃗ = |a⃗|²; î·î = ĵ·ĵ = k̂·k̂ = 1; î·ĵ = ĵ·k̂ = k̂·î = 0.
2. a⃗ ⟂ b⃗ ⇔ a⃗ · b⃗ = 0 (non-zero vectors).
3. cos θ = (a⃗·b⃗)/(|a⃗||b⃗|).
4. **Projection** of a⃗ on b⃗ = (a⃗·b⃗)/|b⃗|; vector projection = [(a⃗·b⃗)/|b⃗|²] b⃗.

**Worked example.** a⃗ = î + 2ĵ + 3k̂, b⃗ = 2î − ĵ + k̂. a⃗·b⃗ = 2 − 2 + 3 = 3. |b⃗| = √6. Projection of a⃗ on b⃗ = 3/√6 = √6/2 ≈ 1.22. cos θ = 3/(√14·√6) = 3/√84.

**Common errors.** Mixing up dot and cross product results (scalar vs vector); wrong denominator for projection (|b⃗|, not |a⃗|).

> **🧠 Mnemonic — Dot vs cross**
> **"Dot → Scalar (cos); Cross → vector (sin)"**
> a⃗·b⃗ = |a||b| cos θ (number)
> a⃗×b⃗ = |a||b| sin θ n̂ (vector)
> *Why it sticks:* "dot" is a tiny point — a plain number; "cross" is a direction arrow pointing out of the plane.

### 4.9 Vector (cross) product

**Definition.** a⃗ × b⃗ = |a⃗||b⃗| sin θ n̂, where n̂ is the unit vector perpendicular to both, direction by the right-hand rule. In determinant form:
a⃗ × b⃗ = | î ĵ k̂ ; a₁ a₂ a₃ ; b₁ b₂ b₃ |.

**Rules**
1. a⃗ × b⃗ = −(b⃗ × a⃗); a⃗ × a⃗ = 0⃗; parallel vectors have zero cross product.
2. î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ.
3. |a⃗ × b⃗| = area of the parallelogram with adjacent sides a⃗, b⃗; area of the triangle = ½|a⃗ × b⃗|.
4. Unit vector perpendicular to both: ±(a⃗×b⃗)/|a⃗×b⃗|.

**Worked example.** a⃗ = î + 2ĵ + 3k̂, b⃗ = 2î + ĵ + k̂. a⃗×b⃗ = î(2·1 − 3·1) − ĵ(1·1 − 3·2) + k̂(1·1 − 2·2) = −î + 5ĵ − 3k̂. Magnitude √(1 + 25 + 9) = √35 ≈ 5.92 = parallelogram area.

**Common errors.** Sign of the ĵ term; claiming a⃗×b⃗ = b⃗×a⃗.

> **🧠 Mnemonic — Cyclic order of î ĵ k̂**
> **"i j k, j k i, k i j: forward is +, backward is −"**
> î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ
> ĵ×î = −k̂, etc.
> *Why it sticks:* going around the clock i→j→k is positive.

### 4.10 Direction cosines and ratios of a line

**Rules**
1. Direction cosines of a line (l, m, n) with l² + m² + n² = 1; a line has two sets (±).
2. Line through P(x₁, y₁, z₁) and Q(x₂, y₂, z₂): direction ratios (x₂ − x₁, y₂ − y₁, z₂ − z₁).
3. Axes: x-axis (1, 0, 0), y-axis (0, 1, 0), z-axis (0, 0, 1).

**Worked example.** P(1, 2, 3), Q(3, −1, 9): ratios (2, −3, 6); √(4 + 9 + 36) = 7 ⇒ direction cosines (2/7, −3/7, 6/7).

**Common errors.** Using coordinates instead of differences; forgetting to normalise.

### 4.11 Equation of a line through a point and through two points

**Rules**
1. Vector form (through a⃗, parallel to b⃗): r⃗ = a⃗ + λ b⃗.
2. Cartesian: (x − x₁)/a = (y − y₁)/b = (z − z₁)/c, where (a, b, c) are direction ratios.
3. Through two points a⃗ and b⃗: r⃗ = a⃗ + λ(b⃗ − a⃗); Cartesian: (x − x₁)/(x₂ − x₁) = (y − y₁)/(y₂ − y₁) = (z − z₁)/(z₂ − z₁).

**Worked example.** Line through (1, 2, 3) and (3, 4, 7): ratios (2, 2, 4). Equation: (x − 1)/2 = (y − 2)/2 = (z − 3)/4.

**Common errors.** Mismatched points and ratios; using the sum instead of the difference of points.

### 4.12 Angle between two lines

**Rules**
1. Lines r⃗ = a⃗₁ + λb⃗₁ and r⃗ = a⃗₂ + μb⃗₂: cos θ = |b⃗₁·b⃗₂|/(|b⃗₁||b⃗₂|).
2. Direction ratios (a₁, b₁, c₁) and (a₂, b₂, c₂): cos θ = |a₁a₂ + b₁b₂ + c₁c₂|/[√(a₁² + b₁² + c₁²)·√(a₂² + b₂² + c₂²)].
3. Perpendicular ⇔ a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel ⇔ a₁/a₂ = b₁/b₂ = c₁/c₂.

**Worked example.** (1, 1, 2) and (1, −1, 1): dot = 1 − 1 + 2 = 2; magnitudes √6 and √3; cos θ = 2/√18 = 2/(3√2) = √2/3.

**Common errors.** Forgetting the modulus (acute angle between lines); using points instead of direction ratios.

### 4.13 Shortest distance between two lines

**Rules.** For r⃗ = a⃗₁ + λb⃗₁ and r⃗ = a⃗₂ + μb⃗₂ (skew lines):
d = |(b⃗₁ × b⃗₂)·(a⃗₂ − a⃗₁)| / |b⃗₁ × b⃗₂|.
For parallel lines (b⃗₁ ∥ b⃗₂ = b⃗): d = |b⃗ × (a⃗₂ − a⃗₁)|/|b⃗|. Lines intersect if d = 0.

**Worked example.** L₁: r⃗ = (î + ĵ) + λ(2î − ĵ + k̂); L₂: r⃗ = (2î + ĵ − k̂) + μ(3î − 5ĵ + 2k̂). b⃗₁×b⃗₂ = î(−2 + 5) − ĵ(4 − 3) + k̂(−10 + 3) = 3î − ĵ − 7k̂, magnitude √(9 + 1 + 49) = √59. a⃗₂ − a⃗₁ = î − k̂. Dot = 3 + 7 = 10. d = 10/√59 ≈ 1.30.

**Common errors.** Omitting the modulus; using b⃗₁·b⃗₂ instead of b⃗₁×b⃗₂.

### 4.14 Coplanarity

**Rule.** Two lines are coplanar iff the shortest distance is zero, i.e. (a⃗₂ − a⃗₁)·(b⃗₁ × b⃗₂) = 0. In Cartesian form:
| x₂−x₁ y₂−y₁ z₂−z₁ ; a₁ b₁ c₁ ; a₂ b₂ c₂ | = 0.

**Worked example.** Lines through (0,0,0) with ratios (1,2,3) and through (1,2,3) with ratios (2,4,6) (parallel): determinant rows (1,2,3), (1,2,3), (2,4,6) has identical/proportional rows ⇒ 0 ⇒ coplanar.

**Common errors.** Assuming non-parallel lines are always coplanar (skew lines are not).

### 4.15 Equation of a plane

**Rules**
1. Normal form: r⃗·n̂ = d (d = distance from origin, n̂ unit normal). Cartesian: lx + my + nz = d.
2. Through a⃗ with normal n⃗: (r⃗ − a⃗)·n⃗ = 0; Cartesian: A(x − x₁) + B(y − y₁) + C(z − z₁) = 0.
3. General form: Ax + By + Cz + D = 0 (normal ratios A, B, C).
4. Intercept form: x/a + y/b + z/c = 1.
5. Through three non-collinear points: determinant |x−x₁ y−y₁ z−z₁ ; x₂−x₁ y₂−y₁ z₂−z₁ ; x₃−x₁ y₃−y₁ z₃−z₁| = 0.

**Worked example.** Plane through (1, 2, 3) with normal 2î + 3ĵ − k̂: 2(x − 1) + 3(y − 2) − 1(z − 3) = 0 ⇒ 2x + 3y − z − 5 = 0 (−2 − 6 + 3 = −5).

**Common errors.** Using direction ratios of a line in place of the normal; forgetting to normalise when reading the origin distance.

### 4.16 Angle between planes and between a line and a plane

**Rules**
1. Between planes n⃗₁·r⃗ = d₁ and n⃗₂·r⃗ = d₂ (normals n⃗₁, n⃗₂): cos θ = |n⃗₁·n⃗₂|/(|n⃗₁||n⃗₂|). Perpendicular ⇔ n⃗₁·n⃗₂ = 0; parallel ⇔ n⃗₁ ∥ n⃗₂.
2. Between line r⃗ = a⃗ + λb⃗ and plane r⃗·n⃗ = d: sin θ = |b⃗·n⃗|/(|b⃗||n⃗|). Line ∥ plane ⇔ b⃗·n⃗ = 0.

**Worked example.** Planes 2x + y − 2z = 5 and 3x − 6y − 2z = 7. n⃗₁ = (2, 1, −2), n⃗₂ = (3, −6, −2). Dot = 6 − 6 + 4 = 4; |n⃗₁| = 3, |n⃗₂| = 7. cos θ = 4/21.

**Common errors.** Using cos for the line-plane angle (it is sin); omitting modulus.

> **🧠 Mnemonic — Which trig function?**
> **"Plane–Plane Cos, Line–Plane Sin"**
> Plane–plane: normals ⇒ cos θ
> Line–plane: line vs normal is the complement ⇒ sin θ
> *Why it sticks:* a line parallel to the plane has zero dot with the normal; sin 0 = 0.

### 4.17 Distance of a point from a plane

**Rules**
1. Point P(x₁, y₁, z₁), plane Ax + By + Cz + D = 0: d = |Ax₁ + By₁ + Cz₁ + D|/√(A² + B² + C²).
2. Vector form: d = |(a⃗ − p⃗)·n⃗|/|n⃗| for plane (r⃗ − p⃗)·n⃗ = 0.
3. Distance between parallel planes Ax+By+Cz+D₁ = 0 and Ax+By+Cz+D₂ = 0: |D₁ − D₂|/√(A²+B²+C²).

**Worked example.** Point (1, 2, 3) from 2x − y + 2z − 4 = 0: |2 − 2 + 6 − 4|/√(4 + 1 + 4) = 2/3.

**Common errors.** Not moving D to the left side; omitting the square root.

---

## Unit V — Linear Programming

### 5.1 Terminology — constraints, objective function, optimisation

**Definition.** A **linear programming problem (LPP)** optimises (maximises or minimises) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities) and **non-negativity restrictions** x ≥ 0, y ≥ 0. **Optimisation** means finding the maximum or minimum value of Z.

**Key facts**
1. **Decision variables** x, y represent quantities to decide.
2. Constraints come from limited resources: ≤ for resources, ≥ for requirements.
3. Typical problems: manufacturing (profit), diet (cost), transportation.

**Worked example (formulation).** A firm makes A (profit ₹40) and B (profit ₹30). A needs 2 h, B needs 1 h of machine time; 100 h available. Max Z = 40x + 30y subject to 2x + y ≤ 100, x, y ≥ 0.

**Common errors.** Omitting x, y ≥ 0; mixing the inequality direction.

### 5.2 Graphical method for problems in two variables

**Method**
1. Draw each constraint line (replace ≤ by =), shade the correct half-plane (test (0, 0)).
2. Identify the **feasible region** (common shading).
3. Find the corner points.
4. Evaluate Z at each corner; the optimum is at a corner (**corner point theorem**).
5. Unbounded region: see 5.4 (half-plane test).

**Worked example.** Max Z = 3x + 2y; x + y ≤ 4, x ≤ 3, x, y ≥ 0. Corners: (0, 0), (3, 0), (3, 1), (0, 4). Z: 0, 9, 9 + 2 = 11, 8. Maximum Z = 11 at (3, 1).

**Common errors.** Choosing the wrong side of the line; reading the maximum at the origin without evaluating.

> **🧠 Mnemonic — Steps of the graphical method**
> **"GFCE"**
> G — Graph the constraints
> F — Find the feasible region
> C — Corner points
> E — Evaluate Z at each
> *Why it sticks:* "Get Fast Correct Estimates".

### 5.3 Feasible and infeasible regions

**Definition.** The **feasible region** is the common region satisfying all constraints and non-negativity; it is convex. If no point satisfies all constraints, the region is **infeasible** (empty) and the LPP has no solution.

**Worked example.** x + y ≥ 5 together with x + y ≤ 2: no common region ⇒ infeasible.

**Common errors.** Assuming a non-empty shading always exists.

### 5.4 Bounded and unbounded regions

**Definition.** A feasible region is **bounded** if it can be enclosed in a circle; otherwise **unbounded**.

**Rules**
1. Bounded: Z has both max and min, at corner points.
2. Unbounded: a max/min exists only if the open half-plane aX + bY > M (or < m) has no point in common with the feasible region.

**Worked example.** Min Z = x + y; x + 2y ≥ 4, x ≥ 0, y ≥ 0 gives corners (4, 0), (0, 2): Z = 4, 2. Is 2 the minimum? Check x + y < 2 against x + 2y ≥ 4: with x, y ≥ 0, x + 2y ≤ 2(x + y) < 4, so no common point. So min Z = 2 at (0, 2).

**Common errors.** Reporting corner values for an unbounded region without the half-plane test.

### 5.5 Feasible, infeasible and optimal solutions

**Definition.** A **feasible solution** is any point in the feasible region. An **infeasible solution** is a point outside it. An **optimal solution** is a feasible solution giving the optimum Z.

**Key facts**
1. If two corner points give the same optimal Z, every point on the line segment joining them is optimal (infinitely many optimal solutions).
2. The optimum, if it exists, occurs at a corner point.

**Worked example.** Max Z = 2x + 2y on a region with corners (0, 3), (3, 0), (0, 0): Z = 6, 6, 0. Both (0, 3) and (3, 0) optimal, as are all points on x + y = 3 in the region.

**Common errors.** Declaring a single optimal point when two corners tie.

---


## Unit VI — Probability

### 6.1 Conditional probability

**Definition.** The **conditional probability** of E given F (with P(F) ≠ 0) is P(E|F) = P(E ∩ F)/P(F).

**Key facts**
1. 0 ≤ P(E|F) ≤ 1; P(S|F) = 1; P(E′|F) = 1 − P(E|F).
2. P((E ∪ G)|F) = P(E|F) + P(G|F) − P((E ∩ G)|F).
3. P(E|F) ≠ P(F|E) in general.

**Worked example.** Two dice thrown. E = sum 8, F = first die shows 5. F: 6 outcomes; E ∩ F: (5, 3) only = 1. P(E|F) = (1/36)/(6/36) = 1/6.

**Common errors.** Dividing by P(E) instead of P(F); mixing up P(E|F) and P(F|E).

### 6.2 Multiplication theorem

**Rules**
1. P(E ∩ F) = P(E)·P(F|E) = P(F)·P(E|F).
2. For three events: P(E ∩ F ∩ G) = P(E)·P(F|E)·P(G|E ∩ F).

**Worked example.** Bag has 4 red, 6 blue balls. Two drawn without replacement. P(both red) = (4/10)(3/9) = 12/90 = 2/15.

**Common errors.** Using the same denominator (10) twice (that is with replacement).

### 6.3 Independent events

**Definition.** E and F are **independent** if P(E ∩ F) = P(E)P(F) (equivalently P(E|F) = P(E)).

**Key facts**
1. If E, F independent then E and F′, E′ and F, E′ and F′ are independent.
2. Three events are mutually independent if all pairwise products hold and P(E∩F∩G) = P(E)P(F)P(G).
3. Independent ≠ mutually exclusive: for non-zero probabilities, mutually exclusive events are dependent.

**Worked example.** P(A) = 0.4, P(B) = 0.5, P(A ∩ B) = 0.2: P(A)P(B) = 0.2 ⇒ independent. P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.7.

**Common errors.** Mixing up independent with mutually exclusive.

### 6.4 Total probability

**Definition.** Events E₁, …, Eₙ form a **partition** of S if they are mutually exclusive, exhaustive and P(Eᵢ) > 0.

**Rule.** P(A) = Σ P(Eᵢ) P(A|Eᵢ).

**Worked example.** Bag I: 3 red, 4 black; Bag II: 5 red, 6 black. A bag is chosen at random, a ball drawn. P(red) = ½(3/7) + ½(5/11) = 3/14 + 5/22 = (33 + 35)/154 = 68/154 = 34/77.

**Common errors.** Forgetting the probability of choosing each bag.

### 6.5 Bayes' theorem

**Rule.** P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ) / Σⱼ P(Eⱼ)P(A|Eⱼ). The P(Eᵢ) are **priors**; P(Eᵢ|A) are **posteriors**.

**Worked example.** Continuing 6.4: given the ball is red, probability it came from Bag I = (1/2 × 3/7) = 3/14 = 33/154; total 68/154. P = 33/68 ≈ 0.485.

**Common errors.** Not dividing by total probability; using P(A|E) as the answer.

> **🧠 Mnemonic — Bayes' formula**
> **"Part over Whole"**
> Numerator — the path through the chosen cause Eᵢ
> Denominator — sum of all paths to A (total probability)
> *Why it sticks:* like a tree: share of the branches that reach A that pass through Eᵢ.

### 6.6 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function on the sample space. Its **probability distribution** lists values x₁, …, xₙ with probabilities p₁, …, pₙ where pᵢ ≥ 0 and Σpᵢ = 1.

**Worked example.** Two coins; X = number of heads. P(X = 0) = 1/4, P(1) = 2/4, P(2) = 1/4. Sum = 1 ✔.

**Common errors.** Probabilities that do not sum to 1; confusing X with the outcome itself.

### 6.7 Mean and variance of a random variable

**Rules**
1. Mean E(X) = μ = Σ xᵢpᵢ.
2. Variance Var(X) = Σ xᵢ²pᵢ − μ² = E(X²) − [E(X)]²; standard deviation σ = √Var(X).

**Worked example.** From 6.6: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1. E(X²) = 0 + 1/2 + 4/4 = 3/2. Var = 3/2 − 1 = 1/2.

**Common errors.** Forgetting to subtract μ²; squaring probabilities.

### 6.8 Bernoulli trials and binomial distribution

**Definition.** **Bernoulli trials**: finite number n of independent trials, each with two outcomes (success/failure) and constant success probability p (q = 1 − p). X = number of successes follows B(n, p).

**Rules**
1. P(X = r) = ⁿCᵣ pʳ q^(n−r), r = 0, 1, …, n.
2. Mean = np; Variance = npq; SD = √(npq).

**Worked example.** A fair coin is tossed 4 times; P(exactly 3 heads) = ⁴C₃ (½)³(½)¹ = 4 × 1/16 = 1/4. Mean = 4 × ½ = 2; Var = 4 × ½ × ½ = 1.

**Common errors.** Using p for the failure term; overlooking the trials must be independent with fixed p (e.g. drawing without replacement is not binomial).

> **🧠 Mnemonic — Conditions for Bernoulli trials**
> **"FITS"**
> F — Fixed number of trials
> I — Independent trials
> T — Two outcomes only
> S — Same probability of success
> *Why it sticks:* the binomial model "fits" only if all four hold.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Equivalence relation | RST | Reflexive, Symmetric, Transitive |
| 2 | One-one vs onto | Injection / Surjection | Injective — no two inputs share an output; Surjective — every codomain element is hit |
| 3 | Inverse of composite | Socks and Shoes | (gof)⁻¹ = f⁻¹og⁻¹ — undo in reverse order |
| 4 | Properties of a binary operation | CCAII | Closure, Commutative, Associative, Identity, Inverse |
| 5 | Ranges of inverse trig | Sin, Tan, Cosec go right-of-zero-to-left; Cos, Cot, Sec go 0 to π | sin⁻¹, tan⁻¹, cosec⁻¹: −π/2 to π/2; cos⁻¹, cot⁻¹, sec⁻¹: 0 to π |
| 6 | Complementary inverse pairs | Co-functions add to a right angle | sin⁻¹+cos⁻¹ = tan⁻¹+cot⁻¹ = sec⁻¹+cosec⁻¹ = π/2 |
| 7 | Order of a matrix | RC Cola | Rows × Columns |
| 8 | Matrix multiplication rule | Row meets Column | Row i of A with column j of B, multiply and add |
| 9 | Cofactor sign pattern | Chessboard | + − + / − + − / + − + |
| 10 | 2 × 2 adjoint | Swap the Main, Sign the Other | Swap diagonal, change off-diagonal signs |
| 11 | Solving AX = B | Inverse goes in Front | X = A⁻¹B |
| 12 | Continuity at a point | LRV | Left limit, Right limit, Value |
| 13 | Inverse trig derivatives | Co- means minus | cos⁻¹, cot⁻¹, cosec⁻¹ derivatives carry a minus sign |
| 14 | Rolle's theorem conditions | CDE | Continuous, Differentiable, Equal ends |
| 15 | Second derivative test | Smile = Min, Frown = Max | f″ > 0 min; f″ < 0 max |
| 16 | Integration by parts choice | ILATE | Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential |
| 17 | Even/odd symmetric limits | Even doubles, Odd zeroes | even: 2∫₀ᵃ; odd: 0 |
| 18 | First-order linear DE | PIQ | P, Integrating factor, Q |
| 19 | Direction cosines identity | lmn squared makes one | l² + m² + n² = 1 |
| 20 | Section formula weights | Weights cross over | r = (m b + n a)/(m + n) |
| 21 | Dot vs cross | Dot = scalar cos; Cross = vector sin | a·b = \|a\|\|b\|cos θ; a×b = \|a\|\|b\|sin θ n̂ |
| 22 | Cross product of unit vectors | i j k cyclic | î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ |
| 23 | Angle formulas | Plane–Plane Cos, Line–Plane Sin | normals ⇒ cos θ; line vs normal ⇒ sin θ |
| 24 | Graphical LPP steps | GFCE | Graph, Feasible region, Corners, Evaluate |
| 25 | Bayes' formula | Part over Whole | Chosen path ÷ sum of all paths to A |
| 26 | Bernoulli trials conditions | FITS | Fixed n, Independent, Two outcomes, Same p |

---

## Sources
SCERT Kerala *Mathematics — Part I and Part II*, Class XII (KBPS); NCERT Mathematics Part I and II, Class XII for standard results. Parent syllabus: `../LD_Class-12_Science-PCM.md` §3.3.
