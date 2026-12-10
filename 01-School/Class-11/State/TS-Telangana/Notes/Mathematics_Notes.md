---
notes_for: school|TS|Class-11|Commerce
board: Telangana Board of Intermediate Education (TGBIE)
level: Intermediate First Year (Class 11) - MEC
subject: Mathematics (Paper IA and Paper IB)
textbook: Mathematics IA and IB, Intermediate First Year (Telugu Akademi)
session: 2026-27
units_covered: 20
mnemonic_count: 44
last_written: 2026-10-14
---

# Telangana Intermediate First Year (Class 11) - Mathematics IA and IB (MEC): Complete Study Notes

*Based on section 4.4 of `../TS_Class-11_Commerce.md` and sections 4.1-4.2 of `../TS_Class-11_Science-PCM.md` - Textbook: Mathematics IA and IB, Telugu Akademi (TGBIE)*

## How to use these notes

The two papers of the MEC mathematics course are covered in one file: Paper IA (Units 1-10, algebra, vectors and trigonometry) and Paper IB (Units 1-10, coordinate geometry and calculus), as listed in section 4.4 of the Commerce syllabus and sections 4.1 and 4.2 of `../TS_Class-11_Science-PCM.md`. Each unit is a `##` heading, numbered IA.n or IB.n; each semicolon-separated sub-topic has its own `###` heading. Every sub-topic gives Definition, Key facts, Rules, Worked example, Common errors and, where there is a list, a mnemonic (brain symbol), collected in the Master List.

> ⚠️ Unverified - the MEC syllabus (section 4.4 of the Commerce syllabus): whether MEC sits the full MPC mathematics course or a reduced version could not be established, and TGBIE is reported to have cut topics from Mathematics for 2026-27 without naming them. These notes cover the full pre-revision unit list. The mark split for MEC mathematics is also unverified. Some sections are adapted from the Tamil Nadu and CBSE notes.

---

## Paper IA — Unit 1: Functions

### IA.1.1 Types of function — one-one, onto, bijection

**Definition.** A **function** f : A → B assigns to each x ∈ A exactly one f(x) ∈ B. A is the domain, B the codomain, {f(x)} the range.

**Key facts**
1. **One-one (injective):** f(x₁) = f(x₂) ⇒ x₁ = x₂. Horizontal-line test: no horizontal line cuts the graph twice.
2. **Onto (surjective):** range = codomain.
3. **Bijection:** one-one and onto.
4. If n(A) = m and n(B) = n: number of functions = nᵐ; number of one-one functions = n!/(n − m)! (n ≥ m); bijections (m = n) = n!.
5. **Many-one** is a function that is not one-one.

**Worked example.** Show f : R → R, f(x) = 2x + 3 is a bijection.
1. One-one: 2x₁ + 3 = 2x₂ + 3 ⇒ x₁ = x₂.
2. Onto: for y ∈ R put x = (y − 3)/2, then f(x) = y.
3. Both hold, so f is a bijection.

**Common errors.** Calling x² : R → R one-one (f(2) = f(−2)); ignoring the codomain when testing onto; confusing "function" with "relation" (one input, two outputs is not a function).

### IA.1.2 Inverse function

**Definition.** If f : A → B is a bijection, its **inverse** f⁻¹ : B → A satisfies f⁻¹(f(x)) = x and f(f⁻¹(y)) = y.

**Key facts**
1. Only bijections have inverses.
2. The graph of f⁻¹ is the reflection of the graph of f in the line y = x.
3. (g∘f)⁻¹ = f⁻¹∘g⁻¹ (reverse order, like removing socks and shoes).
4. f⁻¹(x) is not 1/f(x).

**Worked example.** Find the inverse of f(x) = (3x − 2)/5.
1. y = (3x − 2)/5.
2. 5y = 3x − 2, so x = (5y + 2)/3.
3. f⁻¹(x) = (5x + 2)/3.
Check: f(f⁻¹(x)) = (3(5x + 2)/3 − 2)/5 = (5x + 2 − 2)/5 = x.

**Common errors.** Confusing f⁻¹ with the reciprocal; forgetting to restrict the domain (e.g. x² has an inverse only on x ≥ 0).

### IA.1.3 Composite functions

**Definition.** For f : A → B and g : B → C, the **composite** g∘f : A → C is (g∘f)(x) = g(f(x)). The inner function acts first.

**Key facts**
1. In general f∘g ≠ g∘f (not commutative).
2. Composition is associative: h∘(g∘f) = (h∘g)∘f.
3. The range of f must lie in the domain of g.
4. Composite of two bijections is a bijection.

**Worked example.** f(x) = 2x + 1, g(x) = x². Then (g∘f)(x) = (2x + 1)² = 4x² + 4x + 1 and (f∘g)(x) = 2x² + 1. At x = 1: 9 and 3, which differ.

**Common errors.** Reading g∘f as "g first"; assuming commutativity.

### IA.1.4 Domain, range and inverse of real-valued functions

**Definition.** For a real function f: A → B, the **domain** is the set of admissible inputs, the **range** is the set of outputs actually obtained, and the **inverse** f⁻¹ exists only if f is a bijection.

**Key facts**
1. Domain restrictions: denominators nonzero, even roots of non-negative numbers, logarithms of positive numbers.
2. Range is found by solving y = f(x) for x and finding the y-values that give real x.
3. To find the inverse, put y = f(x), solve for x in terms of y, then swap x and y.
4. Domain of f⁻¹ = range of f; range of f⁻¹ = domain of f. The graph of f⁻¹ is the reflection of f in the line y = x.

**Rules**
- f(x) = √(x-2): domain [2, ∞), range [0, ∞).
- f(x) = 1/(x-1): domain R-{1}, range R-{0}.

**Worked example**
Find the inverse of f(x) = (2x+3)/(x-1), x ≠ 1. Put y = (2x+3)/(x-1); y(x-1) = 2x+3; x(y-2) = y+3; x = (y+3)/(y-2). So f⁻¹(x) = (x+3)/(x-2), x ≠ 2.

**Common errors**
- Writing the range as the codomain.
- Forgetting to restrict the domain to make f one-one before inverting (e.g. x² on x≥0).

> **🧠 Mnemonic — finding domain**
> **"D-R-L" — Denominator, Root, Log**
> D — denominator ≠ 0
> R — expression under even root ≥ 0
> L — log argument > 0
> *Why it sticks:* DRL: three checks before every domain.

### IA.1.5 Even and odd functions

**Definition.** A function f is **even** if f(-x) = f(x) for all x in its domain (graph symmetric about the y-axis) and **odd** if f(-x) = -f(x) (graph symmetric about the origin).

**Key facts**
1. Even: x², |x|, cos x, x⁴ + 1. Odd: x³, sin x, tan x, x/(x²+1).
2. The domain must be symmetric about 0.
3. Sum of even functions is even; sum of odd is odd; product of two odd functions is even; even × odd = odd.
4. Every function can be written as a sum of an even and an odd part: f(x) = [f(x)+f(-x)]/2 + [f(x)-f(-x)]/2.

**Rules**
- Test: compute f(-x) and compare with f(x) and -f(x).
- If neither holds, f is neither even nor odd.

**Worked example**
f(x) = x³ + sin x: f(-x) = -x³ - sin x = -f(x), so f is odd. g(x) = x² + cos x: g(-x) = g(x), so g is even.

**Common errors**
- Assuming a function must be one or the other (x + 1 is neither).
- Ignoring symmetry of domain.

> **🧠 Mnemonic — even and odd rules**
> **"EE=E, OO=E, EO=O"**
> E×E = Even
> O×O = Even
> E×O = Odd
> *Why it sticks:* sign rule: like parity of multiplying positive and negative.

### IA.1.6 Graphs of functions

**Definition.** A **transformation** moves or reshapes the graph of y = f(x) in a systematic way.

**Key facts**
1. **Translation:** y = f(x) + k shifts up k; y = f(x − h) shifts right h (left if h < 0).
2. **Reflection:** y = −f(x) in the x-axis; y = f(−x) in the y-axis; y = |f(x)| folds the part below the x-axis upward.
3. **Stretching:** y = a f(x) stretches vertically by factor a; y = f(bx) compresses horizontally by factor 1/b.
4. Order: do horizontal changes inside, vertical changes outside.

**Worked example.** Sketch y = (x − 2)² + 3 from y = x².
1. Start with parabola y = x², vertex (0, 0).
2. x − 2: shift right 2, vertex (2, 0).
3. +3: shift up 3, vertex (2, 3). Axis x = 2.

**Common errors.** Moving f(x − 2) to the left (it moves right); mixing up y = f(−x) and y = −f(x).

> **🧠 Mnemonic — Transformation direction of y = f(x − h) + k**
> **"INSIDE-OPPOSITE, OUTSIDE-OBEY"**
> I — Inside the bracket (x − h): moves opposite to the sign
> O — Outside (+ k): moves the way the sign says
> *Why it sticks:* the argument is "sneaky", so inside changes work backwards.

## Paper IA — Unit 2: Mathematical Induction

### IA.2.1 Principle of finite mathematical induction

**Definition.** The **principle of mathematical induction (PMI)** proves a statement P(n) for all natural numbers n ≥ n₀ by (i) **basis step**: P(n₀) is true; (ii) **inductive step**: if P(k) is true then P(k + 1) is true.

**Key facts**
1. Assume P(k) (the induction hypothesis) only in the inductive step.
2. Typical applications: sum formulas, divisibility, inequalities.
3. Σn = n(n + 1)/2; Σn² = n(n + 1)(2n + 1)/6; Σn³ = [n(n + 1)/2]².

**Worked example.** Prove 1 + 2 + ... + n = n(n + 1)/2.
1. n = 1: LHS = 1, RHS = 1·2/2 = 1. True.
2. Assume true for k: 1 + ... + k = k(k + 1)/2.
3. Add (k + 1): k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2, which is the formula for k + 1.
4. Hence true for all n ∈ N.

**Worked example 2.** Show 7ⁿ − 1 is divisible by 6. n = 1: 6 ✓. Assume 7ᵏ − 1 = 6m. Then 7ᵏ⁺¹ − 1 = 7(6m + 1) − 1 = 42m + 6 = 6(7m + 1) ✓.

**Common errors.** Omitting the basis step; in the inductive step assuming what is to be proved; failing to use the hypothesis.

> **🧠 Mnemonic — Steps of induction**
> **"BAIT: Basis, Assume, Induce, Transfer"**
> B — Basis: check n = 1
> A — Assume P(k) true
> I — Induce P(k + 1) from it
> T — Therefore true for all n
> *Why it sticks:* the hypothesis is the "bait" that pulls P(k + 1) in, like falling dominoes.

### IA.2.2 Proof of summation formulae and divisibility results

**Definition.** Induction proves a statement P(n) for all natural numbers n≥1 by (1) verifying P(1) and (2) proving that P(k) true implies P(k+1) true.

**Key facts**
1. Summation: 1 + 2 + ... + n = n(n+1)/2; 1² + ... + n² = n(n+1)(2n+1)/6; 1³ + ... + n³ = [n(n+1)/2]².
2. Divisibility: e.g. 7ⁿ - 3ⁿ is divisible by 4; n³ - n divisible by 6; 2²ⁿ - 1 divisible by 3.
3. Step: add the (k+1)th term to both sides (sums), or express P(k+1) in terms of P(k) (divisibility).

**Rules**
- Base case + inductive step => P(n) for all n≥1.

**Worked example**
Prove 1 + 3 + 5 + ... + (2n-1) = n². For n=1: LHS=1=RHS. Assume true for k: 1+3+...+(2k-1) = k². Add (2k+1): k² + 2k + 1 = (k+1)². So true for k+1; hence for all n.

**Common errors**
- Skipping the base case.
- Writing 'assume P(k+1)' instead of P(k).

> **🧠 Mnemonic — steps of induction**
> **"B-A-P" — Base, Assume, Prove**
> B — Base case n=1
> A — Assume P(k)
> P — Prove P(k+1)
> *Why it sticks:* BAP: the domino that falls.

### IA.2.3 Applications to inequalities and sequences

**Definition.** Induction also proves inequalities (e.g. 2ⁿ > n) and properties of sequences defined recursively.

**Key facts**
1. Inequalities: show P(1) then derive P(k+1) using P(k) and a true auxiliary inequality.
2. Sequences: prove an explicit formula for aₙ given a recurrence.
3. Check the base case carefully: some inequalities hold only from n=2 or 3 (then base case is that n).

**Rules**
- For 2ⁿ > n: 2ᵏ⁺¹ = 2·2ᵏ > 2k ≥ k+1 (since k≥1).

**Worked example**
Prove 2ⁿ > n. n=1: 2>1. Assume 2ᵏ > k. Then 2ᵏ⁺¹ = 2·2ᵏ > 2k = k + k ≥ k + 1. So true for k+1.

**Common errors**
- Multiplying inequalities by negative numbers.
- Using the base case n=1 for statements true only from n=3.

> **🧠 Mnemonic — induction on inequalities**
> **"M-U-S" — Multiply, Use hypothesis, Show bigger**
> M — Multiply or add on both sides
> U — Use the hypothesis P(k)
> S — Show P(k+1) follows
> *Why it sticks:* MUS: 'must use it'.

## Paper IA — Unit 3: Matrices

### IA.3.1 Types of matrix

**Definition and key facts**
1. **Row matrix** (1 × n), **column matrix** (m × 1), **square** (m = n), **rectangular**.
2. **Zero matrix** O; **diagonal** (non-diagonal entries zero); **scalar** (diagonal with equal entries); **identity** I (diagonal entries 1), AI = IA = A.
3. **Upper triangular** (entries below the diagonal zero); **lower triangular**.
4. **Orthogonal:** AAᵀ = I. **Idempotent:** A² = A. **Involutory:** A² = I. **Nilpotent:** Aᵏ = O for some k.
5. **Singular** (|A| = 0) and **non-singular** (|A| ≠ 0).

**Worked example.** Classify A = [[2, 0],[0, 2]]: square, diagonal with equal diagonal entries, so a **scalar matrix** (2I).

**Common errors.** Calling every diagonal matrix scalar; thinking a zero matrix has an inverse.

> **🧠 Mnemonic — Matrix types, from simple to special**
> **"Real Cats Sit Down, Silently, In Triangles"**
> R — Row, C — Column, S — Square, D — Diagonal, S — Scalar, I — Identity, T — Triangular
> *Why it sticks:* the story follows how a matrix gets more special: row to triangle.

### IA.3.2 Algebra of matrices — addition, scalar multiplication, multiplication

**Definition.** Addition: A + B (same order) adds corresponding entries. Scalar multiplication: kA multiplies every entry by k. Product: for A (m × n) and B (n × p), AB is m × p with (AB)ᵢⱼ = Σₖ aᵢₖ bₖⱼ.

**Properties**
1. A + B = B + A; (A + B) + C = A + (B + C); k(A + B) = kA + kB.
2. AB is defined only if columns of A = rows of B.
3. **AB ≠ BA** in general (not commutative).
4. (AB)C = A(BC); A(B + C) = AB + AC.
5. AB = O does not imply A = O or B = O.
6. Aᵐ Aⁿ = Aᵐ⁺ⁿ; (A + B)² = A² + AB + BA + B².

**Worked example.** A = [[1, 2],[3, 4]], B = [[0, 1],[1, 0]].
1. AB: row1·col1 = 1·0 + 2·1 = 2; row1·col2 = 1·1 + 2·0 = 1; row2·col1 = 3·0 + 4·1 = 4; row2·col2 = 3·1 + 4·0 = 3. AB = [[2, 1],[4, 3]].
2. BA = [[3, 4],[1, 2]], so AB ≠ BA.

**Common errors.** Multiplying entry by entry; assuming (A + B)² = A² + 2AB + B²; ignoring the order condition.

> **🧠 Mnemonic — Matrix multiplication rule**
> **"ROWS go ACROSS, COLUMNS go DOWN"**
> take row i of A and column j of B, multiply pairs and add
> *Why it sticks:* picture a snake sliding across and down.

### IA.3.3 Transpose

**Definition.** The **transpose** Aᵀ (or A′) is obtained by interchanging rows and columns: (Aᵀ)ᵢⱼ = Aⱼᵢ. An m × n matrix gives an n × m transpose.

**Key facts**
1. (Aᵀ)ᵀ = A.
2. (A + B)ᵀ = Aᵀ + Bᵀ; (kA)ᵀ = kAᵀ.
3. **(AB)ᵀ = BᵀAᵀ** (order reverses).
4. |Aᵀ| = |A|.

**Worked example.** A = [[1, 2, 3],[4, 5, 6]] ⇒ Aᵀ = [[1, 4],[2, 5],[3, 6]].

**Common errors.** Writing (AB)ᵀ = AᵀBᵀ; not changing the order of the matrix.

### IA.3.4 Symmetric and skew-symmetric matrices

**Definition.** A square matrix is **symmetric** if Aᵀ = A (aᵢⱼ = aⱼᵢ) and **skew-symmetric** if Aᵀ = −A (aᵢⱼ = −aⱼᵢ).

**Key facts**
1. Diagonal entries of a skew-symmetric matrix are all 0.
2. For any square A, A + Aᵀ is symmetric and A − Aᵀ is skew-symmetric.
3. Every square matrix is uniquely a sum: **A = ½(A + Aᵀ) + ½(A − Aᵀ)**.
4. Odd-order skew-symmetric matrices have determinant 0.

**Worked example.** Express A = [[1, 3],[5, 7]] as symmetric + skew. Aᵀ = [[1, 5],[3, 7]]. P = ½(A + Aᵀ) = [[1, 4],[4, 7]]; Q = ½(A − Aᵀ) = [[0, −1],[1, 0]]. P + Q = A ✓.

**Common errors.** Non-zero diagonal in a skew-symmetric matrix; applying to non-square matrices.

### IA.3.5 Determinants and their properties

**Definition.** The **determinant** |A| of a square matrix is a number. For 2 × 2: |a b; c d| = ad − bc. The **minor** Mᵢⱼ is the determinant after deleting row i, column j; the **cofactor** Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Expansion.** |A| = Σⱼ aᵢⱼ Cᵢⱼ along any row i (or column).

**Properties**
1. |Aᵀ| = |A|.
2. Interchanging two rows (columns) changes the sign.
3. Two identical (or proportional) rows give |A| = 0; a zero row gives 0.
4. Multiplying a row by k multiplies |A| by k; |kA| = kⁿ|A| for order n.
5. Adding a multiple of one row to another leaves |A| unchanged.
6. |AB| = |A||B|.
7. Sum of products of entries of one row and cofactors of another row = 0.

**Worked example.** Evaluate |1 2 3; 0 4 5; 1 0 6| by row 1.
1. 1·(4·6 − 5·0) − 2·(0·6 − 5·1) + 3·(0·0 − 4·1) = 24 + 10 − 12 = 22.

**Common errors.** Forgetting the alternating sign pattern + − +; |kA| = k|A|; dropping the cofactor sign.

> **🧠 Mnemonic — Cofactor sign pattern**
> **"Plus-Minus-Plus, Chessboard"**
> + − +
> − + −
> + − +
> *Why it sticks:* the signs follow a chessboard starting with + in the top-left corner.

### IA.3.6 Minors and cofactors

**Definition.** The **minor** Mᵢⱼ of an element aᵢⱼ is the determinant obtained by deleting the ith row and jth column; the **cofactor** is Aᵢⱼ = (-1)^(i+j) Mᵢⱼ.

**Key facts**
1. For a 3x3 determinant, expansion along any row or column: |A| = a₁₁A₁₁ + a₁₂A₁₂ + a₁₃A₁₃.
2. Sum of products of elements of a row with cofactors of another row is 0.
3. The sign pattern (+ - + / - + - / + - +) gives (-1)^(i+j).

**Rules**
- |A| = Σ aᵢⱼ Aᵢⱼ along row i; Σ aᵢⱼ Aₖⱼ = 0 for i ≠ k.

**Worked example**
A = [[1,2],[3,4]]: M₁₁ = 4, A₁₁ = 4; M₁₂ = 3, A₁₂ = -3; M₂₁ = 2, A₂₁ = -2; M₂₂ = 1, A₂₂ = 1.

**Common errors**
- Forgetting the sign (-1)^(i+j).
- Using cofactors of another row to get |A|.

> **🧠 Mnemonic — sign pattern of cofactors**
> **"+ - + / - + - / + - +" checkerboard**
> Start with +, alternate in rows and columns
> *Why it sticks:* like a chessboard, corner is +.

### IA.3.7 Adjoint and inverse of a matrix

**Singular and non-singular matrices**

**Definition.** A square matrix is **singular** if |A| = 0 and **non-singular** if |A| ≠ 0. Only non-singular matrices have inverses.

**Key facts**
1. Product of non-singular matrices is non-singular.
2. A is singular iff its rows (columns) are linearly dependent.
3. |A| = 0 if one row is a multiple of another.

**Worked example.** For what k is [[k, 2],[3, 6]] singular? 6k − 6 = 0 ⇒ k = 1.

**Common errors.** Saying a matrix with a zero entry is singular; mixing singular with "non-square".

**Adjoint and inverse**

**Definition.** The **adjoint** adj A is the transpose of the matrix of cofactors. The **inverse** is **A⁻¹ = adj A / |A|** (|A| ≠ 0), with AA⁻¹ = A⁻¹A = I.

**Key facts**
1. A · adj A = adj A · A = |A| I.
2. |adj A| = |A|ⁿ⁻¹ for order n.
3. (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ; |A⁻¹| = 1/|A|.
4. For 2 × 2: A = [[a, b],[c, d]] ⇒ A⁻¹ = (1/(ad − bc)) [[d, −b],[−c, a]].

**Worked example.** Inverse of A = [[2, 1],[5, 3]]. |A| = 6 − 5 = 1. A⁻¹ = [[3, −1],[−5, 2]]. Check: A A⁻¹ = [[6 − 5, −2 + 2],[15 − 15, −5 + 6]] = I ✓.

**Common errors.** Forgetting to transpose the cofactor matrix; dividing by zero when |A| = 0; (AB)⁻¹ = A⁻¹B⁻¹.

### IA.3.8 Rank of a matrix

**Definition.** The **rank** of a matrix A is the order of the largest non-zero minor (equivalently, the number of non-zero rows in its row-echelon form).

**Key facts**
1. Rank of a zero matrix is 0; rank ≤ min(m, n) for an m×n matrix.
2. Rank is unchanged by elementary row/column operations.
3. For an n×n matrix: rank n if |A| ≠ 0 (non-singular); rank < n if singular.
4. Row echelon form: leading entries step down to the right; zero rows at the bottom.

**Rules**
- Use R₂ → R₂ - kR₁ etc. to reduce to echelon form; rank = number of non-zero rows.

**Worked example**
A = [[1,2,3],[2,4,6],[1,0,1]]. R₂ → R₂ - 2R₁ gives [0,0,0]; R₃ → R₃ - R₁ gives [0,-2,-2]. Two non-zero rows, so rank = 2.

**Common errors**
- Counting zero rows as part of the rank.
- Using column operations then row operations while expanding determinants.

> **🧠 Mnemonic — rank steps**
> **"E-N-Z" — Echelon form, Nonzero rows, Count**
> E — reduce to Echelon form
> N — find the Non-zero rows
> Z — count them (not Zero rows)
> *Why it sticks:* ENZ: rank is the count of the non-zeros.

### IA.3.9 Consistency of a system of linear equations

**Definition.** A system AX = B is **consistent** if it has at least one solution and **inconsistent** otherwise. Consistency is decided by comparing ranks of A and the augmented matrix [A|B] (Rouché–Capelli / Kronecker–Capelli theorem).

**Key facts**
1. If rank A = rank [A|B] = number of unknowns n: unique solution.
2. If rank A = rank [A|B] < n: infinitely many solutions.
3. If rank A ≠ rank [A|B]: no solution (inconsistent).
4. Homogeneous system AX = 0 is always consistent (trivial solution X=0); non-trivial solutions exist iff rank A < n (|A| = 0 for square A).

**Rules**
- r(A) = r(A|B) = n → unique; r(A) = r(A|B) < n → infinite; r(A) < r(A|B) → none.

**Worked example**
x + y = 2, x + y = 3: A rank 1, [A|B] rank 2, so no solution.

**Common errors**
- Forgetting to compare with the number of unknowns.
- Claiming a homogeneous system can be inconsistent.

> **🧠 Mnemonic — consistency conditions**
> **"E-U-I-N" — rank Equal and = n: Unique; Equal and < n: Infinite; Not equal: None**
> U — unique when ranks equal and = n
> I — infinite when ranks equal and < n
> N — none when ranks differ
> *Why it sticks:* UIN: 'you in'?

### IA.3.10 Solution of linear equations — Cramer's rule, matrix inversion and Gauss–Jordan elimination

**Definition.** A system AX = B is solved by the **matrix inverse method** X = A⁻¹B (|A| ≠ 0) or by **Cramer's rule**: xⱼ = Dⱼ/D, where D = |A| and Dⱼ is D with column j replaced by B.

**Key facts**
1. D ≠ 0: unique solution.
2. D = 0 and all Dⱼ = 0: infinitely many solutions (or none, check consistency).
3. D = 0 and some Dⱼ ≠ 0: no solution.
4. Homogeneous system AX = O always has X = O; non-trivial solutions iff |A| = 0.

**Worked example.** Solve x + y = 5, 2x − y = 1 by Cramer's rule.
1. D = |1 1; 2 −1| = −3.
2. Dₓ = |5 1; 1 −1| = −6; Dᵧ = |1 5; 2 1| = −9.
3. x = −6/−3 = 2; y = −9/−3 = 3. Check: 2 + 3 = 5; 4 − 3 = 1 ✓.

**Common errors.** Swapping the replaced columns; attempting Cramer's rule when D = 0; writing X = BA⁻¹ instead of A⁻¹B.


**Gauss–Jordan elimination.** Write the augmented matrix [A|B], apply elementary row operations to reduce A to the identity matrix (reduced row echelon form); the last column then gives the solution.

*Worked example.* Solve x + y = 5, x - y = 1. [[1,1|5],[1,-1|1]]: R₂ → R₂ - R₁ gives [0,-2|-4]; R₂ → R₂/(-2) gives [0,1|2]; R₁ → R₁ - R₂ gives [1,0|3]. So x = 3, y = 2.

*Cramer's rule.* For |A| ≠ 0, x = Dₓ/D, y = D_y/D, z = D_z/D, where Dₓ replaces the x-column by B. Fails when D = 0.

*Common errors.* Using Cramer's rule when D = 0; doing a column operation in Gauss–Jordan.

## Paper IA — Unit 4: Addition of Vectors

### IA.4.1 Vectors as directed line segments; classification of vectors

**Scalars and vectors**

**Definition.** A **scalar** has magnitude only (mass, time, speed); a **vector** has magnitude and direction (displacement, velocity, force). A vector from A to B is written **AB** (or a); its magnitude is |AB|.

**Key facts**
1. Two vectors are equal if they have the same magnitude and direction.
2. Negative of a: same magnitude, opposite direction.
3. Vector quantities obey the triangle law of addition.

**Worked example.** Classify: distance (scalar), displacement (vector), speed (scalar), velocity (vector), work (scalar), force (vector).

**Common errors.** Calling "speed" a vector; equating vectors with the same magnitude but different direction.

**Representation, types of vectors**

**Definition and types**
1. **Zero (null) vector** 0: zero magnitude. **Unit vector** â = a/|a|: magnitude 1.
2. **Equal**, **negative**, **parallel (collinear)** vectors: a = λb.
3. **Coinitial** (same starting point), **coplanar** (in one plane), **free** vectors (can be shifted), **localised** vectors.
4. **Like** vectors (same direction), **unlike** (opposite direction).
5. Unit vectors î, ĵ, k̂ along x, y, z axes.
6. In component form, a = a₁î + a₂ĵ + a₃k̂, |a| = √(a₁² + a₂² + a₃²).

**Worked example.** Unit vector along a = 3î − 4ĵ: |a| = 5, so â = (3î − 4ĵ)/5.

**Common errors.** Dividing by |a|² instead of |a|; treating the zero vector as having direction.

### IA.4.2 Addition of vectors — the triangle and parallelogram laws; scalar multiplication

**Definition.** **Triangle law:** if AB = a and BC = b, then AC = a + b. **Parallelogram law:** the diagonal from the common point gives a + b. **Scalar multiplication:** λa has magnitude |λ||a| and the direction of a (λ > 0) or opposite (λ < 0).

**Key facts**
1. a + b = b + a; (a + b) + c = a + (b + c); a + 0 = a; a + (−a) = 0.
2. λ(a + b) = λa + λb; (λ + μ)a = λa + μa.
3. a − b = a + (−b).
4. |a + b| ≤ |a| + |b| (triangle inequality).
5. Component form: add corresponding components.

**Worked example.** a = 2î + 3ĵ, b = î − ĵ. a + b = 3î + 2ĵ; 2a − 3b = 4î + 6ĵ − 3î + 3ĵ = î + 9ĵ.

**Common errors.** Adding magnitudes to get the magnitude of the sum; wrong direction on the triangle law (head-to-tail).

### IA.4.3 Components and the position vector

**Position vectors**

**Definition.** The **position vector** of a point P relative to the origin O is **OP**. If A and B have position vectors a and b, then **AB = b − a** (head minus tail).

**Key facts**
1. Point (x, y, z) has position vector xî + yĵ + zk̂.
2. Distance AB = |b − a|.
3. Section formula: point dividing AB internally in ratio m : n has position vector (m b + n a)/(m + n); externally (m b − n a)/(m − n).
4. Midpoint: (a + b)/2. Centroid of a triangle: (a + b + c)/3.
5. Three points are collinear iff AB = λAC.

**Worked example.** A(1, 2, 3), B(4, 6, 3). AB = 3î + 4ĵ, |AB| = 5. Point dividing AB in 2 : 1: (2b + a)/3 = (9î + 14ĵ + 9k̂)/3 = 3î + (14/3)ĵ + 3k̂.

**Common errors.** Writing AB = a − b; swapping m and n in the section formula.

**Resolution of vectors in two and three dimensions**

**Definition.** **Resolving** a vector means writing it as a sum of components along chosen directions.

**Key facts**
1. In 2D: a = |a|cos θ î + |a| sin θ ĵ.
2. In 3D: a = xî + yĵ + zk̂; |a| = √(x² + y² + z²).
3. Two non-collinear vectors a, b span the plane: any coplanar r = λa + μb uniquely.
4. Three non-coplanar vectors span 3D space.
5. Collinear points A, B, C satisfy c = (1 − t)a + tb.

**Worked example.** Resolve a force of 10 N at 30° above the x-axis: Fx = 10 cos 30° = 5√3 N, Fy = 10 sin 30° = 5 N.

**Common errors.** Mixing cos and sin; taking the angle from the wrong axis.

### IA.4.4 Linear combination and linear dependence

**Definition.** A vector r is a **linear combination** of a, b if r = λa + μb for scalars λ, μ. Vectors are **linearly dependent** if one is a linear combination of the others, or equivalently if some non-trivial combination equals the zero vector; otherwise **independent**.

**Key facts**
1. Two vectors are dependent iff they are collinear (parallel).
2. Three vectors are dependent iff they are coplanar.
3. i, j, k are independent; any vector in space is a unique combination of three non-coplanar vectors.
4. If a, b are independent and xa + yb = x'a + y'b then x = x', y = y'.

**Rules**
- a, b, c coplanar ⇔ [a b c] = 0 (scalar triple product).
- Three points A, B, C collinear ⇔ AB = λ·AC.

**Worked example**
Show a = 2i - j + k, b = i + 2j - 3k, c = 3i - 4j + 5k are coplanar. Determinant |2 -1 1; 1 2 -3; 3 -4 5| = 2(10-12) + 1(5+9) + 1(-4-6) = -4 + 14 - 10 = 0, so coplanar (dependent).

**Common errors**
- Saying any two vectors are dependent.
- Using dependence without checking zero vectors.

> **🧠 Mnemonic — dependence counts**
> **"2 = line, 3 = plane"**
> 2 vectors dependent: collinear
> 3 vectors dependent: coplanar
> *Why it sticks:* two points make a line, three make a plane.

### IA.4.5 Section formula in vector form

**Definition.** If P divides AB internally in the ratio m : n, then OP = (n·a + m·b)/(m + n), where a and b are position vectors of A and B. For external division, OP = (m·b - n·a)/(m - n).

**Key facts**
1. Mid-point: (a + b)/2.
2. Centroid of triangle ABC: (a + b + c)/3.
3. Collinearity: P(x,y) with A and B: a point divides AB as per the ratio λ:1.
4. Components: apply the formula coordinate-wise.

**Rules**
- Internal: (n a + m b)/(m + n). External: (m b - n a)/(m - n).

**Worked example**
A(1,2,3), B(4,5,6); P divides AB in ratio 2:1 internally. OP = (1·a + 2·b)/3 = ((1+8)/3, (2+10)/3, (3+12)/3) = (3,4,5).

**Common errors**
- Swapping m and n.
- Using internal formula for external division.

> **🧠 Mnemonic — section formula**
> **"Cross-multiply": the ratio m:n multiplies the OPPOSITE point**
> m multiplies b (the far point)
> n multiplies a (the near point)
> *Why it sticks:* the nearer point gets the larger weight — cross-multiplication.

### IA.4.6 Geometrical applications of vectors

**Key facts**
1. Midpoint theorem, medians, diagonals of a parallelogram bisect each other: use position vectors.
2. Cosine rule from vectors: c² = a² + b² − 2ab cos C.
3. Angle in a semicircle is 90°: (r − a)·(r + a) = |r|² − |a|² = 0.
4. Equation of a line through a with direction b: r = a + tb; plane: r · n = d.
5. Collinearity: AB = λAC. Coplanarity: scalar triple product = 0.
6. Work done, moment (torque) τ = r × F.

**Worked example.** Prove that the diagonals of a parallelogram bisect each other. Let O be the vertex with position vectors a (for A), b (for C), and the opposite vertex a + b. Midpoint of OB (where B = a + b) = (a + b)/2. Midpoint of AC = (a + b)/2. They coincide.

**Common errors.** Not choosing a good origin; mixing vector and scalar equations.

## Paper IA — Unit 5: Product of Vectors

### IA.5.1 Scalar (dot) product — geometrical interpretation, properties, angle between vectors, orthogonal projection

**Definition.** **a · b = |a||b| cos θ**, θ the angle between them (0 ≤ θ ≤ π). Result is a scalar.

**Key facts**
1. a · b = a₁b₁ + a₂b₂ + a₃b₃.
2. a · a = |a|²; î·î = ĵ·ĵ = k̂·k̂ = 1; î·ĵ = 0 etc.
3. a ⊥ b iff a · b = 0 (non-zero vectors).
4. Commutative; distributive over addition.
5. cos θ = a · b / (|a||b|).
6. Projection of a on b = (a · b)/|b|; vector component = ((a · b)/|b|²) b.
7. Work done W = F · d.

**Worked example.** Angle between a = î + ĵ and b = ĵ + k̂. a · b = 1, |a| = |b| = √2; cos θ = 1/2; θ = 60°.

**Worked example 2.** Show |a + b|² = |a|² + 2a·b + |b|² (expand (a + b)·(a + b)).

**Common errors.** Treating the dot product as a vector; forgetting that a · b = 0 can occur with a = 0; wrong angle (angle between tails).

### IA.5.2 Work done as a dot product

**Definition.** If a constant force F moves a body through displacement d, the **work done** is W = F · d = |F||d| cos θ.

**Key facts**
1. Work is a scalar; unit joule when force in newton and displacement in metre.
2. If the force is perpendicular to displacement, work is zero.
3. For several forces, total work = (ΣF) · d.

**Rules**
- W = F · d = F₁d₁ + F₂d₂ + F₃d₃ in components.

**Worked example**
F = 2i + 3j + 4k newton, displacement from (1,1,1) to (2,3,4): d = i + 2j + 3k. W = 2 + 6 + 12 = 20 joule.

**Common errors**
- Taking the cross product for work.
- Forgetting to find displacement as final minus initial position.

### IA.5.3 Vector (cross) product — geometrical interpretation, properties, area of a triangle and a parallelogram

**Definition.** **a × b = |a||b| sin θ n̂**, where n̂ is the unit vector perpendicular to both, directed by the right-hand rule.

**Key facts**
1. Anti-commutative: a × b = −(b × a).
2. a × a = 0; a × b = 0 iff a ∥ b.
3. î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ.
4. Determinant: a × b = |î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃|.
5. Area of parallelogram with adjacent sides a, b = |a × b|; area of triangle = ½|a × b|.
6. Unit vector perpendicular to a, b: ±(a × b)/|a × b|.
7. Lagrange's identity: |a × b|² = |a|²|b|² − (a · b)².

**Worked example.** a = î + 2ĵ + 3k̂, b = 2î − ĵ + k̂.
1. a × b = î(2·1 − 3·(−1)) − ĵ(1·1 − 3·2) + k̂(1·(−1) − 2·2) = 5î + 5ĵ − 5k̂.
2. Triangle area = ½√(25 + 25 + 25) = (5√3)/2.

**Common errors.** Sign of the middle (ĵ) term; commutativity assumed; cross product of vectors of different dimension.

> **🧠 Mnemonic — Cyclic order of î, ĵ, k̂**
> **"IJK goes round: forward +, backward −"**
> î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ (clockwise on a clock face I-J-K)
> reverse order gives a minus sign
> *Why it sticks:* the three letters stand on a clock; clockwise is positive.

### IA.5.4 Moment of a force

**Definition.** The **moment (torque)** of a force F acting at point P about the point O is the vector M = r × F, where r = OP.

**Key facts**
1. Magnitude |M| = |r||F| sin θ = F × perpendicular distance from O to the line of action.
2. Direction: perpendicular to the plane of r and F, by the right-hand rule.
3. Units: newton-metre.
4. Moment of a force about a line: component of r × F along the line.

**Rules**
- M = r × F; |M| = F · d.

**Worked example**
Force F = i + j acts at P(1,2,3), O origin. M = r × F = |i j k; 1 2 3; 1 1 0| = i(0-3) - j(0-3) + k(1-2) = -3i + 3j - k.

**Common errors**
- Reversing the order (F × r changes sign).
- Using r from the force's tail rather than from O.

### IA.5.5 Scalar triple product and the volume of a parallelepiped

**Definition.** **Scalar triple product** [a b c] = a · (b × c). **Vector triple product** a × (b × c).

**Key facts**
1. [a b c] = determinant of the component matrix (rows a, b, c).
2. Cyclic: [a b c] = [b c a] = [c a b]; swapping two vectors changes the sign.
3. Volume of parallelepiped = |[a b c]|; of tetrahedron = |[a b c]|/6.
4. a, b, c are coplanar iff [a b c] = 0.
5. **a × (b × c) = (a · c)b − (a · b)c** ("BAC–CAB").
6. a × (b × c) lies in the plane of b and c.

**Worked example.** Volume of parallelepiped with a = î, b = ĵ, c = k̂ + î: determinant |1 0 0; 0 1 0; 1 0 1| = 1.

**Common errors.** Expecting a × (b × c) = (a × b) × c (not equal in general); forgetting the absolute value for volume.

> **🧠 Mnemonic — Vector triple product**
> **"BAC − CAB"**
> a × (b × c) = b(a · c) − c(a · b)
> *Why it sticks:* the middle vector comes first, multiplied by dot of the other two; "back cab".

### IA.5.6 Vector triple product

**Definition.** The **vector triple product** of a, b, c is a × (b × c), a vector in the plane of b and c.

**Key facts**
1. a × (b × c) = (a·c) b - (a·b) c  (BAC-CAB rule).
2. (a × b) × c = (a·c) b - (b·c) a.
3. In general a × (b × c) ≠ (a × b) × c: the cross product is not associative.
4. The result is perpendicular to a and lies in the plane of b and c.

**Rules**
- a × (b × c) = b(a·c) - c(a·b).

**Worked example**
a = i, b = j, c = j: b × c = 0, so a × (b × c) = 0. Check with formula: (a·c) b - (a·b) c = 0·j - 0·j = 0.

**Common errors**
- Saying a×(b×c) is a scalar.
- Mixing the brackets.

> **🧠 Mnemonic — vector triple product rule**
> **"BAC - CAB"**
> a × (b × c) = b (a·c) - c (a·b)
> Middle vector × dot of the outer ones, minus the third
> *Why it sticks:* BAC minus CAB: easy to remember.

### IA.5.7 Applications of vector products to geometry

**Definition.** Dot and cross products solve problems on angle, area, volume, collinearity and perpendicularity.

**Key facts**
1. Angle: cos θ = a·b/(|a||b|).
2. Perpendicular vectors: a·b = 0. Parallel vectors: a × b = 0.
3. Area of triangle with vertices A, B, C: ½|AB × AC|; area of parallelogram: |a × b|.
4. Volume of tetrahedron: (1/6)|[AB AC AD]|.
5. Unit vector perpendicular to a and b: ±(a × b)/|a × b|.

**Rules**
- Distance from a point to a line using |AP × d|/|d|.

**Worked example**
Area of triangle with A(0,0,0), B(1,2,3), C(2,1,0): AB × AC = |i j k;1 2 3;2 1 0| = i(0-3) - j(0-6) + k(1-4) = -3i + 6j - 3k; magnitude √54 = 3√6. Area = (3√6)/2.

**Common errors**
- Forgetting the factor ½ for triangles.
- Using dot product for area.

## Paper IA — Unit 6: Trigonometric Ratios up to Transformations

### IA.6.1 Angles and their measurement

**Definition.** One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius. 1 degree = 1/360 of a revolution.

**Formulas**
- π radians = 180°; 1 rad = 180°/π ≈ 57.3°; 1° = π/180 rad.
- Arc length **s = rθ** (θ in radians); sector area = ½r²θ.
- Degree-minute-second: 1° = 60′, 1′ = 60″.

**Worked example.** Convert 135° to radians and find the arc on a circle of radius 6 cm.
1. 135 × π/180 = 3π/4.
2. s = 6 × 3π/4 = 9π/2 ≈ 14.14 cm.

**Common errors.** Using s = rθ with θ in degrees; forgetting π when converting; mixing up the conversion factor direction.

### IA.6.2 Trigonometric ratios and their signs; graphs and periodicity

**Definition.** For a point P(x, y) on the unit circle at angle θ: cos θ = x, sin θ = y, tan θ = y/x (x ≠ 0).

**Key facts**
1. sin and cos: domain R, range [−1, 1], period 2π. tan: domain R except odd multiples of π/2, range R, period π.
2. cosec θ: θ ≠ nπ, range |y| ≥ 1; sec θ: θ ≠ (2n+1)π/2, |y| ≥ 1; cot θ: θ ≠ nπ, range R.
3. sin, tan, cot, cosec are odd; cos, sec are even.
4. Signs by quadrant: I all +; II only sin (cosec); III only tan (cot); IV only cos (sec).
5. Reduction: sin(π − θ) = sin θ, cos(π − θ) = −cos θ, sin(π + θ) = −sin θ, tan(π + θ) = tan θ, sin(2π − θ) = −sin θ.
6. Graph of sin: passes through origin, amplitude 1, one wave per 2π; cos starts at 1 (a shift of π/2 from sin).

**Worked example.** Find sin 150° and cos 240°.
1. sin 150° = sin(180° − 30°) = sin 30° = 1/2 (II quadrant, sin +).
2. cos 240° = cos(180° + 60°) = −cos 60° = −1/2 (III quadrant, cos −).

**Common errors.** Wrong sign in quadrant; applying "180° ± θ" rules but changing the function; treating tan as having range [−1, 1].

> **🧠 Mnemonic — Signs by quadrant**
> **"ASTC — All Silver Tea Cups"**
> A — All positive (I)
> S — Sin positive (II)
> T — Tan positive (III)
> C — Cos positive (IV)
> *Why it sticks:* read anticlockwise from quadrant I.

### IA.6.3 Compound angles

**Definition.** **Compound angles** are sums or differences A ± B; their trigonometric ratios are expressed through those of A and B.

**Rules**
1. sin(A + B) = sinA cosB + cosA sinB; sin(A − B) = sinA cosB − cosA sinB.
2. cos(A + B) = cosA cosB − sinA sinB; cos(A − B) = cosA cosB + sinA sinB.
3. tan(A + B) = (tanA + tanB)/(1 − tanA tanB); tan(A − B) = (tanA − tanB)/(1 + tanA tanB).
4. Double angle: sin2A = 2 sinA cosA; cos2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A; tan2A = 2tanA/(1 − tan²A).
5. Triple: sin3A = 3sinA − 4sin³A; cos3A = 4cos³A − 3cosA.
6. Sum to product: sinC + sinD = 2 sin((C+D)/2) cos((C−D)/2); cosC + cosD = 2 cos((C+D)/2) cos((C−D)/2); cosC − cosD = −2 sin((C+D)/2) sin((C−D)/2).

**Worked example.** sin 75° = sin(45 + 30) = sin45 cos30 + cos45 sin30 = (1/sqrt2)(sqrt3/2) + (1/sqrt2)(1/2) = (sqrt3 + 1)/(2 sqrt2).

**Common errors**
- sin(A + B) = sinA + sinB (false).
- Sign mix-up: cos(A + B) has a minus, cos(A − B) has a plus.

> **🧠 Mnemonic — sin and cos addition formulae**
> **"Sin cos, cos sin — same sign; Cos cos, sin sin — sign changes"**
> sin(A±B): sinA cosB ± cosA sinB (same sign as in the angle)
> cos(A±B): cosA cosB ∓ sinA sinB (opposite sign)
> *Why it sticks:* sin keeps its sign, cos flips it.

### IA.6.4 Multiple and submultiple angles

**Definition.** **Compound angles** are A ± B; **multiple angles** 2A, 3A; **sub-multiple angles** A/2.

**Formulas**
- sin(A ± B) = sin A cos B ± cos A sin B
- cos(A ± B) = cos A cos B ∓ sin A sin B
- tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)
- sin 2A = 2 sin A cos A = 2 tan A/(1 + tan²A)
- cos 2A = cos²A − sin²A = 2cos²A − 1 = 1 − 2sin²A = (1 − tan²A)/(1 + tan²A)
- tan 2A = 2 tan A/(1 − tan²A)
- sin 3A = 3 sin A − 4 sin³A; cos 3A = 4cos³A − 3 cos A; tan 3A = (3 tan A − tan³A)/(1 − 3 tan²A)
- Half angle: sin(A/2) = ±√((1 − cos A)/2); cos(A/2) = ±√((1 + cos A)/2)

**Worked example.** Find sin 75°.
1. 75° = 45° + 30°.
2. sin 75° = sin45 cos30 + cos45 sin30 = (1/√2)(√3/2) + (1/√2)(1/2) = (√3 + 1)/(2√2).

**Common errors.** Sign mismatch in the cos formula (cos(A + B) has a minus); writing sin 2A = 2 sin A; ignoring ± in half-angle formulas.

> **🧠 Mnemonic — Compound angle formulas**
> **"Sin: Sam Cuts Cake Sweetly; Cos: Cats Cut Sausages Sadly"**
> sin(A+B) = sin·cos + cos·sin (S C C S)
> cos(A+B) = cos·cos − sin·sin (C C S S, sign flips)
> *Why it sticks:* the letter order matches the product order; for cos the sign flips ("sadly").

### IA.6.5 Transformations — sum to product and product to sum

**Formulas**
- sin C + sin D = 2 sin((C + D)/2) cos((C − D)/2)
- sin C − sin D = 2 cos((C + D)/2) sin((C − D)/2)
- cos C + cos D = 2 cos((C + D)/2) cos((C − D)/2)
- cos C − cos D = −2 sin((C + D)/2) sin((C − D)/2)
- 2 sin A cos B = sin(A + B) + sin(A − B)
- 2 cos A sin B = sin(A + B) − sin(A − B)
- 2 cos A cos B = cos(A + B) + cos(A − B)
- 2 sin A sin B = cos(A − B) − cos(A + B)

**Definition.** These convert sums of trigonometric ratios into products (useful for factorising) and the reverse (useful for integration).

**Worked example.** Simplify (sin 5x + sin 3x)/(cos 5x + cos 3x).
1. Numerator = 2 sin 4x cos x; denominator = 2 cos 4x cos x.
2. Result = tan 4x.

**Common errors.** Missing the minus in cos C − cos D; using (C − D) and (C + D) in the wrong places.

### IA.6.6 Problems — trigonometric identities

**Definition.** An **identity** is an equation true for all admissible values of the angle.

**Key facts**
1. sin²θ + cos²θ = 1; sec²θ − tan²θ = 1; cosec²θ − cot²θ = 1.
2. sin θ cosec θ = 1, cos θ sec θ = 1, tan θ cot θ = 1.
3. Method to prove: convert to sin and cos, work on the more complex side, simplify.
4. Useful: (sin θ + cos θ)² = 1 + 2 sin θ cos θ.

**Worked example.** Prove (1 − cos θ)/(1 + cos θ) = (cosec θ − cot θ)².
1. RHS = (1/sin θ − cos θ/sin θ)² = (1 − cos θ)²/sin²θ.
2. sin²θ = (1 − cos θ)(1 + cos θ).
3. RHS = (1 − cos θ)²/[(1 − cos θ)(1 + cos θ)] = (1 − cos θ)/(1 + cos θ) = LHS.

**Common errors.** Working on both sides simultaneously; cancelling terms across a sum (not product); dropping squares.

## Paper IA — Unit 7: Trigonometric Equations

### IA.7.1 General solution of trigonometric equations

**Definition.** A **trigonometric equation** is true only for particular angles; its **general solution** lists all of them using an integer n.

**Formulas**
- sin θ = sin α ⇒ θ = nπ + (−1)ⁿ α
- cos θ = cos α ⇒ θ = 2nπ ± α
- tan θ = tan α ⇒ θ = nπ + α
- sin θ = 0 ⇒ θ = nπ; cos θ = 0 ⇒ θ = (2n + 1)π/2; tan θ = 0 ⇒ θ = nπ
- Principal solution: smallest numerical value in [0, 2π).

**Worked example.** Solve 2 sin²θ − sin θ − 1 = 0.
1. Factor: (2 sin θ + 1)(sin θ − 1) = 0.
2. sin θ = −1/2 = sin(−π/6) ⇒ θ = nπ + (−1)ⁿ(−π/6) = nπ − (−1)ⁿ π/6.
3. sin θ = 1 = sin(π/2) ⇒ θ = 2nπ + π/2.

**Common errors.** Giving only the principal value; dividing out a trigonometric factor and losing roots; using 2nπ for sine equations.

### IA.7.2 Principal solution

**Definition.** The **principal solution** of a trigonometric equation is the solution lying in the interval [0, 2π) (or the principal range of the function).

**Key facts**
1. sin θ = sin α ⇒ principal values α and π - α in [0, 2π).
2. cos θ = cos α ⇒ α and 2π - α.
3. tan θ = tan α ⇒ α and π + α.
4. General solutions: sin θ = sin α ⇒ θ = nπ + (-1)ⁿ α; cos θ = cos α ⇒ θ = 2nπ ± α; tan θ = tan α ⇒ θ = nπ + α.

**Rules**
- Convert to the form sin θ = sin α etc. then use the general formula.

**Worked example**
Principal solutions of sin θ = 1/2: α = π/6, so θ = π/6 and 5π/6.

**Common errors**
- Giving only one principal solution for sin or cos.
- Using degrees and radians together.

> **🧠 Mnemonic — general solutions**
> **"S-C-T": sin → nπ + (-1)ⁿα; cos → 2nπ ± α; tan → nπ + α**
> S — sin: nπ + (-1)ⁿα
> C — cos: 2nπ ± α
> T — tan: nπ + α
> *Why it sticks:* SCT: the three outcomes.

### IA.7.3 Solving equations reducible to standard form

**Definition.** Many trigonometric equations are reduced to sin x = k, cos x = k or tan x = k by factorisation, substitution or a trigonometric identity.

**Key facts**
1. Quadratic in sin x or cos x: factorise (e.g. 2sin²x - sin x - 1 = 0).
2. Equations of the form a cos x + b sin x = c: write as R cos(x - α) = c with R = √(a² + b²).
3. Use identities to convert to a single function.
4. Check solutions for extraneous roots (e.g. when dividing by an expression that may be zero).

**Rules**
- a cos x + b sin x = R cos(x - α), where R = √(a²+b²), tan α = b/a.

**Worked example**
Solve 2 sin²x + sin x - 1 = 0. (2 sin x - 1)(sin x + 1) = 0. sin x = 1/2 gives x = nπ + (-1)ⁿ π/6; sin x = -1 gives x = nπ + (-1)ⁿ(-π/2) = (4n - 1)π/2.

**Common errors**
- Dividing both sides by sin x and losing roots.
- Missing roots for sin x = -1.

### IA.7.4 Simple simultaneous trigonometric equations

**Definition.** Two equations in two unknowns (often x and y) involving trigonometric functions are solved by finding sums and differences of the angles.

**Key facts**
1. Example type: x + y = a, sin x = k sin y or sin x + sin y = m.
2. Use sum-to-product to convert; solve for x - y; then x and y by adding and subtracting.
3. Include general solutions with integers m, n.

**Rules**
- Solve for x + y and x - y, then x = ½[(x+y) + (x-y)], y = ½[(x+y) - (x-y)].

**Worked example**
Solve x + y = 2π/3, sin x = 2 sin y... (set y = 2π/3 - x): sin x = 2 sin(2π/3 - x) = 2[(√3/2)cos x + (1/2) sin x] = √3 cos x + sin x. So √3 cos x = 0, x = π/2, y = π/6.

**Common errors**
- Forgetting integers in the general solution.
- Not checking the given restriction.

## Paper IA — Unit 8: Inverse Trigonometric Functions

### IA.8.1 Domain, range and graphs of the inverse circular functions

**Definition.** The **inverse trigonometric functions** are obtained by restricting each trigonometric function to an interval where it is bijective and then inverting.

**Key facts**
1. sin⁻¹ x: domain [-1,1], range [-π/2, π/2].
2. cos⁻¹ x: domain [-1,1], range [0, π].
3. tan⁻¹ x: domain R, range (-π/2, π/2).
4. cot⁻¹ x: domain R, range (0, π).
5. sec⁻¹ x: domain |x|≥1, range [0, π] - {π/2}; cosec⁻¹ x: domain |x|≥1, range [-π/2, π/2] - {0}.
6. The graph of f⁻¹ is the reflection of f in y = x.

**Rules**
- Principal values: lie in the ranges above.

**Worked example**
Principal value of sin⁻¹(-1/2): -π/6 (in [-π/2, π/2]). cos⁻¹(-1/2) = 2π/3 (in [0, π]).

**Common errors**
- Writing sin⁻¹ x as 1/sin x.
- Giving an angle outside the principal range.

> **🧠 Mnemonic — ranges of inverse trig functions**
> **"S-T-C": sin⁻¹ and cosec⁻¹ in [-π/2,π/2]; cos⁻¹ and sec⁻¹ in [0,π]; tan⁻¹ and cot⁻¹ by half**
> sin⁻¹: [-π/2, π/2]
> cos⁻¹: [0, π]
> tan⁻¹: (-π/2, π/2)
> cot⁻¹: (0, π)
> *Why it sticks:* the 'co' functions use [0, π] (cos, cot).

### IA.8.2 Properties and identities of inverse trigonometric functions

**Definition.** Properties relate inverse functions to each other and to their arguments.

**Key facts**
1. sin⁻¹(sin x) = x for x in [-π/2, π/2]; sin(sin⁻¹ x) = x for x in [-1,1].
2. sin⁻¹ x + cos⁻¹ x = π/2; tan⁻¹ x + cot⁻¹ x = π/2 (x in R); sec⁻¹ x + cosec⁻¹ x = π/2.
3. sin⁻¹(-x) = -sin⁻¹ x; tan⁻¹(-x) = -tan⁻¹ x; cos⁻¹(-x) = π - cos⁻¹ x.
4. tan⁻¹ x + tan⁻¹ y = tan⁻¹[(x+y)/(1-xy)] if xy < 1; = π + tan⁻¹[(x+y)/(1-xy)] if xy > 1, x,y>0.
5. 2 tan⁻¹ x = sin⁻¹[2x/(1+x²)] = cos⁻¹[(1-x²)/(1+x²)] = tan⁻¹[2x/(1-x²)] (suitable ranges).

**Rules**
- Always check the range before simplifying sin⁻¹(sin x) or tan⁻¹(tan x).

**Worked example**
Prove tan⁻¹(1/2) + tan⁻¹(1/3) = π/4. xy = 1/6 < 1, so sum = tan⁻¹[(1/2+1/3)/(1-1/6)] = tan⁻¹[(5/6)/(5/6)] = tan⁻¹ 1 = π/4.

**Common errors**
- Using the formula without checking xy.
- Treating sin⁻¹(sin x) = x for all x.

> **🧠 Mnemonic — complementary identities**
> **"Co-pairs add to π/2": sin⁻¹ + cos⁻¹, tan⁻¹ + cot⁻¹, sec⁻¹ + cosec⁻¹**
> sin⁻¹ x + cos⁻¹ x = π/2
> tan⁻¹ x + cot⁻¹ x = π/2
> sec⁻¹ x + cosec⁻¹ x = π/2
> *Why it sticks:* each function and its co-function sum to a right angle.

### IA.8.3 Simplification and evaluation of inverse trigonometric expressions

**Definition.** Simplification uses substitution (x = tan θ, sin θ, cos θ) and identities, with careful treatment of ranges.

**Key facts**
1. For √(1 + x²): put x = tan θ; for √(1 - x²): put x = sin θ or cos θ; for √(x² - 1): x = sec θ.
2. tan⁻¹[(√(1+x²) - 1)/x] = ½ tan⁻¹ x.
3. sin⁻¹(3x - 4x³) = 3 sin⁻¹ x for |x| ≤ 1/2.
4. Evaluate expressions like sin(cos⁻¹ 3/5): draw a triangle; result 4/5.

**Rules**
- Choose the substitution that removes the radical; then apply the half- or double-angle formula.

**Worked example**
Evaluate cos(tan⁻¹ 3/4). Let θ = tan⁻¹(3/4), tan θ = 3/4, hypotenuse 5, so cos θ = 4/5.

**Common errors**
- Ignoring that θ must lie in the principal range.
- Making an algebra slip with the triangle sides.

### IA.8.4 Equations involving inverse trigonometric functions

**Definition.** To solve such an equation, take a trigonometric function of both sides or combine terms with identities, then verify the solution (extraneous roots are common).

**Key facts**
1. Typical: tan⁻¹ x + tan⁻¹ 2x = π/4.
2. Take tan of both sides; solve the resulting equation; reject roots that do not satisfy the original (domain/range).
3. Check the sign when squaring.

**Rules**
- Take the same function of both sides, then test the root in the original equation.

**Worked example**
Solve tan⁻¹ x + tan⁻¹ 2x = π/4. (3x)/(1 - 2x²) = 1 ⇒ 2x² + 3x - 1 = 0, so x = (-3 ± √17)/4. For the product 2x² < 1, x = (-3+√17)/4 ≈ 0.28 works; the other root gives negative values and is rejected.

**Common errors**
- Not verifying roots.
- Treating the sum formula without condition on xy.

## Paper IA — Unit 9: Hyperbolic Functions

### IA.9.1 Definition of the hyperbolic functions and their graphs

**Definition.** The **hyperbolic functions** are defined with the exponential function: sinh x = (eˣ - e⁻ˣ)/2, cosh x = (eˣ + e⁻ˣ)/2, tanh x = sinh x/cosh x, coth x = cosh x/sinh x, sech x = 1/cosh x, cosech x = 1/sinh x.

**Key facts**
1. Domain of sinh, cosh, tanh: R. sinh and tanh are odd; cosh is even.
2. Range: sinh R; cosh [1, ∞); tanh (-1, 1).
3. cosh x ≥ 1; sinh 0 = 0, cosh 0 = 1.
4. Graph of cosh x is the catenary (shape of a hanging cable).

**Rules**
- x = cosh t, y = sinh t lie on the hyperbola x² - y² = 1 (as cos, sin lie on the circle).

**Worked example**
sinh(ln 2) = (2 - 1/2)/2 = 3/4; cosh(ln 2) = (2 + 1/2)/2 = 5/4.

**Common errors**
- Thinking cosh x can be less than 1.
- Mixing sinh and sin.

> **🧠 Mnemonic — definitions**
> **"s-c: minus-plus": sinh has MINUS, cosh has PLUS**
> sinh x = (eˣ - e⁻ˣ)/2
> cosh x = (eˣ + e⁻ˣ)/2
> *Why it sticks:* sinh: s for subtract; cosh: c for combine.

### IA.9.2 Identities and their analogy with the circular functions

**Definition.** Hyperbolic identities resemble circular ones; **Osborn's rule** converts a circular identity to its hyperbolic form by changing the sign of every product (or implied product) of two sines.

**Key facts**
1. cosh² x - sinh² x = 1.
2. 1 - tanh² x = sech² x; coth² x - 1 = cosech² x.
3. sinh 2x = 2 sinh x cosh x; cosh 2x = cosh² x + sinh² x = 2cosh² x - 1 = 1 + 2sinh² x.
4. sinh(x ± y) = sinh x cosh y ± cosh x sinh y; cosh(x ± y) = cosh x cosh y ± sinh x sinh y.
5. Derivatives: d/dx sinh x = cosh x; d/dx cosh x = sinh x.

**Rules**
- Osborn's rule: replace cos by cosh, sin by sinh, and change the sign wherever sin² appears.

**Worked example**
From cos²x + sin²x = 1, Osborn's rule gives cosh² x - sinh² x = 1.

**Common errors**
- Writing cosh² x + sinh² x = 1.
- Forgetting the sign change in cosh(x + y) etc. (cosh(x+y) has + but cos(x+y) has -).

> **🧠 Mnemonic — Osborn's rule**
> **"Flip the sin-sin"**
> Replace cos → cosh, sin → sinh
> Change sign when two sines multiply
> *Why it sticks:* two sines flip the sign.

### IA.9.3 Inverse hyperbolic functions and their logarithmic forms

**Definition.** The **inverse hyperbolic functions** are expressed in logarithms because the hyperbolic functions are built from eˣ.

**Key facts**
1. sinh⁻¹ x = ln(x + √(x² + 1)), x in R.
2. cosh⁻¹ x = ln(x + √(x² - 1)), x ≥ 1.
3. tanh⁻¹ x = ½ ln[(1+x)/(1-x)], |x| < 1.
4. coth⁻¹ x = ½ ln[(x+1)/(x-1)], |x| > 1.
5. Derivation: put y = sinh⁻¹ x, x = sinh y = (eʸ - e⁻ʸ)/2; solve the quadratic in eʸ.

**Rules**
- Inverse hyperbolic = natural log of a root expression.

**Worked example**
sinh⁻¹ 1 = ln(1 + √2). cosh⁻¹ 5 = ln(5 + √24) = ln(5 + 2√6).

**Common errors**
- Using - in the root for cosh⁻¹ (the + root only for the principal value).
- Forgetting the domain x ≥ 1 for cosh⁻¹.

## Paper IA — Unit 10: Properties of Triangles

### IA.10.1 Sine rule, cosine rule, tangent rule and projection rule

**Formulas** (sides a, b, c opposite A, B, C; s = (a + b + c)/2; R circumradius)
- **Sine rule:** a/sin A = b/sin B = c/sin C = 2R.
- **Cosine rule:** a² = b² + c² − 2bc cos A; cos A = (b² + c² − a²)/(2bc).
- **Projection formula:** a = b cos C + c cos B (and cyclic).
- **Area** Δ = ½ab sin C = √(s(s − a)(s − b)(s − c)) (Heron).
- Also Δ = abc/(4R) = rs (r inradius). Napier's analogy: (a − b)/(a + b) = tan((A − B)/2) / tan((A + B)/2).

**Worked example.** a = 7, b = 8, c = 9: area by Heron.
1. s = 12.
2. Δ = √(12 × 5 × 4 × 3) = √720 = 12√5 ≈ 26.83 square units.

**Common errors.** Applying sine rule for SAS directly (use cosine rule first); a mismatch between the side and the opposite angle.

> **🧠 Mnemonic — Which rule when**
> **"ASA/AAS → Sine; SAS/SSS → Cosine"**
> Two angles known → use Sine rule
> Included angle (SAS) or all sides (SSS) → use Cosine rule
> *Why it sticks:* "S-S-S has no angle, so Cos(t) of the situation".


**Tangent rule (Napier's analogy).** tan((B - C)/2) = ((b - c)/(b + c)) cot(A/2), and similarly for the other pairs.

**Projection rule.** a = b cos C + c cos B, b = c cos A + a cos C, c = a cos B + b cos A.

**Cosine rule.** cos A = (b² + c² - a²)/(2bc). **Sine rule.** a/sin A = b/sin B = c/sin C = 2R.

> **🧠 Mnemonic — projection rule**
> **"Side = sum of projections of the other two on it"**
> a = b cos C + c cos B
> b = c cos A + a cos C
> c = a cos B + b cos A
> *Why it sticks:* drop a perpendicular on one side; its two parts add to that side.

### IA.10.2 Half-angle formulae and the area of a triangle

**Definition.** With semi-perimeter s = (a + b + c)/2, the half-angle formulae express sin(A/2), cos(A/2), tan(A/2) in sides, and give the area Δ.

**Key facts**
1. sin(A/2) = √[(s-b)(s-c)/(bc)]; cos(A/2) = √[s(s-a)/(bc)]; tan(A/2) = √[(s-b)(s-c)/(s(s-a))].
2. Heron's formula: Δ = √[s(s-a)(s-b)(s-c)].
3. Also Δ = ½ab sin C = ½bc sin A = ½ca sin B.
4. sin A = 2Δ/(bc).

**Rules**
- Δ = √[s(s-a)(s-b)(s-c)] = ½ bc sin A.

**Worked example**
Triangle with a=13, b=14, c=15: s=21; Δ = √[21·8·7·6] = √7056 = 84.

**Common errors**
- Using half the perimeter incorrectly (s is half).
- Mixing the sides in the formula for tan(A/2).

> **🧠 Mnemonic — half-angle ordering**
> **"s-a for cos, s-b s-c for sin"**
> cos(A/2): s(s-a)
> sin(A/2): (s-b)(s-c)
> tan(A/2) = sin/cos
> *Why it sticks:* sin has the two others, cos has s and own side.

### IA.10.3 In-radius, ex-radii and the circumradius

**Definition.** The **circumradius** R is the radius of the circumcircle; the **inradius** r of the incircle; the **ex-radii** r₁, r₂, r₃ of the three excircles.

**Key facts**
1. R = a/(2 sin A) = abc/(4Δ).
2. r = Δ/s = (s - a) tan(A/2) = 4R sin(A/2) sin(B/2) sin(C/2).
3. r₁ = Δ/(s - a), r₂ = Δ/(s - b), r₃ = Δ/(s - c).
4. r₁ = s tan(A/2); r₁ + r₂ + r₃ - r = 4R; 1/r = 1/r₁ + 1/r₂ + 1/r₃.
5. Δ = √(r r₁ r₂ r₃).

**Rules**
- r = Δ/s; r₁ = Δ/(s-a); R = abc/(4Δ).

**Worked example**
Triangle 13, 14, 15: Δ=84, s=21, r = 4, R = (13·14·15)/(336) = 2730/336 = 65/8, r₁ = 84/(21-13) = 10.5.

**Common errors**
- Confusing r with r₁.
- Using R = a/ sin A (missing the 2).

> **🧠 Mnemonic — radii formulas**
> **"R: abc/4Δ; r: Δ/s; r₁: Δ/(s-a)"**
> R = abc/(4Δ)
> r = Δ/s
> r₁ = Δ/(s-a)
> *Why it sticks:* Δ on top for all inner and ex radii.

### IA.10.4 Solution of triangles in the standard cases

**Definition.** To **solve a triangle** is to find all sides and angles from three suitable data. **Angle of elevation** is the angle above the horizontal to the line of sight; **angle of depression** is below it.

**Key facts**
1. Draw the figure; mark right angles; set up tan = height/distance.
2. Angles of elevation/depression from the same horizontal level are equal (alternate angles).
3. For two observations use two equations in two unknowns (h and distance).
4. Sum of angles of a triangle = 180°.

**Worked example.** From a point 30 m from the foot of a tower the elevation of the top is 60°. Find the height.
1. tan 60° = h/30.
2. h = 30√3 ≈ 51.96 m.

**Worked example 2.** From the top of a 50 m cliff the angle of depression of a boat is 30°. Distance: tan 30° = 50/d, d = 50√3 ≈ 86.6 m.

**Common errors.** Measuring the angle from the vertical; wrong triangle for two-observation problems; forgetting the observer's height.

### IA.10.5 Problems on heights and distances

**Definition.** Heights and distances use right-angled triangles and the sine/cosine rules with **angles of elevation** (above the horizontal) and **depression** (below the horizontal from the observer).

**Key facts**
1. Draw a clear figure and mark horizontal line, angle and heights.
2. Angle of elevation equals the angle of depression (alternate angles).
3. For two observations: set equations tan α = h/x and tan β = h/(x + d) and solve.

**Rules**
- Height h = d tan θ; if two stations a distance d apart: h = d / (cot α - cot β).

**Worked example**
From a point 30 m away the angle of elevation of a tower top is 60°. Height = 30 tan 60° = 30√3 ≈ 51.96 m.

**Common errors**
- Taking the observer's height as zero without being told.
- Confusing elevation and depression.

## Paper IB — Unit 1: Locus

### IB.1.1 Definition of a locus

**Definition.** The **locus** of a point is the path traced by a point that moves under a given geometric condition; its **equation** is satisfied by all points of the locus and by no other.

**Key facts**
1. Steps: take a general point P(x, y); translate the condition into an equation in x and y; simplify.
2. Distance: PQ = √((x₂ − x₁)² + (y₂ − y₁)²). Section formula (m : n internal): ((mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n)).
3. Standard loci: circle (constant distance from a point), perpendicular bisector (equidistant from two points), parabola, ellipse.

**Worked example.** Find the locus of a point equidistant from A(1, 2) and B(3, 4).
1. PA² = PB²: (x − 1)² + (y − 2)² = (x − 3)² + (y − 4)².
2. −2x + 1 − 4y + 4 = −6x + 9 − 8y + 16.
3. 4x + 4y − 20 = 0, so **x + y = 5**, the perpendicular bisector of AB.

**Common errors.** Not squaring both sides consistently; leaving the equation unsimplified; fixing P to a specific point.

### IB.1.2 Equation of a locus

**Definition.** The **equation of a locus** is the algebraic relation between x and y satisfied by every point of the locus and by no other point.

**Key facts**
1. Steps: take a general point P(x, y); write the given geometric condition; express it using distance, slope or section formulae; simplify.
2. Verify that a point satisfying the equation satisfies the condition.
3. Common loci: circle (constant distance from a point), perpendicular bisector (equidistant from two points), parabola, ellipse, hyperbola.

**Rules**
- Distance formula: d = √[(x₂-x₁)² + (y₂-y₁)²].

**Worked example**
Locus of a point equidistant from A(1,0) and B(-1,0): (x-1)² + y² = (x+1)² + y² ⇒ -2x = 2x ⇒ x = 0 (the y-axis).

**Common errors**
- Squaring and introducing extra points.
- Forgetting to state the locus equation clearly.

> **🧠 Mnemonic — steps to find a locus**
> **"P-C-S" — Point, Condition, Simplify**
> P — take a general Point (x, y)
> C — write the geometric Condition
> S — Simplify to a relation in x and y
> *Why it sticks:* PCS: Plot, Condition, Solve.

### IB.1.3 Finding the locus from a geometric condition

**Definition.** A locus is derived from a given geometric condition such as constant sum or ratio of distances, constant angle or area.

**Key facts**
1. Ratio condition PA : PB = k: square and simplify; k = 1 gives a line, k ≠ 1 a circle (Apollonius).
2. Constant distance from a line: parallel lines.
3. Sum of distances from two points constant: ellipse; difference constant: hyperbola.
4. Use parameter elimination when the point is given parametrically.

**Rules**
- PA² = k² PB² for ratio k.

**Worked example**
A(2,0), B(-2,0): locus of P with PA = 2·PB. (x-2)² + y² = 4[(x+2)² + y²] ⇒ x² - 4x + 4 + y² = 4x² + 16x + 16 + 4y² ⇒ 3x² + 3y² + 20x + 12 = 0, a circle.

**Common errors**
- Assuming every ratio locus is a line.
- Making algebraic errors on expansion.

### IB.1.4 Translation and change of axes of a locus

**Definition.** **Translation of axes** moves the origin to a point (h, k) without changing the direction of the axes; a locus equation is simplified by choosing new axes.

**Key facts**
1. If the new origin is (h, k): x = X + h, y = Y + k.
2. The equation of the locus in the new coordinates (X, Y) is obtained by substitution.
3. Shape, size and distances of the locus do not change; only its equation does.

**Rules**
- x = X + h; y = Y + k (old = new + origin).

**Worked example**
Shift the origin to (1, 2) in the locus x² + y² - 2x - 4y + 1 = 0: put x = X + 1, y = Y + 2: (X+1)² + (Y+2)² - 2(X+1) - 4(Y+2) + 1 = X² + Y² - 4 = 0, a circle of radius 2 at the new origin.

**Common errors**
- Substituting X = x + h (wrong sign).
- Changing the shape by mistake.

### IB.1.5 Rotation of axes of a locus

**Definition.** **Rotation of axes** turns both axes through an angle θ about the origin; coordinates change as x = X cos θ - Y sin θ, y = X sin θ + Y cos θ.

**Key facts**
1. Inverse: X = x cos θ + y sin θ, Y = -x sin θ + y cos θ.
2. x² + y² is unchanged by rotation (distance from origin).
3. Rotation is used to remove the xy term in a second-degree equation.

**Rules**
- x = X cos θ - Y sin θ; y = X sin θ + Y cos θ.

**Worked example**
Rotate through 45°: x - y = X(cos 45° - sin 45°) - Y(sin 45° + cos 45°) = -√2 Y, so the line x - y = 0 becomes Y = 0, i.e. the new X-axis.

**Common errors**
- Using the wrong sign in the rotation matrix.
- Forgetting that a rotation by θ clockwise is -θ.

## Paper IB — Unit 2: Transformation of Axes

### IB.2.1 Translation of axes and the transformed equation

**Definition.** Translation of axes: the origin is shifted to O'(h, k), axes remaining parallel.

**Key facts**
1. Relation: x = X + h, y = Y + k.
2. The transformed equation of a curve is found by substituting x and y.
3. Properties like distance between points and angles remain unchanged (invariants).

**Rules**
- For f(x, y) = 0, the new equation is f(X + h, Y + k) = 0.

**Worked example**
Transform y² - 4y - 8x + 12 = 0 with origin shifted to (1, 2): (Y+2)² - 4(Y+2) - 8(X+1) + 12 = Y² + 4Y + 4 - 4Y - 8 - 8X - 8 + 12 = Y² - 8X = 0, a parabola in standard form.

**Common errors**
- Substituting X = x + h.
- Mistaking translation for rotation.

> **🧠 Mnemonic — translation substitution**
> **"Old = New + Origin"**
> x = X + h
> y = Y + k
> *Why it sticks:* old coordinates equal new plus the shift.

### IB.2.2 Rotation of axes and the transformed equation

**Definition.** Rotation of axes through angle θ about the origin gives the transformed coordinates (X, Y).

**Key facts**
1. x = X cos θ - Y sin θ; y = X sin θ + Y cos θ.
2. Invariants under rotation: x² + y², a + b (coefficients of x², y² in the second-degree equation), h² - ab.
3. Choose θ to eliminate the xy-term: tan 2θ = 2h/(a - b).

**Rules**
- For ax² + 2hxy + by²: tan 2θ = 2h/(a - b) removes the cross term.

**Worked example**
Rotate xy = 1 through 45°: x = (X - Y)/√2, y = (X + Y)/√2; xy = (X² - Y²)/2 = 1 ⇒ X² - Y² = 2, a rectangular hyperbola.

**Common errors**
- Mixing up θ with 2θ.
- Not changing both x and y.

### IB.2.3 Removing the first-degree terms and the xy term

**Definition.** A second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 is simplified by translating to remove the first-degree terms and rotating to remove the xy term.

**Key facts**
1. Translation to the centre (h₀, k₀), solving ax + hy + g = 0 and hx + by + f = 0, removes the linear terms (central conics, h² ≠ ab).
2. Rotation by θ with tan 2θ = 2h/(a - b) removes xy.
3. Order: translate first, then rotate (or vice versa), giving the standard form.

**Rules**
- Centre: solve ax + hy + g = 0, hx + by + f = 0.

**Worked example**
For x² + y² - 4x - 6y + 9 = 0, the centre from 2x - 4 = 0, 2y - 6 = 0 is (2, 3). Translating gives X² + Y² = 4.

**Common errors**
- Rotating first and forgetting the translation.
- Assuming a centre exists for a parabola (h² = ab).

### IB.2.4 Combined transformations of axes

**Definition.** A **combined transformation** translates the origin to (h, k) and then rotates through θ: x = h + X cos θ - Y sin θ, y = k + X sin θ + Y cos θ.

**Key facts**
1. The combination first shifts then turns; the reverse order gives a different (h', k').
2. Used to bring any conic to its standard form.
3. All distances and the shape of the curve remain unchanged.

**Rules**
- x = h + X cos θ - Y sin θ; y = k + X sin θ + Y cos θ.

**Worked example**
Origin shifted to (1, 2), axes then rotated through 90°: a point with new coordinates (X, Y) = (1, 0) has x = 1 + 1·0 - 0 = 1 and y = 2 + 1·1 + 0 = 3, i.e. the point (1, 3).

**Common errors**
- Reversing the order of the two operations.
- Forgetting that the transformed equation has fewer terms.

## Paper IB — Unit 3: The Straight Line

### IB.3.1 Forms of the equation of a line — slope-intercept, point-slope, two-point, intercept, normal, symmetric and parametric

**Forms of the equation**

| Form | Equation |
|---|---|
| Slope-intercept | y = mx + c |
| Point-slope | y − y₁ = m(x − x₁) |
| Two-point | (y − y₁)/(y₂ − y₁) = (x − x₁)/(x₂ − x₁) |
| Intercept | x/a + y/b = 1 |
| Normal (perpendicular) | x cos α + y sin α = p |
| General | Ax + By + C = 0 (slope −A/B) |
| Parametric/symmetric | (x − x₁)/cos θ = (y − y₁)/sin θ = r |

**Formulas**
- Slope m = tan θ = (y₂ − y₁)/(x₂ − x₁).
- Parallel: m₁ = m₂; perpendicular: m₁ m₂ = −1.
- **Angle between lines:** tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.
- **Distance of point (x₁, y₁) from Ax + By + C = 0:** d = |Ax₁ + By₁ + C| / √(A² + B²).
- **Distance between parallel lines** Ax + By + C₁ = 0 and Ax + By + C₂ = 0: d = |C₁ − C₂| / √(A² + B²) (coefficients of x and y must match).

**Worked example.** Find the distance of (3, 4) from 3x + 4y − 5 = 0. d = |9 + 16 − 5|/5 = 20/5 = 4.

**Worked example 2.** Angle between y = 2x + 1 and y = 3x − 2: tan θ = |(2 − 3)/(1 + 6)| = 1/7.

**Common errors.** Using the parallel-line distance formula without matching coefficients; sign mistakes in the slope −A/B; forgetting the absolute value; missing that a vertical line has no slope.

> **🧠 Mnemonic — Forms of a line**
> **"SPITNG — Slope, Point, Intercept, Two-point, Normal, General"**
> S — Slope-intercept; P — Point-slope; I — Intercept; T — Two-point; N — Normal; G — General
> *Why it sticks:* "Spitting" with a G at the end; the list runs from simplest to most abstract.


**Forms summary.** Slope-intercept: y = mx + c. Point-slope: y - y₁ = m(x - x₁). Two-point: (y - y₁)/(y₂ - y₁) = (x - x₁)/(x₂ - x₁). Intercept: x/a + y/b = 1. Normal: x cos α + y sin α = p. Symmetric: (x - x₁)/cos θ = (y - y₁)/sin θ = r. Parametric: x = x₁ + r cos θ, y = y₁ + r sin θ.

> **🧠 Mnemonic — forms of a straight line**
> **"S-P-T-I-N-S-P"**
> S — Slope-intercept
> P — Point-slope
> T — Two-point
> I — Intercept
> N — Normal
> S — Symmetric
> P — Parametric
> *Why it sticks:* SPTINSP lists the seven forms in order.

### IB.3.2 Angle between two lines; conditions for parallel and perpendicular lines

**Definition.** If two lines have slopes m₁ and m₂, the acute angle θ between them satisfies tan θ = |(m₁ - m₂)/(1 + m₁m₂)|.

**Key facts**
1. Parallel: m₁ = m₂ (a₁/a₂ = b₁/b₂).
2. Perpendicular: m₁m₂ = -1 (a₁a₂ + b₁b₂ = 0).
3. For lines a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0, m = -a/b.
4. If 1 + m₁m₂ = 0, the lines are perpendicular (angle 90°).

**Rules**
- tan θ = |(m₁ - m₂)/(1 + m₁m₂)|.

**Worked example**
Angle between y = 2x + 1 and y = 3x - 2: tan θ = |(2-3)/(1+6)| = 1/7, so θ = tan⁻¹(1/7).

**Common errors**
- Forgetting the absolute value for the acute angle.
- Using m = a/b instead of -a/b.

> **🧠 Mnemonic — slope conditions**
> **"Parallel = same, Perp = product -1"**
> Parallel: m₁ = m₂
> Perpendicular: m₁ m₂ = -1
> *Why it sticks:* one rule per relation.

### IB.3.3 Distance from a point to a line

**Definition.** The **perpendicular distance** of point (x1, y1) from line Ax + By + C = 0 is the length of the perpendicular from the point to the line.

**Rules**
1. d = |A x1 + B y1 + C| / sqrt(A² + B²).
2. Distance between parallel lines Ax + By + C1 = 0 and Ax + By + C2 = 0: d = |C1 − C2| / sqrt(A² + B²) (coefficients of x and y must be the same first).

**Worked example.** Distance of (2, 3) from 3x + 4y − 5 = 0: |6 + 12 − 5| / sqrt(9 + 16) = 13/5 = 2.6.

**Common errors**
- Forgetting the modulus or the square root.
- Using parallel-line formula when coefficients of x, y have not been equalised.

### IB.3.4 The point of intersection of two lines

**Definition.** Two non-parallel lines meet at exactly one point, found by solving their equations simultaneously.

**Key facts**
1. Method: eliminate one variable or use Cramer's rule: x = (b₁c₂ - b₂c₁)/(a₁b₂ - a₂b₁), y = (c₁a₂ - c₂a₁)/(a₁b₂ - a₂b₁).
2. Parallel lines (a₁b₂ = a₂b₁) do not intersect; coincident lines have infinitely many common points.
3. The point of intersection can be used to write the equation of lines through it.

**Rules**
- a₁b₂ - a₂b₁ ≠ 0 ⇒ unique intersection.

**Worked example**
Intersection of 2x + 3y = 7 and x - y = 1: from the second, x = y + 1; 2y + 2 + 3y = 7; y = 1, x = 2. Point (2, 1).

**Common errors**
- Solving incorrectly with sign errors.
- Ignoring the case of parallel lines.

### IB.3.5 Concurrency of three lines

**Definition.** Three or more lines are **concurrent** if they pass through one common point.

**Key facts**
1. Lines a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0, a₃x + b₃y + c₃ = 0 are concurrent iff the determinant of their coefficients is zero.
2. Alternative: find the intersection of two lines and substitute in the third.
3. Concurrent lines in a triangle: medians (centroid), altitudes (orthocentre), perpendicular bisectors (circumcentre), angle bisectors (incentre).
4. Centroid = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).

**Worked example.** Show x + y − 3 = 0, 2x − y = 0 and x − 2y + 3 = 0 are concurrent.
1. Add first two: 3x = 3, x = 1, y = 2.
2. Third: 1 − 4 + 3 = 0 ✓. They meet at (1, 2).

**Common errors.** Checking only two of the three lines; sign errors when solving.

### IB.3.6 Family of lines

**Definition.** A **family of lines** is a set of lines sharing a common property, described by an equation with a parameter.

**Key facts**
1. Lines through the intersection of L₁ = 0 and L₂ = 0: **L₁ + λL₂ = 0**.
2. Lines parallel to ax + by + c = 0: ax + by + k = 0.
3. Lines perpendicular to ax + by + c = 0: bx − ay + k = 0.
4. Determine λ (or k) from one extra condition.

**Worked example.** Find the line through the intersection of x + y = 4 and x − y = 2 and through (0, 0).
1. (x + y − 4) + λ(x − y − 2) = 0.
2. Origin: −4 − 2λ = 0, λ = −2.
3. x + y − 4 − 2x + 2y + 4 = 0 → **−x + 3y = 0**, i.e. x = 3y.

**Common errors.** Solving for the intersection when a family approach is quicker; wrong sign in the perpendicular family.

## Paper IB — Unit 4: Pair of Straight Lines

### IB.4.1 The homogeneous second-degree equation — pair of lines through the origin

**Definition.** The equation **ax² + 2hxy + by² = 0** (homogeneous second degree) represents a pair of straight lines through the origin.

**Formulas**
- Lines: y = m₁x and y = m₂x with m₁ + m₂ = −2h/b, m₁m₂ = a/b.
- **Angle between them:** tan θ = |2√(h² − ab)/(a + b)|.
- Real distinct lines if h² > ab; coincident if h² = ab; imaginary (only the origin) if h² < ab.
- Perpendicular if a + b = 0; coincident or parallel when h² = ab.
- **General second-degree** ax² + 2hxy + by² + 2gx + 2fy + c = 0 represents a pair of lines iff **abc + 2fgh − af² − bg² − ch² = 0** (the determinant of the matrix [[a, h, g],[h, b, f],[g, f, c]] is zero).
- Angle between the pair: same formula as above.
- Pair of lines through (α, β): replace x by x − α, y by y − β.

**Worked example.** Find the angle between 2x² + 5xy + 3y² = 0. a = 2, 2h = 5 (h = 5/2), b = 3. h² − ab = 25/4 − 6 = 1/4. tan θ = |2 × (1/2)/5| = 1/5.

**Worked example 2.** Is x² − 5xy + 6y² + x − 2y = 0 a pair of lines? Factor the quadratic part: (x − 2y)(x − 3y) + (x − 2y) = (x − 2y)(x − 3y + 1) = 0 → lines x − 2y = 0 and x − 3y + 1 = 0. Yes.

**Common errors.** Taking h as the coefficient of xy (it is half); forgetting the 2 in 2√(h² − ab); applying the angle formula to non-homogeneous equations.

### IB.4.2 Angle between the pair of lines

**Definition.** For the pair ax² + 2hxy + by² = 0, the acute angle θ between the lines satisfies tan θ = |2√(h² - ab)/(a + b)|.

**Key facts**
1. Derive from y = m₁x, y = m₂x: m₁ + m₂ = -2h/b, m₁m₂ = a/b.
2. Real and distinct lines if h² > ab; coincident if h² = ab; imaginary (only the origin) if h² < ab.
3. If a + b = 0 the lines are perpendicular.

**Rules**
- tan θ = |2√(h² - ab)/(a + b)|.

**Worked example**
For 3x² + 10xy + 3y² = 0: h = 5, a = b = 3; h² - ab = 25 - 9 = 16; tan θ = |2·4/6| = 4/3, θ = tan⁻¹(4/3).

**Common errors**
- Using h instead of 2h in the formula.
- Forgetting that real lines need h² ≥ ab.

### IB.4.3 Conditions for perpendicular and coincident lines

**Definition.** The pair ax² + 2hxy + by² = 0 represents **perpendicular lines** iff a + b = 0 and **coincident lines** iff h² = ab.

**Key facts**
1. Perpendicular: sum of coefficients of x² and y² is zero.
2. Coincident: perfect square, e.g. (px + qy)² = 0.
3. Distinct real lines: h² > ab. No real lines: h² < ab.

**Rules**
- a + b = 0 ⇒ perpendicular; h² = ab ⇒ coincident.

**Worked example**
x² - y² = 0 has a + b = 1 - 1 = 0 ⇒ the lines y = ±x are perpendicular. x² - 2xy + y² = 0 has h = -1, h² = 1 = ab ⇒ coincident lines (x - y)² = 0.

**Common errors**
- Confusing a + b = 0 with h = 0.
- Forgetting the case h² = ab.

> **🧠 Mnemonic — conditions**
> **"Sum zero = perp; Square = coincide"**
> Perpendicular: a + b = 0
> Coincident: h² = ab
> *Why it sticks:* two quick tests.

### IB.4.4 Bisectors of the angles between a pair of lines

**Definition.** The **angle bisectors** of ax² + 2hxy + by² = 0 are given by (x² - y²)/(a - b) = xy/h.

**Key facts**
1. There are two mutually perpendicular bisectors (internal and external).
2. If a = b the bisectors are x² - y² = 0, i.e. y = ±x.
3. If h = 0 and a ≠ b, the bisectors are the coordinate axes (xy = 0).

**Rules**
- (x² - y²)/(a - b) = xy/h, i.e. h(x² - y²) = (a - b)xy.

**Worked example**
For 2x² + 5xy + 2y² = 0, a = b = 2, so h(x² - y²) = 0, giving x² - y² = 0, so the bisectors are y = x and y = -x.

**Common errors**
- Writing a + b instead of a - b.
- Missing the fact that the two bisectors are perpendicular.

### IB.4.5 The general second-degree equation representing a pair of lines

**Definition.** The equation ax² + 2hxy + by² + 2gx + 2fy + c = 0 represents a **pair of straight lines** iff Δ = abc + 2fgh - af² - bg² - ch² = 0 (the determinant |a h g; h b f; g f c| = 0).

**Key facts**
1. Condition: abc + 2fgh - af² - bg² - ch² = 0 and h² ≥ ab.
2. The pair intersects at a point found from ax + hy + g = 0, hx + by + f = 0.
3. Parallel lines occur when h² = ab and the Δ = 0 condition holds.

**Rules**
- Δ = abc + 2fgh - af² - bg² - ch² = 0.

**Worked example**
Show x² - y² - 2x + 2y = 0 is a pair of lines. Here a = 1, b = -1, c = 0, h = 0, g = -1, f = 1. Δ = abc + 2fgh - af² - bg² - ch² = 0 + 0 - 1 + 1 - 0 = 0. So it is a pair; indeed it factorises as (x - y)(x + y - 2) = 0.

**Common errors**
- Forgetting the factor 2 when reading h, g, f.
- Neglecting the h² ≥ ab condition.

### IB.4.6 Point of intersection of the pair of lines

**Definition.** The two lines of a pair meet at the point (x₀, y₀) where the partial derivatives vanish: ax + hy + g = 0 and hx + by + f = 0.

**Key facts**
1. Solve the two linear equations: x₀ = (hf - bg)/(ab - h²), y₀ = (gh - af)/(ab - h²).
2. If h² = ab, the lines are parallel (or coincident) and there is no finite intersection.
3. After finding the point, translate the origin to it to reduce the pair to the homogeneous form.

**Rules**
- x₀ = (hf - bg)/(ab - h²); y₀ = (gh - af)/(ab - h²).

**Worked example**
For (x - y)(x + y - 2) = x² - y² - 2x + 2y = 0: a = 1, b = -1, h = 0, g = -1, f = 1. x₀ = (hf - bg)/(ab - h²) = (0 - 1)/(-1) = 1; y₀ = (gh - af)/(ab - h²) = (0 - 1)/(-1) = 1. The lines meet at (1, 1); check: x - y = 0 and x + y = 2 at (1, 1).

**Common errors**
- Using g in the place of f.
- Dividing by ab + h² instead of ab - h².

### IB.4.7 Homogenisation — the pair joining the origin to the points of intersection of a line and a curve

**Definition.** **Homogenisation** combines a curve and a line lx + my = n so that the resulting second-degree equation is homogeneous; it then represents the pair of lines joining the origin to the intersection points.

**Key facts**
1. Write the curve S = 0 and the line in the form (lx + my)/n = 1.
2. Replace every non-homogeneous term in S by multiplying with a suitable power of (lx + my)/n to make all terms second degree.
3. The resulting equation is a pair of lines through the origin.

**Rules**
- Replace 1 by (lx + my)/n in the curve equation.

**Worked example**
Curve x² + y² + 2x + 2y = 0, line x + y = 1: homogenise: x² + y² + (2x + 2y)(x + y) = 0 ⇒ 3x² + 4xy + 3y² = 0.

**Common errors**
- Replacing 1 only once for the first-degree term but not constant term.
- Forgetting to check the line is not through the origin (n ≠ 0).

## Paper IB — Unit 5: Three-Dimensional Coordinates

### IB.5.1 Coordinates in space

**Definition.** In three dimensions the position of a point is given by (x, y, z) with respect to three mutually perpendicular axes X, Y, Z meeting at the origin O. They form the **XY-, YZ-, ZX-planes**, which divide space into **eight octants**.

**Key facts**
1. Origin (0, 0, 0); a point on the x-axis is (a, 0, 0); in the XY-plane (x, y, 0).
2. z = 0 is the XY-plane; x = 0 the YZ-plane; y = 0 the ZX-plane.
3. Signs of (x, y, z) fix the octant; the first octant is (+, +, +).

**Rules**
1. Distance between P(x1, y1, z1) and Q(x2, y2, z2): PQ = sqrt[(x2 − x1)² + (y2 − y1)² + (z2 − z1)²].
2. Distance of P from origin = sqrt(x² + y² + z²).
3. Section formula (internal, ratio m:n): ((m x2 + n x1)/(m + n), (m y2 + n y1)/(m + n), (m z2 + n z1)/(m + n)). Midpoint: take averages. Centroid of a triangle: average of the three vertices.

**Worked example.** Distance between (1, 2, 3) and (4, 6, 15): sqrt(9 + 16 + 144) = sqrt169 = 13. Midpoint = (2.5, 4, 9).

**Common errors**
- Forgetting the z-term in the distance formula.
- Mixing m and n in the section formula (m goes with the second point's coordinates).

### IB.5.2 Distance between two points in space

**Definition.** The distance between P(x₁, y₁, z₁) and Q(x₂, y₂, z₂) is PQ = √[(x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²].

**Key facts**
1. Distance of P(x, y, z) from the origin = √(x² + y² + z²).
2. Distances from the axes: x-axis √(y²+z²), y-axis √(x²+z²), z-axis √(x²+y²).
3. Used to test collinearity and shape (equilateral, right-angled).

**Rules**
- PQ² = Δx² + Δy² + Δz².

**Worked example**
A(1,2,3), B(4,6,3): AB = √(9 + 16 + 0) = 5.

**Common errors**
- Omitting the z-term.
- Forgetting to take the square root.

### IB.5.3 Section formula

**Definition.** If P divides the line joining A(x₁, y₁, z₁) and B(x₂, y₂, z₂) in ratio m : n internally, P = ((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n), (mz₂ + nz₁)/(m+n)).

**Key facts**
1. External division: replace n by -n.
2. Mid-point: ((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2).
3. The ratio in which the xy-plane divides AB is -z₁ : z₂ (similarly for others).

**Rules**
- Internal: (m B + n A)/(m + n). External: (m B - n A)/(m - n).

**Worked example**
Ratio in which the xy-plane divides A(1,2,3) and B(2,4,-6): on the plane z = 0, so (m(-6) + n(3))/(m + n) = 0 ⇒ 6m = 3n ⇒ m : n = 1 : 2 (internal).

**Common errors**
- Interchanging m and n.
- Using the formula in two dimensions only.

### IB.5.4 Centroid of a triangle and of a tetrahedron

**Definition.** The **centroid** of triangle ABC is G = ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3, (z₁+z₂+z₃)/3); for tetrahedron ABCD, divide by 4.

**Key facts**
1. The centroid divides each median in the ratio 2 : 1 from the vertex.
2. For a tetrahedron the centroid is the mean of the four vertices; it divides the line from a vertex to the centroid of the opposite face in the ratio 3 : 1.
3. If G is known, a missing vertex can be found.

**Rules**
- G(triangle) = (ΣA)/3; G(tetrahedron) = (ΣA)/4.

**Worked example**
Triangle (1,2,3), (3,4,5), (5,6,7): G = (9/3, 12/3, 15/3) = (3, 4, 5).

**Common errors**
- Dividing by 2 instead of 3.
- Confusing centroid with circumcentre.

### IB.5.5 Translation of axes in three dimensions

**Definition.** If the origin is moved to O'(h, k, l) with axes parallel, a point P(x, y, z) has new coordinates (X, Y, Z) = (x - h, y - k, z - l).

**Key facts**
1. x = X + h, y = Y + k, z = Z + l.
2. Distances, direction cosines and angles do not change.
3. Used to simplify the equation of a surface.

**Rules**
- X = x - h; Y = y - k; Z = z - l.

**Worked example**
With new origin (1, 2, 3), P(4, 6, 8) has new coordinates (3, 4, 5).

**Common errors**
- Adding instead of subtracting.
- Thinking directions change.

## Paper IB — Unit 6: Direction Cosines and Direction Ratios

### IB.6.1 Direction cosines and direction ratios of a line

**Definition.** If a vector makes angles α, β, γ with the x, y, z axes, **l = cos α, m = cos β, n = cos γ** are its **direction cosines**. **Direction ratios** are any numbers a, b, c proportional to l, m, n.

**Formulas**
- l² + m² + n² = 1.
- For a = xî + yĵ + zk̂: l = x/|a|, m = y/|a|, n = z/|a|.
- Direction ratios (x, y, z); then l = a/√(a² + b² + c²), etc.
- Unit vector = lî + mĵ + nk̂.
- Direction ratios of the line through two points: (x₂ − x₁, y₂ − y₁, z₂ − z₁).

**Worked example.** Direction cosines of a = 2î − 3ĵ + 6k̂: |a| = 7; l = 2/7, m = −3/7, n = 6/7. Check: 4/49 + 9/49 + 36/49 = 1 ✓.

**Common errors.** Believing direction ratios are unique (they are only proportional); forgetting the sum of squares = 1.

### IB.6.2 Relation between direction cosines and direction ratios

**Definition.** If direction ratios are a, b, c, the direction cosines are l = a/√(a²+b²+c²), m = b/√(...), n = c/√(...).

**Key facts**
1. l² + m² + n² = 1 always.
2. Direction ratios are proportional to the direction cosines and are not unique (a, b, c) → (ka, kb, kc).
3. Direction cosines of the line through P(x₁,y₁,z₁), Q(x₂,y₂,z₂) are proportional to (x₂-x₁, y₂-y₁, z₂-z₁).
4. Axes: x-axis (1,0,0), y-axis (0,1,0), z-axis (0,0,1).

**Rules**
- l = ±a/√(a²+b²+c²) with the sign fixed by direction.

**Worked example**
DRs (2, -1, 2): √(4+1+4) = 3; DCs (2/3, -1/3, 2/3).

**Common errors**
- Forgetting that DCs are unique up to sign only.
- Taking DCs without normalising.

> **🧠 Mnemonic — DR to DC**
> **"Divide by the length"**
> l = a/√Σa²
> m = b/√Σa²
> n = c/√Σa²
> *Why it sticks:* normalise each ratio.

### IB.6.3 Angle between two lines in space

**Definition.** If two lines have direction cosines (l₁, m₁, n₁) and (l₂, m₂, n₂), the angle between them satisfies cos θ = l₁l₂ + m₁m₂ + n₁n₂.

**Key facts**
1. With direction ratios: cos θ = (a₁a₂ + b₁b₂ + c₁c₂)/(√(a₁²+b₁²+c₁²) √(a₂²+b₂²+c₂²)).
2. sin θ = √[(m₁n₂ - m₂n₁)² + (n₁l₂ - n₂l₁)² + (l₁m₂ - l₂m₁)²].

**Rules**
- cos θ = l₁l₂ + m₁m₂ + n₁n₂.

**Worked example**
DRs (1,1,0) and (0,1,1): cos θ = 1/(√2·√2) = 1/2, θ = 60°.

**Common errors**
- Using DRs without dividing by the lengths.
- Forgetting that the angle may be acute or obtuse.

### IB.6.4 Conditions for perpendicular and parallel lines

**Definition.** Two lines with direction ratios (a₁,b₁,c₁) and (a₂,b₂,c₂) are **perpendicular** iff a₁a₂ + b₁b₂ + c₁c₂ = 0 and **parallel** iff a₁/a₂ = b₁/b₂ = c₁/c₂.

**Key facts**
1. Parallel lines have equal (or opposite) direction cosines.
2. Perpendicular lines have zero dot product of direction ratios.
3. The condition for coplanarity of lines is different (uses a determinant).

**Rules**
- Perpendicular: Σ a₁a₂ = 0; Parallel: ratios equal.

**Worked example**
Lines with DRs (2, 3, -1) and (1, -1, 1): 2 - 3 - 1 = -2 ≠ 0, not perpendicular; (1,-1,-1) and (2,3,-1): 2 - 3 + 1 = 0, perpendicular.

**Common errors**
- Mixing up the tests for parallel and perpendicular.
- Using signs incorrectly.

### IB.6.5 Projection of a line segment

**Definition.** The **projection** of the segment joining P(x₁,y₁,z₁) and Q(x₂,y₂,z₂) on a line with direction cosines (l, m, n) is l(x₂-x₁) + m(y₂-y₁) + n(z₂-z₁).

**Key facts**
1. Projection on the x-axis: x₂-x₁; y-axis: y₂-y₁; z-axis: z₂-z₁.
2. Length of a segment = √(sum of squares of its projections on the axes).
3. Projection can be negative (direction opposite to the line).

**Rules**
- Projection = l(Δx) + m(Δy) + n(Δz).

**Worked example**
PQ from (1,2,3) to (3,5,9) on a line with DCs (2/7, 3/7, 6/7): 2(2)/7 + 3(3)/7 + 6(6)/7 = (4 + 9 + 36)/7 = 7.

**Common errors**
- Using DRs without normalisation.
- Forgetting the sign.

## Paper IB — Unit 7: The Plane

### IB.7.1 Equation of a plane — general form

**Definition.** A **plane** is a surface such that the line joining any two of its points lies completely on it. Its general equation is ax + by + cz + d = 0, with (a, b, c) the direction ratios of the normal.

**Key facts**
1. A first-degree equation in x, y, z represents a plane.
2. The normal to the plane has DRs (a, b, c).
3. Planes: yz-plane x = 0, zx-plane y = 0, xy-plane z = 0.
4. Plane through (x₁,y₁,z₁) with normal DRs (a,b,c): a(x - x₁) + b(y - y₁) + c(z - z₁) = 0.

**Rules**
- ax + by + cz + d = 0.

**Worked example**
Plane through (1, 2, 3) with normal (2, -1, 4): 2(x-1) - (y-2) + 4(z-3) = 0 ⇒ 2x - y + 4z - 12 = 0.

**Common errors**
- Using the point's coordinates as the normal.
- Dropping d.

### IB.7.2 Equation of a plane — normal form

**Definition.** The **normal form** of a plane is lx + my + nz = p, where (l, m, n) are the direction cosines of the unit normal and p is the perpendicular distance of the plane from the origin.

**Key facts**
1. Convert ax + by + cz + d = 0 (with d < 0 after moving) by dividing by ±√(a²+b²+c²) so that p > 0.
2. p = |d|/√(a²+b²+c²).
3. This form helps find the distance from the origin.

**Rules**
- lx + my + nz = p with l² + m² + n² = 1, p ≥ 0.

**Worked example**
2x + 3y + 6z = 14: √(4+9+36) = 7; normal form (2/7)x + (3/7)y + (6/7)z = 2. So p = 2.

**Common errors**
- Not normalising.
- Having p negative.

### IB.7.3 Equation of a plane — intercept form

**Definition.** If a plane cuts the axes at (a,0,0), (0,b,0), (0,0,c), its **intercept form** is x/a + y/b + z/c = 1.

**Key facts**
1. The intercepts are found by putting two coordinates zero.
2. The plane ax + by + cz = d has intercepts d/a, d/b, d/c.
3. A plane through the origin has no intercept form.

**Rules**
- x/a + y/b + z/c = 1.

**Worked example**
Plane 2x + 3y + 6z = 12 ⇒ x/6 + y/4 + z/2 = 1; intercepts 6, 4, 2.

**Common errors**
- Using the intercept form for planes through the origin.
- Mixing coefficient and intercept.

### IB.7.4 Equation of a plane through three points

**Definition.** The plane through A(x₁,y₁,z₁), B(x₂,y₂,z₂), C(x₃,y₃,z₃) is given by the determinant equation |x-x₁ y-y₁ z-z₁; x₂-x₁ y₂-y₁ z₂-z₁; x₃-x₁ y₃-y₁ z₃-z₁| = 0.

**Key facts**
1. Equivalent: the normal is AB × AC.
2. The points must be non-collinear.
3. If three points are collinear, there are infinitely many planes.

**Rules**
- Normal = AB × AC; then use point-normal form.

**Worked example**
Plane through (1,0,0), (0,1,0), (0,0,1): intercept form gives x + y + z = 1.

**Common errors**
- Using collinear points.
- Subtracting incorrectly.

### IB.7.5 Angle between two planes

**Definition.** The angle between two planes is the angle between their normals: cos θ = |a₁a₂ + b₁b₂ + c₁c₂|/(√(a₁²+b₁²+c₁²) √(a₂²+b₂²+c₂²)).

**Key facts**
1. Perpendicular planes: a₁a₂ + b₁b₂ + c₁c₂ = 0.
2. Parallel planes: a₁/a₂ = b₁/b₂ = c₁/c₂.
3. The two planes may also be taken as the acute angle by using the absolute value.

**Rules**
- cos θ = |n₁·n₂|/(|n₁||n₂|).

**Worked example**
Planes x + y + z = 1 and x - y = 0: n₁ = (1,1,1), n₂ = (1,-1,0): n₁·n₂ = 0, so the planes are perpendicular.

**Common errors**
- Forgetting the absolute value.
- Using the points rather than the normals.

### IB.7.6 Distance from a point to a plane

**Definition.** The perpendicular distance of P(x₁,y₁,z₁) from the plane ax + by + cz + d = 0 is |ax₁ + by₁ + cz₁ + d|/√(a²+b²+c²).

**Key facts**
1. Distance between parallel planes ax + by + cz + d₁ = 0 and ax + by + cz + d₂ = 0 is |d₁ - d₂|/√(a²+b²+c²).
2. The sign of the numerator tells which side of the plane the point lies on.
3. Use the formula to find the length of the perpendicular from a point.

**Rules**
- D = |ax₁ + by₁ + cz₁ + d| / √(a²+b²+c²).

**Worked example**
Distance of (1,2,3) from 2x + 3y + 6z - 1 = 0: |2 + 6 + 18 - 1|/7 = 25/7.

**Common errors**
- Omitting d.
- Forgetting the modulus.

### IB.7.7 The plane through the intersection of two planes

**Definition.** The equation of any plane through the line of intersection of P₁: a₁x + b₁y + c₁z + d₁ = 0 and P₂: a₂x + b₂y + c₂z + d₂ = 0 is P₁ + λP₂ = 0.

**Key facts**
1. λ is determined by one more condition (a point, or being parallel/perpendicular to a given plane).
2. If the plane is parallel to the x-axis, the coefficient of x must vanish, etc.

**Rules**
- P₁ + λ P₂ = 0.

**Worked example**
Plane through the intersection of x + y + z = 1 and 2x + 3y - z = 4 and passing through the origin: (x+y+z-1) + λ(2x+3y-z-4) = 0. Put (0,0,0): -1 - 4λ = 0, λ = -1/4. Plane: 4(x+y+z-1) - (2x+3y-z-4) = 0 ⇒ 2x + y + 5z = 0.

**Common errors**
- Using the same λ for all problems.
- Not rewriting both planes in the form = 0.

## Paper IB — Unit 8: Limits and Continuity

### IB.8.1 Intervals and neighbourhoods

**Definition.** An **interval** is a subset of R containing every real number between two endpoints. Open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b]. A **neighbourhood** of a point a is an open interval (a − δ, a + δ), δ > 0, i.e. |x − a| < δ. A **deleted neighbourhood** excludes a itself: 0 < |x − a| < δ.

**Key facts**
1. Length of any interval with endpoints a < b is b − a.
2. Infinite intervals: (a, ∞), [a, ∞), (−∞, b), (−∞, b], (−∞, ∞) = R. ∞ is never included (always a round bracket).
3. |x − a| < δ ⇔ a − δ < x < a + δ.

**Worked example.** Write |x − 3| ≤ 2 as an interval.
1. −2 ≤ x − 3 ≤ 2.
2. Add 3: 1 ≤ x ≤ 5, so x ∈ [1, 5].

**Common errors.** Using a square bracket next to ∞; reading (2, 5) as including 2; mixing the order of inequalities when multiplying by a negative number.

### IB.8.2 The concept of a limit

**Definition.** The limit of f(x) as x → a is L, written **lim(x→a) f(x) = L**, if f(x) can be made arbitrarily close to L by taking x sufficiently close to a (x ≠ a).

**Key facts**
1. The limit depends on values near a, not on f(a) itself.
2. The limit, if it exists, is unique.
3. The formal (ε–δ) form: for every ε > 0 there exists δ > 0 such that 0 < |x − a| < δ ⇒ |f(x) − L| < ε.
4. Direct substitution works when f is continuous at a.

**Worked example.** lim(x→2) (x² + 3x) = 4 + 6 = 10.

**Common errors.** Confusing the limit with the value; assuming f(a) must be defined.

### IB.8.3 One-sided limits

**Definition.** The **left-hand limit** (LHL) lim(x→a⁻) f(x) uses x < a; the **right-hand limit** (RHL) lim(x→a⁺) f(x) uses x > a. The limit exists iff LHL = RHL.

**Key facts**
1. Evaluate LHL by x = a − h, RHL by x = a + h, h → 0⁺.
2. For |x|/x: LHL at 0 = −1, RHL = 1, so no limit.
3. For [x] (greatest integer) at integer a: LHL = a − 1, RHL = a.

**Worked example.** f(x) = |x − 2|/(x − 2) at x = 2. RHL: (x − 2)/(x − 2) = 1. LHL: −(x − 2)/(x − 2) = −1. Limit does not exist.

**Common errors.** Computing only one side; thinking LHL ≠ RHL means undefined (it only means no limit).

### IB.8.4 Standard limits including the trigonometric, exponential and logarithmic limits

**Standard limits**
- lim(x→a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹
- lim(x→0) **sin x / x = 1**; lim(x→0) tan x / x = 1; lim(x→0) (1 − cos x)/x² = 1/2
- lim(x→0) (sin⁻¹x)/x = 1; lim(x→0) (tan⁻¹x)/x = 1 (x in radians for all of these)
- lim(x→0) **(eˣ − 1)/x = 1**; lim(x→0) (aˣ − 1)/x = ln a
- lim(x→0) **ln(1 + x)/x = 1**
- lim(x→0) **(1 + x)^(1/x) = e**; lim(x→∞) (1 + 1/x)ˣ = e

**Worked example.** lim(x→0) sin 5x / (3x). = (5/3) lim sin 5x/(5x) = 5/3.

**Worked example 2.** lim(x→0) (e^(3x) − 1)/x = 3 lim (e^(3x) − 1)/(3x) = 3.

**Common errors.** Using sin x/x = 1 with x in degrees; wrong constants when the argument is kx; applying it when the argument does not go to 0.

> **🧠 Mnemonic — Standard limits at 0 that equal 1**
> **"STEL — Sin, Tan, Exp(−1), Log(1+x)"**
> S — sin x / x → 1
> T — tan x / x → 1
> E — (eˣ − 1)/x → 1
> L — ln(1 + x)/x → 1
> *Why it sticks:* "STEL" sounds like "steel": all the standard limits are as solid as 1.

### IB.8.5 Indeterminate forms

**Definition.** An **indeterminate form** is an expression whose value cannot be decided by substitution: **0/0, ∞/∞, 0·∞, ∞ − ∞, 1^∞, 0⁰, ∞⁰**.

**Methods**
1. Factorise and cancel; rationalise (multiply by the conjugate).
2. Divide by the highest power of x (for x → ∞).
3. Use standard limits; use a substitution (e.g. x = 1/t).
4. L'Hôpital's rule (beyond this course but a useful check): lim f/g = lim f′/g′.

**Worked example.** lim(x→0) (√(1 + x) − 1)/x. Multiply by the conjugate: x/[x(√(1 + x) + 1)] = 1/(√(1 + x) + 1) → 1/2.

**Common errors.** Calling 0/0 equal to 0 or 1; treating 1^∞ as 1.

### IB.8.6 Continuity at a point and on an interval

**Definition.** f is **continuous at x = a** if (i) f(a) is defined, (ii) lim(x→a) f(x) exists, (iii) lim(x→a) f(x) = f(a). It is continuous on an interval if it is continuous at every point of it (at the ends of [a, b], one-sided).

**Key facts**
1. Test: LHL = RHL = f(a).
2. Polynomials, sin, cos, eˣ are continuous everywhere; rational functions are continuous where the denominator ≠ 0.
3. Intermediate value property: a continuous function on [a, b] takes every value between f(a) and f(b).

**Worked example.** Find k so that f(x) = (x² − 4)/(x − 2) for x ≠ 2, f(2) = k is continuous at 2. lim = x + 2 → 4; so k = 4.

**Common errors.** Checking only that the limit exists; skipping condition (i).

### IB.8.7 Properties of continuous functions

**Rules.** If f and g are continuous at a:
1. f ± g, f · g, k f are continuous at a.
2. f/g is continuous at a if g(a) ≠ 0.
3. The composite g∘f is continuous at a if f is continuous at a and g is continuous at f(a).
4. |f| is continuous wherever f is.
5. Continuous functions on a closed interval [a, b] are bounded and attain a maximum and minimum.

**Worked example.** f(x) = x² and g(x) = sin x are continuous on R; so is sin(x²) (composite) and x² sin x (product). tan x = sin x / cos x is continuous except where cos x = 0.

**Common errors.** Concluding f/g is continuous without checking g = 0; assuming the composite of discontinuous functions must be discontinuous.

### IB.8.8 Removable and non-removable discontinuity

**Definition.** A function is **discontinuous** at a if it fails the continuity test.

**Types**
1. **Removable:** the limit exists but ≠ f(a) (or f(a) is undefined) — can be fixed by redefining f(a).
2. **Jump (first kind):** LHL and RHL both exist but are unequal.
3. **Infinite/essential (second kind):** at least one one-sided limit is infinite or does not exist (e.g. 1/x at 0, sin(1/x) at 0).

**Worked example.** f(x) = [x] at x = 2: LHL = 1, RHL = 2: jump discontinuity.

**Common errors.** Calling all discontinuities removable; ignoring the one-sided limits.

> **🧠 Mnemonic — Discontinuity types**
> **"RJI — Removable, Jump, Infinite"**
> R — Removable: limit exists but disagrees with f(a)
> J — Jump: left and right limits differ
> I — Infinite: a limit blows up
> *Why it sticks:* "RJI" like a raja ruling over the three kinds of break in a graph.

## Paper IB — Unit 9: Differentiation

### IB.9.1 Derivative from first principles

**Definition.** The **derivative** of f at x is **f′(x) = lim(h→0) [f(x + h) − f(x)] / h**, provided the limit exists. Also written dy/dx or Df.

**Key facts**
1. This is "differentiation from first principles".
2. Equivalent: f′(a) = lim(x→a) [f(x) − f(a)]/(x − a).
3. Left and right derivatives: f′(a⁻) and f′(a⁺); f is differentiable iff they are equal.

**Worked example.** Differentiate f(x) = x² from first principles.
1. [(x + h)² − x²]/h = (2xh + h²)/h = 2x + h.
2. h → 0: f′(x) = 2x.

**Common errors.** Letting h = 0 before simplifying (0/0); dropping the limit sign.

### IB.9.2 Rules of differentiation — sum, product, quotient, chain

**Rules**
- (u ± v)′ = u′ ± v′; (ku)′ = ku′
- **Product:** (uv)′ = u′v + uv′
- **Quotient:** (u/v)′ = (u′v − uv′) / v²
- **Chain:** d/dx f(g(x)) = f′(g(x)) · g′(x); equivalently dy/dx = (dy/du)(du/dx)

**Worked example.** Differentiate y = x² sin x: y′ = 2x sin x + x² cos x.

**Worked example 2.** y = (3x + 1)⁵: y′ = 5(3x + 1)⁴ · 3 = 15(3x + 1)⁴.

**Worked example 3.** y = (x² + 1)/(x − 1): y′ = [2x(x − 1) − (x² + 1)]/(x − 1)² = (x² − 2x − 1)/(x − 1)².

**Common errors.** (uv)′ = u′v′; reversing the order in the quotient numerator (it is u′v − uv′); forgetting the inner derivative in the chain rule.

> **🧠 Mnemonic — Quotient rule**
> **"LO d-HI minus HI d-LO, over LO-LO"**
> (denominator × derivative of numerator − numerator × derivative of denominator) / denominator²
> *Why it sticks:* a famous chant that keeps the minus-sign order right.

### IB.9.3 Derivatives of the standard functions — algebraic, trigonometric, inverse trigonometric, exponential, logarithmic and hyperbolic

| f(x) | f′(x) |
|---|---|
| xⁿ | n xⁿ⁻¹ |
| eˣ | eˣ |
| aˣ | aˣ ln a |
| ln x | 1/x |
| log_a x | 1/(x ln a) |
| sin x | cos x |
| cos x | −sin x |
| tan x | sec²x |
| cot x | −cosec²x |
| sec x | sec x tan x |
| cosec x | −cosec x cot x |
| sin⁻¹x | 1/√(1 − x²) |
| cos⁻¹x | −1/√(1 − x²) |
| tan⁻¹x | 1/(1 + x²) |
| cot⁻¹x | −1/(1 + x²) |
| sec⁻¹x | 1/(|x|√(x² − 1)) |
| cosec⁻¹x | −1/(|x|√(x² − 1)) |

**Worked example.** y = e^(2x) cos 3x: y′ = 2e^(2x) cos 3x − 3e^(2x) sin 3x = e^(2x)(2 cos 3x − 3 sin 3x).

**Common errors.** d/dx(cos x) = sin x (sign); d/dx(aˣ) = x aˣ⁻¹ (wrong); mixing up inverse trig signs.

> **🧠 Mnemonic — "Co-" functions have a minus sign**
> **"CO means NEGATIVE"**
> cos, cot, cosec, and their inverses cos⁻¹, cot⁻¹, cosec⁻¹ all have a minus in the derivative
> *Why it sticks:* every function that begins with "co" takes a "negative" turn.


**Inverse trigonometric derivatives.** d/dx sin⁻¹x = 1/√(1-x²); d/dx cos⁻¹x = -1/√(1-x²); d/dx tan⁻¹x = 1/(1+x²); d/dx cot⁻¹x = -1/(1+x²); d/dx sec⁻¹x = 1/(|x|√(x²-1)); d/dx cosec⁻¹x = -1/(|x|√(x²-1)).

**Hyperbolic derivatives.** d/dx sinh x = cosh x; d/dx cosh x = sinh x; d/dx tanh x = sech²x; d/dx coth x = -cosech²x; d/dx sech x = -sech x tanh x; d/dx cosech x = -cosech x coth x.

**Inverse hyperbolic.** d/dx sinh⁻¹x = 1/√(x²+1); d/dx cosh⁻¹x = 1/√(x²-1); d/dx tanh⁻¹x = 1/(1-x²).

> **🧠 Mnemonic — derivative signs for co-functions**
> **"Co means minus"**
> cos⁻¹, cot⁻¹, cosec⁻¹ all have a minus sign
> *Why it sticks:* every function starting with 'co' differentiates with a minus.

### IB.9.4 Implicit differentiation

**Definition.** When y is defined implicitly by F(x, y) = 0, differentiate both sides with respect to x, treating y as a function of x, and solve for dy/dx.

**Key facts**
1. d/dx(yⁿ) = n yⁿ⁻¹ dy/dx.
2. d/dx(xy) = y + x dy/dx.
3. Collect all dy/dx terms on one side.

**Worked example.** For x² + y² = 25, find dy/dx. 2x + 2y dy/dx = 0 ⇒ dy/dx = −x/y. At (3, 4): −3/4.

**Common errors.** Forgetting dy/dx on y-terms; not applying the product rule to xy.

### IB.9.5 Parametric differentiation

**Definition.** If x = f(t) and y = g(t), then **dy/dx = (dy/dt)/(dx/dt)**, provided dx/dt ≠ 0.

**Key facts**
1. Second derivative: d²y/dx² = d/dt(dy/dx) / (dx/dt).
2. Standard parametrisations: circle x = a cos t, y = a sin t; parabola x = at², y = 2at.

**Worked example.** x = a cos t, y = a sin t. dy/dx = (a cos t)/(−a sin t) = −cot t.

**Common errors.** Dividing dx/dt by dy/dt; second derivative as d²y/dt² divided by d²x/dt².

### IB.9.6 Logarithmic differentiation

**Definition.** For y = f(x)^g(x) or products and quotients of many factors, take ln of both sides first, then differentiate.

**Key facts**
1. ln y = g(x) ln f(x) ⇒ y′/y = g′ ln f + g f′/f.
2. d/dx (xˣ) = xˣ(1 + ln x).
3. y > 0 must hold for ln y.

**Worked example.** y = xˣ. ln y = x ln x; (1/y) y′ = ln x + 1; y′ = xˣ(1 + ln x).

**Common errors.** Applying the power rule to xˣ; not multiplying back by y.

### IB.9.7 Derivative of a function with respect to another function

**Definition.** To differentiate complicated expressions, simplify by a trigonometric or algebraic **substitution** before differentiating.

**Useful substitutions**
- a² + x² or tan⁻¹ forms: x = a tan θ.
- √(a² − x²): x = a sin θ.
- √(x² − a²): x = a sec θ.
- 2x/(1 + x²) = sin 2θ with x = tan θ; (1 − x²)/(1 + x²) = cos 2θ.

**Worked example.** y = tan⁻¹[2x/(1 − x²)]. Put x = tan θ: 2x/(1 − x²) = tan 2θ ⇒ y = 2θ = 2 tan⁻¹x. So dy/dx = 2/(1 + x²).

**Common errors.** Ignoring the range of θ (valid only for −π/4 < θ < π/4 here); differentiating the expression directly and making a long error-prone computation.

### IB.9.8 Second and higher derivatives

**Definition.** f″ = d²y/dx² = d/dx(f′), f‴ = third derivative, and so on; Dⁿf = f⁽ⁿ⁾.

**Key facts**
1. dⁿ/dxⁿ (xᵐ) = m(m − 1)...(m − n + 1) xᵐ⁻ⁿ; (xⁿ)⁽ⁿ⁾ = n!.
2. (eᵃˣ)⁽ⁿ⁾ = aⁿ eᵃˣ.
3. (sin x)⁽ⁿ⁾ = sin(x + nπ/2); (cos x)⁽ⁿ⁾ = cos(x + nπ/2).
4. Concavity: f″ > 0 convex, f″ < 0 concave.

**Worked example.** y = x³ − 2x: y′ = 3x² − 2, y″ = 6x, y‴ = 6.

**Common errors.** Reading d²y/dx² as (dy/dx)²; stopping after one differentiation.

## Paper IB — Unit 10: Applications of Derivatives

### IB.10.1 Errors and approximations

**Definition.** If y = f(x) and x changes by a small amount Δx, then Δy ≈ f'(x) Δx = dy. This differential approximation estimates **errors** in measurement.

**Key facts**
1. Absolute error = Δx; relative error = Δx/x; percentage error = (Δx/x) × 100.
2. f(x + Δx) ≈ f(x) + f'(x) Δx.
3. Error in y: dy = f'(x) dx; relative error in y: dy/y.
4. Example uses: area, volume, square roots, logarithms.

**Rules**
- Δy ≈ dy = f'(x) Δx.

**Worked example**
Estimate √(25.2). f(x) = √x, x = 25, Δx = 0.2; f'(x) = 1/(2√x) = 1/10. √25.2 ≈ 5 + (1/10)(0.2) = 5.02.

**Common errors**
- Using a large Δx.
- Confusing relative with absolute error.

### IB.10.2 Geometrical meaning of the derivative

**Key facts**
1. **Geometrical:** f′(a) is the slope of the tangent to y = f(x) at (a, f(a)). Tangent: y − f(a) = f′(a)(x − a). Normal: slope −1/f′(a).
2. **Physical:** for position s(t), velocity v = ds/dt, acceleration a = dv/dt = d²s/dt². In general dy/dx is the rate of change of y with respect to x.
3. The tangent is horizontal where f′ = 0; vertical where f′ → ∞.
4. Angle of inclination θ: tan θ = f′(a).

**Worked example.** Tangent to y = x² at (1, 1): slope 2x = 2. Equation: y − 1 = 2(x − 1) ⇒ y = 2x − 1. Normal: y − 1 = −½(x − 1).

**Worked example 2.** s = t³ − 6t² + 9t. v = 3t² − 12t + 9 = 3(t − 1)(t − 3), so the particle is at rest at t = 1 and 3.

**Common errors.** Using the derivative as the tangent's equation; wrong normal slope sign.

### IB.10.3 Tangent and normal to a curve; lengths of tangent, normal, subtangent and subnormal

**Definition.** At P(x₁, y₁) on y = f(x), the **tangent** has slope m = dy/dx at P; the **normal** is perpendicular to it.

**Key facts**
1. Tangent: y - y₁ = m(x - x₁); normal: y - y₁ = -(1/m)(x - x₁).
2. Length of tangent = |y₁√(1+m²)/m|; normal = |y₁√(1+m²)|.
3. Subtangent = |y₁/m|; subnormal = |y₁ m|.
4. Horizontal tangent when m = 0; vertical tangent when m is infinite.

**Rules**
- m = (dy/dx)ₚ; normal slope = -1/m.

**Worked example**
Tangent to y = x² at (1, 1): m = 2; y - 1 = 2(x - 1) ⇒ y = 2x - 1. Normal: y - 1 = -½(x - 1).

**Common errors**
- Using the point (x₁, y₁) not on the curve.
- Inverting the slope without the minus.

> **🧠 Mnemonic — tangent and normal lengths**
> **"T-N-ST-SN": y√(1+m²)/m, y√(1+m²), y/m, ym**
> T — tangent: y₁√(1+m²)/m
> N — normal: y₁√(1+m²)
> ST — subtangent: y₁/m
> SN — subnormal: y₁ m
> *Why it sticks:* tangent and subtangent have m in the denominator; normal and subnormal have m in the numerator.

### IB.10.4 Angle between two curves

**Definition.** The **angle between two curves** at a point of intersection is the angle between their tangents there: tan θ = |(m₁ - m₂)/(1 + m₁m₂)|.

**Key facts**
1. Find the intersection points by solving the equations.
2. m₁, m₂ are the derivatives at that point.
3. If m₁m₂ = -1, the curves **cut orthogonally**; if m₁ = m₂, they **touch** each other.

**Rules**
- tan θ = |(m₁ - m₂)/(1 + m₁m₂)|.

**Worked example**
y = x² and y = x³ at (1, 1): m₁ = 2, m₂ = 3; tan θ = |(2-3)/(1+6)| = 1/7.

**Common errors**
- Using derivatives at a non-intersection point.
- Forgetting the absolute value.

### IB.10.5 Rate of change and related rates

**Definition.** The derivative dy/dx is the **rate of change** of y with respect to x; in related-rates problems, differentiate a relation with respect to time using the chain rule.

**Key facts**
1. If a variable q depends on t, dq/dt is its rate.
2. Area of circle A = πr²: dA/dt = 2πr (dr/dt).
3. Volume of sphere V = (4/3)πr³: dV/dt = 4πr² (dr/dt).
4. Sign: positive for increasing, negative for decreasing quantities.

**Rules**
- dy/dt = (dy/dx)(dx/dt).

**Worked example**
A balloon's radius grows at 2 cm/s. At r = 5 cm, dV/dt = 4π(25)(2) = 200π cm³/s.

**Common errors**
- Substituting values before differentiating.
- Forgetting the chain rule.

### IB.10.6 Rolle's theorem and the Lagrange mean value theorem

**Definition.** **Rolle's theorem:** if f is continuous on [a, b], differentiable on (a, b) and f(a) = f(b), then there is c in (a, b) with f'(c) = 0. **Lagrange's MVT:** if f is continuous on [a, b] and differentiable on (a, b), then there is c in (a, b) with f'(c) = [f(b) - f(a)]/(b - a).

**Key facts**
1. Rolle is a special case of Lagrange when f(a) = f(b).
2. Geometrically: a tangent parallel to the chord joining the end points exists.
3. Verify the three conditions before applying (continuity, differentiability, equal end values for Rolle).

**Rules**
- MVT: f'(c) = (f(b) - f(a))/(b - a).

**Worked example**
f(x) = x² on [1, 3]: f'(c) = 2c = (9 - 1)/2 = 4 ⇒ c = 2 ∈ (1, 3). MVT verified.

**Common errors**
- Applying without checking the conditions.
- Thinking c is unique.

> **🧠 Mnemonic — Rolle's conditions**
> **"C-D-E" — Continuous, Differentiable, Equal end values**
> C — Continuous on [a, b]
> D — Differentiable on (a, b)
> E — f(a) = f(b)
> *Why it sticks:* CDE: all three for Rolle; the first two for Lagrange.

### IB.10.7 Increasing and decreasing functions

**Definition.** A function f is **increasing** on an interval if x₁ < x₂ ⇒ f(x₁) ≤ f(x₂) (strictly if <), and **decreasing** if x₁ < x₂ ⇒ f(x₁) ≥ f(x₂).

**Key facts**
1. f'(x) > 0 on an interval ⇒ f strictly increasing; f'(x) < 0 ⇒ strictly decreasing.
2. Find the intervals by solving f'(x) = 0 and testing signs.
3. A constant function is both non-increasing and non-decreasing.

**Rules**
- f' > 0 ⇒ increasing; f' < 0 ⇒ decreasing.

**Worked example**
f(x) = x³ - 3x: f'(x) = 3x² - 3 = 3(x-1)(x+1). f' > 0 for x < -1 and x > 1 (increasing); f' < 0 on (-1, 1) (decreasing).

**Common errors**
- Reading f'(x) = 0 as increasing.
- Missing intervals due to sign errors.

### IB.10.8 Maxima and minima — first and second derivative tests, and applied optimisation problems

**Definition.** A **local maximum** (minimum) is a point where f is greater (less) than all nearby values; at such a point of a differentiable function f'(x) = 0 (critical point).

**Key facts**
1. First derivative test: if f' changes from + to - at c, local max; - to +, local min; no sign change, neither.
2. Second derivative test: f'(c) = 0 and f''(c) < 0 ⇒ local max; f''(c) > 0 ⇒ local min; f''(c) = 0 ⇒ test fails (use the first derivative test).
3. Absolute max/min on [a, b]: compare values at critical points and endpoints.
4. Optimisation: express the quantity in one variable, differentiate, apply a test, check the context.

**Rules**
- Critical points: f'(x) = 0; then test with f''(x).

**Worked example**
A rectangle has a fixed perimeter 40 m. Area A = x(20 - x); A' = 20 - 2x = 0 ⇒ x = 10; A'' = -2 < 0 ⇒ maximum; the rectangle is a square 10 × 10, area 100 m².

**Common errors**
- Forgetting to check endpoints for absolute extrema.
- Concluding max from f'' = 0.

> **🧠 Mnemonic — second derivative test**
> **"Negative = Cap (max); Positive = Cup (min)"**
> f'' < 0: max (like a cap ∩)
> f'' > 0: min (like a cup ∪)
> *Why it sticks:* the sign of f'' shapes the curve.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | finding domain | "D-R-L" — Denominator, Root, Log | D — denominator ≠ 0; R — expression under even root ≥ 0; L — log argument > 0 |
| 2 | even and odd rules | "EE=E, OO=E, EO=O" | E×E = Even; O×O = Even; E×O = Odd |
| 3 | Transformation direction of y = f(x − h) + k | "INSIDE-OPPOSITE, OUTSIDE-OBEY" | I — Inside the bracket (x − h): moves opposite to the sign; O — Outside (+ k): moves the way the sign says |
| 4 | Steps of induction | "BAIT: Basis, Assume, Induce, Transfer" | B — Basis: check n = 1; A — Assume P(k) true; I — Induce P(k + 1) from it; T — Therefore true for all n |
| 5 | steps of induction | "B-A-P" — Base, Assume, Prove | B — Base case n=1; A — Assume P(k); P — Prove P(k+1) |
| 6 | induction on inequalities | "M-U-S" — Multiply, Use hypothesis, Show bigger | M — Multiply or add on both sides; U — Use the hypothesis P(k); S — Show P(k+1) follows |
| 7 | Matrix types, from simple to special | "Real Cats Sit Down, Silently, In Triangles" | R — Row, C — Column, S — Square, D — Diagonal, S — Scalar, I — Identity, T — Triangular |
| 8 | Matrix multiplication rule | "ROWS go ACROSS, COLUMNS go DOWN" | take row i of A and column j of B, multiply pairs and add |
| 9 | Cofactor sign pattern | "Plus-Minus-Plus, Chessboard" | + − +; − + −; + − + |
| 10 | sign pattern of cofactors | "+ - + / - + - / + - +" checkerboard | Start with +, alternate in rows and columns |
| 11 | rank steps | "E-N-Z" — Echelon form, Nonzero rows, Count | E — reduce to Echelon form; N — find the Non-zero rows; Z — count them (not Zero rows) |
| 12 | consistency conditions | "E-U-I-N" — rank Equal and = n: Unique; Equal and < n: Infinite; Not equal: None | U — unique when ranks equal and = n; I — infinite when ranks equal and < n; N — none when ranks differ |
| 13 | dependence counts | "2 = line, 3 = plane" | 2 vectors dependent: collinear; 3 vectors dependent: coplanar |
| 14 | section formula | "Cross-multiply": the ratio m:n multiplies the OPPOSITE point | m multiplies b (the far point); n multiplies a (the near point) |
| 15 | Cyclic order of î, ĵ, k̂ | "IJK goes round: forward +, backward −" | î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ (clockwise on a clock face I-J-K); reverse order gives a minus sign |
| 16 | Vector triple product | "BAC − CAB" | a × (b × c) = b(a · c) − c(a · b) |
| 17 | vector triple product rule | "BAC - CAB" | a × (b × c) = b (a·c) - c (a·b); Middle vector × dot of the outer ones, minus the third |
| 18 | Signs by quadrant | "ASTC — All Silver Tea Cups" | A — All positive (I); S — Sin positive (II); T — Tan positive (III); C — Cos positive (IV) |
| 19 | sin and cos addition formulae | "Sin cos, cos sin — same sign; Cos cos, sin sin — sign changes" | sin(A±B): sinA cosB ± cosA sinB (same sign as in the angle); cos(A±B): cosA cosB ∓ sinA sinB (opposite sign) |
| 20 | Compound angle formulas | "Sin: Sam Cuts Cake Sweetly; Cos: Cats Cut Sausages Sadly" | sin(A+B) = sin·cos + cos·sin (S C C S); cos(A+B) = cos·cos − sin·sin (C C S S, sign flips) |
| 21 | general solutions | "S-C-T": sin → nπ + (-1)ⁿα; cos → 2nπ ± α; tan → nπ + α | S — sin: nπ + (-1)ⁿα; C — cos: 2nπ ± α; T — tan: nπ + α |
| 22 | ranges of inverse trig functions | "S-T-C": sin⁻¹ and cosec⁻¹ in [-π/2,π/2]; cos⁻¹ and sec⁻¹ in [0,π]; tan⁻¹ and cot⁻¹ by half | sin⁻¹: [-π/2, π/2]; cos⁻¹: [0, π]; tan⁻¹: (-π/2, π/2); cot⁻¹: (0, π) |
| 23 | complementary identities | "Co-pairs add to π/2": sin⁻¹ + cos⁻¹, tan⁻¹ + cot⁻¹, sec⁻¹ + cosec⁻¹ | sin⁻¹ x + cos⁻¹ x = π/2; tan⁻¹ x + cot⁻¹ x = π/2; sec⁻¹ x + cosec⁻¹ x = π/2 |
| 24 | definitions | "s-c: minus-plus": sinh has MINUS, cosh has PLUS | sinh x = (eˣ - e⁻ˣ)/2; cosh x = (eˣ + e⁻ˣ)/2 |
| 25 | Osborn's rule | "Flip the sin-sin" | Replace cos → cosh, sin → sinh; Change sign when two sines multiply |
| 26 | Which rule when | "ASA/AAS → Sine; SAS/SSS → Cosine" | Two angles known → use Sine rule; Included angle (SAS) or all sides (SSS) → use Cosine rule |
| 27 | projection rule | "Side = sum of projections of the other two on it" | a = b cos C + c cos B; b = c cos A + a cos C; c = a cos B + b cos A |
| 28 | half-angle ordering | "s-a for cos, s-b s-c for sin" | cos(A/2): s(s-a); sin(A/2): (s-b)(s-c); tan(A/2) = sin/cos |
| 29 | radii formulas | "R: abc/4Δ; r: Δ/s; r₁: Δ/(s-a)" | R = abc/(4Δ); r = Δ/s; r₁ = Δ/(s-a) |
| 30 | steps to find a locus | "P-C-S" — Point, Condition, Simplify | P — take a general Point (x, y); C — write the geometric Condition; S — Simplify to a relation in x and y |
| 31 | translation substitution | "Old = New + Origin" | x = X + h; y = Y + k |
| 32 | Forms of a line | "SPITNG — Slope, Point, Intercept, Two-point, Normal, General" | S — Slope-intercept; P — Point-slope; I — Intercept; T — Two-point; N — Normal; G — General |
| 33 | forms of a straight line | "S-P-T-I-N-S-P" | S — Slope-intercept; P — Point-slope; T — Two-point; I — Intercept; N — Normal; S — Symmetric; P — Parametric |
| 34 | slope conditions | "Parallel = same, Perp = product -1" | Parallel: m₁ = m₂; Perpendicular: m₁ m₂ = -1 |
| 35 | conditions | "Sum zero = perp; Square = coincide" | Perpendicular: a + b = 0; Coincident: h² = ab |
| 36 | DR to DC | "Divide by the length" | l = a/√Σa²; m = b/√Σa²; n = c/√Σa² |
| 37 | Standard limits at 0 that equal 1 | "STEL — Sin, Tan, Exp(−1), Log(1+x)" | S — sin x / x → 1; T — tan x / x → 1; E — (eˣ − 1)/x → 1; L — ln(1 + x)/x → 1 |
| 38 | Discontinuity types | "RJI — Removable, Jump, Infinite" | R — Removable: limit exists but disagrees with f(a); J — Jump: left and right limits differ; I — Infinite: a limit blows up |
| 39 | Quotient rule | "LO d-HI minus HI d-LO, over LO-LO" | (denominator × derivative of numerator − numerator × derivative of denominator) / denominator² |
| 40 | "Co-" functions have a minus sign | "CO means NEGATIVE" | cos, cot, cosec, and their inverses cos⁻¹, cot⁻¹, cosec⁻¹ all have a minus in the derivative |
| 41 | derivative signs for co-functions | "Co means minus" | cos⁻¹, cot⁻¹, cosec⁻¹ all have a minus sign |
| 42 | tangent and normal lengths | "T-N-ST-SN": y√(1+m²)/m, y√(1+m²), y/m, ym | T — tangent: y₁√(1+m²)/m; N — normal: y₁√(1+m²); ST — subtangent: y₁/m; SN — subnormal: y₁ m |
| 43 | Rolle's conditions | "C-D-E" — Continuous, Differentiable, Equal end values | C — Continuous on [a, b]; D — Differentiable on (a, b); E — f(a) = f(b) |
| 44 | second derivative test | "Negative = Cap (max); Positive = Cup (min)" | f'' < 0: max (like a cap ∩); f'' > 0: min (like a cup ∪) |

---

## Sources

- Mathematics IA and IB, Intermediate First Year, Telugu Akademi (as listed in the parent syllabus companion file).
- Adapted from `../../TN-Tamil-Nadu/Notes/Mathematics_Notes.md` and `../../../National/CBSE/Notes/Mathematics_Notes.md`.
- Parent syllabus files: `../TS_Class-11_Commerce.md` (section 4.4) and `../TS_Class-11_Science-PCM.md` (sections 4.1, 4.2).
