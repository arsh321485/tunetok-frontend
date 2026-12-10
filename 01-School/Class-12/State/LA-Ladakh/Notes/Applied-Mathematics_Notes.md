---
notes_for: school|LA|Class-12|Commerce
board: Ladakh (UT) - CBSE Applied Mathematics (241)
level: Class 12 - Commerce (common fourth elective)
subject: Applied Mathematics
textbook: Applied Mathematics, NCERT/CBSE Class 12
session: 2026-27
mnemonic_count: 56
last_written: 2026-10-17
---

# Ladakh (UT) Class 12 Commerce — Applied Mathematics (241): Complete Study Notes
*Based on the syllabus in `../LA_Class-12_Commerce.md` §3.5 · Textbook: Applied Mathematics, NCERT/CBSE Class 12*

> Adaptation note: no sister notes file exists for Applied Mathematics; these notes are written from the standard CBSE Applied Mathematics (241) Class 12 content, which Ladakh follows. Theory 80 marks (3 h) + internal assessment 20 marks. Unit marks: I 11, II 10, III 15, IV 15, V 5, VI 6, VII 10, VIII 8.

> ⚠️ Unverified — the exact 2026-27 CBSE blueprint and the t-, normal-distribution tables supplied in the examination were not checked against a live source. Table values quoted (Φ(1) = 0.8413, Φ(1.5) = 0.9332, t₀.₀₂₅,₈ = 2.306, t₀.₀₂₅,₁₆ = 2.120) are standard; questions normally supply them. The growing-perpetuity formula in 7.1 is an extension beyond the listed syllabus.

## How to use these notes
Eight `##` units follow the eight units of §3.5 in the syllabus's order; every listed sub-topic has its own `###` heading with definition, key facts, a worked numeric example (arithmetic checked), common errors and, where there is a list or sequence, a mnemonic box with its expansion directly below. All mnemonics are collected in the Master List at the end. Amounts are in rupees.

---

## Unit I — Numbers, Quantification and Numerical Applications (11 marks)

### 1.1 Modulo arithmetic

**Definition.** For an integer `a` and a positive integer `n` (the **modulus**), `a mod n` is the **remainder** r when a is divided by n, with 0 ≤ r < n. Modulo arithmetic is "clock arithmetic": numbers wrap round after reaching n.

**Key facts**
1. `a = qn + r`, 0 ≤ r < n, so `a mod n = r`.
2. The possible residues modulo n are 0, 1, 2, …, n−1 (exactly n of them).
3. For a negative number, add multiples of n until the value lies in 0…n−1: `−13 mod 5 = 2`, because −13 = (−3)(5) + 2.
4. Clock, weekday and calendar problems are modulo 12, 7 and 12 problems respectively.

**Rules**
- `(a + b) mod n = [(a mod n) + (b mod n)] mod n`
- `(a × b) mod n = [(a mod n) × (b mod n)] mod n`

**Worked example.** Find (47 × 38) mod 5.
47 mod 5 = 2; 38 mod 5 = 3. Product of residues = 6; 6 mod 5 = 1. Check directly: 47 × 38 = 1786 = 357 × 5 + 1, so remainder 1. ✓

A clock shows 9 o'clock. What time is it 25 hours later? (9 + 25) mod 12 = 34 mod 12 = 10 → 10 o'clock.

**Common errors**
- Reporting a negative remainder (−3 instead of 2 for −13 mod 5). The remainder is never negative.
- Using remainder 12 on a clock; residues modulo 12 are 0–11 (0 is read as 12).

> **🧠 Mnemonic — Reducing before adding/multiplying**
> **RAM — Reduce, Add/Multiply, Mod again**
> R — Reduce each number modulo n first
> A — Add or Multiply the small residues
> M — Mod the result once more
> *Why it sticks:* like computer RAM, you only hold the small numbers while working.

### 1.2 Congruence modulo

**Definition.** Integers a and b are **congruent modulo n**, written `a ≡ b (mod n)`, if n divides (a − b), i.e. a and b leave the same remainder on division by n.

**Key facts**
1. `a ≡ a (mod n)` (reflexive); if a ≡ b then b ≡ a (symmetric); if a ≡ b and b ≡ c then a ≡ c (transitive) — congruence is an equivalence relation.
2. If a ≡ b and c ≡ d (mod n): a + c ≡ b + d, a − c ≡ b − d, ac ≡ bd (mod n).
3. A congruence `ax ≡ b (mod n)` is solved by trying residues 0 to n−1 (or multiplying by a suitable number).
4. Division is not automatically allowed: 2·3 ≡ 2·6 (mod 6) but 3 ≢ 6 (mod 6).

**Worked example.** (a) Is 53 ≡ 8 (mod 9)? 53 − 8 = 45 = 9 × 5, so yes.
(b) Solve 3x ≡ 4 (mod 7). Try x = 0…6: 3x = 0, 3, 6, 9, 12, 15, 18 → mod 7 = 0, 3, 6, 2, 5, 1, 4. The value 4 occurs at x = 6. So x ≡ 6 (mod 7). Check: 18 − 4 = 14 = 7 × 2. ✓

**Common errors**
- Writing a ≡ b when a − b is not a multiple of n (e.g., claiming 20 ≡ 7 mod 6; 13 is not a multiple of 6).
- Cancelling a common factor without checking it is coprime to n.

> **🧠 Mnemonic — Operations allowed in congruences**
> **ASM — Add, Subtract, Multiply (yes); Divide (careful)**
> A — Add the same number to both sides
> S — Subtract the same number
> M — Multiply both sides
> *Why it sticks:* "ASM" works freely; division is the one that needs a warning.

### 1.3 Allegation and mixture

**Definition.** **Allegation** is a shortcut that finds the ratio in which two ingredients of different prices (or strengths) are mixed to give a mixture of a required **mean** price (or strength).

**Key facts**
1. Let cheaper price = c, dearer price = d, mean price = m (c < m < d).
2. Ratio (quantity of cheaper : quantity of dearer) = (d − m) : (m − c).
3. The same method works for concentrations of acid, milk/water mixtures and salt solutions.
4. Replacement: if a container holds x units of pure liquid and y units are drawn off and replaced by water n times, the pure liquid left = `x(1 − y/x)^n`.

**Worked example.** In what ratio must rice at ₹40/kg be mixed with rice at ₹55/kg so that the mixture is worth ₹46/kg?
Ratio = (55 − 46) : (46 − 40) = 9 : 6 = 3 : 2.
Check: (3 × 40 + 2 × 55)/5 = (120 + 110)/5 = 230/5 = 46. ✓

Replacement: 40 L of milk; 8 L drawn off and replaced by water once. Milk left = 40(1 − 8/40) = 40 × 0.8 = 32 L.

**Common errors**
- Subtracting in the wrong direction (cheaper-with-dearer): the cheaper quantity gets the **dearer's** difference.
- Using the mean of the two prices instead of the required mean price.

> **🧠 Mnemonic — Allegation cross-subtraction**
> **FAR-MINUS-MEAN**
> F — Far price (the dearer) minus mean gives the quantity of the cheaper
> M — Mean minus the cheaper gives the quantity of the dearer
> *Why it sticks:* each ingredient's share is the distance of the *other* one from the mean.

### 1.4 Boats and streams

**Definition.** A boat's **speed in still water** (b) is its speed with no current; the **speed of the stream** (s) is the water's speed. **Downstream** is movement with the current; **upstream** is against it.

**Key facts**
1. Downstream speed `D = b + s`.
2. Upstream speed `U = b − s` (b > s).
3. `b = (D + U)/2` and `s = (D − U)/2`.
4. Time = distance ÷ speed; the same distance covered both ways gives two different times.

**Worked example.** A boat goes 20 km downstream in 2 hours and returns 20 km upstream in 4 hours. Find b and s.
D = 20/2 = 10 km/h; U = 20/4 = 5 km/h. b = (10 + 5)/2 = 7.5 km/h; s = (10 − 5)/2 = 2.5 km/h. Check: 7.5 + 2.5 = 10 ✓; 7.5 − 2.5 = 5 ✓.

Second: b = 12 km/h, s = 3 km/h. D = 15, U = 9. A 45 km trip down takes 3 h; back up takes 5 h; total 8 h.

**Common errors**
- Adding stream speed for the upstream journey.
- Computing average speed for the round trip as (D + U)/2; it is total distance ÷ total time.

> **🧠 Mnemonic — Downstream / upstream signs**
> **DUPM — Down is Plus, Up is Minus**
> D — Downstream
> U — Upstream
> P — Plus the stream (b + s)
> M — Minus the stream (b − s)
> *Why it sticks:* going down the river you get a *plus* from the current.

### 1.5 Pipes and cisterns

**Definition.** An **inlet** pipe fills a tank (cistern); an **outlet** pipe empties it. Problems rely on the **work rate** of each pipe, as fraction of the tank per hour.

**Key facts**
1. A pipe that fills a tank in t hours fills 1/t of it in one hour.
2. Inlet rates are added; outlet rates are subtracted.
3. If A fills in x h and B in y h, together they take `xy/(x + y)` h.
4. Net rate positive → tank fills; negative → empties.

**Worked example.** A fills a tank in 12 h, B in 18 h, and C empties it in 36 h. All three are opened together; when is the tank full?
Net rate = 1/12 + 1/18 − 1/36 = 3/36 + 2/36 − 1/36 = 4/36 = 1/9. Time = 9 hours.

**Common errors**
- Adding the outlet's rate instead of subtracting.
- Averaging the times (12 + 18)/2 instead of adding rates.

> **🧠 Mnemonic — Pipe rates**
> **IN-PLUS, OUT-MINUS**
> IN — Inlet pipes: add their 1/t rates
> OUT — Outlet pipes: subtract their 1/t rates
> *Why it sticks:* water coming in adds to the tank; water going out takes away.

### 1.6 Races and games

**Definition.** In a **race** of fixed length, "A beats B by x metres" means that when A finishes, B is x m short of the finish; "A beats B by t seconds" means B reaches the finish t seconds after A. In a **game** of N points, "A can give B k points" means that when A scores N, B scores N − k.

**Key facts**
1. Speeds are proportional to distances covered in the same time.
2. If A beats B by x m in a race of L m, then when A runs L, B runs L − x; so speed ratio A : B = L : (L − x).
3. A **start** (head start) of x metres lets the slower runner begin x metres ahead.
4. A **dead heat** is a tie (both finish together).

**Worked example.** In a 1 km race, A beats B by 100 m, and B beats C by 100 m. By how much does A beat C?
When A runs 1000 m, B runs 900 m. When B runs 1000 m, C runs 900 m, so when B runs 900 m, C runs 900 × 900/1000 = 810 m. Thus when A finishes, C has run 810 m; A beats C by 1000 − 810 = **190 m** (not 200 m).

Games: A can give B 10 points in a 60-point game, so when A scores 60, B scores 50; ratio A : B = 6 : 5.

**Common errors**
- Adding the margins (100 + 100 = 200 m) instead of multiplying the ratios.
- Taking "beats by 100 m" to mean B ran 100 m total.

> **🧠 Mnemonic — Chain of races**
> **A→B→C = multiply the ratios**
> A — A to B ratio
> B — B to C ratio
> C — multiply them to get A to C
> *Why it sticks:* the middle runner B "cancels", like chain fractions.

### 1.7 Partnership

**Definition.** A **partnership** is a business owned by two or more persons who invest capital and share profit or loss in a ratio determined by capital and time. A **sleeping partner** only invests; an **active (working) partner** also manages.

**Key facts**
1. If time is the same, profit ratio = ratio of capitals.
2. If both capital and time differ, profit ratio = ratio of **capital × time** (capital-months).
3. If capital is the same, profit ratio = ratio of times.
4. A partner's share = (his ratio part ÷ total parts) × total profit; working partners may first receive a salary or commission, and the remaining profit is divided in the ratio.

**Worked example.** A invests ₹50,000 for 12 months; B invests ₹80,000 for 6 months. Profit is ₹90,000. Divide it.
A : B = 50,000 × 12 : 80,000 × 6 = 6,00,000 : 4,80,000 = 5 : 4. Total parts = 9; each part = ₹10,000. A gets ₹50,000; B gets ₹40,000.

**Common errors**
- Ignoring the time of investment.
- Dividing profit equally when capitals differ.

> **🧠 Mnemonic — Profit-sharing ratio**
> **CT — Capital × Time**
> C — Capital invested
> T — Time (months) it stayed in
> *Why it sticks:* "CT" scan — every rupee is weighted by how long it worked.

### 1.8 Numerical inequalities

**Definition.** A **numerical (linear) inequality** compares two expressions using <, >, ≤ or ≥; its **solution set** is all values of the variable that make it true, usually shown on a number line or as an interval.

**Key facts**
1. Adding or subtracting the same number on both sides keeps the sign.
2. Multiplying or dividing by a **positive** number keeps the sign.
3. Multiplying or dividing by a **negative** number **reverses** the sign.
4. `|x − a| < r` means a − r < x < a + r; `|x − a| > r` means x < a − r or x > a + r.
5. Brackets: round ( ) = end excluded (< or >); square [ ] = end included (≤ or ≥).

**Worked example.** (a) 3x − 5 ≤ 7 → 3x ≤ 12 → x ≤ 4, i.e. (−∞, 4].
(b) −2x + 3 < 9 → −2x < 6 → divide by −2 and flip: x > −3, i.e. (−3, ∞).
(c) |x − 2| < 3 → −3 < x − 2 < 3 → −1 < x < 5.

**Common errors**
- Forgetting to reverse the sign when dividing by a negative number.
- Using square brackets for strict inequalities.

> **🧠 Mnemonic — Flip rule**
> **NEG-FLIP — Negative multiplier, Flip the sign**
> N — Negative number multiplies or divides
> F — Flip < to > (and ≤ to ≥)
> *Why it sticks:* a negative sign "flips" the number line too.

---

## Unit II — Algebra (10 marks)

### 2.1 Matrices and types of matrices

**Definition.** A **matrix** is a rectangular array of numbers (elements) arranged in m rows and n columns; its **order** is m × n.

**Key facts — types**
1. **Row matrix**: one row (1 × n). **Column matrix**: one column (m × 1).
2. **Square matrix**: m = n. **Rectangular**: m ≠ n.
3. **Zero (null) matrix** O: all elements 0.
4. **Diagonal matrix**: square, all non-diagonal elements 0.
5. **Scalar matrix**: diagonal with equal diagonal elements.
6. **Identity (unit) matrix** I: scalar with diagonal elements 1; AI = IA = A.
7. **Upper triangular**: all elements below the diagonal are 0; **lower triangular**: all above are 0.
8. A matrix with m rows and n columns has mn elements; element a_ij is in row i, column j.

**Worked example.** Construct a 2 × 2 matrix with a_ij = 2i + j. a11 = 3, a12 = 4, a21 = 5, a22 = 6, so A = [[3, 4], [5, 6]].

**Common errors**
- Writing order as columns × rows (it is rows × columns).
- Calling a diagonal matrix with unequal diagonal entries a "scalar" matrix.

> **🧠 Mnemonic — Types of matrices**
> **R-C-S-Z-D-S-I-T — "Really Clever Students Zip Dull Sums In Time"**
> R — Row
> C — Column
> S — Square
> Z — Zero
> D — Diagonal
> S — Scalar
> I — Identity
> T — Triangular
> *Why it sticks:* the order goes from general shapes to special (diagonal → scalar → identity).

### 2.2 Equality of matrices, transpose, symmetric and skew-symmetric matrices

**Definition.** Two matrices are **equal** if they have the same order and corresponding elements are equal. The **transpose** A′ (or Aᵀ) is obtained by interchanging rows and columns. A square matrix is **symmetric** if A′ = A and **skew-symmetric** if A′ = −A.

**Key facts**
1. If A is m × n, A′ is n × m.
2. (A′)′ = A; (A + B)′ = A′ + B′; (kA)′ = kA′; **(AB)′ = B′A′** (order reverses).
3. In a symmetric matrix a_ij = a_ji; in a skew-symmetric matrix a_ij = −a_ji, so all **diagonal elements are 0**.
4. Any square matrix A = P + Q, where P = (A + A′)/2 is symmetric and Q = (A − A′)/2 is skew-symmetric.

**Worked example.** A = [[1, 2], [3, 4]]. A′ = [[1, 3], [2, 4]].
P = (A + A′)/2 = ½[[2, 5], [5, 8]] = [[1, 2.5], [2.5, 4]] (symmetric).
Q = (A − A′)/2 = ½[[0, −1], [1, 0]] = [[0, −0.5], [0.5, 0]] (skew). P + Q = [[1, 2], [3, 4]] = A ✓.

Equality: if [[x + y, 2], [5, x − y]] = [[7, 2], [5, 1]] then x + y = 7, x − y = 1 → x = 4, y = 3.

**Common errors**
- Writing (AB)′ = A′B′.
- Leaving non-zero diagonal entries in a skew-symmetric matrix.

> **🧠 Mnemonic — Transpose of a product**
> **SHOES-SOCKS — (AB)′ = B′A′**
> S — put on Socks (A) first, Shoes (B) after
> T — to undo, take off Shoes first, then Socks
> *Why it sticks:* the standard "socks and shoes" reversal image.

### 2.3 Algebra of matrices

**Definition.** The **algebra of matrices** comprises addition, subtraction, scalar multiplication and matrix multiplication.

**Key facts**
1. Addition/subtraction needs matrices of the **same order**; done element by element.
2. Addition is commutative and associative; O is the additive identity; −A is the additive inverse.
3. **Multiplication**: AB exists only if (columns of A) = (rows of B); if A is m × n and B is n × p, AB is m × p. Entry (i, j) of AB = (row i of A) · (column j of B).
4. Matrix multiplication is **not commutative** in general (AB ≠ BA), is associative, and distributes over addition: A(B + C) = AB + AC.
5. AB = O does not imply A = O or B = O.

**Worked example.** A = [[1, 2], [3, 4]], B = [[0, 1], [5, 2]].
AB = [[1·0 + 2·5, 1·1 + 2·2], [3·0 + 4·5, 3·1 + 4·2]] = [[10, 5], [20, 11]].
BA = [[0·1 + 1·3, 0·2 + 1·4], [5·1 + 2·3, 5·2 + 2·4]] = [[3, 4], [11, 18]].
So AB ≠ BA. Also A + B = [[1, 3], [8, 6]] and 2A = [[2, 4], [6, 8]].

**Common errors**
- Multiplying element by element.
- Assuming AB = BA, or that (A + B)² = A² + 2AB + B² (true only if AB = BA).

> **🧠 Mnemonic — Order of the product**
> **(m×n)(n×p) = m×p — "Inner match, outer stay"**
> I — the inner numbers (n and n) must match
> O — the outer numbers (m and p) give the order of the answer
> *Why it sticks:* neighbours must agree; the outsiders are what you keep.

### 2.4 Determinants

**Definition.** A **determinant** is a scalar value |A| (or det A) associated with a square matrix A.

**Key facts**
1. For 2 × 2: `|a b; c d| = ad − bc`.
2. For 3 × 3, expand along any row or column: |A| = Σ a_ij C_ij, where C_ij = (−1)^(i+j) M_ij (cofactor) and M_ij is the minor.
3. Sign pattern for cofactors: + − + / − + − / + − +.
4. Properties: |A′| = |A|; swapping two rows changes the sign; two identical rows (or a row of zeros) give 0; multiplying a row by k multiplies the determinant by k; |AB| = |A||B|; |kA| = kⁿ|A| for an n × n matrix.
5. A is **singular** if |A| = 0, **non-singular** if |A| ≠ 0.

**Worked example.** A = [[1, 2, 3], [0, 4, 5], [1, 0, 6]]. Expand along row 1:
|A| = 1(4·6 − 5·0) − 2(0·6 − 5·1) + 3(0·0 − 4·1) = 1(24) − 2(−5) + 3(−4) = 24 + 10 − 12 = **22**.

**Common errors**
- Forgetting the alternating signs in the expansion.
- Writing |kA| = k|A| for a 3 × 3 matrix (it is k³|A|).

> **🧠 Mnemonic — Cofactor sign chessboard**
> **+ − + / − + − / + − +**
> + — corner and centre squares
> − — edge-middle squares
> *Why it sticks:* the signs look like the black and white squares of a chessboard, starting with + at top-left.

### 2.5 Inverse of a matrix

**Definition.** For a square matrix A, the **inverse** A⁻¹ is the matrix such that AA⁻¹ = A⁻¹A = I. It exists only if A is non-singular (|A| ≠ 0).

**Key facts**
1. **Adjoint** adj A = transpose of the matrix of cofactors.
2. `A⁻¹ = (1/|A|) · adj A`.
3. For 2 × 2 A = [[a, b], [c, d]]: A⁻¹ = (1/(ad − bc)) [[d, −b], [−c, a]].
4. (AB)⁻¹ = B⁻¹A⁻¹; (A′)⁻¹ = (A⁻¹)′; A · adj A = |A| I.
5. The inverse, if it exists, is unique.

**Worked example.** A = [[2, 1], [5, 3]]. |A| = 6 − 5 = 1, so A⁻¹ = [[3, −1], [−5, 2]].
Check: A·A⁻¹ = [[2·3 + 1·(−5), 2·(−1) + 1·2], [5·3 + 3·(−5), 5·(−1) + 3·2]] = [[1, 0], [0, 1]] ✓.

**Common errors**
- Not transposing the cofactor matrix to get the adjoint.
- Trying to invert a matrix with |A| = 0.

> **🧠 Mnemonic — Steps to find A⁻¹**
> **D-C-T-D — Determinant, Cofactors, Transpose, Divide**
> D — find the Determinant (stop if 0)
> C — find all Cofactors
> T — Transpose them to get adj A
> D — Divide by |A|
> *Why it sticks:* four verbs in the order you do them.

### 2.6 Solving a system of simultaneous equations using the matrix method (up to 3 variables)

**Definition.** A system of linear equations is written as **AX = B**, where A is the coefficient matrix, X the column of unknowns and B the column of constants.

**Key facts**
1. If |A| ≠ 0, the system is consistent and has a **unique solution** X = A⁻¹B.
2. If |A| = 0 and (adj A)B ≠ O, the system is inconsistent (no solution).
3. If |A| = 0 and (adj A)B = O, the system is consistent with infinitely many solutions (or may be inconsistent; test further).
4. Always verify by substituting back.

**Worked example.** Solve x + y + z = 6, x − y + z = 2, 2x + y − z = 1.
A = [[1, 1, 1], [1, −1, 1], [2, 1, −1]], B = [6, 2, 1]ᵀ.
|A| = 1(1 − 1) − 1(−1 − 2) + 1(1 + 2) = 0 + 3 + 3 = 6.
Cofactors: C11 = 0, C12 = 3, C13 = 3, C21 = 2, C22 = −3, C23 = 1, C31 = 2, C32 = 0, C33 = −2.
adj A (transpose) = [[0, 2, 2], [3, −3, 0], [3, 1, −2]].
X = (1/6) adj A · B = (1/6)[0·6 + 2·2 + 2·1, 3·6 − 3·2 + 0, 3·6 + 1·2 − 2·1] = (1/6)[6, 12, 18] = [1, 2, 3].
So **x = 1, y = 2, z = 3**. Check: 1 + 2 + 3 = 6 ✓; 1 − 2 + 3 = 2 ✓; 2 + 2 − 3 = 1 ✓.

**Common errors**
- Multiplying B·A⁻¹ instead of A⁻¹·B.
- Using the matrix of cofactors without transposing.

> **🧠 Mnemonic — Matrix solution**
> **AX = B → X = A⁻¹B — "Inverse goes in front"**
> A — coefficients
> X — unknowns
> B — constants; premultiply both sides by A⁻¹
> *Why it sticks:* matrices do not commute, so A⁻¹ must stand on the *left* of B.

---

## Unit III — Calculus (15 marks)

### 3.1 Higher-order derivatives

**Definition.** The **second derivative** is the derivative of the first derivative: y″ = d²y/dx² = d/dx(dy/dx). Repeating gives third and higher-order derivatives.

**Key facts**
1. Notation: y′, y″, y‴ or f′(x), f″(x), f‴(x) or dⁿy/dxⁿ.
2. d/dx(xⁿ) = nxⁿ⁻¹; d/dx(eᵃˣ) = a·eᵃˣ; d/dx(log x) = 1/x; so dⁿ/dxⁿ(eᵃˣ) = aⁿeᵃˣ.
3. For a polynomial of degree n, the (n+1)th derivative is 0.
4. f″ measures the rate of change of the slope (concavity).

**Worked example.** y = x⁴ − 3x² + 2x. y′ = 4x³ − 6x + 2; y″ = 12x² − 6; y‴ = 24x. At x = 1: y″ = 6.
For y = e²ˣ: y′ = 2e²ˣ, y″ = 4e²ˣ.

**Common errors**
- Differentiating again from the original function instead of from the first derivative.
- Forgetting the chain-rule factor (e.g., 2 in e²ˣ).

> **🧠 Mnemonic — Power rule**
> **BRING DOWN, REDUCE BY ONE**
> B — bring the power down as a multiplier
> R — reduce the power by one
> *Why it sticks:* two actions, repeated for every higher derivative.

### 3.2 Application of derivatives — marginal cost and marginal revenue

**Definition.** **Marginal cost (MC)** is the rate of change of total cost with respect to output: MC = dC/dx. **Marginal revenue (MR)** is the rate of change of total revenue with respect to quantity sold: MR = dR/dx.

**Key facts**
1. Total cost C(x) = fixed cost + variable cost; average cost AC = C(x)/x.
2. Total revenue R(x) = p(x)·x (price × quantity).
3. Profit P(x) = R(x) − C(x); marginal profit = MR − MC.
4. MC is approximately the cost of producing one extra unit.

**Worked example.** C(x) = 0.005x³ − 0.02x² + 30x + 5000. MC = 0.015x² − 0.04x + 30. At x = 10: MC = 1.5 − 0.4 + 30 = ₹31.1.
R(x) = 3x² + 36x + 5. MR = 6x + 36. At x = 15: MR = 90 + 36 = ₹126.

**Common errors**
- Using total cost in place of its derivative.
- Treating the constant (fixed cost) as part of MC; it differentiates to 0.

> **🧠 Mnemonic — Marginal = Derivative**
> **M = D — Marginal means Differentiate**
> M — Marginal cost / revenue
> D — derivative of total cost / revenue
> *Why it sticks:* "marginal" in economics always means d/dx.

### 3.3 Increasing and decreasing functions

**Definition.** A function f is **increasing** on an interval if f(x₁) < f(x₂) whenever x₁ < x₂, and **decreasing** if f(x₁) > f(x₂) whenever x₁ < x₂.

**Key facts**
1. f′(x) > 0 on an interval → f is increasing there.
2. f′(x) < 0 on an interval → f is decreasing there.
3. f′(x) = 0 at points giving the boundaries between intervals (critical points).

**Worked example.** f(x) = x² − 4x + 3. f′(x) = 2x − 4 = 0 at x = 2. For x > 2, f′ > 0 → increasing on (2, ∞); for x < 2, f′ < 0 → decreasing on (−∞, 2).

**Common errors**
- Treating the sign of f(x) as the sign of f′(x).
- Using closed or open intervals inconsistently (either is acceptable at the critical point, but be consistent).

> **🧠 Mnemonic — Sign of the slope**
> **POSITIVE-UP, NEGATIVE-DOWN**
> P — f′ Positive → rising graph (increasing)
> N — f′ Negative → falling graph (decreasing)
> *Why it sticks:* picture walking along the curve: positive slope is uphill.

### 3.4 Maxima and minima

**Definition.** A function has a **local maximum** at c if f(c) ≥ f(x) for x near c, and a **local minimum** if f(c) ≤ f(x). Together they are **extrema**.

**Key facts**
1. **Critical point**: f′(c) = 0 (or f′ does not exist).
2. **First derivative test**: f′ changes + to − at c → maximum; − to + → minimum.
3. **Second derivative test**: f′(c) = 0 and f″(c) < 0 → local maximum; f″(c) > 0 → local minimum; f″(c) = 0 → test inconclusive.
4. For profit maximisation: set MR = MC (P′ = 0) and check P″ < 0.

**Worked example.** Profit P(x) = −2x² + 40x − 100. P′ = −4x + 40 = 0 → x = 10. P″ = −4 < 0 → maximum. P(10) = −200 + 400 − 100 = ₹100 (maximum profit).
Also f(x) = x³ − 3x: f′ = 3x² − 3 = 0 → x = ±1; f″ = 6x. At x = 1: f″ = 6 > 0 → minimum, f(1) = −2. At x = −1: f″ = −6 < 0 → maximum, f(−1) = 2.

**Common errors**
- Stopping at f′ = 0 without testing whether it is a maximum or minimum.
- Reporting x instead of the maximum *value* f(x) when the question asks for the value.

> **🧠 Mnemonic — Second derivative test**
> **FROWN = MAX, SMILE = MIN**
> F — f″ < 0 : curve is a Frown ∩ → Maximum
> S — f″ > 0 : curve is a Smile ∪ → Minimum
> *Why it sticks:* the face drawn by the curve gives the answer.

### 3.5 Integration

**Definition.** **Integration** is the inverse of differentiation: ∫f(x)dx = F(x) + C where F′(x) = f(x).

**Key facts**
1. ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ −1); ∫1/x dx = log|x| + C; ∫eˣ dx = eˣ + C; ∫eᵃˣ dx = eᵃˣ/a + C.
2. **Substitution**: put u = g(x); e.g., ∫x/(x² + 1) dx = ½ log(x² + 1) + C.
3. **By parts**: ∫u·v dx = u∫v dx − ∫(u′∫v dx)dx. Choose u by ILATE.
4. **Partial fractions** for rational functions with factorisable denominators.
5. ∫[f(x) ± g(x)]dx = ∫f ± ∫g; ∫kf dx = k∫f dx.

**Worked example.** (a) ∫(3x² + 2x + 1)dx = x³ + x² + x + C.
(b) ∫x eˣ dx: u = x, v = eˣ → xeˣ − ∫eˣ dx = (x − 1)eˣ + C.
(c) ∫dx/((x−1)(x−2)): 1/((x−1)(x−2)) = 1/(x−2) − 1/(x−1), so the integral = log|x−2| − log|x−1| + C = log|(x−2)/(x−1)| + C.

**Common errors**
- Omitting the constant C in an indefinite integral.
- Using the power rule for n = −1.

> **🧠 Mnemonic — Choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the standard order of priority — pick as u whichever letter comes first.

### 3.6 Indefinite integrals as a family of curves

**Definition.** The indefinite integral ∫f(x)dx = F(x) + C represents a **family of curves**, one for each value of the arbitrary constant C; all curves are parallel (vertical translates) and have the same slope f(x) at each x.

**Key facts**
1. The differential equation dy/dx = f(x) has the general solution y = F(x) + C.
2. A **particular curve** is picked by a condition such as passing through a given point.
3. Economic use: if marginal cost MC is known, C(x) = ∫MC dx + K, with K fixed by the fixed cost C(0).

**Worked example.** Find the curve with dy/dx = 2x passing through (1, 3). y = x² + C. Put x = 1, y = 3: 3 = 1 + C → C = 2. Curve: **y = x² + 2**.
Cost: MC = 6x + 4 and fixed cost ₹20 → C(x) = 3x² + 4x + 20.

**Common errors**
- Not using the given point to determine C.
- Treating C as a variable.

> **🧠 Mnemonic — General vs particular**
> **GC-PP — General has C, Particular has Point**
> G — General solution keeps C
> P — Particular solution uses a Point to fix C
> *Why it sticks:* a point "pins" the curve from the family.

### 3.7 Definite integrals as area under the curve

**Definition.** The **definite integral** ∫ₐᵇ f(x)dx = F(b) − F(a) is the signed area under y = f(x) between x = a and x = b (above the x-axis positive).

**Key facts**
1. Fundamental theorem: ∫ₐᵇ f dx = F(b) − F(a) (no constant needed).
2. ∫ₐᵇ f dx = −∫ᵦᵃ f dx; ∫ₐᵇ f dx = ∫ₐᶜ f dx + ∫꜀ᵇ f dx.
3. Area between two curves y = f(x) (upper) and y = g(x) (lower): ∫ₐᵇ [f(x) − g(x)]dx.
4. Area is always taken positive; if the curve lies below the x-axis, use the absolute value.

**Worked example.** Area under y = x² from 0 to 3: [x³/3]₀³ = 9 − 0 = **9 sq. units**.
Area enclosed by y = 4 − x² and the x-axis: limits −2 to 2: [4x − x³/3] from −2 to 2 = (8 − 8/3) − (−8 + 8/3) = 32/3 sq. units.

**Common errors**
- Evaluating F(a) − F(b) instead of F(b) − F(a).
- Cancelling positive and negative areas on either side of the x-axis.

> **🧠 Mnemonic — Order of limits**
> **UPPER MINUS LOWER**
> U — put the Upper limit in first
> L — subtract the Lower limit's value
> *Why it sticks:* "top minus bottom" is the same for the limits and for the two curves.

### 3.8 Application of integration — consumer surplus and producer surplus

**Definition.** **Consumer surplus (CS)** is the gain to buyers who would have paid more than the equilibrium price p₀. **Producer surplus (PS)** is the gain to sellers who would have sold for less than p₀. Equilibrium is at (x₀, p₀) where demand = supply.

**Key facts**
1. `CS = ∫₀^x₀ D(x)dx − x₀p₀` (demand curve D(x) is the price buyers will pay).
2. `PS = x₀p₀ − ∫₀^x₀ S(x)dx` (supply curve S(x) is the price sellers will accept).
3. CS is the area between the demand curve and the price line; PS is the area between the price line and the supply curve.

**Worked example.** Demand p = 35 − 2x − x², supply p = 2x² + 2.
Equilibrium: 35 − 2x − x² = 2x² + 2 → 3x² + 2x − 33 = 0 → (x − 3)(3x + 11) = 0 → x₀ = 3, p₀ = 2(9) + 2 = 20.
CS = ∫₀³ (35 − 2x − x²)dx − 3(20) = [35x − x² − x³/3]₀³ − 60 = (105 − 9 − 9) − 60 = 87 − 60 = **₹27**.
PS = 60 − ∫₀³ (2x² + 2)dx = 60 − [2x³/3 + 2x]₀³ = 60 − (18 + 6) = **₹36**.

**Common errors**
- Forgetting to subtract the rectangle x₀p₀.
- Using the wrong curve for CS (demand) and PS (supply).

> **🧠 Mnemonic — CS and PS formulas**
> **CS: curve − rectangle; PS: rectangle − curve**
> C — Consumer: area under Demand minus x₀p₀
> P — Producer: x₀p₀ minus area under Supply
> *Why it sticks:* the consumer "saves" money below the demand curve; the producer "earns extra" above supply.

### 3.9 Differential equations — order and degree

**Definition.** A **differential equation** involves an unknown function and its derivatives. Its **order** is the order of the highest-order derivative present; its **degree** is the power of that highest-order derivative once the equation is a polynomial in derivatives.

**Key facts**
1. Order and degree are positive integers; degree is defined only if the equation is polynomial in the derivatives.
2. dy/dx = x + y: order 1, degree 1.
3. (d²y/dx²)³ + (dy/dx)² = x: order 2, degree 3.
4. The general solution has as many arbitrary constants as the order.

**Worked example.** For y″ + (y′)³ + y = 0: highest derivative is y″ (order 2) with power 1 (degree 1). For (y‴)² + y″ = 0: order 3, degree 2.

**Common errors**
- Taking the degree as the highest power seen anywhere (e.g., (y′)³ when y″ is present).
- Reading the order from the power rather than the derivative number.

> **🧠 Mnemonic — Order and degree**
> **ORDER = the Number of dashes; DEGREE = the Dress (power) of that derivative**
> O — Order: the highest derivative present (y‴ → 3)
> D — Degree: the power on that same highest derivative
> *Why it sticks:* first find the highest derivative, then look at what it is "wearing".

### 3.10 Formulating and solving differential equations

**Definition.** To **formulate** a differential equation from a family of curves, differentiate as many times as the number of arbitrary constants and eliminate the constants. To **solve** is to find y as a function of x.

**Key facts**
1. **Variable separable**: dy/dx = f(x)g(y) → ∫dy/g(y) = ∫f(x)dx + C.
2. **Homogeneous**: dy/dx = F(y/x); substitute y = vx and separate.
3. **Linear first order**: dy/dx + Py = Q; integrating factor IF = e^(∫P dx); solution y·IF = ∫Q·IF dx + C.
4. Initial conditions fix the constant.

**Worked example.** (a) Formulate: y = Ax. Then y′ = A, so y = xy′, i.e., x dy/dx − y = 0.
(b) Solve dy/dx = y/x: dy/y = dx/x → log y = log x + log C → **y = Cx**.
(c) Solve dy/dx + y = e⁻ˣ: P = 1, IF = eˣ. d(y·eˣ)/dx = 1 → y·eˣ = x + C → **y = (x + C)e⁻ˣ**.

**Common errors**
- Not separating the variables completely before integrating.
- Dropping the constant of integration.

> **🧠 Mnemonic — Methods of solving first-order equations**
> **SHL — Separable, Homogeneous, Linear**
> S — Separate the variables
> H — Homogeneous: put y = vx
> L — Linear: integrating factor
> *Why it sticks:* try them in this order: easiest to hardest.

### 3.11 Application in growth and decay models

**Definition.** **Growth** and **decay** models describe a quantity whose rate of change is proportional to its current size: dN/dt = kN.

**Key facts**
1. Solution: N = N₀eᵏᵗ, with N₀ the initial value.
2. k > 0: growth (population, compound interest); k < 0: decay (radioactivity, depreciation).
3. Doubling time T = (ln 2)/k; half-life T½ = (ln 2)/|k|.
4. Two data points determine k.

**Worked example.** A population of 1000 doubles in 5 years. N = 1000eᵏᵗ; 2000 = 1000e⁵ᵏ → e⁵ᵏ = 2 → k = (ln 2)/5. After 15 years: N = 1000·e^(3 ln 2) = 1000 × 2³ = **8000**.
Decay: a substance has half-life 10 years; from 80 g, after 30 years the amount is 80 × (½)³ = 10 g.

**Common errors**
- Using k > 0 for decay problems.
- Mixing time units for k and t.

> **🧠 Mnemonic — Growth/decay equation**
> **N = N₀ e^(kt) — "Rate ∝ Size"**
> N — amount at time t
> N₀ — initial amount
> k — rate constant: + for growth, − for decay
> *Why it sticks:* the bigger the pile, the faster it grows (or shrinks).

---

## Unit IV — Probability Distributions (15 marks)

### 4.1 Probability distribution of a discrete random variable

**Definition.** A **random variable** X is a real-valued function defined on the sample space of an experiment. It is **discrete** if it takes countably many values x₁, x₂, …; its **probability distribution** lists each value with its probability P(X = xᵢ) = pᵢ.

**Key facts**
1. 0 ≤ pᵢ ≤ 1 for each i.
2. Σpᵢ = 1.
3. The distribution is shown as a table (X, P(X)).
4. The cumulative probability is P(X ≤ x) = Σ of pᵢ for xᵢ ≤ x.

**Worked example.** Two fair coins are tossed; X = number of heads. Sample space {HH, HT, TH, TT}.
P(X = 0) = 1/4, P(X = 1) = 2/4 = 1/2, P(X = 2) = 1/4. Sum = 1 ✓.
Finding an unknown: if P(X) = k, 2k, 3k, 4k for X = 1, 2, 3, 4 then 10k = 1 → k = 0.1.

**Common errors**
- Probabilities that do not sum to 1.
- Missing the two ways (HT, TH) to get one head.

> **🧠 Mnemonic — Valid distribution**
> **Zero-to-One, Sum-to-One**
> Z — every probability lies from 0 to 1
> S — all probabilities add up to 1
> *Why it sticks:* two checks to run before using any distribution table.

### 4.2 Mathematical expectation

**Definition.** The **expected value (mean)** of a discrete random variable X is E(X) = μ = Σ xᵢpᵢ.

**Key facts**
1. E(X) is the long-run average value of X.
2. E(aX + b) = aE(X) + b; E(X + Y) = E(X) + E(Y).
3. E(X²) = Σ xᵢ²pᵢ (needed for variance).
4. In decision problems, choose the option with the larger expected payoff.

**Worked example.** For the coin distribution above: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1.
A game pays ₹30 with probability 0.2 and ₹−5 (loss) with probability 0.8: E = 30(0.2) + (−5)(0.8) = 6 − 4 = ₹2 per play.

**Common errors**
- Dividing Σxᵢpᵢ by the number of values (probabilities already act as weights).
- Ignoring negative payoffs.

> **🧠 Mnemonic — Expectation**
> **E = Σ x·p — "Value times Probability, then Pile up"**
> V — each Value
> P — multiplied by its Probability
> P — then add (Pile up) all the products
> *Why it sticks:* a weighted average where the weights are probabilities.

### 4.3 Variance

**Definition.** The **variance** of X is Var(X) = σ² = E[(X − μ)²] = Σ(xᵢ − μ)²pᵢ; the **standard deviation** is σ = √Var(X).

**Key facts**
1. Computational form: **Var(X) = E(X²) − [E(X)]²**.
2. Var(aX + b) = a²Var(X) (adding b changes nothing).
3. Variance is never negative.
4. For independent X, Y: Var(X + Y) = Var(X) + Var(Y).

**Worked example.** Coin distribution: E(X²) = 0(1/4) + 1(1/2) + 4(1/4) = 1.5; E(X) = 1; Var = 1.5 − 1 = **0.5**; σ = √0.5 ≈ 0.707.

**Common errors**
- Forgetting to subtract the square of the mean.
- Writing Var(aX) = aVar(X).

> **🧠 Mnemonic — Variance shortcut**
> **"Mean of Squares minus Square of Mean"**
> M — Mean of the squares, E(X²)
> S — minus the Square of the mean, [E(X)]²
> *Why it sticks:* the phrase itself is the formula, in order.

### 4.4 Binomial distribution

**Definition.** If a trial with two outcomes (success, failure) is repeated n times independently with constant success probability p, the number of successes X follows the **binomial distribution** B(n, p): `P(X = r) = ⁿC_r pʳ qⁿ⁻ʳ`, r = 0, 1, …, n, where q = 1 − p.

**Key facts**
1. Mean = np; variance = npq; SD = √(npq).
2. Σ P(X = r) = (q + p)ⁿ = 1.
3. Mean > variance for a binomial distribution (since q < 1).
4. "At least one" success: P(X ≥ 1) = 1 − qⁿ.

**Worked example.** n = 4, p = 1/3. P(X = 2) = ⁴C₂ (1/3)²(2/3)² = 6 × (1/9) × (4/9) = 24/81 = **8/27** ≈ 0.296. Mean = 4/3; variance = 4 × (1/3)(2/3) = 8/9.
Three coin tosses: P(at least one head) = 1 − (1/2)³ = 7/8.

**Common errors**
- Omitting ⁿC_r.
- Using the distribution when trials are not independent or p changes.

> **🧠 Mnemonic — Binomial conditions**
> **BINS**
> B — Binary outcomes (success/failure)
> I — Independent trials
> N — fixed Number of trials
> S — Same probability p each time
> *Why it sticks:* a "bin" with only two kinds of balls.

### 4.5 Poisson distribution

**Definition.** The **Poisson distribution** models the number of occurrences X of a rare event in a fixed interval of time or space: `P(X = r) = e⁻λ λʳ / r!`, r = 0, 1, 2, …, where λ > 0 is the average number of occurrences.

**Key facts**
1. Mean = variance = λ.
2. It is the limit of the binomial when n is large, p is small and λ = np is moderate.
3. Typical uses: accidents per day, defects per metre, calls per minute.
4. e⁻¹ ≈ 0.3679, e⁻² ≈ 0.1353 (values are normally given in the question).

**Worked example.** Calls arrive at a rate λ = 2 per minute. P(X = 0) = e⁻² ≈ 0.1353. P(X = 2) = e⁻² × 2²/2! = 2e⁻² ≈ 0.2707.
Binomial approximation: n = 200, p = 0.01 → λ = np = 2.

**Common errors**
- Using different units for λ and the interval (λ must be for the same interval).
- Forgetting 0! = 1.

> **🧠 Mnemonic — Poisson essentials**
> **MV-λ — Mean equals Variance equals Lambda**
> M — Mean = λ
> V — Variance = λ
> λ — the only parameter
> *Why it sticks:* one number controls everything.

### 4.6 Normal distribution and the standard normal variate

**Definition.** A continuous random variable X follows the **normal distribution** N(μ, σ²) if its density is bell-shaped and symmetric about μ. The **standard normal variate** is Z = (X − μ)/σ, which follows N(0, 1).

**Key facts**
1. The curve is symmetric about the mean; mean = median = mode = μ; total area = 1.
2. **Empirical rule**: about 68% of values lie within μ ± σ, 95% within μ ± 2σ and 99.7% within μ ± 3σ.
3. P(Z < −a) = 1 − P(Z < a) by symmetry; areas are read from the standard-normal table Φ(z) = P(Z ≤ z).
4. Useful table values: Φ(1) = 0.8413, Φ(1.5) = 0.9332, Φ(2) = 0.9772.
5. The binomial can be approximated by the normal when n is large.

**Worked example.** Marks X ~ N(50, 10²).
P(X > 65): z = (65 − 50)/10 = 1.5; P(Z > 1.5) = 1 − 0.9332 = **0.0668**.
P(40 < X < 60): z from −1 to 1; = Φ(1) − Φ(−1) = 2(0.8413) − 1 = **0.6826** (≈ 68%).

**Common errors**
- Forgetting to convert to Z before using the table.
- Reading P(Z > z) from a table that gives P(Z < z).

> **🧠 Mnemonic — Empirical rule**
> **68-95-99.7**
> 68 — within 1 standard deviation
> 95 — within 2 standard deviations
> 99.7 — within 3 standard deviations
> *Why it sticks:* the standard rule — three numbers, ascending with σ.

---

## Unit V — Inferential Statistics (5 marks)

### 5.1 Population and sample

**Definition.** A **population** is the entire group of items under study; a **sample** is a subset drawn from it to draw conclusions about the population.

**Key facts**
1. A census studies the whole population; sampling studies part of it (cheaper, faster).
2. In **random sampling** every unit has an equal chance of selection; with replacement (SRSWR) or without (SRSWOR).
3. Population size is N; sample size is n. A finite population of N items gives Nⁿ possible ordered samples with replacement.
4. A biased sample misrepresents the population.

**Worked example.** From a population of 5 students, the number of different samples of size 2 chosen without replacement (order ignored) is ⁵C₂ = 10; with replacement and order counted it is 5² = 25.

**Common errors**
- Confusing a sample with the population.
- Assuming a convenience sample is random.

> **🧠 Mnemonic — Sampling symbols**
> **N-big, n-small**
> N — capital N: population size
> n — small n: sample size
> *Why it sticks:* the population is the "big" group, so capital letter.

### 5.2 Parameter, statistic and statistical inference

**Definition.** A **parameter** is a numerical measure of a population (e.g., population mean μ, SD σ). A **statistic** is a numerical measure of a sample (e.g., sample mean x̄, SD s). **Statistical inference** uses sample statistics to draw conclusions about unknown parameters.

**Key facts**
1. Parameters are fixed (usually unknown); statistics vary from sample to sample.
2. The probability distribution of a statistic is its **sampling distribution**; the SD of x̄ is the **standard error** σ/√n.
3. Two branches: estimation (point and interval) and testing of hypotheses.
4. **Null hypothesis H₀** (no difference) vs **alternative hypothesis H₁**; a test uses a **level of significance** α (commonly 5%).

**Worked example.** A sample of 25 bulbs has mean life 980 h. 980 h is a statistic (x̄); the mean life μ of all bulbs made by the company is the parameter. With σ = 50 h, standard error = 50/√25 = 10 h.

**Common errors**
- Calling a sample mean a parameter.
- Saying "accept H₀" — correct wording is "fail to reject H₀".

> **🧠 Mnemonic — Parameter vs statistic**
> **P-P, S-S**
> P — Parameter → Population
> S — Statistic → Sample
> *Why it sticks:* matching initial letters.

### 5.3 t-test (one sample)

**Definition.** The **one-sample t-test** tests whether a population mean equals a specified value μ₀ when the population SD is unknown and the sample is small.

**Key facts**
1. H₀: μ = μ₀. H₁: μ ≠ μ₀ (two-tailed), μ > μ₀ or μ < μ₀ (one-tailed).
2. Test statistic: `t = (x̄ − μ₀) / (s/√n)`, with s² = Σ(x − x̄)²/(n − 1).
3. Degrees of freedom = n − 1.
4. Reject H₀ if |t| exceeds the critical table value at the chosen level α.
5. Assumes the population is approximately normal.

**Worked example.** A sample of n = 9 has x̄ = 52 and s = 6. Test H₀: μ = 50 at 5% (two-tailed).
t = (52 − 50)/(6/√9) = 2/2 = 1.0. df = 8; table value t₀.₀₂₅,₈ = 2.306. Since 1.0 < 2.306, H₀ is not rejected: no significant difference.

**Common errors**
- Using n instead of n − 1 in s or in the degrees of freedom.
- Comparing t with the wrong tail's critical value.

> **🧠 Mnemonic — Steps of a hypothesis test**
> **H-T-D-C**
> H — state the Hypotheses H₀ and H₁
> T — compute the Test statistic
> D — find the Degrees of freedom and table value
> C — Conclude (reject or do not reject H₀)
> *Why it sticks:* four verbs in the order of a worked solution.

### 5.4 t-test (two independent samples)

**Definition.** The **two-sample t-test** tests whether the means of two independent populations are equal, assuming equal (unknown) variances.

**Key facts**
1. H₀: μ₁ = μ₂.
2. Pooled variance `sp² = [(n₁ − 1)s₁² + (n₂ − 1)s₂²] / (n₁ + n₂ − 2)`.
3. `t = (x̄₁ − x̄₂) / [sp √(1/n₁ + 1/n₂)]`, degrees of freedom = n₁ + n₂ − 2.
4. Compare |t| with the table value.

**Worked example.** n₁ = 10, x̄₁ = 24, s₁ = 4; n₂ = 8, x̄₂ = 20, s₂ = 3.
sp² = (9 × 16 + 7 × 9)/16 = 207/16 = 12.9375; sp = 3.597.
SE = 3.597 × √(1/10 + 1/8) = 3.597 × 0.4743 = 1.706. t = 4/1.706 ≈ **2.34**. df = 16; table value t₀.₀₂₅,₁₆ = 2.120. Since 2.34 > 2.120, reject H₀ at 5%: the means differ significantly.

**Common errors**
- Using df = n₁ + n₂ − 1 or the sum of the individual df wrongly.
- Using the paired t-test method for independent samples.

> **🧠 Mnemonic — Two-sample degrees of freedom**
> **n₁ + n₂ − 2**
> n₁ — size of first sample
> n₂ — size of second sample
> −2 — one lost for each estimated mean
> *Why it sticks:* one-sample loses 1, two-sample loses 2.

---

## Unit VI — Index Numbers and Time-based Data (6 marks)

### 6.1 Time series and its components

**Definition.** A **time series** is a set of observations of a variable recorded at successive, equally spaced points of time (yearly, quarterly, monthly).

**Key facts — components**
1. **Secular trend (T)**: long-term upward or downward movement.
2. **Seasonal variation (S)**: regular within-year pattern (e.g., ice-cream sales in summer).
3. **Cyclical variation (C)**: recurring swings lasting more than a year (business cycles).
4. **Irregular variation (I)**: random, unpredictable events (floods, strikes).
5. Additive model: Y = T + S + C + I; multiplicative model: Y = T × S × C × I.

**Worked example.** Umbrella sales peaking every monsoon: seasonal. A steady rise in mobile subscriptions over 10 years: secular trend. A sudden fall due to a flood: irregular.

**Common errors**
- Calling a seasonal pattern a cyclical one (seasonal is within a year, cyclical is longer).
- Forgetting that the data must be at equal time intervals.

> **🧠 Mnemonic — Components of a time series**
> **TSCI — "Teachers Seldom Cancel Inspections"**
> T — Trend (secular): long-term movement
> S — Seasonal: regular within a year
> C — Cyclical: swings longer than a year
> I — Irregular: random shocks
> *Why it sticks:* the order runs from the steadiest component to the most random.

### 6.2 Secular trend

**Definition.** **Secular trend** is the smooth, long-run tendency of a time series to increase, decrease or stay constant, after ignoring short-run fluctuations.

**Key facts**
1. It shows direction over many years.
2. It may be linear (straight line) or non-linear.
3. Measuring it allows forecasting and removal of trend to study other components.
4. Population, literacy rate and GDP usually show an upward secular trend.

**Worked example.** Sales (in thousand units) for 5 years: 10, 12, 13, 15, 20 — the series is generally rising, so the trend is upward; the next sections quantify it.

**Common errors**
- Treating one year's dip as a change in trend.
- Using a short series for a "long-term" trend.

### 6.3 Measuring trend — moving average method

**Definition.** The **moving average** method smooths a series by replacing each value with the average of a fixed number of consecutive values (the period).

**Key facts**
1. For an odd period (e.g. 3), place each average against the middle year.
2. For an even period (e.g. 4), average twice (centring) so the value falls on a year.
3. The period should match the cycle length if there is a cycle.
4. End values are lost (period − 1 values in total); no equation is produced, so forecasting is limited.

**Worked example.** Data 4, 6, 5, 7, 9; 3-year moving averages: (4 + 6 + 5)/3 = 5; (6 + 5 + 7)/3 = 6; (5 + 7 + 9)/3 = 7. The trend values 5, 6, 7 are placed against years 2, 3, 4.

**Common errors**
- Placing the average against the first year.
- Not centring in an even-period average.

> **🧠 Mnemonic — Moving average**
> **DROP-ONE, ADD-ONE**
> D — drop the oldest value
> A — add the newest value, and recompute the mean
> *Why it sticks:* the "window" slides one step.

### 6.4 Measuring trend — least squares method

**Definition.** The **method of least squares** fits a straight-line trend Y = a + bX such that the sum of squared deviations of observed values from the line is minimum.

**Key facts**
1. Normal equations: ΣY = na + bΣX; ΣXY = aΣX + bΣX².
2. If X is measured from the middle year so that ΣX = 0: a = ΣY/n and b = ΣXY/ΣX².
3. b is the average annual change (slope).
4. Forecasts are made by substituting the future X.

**Worked example.** Years coded X = −2, −1, 0, 1, 2; Y = 10, 12, 13, 15, 20.
ΣY = 70, so a = 70/5 = 14. ΣXY = (−2)(10) + (−1)(12) + 0 + 15 + 40 = −20 − 12 + 15 + 40 = 23; ΣX² = 4 + 1 + 0 + 1 + 4 = 10; b = 2.3.
Trend line: **Y = 14 + 2.3X**. Forecast for X = 3 (next year after the last): 14 + 6.9 = **20.9**.

**Common errors**
- Not shifting origin to the middle year (makes arithmetic heavier).
- For an even number of years, using X in steps of ½ incorrectly (use −3, −1, 1, 3, … with unit "half-year").

> **🧠 Mnemonic — Least squares with ΣX = 0**
> **a = mean, b = XY over X²**
> a — a is the mean of Y (ΣY/n)
> b — b is ΣXY divided by ΣX²
> *Why it sticks:* symmetrical coding kills the cross-terms.

### 6.5 Index numbers — construction and uses

**Definition.** An **index number** is a statistical measure that shows the average relative change in a variable (prices, quantities, values) over time or between places compared with a **base** period, usually expressed as a percentage with the base = 100.

**Key facts**
1. Price relative = (p₁/p₀) × 100.
2. Steps: choose purpose, base year, items, collect prices/quantities, choose weights and formula.
3. Uses: measure inflation, adjust wages (DA), policy making, deflating national income.
4. Limitations: sampling errors, base-year choice, items change over time.
5. Shifting base: new index = (old index ÷ index of new base year) × 100.

**Worked example.** Price of wheat rises from ₹20/kg (base) to ₹26/kg: index = 26/20 × 100 = 130, i.e., a 30% increase.

**Common errors**
- Comparing indices with different base years directly.
- Calling an index of 130 "130% increase" (it is a 30% increase).

> **🧠 Mnemonic — Steps in building an index**
> **P-B-I-C-W-F**
> P — Purpose
> B — Base year
> I — Items
> C — Collect data
> W — Weights
> F — Formula
> *Why it sticks:* read as "Please Build Indices, Check Weights, Formula".

### 6.6 Types of index numbers — simple aggregative, weighted aggregative, Laspeyre's, Paasche's

**Definition.** A **simple aggregative index** divides the sum of current prices by the sum of base prices. A **weighted aggregative index** weights each price by a quantity. **Laspeyre's** uses base-year quantities; **Paasche's** uses current-year quantities.

**Key facts**
1. Simple aggregative: `P₀₁ = (Σp₁ / Σp₀) × 100`.
2. Laspeyre's: `P₀₁(L) = (Σp₁q₀ / Σp₀q₀) × 100`.
3. Paasche's: `P₀₁(P) = (Σp₁q₁ / Σp₀q₁) × 100`.
4. Fisher's ideal index = √(L × P) (geometric mean of the two); Marshall-Edgeworth uses (q₀ + q₁).
5. Laspeyre's tends to overstate, Paasche's to understate, price rise.

**Worked example.** Item A: p₀ = 10, q₀ = 5, p₁ = 12, q₁ = 6. Item B: p₀ = 20, q₀ = 2, p₁ = 25, q₁ = 3.
Simple: Σp₁ = 37, Σp₀ = 30 → 37/30 × 100 = 123.33.
Laspeyre's: Σp₁q₀ = 60 + 50 = 110; Σp₀q₀ = 50 + 40 = 90 → 110/90 × 100 = **122.22**.
Paasche's: Σp₁q₁ = 72 + 75 = 147; Σp₀q₁ = 60 + 60 = 120 → 147/120 × 100 = **122.5**.
Fisher = √(122.22 × 122.5) ≈ 122.36.

**Common errors**
- Mixing up the quantity year in Laspeyre's and Paasche's.
- Using the simple aggregative index when items have different units (e.g., kg vs litres).

> **🧠 Mnemonic — Which quantities?**
> **Laspeyre = Last (Base) quantities; Paasche = Present quantities**
> L — Laspeyre's: q₀, Base year ("L" = old, Left behind)
> P — Paasche's: q₁, Present / current year
> *Why it sticks:* initial letters L-for-base (q₀ appears in both numerator and denominator) and P-for-present.

### 6.7 Consumer Price Index (CPI)

**Definition.** The **Consumer Price Index** (cost-of-living index) measures the average change over time in the prices of a fixed basket of goods and services consumed by a specified group of households.

**Key facts**
1. Weighted average of price relatives: `CPI = ΣWI / ΣW`, where I = (p₁/p₀) × 100 and W = weight (proportion of expenditure).
2. Aggregate expenditure method equals Laspeyre's: Σp₁q₀/Σp₀q₀ × 100.
3. India publishes CPI for several groups (e.g., industrial workers, rural and urban) — group names to be taken from the textbook.
4. Uses: dearness allowance, deflating income, measuring inflation, purchasing power of the rupee = 100 ÷ CPI × 100 paise.

**Worked example.** Weights and group indices: Food 45 (I = 120), Housing 20 (110), Clothing 10 (130), Fuel 10 (140), Others 15 (100).
ΣWI = 45 × 120 + 20 × 110 + 10 × 130 + 10 × 140 + 15 × 100 = 5400 + 2200 + 1300 + 1400 + 1500 = 11,800; ΣW = 100.
CPI = 11,800/100 = **118**.

**Common errors**
- Not dividing by ΣW.
- Using expenditure shares that don't sum to 100 without dividing by their actual total.

> **🧠 Mnemonic — CPI formula**
> **CPI = ΣWI ÷ ΣW — "Weighted Index over Weights"**
> W — Weight (expenditure share)
> I — Index (price relative)
> W — divide by total Weights
> *Why it sticks:* a weighted mean.

### 6.8 Inflation and index numbers

**Definition.** **Inflation** is a sustained rise in the general price level; the **inflation rate** is the percentage change in a price index over a period.

**Key facts**
1. `Inflation rate = [(CPI₁ − CPI₀)/CPI₀] × 100`.
2. **Real wage** = (nominal wage ÷ CPI) × 100.
3. Purchasing power of money = 100/CPI (taking base = 100).
4. Index numbers are used to **deflate** nominal values (GDP, income) into real values.

**Worked example.** CPI rises from 110 to 118: inflation = (118 − 110)/110 × 100 = 800/110 ≈ **7.27%**.
A monthly wage of ₹23,600 when CPI = 118: real wage = 23,600/118 × 100 = ₹20,000.

**Common errors**
- Dividing by the new CPI instead of the old when computing the rate.
- Reading a percent-point change in CPI as the inflation rate.

> **🧠 Mnemonic — Inflation rate**
> **NEW − OLD OVER OLD**
> N — New index
> O — minus Old index, divided by the Old index
> *Why it sticks:* the base of any percentage change is always the starting value.

---

## Unit VII — Financial Mathematics (10 marks)

### 7.1 Perpetuity

**Definition.** A **perpetuity** is a series of equal payments (C) made at regular intervals forever. Its **present value** is the lump sum that would produce those payments.

**Key facts**
1. `PV = C / i` for an ordinary perpetuity (payments at the end of each period), where i is the interest rate per period.
2. For a perpetuity-due (payments at the start): PV = C + C/i.
3. Growing perpetuity: PV = C/(i − g), i > g (extension; verify with textbook if needed).
4. The perpetuity's value falls as the rate rises.

**Worked example.** A trust pays ₹5,000 a year forever at 8% p.a. PV = 5000/0.08 = **₹62,500**.
Perpetuity-due: 5000 + 62,500 = ₹67,500.

**Common errors**
- Entering i as a percentage (8) rather than as decimal (0.08).
- Using the formula when the payment ends after n periods (use annuity formula instead).

> **🧠 Mnemonic — Perpetuity value**
> **PV = C over i — "Cash over interest"**
> C — Cash flow per period
> i — interest rate per period
> *Why it sticks:* how much capital gives that cash at that rate.

### 7.2 Sinking fund

**Definition.** A **sinking fund** is a fund built up by equal periodic deposits (R) earning compound interest, so that a required sum S is available at a future date (to repay a debt or replace an asset).

**Key facts**
1. Future value of the deposits: `S = R[(1 + i)ⁿ − 1] / i` (ordinary annuity).
2. Hence `R = S·i / [(1 + i)ⁿ − 1]`.
3. i = rate per period; n = number of deposits.
4. Total interest earned = S − nR.

**Worked example.** To collect ₹1,00,000 in 3 years at 10% p.a. (yearly deposits): (1.1)³ = 1.331; factor = (1.331 − 1)/0.1 = 3.31. R = 1,00,000/3.31 ≈ **₹30,211.48**.

**Common errors**
- Using simple interest.
- Mixing a yearly rate with monthly deposits (convert i and n to the same period).

> **🧠 Mnemonic — Sinking fund**
> **SRF — Sum = Regular deposit × Factor**
> S — Sum needed
> R — Regular deposit
> F — Factor [(1 + i)ⁿ − 1]/i
> *Why it sticks:* the sum is the deposit times the growth factor.

### 7.3 Valuation of bonds

**Definition.** A **bond** is a debt security with face (par) value F, paying coupon interest C each period and redeeming F at maturity. Its **value** is the present value of future coupons and redemption discounted at the required yield (rate of return) i.

**Key facts**
1. Coupon = coupon rate × face value.
2. `V = C/(1 + i) + C/(1 + i)² + … + (C + F)/(1 + i)ⁿ`.
3. If yield > coupon rate: V < F (discount bond); if yield < coupon rate: V > F (premium bond); if equal: V = F.
4. Bond prices move inversely with yield.

**Worked example.** F = ₹1,000, coupon 8% (C = 80), 3 years, required yield 10%.
V = 80/1.1 + 80/1.21 + 1080/1.331 = 72.73 + 66.12 + 811.42 = **₹950.26** (less than 1000, as yield > coupon).

**Common errors**
- Discounting at the coupon rate instead of the yield.
- Forgetting to add the face value in the last period.

> **🧠 Mnemonic — Bond price versus yield**
> **SEESAW**
> S — Yield up
> E — Price down
> *Why it sticks:* yield and price sit on opposite ends of a seesaw.

### 7.4 Calculation of EMI

**Definition.** An **Equated Monthly Instalment (EMI)** is the fixed monthly payment that repays a loan of principal P with interest over n months at monthly rate i (reducing-balance method).

**Key facts**
1. `EMI = P · i · (1 + i)ⁿ / [(1 + i)ⁿ − 1]`, with i = annual rate ÷ 12 (as decimal).
2. Total payment = EMI × n; total interest = EMI × n − P.
3. Each EMI has an interest part (on outstanding balance) and a principal part.
4. A longer tenure lowers the EMI but raises total interest.

**Worked example.** P = ₹1,00,000, 12% p.a. (i = 1% = 0.01), n = 12. (1.01)¹² = 1.126825. EMI = 1,00,000 × 0.01 × 1.126825/0.126825 = 1126.825/0.126825 ≈ **₹8,884.88**. Total paid ≈ ₹1,06,618.6, interest ≈ ₹6,618.6.

**Common errors**
- Using the annual rate without dividing by 12.
- Using the flat-rate method instead of reducing balance.

> **🧠 Mnemonic — EMI formula**
> **P·i·(1+i)ⁿ over (1+i)ⁿ−1**
> P — principal
> i — monthly rate
> n — number of months
> *Why it sticks:* the same power (1+i)ⁿ appears top and (less 1) bottom.

### 7.5 Calculation of returns and nominal rate of return

**Definition.** The **return** on an investment is the gain (income plus capital gain) expressed as a percentage of the amount invested. The **nominal rate of return** is the return before adjustment for inflation (or the quoted rate before compounding adjustment).

**Key facts**
1. Return (%) = [(Selling price − Purchase price + Income) ÷ Purchase price] × 100.
2. Real rate ≈ nominal rate − inflation rate (exactly (1 + nominal)/(1 + inflation) − 1).
3. Effective rate with m compounding periods per year: (1 + r/m)ᵐ − 1.

**Worked example.** A share is bought for ₹200, sold for ₹250, and a dividend of ₹10 is received: return = (250 − 200 + 10)/200 × 100 = **30%**.
Nominal 12% compounded quarterly: effective = (1.03)⁴ − 1 = 0.1255 = 12.55%. If inflation is 5%, real return ≈ 12% − 5% = 7%.

**Common errors**
- Ignoring dividends or interest received.
- Treating the nominal rate as if it were the real rate.

> **🧠 Mnemonic — Return**
> **GAIN over COST**
> G — Gain (price change + income)
> C — divided by Cost of purchase
> *Why it sticks:* percentage return is always measured on what you paid.

### 7.6 Compound Annual Growth Rate (CAGR)

**Definition.** **CAGR** is the constant annual rate at which an investment would have grown from its beginning value to its ending value over n years.

**Key facts**
1. `CAGR = (Ending value / Beginning value)^(1/n) − 1`.
2. n is the number of years (not the number of data points).
3. Smooths volatile yearly returns into one figure.
4. Equivalent: Ending = Beginning × (1 + CAGR)ⁿ.

**Worked example.** ₹10,000 grows to ₹14,641 in 4 years. Ratio = 1.4641; fourth root = 1.1; CAGR = **10%**. Check: 10,000 × 1.1⁴ = 14,641 ✓.

**Common errors**
- Using the arithmetic mean of yearly returns.
- Using n = number of data points instead of number of intervals.

> **🧠 Mnemonic — CAGR steps**
> **E-B-R-M — End over Begin, Root n, Minus 1**
> E/B — divide End value by Begin value
> R — take the nth Root
> M — Minus 1
> *Why it sticks:* the sentence orders the three operations.

### 7.7 Stock, shares and debentures

**Definition.** A **share** is a unit of ownership in a company (equity or preference). A **debenture** is a debt instrument acknowledging a loan to the company at a fixed interest rate. A **stock** is the aggregate of fully paid shares merged into a single holding.

**Key facts**
1. Face (nominal) value is printed on the certificate; market value is the trading price.
2. Dividend = dividend rate × face value (not market price); shareholders are owners and receive dividends; debenture holders are creditors and receive fixed interest.
3. Dividend yield = (dividend per share ÷ market price) × 100.
4. Shares bought at a premium or discount: market price above or below face value.
5. Number of shares = investment ÷ market price (ignoring brokerage).

**Worked example.** Face value ₹10, market price ₹150, dividend 20%. Dividend per share = ₹2. Yield = 2/150 × 100 = **1.33%**. With ₹15,000 invested: shares = 15,000/150 = 100; annual dividend = 100 × 2 = ₹200.
A ₹100 debenture at 9% pays ₹9 a year.

**Common errors**
- Computing dividend on the market price.
- Treating debenture interest as dividend (the first is an expense due regardless of profit).

> **🧠 Mnemonic — Shares vs debentures**
> **OWN vs OWE**
> OWN — shareholders OWN the company and get dividends
> OWE — the company OWEs debenture holders and pays interest
> *Why it sticks:* one-letter difference captures equity vs debt.

### 7.8 Linear method of depreciation

**Definition.** **Depreciation** is the fall in the value of an asset through use and time. In the **linear (straight-line) method** the same amount is written off every year.

**Key facts**
1. `Annual depreciation = (Cost − Scrap value) / Useful life`.
2. Book value after t years = Cost − t × annual depreciation.
3. Depreciation rate (% of cost) = (annual depreciation ÷ cost) × 100.
4. The book value never falls below the scrap value.

**Worked example.** Machine cost ₹50,000, scrap value ₹5,000, life 5 years: depreciation = 45,000/5 = ₹9,000 a year. After 3 years book value = 50,000 − 27,000 = **₹23,000**.

**Common errors**
- Not subtracting scrap value.
- Applying the rate on book value (that is the diminishing balance method).

> **🧠 Mnemonic — Straight-line depreciation**
> **C-S-L — (Cost − Scrap) over Life**
> C — Cost
> S — minus Scrap value
> L — divided by Life
> *Why it sticks:* the formula's three parts in order.

---

## Unit VIII — Linear Programming (8 marks)

### 8.1 Introduction and related terminology

**Definition.** **Linear programming** is a technique for optimising (maximising or minimising) a linear function of several variables subject to linear constraints.

**Key facts — terminology**
1. **Decision variables**: the quantities to be determined (x, y).
2. **Objective function**: the linear function Z = ax + by to be optimised.
3. **Constraints**: linear inequalities/equations from limited resources.
4. **Non-negativity restrictions**: x ≥ 0, y ≥ 0.
5. **Feasible region**: the set of points satisfying all constraints; a point in it is a **feasible solution**; the best feasible solution is the **optimal solution**.

**Worked example.** A firm makes tables (x) and chairs (y); Z = profit. x and y are decision variables; Z = 30x + 20y is the objective; machine-hour and labour limits give the constraints.

**Common errors**
- Treating a constraint as part of the objective.
- Forgetting non-negativity.

> **🧠 Mnemonic — LPP vocabulary**
> **VOCN**
> V — decision Variables
> O — Objective function
> C — Constraints
> N — Non-negativity
> *Why it sticks:* the four ingredients of every LPP.

### 8.2 Mathematical formulation of a linear programming problem

**Definition.** **Formulation** is translating a real-life situation into the mathematical form: optimise Z subject to constraints and x, y ≥ 0.

**Key facts**
1. Steps: identify the variables; write the objective; write the constraints; add non-negativity.
2. Resource limits give "≤" constraints; minimum requirements give "≥".
3. Keep the units consistent (hours, kg, ₹).

**Worked example.** Each unit of product A needs 2 h on machine M and 1 h of labour; product B needs 1 h and 3 h. Available: 100 machine-hours and 90 labour-hours. Profit ₹30 per A and ₹20 per B. Let x = A and y = B.
Maximise Z = 30x + 20y subject to 2x + y ≤ 100, x + 3y ≤ 90, x, y ≥ 0.

**Common errors**
- Reversing the coefficient table (rows vs resources).
- Using "=" where "≤" is correct.

> **🧠 Mnemonic — Formulation steps**
> **V-O-C-N (again)**
> V — define Variables
> O — write Objective
> C — write Constraints
> N — add Non-negativity
> *Why it sticks:* the same vocabulary doubles as the formulation checklist.

### 8.3 Different types of LPP

**Definition.** LPPs are classified by their practical setting.

**Key facts**
1. **Manufacturing (product-mix) problem**: maximise profit from limited resources.
2. **Diet problem**: minimise cost while meeting minimum nutrient requirements.
3. **Transportation problem**: minimise shipping cost from sources to destinations.
4. Other: allocation, blending, scheduling problems.
5. By goal: maximisation vs minimisation.

**Worked example.** "Minimise the cost of a diet containing at least 8 units of vitamin A" — diet type (minimise, ≥ constraints). "Maximise profit from two products given machine hours" — manufacturing type.

**Common errors**
- Writing ≤ constraints for a diet problem (it needs ≥).

> **🧠 Mnemonic — Types of LPP**
> **M-D-T**
> M — Manufacturing (maximise)
> D — Diet (minimise)
> T — Transportation (minimise)
> *Why it sticks:* "MaDe Tasty" — think of the three standard textbook types.

### 8.4 Graphical method of solution for problems in two variables

**Definition.** The **graphical method** plots the constraints in the xy-plane, finds the feasible region and then locates the optimum of Z at a corner point.

**Key facts**
1. Convert each inequality to an equation; draw the line; shade the correct side (test the origin).
2. The feasible region is the intersection of all shaded half-planes, within the first quadrant.
3. **Corner point theorem**: the optimum (if it exists) occurs at a corner point (vertex) of the feasible region.
4. Evaluate Z at every corner point and pick the largest (max) or smallest (min).
5. If the feasible region is unbounded, a maximum may not exist; for a minimum, check that the open half-plane aZ < m has no point in common with the region.

**Worked example.** Maximise Z = 3x + 2y subject to x + y ≤ 4, x + 3y ≤ 6, x, y ≥ 0.
Corners: O(0,0), A(4,0), B(3,1) [from x + y = 4 and x + 3y = 6: y = 1, x = 3], C(0,2).
Z: O → 0; A → 12; B → 9 + 2 = 11; C → 4. **Maximum Z = 12 at (4, 0).**

**Common errors**
- Shading the wrong side of a line.
- Evaluating Z only at a single corner.

> **🧠 Mnemonic — Graphical method**
> **D-F-C-E — Draw, Find region, Corners, Evaluate**
> D — Draw the constraint lines
> F — Find (shade) the feasible region
> C — list the Corner points
> E — Evaluate Z at each corner
> *Why it sticks:* four actions that match the solution layout.

### 8.5 Feasible and infeasible regions

**Definition.** The **feasible region** is the set of all points satisfying every constraint and the non-negativity conditions. A problem is **infeasible** when no point satisfies all the constraints (the region is empty).

**Key facts**
1. A feasible region is a convex set, bounded or unbounded.
2. Infeasible example: x + y ≤ 2 and x + y ≥ 5 (no overlap).
3. An infeasible LPP has no solution.
4. Points outside the region are **infeasible solutions**.

**Worked example.** x + y ≤ 4, x ≥ 0, y ≥ 0 gives the triangle with corners (0,0), (4,0), (0,4) — bounded and feasible. Adding x + y ≥ 6 leaves no common point: infeasible.

**Common errors**
- Treating any point on a line as feasible without checking the other constraints.

> **🧠 Mnemonic — Region types**
> **BUE — Bounded, Unbounded, Empty**
> B — Bounded (closed polygon)
> U — Unbounded (extends forever)
> E — Empty (infeasible)
> *Why it sticks:* three possible outcomes for the shaded area.

### 8.6 Optimal feasible solution

**Definition.** The **optimal feasible solution** is the feasible point at which the objective function takes its maximum or minimum value.

**Key facts**
1. For a bounded region the optimum always exists and is at a corner point.
2. If two adjacent corners give the same optimal Z, every point on the segment joining them is optimal (**multiple optimal solutions**).
3. For an unbounded region, a maximum or minimum may not exist.
4. The optimal value of Z is reported with its unit (₹, units).

**Worked example.** Minimise Z = 2x + 3y subject to x + y ≥ 4, x + 3y ≥ 6, x, y ≥ 0. The region is unbounded, with corners (6, 0), (3, 1), (0, 4). Z = 12, 9, 12. The minimum of 9 at (3, 1) is accepted because the open half-plane 2x + 3y < 9 has no point common with the feasible region.
For the maximisation in 8.4, the optimal solution is x = 4, y = 0, Z = 12.

**Common errors**
- Declaring the optimum at the corner with the smallest x or y.
- Missing the check for unbounded regions.

> **🧠 Mnemonic — Where the optimum lies**
> **CORNER-CHECK**
> C — only Corner points are candidates
> C — Calculate Z at each, then compare (largest for max, smallest for min)
> *Why it sticks:* the best answer in an LPP is always found in a corner.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Reducing before adding/multiplying | RAM — Reduce, Add/Multiply, Mod again | R — Reduce each number modulo n first; A — Add or Multiply the small residues; M — Mod the result once more |
| 2 | Operations allowed in congruences | ASM — Add, Subtract, Multiply (yes); Divide (careful) | A — Add the same number to both sides; S — Subtract the same number; M — Multiply both sides |
| 3 | Allegation cross-subtraction | FAR-MINUS-MEAN | F — Far price (the dearer) minus mean gives the quantity of the cheaper; M — Mean minus the cheaper gives the quantity of the dearer |
| 4 | Downstream / upstream signs | DUPM — Down is Plus, Up is Minus | D — Downstream; U — Upstream; P — Plus the stream (b + s); M — Minus the stream (b − s) |
| 5 | Pipe rates | IN-PLUS, OUT-MINUS | IN — Inlet pipes: add their 1/t rates; OUT — Outlet pipes: subtract their 1/t rates |
| 6 | Chain of races | A→B→C = multiply the ratios | A — A to B ratio; B — B to C ratio; C — multiply them to get A to C |
| 7 | Profit-sharing ratio | CT — Capital × Time | C — Capital invested; T — Time (months) it stayed in |
| 8 | Flip rule | NEG-FLIP — Negative multiplier, Flip the sign | N — Negative number multiplies or divides; F — Flip < to > (and ≤ to ≥) |
| 9 | Types of matrices | R-C-S-Z-D-S-I-T — "Really Clever Students Zip Dull Sums In Time" | R — Row; C — Column; S — Square; Z — Zero; D — Diagonal; S — Scalar; I — Identity; T — Triangular |
| 10 | Transpose of a product | SHOES-SOCKS — (AB)′ = B′A′ | S — put on Socks (A) first, Shoes (B) after; T — to undo, take off Shoes first, then Socks |
| 11 | Order of the product | (m×n)(n×p) = m×p — "Inner match, outer stay" | I — the inner numbers (n and n) must match; O — the outer numbers (m and p) give the order of the answer |
| 12 | Cofactor sign chessboard | + − + / − + − / + − + | + — corner and centre squares; − — edge-middle squares |
| 13 | Steps to find A⁻¹ | D-C-T-D — Determinant, Cofactors, Transpose, Divide | D — find the Determinant (stop if 0); C — find all Cofactors; T — Transpose them to get adj A; D — Divide by |A| |
| 14 | Matrix solution | AX = B → X = A⁻¹B — "Inverse goes in front" | A — coefficients; X — unknowns; B — constants; premultiply both sides by A⁻¹ |
| 15 | Power rule | BRING DOWN, REDUCE BY ONE | B — bring the power down as a multiplier; R — reduce the power by one |
| 16 | Marginal = Derivative | M = D — Marginal means Differentiate | M — Marginal cost / revenue; D — derivative of total cost / revenue |
| 17 | Sign of the slope | POSITIVE-UP, NEGATIVE-DOWN | P — f′ Positive → rising graph (increasing); N — f′ Negative → falling graph (decreasing) |
| 18 | Second derivative test | FROWN = MAX, SMILE = MIN | F — f″ < 0 : curve is a Frown ∩ → Maximum; S — f″ > 0 : curve is a Smile ∪ → Minimum |
| 19 | Choosing u in integration by parts | ILATE | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 20 | General vs particular | GC-PP — General has C, Particular has Point | G — General solution keeps C; P — Particular solution uses a Point to fix C |
| 21 | Order of limits | UPPER MINUS LOWER | U — put the Upper limit in first; L — subtract the Lower limit's value |
| 22 | CS and PS formulas | CS: curve − rectangle; PS: rectangle − curve | C — Consumer: area under Demand minus x₀p₀; P — Producer: x₀p₀ minus area under Supply |
| 23 | Order and degree | ORDER = the Number of dashes; DEGREE = the Dress (power) of that derivative | O — Order: the highest derivative present (y‴ → 3); D — Degree: the power on that same highest derivative |
| 24 | Methods of solving first-order equations | SHL — Separable, Homogeneous, Linear | S — Separate the variables; H — Homogeneous: put y = vx; L — Linear: integrating factor |
| 25 | Growth/decay equation | N = N₀ e^(kt) — "Rate ∝ Size" | N — amount at time t; N₀ — initial amount; k — rate constant: + for growth, − for decay |
| 26 | Valid distribution | Zero-to-One, Sum-to-One | Z — every probability lies from 0 to 1; S — all probabilities add up to 1 |
| 27 | Expectation | E = Σ x·p — "Value times Probability, then Pile up" | V — each Value; P — multiplied by its Probability; P — then add (Pile up) all the products |
| 28 | Variance shortcut | "Mean of Squares minus Square of Mean" | M — Mean of the squares, E(X²); S — minus the Square of the mean, [E(X)]² |
| 29 | Binomial conditions | BINS | B — Binary outcomes (success/failure); I — Independent trials; N — fixed Number of trials; S — Same probability p each time |
| 30 | Poisson essentials | MV-λ — Mean equals Variance equals Lambda | M — Mean = λ; V — Variance = λ; λ — the only parameter |
| 31 | Empirical rule | 68-95-99.7 | 68 — within 1 standard deviation; 95 — within 2 standard deviations; 99.7 — within 3 standard deviations |
| 32 | Sampling symbols | N-big, n-small | N — capital N: population size; n — small n: sample size |
| 33 | Parameter vs statistic | P-P, S-S | P — Parameter → Population; S — Statistic → Sample |
| 34 | Steps of a hypothesis test | H-T-D-C | H — state the Hypotheses H₀ and H₁; T — compute the Test statistic; D — find the Degrees of freedom and table value; C — Conclude (reject or do not reject H₀) |
| 35 | Two-sample degrees of freedom | n₁ + n₂ − 2 | n₁ — size of first sample; n₂ — size of second sample; −2 — one lost for each estimated mean |
| 36 | Components of a time series | TSCI — "Teachers Seldom Cancel Inspections" | T — Trend (secular): long-term movement; S — Seasonal: regular within a year; C — Cyclical: swings longer than a year; I — Irregular: random shocks |
| 37 | Moving average | DROP-ONE, ADD-ONE | D — drop the oldest value; A — add the newest value, and recompute the mean |
| 38 | Least squares with ΣX = 0 | a = mean, b = XY over X² | a — a is the mean of Y (ΣY/n); b — b is ΣXY divided by ΣX² |
| 39 | Steps in building an index | P-B-I-C-W-F | P — Purpose; B — Base year; I — Items; C — Collect data; W — Weights; F — Formula |
| 40 | Which quantities? | Laspeyre = Last (Base) quantities; Paasche = Present quantities | L — Laspeyre's: q₀, Base year ("L" = old, Left behind); P — Paasche's: q₁, Present / current year |
| 41 | CPI formula | CPI = ΣWI ÷ ΣW — "Weighted Index over Weights" | W — Weight (expenditure share); I — Index (price relative); W — divide by total Weights |
| 42 | Inflation rate | NEW − OLD OVER OLD | N — New index; O — minus Old index, divided by the Old index |
| 43 | Perpetuity value | PV = C over i — "Cash over interest" | C — Cash flow per period; i — interest rate per period |
| 44 | Sinking fund | SRF — Sum = Regular deposit × Factor | S — Sum needed; R — Regular deposit; F — Factor [(1 + i)ⁿ − 1]/i |
| 45 | Bond price versus yield | SEESAW | S — Yield up; E — Price down |
| 46 | EMI formula | P·i·(1+i)ⁿ over (1+i)ⁿ−1 | P — principal; i — monthly rate; n — number of months |
| 47 | Return | GAIN over COST | G — Gain (price change + income); C — divided by Cost of purchase |
| 48 | CAGR steps | E-B-R-M — End over Begin, Root n, Minus 1 | E/B — divide End value by Begin value; R — take the nth Root; M — Minus 1 |
| 49 | Shares vs debentures | OWN vs OWE | OWN — shareholders OWN the company and get dividends; OWE — the company OWEs debenture holders and pays interest |
| 50 | Straight-line depreciation | C-S-L — (Cost − Scrap) over Life | C — Cost; S — minus Scrap value; L — divided by Life |
| 51 | LPP vocabulary | VOCN | V — decision Variables; O — Objective function; C — Constraints; N — Non-negativity |
| 52 | Formulation steps | V-O-C-N (again) | V — define Variables; O — write Objective; C — write Constraints; N — add Non-negativity |
| 53 | Types of LPP | M-D-T | M — Manufacturing (maximise); D — Diet (minimise); T — Transportation (minimise) |
| 54 | Graphical method | D-F-C-E — Draw, Find region, Corners, Evaluate | D — Draw the constraint lines; F — Find (shade) the feasible region; C — list the Corner points; E — Evaluate Z at each corner |
| 55 | Region types | BUE — Bounded, Unbounded, Empty | B — Bounded (closed polygon); U — Unbounded (extends forever); E — Empty (infeasible) |
| 56 | Where the optimum lies | CORNER-CHECK | C — only Corner points are candidates; C — Calculate Z at each, then compare (largest for max, smallest for min) |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/LA-Ladakh/LA_Class-12_Commerce.md` §3.5.
- *Applied Mathematics*, Class XII, NCERT/CBSE (syllabus code 241).
- Standard CBSE/NCERT treatment of matrices and determinants, calculus, probability distributions, t-tests, index numbers, financial mathematics and linear programming.
