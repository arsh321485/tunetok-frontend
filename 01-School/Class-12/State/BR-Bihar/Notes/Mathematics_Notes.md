---
notes_for: school|BR|Class-12|Science-PCM
board: BSEB (Bihar School Examination Board)
level: Class 12 (Intermediate / Senior Secondary), Science PCM
subject: Mathematics
textbook: NCERT Mathematics Part I and Part II, Class XII (rationalised edition), as adopted by BSEB
session: 2026-27
mnemonic_count: 59
last_written: 2026-10-16
adapted_from: State/AS-Assam/Notes/Mathematics_Notes.md
---

# Bihar (BSEB) Class 12 — Mathematics: Complete Study Notes
*Based on the syllabus in `../BR_Class-12_Science-PCM.md` §3.3 · Textbook: NCERT Mathematics Part I and II, Class XII (rationalised edition) · 100-mark theory, 3 hours, no practical*

> **Adaptation note.** Based on `../BR_Class-12_Science-PCM.md` §3.3 (BSEB, 100 marks, no practical). Content follows the NCERT Class XII course; adapted from the Assam edition. Official BSEB unit-wise marks are not published.

## How to use these notes
Each of the 13 syllabus units is a `##` section; each sub-topic named in the syllabus is a `###`. Every sub-topic follows Definition / Key facts / Rules / Worked example / Common errors, with a boxed mnemonic block wherever a list or sequence exists. The syllabus says "rationalised scope" for several items; the notes follow the rationalised NCERT edition. > ⚠️ Unverified — unit-wise mark weightage is in the council's own PDF and is not reproduced here.

---

## Unit 1 — Relations & Functions

### 1.1 Types of relations

**Definition.** A **relation** R from set A to set B is a subset of A × B. A relation on A is a subset of A × A.

**Key facts**
1. **Empty relation:** R = ∅ (no element related to any). **Universal relation:** R = A × A.
2. **Reflexive:** (a, a) ∈ R for all a ∈ A.
3. **Symmetric:** (a, b) ∈ R ⇒ (b, a) ∈ R.
4. **Transitive:** (a, b) ∈ R and (b, c) ∈ R ⇒ (a, c) ∈ R.
5. If |A| = n, the number of relations on A is 2^(n²).

**Worked example.** On A = {1, 2, 3}, R = {(1,1), (2,2), (3,3), (1,2)}. Reflexive (all three diagonal pairs present). Not symmetric: (1,2) is in R but (2,1) is not. Transitive: the only chain is (1,1),(1,2) giving (1,2), which is present.

**Common errors.** Saying the empty relation on a non-empty set is reflexive (it is not; it is symmetric and transitive vacuously). Checking symmetry only for some pairs.

> **🧠 Mnemonic — properties of a relation**
> **RST**
> R — Reflexive (a, a)
> S — Symmetric (a, b) gives (b, a)
> T — Transitive (a, b), (b, c) gives (a, c)
> *Why it sticks:* "RST" is the order the textbook tests them.

### 1.2 Equivalence relations

**Definition.** A relation that is **reflexive, symmetric and transitive** is an **equivalence relation**.

**Key facts**
1. An equivalence relation partitions A into disjoint **equivalence classes**; [a] = {x ∈ A : (x, a) ∈ R}.
2. Standard examples: equality on a set; "is congruent to" for triangles; a ≡ b (mod n) on integers; "has the same remainder".

**Worked example.** On Z, R = {(a, b) : a − b is divisible by 3}. Reflexive: a − a = 0 is divisible. Symmetric: if 3 | (a − b) then 3 | (b − a). Transitive: 3 | (a − b) and 3 | (b − c) gives 3 | (a − c). So R is an equivalence relation with three classes [0], [1], [2].

**Common errors.** Proving only two of the three properties; writing "|a − b| < 2" style relations and assuming transitivity (it fails).

> **🧠 Mnemonic — equivalence relation**
> **RST = Equivalence**
> All three of R, S, T must hold; one missing means no equivalence.
> *Why it sticks:* an equivalence relation is the "complete RST" set.

### 1.3 One-one and onto functions

**Definition.** A **function** f : A → B assigns to each element of A exactly one element of B. f is **one-one (injective)** if f(x₁) = f(x₂) ⇒ x₁ = x₂. f is **onto (surjective)** if every element of B is an image, i.e. range = codomain. **Bijective** = one-one and onto.

**Key facts**
1. Horizontal-line test: one-one if every horizontal line cuts the graph at most once.
2. If |A| = m, |B| = n: number of functions = nᵐ; one-one functions = ⁿPₘ (n ≥ m); bijections (m = n) = n!.
3. A finite set function that is one-one is onto iff |A| = |B|.

**Worked example.** f : R → R, f(x) = 3x + 5. One-one: 3x₁ + 5 = 3x₂ + 5 ⇒ x₁ = x₂. Onto: for y, take x = (y − 5)/3 ∈ R. So f is bijective. By contrast f(x) = x² on R is neither (f(2) = f(−2); −1 has no preimage).

**Common errors.** Forgetting to state the codomain when testing "onto". Treating a many-one function as invalid.

> **🧠 Mnemonic — injective vs surjective**
> **"One-one = In-ject, Onto = Sur-jective (Sur = over, covers all)"**
> I — Injective: each Input has its own Image
> S — Surjective: Spreads over the whole codomain
> *Why it sticks:* "onto" covers the target like a sheet over a bed.

### 1.4 Composition of functions

**Definition.** For f : A → B and g : B → C, the **composition** g∘f : A → C is (g∘f)(x) = g(f(x)).

**Key facts**
1. Composition is generally **not commutative**: g∘f ≠ f∘g.
2. It is associative: (h∘g)∘f = h∘(g∘f).
3. f invertible ⇔ f bijective; then f⁻¹∘f = I_A and f∘f⁻¹ = I_B. (g∘f)⁻¹ = f⁻¹∘g⁻¹.
4. If g∘f is one-one then f is one-one; if g∘f is onto then g is onto.

**Worked example.** f(x) = 2x, g(x) = x + 3 on R. (g∘f)(x) = 2x + 3; (f∘g)(x) = 2x + 6. Different, so not commutative. Inverse of f(x) = 2x + 3: y = 2x + 3 ⇒ f⁻¹(y) = (y − 3)/2.

**Common errors.** Applying the functions in the wrong order (g∘f means f first). Writing (g∘f)⁻¹ = g⁻¹∘f⁻¹ (order reverses).

> **🧠 Mnemonic — inverse of a composition**
> **"Socks and shoes"**
> Put on socks, then shoes; undo by removing shoes first, then socks.
> So (g∘f)⁻¹ = f⁻¹∘g⁻¹.
> *Why it sticks:* real-life order reversal.

---

## Unit 2 — Inverse Trigonometric Functions

### 2.1 Domain

**Definition.** The **inverse trigonometric functions** are defined on the restricted branches of the trigonometric functions where these are bijective.

**Key facts (domains)**
| Function | Domain |
|---|---|
| sin⁻¹ x | [−1, 1] |
| cos⁻¹ x | [−1, 1] |
| tan⁻¹ x | R |
| cot⁻¹ x | R |
| sec⁻¹ x | R − (−1, 1), i.e. |x| ≥ 1 |
| cosec⁻¹ x | R − (−1, 1), i.e. |x| ≥ 1 |

**Worked example.** Domain of sin⁻¹(2x − 1): −1 ≤ 2x − 1 ≤ 1 ⇒ 0 ≤ x ≤ 1.

**Common errors.** Confusing sin⁻¹x with 1/sin x. Giving domain of sec⁻¹ as [−1, 1].

> **🧠 Mnemonic — domains**
> **"Sine/Cos need |x| ≤ 1; Sec/Cosec need |x| ≥ 1; Tan/Cot take all"**
> Reciprocal pairs flip: sin/cosec and cos/sec swap the inside and outside of (−1, 1).
> *Why it sticks:* a function and its reciprocal use complementary parts of the number line.

### 2.2 Range

**Definition.** The **range** of an inverse trigonometric function is the set of angles it returns.

**Key facts**
| Function | Range |
|---|---|
| sin⁻¹ x | [−π/2, π/2] |
| cos⁻¹ x | [0, π] |
| tan⁻¹ x | (−π/2, π/2) |
| cot⁻¹ x | (0, π) |
| sec⁻¹ x | [0, π] − {π/2} |
| cosec⁻¹ x | [−π/2, π/2] − {0} |

**Worked example.** Range of 2 cos⁻¹x is [0, 2π].

**Common errors.** Using [0, π] for sin⁻¹. Including the excluded point π/2 or 0.

> **🧠 Mnemonic — which interval for which**
> **"Co-functions use [0, π]; the rest use ±π/2"**
> cos⁻¹, cot⁻¹, sec⁻¹ (the "co"/reciprocal-of-cos family) go from 0 to π.
> sin⁻¹, tan⁻¹, cosec⁻¹ go from −π/2 to π/2.
> *Why it sticks:* cos and its partners start at 0; sin and its partners are symmetric about 0.

### 2.3 Principal value branches

**Definition.** The **principal value** of an inverse trigonometric function is the value lying in its principal range (the standard branch above).

**Key facts**
1. sin⁻¹(1/2) = π/6; cos⁻¹(1/2) = π/3; tan⁻¹(1) = π/4; tan⁻¹(−1) = −π/4.
2. sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x; tan⁻¹(−x) = −tan⁻¹x.
3. sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2; sec⁻¹x + cosec⁻¹x = π/2.
4. tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)] if xy < 1.
5. 2 tan⁻¹x = sin⁻¹[2x/(1 + x²)] = cos⁻¹[(1 − x²)/(1 + x²)] = tan⁻¹[2x/(1 − x²)].
6. sin(sin⁻¹x) = x for x ∈ [−1,1]; sin⁻¹(sin x) = x only for x ∈ [−π/2, π/2].

**Worked example.** Find cos⁻¹(−1/2). = π − cos⁻¹(1/2) = π − π/3 = 2π/3, which lies in [0, π]. Also sin⁻¹(sin 5π/6): 5π/6 is outside the branch, so write sin(5π/6) = sin(π/6) and the answer is π/6.

**Common errors.** Giving 5π/6 for sin⁻¹(sin 5π/6). Giving a negative principal value for cos⁻¹.

> **🧠 Mnemonic — complementary identities**
> **"Co-pairs add to a right angle"**
> sin⁻¹ + cos⁻¹ = π/2; tan⁻¹ + cot⁻¹ = π/2; sec⁻¹ + cosec⁻¹ = π/2.
> *Why it sticks:* each function and its co-function are complementary angles.

### 2.4 Graphs

**Definition.** The graph of y = f⁻¹(x) is the mirror image of the graph of the restricted y = f(x) in the line y = x.

**Key facts**
1. sin⁻¹: increasing, passes through origin, from (−1, −π/2) to (1, π/2); odd.
2. cos⁻¹: decreasing from (−1, π) to (1, 0); crosses y-axis at π/2.
3. tan⁻¹: increasing, odd, horizontal asymptotes y = ±π/2.
4. cot⁻¹: decreasing, asymptotes y = 0 and y = π.
5. sec⁻¹ and cosec⁻¹: defined only for |x| ≥ 1, gap between −1 and 1.

**Worked example.** To sketch y = tan⁻¹x plot (0,0), (1, π/4), (−1, −π/4) and draw asymptotes y = ±π/2.

**Common errors.** Drawing the full sine wave instead of the single branch; forgetting the vertical gap for sec⁻¹.

> **🧠 Mnemonic — shape recall**
> **"Sin and Tan climb; Cos and Cot fall"**
> sin⁻¹, tan⁻¹ increasing; cos⁻¹, cot⁻¹ decreasing.
> *Why it sticks:* the cosine-family "co" drops down.

---

## Unit 3 — Matrices

### 3.1 Types

**Definition.** A **matrix** is a rectangular array of m rows and n columns, of order m × n.

**Key facts**
1. **Row matrix** (1 × n), **column matrix** (m × 1), **square** (m = n), **zero/null** (all entries 0).
2. **Diagonal:** square, non-diagonal entries 0. **Scalar:** diagonal with equal diagonal entries. **Identity I:** scalar with entries 1.
3. **Upper/lower triangular** (zeros below/above the diagonal).
4. Equality: same order and equal corresponding entries.

**Worked example.** Matrix [[3,0,0],[0,3,0],[0,0,3]] is diagonal, scalar (equal entries 3), but not identity.

**Common errors.** Calling a diagonal matrix with unequal entries scalar. Mixing up rows and columns in "m × n".

> **🧠 Mnemonic — order**
> **"RC Cola" — Rows then Columns**
> R — rows first; C — columns second, always.
> *Why it sticks:* a fixed brand name for the order m × n.

### 3.2 Operations

**Definition.** Addition (same order), scalar multiplication, and multiplication AB (defined when columns of A = rows of B).

**Key facts**
1. A + B = B + A; (A + B) + C = A + (B + C); k(A + B) = kA + kB.
2. If A is m × n, B is n × p then AB is m × p, (AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ.
3. AB ≠ BA in general; AB = O does not imply A = O or B = O.
4. A(BC) = (AB)C; A(B + C) = AB + AC; AI = IA = A.

**Worked example.** A = [[1,2],[3,4]], B = [[0,1],[1,0]]. AB = [[1·0+2·1, 1·1+2·0],[3·0+4·1, 3·1+4·0]] = [[2,1],[4,3]]. BA = [[3,4],[1,2]] ≠ AB.

**Common errors.** Multiplying entry by entry. Cancelling A in AB = AC.

> **🧠 Mnemonic — multiplication compatibility**
> **"Inner match, outer result"**
> (m × n)(n × p): the inner numbers n must match; the outer m × p is the answer's order.
> *Why it sticks:* inner dimensions shake hands, outer ones show.

### 3.3 Transpose

**Definition.** The **transpose** Aᵀ (or A′) is obtained by interchanging rows and columns.

**Key facts**
1. (Aᵀ)ᵀ = A; (kA)ᵀ = kAᵀ; (A + B)ᵀ = Aᵀ + Bᵀ.
2. (AB)ᵀ = BᵀAᵀ (order reverses).

**Worked example.** A = [[1,2,3],[4,5,6]] (2 × 3) gives Aᵀ = [[1,4],[2,5],[3,6]] (3 × 2).

**Common errors.** Writing (AB)ᵀ = AᵀBᵀ.

> **🧠 Mnemonic — transpose of a product**
> **"Socks and shoes again"** — reverse the order: (AB)ᵀ = BᵀAᵀ.
> *Why it sticks:* same reversal rule as (g∘f)⁻¹ and (AB)⁻¹.

### 3.4 Symmetric and skew-symmetric matrices

**Definition.** A square matrix A is **symmetric** if Aᵀ = A and **skew-symmetric** if Aᵀ = −A.

**Key facts**
1. Diagonal entries of a skew-symmetric matrix are all 0.
2. Any square matrix A = P + Q with P = ½(A + Aᵀ) symmetric and Q = ½(A − Aᵀ) skew-symmetric (unique).
3. For any A, A + Aᵀ is symmetric and A − Aᵀ is skew-symmetric.

**Worked example.** A = [[2,4],[1,3]]. P = ½[[4,5],[5,6]] = [[2,2.5],[2.5,3]]; Q = ½[[0,3],[−3,0]] = [[0,1.5],[−1.5,0]]. P + Q = A.

**Common errors.** Non-zero diagonal in a skew-symmetric matrix; forgetting the factor ½.

> **🧠 Mnemonic — symmetric vs skew**
> **"Symmetric = same (Aᵀ = A); Skew = sign flips (Aᵀ = −A)"**
> *Why it sticks:* "skew" begins with S for Sign change; diagonal then must be zero.

### 3.5 Invertible matrices

**Definition.** A square matrix A of order n is **invertible** if there is B with AB = BA = I; then B = A⁻¹.

**Key facts**
1. The inverse, if it exists, is unique.
2. (A⁻¹)⁻¹ = A; (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ.
3. A is invertible iff |A| ≠ 0 (non-singular).
4. Elementary row (or column) operations: Rᵢ ↔ Rⱼ, Rᵢ → kRᵢ, Rᵢ → Rᵢ + kRⱼ. To find A⁻¹: write A = IA, reduce LHS to I using row operations only; RHS becomes A⁻¹.

**Worked example.** A = [[2,1],[1,1]]. A = IA. R₁ → R₁ − R₂: [[1,0],[1,1]] = [[1,−1],[0,1]]A. R₂ → R₂ − R₁: [[1,0],[0,1]] = [[1,−1],[−1,2]]A. So A⁻¹ = [[1,−1],[−1,2]].

**Common errors.** Mixing row and column operations in one reduction. Forgetting to check |A| ≠ 0.

> **🧠 Mnemonic — elementary operations**
> **"SAM" — Swap, Add multiple, Multiply (scale)**
> S — swap two rows; A — add a multiple of one row to another; M — multiply a row by non-zero constant.
> *Why it sticks:* "Sam" lists the three legal moves.

---

## Unit 4 — Determinants

### 4.1 Properties

**Definition.** The **determinant** |A| is a scalar associated with a square matrix. For 2 × 2: |a b; c d| = ad − bc. For 3 × 3, expand along any row/column with signs.

**Key facts (rationalised scope)**
1. |Aᵀ| = |A|.
2. Interchanging two rows (columns) changes the sign.
3. Two identical rows (columns) ⇒ |A| = 0; a zero row ⇒ 0.
4. Multiplying one row by k multiplies |A| by k; |kA| = kⁿ|A| for order n.
5. Adding a multiple of one row to another leaves |A| unchanged.
6. |AB| = |A||B|.
7. Area of a triangle with vertices (x₁,y₁),(x₂,y₂),(x₃,y₃) = ½|det[[x₁,y₁,1],[x₂,y₂,1],[x₃,y₃,1]]|; collinear if it is 0.

**Worked example.** |1 2 3; 4 5 6; 7 8 9|: R₂ → R₂ − R₁, R₃ → R₃ − R₂ gives rows (1,2,3),(3,3,3),(3,3,3); two identical rows, so |A| = 0.

**Common errors.** Using |kA| = k|A|. Forgetting sign change on row swap.

> **🧠 Mnemonic — sign pattern for expansion**
> **Chessboard: + − + / − + − / + − +**
> Sign of element (i, j) is (−1)^(i+j); the top-left is +, then alternate.
> *Why it sticks:* picture a chessboard starting with a plus square.

### 4.2 Minors and cofactors

**Definition.** The **minor** Mᵢⱼ is the determinant left after deleting row i and column j. The **cofactor** Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Key facts**
1. |A| = Σⱼ aᵢⱼ Cᵢⱼ along any row i (or column).
2. Sum of products of entries of one row with cofactors of another row = 0.

**Worked example.** A = [[1,2,3],[0,4,5],[1,0,6]]. M₁₁ = 4·6 − 5·0 = 24, C₁₁ = 24. M₁₂ = 0·6 − 5·1 = −5, C₁₂ = +5. M₁₃ = 0 − 4 = −4, C₁₃ = −4. |A| = 1·24 + 2·5 + 3·(−4) = 22.

**Common errors.** Forgetting the (−1)^(i+j) sign for cofactors.

> **🧠 Mnemonic — minor to cofactor**
> **"Minor + sign pattern = Cofactor"** (apply the chessboard signs to minors).
> *Why it sticks:* a cofactor is a minor with its chessboard sign attached.

### 4.3 Adjoint and inverse

**Definition.** The **adjoint** adj A is the transpose of the matrix of cofactors.

**Key facts**
1. A(adj A) = (adj A)A = |A| I.
2. A⁻¹ = adj A / |A| when |A| ≠ 0.
3. For order n: |adj A| = |A|^(n−1). A is **singular** if |A| = 0.
4. For 2 × 2 [[a,b],[c,d]]: adj = [[d,−b],[−c,a]].

**Worked example.** A = [[2,3],[1,4]], |A| = 5; adj A = [[4,−3],[−1,2]]; A⁻¹ = (1/5)[[4,−3],[−1,2]].

**Common errors.** Forgetting to transpose the cofactor matrix; forgetting to divide by |A|.

> **🧠 Mnemonic — adjoint of 2 × 2**
> **"Swap the main diagonal, flip the signs of the other"**
> a and d swap places; b and c just change sign.
> *Why it sticks:* a two-move recipe.

### 4.4 Solving linear systems

**Definition.** A system AX = B of n equations in n unknowns is solved by X = A⁻¹B when |A| ≠ 0.

**Key facts**
1. |A| ≠ 0: unique solution (consistent).
2. |A| = 0 and (adj A)B ≠ O: no solution (inconsistent).
3. |A| = 0 and (adj A)B = O: the system may be consistent with infinitely many solutions, or inconsistent (NCERT states both possibilities).
4. Homogeneous system AX = O always has X = O.

**Worked example.** x + y = 3, 2x − y = 0. A = [[1,1],[2,−1]], |A| = −3, A⁻¹ = (−1/3)[[−1,−1],[−2,1]]. X = A⁻¹[3,0]ᵀ = (−1/3)[−3,−6]ᵀ = [1,2]ᵀ. So x = 1, y = 2.

**Common errors.** Applying the matrix method when |A| = 0; writing X = BA⁻¹ (order matters).

> **🧠 Mnemonic — consistency test**
> **"Det non-zero: one; Det zero: check adj A·B"**
> |A| ≠ 0 gives unique; |A| = 0 and (adj A)B ≠ O inconsistent.
> *Why it sticks:* two branches mirror the two conditions in the textbook.

---

## Unit 5 — Continuity & Differentiability

### 5.1 Continuity

**Definition.** f is **continuous** at x = c if lim_(x→c) f(x) = f(c), i.e. LHL = RHL = f(c).

**Key facts**
1. Sum, difference, product, quotient (denominator ≠ 0) and composition of continuous functions are continuous.
2. Polynomials, sin x, cos x, eᵡ are continuous everywhere; |x| is continuous everywhere; tan x is continuous on its domain.
3. Standard limits: lim sin x / x = 1; lim (eᵡ − 1)/x = 1; lim (1 + x)^(1/x) = e.
4. Types of discontinuity: removable, jump, infinite.

**Worked example.** f(x) = (x² − 4)/(x − 2) for x ≠ 2, f(2) = k. Limit as x→2 is 4, so continuous iff k = 4.

**Common errors.** Forgetting to check f(c) exists. Treating "limit exists" as "continuous".

> **🧠 Mnemonic — three conditions**
> **"LRV" — Left, Right, Value**
> L — left-hand limit; R — right-hand limit; V — value f(c); all three equal.
> *Why it sticks:* three checks, three letters.

### 5.2 Differentiability

**Definition.** f is **differentiable** at c if f′(c) = lim_(h→0) [f(c + h) − f(c)]/h exists, i.e. LHD = RHD.

**Key facts**
1. Differentiable ⇒ continuous; the converse is false (|x| at 0).
2. Standard derivatives: d/dx(xⁿ) = nxⁿ⁻¹; (sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = sec²x; (eᵡ)′ = eᵡ; (ln x)′ = 1/x.
3. Product rule: (uv)′ = u′v + uv′. Quotient: (u/v)′ = (u′v − uv′)/v².
4. Inverse trig: (sin⁻¹x)′ = 1/√(1 − x²); (cos⁻¹x)′ = −1/√(1 − x²); (tan⁻¹x)′ = 1/(1 + x²).

**Worked example.** f(x) = |x| at 0: RHD = 1, LHD = −1, so not differentiable though continuous.

**Common errors.** Believing continuity guarantees differentiability.

> **🧠 Mnemonic — implication**
> **"Differentiable ⇒ Continuous (not back)"**
> D implies C; just like "Dog implies Creature", but not every creature is a dog.
> *Why it sticks:* simple one-way arrow image.

### 5.3 Chain rule

**Definition.** If y = f(u) and u = g(x), then dy/dx = (dy/du)(du/dx).

**Key facts**
1. For three layers: dy/dx = (dy/dv)(dv/du)(du/dx).
2. Parametric form x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt), provided dx/dt ≠ 0.

**Worked example.** y = sin(x²). Let u = x²; dy/dx = cos(x²) · 2x.

**Common errors.** Dropping the inner derivative.

> **🧠 Mnemonic — chain rule**
> **"Outside-in: differentiate the outer, keep the inner, multiply by the inner's derivative"**
> *Why it sticks:* unwrapping a parcel layer by layer.

### 5.4 Implicit differentiation

**Definition.** For a relation F(x, y) = 0 not solved for y, differentiate both sides w.r.t. x treating y as a function of x, then solve for dy/dx.

**Key facts**
1. d/dx(yⁿ) = n yⁿ⁻¹ dy/dx; d/dx(xy) = y + x dy/dx.

**Worked example.** x² + y² = 25: 2x + 2y dy/dx = 0 ⇒ dy/dx = −x/y.

**Common errors.** Forgetting dy/dx on y terms.

> **🧠 Mnemonic — y-terms**
> **"Every y brings its tail dy/dx"**
> *Why it sticks:* the y always drags a tail.

### 5.5 Logarithmic differentiation

**Definition.** Take ln of both sides, then differentiate — used for y = f(x)^g(x) or long products/quotients.

**Key facts**
1. ln(ab) = ln a + ln b; ln(a/b) = ln a − ln b; ln aᵇ = b ln a.
2. y′ = y · d/dx[ln y].

**Worked example.** y = xˣ. ln y = x ln x; y′/y = ln x + 1; y′ = xˣ(1 + ln x).

**Common errors.** Differentiating xˣ as x·xˣ⁻¹.

> **🧠 Mnemonic — log differentiation steps**
> **"TDM" — Take log, Differentiate, Multiply by y**
> *Why it sticks:* three-letter recipe.

### 5.6 Second-order derivatives

**Definition.** The **second derivative** d²y/dx² is the derivative of dy/dx, written f″(x) or y₂.

**Key facts**
1. For parametric form: d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).
2. Used in concavity and maxima/minima tests.

**Worked example.** y = x³ + sin x: y′ = 3x² + cos x; y″ = 6x − sin x.

**Common errors.** Writing d²y/dx² = (dy/dx)².

> **🧠 Mnemonic — notation**
> **"Prime, prime" — f″ means differentiate twice**
> *Why it sticks:* each prime stands for one differentiation.

---

## Unit 6 — Applications of Derivatives

### 6.1 Rate of change

**Definition.** dy/dx is the **rate of change** of y with respect to x. If x and y both depend on t, dy/dt = (dy/dx)(dx/dt).

**Key facts**
1. Circle: A = πr², dA/dt = 2πr dr/dt. Sphere: V = (4/3)πr³, S = 4πr². Cube: V = a³.
2. A positive rate means increasing; negative means decreasing.

**Worked example.** Radius of a circle grows at 2 cm/s. At r = 5 cm, dA/dt = 2π(5)(2) = 20π cm²/s.

**Common errors.** Substituting the numerical value of r before differentiating; sign errors for decreasing quantities.

> **🧠 Mnemonic — steps for related rates**
> **"WDSD" — Write the formula, Differentiate w.r.t. t, Substitute, Declare with units**
> *Why it sticks:* ordered checklist that avoids premature substitution.

### 6.2 Increasing and decreasing functions

**Definition.** f is **increasing** on an interval if x₁ < x₂ ⇒ f(x₁) ≤ f(x₂) (strictly if <); **decreasing** if x₁ < x₂ ⇒ f(x₁) ≥ f(x₂).

**Key facts**
1. f′(x) > 0 on (a, b) ⇒ strictly increasing; f′(x) < 0 ⇒ strictly decreasing.
2. Find critical points by f′(x) = 0, split the domain, test the sign.

**Worked example.** f(x) = x² − 4x. f′ = 2x − 4 = 0 at x = 2. f′ < 0 for x < 2 (decreasing); f′ > 0 for x > 2 (increasing).

**Common errors.** Treating f′ = 0 as proof of a turning point.

> **🧠 Mnemonic — sign of derivative**
> **"Plus climbs, minus slides"**
> f′ > 0 climb (increasing); f′ < 0 slide (decreasing).
> *Why it sticks:* a hill image.

### 6.3 Maxima and minima

**Definition.** A point c is a **local maximum** if f(c) ≥ f(x) near c, **local minimum** if f(c) ≤ f(x) near c. c with f′(c) = 0 or f′ undefined is a **critical point**.

**Key facts**
1. **First derivative test:** f′ changes + to − at c: local max; − to +: local min; no change: neither (point of inflection).
2. **Second derivative test:** f′(c) = 0 and f″(c) < 0 ⇒ local max; f″(c) > 0 ⇒ local min; f″(c) = 0 inconclusive.
3. Absolute extrema on [a, b]: compare f at critical points and at endpoints.

**Worked example.** f(x) = x³ − 3x. f′ = 3x² − 3 = 0 at x = ±1. f″ = 6x. At x = 1, f″ = 6 > 0: local min value −2. At x = −1, f″ = −6 < 0: local max value 2.

**Common errors.** Forgetting endpoints for absolute extrema; asserting max/min when f″ = 0.

> **🧠 Mnemonic — second derivative test**
> **"Positive = Pit (min); Negative = Peak (max)"**
> f″ > 0 gives a pit-like curve (min); f″ < 0 gives a peak (max).
> *Why it sticks:* cup shape smiles up for positive.

### 6.4 Tangents and normals

**Definition.** At (x₀, y₀) the **tangent** has slope m = f′(x₀); the **normal** is perpendicular, slope −1/m.

**Key facts**
1. Tangent: y − y₀ = m(x − x₀). Normal: y − y₀ = −(1/m)(x − x₀).
2. Tangent is parallel to x-axis if m = 0; to y-axis if m is infinite (normal horizontal).
3. > ⚠️ Unverified — the syllabus says "per current scope"; approximations/differentials are not confirmed as part of the BSEB scope.

**Worked example.** y = x² at (1, 1): m = 2x = 2. Tangent: y − 1 = 2(x − 1), i.e. y = 2x − 1. Normal: y − 1 = −½(x − 1).

**Common errors.** Using the wrong slope for the normal; evaluating m at the wrong point.

> **🧠 Mnemonic — tangent versus normal slopes**
> **"Tangent m, Normal −1/m"** — the normal is the negative reciprocal.
> *Why it sticks:* perpendicular lines have slope product −1.

---

## Unit 7 — Integrals

### 7.1 Integration by substitution

**Definition.** **Integration** is the inverse of differentiation: ∫f(x)dx = F(x) + C where F′ = f.

**Key facts**
1. ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1); ∫1/x dx = ln|x| + C; ∫eᵡ dx = eᵡ + C.
2. ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C; ∫sec²x dx = tan x + C; ∫cosec²x dx = −cot x + C.
3. ∫tan x dx = ln|sec x| + C; ∫cot x dx = ln|sin x| + C; ∫sec x dx = ln|sec x + tan x| + C; ∫cosec x dx = ln|cosec x − cot x| + C.
4. Substitution: put t = g(x), dt = g′(x)dx. Formula: ∫f(g(x))g′(x)dx = ∫f(t)dt.
5. ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C; ∫dx/√(a² − x²) = sin⁻¹(x/a) + C; ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)| + C.

**Worked example.** ∫2x cos(x²) dx: t = x², dt = 2x dx ⇒ ∫cos t dt = sin x² + C.

**Common errors.** Omitting + C; not converting dx; leaving t in the final answer.

> **🧠 Mnemonic — integrals of trig pairs**
> **"Co-functions carry a minus"**
> ∫sin = −cos; ∫cosec² = −cot; but ∫cos = +sin; ∫sec² = +tan.
> *Why it sticks:* derivatives of cos and cot (the "co" ones) carry a minus, so reversing them keeps one.

### 7.2 Integration by partial fractions

**Definition.** A proper rational function P(x)/Q(x) is split into simpler fractions; if improper, divide first.

**Key facts**
1. (px + q)/((x − a)(x − b)) = A/(x − a) + B/(x − b).
2. (px + q)/(x − a)² = A/(x − a) + B/(x − a)².
3. (px² + qx + r)/((x − a)(x² + bx + c)) = A/(x − a) + (Bx + C)/(x² + bx + c).

**Worked example.** ∫dx/((x − 1)(x − 2)). 1/((x−1)(x−2)) = −1/(x−1) + 1/(x−2) (A = −1, B = 1 by cover-up). So integral = ln|(x − 2)/(x − 1)| + C.

**Common errors.** Not dividing when degree of numerator ≥ degree of denominator. Missing the repeated-factor terms.

> **🧠 Mnemonic — forms of partial fractions**
> **"Linear: A; Repeated: A and B; Quadratic: Bx + C"**
> Linear factor needs a constant; repeated factor needs a term per power; irreducible quadratic needs a linear numerator.
> *Why it sticks:* numerator degree is one below its denominator.

### 7.3 Integration by parts

**Definition.** ∫u v dx = u ∫v dx − ∫[u′ ∫v dx] dx.

**Key facts**
1. Choose u by **ILATE**: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential.
2. ∫eᵡ[f(x) + f′(x)]dx = eᵡ f(x) + C.
3. ∫√(a² − x²)dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C.

**Worked example.** ∫x eᵡ dx: u = x, v = eᵡ gives x eᵡ − ∫eᵡ dx = eᵡ(x − 1) + C.

**Common errors.** Wrong choice of u (e.g. u = eᵡ); forgetting that ln x is integrated with u = ln x, v = 1.

> **🧠 Mnemonic — choosing u**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the earlier letter is chosen as u, the later as v.

### 7.4 Definite integrals and properties

**Definition.** The **definite integral** ∫ₐᵇ f(x)dx = F(b) − F(a).

**Key facts**
1. ∫ₐᵇ f dx = −∫ᵇₐ f dx; ∫ₐᵇ f dx = ∫ₐᶜ f dx + ∫ᶜᵇ f dx.
2. ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx.
3. ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a − x)dx.
4. ∫₀²ᵃ f(x)dx = 2∫₀ᵃ f(x)dx if f(2a − x) = f(x); = 0 if f(2a − x) = −f(x).
5. ∫₋ₐᵃ f dx = 2∫₀ᵃ f dx if f is even; = 0 if f is odd.
6. Substitution: change limits along with the variable.

**Worked example.** ∫₀^(π/2) sin x/(sin x + cos x) dx = I. By property 3, I = ∫ cos x/(sin x + cos x) dx. Adding: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4.

**Common errors.** Not changing limits after substitution; swapping upper and lower limits.

> **🧠 Mnemonic — even/odd limits**
> **"Even doubles, Odd vanishes" over (−a, a)**
> *Why it sticks:* even functions are mirror-symmetric so areas add; odd ones cancel.

### 7.5 Fundamental theorem

**Definition.** **First FTC:** if A(x) = ∫ₐˣ f(t)dt then A′(x) = f(x). **Second FTC:** if F′ = f then ∫ₐᵇ f(x)dx = F(b) − F(a).

**Key facts**
1. The definite integral is the limit of a sum: ∫ₐᵇ f dx = lim_(n→∞) h[f(a) + f(a + h) + … + f(a + (n−1)h)], h = (b − a)/n.
2. Σk = n(n+1)/2; Σk² = n(n+1)(2n+1)/6.

**Worked example.** ∫₁³ x² dx = [x³/3]₁³ = 9 − 1/3 = 26/3.

**Common errors.** Adding + C in a definite integral; ignoring that F must be continuous on [a, b].

> **🧠 Mnemonic — FTC**
> **"Top minus bottom"** — F(b) − F(a).
> *Why it sticks:* upper limit value first, then subtract lower.

---

## Unit 8 — Applications of Integrals

### 8.1 Area under curves — simple cases

**Definition.** Area bounded by y = f(x), the x-axis and x = a, x = b is ∫ₐᵇ |y| dx. Area bounded by x = g(y), the y-axis and y = c, y = d is ∫ᶜᵈ |x| dy.

**Key facts**
1. Between two curves: ∫ₐᵇ [f(x) − g(x)]dx where f ≥ g.
2. If the curve crosses the axis, split and take absolute values of each part.
3. Always sketch first and mark intersection points.

**Worked example.** Area between y = x and y = x²: they meet at x = 0, 1; area = ∫₀¹ (x − x²)dx = ½ − ⅓ = 1/6 sq. units.

**Common errors.** Subtracting in the wrong order giving negative area; not splitting where the sign changes.

> **🧠 Mnemonic — area between curves**
> **"Upper minus Lower"** ∫(top − bottom) dx.
> *Why it sticks:* simple subtraction order.

### 8.2 Lines

**Definition.** Region between a line and the axes or another curve evaluates as a triangle/trapezium integral.

**Key facts**
1. Area under y = mx + c from a to b is ∫ₐᵇ (mx + c)dx, equal to trapezium area (verify geometrically).

**Worked example.** Area under y = 2x from 0 to 3 = [x²]₀³ = 9. Check: triangle ½ · 3 · 6 = 9.

**Common errors.** Mis-reading intersection limits.

> **🧠 Mnemonic — check method**
> **"Integral = geometry"** for lines: cross-check with ½ base × height.
> *Why it sticks:* an easy self-verification.

### 8.3 Circles

**Definition.** Circle x² + y² = a² has area πa².

**Key facts**
1. First quadrant area = ¼πa² = ∫₀ᵃ √(a² − x²)dx.
2. Total area = 4 ∫₀ᵃ √(a² − x²)dx = πa².

**Worked example.** Area enclosed by x² + y² = 4: 4 ∫₀² √(4 − x²)dx = 4[(x/2)√(4 − x²) + 2 sin⁻¹(x/2)]₀² = 4(2 · π/2) = 4π.

**Common errors.** Using only one quadrant and forgetting to multiply by 4.

> **🧠 Mnemonic — symmetric curves**
> **"Quarter times four"** — find one quadrant, multiply by 4.
> *Why it sticks:* symmetry about both axes.

### 8.4 Parabolas

**Definition.** Parabola y² = 4ax (or x² = 4ay).

**Key facts**
1. Area bounded by y² = 4ax and x = a (latus rectum): 2 ∫₀ᵃ 2√(ax)dx = 8a²/3.
2. Area between y² = 4ax and x² = 4by: (16ab)/3.

**Worked example.** Area bounded by y² = 4x and the line x = 1: 2 ∫₀¹ 2√x dx = 4 · (2/3) = 8/3.

**Common errors.** Taking only the upper half.

> **🧠 Mnemonic — parabola area**
> **"Two halves"** — parabola y² = 4ax symmetric about x-axis, double the upper half.
> *Why it sticks:* reminds you of the reflection.

### 8.5 Ellipses

**Definition.** Ellipse x²/a² + y²/b² = 1 has area πab.

**Key facts**
1. y = (b/a)√(a² − x²); quarter area = (b/a) ∫₀ᵃ √(a² − x²)dx = πab/4.
2. Circle is the case a = b.

**Worked example.** Ellipse x²/9 + y²/4 = 1: a = 3, b = 2, area = 6π.

**Common errors.** Swapping a and b; forgetting the factor 4.

> **🧠 Mnemonic — ellipse area**
> **"π a b"** — "pi-ab", like pie-and-b: replace r² of the circle with a·b.
> *Why it sticks:* circle area πr² with r·r replaced by a·b.

---

## Unit 9 — Differential Equations

### 9.1 Order and degree

**Definition.** The **order** is the order of the highest derivative; the **degree** is the power of the highest-order derivative when the equation is a polynomial in derivatives (otherwise not defined).

**Key facts**
1. (d²y/dx²)² + dy/dx = 0: order 2, degree 2.
2. y′ + sin y′ = 0: degree not defined.

**Worked example.** y″ + (y′)³ + y = 0 has order 2, degree 1.

**Common errors.** Reading the degree from a lower-order term; counting degree when radicals/fractions of derivatives are not cleared.

> **🧠 Mnemonic — order vs degree**
> **"Order = Order of the highest derivative; Degree = Direct power of it"**
> *Why it sticks:* "Degree" starts with D for the direct power.

### 9.2 General and particular solutions

**Definition.** The **general solution** has arbitrary constants equal in number to the order; a **particular solution** has the constants fixed by given conditions.

**Key facts**
1. Formation: differentiate the family n times (n = number of constants) and eliminate the constants.

**Worked example.** y = Ax. y′ = A, so y = xy′: differential equation xy′ − y = 0. If y(1) = 3 then A = 3.

**Common errors.** Retaining the arbitrary constants in the equation; using fewer derivatives than constants.

> **🧠 Mnemonic — constants vs order**
> **"One constant per order"**
> *Why it sticks:* the count rule is the same number as the order.

### 9.3 Separable variables

**Definition.** dy/dx = f(x)g(y) is separable: dy/g(y) = f(x)dx.

**Key facts**
1. Integrate both sides; add one constant.
2. Check solutions g(y) = 0 separately if needed.

**Worked example.** dy/dx = xy: dy/y = x dx ⇒ ln|y| = x²/2 + C ⇒ y = Ke^(x²/2).

**Common errors.** Adding a constant on both sides; failing to simplify the constant.

> **🧠 Mnemonic — separable**
> **"Y with dy, X with dx"** — all y terms with dy on one side, x with dx on the other.
> *Why it sticks:* sorting laundry into two baskets.

### 9.4 Homogeneous equations

**Definition.** dy/dx = F(y/x) is homogeneous, where F(λx, λy) = F(x, y).

**Key facts**
1. Substitute y = vx so dy/dx = v + x dv/dx.
2. It becomes separable in v and x. Substitute back v = y/x.

**Worked example.** dy/dx = (x + y)/x: v + x dv/dx = 1 + v ⇒ dv = dx/x ⇒ v = ln|x| + C ⇒ y = x(ln|x| + C).

**Common errors.** Using y = vx when x = vy is simpler (for dx/dy form); not back-substituting.

> **🧠 Mnemonic — homogeneous substitution**
> **"y = vx, v + x v′"**
> *Why it sticks:* product rule on vx yields v + x dv/dx.

### 9.5 Linear first-order equations

**Definition.** dy/dx + Py = Q (P, Q functions of x). Also dx/dy + P₁x = Q₁.

**Key facts**
1. Integrating factor I.F. = e^(∫P dx).
2. Solution: y · (I.F.) = ∫ Q · (I.F.) dx + C.
3. Useful: e^(ln f(x)) = f(x).

**Worked example.** dy/dx + y = x: I.F. = eˣ. y eˣ = ∫x eˣ dx = eˣ(x − 1) + C ⇒ y = x − 1 + Ce^(−x).

**Common errors.** Forgetting to bring the equation to standard form (coefficient of dy/dx = 1).

> **🧠 Mnemonic — linear DE**
> **"IF it is linear, multiply by e^∫P"**
> Standard form → find I.F. → y·I.F. = ∫Q·I.F.
> *Why it sticks:* IF = Integrating Factor.

---

## Unit 10 — Vector Algebra

### 10.1 Vectors

**Definition.** A **vector** has magnitude and direction. Position vector of P(x, y, z) is r = xî + yĵ + zk̂, magnitude |r| = √(x² + y² + z²).

**Key facts**
1. **Unit vector** â = a/|a|. **Zero vector** has zero magnitude. **Equal**, **collinear**, **coinitial** vectors.
2. Triangle law: AB + BC = AC. Parallelogram law.
3. PQ = (position of Q) − (position of P).
4. Section formula: point dividing A, B internally in m : n has position vector (m b + n a)/(m + n); externally (m b − n a)/(m − n); midpoint (a + b)/2.
5. Direction cosines of r: l = x/|r|, m = y/|r|, n = z/|r|, with l² + m² + n² = 1.

**Worked example.** a = 2î + 3ĵ + 6k̂: |a| = √(4 + 9 + 36) = 7; â = (2î + 3ĵ + 6k̂)/7.

**Common errors.** Computing PQ as P − Q; dividing by |a|² instead of |a|.

> **🧠 Mnemonic — vector from two points**
> **"Head minus Tail"** — PQ = Q − P.
> *Why it sticks:* arrow head is subtracted by tail.

### 10.2 Dot product

**Definition.** a · b = |a||b| cos θ, θ the angle between them (0 ≤ θ ≤ π). The result is a **scalar**.

**Key facts**
1. a · b = a₁b₁ + a₂b₂ + a₃b₃.
2. cos θ = a · b / (|a||b|). a ⊥ b ⇔ a · b = 0.
3. î·î = ĵ·ĵ = k̂·k̂ = 1; î·ĵ = ĵ·k̂ = k̂·î = 0.
4. Projection of a on b = a·b/|b|; vector projection = (a·b/|b|²) b.
5. Commutative and distributive; |a + b|² = |a|² + |b|² + 2a·b.

**Worked example.** a = î + 2ĵ + k̂, b = 2î − ĵ + 3k̂. a·b = 2 − 2 + 3 = 3. |a| = √6, |b| = √14; cos θ = 3/√84.

**Common errors.** Producing a vector from a dot product; forgetting the projection divides by |b|.

> **🧠 Mnemonic — unit-vector dot table**
> **"Same = 1, different = 0"** for î, ĵ, k̂.
> *Why it sticks:* identical directions overlap completely; orthogonal ones do not.

### 10.3 Cross product

**Definition.** a × b = |a||b| sin θ n̂, where n̂ is the unit vector perpendicular to both, following the right-hand rule. The result is a **vector**.

**Key facts**
1. a × b = det [î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃].
2. b × a = −(a × b); a × a = 0; a ∥ b ⇔ a × b = 0.
3. î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.
4. Area of parallelogram with adjacent sides a, b = |a × b|; area of triangle = ½|a × b|.

**Worked example.** a = î + ĵ, b = ĵ + k̂. a × b = det = î(1·1 − 0·1) − ĵ(1·1 − 0·0) + k̂(1·1 − 0) = î − ĵ + k̂. Area of the parallelogram = √3.

**Common errors.** Forgetting the middle minus in the determinant expansion; assuming a × b = b × a.

> **🧠 Mnemonic — cyclic order**
> **î → ĵ → k̂ → î**
> Going forward in the cycle gives a plus (î × ĵ = k̂); backward gives a minus (ĵ × î = −k̂).
> *Why it sticks:* clockwise rotation of three letters.

### 10.4 Scalar triple product

**Definition.** [a b c] = a · (b × c), a scalar.

**Key facts (per scope)**
1. [a b c] = det of the 3 × 3 matrix of components.
2. Cyclic permutation leaves it unchanged: [a b c] = [b c a] = [c a b].
3. Volume of parallelepiped with edges a, b, c = |[a b c]|.
4. a, b, c coplanar ⇔ [a b c] = 0.
5. > ⚠️ Unverified — the syllabus says "per scope"; the scalar triple product is in the older (non-rationalised) NCERT chapter and is retained here as a standard application; check the current BSEB scheme.

**Worked example.** a = î, b = ĵ, c = k̂: [a b c] = î · (ĵ × k̂) = î · î = 1 (unit cube).

**Common errors.** Taking the modulus too early; mixing the order so that the sign flips.

> **🧠 Mnemonic — triple product**
> **"Dot of cross" — a · (b × c), cycle freely, zero means flat (coplanar)**
> *Why it sticks:* three flat vectors have no volume.

---

## Unit 11 — Three-Dimensional Geometry

### 11.1 Direction cosines and ratios

**Definition.** **Direction cosines** (l, m, n) are the cosines of the angles α, β, γ a line makes with the positive x, y, z axes. **Direction ratios** (a, b, c) are any numbers proportional to them.

**Key facts**
1. l² + m² + n² = 1.
2. l = a/√(a² + b² + c²), m = b/√(...), n = c/√(...).
3. For points P(x₁,y₁,z₁), Q(x₂,y₂,z₂): direction ratios x₂ − x₁, y₂ − y₁, z₂ − z₁.
4. The x-axis has DCs (1, 0, 0); y-axis (0, 1, 0); z-axis (0, 0, 1).
5. Reversing a line's direction negates the DCs.

**Worked example.** Direction ratios (2, −1, −2): √(4 + 1 + 4) = 3, so DCs are (2/3, −1/3, −2/3).

**Common errors.** Treating direction ratios as direction cosines; forgetting the square root.

> **🧠 Mnemonic — DC check**
> **"l-m-n squared is one"** — l² + m² + n² = 1.
> *Why it sticks:* DCs are the components of a unit vector.

### 11.2 Lines in space

**Definition.** A line through point a with direction b has vector equation r = a + λb.

**Key facts**
1. Cartesian (point (x₁,y₁,z₁), direction ratios a, b, c): (x − x₁)/a = (y − y₁)/b = (z − z₁)/c.
2. Through two points: (x − x₁)/(x₂ − x₁) = (y − y₁)/(y₂ − y₁) = (z − z₁)/(z₂ − z₁).
3. Two lines r = a₁ + λb₁, r = a₂ + μb₂ can be parallel, intersecting, or skew.

**Worked example.** Line through (1, 2, 3) with direction ratios (2, 3, 4): (x − 1)/2 = (y − 2)/3 = (z − 3)/4. Vector form r = (î + 2ĵ + 3k̂) + λ(2î + 3ĵ + 4k̂).

**Common errors.** Writing a minus sign wrongly when the point has a negative coordinate; using position vector as the direction.

> **🧠 Mnemonic — line equation**
> **"Point plus parameter times direction"** — r = a + λb.
> *Why it sticks:* start at a point, walk along b.

### 11.3 Angle between lines

**Definition.** The angle between two lines is the angle between their direction vectors.

**Key facts**
1. With DRs (a₁,b₁,c₁), (a₂,b₂,c₂): cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²)).
2. Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0. Parallel: a₁/a₂ = b₁/b₂ = c₁/c₂.
3. Vector form: cos θ = |b₁ · b₂| / (|b₁||b₂|).

**Worked example.** DRs (1, 1, 0) and (0, 1, 1): dot = 1; magnitudes √2 · √2 = 2; cos θ = ½, θ = 60°.

**Common errors.** Using positions instead of directions; forgetting the modulus when an acute angle is wanted.

> **🧠 Mnemonic — parallel vs perpendicular**
> **"Parallel = Proportional; Perpendicular = Product-sum zero"**
> *Why it sticks:* both start with P and name the test.

### 11.4 Shortest distance

**Definition.** The **shortest distance** between two skew lines is the length of the common perpendicular segment.

**Key facts**
1. For r = a₁ + λb₁ and r = a₂ + μb₂: d = |(b₁ × b₂) · (a₂ − a₁)| / |b₁ × b₂|.
2. For parallel lines r = a₁ + λb and r = a₂ + μb: d = |b × (a₂ − a₁)| / |b|.
3. If d = 0 the lines intersect (coplanar).
4. Cartesian: d = |det of [x₂−x₁, y₂−y₁, z₂−z₁; a₁,b₁,c₁; a₂,b₂,c₂]| / √[(b₁c₂ − b₂c₁)² + (c₁a₂ − c₂a₁)² + (a₁b₂ − a₂b₁)²].

**Worked example.** L₁: r = î + ĵ + λ(2î − ĵ + k̂), L₂: r = 2î + ĵ − k̂ + μ(3î − 5ĵ + 2k̂). b₁ × b₂ = (−2 + 5)î − (4 − 3)ĵ + (−10 + 3)k̂ = 3î − ĵ − 7k̂, magnitude √59. a₂ − a₁ = î − 0ĵ − k̂; dot with cross = 3 + 0 + 7 = 10. d = 10/√59.

**Common errors.** Applying the skew-line formula to parallel lines (cross product vanishes); mixing the vectors.

> **🧠 Mnemonic — distance formula**
> **"Cross the directions, dot the gap, divide by the cross"**
> (b₁×b₂) · (a₂−a₁), over |b₁×b₂|.
> *Why it sticks:* three verbs: cross, dot, divide.

---

## Unit 12 — Linear Programming

### 12.1 Formulation

**Definition.** A **linear programming problem (LPP)** maximises or minimises a linear **objective function** Z = ax + by subject to linear inequalities (**constraints**), including non-negativity x, y ≥ 0.

**Key facts**
1. Steps: identify decision variables, write the objective, write constraints, add non-negativity.
2. Typical types: diet (minimise cost), manufacturing (maximise profit), transportation.

**Worked example.** A firm makes products A (profit ₹5) and B (profit ₹4). A needs 2 h and B 1 h of machine time, 100 h available. Maximise Z = 5x + 4y subject to 2x + y ≤ 100, x, y ≥ 0.

**Common errors.** Reversing the inequality direction; omitting non-negativity.

> **🧠 Mnemonic — LPP formulation**
> **"VOC" — Variables, Objective, Constraints**
> V — define decision variables; O — objective function; C — constraints (with x, y ≥ 0).
> *Why it sticks:* a three-step recipe.

### 12.2 Graphical solution

**Definition.** The **graphical method** plots the constraints and finds optimal Z at a corner point of the feasible region.

**Key facts**
1. Corner Point Theorem: if the feasible region is bounded, the optimum (max and min) occurs at a corner point.
2. If unbounded, a maximum or minimum may not exist; check by drawing the half-plane ax + by > M (for max) and seeing if it has points in the feasible region.
3. If two corner points give the same optimum, every point on the segment joining them is optimal.

**Worked example.** Maximise Z = 3x + 2y, x + y ≤ 4, x, y ≥ 0. Corners (0,0), (4,0), (0,4): Z = 0, 12, 8. Maximum = 12 at (4, 0).

**Common errors.** Reading the corner points wrongly; not testing the origin for the half-plane shading.

> **🧠 Mnemonic — graphical method steps**
> **"PSC" — Plot, Shade, Corners**
> P — plot the lines; S — shade the feasible region; C — calculate Z at the corners.
> *Why it sticks:* three actions in order.

### 12.3 Feasible region

**Definition.** The **feasible region** is the set of points satisfying all constraints; points in it are **feasible solutions**; the best is the **optimal solution**.

**Key facts**
1. The feasible region is convex.
2. It can be **bounded** (enclosed) or **unbounded**.
3. Empty region ⇒ the problem is infeasible.
4. > ⚠️ Unverified — the syllabus lists "rationalised scope"; the unbounded-region test is taken from the standard NCERT treatment and its inclusion in the BSEB exam scheme is not confirmed.

**Worked example.** Constraints x + y ≥ 5, x, y ≥ 0 give an unbounded region; minimising x + y gives 5 on the whole segment line.

**Common errors.** Calling any region with a maximum "bounded"; shading the wrong side.

> **🧠 Mnemonic — optima in a region**
> **"Bounded: corners decide; Unbounded: test the half-plane"**
> *Why it sticks:* two cases, two actions.

---

## Unit 13 — Probability

### 13.1 Conditional probability

**Definition.** P(A | B) = P(A ∩ B) / P(B), P(B) ≠ 0 — probability of A given B has occurred.

**Key facts**
1. 0 ≤ P(A | B) ≤ 1; P(A′ | B) = 1 − P(A | B).
2. P(S | B) = P(B | B) = 1.

**Worked example.** Two coins; given at least one head, probability of two heads: P(B) = 3/4, P(A ∩ B) = 1/4, so P(A | B) = 1/3.

**Common errors.** Using P(A) instead of P(A | B); dividing by P(A) rather than P(B).

> **🧠 Mnemonic — conditional**
> **"Given goes underneath"** — the conditioning event is in the denominator.
> *Why it sticks:* "given B" means B is the new sample space.

### 13.2 Multiplication theorem

**Definition.** P(A ∩ B) = P(A) P(B | A) = P(B) P(A | B).

**Key facts**
1. For three events: P(A ∩ B ∩ C) = P(A) P(B | A) P(C | A ∩ B).
2. For drawing without replacement, conditional probabilities change.

**Worked example.** Two cards drawn without replacement from 52; P(both kings) = (4/52)(3/51) = 1/221.

**Common errors.** Using 4/52 for the second draw.

> **🧠 Mnemonic — multiplication**
> **"And means multiply, but update"** — P(A and B) = P(A) × P(B | A).
> *Why it sticks:* the second factor is updated for what already happened.

### 13.3 Independence

**Definition.** Events A and B are **independent** if P(A ∩ B) = P(A) P(B).

**Key facts**
1. Equivalent: P(A | B) = P(A).
2. If A, B are independent, so are A and B′, A′ and B, A′ and B′.
3. Mutually exclusive events with positive probabilities are **not** independent.
4. Three events: pairwise independence plus P(A∩B∩C) = P(A)P(B)P(C).

**Worked example.** Die: A = even (3/6), B = ≤ 4 (4/6). A ∩ B = {2, 4}: 2/6 = 1/3 = (1/2)(2/3). Independent.

**Common errors.** Confusing independent with mutually exclusive.

> **🧠 Mnemonic — independent vs exclusive**
> **"Independent: P multiplies; Exclusive: P adds"**
> *Why it sticks:* AND uses product, OR uses sum.

### 13.4 Bayes' theorem

**Definition.** For a partition E₁, …, Eₙ of the sample space and event A: P(Eᵢ | A) = P(Eᵢ)P(A | Eᵢ) / Σⱼ P(Eⱼ)P(A | Eⱼ).

**Key facts**
1. **Total probability:** P(A) = Σ P(Eᵢ)P(A | Eᵢ).
2. Partitions are mutually exclusive, exhaustive, with non-zero probabilities.
3. P(Eᵢ) are priors; P(Eᵢ | A) are posteriors.

**Worked example.** Bag I has 3 red, 4 black; Bag II has 4 red, 5 black. A bag is chosen at random, a red ball is drawn. P(red) = ½(3/7) + ½(4/9) = 55/126. P(Bag I | red) = (½)(3/7) / (55/126) = (27/126) / (55/126) = 27/55, since ½·3/7 = 3/14 = 27/126.

**Common errors.** Omitting the denominator sum; reversing P(A | E) and P(E | A).

> **🧠 Mnemonic — Bayes flow**
> **"Prior × Likelihood / Total"**
> P(cause | effect) = P(cause)·P(effect | cause) / P(effect).
> *Why it sticks:* flipping from effect to cause with the total as the divisor.

### 13.5 Random variable and its distribution

**Definition.** A **random variable** X is a real-valued function on the sample space. Its **probability distribution** lists values xᵢ with probabilities pᵢ = P(X = xᵢ), pᵢ ≥ 0, Σpᵢ = 1.

**Key facts**
1. **Binomial trial conditions:** finite number n of trials, independent, two outcomes, constant p. P(X = r) = ⁿCᵣ pʳ qⁿ⁻ʳ, q = 1 − p.
2. Variance Var(X) = E(X²) − [E(X)]² and standard deviation √Var(X) are in the textbook; > ⚠️ Unverified — whether variance is examined under the syllabus's "mean" wording is not confirmed.

**Worked example.** Two coins, X = number of heads: P(0) = ¼, P(1) = ½, P(2) = ¼; sum = 1.

**Common errors.** Probabilities not summing to 1; ignoring the n choose r factor.

> **🧠 Mnemonic — Bernoulli trial conditions**
> **"FICO" — Finite, Independent, Constant p, Only two outcomes**
> *Why it sticks:* four checks before using the binomial formula.

### 13.6 Mean

**Definition.** The **mean (expectation)** E(X) = μ = Σ xᵢ pᵢ.

**Key facts**
1. For binomial B(n, p): mean = np.
2. E(aX + b) = aE(X) + b.

**Worked example.** From the two-coin distribution: E(X) = 0·¼ + 1·½ + 2·¼ = 1. Also np = 2 × ½ = 1.

**Common errors.** Dividing by the number of outcomes instead of weighting by probabilities.

> **🧠 Mnemonic — expectation**
> **"x times p, then add up"** — E(X) = Σ x p.
> *Why it sticks:* weighted average, where p is the weight.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | properties of a relation | RST | R — Reflexive (a, a) S — Symmetric (a, b) gives (b, a) T — Transitive (a, b), (b, c) gives (a, c) |
| 2 | equivalence relation | RST = Equivalence | All three of R, S, T must hold; one missing means no equivalence. |
| 3 | injective vs surjective | "One-one = In-ject, Onto = Sur-jective (Sur = over, covers all)" | I — Injective: each Input has its own Image S — Surjective: Spreads over the whole codomain |
| 4 | inverse of a composition | "Socks and shoes" | Put on socks, then shoes; undo by removing shoes first, then socks. So (g∘f)⁻¹ = f⁻¹∘g⁻¹. |
| 5 | domains | "Sine/Cos need /x/ ≤ 1; Sec/Cosec need /x/ ≥ 1; Tan/Cot take all" | Reciprocal pairs flip: sin/cosec and cos/sec swap the inside and outside of (−1, 1). |
| 6 | which interval for which | "Co-functions use [0, π]; the rest use ±π/2" | cos⁻¹, cot⁻¹, sec⁻¹ (the "co"/reciprocal-of-cos family) go from 0 to π. sin⁻¹, tan⁻¹, cosec⁻¹ go from −π/2 to π/2. |
| 7 | complementary identities | "Co-pairs add to a right angle" | sin⁻¹ + cos⁻¹ = π/2; tan⁻¹ + cot⁻¹ = π/2; sec⁻¹ + cosec⁻¹ = π/2. |
| 8 | shape recall | "Sin and Tan climb; Cos and Cot fall" | sin⁻¹, tan⁻¹ increasing; cos⁻¹, cot⁻¹ decreasing. |
| 9 | order | "RC Cola" — Rows then Columns | R — rows first; C — columns second, always. |
| 10 | multiplication compatibility | "Inner match, outer result" | (m × n)(n × p): the inner numbers n must match; the outer m × p is the answer's order. |
| 11 | transpose of a product | "Socks and shoes again"** — reverse the order: (AB)ᵀ = BᵀAᵀ. |  |
| 12 | symmetric vs skew | "Symmetric = same (Aᵀ = A); Skew = sign flips (Aᵀ = −A)" |  |
| 13 | elementary operations | "SAM" — Swap, Add multiple, Multiply (scale) | S — swap two rows; A — add a multiple of one row to another; M — multiply a row by non-zero constant. |
| 14 | sign pattern for expansion | Chessboard: + − + / − + − / + − + | Sign of element (i, j) is (−1)^(i+j); the top-left is +, then alternate. |
| 15 | minor to cofactor | "Minor + sign pattern = Cofactor"** (apply the chessboard signs to minors). |  |
| 16 | adjoint of 2 × 2 | "Swap the main diagonal, flip the signs of the other" | a and d swap places; b and c just change sign. |
| 17 | consistency test | "Det non-zero: one; Det zero: check adj A·B" | /A/ ≠ 0 gives unique; /A/ = 0 and (adj A)B ≠ O inconsistent. |
| 18 | three conditions | "LRV" — Left, Right, Value | L — left-hand limit; R — right-hand limit; V — value f(c); all three equal. |
| 19 | implication | "Differentiable ⇒ Continuous (not back)" | D implies C; just like "Dog implies Creature", but not every creature is a dog. |
| 20 | chain rule | "Outside-in: differentiate the outer, keep the inner, multiply by the inner's derivative" |  |
| 21 | y-terms | "Every y brings its tail dy/dx" |  |
| 22 | log differentiation steps | "TDM" — Take log, Differentiate, Multiply by y |  |
| 23 | notation | "Prime, prime" — f″ means differentiate twice |  |
| 24 | steps for related rates | "WDSD" — Write the formula, Differentiate w.r.t. t, Substitute, Declare with units |  |
| 25 | sign of derivative | "Plus climbs, minus slides" | f′ > 0 climb (increasing); f′ < 0 slide (decreasing). |
| 26 | second derivative test | "Positive = Pit (min); Negative = Peak (max)" | f″ > 0 gives a pit-like curve (min); f″ < 0 gives a peak (max). |
| 27 | tangent versus normal slopes | "Tangent m, Normal −1/m"** — the normal is the negative reciprocal. |  |
| 28 | integrals of trig pairs | "Co-functions carry a minus" | ∫sin = −cos; ∫cosec² = −cot; but ∫cos = +sin; ∫sec² = +tan. |
| 29 | forms of partial fractions | "Linear: A; Repeated: A and B; Quadratic: Bx + C" | Linear factor needs a constant; repeated factor needs a term per power; irreducible quadratic needs a linear numerator. |
| 30 | choosing u | ILATE | I — Inverse trigonometric L — Logarithmic A — Algebraic T — Trigonometric E — Exponential |
| 31 | even/odd limits | "Even doubles, Odd vanishes" over (−a, a) |  |
| 32 | FTC | "Top minus bottom"** — F(b) − F(a). |  |
| 33 | area between curves | "Upper minus Lower"** ∫(top − bottom) dx. |  |
| 34 | check method | "Integral = geometry"** for lines: cross-check with ½ base × height. |  |
| 35 | symmetric curves | "Quarter times four"** — find one quadrant, multiply by 4. |  |
| 36 | parabola area | "Two halves"** — parabola y² = 4ax symmetric about x-axis, double the upper half. |  |
| 37 | ellipse area | "π a b"** — "pi-ab", like pie-and-b: replace r² of the circle with a·b. |  |
| 38 | order vs degree | "Order = Order of the highest derivative; Degree = Direct power of it" |  |
| 39 | constants vs order | "One constant per order" |  |
| 40 | separable | "Y with dy, X with dx"** — all y terms with dy on one side, x with dx on the other. |  |
| 41 | homogeneous substitution | "y = vx, v + x v′" |  |
| 42 | linear DE | "IF it is linear, multiply by e^∫P" | Standard form → find I.F. → y·I.F. = ∫Q·I.F. |
| 43 | vector from two points | "Head minus Tail"** — PQ = Q − P. |  |
| 44 | unit-vector dot table | "Same = 1, different = 0"** for î, ĵ, k̂. |  |
| 45 | cyclic order | î → ĵ → k̂ → î | Going forward in the cycle gives a plus (î × ĵ = k̂); backward gives a minus (ĵ × î = −k̂). |
| 46 | triple product | "Dot of cross" — a · (b × c), cycle freely, zero means flat (coplanar) |  |
| 47 | DC check | "l-m-n squared is one"** — l² + m² + n² = 1. |  |
| 48 | line equation | "Point plus parameter times direction"** — r = a + λb. |  |
| 49 | parallel vs perpendicular | "Parallel = Proportional; Perpendicular = Product-sum zero" |  |
| 50 | distance formula | "Cross the directions, dot the gap, divide by the cross" | (b₁×b₂) · (a₂−a₁), over /b₁×b₂/. |
| 51 | LPP formulation | "VOC" — Variables, Objective, Constraints | V — define decision variables; O — objective function; C — constraints (with x, y ≥ 0). |
| 52 | graphical method steps | "PSC" — Plot, Shade, Corners | P — plot the lines; S — shade the feasible region; C — calculate Z at the corners. |
| 53 | optima in a region | "Bounded: corners decide; Unbounded: test the half-plane" |  |
| 54 | conditional | "Given goes underneath"** — the conditioning event is in the denominator. |  |
| 55 | multiplication | "And means multiply, but update"** — P(A and B) = P(A) × P(B / A). |  |
| 56 | independent vs exclusive | "Independent: P multiplies; Exclusive: P adds" |  |
| 57 | Bayes flow | "Prior × Likelihood / Total" | P(cause / effect) = P(cause)·P(effect / cause) / P(effect). |
| 58 | Bernoulli trial conditions | "FICO" — Finite, Independent, Constant p, Only two outcomes |  |
| 59 | expectation | "x times p, then add up"** — E(X) = Σ x p. |  |

---

## Sources
- NCERT, Mathematics Part I and Part II, Textbook for Class XII (rationalised edition), as adopted by BSEB.
- Parent syllabus file: `../BR_Class-12_Science-PCM.md` (§3.3 Mathematics).
- Unit-wise mark weightage: BSEB official Mathematics syllabus PDF (not reproduced; unverified here).
