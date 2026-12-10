---
notes_for: school|UP-Uttar-Pradesh|Class-12
board: UPMSP (Uttar Pradesh Madhyamik Shiksha Parishad)
level: Class 12 (Intermediate, board year), Science PCM
subject: Mathematics (code 131)
textbook: NCERT Mathematics Part I and II, Class XII (100-mark theory, 3 h 15 min, no practical)
session: 2026-27
mnemonic_count: 20
last_written: 2026-10-21
---

# UPMSP Class 12 (Science PCM) — Mathematics (code 131): Complete Study Notes
*Based on the syllabus in `../UP_Class-12_Science-PCM.md` · Textbook: NCERT Mathematics Part I and II, Class XII (100-mark theory, 3 h 15 min, no practical)*

## How to use these notes
The six syllabus units are `##` sections and each named sub-topic is a `###`. Each follows Definition / Key facts / Rules / Worked example / Common errors, with a boxed mnemonic where a list or sequence exists. Unit weightage (UPMSP, 100 marks): Relations and Functions 10; Algebra 15; Calculus 44; Vectors and 3D Geometry 18; Linear Programming 5; Probability 8.

> ⚠️ **Unverified — project/internal component and session.** The syllabus notes that one source lists a "Project Work / Internal" row with no marks; no project component is asserted. The weightage is from a source on the 2026 examination (session 2025-26); 2026-27 confirmation was not retrieved.

---

## Unit 1 — Relations and Functions

### 1.1 Types of relations

**Definition.** A **relation** R from a set A to a set B is a subset of A × B. A relation *on* A is a subset of A × A. Pairs (a, b) ∈ R are written aRb.

**Key facts**
1. **Empty relation:** R = ∅. **Universal relation:** R = A × A.
2. **Reflexive:** (a, a) ∈ R for every a ∈ A.
3. **Symmetric:** (a, b) ∈ R ⇒ (b, a) ∈ R.
4. **Transitive:** (a, b) ∈ R and (b, c) ∈ R ⇒ (a, c) ∈ R.
5. **Equivalence relation:** reflexive + symmetric + transitive. It splits A into disjoint **equivalence classes** [a] = {x ∈ A : xRa}.
6. If |A| = n, the number of relations on A is 2^(n²); the number of reflexive ones is 2^(n² − n).

**Rules.** To prove a property you must take *arbitrary* elements and argue in general. To disprove it, one counter-example pair is enough.

**Worked example.** On Z, let R = {(a, b) : a − b is divisible by 3}.
- Reflexive: a − a = 0 = 3 × 0, so aRa.
- Symmetric: if a − b = 3k then b − a = 3(−k), so bRa.
- Transitive: a − b = 3k and b − c = 3m give a − c = 3(k + m), so aRc.
Hence R is an equivalence relation with three classes [0], [1], [2] (remainders 0, 1, 2).
Contrast: on A = {1, 2, 3}, R = {(1,2), (2,1)} is symmetric but not reflexive (no (1,1)) and not transitive ((1,2),(2,1) force (1,1)).

**Common errors.** Calling the empty relation on a non-empty set reflexive (it is not; it is vacuously symmetric and transitive). Testing only a few pairs instead of arbitrary elements. Assuming "|a − b| ≤ 1" is transitive (1R2, 2R3 but not 1R3).

> **🧠 Mnemonic — properties of a relation**
> **RST**
> R — Reflexive: (a, a) present for all a
> S — Symmetric: (a, b) gives (b, a)
> T — Transitive: (a, b), (b, c) give (a, c)
> *Why it sticks:* R-S-T are consecutive letters, in the order the textbook checks them; all three together mean "equivalence".

### 1.2 Inverse functions

**Definition.** A **function** f : A → B assigns each element of A exactly one element of B. f is **one-one (injective)** if f(x₁) = f(x₂) ⇒ x₁ = x₂; **onto (surjective)** if range = codomain B; **bijective** if both. The **inverse** f⁻¹ : B → A exists if and only if f is bijective, and f⁻¹(y) = x ⇔ f(x) = y.

**Key facts**
1. Composition: (g∘f)(x) = g(f(x)). It is associative but not commutative in general.
2. If f : A → B and g : B → C are bijective, g∘f is bijective and (g∘f)⁻¹ = f⁻¹∘g⁻¹ (order reverses).
3. f⁻¹∘f = identity on A; f∘f⁻¹ = identity on B. (f⁻¹)⁻¹ = f.
4. Counting: |A| = m, |B| = n gives nᵐ functions; ⁿPₘ one-one functions (n ≥ m); n! bijections when m = n.
5. Graph of f⁻¹ is the reflection of the graph of f in the line y = x.
6. **Inverse trigonometric functions** need restricted domains: sin⁻¹ : [−1, 1] → [−π/2, π/2]; cos⁻¹ : [−1, 1] → [0, π]; tan⁻¹ : R → (−π/2, π/2); cot⁻¹ : R → (0, π); sec⁻¹ : R − (−1, 1) → [0, π] − {π/2}; cosec⁻¹ : R − (−1, 1) → [−π/2, π/2] − {0}. These are the principal value branches.
7. Identities: sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2; sin⁻¹(−x) = −sin⁻¹x; tan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 − xy)) for xy < 1.

**Worked example 1.** f : R → R, f(x) = 3x + 5. One-one: 3x₁ + 5 = 3x₂ + 5 gives x₁ = x₂. Onto: for any y take x = (y − 5)/3. So f is bijective and f⁻¹(y) = (y − 5)/3.

**Worked example 2.** f(x) = x + 1, g(x) = x². Then (g∘f)(x) = (x + 1)², (f∘g)(x) = x² + 1, so g∘f ≠ f∘g.

**Worked example 3.** Principal value of sin⁻¹(1/2) + cos⁻¹(1/2) = π/6 + π/3 = π/2. Also tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹((5/6)/(1 − 1/6)) = tan⁻¹(1) = π/4.

**Common errors.** Saying f(x) = x² is invertible on R (it is neither one-one nor onto). Writing (g∘f)⁻¹ = g⁻¹∘f⁻¹. Writing sin⁻¹x as 1/sin x. Giving cos⁻¹(−1/2) = −π/3 (principal value lies in [0, π], so it is 2π/3).

> **🧠 Mnemonic — conditions for an inverse**
> **BIO — Bijective = Injective + On to**
> B — Bijective needed for inverse
> I — Injective: one-one
> O — Onto: range = codomain
> *Why it sticks:* "BIO" reminds you an inverse exists only for a function that is both one-one and onto.

> **🧠 Mnemonic — principal value ranges of inverse trig**
> **"Sine and Tan live around zero; Cos and Cot start at zero"**
> sin⁻¹ and cosec⁻¹ : [−π/2, π/2]
> tan⁻¹ : (−π/2, π/2)
> cos⁻¹ and sec⁻¹ : [0, π]
> cot⁻¹ : (0, π)
> *Why it sticks:* the "co-" functions (cos, cot, sec) start at 0 and go to π; the others are centred on 0.

---

## Unit 2 — Algebra (matrices, determinants)

### 2.1 Matrices

**Definition.** A **matrix** is a rectangular array of numbers arranged in m rows and n columns; its **order** is m × n. The entry in row i, column j is aᵢⱼ.

**Key facts**
1. Types: row, column, square, diagonal, scalar, identity (I), zero, **symmetric** (Aᵀ = A), **skew-symmetric** (Aᵀ = −A; diagonal entries are 0).
2. Equal matrices have the same order and equal corresponding entries.
3. Every square matrix is uniquely the sum of a symmetric and a skew-symmetric matrix: A = ½(A + Aᵀ) + ½(A − Aᵀ).
4. Product AB exists only if columns of A = rows of B; (AB)ᵢⱼ = Σₖ aᵢₖbₖⱼ.
5. Invertible: a square A has an inverse B if AB = BA = I. The inverse, if it exists, is unique.

**Rules**
- A + B = B + A; A(BC) = (AB)C; A(B + C) = AB + AC.
- Matrix multiplication is **not commutative**; AB = 0 does not force A = 0 or B = 0.
- (A + B)ᵀ = Aᵀ + Bᵀ; (kA)ᵀ = kAᵀ; **(AB)ᵀ = BᵀAᵀ**; (AB)⁻¹ = B⁻¹A⁻¹.
- Elementary row operations: swap Rᵢ ↔ Rⱼ; multiply Rᵢ by k ≠ 0; Rᵢ → Rᵢ + kRⱼ. To find A⁻¹, reduce [A | I] to [I | A⁻¹].

**Worked example.** A = [[1, 2], [3, 4]], B = [[2, 0], [1, 5]].
AB = [[1·2 + 2·1, 1·0 + 2·5], [3·2 + 4·1, 3·0 + 4·5]] = [[4, 10], [10, 20]].
BA = [[2·1 + 0·3, 2·2 + 0·4], [1·1 + 5·3, 1·2 + 5·4]] = [[2, 4], [16, 22]].
AB ≠ BA, confirming non-commutativity.

**Common errors.** Multiplying entry by entry. Writing (AB)ᵀ = AᵀBᵀ. Assuming (A + B)² = A² + 2AB + B² (true only if AB = BA). Using a column operation inside a row-operation inverse calculation.

> **🧠 Mnemonic — order of matrix product**
> **"Inner match, outer result"**
> A is m × n and B is n × p
> Inner numbers (n and n) must match
> Outer numbers give the result: m × p
> *Why it sticks:* write the orders side by side, circle the inner pair, read off the outer pair.

> **🧠 Mnemonic — transpose and inverse of a product**
> **"Socks and shoes"**
> (AB)ᵀ = BᵀAᵀ
> (AB)⁻¹ = B⁻¹A⁻¹
> *Why it sticks:* you put on socks then shoes; to undo, take off shoes first, then socks, so the order reverses.

### 2.2 Determinants

**Definition.** The **determinant** of a square matrix A, written |A| or det A, is a scalar. For a 2 × 2 matrix [[a, b], [c, d]], |A| = ad − bc. For 3 × 3, expand along any row or column using minors and cofactors: |A| = Σⱼ aᵢⱼCᵢⱼ with Cᵢⱼ = (−1)^(i+j) Mᵢⱼ.

**Key facts**
1. |Aᵀ| = |A|; swapping two rows changes the sign; two identical rows (or proportional rows) give |A| = 0.
2. Multiplying one row by k multiplies |A| by k; hence |kA| = kⁿ|A| for order n.
3. Adding a multiple of one row to another leaves |A| unchanged.
4. |AB| = |A||B|.
5. **Adjoint:** adj A = transpose of the cofactor matrix; A(adj A) = (adj A)A = |A|I. For order n, |adj A| = |A|^(n−1).
6. **Inverse:** A⁻¹ = (1/|A|) adj A, exists iff |A| ≠ 0 (A is **non-singular**).
7. Area of a triangle with vertices (x₁,y₁), (x₂,y₂), (x₃,y₃) = ½ |determinant of rows (x₁ y₁ 1), (x₂ y₂ 1), (x₃ y₃ 1)|; three points are collinear iff this is 0.
8. **System AX = B:** if |A| ≠ 0, X = A⁻¹B is the unique solution (consistent). If |A| = 0 and (adj A)B ≠ 0, the system is inconsistent (no solution). If |A| = 0 and (adj A)B = 0, the system may be consistent (infinitely many solutions) or inconsistent; it must be examined separately.

**Worked example 1 (inverse and system).** Solve 2x + y = 5, 5x + 3y = 13.
A = [[2, 1], [5, 3]], |A| = 6 − 5 = 1 ≠ 0. adj A = [[3, −1], [−5, 2]], so A⁻¹ = [[3, −1], [−5, 2]].
X = A⁻¹B = [[3·5 − 13], [−25 + 26]] = [[2], [1]]. So x = 2, y = 1. Check: 4 + 1 = 5 and 10 + 3 = 13.

**Worked example 2 (3 × 3 expansion).** |[[1, 2, 3], [0, 4, 5], [1, 0, 6]]| expand along row 1: 1(24 − 0) − 2(0 − 5) + 3(0 − 4) = 24 + 10 − 12 = 22.

**Worked example 3 (area).** Triangle (0,0), (4,0), (0,3): area = ½ |0·(0−3) + 4·(3−0) + 0| = ½ × 12 = 6 sq units.

**Common errors.** Forgetting the alternating sign pattern + − + / − + − / + − + in cofactors. Writing adj A without transposing the cofactor matrix. Using |kA| = k|A|. Using the expansion formula with non-matching row/cofactor (the "wrong cofactor" sum is 0, not |A|).

> **🧠 Mnemonic — sign pattern of cofactors**
> **Chessboard**
> + − +
> − + −
> + − +
> *Why it sticks:* it alternates like a chessboard with + in the top-left corner; sign = (−1)^(i+j).

> **🧠 Mnemonic — how many solutions of AX = B**
> **"Det non-zero, one hero"**
> |A| ≠ 0 — exactly one solution X = A⁻¹B
> |A| = 0 and (adj A)B ≠ 0 — no solution
> |A| = 0 and (adj A)B = 0 — infinitely many or none; examine further
> *Why it sticks:* a non-zero determinant gives a single, unique "hero" solution.

---
## Unit 3 — Calculus (continuity, differentiation, integration, applications)

### 3.1 Continuity

**Definition.** A function f is **continuous at x = c** if lim(x→c) f(x) exists and equals f(c); that is, LHL = RHL = f(c). f is continuous on an interval if it is continuous at every point of it.

**Key facts**
1. Sums, differences, products and quotients (denominator ≠ 0) of continuous functions are continuous; so are compositions.
2. Polynomials, sin x, cos x, eˣ are continuous everywhere; ln x on (0, ∞); |x| everywhere; [x] (greatest integer) is discontinuous at every integer.
3. **Differentiable ⇒ continuous**, but not conversely (|x| is continuous but not differentiable at 0).
4. Types of discontinuity: removable (limit exists but ≠ f(c) or f(c) undefined), jump (LHL ≠ RHL), infinite.
5. Standard limits: lim sin x/x = 1; lim (eˣ − 1)/x = 1; lim ln(1 + x)/x = 1 as x → 0.

**Worked example.** For what k is f continuous at x = 3, where f(x) = (x² − 9)/(x − 3) for x ≠ 3 and f(3) = k?
lim(x→3) (x − 3)(x + 3)/(x − 3) = 6. Continuity requires k = 6.

**Common errors.** Checking only f(c) and not both one-sided limits. Claiming |x| fails continuity at 0. Forgetting that 0/0 requires simplification (not "limit does not exist").

> **🧠 Mnemonic — three conditions for continuity at c**
> **LRV — Left, Right, Value**
> L — Left-hand limit exists
> R — Right-hand limit equals it
> V — Value f(c) equals both
> *Why it sticks:* three checks, LRV, and all must agree.

### 3.2 Differentiation

**Definition.** The **derivative** of f at x is f′(x) = lim(h→0) [f(x + h) − f(x)]/h, if the limit exists. Geometrically it is the slope of the tangent.

**Key facts / formulas**
1. d/dx(xⁿ) = nxⁿ⁻¹; d/dx(eˣ) = eˣ; d/dx(aˣ) = aˣ ln a; d/dx(ln x) = 1/x.
2. d/dx(sin x) = cos x; (cos x) = −sin x; (tan x) = sec²x; (cot x) = −cosec²x; (sec x) = sec x tan x; (cosec x) = −cosec x cot x.
3. Inverse trig: d/dx(sin⁻¹x) = 1/√(1 − x²); (cos⁻¹x) = −1/√(1 − x²); (tan⁻¹x) = 1/(1 + x²).
4. Product: (uv)′ = u′v + uv′. Quotient: (u/v)′ = (u′v − uv′)/v². **Chain rule:** dy/dx = (dy/du)(du/dx).
5. **Implicit differentiation:** differentiate both sides with respect to x, treating y as a function of x.
6. **Logarithmic differentiation** for y = f(x)^g(x): take ln, then differentiate.
7. **Parametric:** x = x(t), y = y(t) gives dy/dx = (dy/dt)/(dx/dt). Second derivative d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).
8. **Rolle's theorem:** f continuous on [a, b], differentiable on (a, b), f(a) = f(b) ⇒ some c with f′(c) = 0. **Mean value theorem:** same without f(a) = f(b) ⇒ f′(c) = [f(b) − f(a)]/(b − a).

**Worked example 1 (logarithmic).** y = xˣ. ln y = x ln x; (1/y)y′ = ln x + 1; y′ = xˣ(1 + ln x).

**Worked example 2 (implicit).** x² + y² = 25: 2x + 2y y′ = 0, so y′ = −x/y.

**Worked example 3 (parametric).** x = t², y = 2t: dy/dt = 2, dx/dt = 2t, so dy/dx = 1/t. Then d²y/dx² = d/dt(1/t) ÷ 2t = (−1/t²)/(2t) = −1/(2t³).

**Common errors.** Differentiating xˣ as x·xˣ⁻¹ (wrong power rule). Dropping y′ in implicit differentiation. Forgetting the inner derivative in the chain rule: d/dx sin(3x) = 3cos 3x, not cos 3x.

> **🧠 Mnemonic — derivatives of co-functions**
> **"Co means minus"**
> d(cos x) = −sin x
> d(cot x) = −cosec²x
> d(cosec x) = −cosec x cot x
> d(cos⁻¹x) = −1/√(1 − x²)
> *Why it sticks:* every derivative of a function beginning with "co" carries a negative sign.

> **🧠 Mnemonic — quotient rule**
> **"Low d-high minus high d-low, over low squared"**
> Low = denominator; high = numerator
> (v·u′ − u·v′) / v²
> *Why it sticks:* it can be chanted as a rhyme, and keeps the minus-order straight.

### 3.3 Integration

**Definition.** **Integration** is the reverse of differentiation: ∫f(x)dx = F(x) + C where F′(x) = f(x). The **definite integral** ∫ₐᵇ f(x)dx = F(b) − F(a) (Fundamental Theorem of Calculus).

**Key facts / standard integrals**
1. ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1); ∫(1/x)dx = ln|x| + C; ∫eˣ dx = eˣ + C; ∫aˣ dx = aˣ/ln a + C.
2. ∫sin x = −cos x; ∫cos x = sin x; ∫sec²x = tan x; ∫cosec²x = −cot x; ∫tan x = ln|sec x|; ∫cot x = ln|sin x|; ∫sec x = ln|sec x + tan x|.
3. ∫dx/(x² + a²) = (1/a)tan⁻¹(x/a); ∫dx/(x² − a²) = (1/2a)ln|(x − a)/(x + a)|; ∫dx/√(a² − x²) = sin⁻¹(x/a); ∫dx/√(x² + a²) = ln|x + √(x² + a²)|.
4. **Methods:** substitution; **by parts** ∫u v dx = u∫v dx − ∫(u′∫v dx)dx; **partial fractions**; completing the square.
5. Special: ∫eˣ[f(x) + f′(x)]dx = eˣf(x) + C.
6. **Definite integral properties:** ∫ₐᵇ f = ∫ₐᵇ f(a + b − x); ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a − x)dx; ∫₋ₐᵃ f = 2∫₀ᵃ f if f even, 0 if f odd; ∫₀²ᵃ f(x)dx = 2∫₀ᵃ f if f(2a − x) = f(x), 0 if f(2a − x) = −f(x).

**Worked example 1 (by parts).** ∫x eˣ dx: u = x, v = eˣ gives x eˣ − ∫eˣ dx = eˣ(x − 1) + C.

**Worked example 2 (partial fractions).** 1/((x − 1)(x + 2)) = (1/3)[1/(x − 1) − 1/(x + 2)]. So ∫ = (1/3) ln|(x − 1)/(x + 2)| + C.

**Worked example 3 (definite, property).** I = ∫₀^(π/2) sin x/(sin x + cos x) dx. Replacing x by π/2 − x gives I = ∫ cos x/(sin x + cos x) dx. Adding: 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4.

**Common errors.** Omitting +C in indefinite integrals. Choosing u badly in parts. Forgetting to change limits after substitution. Applying ∫xⁿ rule when n = −1. Treating ∫(f·g) = ∫f·∫g.

> **🧠 Mnemonic — choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* take as u whichever comes first in ILATE; the other factor is v.

> **🧠 Mnemonic — odd/even in definite integrals**
> **"Even doubles, odd vanishes"**
> f(−x) = f(x): ∫₋ₐᵃ f = 2∫₀ᵃ f
> f(−x) = −f(x): ∫₋ₐᵃ f = 0
> *Why it sticks:* an even graph has two mirror halves; an odd graph has areas cancelling.

### 3.4 Applications of calculus

**Definition.** Applications use derivatives to study rates, tangents, monotonicity and extrema, and use definite integrals to compute areas.

**Key facts / rules**
1. **Rate of change:** dy/dx is the rate of change of y with respect to x; with related rates use the chain rule.
2. **Increasing/decreasing:** f′(x) > 0 on an interval ⇒ increasing; f′(x) < 0 ⇒ decreasing.
3. **Tangent** at (x₁, y₁): y − y₁ = f′(x₁)(x − x₁); **normal** has slope −1/f′(x₁).
4. **First-derivative test:** f′ changes + to − at c ⇒ local maximum; − to + ⇒ local minimum.
5. **Second-derivative test:** f′(c) = 0, f″(c) < 0 ⇒ local max; f″(c) > 0 ⇒ local min; f″(c) = 0 ⇒ inconclusive.
6. **Absolute max/min** on [a, b]: compare f at critical points and endpoints.
7. **Area under a curve** y = f(x) from a to b: ∫ₐᵇ |y| dx. Area between two curves: ∫(upper − lower)dx. Area of a circle of radius a = 4∫₀ᵃ √(a² − x²)dx = πa².

**Worked example 1 (extrema).** f(x) = 2x³ − 15x² + 36x + 10. f′ = 6x² − 30x + 36 = 6(x − 2)(x − 3). Critical points x = 2, 3. f″ = 12x − 30: at 2, f″ = −6 < 0 (max), f(2) = 16 − 60 + 72 + 10 = 38; at 3, f″ = 6 > 0 (min), f(3) = 54 − 135 + 108 + 10 = 37.

**Worked example 2 (related rate).** A spherical balloon's radius grows at 2 cm/s. At r = 5 cm: dV/dt = 4πr² dr/dt = 4π(25)(2) = 200π cm³/s.

**Worked example 3 (area).** Area between y = x and y = x² : intersections x = 0, 1. Area = ∫₀¹(x − x²)dx = 1/2 − 1/3 = 1/6 sq unit.

**Common errors.** Declaring a maximum without testing f″ or sign change. Forgetting endpoints for absolute extrema. Taking area from a negative-valued region as negative. Mixing up upper and lower curves.

> **🧠 Mnemonic — second derivative test**
> **"Positive is a bowl (min), negative is a hill (max)"**
> f″(c) > 0: curve opens up, local minimum
> f″(c) < 0: curve opens down, local maximum
> *Why it sticks:* a smiley "U" holds a minimum; a frown "∩" crowns a maximum.

### 3.5 Differential equations (NCERT Part II, within Calculus)

> Note: the syllabus sub-topic line names continuity, differentiation, integration and applications of calculus; differential equations form the culminating NCERT Part II chapter on the same calculus base and are given here briefly.

**Definition.** A **differential equation** involves derivatives of an unknown function. **Order** = highest derivative present; **degree** = power of the highest derivative once made polynomial in derivatives.

**Key facts**
1. Variable separable: dy/dx = f(x)g(y) ⇒ ∫dy/g(y) = ∫f(x)dx.
2. Homogeneous: dy/dx = F(y/x); substitute y = vx.
3. Linear: dy/dx + Py = Q; integrating factor IF = e^(∫P dx); solution y·IF = ∫Q·IF dx + C.
4. A general solution has as many arbitrary constants as the order.

**Worked example.** dy/dx + 2y = e⁻ˣ. IF = e^(2x). y e^(2x) = ∫eˣ dx = eˣ + C, so y = e⁻ˣ + C e⁻²ˣ.

**Common errors.** Forgetting the constant of integration before substituting initial conditions. Wrong IF sign. Calling the order the power.

> **🧠 Mnemonic — solving linear first-order DE**
> **"P, IF, Q"**
> P — read off P (coefficient of y)
> I F — integrating factor e^(∫P dx)
> Q — integrate Q × IF to finish
> *Why it sticks:* three-letter checklist in the order you perform it.

---
## Unit 4 — Vectors and Three-Dimensional Geometry

### 4.1 Vector algebra

**Definition.** A **vector** has magnitude and direction. The **position vector** of P(x, y, z) is r = xi + yj + zk, with magnitude |r| = √(x² + y² + z²). A **unit vector** along a is â = a/|a|.

**Key facts**
1. Vector from A to B: AB = (position of B) − (position of A).
2. **Section formula:** point dividing AB internally in ratio m : n has position vector (m b + n a)/(m + n); midpoint (a + b)/2.
3. **Direction cosines** l, m, n of a vector: l = cos α etc., with l² + m² + n² = 1. Direction ratios a, b, c are proportional to l, m, n.
4. **Scalar (dot) product:** a·b = |a||b|cos θ = a₁b₁ + a₂b₂ + a₃b₃. a ⊥ b ⇔ a·b = 0. Projection of a on b = a·b/|b|.
5. **Vector (cross) product:** a × b = |a||b| sin θ n̂ = determinant of rows (i j k), (a₁ a₂ a₃), (b₁ b₂ b₃). a × b = −(b × a); a ∥ b ⇔ a × b = 0.
6. Area of parallelogram with adjacent sides a, b = |a × b|; area of triangle = ½|a × b|.
7. **Scalar triple product** [a b c] = a·(b × c) = volume of parallelepiped; vectors are coplanar iff [a b c] = 0.
8. i·i = 1, i·j = 0; i × j = k, j × k = i, k × i = j.

**Worked example.** a = i + 2j + 3k, b = 3i − j + 2k.
a·b = 3 − 2 + 6 = 7. |a| = |b| = √14, so cos θ = 7/14 = 1/2 and θ = 60°.
a × b = (2·2 − 3·(−1))i − (1·2 − 3·3)j + (1·(−1) − 2·3)k = 7i + 7j − 7k.
|a × b| = 7√3 = 14 sin 60°, consistent. Area of the parallelogram = 7√3 sq units.

**Common errors.** Treating a × b as commutative. Using sin in the dot product or cos in the cross product. Forgetting the middle negative sign in the cross-product determinant. Dividing by a vector.

> **🧠 Mnemonic — dot vs cross**
> **"Dot = cos = scalar; Cross = sin = vector"**
> a·b — gives a number, uses cos θ, zero when perpendicular
> a × b — gives a vector, uses sin θ, zero when parallel
> *Why it sticks:* "d-o-t" and "cos" both involve round shapes (o); cross is the vector that stands perpendicular.

> **🧠 Mnemonic — cyclic cross products**
> **ijk-ijk**
> i × j = k
> j × k = i
> k × i = j (reverse order gives minus)
> *Why it sticks:* write i, j, k in a circle; clockwise product is the third letter and positive.

### 4.2 Lines and planes

**Definition.** A **line** in space is fixed by a point a and a direction b. A **plane** is fixed by a point and a normal vector (or by three non-collinear points).

**Key facts / formulas**
1. Line through a with direction b: **vector form** r = a + λb; **Cartesian form** (x − x₁)/l = (y − y₁)/m = (z − z₁)/n, where (l, m, n) are direction ratios. Line through two points a, b: r = a + λ(b − a).
2. Angle between lines with direction ratios (a₁,b₁,c₁), (a₂,b₂,c₂): cos θ = |a₁a₂ + b₁b₂ + c₁c₂| / (√(a₁² + b₁² + c₁²) √(a₂² + b₂² + c₂²)). Perpendicular if the dot product is 0; parallel if ratios are proportional.
3. **Shortest distance** between skew lines r = a₁ + λb₁ and r = a₂ + μb₂: d = |(b₁ × b₂)·(a₂ − a₁)| / |b₁ × b₂|. For parallel lines: d = |b × (a₂ − a₁)| / |b|. Lines intersect (coplanar) if d = 0.
4. **Plane:** Cartesian form ax + by + cz + d = 0 with normal (a, b, c). Vector form r·n = d. Plane through three points: determinant condition. Intercept form x/p + y/q + z/r = 1.
5. Distance of point (x₁, y₁, z₁) from plane ax + by + cz + d = 0: |ax₁ + by₁ + cz₁ + d| / √(a² + b² + c²).
6. Angle between planes = angle between their normals. Angle between a line and a plane: sin θ = |b·n| / (|b||n|).

**Worked example 1 (distance to plane).** Distance of (1, 2, 3) from 2x − y + 2z = 5, i.e. 2x − y + 2z − 5 = 0: |2 − 2 + 6 − 5| / √(4 + 1 + 4) = 1/3.

**Worked example 2 (skew lines).** l₁: r = (1, 1, 0) + λ(2, −1, 1); l₂: r = (2, 1, −1) + μ(3, −5, 2).
b₁ × b₂ = ((−1)(2) − (1)(−5), −[(2)(2) − (1)(3)], (2)(−5) − (−1)(3)) = (3, −1, −7); |b₁ × b₂| = √59. a₂ − a₁ = (1, 0, −1); dot = 3 + 0 + 7 = 10. d = 10/√59.

**Worked example 3 (plane).** Plane through (1,0,0), (0,1,0), (0,0,1) in intercept form: x + y + z = 1.

**Common errors.** Using direction ratios with the wrong sign in Cartesian form ((x − x₁), not (x + x₁)). Forgetting the modulus in distance formulas. Confusing the plane's normal with the line's direction. Using cos instead of sin for line–plane angle.

> **🧠 Mnemonic — angle between line/plane objects**
> **"Normal to normal, line to line, sine for line-plane"**
> Plane-plane: angle between normals (cos)
> Line-line: angle between directions (cos)
> Line-plane: sin θ = |b·n|/(|b||n|)
> *Why it sticks:* the plane's normal sits 90° off the plane itself, so line–plane flips cos to sin.

---

## Unit 5 — Linear Programming

### 5.1 Optimisation problems

**Definition.** A **linear programming problem (LPP)** asks to maximise or minimise a linear **objective function** Z = ax + by subject to linear inequality **constraints** and the **non-negativity** conditions x ≥ 0, y ≥ 0.

**Key facts**
1. **Feasible region:** the set of points satisfying all constraints. **Feasible solution:** any point in it. **Optimal solution:** a feasible point giving the best Z.
2. **Corner point theorem:** if the feasible region is bounded, Z has both a maximum and a minimum, and each occurs at a corner point (vertex). If the region is unbounded, a maximum/minimum exists only if the open half-plane ax + by > M (or < m) has no point common with the feasible region.
3. If two corner points give the same optimal value, every point on the segment joining them is optimal (multiple optima).
4. If there is no feasible region, the problem is infeasible.

**Rules (graphical method)**
1. Convert each inequality to a line and shade the correct side (test with the origin).
2. Mark the feasible region; find corner points by solving boundary lines pairwise.
3. Evaluate Z at each corner; choose the max or min.

**Worked example.** Maximise Z = 3x + 2y subject to x + y ≤ 4, x + 3y ≤ 6, x, y ≥ 0.
Corner points: O(0,0); A(4,0); B from x + y = 4 and x + 3y = 6: subtract to get 2y = 2, y = 1, x = 3, B(3,1); C(0,2).
Z(O) = 0; Z(A) = 12; Z(B) = 9 + 2 = 11; Z(C) = 4. Maximum Z = 12 at (4, 0).

**Common errors.** Shading the wrong half-plane; forgetting x, y ≥ 0; evaluating Z at non-corner points; skipping the check for unbounded regions; solving the pair of lines wrongly.

> **🧠 Mnemonic — graphical method steps**
> **"FCEP — Find, Corner, Evaluate, Pick"**
> F — Feasible region: draw and shade
> C — Corner points: solve pairs of lines
> E — Evaluate Z at each corner
> P — Pick the maximum or minimum
> *Why it sticks:* four verbs in the exact order of your working.

---

## Unit 6 — Probability (conditional probability, Bayes' theorem)

### 6.1 Conditional probability

**Definition.** The **conditional probability** of event A given that event B has occurred is P(A | B) = P(A ∩ B) / P(B), provided P(B) ≠ 0.

**Key facts**
1. **Multiplication rule:** P(A ∩ B) = P(A) P(B | A) = P(B) P(A | B).
2. 0 ≤ P(A | B) ≤ 1; P(A′ | B) = 1 − P(A | B); P(S | B) = 1.
3. **Independent events:** P(A ∩ B) = P(A)P(B), equivalently P(A | B) = P(A). Independent is not the same as mutually exclusive (exclusive events with non-zero probability are dependent).
4. If A, B are independent, so are A and B′, A′ and B, A′ and B′.
5. **Theorem of total probability:** if E₁, …, Eₙ partition the sample space with P(Eᵢ) > 0, then P(A) = Σ P(Eᵢ)P(A | Eᵢ).

**Worked example 1.** One fair die: A = {6}, B = even number. P(A | B) = (1/6)/(3/6) = 1/3.

**Worked example 2.** Two cards are drawn without replacement from 52. P(both aces) = (4/52)(3/51) = 1/221.

**Common errors.** Dividing by P(A) instead of P(B). Treating dependent draws (without replacement) as independent. Equating "independent" with "mutually exclusive". Using P(A | B) = P(B | A).

> **🧠 Mnemonic — conditional probability**
> **"Given goes below"**
> P(A | B) = P(A ∩ B) / P(B)
> The event after the bar (the given) goes in the denominator.
> *Why it sticks:* the "given" is your new, smaller universe, so you divide by it.

### 6.2 Bayes' theorem

**Definition.** If E₁, …, Eₙ are mutually exclusive, exhaustive events with P(Eᵢ) > 0, then for any event A with P(A) > 0:
**P(Eᵢ | A) = P(Eᵢ)P(A | Eᵢ) / Σⱼ P(Eⱼ)P(A | Eⱼ).**

**Key facts**
1. P(Eᵢ) are **priors** (before A is known); P(Eᵢ | A) are **posteriors** (after A is observed).
2. The denominator is the total probability P(A).
3. The posteriors across all i add to 1.

**Worked example.** Bag I has 2 red, 3 black balls; Bag II has 4 red, 1 black. A bag is chosen at random and a ball drawn is red. Find P(Bag II | red).
P(I) = P(II) = 1/2; P(R | I) = 2/5; P(R | II) = 4/5.
P(II | R) = (1/2 · 4/5) / (1/2 · 2/5 + 1/2 · 4/5) = (2/5) / (3/5) = 2/3.
(Check: P(I | R) = 1/3; the two posteriors sum to 1.)

**Common errors.** Forgetting the denominator sum over all causes. Confusing P(A | Eᵢ) with P(Eᵢ | A). Using non-exhaustive events. Giving prior instead of posterior.

> **🧠 Mnemonic — Bayes' theorem steps**
> **PLT — Prior, Likelihood, Total**
> P — Prior P(Eᵢ)
> L — Likelihood P(A | Eᵢ)
> T — Total P(A) in the denominator
> *Why it sticks:* numerator = Prior × Likelihood; divide by Total.

---
## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | properties of a relation | RST | R — Reflexive: (a, a) present for all a; S — Symmetric: (a, b) gives (b, a); T — Transitive: (a, b), (b, c) give (a, c) |
| 2 | conditions for an inverse | BIO — Bijective = Injective + On to | B — Bijective needed for inverse; I — Injective: one-one; O — Onto: range = codomain |
| 3 | principal value ranges of inverse trig | "Sine and Tan live around zero; Cos and Cot start at zero" | sin⁻¹ and cosec⁻¹ : [−π/2, π/2]; tan⁻¹ : (−π/2, π/2); cos⁻¹ and sec⁻¹ : [0, π]; cot⁻¹ : (0, π) |
| 4 | order of matrix product | "Inner match, outer result" | A is m × n and B is n × p; Inner numbers (n and n) must match; Outer numbers give the result: m × p |
| 5 | transpose and inverse of a product | "Socks and shoes" | (AB)ᵀ = BᵀAᵀ; (AB)⁻¹ = B⁻¹A⁻¹ |
| 6 | sign pattern of cofactors | Chessboard | + − +; − + −; + − + |
| 7 | how many solutions of AX = B | "Det non-zero, one hero" | /A/ ≠ 0 — exactly one solution X = A⁻¹B; /A/ = 0 and (adj A)B ≠ 0 — no solution; /A/ = 0 and (adj A)B = 0 — infinitely many or none; examine further |
| 8 | three conditions for continuity at c | LRV — Left, Right, Value | L — Left-hand limit exists; R — Right-hand limit equals it; V — Value f(c) equals both |
| 9 | derivatives of co-functions | "Co means minus" | d(cos x) = −sin x; d(cot x) = −cosec²x; d(cosec x) = −cosec x cot x; d(cos⁻¹x) = −1/√(1 − x²) |
| 10 | quotient rule | "Low d-high minus high d-low, over low squared" | Low = denominator; high = numerator; (v·u′ − u·v′) / v² |
| 11 | choosing u in integration by parts | ILATE | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 12 | odd/even in definite integrals | "Even doubles, odd vanishes" | f(−x) = f(x): ∫₋ₐᵃ f = 2∫₀ᵃ f; f(−x) = −f(x): ∫₋ₐᵃ f = 0 |
| 13 | second derivative test | "Positive is a bowl (min), negative is a hill (max)" | f″(c) > 0: curve opens up, local minimum; f″(c) < 0: curve opens down, local maximum |
| 14 | solving linear first-order DE | "P, IF, Q" | P — read off P (coefficient of y); I F — integrating factor e^(∫P dx); Q — integrate Q × IF to finish |
| 15 | dot vs cross | "Dot = cos = scalar; Cross = sin = vector" | a·b — gives a number, uses cos θ, zero when perpendicular; a × b — gives a vector, uses sin θ, zero when parallel |
| 16 | cyclic cross products | ijk-ijk | i × j = k; j × k = i; k × i = j (reverse order gives minus) |
| 17 | angle between line/plane objects | "Normal to normal, line to line, sine for line-plane" | Plane-plane: angle between normals (cos); Line-line: angle between directions (cos); Line-plane: sin θ = /b·n//(/b//n/) |
| 18 | graphical method steps | "FCEP — Find, Corner, Evaluate, Pick" | F — Feasible region: draw and shade; C — Corner points: solve pairs of lines; E — Evaluate Z at each corner; P — Pick the maximum or minimum |
| 19 | conditional probability | "Given goes below" | P(A / B) = P(A ∩ B) / P(B); The event after the bar (the given) goes in the denominator. |
| 20 | Bayes' theorem steps | PLT — Prior, Likelihood, Total | P — Prior P(Eᵢ); L — Likelihood P(A / Eᵢ); T — Total P(A) in the denominator |

---

## Sources
- `01-School/Class-12/State/UP-Uttar-Pradesh/UP_Class-12_Science-PCM.md` §3.3 (Mathematics, code 131).
- NCERT Mathematics Part I and Part II, Class XII (rationalised edition).
- Style guide: `NOTES_STYLE_GUIDE.md`.
