---
notes_for: school|TN|Class-12|Science-PCM
board: TN DGE / State Board (Samacheer Kalvi)
level: Class 12 (Higher Secondary, Standard Twelve)
subject: Mathematics
textbook: Mathematics, Standard Twelve, Volumes I and II (TN Textbook Corporation)
session: 2026-27
mnemonic_count: 54
last_written: 2026-10-19
---

# TN Class 12 — Mathematics: Complete Study Notes
*Based on the syllabus in `../TN_Class-12_Science-PCM.md`, section 3.3 · Textbook: Mathematics, Standard Twelve, Vol. I and II (TN Textbook Corporation)*

## How to use these notes
Twelve units = the twelve textbook chapters. Each sub-topic follows the same order: Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. Mnemonic blocks are marked with the brain icon and always decode the trigger line by line; all are collected again in the Master List at the end. Where a condition or form could not be confirmed against the state textbook it is flagged `⚠️ Unverified`.

---

## Unit 1 — Applications of Matrices and Determinants

### 1.1 Inverse of a non-singular matrix by the adjoint method

**Definition.** A square matrix A is **non-singular** if |A| ≠ 0. Its **inverse** A⁻¹ is the matrix with A·A⁻¹ = A⁻¹·A = I. The **adjoint** adj A is the transpose of the matrix of cofactors.

**Key facts**
1. A⁻¹ exists only if |A| ≠ 0.
2. A(adj A) = (adj A)A = |A|·I.
3. (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ; |adj A| = |A|ⁿ⁻¹ for an n×n matrix.
4. The cofactor Cᵢⱼ = (−1)ⁱ⁺ʲ Mᵢⱼ (Mᵢⱼ = minor).

**Rules.** A⁻¹ = (1/|A|)·adj A. For a 2×2 matrix [[a, b],[c, d]]: adj = [[d, −b],[−c, a]] (swap the diagonal, negate the off-diagonal).

**Worked example.** Find the inverse of A = [[1,2,3],[0,1,4],[5,6,0]].
|A| = 1(0 − 24) − 2(0 − 20) + 3(0 − 5) = −24 + 40 − 15 = 1.
Cofactors: C11 = −24, C12 = −(0 − 20) = 20, C13 = 0 − 5 = −5; C21 = −(0 − 18) = 18, C22 = 0 − 15 = −15, C23 = −(6 − 10) = 4; C31 = 8 − 3 = 5, C32 = −(4 − 0) = −4, C33 = 1.
adj A = transpose of the cofactor matrix = [[−24, 18, 5],[20, −15, −4],[−5, 4, 1]].
A⁻¹ = (1/1)·adj A = [[−24, 18, 5],[20, −15, −4],[−5, 4, 1]].
Check, row 1 of A × column 1 of A⁻¹: 1(−24) + 2(20) + 3(−5) = 1. ✓

**Common errors**
- Forgetting the **transpose** after finding cofactors.
- Dropping the alternating sign pattern + − + / − + − / + − +.
- Dividing by |A| only on some entries.

> **🧠 Mnemonic — steps of the adjoint method**
> **CTD**
> C — Cofactors of every entry (with signs)
> T — Transpose the cofactor matrix to get adj A
> D — Divide by the determinant |A|
> *Why it sticks:* "CTD" reads like the order of the three jobs, left to right.

### 1.2 Elementary row and column operations

**Definition.** An **elementary operation** changes a matrix without changing the solution set (rows) or the rank. There are three kinds on rows (Rᵢ) or columns (Cᵢ).

**Key facts**
1. Interchange: Rᵢ ↔ Rⱼ.
2. Scale: Rᵢ → kRᵢ (k ≠ 0).
3. Add a multiple: Rᵢ → Rᵢ + kRⱼ.
4. Each operation corresponds to multiplying by an elementary matrix, which is invertible.
5. When finding an inverse or solving by reduction, use **only row operations or only column operations**, never both.

**Worked example.** Reduce [[2,1],[1,1]] to the identity using rows.
R1 ↔ R2: [[1,1],[2,1]]. R2 → R2 − 2R1: [[1,1],[0,−1]]. R2 → −R2: [[1,1],[0,1]]. R1 → R1 − R2: [[1,0],[0,1]] = I.

**Common errors**
- Multiplying a row by 0 (not allowed).
- Mixing row and column operations in one inversion.
- Changing R1 and then using the new R1 in the same step on R2 without rewriting.

> **🧠 Mnemonic — the three elementary operations**
> **SMA**
> S — Swap two rows
> M — Multiply a row by a non-zero constant
> A — Add a multiple of one row to another
> *Why it sticks:* "SMA" is a short word and the three letters follow the order the operations are usually taught.

### 1.3 Inverse by Gauss–Jordan elimination

**Definition.** Write the **augmented matrix** [A | I] and apply row operations until the left block becomes I; the right block is then A⁻¹.

**Key facts**
1. [A | I] → [I | A⁻¹] by row operations alone.
2. If a row of zeros appears on the left, A is singular and has no inverse.
3. Gauss–Jordan reduces to **reduced** form (zeros above and below each pivot); Gaussian stops at echelon form.

**Worked example.** Invert A = [[2,1],[1,1]].
[2 1 | 1 0 ; 1 1 | 0 1]. R1 ↔ R2: [1 1 | 0 1 ; 2 1 | 1 0]. R2 → R2 − 2R1: [1 1 | 0 1 ; 0 −1 | 1 −2]. R2 → −R2: [1 1 | 0 1 ; 0 1 | −1 2]. R1 → R1 − R2: [1 0 | 1 −1 ; 0 1 | −1 2].
A⁻¹ = [[1, −1],[−1, 2]]. Check with the adjoint: |A| = 1, adj A = [[1,−1],[−1,2]]. ✓

**Common errors**
- Applying an operation to the left block but forgetting the right block.
- Arithmetic slips with negatives on the right block.

> **🧠 Mnemonic — direction of the transformation**
> **A-I flips to I-A⁻¹**
> A — start with A on the left, identity on the right
> I — the identity is the target on the left
> A⁻¹ — the answer appears on the right
> *Why it sticks:* the two blocks swap roles: [A | I] becomes [I | A⁻¹].

### 1.4 Rank of a matrix — by minors and by row-echelon form

**Definition.** The **rank** ρ(A) is the largest order r of a **non-zero minor** of A (equivalently, the number of non-zero rows in a row-echelon form). A **row-echelon form** has each non-zero row starting with more leading zeros than the row above, and zero rows at the bottom.

**Key facts**
1. ρ(A) ≤ min(m, n) for an m×n matrix; ρ(0) = 0.
2. Elementary operations do not change rank.
3. ρ(A) = ρ(Aᵀ).
4. A square n×n matrix is non-singular iff ρ(A) = n.

**Worked example.** Rank of A = [[1,2,3],[2,4,6],[1,1,1]].
Echelon: R2 → R2 − 2R1 gives [0,0,0]; R3 → R3 − R1 gives [0,−1,−2]. Rows: [1,2,3], [0,−1,−2], [0,0,0] → 2 non-zero rows, ρ = 2.
By minors: |A| = 0 (row 2 = 2 × row 1), so ρ < 3; the minor |[[1,2],[1,1]]| = 1 − 2 = −1 ≠ 0, so ρ = 2. ✓

**Common errors**
- Counting zero rows as part of the rank.
- Stopping minors at 2×2 without first testing the 3×3 determinant.

> **🧠 Mnemonic — reading the rank**
> **RRR**
> R — Rank equals
> R — the number of Rows that
> R — Remain non-zero in echelon form
> *Why it sticks:* three R's, one sentence.

### 1.5 Applications to systems of linear equations — matrix inversion method, Cramer's rule, Gaussian elimination

**Definition.** A system AX = B of n equations in n unknowns can be solved three ways.

**Rules**
- **Matrix inversion:** X = A⁻¹B (needs |A| ≠ 0).
- **Cramer's rule:** x = Δx/Δ, y = Δy/Δ, z = Δz/Δ, where Δ = |A| ≠ 0 and Δx is Δ with the x-column replaced by the constants.
- **Gaussian elimination:** reduce [A | B] to echelon form, then back-substitute.

**Worked example.** Solve x + y + z = 6; 2x − y + z = 3; x + 2y − z = 2.
Cramer: Δ = |1 1 1; 2 −1 1; 1 2 −1| = 1(1 − 2) − 1(−2 − 1) + 1(4 + 1) = −1 + 3 + 5 = 7.
Δx = |6 1 1; 3 −1 1; 2 2 −1| = 6(1 − 2) − 1(−3 − 2) + 1(6 + 2) = −6 + 5 + 8 = 7 → x = 1.
Δy = |1 6 1; 2 3 1; 1 2 −1| = 1(−3 − 2) − 6(−2 − 1) + 1(4 − 3) = −5 + 18 + 1 = 14 → y = 2.
Δz = |1 1 6; 2 −1 3; 1 2 2| = 1(−2 − 6) − 1(4 − 3) + 6(4 + 1) = −8 − 1 + 30 = 21 → z = 3.
Gaussian check: [1 1 1 | 6; 2 −1 1 | 3; 1 2 −1 | 2]; R2 − 2R1 → [0 −3 −1 | −9]; R3 − R1 → [0 1 −2 | −4]; swap R2, R3; R3 + 3R2 → [0 0 −7 | −21]. So z = 3; y − 6 = −4 → y = 2; x + 2 + 3 = 6 → x = 1. ✓

**Common errors**
- Using Cramer's rule when Δ = 0.
- Replacing the wrong column when forming Δx, Δy, Δz.
- Sign errors in expanding a 3×3 determinant along the first row.

> **🧠 Mnemonic — which column to replace in Cramer's rule**
> **x-y-z, column 1-2-3**
> x — replace column 1 (x-coefficients) by the constants
> y — replace column 2 by the constants
> z — replace column 3 by the constants
> *Why it sticks:* the variable's position in the alphabet list matches the column number.

### 1.6 Consistency and inconsistency of non-homogeneous systems

**Definition.** A system AX = B (B ≠ 0) is **consistent** if it has at least one solution, **inconsistent** if it has none. Let [A | B] be the augmented matrix and n the number of unknowns.

**Rules (rank test)**
- ρ(A) = ρ([A|B]) = n → consistent, **unique** solution.
- ρ(A) = ρ([A|B]) < n → consistent, **infinitely many** solutions (n − ρ free parameters).
- ρ(A) ≠ ρ([A|B]) → **inconsistent**.

**Worked example.** x + y = 2; 2x + 2y = 5. [A|B] = [1 1 | 2; 2 2 | 5]; R2 − 2R1 → [0 0 | 1]. ρ(A) = 1, ρ([A|B]) = 2, unequal → inconsistent. For x + y = 2; 2x + 2y = 4, R2 − 2R1 → [0 0 | 0], both ranks 1 < 2 → infinitely many solutions (x = 2 − t, y = t).

**Common errors**
- Comparing ranks with n instead of with each other first.
- Reducing only A and ignoring the extra column of B.

> **🧠 Mnemonic — rank test outcomes**
> **E-E-U**
> E — Equal ranks and equal to n: Exactly one solution
> E — Equal ranks but less than n: Endless solutions
> U — Unequal ranks: Unsolvable
> *Why it sticks:* the repeated E's pair with "equal"; U is the odd one out.

### 1.7 Homogeneous systems and non-trivial solutions

**Definition.** A **homogeneous** system is AX = 0. It is always consistent, since X = 0 (the **trivial** solution) works.

**Rules**
- ρ(A) = n → only the trivial solution.
- ρ(A) < n → **non-trivial** solutions exist (infinitely many, n − ρ parameters).
- For n equations in n unknowns: non-trivial solutions exist iff |A| = 0.

**Worked example.** x + y + z = 0; x − y + z = 0; 3x + y + 3z = 0. R2 − R1 → [0 −2 0]; R3 − 3R1 → [0 −2 0]. So y = 0 and x + z = 0; ρ = 2 < 3. Put z = t: (x, y, z) = (−t, 0, t). Check eq. 3: −3t + 0 + 3t = 0. ✓

**Common errors**
- Saying "no solution" for a homogeneous system.
- Forgetting that |A| = 0 is needed (not just ρ < n) only for the square case.

> **🧠 Mnemonic — trivial vs non-trivial**
> **FULL = trivial, LOW = non-trivial**
> FULL — full rank (ρ = n) gives only the zero solution
> LOW — low rank (ρ < n) gives extra, non-zero solutions
> *Why it sticks:* a "full" matrix leaves no freedom; a "low" one leaves room.

### 1.8 Applications to networks and traffic-flow problems

**Definition.** In a **flow network** the amount entering each junction equals the amount leaving (**conservation of flow**). This gives a linear system.

**Rules.** At each node: Σ inflow = Σ outflow. Solve with Gaussian elimination; free variables give a family of solutions bounded by non-negativity.

**Worked example.** 80 vehicles/min enter node A and leave along x1 and x2. Node B receives x2 plus 30 from outside and sends x3. Node C receives x1 and x3 and 110 leave the system.
A: x1 + x2 = 80. B: x2 + 30 = x3. C: x1 + x3 = 110.
From B, x3 = x2 + 30. Into C: x1 + x2 + 30 = 110 → x1 + x2 = 80 (same as A: the system is consistent with one free variable).
Let x2 = t: x1 = 80 − t, x3 = t + 30, with 0 ≤ t ≤ 80. For t = 20: x1 = 60, x2 = 20, x3 = 50.

**Common errors**
- Treating the flow direction inconsistently (mixing in and out).
- Ignoring non-negativity of the free parameter.

> **🧠 Mnemonic — node rule**
> **IN = OUT**
> I — Inflow into a junction
> N — Never lost: equals
> OUT — the Outflow
> *Why it sticks:* the equation sign itself is the rule.

---

## Unit 2 — Complex Numbers

### 2.1 Introduction and the imaginary unit

**Definition.** The **imaginary unit** i is defined by i² = −1. A **complex number** is z = a + ib with a, b real; a = Re z, b = Im z.

**Key facts**
1. i⁴ = 1, so powers of i repeat every 4 steps.
2. Two complex numbers are equal iff real and imaginary parts are equal.
3. √−1 = i, but √(−a) = i√a only for a > 0; √(ab) = √a√b is not valid when both a, b are negative.
4. Every quadratic with negative discriminant has roots in ℂ.

**Rules.** iⁿ: n ≡ 0 → 1; 1 → i; 2 → −1; 3 → −i (mod 4).

**Worked example.** Evaluate i²⁰²³. 2023 = 4 × 505 + 3, so i²⁰²³ = i³ = −i. Also i⁻¹ = 1/i = i/(i·i) = −i.

**Common errors**
- Writing √(−2)·√(−3) = √6 (the correct value is i√2 · i√3 = −√6).
- Taking i² = 1.

> **🧠 Mnemonic — cycle of powers of i**
> **1, i, −1, −i**
> 1 — i⁰ (or i⁴)
> i — i¹
> −1 — i²
> −i — i³
> *Why it sticks:* a four-step loop that returns to 1, like the four compass points.

### 2.2 Rectangular form and Argand plane

**Definition.** The **rectangular (Cartesian) form** is z = x + iy. The **Argand plane** pairs z with the point (x, y): the horizontal axis is the **real axis**, the vertical axis is the **imaginary axis**.

**Key facts**
1. z = x + iy ↔ P(x, y) ↔ position vector OP.
2. Real numbers lie on the x-axis; purely imaginary numbers on the y-axis.
3. Addition of complex numbers is vector addition.

**Worked example.** Plot z1 = 3 + 2i, z2 = −1 + 4i. They are the points (3, 2) and (−1, 4). z1 + z2 = 2 + 6i is the point (2, 6), the fourth vertex of the parallelogram O, z1, z1+z2, z2.

**Common errors**
- Plotting the point as (x, iy) with "i" on the coordinate.
- Mixing the roles of the real and imaginary axes.

### 2.3 Algebraic operations

**Definition.** For z1 = a + ib, z2 = c + id: addition and subtraction are done component-wise; multiplication uses i² = −1; division multiplies numerator and denominator by the conjugate of the denominator.

**Rules**
- z1 + z2 = (a + c) + i(b + d).
- z1 z2 = (ac − bd) + i(ad + bc).
- z1/z2 = z1 z̄2 / |z2|² = [(ac + bd) + i(bc − ad)]/(c² + d²).

**Worked example.** (2 + 3i)(1 − 2i) = 2 − 4i + 3i − 6i² = 2 − i + 6 = 8 − i.
(3 + 4i)/(1 − 2i) = (3 + 4i)(1 + 2i)/(1 + 4) = (3 + 6i + 4i + 8i²)/5 = (−5 + 10i)/5 = −1 + 2i.

**Common errors**
- Forgetting i² = −1 in the product.
- Dividing without multiplying top and bottom by the conjugate.

### 2.4 Conjugate and modulus and their properties

**Definition.** The **conjugate** of z = x + iy is z̄ = x − iy. The **modulus** is |z| = √(x² + y²).

**Key facts**
1. z z̄ = |z|²; z + z̄ = 2 Re z; z − z̄ = 2i Im z.
2. conj(z1 ± z2) = z̄1 ± z̄2; conj(z1 z2) = z̄1 z̄2; conj(z1/z2) = z̄1/z̄2; conj(z̄) = z.
3. |z1 z2| = |z1||z2|; |z1/z2| = |z1|/|z2|; |zⁿ| = |z|ⁿ; |z̄| = |z|.
4. Triangle inequality: |z1 + z2| ≤ |z1| + |z2|; |z1 − z2| ≥ ||z1| − |z2||.
5. z is real iff z = z̄; purely imaginary iff z = −z̄ (z ≠ 0).

**Worked example.** Find |z| for z = (1 + i)/(1 − i). Multiply: (1 + i)²/2 = (1 + 2i − 1)/2 = i, so |z| = 1. Alternatively |1 + i|/|1 − i| = √2/√2 = 1. ✓

**Common errors**
- Writing |z1 + z2| = |z1| + |z2| (true only if collinear, same direction).
- Treating |z|² as x² + y²i.

> **🧠 Mnemonic — conjugate-modulus identity**
> **z z-bar is mod-squared**
> z — the number
> z-bar — its mirror image in the real axis
> mod² — their product is the squared length |z|²
> *Why it sticks:* (x + iy)(x − iy) is a difference of squares with the i² turning minus into plus.

### 2.5 Geometrical interpretation

**Definition.** |z1 − z2| is the **distance** between the points z1 and z2 in the Argand plane; arg(z) is the angle OP makes with the positive real axis.

**Rules**
- |z − z0| = r: **circle**, centre z0, radius r.
- |z − z1| = |z − z2|: **perpendicular bisector** of the segment z1z2.
- |z − z1| + |z − z2| = 2a (> |z1 − z2|): ellipse with foci z1, z2.
- Multiplication by i rotates a point by 90° anticlockwise about O.

**Worked example.** Describe |z − 2 + i| = 3. Write z − (2 − i): circle with centre 2 − i = (2, −1), radius 3. Describe |z − 1| = |z + 1|: points equidistant from (1,0) and (−1,0): the imaginary axis (x = 0).

**Common errors**
- Reading |z − 2 + i| as centre (2, −1) vs (−2, 1) wrongly; the centre is the number being subtracted, here 2 − i.
- Forgetting the distance equals a modulus of a **difference**.

### 2.6 Polar and Euler form

**Definition.** With r = |z| and θ = arg z, the **polar form** is z = r(cos θ + i sin θ). The **Euler form** is z = re^(iθ), using e^(iθ) = cos θ + i sin θ.

**Key facts**
1. x = r cos θ, y = r sin θ; tan θ = y/x (quadrant decided by signs).
2. z1 z2 = r1 r2 e^(i(θ1+θ2)); z1/z2 = (r1/r2) e^(i(θ1−θ2)).
3. arg(z1 z2) = arg z1 + arg z2 (mod 2π); arg(z1/z2) = arg z1 − arg z2 (mod 2π).
4. e^(iπ) = −1 (Euler's identity e^(iπ) + 1 = 0).

**Worked example.** Write 1 + i√3 in polar form: r = √(1 + 3) = 2, tan θ = √3, first quadrant, θ = π/3. So 1 + i√3 = 2(cos π/3 + i sin π/3) = 2e^(iπ/3). Write −1 + i: r = √2; the point is in quadrant II; reference angle π/4, θ = π − π/4 = 3π/4; so −1 + i = √2 e^(i3π/4).

**Common errors**
- Using θ = tan⁻¹(y/x) blindly without checking the quadrant.
- Adding moduli when multiplying (multiply moduli, add arguments).

### 2.7 Principal argument

**Definition.** The **principal argument** Arg z is the value of arg z with −π < Arg z ≤ π.

**Rules.** Let α = tan⁻¹|y/x| (acute reference angle).
- Quadrant I: Arg = α. Quadrant II: π − α. Quadrant III: −(π − α) = α − π. Quadrant IV: −α.

**Worked example.** z = −1 − i: α = tan⁻¹(1) = π/4, quadrant III, so Arg z = π/4 − π = −3π/4. For z = −2i, Arg z = −π/2; for z = −3, Arg z = π.

**Common errors**
- Giving 5π/4 for quadrant III (outside the principal range).
- Using the range [0, 2π).

> **🧠 Mnemonic — signs by quadrant (principal argument)**
> **ASTC**
> A — All (quadrant I): Arg = α, all trig ratios positive
> S — Sine positive (quadrant II): Arg = π − α
> T — Tangent positive (quadrant III): Arg = α − π
> C — Cosine positive (quadrant IV): Arg = −α
> *Why it sticks:* "ASTC" is the standard anticlockwise quadrant chant ("Add Sugar To Coffee").

### 2.8 De Moivre's theorem and its applications

**Definition.** **De Moivre's theorem:** for every integer n, (cos θ + i sin θ)ⁿ = cos nθ + i sin nθ. (It also holds for rational n for one value of the root.)

**Key facts**
1. Equivalent to (e^(iθ))ⁿ = e^(inθ).
2. Applications: powers of complex numbers, multiple-angle formulae, nth roots.
3. z + 1/z = 2cos θ, zⁿ + 1/zⁿ = 2cos nθ for |z| = 1, z = cos θ + i sin θ.

**Worked example.** (1 + i)⁸: r = √2, θ = π/4. (√2)⁸ = 16; angle 8 × π/4 = 2π. Value = 16(cos 2π + i sin 2π) = 16.
Multiple angle: (cos θ + i sin θ)³ = cos 3θ + i sin 3θ. Expand the left: cos³θ + 3i cos²θ sin θ − 3 cos θ sin²θ − i sin³θ. Real parts equal: cos 3θ = cos³θ − 3 cos θ sin²θ = cos³θ − 3 cos θ(1 − cos²θ) = 4cos³θ − 3 cos θ.

**Common errors**
- Applying the theorem when the modulus is not 1 without raising r to the power.
- Forgetting to reduce the final angle to the principal range if asked.

> **🧠 Mnemonic — de Moivre in one line**
> **Modulus powers, angle multiplies**
> Modulus — raise r to the n-th power
> Powers — i.e. rⁿ
> Angle — multiply θ by n
> *Why it sticks:* a power acts on the size, a multiple acts on the turn.

### 2.9 Roots of a complex number, nth roots of unity and their geometric representation

**Definition.** The **n-th roots** of z = r(cos θ + i sin θ) are the n values z^(1/n) = r^(1/n) [cos((θ + 2kπ)/n) + i sin((θ + 2kπ)/n)], k = 0, 1, …, n − 1. The **n-th roots of unity** are the roots of zⁿ = 1: ωₖ = cos(2kπ/n) + i sin(2kπ/n) = e^(2πik/n).

**Key facts**
1. They lie on the **unit circle** and are the vertices of a **regular n-gon** with one vertex at 1.
2. With ω = e^(2πi/n): the roots are 1, ω, ω², …, ωⁿ⁻¹, and 1 + ω + ω² + … + ωⁿ⁻¹ = 0.
3. Product of all n-th roots of unity = (−1)ⁿ⁻¹.
4. Cube roots of unity: 1, ω, ω² with ω = (−1 + i√3)/2, ω³ = 1, 1 + ω + ω² = 0.

**Worked example.** Cube roots of 8i: r = 8, θ = π/2. Roots = 2[cos((π/2 + 2kπ)/3) + i sin(…)].
k = 0: angle π/6 → 2(√3/2 + i/2) = √3 + i. k = 1: angle 5π/6 → −√3 + i. k = 2: angle 3π/2 → −2i.
Check (√3 + i)³: modulus 2³ = 8, angle 3 × 30° = 90° → 8i. ✓ They are 120° apart on a circle of radius 2.

**Common errors**
- Listing only the principal root.
- Using (θ + k)/n instead of (θ + 2kπ)/n.

> **🧠 Mnemonic — properties of roots of unity**
> **S-P-U**
> S — the Sum of all n-th roots is zero
> P — the Product is (−1)ⁿ⁻¹
> U — all lie on the Unit circle, equally spaced
> *Why it sticks:* equal spacing around a circle cancels out to zero, like balanced spokes.

---

## Unit 3 — Theory of Equations

### 3.1 Polynomial equations

**Definition.** A **polynomial** of degree n is p(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + … + a₁x + a₀ (aₙ ≠ 0). A **polynomial equation** is p(x) = 0; a **root** (zero) is a value α with p(α) = 0.

**Key facts**
1. **Remainder theorem:** the remainder when p(x) is divided by (x − a) is p(a).
2. **Factor theorem:** (x − a) is a factor of p(x) iff p(a) = 0.
3. **Rational root theorem:** if p/q (lowest terms) is a rational root of an integer-coefficient polynomial, then p divides a₀ and q divides aₙ.

**Worked example.** Solve x³ − 6x² + 11x − 6 = 0. Possible rational roots: ±1, ±2, ±3, ±6. p(1) = 1 − 6 + 11 − 6 = 0, so (x − 1) is a factor. Divide: x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6) = (x − 1)(x − 2)(x − 3). Roots 1, 2, 3.

**Common errors**
- Testing only positive candidates.
- Saying p(a) = 0 implies (x + a) is a factor (the factor is x − a).

### 3.2 The fundamental theorem of algebra

**Definition.** **Fundamental theorem of algebra:** every non-constant polynomial with complex coefficients has at least one complex root.

**Key facts**
1. Consequently a polynomial of degree n has exactly n complex roots counted with multiplicity.
2. p(x) = aₙ(x − α₁)(x − α₂)…(x − αₙ).
3. A polynomial of odd degree with real coefficients has at least one real root.

**Worked example.** x⁴ − 1 has 4 roots: 1, −1, i, −i (x⁴ − 1 = (x² − 1)(x² + 1) = (x − 1)(x + 1)(x − i)(x + i)). A repeated factor, as in (x − 2)²(x + 1), has root 2 counted twice: 3 roots for degree 3.

**Common errors**
- Counting distinct roots only and saying "fewer than n roots".
- Believing real-coefficient equations always have a real root (false for even degree, e.g. x² + 1).

### 3.3 Relations between roots and coefficients (Vieta's formulae)

**Definition.** **Vieta's formulae** express symmetric functions of the roots through the coefficients.

**Rules**
- Quadratic ax² + bx + c = 0: α + β = −b/a, αβ = c/a.
- Cubic ax³ + bx² + cx + d = 0: Σα = −b/a, Σαβ = c/a, αβγ = −d/a.
- Quartic ax⁴ + bx³ + cx² + dx + e = 0: Σα = −b/a, Σαβ = c/a, Σαβγ = −d/a, αβγδ = e/a.
- Useful: α² + β² + γ² = (Σα)² − 2Σαβ.

**Worked example.** If α, β, γ are roots of x³ + 2x² + 3x + 4 = 0, find α² + β² + γ². Here a = 1, b = 2, c = 3, d = 4: Σα = −2, Σαβ = 3. So α² + β² + γ² = (−2)² − 2(3) = 4 − 6 = −2 (negative, so some roots are complex).

**Common errors**
- Forgetting the alternating signs.
- Not dividing by the leading coefficient when a ≠ 1.

> **🧠 Mnemonic — signs in Vieta's formulae**
> **minus, plus, minus, plus**
> minus — sum of roots = −(next coefficient)/(leading)
> plus — sum of products in pairs = +
> minus — products in threes = −
> plus — product of four = +
> *Why it sticks:* the sign alternates starting with minus, matching (−1)ᵏ.

### 3.4 Formation of equations with given roots

**Definition.** The monic polynomial with roots α₁,…,αₙ is (x − α₁)…(x − αₙ).

**Rules**
- Quadratic: x² − (sum)x + product = 0.
- Cubic: x³ − (Σα)x² + (Σαβ)x − αβγ = 0.

**Worked example.** Form the cubic with roots 1, 2, −3. Σα = 0; Σαβ = (1)(2) + (2)(−3) + (1)(−3) = 2 − 6 − 3 = −7; αβγ = −6. Equation: x³ − 0x² + (−7)x − (−6) = x³ − 7x + 6 = 0. Check: (x − 1)(x − 2)(x + 3) = (x² − 3x + 2)(x + 3) = x³ + 3x² − 3x² − 9x + 2x + 6 = x³ − 7x + 6. ✓

**Common errors**
- Using + αβγ instead of − αβγ in the constant term.
- Missing a term that has zero coefficient (like the x² term here).

### 3.5 Nature of roots

**Definition.** The **nature** of roots (real/complex, distinct/repeated) is decided by the discriminant and by structural theorems.

**Key facts**
1. Quadratic: Δ = b² − 4ac; Δ > 0 two real distinct; Δ = 0 equal real; Δ < 0 complex conjugate pair.
2. Real-coefficient polynomials of odd degree always have at least one real root.
3. Cubic x³ + px + q: Δ = −4p³ − 27q². Δ > 0 three distinct real roots; Δ = 0 repeated root; Δ < 0 one real and two complex.

> ⚠️ Unverified — the cubic discriminant criterion is standard algebra but may lie beyond what the state textbook asks; the textbook's own nature-of-roots problems mainly use conjugate pairs and Descartes' rule.

**Worked example.** x³ − 3x + 1 = 0: p = −3, q = 1. Δ = −4(−27) − 27(1) = 108 − 27 = 81 > 0 → three distinct real roots.

**Common errors**
- Applying the quadratic discriminant to a cubic.
- Confusing "equal roots" with "no real roots".

### 3.6 Irrational and complex roots occurring in conjugate pairs

**Definition.** For a polynomial with **real** coefficients, if a + ib is a root then a − ib is also a root (multiplicity equal). For **rational** coefficients, if a + √b (b not a perfect square) is a root then a − √b is a root.

**Key facts**
1. Both pairs are needed for rational-coefficient polynomials with a root like p + i√q or p + √q.
2. A rational-coefficient polynomial with root √2 + √3 has also −√2 + √3, √2 − √3, −√2 − √3 (degree 4).

**Worked example.** Given 2 + i is a root of x³ − 6x² + 13x − 10 = 0, find the others. Conjugate 2 − i is a root. Sum of roots = 6 (from −b/a), so the third root = 6 − (2 + i) − (2 − i) = 2. Check: (x² − 4x + 5)(x − 2) = x³ − 2x² − 4x² + 8x + 5x − 10 = x³ − 6x² + 13x − 10. ✓
Minimum polynomial of √2 + √3: x = √2 + √3, x² = 5 + 2√6, (x² − 5)² = 24, so x⁴ − 10x² + 1 = 0.

**Common errors**
- Applying the conjugate-pair theorem to non-real coefficients.
- Giving only one irrational conjugate when two surds are present.

### 3.7 Transformation of equations

**Definition.** A **transformation** produces a new equation whose roots are a specified function of the old roots, found by substitution.

**Rules**
- Roots **increased by h** (α → α + h): replace x by x − h.
- Roots **decreased by h**: replace x by x + h.
- Roots **multiplied by k**: replace x by x/k.
- **Reciprocal** roots (1/α): replace x by 1/x, then clear fractions.
- Roots **negated**: replace x by −x.
- To remove the second term (shift by h): choose h = −b/(na) for aₙ = a.

**Worked example.** The roots of x³ − 6x² + 11x − 6 = 0 are 1, 2, 3. Find the equation whose roots are each increased by 1 (2, 3, 4): replace x by x − 1.
(x − 1)³ − 6(x − 1)² + 11(x − 1) − 6 = (x³ − 3x² + 3x − 1) − (6x² − 12x + 6) + (11x − 11) − 6 = x³ − 9x² + 26x − 24.
Check: (x − 2)(x − 3)(x − 4) = (x² − 5x + 6)(x − 4) = x³ − 9x² + 26x − 24. ✓

**Common errors**
- Replacing x by x + h when the roots increase (direction reversed).
- Forgetting to multiply through after substituting 1/x.

> **🧠 Mnemonic — direction of substitution**
> **Opposite Sign**
> Opposite — to move roots up by h, substitute x − h
> Sign — the sign in the substitution is the opposite of the shift
> *Why it sticks:* the substitution undoes what the roots do, like a mirror.

### 3.8 Reciprocal equations

**Definition.** A **reciprocal equation** is one unchanged (up to sign) when x is replaced by 1/x: if α is a root then 1/α is a root.

**Key facts**
1. **Type I:** coefficients equidistant from the ends are **equal** (aᵢ = aₙ₋ᵢ). Type II: they are **equal in magnitude, opposite in sign** (aᵢ = −aₙ₋ᵢ).
2. Type II of even degree has roots 1 and −1; odd degree Type I has root −1; odd degree Type II has root 1.
3. Method: divide by x^(n/2) and put y = x + 1/x (so x² + 1/x² = y² − 2, x³ + 1/x³ = y³ − 3y).

**Worked example.** Solve 6x⁴ − 35x³ + 62x² − 35x + 6 = 0. Divide by x²: 6(x² + 1/x²) − 35(x + 1/x) + 62 = 0. Put y = x + 1/x: 6(y² − 2) − 35y + 62 = 0 → 6y² − 35y + 50 = 0 → y = (35 ± √(1225 − 1200))/12 = (35 ± 5)/12 = 10/3 or 5/2.
x + 1/x = 10/3 → 3x² − 10x + 3 = 0 → x = 3, 1/3. x + 1/x = 5/2 → 2x² − 5x + 2 = 0 → x = 2, 1/2.
Roots: 3, 1/3, 2, 1/2 (sum = 35/6 ✓).

**Common errors**
- Forgetting that x = 1 or x = −1 may be roots in odd-degree cases (divide them out first).
- Using x² + 1/x² = y² instead of y² − 2.

### 3.9 Descartes' rule of signs

**Definition.** **Descartes' rule:** the number of **positive** real roots of p(x) = 0 is either equal to the number of sign changes in the coefficients of p(x), or less than it by an even number. The number of **negative** real roots is found likewise from p(−x).

**Key facts**
1. Zero coefficients are skipped; roots counted with multiplicity.
2. Number of imaginary (non-real) roots ≥ n − (max positive + max negative real roots).

**Worked example.** p(x) = x⁴ + x³ − x² + x − 1. Signs: + + − + −: changes between (+,−), (−,+), (+,−) = 3, so 3 or 1 positive roots. p(−x) = x⁴ − x³ − x² − x − 1: signs + − − − −: 1 change → exactly 1 negative root. Maximum real roots 3 + 1 = 4 so at least 0 non-real roots; minimum real = 1 + 1 = 2, so up to 2 non-real roots.

**Common errors**
- Forgetting "less by an even number".
- Computing p(−x) incorrectly (change the sign of odd-power terms only).

> **🧠 Mnemonic — Descartes' rule**
> **Sign changes: count or count minus two**
> Positive — count sign changes of p(x)
> Negative — count sign changes of p(−x)
> Minus two — each answer may drop by 2, 4, …
> *Why it sticks:* complex roots vanish in conjugate pairs, so the count drops two at a time.

### 3.10 Approximate solution of polynomial equations

**Definition.** When no closed-form root exists, locate a root by the **intermediate value theorem** (a sign change of f on [a, b] gives a root inside) and refine it by iteration.

> ⚠️ Unverified — the exact method named in the state textbook for this sub-topic (for example Newton's method, Horner's method or bisection) was not confirmed. Newton–Raphson is shown below as a standard method.

**Rules.** Newton–Raphson: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ). Bisection: repeatedly halve the interval where the sign changes.

**Worked example.** Root of x³ − 2x − 5 = 0. f(2) = 8 − 4 − 5 = −1, f(3) = 27 − 6 − 5 = 16: a root lies in (2, 3). f′ = 3x² − 2. x₀ = 2: f′(2) = 10, x₁ = 2 − (−1)/10 = 2.1. f(2.1) = 9.261 − 4.2 − 5 = 0.061; f′(2.1) = 13.23 − 2 = 11.23; x₂ = 2.1 − 0.061/11.23 = 2.1 − 0.0054 = 2.0946. (True root ≈ 2.0946.)

**Common errors**
- Starting where f′ ≈ 0.
- Not checking the sign change first.

---

## Unit 4 — Inverse Trigonometric Functions

### 4.1 Domains, ranges and principal values of sin⁻¹, cos⁻¹, tan⁻¹, cosec⁻¹, sec⁻¹ and cot⁻¹

**Definition.** Each trigonometric function is restricted to an interval on which it is one-one and onto its range; its inverse on that interval gives the **principal value**.

**Key facts**

| Function | Domain | Range (principal values) |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | ℝ | (−π/2, π/2) |
| cot⁻¹ x | ℝ | (0, π) |
| sec⁻¹ x | ℝ − (−1, 1) | [0, π] − {π/2} |
| cosec⁻¹ x | ℝ − (−1, 1) | [−π/2, π/2] − {0} |

**Worked example.** Principal values: sin⁻¹(−1/2) = −π/6; cos⁻¹(−1/2) = 2π/3; tan⁻¹(−√3) = −π/3; sec⁻¹(2) = π/3; cosec⁻¹(−√2) = −π/4; cot⁻¹(−1) = 3π/4. Also sin⁻¹(sin 4π/3): sin(4π/3) = −√3/2, so the value is −π/3, not 4π/3.

**Common errors**
- Giving a value outside the principal range.
- Taking cot⁻¹(−1) = −π/4 (its range is (0, π), so 3π/4).

> **🧠 Mnemonic — which principal range**
> **SaTCo goes ±π/2; CCS goes 0 to π**
> SaTCo — Sin⁻¹, Tan⁻¹, Cosec⁻¹: range inside [−π/2, π/2]
> CCS — Cos⁻¹, Cot⁻¹, Sec⁻¹: range inside [0, π]
> *Why it sticks:* the "co-" and secant functions start at zero; sin, tan, cosec straddle zero.

### 4.2 Graphs of inverse trigonometric functions

**Definition.** The graph of f⁻¹ is the reflection of the graph of the restricted f in the line y = x.

**Key facts**
1. y = sin⁻¹ x: increasing, from (−1, −π/2) through (0, 0) to (1, π/2); odd function.
2. y = cos⁻¹ x: decreasing, from (−1, π) through (0, π/2) to (1, 0).
3. y = tan⁻¹ x: increasing, through the origin, asymptotes y = ±π/2.
4. y = cot⁻¹ x: decreasing, asymptotes y = 0 and y = π, passing through (0, π/2).
5. y = sec⁻¹ x and cosec⁻¹ x: two branches, for x ≥ 1 and x ≤ −1; asymptote y = π/2 (sec⁻¹) or y = 0 (cosec⁻¹).

**Worked example.** Plot points for y = sin⁻¹ x: x = −1 → −π/2 (−1.57); x = −1/2 → −π/6 (−0.52); x = 0 → 0; x = 1/2 → 0.52; x = 1 → 1.57. Joined smoothly, the curve is the sin curve on [−π/2, π/2] flipped over y = x.

**Common errors**
- Drawing tan⁻¹ with vertical asymptotes (they are horizontal).
- Forgetting that the domain of sin⁻¹ and cos⁻¹ is only [−1, 1].

### 4.3 Properties and identities

**Rules**
- sin(sin⁻¹ x) = x for x ∈ [−1, 1]; sin⁻¹(sin θ) = θ only for θ ∈ [−π/2, π/2]. Similarly cos⁻¹(cos θ) = θ for θ ∈ [0, π], tan⁻¹(tan θ) = θ for θ ∈ (−π/2, π/2).
- sin⁻¹(−x) = −sin⁻¹ x; tan⁻¹(−x) = −tan⁻¹ x; cosec⁻¹(−x) = −cosec⁻¹ x.
- cos⁻¹(−x) = π − cos⁻¹ x; cot⁻¹(−x) = π − cot⁻¹ x; sec⁻¹(−x) = π − sec⁻¹ x.
- sin⁻¹ x + cos⁻¹ x = π/2; tan⁻¹ x + cot⁻¹ x = π/2; sec⁻¹ x + cosec⁻¹ x = π/2.
- sin⁻¹(1/x) = cosec⁻¹ x; cos⁻¹(1/x) = sec⁻¹ x; tan⁻¹(1/x) = cot⁻¹ x for x > 0.

**Worked example.** cos⁻¹(cos 7π/6): cos(7π/6) = −√3/2, and cos⁻¹(−√3/2) = 5π/6 (in [0, π]); so the answer is 5π/6, not 7π/6. tan⁻¹(tan 2π/3) = tan⁻¹(−√3) = −π/3.

**Common errors**
- Writing sin⁻¹(sin θ) = θ for any θ.
- Treating sin⁻¹ x as 1/sin x.

> **🧠 Mnemonic — complementary pairs**
> **Co-function sum is a right angle**
> sin⁻¹ with cos⁻¹ — add to π/2
> tan⁻¹ with cot⁻¹ — add to π/2
> sec⁻¹ with cosec⁻¹ — add to π/2
> *Why it sticks:* every function and its "co-" partner are complementary angles.

### 4.4 Sum and difference formulae

**Rules**
- tan⁻¹ x + tan⁻¹ y = tan⁻¹[(x + y)/(1 − xy)] if xy < 1. If xy > 1 and x, y > 0: add π; if xy > 1 and x, y < 0: subtract π.
- tan⁻¹ x − tan⁻¹ y = tan⁻¹[(x − y)/(1 + xy)] if xy > −1.
- sin⁻¹ x + sin⁻¹ y = sin⁻¹[x√(1 − y²) + y√(1 − x²)] under the usual domain conditions (for example x, y ∈ [0, 1] with x² + y² ≤ 1).
- cos⁻¹ x + cos⁻¹ y = cos⁻¹[xy − √(1 − x²)√(1 − y²)] (x + y ≥ 0).

> ⚠️ Unverified — the precise side-conditions printed for the sin⁻¹ and cos⁻¹ formulae vary between textbooks; check against the state textbook before quoting them in an answer.

**Worked example.** tan⁻¹(1/2) + tan⁻¹(1/3): xy = 1/6 < 1, so = tan⁻¹[(1/2 + 1/3)/(1 − 1/6)] = tan⁻¹[(5/6)/(5/6)] = tan⁻¹ 1 = π/4. And tan⁻¹ 2 + tan⁻¹ 3: xy = 6 > 1, x, y > 0, so = π + tan⁻¹[(5)/(1 − 6)] = π + tan⁻¹(−1) = π − π/4 = 3π/4.

**Common errors**
- Ignoring the xy < 1 condition and landing outside the principal range.
- Mixing the sign in the denominator (1 − xy for sum, 1 + xy for difference).

### 4.5 Conversions between inverse functions

**Definition.** Any inverse trigonometric function can be written in terms of another by drawing a right triangle with the given ratio.

**Rules**
- For 0 ≤ x < 1: sin⁻¹ x = cos⁻¹ √(1 − x²) = tan⁻¹ [x/√(1 − x²)].
- 2 tan⁻¹ x = sin⁻¹[2x/(1 + x²)] for |x| ≤ 1 = cos⁻¹[(1 − x²)/(1 + x²)] for x ≥ 0 = tan⁻¹[2x/(1 − x²)] for −1 < x < 1.

**Worked example.** Find cos(tan⁻¹ 3/4). Let θ = tan⁻¹(3/4): opposite 3, adjacent 4, hypotenuse √(9 + 16) = 5; cos θ = 4/5. Find sin(cos⁻¹ 5/13): adjacent 5, hypotenuse 13, opposite √(169 − 25) = 12; sin = 12/13.

**Common errors**
- Choosing the wrong sign of the square root (check the quadrant of the principal value).
- Using a conversion outside its stated range of x.

> **🧠 Mnemonic — conversions**
> **Draw the triangle**
> Draw — label the angle θ = f⁻¹(x)
> The — put the ratio on two sides
> Triangle — find the third side by Pythagoras and read any ratio
> *Why it sticks:* every conversion is just one right triangle read from a different angle.

### 4.6 Simplification and equation solving

**Definition.** Use substitution (x = tan θ, x = sin θ, …) and the identities above to simplify, then solve while rejecting values outside the principal domains.

**Worked example 1.** Simplify tan⁻¹[(√(1 + x²) − 1)/x]. Put x = tan θ: (sec θ − 1)/tan θ = (1 − cos θ)/sin θ = tan(θ/2). So the expression = θ/2 = ½ tan⁻¹ x.
**Worked example 2.** Solve tan⁻¹(x + 1) + tan⁻¹(x − 1) = tan⁻¹(8/31). Sum formula: [(x + 1) + (x − 1)]/[1 − (x² − 1)] = 2x/(2 − x²) = 8/31 → 62x = 16 − 8x² → 4x² + 31x − 8 = 0 → x = (−31 ± √(961 + 128))/8 = (−31 ± 33)/8 = 1/4 or −8.
Check x = 1/4: (x + 1)(x − 1) = −15/16 < 1, valid. x = −8: (−7)(−9) = 63 > 1, the sum formula changes by π, so rejected. Answer x = 1/4.

**Common errors**
- Not testing the roots against the xy < 1 condition.
- Substituting x = tan θ without restricting θ to (−π/2, π/2).

---

## Unit 5 — Two Dimensional Analytical Geometry – II

### 5.1 Circles — general equation, tangents and normals, family of circles, orthogonal circles

**Definition.** A **circle** is the locus of points at a fixed distance (radius) from a fixed point (centre). The **general equation** is x² + y² + 2gx + 2fy + c = 0, with centre (−g, −f) and radius r = √(g² + f² − c).

**Key facts**
1. Standard form: (x − h)² + (y − k)² = r². Circle with centre at origin: x² + y² = r².
2. **Tangent** at (x₁, y₁): xx₁ + yy₁ + g(x + x₁) + f(y + y₁) + c = 0. **Normal** passes through the centre and the point of contact.
3. Line y = mx + k touches x² + y² = r² iff k² = r²(1 + m²).
4. **Family of circles:** S + λS′ = 0 (circles through the intersection of two circles); S + λL = 0 (circles through the intersection of a circle and a line).
5. **Orthogonal circles:** two circles cut at right angles iff 2g₁g₂ + 2f₁f₂ = c₁ + c₂ (equivalently d² = r₁² + r₂²).

**Worked example.** Circle x² + y² − 6x + 4y − 12 = 0: g = −3, f = 2, c = −12; centre (3, −2); r = √(9 + 4 + 12) = 5. The point (6, 2): 36 + 4 − 36 + 8 − 12 = 0, so it lies on the circle. Tangent: 6x + 2y − 3(x + 6) + 2(y + 2) − 12 = 3x + 4y − 26 = 0. Check the distance from the centre: |9 − 8 − 26|/5 = 5 = r ✓.
Orthogonality: S₁: x² + y² + 4x + 6y + 1 = 0 (g₁ = 2, f₁ = 3, c₁ = 1) and S₂ with g₂ = 1, f₂ = −1: 2(2)(1) + 2(3)(−1) = −2 = 1 + c₂ → c₂ = −3. S₂: x² + y² + 2x − 2y − 3 = 0. Check d² = (−2 + 1)² + (−3 − 1)² = 17; r₁² = 12, r₂² = 5; 12 + 5 = 17 ✓.

**Common errors**
- Reading the centre as (g, f) instead of (−g, −f).
- Using r² = g² + f² + c (the sign of c is negative).

> **🧠 Mnemonic — centre and radius from the general equation**
> **Flip the half, root the surplus**
> Flip — centre = (−g, −f): flip the sign of half the x and y coefficients
> the half — g and f are half the coefficients of x and y
> root the surplus — r = √(g² + f² − c)
> *Why it sticks:* completing the square always halves the coefficient and flips the sign.

### 5.2 Conics — parabola, ellipse and hyperbola: standard equations, parametric forms, focal properties, directrix, eccentricity, latus rectum

**Definition.** A **conic** is the locus of a point P such that SP = e · PM, where S is the **focus**, M the foot of the perpendicular on the **directrix**, and e the **eccentricity**. e = 1 parabola; e < 1 ellipse; e > 1 hyperbola. The **latus rectum** is the focal chord perpendicular to the axis.

**Key facts**

| | Parabola | Ellipse (a > b) | Hyperbola |
|---|---|---|---|
| Standard equation | y² = 4ax | x²/a² + y²/b² = 1 | x²/a² − y²/b² = 1 |
| Eccentricity | e = 1 | b² = a²(1 − e²), 0 < e < 1 | b² = a²(e² − 1), e > 1 |
| Focus | (a, 0) | (±ae, 0) | (±ae, 0) |
| Directrix | x = −a | x = ±a/e | x = ±a/e |
| Latus rectum | 4a | 2b²/a | 2b²/a |
| Parametric | (at², 2at) | (a cos θ, b sin θ) | (a sec θ, b tan θ) |

1. Ellipse: PS + PS′ = 2a (constant sum of focal distances); major axis 2a, minor axis 2b.
2. Hyperbola: |PS − PS′| = 2a; transverse axis 2a; asymptotes y = ±(b/a)x.
3. Parabola: distance from focus = distance from directrix.
4. Other orientations: y² = −4ax (opens left), x² = 4ay (opens up), x² = −4ay (opens down); for the ellipse with a < b the major axis is vertical.

**Worked example.** Ellipse 9x² + 25y² = 225: divide by 225 → x²/25 + y²/9 = 1, a = 5, b = 3. e = √(1 − 9/25) = 4/5. Foci (±ae, 0) = (±4, 0). Latus rectum = 2b²/a = 18/5. Directrices x = ±a/e = ±25/4.
Hyperbola x²/16 − y²/9 = 1: a = 4, b = 3; e = √(1 + 9/16) = 5/4; foci (±5, 0); latus rectum 2·9/4 = 9/2; asymptotes y = ±(3/4)x.
Parabola y² = 12x: 4a = 12, a = 3; focus (3, 0); directrix x = −3; latus rectum 12.

**Common errors**
- Using b² = a²(e² − 1) for the ellipse (it is for the hyperbola).
- Taking a as the larger denominator regardless of which axis it belongs to.

> **🧠 Mnemonic — eccentricity of conics**
> **E-P-H = less, one, greater**
> E — Ellipse: e < 1
> P — Parabola: e = 1
> H — Hyperbola: e > 1
> *Why it sticks:* alphabetical order matches the order of size around 1.

### 5.3 Tangents and normals to conics

**Rules**
- Parabola y² = 4ax: tangent at (x₁, y₁): yy₁ = 2a(x + x₁); at (at², 2at): ty = x + at²; normal at t: y + tx = 2at + at³; y = mx + c touches iff c = a/m.
- Ellipse: tangent at (x₁, y₁): xx₁/a² + yy₁/b² = 1; at θ: x cos θ/a + y sin θ/b = 1; normal at θ: ax/cos θ − by/sin θ = a² − b²; y = mx + c touches iff c² = a²m² + b².
- Hyperbola: tangent at (x₁, y₁): xx₁/a² − yy₁/b² = 1; at θ: x sec θ/a − y tan θ/b = 1; y = mx + c touches iff c² = a²m² − b².

**Worked example.** Parabola y² = 8x (a = 2), at t = 1: point (at², 2at) = (2, 4). Tangent: ty = x + at² → y = x + 2. Normal: y + tx = 2at + at³ → y + x = 4 + 2 = 6, i.e. x + y = 6; passes through (2, 4) ✓, slope −1 perpendicular to slope 1 ✓.
Ellipse x²/25 + y²/9 = 1 at (3, 12/5): on the curve since 9/25 + (144/25)/9 = 9/25 + 16/25 = 1 ✓. Tangent: 3x/25 + (12/5)y/9 = 1 → 3x/25 + 4y/15 = 1; multiply by 75: 9x + 20y = 75. Check at the point: 27 + 48 = 75 ✓.

**Common errors**
- Writing the tangent as the equation itself with x, y replaced (missing the "half-substitution" form).
- Using the ellipse tangent condition for a hyperbola (the sign of b² flips).

> **🧠 Mnemonic — tangent by replacement**
> **Split the squares**
> x² → x x₁
> y² → y y₁
> x or y alone → half the sum, (x + x₁)/2 etc.
> *Why it sticks:* one rule turns any conic equation into its tangent at (x₁, y₁).

### 5.4 Conics as sections of a cone

**Definition.** A **conic section** is the curve in which a plane meets a right circular double cone. Let α be the semi-vertical angle of the cone and β the angle between the cutting plane and the axis.

**Key facts**
1. β = 90°: **circle**.
2. α < β < 90°: **ellipse**.
3. β = α (plane parallel to a generator): **parabola**.
4. β < α (plane cuts both nappes): **hyperbola** (two branches).
5. Plane through the vertex gives degenerate conics: a point, one line, or a pair of intersecting lines.

**Worked example.** A plane makes 60° with the axis of a cone of semi-vertical angle 30°. Since 30° < 60° < 90°, the section is an ellipse. If the plane made 30° with the axis it would be a parabola; if it made 20°, a hyperbola.

**Common errors**
- Confusing β (angle with the axis) with the angle with the base.
- Forgetting that a hyperbola needs both nappes.

> **🧠 Mnemonic — section type from the cutting angle**
> **Steeper to flatter: C-E-P-H**
> C — Circle: plane perpendicular to the axis (β = 90°)
> E — Ellipse: β between α and 90°
> P — Parabola: β = α
> H — Hyperbola: β < α
> *Why it sticks:* tilt the plane from square-on to nearly parallel to the axis and the names appear in that order.

### 5.5 Real-life applications — parabolic reflectors, whispering galleries, satellite orbits

**Key facts**
1. **Parabolic reflector** (headlight, satellite dish, solar cooker): rays from the focus reflect parallel to the axis; incoming parallel rays converge to the focus.
2. **Whispering gallery** (elliptical room): a sound from one focus reflects to the other focus.
3. **Satellite and planetary orbits:** a planet moves in an ellipse with the Sun at one focus (Kepler's first law); some comets follow parabolic or hyperbolic paths with the Sun at the focus.
4. Hyperbolic paths are used in navigation (LORAN-type systems) and in cooling towers.

**Worked example.** A parabolic reflector has depth 10 cm and diameter 40 cm. Take the vertex at the origin, axis along x: the rim point is (10, 20). y² = 4ax → 400 = 4a(10) → a = 10. The bulb (focus) is 10 cm from the vertex along the axis.

**Common errors**
- Putting the bulb at the centre of the opening rather than at the focus.
- Using the diameter instead of the radius (half-width) as y.

> **🧠 Mnemonic — property to application**
> **Parabola Parallel, Ellipse Echoes**
> Parabola — Parallel beam out of the focus
> Ellipse — Echoes from one focus to the other
> *Why it sticks:* the two initial letters pair each conic with its one signature property.

---

## Unit 6 — Applications of Vector Algebra

### 6.1 Scalar and vector triple products and their geometrical meaning

**Definition.** The **scalar triple product** of a, b, c is [a b c] = a · (b × c). The **vector triple product** is a × (b × c).

**Key facts**
1. [a b c] = determinant of the component rows of a, b, c.
2. [a b c] = [b c a] = [c a b]; swapping two vectors changes the sign.
3. |[a b c]| = volume of the **parallelepiped** with edges a, b, c; volume of the **tetrahedron** = (1/6)|[a b c]|.
4. a × (b × c) = (a · c)b − (a · b)c; it lies in the plane of b and c.
5. a × (b × c) ≠ (a × b) × c in general.

**Worked example.** a = (1,1,0), b = (0,1,1), c = (1,0,1). [a b c] = 1(1·1 − 1·0) − 1(0·1 − 1·1) + 0 = 1 + 1 = 2. Parallelepiped volume = 2; tetrahedron volume = 2/6 = 1/3.
Vector triple product: a = (1,2,0), b = j, c = k: b × c = i; a × i = (2·0 − 0·0, 0·1 − 1·0, 1·0 − 2·1) = (0, 0, −2). Formula: (a · c)b − (a · b)c = 0·b − 2k = (0, 0, −2). ✓

**Common errors**
- Mixing up the order, giving the wrong sign.
- Using the cross-product formula (a · b)c − (a · c)b (reversed).

> **🧠 Mnemonic — vector triple product**
> **BAC − CAB**
> B(A·C) — the middle vector times the dot of the outer two
> minus
> C(A·B) — the last vector times the dot of the first two
> *Why it sticks:* a × (b × c) = b(a·c) − c(a·b) spells BAC − CAB in the letter order.

### 6.2 Coplanarity

**Definition.** Vectors (or points) are **coplanar** if they lie in one plane.

**Rules**
- Three vectors a, b, c are coplanar iff [a b c] = 0.
- Four points A, B, C, D are coplanar iff [AB AC AD] = 0.
- Equivalent: c = pa + qb for some scalars p, q (if a, b are not parallel).

**Worked example.** Find λ such that a = (2, −1, 1), b = (1, 2, −3), c = (3, λ, 5) are coplanar. det = 2(2·5 − (−3)λ) − (−1)(1·5 − (−3)·3) + 1(1·λ − 2·3) = 2(10 + 3λ) + 14 + (λ − 6) = 28 + 7λ = 0 → λ = −4. Check: c = pa + qb with 2p + q = 3, −p + 2q = −4 → p = 2, q = −1; third component p − 3q = 2 + 3 = 5 ✓.

**Common errors**
- Using position vectors instead of the edge vectors AB, AC, AD for four points.
- Arithmetic slips when expanding the determinant.

### 6.3 Vector product of four vectors

**Rules**
- (a × b) · (c × d) = (a · c)(b · d) − (a · d)(b · c)  (Lagrange identity form).
- (a × b) × (c × d) = [a b d]c − [a b c]d.

**Worked example.** With a = i, b = j, c = i, d = j: LHS (k)·(k) = 1; RHS (1)(1) − (0)(0) = 1 ✓.
With a = i, b = j, c = k, d = i: a × b = k; c × d = k × i = j; k × j = −i. RHS: [i j i]k − [i j k]i = 0 − i = −i ✓.

**Common errors**
- Mixing up which scalar triple product multiplies which vector.
- Treating a × b × c as unambiguous (brackets are essential).

### 6.4 The straight line in space — vector and Cartesian forms, angle between lines, shortest distance and skew lines

**Definition.** A line through the point a parallel to b has **vector form** r = a + tb; the **Cartesian form** is (x − x₁)/l = (y − y₁)/m = (z − z₁)/n, with direction ratios (l, m, n). **Skew lines** are non-parallel, non-intersecting lines.

**Rules**
- Line through two points a, b: r = a + t(b − a).
- Angle between lines with directions b₁, b₂: cos θ = |b₁ · b₂|/(|b₁||b₂|).
- Shortest distance between skew lines r = a₁ + tb₁, r = a₂ + sb₂: d = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|. Lines intersect iff this is 0.
- Distance between parallel lines (common b): |(a₂ − a₁) × b|/|b|. Distance of point p from the line: |(a − p) × b|/|b|.

**Worked example.** L₁: (x − 1)/2 = (y − 2)/3 = (z − 3)/4; L₂: (x − 2)/3 = (y − 4)/4 = (z − 5)/5. a₂ − a₁ = (1, 2, 2); b₁ = (2, 3, 4), b₂ = (3, 4, 5). b₁ × b₂ = (3·5 − 4·4, 4·3 − 2·5, 2·4 − 3·3) = (−1, 2, −1); |b₁ × b₂| = √6. (a₂ − a₁) · (b₁ × b₂) = −1 + 4 − 2 = 1. d = 1/√6.

**Common errors**
- Using direction ratios of the position vector instead of the direction vector.
- Forgetting the modulus in the angle formula (angle between lines is acute by convention).

> **🧠 Mnemonic — shortest distance between skew lines**
> **Box over Base**
> Box — |(a₂ − a₁) · (b₁ × b₂)| is the volume of a parallelepiped
> over
> Base — |b₁ × b₂| is the area of its base
> *Why it sticks:* volume ÷ base area = height, which is the perpendicular gap.

### 6.5 The plane — vector and Cartesian forms, normal form, intercept form, plane through three points, angle between planes, distance from a point, plane through the intersection of two planes

**Definition.** A plane is the set of points with n · (r − a) = 0, where n is a normal vector and a a known point on it.

**Rules**
- Vector: r · n = a · n (= d). Cartesian: ax + by + cz + d = 0, normal (a, b, c).
- **Normal form:** r · n̂ = p (n̂ unit normal, p ≥ 0 the distance from the origin).
- **Intercept form:** x/a + y/b + z/c = 1.
- Through three points a, b, c: [r − a, b − a, c − a] = 0. Through a, parallel to b, c: [r − a, b, c] = 0.
- Angle between planes: cos θ = |n₁ · n₂|/(|n₁||n₂|).
- Distance of (x₁, y₁, z₁) from ax + by + cz + d = 0: |ax₁ + by₁ + cz₁ + d|/√(a² + b² + c²).
- Plane through the intersection of P₁ = 0 and P₂ = 0: P₁ + λP₂ = 0.

**Worked example.** Plane through (1,0,0), (0,2,0), (0,0,3): intercept form x/1 + y/2 + z/3 = 1 → 6x + 3y + 2z = 6. Distance from the origin = 6/√(36 + 9 + 4) = 6/7; from (1,1,1): |6 + 3 + 2 − 6|/7 = 5/7.
Plane through the intersection of x + y + z − 1 = 0 and 2x + 3y − z + 4 = 0 and passing through (1,1,1): P₁ = 2, P₂ = 8 at that point; 2 + 8λ = 0 → λ = −1/4. Plane: 4(x + y + z − 1) − (2x + 3y − z + 4) = 2x + y + 5z − 8 = 0. Check (1,1,1): 2 + 1 + 5 − 8 = 0 ✓.

**Common errors**
- Dropping the modulus in the point-to-plane distance.
- Using a point on the plane instead of the normal vector as n.

### 6.6 Line and plane intersection

**Rules.** For the line r = a + tb and the plane r · n = d:
- If b · n ≠ 0, they meet at t = (d − a · n)/(b · n).
- If b · n = 0 and a · n ≠ d: line is **parallel** to the plane (no intersection).
- If b · n = 0 and a · n = d: the line **lies in** the plane.
- Angle θ between line and plane: sin θ = |b · n|/(|b||n|).

**Worked example.** Line through (1, 2, 3) with direction (2, 1, 2); plane x + y + z = 12. Point (1 + 2t, 2 + t, 3 + 2t): 6 + 5t = 12 → t = 6/5, point (17/5, 16/5, 27/5); check 17/5 + 16/5 + 27/5 = 12 ✓. Angle: |b · n| = |2 + 1 + 2| = 5, |b| = 3, |n| = √3, sin θ = 5/(3√3).

**Common errors**
- Using cos instead of sin for the line–plane angle.
- Dividing by b · n = 0 without first checking.

> **🧠 Mnemonic — which trig function for which angle**
> **Line–plane sin, plane–plane cos**
> Line–plane — sin θ (the angle is complement of that with the normal)
> Plane–plane — cos θ (the angle equals that between the normals)
> *Why it sticks:* a line and a normal differ by 90°, which swaps cos into sin.

---

## Unit 7 — Applications of Differential Calculus

### 7.1 Rate of change and related rates

**Definition.** dy/dx is the **rate of change** of y with respect to x. In **related rates** problems several quantities change with time t and are linked by an equation; differentiate that equation with respect to t.

**Rules.** If V = f(r), dV/dt = f′(r) · dr/dt (chain rule). Sphere: V = (4/3)πr³, S = 4πr². Circle: A = πr². Cone, cylinder: use their formulae.

**Worked example.** The radius of a sphere grows at 0.1 cm/s. How fast does the volume grow when r = 5 cm? dV/dt = 4πr² dr/dt = 4π(25)(0.1) = 10π cm³/s ≈ 31.4 cm³/s.

**Common errors**
- Substituting the numerical value of r **before** differentiating.
- Forgetting the dr/dt factor.

### 7.2 Velocity and acceleration

**Definition.** For a particle on a line with position s(t): **velocity** v = ds/dt, **acceleration** a = dv/dt = d²s/dt².

**Key facts**
1. The particle is at rest when v = 0; it changes direction when v changes sign.
2. Speed = |v|.
3. a = v dv/ds.

**Worked example.** s = t³ − 6t² + 9t. v = 3t² − 12t + 9 = 3(t − 1)(t − 3); a = 6t − 12. At rest at t = 1 and t = 3. At t = 1, a = −6 (decelerating); at t = 3, a = +6.

**Common errors**
- Confusing speed with velocity.
- Saying the particle stops where a = 0.

### 7.3 Tangents and normals

**Definition.** The **tangent** at P(x₁, y₁) to y = f(x) has slope m = f′(x₁); the **normal** is perpendicular to it with slope −1/m.

**Rules.** Tangent: y − y₁ = m(x − x₁). Normal: y − y₁ = −(1/m)(x − x₁). Horizontal tangent: f′ = 0; vertical tangent: f′ undefined (dx/dy = 0).

**Worked example.** Curve y = x² − 3x + 2 at x = 1: y = 0; slope = 2x − 3 = −1. Tangent: y − 0 = −1(x − 1) → x + y = 1. Normal slope = 1: y = x − 1.

**Common errors**
- Using the normal slope for the tangent.
- Forgetting to evaluate y₁ from the curve.

### 7.4 Mean value theorems — Rolle's and Lagrange's

**Definition.** **Rolle's theorem:** if f is continuous on [a, b], differentiable on (a, b) and f(a) = f(b), then there is c ∈ (a, b) with f′(c) = 0. **Lagrange's mean value theorem:** if f is continuous on [a, b] and differentiable on (a, b), then there is c ∈ (a, b) with f′(c) = [f(b) − f(a)]/(b − a).

**Key facts**
1. Rolle's theorem is the special case of Lagrange's with f(a) = f(b).
2. Geometrically: some tangent is horizontal (Rolle) or parallel to the chord (Lagrange).
3. The conditions cannot be dropped: f(x) = |x| on [−1, 1] has f(−1) = f(1) but no point with f′ = 0 (not differentiable at 0).

**Worked example.** Rolle: f(x) = x² − 4x + 3 on [1, 3]. f(1) = 0, f(3) = 0, polynomial so conditions hold. f′(c) = 2c − 4 = 0 → c = 2 ∈ (1, 3). Lagrange: f(x) = x³ on [0, 2]: f′(c) = 3c² = (8 − 0)/2 = 4 → c = 2/√3 ≈ 1.155 ∈ (0, 2) (reject −2/√3).

**Common errors**
- Applying the theorem without checking continuity and differentiability.
- Accepting a value of c outside (a, b).

> **🧠 Mnemonic — hypotheses of Rolle's theorem**
> **CDE**
> C — Continuous on the closed interval [a, b]
> D — Differentiable on the open interval (a, b)
> E — Equal end values, f(a) = f(b)
> *Why it sticks:* three letters, the three checks, in order.

### 7.5 Taylor's and Maclaurin's series

**Definition.** The **Taylor series** of f about x = a is f(x) = f(a) + f′(a)(x − a) + f″(a)(x − a)²/2! + f‴(a)(x − a)³/3! + …. **Maclaurin's series** is the case a = 0.

**Rules (standard Maclaurin series)**
- eˣ = 1 + x + x²/2! + x³/3! + … (all x)
- sin x = x − x³/3! + x⁵/5! − … (all x)
- cos x = 1 − x²/2! + x⁴/4! − … (all x)
- log(1 + x) = x − x²/2 + x³/3 − … (−1 < x ≤ 1)
- (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + … (|x| < 1 for non-integer n)

**Worked example.** Maclaurin series of e^(2x) up to x³: f = e^(2x), f′ = 2e^(2x), f″ = 4e^(2x), f‴ = 8e^(2x); at 0: 1, 2, 4, 8. Series: 1 + 2x + 4x²/2! + 8x³/3! = 1 + 2x + 2x² + (4/3)x³ + …
Check by substituting x → 2x in eˣ: 1 + 2x + (2x)²/2 + (2x)³/6 = 1 + 2x + 2x² + 4x³/3. ✓

**Common errors**
- Dropping the factorials.
- Using the wrong parity (odd powers for sin, even for cos).

> **🧠 Mnemonic — parity of Maclaurin series**
> **Sine is Odd, Cosine is Even**
> Sine — only odd powers: x, x³, x⁵ with alternating signs
> Cosine — only even powers: 1, x², x⁴ with alternating signs
> *Why it sticks:* sin is an odd function and cos an even function, so their series have the same parity.

### 7.6 L'Hôpital's rule and indeterminate forms

**Definition.** **Indeterminate forms** are limits whose value cannot be read off directly: 0/0, ∞/∞, 0·∞, ∞ − ∞, 0⁰, 1^∞, ∞⁰. **L'Hôpital's rule:** if lim f/g is of the form 0/0 or ∞/∞ then lim f/g = lim f′/g′ provided the latter exists.

**Rules**
- 0·∞: rewrite as 0/0 or ∞/∞ (f·g = f/(1/g)).
- ∞ − ∞: combine into a single fraction.
- 0⁰, 1^∞, ∞⁰: take logarithms, y = f^g → ln y = g ln f, find the limit of ln y, then exponentiate.

**Worked example.** lim (x→0) (sin x − x)/x³: form 0/0. → (cos x − 1)/(3x²) (0/0) → (−sin x)/(6x) (0/0) → (−cos x)/6 → −1/6.
lim (x→0⁺) x ln x = lim ln x/(1/x) (form −∞/∞) = lim (1/x)/(−1/x²) = lim (−x) = 0.
lim (x→0) (1 + 2x)^(1/x): ln y = ln(1 + 2x)/x → 2/(1 + 2x) → 2, so y → e².

**Common errors**
- Applying the rule when the form is not 0/0 or ∞/∞.
- Differentiating the quotient (using the quotient rule) instead of numerator and denominator separately.

### 7.7 Monotonicity — increasing and decreasing functions

**Definition.** f is **increasing** on an interval if x₁ < x₂ ⇒ f(x₁) ≤ f(x₂) (strictly if <), **decreasing** if x₁ < x₂ ⇒ f(x₁) ≥ f(x₂).

**Rules.** f′(x) > 0 on an interval ⇒ strictly increasing; f′(x) < 0 ⇒ strictly decreasing. Find the sign of f′ between its zeros.

**Worked example.** f(x) = x³ − 3x; f′ = 3x² − 3 = 3(x − 1)(x + 1). f′ > 0 for x < −1 and x > 1: increasing on (−∞, −1) and (1, ∞); f′ < 0 on (−1, 1): decreasing there.

**Common errors**
- Writing the union of intervals incorrectly, such as (−∞, −1) ∪ (1, ∞) shown as a single interval.
- Testing the sign of f instead of f′.

### 7.8 Maxima and minima — first- and second-derivative tests

**Definition.** f has a **local maximum** at c if f(c) ≥ f(x) near c; **local minimum** if f(c) ≤ f(x) near c. A **critical point** has f′(c) = 0 or f′ undefined.

**Rules**
- **First-derivative test:** f′ changes + to − at c → local max; − to + → local min; no sign change → neither.
- **Second-derivative test:** f′(c) = 0 and f″(c) < 0 → local max; f″(c) > 0 → local min; f″(c) = 0 → inconclusive (use the first test).
- Absolute extrema on [a, b]: compare values at critical points and end points.

**Worked example.** f(x) = 2x³ − 9x² + 12x + 5. f′ = 6x² − 18x + 12 = 6(x − 1)(x − 2). f″ = 12x − 18. At x = 1: f″ = −6 < 0 → max, f(1) = 2 − 9 + 12 + 5 = 10. At x = 2: f″ = 6 > 0 → min, f(2) = 16 − 36 + 24 + 5 = 9.

**Common errors**
- Calling the greatest of the local values the absolute maximum without checking the end points.
- Saying f″ = 0 means a point of inflection automatically.

> **🧠 Mnemonic — second-derivative test**
> **Smile is a minimum, frown is a maximum**
> Smile — f″ > 0, the curve is cup-shaped, so a minimum
> Frown — f″ < 0, the curve is cap-shaped, so a maximum
> *Why it sticks:* the face you draw is the shape of the curve at the critical point.

### 7.9 Concavity, convexity and points of inflection

**Definition.** The graph is **concave upward** on an interval if f″ > 0 (it lies above its tangents), **concave downward** if f″ < 0. A **point of inflection** is where the concavity changes.

> ⚠️ Unverified — the words "concave" and "convex" are used in opposite senses in different books; "convex" commonly means concave upward. Use the textbook's phrase "concave upward / downward" in answers.

**Rules.** Inflection candidates: f″(x) = 0 or undefined; confirm that f″ changes sign.

**Worked example.** f(x) = x³ − 6x² + 9x. f′ = 3x² − 12x + 9; f″ = 6x − 12. f″ < 0 for x < 2 (concave downward), f″ > 0 for x > 2 (concave upward). f(2) = 8 − 24 + 18 = 2: inflection point (2, 2).

**Common errors**
- Declaring inflection from f″(c) = 0 without a sign change (e.g. f = x⁴ at 0).
- Mixing up upward/downward.

### 7.10 Curve sketching

**Definition.** Curve sketching combines all the information about f to draw its graph.

**Rules (procedure).** 1. Domain. 2. Intercepts. 3. Symmetry (even/odd/periodic). 4. Asymptotes (vertical, horizontal, oblique). 5. Increasing/decreasing and extrema from f′. 6. Concavity and inflection from f″. 7. Plot key points and join.

**Worked example.** y = x³ − 3x. Domain ℝ. Odd function (symmetric about the origin). x-intercepts: x(x² − 3) = 0 → 0, ±√3; y-intercept 0. y′ = 3(x² − 1): max at x = −1, y = −1 + 3 = 2 → (−1, 2); min at x = 1, y = −2 → (1, −2). y″ = 6x: concave downward for x < 0, upward for x > 0; inflection at (0, 0). No asymptotes. Join (−√3, 0), (−1, 2), (0, 0), (1, −2), (√3, 0) in an S shape.

**Common errors**
- Skipping symmetry, doing twice the work.
- Plotting without marking the extrema and inflection.

> **🧠 Mnemonic — steps of curve sketching**
> **Don't Ignore Symmetry, Asymptotes, Maxima, Curvature**
> Don't — Domain
> Ignore — Intercepts
> Symmetry — Symmetry
> Asymptotes — Asymptotes
> Maxima — Maxima and minima (monotonicity)
> Curvature — Concavity and inflection
> *Why it sticks:* the sentence is a polite reminder of the checklist in the order used.

### 7.11 Applications to optimisation

**Definition.** **Optimisation** finds the greatest or least value of a quantity subject to a constraint.

**Rules.** 1. Write the quantity as a function of one variable using the constraint. 2. Differentiate and set to zero. 3. Test with f″ or end points. 4. State the answer with units.

**Worked example.** A rectangle has perimeter 40. Maximise the area. x + y = 20 → y = 20 − x; A = x(20 − x); A′ = 20 − 2x = 0 → x = 10; A″ = −2 < 0 → maximum; A = 100 (a square).
Open box from a 12 cm square by cutting squares of side x from the corners: V = x(12 − 2x)²; V′ = (12 − 2x)² − 4x(12 − 2x) = (12 − 2x)(12 − 6x) = 0 → x = 2 (x = 6 gives V = 0). V(2) = 2 × 8² = 128 cm³.

**Common errors**
- Failing to reduce to one variable.
- Taking the critical point outside the allowed domain.

> **🧠 Mnemonic — optimisation recipe**
> **FDEV**
> F — Form one function of one variable
> D — Differentiate
> E — set Equal to zero and solve
> V — Verify max or min (second derivative or end points)
> *Why it sticks:* four letters, four actions, no step skipped.

---

## Unit 8 — Differentials and Partial Derivatives

### 8.1 Linear approximation and differentials

**Definition.** The **linear approximation** of f near x = a is L(x) = f(a) + f′(a)(x − a). The **differential** of y = f(x) is dy = f′(x) dx, where dx = Δx; Δy ≈ dy for small Δx.

**Worked example.** Approximate √26: f(x) = √x, a = 25, f′ = 1/(2√x) = 1/10. √26 ≈ 5 + (1/10)(1) = 5.1 (actual 5.0990). Approximate (7.97)^(1/3): a = 8, f′ = 1/(3·8^(2/3)) = 1/12, Δx = −0.03; value ≈ 2 + (1/12)(−0.03) = 2 − 0.0025 = 1.9975.

**Common errors**
- Choosing a base point a far from x.
- Forgetting the sign of Δx.

### 8.2 Errors — absolute, relative and percentage

**Definition.** If x has a measuring error Δx: **absolute error** = Δx (≈ dx); **relative error** = Δx/x; **percentage error** = (Δx/x) × 100.

**Rules.** For y = f(x): absolute error in y ≈ f′(x)Δx; relative error in y ≈ dy/y.

**Worked example.** A sphere radius is measured as 10 cm with error 0.1 cm. V = (4/3)πr³: dV = 4πr² dr = 4π(100)(0.1) = 40π cm³ ≈ 125.7 cm³ (absolute error). Relative error in V = 3(dr/r) = 3(0.1/10) = 0.03; percentage error 3%. Surface area S = 4πr²: relative error 2(dr/r) = 0.02, i.e. 2%.

**Common errors**
- Multiplying by 100 for relative error.
- Forgetting that the power n multiplies the relative error of rⁿ.

> **🧠 Mnemonic — three kinds of error**
> **A-R-P**
> A — Absolute: Δx
> R — Relative: Δx/x
> P — Percentage: (Δx/x) × 100
> *Why it sticks:* each step builds on the last: raw, divided, scaled.

### 8.3 Functions of several variables

**Definition.** A function of two variables assigns a real number z = f(x, y) to each (x, y) in its **domain** D ⊆ ℝ². **Level curves** are f(x, y) = k.

**Worked example.** f(x, y) = √(9 − x² − y²): domain x² + y² ≤ 9 (a closed disc); f(1, 2) = √(9 − 5) = 2; range [0, 3]. Level curves: circles x² + y² = 9 − k².

**Common errors**
- Giving the domain as a single interval.
- Ignoring the restriction inside the square root.

### 8.4 Limits and continuity of functions of two variables

**Definition.** lim (x,y)→(a,b) f(x, y) = L if f approaches L along **every** path to (a, b). f is **continuous** at (a, b) if the limit exists and equals f(a, b).

**Rules.** If two paths give different limits, the limit does not exist. To show a limit exists, bound the expression (squeeze theorem).

**Worked example.** f = xy/(x² + y²) as (x, y) → (0, 0). Along y = mx: mx²/(x²(1 + m²)) = m/(1 + m²), which depends on m (0 for m = 0, 1/2 for m = 1). Limit does not exist.
Whereas x²y/(x² + y²): |x²y/(x² + y²)| ≤ |y| (since x² ≤ x² + y²) → 0, so the limit is 0.

**Common errors**
- Testing a single path and declaring the limit exists.
- Substituting zero to get 0/0 and stopping.

### 8.5 Partial derivatives, higher-order partial derivatives

**Definition.** ∂f/∂x (= fₓ) is the derivative of f with respect to x holding y constant; ∂f/∂y (= f_y) likewise. Higher order: fₓₓ, f_yy, fₓ_y, f_yₓ.

**Key facts**
1. If the mixed partials are continuous, fₓ_y = f_yₓ (Clairaut/Schwarz).
2. Notation: ∂²f/∂y∂x = ∂/∂y(∂f/∂x).

**Worked example.** f = x²y + sin(xy). fₓ = 2xy + y cos(xy); f_y = x² + x cos(xy). fₓ_y = ∂/∂y(2xy + y cos xy) = 2x + cos(xy) − xy sin(xy). f_yₓ = ∂/∂x(x² + x cos xy) = 2x + cos(xy) − xy sin(xy). Equal ✓.

**Common errors**
- Differentiating y when holding it constant.
- Dropping the inner derivative in cos(xy).

### 8.6 Homogeneous functions and Euler's theorem

**Definition.** f(x, y) is **homogeneous of degree n** if f(tx, ty) = tⁿ f(x, y) for all t. **Euler's theorem:** if f is homogeneous of degree n with continuous first partials, then x fₓ + y f_y = n f. Second form: x² fₓₓ + 2xy fₓ_y + y² f_yy = n(n − 1) f.

**Worked example.** f = x³ + y³ + 3xy² (degree 3: each term has total degree 3). fₓ = 3x² + 3y²; f_y = 3y² + 6xy. x fₓ + y f_y = 3x³ + 3xy² + 3y³ + 6xy² = 3x³ + 3y³ + 9xy² = 3f ✓.

**Common errors**
- Applying Euler's theorem to a non-homogeneous function (e.g. x² + y³).
- Using the wrong degree n.

> **🧠 Mnemonic — Euler's theorem**
> **Variable times its partial, summed, equals degree times function**
> x fₓ — first variable times its partial
> y f_y — second variable times its partial
> n f — equals the degree times the function
> *Why it sticks:* the sentence is the formula read aloud.

### 8.7 Total differential

**Definition.** For z = f(x, y), the **total differential** is dz = fₓ dx + f_y dy, which approximates Δz.

**Worked example.** z = x²y at (2, 3) with dx = 0.1, dy = −0.1. fₓ = 2xy = 12; f_y = x² = 4. dz = 12(0.1) + 4(−0.1) = 1.2 − 0.4 = 0.8. (Actual Δz = 2.1² × 2.9 − 12 = 12.789 − 12 = 0.789.)

**Common errors**
- Forgetting one of the two terms.
- Evaluating the partials at the wrong point.

### 8.8 The chain rule for partial derivatives

**Rules**
- z = f(x, y), x = x(t), y = y(t): dz/dt = fₓ dx/dt + f_y dy/dt.
- z = f(x, y), x = x(u, v), y = y(u, v): ∂z/∂u = fₓ ∂x/∂u + f_y ∂y/∂u; likewise for v.

**Worked example.** z = x² + 3xy + y², x = sin t, y = cos t. dz/dt = (2x + 3y)cos t + (3x + 2y)(−sin t). At t = π/2: x = 1, y = 0: (2)(0) + (3)(−1) = −3. Check: z = sin²t + 3 sin t cos t + cos²t = 1 + (3/2) sin 2t, dz/dt = 3 cos 2t, at π/2 = 3 cos π = −3 ✓.

**Common errors**
- Missing a branch of the "tree" (one product term per path).
- Using ∂ where d is needed (z depends on one variable t).

> **🧠 Mnemonic — chain rule for z = f(x, y)**
> **One term per path**
> One — every variable x, y gives one term
> term — (partial of z) × (derivative of that variable)
> per path — add all paths from z to t (or u, v)
> *Why it sticks:* draw the tree; each branch to the target is one product.

---

## Unit 9 — Applications of Integration

### 9.1 Definite integrals as the limit of a sum

**Definition.** For f continuous on [a, b], ∫ₐᵇ f(x) dx = lim (n→∞) h Σ (r = 1 to n) f(a + rh), where h = (b − a)/n.

**Rules (sums needed)**
- Σr = n(n + 1)/2; Σr² = n(n + 1)(2n + 1)/6; Σr³ = [n(n + 1)/2]².

**Worked example.** ∫₀² x² dx: h = 2/n, f(rh) = (2r/n)². Sum = (2/n) Σ 4r²/n² = (8/n³) · n(n + 1)(2n + 1)/6 = (8/6)(1 + 1/n)(2 + 1/n). As n → ∞: (8/6)(1)(2) = 8/3.

**Common errors**
- Using h = (b − a) instead of (b − a)/n.
- Starting the sum at r = 0 with a right-end formula.

> **🧠 Mnemonic — sums of powers**
> **Triangle, Pyramid, Square-of-Triangle**
> Triangle — Σr = n(n + 1)/2 (triangular numbers)
> Pyramid — Σr² = n(n + 1)(2n + 1)/6 (stacked square layers)
> Square-of-Triangle — Σr³ = (Σr)²
> *Why it sticks:* the images match the shapes the numbers stack into.

### 9.2 Fundamental theorems of integral calculus

**Definition.** **First theorem:** if f is continuous on [a, b] and F(x) = ∫ₐˣ f(t) dt then F′(x) = f(x). **Second theorem:** if F′ = f on [a, b], then ∫ₐᵇ f(x) dx = F(b) − F(a).

**Worked example.** ∫₁³ (2x + 1) dx = [x² + x]₁³ = (9 + 3) − (1 + 1) = 10. And d/dx ∫₀ˣ sin t² dt = sin x² (first theorem).

**Common errors**
- Forgetting to subtract F(a).
- Applying the second theorem to a function with a discontinuity inside [a, b].

### 9.3 Properties of definite integrals

**Rules**
1. ∫ₐᵇ f(x) dx = −∫ᵦₐ f(x) dx; ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ.
2. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx (King's property).
3. ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.
4. ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f is even; = 0 if f is odd.
5. ∫₀²ᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f(2a − x) = f(x); = 0 if f(2a − x) = −f(x).

**Worked example.** I = ∫₀^(π/2) sin x/(sin x + cos x) dx. By property 3, I = ∫₀^(π/2) cos x/(cos x + sin x) dx. Adding: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4.

**Common errors**
- Using the even/odd property on an interval not symmetric about 0.
- Forgetting to change the limits when substituting.

> **🧠 Mnemonic — King's property**
> **a + b − x**
> a — lower limit
> b — upper limit
> a + b − x — replace x by (sum of limits) minus x; the integral is unchanged
> *Why it sticks:* it is the "reflect the interval" trick, widely nicknamed King's property.

### 9.4 Bernoulli's formula

**Definition.** **Bernoulli's formula** (generalised integration by parts): ∫ u dv = u v₁ − u′ v₂ + u″ v₃ − …, where v₁ = ∫ v dx, v₂ = ∫ v₁ dx, and so on; u′, u″ are successive derivatives of u. It is most useful when u is a polynomial.

**Worked example.** ∫ x² eˣ dx: u = x², v = eˣ. u = x², u′ = 2x, u″ = 2; v₁ = v₂ = v₃ = eˣ. Result = x² eˣ − 2x eˣ + 2 eˣ + C = eˣ(x² − 2x + 2) + C.
Definite: ∫₀¹ x² eˣ dx = [eˣ(x² − 2x + 2)]₀¹ = e(1 − 2 + 2) − 2 = e − 2.

**Common errors**
- Not alternating the signs + − + −.
- Choosing a non-polynomial as u so the derivatives never reach zero.

> **🧠 Mnemonic — Bernoulli's chain**
> **Differentiate down, integrate down, alternate signs**
> Differentiate down — take u′, u″, … until zero
> integrate down — take v₁, v₂, … in step
> alternate signs — +, −, +, −
> *Why it sticks:* a two-column table with signs written down the side.

### 9.5 Improper integrals

**Definition.** An **improper integral** has an infinite limit or an integrand that is unbounded in [a, b]. ∫ₐ^∞ f dx = lim (b→∞) ∫ₐᵇ f dx; it **converges** if the limit is finite, else **diverges**.

**Key facts**
1. ∫₁^∞ x⁻ᵖ dx converges iff p > 1 (value 1/(p − 1)).
2. ∫₀¹ x⁻ᵖ dx converges iff p < 1.

**Worked example.** ∫₁^∞ dx/x² = lim [−1/x]₁ᵇ = lim (1 − 1/b) = 1 (converges). ∫₀¹ dx/√x = lim (ε→0) [2√x]_ε¹ = 2 − 0 = 2. ∫₁^∞ dx/x = lim ln b = ∞ (diverges).

**Common errors**
- Plugging in ∞ directly rather than taking a limit.
- Ignoring a discontinuity inside the interval.

### 9.6 Reduction formulae

**Definition.** A **reduction formula** expresses an integral Iₙ through a similar integral of lower index, Iₙ₋₂ or Iₙ₋₁.

**Rules**
- ∫₀^(π/2) sinⁿ x dx = ∫₀^(π/2) cosⁿ x dx = ((n − 1)/n) Iₙ₋₂.
- n even: (n − 1)(n − 3)…1 / [n(n − 2)…2] × π/2. n odd: (n − 1)(n − 3)…2 / [n(n − 2)…3].
- Combined: ∫₀^(π/2) sinᵐ x cosⁿ x dx = [(m − 1)(m − 3)…(n − 1)(n − 3)…] / [(m + n)(m + n − 2)…] × (π/2 only if both m and n are even).
- ∫₀^∞ xⁿ e^(−ax) dx = n!/aⁿ⁺¹ (n a positive integer).

**Worked example.** ∫₀^(π/2) sin⁶ x dx = (5·3·1)/(6·4·2) × π/2 = (15/48)(π/2) = 5π/32. ∫₀^(π/2) sin⁵ x cos² x dx: m = 5, n = 2: numerator (4·2)(1) = 8; denominator 7·5·3·1 = 105; not both even → 8/105.

**Common errors**
- Including π/2 when one of the powers is odd.
- Stopping the product at the wrong term (it ends at 1 or 2 according to parity).

> **🧠 Mnemonic — when does π/2 appear in Wallis' formula**
> **Both even, pi shows heaven-ward**
> Both even — m and n are both even
> pi — only then multiply by π/2
> otherwise — no π/2 factor
> *Why it sticks:* an even-even pair is the "complete" half-circle case.

### 9.7 Gamma and beta functions

**Definition.** The **gamma function** is Γ(n) = ∫₀^∞ x^(n−1) e^(−x) dx (n > 0). The **beta function** is B(m, n) = ∫₀¹ x^(m−1)(1 − x)^(n−1) dx (m, n > 0).

**Key facts**
1. Γ(n + 1) = nΓ(n); Γ(n + 1) = n! for a positive integer n; Γ(1) = 1; Γ(1/2) = √π.
2. B(m, n) = Γ(m)Γ(n)/Γ(m + n) = B(n, m).
3. ∫₀^(π/2) sinᵖ x cosᵠ x dx = ½ B((p + 1)/2, (q + 1)/2).
4. ∫₀^∞ xⁿ e^(−ax) dx = Γ(n + 1)/aⁿ⁺¹.

**Worked example.** Γ(5/2) = (3/2)(1/2)Γ(1/2) = (3/4)√π. ∫₀^∞ x³ e^(−2x) dx = Γ(4)/2⁴ = 6/16 = 3/8. B(2, 3) = Γ(2)Γ(3)/Γ(5) = (1)(2)/24 = 1/12. Check directly: ∫₀¹ x(1 − x)² dx = ∫(x − 2x² + x³) = 1/2 − 2/3 + 1/4 = (6 − 8 + 3)/12 = 1/12 ✓.

**Common errors**
- Writing Γ(n) = n! (it is (n − 1)!).
- Using Γ(n + 1) = Γ(n) + 1.

> **🧠 Mnemonic — gamma recursion**
> **Gamma shifts by one: Γ(n+1) = nΓ(n)**
> Γ(n+1) — the next value
> n — multiply by the current argument
> Γ(n) — the previous value
> *Why it sticks:* it behaves like a factorial that has been slid down by one.

### 9.8 Evaluation of definite integrals

**Definition.** Definite integrals are evaluated by substitution (changing limits), integration by parts, the properties of 9.3, or the reduction and gamma/beta results.

**Worked example.** ∫₀¹ x e^(x²) dx: u = x², du = 2x dx; limits 0 → 1: (1/2)∫₀¹ eᵘ du = (e − 1)/2. ∫₀^π x sin x dx = [−x cos x]₀^π + ∫₀^π cos x dx = π + [sin x]₀^π = π.

**Common errors**
- Leaving the old limits after substitution.
- Dropping the integrated boundary term in parts.

### 9.9 Area under and between curves

**Rules**
- Area under y = f(x) from a to b (f ≥ 0): A = ∫ₐᵇ y dx. About the y-axis: A = ∫ x dy.
- Between y = f(x) (upper) and y = g(x) (lower): A = ∫ₐᵇ [f(x) − g(x)] dx.
- If the curve crosses the axis, split at the roots and take absolute values.

**Worked example.** Area between y = x and y = x²: intersect at x = 0, 1; upper is y = x. A = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6.
Area of the ellipse x²/a² + y²/b² = 1: A = 4∫₀ᵃ (b/a)√(a² − x²) dx = 4(b/a)(πa²/4) = πab. (For a circle a = b = r, giving πr².)

**Common errors**
- Treating negative area as negative (area is a positive quantity).
- Using upper minus lower in the wrong order.

> **🧠 Mnemonic — area between curves**
> **Top minus Bottom, Right minus Left**
> Top minus Bottom — integrate in x
> Right minus Left — integrate in y
> *Why it sticks:* the bigger function is always subtracted from, so the result is positive.

### 9.10 Volume of a solid of revolution

**Rules**
- About the x-axis: V = π ∫ₐᵇ y² dx.
- About the y-axis: V = π ∫ᶜᵈ x² dy.

**Worked example.** Cone of radius r and height h: the line y = (r/h)x from 0 to h revolves: V = π∫₀ʰ (r²/h²)x² dx = π(r²/h²)(h³/3) = (1/3)πr²h. Sphere: y² = a² − x², V = π∫₋ₐᵃ (a² − x²) dx = π(2a³ − 2a³/3) = (4/3)πa³.

**Common errors**
- Forgetting the π or squaring after integration instead of before.
- Revolving about the wrong axis.

> **🧠 Mnemonic — solid of revolution**
> **Stack the discs: π y² dx**
> π — each slice is a disc with area π r²
> y² — radius is y
> dx — thickness dx, then integrate
> *Why it sticks:* a solid is a stack of thin coins.

### 9.11 Applications in economics and physics

**Rules**
- **Consumer's surplus** = ∫₀^(x₀) D(x) dx − p₀x₀; **producer's surplus** = p₀x₀ − ∫₀^(x₀) S(x) dx, where (x₀, p₀) is the market equilibrium.
- Total cost from marginal cost: C(x) = ∫ MC dx + fixed cost; likewise revenue from marginal revenue.
- Physics: work W = ∫ F dx; displacement = ∫ v dt; charge = ∫ I dt.

**Worked example.** Demand p = 50 − x², supply p = x². Equilibrium: 50 − x² = x² → x₀ = 5, p₀ = 25. CS = ∫₀⁵ (50 − x²) dx − 25·5 = [50x − x³/3]₀⁵ − 125 = 250 − 125/3 − 125 = 250/3 ≈ 83.3. PS = 125 − ∫₀⁵ x² dx = 125 − 125/3 = 250/3.
Work done by F = 3x² N from x = 0 to 2 m: W = ∫₀² 3x² dx = [x³]₀² = 8 J.

**Common errors**
- Using the wrong equilibrium quantity as the limit.
- Forgetting to subtract the rectangle p₀x₀.

> **🧠 Mnemonic — surpluses**
> **Consumer above, Producer below**
> Consumer — area above the price line and under the demand curve
> Producer — area below the price line and above the supply curve
> *Why it sticks:* buyers sit above the price, sellers below it.

---

## Unit 10 — Ordinary Differential Equations

### 10.1 Formation of differential equations

**Definition.** A **differential equation** involves an unknown function and its derivatives. To **form** one from a family of curves with n arbitrary constants, differentiate n times and eliminate the constants.

**Worked example.** Form the equation of y = Ae^(2x) + Be^(3x). y′ = 2Ae^(2x) + 3Be^(3x); y″ = 4Ae^(2x) + 9Be^(3x). Eliminate A, B: y″ − 5y′ + 6y = Ae^(2x)(4 − 10 + 6) + Be^(3x)(9 − 15 + 6) = 0. So y″ − 5y′ + 6y = 0.

**Common errors**
- Differentiating fewer times than there are constants.
- Leaving an arbitrary constant in the final equation.

> **🧠 Mnemonic — constants and order**
> **n constants, n derivatives, order n**
> n constants — in the family
> n derivatives — differentiate that many times
> order n — the resulting equation has order n
> *Why it sticks:* each differentiation eliminates one constant.

### 10.2 Order and degree

**Definition.** The **order** is the order of the highest derivative present. The **degree** is the power of the highest-order derivative after the equation is made a polynomial in the derivatives (free of fractional powers and fractions).

**Worked example.** (y″)³ + (y′)⁴ + y = 0: order 2, degree 3. y″ = √(1 + (y′)²): squaring gives (y″)² = 1 + (y′)²: order 2, degree 2. sin(y′) + y = 0: order 1, degree not defined (not a polynomial in y′).

**Common errors**
- Reading the degree from the first term instead of the highest derivative.
- Not clearing radicals before stating the degree.

### 10.3 General and particular solutions

**Definition.** The **general solution** contains as many arbitrary constants as the order. A **particular solution** is obtained by assigning values to them through initial/boundary conditions.

**Worked example.** dy/dx = 2x → y = x² + C (general). With y(1) = 3: 3 = 1 + C → C = 2, y = x² + 2 (particular).

**Common errors**
- Applying the condition before integrating.
- Forgetting the constant C.

### 10.4 Solution of first-order first-degree equations — variables separable, homogeneous, linear (integrating factor), Bernoulli's equation

**Definition and method**
- **Variables separable:** dy/dx = f(x)g(y) → ∫ dy/g(y) = ∫ f(x) dx + C.
- **Homogeneous:** dy/dx = F(y/x): put y = vx, dy/dx = v + x dv/dx, then separate.
- **Linear:** dy/dx + Py = Q (P, Q functions of x): integrating factor IF = e^(∫P dx); solution y·IF = ∫ Q·IF dx + C.
- **Bernoulli:** dy/dx + Py = Qyⁿ (n ≠ 0, 1): put z = y^(1−n) to get a linear equation in z.

**Worked examples.**
1. *Separable.* dy/dx = (1 + y²)/(1 + x²): ∫ dy/(1 + y²) = ∫ dx/(1 + x²) → tan⁻¹ y = tan⁻¹ x + C, equivalently (y − x)/(1 + xy) = k.
2. *Homogeneous.* dy/dx = (x + y)/x = 1 + y/x. y = vx: v + x dv/dx = 1 + v → x dv/dx = 1 → v = ln|x| + C → y = x(ln|x| + C).
3. *Linear.* dy/dx + 2y = e^(−x): IF = e^(2x). y e^(2x) = ∫ e^(−x) e^(2x) dx = ∫ eˣ dx = eˣ + C → y = e^(−x) + Ce^(−2x). Check: y′ + 2y = −e^(−x) − 2Ce^(−2x) + 2e^(−x) + 2Ce^(−2x) = e^(−x) ✓.
4. *Bernoulli.* dy/dx + y/x = y² (n = 2): z = 1/y, dz/dx = −y′/y² = −(−y/x + y²)/y² = z/x − 1 → dz/dx − z/x = −1. IF = e^(−∫dx/x) = 1/x. z/x = ∫ (−1/x) dx = −ln x + C → z = x(C − ln x) → y = 1/[x(C − ln x)]. Check: z = Cx − x ln x, z′ = C − ln x − 1 = z/x − 1 ✓.

**Common errors**
- Forgetting the constant of integration or the integrating factor on the right side.
- Using IF = ∫P dx (the exponential is missing).
- Not dividing the Bernoulli equation by yⁿ before substituting.

> **🧠 Mnemonic — which method to try, in order**
> **Sit Here, Learn Better (S-H-L-B)**
> Sit — Separable: can the variables be split?
> Here — Homogeneous: is it a function of y/x?
> Learn — Linear: is it dy/dx + Py = Q?
> Better — Bernoulli: is there a power yⁿ on the right?
> *Why it sticks:* the funnel goes from easiest to hardest.

### 10.5 Second-order linear equations with constant coefficients

**Definition.** The equation a y″ + b y′ + c y = f(x) (a, b, c constants). Solution = **complementary function** (CF, solution of the homogeneous equation f = 0) + **particular integral** (PI).

**Rules**
- **Auxiliary equation:** a m² + b m + c = 0.
- Roots real and distinct (m₁, m₂): CF = A e^(m₁x) + B e^(m₂x).
- Roots real and equal (m): CF = (A + Bx)e^(mx).
- Complex roots α ± iβ: CF = e^(αx)(A cos βx + B sin βx).
- PI for f = e^(kx): e^(kx)/φ(k) if φ(k) ≠ 0 (φ(D) = aD² + bD + c); if φ(k) = 0, multiply by x and divide by φ′(k) (i.e. x e^(kx)/φ′(k)).
- PI for sin(kx) or cos(kx): replace D² by −k² in φ(D) (if the result is not zero).

**Worked example.**
1. y″ − 5y′ + 6y = e^(4x): m² − 5m + 6 = 0 → m = 2, 3; CF = Ae^(2x) + Be^(3x). PI = e^(4x)/(16 − 20 + 6) = e^(4x)/2. General: y = Ae^(2x) + Be^(3x) + e^(4x)/2.
2. y″ − 4y′ + 4y = 0: (m − 2)² = 0 → y = (A + Bx)e^(2x).
3. y″ + 2y′ + 5y = 0: m = (−2 ± √(4 − 20))/2 = −1 ± 2i → y = e^(−x)(A cos 2x + B sin 2x).

**Common errors**
- Using (A + B)e^(mx) for equal roots.
- Forgetting the PI when the right side is not zero.
- Taking CF = A cos βx + B sin βx without the e^(αx) factor.

> **🧠 Mnemonic — complementary function by type of roots**
> **D-T-C: Different, Twin, Complex**
> Different — two exponentials Ae^(m₁x) + Be^(m₂x)
> Twin — (A + Bx)e^(mx)
> Complex — e^(αx)(A cos βx + B sin βx)
> *Why it sticks:* the name of the root type tells the shape of the answer.

### 10.6 Applications to growth and decay, Newton's law of cooling, mixture problems and population models

**Rules**
- **Growth/decay:** dN/dt = kN → N = N₀e^(kt) (k > 0 growth, k < 0 decay); half-life T = (ln 2)/|k|.
- **Newton's law of cooling:** dT/dt = −k(T − Tₛ) → T = Tₛ + (T₀ − Tₛ)e^(−kt).
- **Mixture:** dx/dt = (rate in) − (rate out), where x is the amount of solute.
- **Population model:** unrestricted growth dP/dt = kP; limited growth (logistic) dP/dt = kP(1 − P/M).

> ⚠️ Unverified — whether the state textbook treats the logistic model in full was not confirmed; the exponential model is certainly covered.

**Worked example.**
1. *Cooling.* A body at 100 °C cools to 80 °C in 10 min in a room at 20 °C. T − 20 = 80e^(−kt). At t = 10: 60 = 80e^(−10k) → e^(−10k) = 3/4. At t = 20: T − 20 = 80(3/4)² = 45 → T = 65 °C.
2. *Mixture.* A tank holds 100 L of pure water. Brine of 0.5 kg/L enters at 4 L/min; the well-stirred mixture leaves at 4 L/min. dx/dt = 4(0.5) − 4(x/100) = 2 − x/25, x(0) = 0. Linear: IF = e^(t/25); x e^(t/25) = ∫ 2e^(t/25) dt = 50e^(t/25) + C; x(0) = 0 → C = −50; x = 50(1 − e^(−t/25)). As t → ∞, x → 50 kg = 0.5 × 100 ✓.
3. *Growth.* A bacteria population doubles in 3 h. N = N₀e^(kt), 2 = e^(3k) → k = (ln 2)/3. Triple when e^(kt) = 3 → t = 3 ln 3/ln 2 = 3(1.585) ≈ 4.75 h.

**Common errors**
- Forgetting that Tₛ is subtracted in cooling.
- Using the total volume instead of the current volume in the outflow rate.
- Using the wrong sign for k (decay needs k < 0).

> **🧠 Mnemonic — the basic law of growth and decay**
> **Rate proportional to amount**
> Rate — dN/dt
> proportional — equals k times
> amount — the current quantity N
> *Why it sticks:* the bigger the pile, the faster it changes; the sign of k tells grow or shrink.

---

## Unit 11 — Probability Distributions

### 11.1 Random variables — discrete and continuous

**Definition.** A **random variable** X is a function assigning a real number to each outcome of a random experiment. X is **discrete** if it takes finitely or countably many values; **continuous** if it takes any value in an interval.

**Worked example.** Toss two coins, X = number of heads: X takes 0, 1, 2 (discrete); P(X = 0) = 1/4, P(X = 1) = 1/2, P(X = 2) = 1/4. The height of a randomly chosen student is continuous.

**Common errors**
- Calling the number of defective items in a lot "continuous".
- Assigning probability to a single point of a continuous variable (it is 0).

### 11.2 Probability mass function and probability density function

**Definition.** For discrete X, the **probability mass function** p(x) = P(X = x) satisfies p(x) ≥ 0 and Σp(x) = 1. For continuous X, the **probability density function** f(x) satisfies f(x) ≥ 0, ∫₋∞^∞ f(x) dx = 1, and P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx.

**Worked example.** p(x) = kx for x = 1, 2, 3, 4: Σ = k(1 + 2 + 3 + 4) = 10k = 1 → k = 1/10. For f(x) = kx on [0, 2], 0 elsewhere: ∫₀² kx dx = 2k = 1 → k = 1/2. P(1 < X < 2) = ∫₁² x/2 dx = [x²/4]₁² = 1 − 1/4 = 3/4.

**Common errors**
- Not using the total-probability condition to find k.
- Treating f(x) as a probability (it can exceed 1).

### 11.3 Cumulative distribution function

**Definition.** The **cumulative distribution function** is F(x) = P(X ≤ x).

**Key facts**
1. F is non-decreasing, F(−∞) = 0, F(∞) = 1.
2. Discrete: F is a step function. Continuous: F(x) = ∫₋∞ˣ f(t) dt and F′(x) = f(x).
3. P(a < X ≤ b) = F(b) − F(a).

**Worked example.** For p(x) = x/10: F(1) = 0.1, F(2) = 0.3, F(3) = 0.6, F(4) = 1. For f(x) = x/2 on [0, 2]: F(x) = x²/4 (0 ≤ x ≤ 2), so P(1 < X < 2) = F(2) − F(1) = 1 − 1/4 = 3/4 ✓ (matches 11.2).

**Common errors**
- Using F(b) + F(a) instead of the difference.
- Forgetting that F stays at 1 beyond the support.

### 11.4 Mathematical expectation, variance and standard deviation

**Definition.** **Expectation** E(X) = Σ x p(x) (discrete) or ∫ x f(x) dx (continuous). **Variance** Var(X) = E[(X − μ)²] = E(X²) − [E(X)]². **Standard deviation** σ = √Var(X).

**Worked example.** p(x) = x/10, x = 1…4. E(X) = (1 + 4 + 9 + 16)/10 = 3. E(X²) = (1 + 8 + 27 + 64)/10 = 10. Var = 10 − 9 = 1; σ = 1.
Continuous f(x) = x/2 on [0, 2]: E(X) = ∫₀² x²/2 dx = 8/6 = 4/3; E(X²) = ∫₀² x³/2 dx = 16/8 = 2; Var = 2 − 16/9 = 2/9.

**Common errors**
- Forgetting to subtract the square of the mean.
- Taking E(X²) as [E(X)]².

> **🧠 Mnemonic — variance shortcut**
> **Mean of squares minus square of mean**
> Mean of squares — E(X²)
> minus
> square of mean — [E(X)]²
> *Why it sticks:* the words are the formula, and the result can never be negative.

### 11.5 Properties of expectation

**Rules**
- E(c) = c; E(aX + b) = aE(X) + b; E(X + Y) = E(X) + E(Y).
- Var(aX + b) = a² Var(X); Var(c) = 0; σ(aX + b) = |a|σ.
- For independent X, Y: E(XY) = E(X)E(Y), Var(X + Y) = Var(X) + Var(Y).

**Worked example.** With X from 11.4 (E = 3, Var = 1): E(2X + 3) = 2(3) + 3 = 9; Var(2X + 3) = 4(1) = 4; σ = 2.

**Common errors**
- Adding b to the variance.
- Forgetting to square the multiplier a in the variance.

### 11.6 Theoretical distributions — binomial, Poisson and normal: derivations, means, variances and applications

**Binomial distribution.** A **Bernoulli trial** has two outcomes, success (probability p) and failure (q = 1 − p). X = number of successes in n independent trials with constant p: P(X = x) = ⁿCₓ pˣ qⁿ⁻ˣ, x = 0, 1, …, n. *Derivation:* a particular sequence with x successes has probability pˣqⁿ⁻ˣ; there are ⁿCₓ such sequences. Mean np; variance npq; σ = √(npq).

**Poisson distribution.** For rare events: P(X = x) = e^(−λ)λˣ/x!, x = 0, 1, 2, …; mean = variance = λ. *Derivation as a limit of the binomial* (n → ∞, p → 0, np = λ): ⁿCₓ (λ/n)ˣ(1 − λ/n)ⁿ⁻ˣ = [n(n − 1)…(n − x + 1)/nˣ] (λˣ/x!) (1 − λ/n)ⁿ (1 − λ/n)^(−x); the first bracket → 1, (1 − λ/n)ⁿ → e^(−λ), the last factor → 1, giving e^(−λ)λˣ/x!.

**Normal distribution.** f(x) = [1/(σ√(2π))] e^(−(x − μ)²/(2σ²)), −∞ < x < ∞; mean μ, variance σ². It is the limit of the binomial for large n; the curve is bell-shaped and symmetric about μ; mean = median = mode; total area 1; written X ~ N(μ, σ²).

**Key facts**
1. Binomial: fixed n, two outcomes, independence, constant p.
2. Poisson: events at a constant average rate; used for defects, calls, accidents per interval.
3. Normal: used for heights, marks, measurement errors.

**Worked example.**
1. Binomial: 4 tosses of a fair coin, P(exactly 2 heads) = ⁴C₂(1/2)⁴ = 6/16 = 3/8; mean = 4(1/2) = 2, variance = 4(1/2)(1/2) = 1.
2. A die is thrown 5 times; P(at least one six) = 1 − (5/6)⁵ = 1 − 3125/7776 = 4651/7776 ≈ 0.598.
3. Poisson λ = 2: P(0) = e⁻² ≈ 0.1353; P(1) = 2e⁻² ≈ 0.2707; P(X ≥ 2) = 1 − 3e⁻² = 1 − 0.4060 = 0.5940.

**Common errors**
- Using the binomial when trials are not independent (sampling without replacement).
- Forgetting q = 1 − p in the variance npq.
- Giving the Poisson variance as λ² instead of λ.

> **🧠 Mnemonic — means and variances**
> **np, npq, and Lambda-twice**
> np — binomial mean
> npq — binomial variance
> λ, λ — Poisson mean and variance are both λ
> *Why it sticks:* the Poisson mean and variance are the same symbol twice, since it is the limit where q ≈ 1 so npq ≈ np.

### 11.7 The standard normal distribution

**Definition.** The **standard normal variable** is Z = (X − μ)/σ ~ N(0, 1), with density φ(z) = (1/√(2π))e^(−z²/2).

**Key facts**
1. Symmetric about 0: P(Z ≤ −a) = P(Z ≥ a); Φ(−z) = 1 − Φ(z).
2. Table areas from 0: P(0 < Z < 1) = 0.3413, P(0 < Z < 1.5) = 0.4332, P(0 < Z < 2) = 0.4772, P(0 < Z < 3) = 0.4987.
3. Within one, two, three σ of the mean: about 68.27%, 95.45%, 99.73%.

**Worked example.** X ~ N(50, 10²). P(40 < X < 65): z₁ = (40 − 50)/10 = −1; z₂ = (65 − 50)/10 = 1.5. Area = P(−1 < Z < 0) + P(0 < Z < 1.5) = 0.3413 + 0.4332 = 0.7745.

**Common errors**
- Dividing by variance instead of standard deviation when standardising.
- Adding the areas for both sides when the interval lies wholly on one side of the mean.

> **🧠 Mnemonic — the empirical rule**
> **68 - 95 - 99.7**
> 68 — percent within 1 standard deviation
> 95 — percent within 2 standard deviations
> 99.7 — percent within 3 standard deviations
> *Why it sticks:* a count-up chant, 1, 2, 3 sigma with rising percentages.

---

## Unit 12 — Discrete Mathematics

### 12.1 Binary operations — closure, associativity, commutativity, identity and inverse

**Definition.** A **binary operation** * on a set S is a rule giving each ordered pair (a, b) of S a unique element a * b of S (so S is **closed** under *).

**Key facts**
1. **Associative:** (a * b) * c = a * (b * c).
2. **Commutative:** a * b = b * a.
3. **Identity** e: a * e = e * a = a for all a.
4. **Inverse** of a: an element a′ with a * a′ = a′ * a = e.
5. The identity, if it exists, is unique; so is each inverse in an associative system.

**Worked example.** On ℤ define a * b = a + b + 1. Closure: the result is an integer. Associative: (a * b) * c = (a + b + 1) + c + 1 = a + b + c + 2; a * (b * c) = a + (b + c + 1) + 1 = a + b + c + 2 ✓. Commutative ✓ (a + b + 1 = b + a + 1). Identity: a * e = a + e + 1 = a → e = −1. Inverse of a: a * a′ = a + a′ + 1 = −1 → a′ = −2 − a. Check a = 3: a′ = −5; 3 * (−5) = 3 − 5 + 1 = −1 ✓.

**Common errors**
- Checking identity on one side only for a non-commutative operation.
- Forgetting closure (for example subtraction on ℕ).

### 12.2 Modular arithmetic

**Definition.** a ≡ b (mod n) means n divides (a − b). ℤₙ = {0, 1, …, n − 1} with addition +ₙ and multiplication ×ₙ taken modulo n.

**Key facts**
1. (ℤₙ, +ₙ) is a group with identity 0; the inverse of a is n − a.
2. (ℤₙ − {0}, ×ₙ) is a group iff n is prime. The set of residues coprime to n always forms a group under ×ₙ.
3. a is invertible mod n iff gcd(a, n) = 1.

**Worked example.** 7 + 8 = 15 ≡ 0 (mod 5); 3 × 4 = 12 ≡ 2 (mod 5). In ℤ₅ under ×: inverse of 2 is 3 (2 × 3 = 6 ≡ 1). In ℤ₆ − {0} under ×₆: 2 ×₆ 3 = 0 ∉ the set, so closure fails. Solve 3x ≡ 4 (mod 7): inverse of 3 is 5 (15 ≡ 1), so x ≡ 5 × 4 = 20 ≡ 6 (mod 7); check 18 ≡ 4 ✓.

**Common errors**
- Leaving a negative residue (reduce −3 mod 7 to 4).
- Assuming ℤₙ − {0} is a multiplicative group for composite n.

### 12.3 Algebraic structures — semigroup, monoid, group, abelian group

**Definition.** For a non-empty set G with a binary operation *:
- **Semigroup:** closed and associative.
- **Monoid:** a semigroup with an identity.
- **Group:** a monoid in which every element has an inverse.
- **Abelian (commutative) group:** a group in which * is also commutative.

**Key facts**
1. (ℕ, +) is a semigroup; (W, +) (whole numbers) is a monoid; (ℤ, +) is an abelian group; (ℝ − {0}, ×) is an abelian group.
2. (ℤ, −) is not a group (not associative).
3. Group properties: identity unique; inverse unique; cancellation laws a * b = a * c ⇒ b = c.

**Worked example.** Show ({1, −1, i, −i}, ×) is an abelian group. Closure: from the table, 1·x = x; (−1)(−1) = 1; (−1)(i) = −i; (i)(i) = −1; (i)(−i) = −i² = 1; (−i)(−i) = i² = −1; every product lies in the set. Associative: multiplication of complex numbers is associative. Identity: 1. Inverses: 1 → 1, −1 → −1, i → −i, −i → i. Commutative ✓. Order of the group = 4.

**Common errors**
- Forgetting associativity or closure checks.
- Confusing a monoid (identity only) with a group (inverses too).

> **🧠 Mnemonic — group axioms**
> **CAIN (+ C for abelian)**
> C — Closure
> A — Associativity
> I — Identity
> N — iNverse
> plus C — Commutativity makes it abelian
> *Why it sticks:* the four letters spell a name; drop N for a monoid, drop I and N for a semigroup.

### 12.4 Order of a group and of an element

**Definition.** The **order of a group** |G| is the number of elements. The **order of an element** a is the least positive integer n such that aⁿ = e (the identity); if none exists the order is infinite.

**Key facts**
1. The order of an element divides the order of a finite group (Lagrange's theorem).
2. The identity has order 1.
3. a and a⁻¹ have the same order.

**Worked example.** In (ℤ₆, +₆): order of the group = 6. Element 2: 2, 4, 6 ≡ 0 → order 3 (2 + 2 + 2 = 0 mod 6). Element 1: multiples 1, 2, 3, 4, 5, 0 → order 6. In {1, −1, i, −i}: i, i² = −1, i³ = −i, i⁴ = 1 → order of i = 4; (−1)² = 1 → order of −1 = 2. Both 2 and 4 divide 4 ✓.

**Common errors**
- Counting from a⁰ instead of the first positive power returning to e.
- In an additive group, using "aⁿ" instead of "n·a".

### 12.5 Mathematical logic — statements, truth tables, connectives, tautology and contradiction, logical equivalence, duality, converse, inverse and contrapositive

**Definition.** A **statement** (proposition) is a declarative sentence that is either true (T) or false (F), not both. **Connectives:** negation ¬p; conjunction p ∧ q (and); disjunction p ∨ q (or); implication p → q (if p then q); biconditional p ↔ q (p iff q).

**Key facts**
1. **Truth tables:** p ∧ q true only if both true; p ∨ q false only if both false; p → q false only for (T, F); p ↔ q true when p, q have the same value.
2. A **tautology** is always true; a **contradiction** is always false; otherwise a contingency. ¬(tautology) is a contradiction.
3. **Logical equivalence** p ≡ q: same truth values in all cases. Standard laws: De Morgan ¬(p ∧ q) ≡ ¬p ∨ ¬q, ¬(p ∨ q) ≡ ¬p ∧ ¬q; p → q ≡ ¬p ∨ q; ¬(p → q) ≡ p ∧ ¬q; double negation ¬¬p ≡ p.
4. **Duality:** the dual of a statement without → or ↔ is obtained by exchanging ∧ with ∨ (and T with F, i.e. tautology with contradiction).
5. For p → q: **converse** q → p; **inverse** ¬p → ¬q; **contrapositive** ¬q → ¬p. The statement and its contrapositive are equivalent; the converse and inverse are equivalent to each other.

**Worked example.** Truth table for p → q and its contrapositive ¬q → ¬p:
p q | p → q | ¬q | ¬p | ¬q → ¬p
T T | T | F | F | T
T F | F | T | F | F
F T | T | F | T | T
F F | T | T | T | T
The last two columns agree, so p → q ≡ ¬q → ¬p. Also p ∨ ¬p: T ∨ F = T, F ∨ T = T, so it is a tautology.
Statement: "If n is even then n² is even." Converse: "If n² is even then n is even." Inverse: "If n is odd then n² is odd." Contrapositive: "If n² is odd then n is odd."

**Common errors**
- Believing the converse is equivalent to the original.
- Treating p → q as false when p is false (it is vacuously true).
- Swapping ∧/∨ but not T/F while taking the dual.

> **🧠 Mnemonic — converse, inverse, contrapositive**
> **Flip, Not, Both**
> Flip — converse: swap the two parts, q → p
> Not — inverse: negate both parts, ¬p → ¬q
> Both — contrapositive: flip and negate, ¬q → ¬p
> *Why it sticks:* three actions, three names; only "Both" is equivalent to the original.

> **🧠 Mnemonic — when an implication is false**
> **A broken promise**
> p → q is the promise "if p then q"
> False only when p is True and q is False
> otherwise the promise is kept (True)
> *Why it sticks:* a promise is broken only if the condition happens and the result does not.

### 12.6 Quantifiers

**Definition.** The **universal quantifier** ∀ means "for all"; the **existential quantifier** ∃ means "there exists". A quantified predicate such as ∀x P(x) is a statement.

**Rules**
- ¬(∀x P(x)) ≡ ∃x ¬P(x).
- ¬(∃x P(x)) ≡ ∀x ¬P(x).
- ∀x P(x) is disproved by one **counterexample**; ∃x P(x) is proved by one **witness**.

**Worked example.** "All primes are odd" (∀ prime p, p is odd) is false: p = 2 is a counterexample. Its negation: "There exists a prime that is not odd" (true, p = 2). Negate "∃x ∈ ℝ with x² < 0": "∀x ∈ ℝ, x² ≥ 0".

**Common errors**
- Negating ∀ to "∀ not" instead of "∃ not".
- Taking one example as proof of a ∀ statement.

> **🧠 Mnemonic — negating quantifiers**
> **Flip the quantifier, flip the claim**
> ∀ becomes ∃ (and ∃ becomes ∀)
> the predicate P becomes ¬P
> *Why it sticks:* "not everyone" means "someone does not", so both parts flip.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | steps of the adjoint method | CTD | C — Cofactors of every entry (with signs); T — Transpose the cofactor matrix to get adj A; D — Divide by the determinant /A/ |
| 2 | the three elementary operations | SMA | S — Swap two rows; M — Multiply a row by a non-zero constant; A — Add a multiple of one row to another |
| 3 | direction of the transformation | A-I flips to I-A⁻¹ | A — start with A on the left, identity on the right; I — the identity is the target on the left; A⁻¹ — the answer appears on the right |
| 4 | reading the rank | RRR | R — Rank equals; R — the number of Rows that; R — Remain non-zero in echelon form |
| 5 | which column to replace in Cramer's rule | x-y-z, column 1-2-3 | x — replace column 1 (x-coefficients) by the constants; y — replace column 2 by the constants; z — replace column 3 by the constants |
| 6 | rank test outcomes | E-E-U | E — Equal ranks and equal to n: Exactly one solution; E — Equal ranks but less than n: Endless solutions; U — Unequal ranks: Unsolvable |
| 7 | trivial vs non-trivial | FULL = trivial, LOW = non-trivial | FULL — full rank (ρ = n) gives only the zero solution; LOW — low rank (ρ < n) gives extra, non-zero solutions |
| 8 | node rule | IN = OUT | I — Inflow into a junction; N — Never lost: equals; OUT — the Outflow |
| 9 | cycle of powers of i | 1, i, −1, −i | 1 — i⁰ (or i⁴); i — i¹; −1 — i²; −i — i³ |
| 10 | conjugate-modulus identity | z z-bar is mod-squared | z — the number; z-bar — its mirror image in the real axis; mod² — their product is the squared length /z/² |
| 11 | signs by quadrant (principal argument) | ASTC | A — All (quadrant I): Arg = α, all trig ratios positive; S — Sine positive (quadrant II): Arg = π − α; T — Tangent positive (quadrant III): Arg = α − π; C — Cosine positive (quadrant IV): Arg = −α |
| 12 | de Moivre in one line | Modulus powers, angle multiplies | Modulus — raise r to the n-th power; Powers — i.e. rⁿ; Angle — multiply θ by n |
| 13 | properties of roots of unity | S-P-U | S — the Sum of all n-th roots is zero; P — the Product is (−1)ⁿ⁻¹; U — all lie on the Unit circle, equally spaced |
| 14 | signs in Vieta's formulae | minus, plus, minus, plus | minus — sum of roots = −(next coefficient)/(leading); plus — sum of products in pairs = +; minus — products in threes = −; plus — product of four = + |
| 15 | direction of substitution | Opposite Sign | Opposite — to move roots up by h, substitute x − h; Sign — the sign in the substitution is the opposite of the shift |
| 16 | Descartes' rule | Sign changes: count or count minus two | Positive — count sign changes of p(x); Negative — count sign changes of p(−x); Minus two — each answer may drop by 2, 4, … |
| 17 | which principal range | SaTCo goes ±π/2; CCS goes 0 to π | SaTCo — Sin⁻¹, Tan⁻¹, Cosec⁻¹: range inside [−π/2, π/2]; CCS — Cos⁻¹, Cot⁻¹, Sec⁻¹: range inside [0, π] |
| 18 | complementary pairs | Co-function sum is a right angle | sin⁻¹ with cos⁻¹ — add to π/2; tan⁻¹ with cot⁻¹ — add to π/2; sec⁻¹ with cosec⁻¹ — add to π/2 |
| 19 | conversions | Draw the triangle | Draw — label the angle θ = f⁻¹(x); The — put the ratio on two sides; Triangle — find the third side by Pythagoras and read any ratio |
| 20 | centre and radius from the general equation | Flip the half, root the surplus | Flip — centre = (−g, −f): flip the sign of half the x and y coefficients; the half — g and f are half the coefficients of x and y; root the surplus — r = √(g² + f² − c) |
| 21 | eccentricity of conics | E-P-H = less, one, greater | E — Ellipse: e < 1; P — Parabola: e = 1; H — Hyperbola: e > 1 |
| 22 | tangent by replacement | Split the squares | x² → x x₁; y² → y y₁; x or y alone → half the sum, (x + x₁)/2 etc. |
| 23 | section type from the cutting angle | Steeper to flatter: C-E-P-H | C — Circle: plane perpendicular to the axis (β = 90°); E — Ellipse: β between α and 90°; P — Parabola: β = α; H — Hyperbola: β < α |
| 24 | property to application | Parabola Parallel, Ellipse Echoes | Parabola — Parallel beam out of the focus; Ellipse — Echoes from one focus to the other |
| 25 | vector triple product | BAC − CAB | B(A·C) — the middle vector times the dot of the outer two; minus; C(A·B) — the last vector times the dot of the first two |
| 26 | shortest distance between skew lines | Box over Base | Box — /(a₂ − a₁) · (b₁ × b₂)/ is the volume of a parallelepiped; over; Base — /b₁ × b₂/ is the area of its base |
| 27 | which trig function for which angle | Line–plane sin, plane–plane cos | Line–plane — sin θ (the angle is complement of that with the normal); Plane–plane — cos θ (the angle equals that between the normals) |
| 28 | hypotheses of Rolle's theorem | CDE | C — Continuous on the closed interval [a, b]; D — Differentiable on the open interval (a, b); E — Equal end values, f(a) = f(b) |
| 29 | parity of Maclaurin series | Sine is Odd, Cosine is Even | Sine — only odd powers: x, x³, x⁵ with alternating signs; Cosine — only even powers: 1, x², x⁴ with alternating signs |
| 30 | second-derivative test | Smile is a minimum, frown is a maximum | Smile — f″ > 0, the curve is cup-shaped, so a minimum; Frown — f″ < 0, the curve is cap-shaped, so a maximum |
| 31 | steps of curve sketching | Don't Ignore Symmetry, Asymptotes, Maxima, Curvature | Don't — Domain; Ignore — Intercepts; Symmetry — Symmetry; Asymptotes — Asymptotes; Maxima — Maxima and minima (monotonicity); Curvature — Concavity and inflection |
| 32 | optimisation recipe | FDEV | F — Form one function of one variable; D — Differentiate; E — set Equal to zero and solve; V — Verify max or min (second derivative or end points) |
| 33 | three kinds of error | A-R-P | A — Absolute: Δx; R — Relative: Δx/x; P — Percentage: (Δx/x) × 100 |
| 34 | Euler's theorem | Variable times its partial, summed, equals degree times function | x fₓ — first variable times its partial; y f_y — second variable times its partial; n f — equals the degree times the function |
| 35 | chain rule for z = f(x, y) | One term per path | One — every variable x, y gives one term; term — (partial of z) × (derivative of that variable); per path — add all paths from z to t (or u, v) |
| 36 | sums of powers | Triangle, Pyramid, Square-of-Triangle | Triangle — Σr = n(n + 1)/2 (triangular numbers); Pyramid — Σr² = n(n + 1)(2n + 1)/6 (stacked square layers); Square-of-Triangle — Σr³ = (Σr)² |
| 37 | King's property | a + b − x | a — lower limit; b — upper limit; a + b − x — replace x by (sum of limits) minus x; the integral is unchanged |
| 38 | Bernoulli's chain | Differentiate down, integrate down, alternate signs | Differentiate down — take u′, u″, … until zero; integrate down — take v₁, v₂, … in step; alternate signs — +, −, +, − |
| 39 | when does π/2 appear in Wallis' formula | Both even, pi shows heaven-ward | Both even — m and n are both even; pi — only then multiply by π/2; otherwise — no π/2 factor |
| 40 | gamma recursion | Gamma shifts by one: Γ(n+1) = nΓ(n) | Γ(n+1) — the next value; n — multiply by the current argument; Γ(n) — the previous value |
| 41 | area between curves | Top minus Bottom, Right minus Left | Top minus Bottom — integrate in x; Right minus Left — integrate in y |
| 42 | solid of revolution | Stack the discs: π y² dx | π — each slice is a disc with area π r²; y² — radius is y; dx — thickness dx, then integrate |
| 43 | surpluses | Consumer above, Producer below | Consumer — area above the price line and under the demand curve; Producer — area below the price line and above the supply curve |
| 44 | constants and order | n constants, n derivatives, order n | n constants — in the family; n derivatives — differentiate that many times; order n — the resulting equation has order n |
| 45 | which method to try, in order | Sit Here, Learn Better (S-H-L-B) | Sit — Separable: can the variables be split?; Here — Homogeneous: is it a function of y/x?; Learn — Linear: is it dy/dx + Py = Q?; Better — Bernoulli: is there a power yⁿ on the right? |
| 46 | complementary function by type of roots | D-T-C: Different, Twin, Complex | Different — two exponentials Ae^(m₁x) + Be^(m₂x); Twin — (A + Bx)e^(mx); Complex — e^(αx)(A cos βx + B sin βx) |
| 47 | the basic law of growth and decay | Rate proportional to amount | Rate — dN/dt; proportional — equals k times; amount — the current quantity N |
| 48 | variance shortcut | Mean of squares minus square of mean | Mean of squares — E(X²); minus; square of mean — [E(X)]² |
| 49 | means and variances | np, npq, and Lambda-twice | np — binomial mean; npq — binomial variance; λ, λ — Poisson mean and variance are both λ |
| 50 | the empirical rule | 68 - 95 - 99.7 | 68 — percent within 1 standard deviation; 95 — percent within 2 standard deviations; 99.7 — percent within 3 standard deviations |
| 51 | group axioms | CAIN (+ C for abelian) | C — Closure; A — Associativity; I — Identity; N — iNverse; plus C — Commutativity makes it abelian |
| 52 | converse, inverse, contrapositive | Flip, Not, Both | Flip — converse: swap the two parts, q → p; Not — inverse: negate both parts, ¬p → ¬q; Both — contrapositive: flip and negate, ¬q → ¬p |
| 53 | when an implication is false | A broken promise | p → q is the promise "if p then q"; False only when p is True and q is False; otherwise the promise is kept (True) |
| 54 | negating quantifiers | Flip the quantifier, flip the claim | ∀ becomes ∃ (and ∃ becomes ∀); the predicate P becomes ¬P |

---

## Sources

- Mathematics, Standard Twelve, Volumes I and II, Tamil Nadu Textbook and Educational Services Corporation (Samacheer Kalvi).
- Parent syllabus: `../TN_Class-12_Science-PCM.md`, section 3.3 Mathematics (twelve chapters).
- Standard results (Vieta's formulae, Descartes' rule, L'Hôpital's rule, Euler's theorem, Wallis' formula, group axioms, De Morgan's laws) are established textbook mathematics; items flagged Unverified were not confirmed against the state textbook.
