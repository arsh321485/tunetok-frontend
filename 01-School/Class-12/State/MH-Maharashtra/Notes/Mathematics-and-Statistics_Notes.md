---
notes_for: school|MH|Class-12|Science-PCM
board: MSBSHSE (Maharashtra State Board)
level: Class 12 (SYJC, HSC)
subject: Mathematics and Statistics (Science)
textbook: Mathematics and Statistics (Arts and Science) Part I and Part II, Standard Twelve (Balbharati, Pune, 2020)
session: 2026-27
mnemonic_count: 40
last_written: 2026-10-17
---

# Maharashtra HSC Class 12 — Mathematics & Statistics (Science): Complete Study Notes
*Based on the syllabus in `../MH_Class-12_Science-PCM.md` §3.3 · Textbook: Mathematics and Statistics (Arts and Science) Part I and Part II, Standard Twelve (Balbharati, 2020)*

## How to use these notes
Part I (7 units) and Part II (8 units) follow the Balbharati chapter order. Part I sub-topics are numbered 1.1, 1.2 …; Part II sub-topics are numbered II-1.1, II-1.2 … Every sub-topic named in the syllabus has its own `###` heading with Definition, Key facts, Rules, a Worked example, Common errors and (where there is a list or formula set) a mnemonic. All mnemonics are collected in the Master List at the end. Notation: ∧ and, ∨ or, ~ not, → implies, ↔ iff, ∫ integral, ∠ angle, a·b dot product, a×b cross product.

> ⚠️ Unverified — the Balbharati text could not be consulted directly; content follows the standard Class 12 treatment of each syllabus sub-topic. Follow your textbook where notation or the order of results differs slightly.

---

# PART I

## Part I, Unit 1 — Mathematical Logic

### 1.1 Statements and logical connectives

**Definition.** A **statement** is a declarative sentence that is either true or false but not both. Questions, commands, exclamations and open sentences like "x + 2 = 5" are not statements. The **connectives** are: and (∧, conjunction), or (∨, disjunction), not (~, negation), if…then (→, implication), if and only if (↔, biconditional).

**Key facts**
1. p ∧ q is true only when both p and q are true.
2. p ∨ q is false only when both are false.
3. p → q is false only when p is true and q is false.
4. p ↔ q is true when p and q have the same truth value.
5. ~p has the opposite truth value to p.

**Worked example.** Write "It is raining and I carry an umbrella" symbolically: p = it is raining, q = I carry an umbrella, so p ∧ q. Its negation is ~(p ∧ q).

**Common errors.** Treating "Close the door." as a statement; reading p → q as "q → p".

> **🧠 Mnemonic — when each connective is FALSE/TRUE**
> **A-O-I: "And Only if both, Or Is lenient, If breaks on T→F"**
> A — And: true only when both true
> O — Or: false only when both false
> I — If–then: false only for T then F
> *Why it sticks:* "And" is strict, "Or" is generous, "If" breaks only when a true promise yields a false result.

### 1.2 Truth tables

**Definition.** A **truth table** lists the truth value of a compound statement for every combination of truth values of its components. For n components there are 2ⁿ rows.

**Key facts**
| p | q | p∧q | p∨q | p→q | p↔q |
|---|---|---|---|---|---|
| T | T | T | T | T | T |
| T | F | F | T | F | F |
| F | T | F | T | T | F |
| F | F | F | F | T | T |

**Worked example.** Truth table of ~p ∨ q: for rows (p,q) = TT, TF, FT, FF, ~p = F, F, T, T; ~p ∨ q = T, F, T, T. This is the same column as p → q, so p → q ≡ ~p ∨ q.

**Common errors.** Forgetting that F → anything is true; using fewer than 2ⁿ rows.

### 1.3 Compound statements

**Definition.** A **compound statement** is formed by joining simple statements with connectives. The truth value is built up step by step from the innermost brackets outward.

**Key facts**
1. Order of evaluation: brackets, then ~, then ∧ and ∨, then →, then ↔.
2. A statement with 3 variables needs 8 rows.

**Worked example.** Find the truth value of (p ∧ q) → r when p = T, q = F, r = F: p ∧ q = F, and F → F = T. So the statement is true.

**Common errors.** Evaluating the connective before the brackets.

### 1.4 Statement patterns and logical equivalence

**Definition.** A **statement pattern** is an expression made of statement variables and connectives, such as (p → q) ∧ (q → r). Two patterns are **logically equivalent** (≡) if their truth tables have identical final columns.

**Key facts**
1. p → q ≡ ~p ∨ q.
2. p ↔ q ≡ (p → q) ∧ (q → p).
3. ~(p → q) ≡ p ∧ ~q.
4. ~(p ↔ q) ≡ (p ∧ ~q) ∨ (q ∧ ~p).

**Worked example.** Show ~(p → q) ≡ p ∧ ~q. ~(p → q) ≡ ~(~p ∨ q) ≡ ~(~p) ∧ ~q ≡ p ∧ ~q (De Morgan's law and double negation).

**Common errors.** Writing ~(p → q) ≡ ~p → ~q.

### 1.5 Tautology, contradiction and contingency

**Definition.** A pattern that is **always true** is a **tautology**; **always false** is a **contradiction** (fallacy); neither is a **contingency**.

**Key facts**
1. p ∨ ~p is a tautology; p ∧ ~p is a contradiction.
2. The negation of a tautology is a contradiction and vice versa.
3. (p ∧ q) → p is a tautology.

**Worked example.** Is [(p → q) ∧ p] → q a tautology? Take the only row where the antecedent can be true: p = T, q = T (p → q = T, ∧ p = T, → q = T). In every other row the antecedent is false, so the implication is true. Hence it is a tautology (modus ponens).

**Common errors.** Calling a pattern a tautology after checking only one row.

> **🧠 Mnemonic — three types of pattern**
> **T-C-C: "Tautology Always, Contradiction Never, Contingency Sometimes"**
> T — Tautology: true in all rows
> C — Contradiction: false in all rows
> C — Contingency: mixed
> *Why it sticks:* Always / Never / Sometimes covers every possible column.

### 1.6 Quantifiers and quantified statements

**Definition.** The **universal quantifier** ∀ ("for all") and the **existential quantifier** ∃ ("there exists") turn an open sentence into a statement.

**Key facts**
1. "∀ x ∈ A, p(x)" is true if p(x) holds for every x in A.
2. "∃ x ∈ A, p(x)" is true if at least one x makes p(x) true.
3. Symbols: ∀ is an upside-down A (All); ∃ is a backward E (Exists).

**Worked example.** "∃ x ∈ N such that x² = 16" is true (x = 4). "∀ x ∈ N, x + 3 > 5" is false (x = 1 gives 4).

**Common errors.** Believing one example proves a ∀ statement.

### 1.7 Duality

**Definition.** The **dual** of a compound statement containing only ∧, ∨ (and ~) is obtained by interchanging ∧ with ∨ and the constants T with F (t with c). Negations are left unchanged.

**Key facts**
1. The dual of p ∧ q is p ∨ q; the dual of (p ∨ q) ∧ r is (p ∧ q) ∨ r.
2. The dual of a dual is the original statement.
3. If two patterns are equivalent, their duals are equivalent.

**Worked example.** Dual of p ∨ (q ∧ t) is p ∧ (q ∨ c).

**Common errors.** Also changing p to ~p when taking the dual.

### 1.8 Negation of compound and quantified statements

**Definition.** The **negation** of a statement is the statement that is true exactly when the original is false.

**Key facts (De Morgan's laws)**
1. ~(p ∧ q) ≡ ~p ∨ ~q.
2. ~(p ∨ q) ≡ ~p ∧ ~q.
3. ~(p → q) ≡ p ∧ ~q.
4. ~(∀ x, p(x)) ≡ ∃ x, ~p(x); ~(∃ x, p(x)) ≡ ∀ x, ~p(x).

**Worked example.** Negate "All students pass and some are absent": ~(A ∧ B) = ~A ∨ ~B = "Some student does not pass or no student is absent".

**Common errors.** Negating "all are" as "none are" (the correct negation is "at least one is not").

> **🧠 Mnemonic — negating a quantified statement**
> **"Break the line, change the sign"**
> Break the line (the negation bar) over the connective → flip ∧ to ∨ (or ∨ to ∧)
> Change the sign → flip ∀ to ∃ (or ∃ to ∀) and negate the inner part
> *Why it sticks:* a bar broken across a connective changes the connective, as De Morgan's bar-breaking picture shows.

### 1.9 Converse, inverse and contrapositive

**Definition.** For p → q: the **converse** is q → p; the **inverse** is ~p → ~q; the **contrapositive** is ~q → ~p.

**Key facts**
1. A conditional and its contrapositive are equivalent: p → q ≡ ~q → ~p.
2. The converse and inverse are equivalent to each other (inverse is the contrapositive of the converse).
3. A conditional is not equivalent to its converse.

**Worked example.** "If a number is divisible by 4 then it is even." Converse: if even then divisible by 4 (false for 6). Inverse: if not divisible by 4 then not even (false for 6). Contrapositive: if not even then not divisible by 4 (true).

**Common errors.** Assuming the converse is true whenever the statement is true.

> **🧠 Mnemonic — the three relatives of p → q**
> **"C-I-C: Converse Changes places, Inverse Inserts nots, Contrapositive does Both"**
> Converse — swap p and q: q → p
> Inverse — negate both: ~p → ~q
> Contrapositive — swap and negate: ~q → ~p
> *Why it sticks:* the contrapositive does both jobs, hence it is the only one equal to the original.

### 1.10 Algebra of statements

**Definition.** The equivalences that let statement patterns be simplified like algebraic expressions.

**Key facts**
1. Idempotent: p ∧ p ≡ p; p ∨ p ≡ p.
2. Commutative: p ∧ q ≡ q ∧ p; p ∨ q ≡ q ∨ p.
3. Associative: (p ∧ q) ∧ r ≡ p ∧ (q ∧ r), likewise for ∨.
4. Distributive: p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r); p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r).
5. Identity: p ∧ t ≡ p; p ∨ c ≡ p. Complement: p ∨ ~p ≡ t; p ∧ ~p ≡ c.
6. Absorption: p ∨ (p ∧ q) ≡ p. Double negation: ~(~p) ≡ p.

**Worked example.** Simplify (p ∧ q) ∨ (p ∧ ~q) ≡ p ∧ (q ∨ ~q) ≡ p ∧ t ≡ p.

**Common errors.** Distributing ∨ over ∨; forgetting that ∨ also distributes over ∧.

### 1.11 Application to switching circuits

**Definition.** A switch is "ON" (closed, 1) or "OFF" (open, 0). Switches in **series** model p ∧ q (current flows only if both closed); switches in **parallel** model p ∨ q (current flows if either is closed). A switch p′ is closed when p is open.

**Key facts**
1. Series ↔ AND; parallel ↔ OR.
2. Two circuits are equivalent if their statement patterns are equivalent.
3. Simplifying the pattern reduces the number of switches.

**Worked example.** Circuit: (p ∧ q) ∨ (p ∧ ~q) has four switches; it simplifies to p (one switch), as in 1.10.

**Common errors.** Swapping series and parallel.

> **🧠 Mnemonic — circuit and logic link**
> **"Series = AND, Parallel = OR"**
> S — Series switches in a line → ∧
> P — Parallel branches → ∨
> *Why it sticks:* in a line, everyone must pass (AND); side by side, any one can pass (OR).

---

## Part I, Unit 2 — Matrices

### 2.1 Elementary transformations

**Definition.** The three **elementary row (column) transformations** are: (i) interchange of two rows Rᵢ ↔ Rⱼ, (ii) multiplication of a row by a non-zero scalar Rᵢ → kRᵢ, (iii) addition of a multiple of one row to another Rᵢ → Rᵢ + kRⱼ. Column versions use C.

**Key facts**
1. Elementary transformations do not change the rank or the solution set of a system.
2. An elementary matrix is obtained by applying one transformation to the identity matrix I.
3. Applying a row transformation equals pre-multiplying by the corresponding elementary matrix.

**Worked example.** For A = [[1, 2],[3, 4]], R₂ → R₂ − 3R₁ gives [[1, 2],[0, −2]].

**Common errors.** Mixing row and column operations in the same inversion; multiplying a row by zero.

> **🧠 Mnemonic — the three operations**
> **"S-M-A: Swap, Multiply, Add"**
> S — Swap two rows
> M — Multiply a row by a non-zero constant
> A — Add a multiple of one row to another
> *Why it sticks:* SMA lists the only three moves allowed.

### 2.2 Inverse of a matrix by elementary transformations and by the adjoint method

**Definition.** If A is a square matrix and there is a matrix B with AB = BA = I, then B is the **inverse** A⁻¹. Inverse exists iff |A| ≠ 0 (A non-singular).

**Key facts**
1. **Adjoint method:** A⁻¹ = (1/|A|) adj A, where adj A is the transpose of the cofactor matrix.
2. For a 2×2 matrix [[a, b],[c, d]]: adj A = [[d, −b],[−c, a]] and A⁻¹ = (1/(ad − bc)) [[d, −b],[−c, a]].
3. **Elementary method:** write A = IA, apply row operations to reduce the left A to I; the right-hand I becomes A⁻¹. (Use only row operations or only column operations.)
4. A·adj A = |A|·I.

**Worked example.** Find A⁻¹ for A = [[2, 1],[5, 3]]. |A| = 6 − 5 = 1. adj A = [[3, −1],[−5, 2]]. A⁻¹ = [[3, −1],[−5, 2]].
Check by rows: [A | I] = [[2,1 | 1,0],[5,3 | 0,1]]. R₂ → R₂ − 2R₁ gives [[2,1|1,0],[1,1|−2,1]]. R₁ → R₁ − R₂ gives [[1,0|3,−1],[1,1|−2,1]]. R₂ → R₂ − R₁ gives [[1,0|3,−1],[0,1|−5,2]]. Same inverse.

**Common errors.** Forgetting to transpose the cofactor matrix; sign errors in cofactors (checkerboard + − +).

> **🧠 Mnemonic — sign pattern of cofactors (3×3)**
> **"Plus-Minus-Plus checkerboard"**
> + − +
> − + −
> + − +
> *Why it sticks:* the sign of cofactor Aᵢⱼ is (−1)^(i+j), like a chessboard starting with + at the corner.

### 2.3 Existence and uniqueness of the inverse

**Definition.** The inverse of a square matrix, when it exists, is **unique**.

**Key facts**
1. Exists iff |A| ≠ 0.
2. If B and C are both inverses of A, B = BI = B(AC) = (BA)C = IC = C.
3. (AB)⁻¹ = B⁻¹A⁻¹ (order reverses); (Aᵀ)⁻¹ = (A⁻¹)ᵀ; (A⁻¹)⁻¹ = A.
4. |A⁻¹| = 1/|A|.

**Worked example.** If A and B are 3×3 with |A| = 2, |B| = 5, then |(AB)⁻¹| = 1/(2×5) = 1/10.

**Common errors.** Writing (AB)⁻¹ = A⁻¹B⁻¹.

> **🧠 Mnemonic — reversal law**
> **"Socks and shoes"**
> Put on: socks (B) then shoes (A) → AB
> Take off: shoes first (A⁻¹), then socks (B⁻¹) → B⁻¹A⁻¹
> *Why it sticks:* you undo in reverse order.

### 2.4 Solution of a system of linear equations by the method of inversion

**Definition.** A system AX = B with A non-singular has the unique solution X = A⁻¹B.

**Key facts**
1. Write the system as matrices: A (coefficients), X (variables), B (constants).
2. Compute A⁻¹ and multiply: X = A⁻¹B.

**Worked example.** Solve 2x + y = 5, 5x + 3y = 13. A = [[2,1],[5,3]], A⁻¹ = [[3,−1],[−5,2]] (from 2.2). X = A⁻¹B = [[3×5 − 13],[−25 + 26]] = [[2],[1]]. So x = 2, y = 1. Check: 4 + 1 = 5 and 10 + 3 = 13.

**Common errors.** Multiplying B A⁻¹ instead of A⁻¹B.

### 2.5 Solution by the method of reduction

**Definition.** Reduce the augmented matrix [A | B] to row-echelon (triangular) form by row operations and back-substitute.

**Key facts**
1. Use row operations only.
2. Reaching a row [0 0 0 | k] with k ≠ 0 means no solution.
3. Reaching a row of all zeros means infinitely many solutions.

**Worked example.** x + y = 3, 2x + 3y = 8. [1 1 | 3; 2 3 | 8]. R₂ → R₂ − 2R₁: [1 1 | 3; 0 1 | 2]. So y = 2 and x = 3 − 2 = 1.

**Common errors.** Applying operations to A but not to B.

### 2.6 Consistency of a system

**Definition.** A system is **consistent** if it has at least one solution and **inconsistent** if it has none.

**Key facts**
1. For AX = B with |A| ≠ 0: unique solution (consistent).
2. If |A| = 0: if (adj A)B = O the system has infinitely many solutions (consistent); if (adj A)B ≠ O no solution.
3. Homogeneous system AX = O is always consistent (X = O); non-trivial solutions exist iff |A| = 0.

**Worked example.** x + 2y = 3, 2x + 4y = 7. |A| = 4 − 4 = 0. Adding −2 × R₁ to R₂: [0 0 | 1], which is impossible. The system is inconsistent.

**Common errors.** Saying |A| = 0 always means no solution.

> **🧠 Mnemonic — outcomes when |A| = 0**
> **"Zero det: Zero → Nothing, Zero → Many"**
> (adj A)B ≠ O → no solution (inconsistent)
> (adj A)B = O → infinitely many solutions
> *Why it sticks:* a non-zero residue (nothing fits); a zero residue (everything fits).

---

## Part I, Unit 3 — Trigonometric Functions

### 3.1 Inverse trigonometric functions — domains, ranges and principal values

**Definition.** The **inverse trigonometric function** sin⁻¹x is the angle θ whose sine is x, restricted to a **principal value branch** so it is a function.

**Key facts**
| Function | Domain | Principal range |
|---|---|---|
| sin⁻¹x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹x | [−1, 1] | [0, π] |
| tan⁻¹x | R | (−π/2, π/2) |
| cot⁻¹x | R | (0, π) |
| sec⁻¹x | R − (−1, 1) | [0, π] − {π/2} |
| cosec⁻¹x | R − (−1, 1) | [−π/2, π/2] − {0} |

**Worked example.** Principal value of cos⁻¹(−1/2): cos θ = −1/2 with θ in [0, π] gives θ = 2π/3 (not 4π/3).

**Common errors.** Giving 4π/3 (out of range); confusing sin⁻¹x with 1/sin x.

> **🧠 Mnemonic — principal ranges**
> **"Sin and Cosec, Tan: around zero; Cos, Cot, Sec: start at zero"**
> sin⁻¹, tan⁻¹, cosec⁻¹ → symmetric about 0 (−π/2 to π/2)
> cos⁻¹, cot⁻¹, sec⁻¹ → begin at 0, end at π (upper half)
> *Why it sticks:* the "co"-functions of the cosine family live in the top half of the circle, the sine family hugs the right half.

### 3.2 Properties and identities of inverse trigonometric functions

**Definition.** Identities that hold over the principal domains.

**Key facts**
1. sin⁻¹(−x) = −sin⁻¹x; tan⁻¹(−x) = −tan⁻¹x; cos⁻¹(−x) = π − cos⁻¹x.
2. sin⁻¹x + cos⁻¹x = π/2 (x ∈ [−1, 1]); tan⁻¹x + cot⁻¹x = π/2; sec⁻¹x + cosec⁻¹x = π/2.
3. tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 − xy)] for xy < 1; = π + tan⁻¹[(x + y)/(1 − xy)] for xy > 1, x, y > 0.
4. 2tan⁻¹x = sin⁻¹[2x/(1 + x²)] = cos⁻¹[(1 − x²)/(1 + x²)] = tan⁻¹[2x/(1 − x²)] (with range conditions).
5. sin(sin⁻¹x) = x for x ∈ [−1, 1]; sin⁻¹(sin θ) = θ only for θ ∈ [−π/2, π/2].

**Worked example.** Evaluate tan⁻¹(1/2) + tan⁻¹(1/3). xy = 1/6 < 1, so = tan⁻¹[(1/2 + 1/3)/(1 − 1/6)] = tan⁻¹[(5/6)/(5/6)] = tan⁻¹1 = π/4.

**Common errors.** Applying sin⁻¹(sin θ) = θ for θ = 5π/6 (correct answer π/6).

> **🧠 Mnemonic — complementary pairs**
> **"Co-pairs add to a right angle"**
> sin⁻¹ + cos⁻¹ = π/2
> tan⁻¹ + cot⁻¹ = π/2
> sec⁻¹ + cosec⁻¹ = π/2
> *Why it sticks:* a function and its co-function are complementary angles.

### 3.3 Trigonometric equations and their general solutions

**Definition.** A **trigonometric equation** is true only for particular angles; its **general solution** lists all of them using an integer n.

**Key facts**
1. sin θ = sin α ⇒ θ = nπ + (−1)ⁿα.
2. cos θ = cos α ⇒ θ = 2nπ ± α.
3. tan θ = tan α ⇒ θ = nπ + α.
4. sin²θ = sin²α, cos²θ = cos²α, tan²θ = tan²α ⇒ θ = nπ ± α.
5. a cos θ + b sin θ = c: put a = r cos φ, b = r sin φ with r = √(a² + b²); solvable iff |c| ≤ r.

**Worked example.** Solve 2 cos²θ + 3 sin θ − 3 = 0. 2(1 − sin²θ) + 3 sin θ − 3 = 0 ⇒ 2 sin²θ − 3 sin θ + 1 = 0 ⇒ (2 sin θ − 1)(sin θ − 1) = 0. sin θ = 1/2 gives θ = nπ + (−1)ⁿ π/6; sin θ = 1 gives θ = nπ + (−1)ⁿ π/2.

**Common errors.** Giving only the principal solution; dividing by sin θ and losing roots.

> **🧠 Mnemonic — general solution forms**
> **"Sine alternates, Cosine plus-minus, Tangent just adds"**
> sin → nπ + (−1)ⁿα
> cos → 2nπ ± α
> tan → nπ + α
> *Why it sticks:* sine zig-zags (the alternating sign), cosine is symmetric (±), tangent has period π (plain add).

### 3.4 Properties of triangles — the sine rule, cosine rule, projection rule

**Definition.** In triangle ABC with sides a, b, c opposite A, B, C and circumradius R.

**Key facts**
1. **Sine rule:** a/sin A = b/sin B = c/sin C = 2R.
2. **Cosine rule:** a² = b² + c² − 2bc cos A, i.e. cos A = (b² + c² − a²)/(2bc); similarly for b, c.
3. **Projection rule:** a = b cos C + c cos B; b = c cos A + a cos C; c = a cos B + b cos A.

**Worked example.** a = 7, b = 5, c = 8. cos A = (25 + 64 − 49)/(2×5×8) = 40/80 = 1/2, so A = 60°.

**Common errors.** Using the cosine rule with a wrong side opposite the angle.

> **🧠 Mnemonic — projection rule**
> **"Side = sum of the other two sides' projections"**
> a = b cos C + c cos B
> *Why it sticks:* base BC is the sum of the shadows of AB and AC dropped on BC.

### 3.5 Half-angle formulae and area of a triangle

**Definition.** With semi-perimeter s = (a + b + c)/2.

**Key facts**
1. sin(A/2) = √[(s − b)(s − c)/(bc)]; cos(A/2) = √[s(s − a)/(bc)]; tan(A/2) = √[(s − b)(s − c)/(s(s − a))].
2. Area Δ = ½ bc sin A = ½ ca sin B = ½ ab sin C.
3. **Heron's formula:** Δ = √[s(s − a)(s − b)(s − c)].
4. Δ = abc/(4R) and Δ = rs (r = inradius).

**Worked example.** a = 13, b = 14, c = 15: s = 21; Δ = √(21 × 8 × 7 × 6) = √7056 = 84. Inradius r = Δ/s = 84/21 = 4.

**Common errors.** Using s = a + b + c.

> **🧠 Mnemonic — half-angle pattern**
> **"Sine uses (s−b)(s−c), Cos uses s(s−a), both over bc"**
> sin(A/2): products of the two *other* (s − x) terms
> cos(A/2): s times (s − a) of its own side
> *Why it sticks:* sine is "without s"; cosine "with s".

### 3.6 Napier's analogy

**Definition.** Relation between two sides and the half-difference of opposite angles.

**Key facts**
1. tan[(B − C)/2] = [(b − c)/(b + c)] cot(A/2).
2. Similarly tan[(C − A)/2] = [(c − a)/(c + a)] cot(B/2); tan[(A − B)/2] = [(a − b)/(a + b)] cot(C/2).

**Worked example.** b = 6, c = 4, A = 60°. tan[(B − C)/2] = (2/10) cot 30° = 0.2 × 1.732 = 0.3464, so (B − C)/2 = 19.1°. Since (B + C)/2 = 60°, B = 79.1°, C = 40.9°.

**Common errors.** Using tan(A/2) instead of cot(A/2).

### 3.7 The circumcircle, incircle and excircles

**Definition.** The **circumcircle** passes through all vertices (radius R); the **incircle** touches all sides (radius r); an **excircle** touches one side externally and the extended other two (radii r₁, r₂, r₃).

**Key facts**
1. R = a/(2 sin A) = abc/(4Δ).
2. r = Δ/s = (s − a) tan(A/2).
3. r₁ = Δ/(s − a), r₂ = Δ/(s − b), r₃ = Δ/(s − c).
4. 1/r = 1/r₁ + 1/r₂ + 1/r₃.

**Worked example.** For 13, 14, 15: R = (13×14×15)/(4×84) = 2730/336 = 8.125; r₁ = 84/(21 − 13) = 10.5.

**Common errors.** Using Δ/s for an exradius.

> **🧠 Mnemonic — radii**
> **"Δ over s (in), Δ over s−a (ex)"**
> r = Δ/s; r₁ = Δ/(s − a)
> *Why it sticks:* the exradius opposite A subtracts that side from s.

### 3.8 Solution of a triangle

**Definition.** Finding all six parts from three given parts (with at least one side).

**Key facts**
1. Given SSS: use the cosine rule.
2. SAS: cosine rule for the third side, then the sine rule.
3. ASA/AAS: A + B + C = 180°, then the sine rule.
4. SSA is the ambiguous case: 0, 1 or 2 triangles.

**Worked example.** A = 30°, B = 45°, a = 10. C = 105°; b = a sin B/sin A = 10 × 0.7071/0.5 = 14.14; c = 10 × sin 105°/0.5 = 10 × 0.9659/0.5 = 19.32.

**Common errors.** Forgetting the second solution in the SSA case.

---

## Part I, Unit 4 — Pair of Straight Lines

### 4.1 Combined equation of a pair of lines

**Definition.** If L₁ = a₁x + b₁y + c₁ = 0 and L₂ = a₂x + b₂y + c₂ = 0, then L₁·L₂ = 0 is the **combined equation**.

**Key facts**
1. Expanding gives a second-degree equation ax² + 2hxy + by² + 2gx + 2fy + c = 0.
2. Lines through the origin: y = m₁x and y = m₂x ⇒ (y − m₁x)(y − m₂x) = 0.

**Worked example.** Lines x − 2y = 0 and x + 3y = 0: combined equation (x − 2y)(x + 3y) = x² + xy − 6y² = 0.

**Common errors.** Adding the two line equations instead of multiplying.

### 4.2 The homogeneous equation of degree two

**Definition.** ax² + 2hxy + by² = 0 always represents two lines through the origin (real/coincident/imaginary).

**Key facts**
1. Putting y = mx gives bm² + 2hm + a = 0.
2. m₁ + m₂ = −2h/b and m₁m₂ = a/b.
3. Slopes m = [−h ± √(h² − ab)]/b.

**Worked example.** 2x² − 5xy + 3y² = 0: put y = mx ⇒ 3m² − 5m + 2 = 0 ⇒ m = 1, 2/3. Lines y = x and y = (2/3)x.

**Common errors.** Using −h/b instead of −2h/b for the sum of slopes.

### 4.3 Angle between the lines ax² + 2hxy + by² = 0

**Definition.** The acute angle θ between the lines.

**Key facts**
1. tan θ = |2√(h² − ab)/(a + b)|.
2. θ is acute: use the modulus.

**Worked example.** x² − 4xy + y² = 0: a = 1, h = −2, b = 1. tan θ = |2√(4 − 1)/2| = √3, so θ = 60°.

**Common errors.** Forgetting the modulus; wrong denominator (a + b).

### 4.4 Conditions: coincident, perpendicular, real

**Definition.** Nature of the pair from the discriminant and a + b.

**Key facts**
1. Real and distinct: h² − ab > 0.
2. Coincident: h² = ab.
3. Imaginary: h² < ab.
4. Perpendicular: a + b = 0.

**Worked example.** 3x² + 4xy − 3y² = 0 has a + b = 0, so the lines are perpendicular (h² − ab = 4 + 9 = 13 > 0 so real).

**Common errors.** Taking coincident when a = b.

> **🧠 Mnemonic — nature of lines**
> **"h-square minus ab: Positive Parts, Zero Same, Negative None"**
> h² − ab > 0 → two distinct real lines
> h² − ab = 0 → coincident
> h² − ab < 0 → no real lines
> *Why it sticks:* the discriminant behaves exactly like b² − 4ac.

### 4.5 The general second-degree equation representing a pair of lines

**Definition.** ax² + 2hxy + by² + 2gx + 2fy + c = 0 represents a pair of lines iff the determinant Δ = abc + 2fgh − af² − bg² − ch² = 0.

**Key facts**
1. Equivalent: det [[a, h, g],[h, b, f],[g, f, c]] = 0.
2. Also need h² − ab ≥ 0 for real lines.

**Worked example.** x² + 5xy + 6y² + x + 3y = 0: a = 1, h = 5/2, b = 6, g = 1/2, f = 3/2, c = 0. Δ = 0 + 2(3/2)(1/2)(5/2) − 1(9/4) − 6(1/4) − 0 = 15/4 − 9/4 − 6/4 = 0. So it is a pair of lines.

**Common errors.** Using h instead of 2h as the coefficient.

> **🧠 Mnemonic — the determinant**
> **"abc plus 2fgh minus af², bg², ch²"**
> abc + 2fgh − af² − bg² − ch² = 0
> *Why it sticks:* a-with-f, b-with-g, c-with-h are the "opposite" pairings.

### 4.6 Point of intersection

**Definition.** The point where the two lines meet; found by solving ∂S/∂x = 0 and ∂S/∂y = 0 simultaneously.

**Key facts**
1. ax + hy + g = 0 and hx + by + f = 0 give the point.
2. If h² = ab the lines are parallel (point at infinity).

**Worked example.** x² − xy − 2y² + 3x + 3y = 0 (a = 1, h = −1/2, b = −2, g = 3/2, f = 3/2): x − y/2 + 3/2 = 0 and −x/2 − 2y + 3/2 = 0 ⇒ 2x − y = −3, x + 4y = 3 ⇒ 9y = 9 ⇒ y = 1, x = −1. Point (−1, 1).

**Common errors.** Not halving 2h in the partial derivative form.

### 4.7 The bisectors of the angles between a pair of lines

**Definition.** For ax² + 2hxy + by² = 0 the bisectors form another pair through the origin.

**Key facts**
1. (x² − y²)/(a − b) = xy/h, i.e. h(x² − y²) = (a − b)xy.
2. The two bisectors are mutually perpendicular.

**Worked example.** x² − 5xy + 6y² = 0: a = 1, b = 6, h = −5/2. (a − b) = −5. Bisectors: −(5/2)(x² − y²) = −5xy ⇒ x² − y² = 2xy ⇒ x² − 2xy − y² = 0.

**Common errors.** Swapping a − b with a + b.

---

## Part I, Unit 5 — Vectors

### 5.1 Scalars and vectors

**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction. For a = a₁i + a₂j + a₃k, |a| = √(a₁² + a₂² + a₃²).

**Key facts**
1. Position vector of A(x, y, z) is OA = xi + yj + zk.
2. AB = (position of B) − (position of A).
3. Unit vector â = a/|a|.

**Worked example.** a = 2i − 3j + 6k: |a| = √(4 + 9 + 36) = 7; â = (2i − 3j + 6k)/7.

**Common errors.** Computing AB as A − B.

### 5.2 Types of vector

**Definition.** Zero, unit, equal, negative, collinear (parallel), coinitial, free, localised and coplanar vectors.

**Key facts**
1. Zero vector has zero magnitude; direction arbitrary.
2. Collinear vectors: a = λb.
3. Coplanar: lie in (or parallel to) the same plane.
4. Direction ratios of a are proportional to a₁ : a₂ : a₃.

**Worked example.** a = 2i + 4j − 6k and b = i + 2j − 3k: a = 2b, so collinear.

**Common errors.** Saying parallel vectors need equal magnitude.

### 5.3 Algebra of vectors and section formula

**Definition.** Addition (triangle/parallelogram law), subtraction, scalar multiplication. **Section formula:** the point R dividing PQ in ratio m : n.

**Key facts**
1. Internal: r = (m·q + n·p)/(m + n).
2. External: r = (m·q − n·p)/(m − n).
3. Mid-point: (p + q)/2.
4. Centroid of triangle: (a + b + c)/3.

**Worked example.** P(1, 2, 3), Q(5, 6, 7), ratio 1 : 3 internal: r = (1·(5,6,7) + 3·(1,2,3))/4 = ((5+3), (6+6), (7+9))/4 = (2, 3, 4).

**Common errors.** Pairing m with p instead of q.

> **🧠 Mnemonic — section formula**
> **"Cross-multiply: m goes with the far point"**
> r = (m·q + n·p)/(m + n)
> *Why it sticks:* the point closer to P has a smaller share m of Q.

### 5.4 Collinearity and coplanarity of vectors

**Definition.** Three points A, B, C are collinear iff AB = λ·AC. Vectors a, b, c are coplanar if one is a linear combination of the others (equivalently [a b c] = 0).

**Key facts**
1. A, B, C collinear ⇔ (b − a) × (c − a) = 0.
2. Four points A, B, C, D are coplanar ⇔ [AB AC AD] = 0.
3. p = xa + yb + zc with x + y + z = 1 lies in the plane of a, b, c.

**Worked example.** A(1,1,1), B(2,3,4), C(4,7,10): AB = (1,2,3), AC = (3,6,9) = 3AB, so collinear.

**Common errors.** Checking only magnitude.

### 5.5 Scalar (dot) product — properties, projections and angle between vectors

**Definition.** a·b = |a||b| cos θ = a₁b₁ + a₂b₂ + a₃b₃, 0 ≤ θ ≤ π.

**Key facts**
1. Commutative and distributive; a·a = |a|²; a ⊥ b ⇔ a·b = 0.
2. i·i = j·j = k·k = 1; i·j = j·k = k·i = 0.
3. cos θ = a·b/(|a||b|).
4. Projection of a on b = a·b/|b|; vector projection = (a·b/|b|²) b.
5. |a + b|² = |a|² + |b|² + 2a·b.

**Worked example.** a = i + 2j + 3k, b = 3i − j + k: a·b = 3 − 2 + 3 = 4; |a| = √14, |b| = √11; cos θ = 4/√154; projection of a on b = 4/√11.

**Common errors.** Dividing the projection by |a| instead of |b|.

### 5.6 Vector (cross) product — properties and geometrical meaning

**Definition.** a × b = |a||b| sin θ n̂, with n̂ the unit vector by the right-hand rule. In components: det [[i, j, k],[a₁, a₂, a₃],[b₁, b₂, b₃]].

**Key facts**
1. Anti-commutative: a × b = −(b × a); a × a = 0.
2. i × j = k, j × k = i, k × i = j.
3. |a × b| = area of the parallelogram with sides a, b.
4. a ∥ b ⇔ a × b = 0.
5. Lagrange's identity: |a × b|² = |a|²|b|² − (a·b)².

**Worked example.** a = i + j, b = j + k. a × b = i(1·1 − 0) − j(1·1 − 0) + k(1·1 − 0) = i − j + k. Area of the parallelogram = √3.

**Common errors.** Missing the minus sign on the j-component.

> **🧠 Mnemonic — cyclic cross products**
> **"i, j, k round the clock: forward +, backward −"**
> i × j = k, j × k = i, k × i = j (forward)
> j × i = −k, k × j = −i, i × k = −j (backward)
> *Why it sticks:* a cycle i → j → k → i; going with the cycle is positive.

### 5.7 Scalar triple product and its geometrical interpretation; coplanarity

**Definition.** [a b c] = a·(b × c) = det of components.

**Key facts**
1. Cyclic: [a b c] = [b c a] = [c a b]; swapping two changes the sign.
2. |[a b c]| = volume of the parallelepiped on a, b, c.
3. a, b, c coplanar ⇔ [a b c] = 0.

**Worked example.** a = (1,2,3), b = (0,1,4), c = (5,6,0): det = 1(0 − 24) − 2(0 − 20) + 3(0 − 5) = −24 + 40 − 15 = 1. Volume = 1.

**Common errors.** Negative volume (take the modulus).

### 5.8 Vector triple product

**Definition.** a × (b × c).

**Key facts**
1. a × (b × c) = (a·c) b − (a·b) c.
2. (a × b) × c = (a·c) b − (b·c) a.
3. Not associative in general.

**Worked example.** a = i, b = j, c = j: a × (b × c) = i × 0 = 0; formula: (i·j) j − (i·j) j = 0. Consistent.

**Common errors.** Assuming a × (b × c) = (a × b) × c.

> **🧠 Mnemonic — BAC-CAB rule**
> **"BAC minus CAB"**
> a × (b × c) = b(a·c) − c(a·b)
> *Why it sticks:* the middle vector b comes first with the dot of the outer two; then minus c with (a·b).

### 5.9 Applications to geometry

**Definition.** Using vectors to prove geometric results and find areas and volumes.

**Key facts**
1. Area of triangle ABC = ½|AB × AC|.
2. Area of parallelogram = |a × b|.
3. Volume of parallelepiped = |[a b c]|; of tetrahedron = (1/6)|[AB AC AD]|.
4. The three medians meet at the centroid G = (a + b + c)/3; altitudes: the perpendicular conditions via dot products.

**Worked example.** A(1,0,0), B(0,1,0), C(0,0,1): AB = (−1,1,0), AC = (−1,0,1); AB × AC = (1,1,1); area = ½√3.

**Common errors.** Forgetting ½ for a triangle.

### 5.10 Applications to mechanics — work and moment of a force

**Definition.** **Work** W = F·d. **Moment (torque)** of F about O: τ = r × F, r from O to the point of application.

**Key facts**
1. W = F·d (scalar); τ = r × F (vector).
2. Magnitude of moment = |r||F| sin θ.

**Worked example.** F = 2i + j − k acts through displacement d = i + 2j + k: W = 2 + 2 − 1 = 3 units. Moment about O of the same force at r = i + j: r × F = i(1·(−1) − 0) − j(1·(−1) − 0) + k(1 − 2) = −i + j − k.

**Common errors.** Using F × r.

---

## Part I, Unit 6 — Line and Plane

### 6.1 Direction cosines and direction ratios

**Definition.** If a line makes angles α, β, γ with the axes, then l = cos α, m = cos β, n = cos γ are its **direction cosines**; any numbers a, b, c proportional to l, m, n are **direction ratios**.

**Key facts**
1. l² + m² + n² = 1.
2. l = a/√(a² + b² + c²), etc.
3. For points P(x₁, y₁, z₁), Q(x₂, y₂, z₂), DRs are x₂ − x₁, y₂ − y₁, z₂ − z₁.
4. Angle between lines: cos θ = |l₁l₂ + m₁m₂ + n₁n₂| (DCs) or |a₁a₂ + b₁b₂ + c₁c₂|/(√Σa₁² √Σa₂²) (DRs).

**Worked example.** DRs 2, −1, −2: √(4 + 1 + 4) = 3, DCs = 2/3, −1/3, −2/3.

**Common errors.** Applying l² + m² + n² = 1 to DRs.

### 6.2 Vector and Cartesian equation of a line — through a point parallel to a vector; through two points

**Definition.** A line through A (position a) parallel to b: r = a + λb. Through two points A, B: r = a + λ(b − a).

**Key facts**
1. Cartesian: (x − x₁)/l = (y − y₁)/m = (z − z₁)/n.
2. Two-point form: (x − x₁)/(x₂ − x₁) = (y − y₁)/(y₂ − y₁) = (z − z₁)/(z₂ − z₁).

**Worked example.** Through (1, 2, 3) and (3, 5, 9): DRs 2, 3, 6; (x − 1)/2 = (y − 2)/3 = (z − 3)/6; vector form r = (i + 2j + 3k) + λ(2i + 3j + 6k).

**Common errors.** Using position vector instead of direction vector for b.

### 6.3 Angle between two lines

**Definition.** The angle between r = a₁ + λb₁ and r = a₂ + μb₂ is the angle between b₁ and b₂.

**Key facts**
1. cos θ = |b₁·b₂|/(|b₁||b₂|).
2. Parallel: b₁ = kb₂; perpendicular: b₁·b₂ = 0.

**Worked example.** b₁ = i + j, b₂ = j + k: dot = 1, |b₁||b₂| = 2; cos θ = 1/2; θ = 60°.

**Common errors.** Omitting the modulus when an acute angle is wanted.

### 6.4 Distance of a point from a line

**Definition.** The perpendicular distance from P (position p) to the line r = a + λb.

**Key facts**
1. d = |(p − a) × b|/|b|.

**Worked example.** P(1, 2, 3), line through A(0, 0, 0) parallel to b = (1, 0, 0): (p − a) × b = (1,2,3) × (1,0,0) = (0, 3, −2); magnitude √13; |b| = 1; d = √13.

**Common errors.** Using dot product.

### 6.5 Skew lines and the shortest distance between them

**Definition.** **Skew lines** are non-parallel, non-intersecting lines.

**Key facts**
1. Shortest distance d = |(a₂ − a₁)·(b₁ × b₂)|/|b₁ × b₂|.
2. Parallel lines r = a₁ + λb, r = a₂ + μb: d = |(a₂ − a₁) × b|/|b|.
3. Lines intersect (coplanar) iff (a₂ − a₁)·(b₁ × b₂) = 0.

**Worked example.** L₁: a₁ = (1,2,3), b₁ = (1,1,1) (i+j+k); L₂: a₂ = (2,4,5), b₂ = (2,1,1). b₁ × b₂ = (1·1 − 1·1, 1·2 − 1·1, 1·1 − 1·2) = (0, 1, −1); |.| = √2. a₂ − a₁ = (1,2,2). Dot = 0 + 2 − 2 = 0, so the lines are coplanar (intersect), d = 0.

**Common errors.** Not dividing by |b₁ × b₂|.

> **🧠 Mnemonic — shortest distance**
> **"Triple product on top, cross-length below"**
> d = |(a₂ − a₁)·(b₁ × b₂)| / |b₁ × b₂|
> *Why it sticks:* the common perpendicular is along b₁ × b₂, so project the gap vector onto it.

### 6.6 Equation of a plane — through a point perpendicular to a vector; normal form; through three points; intercept form

**Definition.** A plane is set by a point and a normal vector n.

**Key facts**
1. Point–normal: (r − a)·n = 0; Cartesian a(x − x₁) + b(y − y₁) + c(z − z₁) = 0.
2. Normal form: r·n̂ = p, p = distance from origin; Cartesian lx + my + nz = p.
3. Through three non-collinear points: (r − a)·[(b − a) × (c − a)] = 0.
4. Intercept form: x/a + y/b + z/c = 1.

**Worked example.** Plane through (1, 0, 0), (0, 1, 0), (0, 0, 1): intercept form x + y + z = 1. Distance from origin = 1/√3.

**Common errors.** Using the vector from origin instead of (b − a) and (c − a).

> **🧠 Mnemonic — four forms of a plane**
> **"P-N-T-I: Point-normal, Normal form, Three points, Intercepts"**
> P — (r − a)·n = 0
> N — r·n̂ = p
> T — (r − a)·[(b−a)×(c−a)] = 0
> I — x/a + y/b + z/c = 1
> *Why it sticks:* PNTI lists them by how much information is given.

### 6.7 Angle between two planes and between a line and a plane

**Definition.** The angle between planes equals the angle between their normals; the angle between a line and a plane is the complement of the angle between the line and the normal.

**Key facts**
1. cos θ = |n₁·n₂|/(|n₁||n₂|).
2. sin φ = |b·n|/(|b||n|) (line–plane).
3. Planes parallel: n₁ = kn₂; perpendicular: n₁·n₂ = 0.

**Worked example.** Planes x + y = 0 and y + z = 0: n₁ = (1,1,0), n₂ = (0,1,1); cos θ = 1/2; θ = 60°.

**Common errors.** Using cos for the line–plane angle.

### 6.8 Distance of a point from a plane

**Definition.** Perpendicular distance from P(x₁, y₁, z₁) to ax + by + cz + d = 0.

**Key facts**
1. D = |ax₁ + by₁ + cz₁ + d|/√(a² + b² + c²).
2. Vector form: |p·n − d′|/|n| for plane r·n = d′.

**Worked example.** Point (1, 2, 3), plane 2x − y + 2z − 4 = 0: |2 − 2 + 6 − 4|/3 = 2/3.

**Common errors.** Forgetting the constant d.

### 6.9 Coplanarity of two lines

**Definition.** Two lines are coplanar if they intersect or are parallel.

**Key facts**
1. (a₂ − a₁)·(b₁ × b₂) = 0.
2. Plane containing both: (r − a₁)·(b₁ × b₂) = 0 (for intersecting lines).

**Worked example.** From 6.5 the lines with value 0 are coplanar.

**Common errors.** Confusing coplanar with intersecting (parallel lines are coplanar but do not meet).

### 6.10 The plane through the intersection of two planes

**Definition.** For planes P₁ = a₁x + b₁y + c₁z + d₁ = 0 and P₂ = 0, the plane through their line of intersection: P₁ + λP₂ = 0.

**Key facts**
1. Choose λ to meet the extra condition (a point or a parallel/perpendicular condition).

**Worked example.** Find the plane through the intersection of x + y + z = 1 and 2x + 3y − z = 4 and the point (1, 1, 0). Plane: (x + y + z − 1) + λ(2x + 3y − z − 4) = 0. At (1, 1, 0): (1 + 1 + 0 − 1) + λ(2 + 3 − 0 − 4) = 1 + λ = 0, so λ = −1. Plane: x + y + z − 1 − 2x − 3y + z + 4 = 0, i.e. x + 2y − 2z − 3 = 0. Check: 1 + 2 − 0 − 3 = 0.

**Common errors.** Mis-signing the constants when computing P₁ and P₂.

---

## Part I, Unit 7 — Linear Programming

### 7.1 Introduction and terminology

**Definition.** **Linear programming** optimises a linear **objective function** Z = ax + by subject to linear inequalities (**constraints**) in **decision variables** x, y ≥ 0. The set of points satisfying all constraints is the **feasible region**.

**Key facts**
1. Objective function: the quantity to maximise (profit) or minimise (cost).
2. Non-negativity restrictions x ≥ 0, y ≥ 0.
3. A feasible solution lies in the feasible region; an optimal solution gives the best Z.

**Worked example.** A firm earns ₹30 per unit of A and ₹50 per unit of B: Z = 30x + 50y.

**Common errors.** Omitting x, y ≥ 0.

### 7.2 Mathematical formulation of a linear programming problem

**Definition.** Converting a word problem into: variables, objective function, constraints.

**Key facts**
1. Identify what is to be decided (x, y).
2. Write Z.
3. Translate each resource limit into an inequality.

**Worked example.** A product A needs 2 h machining and B needs 1 h; 40 h are available: 2x + y ≤ 40. Labour: x + y ≤ 30. Maximise Z = 30x + 50y with x, y ≥ 0.

**Common errors.** Using ≥ for resource limits.

### 7.3 Solution by the graphical method

**Definition.** Plot each constraint line, shade the feasible region, find its corner points, evaluate Z.

**Key facts**
1. Draw lines by intercepts; test the origin to choose the half-plane.
2. Intersection of boundary lines is found by solving pairs of equations.

**Worked example.** For the example in 7.2: corner points O(0,0), (20,0), (10,20), (0,30). Intersection of 2x + y = 40 and x + y = 30: x = 10, y = 20. Z: 0, 600, 300 + 1000 = 1300, 1500. Max Z = 1500 at (0, 30).

**Common errors.** Not checking every corner point.

> **🧠 Mnemonic — graphical method steps**
> **"G-L-C-E: Graph, Locate, Corners, Evaluate"**
> G — Graph the constraints
> L — Locate the feasible region
> C — Find the Corner points
> E — Evaluate Z at each
> *Why it sticks:* GLCE reads as a recipe order.

### 7.4 The corner-point method and the isoprofit/isocost line method

**Definition.** The **corner-point theorem**: an optimum of Z occurs at a corner point of the feasible region. The **isoprofit (isocost) line** is ax + by = k; slide it parallel to itself to the last point of contact with the region.

**Key facts**
1. For maximum: slide the line farthest from the origin within the region.
2. For minimum: nearest to the origin (or the region).

**Worked example.** Z = 30x + 50y; the line 30x + 50y = 1500 touches the region at (0, 30), the last point, confirming 1500.

**Common errors.** Using the isoprofit line without keeping slope fixed.

### 7.5 Bounded and unbounded feasible regions

**Definition.** A region is **bounded** if it can be enclosed in a circle; otherwise **unbounded**.

**Key facts**
1. Bounded: both max and min exist at corner points.
2. Unbounded: a maximum may not exist. Minimum: check that the open half-plane ax + by < M has no common point with the region; then M is the minimum.

**Worked example.** Minimise Z = 3x + 2y with x + y ≥ 8, x ≥ 0, y ≥ 0. Corners (8, 0), (0, 8): Z = 24, 16. Check 3x + 2y < 16 has no common point with the region, so min Z = 16 at (0, 8).

**Common errors.** Assuming a max exists for an unbounded region.

### 7.6 Problems on diet, manufacturing, transportation and allocation

**Definition.** Standard application types.

**Key facts**
1. **Diet:** minimise cost subject to minimum nutrient requirements (≥ constraints).
2. **Manufacturing:** maximise profit with limited resources (≤ constraints).
3. **Transportation:** minimise shipping cost under supply/demand limits.
4. **Allocation:** distribute limited resources (investment, land, time).

**Worked example (diet).** Food P has 3 units of vitamin A and 4 of B at ₹5; food Q has 6 of A and 3 of B at ₹4. Need at least 12 of A and 12 of B. Minimise Z = 5x + 4y subject to 3x + 6y ≥ 12, 4x + 3y ≥ 12. Corners: (0, 4): Z = 16. Intersection of x + 2y = 4 and 4x + 3y = 12: x = 4 − 2y, so 16 − 8y + 3y = 12, y = 4/5, x = 12/5; Z = 12 + 3.2 = 15.2. On the x-axis the constraints need x ≥ 4 and x ≥ 3, so the corner is (4, 0): Z = 20. Minimum Z = 15.2 at (12/5, 4/5), confirmed by the open half-plane test 5x + 4y < 15.2 having no common point with the region.

**Common errors.** Mixing ≥ and ≤ in diet versus manufacturing problems.

> **🧠 Mnemonic — which inequality**
> **"Diet needs at least, Factory has at most"**
> Diet → ≥ (minimum nutrients), minimise cost
> Manufacturing → ≤ (limited resources), maximise profit
> *Why it sticks:* you eat *at least* enough, a factory can use *at most* what it has.

---

# PART II

## Part II, Unit 1 — Differentiation

### II-1.1 Derivatives of composite functions (chain rule)

**Definition.** If y = f(u) and u = g(x), then **dy/dx = (dy/du)·(du/dx)**.

**Key facts**
1. d/dx [f(g(x))] = f′(g(x))·g′(x).
2. For three functions: dy/dx = (dy/du)(du/dv)(dv/dx).
3. d/dx [xⁿ] = nxⁿ⁻¹; d/dx [eˣ] = eˣ; d/dx [aˣ] = aˣ ln a; d/dx [ln x] = 1/x; d/dx [sin x] = cos x; d/dx [cos x] = −sin x; d/dx [tan x] = sec²x.

**Worked example.** y = sin(x²+1): u = x²+1, dy/dx = cos(x²+1)·2x.

**Common errors.** Forgetting the inner derivative.

> **🧠 Mnemonic — chain rule**
> **"Outside-in, then times inside"**
> Differentiate the outer function (keeping inside unchanged), then multiply by the derivative of the inner.
> *Why it sticks:* like peeling an onion, layer by layer, multiplying as you go.

### II-1.2 Derivatives of inverse functions

**Definition.** If y = f(x) is invertible, **dx/dy = 1/(dy/dx)**, provided dy/dx ≠ 0.

**Key facts**
1. (f⁻¹)′(y) = 1/f′(x).
2. Used to derive derivatives of ln x from eˣ, and of inverse trig functions.

**Worked example.** y = x³ + x, find dx/dy at x = 1: dy/dx = 3x² + 1 = 4, so dx/dy = 1/4.

**Common errors.** Using 1/f′(y) rather than 1/f′(x).

### II-1.3 Derivatives of inverse trigonometric functions

**Definition.** Derivatives of sin⁻¹x, cos⁻¹x, etc.

**Key facts**
1. d/dx sin⁻¹x = 1/√(1 − x²); d/dx cos⁻¹x = −1/√(1 − x²).
2. d/dx tan⁻¹x = 1/(1 + x²); d/dx cot⁻¹x = −1/(1 + x²).
3. d/dx sec⁻¹x = 1/(|x|√(x² − 1)); d/dx cosec⁻¹x = −1/(|x|√(x² − 1)).

**Worked example.** y = tan⁻¹(2x): dy/dx = 2/(1 + 4x²). For y = sin⁻¹(2x√(1−x²)) put x = sin θ, y = sin⁻¹(sin 2θ) = 2θ = 2 sin⁻¹x, so dy/dx = 2/√(1−x²).

**Common errors.** Sign: all "co" functions have a minus sign.

> **🧠 Mnemonic — signs of inverse trig derivatives**
> **"Co means minus"**
> cos⁻¹, cot⁻¹, cosec⁻¹ → negative
> sin⁻¹, tan⁻¹, sec⁻¹ → positive
> *Why it sticks:* each pair has the same magnitude; the co-function is the negative of its partner.

### II-1.4 Derivatives of implicit functions

**Definition.** When y is defined implicitly by F(x, y) = 0, differentiate both sides w.r.t. x, treating y as y(x) and using dy/dx.

**Key facts**
1. d/dx [yⁿ] = n yⁿ⁻¹ dy/dx.
2. Product term xy gives y + x dy/dx.
3. Solve for dy/dx at the end.

**Worked example.** x² + y² = 25: 2x + 2y dy/dx = 0 ⇒ dy/dx = −x/y. At (3, 4): −3/4.

**Common errors.** Omitting dy/dx for terms in y.

### II-1.5 Derivatives of parametric functions

**Definition.** If x = f(t), y = g(t), then **dy/dx = (dy/dt)/(dx/dt)**, dx/dt ≠ 0.

**Key facts**
1. d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).

**Worked example.** x = a cos θ, y = a sin θ: dy/dx = (a cos θ)/(−a sin θ) = −cot θ.

**Common errors.** Computing dx/dy instead of dy/dx.

### II-1.6 Logarithmic differentiation

**Definition.** Take ln of both sides before differentiating — for products, quotients and variable powers like xˣ, (sin x)^x.

**Key facts**
1. y = f(x)^g(x) ⇒ ln y = g(x) ln f(x) ⇒ (1/y) y′ = g′ ln f + g f′/f.
2. d/dx (xˣ) = xˣ(1 + ln x).

**Worked example.** y = xˣ: ln y = x ln x; y′/y = ln x + 1; y′ = xˣ(1 + ln x).

**Common errors.** Treating xˣ as a power or an exponential.

### II-1.7 Derivative of a function with respect to another function

**Definition.** dy/dz = (dy/dx)/(dz/dx) for y = f(x), z = g(x).

**Key facts**
1. Equivalent to the chain rule: take the ratio of derivatives w.r.t. the common variable.

**Worked example.** Differentiate x² w.r.t. x³: (2x)/(3x²) = 2/(3x).

**Common errors.** Inverting the ratio.

### II-1.8 Second- and higher-order derivatives

**Definition.** d²y/dx² = d/dx(dy/dx); the nth derivative is obtained by repeating.

**Key facts**
1. d²y/dx² = f″(x).
2. For x = f(t), y = g(t): d²y/dx² = [d/dt(dy/dx)]/(dx/dt).
3. For y = eᵃˣ, yₙ = aⁿeᵃˣ.

**Worked example.** y = x³ + 2x: y′ = 3x² + 2, y″ = 6x, y‴ = 6.

**Common errors.** Using (dy/dx)² in place of d²y/dx².

---

## Part II, Unit 2 — Applications of Derivatives

### II-2.1 Rate measure and related rates

**Definition.** dy/dx gives the rate of change of y w.r.t. x. If x and y both depend on t, then dy/dt = (dy/dx)(dx/dt).

**Key facts**
1. Steps: write the relation, differentiate w.r.t. t, substitute values.
2. Sphere: V = (4/3)πr³, S = 4πr². Circle: A = πr². Cube: V = a³.

**Worked example.** A spherical balloon's radius increases at 2 cm/s. At r = 5 cm, dV/dt = 4πr² dr/dt = 4π(25)(2) = 200π cm³/s.

**Common errors.** Substituting numbers before differentiating.

### II-2.2 Approximations

**Definition.** For a small change Δx: Δy ≈ dy = f′(x)Δx; f(x + Δx) ≈ f(x) + f′(x)Δx.

**Key facts**
1. Absolute error = Δx; relative error = Δx/x; percentage error = 100Δx/x.
2. For y = xⁿ, % error in y ≈ n × % error in x.

**Worked example.** √25.3: f(x) = √x at x = 25, Δx = 0.3; f′ = 1/(2×5) = 0.1; ≈ 5 + 0.03 = 5.03.

**Common errors.** Choosing a base point that is not near.

### II-2.3 Tangents and normals to a curve

**Definition.** The **tangent** at P(x₁, y₁) has slope m = dy/dx at P; the **normal** is perpendicular to it.

**Key facts**
1. Tangent: y − y₁ = m(x − x₁).
2. Normal: y − y₁ = −(1/m)(x − x₁).
3. Horizontal tangent: dy/dx = 0; vertical: dy/dx = ∞.
4. Parametric: m = (dy/dt)/(dx/dt).

**Worked example.** Curve y = x² at (1, 1): m = 2. Tangent: y − 1 = 2(x − 1) ⇒ 2x − y − 1 = 0. Normal: y − 1 = −½(x − 1) ⇒ x + 2y − 3 = 0.

**Common errors.** Using the slope of the tangent in the normal.

### II-2.4 Rolle's theorem and Lagrange's mean-value theorem

**Definition.** **Rolle's theorem:** if f is continuous on [a, b], differentiable on (a, b) and f(a) = f(b), there is c ∈ (a, b) with f′(c) = 0. **Lagrange's MVT:** if f is continuous on [a, b] and differentiable on (a, b), there is c with f′(c) = [f(b) − f(a)]/(b − a).

**Key facts**
1. Three conditions of Rolle: continuity, differentiability, equal end values.
2. MVT drops the third condition.

**Worked example.** f(x) = x² − 4x + 3 on [1, 3]: f(1) = f(3) = 0. f′(x) = 2x − 4 = 0 ⇒ c = 2 ∈ (1, 3). Rolle verified. MVT for f(x) = x² on [1, 3]: slope = (9 − 1)/2 = 4 = 2c ⇒ c = 2.

**Common errors.** Applying them where f is not continuous (e.g., |x| at 0).

> **🧠 Mnemonic — Rolle's conditions**
> **"C-D-E: Continuous, Differentiable, Equal ends"**
> C — continuous on [a, b]
> D — differentiable on (a, b)
> E — f(a) = f(b)
> *Why it sticks:* CDE are consecutive letters; drop E and you have Lagrange.

### II-2.5 Increasing and decreasing functions

**Definition.** f is **increasing** on an interval if f′(x) ≥ 0 (strictly if f′ > 0) and **decreasing** if f′(x) ≤ 0.

**Key facts**
1. Find critical points f′(x) = 0; test signs in each interval.

**Worked example.** f(x) = x³ − 3x: f′ = 3(x − 1)(x + 1). Increasing for x < −1 and x > 1; decreasing on (−1, 1).

**Common errors.** Treating f′ = 0 points as intervals.

### II-2.6 Maxima and minima — first- and second-derivative tests

**Definition.** A **local maximum** at c: f(c) ≥ f(x) nearby; **local minimum**: f(c) ≤ f(x) nearby.

**Key facts**
1. Critical point: f′(c) = 0 (or does not exist).
2. **First derivative test:** f′ changes + to − at c ⇒ max; − to + ⇒ min; no change ⇒ neither.
3. **Second derivative test:** f′(c) = 0 and f″(c) < 0 ⇒ max; f″(c) > 0 ⇒ min; f″(c) = 0 inconclusive.

**Worked example.** f(x) = x³ − 3x: f′ = 0 at x = ±1; f″ = 6x. f″(1) = 6 > 0 ⇒ min, value −2. f″(−1) = −6 < 0 ⇒ max, value 2.

**Common errors.** Believing every critical point is an extremum.

> **🧠 Mnemonic — second derivative test**
> **"Happy face min, sad face max"**
> f″ > 0 (cup-shaped, happy) → minimum
> f″ < 0 (cap-shaped, sad) → maximum
> *Why it sticks:* the sign of f″ gives the curve's smile or frown.

### II-2.7 Absolute maximum and minimum

**Definition.** The greatest and least values of f on a closed interval [a, b].

**Key facts**
1. Evaluate f at critical points inside (a, b) and at the end points a, b.
2. Largest value = absolute maximum; smallest = absolute minimum.

**Worked example.** f(x) = x³ − 3x on [0, 2]: f(0) = 0, f(1) = −2, f(2) = 2. Abs. max 2 at x = 2; abs. min −2 at x = 1.

**Common errors.** Forgetting the end points.

### II-2.8 Applied maxima–minima problems

**Definition.** Optimisation of a quantity subject to a constraint.

**Key facts**
1. Write the quantity in one variable using the constraint, find f′ = 0, test with f″, check the sign.

**Worked example.** A rectangle of perimeter 40 m: x + y = 20; area A = x(20 − x); A′ = 20 − 2x = 0 ⇒ x = 10; A″ = −2 < 0 ⇒ max. A = 10 × 10 = 100 m² (a square).

**Common errors.** Not eliminating a variable before differentiating.

---

## Part II, Unit 3 — Indefinite Integration

### II-3.1 Integration as the inverse of differentiation; standard integrals

**Definition.** ∫f(x)dx = F(x) + C if F′(x) = f(x); C is the constant of integration.

**Key facts**
1. ∫xⁿdx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫(1/x)dx = ln|x| + C.
2. ∫eˣdx = eˣ + C; ∫aˣdx = aˣ/ln a + C.
3. ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C; ∫sec²x dx = tan x + C; ∫cosec²x dx = −cot x + C.
4. ∫sec x tan x dx = sec x + C; ∫cosec x cot x dx = −cosec x + C.
5. ∫tan x dx = ln|sec x| + C; ∫cot x dx = ln|sin x| + C; ∫sec x dx = ln|sec x + tan x| + C; ∫cosec x dx = ln|cosec x − cot x| + C.
6. ∫1/√(a² − x²)dx = sin⁻¹(x/a) + C; ∫1/(a² + x²)dx = (1/a) tan⁻¹(x/a) + C.

**Worked example.** ∫(3x² + 2/x − 4)dx = x³ + 2 ln|x| − 4x + C.

**Common errors.** Forgetting +C; ∫1/x = x⁰/0.

> **🧠 Mnemonic — signs of integrals of trig**
> **"Sine goes to minus cos; co-ings keep the minus"**
> ∫sin x = −cos x; ∫cosec²x = −cot x; ∫cosec x cot x = −cosec x
> *Why it sticks:* derivative of every "co" function carries a minus; integrals reverse it.

### II-3.2 Method of substitution

**Definition.** Put u = g(x) so that ∫f(g(x))g′(x)dx = ∫f(u)du.

**Key facts**
1. ∫f′(x)/f(x) dx = ln|f(x)| + C.
2. ∫f(ax + b)dx = F(ax + b)/a + C.
3. ∫[f(x)]ⁿ f′(x)dx = [f(x)]ⁿ⁺¹/(n + 1) + C.

**Worked example.** ∫2x/(x² + 1) dx: u = x² + 1, du = 2x dx, = ln(x² + 1) + C. ∫x e^{x²} dx = ½e^{x²} + C.

**Common errors.** Not converting dx to du.

### II-3.3 Integration by parts

**Definition.** ∫u v dx = u∫v dx − ∫[u′ ∫v dx]dx.

**Key facts**
1. Choose u by **ILATE**.
2. ∫ln x dx = x ln x − x + C.

**Worked example.** ∫x eˣ dx: u = x, v = eˣ: = x eˣ − ∫eˣ dx = (x − 1)eˣ + C.

**Common errors.** Selecting u as the exponential.

> **🧠 Mnemonic — ILATE**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* pick as u whichever comes first in ILATE; the rest is v.

### II-3.4 Integration by partial fractions

**Definition.** Splitting a rational function P(x)/Q(x) (deg P < deg Q) into simpler fractions before integrating.

**Key facts**
1. Distinct linear factors: A/(x − a) + B/(x − b).
2. Repeated factor: A/(x − a) + B/(x − a)².
3. Irreducible quadratic: (Ax + B)/(x² + px + q).
4. If deg P ≥ deg Q, divide first.

**Worked example.** ∫1/((x−1)(x−2)) dx: 1/((x−1)(x−2)) = A/(x−1) + B/(x−2). A = 1/(1−2) = −1, B = 1/(2−1) = 1. Integral = −ln|x−1| + ln|x−2| + C = ln|(x−2)/(x−1)| + C.

**Common errors.** Skipping long division in improper fractions.

### II-3.5 Integrals of the form 1/(ax²+bx+c) and (px+q)/(ax²+bx+c), and their surd counterparts

**Definition.** Complete the square to reduce to standard forms.

**Key facts**
1. ∫dx/(ax² + bx + c) → complete square → (1/a)∫dx/((x + b/2a)² ± k²).
2. For (px + q): write px + q = A(2ax + b) + B (derivative of the denominator), integrate as A ln|ax²+bx+c| + B∫dx/(ax²+bx+c).
3. Surds: ∫dx/√(ax²+bx+c), ∫(px+q)dx/√(ax²+bx+c) handled the same way.

**Worked example.** ∫dx/(x² + 4x + 13) = ∫dx/((x+2)² + 9) = (1/3) tan⁻¹((x+2)/3) + C. For ∫(2x+3)/(x²+2x+5): 2x+3 = (2x+2)+1, giving ln(x²+2x+5) + ½ tan⁻¹((x+1)/2) + C.

**Common errors.** Forgetting the 1/a factor.

### II-3.6 Integrals of √(a² ± x²) and √(x² − a²)

**Definition.** Standard results derived by parts or trig substitution.

**Key facts**
1. ∫√(a² − x²)dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C.
2. ∫√(x² + a²)dx = (x/2)√(x² + a²) + (a²/2) ln|x + √(x² + a²)| + C.
3. ∫√(x² − a²)dx = (x/2)√(x² − a²) − (a²/2) ln|x + √(x² − a²)| + C.
4. ∫dx/√(x² ± a²) = ln|x + √(x² ± a²)| + C.

**Worked example.** ∫√(9 − x²)dx = (x/2)√(9 − x²) + (9/2) sin⁻¹(x/3) + C.

**Common errors.** Using + for √(x² − a²).

> **🧠 Mnemonic — sign in the log term**
> **"Plus a-squared for plus, minus for minus"**
> √(x² + a²): + (a²/2) ln…
> √(x² − a²): − (a²/2) ln…
> *Why it sticks:* the sign in front of a² copies the sign inside the root.

### II-3.7 Integrals of eˣ[f(x) + f′(x)]

**Definition.** ∫eˣ[f(x) + f′(x)]dx = eˣ f(x) + C.

**Key facts**
1. Arises from integration by parts with the terms cancelling.
2. Also ∫e^{ax}[a f + f′]dx = e^{ax} f + C.

**Worked example.** ∫eˣ(sin x + cos x)dx = eˣ sin x + C (f = sin x, f′ = cos x). ∫eˣ(1/x − 1/x²)dx = eˣ/x + C.

**Common errors.** Applying it when f′ has the wrong sign.

### II-3.8 Reduction-type standard results

**Definition.** Standard results that follow from repeated by-parts or substitution.

**Key facts**
1. ∫eᵃˣ sin bx dx = eᵃˣ(a sin bx − b cos bx)/(a² + b²) + C.
2. ∫eᵃˣ cos bx dx = eᵃˣ(a cos bx + b sin bx)/(a² + b²) + C.
3. ∫sin²x dx = x/2 − sin 2x/4 + C; ∫cos²x dx = x/2 + sin 2x/4 + C.
4. ∫sec³x dx = ½ sec x tan x + ½ ln|sec x + tan x| + C.

**Worked example.** ∫e^{2x} sin 3x dx = e^{2x}(2 sin 3x − 3 cos 3x)/13 + C.

**Common errors.** Interchanging a and b in the numerator.

---

## Part II, Unit 4 — Definite Integration

### II-4.1 Definite integral as the limit of a sum

**Definition.** ∫ₐᵇ f(x)dx = lim_{n→∞} h[f(a) + f(a+h) + … + f(a+(n−1)h)], h = (b − a)/n.

**Key facts**
1. Σ i = n(n+1)/2; Σ i² = n(n+1)(2n+1)/6; Σ i³ = [n(n+1)/2]².
2. For ∫₀¹ x dx use h = 1/n.

**Worked example.** ∫₀² x dx: h = 2/n; sum = h·Σ(ih) = h²·n(n−1)/2 = (4/n²)(n(n−1)/2) = 2(1 − 1/n) → 2. Check: x²/2 from 0 to 2 = 2.

**Common errors.** Using n instead of n − 1 terms without adjusting.

### II-4.2 Fundamental theorem of integral calculus

**Definition.** If F′(x) = f(x), then ∫ₐᵇ f(x)dx = F(b) − F(a). Also d/dx ∫ₐˣ f(t)dt = f(x).

**Key facts**
1. No constant of integration is needed.
2. Linearity: ∫(f ± g) = ∫f ± ∫g.

**Worked example.** ∫₁³ x² dx = [x³/3]₁³ = 27/3 − 1/3 = 26/3.

**Common errors.** Computing F(a) − F(b).

### II-4.3 Evaluation by substitution and by parts

**Definition.** Change limits with the substitution; by-parts: ∫ₐᵇ u v dx = [u∫v]ₐᵇ − ∫ₐᵇ u′∫v dx.

**Key facts**
1. If u = g(x), new limits are g(a) and g(b); no back-substitution.
2. Parts: evaluate the boundary term at both limits.

**Worked example.** ∫₀¹ 2x/(1 + x²) dx: u = 1 + x², limits 1 to 2: ∫₁² du/u = ln 2. By parts: ∫₀¹ x eˣ dx = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1) = 1.

**Common errors.** Keeping old limits after substitution.

### II-4.4 Properties of definite integrals and their use

**Definition.** Rules that simplify evaluation.

**Key facts**
1. ∫ₐᵇ f(x)dx = ∫ₐᵇ f(t)dt = −∫ᵇₐ f(x)dx.
2. ∫ₐᵇ f = ∫ₐᶜ f + ∫ᶜᵇ f.
3. ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx.
4. ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a − x)dx.
5. ∫₀²ᵃ f(x)dx = 2∫₀ᵃ f(x)dx if f(2a − x) = f(x); = 0 if f(2a − x) = −f(x).

**Worked example.** I = ∫₀^{π/2} sin x/(sin x + cos x) dx. By property 4: I = ∫ cos x/(cos x + sin x). Adding: 2I = ∫₀^{π/2} 1 dx = π/2, so I = π/4.

**Common errors.** Applying the property without verifying the condition.

> **🧠 Mnemonic — the king property**
> **"a + b − x, the King flips the interval"**
> ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx
> *Why it sticks:* add the two integrals and the denominators often become equal.

### II-4.5 Integration of even and odd functions over symmetric intervals

**Definition.** f is even if f(−x) = f(x); odd if f(−x) = −f(x).

**Key facts**
1. ∫₋ₐᵃ f(x)dx = 2∫₀ᵃ f(x)dx for even f.
2. ∫₋ₐᵃ f(x)dx = 0 for odd f.

**Worked example.** ∫₋₁¹ (x³ + x² )dx = 0 + 2∫₀¹ x² dx = 2/3.

**Common errors.** Calling x² + x even or odd (it is neither).

> **🧠 Mnemonic — even/odd integrals**
> **"Even doubles, Odd zeroes"**
> Even → 2 × (half-range integral)
> Odd → 0
> *Why it sticks:* even is symmetric so halves add; odd cancels itself.

---

## Part II, Unit 5 — Application of Definite Integration

### II-5.1 Area under a curve bounded by the x-axis or the y-axis

**Definition.** The area between y = f(x), the x-axis and x = a, x = b is A = ∫ₐᵇ |y| dx. Area bounded by x = g(y), the y-axis and y = c, y = d is A = ∫ᶜᵈ |x| dy.

**Key facts**
1. If the curve lies below the axis, the integral is negative: take the modulus piecewise.
2. Split the integral at points where the curve crosses the axis.

**Worked example.** Area under y = x² from x = 0 to 3: ∫₀³ x² dx = 27/3 = 9 sq. units. Area of y = sin x from 0 to 2π: 2∫₀^π sin x dx = 2[−cos x]₀^π = 2 × 2 = 4 (the plain integral is 0).

**Common errors.** Getting 0 when areas above and below cancel.

### II-5.2 Area between a curve and a line

**Definition.** Area between a curve y = f(x) and a line y = mx + c over their intersection interval: A = ∫ₐᵇ |f(x) − (mx + c)| dx.

**Key facts**
1. Find the intersection points to set the limits.
2. Upper function minus lower function.

**Worked example.** Parabola y = x² and line y = x: intersect at x = 0, 1. A = ∫₀¹ (x − x²)dx = [x²/2 − x³/3]₀¹ = 1/2 − 1/3 = 1/6.

**Common errors.** Subtracting in the wrong order.

### II-5.3 Area between two curves

**Definition.** A = ∫ₐᵇ [f(x) − g(x)]dx where f ≥ g on [a, b] and a, b are the points of intersection.

**Key facts**
1. Solve f(x) = g(x) for limits.
2. If curves cross inside, split the interval.

**Worked example.** y² = 4x and x² = 4y meet at (0,0) and (4,4). A = ∫₀⁴ (2√x − x²/4)dx = [4x^{3/2}/3 − x³/12]₀⁴ = 32/3 − 64/12 = 32/3 − 16/3 = 16/3.

**Common errors.** Taking the wrong curve as the upper one.

> **🧠 Mnemonic — area between curves**
> **"Top minus Bottom, Right minus Left"**
> Vertical strips (dx): top curve − bottom curve
> Horizontal strips (dy): right curve − left curve
> *Why it sticks:* always larger minus smaller so area is positive.

### II-5.4 Area of a circle, ellipse and parabola by integration

**Definition.** Standard areas obtained by integration.

**Key facts**
1. Circle x² + y² = a²: area = 4∫₀ᵃ √(a² − x²)dx = πa².
2. Ellipse x²/a² + y²/b² = 1: area = 4∫₀ᵃ (b/a)√(a² − x²)dx = πab.
3. Parabola y² = 4ax, bounded by the latus rectum x = a: area = 2∫₀ᵃ 2√(a x)dx = 8a²/3.
4. Area between the parabola y² = 4ax and its latus rectum = (8/3)a².

**Worked example.** Ellipse x²/25 + y²/16 = 1: area = π × 5 × 4 = 20π. Parabola y² = 4x, x from 0 to 1 (a = 1): 2∫₀¹ 2√x dx = 4 × (2/3) = 8/3.

**Common errors.** Using only one quadrant's area.

---

## Part II, Unit 6 — Differential Equations

### II-6.1 Order and degree of a differential equation

**Definition.** The **order** is the order of the highest derivative; the **degree** is the power of the highest-order derivative after the equation is made polynomial in derivatives.

**Key facts**
1. Degree is defined only if the equation is a polynomial in the derivatives.
2. (d²y/dx²)³ + (dy/dx)⁴ = 0: order 2, degree 3.

**Worked example.** y″ + (y′)² + y = sin x: order 2, degree 1. √(1 + y′) = y″: square: 1 + y′ = (y″)², order 2, degree 2.

**Common errors.** Using the highest power of any derivative instead of the highest-order derivative's power.

> **🧠 Mnemonic — order vs degree**
> **"Order = Offspring (derivative level), Degree = Dignity (its power)"**
> Order: highest derivative present
> Degree: power of that highest derivative
> *Why it sticks:* both start with the same letter pairing: Order–Offspring, Degree–power.

### II-6.2 Formation of a differential equation from a family of curves

**Definition.** Eliminate the n arbitrary constants of a family by differentiating n times.

**Key facts**
1. Number of arbitrary constants = order of the resulting equation.
2. Differentiate, then eliminate.

**Worked example.** Eliminate A from y = Ax + A²: differentiating, y′ = A, so y = xy′ + (y′)² (order 1, one constant).

**Common errors.** Retaining arbitrary constants in the final equation.

### II-6.3 General and particular solutions

**Definition.** The **general solution** contains as many arbitrary constants as the order; a **particular solution** has the constants fixed by initial conditions.

**Key facts**
1. Initial condition: y(x₀) = y₀.
2. y = Ce^x is a general solution of dy/dx = y; with y(0) = 2, C = 2.

**Worked example.** dy/dx = 2x with y(0) = 1: y = x² + C; 1 = C; y = x² + 1.

**Common errors.** Substituting the initial condition before integrating.

### II-6.4 Solution by variables separable

**Definition.** If dy/dx = f(x)g(y), write dy/g(y) = f(x)dx and integrate both sides.

**Key facts**
1. Divide by g(y) (check g(y) = 0 solutions separately).
2. Put one constant C on one side.

**Worked example.** dy/dx = xy: ∫dy/y = ∫x dx ⇒ ln|y| = x²/2 + c ⇒ y = Ce^{x²/2}.

**Common errors.** Adding a constant on both sides.

### II-6.5 Homogeneous differential equations

**Definition.** dy/dx = f(x, y)/g(x, y) where f and g are homogeneous of the same degree.

**Key facts**
1. Put y = vx; dy/dx = v + x dv/dx; then separate v and x.
2. Replace v = y/x at the end.

**Worked example.** dy/dx = (x + y)/x: v + x dv/dx = 1 + v ⇒ x dv/dx = 1 ⇒ v = ln|x| + C ⇒ y = x(ln|x| + C).

**Common errors.** Not substituting back y/x.

### II-6.6 Linear differential equations of the first order — integrating factor

**Definition.** dy/dx + Py = Q (P, Q functions of x). The **integrating factor** is IF = e^{∫P dx}.

**Key facts**
1. Solution: y·IF = ∫Q·IF dx + C.
2. For dx/dy + Px = Q (P, Q functions of y): x·IF = ∫Q·IF dy + C, IF = e^{∫P dy}.

**Worked example.** dy/dx + 2y = e^{-x}: IF = e^{2x}. y e^{2x} = ∫e^{-x} e^{2x}dx = ∫eˣ dx = eˣ + C. So y = e^{-x} + C e^{-2x}.

**Common errors.** Dividing by the coefficient of dy/dx first.

> **🧠 Mnemonic — linear DE**
> **"IF = e to the integral of P; y times IF equals integral of Q times IF"**
> y·e^{∫P} = ∫Q·e^{∫P} dx + C
> *Why it sticks:* the IF wraps both sides in the same factor.

### II-6.7 Applications — growth and decay, Newton's law of cooling, half-life, surface area, bacterial colony growth

**Definition.** Differential equations modelling real situations.

**Key facts**
1. Growth/decay: dN/dt = kN ⇒ N = N₀e^{kt} (k > 0 growth, k < 0 decay).
2. Half-life: N = N₀e^{−λt}, T½ = ln 2/λ.
3. Newton's cooling: dT/dt = −k(T − Tₛ) ⇒ T = Tₛ + (T₀ − Tₛ)e^{−kt}.
4. Bacteria: population grows at a rate proportional to current population: N = N₀e^{kt}.
5. Surface area problems: the rate proportional to the area leads to dV/dt ∝ S.

**Worked example.** Population doubles in 10 years. N = N₀e^{kt}: 2 = e^{10k} ⇒ k = ln 2/10 = 0.0693. Time to triple: e^{kt} = 3 ⇒ t = ln 3/k = 1.0986/0.0693 = 15.85 years.

**Common errors.** Sign of k for decay.

---

## Part II, Unit 7 — Probability Distributions

### II-7.1 Random variables — discrete and continuous

**Definition.** A **random variable** X assigns a real number to each outcome of an experiment. **Discrete** if it takes finite or countably many values; **continuous** if it takes any value in an interval.

**Key facts**
1. Number of heads in 3 tosses: discrete (0 to 3).
2. Height or time: continuous.

**Worked example.** Two dice sum S ∈ {2, …, 12}: discrete.

**Common errors.** Calling "time" discrete.

### II-7.2 Probability mass function and probability distribution of a discrete random variable

**Definition.** The **p.m.f.** P(X = xᵢ) = pᵢ satisfies pᵢ ≥ 0 and Σpᵢ = 1.

**Key facts**
1. The probability distribution is the table of xᵢ and pᵢ.
2. Cumulative distribution F(x) = P(X ≤ x).

**Worked example.** X = number of heads in two tosses: P(0) = 1/4, P(1) = 1/2, P(2) = 1/4; sum = 1.

**Common errors.** Probabilities that do not sum to 1.

### II-7.3 Expected value (mean), variance and standard deviation of a discrete random variable

**Definition.** E(X) = μ = Σxᵢpᵢ; Var(X) = E(X²) − [E(X)]²; σ = √Var(X).

**Key facts**
1. E(aX + b) = aE(X) + b.
2. Var(aX + b) = a²Var(X).
3. E(X²) = Σxᵢ²pᵢ.

**Worked example.** From 7.2: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1. E(X²) = 0 + 1/2 + 4/4 = 3/2. Var = 3/2 − 1 = 1/2. σ = 0.707.

**Common errors.** Forgetting to square the mean in the variance.

> **🧠 Mnemonic — variance**
> **"Mean of squares minus Square of mean"**
> Var(X) = E(X²) − [E(X)]²
> *Why it sticks:* the variance is always non-negative, so the "mean of squares" must be the larger one.

### II-7.4 Probability density function and cumulative distribution function (continuous)

**Definition.** The **p.d.f.** f(x) satisfies f(x) ≥ 0 and ∫₋∞^∞ f(x)dx = 1; P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx. The **c.d.f.** F(x) = ∫₋∞ˣ f(t)dt.

**Key facts**
1. P(X = c) = 0 for a continuous variable.
2. f(x) = F′(x).

**Worked example.** f(x) = kx on [0, 2]: ∫₀² kx dx = 2k = 1 ⇒ k = 1/2. P(X ≤ 1) = ∫₀¹ x/2 dx = 1/4.

**Common errors.** Treating f(x) itself as a probability.

### II-7.5 Mean and variance of a continuous random variable

**Definition.** μ = ∫ x f(x)dx; Var(X) = ∫ x² f(x)dx − μ².

**Key facts**
1. Integrals taken over the support of f.

**Worked example.** f(x) = x/2 on [0, 2]: μ = ∫₀² x²/2 dx = 8/6 = 4/3. E(X²) = ∫₀² x³/2 dx = 16/8 = 2. Var = 2 − 16/9 = 2/9.

**Common errors.** Using f(x) instead of x f(x).

---

## Part II, Unit 8 — Binomial Distribution

### II-8.1 Bernoulli trials and their conditions

**Definition.** A **Bernoulli trial** has exactly two outcomes, success (probability p) and failure (q = 1 − p). A sequence qualifies as Bernoulli trials if the conditions below hold.

**Key facts**
1. A fixed number n of trials.
2. Each trial has only two outcomes (success/failure).
3. Trials are independent.
4. The probability of success p is the same in every trial.

**Worked example.** Tossing a coin 5 times for heads: n = 5, p = 1/2. Drawing cards without replacement is not Bernoulli (p changes).

**Common errors.** Applying the binomial law to dependent draws.

> **🧠 Mnemonic — Bernoulli conditions**
> **"F-I-T-S: Fixed n, Independent, Two outcomes, Same p"**
> F — fixed number of trials
> I — independent trials
> T — two outcomes
> S — same probability of success
> *Why it sticks:* a binomial setting "FITS" the formula.

### II-8.2 The binomial distribution — probability of exactly r successes

**Definition.** X ~ B(n, p): P(X = r) = ⁿC_r p^r q^{n−r}, r = 0, 1, …, n.

**Key facts**
1. Σ P(X = r) = (q + p)ⁿ = 1.
2. ⁿC_r = n!/[r!(n − r)!].
3. P(at least one success) = 1 − qⁿ.

**Worked example.** A die is thrown 4 times; P(exactly two sixes): n = 4, p = 1/6, q = 5/6. P = ⁴C₂ (1/6)² (5/6)² = 6 × (1/36)(25/36) = 150/1296 = 25/216 ≈ 0.1157.

**Common errors.** Omitting ⁿC_r.

> **🧠 Mnemonic — binomial term**
> **"n choose r, p to the r, q to the rest"**
> P(X = r) = ⁿC_r · pʳ · q^{n−r}
> *Why it sticks:* the exponents on p and q add to n.

### II-8.3 Mean, variance and standard deviation of the binomial distribution

**Definition.** For X ~ B(n, p).

**Key facts**
1. Mean μ = np.
2. Variance σ² = npq.
3. Standard deviation σ = √(npq).
4. Variance < mean always (q < 1).

**Worked example.** n = 10, p = 0.3: mean = 3, variance = 10 × 0.3 × 0.7 = 2.1, σ = 1.45.

**Common errors.** Using npq as the standard deviation (it is the variance).

> **🧠 Mnemonic — binomial moments**
> **"N-P for the mean, N-P-Q for the variance"**
> mean = np; variance = npq
> *Why it sticks:* the variance is the mean with q added on.

### II-8.4 The mode of a binomial distribution

**Definition.** The value of r with greatest probability.

**Key facts**
1. Compute (n + 1)p. If it is not an integer, mode = ⌊(n + 1)p⌋.
2. If (n + 1)p is an integer, there are two modes: (n + 1)p and (n + 1)p − 1.

**Worked example.** n = 10, p = 1/2: (n + 1)p = 5.5, mode = 5. n = 9, p = 0.5: 10 × 0.5 = 5, so modes 5 and 4.

**Common errors.** Using np instead of (n + 1)p.

### II-8.5 Applications and numerical problems

**Definition.** Using B(n, p) to find probabilities such as "at most", "at least", "between".

**Key facts**
1. At least one: 1 − qⁿ.
2. At most r: Σ_{k=0}^{r} ⁿC_k p^k q^{n−k}.
3. Find n or p from given conditions through mean and variance (np, npq).

**Worked example.** Mean 4 and variance 3 of a binomial: npq/np = q = 3/4, p = 1/4, n = 4/(1/4) = 16. B(16, 1/4).
Probability of at least one success in 3 tosses of a fair coin: 1 − (1/2)³ = 7/8.

**Common errors.** Using ⌊mean⌋ as mode.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | when each connective is FALSE/TRUE | A-O-I: "And Only if both, Or Is lenient, If breaks on T→F" | A — And: true only when both true ; O — Or: false only when both false ; I — If–then: false only for T then F |
| 2 | three types of pattern | T-C-C: "Tautology Always, Contradiction Never, Contingency Sometimes" | T — Tautology: true in all rows ; C — Contradiction: false in all rows ; C — Contingency: mixed |
| 3 | negating a quantified statement | "Break the line, change the sign" | Break the line (the negation bar) over the connective → flip ∧ to ∨ (or ∨ to ∧) ; Change the sign → flip ∀ to ∃ (or ∃ to ∀) and negate the inner part |
| 4 | the three relatives of p → q | "C-I-C: Converse Changes places, Inverse Inserts nots, Contrapositive does Both" | Converse — swap p and q: q → p ; Inverse — negate both: ~p → ~q ; Contrapositive — swap and negate: ~q → ~p |
| 5 | circuit and logic link | "Series = AND, Parallel = OR" | S — Series switches in a line → ∧ ; P — Parallel branches → ∨ |
| 6 | the three operations | "S-M-A: Swap, Multiply, Add" | S — Swap two rows ; M — Multiply a row by a non-zero constant ; A — Add a multiple of one row to another |
| 7 | sign pattern of cofactors (3×3) | "Plus-Minus-Plus checkerboard" | + − + ; − + − ; + − + |
| 8 | reversal law | "Socks and shoes" | Put on: socks (B) then shoes (A) → AB ; Take off: shoes first (A⁻¹), then socks (B⁻¹) → B⁻¹A⁻¹ |
| 9 | outcomes when |A| = 0 | "Zero det: Zero → Nothing, Zero → Many" | (adj A)B ≠ O → no solution (inconsistent) ; (adj A)B = O → infinitely many solutions |
| 10 | principal ranges | "Sin and Cosec, Tan: around zero; Cos, Cot, Sec: start at zero" | sin⁻¹, tan⁻¹, cosec⁻¹ → symmetric about 0 (−π/2 to π/2) ; cos⁻¹, cot⁻¹, sec⁻¹ → begin at 0, end at π (upper half) |
| 11 | complementary pairs | "Co-pairs add to a right angle" | sin⁻¹ + cos⁻¹ = π/2 ; tan⁻¹ + cot⁻¹ = π/2 ; sec⁻¹ + cosec⁻¹ = π/2 |
| 12 | general solution forms | "Sine alternates, Cosine plus-minus, Tangent just adds" | sin → nπ + (−1)ⁿα ; cos → 2nπ ± α ; tan → nπ + α |
| 13 | projection rule | "Side = sum of the other two sides' projections" | a = b cos C + c cos B |
| 14 | half-angle pattern | "Sine uses (s−b)(s−c), Cos uses s(s−a), both over bc" | sin(A/2): products of the two *other* (s − x) terms ; cos(A/2): s times (s − a) of its own side |
| 15 | radii | "Δ over s (in), Δ over s−a (ex)" | r = Δ/s; r₁ = Δ/(s − a) |
| 16 | nature of lines | "h-square minus ab: Positive Parts, Zero Same, Negative None" | h² − ab > 0 → two distinct real lines ; h² − ab = 0 → coincident ; h² − ab < 0 → no real lines |
| 17 | the determinant | "abc plus 2fgh minus af², bg², ch²" | abc + 2fgh − af² − bg² − ch² = 0 |
| 18 | section formula | "Cross-multiply: m goes with the far point" | r = (m·q + n·p)/(m + n) |
| 19 | cyclic cross products | "i, j, k round the clock: forward +, backward −" | i × j = k, j × k = i, k × i = j (forward) ; j × i = −k, k × j = −i, i × k = −j (backward) |
| 20 | BAC-CAB rule | "BAC minus CAB" | a × (b × c) = b(a·c) − c(a·b) |
| 21 | shortest distance | "Triple product on top, cross-length below" | d = /(a₂ − a₁)·(b₁ × b₂)/ / /b₁ × b₂/ |
| 22 | four forms of a plane | "P-N-T-I: Point-normal, Normal form, Three points, Intercepts" | P — (r − a)·n = 0 ; N — r·n̂ = p ; T — (r − a)·[(b−a)×(c−a)] = 0 ; I — x/a + y/b + z/c = 1 |
| 23 | graphical method steps | "G-L-C-E: Graph, Locate, Corners, Evaluate" | G — Graph the constraints ; L — Locate the feasible region ; C — Find the Corner points ; E — Evaluate Z at each |
| 24 | which inequality | "Diet needs at least, Factory has at most" | Diet → ≥ (minimum nutrients), minimise cost ; Manufacturing → ≤ (limited resources), maximise profit |
| 25 | chain rule | "Outside-in, then times inside" | Differentiate the outer function (keeping inside unchanged), then multiply by the derivative of the inner. |
| 26 | signs of inverse trig derivatives | "Co means minus" | cos⁻¹, cot⁻¹, cosec⁻¹ → negative ; sin⁻¹, tan⁻¹, sec⁻¹ → positive |
| 27 | Rolle's conditions | "C-D-E: Continuous, Differentiable, Equal ends" | C — continuous on [a, b] ; D — differentiable on (a, b) ; E — f(a) = f(b) |
| 28 | second derivative test | "Happy face min, sad face max" | f″ > 0 (cup-shaped, happy) → minimum ; f″ < 0 (cap-shaped, sad) → maximum |
| 29 | signs of integrals of trig | "Sine goes to minus cos; co-ings keep the minus" | ∫sin x = −cos x; ∫cosec²x = −cot x; ∫cosec x cot x = −cosec x |
| 30 | ILATE | ILATE | I — Inverse trigonometric ; L — Logarithmic ; A — Algebraic ; T — Trigonometric ; E — Exponential |
| 31 | sign in the log term | "Plus a-squared for plus, minus for minus" | √(x² + a²): + (a²/2) ln… ; √(x² − a²): − (a²/2) ln… |
| 32 | the king property | "a + b − x, the King flips the interval" | ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a + b − x)dx |
| 33 | even/odd integrals | "Even doubles, Odd zeroes" | Even → 2 × (half-range integral) ; Odd → 0 |
| 34 | area between curves | "Top minus Bottom, Right minus Left" | Vertical strips (dx): top curve − bottom curve ; Horizontal strips (dy): right curve − left curve |
| 35 | order vs degree | "Order = Offspring (derivative level), Degree = Dignity (its power)" | Order: highest derivative present ; Degree: power of that highest derivative |
| 36 | linear DE | "IF = e to the integral of P; y times IF equals integral of Q times IF" | y·e^{∫P} = ∫Q·e^{∫P} dx + C |
| 37 | variance | "Mean of squares minus Square of mean" | Var(X) = E(X²) − [E(X)]² |
| 38 | Bernoulli conditions | "F-I-T-S: Fixed n, Independent, Two outcomes, Same p" | F — fixed number of trials ; I — independent trials ; T — two outcomes ; S — same probability of success |
| 39 | binomial term | "n choose r, p to the r, q to the rest" | P(X = r) = ⁿC_r · pʳ · q^{n−r} |
| 40 | binomial moments | "N-P for the mean, N-P-Q for the variance" | mean = np; variance = npq |

---

## Sources
- Parent syllabus: `../MH_Class-12_Science-PCM.md` §3.3 (Mathematics & Statistics, Science).
- Textbook: *Mathematics and Statistics (Arts and Science) Part I* and *Part II, Standard Twelve*, Balbharati, Pune (2020 edition).
- Standard Class 12 results (MSBSHSE curriculum); see the Unverified note at the top.
