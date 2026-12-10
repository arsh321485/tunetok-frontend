---
notes_for: school|WB|Class-12|Science-PCM
board: WBCHSE
level: Class 12 (Higher Secondary, Semesters III-IV)
stream: Science-PCM
subject: Mathematics
textbook: Higher Secondary School Mathematics (R. S. Agarwal); NCERT Mathematics Part I & II Class XII
session: 2026-27
mnemonic_count: 13
last_written: 2026-10-21
---

# WBCHSE Class 12 (PCM) — Mathematics: Complete Study Notes
*Based on the syllabus in `../WB_Class-12_Science-PCM.md` · Textbook: Higher Secondary School Mathematics (R. S. Agarwal); NCERT Mathematics Part I & II Class XII*

## How to use these notes
Each unit of the syllabus table is a `##` section and each indicative sub-topic is its own `###`, in syllabus order. Every sub-topic gives definition, key facts, formulas, a worked example and common errors; mnemonics are marked 🧠 and collected in the master list at the end.

> ⚠️ Unverified — the sub-topic lists in the parent syllabus are indicative (not transcribed from the Council's PDFs), so the notes follow standard Class 12 content for each named unit; check against the WBCHSE PDF for exclusions.

---

## Unit 1 — Relations and Functions *(syllabus Unit I, Semester III, 7 marks)*

### 1.1 Relations and Functions

**Definition.** A **relation** R from A to B is a subset of A × B. A **function** f: A → B assigns each element of A exactly one element of B. Domain A, codomain B, range = set of images.

**Key facts**
1. Types of relation on A: **reflexive** (a,a) ∈ R ∀a; **symmetric** (a,b) ∈ R ⇒ (b,a) ∈ R; **transitive** (a,b),(b,c) ∈ R ⇒ (a,c) ∈ R. **Equivalence relation** = all three; it partitions A into equivalence classes. Universal and empty relations also covered.
2. Functions: **one-one (injective)**, **onto (surjective)**, **bijective** (both). If |A| = n: number of functions from A to B (|B| = m) is mⁿ; one-one functions m!/(m−n)!; bijections n! if |A| = |B|.
3. **Composition** (g∘f)(x) = g(f(x)); associative, not commutative. **Invertible** iff bijective; (g∘f)⁻¹ = f⁻¹∘g⁻¹.
4. **Binary operation** * on A: A × A → A; commutative, associative, identity e (a*e = a), inverse.

**Worked example.** Show R = {(a,b): a − b is divisible by 3} on Z is an equivalence relation. Reflexive: a − a = 0 divisible by 3. Symmetric: if 3 | (a−b) then 3 | (b−a). Transitive: 3 | (a−b), 3 | (b−c) ⇒ 3 | (a−c). Hence **equivalence relation**; classes are residues mod 3.

**Common errors.** Declaring f(x) = x² on R one-one (f(2) = f(−2)); forgetting to check both one-one and onto; taking codomain = range automatically.

> **🧠 Mnemonic — equivalence relation**
> **"RST"**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* three letters in alphabetical-adjacent order "R-S-T"; all three needed.

### 1.2 Inverse Trigonometric Functions

**Definition.** Inverse of a trigonometric function on a restricted domain where it is bijective.

**Principal value branches**

| Function | Domain | Range (principal value) |
|---|---|---|
| sin⁻¹x | [−1, 1] | [−π/2, π/2] |
| cos⁻¹x | [−1, 1] | [0, π] |
| tan⁻¹x | R | (−π/2, π/2) |
| cot⁻¹x | R | (0, π) |
| sec⁻¹x | R − (−1,1) | [0, π] − {π/2} |
| cosec⁻¹x | R − (−1,1) | [−π/2, π/2] − {0} |

**Formulas**
- sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x; tan⁻¹(−x) = −tan⁻¹x.
- sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2.
- tan⁻¹x + tan⁻¹y = tan⁻¹((x + y)/(1 − xy)) if xy < 1 (add π if xy > 1, x,y > 0).
- 2tan⁻¹x = sin⁻¹(2x/(1+x²)) = cos⁻¹((1−x²)/(1+x²)) = tan⁻¹(2x/(1−x²)).

**Worked example.** Find sin⁻¹(sin 5π/6). 5π/6 is outside [−π/2, π/2]; sin(5π/6) = sin(π/6) → **π/6**.

**Common errors.** Writing sin⁻¹(sin x) = x for all x; confusing sin⁻¹x with 1/sin x.

> **🧠 Mnemonic — principal ranges**
> **"Sin and Cosec live Below and Above zero (−π/2 to π/2); Cos, Sec, Cot start at 0"**
> sin⁻¹, tan⁻¹, cosec⁻¹ — range centred on 0 (−π/2 to π/2)
> cos⁻¹, cot⁻¹, sec⁻¹ — range starts at 0 (0 to π)
> *Why it sticks:* the "Co-" functions share the [0, π] branch.

---

## Unit 2 — Algebra *(syllabus Unit II, Semester III, 10 marks)*

### 2.1 Matrices

**Definition.** A **matrix** is a rectangular array of numbers with m rows and n columns (order m × n).

**Key facts**
1. Types: row, column, square, diagonal, scalar, identity, zero, upper/lower triangular.
2. Operations: addition (same order); scalar multiplication; product AB defined when columns of A = rows of B; (AB)ᵢⱼ = Σ aᵢₖbₖⱼ. Not commutative: AB ≠ BA generally; AB = O does not imply A = O or B = O.
3. **Transpose**: (Aᵀ)ᵀ = A, (A + B)ᵀ = Aᵀ + Bᵀ, (AB)ᵀ = BᵀAᵀ. **Symmetric** Aᵀ = A; **skew-symmetric** Aᵀ = −A (diagonal zero). Every square matrix = symmetric part ½(A+Aᵀ) + skew part ½(A−Aᵀ).
4. **Elementary operations**: row/column swaps, scaling, adding multiples; used to find inverse. **Inverse** A⁻¹ exists iff A is non-singular (|A| ≠ 0), unique; (AB)⁻¹ = B⁻¹A⁻¹.

**Worked example.** A = [[1,2],[3,4]], B = [[0,1],[1,0]]. AB = [[1·0+2·1, 1·1+2·0],[3·0+4·1, 3·1+4·0]] = **[[2,1],[4,3]]**; BA = [[3,4],[1,2]] ≠ AB.

**Common errors.** Multiplying elementwise; (AB)ᵀ = AᵀBᵀ (wrong order).

> **🧠 Mnemonic — reversal law**
> **"Socks and Shoes"**
> (AB)⁻¹ = B⁻¹A⁻¹ and (AB)ᵀ = BᵀAᵀ
> *Why it sticks:* you put socks then shoes; undo shoes first, then socks.

### 2.2 Determinants

**Definition.** A **determinant** is a scalar |A| associated with a square matrix.

**Key facts**
1. 2×2: |A| = ad − bc. 3×3 by expansion along a row: a₁₁M₁₁ − a₁₂M₁₂ + a₁₃M₁₃ (minors M, cofactors Cᵢⱼ = (−1)^{i+j}Mᵢⱼ).
2. Properties: |Aᵀ| = |A|; swapping two rows changes sign; two identical rows ⇒ 0; scaling a row by k scales |A| by k; |kA| = kⁿ|A|; |AB| = |A||B|; adding a multiple of a row to another does not change |A|.
3. **Area of triangle** with vertices (x₁,y₁),(x₂,y₂),(x₃,y₃) = ½|det|; collinear iff det = 0.
4. **Adjoint** adj A = transpose of cofactor matrix; A·adj A = |A|I; **A⁻¹ = adj A/|A|**; |adj A| = |A|ⁿ⁻¹.
5. **Cramer / matrix method** for AX = B: X = A⁻¹B; unique solution if |A| ≠ 0; if |A| = 0 and (adj A)B = 0 infinitely many (or none if ≠ 0).

**Worked example.** Solve x + y = 3, 2x − y = 0. |A| = (1)(−1) − (1)(2) = −3. x = |3 1; 0 −1|/(−3) = (−3)/(−3) = **1**, y = |1 3; 2 0|/(−3) = (−6)/(−3) = **2**.

**Common errors.** Forgetting alternating cofactor signs; |kA| = k|A|.

> **🧠 Mnemonic — cofactor sign pattern**
> **"+ − + / − + − / + − +"**
> Checkerboard of signs with + at top-left
> *Why it sticks:* the pattern is a chessboard.

---

## Unit 3 — Calculus I *(syllabus Unit III, Semester III, 15 marks)*

### 3.1 Continuity and Differentiability

**Definition.** f is **continuous** at a if lim_{x→a⁻} f(x) = lim_{x→a⁺} f(x) = f(a). f is **differentiable** at a if f′(a) = lim_{h→0} [f(a+h) − f(a)]/h exists.

**Key facts**
1. Differentiable ⇒ continuous; converse false (|x| at 0).
2. Standard derivatives: (xⁿ)′ = nxⁿ⁻¹; (eˣ)′ = eˣ; (aˣ)′ = aˣ ln a; (ln x)′ = 1/x; (sin x)′ = cos x; (cos x)′ = −sin x; (tan x)′ = sec²x; (sec x)′ = sec x tan x; (sin⁻¹x)′ = 1/√(1−x²); (cos⁻¹x)′ = −1/√(1−x²); (tan⁻¹x)′ = 1/(1+x²).
3. Rules: sum, product (uv)′ = u′v + uv′, quotient (u/v)′ = (u′v − uv′)/v², **chain rule** dy/dx = (dy/du)(du/dx).
4. **Implicit** differentiation; **logarithmic differentiation** for y = f(x)^{g(x)}; **parametric** dy/dx = (dy/dt)/(dx/dt); **second order** derivative d²y/dx².
5. **Rolle's theorem**: f continuous on [a,b], differentiable on (a,b), f(a) = f(b) ⇒ ∃c with f′(c) = 0. **Mean value theorem**: ∃c with f′(c) = (f(b) − f(a))/(b − a).

**Worked example.** Differentiate y = xˣ. ln y = x ln x; (1/y) y′ = ln x + 1; **y′ = xˣ(1 + ln x)**.

**Common errors.** Forgetting the chain-rule factor; checking continuity but not both one-sided limits; applying MVT without verifying continuity/differentiability.

> **🧠 Mnemonic — product and quotient**
> **"Low d-High minus High d-Low, over Low squared"**
> d(u/v) = (v·du − u·dv)/v²
> *Why it sticks:* a classic rhyme, "ho d-lo minus lo d-ho".

### 3.2 Applications of Derivatives

**Key facts**
1. **Rate of change**: dy/dx as rate; related rates via chain rule (e.g. sphere dV/dt = 4πr² dr/dt).
2. **Increasing/decreasing**: f′(x) > 0 increasing; f′(x) < 0 decreasing.
3. **Tangent** at (x₁,y₁): y − y₁ = f′(x₁)(x − x₁); **normal**: slope −1/f′(x₁).
4. **Approximation**: Δy ≈ (dy/dx)Δx.
5. **Maxima and minima**: critical points f′(x) = 0. First derivative test: sign change + to − (max), − to + (min). Second derivative test: f″ < 0 max, f″ > 0 min. Absolute max/min on [a,b] compare ends and critical points.

**Worked example.** A rectangle of fixed perimeter 20 maximises area when it is a square. A = x(10 − x); A′ = 10 − 2x = 0 ⇒ x = 5; A″ = −2 < 0 ⇒ maximum, A = **25**.

**Common errors.** Not verifying the nature of a critical point; forgetting end points.

> **🧠 Mnemonic — second-derivative test**
> **"Positive is a Smile (Minimum), Negative is a Frown (Maximum)"**
> f″ > 0 — minimum (U shape)
> f″ < 0 — maximum (∩ shape)
> *Why it sticks:* smile and frown faces.

---

## Unit 4 — Probability *(syllabus Unit IV, Semester III, 8 marks)*

### 4.1 Conditional probability

**Definition.** P(A|B) = P(A ∩ B)/P(B), P(B) ≠ 0 — the probability of A given B has occurred.

**Key facts.** Multiplication rule: P(A ∩ B) = P(A)P(B|A). **Independent** events: P(A ∩ B) = P(A)P(B). Properties: 0 ≤ P(A|B) ≤ 1; P(A′|B) = 1 − P(A|B). **Total probability**: P(A) = Σ P(Eᵢ)P(A|Eᵢ) for a partition {Eᵢ}.

**Worked example.** A die thrown; B = number > 3 (P = 1/2); A = even. P(A ∩ B) = 2/6. P(A|B) = (2/6)/(1/2) = **2/3**.

**Common errors.** Confusing mutually exclusive (cannot occur together) with independent.

### 4.2 Bayes' theorem

**Formula.** P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/Σⱼ P(Eⱼ)P(A|Eⱼ).

**Worked example.** Bag I has 3 red 4 black; Bag II has 5 red 6 black. One bag chosen at random and a red ball drawn. P(Bag I|R) = (1/2·3/7)/(1/2·3/7 + 1/2·5/11) = (3/7)/(3/7 + 5/11) = (33/77)/(33/77+35/77) = **33/68**.

**Common errors.** Forgetting the prior P(Eᵢ); not using the total in the denominator.

> **🧠 Mnemonic — Bayes steps**
> **"Prior × Likelihood ÷ Total"**
> Prior — P(Eᵢ)
> Likelihood — P(A|Eᵢ)
> Total — Σ P(Eⱼ)P(A|Eⱼ)
> *Why it sticks:* three ingredients always in this order.

### 4.3 Random variable and its probability distribution

**Definition.** A **random variable** X is a real function on the sample space. Its **probability distribution** lists xᵢ with pᵢ = P(X = xᵢ), pᵢ ≥ 0, Σpᵢ = 1.

**Formulas.** Mean E(X) = Σxᵢpᵢ; Variance Var(X) = Σxᵢ²pᵢ − [E(X)]²; standard deviation = √Var.

**Worked example.** Two coins, X = number of heads: P(0) = 1/4, P(1) = 1/2, P(2) = 1/4. E(X) = 0 + 1/2 + 2/4 = **1**; E(X²) = 1/2 + 1 = 3/2; Var = 3/2 − 1 = **1/2**.

**Common errors.** Using E(X²) = [E(X)]².

### 4.4 Repeated independent (Bernoulli) trials

**Definition.** A **Bernoulli trial** has exactly two outcomes (success p, failure q = 1 − p); trials are finite, independent and p is constant.

**Worked example.** Probability of exactly 2 sixes in 3 throws of a die: C(3,2)(1/6)²(5/6) = **15/216**.

### 4.5 Binomial distribution

**Formulas.** X ~ B(n, p): P(X = r) = ⁿC_r p^r q^{n−r}, r = 0,…,n. Mean = np; Variance = npq; SD = √(npq).

**Worked example.** n = 10, p = 0.2: mean = **2**, variance = 1.6.

**Common errors.** Using binomial when trials are not independent (sampling without replacement).

> **🧠 Mnemonic — binomial recipe**
> **"Choose, Pee-power, Queue-power"**
> ⁿC_r — choose which trials succeed
> p^r — successes
> q^{n−r} — failures
> *Why it sticks:* pronounce it as a chant.

---

## Unit 5 — Vectors and Three-Dimensional Geometry *(syllabus Unit V, Semester IV, 15 marks)*

### 5.1 Vectors

**Definition.** A **vector** has magnitude and direction. Position vector of (x,y,z) = x î + y ĵ + z k̂; magnitude |a| = √(x²+y²+z²).

**Key facts**
1. Direction cosines l, m, n with l² + m² + n² = 1; direction ratios proportional.
2. Operations: addition (triangle law), scalar multiplication, unit vector â = a/|a|. Section formula (internal): (m b + n a)/(m + n); midpoint (a + b)/2.
3. **Scalar (dot) product**: a·b = |a||b|cos θ = a₁b₁ + a₂b₂ + a₃b₃; perpendicular iff a·b = 0; projection of a on b = a·b/|b|.
4. **Vector (cross) product**: a × b = |a||b| sin θ n̂ = det[î ĵ k̂; a₁ a₂ a₃; b₁ b₂ b₃]; a × b = −b × a; parallel iff a × b = 0; area of parallelogram = |a × b|; area of triangle = ½|a × b|.
5. **Scalar triple product** [a b c] = a·(b × c) = det of components; coplanar iff zero; volume of parallelepiped = |[a b c]|.

**Worked example.** a = 2î + 3ĵ + k̂, b = î − ĵ + 2k̂. a·b = 2 − 3 + 2 = **1**. a × b = î(6+1) − ĵ(4−1) + k̂(−2−3) = **7î − 3ĵ − 5k̂**.

**Common errors.** Treating a × b as commutative; confusing dot (scalar) with cross (vector) results; sign errors in the middle term of the determinant.

> **🧠 Mnemonic — cyclic i, j, k products**
> **"î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ"**
> Forward cyclic order gives +, backward gives −
> *Why it sticks:* going round the clock i→j→k is positive.

### 5.2 Three-dimensional geometry

**Key facts**
1. **Line**: vector form r = a + λb; Cartesian (x−x₁)/a = (y−y₁)/b = (z−z₁)/c; through two points: direction (x₂−x₁, …).
2. **Angle between lines**: cos θ = |a₁a₂ + b₁b₂ + c₁c₂|/(√(a₁²+b₁²+c₁²)√(a₂²+b₂²+c₂²)). Perpendicular: a₁a₂ + b₁b₂ + c₁c₂ = 0; parallel: ratios equal.
3. **Shortest distance** between skew lines r = a₁ + λb₁, r = a₂ + μb₂: d = |(b₁ × b₂)·(a₂ − a₁)|/|b₁ × b₂|; parallel lines: d = |b × (a₂ − a₁)|/|b|.
4. **Plane**: Ax + By + Cz + D = 0 (normal (A,B,C)); r·n̂ = d; through a point: A(x−x₁)+B(y−y₁)+C(z−z₁)=0; intercept form x/a + y/b + z/c = 1; through three points via determinant.
5. **Angle between planes**: cos θ = |n₁·n₂|/(|n₁||n₂|); between line and plane: sin θ = |b·n|/(|b||n|).
6. **Distance of point from plane**: |Ax₁+By₁+Cz₁+D|/√(A²+B²+C²).
7. Coplanarity of two lines; plane through the intersection of two planes: P₁ + λP₂ = 0.

**Worked example.** Distance of (1, 2, 3) from 2x − y + 2z = 3: |2 − 2 + 6 − 3|/√(4+1+4) = 3/3 = **1**.

**Common errors.** Using direction ratios as direction cosines without normalising; forgetting the modulus sign in angle formulas.

> **🧠 Mnemonic — sine vs cosine**
> **"Planes Cos, Line-Plane Sine"**
> Line–line and plane–plane: cos θ
> Line–plane: sin θ (using the normal)
> *Why it sticks:* the normal is 90° from the plane, so cos turns into sin.

---

## Unit 6 — Calculus II *(syllabus Unit VI, Semester IV, 20 marks)*

### 6.1 Integrals

**Definition.** Integration is the inverse of differentiation: ∫f(x)dx = F(x) + C where F′(x) = f(x). The **definite integral** is a limit of sums: ∫ₐᵇ f(x)dx = F(b) − F(a) (Fundamental Theorem).

**Standard results.** ∫xⁿdx = xⁿ⁺¹/(n+1) (n ≠ −1); ∫1/x dx = ln|x|; ∫eˣ = eˣ; ∫aˣ = aˣ/ln a; ∫sin x = −cos x; ∫cos x = sin x; ∫sec²x = tan x; ∫sec x tan x = sec x; ∫1/√(a²−x²) = sin⁻¹(x/a); ∫1/(a²+x²) = (1/a) tan⁻¹(x/a); ∫1/(x²−a²) = (1/2a) ln|(x−a)/(x+a)|; ∫√(a²−x²) = (x/2)√(a²−x²) + (a²/2) sin⁻¹(x/a).

**Methods**
1. **Substitution** (e.g. ∫f′(x)/f(x) dx = ln|f(x)|).
2. **By parts**: ∫u v dx = u∫v dx − ∫(u′ ∫v dx)dx; choose u by ILATE; ∫eˣ[f(x) + f′(x)]dx = eˣf(x) + C.
3. **Partial fractions** for rational functions.
4. **Definite integral properties**: ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx; ∫₀ᵃ f(x) = ∫₀ᵃ f(a−x); ∫₋ₐᵃ f = 2∫₀ᵃ f if even, 0 if odd; ∫₀²ᵃ f(x) = 2∫₀ᵃ f(x) if f(2a−x) = f(x), 0 if f(2a−x) = −f(x).

**Worked example.** ∫x eˣ dx: u = x (algebraic), v = eˣ → x eˣ − ∫eˣ dx = **eˣ(x − 1) + C**. ∫₀^{π/2} sin²x dx = ½∫(1 − cos 2x) = ½[x − sin 2x/2]₀^{π/2} = **π/4**.

**Common errors.** Forgetting +C; dropping the limits on substitution; wrong choice of u in by parts.

> **🧠 Mnemonic — ILATE order for by parts**
> **"I Love Apples, Tomatoes, Eggs" — ILATE**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* choose u as the earliest on the list.

### 6.2 Applications of the Integrals

**Key facts.** Area under y = f(x) from a to b: A = ∫ₐᵇ y dx (above x-axis); area between curves ∫ₐᵇ (f − g)dx where f ≥ g; area of the region bounded by a curve and the y-axis ∫ x dy. Area of circle, ellipse x²/a² + y²/b² = 1 (πab), area between parabola and line.

**Worked example.** Area enclosed by y = x² and y = x: intersections x = 0, 1; area = ∫₀¹ (x − x²)dx = ½ − ⅓ = **1/6**.

**Common errors.** Not splitting the integral where the curve crosses the axis (area counted as negative); wrong upper/lower function.

### 6.3 Differential Equations

**Definition.** A **differential equation** involves derivatives; **order** is the highest derivative; **degree** the power of the highest derivative after removing radicals/fractions. General solution contains arbitrary constants equal to the order; particular solution fixed by initial conditions.

**Methods**
1. **Variables separable**: dy/dx = f(x)g(y) → ∫dy/g(y) = ∫f(x)dx.
2. **Homogeneous**: dy/dx = F(y/x); put y = vx.
3. **Linear first order**: dy/dx + Py = Q; integrating factor IF = e^{∫P dx}; solution y·IF = ∫Q·IF dx + C. For dx/dy + Px = Q use IF = e^{∫P dy}.
4. Formation of a differential equation from a family of curves by eliminating constants.

**Worked example.** dy/dx + y = eˣ: IF = eˣ; y eˣ = ∫e²ˣ dx = e²ˣ/2 + C ⇒ **y = eˣ/2 + Ce⁻ˣ**.

**Common errors.** Counting arbitrary constants incorrectly; forgetting the IF on the right side; omitting the constant.

> **🧠 Mnemonic — which DE method**
> **"Separate, Substitute, Integrating-factor"**
> Variables separable — separate x and y
> Homogeneous — substitute y = vx
> Linear — multiply by integrating factor
> *Why it sticks:* the three S-S-I steps in order of difficulty.

---

## Unit 7 — Linear Programming *(syllabus Unit VII, Semester IV, 5 marks)*

### 7.1 Types of linear programming problems

**Key facts.** An **LPP** optimises (maximise or minimise) a linear **objective function** Z = ax + by subject to linear constraints (inequalities) and non-negativity x, y ≥ 0. Types: manufacturing (maximise profit), diet (minimise cost), transportation. Terms: feasible region, feasible/infeasible solution, optimal solution, bounded/unbounded region.

### 7.2 Mathematical formulation

**Steps.** (1) Identify decision variables x, y. (2) Write the objective function. (3) Translate each restriction into a linear inequality. (4) Add x, y ≥ 0.

**Worked example.** A factory makes products A (profit ₹5) and B (profit ₹4). A needs 2 hrs on machine 1 and 1 hr on machine 2; B needs 1 and 2 hrs; availability 20 hrs each. Maximise Z = 5x + 4y subject to 2x + y ≤ 20, x + 2y ≤ 20, x, y ≥ 0.

**Common errors.** Reversing inequality direction in a diet problem (needs ≥); forgetting non-negativity.

### 7.3 Graphical method of solution for problems in two variables

**Steps.** (1) Draw the constraint lines; shade the feasible region. (2) Find the corner points. (3) Evaluate Z at each. (4) The maximum/minimum is at a corner point; if the region is unbounded, check that the half-plane ax + by > M (for max) or < M (for min) has no common point with the feasible region.

**Theorems.** If the feasible region is bounded, Z has both a maximum and a minimum at corner points; if two corners give the same optimum, every point on the line segment is optimal.

**Worked example (continued).** Corners: (0,0), (10,0), (0,10), and (20/3, 20/3) from 2x + y = 20, x + 2y = 20. Z: 0, 50, 40, 5(20/3) + 4(20/3) = 60. **Maximum Z = 60** at (20/3, 20/3).

**Common errors.** Testing a non-corner point; omitting the unbounded-region check.

> **🧠 Mnemonic — LPP solving steps**
> **"Draw, Shade, Corner, Test"**
> D — Draw constraint lines
> S — Shade feasible region
> C — find Corner points
> T — Test Z at each corner
> *Why it sticks:* four verbs in order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | equivalence relation | "RST" | R — Reflexive · S — Symmetric · T — Transitive |
| 2 | principal ranges | "Sin and Cosec live Below and Above zero (−π/2 to π/2); Cos, Sec, Cot start at 0" | sin⁻¹, tan⁻¹, cosec⁻¹ — range centred on 0 (−π/2 to π/2) · cos⁻¹, cot⁻¹, sec⁻¹ — range starts at 0 (0 to π) |
| 3 | reversal law | "Socks and Shoes" | (AB)⁻¹ = B⁻¹A⁻¹ and (AB)ᵀ = BᵀAᵀ |
| 4 | cofactor sign pattern | "+ − + / − + − / + − +" | Checkerboard of signs with + at top-left |
| 5 | product and quotient | "Low d-High minus High d-Low, over Low squared" | d(u/v) = (v·du − u·dv)/v² |
| 6 | second-derivative test | "Positive is a Smile (Minimum), Negative is a Frown (Maximum)" | f″ > 0 — minimum (U shape) · f″ < 0 — maximum (∩ shape) |
| 7 | Bayes steps | "Prior × Likelihood ÷ Total" | Prior — P(Eᵢ) · Likelihood — P(A|Eᵢ) · Total — Σ P(Eⱼ)P(A|Eⱼ) |
| 8 | binomial recipe | "Choose, Pee-power, Queue-power" | ⁿC_r — choose which trials succeed · p^r — successes · q^{n−r} — failures |
| 9 | cyclic i, j, k products | "î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ" | Forward cyclic order gives +, backward gives − |
| 10 | sine vs cosine | "Planes Cos, Line-Plane Sine" | Line–line and plane–plane: cos θ · Line–plane: sin θ (using the normal) |
| 11 | ILATE order for by parts | "I Love Apples, Tomatoes, Eggs" — ILATE | I — Inverse trigonometric · L — Logarithmic · A — Algebraic · T — Trigonometric · E — Exponential |
| 12 | which DE method | "Separate, Substitute, Integrating-factor" | Variables separable — separate x and y · Homogeneous — substitute y = vx · Linear — multiply by integrating factor |
| 13 | LPP solving steps | "Draw, Shade, Corner, Test" | D — Draw constraint lines · S — Shade feasible region · C — find Corner points · T — Test Z at each corner |

---

## Sources
- Higher Secondary School Mathematics (R. S. Agarwal); NCERT Mathematics Part I & II Class XII
- NCERT Mathematics Class XII (companion text; near-identical unit structure)
- Parent syllabus: `01-School/Class-12/State/WB-West-Bengal/WB_Class-12_Science-PCM.md`
