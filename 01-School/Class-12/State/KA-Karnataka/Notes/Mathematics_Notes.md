---
notes_for: school|KA|Class-12|Science-PCM
board: Karnataka DPUE (II PUC)
level: Class 12 (II PUC)
subject: Mathematics
textbook: Mathematics Part I and Part II, Textbook for Class XII (NCERT)
session: 2026-27
mnemonic_count: 8
last_written: 2026-10-17
---

# Karnataka II PUC (Class 12) Science (PCM) — Mathematics: Complete Study Notes
*Based on the syllabus in `../KA_Class-12_Science-PCM.md` §3.3 · Textbook: NCERT Mathematics Part I & II, Class XII*

> Adaptation note: content base is NCERT Class XII (shared with the sister J&K/Jharkhand notes) and checked against the Karnataka II PUC PCM table in `../KA_Class-12_Science-PCM.md` §3.3; Karnataka-specific chapter deletions/retentions in that table govern. Practical (30 marks) is not covered here.

## How to use these notes
> Adaptation note: adapted from the sister Jharkhand notes and re-tailored to the Karnataka II PUC (Class 12) Science (PCM) §3.3 table (six NCERT units; Karnataka DPUE (II PUC) pattern theory 80 + internal 20).

Units and sub-topics follow the Karnataka DPUE (II PUC) syllabus order. Each has Definition, Key facts, Rules/formulas, Worked example, Common errors and (where there is a list) a decoded Mnemonic; all mnemonics are in the Master List.

> ⚠️ Unverified — Karnataka DPUE (II PUC) may retain topics NCERT rationalised (Mean Value Theorems, definite integral as a limit of sum, binomial distribution, etc.). All are covered here. The optional Statistics paper is not covered (syllabus detail not retrievable).

---

## Unit I — Relations and Functions

### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence
**Definition.** A **relation** R on A is a subset of A×A. Reflexive: (a,a) ∈ R ∀a. Symmetric: (a,b) ∈ R ⇒ (b,a) ∈ R. Transitive: (a,b),(b,c) ∈ R ⇒ (a,c) ∈ R. **Equivalence** = all three. Equivalence classes partition A.
**Worked example.** R = {(a,b): a − b divisible by 3} on Z: a−a=0 ✓ reflexive; a−b=3k ⇒ b−a=−3k ✓; (a−b)+(b−c)=a−c ✓. So equivalence.
**Common errors.** Checking only given pairs for reflexivity; "symmetric and transitive ⇒ reflexive" is false.
> **🧠 Mnemonic — Equivalence relation**
> **RST**
> R — Reflexive, S — Symmetric, T — Transitive
> *Why it sticks:* the consecutive letters R-S-T.

### 1.2 One-one and onto functions
**Definition.** **One-one**: f(x₁) = f(x₂) ⇒ x₁ = x₂. **Onto**: range = codomain. **Bijective** = both. For finite sets with |A| = n: n! bijections; one-one count of A→B is ᵐPₙ.
**Worked example.** f(x) = x³ on R: x₁³ = x₂³ ⇒ x₁ = x₂; every real y has a cube root ⇒ bijective. f(x) = x² on R is neither.
**Common errors.** Not specifying domain/codomain (x² is bijective on [0,∞) → [0,∞)).

### 1.3 Composite functions and inverse of a function
**Rules.** (g∘f)(x) = g(f(x)); composition is associative, generally non-commutative. f is invertible iff bijective; f⁻¹(f(x)) = x; (g∘f)⁻¹ = f⁻¹∘g⁻¹.
**Worked example.** f(x) = 2x+3 ⇒ y = 2x+3 ⇒ f⁻¹(y) = (y−3)/2.
**Common errors.** Reversing order in (g∘f)⁻¹.

### 1.4 Binary operations
**Definition.** *: A×A → A. Commutative a*b = b*a; associative; identity e: a*e = a; inverse a⁻¹: a*a⁻¹ = e.
**Worked example.** a*b = a + b − ab on R∖{1}: identity 0; inverse of a is a/(a−1).

### 1.5 Inverse trigonometric functions — definition, domain, range, principal-value branches
**Key facts.** sin⁻¹: [−1,1] → [−π/2, π/2]; cos⁻¹: [−1,1] → [0, π]; tan⁻¹: R → (−π/2, π/2); cot⁻¹: R → (0, π); sec⁻¹: R∖(−1,1) → [0,π]∖{π/2}; cosec⁻¹: R∖(−1,1) → [−π/2,π/2]∖{0}.
**Worked example.** sin⁻¹(−1/2) = −π/6; cos⁻¹(−1/2) = 2π/3.
> **🧠 Mnemonic — Principal value ranges**
> **"Sin and Tan & Cosec : −π/2 to π/2 ; Cos, Cot, Sec : 0 to π"**
> Odd functions-of-origin (sin, tan, cosec) lie in [−π/2, π/2]; cos, cot, sec in [0, π]
> *Why it sticks:* the "co-" and cos/sec go with 0 to π.

### 1.6 Graphs and elementary properties of inverse trigonometric functions
**Rules.** sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x; sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2; tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] (xy<1); 2tan⁻¹x = sin⁻¹[2x/(1+x²)]. Graph of f⁻¹ is the reflection of f in y = x.
**Worked example.** tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹[(5/6)/(1−1/6)] = tan⁻¹1 = π/4.
**Common errors.** sin⁻¹(sin x) = x only on principal range.

---

## Unit II — Algebra

### 2.1 Matrices — concept, notation, order, types, equality
**Key facts.** m×n array; types: row, column, square, diagonal, scalar, identity, zero, upper/lower triangular. Equal if same order and corresponding entries equal.

### 2.2 Transpose; symmetric and skew-symmetric matrices
**Rules.** (Aᵀ)ᵀ = A; (AB)ᵀ = BᵀAᵀ. Symmetric A = Aᵀ; skew A = −Aᵀ (diagonal zero). Every square A = ½(A+Aᵀ) + ½(A−Aᵀ).

### 2.3 Addition, scalar multiplication, multiplication of matrices
**Rules.** (AB)ᵢⱼ = Σ aᵢₖbₖⱼ, needs cols(A) = rows(B). AB ≠ BA in general; AB = O does not imply A = O or B = O.
**Worked example.** [1 2;3 4][0 1;1 0] = [2 1;4 3].
**Common errors.** Multiplying entry-wise; assuming commutativity.

**Note — non-zero matrices with zero product.** AB = O does not force A = O or B = O. Example: A = [[1,0],[0,0]], B = [[0,0],[0,1]] give AB = O, both non-zero. Also AB ≠ BA in general, so (A+B)² ≠ A²+2AB+B² unless AB = BA.

### 2.4 Elementary row and column operations; invertible matrices and uniqueness of inverse
**Rules.** Operations: Rᵢ↔Rⱼ, Rᵢ→kRᵢ, Rᵢ→Rᵢ+kRⱼ. To invert: write A = IA, apply row ops until A→I. Inverse is unique; (AB)⁻¹ = B⁻¹A⁻¹. Use row *or* column ops, never both in one sequence.

### 2.5 Determinants — determinant of a square matrix (up to 3×3), properties
**Rules.** |A| = a₁₁(a₂₂a₃₃−a₂₃a₃₂) − …; |Aᵀ| = |A|; swapping rows changes sign; two identical rows → 0; |kA| = kⁿ|A|; |AB| = |A||B|; adding multiple of one row to another leaves |A| unchanged.
**Worked example.** |1 2 3; 0 1 4; 5 6 0| = 1(0−24) − 2(0−20) + 3(0−5) = −24+40−15 = 1.
**Common errors.** |kA| = k|A| (wrong for n>1).

### 2.6 Minors and cofactors; area of a triangle
**Rules.** Mᵢⱼ: delete row i, column j; Cᵢⱼ = (−1)^{i+j}Mᵢⱼ. Area = ½|x₁(y₂−y₃) + x₂(y₃−y₁) + x₃(y₁−y₂)|; collinear if 0.
**Worked example.** (0,0),(4,0),(0,3): ½|0+4(3−0)+0| = 6.
> **🧠 Mnemonic — Cofactor sign pattern**
> **"+ − + / − + − / + − +"**
> Sign (−1)^{i+j}: checkerboard starting + at top-left
> *Why it sticks:* chessboard.

### 2.7 Adjoint and inverse
**Rules.** adj A = (cofactor matrix)ᵀ; A(adj A) = |A|I; A⁻¹ = adj A/|A| (|A| ≠ 0); |adj A| = |A|^{n−1}.
**Worked example.** A = [1 2;3 4]: |A| = −2; adj = [4 −2;−3 1]; A⁻¹ = [−2 1;3/2 −1/2].
**Common errors.** Forgetting to transpose the cofactor matrix.

### 2.8 Consistency and solution of linear systems by the matrix method
**Rules.** AX = B. |A| ≠ 0: unique X = A⁻¹B (consistent). |A| = 0: if (adj A)B ≠ O inconsistent; if (adj A)B = O consistent with infinitely many solutions .
**Worked example.** x+y=3, x−y=1: A=[1 1;1 −1], |A|=−2, A⁻¹=(−1/2)[−1 −1;−1 1]; X=A⁻¹[3;1] = [2;1] ⇒ x=2, y=1.

---

## Unit III — Calculus

### 3.1 Continuity and differentiability
**Definition.** f continuous at c: lim_{x→c} f(x) = f(c) (LHL = RHL = f(c)). Differentiable at c if limit of [f(c+h)−f(c)]/h exists. Differentiable ⇒ continuous, not conversely (|x| at 0). Sum/product/quotient/composition of continuous functions are continuous.
**Worked example.** f(x) = x sin(1/x) (x≠0), 0 at 0: |f| ≤ |x| → 0, so continuous.
**Common errors.** Assuming continuity implies differentiability.

### 3.2 Derivatives of composite, implicit, inverse trigonometric, exponential and logarithmic functions
**Rules.** Chain rule dy/dx = (dy/du)(du/dx). d(sin⁻¹x) = 1/√(1−x²); d(cos⁻¹x) = −1/√(1−x²); d(tan⁻¹x) = 1/(1+x²); d(eˣ)=eˣ; d(aˣ)=aˣ ln a; d(ln x) = 1/x.
**Worked example.** x² + y² = 25 ⇒ 2x + 2y y′ = 0 ⇒ y′ = −x/y.

### 3.3 Logarithmic differentiation
**Rules.** For y = f(x)^{g(x)}: ln y = g ln f; y′/y = g′ ln f + g f′/f.
**Worked example.** y = xˣ: y′ = xˣ(1 + ln x).

### 3.4 Derivatives in parametric form; second-order derivatives
**Rules.** dy/dx = (dy/dt)/(dx/dt); d²y/dx² = d/dt(dy/dx)/(dx/dt).
**Worked example.** x = a cost, y = a sint: dy/dx = −cott.

### 3.5 Rolle's and Lagrange's Mean Value Theorems
**Definition.** **Rolle:** f continuous on [a,b], differentiable on (a,b), f(a)=f(b) ⇒ ∃c with f′(c)=0. **LMVT:** ∃c: f′(c) = [f(b)−f(a)]/(b−a).
**Worked example.** f(x)=x²−4x+3 on [1,3]: f(1)=f(3)=0; f′(c)=2c−4=0 ⇒ c=2.
**Common errors.** Skipping the verification of hypotheses.

### 3.6 Applications of derivatives — rate of change
**Rules.** dy/dx as rate. Circle area: dA/dt = 2πr dr/dt.
**Worked example.** Radius grows 2 cm/s; at r = 5, dA/dt = 2π×5×2 = 20π cm²/s.

### 3.7 Increasing and decreasing functions
**Rules.** f′>0 on interval ⇒ increasing; f′<0 ⇒ decreasing.
**Worked example.** f = x²−4x: f′ = 2x−4; increasing for x>2.

### 3.8 Tangents and normals
**Rules.** Slope of tangent m = dy/dx at point; tangent y−y₁ = m(x−x₁); normal slope −1/m.

### 3.9 Approximation
**Rules.** f(x+Δx) ≈ f(x) + f′(x)Δx.
**Worked example.** √25.3 ≈ 5 + (1/10)(0.3) = 5.03.

### 3.10 Maxima and minima (first and second derivative tests); simple applied problems
**Rules.** Critical point f′(c)=0. First test: sign change + → − max; − → + min. Second: f″(c)<0 max; >0 min; =0 inconclusive. Absolute extrema on [a,b]: compare endpoints and critical points.
**Worked example.** Open box from 12 × 12 sheet, corner squares x: V = x(12−2x)²; V′=0 ⇒ x=2; V″<0 ⇒ max V = 128.
**Common errors.** Not checking endpoints; not justifying max/min.

### 3.11 Integration as the inverse of differentiation; standard integral forms
**Rules.** ∫xⁿ dx = xⁿ⁺¹/(n+1); ∫1/x = ln|x|; ∫eˣ = eˣ; ∫sin = −cos; ∫cos = sin; ∫sec² = tan; ∫1/√(a²−x²) = sin⁻¹(x/a); ∫1/(a²+x²) = (1/a)tan⁻¹(x/a); ∫1/(x²−a²) = (1/2a)ln|(x−a)/(x+a)|; ∫√(a²−x²) = (x/2)√(a²−x²) + (a²/2)sin⁻¹(x/a).
**Common errors.** Forgetting +C.

### 3.12 Integration by substitution
**Rules.** Put t = g(x); ∫f′(g)g′ = f(g). ∫f′/f dx = ln|f|.
**Worked example.** ∫2x cos(x²) dx, t = x²: sin(x²)+C.

### 3.13 Integration by partial fractions
**Rules.** Linear distinct factors: A/(x−a) + B/(x−b); repeated: A/(x−a) + B/(x−a)²; quadratic: (Ax+B)/(x²+…). Improper → divide first.
**Worked example.** 1/[(x−1)(x−2)] = 1/(x−2) − 1/(x−1) ⇒ ln|(x−2)/(x−1)| + C.

### 3.14 Integration by parts
**Rules.** ∫uv = u∫v − ∫(u′∫v). ∫eˣ[f + f′]dx = eˣf.
> **🧠 Mnemonic — Choosing u in parts**
> **ILATE**
> Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential — earlier = take as u
> *Why it sticks:* standard; "I LATE" for the lateness of exponentials.
**Worked example.** ∫x eˣ = xeˣ − eˣ + C.

### 3.15 Definite integrals as the limit of a sum
**Rules.** ∫ₐᵇ f dx = lim_{n→∞} h Σ f(a+rh), h = (b−a)/n. Σr = n(n+1)/2; Σr² = n(n+1)(2n+1)/6.
**Worked example.** ∫₀² x dx = lim (2/n)Σ(2r/n) = lim 4/n² · n(n+1)/2 → 2.

### 3.16 Fundamental Theorem of Calculus
**Rules.** If F(x) = ∫ₐˣ f(t)dt then F′ = f; ∫ₐᵇ f = F(b) − F(a).
**Worked example.** ∫₀^{π/2} cos x = 1.

### 3.17 Properties of definite integrals
**Rules.** ∫ₐᵇ f(x) = ∫ₐᵇ f(a+b−x); ∫₀ᵃ f(x) = ∫₀ᵃ f(a−x); ∫_{−a}ᵃ f = 2∫₀ᵃ f (even), 0 (odd); ∫₀^{2a} f = 2∫₀ᵃ f if f(2a−x) = f(x).
**Worked example.** ∫₀^{π/2} sin x/(sin x+cos x) = π/4 (I + I = π/2).

### 3.18 Applications of integrals — area under simple curves (lines, circles, parabolas, ellipses)
**Rules.** A = ∫ₐᵇ y dx. Circle x²+y²=a²: πa²; ellipse x²/a²+y²/b²=1: πab. Parabola y²=4ax, latus-rectum area: 8a²/3.
**Worked example.** Area under y=x² from 0 to 3: 9.

### 3.19 Area between two curves
**Rules.** A = ∫ₐᵇ (y_upper − y_lower) dx; find intersections first.
**Worked example.** y=x and y=x² intersect 0,1: ∫(x−x²) = 1/6.

### 3.20 Differential equations — order and degree; formation
**Definition.** **Order** = highest derivative; **degree** = its power (when polynomial in derivatives). Formation: differentiate the family as many times as arbitrary constants, eliminate.
**Worked example.** y = Ae^{2x}: y′ = 2y ⇒ y′ − 2y = 0, order 1, degree 1.

### 3.21 Variable separable equations
**Rules.** f(y)dy = g(x)dx; integrate.
**Worked example.** dy/dx = xy: ln y = x²/2 + C.

### 3.22 Homogeneous equations of first order and degree
**Rules.** dy/dx = F(y/x); put y = vx.
**Worked example.** dy/dx = (x+y)/x: v + x v′ = 1 + v ⇒ v = ln x + C ⇒ y = x(ln x + C).

### 3.23 Linear differential equations
**Rules.** dy/dx + Py = Q: IF = e^{∫P dx}; y·IF = ∫Q·IF dx.
**Worked example.** y′ + y = e^{−x}: IF = eˣ; y eˣ = x + C, so y = (x+C)e^{−x}.
> **🧠 Mnemonic — Solving ODE type**
> **"Separate, Homogeneous-vx, Linear-IF"**
> Separable → split variables; homogeneous → y = vx; linear → integrating factor
> *Why it sticks:* the method is named in the trigger.

---

## Unit IV — Vectors and Three-Dimensional Geometry

### 4.1 Vectors and scalars; magnitude and direction; types of vectors
**Key facts.** |a| = √(x²+y²+z²). Types: zero, unit, equal, collinear, coinitial, negative. Position vector OP = xi+yj+zk.

### 4.2 Direction cosines and direction ratios
**Rules.** l = cosα etc.; l²+m²+n² = 1. Direction ratios a,b,c ⇒ l = a/√(a²+b²+c²). For a line joining two points: (x₂−x₁, y₂−y₁, z₂−z₁).
**Worked example.** DRs 2,−1,2: DCs 2/3, −1/3, 2/3.

### 4.3 Components; addition; multiplication by a scalar; section formula
**Rules.** Triangle law. Section: internal (mb + na)/(m+n); external (mb − na)/(m−n). Midpoint (a+b)/2.

### 4.4 Scalar (dot) product; projection
**Rules.** a·b = |a||b|cosθ = a₁b₁+a₂b₂+a₃b₃; ⟂ ⇔ a·b = 0. Projection of a on b = a·b/|b|.
**Worked example.** a=i+2j+3k, b=2i−j+k: a·b = 2−2+3 = 3.

### 4.5 Vector (cross) product
**Rules.** a×b = |a||b|sinθ n̂ = det[i j k; a₁ a₂ a₃; b₁ b₂ b₃]; parallel ⇔ a×b = 0. Area of parallelogram |a×b|; triangle ½|a×b|. Scalar triple product [a b c] = a·(b×c) (volume).
**Common errors.** a×b = b×a (it is −).

### 4.6 Lines in 3D — direction cosines/ratios of a line joining two points; Cartesian and vector equations
**Rules.** Vector: r = a + λb. Cartesian: (x−x₁)/a = (y−y₁)/b = (z−z₁)/c. Two-point: (x−x₁)/(x₂−x₁) …
**Worked example.** Through (1,2,3) parallel to 2i+j−k: (x−1)/2 = y−2 = −(z−3).

### 4.7 Coplanar and skew lines; shortest distance
**Rules.** Shortest distance between r = a₁+λb₁ and r = a₂+μb₂: |(b₁×b₂)·(a₂−a₁)|/|b₁×b₂|. Parallel lines: |b×(a₂−a₁)|/|b|. Intersecting/coplanar ⇒ 0.

### 4.8 Equations of a plane (Cartesian and vector)
**Rules.** r·n = d; Ax+By+Cz+D = 0; through point with normal n: A(x−x₁)+…=0; intercept form x/a+y/b+z/c = 1; through 3 points via determinant.
**Worked example.** Normal (2,3,−1) through (1,0,2): 2x+3y−z = 0.

### 4.9 Angle between two lines, two planes, and a line and a plane
**Rules.** Lines: cosθ = |b₁·b₂|/(|b₁||b₂|). Planes: cosθ = |n₁·n₂|/(|n₁||n₂|). Line–plane: sinθ = |b·n|/(|b||n|).

### 4.10 Distance of a point from a plane
**Rules.** d = |Ax₁+By₁+Cz₁+D|/√(A²+B²+C²).
**Worked example.** (1,2,3) from x+y+z−3=0: 3/√3 = √3.
> **🧠 Mnemonic — Dot vs cross**
> **"Dot = Cos = Scalar; Cross = Sin = Vector"**
> a·b = |a||b|cosθ (scalar result); a×b = |a||b|sinθ n̂ (vector)
> *Why it sticks:* "Dot-Cos" and "Cross-Sin" pairings.

---

## Unit V — Linear Programming

### 5.1 Introduction and related terminology (constraints, objective function, optimisation)
**Definition.** **LPP**: optimise (max/min) a linear **objective function** Z = ax+by subject to linear inequality **constraints** and non-negativity x,y ≥ 0.

### 5.2 Graphical method for two variables; feasible and infeasible regions
**Rules.** Plot each constraint line; shade the region; **feasible region** = common intersection; bounded or unbounded.
### 5.3 Feasible and infeasible solutions; optimal feasible solutions (up to three non-trivial constraints)
**Rules.** **Corner point theorem:** optimum (if exists) lies at a corner of the feasible region. Evaluate Z at all corners. If region unbounded: max/min exists only if the open half-plane ax+by > M (resp. < m) has no common point with the feasible region.
**Worked example.** Max Z = 3x+2y; x+y ≤ 4, x ≤ 3, x,y≥0. Corners (0,0),(3,0),(3,1),(0,4): Z = 0, 9, 11, 8 ⇒ max 11 at (3,1).
**Common errors.** Not testing every corner; forgetting x,y ≥ 0.
> **🧠 Mnemonic — LPP steps**
> **"Formulate, Graph, Corners, Evaluate"**
> Write the model → plot constraints → find corner points → compute Z at each
> *Why it sticks:* four verbs, in order.

---

## Unit VI — Probability

### 6.1 Conditional probability
**Rules.** P(A|B) = P(A∩B)/P(B), P(B)>0. P(A′|B) = 1 − P(A|B).
**Worked example.** Two dice, sum 8 given first die even: favourable (2,6),(4,4),(6,2): 3/18 = 1/6.

### 6.2 Multiplication theorem
**Rules.** P(A∩B) = P(A)P(B|A).
### 6.3 Independent events
**Rules.** A, B independent iff P(A∩B) = P(A)P(B). Independent ≠ mutually exclusive.
**Common errors.** Treating mutually exclusive events as independent (they are dependent if both have positive probability).

### 6.4 Total probability
**Rules.** P(A) = ΣP(Eᵢ)P(A|Eᵢ) for a partition Eᵢ.

### 6.5 Bayes' theorem
**Rules.** P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/Σ P(Eⱼ)P(A|Eⱼ).
**Worked example.** Bag I (3R,2B), Bag II (2R,3B), chosen at random; ball red: P(I|R) = (½·3/5)/(½·3/5+½·2/5) = 3/5.
> **🧠 Mnemonic — Bayes**
> **"Prior × Likelihood ÷ Evidence"**
> P(Eᵢ)·P(A|Eᵢ) divided by total probability of A
> *Why it sticks:* three-word recipe.

### 6.6 Random variable and its probability distribution
**Key facts.** X maps outcomes to numbers; ΣP(xᵢ) = 1; P(xᵢ) ≥ 0.
**Worked example.** Two coins, X = heads: P = ¼, ½, ¼ for 0,1,2.

### 6.7 Mean and variance of a random variable
**Rules.** E(X) = Σxᵢpᵢ; Var(X) = Σxᵢ²pᵢ − [E(X)]²; SD = √Var.
**Worked example.** Above: E = 1; E(X²) = ½+1 = 1.5; Var = 0.5.

### 6.8 Bernoulli trials and binomial distribution
**Rules.** P(X=r) = ⁿCᵣ pʳ qⁿ⁻ʳ; mean np; variance npq. Trials independent, two outcomes, constant p, fixed n.
**Worked example.** 5 tosses, exactly 3 heads: 10/32 = 5/16.
**Common errors.** Using binomial when p changes (without replacement).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Equivalence relation | RST | R — Reflexive, S — Symmetric, T — Transitive |
| 2 | Principal value ranges | "Sin and Tan & Cosec : −π/2 to π/2 ; Cos, Cot, Sec : 0 to π" | Odd functions-of-origin (sin, tan, cosec) lie in [−π/2, π/2]; cos, cot, sec in [0, π] |
| 3 | Cofactor sign pattern | "+ − + / − + − / + − +" | Sign (−1)^{i+j}: checkerboard starting + at top-left |
| 4 | Choosing u in parts | ILATE | Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential — earlier = take as u |
| 5 | Solving ODE type | "Separate, Homogeneous-vx, Linear-IF" | Separable → split variables; homogeneous → y = vx; linear → integrating factor |
| 6 | Dot vs cross | "Dot = Cos = Scalar; Cross = Sin = Vector" | a·b = |a||b|cosθ (scalar result); a×b = |a||b|sinθ n̂ (vector) |
| 7 | LPP steps | "Formulate, Graph, Corners, Evaluate" | Write the model → plot constraints → find corner points → compute Z at each |
| 8 | Bayes | "Prior × Likelihood ÷ Evidence" | P(Eᵢ)·P(A|Eᵢ) divided by total probability of A |

---

## Sources
- NCERT Mathematics Part I & II, Class XII.
- Parent syllabus: `../KA_Class-12_Science-PCM.md` (§3.3).
