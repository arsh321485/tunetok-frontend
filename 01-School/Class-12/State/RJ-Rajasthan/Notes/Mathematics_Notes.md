---
notes_for: school|RJ|Class-12|Science-PCM
board: BSER Rajasthan (RBSE)
level: Class 12 (Senior Secondary / Board)
subject: Mathematics
textbook: Mathematics Part I and Part II — Textbook for Class XII (NCERT, गणित)
session: 2026-27
mnemonic_count: 46
last_written: 2026-10-19
---

# Rajasthan (RBSE) Class 12 Science (PCM) — Mathematics: Complete Study Notes

*Based on the syllabus in `../RJ_Class-12_Science-PCM.md` (section 3.3), also prescribed as the optional sixth subject in `../RJ_Class-12_Commerce.md` (section 3.4) · Textbooks: NCERT *Mathematics Part I* and *Part II***

## How to use these notes

The six units of section 3.3 are the six `##` sections; every item named in the "Sub-topics" column has its own `###` heading in syllabus order, numbered Unit.item. Each heading carries Definition, Key facts, Rules, a fully worked example, Common errors and, wherever there is a list, sequence or classification, a mnemonic block with its expansion. All mnemonics are collected in the Master List at the end. **RBSE weightage (80 marks):** Relations and Functions 7, Algebra 10, **Calculus 36**, **Vectors and 3-D Geometry 16**, Linear Programming 4, Probability 7. (CBSE: 8, 10, 35, 14, 5, 8 — do not use CBSE weightage tables for RBSE.) Theory 80 + Internal 20 = 100. Check every worked answer by substituting back.

> **RBSE scope note.** The notes follow the Rajasthan list, which keeps some items CBSE has rationalised away: composite functions and inverse of a function, elementary properties of inverse trigonometric functions, properties of determinants, Rolle's and Lagrange's theorems, tangents and normals, approximation, area between two curves, and formation of differential equations (each has its own heading). The Rajasthan list does **not** include the equation of a plane in 3-D (3-D geometry here is lines only), nor the binomial distribution (Probability ends with the mean of a random variable). Those topics are therefore not covered. Commerce candidates taking Mathematics as a sixth subject use the same notes.

> ⚠️ Unverified — the BSER anudeshika PDF was not fetched directly; the unit weightage and sub-topic list are taken from the parent syllabus file.

---

## Unit 1 — Relations and Functions (Chapters 1 and 2) (7 marks)

### 1.1 Types of relations — reflexive, symmetric, transitive and equivalence relations

**Definition.** A **relation** R from a set A to a set B is a subset of A × B; a relation on A is a subset of A × A. R on A is **reflexive** if (a, a) ∈ R for every a ∈ A; **symmetric** if (a, b) ∈ R ⇒ (b, a) ∈ R; **transitive** if (a, b) ∈ R and (b, c) ∈ R ⇒ (a, c) ∈ R. R is an **equivalence relation** if it is reflexive, symmetric and transitive together.

**Key facts**
1. The **empty relation** (no pair) and the **universal relation** (R = A × A) are the two trivial relations; the universal relation is an equivalence relation.
2. The **identity relation** {(a, a) : a ∈ A} is an equivalence relation.
3. If A has n elements, A × A has n² pairs, so there are 2^(n²) relations on A.
4. An equivalence relation splits A into disjoint **equivalence classes**; every element lies in exactly one class and all elements of a class are related to each other.
5. The relation "is parallel to" on lines, "is congruent to" on triangles, "has the same remainder on division by m" on integers are equivalence relations.

**Rules.** To prove a relation is an equivalence relation, prove all three properties separately; to disprove, one failing pair suffices. A relation can be symmetric and transitive without being reflexive only if some element is related to nothing.

**Worked example.** On Z define R = {(a, b) : a − b is divisible by 3}.
- Reflexive: a − a = 0 = 3 × 0, so (a, a) ∈ R.
- Symmetric: if a − b = 3k then b − a = 3(−k), so (b, a) ∈ R.
- Transitive: a − b = 3k and b − c = 3m give a − c = 3(k + m), so (a, c) ∈ R.
Hence R is an equivalence relation; the classes are [0] = {…, −3, 0, 3, …}, [1] = {…, −2, 1, 4, …}, [2] = {…, −1, 2, 5, …}.
Counter-case: on A = {1, 2, 3}, R = {(1, 2), (2, 1)} is symmetric but not reflexive ((1, 1) ∉ R) and not transitive ((1, 2), (2, 1) force (1, 1)).

**Common errors**
- Calling "a < b" on N symmetric or reflexive; it is only transitive.
- Checking transitivity only for pairs that look "nice"; you must test every chain.
- Forgetting that (a, b) and (b, a) together force (a, a) when checking transitivity.

> **🧠 Mnemonic — The three properties of an equivalence relation**
> **RST**
> R — Reflexive: every element related to itself, (a, a)
> S — Symmetric: (a, b) ⇒ (b, a), the pair can be flipped
> T — Transitive: (a, b), (b, c) ⇒ (a, c), the chain can be shortcut
> *Why it sticks:* "RST" is the same letter run as R-S-T in the alphabet, so the order never changes.

### 1.2 Types of functions — one-one, onto and bijective

**Definition.** A **function** f : A → B assigns to each element of A exactly one element of B. f is **one-to-one (injective)** if f(x₁) = f(x₂) ⇒ x₁ = x₂. f is **onto (surjective)** if every y ∈ B equals f(x) for some x ∈ A, i.e. range = codomain. A function that is both is **bijective**.

**Key facts**
1. For finite sets with |A| = m, |B| = n: number of functions = nᵐ; one-one functions = n!/(n − m)! (needs n ≥ m); bijections = n! (needs m = n).
2. A one-one function between finite sets of equal size is automatically onto, and vice versa.
3. The **composition** gof(x) = g(f(x)) of bijections is a bijection.
4. f is **invertible** exactly when it is bijective; then f⁻¹(y) = x where f(x) = y.
5. Graphically, a horizontal line meets a one-one graph at most once, an onto graph at least once.

**Rules.** One-one test: assume f(x₁) = f(x₂), derive x₁ = x₂. Onto test: take arbitrary y in the codomain, solve y = f(x) for x, and check x lies in the domain.

**Worked example.** f : R → R, f(x) = 3x − 5.
One-one: 3x₁ − 5 = 3x₂ − 5 ⇒ x₁ = x₂. Onto: for y ∈ R put y = 3x − 5, so x = (y + 5)/3 ∈ R and f(x) = y. So f is bijective with f⁻¹(y) = (y + 5)/3.
Contrast: g : R → R, g(x) = x². g(−2) = g(2) = 4 so g is not one-one; −1 has no preimage so g is not onto.

**Common errors**
- Declaring f onto without naming the codomain (x² is onto [0, ∞) but not onto R).
- Proving one-one by trying two numbers; a proof needs general x₁, x₂.

> **🧠 Mnemonic — Injective vs surjective**
> **"No fork, no orphan"**
> One-one — No fork: no two inputs share an output (no fork in the arrows)
> Onto — No orphan: every output in the codomain has a parent input
> *Why it sticks:* a fork is two arrows landing on one point; an orphan is a codomain element with no arrow.

### 1.3 Composite functions

**Definition.** If f : A → B and g : B → C, the **composite function** gof : A → C is defined by **(gof)(x) = g(f(x))**. The function nearest to x acts first.

**Key facts**
1. gof exists only when the range of f lies in the domain of g.
2. In general gof ≠ fog (composition is not commutative); but it is associative: ho(gof) = (hog)of.
3. If f and g are both one-one, gof is one-one; if both are onto, gof is onto; so the composite of bijections is a bijection.
4. The identity function I(x) = x satisfies fo I = I of = f.

**Rules.** To find gof(x): substitute f(x) wherever x appears in g. To find the domain: x must be in the domain of f and f(x) in the domain of g.

**Worked example.** f(x) = 2x + 3 and g(x) = x² for x ∈ R.
gof(x) = g(2x + 3) = (2x + 3)² = 4x² + 12x + 9.
fog(x) = f(x²) = 2x² + 3.
Clearly gof ≠ fog. At x = 1: gof(1) = 25, fog(1) = 5.

**Common errors.** Computing f(g(x)) when gof is asked (reversing the order); ignoring the domain condition; assuming gof = fog.

> **🧠 Mnemonic — Order of composition**
> **"Read gof right to left"**
> g o f (x) — f is next to x, so f acts first, then g
> *Why it sticks:* like putting on socks (f) before shoes (g): the item nearest the foot goes on first.

### 1.4 Inverse of a function

**Definition.** If f : A → B is a bijection, its **inverse** f⁻¹ : B → A is the function with **f⁻¹(y) = x exactly when f(x) = y**.

**Key facts**
1. f is invertible if and only if it is one-one and onto (bijective).
2. f⁻¹of = I_A and fof⁻¹ = I_B; (f⁻¹)⁻¹ = f.
3. **(gof)⁻¹ = f⁻¹og⁻¹** (reversal law).
4. The graph of f⁻¹ is the reflection of the graph of f in the line y = x.

**Rules.** To find f⁻¹: write y = f(x), solve for x in terms of y, then swap the names to get f⁻¹(x).

**Worked example.** f : R → R, f(x) = 3x − 5 is a bijection. Put y = 3x − 5 ⇒ x = (y + 5)/3, so f⁻¹(x) = (x + 5)/3. Check: f(f⁻¹(x)) = 3·(x + 5)/3 − 5 = x. For f(x) = x² on R no inverse exists, but on [0, ∞) → [0, ∞) the inverse is √x.

**Common errors.** Confusing f⁻¹(x) with 1/f(x); trying to invert a function that is not one-one or not onto; forgetting the reversal in (gof)⁻¹.

> **🧠 Mnemonic — Finding an inverse**
> **"Solve for x, then swap"**
> S — Set y = f(x)
> S — Solve for x
> S — Swap the roles of x and y
> *Why it sticks:* an inverse simply runs the machine backwards.

### 1.5 Inverse trigonometric functions — definition, range, domain and principal-value branches

**Definition.** Trigonometric functions are many-one over R, so they are restricted to an interval on which they are bijective. The **inverse trigonometric function** sin⁻¹ x is the angle y in the chosen interval with sin y = x. The restricted interval of y is the **principal value branch**, and the value obtained is the **principal value**.

**Key facts** (domain → range of the principal branch)

| Function | Domain | Range (principal value) |
|---|---|---|
| sin⁻¹ x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹ x | [−1, 1] | [0, π] |
| tan⁻¹ x | R | (−π/2, π/2) |
| cot⁻¹ x | R | (0, π) |
| sec⁻¹ x | R − (−1, 1) | [0, π] − {π/2} |
| cosec⁻¹ x | R − (−1, 1) | [−π/2, π/2] − {0} |

**Rules / identities**
- sin⁻¹(−x) = −sin⁻¹ x; tan⁻¹(−x) = −tan⁻¹ x; cos⁻¹(−x) = π − cos⁻¹ x; cot⁻¹(−x) = π − cot⁻¹ x.
- sin⁻¹ x + cos⁻¹ x = π/2 (x ∈ [−1, 1]); tan⁻¹ x + cot⁻¹ x = π/2 (x ∈ R).
- sin⁻¹(sin θ) = θ only for θ ∈ [−π/2, π/2]; sin(sin⁻¹ x) = x for x ∈ [−1, 1].
- tan⁻¹ x + tan⁻¹ y = tan⁻¹((x + y)/(1 − xy)) when xy < 1; equals π + tan⁻¹(...) when xy > 1, x, y > 0.
- 2 tan⁻¹ x = sin⁻¹(2x/(1 + x²)) for |x| ≤ 1 = cos⁻¹((1 − x²)/(1 + x²)) for x ≥ 0 = tan⁻¹(2x/(1 − x²)) for −1 < x < 1.

**Worked example.** (a) cos⁻¹(−1/2): cos⁻¹(−x) = π − cos⁻¹ x, cos⁻¹(1/2) = π/3, so the value is π − π/3 = 2π/3.
(b) sin⁻¹(sin 2π/3): sin(2π/3) = √3/2, and 2π/3 is outside [−π/2, π/2], so the principal value is sin⁻¹(√3/2) = π/3.
(c) tan⁻¹1 + tan⁻¹2 + tan⁻¹3: here xy = 1 × 2 = 2 > 1, so tan⁻¹1 + tan⁻¹2 = π + tan⁻¹((3)/(1 − 2)) = π + tan⁻¹(−3) = π − tan⁻¹3. Adding tan⁻¹3 gives π.

**Common errors**
- Writing sin⁻¹(sin θ) = θ for every θ; first bring θ into the principal branch.
- Reading sin⁻¹ x as 1/sin x. It is the inverse function, not the reciprocal.
- Using the tan⁻¹ addition formula without checking xy < 1.

> **🧠 Mnemonic — Principal branches**
> **"Co-functions start at Zero"**
> cos⁻¹, cot⁻¹, sec⁻¹ (the "co-" trio plus sec) — range starts at 0: [0, π]
> sin⁻¹, tan⁻¹, cosec⁻¹ — range is centred on 0: (−π/2, π/2)
> *Why it sticks:* cos and cot are positive in the first quadrant and run on to π; sin and tan keep the symmetric right half-turn. Sec is the reciprocal of cos so it borrows [0, π]; cosec is the reciprocal of sin.

### 1.6 Graphs of inverse trigonometric functions

**Definition.** The graph of f⁻¹ is the **mirror image of the graph of f in the line y = x**; so each inverse trigonometric graph is the restricted trigonometric graph reflected, with domain and range interchanged.

**Key facts**
1. y = sin⁻¹ x: increasing, odd; passes (−1, −π/2), (0, 0), (1, π/2).
2. y = cos⁻¹ x: decreasing, neither odd nor even; passes (−1, π), (0, π/2), (1, 0).
3. y = tan⁻¹ x: increasing, odd; horizontal asymptotes y = ±π/2; passes (0, 0), (1, π/4), (−1, −π/4).
4. y = cot⁻¹ x: decreasing; asymptotes y = 0 and y = π; passes (0, π/2).
5. y = sec⁻¹ x: defined for |x| ≥ 1; two branches, starting at (1, 0) and ending at (−1, π); asymptote y = π/2.
6. y = cosec⁻¹ x: defined for |x| ≥ 1; odd; asymptote y = 0; passes (1, π/2), (−1, −π/2).

**Rules.** Plot by listing key points from the table in 1.5 (the endpoints of the domain and the origin-crossings) and then reflecting.

**Worked example.** Sketch y = sin⁻¹ x. Take the sine graph on [−π/2, π/2] with points (−π/2, −1), (0, 0), (π/2, 1). Swap coordinates: (−1, −π/2), (0, 0), (1, π/2). Join them by a smooth S-shape that is steepest at ±1 and flattest at 0. Check: sin⁻¹ x + cos⁻¹ x = π/2 at x = 1 gives π/2 + 0, matching both graphs.

**Common errors**
- Drawing the graph beyond the principal branch (inverse functions must have one y for each x).
- Marking asymptotes of tan⁻¹ at x = ±π/2 instead of y = ±π/2.

> **🧠 Mnemonic — Which inverse graphs are odd**
> **"STC odd"**
> S — sin⁻¹ odd
> T — tan⁻¹ odd
> C — cosec⁻¹ odd
> *Why it sticks:* cos⁻¹, cot⁻¹, sec⁻¹ are the ones that sit on [0, π] and cannot be odd (their range is not symmetric about 0).

---

### 1.7 Elementary properties of inverse trigonometric functions

**Definition.** The inverse trigonometric functions obey identities valid on their principal domains.

**Key facts (principal values)**
1. sin⁻¹(sin x) = x for x ∈ [−π/2, π/2]; cos⁻¹(cos x) = x for x ∈ [0, π]; tan⁻¹(tan x) = x for x ∈ (−π/2, π/2).
2. sin⁻¹(−x) = −sin⁻¹x; tan⁻¹(−x) = −tan⁻¹x; cos⁻¹(−x) = π − cos⁻¹x.
3. **sin⁻¹x + cos⁻¹x = π/2** (|x| ≤ 1); **tan⁻¹x + cot⁻¹x = π/2**; **sec⁻¹x + cosec⁻¹x = π/2** (|x| ≥ 1).
4. sin⁻¹(1/x) = cosec⁻¹x, cos⁻¹(1/x) = sec⁻¹x, tan⁻¹(1/x) = cot⁻¹x (for x > 0 in the last).
5. tan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 − xy)) if xy < 1; tan⁻¹x − tan⁻¹y = tan⁻¹((x − y)/(1 + xy)) if xy > −1.
6. 2tan⁻¹x = tan⁻¹(2x/(1 − x²)) for |x| < 1 = sin⁻¹(2x/(1 + x²)) for |x| ≤ 1.

**Worked example.** Prove tan⁻¹(1/2) + tan⁻¹(1/3) = π/4. Here xy = 1/6 < 1, so the sum = tan⁻¹((1/2 + 1/3)/(1 − 1/6)) = tan⁻¹((5/6)/(5/6)) = tan⁻¹1 = π/4. Also sin⁻¹(sin 5π/6): 5π/6 is outside [−π/2, π/2], so use sin(5π/6) = sin(π/6) and the answer is π/6, not 5π/6.

**Common errors.** Writing sin⁻¹(sin x) = x for every x; ignoring the condition xy < 1; mixing up cos⁻¹(−x) = π − cos⁻¹x with −cos⁻¹x.

> **🧠 Mnemonic — Co-pairs add to a right angle**
> **"Co-partners make π/2"**
> sin⁻¹ + cos⁻¹ = π/2
> tan⁻¹ + cot⁻¹ = π/2
> sec⁻¹ + cosec⁻¹ = π/2
> *Why it sticks:* an angle and its complement (co-) always make 90°.

## Unit 2 — Algebra (Chapters 3 and 4) (10 marks)

### 2.1 Concept, notation, order, equality and types of matrices (zero, identity, diagonal, scalar, symmetric, skew-symmetric)

**Definition.** A **matrix** is a rectangular array of numbers in m rows and n columns, written A = [aᵢⱼ] of **order** m × n; aᵢⱼ is the entry in row i, column j. Two matrices are **equal** if they have the same order and equal corresponding entries.

**Key facts**
1. Types: **row** (1 × n), **column** (m × 1), **square** (m = n), **diagonal** (square, aᵢⱼ = 0 for i ≠ j), **scalar** (diagonal with equal diagonal entries), **upper/lower triangular**.
2. A matrix of order m × n has mn entries.

**Worked example.** Construct a 2 × 2 matrix with aᵢⱼ = i + 2j: a₁₁ = 3, a₁₂ = 5, a₂₁ = 4, a₂₂ = 6, so A = [3 5; 4 6]. Equality: [x + y, 2; 5, xy] = [6, 2; 5, 8] gives x + y = 6, xy = 8, so x, y are the roots of t² − 6t + 8 = 0, i.e. 2 and 4.

**Common errors**
- Treating matrices of different order as comparable.
- Reading aᵢⱼ as column i, row j; the row index comes first.

> **🧠 Mnemonic — Order and entries**
> **"Rows Run Right-first: m × n = Rows × Columns"**
> R — Rows first, C — Columns second
> *Why it sticks:* "RC" like an RC car: Rows then Columns.

### 2.2 Zero and identity matrix

**Definition.** The **zero (null) matrix** O has every entry 0. The **identity matrix** Iₙ is the n × n square matrix with 1 on the main diagonal and 0 elsewhere.

**Key facts.** A + O = A; A·O = O; AI = IA = A for every conformable A; Iⁿ = I; the identity is a scalar matrix with k = 1. A·B = O does **not** force A = O or B = O.

**Worked example.** For A = [1 2; 3 4], AI = [1·1 + 2·0, 1·0 + 2·1; 3·1 + 4·0, 3·0 + 4·1] = [1 2; 3 4] = A.

**Common errors.** Assuming AB = O implies A = O or B = O (see 2.6).

### 2.3 Transpose

**Definition.** The **transpose** Aᵀ of A = [aᵢⱼ]m×n is the n × m matrix whose (i, j) entry is aⱼᵢ: rows become columns.

**Rules**
- (Aᵀ)ᵀ = A; (A + B)ᵀ = Aᵀ + Bᵀ; (kA)ᵀ = kAᵀ; **(AB)ᵀ = BᵀAᵀ** (order reverses).

**Worked example.** A = [1 2; 3 4], B = [0 1; 1 0]. AB = [2 1; 4 3], so (AB)ᵀ = [2 4; 1 3]. Also Bᵀ = B, Aᵀ = [1 3; 2 4], and BᵀAᵀ = [0 1; 1 0][1 3; 2 4] = [2 4; 1 3]. Equal, as the rule predicts.

**Common errors.** Writing (AB)ᵀ = AᵀBᵀ.

> **🧠 Mnemonic — Reversal law for products**
> **"Socks and shoes"**
> You put on socks then shoes; to undo, shoes come off first.
> (AB)ᵀ = BᵀAᵀ and (AB)⁻¹ = B⁻¹A⁻¹
> *Why it sticks:* the last operation applied is the first one reversed.

### 2.4 Symmetric and skew-symmetric matrices

**Definition.** A square matrix A is **symmetric** if Aᵀ = A (aᵢⱼ = aⱼᵢ) and **skew-symmetric** if Aᵀ = −A (aᵢⱼ = −aⱼᵢ).

**Key facts**
1. In a skew-symmetric matrix every diagonal entry is 0.
2. For any square A, A + Aᵀ is symmetric and A − Aᵀ is skew-symmetric.
3. Every square matrix is uniquely P + Q with P = ½(A + Aᵀ) symmetric and Q = ½(A − Aᵀ) skew-symmetric.

**Worked example.** A = [1 2; 4 3]. Aᵀ = [1 4; 2 3]. P = ½[2 6; 6 6] = [1 3; 3 3]; Q = ½[0 −2; 2 0] = [0 −1; 1 0]. Check P + Q = [1 2; 4 3] = A.

**Common errors.** Believing a skew-symmetric matrix can have a non-zero diagonal.

> **🧠 Mnemonic — Splitting a matrix**
> **"Plus is Symmetric, Minus is Skew"**
> A + Aᵀ — symmetric (Plus, Same)
> A − Aᵀ — skew (Minus, shows the sign flip)
> *Why it sticks:* the sign between A and Aᵀ is the sign you get under transposition.

### 2.5 Operations on matrices — addition, multiplication, multiplication by a scalar, and their properties

**Definition.** Addition: A + B is defined only for equal order, entry by entry. Scalar multiple kA multiplies every entry by k. **Product** AB (A is m × n, B is n × p) is the m × p matrix with (i, j) entry Σₖ aᵢₖbₖⱼ.

**Key facts**
1. AB exists only when columns of A = rows of B.
2. Associative: (AB)C = A(BC); distributive: A(B + C) = AB + AC.
3. Addition is commutative and associative; A + (−A) = O.

**Worked example.** A = [1 2; 3 4], B = [2 0; 1 5].
A + B = [3 2; 4 9]; 2A = [2 4; 6 8]; AB = [1·2 + 2·1, 1·0 + 2·5; 3·2 + 4·1, 3·0 + 4·5] = [4 10; 10 20].

**Common errors.** Multiplying entry by entry; taking scalar multiplication to affect only one row.

> **🧠 Mnemonic — Can I multiply?**
> **"Inner equal, outer remain"**
> (m × n)(n × p): the two inner numbers must match; the two outer numbers m × p give the answer's order.
> *Why it sticks:* the inner pair "shakes hands" and disappears.

### 2.6 Non-commutativity of matrix multiplication

**Definition.** In general AB ≠ BA: even if both exist, they can differ, and one may exist without the other.

**Key facts.** AB = O with A ≠ O, B ≠ O is possible; AB = AC does not imply B = C; (A + B)² = A² + AB + BA + B² (not 2AB in general).

**Worked example.** With the A, B of 2.5: BA = [2·1 + 0·3, 2·2 + 0·4; 1·1 + 5·3, 1·2 + 5·4] = [2 4; 16 22], whereas AB = [4 10; 10 20]; so AB ≠ BA. Zero-divisors: [1 0; 0 0][0 0; 0 1] = O although neither factor is O.

**Common errors.** Expanding (A + B)² as A² + 2AB + B².

### 2.7 Existence of non-zero matrices whose product is a zero matrix

**Definition.** Unlike real numbers (ab = 0 ⇒ a = 0 or b = 0), two **non-zero matrices** A and B can have **AB = O** (the zero matrix). Such matrices are called **zero divisors**.

**Key facts**
1. AB = O does not imply A = O or B = O.
2. Consequently AB = AC does not imply B = C (the cancellation law fails): A(B − C) = O is possible with B ≠ C.
3. For square matrices, if |A| ≠ 0 and AB = O then B = O (an invertible A can be cancelled).

**Worked example.** A = [1 0; 0 0], B = [0 0; 0 1]. AB = [1·0 + 0·0, 1·0 + 0·1; 0·0 + 0·0, 0·0 + 0·1] = [0 0; 0 0] = O, though A ≠ O and B ≠ O. Another: [0 1; 0 0][0 1; 0 0] = O.

**Common errors.** Concluding A = O or B = O from AB = O; cancelling A from AB = AC.

### 2.8 Invertible matrices and uniqueness of the inverse

**Definition.** A square matrix A is **invertible** if there is a square B of the same order with AB = BA = I; B is written A⁻¹.

**Key facts**
1. The inverse, if it exists, is **unique**: if B and C both work, B = BI = B(AC) = (BA)C = IC = C.
2. (AB)⁻¹ = B⁻¹A⁻¹; (Aᵀ)⁻¹ = (A⁻¹)ᵀ; (A⁻¹)⁻¹ = A.
3. A is invertible iff |A| ≠ 0 (non-singular).

**Worked example.** A = [2 1; 1 1], B = [1 −1; −1 2]. AB = [2·1 + 1·(−1), 2·(−1) + 1·2; 1·1 + 1·(−1), 1·(−1) + 1·2] = [1 0; 0 1] = I, and BA = I likewise, so A⁻¹ = B.

**Common errors.** Calling a matrix invertible because it is square; checking only AB = I for non-square cases.

### 2.9 Determinant of a square matrix (up to 3 × 3)

**Definition.** The **determinant** |A| assigns a number to a square matrix. For 2 × 2: |a b; c d| = ad − bc. For 3 × 3, expanding along row 1: |A| = a₁₁(a₂₂a₃₃ − a₂₃a₃₂) − a₁₂(a₂₁a₃₃ − a₂₃a₃₁) + a₁₃(a₂₁a₃₂ − a₂₂a₃₁).

**Key facts**
1. |Aᵀ| = |A|; swapping two rows changes the sign; two identical (or proportional) rows give 0.
2. Multiplying one row by k multiplies |A| by k; so |kA| = kⁿ|A| for order n.
3. Adding a multiple of one row to another leaves |A| unchanged; |AB| = |A||B|.
4. A triangular matrix has determinant = product of the diagonal.

**Worked example.** |1 2 3; 0 4 5; 1 0 6| = 1(24 − 0) − 2(0 − 5) + 3(0 − 4) = 24 + 10 − 12 = 22.

**Common errors.** Forgetting the middle minus sign; using |kA| = k|A|.

> **🧠 Mnemonic — Cofactor sign grid**
> **"Chessboard +−+"**
> + − +
> − + −
> + − +
> *Why it sticks:* corners and centre are plus, like the white squares of a chessboard; sign = (−1)^(i+j).

### 2.10 Minors and cofactors

**Definition.** The **minor** Mᵢⱼ of aᵢⱼ is the determinant of the sub-matrix obtained by deleting row i and column j. The **cofactor** is Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Key facts.** |A| = Σⱼ aᵢⱼCᵢⱼ along any row or column; but Σⱼ aᵢⱼCₖⱼ = 0 for i ≠ k (entries with another row's cofactors).

**Worked example.** For A of 2.9: M₁₁ = 24, M₁₂ = 0·6 − 5·1 = −5, M₁₃ = 0 − 4 = −4; M₂₁ = 2·6 − 3·0 = 12, M₂₂ = 6 − 3 = 3, M₂₃ = 0 − 2 = −2; M₃₁ = 10 − 12 = −2, M₃₂ = 5 − 0 = 5, M₃₃ = 4.
Cofactors: C = [24 5 −4; −12 3 2; −2 −5 4]. Check along row 2: 0(−12) + 4(3) + 5(2) = 22 = |A|.

**Common errors.** Omitting the (−1)^(i+j) sign.

### 2.11 Properties of determinants

**Definition.** Properties of determinants are the rules describing how row/column operations change the value of |A|; they are used to simplify evaluation and to prove identities.

**Key facts** (they hold for rows and columns equally)
1. |Aᵀ| = |A|.
2. Interchanging two rows (columns) changes the sign of |A|.
3. If two rows (columns) are identical or proportional, |A| = 0; if a row is all zeros, |A| = 0.
4. Multiplying every element of one row by k multiplies |A| by k; hence |kA| = kⁿ|A| for an n × n matrix.
5. If each element of a row is a sum of two terms, |A| splits as the sum of two determinants.
6. **Rᵢ → Rᵢ + kRⱼ leaves |A| unchanged.**
7. |AB| = |A||B|; a triangular matrix has |A| = product of diagonal entries.
8. |A| ≠ 0 exactly when A is invertible (non-singular).

**Worked example.** Evaluate |1 2 3; 4 5 6; 7 8 9|. Apply R₂ → R₂ − R₁ and R₃ → R₃ − R₂ (value unchanged): rows become (1 2 3), (3 3 3), (3 3 3). Rows 2 and 3 are identical, so the determinant = 0.
Also, for a 3 × 3 matrix with |A| = 4, |2A| = 2³·4 = 32 and |A²| = 16.

**Common errors.** Using |kA| = k|A|; forgetting that a row swap flips the sign; multiplying a row by k and also adding it to another in one step (then the value does change).

> **🧠 Mnemonic — What each row operation does to |A|**
> **"Z-S-K-A"** — Zero, Switch, K-multiple, Add
> Z — identical/proportional or zero row: determinant is Zero
> S — Switch two rows: sign flips
> K — multiply a row by K: determinant multiplied by K
> A — Add a multiple of one row to another: no change
> *Why it sticks:* it lists the four moves in the order you meet them in a question.

### 2.12 Applications in finding the area of a triangle

**Definition.** The area of the triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) is Δ = ½ |x₁ y₁ 1; x₂ y₂ 1; x₃ y₃ 1| (absolute value taken).

**Key facts.** Δ = 0 iff the points are collinear. Expanded: Δ = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|. The equation of the line through two points follows by setting the area with (x, y) to 0.

**Worked example.** Vertices (2, 0), (0, 3), (−2, 1): 2(3 − 1) + 0(1 − 0) + (−2)(0 − 3) = 4 + 0 + 6 = 10, so Δ = 5 sq. units. Collinearity of (1, 1), (2, 3), (3, 5): 1(3 − 5) + 2(5 − 1) + 3(1 − 3) = −2 + 8 − 6 = 0, so collinear.

**Common errors.** Reporting negative area (take the modulus); dropping the ½.

### 2.13 Adjoint and inverse of a square matrix

**Definition.** The **adjoint** adj A is the transpose of the matrix of cofactors. For a non-singular A, **A⁻¹ = (1/|A|) adj A**.

**Key facts.** A(adj A) = (adj A)A = |A|I; |adj A| = |A|^(n−1); adj(AB) = (adj B)(adj A); singular matrices (|A| = 0) have no inverse.

**Worked example.** For A of 2.9, adj A = Cᵀ = [24 −12 −2; 5 3 −5; −4 2 4]. Check row 1 of A with column 1 of adj: 24 + 10 − 12 = 22 = |A|; row 1 with column 2: −12 + 6 + 6 = 0. Therefore A⁻¹ = (1/22)[24 −12 −2; 5 3 −5; −4 2 4].

**Common errors.** Forgetting to transpose the cofactor matrix; dividing by |A|ⁿ instead of |A|.

> **🧠 Mnemonic — Inverse recipe**
> **"CAT-D: Cofactors, Adjoint (Transpose), Divide"**
> C — find the Cofactor matrix
> T — Transpose it to get the adjoint
> D — Divide by the Determinant
> *Why it sticks:* a cat always lands transposed on its feet.

### 2.14 Consistency and inconsistency of a system of linear equations

**Definition.** A system AX = B is **consistent** if it has at least one solution and **inconsistent** if it has none.

**Rules**
- |A| ≠ 0: consistent with a **unique** solution X = A⁻¹B.
- |A| = 0 and (adj A)B ≠ O: **inconsistent** (no solution).
- |A| = 0 and (adj A)B = O: either infinitely many solutions or none (consistent when the equations are dependent).

**Worked example.** x + 2y = 4, 2x + 4y = 7. A = [1 2; 2 4], |A| = 4 − 4 = 0. adj A = [4 −2; −2 1], B = [4; 7]: (adj A)B = [16 − 14; −8 + 7] = [2; −1] ≠ O, so the system is inconsistent (the two lines are parallel).

**Common errors.** Declaring |A| = 0 systems always inconsistent.

> **🧠 Mnemonic — Reading the determinant**
> **"Non-zero: One. Zero: check Adj-B"**
> |A| ≠ 0 — exactly one solution
> |A| = 0 — compute (adj A)B; non-zero means none
> *Why it sticks:* a zero determinant is a warning light prompting one more check.

### 2.15 Solving a system of linear equations in two or three variables using the inverse of a matrix

**Definition.** Write the system as AX = B; when |A| ≠ 0, X = A⁻¹B = (adj A)B / |A|.

**Key facts.** Steps: (1) write A, X, B; (2) compute |A|; (3) find adj A; (4) multiply (adj A)B; (5) divide by |A|; (6) verify in each equation.

**Worked example.** x + y + z = 6, 2x − y + z = 3, x + 2y − z = 2.
|A| = 1[(−1)(−1) − 1·2] − 1[2(−1) − 1·1] + 1[2·2 − (−1)(1)] = −1 + 3 + 5 = 7.
Cofactors: C₁₁ = −1, C₁₂ = 3, C₁₃ = 5, C₂₁ = 3, C₂₂ = −2, C₂₃ = −1, C₃₁ = 2, C₃₂ = 1, C₃₃ = −3. adj A = [−1 3 2; 3 −2 1; 5 −1 −3].
(adj A)B with B = (6, 3, 2): row 1: −6 + 9 + 4 = 7; row 2: 18 − 6 + 2 = 14; row 3: 30 − 3 − 6 = 21. So X = (1/7)(7, 14, 21) = (1, 2, 3).
Check: 1 + 2 + 3 = 6; 2 − 2 + 3 = 3; 1 + 4 − 3 = 2.

**Common errors.** Multiplying B·(adj A) instead of (adj A)·B; sign slips in cofactors.

---

## Unit 3 — Calculus (Chapters 5 to 9) (36 marks)

### 3.1 Continuity and differentiability

**Definition.** f is **continuous** at x = c if lim(x→c) f(x) = f(c), i.e. left limit = right limit = f(c). f is **differentiable** at c if f′(c) = lim(h→0) [f(c + h) − f(c)]/h exists (left and right derivatives are equal).

**Key facts**
1. Differentiable ⇒ continuous; the converse is false.
2. Sum, difference, product, quotient (denominator ≠ 0) and composition of continuous functions are continuous.
3. Polynomials, sin, cos, exponentials are continuous everywhere; |x| is continuous but not differentiable at 0.
4. A piecewise function must be tested at the junction.

**Worked example.** Find k so that f(x) = kx + 1 (x ≤ 5), 3x − 5 (x > 5) is continuous at 5. Left value: 5k + 1; right limit: 3(5) − 5 = 10. Equate: 5k + 1 = 10, so k = 9/5.

**Common errors.** Assuming continuity implies differentiability; checking only one side at a junction.

> **🧠 Mnemonic — Continuity at a point**
> **"LRV: Left = Right = Value"**
> L — left-hand limit; R — right-hand limit; V — value f(c)
> *Why it sticks:* the three must be one number, three roads meeting at one point.

### 3.2 Derivative of composite functions — chain rule

**Definition.** If y = f(u) and u = g(x), then **dy/dx = (dy/du)·(du/dx)**.

**Key facts.** For three layers: dy/dx = (dy/dw)(dw/du)(du/dx). Product rule: (uv)′ = u′v + uv′. Quotient rule: (u/v)′ = (u′v − uv′)/v².

**Worked example.** y = sin(x² + 1): outer function sin, inner x² + 1. dy/dx = cos(x² + 1) · 2x = 2x cos(x² + 1).

**Common errors.** Forgetting the inner derivative; differentiating the inside before the outside.

> **🧠 Mnemonic — Chain rule**
> **"Outside-in, times inside's derivative"**
> Differentiate the outer layer leaving the inside untouched, then multiply by the derivative of the inside.
> *Why it sticks:* peel an onion layer by layer.

### 3.3 Derivatives of inverse trigonometric functions

**Rules**
- d/dx sin⁻¹x = 1/√(1 − x²); d/dx cos⁻¹x = −1/√(1 − x²), |x| < 1.
- d/dx tan⁻¹x = 1/(1 + x²); d/dx cot⁻¹x = −1/(1 + x²).
- d/dx sec⁻¹x = 1/(|x|√(x² − 1)); d/dx cosec⁻¹x = −1/(|x|√(x² − 1)), |x| > 1.

**Definition.** These follow by implicit differentiation of x = sin y etc.: cos y · dy/dx = 1 gives dy/dx = 1/cos y = 1/√(1 − x²).

**Worked example.** y = tan⁻¹(2x/(1 − x²)). Put x = tan θ: 2x/(1 − x²) = tan 2θ, so y = 2θ = 2 tan⁻¹ x (for −1 < x < 1). dy/dx = 2/(1 + x²). Another: y = sin⁻¹(2x√(1 − x²)), x = sin θ gives y = 2θ, so dy/dx = 2/√(1 − x²).

**Common errors.** Forgetting the minus sign for the "co" functions; omitting |x| in sec⁻¹.

> **🧠 Mnemonic — Signs of inverse-trig derivatives**
> **"Co- means minus"**
> cos⁻¹, cot⁻¹, cosec⁻¹ derivatives are the negatives of sin⁻¹, tan⁻¹, sec⁻¹.
> *Why it sticks:* the "co" functions run downhill on their principal branch.

### 3.4 Derivative of implicit functions

**Definition.** A function is **implicit** when y is not isolated, as in F(x, y) = 0. Differentiate both sides with respect to x treating y as a function of x (so d/dx y² = 2y·dy/dx), then solve for dy/dx.

**Worked example.** x² + xy + y² = 100. Differentiating: 2x + (y + x y′) + 2y y′ = 0 ⇒ y′(x + 2y) = −(2x + y) ⇒ y′ = −(2x + y)/(x + 2y).

**Common errors.** Treating y as a constant; forgetting the product rule for xy.

### 3.5 Exponential and logarithmic functions and their derivatives

**Rules.** d/dx eˣ = eˣ; d/dx aˣ = aˣ ln a (a > 0); d/dx ln x = 1/x (x > 0); d/dx logₐ x = 1/(x ln a); d/dx e^f = e^f f′; d/dx ln f = f′/f.

**Worked example.** y = e^(x²) ln x. By the product rule: y′ = (2x e^(x²)) ln x + e^(x²)(1/x) = e^(x²)(2x ln x + 1/x).

**Common errors.** Using xeˣ⁻¹ (the power rule) for eˣ; forgetting ln a in aˣ.

### 3.6 Logarithmic differentiation

**Definition.** For y = f(x)^g(x), or products and quotients of many factors, take natural logs, differentiate implicitly, then multiply back by y.

**Worked example.** y = xˣ. ln y = x ln x ⇒ y′/y = ln x + x(1/x) = ln x + 1 ⇒ y′ = xˣ(1 + ln x). Similarly for y = (sin x)ˣ: y′ = (sin x)ˣ[ln sin x + x cot x].

**Common errors.** Applying the power rule to xˣ (gives x·xˣ⁻¹, wrong); forgetting to multiply by y.

> **🧠 Mnemonic — When to take logs**
> **"Variable up, variable down: take ln"**
> If both base and exponent contain x (or there is a long product/quotient), take ln before differentiating.
> *Why it sticks:* logs bring the exponent down.

### 3.7 Derivatives of functions in parametric form

**Rules.** For x = x(t), y = y(t): **dy/dx = (dy/dt)/(dx/dt)**, provided dx/dt ≠ 0.

**Worked example.** x = a(θ − sin θ), y = a(1 − cos θ). dx/dθ = a(1 − cos θ), dy/dθ = a sin θ, so dy/dx = sin θ/(1 − cos θ) = 2 sin(θ/2)cos(θ/2) / 2 sin²(θ/2) = cot(θ/2).

**Common errors.** Dividing dx/dt by dy/dt; leaving the answer in t when x was asked to be eliminated is not required.

### 3.8 Second-order derivatives

**Definition.** The second derivative is d²y/dx² = d/dx(dy/dx), written f″(x) or y″.

**Rules.** For parametric form, d²y/dx² = [d/dt(dy/dx)]/(dx/dt). **Do not** use (d²y/dt²)/(d²x/dt²).

**Worked example.** x = at², y = 2at. dy/dx = 2a/(2at) = 1/t. d/dt(1/t) = −1/t²; dx/dt = 2at. So d²y/dx² = (−1/t²)/(2at) = −1/(2at³). For y = ln x: y′ = 1/x, y″ = −1/x².

**Common errors.** Taking the ratio of second derivatives for parametric curves.

### 3.9 Rolle's theorem and Lagrange's mean value theorem and their geometric interpretation

**Definition.** **Rolle's theorem:** if f is (i) continuous on [a, b], (ii) differentiable on (a, b) and (iii) f(a) = f(b), then there exists c ∈ (a, b) with **f′(c) = 0**. **Lagrange's mean value theorem (LMVT):** if f is continuous on [a, b] and differentiable on (a, b), there exists c ∈ (a, b) with **f′(c) = (f(b) − f(a))/(b − a)**. (Both are stated without proof.)

**Key facts**
1. Geometric meaning of Rolle: between two points of equal height on a smooth curve there is a point with a horizontal tangent.
2. Geometric meaning of LMVT: there is a point on the curve where the tangent is parallel to the chord joining (a, f(a)) and (b, f(b)).
3. Rolle's theorem is the special case of LMVT with f(a) = f(b).
4. All the conditions are sufficient, not necessary; if one fails the theorem may fail (e.g. f(x) = |x| on [−1, 1] is not differentiable at 0 and has no point with f′ = 0).

**Rules.** Verify the conditions, solve f′(c) = 0 (Rolle) or f′(c) = [f(b) − f(a)]/(b − a) (LMVT), and check that c lies in the open interval (a, b).

**Worked example.** (a) f(x) = x² − 4x + 3 on [1, 3]: polynomial, so continuous and differentiable; f(1) = 0 = f(3). f′(c) = 2c − 4 = 0 ⇒ c = 2 ∈ (1, 3). Rolle holds.
(b) f(x) = x³ on [0, 2]: f(2) − f(0) = 8, so slope of chord = 4. f′(c) = 3c² = 4 ⇒ c = 2/√3 ≈ 1.155 ∈ (0, 2). LMVT holds.

**Common errors.** Not checking f(a) = f(b) for Rolle; accepting a value of c outside (a, b); applying the theorem to a function that is not differentiable inside the interval.

> **🧠 Mnemonic — Conditions of Rolle's theorem**
> **"C-D-E"** — Continuous, Differentiable, Ends equal
> C — continuous on the closed interval [a, b]
> D — differentiable on the open interval (a, b)
> E — Ends equal: f(a) = f(b)
> *Why it sticks:* drop the E and you get LMVT (the tangent is merely parallel to the chord).

### 3.10 Rate of change of quantities

**Definition.** If y = f(x), dy/dx is the rate of change of y per unit x. When both vary with time t, related rates use dy/dt = (dy/dx)(dx/dt).

**Worked example.** The radius of a circular oil slick grows at 2 cm/s. Find the rate of increase of area when r = 5 cm. A = πr² ⇒ dA/dt = 2πr dr/dt = 2π(5)(2) = 20π cm²/s.

**Common errors.** Substituting the numerical value of r **before** differentiating; omitting units.

### 3.11 Increasing and decreasing functions

**Definition.** f is **increasing** on an interval if x₁ < x₂ ⇒ f(x₁) ≤ f(x₂) (strictly if <), **decreasing** if x₁ < x₂ ⇒ f(x₁) ≥ f(x₂).

**Rules.** If f′(x) > 0 on (a, b), f is strictly increasing; if f′(x) < 0, strictly decreasing. Find the **critical points** f′(x) = 0 and test the sign in each sub-interval.

**Worked example.** f(x) = x² − 4x + 6. f′(x) = 2x − 4 = 0 at x = 2. For x < 2, f′ < 0 (decreasing on (−∞, 2)); for x > 2, f′ > 0 (increasing on (2, ∞)).

**Common errors.** Writing "increasing" from the sign of f instead of f′.

### 3.12 Tangents and normals

**Definition.** The **tangent** to y = f(x) at P(x₁, y₁) is the line touching the curve at P with slope **m = (dy/dx) at P**; the **normal** is the line through P perpendicular to the tangent, with slope **−1/m**.

**Key facts**
1. Tangent: y − y₁ = m(x − x₁). Normal: y − y₁ = (−1/m)(x − x₁).
2. If m = 0 the tangent is horizontal (parallel to the x-axis) and the normal is vertical, x = x₁.
3. If dy/dx is infinite (m → ∞) the tangent is vertical, x = x₁, and the normal is horizontal.
4. A tangent parallel to a given line has slope equal to that line's slope; perpendicular to a line has slope −1/(slope of line).
5. For parametric curves, m = (dy/dt)/(dx/dt).

**Worked example.** Find the tangent and normal to y = x² − 3x + 2 at x = 3. y = 9 − 9 + 2 = 2, so P = (3, 2). dy/dx = 2x − 3 = 3 at x = 3, so m = 3.
Tangent: y − 2 = 3(x − 3) ⇒ 3x − y − 7 = 0.
Normal: y − 2 = −(1/3)(x − 3) ⇒ x + 3y − 9 = 0.
Where is the tangent to y = x² − 3x + 2 parallel to the x-axis? 2x − 3 = 0 ⇒ x = 3/2.

**Common errors.** Using dy/dx at the wrong point; using m instead of −1/m for the normal; forgetting to find y₁ from the curve.

> **🧠 Mnemonic — Slope pair**
> **"Tangent m, normal minus-one-over-m"**
> Tangent slope = m = dy/dx at the point
> Normal slope = −1/m (product of slopes = −1)
> *Why it sticks:* perpendicular lines flip and negate.

### 3.13 Approximation (using differentials)

**Definition.** For a small change Δx in x, the change in y = f(x) is approximately the **differential dy = f′(x)Δx**, so **f(x + Δx) ≈ f(x) + f′(x)Δx**.

**Key facts**
1. Δy = f(x + Δx) − f(x) is the actual change; dy = f′(x)dx the approximate change (dx = Δx).
2. The approximation is good only when Δx is small.
3. Relative error = Δy/y ≈ dy/y; percentage error = (dy/y) × 100.
4. Choose x as the nearby number where f(x) and f′(x) are easy to calculate.

**Worked example.** Approximate √49.5. Take f(x) = √x, x = 49, Δx = 0.5. f(49) = 7, f′(x) = 1/(2√x) = 1/14. √49.5 ≈ 7 + (1/14)(0.5) = 7 + 0.0357 = **7.036**. (Exact value 7.0357.)
Error in volume: a cube has side 10 cm measured with error 0.1 cm. V = x³, dV = 3x² dx = 3(100)(0.1) = 30 cm³, relative error = 30/1000 = 3%.

**Common errors.** Using a large Δx; choosing a base value where f is hard to evaluate; confusing the actual change Δy with dy.

> **🧠 Mnemonic — Linear approximation**
> **"New ≈ Old + Slope × Step"**
> f(x + Δx) ≈ f(x) + f′(x)·Δx
> *Why it sticks:* new value = where you stand + slope times the small step you take.

### 3.14 Maxima and minima (first- and second-derivative tests) and simple applied problems

**Definition.** A **local maximum** at c: f(c) ≥ f(x) for x near c; **local minimum** similarly with ≤. Absolute extrema on [a, b] are the largest/smallest values among critical points and the end-points.

**Rules**
- **First-derivative test:** f′ changes + to − at c ⇒ local max; − to + ⇒ local min; no change ⇒ neither.
- **Second-derivative test:** f′(c) = 0 and f″(c) < 0 ⇒ local max; f″(c) > 0 ⇒ local min; f″(c) = 0 ⇒ test fails, use the first-derivative test.
- Applied problems: write the quantity as a function of one variable, state the domain, find the critical point, justify max/min.

**Worked example.** (a) f(x) = 2x³ − 15x² + 36x + 1. f′ = 6x² − 30x + 36 = 6(x − 2)(x − 3), zero at 2 and 3. f″ = 12x − 30: f″(2) = −6 < 0 ⇒ max, f(2) = 16 − 60 + 72 + 1 = 29; f″(3) = 6 > 0 ⇒ min, f(3) = 54 − 135 + 108 + 1 = 28.
(b) Squares of side x are cut from the corners of an 18 cm square sheet to form an open box. V = x(18 − 2x)² = 4x³ − 72x² + 324x. V′ = 12x² − 144x + 324 = 12(x − 3)(x − 9). The domain is 0 < x < 9 so x = 3; V″ = 24x − 144 = −72 < 0 gives a maximum. Vmax = 3 × 12² = 432 cm³.

**Common errors.** Calling the critical point a max/min without a test; including inadmissible roots (x = 9 above).

> **🧠 Mnemonic — Second-derivative test**
> **"Frown is max, smile is min"**
> f″ < 0 — concave down, a frown, the top is a maximum
> f″ > 0 — concave up, a smile, the bottom is a minimum
> *Why it sticks:* a smile holds the bowl bottom, a frown holds the hill top.

### 3.15 Integration as the inverse process of differentiation

**Definition.** If d/dx F(x) = f(x), then ∫f(x) dx = F(x) + C, where C is the **constant of integration**; F is an **antiderivative** of f.

**Rules.** ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫1/x dx = ln|x| + C; ∫eˣ dx = eˣ + C; ∫aˣ dx = aˣ/ln a + C; ∫sin x dx = −cos x + C; ∫cos x dx = sin x + C; ∫sec²x dx = tan x + C; ∫cosec²x dx = −cot x + C; ∫sec x tan x dx = sec x + C; ∫cosec x cot x dx = −cosec x + C; ∫k f dx = k∫f dx; ∫(f ± g) = ∫f ± ∫g.

**Worked example.** ∫(3x² − 4/x + 2 cos x) dx = x³ − 4 ln|x| + 2 sin x + C. Check by differentiating: 3x² − 4/x + 2 cos x.

**Common errors.** Omitting + C; ∫1/x = ln x without the modulus; using the power rule for n = −1.

### 3.16 Integration by substitution, by partial fractions and by parts

**Rules**
- **Substitution:** put u = g(x), du = g′(x) dx.
- **Partial fractions:** proper rational function → sum of A/(x − a), A/(x − a) + B/(x − a)², (Bx + C)/(x² + bx + c) according to the factors of the denominator.
- **By parts:** ∫u v dx = u∫v dx − ∫(u′∫v dx) dx. Choose u by ILATE order. Special: ∫eˣ[f(x) + f′(x)] dx = eˣ f(x) + C.

**Worked example.** (a) ∫x/(x² + 1) dx: u = x² + 1, du = 2x dx, giving ½ ln(x² + 1) + C.
(b) ∫(x + 1)/((x − 1)(x + 2)) dx. Write (x + 1) = A(x + 2) + B(x − 1). x = 1: 2 = 3A ⇒ A = 2/3. x = −2: −1 = −3B ⇒ B = 1/3. Integral = (2/3) ln|x − 1| + (1/3) ln|x + 2| + C.
(c) ∫x ln x dx: u = ln x, v = x. = (x²/2) ln x − ∫(1/x)(x²/2) dx = (x²/2) ln x − x²/4 + C.

**Common errors.** Applying partial fractions to an improper fraction without division; changing variable but not dx; wrong ILATE order.

> **🧠 Mnemonic — Choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the earlier letter is the better choice for u (the one that simplifies on differentiation).

### 3.17 Evaluation of simple integrals of standard types

**Rules** (a > 0)
- ∫dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C; ∫dx/√(a² − x²) = sin⁻¹(x/a) + C.
- ∫dx/(x² − a²) = (1/2a) ln|(x − a)/(x + a)| + C; ∫dx/(a² − x²) = (1/2a) ln|(a + x)/(a − x)| + C.
- ∫dx/√(x² ± a²) = ln|x + √(x² ± a²)| + C.
- ∫√(a² − x²) dx = (x/2)√(a² − x²) + (a²/2) sin⁻¹(x/a) + C.
Complete the square for ax² + bx + c before using these.

**Worked example.** ∫dx/(x² + 4x + 13): x² + 4x + 13 = (x + 2)² + 9, so the integral = (1/3) tan⁻¹((x + 2)/3) + C.

**Common errors.** Mixing the signs in the log forms; forgetting 1/a.

> **🧠 Mnemonic — Which standard form?**
> **"Plus gives tan⁻¹, root-minus gives sin⁻¹"**
> x² + a² (no root) — tan⁻¹
> √(a² − x²) — sin⁻¹
> x² − a² — logarithm
> *Why it sticks:* plus means a circle-angle (tan), minus under a root means a sine.

### 3.18 Definite integrals as a limit of a sum

**Definition.** ∫ₐᵇ f(x) dx = lim(n→∞) h[f(a) + f(a + h) + … + f(a + (n − 1)h)], with h = (b − a)/n.

**Key facts.** Useful sums: Σr = n(n + 1)/2; Σr² = n(n + 1)(2n + 1)/6; Σr³ = [n(n + 1)/2]².

**Worked example.** ∫₀² (x² + 1) dx. a = 0, h = 2/n. Sum = h Σ[(rh)² + 1] for r = 0 to n − 1 = h³ Σr² + nh. With Σr² (to n − 1) = (n − 1)n(2n − 1)/6: h³Σr² = (8/n³)(n − 1)n(2n − 1)/6 = (4/3)(1 − 1/n)(2 − 1/n) → 8/3, and nh = 2. Result = 8/3 + 2 = 14/3.

**Common errors.** Using the wrong upper index of the sum; letting h → 0 before simplifying.

### 3.19 Fundamental theorem of calculus

**Definition.** **First theorem:** if A(x) = ∫ₐˣ f(t) dt with f continuous, then A′(x) = f(x). **Second theorem:** if F′ = f, then ∫ₐᵇ f(x) dx = F(b) − F(a).

**Key facts.** The constant C cancels in F(b) − F(a). In substitution, change the limits to the new variable.

**Worked example.** ∫₁² (3x² + 1) dx = [x³ + x]₁² = (8 + 2) − (1 + 1) = 8. With substitution: ∫₀¹ x/(1 + x²) dx; u = 1 + x², limits 1 to 2: ½∫₁² du/u = ½ ln 2.

**Common errors.** Subtracting in the wrong order; forgetting to change limits.

> **🧠 Mnemonic — Evaluating a definite integral**
> **"Upper minus Lower"**
> F(upper) − F(lower)
> *Why it sticks:* you finish at the top and subtract where you began.

### 3.20 Basic properties of definite integrals

**Rules**
1. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(t) dt; ∫ₐᵇ = −∫ᵇₐ.
2. ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ.
3. ∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b − x) dx; in particular ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx.
4. ∫₀²ᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f(2a − x) = f(x); = 0 if f(2a − x) = −f(x).
5. ∫₋ₐᵃ f(x) dx = 2∫₀ᵃ f(x) dx if f is even; = 0 if f is odd.

**Worked example.** I = ∫₀^(π/2) sin x/(sin x + cos x) dx. By property 3, I = ∫₀^(π/2) cos x/(cos x + sin x) dx. Adding: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4. Also ∫₋₁¹ x³ dx = 0 (odd function).

**Common errors.** Using the even/odd property on non-symmetric limits.

> **🧠 Mnemonic — Symmetric limits**
> **"Odd gives zero, even doubles"**
> −a to a: odd f → 0; even f → 2 × (0 to a)
> *Why it sticks:* odd areas cancel above and below the axis; even areas mirror.

### 3.21 Applications of the integrals — area under simple curves (lines, circles, parabolas, ellipses)

**Rules.** Area under y = f(x) from a to b (f ≥ 0) = ∫ₐᵇ y dx. Between two curves: ∫ₐᵇ (top − bottom) dx. Area to the y-axis: ∫ x dy. Use symmetry; find limits as intersection points.

**Worked example.** (a) Ellipse x²/a² + y²/b² = 1: area = 4∫₀ᵃ (b/a)√(a² − x²) dx = 4(b/a)(πa²/4) = **πab**. Circle: a = b = r gives πr².
(b) Parabola y² = 4x and line x = 3: area = 2∫₀³ 2√x dx = 4 · (2/3) x^(3/2) from 0 to 3 = (8/3)(3√3) = 8√3 sq. units.
(c) Line y = x and parabola y = x² meet at x = 0, 1: area = ∫₀¹ (x − x²) dx = 1/2 − 1/3 = 1/6.

**Common errors.** Using bottom − top (negative area); not splitting where the curve crosses the axis.

> **🧠 Mnemonic — Area between curves**
> **"Top minus Bottom, Right minus Left"**
> vertical strips (dx): upper − lower; horizontal strips (dy): right − left
> *Why it sticks:* the bigger coordinate always goes first.

### 3.22 Area between two curves

**Definition.** The area enclosed between y = f(x) (upper) and y = g(x) (lower) over [a, b] is **A = ∫ₐᵇ [f(x) − g(x)] dx**, where a and b are the x-coordinates of the points of intersection.

**Key facts**
1. Find the intersection points by solving f(x) = g(x).
2. Use "upper minus lower" for vertical strips; "right minus left" for horizontal strips (∫ [x_R − x_L] dy).
3. If the curves cross inside the interval, split the integral at the crossing.
4. A rough sketch fixes which curve is on top.

**Worked example.** Area between the parabola y² = 4x and the line y = x. Intersections: x² = 4x ⇒ x = 0 or 4. On (0, 4) the parabola (y = 2√x) is above the line. A = ∫₀⁴ (2√x − x) dx = [(4/3)x^(3/2) − x²/2]₀⁴ = (4/3)(8) − 8 = 32/3 − 8 = **8/3** sq. units.
Another: circle x² + y² = 4 and the line x = 1 — area of the smaller segment = 2∫₁² √(4 − x²) dx.

**Common errors.** Subtracting the wrong way and getting a negative area; wrong limits; not splitting at a crossing.

### 3.23 Definition, order and degree of a differential equation

**Definition.** A **differential equation** involves a dependent variable, an independent variable and derivatives. **Order** = order of the highest derivative; **degree** = power of the highest-order derivative, after the equation is a polynomial in the derivatives (degree is not defined otherwise).

**Worked example.** (d²y/dx²)³ + (dy/dx)² + y = 0: order 2, degree 3. sin(dy/dx) + y = 0: order 1, degree not defined. y″ + (y′)³ + y = 0: order 2, degree 1.

**Common errors.** Taking the highest power of any derivative as the degree; assigning a degree to non-polynomial expressions.

> **🧠 Mnemonic — Order vs degree**
> **"Order = Rank, Degree = Power"**
> Order — the rank (how many dashes) of the highest derivative
> Degree — the power on that same derivative
> *Why it sticks:* order is the number of times you differentiated; degree is an exponent.

### 3.24 General and particular solutions

**Definition.** The **general solution** contains as many arbitrary constants as the order. A **particular solution** has constants fixed by given conditions.

**Worked example.** dy/dx = 2x gives the general solution y = x² + C. With y(1) = 3: 3 = 1 + C, C = 2, so the particular solution is y = x² + 2. To form the equation of y = Ae^(3x): y′ = 3Ae^(3x) = 3y, so dy/dx − 3y = 0.

**Common errors.** Using more or fewer constants than the order; forgetting to apply the initial condition.

### 3.25 Formation of a differential equation whose general solution is given

**Definition.** Given a family of curves with **n arbitrary constants**, the corresponding differential equation is obtained by **differentiating n times** and **eliminating the constants**; its order equals n.

**Key facts**
1. A family with one constant gives a first-order equation; two constants give a second-order equation.
2. Eliminate the constants using the original equation and the derivatives.
3. The final equation must contain no arbitrary constants.

**Worked example.** (a) y = Ax (one constant). y′ = A, so y = xy′, i.e. **x dy/dx − y = 0**.
(b) y = a cos x + b sin x (two constants). y′ = −a sin x + b cos x; y″ = −a cos x − b sin x = −y. So **d²y/dx² + y = 0**.
(c) y = Ae^(3x): y′ = 3y, so dy/dx − 3y = 0.

**Common errors.** Differentiating fewer times than constants; leaving a constant in the answer; giving an equation of the wrong order.

> **🧠 Mnemonic — Forming the equation**
> **"Differentiate n times, eliminate n constants"**
> n constants → n derivatives → order-n equation
> *Why it sticks:* each differentiation removes one constant, like peeling one layer per step.

### 3.26 Solution by the method of separation of variables

**Definition.** If dy/dx = f(x)g(y), write dy/g(y) = f(x) dx and integrate both sides.

**Worked example.** dy/dx = e^(x+y) = eˣe^y ⇒ e^(−y) dy = eˣ dx ⇒ −e^(−y) = eˣ + C′ ⇒ eˣ + e^(−y) = C. Another: dy/dx = xy, y(0) = 1: dy/y = x dx ⇒ ln y = x²/2 + C; y(0) = 1 ⇒ C = 0 ⇒ y = e^(x²/2).

**Common errors.** Adding the constant on one side twice; dividing by g(y) without noting g(y) = 0 solutions.

> **🧠 Mnemonic — Separation**
> **"x with dx, y with dy"**
> Bring every y-term to the side of dy and every x-term to the side of dx.
> *Why it sticks:* each variable sits next to its own differential.

### 3.27 Homogeneous differential equations of first order and first degree

**Definition.** dy/dx = F(x, y) is **homogeneous** if F(λx, λy) = F(x, y) — a function of y/x.

**Rules.** Put y = vx so dy/dx = v + x dv/dx, separate variables, integrate, and replace v by y/x. For dx/dy = G(x/y), put x = vy.

**Worked example.** dy/dx = (x + y)/x = 1 + y/x. v + x v′ = 1 + v ⇒ x dv/dx = 1 ⇒ dv = dx/x ⇒ v = ln|x| + C ⇒ y = x(ln|x| + C). Another: dy/dx = (x² + y²)/(xy): v + xv′ = (1 + v²)/v ⇒ xv′ = 1/v ⇒ v dv = dx/x ⇒ v²/2 = ln|x| + C ⇒ y² = 2x²(ln|x| + C).

**Common errors.** Forgetting the product-rule term v in v + x dv/dx; not returning to y at the end.

> **🧠 Mnemonic — Homogeneous substitution**
> **"y = vx, then v plus x v-dash"**
> dy/dx = v + x(dv/dx)
> *Why it sticks:* product rule on vx gives both terms.

### 3.28 Solution of linear differential equations of the type dy/dx + Py = Q

**Definition.** A first-order **linear** equation has the form dy/dx + Py = Q, with P, Q functions of x (or constants). **Integrating factor** I.F. = e^(∫P dx).

**Rules.** Solution: y · (I.F.) = ∫Q · (I.F.) dx + C. For dx/dy + P₁x = Q₁ (P₁, Q₁ functions of y): I.F. = e^(∫P₁ dy) and x · I.F. = ∫Q₁ · I.F. dy + C.

**Worked example.** dy/dx + y/x = x². P = 1/x, I.F. = e^(ln x) = x. xy = ∫x · x² dx = x⁴/4 + C ⇒ y = x³/4 + C/x. Check: y′ + y/x = 3x²/4 − C/x² + x²/4 + C/x² = x². 

**Common errors.** Not writing the equation in standard form (coefficient of dy/dx must be 1); leaving ln out of e^(ln x) simplification.

> **🧠 Mnemonic — Linear DE recipe**
> **"IF = e to the P-dx, then y times IF equals integral of Q times IF"**
> *Why it sticks:* the rhyme "y IF = ∫ Q IF" repeats the same factor on both sides.

---

## Unit 4 — Vectors and Three-Dimensional Geometry (Chapters 10 and 11) (16 marks)

### 4.1 Vectors and scalars, magnitude and direction

**Definition.** A **scalar** has magnitude only (mass, speed); a **vector** has magnitude and direction (velocity, force). The vector from A to B is AB; its **magnitude** is |AB|. For a = a₁i + a₂j + a₃k, **|a| = √(a₁² + a₂² + a₃²)**, and the **unit vector** in its direction is â = a/|a|.

**Worked example.** a = 2i − 3j + 6k: |a| = √(4 + 9 + 36) = 7, so â = (2i − 3j + 6k)/7.

**Common errors.** Treating a vector as a number; writing |a| = a₁ + a₂ + a₃.

### 4.2 Direction cosines and direction ratios

**Definition.** If a line makes angles α, β, γ with the positive x, y, z axes, **direction cosines** are l = cos α, m = cos β, n = cos γ. **Direction ratios** a, b, c are any numbers proportional to l, m, n.

**Rules.** l² + m² + n² = 1. If DRs are a, b, c: l = a/√(a² + b² + c²), and similarly for m, n. For a = |a|(li + mj + nk), the components are |a|l, |a|m, |a|n. DCs of the axes: x-axis (1, 0, 0), y-axis (0, 1, 0), z-axis (0, 0, 1). A line and its opposite direction have DCs of opposite sign.

**Worked example.** DRs 2, −1, −2: √(4 + 1 + 4) = 3, so DCs are 2/3, −1/3, −2/3 (check: 4/9 + 1/9 + 4/9 = 1). For a = 2i − 3j + 6k, DCs are 2/7, −3/7, 6/7.

**Common errors.** Using DRs directly in l² + m² + n² = 1.

> **🧠 Mnemonic — Direction cosines**
> **"LMN squares sum to one"**
> l² + m² + n² = 1 (L, M, N for the three axes)
> *Why it sticks:* LMN is the alphabet slice before OPQ and spells the three cosines in axis order.

### 4.3 Types of vectors

**Definition.** Eight common types: **zero** (magnitude 0), **unit** (magnitude 1), **equal** (same magnitude and direction), **negative** (same magnitude, opposite direction), **collinear** (parallel to the same line), **coinitial** (same starting point), **free** (position may change), **localised** (fixed position).

**Key facts.** Collinear vectors satisfy a = λb. Equal vectors are collinear but not conversely. The zero vector has no definite direction.

**Worked example.** a = 2i + 3j, b = 4i + 6j: b = 2a, so a, b are collinear and parallel (same direction). a = i + 2j + 3k and c = −2i − 4j − 6k: c = −2a, collinear with opposite direction.

**Common errors.** Calling two vectors equal just because the magnitudes match.

> **🧠 Mnemonic — Eight types of vectors**
> **"Zebras Usually Eat Nuts, Cats Can Find Lunch"**
> Z — Zero; U — Unit; E — Equal; N — Negative
> C — Collinear; C — Coinitial; F — Free; L — Localised
> *Why it sticks:* a silly zoo scene, one word per type in order.

### 4.4 Position vector, negative of a vector and components

**Definition.** The **position vector** of P(x, y, z) relative to the origin O is OP = xi + yj + zk; x, y, z are its **components** (scalar components along the axes). For A and B: **AB = OB − OA** (position vector of head minus tail).

**Worked example.** A(1, 2, 3), B(4, 6, 15): AB = (4 − 1)i + (6 − 2)j + (15 − 3)k = 3i + 4j + 12k, |AB| = √(9 + 16 + 144) = 13.

**Common errors.** Subtracting tail − head.

> **🧠 Mnemonic — Vector between two points**
> **"Head minus Tail"**
> AB = (position of B, the head) − (position of A, the tail)
> *Why it sticks:* arrow points to the head; you subtract where you start.

**Negative of a vector.** The negative of a is −a: the same magnitude, opposite direction, so a + (−a) = 0 and a − b means a + (−b). If AB = a then BA = −a. For a = 2i − 3j + k, −a = −2i + 3j − k, and |−a| = |a| = √14.

### 4.5 Addition of vectors

**Definition.** **Triangle law:** if AB = a and BC = b then AC = a + b. **Parallelogram law:** if two vectors are the adjacent sides, their sum is the diagonal from the common point.

**Key facts.** a + b = b + a; (a + b) + c = a + (b + c); a + 0 = a; a + (−a) = 0; |a + b| ≤ |a| + |b|. In components, add coefficients of i, j, k.

**Worked example.** a = i + 2j + 3k, b = 2i − j + k: a + b = 3i + j + 4k, |a + b| = √(9 + 1 + 16) = √26. Check: |a| + |b| = √14 + √6 ≈ 6.19 > √26 ≈ 5.10.

**Common errors.** Adding magnitudes instead of vectors.

### 4.6 Multiplication of a vector by a scalar

**Definition.** λa has magnitude |λ||a| and the direction of a if λ > 0, opposite if λ < 0. A vector of magnitude m in the direction of a is m â.

**Key facts.** λ(a + b) = λa + λb; (λ + μ)a = λa + μa; λ = 0 or a = 0 gives 0.

**Worked example.** A vector of magnitude 14 along 2i + 3j − 6k: |a| = √(4 + 9 + 36) = 7, so 14 · a/7 = 2a = 4i + 6j − 12k. Check: √(16 + 36 + 144) = 14.

**Common errors.** Scaling a non-unit vector without first dividing by |a|.

### 4.7 Position vector of a point dividing a line segment in a given ratio

**Rules.** For points A(a), B(b), the point R dividing AB in the ratio m : n is, **internally**, r = (mb + na)/(m + n); **externally**, r = (mb − na)/(m − n). Midpoint: (a + b)/2.

**Worked example.** a = i + 2j + 3k, b = 4i + 5j + 6k, ratio 2 : 1. Internally: (2b + a)/3 = ((8 + 1)i + (10 + 2)j + (12 + 3)k)/3 = 3i + 4j + 5k. Externally: (2b − a)/(2 − 1) = 7i + 8j + 9k.

**Common errors.** Pairing m with a instead of b; using m + n for external division.

> **🧠 Mnemonic — Section formula**
> **"Far m, Near n"**
> m multiplies the far point B; n multiplies the near point A
> *Why it sticks:* the ratio m : n is measured from A, so the weight m pulls toward B.

### 4.8 Scalar (dot) product — definition, geometrical interpretation, properties and applications (projection)

**Definition.** a · b = |a||b| cos θ (0 ≤ θ ≤ π), a **scalar**. In components, a · b = a₁b₁ + a₂b₂ + a₃b₃. **Projection** of a on b = (a · b)/|b|; the projection vector is ((a · b)/|b|²) b.

**Key facts.** a · b = b · a; a · a = |a|²; a ⊥ b ⇔ a · b = 0; i·i = j·j = k·k = 1; i·j = j·k = k·i = 0; cos θ = (a · b)/(|a||b|).

**Worked example.** a = 2i + j + 3k, b = i − 2j + k: a · b = 2 − 2 + 3 = 3. |a| = √14, |b| = √6, cos θ = 3/√84. Projection of a on b = 3/√6 = √6/2. For which λ is (2i + λj + k) ⊥ (i + 2j + 3k)? 2 + 2λ + 3 = 0 ⇒ λ = −5/2.

**Common errors.** Calling the dot product a vector; dividing by |a| for projection of a on b.

> **🧠 Mnemonic — Dot products of unit vectors**
> **"Same is one, different is zero"**
> i·i = j·j = k·k = 1; i·j = j·k = k·i = 0
> *Why it sticks:* a unit vector lines up fully with itself and not at all with the others.

### 4.9 Vector (cross) product — definition, geometrical interpretation, properties and applications

**Definition.** a × b = |a||b| sin θ n̂, where n̂ is a unit vector perpendicular to both, in the right-hand screw sense. In components, a × b = |i j k; a₁ a₂ a₃; b₁ b₂ b₃|.

**Key facts.** a × b = −(b × a); a × a = 0; a ∥ b ⇔ a × b = 0; |a × b| = area of the parallelogram with adjacent sides a, b; area of triangle = ½|a × b|; i × j = k, j × k = i, k × i = j.

**Worked example.** a = i + 2j + 3k, b = 2i − j + k.
a × b = i(2·1 − 3·(−1)) − j(1·1 − 3·2) + k(1·(−1) − 2·2) = 5i + 5j − 5k.
Check ⊥ a: 5 + 10 − 15 = 0; ⊥ b: 10 − 5 − 5 = 0. |a × b| = 5√3, so the triangle on a, b has area 5√3/2.

**Common errors.** Forgetting the middle minus sign in the j-component; treating × as commutative.

> **🧠 Mnemonic — Cross products of unit vectors**
> **"i j k, i j k: forward is plus, backward is minus"**
> i × j = k, j × k = i, k × i = j (cyclic); reversing the order flips the sign
> *Why it sticks:* write ijkij in a circle and go clockwise.

### 4.10 Direction cosines and direction ratios of a line joining two points

**Rules.** For P(x₁, y₁, z₁) and Q(x₂, y₂, z₂): DRs are x₂ − x₁, y₂ − y₁, z₂ − z₁; DCs are these divided by PQ = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²).

**Worked example.** P(2, 1, −1), Q(5, 5, 11): DRs 3, 4, 12; PQ = √(9 + 16 + 144) = 13; DCs 3/13, 4/13, 12/13 (check: 9 + 16 + 144 = 169).

**Common errors.** Using the sum of coordinates; changing the order of subtraction mid-calculation.

### 4.11 Cartesian and vector equation of a line

**Rules**
- Through point a with direction b: **r = a + λb**.
- Through a and b: **r = a + λ(b − a)**.
- Cartesian: **(x − x₁)/a = (y − y₁)/b = (z − z₁)/c**, where (a, b, c) are DRs; two-point form (x − x₁)/(x₂ − x₁) = (y − y₁)/(y₂ − y₁) = (z − z₁)/(z₂ − z₁).

**Worked example.** Line through (1, 2, 3) parallel to 2i + j − k: r = (i + 2j + 3k) + λ(2i + j − k); Cartesian (x − 1)/2 = (y − 2)/1 = (z − 3)/(−1). Reverse: (x + 3)/2 = (y − 4)/5 = (z + 8)/6 passes through (−3, 4, −8) with direction 2i + 5j + 6k.

**Common errors.** Reading the point from (x − 1) as (−1, …); inserting the wrong sign when the numerator is x + 3.

### 4.12 Coplanar and skew lines

**Definition.** Two lines in space are **skew** if they are neither parallel nor intersecting (non-coplanar).

**Rules.** With lines r = a₁ + λb₁ and r = a₂ + μb₂, they are coplanar iff (a₂ − a₁) · (b₁ × b₂) = 0; skew iff it is non-zero (and b₁ × b₂ ≠ 0).

**Worked example.** (a) r = λ(i + j + k) and r = i + μ(j + k): a₂ − a₁ = i, b₁ × b₂ = i(1 − 1) − j(1 − 0) + k(1 − 0) = −j + k; dot product = 0, coplanar and not parallel, so they intersect, at λ = 1, μ = 1: the point (1, 1, 1).
(b) a₁ = i + j, b₁ = 2i − j + k; a₂ = 2i + j − k, b₂ = 3i − 5j + 2k. b₁ × b₂ = 3i − j − 7k; a₂ − a₁ = i − k; dot product = 3 + 7 = 10 ≠ 0: skew.

**Common errors.** Calling any non-intersecting pair skew; parallel lines never intersect but are not skew.

> **🧠 Mnemonic — Three possibilities for two lines in space**
> **"Parallel, Meet, or Miss"**
> Parallel — same direction; Meet — intersect; Miss — skew, neither
> *Why it sticks:* in 2-D only the first two happen; space adds a third.

### 4.13 Shortest distance between two lines

**Rules**
- Skew lines: d = |(b₁ × b₂) · (a₂ − a₁)| / |b₁ × b₂|.
- Parallel lines r = a₁ + λb, r = a₂ + μb: d = |b × (a₂ − a₁)| / |b|.
- Cartesian skew lines: d = |det[x₂ − x₁, y₂ − y₁, z₂ − z₁; a₁ b₁ c₁; a₂ b₂ c₂]| / √(Σ(b₁c₂ − b₂c₁)²).

**Worked example.** (a) Lines of 4.12(b): d = 10/|3i − j − 7k| = 10/√(9 + 1 + 49) = 10/√59.
(b) Parallel lines a₁ = i + 2j + 3k, a₂ = 2i − j − k, b = i − j + k. a₂ − a₁ = i − 3j − 4k. b × (a₂ − a₁) = i((−1)(−4) − 1·(−3)) − j(1·(−4) − 1·1) + k(1·(−3) − (−1)(1)) = 7i + 5j − 2k, magnitude √78. d = √78/√3 = √26.

**Common errors.** Forgetting the modulus on the numerator; using the wrong denominator for parallel lines.

### 4.14 Angle between two lines

**Rules.** With direction vectors b₁ and b₂: **cos θ = |b₁ · b₂| / (|b₁||b₂|)**. In DRs, cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²)). Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel: a₁/a₂ = b₁/b₂ = c₁/c₂.

**Worked example.** b₁ = 2i + 3j + 6k, b₂ = i + 2j + 2k: b₁ · b₂ = 2 + 6 + 12 = 20, |b₁| = 7, |b₂| = 3, cos θ = 20/21. Perpendicular check: (1, 2, 2) and (2, −2, 1): 2 − 4 + 2 = 0, so perpendicular.

**Common errors.** Dropping the modulus (the acute angle is asked); using point vectors a rather than directions b.

> **🧠 Mnemonic — Conditions between two lines**
> **"Dot zero ⊥, cross zero ∥"**
> b₁ · b₂ = 0 — perpendicular
> b₁ × b₂ = 0 — parallel
> *Why it sticks:* the dot product measures cosine (zero at 90°), the cross measures sine (zero at 0°).

---

## Unit 5 — Linear Programming (Chapter 12) (4 marks)

### 5.1 Introduction and related terminology — constraints, objective function, optimisation

**Definition.** A **linear programming problem (LPP)** maximises or minimises a linear **objective function** Z = px + qy subject to linear inequalities called **constraints**, including the non-negativity restrictions x, y ≥ 0. **Optimisation** means finding the largest (maximum) or smallest (minimum) value of Z.

**Key facts.** Decision variables x, y are quantities to choose (units produced, servings of food). Constraints come from limited resources (machine hours, labour) or minimum requirements (nutrients).

**Worked example (formulation).** A factory makes products A and B earning Rs 3 and Rs 2 per unit. Each A needs 1 hour of machine P and 2 hours of machine Q; each B needs 1 hour of P and 1 hour of Q. P has 8 hours and Q has 10 hours. Maximise Z = 3x + 2y subject to x + y ≤ 8, 2x + y ≤ 10, x ≥ 0, y ≥ 0.

**Common errors.** Omitting non-negativity; writing ≥ for a resource limit.

### 5.2 Graphical method of solution for problems in two variables

**Rules** (Corner Point Method)
1. Draw each constraint as a line; shade its half-plane (test the origin).
2. Mark the **feasible region** (common area).
3. Find the **corner points** (vertices) by solving pairs of boundary lines.
4. Evaluate Z at each corner point.
5. For a bounded region, the maximum and minimum occur at corner points. For an unbounded region, the extreme exists only if the half-plane Z >(<) M has no point in common with the region.

**Worked example.** Problem of 5.1. Boundaries: x + y = 8 meets axes at (8, 0), (0, 8); 2x + y = 10 meets them at (5, 0), (0, 10). Intersection: subtract: x = 2, y = 6. Corner points: O(0, 0), (5, 0), (2, 6), (0, 8).
Z = 3x + 2y: 0; 15; 6 + 12 = 18; 16. Maximum Z = 18 at (2, 6). 

**Common errors.** Taking points that do not satisfy all constraints as corner points; shading the wrong side.

> **🧠 Mnemonic — Corner point method**
> **"Draw, Shade, Corner, Test"**
> D — Draw the lines; S — Shade the feasible region; C — find the Corners; T — Test Z at each corner
> *Why it sticks:* four verbs in the order you carry them out.

### 5.3 Feasible and infeasible regions (bounded or unbounded)

**Definition.** The **feasible region** is the set of all points satisfying all constraints. It is **bounded** if it can be enclosed in a circle, **unbounded** if it extends indefinitely. If no point satisfies all constraints, the problem has an **infeasible region** (no solution).

**Key facts.** The feasible region is always convex. A bounded region has both maximum and minimum of Z. An unbounded region may have only one or none.

**Worked example.** Constraints x + 2y ≥ 4, x, y ≥ 0: unbounded, corners (4, 0), (0, 2). Minimise Z = x + y: values 4 and 2, candidate m = 2. Check x + y < 2 against the region: from x + 2y ≥ 4 and x + y < 2, subtracting gives y > 2, then x + y < 2 forces x < 0, impossible; so the minimum is 2 at (0, 2). Maximum of Z does not exist (Z grows without limit). Infeasible case: x + y ≤ 1 with x + y ≥ 3.

**Common errors.** Assuming an unbounded region always has a minimum without the check.

### 5.4 Feasible and infeasible solutions

**Definition.** A **feasible solution** is any point (x, y) in the feasible region (satisfying every constraint and x, y ≥ 0). Any other point is an **infeasible solution**.

**Worked example.** For x + y ≤ 8, 2x + y ≤ 10, x, y ≥ 0: (1, 1) is feasible (2 ≤ 8, 3 ≤ 10). (4, 3): x + y = 7 ≤ 8 but 2x + y = 11 > 10, so infeasible. (−1, 2): violates y... x ≥ 0, infeasible.

**Common errors.** Checking only some constraints.

### 5.5 Optimal feasible solutions (up to three non-trivial constraints)

**Definition.** An **optimal feasible solution** is a feasible solution at which Z attains its maximum or minimum. If two adjacent corner points both give the optimum, then every point on the segment between them is optimal (multiple optimal solutions).

**Worked example.** Maximise Z = 4x + y subject to x + y ≤ 50, 3x + y ≤ 90, x ≤ 25, x, y ≥ 0 (three non-trivial constraints).
Corner points: O(0, 0); (25, 0); on x = 25, 3x + y = 90 gives y = 15 so (25, 15) (check 25 + 15 = 40 ≤ 50); 3x + y = 90 with x + y = 50: 2x = 40 so x = 20, y = 30: (20, 30); (0, 50).
Z: 0; 100; 100 + 15 = 115; 80 + 30 = 110; 50. Maximum Z = 115 at (25, 15).
Multiple optima: with Z = x + y subject to x + y ≤ 6 and x, y ≥ 0, Z = 6 along the whole segment from (6, 0) to (0, 6).

**Common errors.** Missing a corner point formed by a third constraint; stopping at the first corner point.

---

## Unit 6 — Probability (Chapter 13) (7 marks)

### 6.1 Conditional probability

**Definition.** The **conditional probability** of A given that B has occurred is **P(A|B) = P(A ∩ B)/P(B)**, P(B) ≠ 0.

**Key facts.** 0 ≤ P(A|B) ≤ 1; P(S|B) = P(B|B) = 1; P(A′|B) = 1 − P(A|B); P((A ∪ C)|B) = P(A|B) + P(C|B) − P((A ∩ C)|B).

**Worked example.** A die is thrown twice. A: sum = 8; B: first die even. A = {(2,6), (3,5), (4,4), (5,3), (6,2)}; B has 18 outcomes; A ∩ B = {(2,6), (4,4), (6,2)}. P(A|B) = 3/18 = 1/6.

**Common errors.** Dividing by P(A) instead of P(B); confusing P(A|B) with P(B|A).

### 6.2 Multiplication theorem on probability

**Rules.** P(A ∩ B) = P(A) · P(B|A) = P(B) · P(A|B). Extended: P(A ∩ B ∩ C) = P(A) P(B|A) P(C|A ∩ B).

**Worked example.** Two cards are drawn without replacement from 52. P(both aces) = (4/52)(3/51) = 12/2652 = 1/221.

**Common errors.** Not changing the second factor when drawing without replacement.

### 6.3 Independent events

**Definition.** Events A and B are **independent** if P(A ∩ B) = P(A)P(B), equivalently P(A|B) = P(A).

**Key facts.** If A, B are independent so are A and B′, A′ and B, and A′ and B′. Independent events with positive probabilities cannot be mutually exclusive. P(at least one) = 1 − P(none).

**Worked example.** A die is thrown: E = odd = {1, 3, 5}, F = multiple of 3 = {3, 6}; E ∩ F = {3}. P(E ∩ F) = 1/6 = (1/2)(1/3), so independent. Also, if P(A) = 0.3, P(B) = 0.4 are independent: P(A ∩ B) = 0.12, P(A ∪ B) = 0.3 + 0.4 − 0.12 = 0.58.

**Common errors.** Confusing independent with mutually exclusive.

> **🧠 Mnemonic — Independent versus mutually exclusive**
> **"Independent: multiply. Exclusive: add."**
> Independent — P(A ∩ B) = P(A)P(B); Mutually exclusive — P(A ∪ B) = P(A) + P(B)
> *Why it sticks:* "and" with independence multiplies; "or" with exclusion adds.

### 6.4 Total probability

**Definition.** If E₁, …, Eₙ are mutually exclusive and exhaustive events (a partition of the sample space, each P(Eᵢ) > 0), then for any event A: **P(A) = Σ P(Eᵢ) P(A|Eᵢ)**.

**Worked example.** Bag I has 3 red, 4 black; Bag II has 5 red, 6 black. A bag is chosen at random, a ball is drawn. P(red) = (1/2)(3/7) + (1/2)(5/11) = 3/14 + 5/22 = 33/154 + 35/154 = 68/154 = 34/77.

**Common errors.** Using unequal weights for P(Eᵢ) that do not add to 1.

> **🧠 Mnemonic — Total probability**
> **"Weighted average over the routes"**
> For each route (cause) Eᵢ multiply the chance of taking it by the chance of A on it, then add.
> *Why it sticks:* like the average mark of a class: weights times marks.

### 6.5 Bayes' theorem

**Definition.** **P(Eᵢ|A) = P(Eᵢ) P(A|Eᵢ) / Σⱼ P(Eⱼ) P(A|Eⱼ)** for a partition E₁, …, Eₙ and P(A) > 0.

**Key facts.** P(Eᵢ) are **priors**, P(A|Eᵢ) **likelihoods**, P(Eᵢ|A) **posteriors**. The denominator is P(A) from total probability.

**Worked example.** (a) From 6.4, given the ball is red, P(Bag I) = (3/14)/(34/77) = (33/154)/(68/154) = 33/68.
(b) Disease screening: 1% have the disease; test is positive for 99% of the sick and 5% of the healthy. P(D|+) = (0.01 × 0.99)/(0.01 × 0.99 + 0.99 × 0.05) = 0.0099/0.0594 = 1/6.

**Common errors.** Reversing the conditional (using P(A|E) as if it were P(E|A)); omitting the denominator.

> **🧠 Mnemonic — Bayes**
> **"Posterior = Prior × Likelihood ÷ Evidence"**
> Prior — P(Eᵢ); Likelihood — P(A|Eᵢ); Evidence — P(A) (total)
> *Why it sticks:* new belief = old belief updated by how well it explains the data.

### 6.6 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function on the sample space. Its **probability distribution** is the table of values xᵢ with probabilities pᵢ = P(X = xᵢ), where pᵢ ≥ 0 and Σpᵢ = 1.

**Worked example.** X = number of tails in three tosses of a fair coin (8 outcomes): P(0) = 1/8, P(1) = 3/8, P(2) = 3/8, P(3) = 1/8; sum = 8/8 = 1.

| X | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| P(X) | 1/8 | 3/8 | 3/8 | 1/8 |

**Common errors.** Distributions whose probabilities do not add to 1; counting the same outcome twice.

### 6.7 Mean of a random variable

**Definition.** The **mean (expectation)** is **E(X) = μ = Σ xᵢ pᵢ**.

**Key facts.** E(aX + b) = aE(X) + b. Variance Var(X) = E(X²) − [E(X)]².

**Worked example.** (a) For 6.6: E(X) = 0(1/8) + 1(3/8) + 2(3/8) + 3(1/8) = 12/8 = 3/2.
(b) Two cards drawn from 52 without replacement; X = number of aces: P(0) = (48/52)(47/51) = 188/221; P(1) = 2(4/52)(48/51) = 32/221; P(2) = (4/52)(3/51) = 1/221 (sum = 221/221). E(X) = (0 + 32 + 2)/221 = 34/221 = 2/13.

**Common errors.** Dividing by the number of values instead of weighting; forgetting the zero value in the table.

> **🧠 Mnemonic — Expectation**
> **"Each x times its p, then add"**
> E(X) = Σ x·p
> *Why it sticks:* a shop-bill: price (x) times quantity (probability weight), then total.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | The three properties of an equivalence relation | RST | R — Reflexive: every element related to itself, (a, a); S — Symmetric: (a, b) ⇒ (b, a), the pair can be flipped; T — Transitive: (a, b), (b, c) ⇒ (a, c), the chain can be shortcut |
| 2 | Injective vs surjective | "No fork, no orphan" | One-one — No fork: no two inputs share an output (no fork in the arrows); Onto — No orphan: every output in the codomain has a parent input |
| 3 | Principal branches | "Co-functions start at Zero" | cos⁻¹, cot⁻¹, sec⁻¹ (the "co-" trio plus sec) — range starts at 0: [0, π]; sin⁻¹, tan⁻¹, cosec⁻¹ — range is centred on 0: (−π/2, π/2) |
| 4 | Which inverse graphs are odd | "STC odd" | S — sin⁻¹ odd; T — tan⁻¹ odd; C — cosec⁻¹ odd |
| 5 | Order and entries | "Rows Run Right-first: m × n = Rows × Columns" | R — Rows first, C — Columns second |
| 6 | Reversal law for products | "Socks and shoes" | You put on socks then shoes; to undo, shoes come off first.; (AB)ᵀ = BᵀAᵀ and (AB)⁻¹ = B⁻¹A⁻¹ |
| 7 | Splitting a matrix | "Plus is Symmetric, Minus is Skew" | A + Aᵀ — symmetric (Plus, Same); A − Aᵀ — skew (Minus, shows the sign flip) |
| 8 | Can I multiply? | "Inner equal, outer remain" | (m × n)(n × p): the two inner numbers must match; the two outer numbers m × p give the answer's order. |
| 9 | Cofactor sign grid | "Chessboard +−+" | + − +; − + −; + − + |
| 10 | Inverse recipe | "CAT-D: Cofactors, Adjoint (Transpose), Divide" | C — find the Cofactor matrix; T — Transpose it to get the adjoint; D — Divide by the Determinant |
| 11 | Reading the determinant | "Non-zero: One. Zero: check Adj-B" | /A/ ≠ 0 — exactly one solution; /A/ = 0 — compute (adj A)B; non-zero means none |
| 12 | Continuity at a point | "LRV: Left = Right = Value" | L — left-hand limit; R — right-hand limit; V — value f(c) |
| 13 | Chain rule | "Outside-in, times inside's derivative" | Differentiate the outer layer leaving the inside untouched, then multiply by the derivative of the inside. |
| 14 | Signs of inverse-trig derivatives | "Co- means minus" | cos⁻¹, cot⁻¹, cosec⁻¹ derivatives are the negatives of sin⁻¹, tan⁻¹, sec⁻¹. |
| 15 | When to take logs | "Variable up, variable down: take ln" | If both base and exponent contain x (or there is a long product/quotient), take ln before differentiating. |
| 16 | Second-derivative test | "Frown is max, smile is min" | f″ < 0 — concave down, a frown, the top is a maximum; f″ > 0 — concave up, a smile, the bottom is a minimum |
| 17 | Choosing u in integration by parts | ILATE | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 18 | Which standard form? | "Plus gives tan⁻¹, root-minus gives sin⁻¹" | x² + a² (no root) — tan⁻¹; √(a² − x²) — sin⁻¹; x² − a² — logarithm |
| 19 | Evaluating a definite integral | "Upper minus Lower" | F(upper) − F(lower) |
| 20 | Symmetric limits | "Odd gives zero, even doubles" | −a to a: odd f → 0; even f → 2 × (0 to a) |
| 21 | Area between curves | "Top minus Bottom, Right minus Left" | vertical strips (dx): upper − lower; horizontal strips (dy): right − left |
| 22 | Order vs degree | "Order = Rank, Degree = Power" | Order — the rank (how many dashes) of the highest derivative; Degree — the power on that same derivative |
| 23 | Separation | "x with dx, y with dy" | Bring every y-term to the side of dy and every x-term to the side of dx. |
| 24 | Homogeneous substitution | "y = vx, then v plus x v-dash" | dy/dx = v + x(dv/dx) |
| 25 | Linear DE recipe | "IF = e to the P-dx, then y times IF equals integral of Q times IF" |  |
| 26 | Direction cosines | "LMN squares sum to one" | l² + m² + n² = 1 (L, M, N for the three axes) |
| 27 | Eight types of vectors | "Zebras Usually Eat Nuts, Cats Can Find Lunch" | Z — Zero; U — Unit; E — Equal; N — Negative; C — Collinear; C — Coinitial; F — Free; L — Localised |
| 28 | Vector between two points | "Head minus Tail" | AB = (position of B, the head) − (position of A, the tail) |
| 29 | Section formula | "Far m, Near n" | m multiplies the far point B; n multiplies the near point A |
| 30 | Dot products of unit vectors | "Same is one, different is zero" | i·i = j·j = k·k = 1; i·j = j·k = k·i = 0 |
| 31 | Cross products of unit vectors | "i j k, i j k: forward is plus, backward is minus" | i × j = k, j × k = i, k × i = j (cyclic); reversing the order flips the sign |
| 32 | Three possibilities for two lines in space | "Parallel, Meet, or Miss" | Parallel — same direction; Meet — intersect; Miss — skew, neither |
| 33 | Conditions between two lines | "Dot zero ⊥, cross zero ∥" | b₁ · b₂ = 0 — perpendicular; b₁ × b₂ = 0 — parallel |
| 34 | Corner point method | "Draw, Shade, Corner, Test" | D — Draw the lines; S — Shade the feasible region; C — find the Corners; T — Test Z at each corner |
| 35 | Independent versus mutually exclusive | "Independent: multiply. Exclusive: add." | Independent — P(A ∩ B) = P(A)P(B); Mutually exclusive — P(A ∪ B) = P(A) + P(B) |
| 36 | Total probability | "Weighted average over the routes" | For each route (cause) Eᵢ multiply the chance of taking it by the chance of A on it, then add. |
| 37 | Bayes | "Posterior = Prior × Likelihood ÷ Evidence" | Prior — P(Eᵢ); Likelihood — P(A/Eᵢ); Evidence — P(A) (total) |
| 38 | Expectation | "Each x times its p, then add" | E(X) = Σ x·p |
| 39 | Order of composition | "Read gof right to left" | g o f (x): f is next to x so f acts first, then g |
| 40 | Finding an inverse | "Solve for x, then swap" | S — Set y = f(x); S — Solve for x; S — Swap x and y |
| 41 | Complementary inverse trig pairs | "Co-partners make π/2" | sin⁻¹ + cos⁻¹ = tan⁻¹ + cot⁻¹ = sec⁻¹ + cosec⁻¹ = π/2 |
| 42 | Row operations on determinants | "Z-S-K-A" | Z — Zero for identical/zero rows; S — Switch flips sign; K — multiply by K scales; A — Add a multiple, no change |
| 43 | Rolle's conditions | "C-D-E" | C — Continuous on [a, b]; D — Differentiable on (a, b); E — Ends equal f(a) = f(b) |
| 44 | Tangent and normal slopes | "Tangent m, normal minus-one-over-m" | Tangent slope m = dy/dx; normal slope −1/m |
| 45 | Linear approximation | "New ≈ Old + Slope × Step" | f(x + Δx) ≈ f(x) + f′(x)Δx |
| 46 | Forming a differential equation | "Differentiate n times, eliminate n constants" | n constants → n derivatives → order-n equation |

---

## Sources

- NCERT, *Mathematics Part I — Textbook for Class XII* (Chapters 1-6) and *Part II* (Chapters 7-13).
- BSER Rajasthan Class 12 Mathematics syllabus, session 2026-27, as recorded in section 3.3 of `../RJ_Class-12_Science-PCM.md` (and section 3.4 of `../RJ_Class-12_Commerce.md`).
- Adapted from the CBSE Class 12 Mathematics notes (`../../../National/CBSE/Notes/Mathematics_Notes.md`), with headings re-aligned to Rajasthan's list and the RBSE-retained topics written afresh. Mnemonics ILATE, RST and "socks and shoes" are standard classroom aids; the others are original to these notes.
