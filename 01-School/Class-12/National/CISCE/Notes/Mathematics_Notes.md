---
notes_for: school|CISCE|Class-12|Science-PCM+Commerce
board: CISCE
level: Class 12 (ISC)
subject: Mathematics (860)
textbook: ISC Mathematics Class 12 (O.P. Malhotra, S.K. Gupta, Anubhuti Gangal — S. Chand); Understanding ISC Mathematics Class 12 (M.L. Aggarwal); NCERT Mathematics Part I & II (supplement)
session: 2026-27
mnemonic_count: 11
last_written: 2026-10-15
---

# CISCE ISC Class 12 — Mathematics (860): Complete Study Notes

*Based on the syllabus in `../CISCE_Class-12_Science-PCM.md` (section 3.3) and `../CISCE_Class-12_Commerce.md` (section 3.6, which refers to the PCM file). The paper is the same for both streams.*

## How to use these notes

Section A (Units 1–4, compulsory) is followed by Section B (Units 5, 6, 7B: Vectors, 3-D Geometry, Applications of Integrals) and Section C (Units 7C, 8, 9: Commerce and Economics calculus, Linear Regression, Linear Programming). Candidates attempt Section A plus **either** B **or** C; Commerce candidates usually choose C. Every sub-topic named in the syllabus has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and, where there is a list, a mnemonic. Applications of integrals (area) is covered in Unit 3.4 (Calculus) and again as Unit 7B for Section B. The Council's syllabus numbers Section C's first unit "7" as well; here it is called 7C to avoid clash. Project work (20 marks) is internal and not covered.

---

## Unit 1 — Relations & Functions

### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence

**Definition.** A relation R on A is **reflexive** if (a,a) ∈ R ∀a; **symmetric** if (a,b) ∈ R ⇒ (b,a) ∈ R; **transitive** if (a,b),(b,c) ∈ R ⇒ (a,c) ∈ R; **equivalence** if all three hold.

**Key facts**
1. Empty relation (R = ∅) and universal relation (R = A×A).
2. Number of relations on a set of n elements = 2^{n²}; reflexive: 2^{n²−n}; symmetric: 2^{n(n+1)/2}.
3. "Is parallel to" on lines: equivalence; "is perpendicular to": symmetric only; "<" on ℝ: transitive only.

**Worked example.** R = {(a,b): |a − b| is even} on ℤ: reflexive (0 even), symmetric (|a−b| = |b−a|), transitive (sum of two even numbers is even): an equivalence.

**Common errors**
- Testing only one example; proofs need generality.
- Forgetting that a relation like {(1,2),(2,1)} on {1,2,3} fails reflexivity.

> **🧠 Mnemonic — Properties of an equivalence relation**
> **RST**
> R — Reflexive; S — Symmetric; T — Transitive
> *Why it sticks:* the last three letters before "UVW"; "an equivalence is RST".

### 1.2 Equivalence classes

**Definition.** The **equivalence class** of a is [a] = {x ∈ A : (x,a) ∈ R}.

**Key facts**
1. Classes are disjoint, non-empty and their union is A (a partition).
2. [a] = [b] iff (a,b) ∈ R.

**Worked example.** For congruence mod 3 on ℤ: [0] = {…,−3,0,3,…}, [1], [2]; exactly 3 classes.

### 1.3 Types of functions — one-one, onto, bijective

**Definition.** f: A → B is **one-one** if f(x₁) = f(x₂) ⇒ x₁ = x₂; **onto** if range = codomain; **bijective** if both.

**Key facts**
1. For finite sets with |A| = m, |B| = n: functions nᵐ; one-one n!/(n−m)! (m ≤ n); bijections m! (m = n).
2. Horizontal-line test for one-one.

**Worked example.** f(x) = 2x + 3 on ℝ: f(x₁) = f(x₂) ⇒ x₁ = x₂ (one-one); for y, x = (y−3)/2 (onto): bijective. f(x) = x² on ℝ: neither.

**Common errors**
- Not specifying the domain and codomain before saying "onto".

### 1.4 Composition of functions

**Definition.** (g∘f)(x) = g(f(x)); defined when the range of f lies in the domain of g.

**Key facts**
1. Generally g∘f ≠ f∘g; associative: h∘(g∘f) = (h∘g)∘f.
2. Composition of one-one is one-one; of onto is onto.

**Worked example.** f(x) = x + 1, g(x) = x²: g∘f = (x + 1)², f∘g = x² + 1.

### 1.5 Invertible functions and the inverse

**Definition.** f is **invertible** iff it is bijective; f⁻¹(y) = x where f(x) = y.

**Key facts**
1. (f⁻¹)⁻¹ = f; (g∘f)⁻¹ = f⁻¹∘g⁻¹.
2. Find the inverse by solving y = f(x) for x.

**Worked example.** f(x) = (3x + 2)/5: y = (3x+2)/5, x = (5y−2)/3, so f⁻¹(x) = (5x − 2)/3.

**Common errors**
- (g∘f)⁻¹ = g⁻¹∘f⁻¹ (wrong order).

### 1.6 Binary operations and their properties

**Definition.** A **binary operation** * on A is a function A×A → A (closure).

**Key facts**
1. Commutative: a*b = b*a; associative: (a*b)*c = a*(b*c).
2. Identity e: a*e = e*a = a; inverse b of a: a*b = e.
3. Number of binary operations on n elements = n^{n²}.

**Worked example.** a*b = a + b − ab on ℝ − {1}: identity: a + e − ae = a ⇒ e(1 − a) = 0 ⇒ e = 0; inverse b = a/(a − 1).

### 1.7 Inverse trigonometric functions — domain, range, principal value, graphs, properties

**Key facts**
1. sin⁻¹: [−1,1] → [−π/2, π/2]; cos⁻¹: [−1,1] → [0,π]; tan⁻¹: ℝ → (−π/2, π/2); cot⁻¹: ℝ → (0,π); sec⁻¹: |x| ≥ 1 → [0,π] − {π/2}; cosec⁻¹: |x| ≥ 1 → [−π/2, π/2] − {0}.
2. sin⁻¹(−x) = −sin⁻¹x; cos⁻¹(−x) = π − cos⁻¹x; tan⁻¹(−x) = −tan⁻¹x.
3. sin⁻¹x + cos⁻¹x = π/2; tan⁻¹x + cot⁻¹x = π/2.
4. tan⁻¹x + tan⁻¹y = tan⁻¹[(x+y)/(1−xy)] (xy < 1); 2tan⁻¹x = sin⁻¹[2x/(1+x²)] = cos⁻¹[(1−x²)/(1+x²)] = tan⁻¹[2x/(1−x²)].
5. sin(sin⁻¹x) = x for x ∈ [−1,1]; but sin⁻¹(sin x) = x only for x ∈ [−π/2, π/2].

**Worked example.** tan⁻¹(1/2) + tan⁻¹(1/3) = tan⁻¹[(5/6)/(1 − 1/6)] = tan⁻¹1 = π/4.

**Common errors**
- Giving sin⁻¹(sin 5π/6) = 5π/6; the answer is π/6 (principal value).

> **🧠 Mnemonic — Principal value ranges**
> **Sin & Cosec: −π/2 to π/2; Cos & Sec: 0 to π; Tan: −π/2 to π/2; Cot: 0 to π**
> Sin, tan, cosec → (−π/2, π/2) (the "S-T-C" bunch); cos, cot, sec → (0, π)
> *Why it sticks:* co-functions pair up; "co" ones with the second range 0 to π.

---

## Unit 2 — Algebra: Matrices & Determinants

### 2.1 Matrices — order, types, equality

**Definition.** A **matrix** is a rectangular array of m rows and n columns (order m × n).

**Key facts**
1. Row (1×n), column (m×1), square (m = n), diagonal (non-diagonal entries 0), scalar (equal diagonal), identity I (diagonal 1), zero matrix.
2. Equal matrices: same order and equal corresponding entries.

> **🧠 Mnemonic — Types of matrix**
> **RC-SD-SIZ**
> R — Row; C — Column; S — Square; D — Diagonal; S — Scalar; I — Identity; Z — Zero
> *Why it sticks:* a lock code read in the order of the list.

### 2.2 Addition, scalar multiplication, multiplication and properties

**Key facts**
1. Add only same order; (A + B) commutative, associative; k(A + B) = kA + kB.
2. Product AB exists if columns of A = rows of B; (AB)_{ij} = Σ a_{ik}b_{kj}.
3. AB ≠ BA in general; (AB)C = A(BC); A(B + C) = AB + AC; AB = O doesn't mean A = O or B = O.
4. AI = IA = A.

**Worked example.** A = [[1,2],[3,4]], B = [[0,1],[1,0]]: AB = [[2,1],[4,3]], BA = [[3,4],[1,2]].

**Common errors**
- Assuming commutativity: (A + B)² = A² + AB + BA + B².

### 2.3 Transpose; symmetric and skew-symmetric matrices

**Key facts**
1. (Aᵀ)ᵀ = A; (A + B)ᵀ = Aᵀ + Bᵀ; (kA)ᵀ = kAᵀ; (AB)ᵀ = BᵀAᵀ.
2. Symmetric: Aᵀ = A; skew: Aᵀ = −A (diagonal zero).
3. Every square matrix = ½(A + Aᵀ) + ½(A − Aᵀ).

**Worked example.** A = [[1,2],[4,3]]: symmetric part [[1,3],[3,3]], skew [[0,−1],[1,0]].

### 2.4 Elementary row operations; invertible matrices; uniqueness of inverse

**Key facts**
1. Operations: Rᵢ ↔ Rⱼ; Rᵢ → kRᵢ; Rᵢ → Rᵢ + kRⱼ.
2. A is invertible if AB = BA = I; the inverse is unique; (AB)⁻¹ = B⁻¹A⁻¹.
3. Reduce [A | I] to [I | A⁻¹] using only row operations.

**Worked example.** A = [[2,1],[1,1]]: [A|I]: R₁ → R₁ − R₂ gives [[1,0],[1,1]|[[1,−1],[0,1]]]; R₂ → R₂ − R₁ gives [[1,0],[0,1]|[[1,−1],[−1,2]]]; A⁻¹ = [[1,−1],[−1,2]].

**Common errors**
- Mixing row and column operations in one process.

### 2.5 Determinants — order 2 and 3; properties; minors and cofactors; area of triangle

**Key facts**
1. |A| (2×2) = ad − bc; 3×3 by expansion along any row/column: Σ aᵢⱼCᵢⱼ, Cᵢⱼ = (−1)^{i+j}Mᵢⱼ.
2. Properties: |Aᵀ| = |A|; swapping two rows changes sign; two identical rows give 0; common factor taken out; adding a multiple of one row to another leaves the value unchanged; |AB| = |A||B|; |kA| = kⁿ|A|.
3. Area of triangle = ½|det [[x₁,y₁,1],[x₂,y₂,1],[x₃,y₃,1]]|; collinear if 0.
4. Σ aᵢⱼCₖⱼ = 0 for i ≠ k.

**Worked example.** Area of triangle (0,0), (4,0), (0,3): det [[0,0,1],[4,0,1],[0,3,1]] = 0(0−3) − 0 + 1(12 − 0) = 12; area = ½ × 12 = 6.

**Common errors**
- Forgetting the (−1)^{i+j} sign pattern.

### 2.6 Adjoint and inverse of a matrix

**Key facts**
1. adj A = (cofactor matrix)ᵀ; A(adj A) = |A|I.
2. A⁻¹ = adj A / |A| (|A| ≠ 0); |adj A| = |A|ⁿ⁻¹; |A⁻¹| = 1/|A|.
3. Singular if |A| = 0.

**Worked example.** A = [[1,2],[3,4]]: |A| = −2; adj A = [[4,−2],[−3,1]]; A⁻¹ = [[−2,1],[3/2,−1/2]].

**Common errors**
- Not transposing the cofactor matrix.

### 2.7 Consistency of a system; solution by matrix method and Cramer's rule

**Key facts**
1. AX = B: if |A| ≠ 0 unique solution X = A⁻¹B; if |A| = 0 and (adj A)B ≠ O, inconsistent; if |A| = 0 and (adj A)B = O, consistent with infinitely many (or none).
2. Cramer: x = D₁/D, y = D₂/D, z = D₃/D (D ≠ 0).

**Worked example.** x + y = 3, x − y = 1: D = −2, D₁ = −4, D₂ = −2; x = 2, y = 1.

**Common errors**
- Applying Cramer's rule when D = 0.

---

## Unit 3 — Calculus

### 3.1 Continuity and differentiability

### Continuity at a point and on an interval; algebra of continuous functions

**Definition.** f is **continuous** at a if lim_{x→a}f(x) = f(a), i.e. LHL = RHL = f(a).

**Key facts**
1. Sum, difference, product, quotient (denominator ≠ 0) and composition of continuous functions are continuous.
2. Polynomials, sin, cos, eˣ continuous everywhere; |x| continuous.

**Worked example.** f(x) = (x² − 4)/(x − 2) for x ≠ 2, f(2) = k: limit 4, so continuous iff k = 4.

### Differentiability; chain rule; implicit functions; inverse trigonometric derivatives

**Key facts**
1. f′(a) = lim_{h→0}[f(a+h) − f(a)]/h; differentiable ⇒ continuous (not conversely: |x| at 0).
2. Chain rule: dy/dx = (dy/du)(du/dx). Implicit: differentiate both sides, treat y as a function of x.
3. d/dx(sin⁻¹x) = 1/√(1−x²); cos⁻¹: −1/√(1−x²); tan⁻¹: 1/(1+x²); cot⁻¹: −1/(1+x²); sec⁻¹: 1/(|x|√(x²−1)); cosec⁻¹: −1/(|x|√(x²−1)).

**Worked example.** x² + y² = 25: 2x + 2y y′ = 0, so y′ = −x/y.

### Logarithmic and exponential functions; logarithmic differentiation

**Key facts**
1. d/dx(eˣ) = eˣ; d/dx(aˣ) = aˣ ln a; d/dx(ln x) = 1/x.
2. For y = f(x)^{g(x)}: ln y = g ln f, differentiate.

**Worked example.** y = xˣ: ln y = x ln x; y′/y = ln x + 1; y′ = xˣ(1 + ln x).

### Parametric functions; second-order derivatives

**Key facts**
1. x = f(t), y = g(t): dy/dx = (dy/dt)/(dx/dt); d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).

**Worked example.** x = a cosθ, y = a sinθ: dy/dx = −cotθ; d²y/dx² = (cosec²θ)/(−a sinθ) = −cosec³θ/a.

**Common errors**
- Writing d²y/dx² = (d²y/dt²)/(d²x/dt²).

### Rolle's and Lagrange's mean value theorems

**Definition.** **Rolle:** f continuous on [a,b], differentiable on (a,b), f(a) = f(b) ⇒ ∃ c: f′(c) = 0. **Lagrange (MVT):** ∃ c: f′(c) = [f(b) − f(a)]/(b − a).

**Key facts**
1. Geometric: a point where the tangent is parallel to the x-axis (Rolle) or to the chord (MVT).
2. All three conditions must be verified.

**Worked example.** f(x) = x² on [1,3]: f′(c) = 2c = (9−1)/2 = 4, c = 2 ∈ (1,3).

> **🧠 Mnemonic — Derivatives of inverse trigonometric functions**
> **co- functions are negative**
> sin⁻¹ +, cos⁻¹ −; tan⁻¹ +, cot⁻¹ −; sec⁻¹ +, cosec⁻¹ −
> *Why it sticks:* the "co" ones carry the minus sign, same magnitude.

### 3.2 Applications of derivatives

### Rate of change

**Key facts**
1. dy/dx is the rate of change of y with respect to x; related rates via chain rule.

**Worked example.** Circle radius increasing at 2 cm/s: dA/dt = 2πr·dr/dt; at r = 5, 20π cm²/s.

### Increasing and decreasing functions

**Key facts**
1. f′(x) > 0 on an interval ⇒ strictly increasing; f′(x) < 0 ⇒ strictly decreasing.

**Worked example.** f = x² − 4x: f′ = 2(x − 2) > 0 for x > 2 (increasing), < 0 for x < 2.

### Tangents and normals

**Key facts**
1. Slope m = dy/dx at (x₁,y₁); tangent y − y₁ = m(x − x₁); normal slope −1/m.

**Worked example.** y = x² at (1,1): m = 2; tangent y − 1 = 2(x−1); normal y − 1 = −½(x−1).

### Maxima and minima — first and second derivative tests

**Key facts**
1. Critical points: f′(c) = 0. First derivative: sign change + to − is a local maximum; − to + minimum.
2. Second derivative: f″(c) < 0 maximum; f″(c) > 0 minimum; f″(c) = 0 inconclusive.
3. Absolute extrema on [a,b]: compare critical values and endpoints.

**Worked example.** f = x³ − 3x: f′ = 3x² − 3 = 0 ⇒ x = ±1; f″ = 6x; at 1: min, value −2; at −1: max, value 2.

### Applied maximum–minimum problems

**Key facts**
1. Form the function, reduce to one variable, differentiate, test, interpret.

**Worked example.** Fence 40 m forming a rectangle: A = x(20 − x); dA/dx = 20 − 2x = 0 ⇒ x = 10: square, A = 100 m².

**Common errors**
- Forgetting to verify max vs min.

### 3.3 Integrals

### Integration as inverse of differentiation; standard integrals

**Key facts**
1. ∫xⁿdx = xⁿ⁺¹/(n+1) + C (n ≠ −1); ∫1/x dx = ln|x|; ∫eˣdx = eˣ; ∫sin x = −cos x; ∫cos x = sin x; ∫sec²x = tan x; ∫cosec²x = −cot x; ∫sec x tan x = sec x; ∫dx/(1+x²) = tan⁻¹x; ∫dx/√(1−x²) = sin⁻¹x.
2. ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a); ∫dx/(x²−a²) = (1/2a)ln|(x−a)/(x+a)|; ∫dx/√(a²−x²) = sin⁻¹(x/a); ∫√(a²−x²)dx = (x/2)√(a²−x²) + (a²/2)sin⁻¹(x/a).
3. ∫tan x = ln|sec x|; ∫cot x = ln|sin x|; ∫sec x = ln|sec x + tan x|.

### Integration by substitution

**Rule.** Put t = g(x): ∫f(g(x))g′(x)dx = ∫f(t)dt; ∫f′(x)/f(x) dx = ln|f(x)|.

**Worked example.** ∫2x/(1+x²)dx = ln(1 + x²) + C.

### Integration by partial fractions

**Key facts**
1. Proper fraction first (divide if numerator degree ≥ denominator); split into linear, repeated and quadratic factors.

**Worked example.** ∫dx/[(x−1)(x−2)] = ∫[1/(x−2) − 1/(x−1)]dx = ln|(x−2)/(x−1)| + C.

### Integration by parts

**Rule.** ∫u v dx = u∫v dx − ∫[u′∫v dx]dx; ∫eˣ[f(x) + f′(x)]dx = eˣf(x).

**Worked example.** ∫x eˣdx = x eˣ − ∫eˣdx = eˣ(x − 1) + C.

> **🧠 Mnemonic — ILATE for choosing u in integration by parts**
> **ILATE**
> I — Inverse trig; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential
> *Why it sticks:* pick u as the function that comes first in "ILATE".

### Definite integrals as a limit of a sum

**Rule.** ∫ₐᵇf(x)dx = lim_{n→∞} h Σ_{r=0}^{n−1} f(a + rh), h = (b−a)/n.

**Worked example.** ∫₀²x dx via the sum: h = 2/n; Σ = (2/n)·Σ r(2/n) = (4/n²)·n(n−1)/2 → 2.

### Fundamental Theorem of Calculus

**Definition.** If F′ = f, ∫ₐᵇf(x)dx = F(b) − F(a); d/dx∫ₐˣf(t)dt = f(x).

### Properties of definite integrals; evaluation

**Key facts**
1. ∫ₐᵇf(x)dx = ∫ₐᵇf(a+b−x)dx; ∫₀ᵃf(x)dx = ∫₀ᵃf(a−x)dx.
2. ∫₋ₐᵃf = 2∫₀ᵃf (even), 0 (odd).
3. ∫₀^{2a}f = 2∫₀ᵃf if f(2a − x) = f(x), 0 if f(2a − x) = −f(x).
4. ∫ₐᶜ = ∫ₐᵇ + ∫ᵇᶜ.

**Worked example.** I = ∫₀^{π/2} sin x/(sin x + cos x)dx; using the property, 2I = ∫₀^{π/2}1dx = π/2; I = π/4.

**Common errors**
- Not changing limits when substituting in a definite integral.

### 3.4 Applications of integrals — area under curves

**Rule.** Area under y = f(x) from a to b = ∫ₐᵇ|y|dx; between two curves = ∫ₐᵇ(y_upper − y_lower)dx.

**Key facts**
1. Standard: area of circle x² + y² = a²: πa²; ellipse x²/a² + y²/b² = 1: πab; parabola y² = 4ax and its line x = a: (8/3)a².
2. Area between y = x and y = x²: ∫₀¹(x − x²)dx = 1/2 − 1/3 = 1/6.

**Common errors**
- Mixing signs of areas below the x-axis.

### 3.5 Differential equations

### Order, degree, formation; general and particular solutions

**Definition.** **Order** = highest derivative; **degree** = power of the highest derivative (polynomial in derivatives).

**Key facts**
1. A family with n arbitrary constants gives an equation of order n after eliminating them.
2. General solution has the constants; particular fixes them using conditions.

**Worked example.** y = Ae^{2x}: y′ = 2Ae^{2x} = 2y, giving y′ − 2y = 0 (order 1, degree 1).

### Variables separable

**Rule.** dy/dx = f(x)g(y) ⇒ ∫dy/g(y) = ∫f(x)dx + C.

**Worked example.** dy/dx = xy: ln y = x²/2 + C; y = Ae^{x²/2}.

### Homogeneous differential equations

**Rule.** dy/dx = f(y/x): put y = vx, so dy/dx = v + x dv/dx; separate v and x.

**Worked example.** dy/dx = (x + y)/x: v + xv′ = 1 + v ⇒ dv = dx/x ⇒ v = ln x + C; y = x(ln x + C).

### Linear differential equations dy/dx + Py = Q

**Rule.** Integrating factor IF = e^{∫P dx}; solution y·IF = ∫Q·IF dx + C.

**Worked example.** dy/dx + y = e^{−x}: P = 1, IF = eˣ; y eˣ = ∫1 dx = x + C; y = (x + C)e^{−x}.

> **🧠 Mnemonic — Steps for a linear ODE**
> **P-IF-Q-C**
> P — read P; IF — compute e^{∫P}; Q — integrate Q·IF; C — add the constant
> *Why it sticks:* the four steps in order.

**Common errors**
- Forgetting the constant C or forgetting to divide to get the coefficient of dy/dx equal to 1.

---

## Unit 4 — Probability

### 4.1 Conditional probability

**Definition.** P(A|B) = P(A∩B)/P(B), P(B) ≠ 0.

**Key facts**
1. 0 ≤ P(A|B) ≤ 1; P(A′|B) = 1 − P(A|B).

**Worked example.** Two dice; sum is 8, find P(one die shows 3): sum 8 outcomes: (2,6),(3,5),(4,4),(5,3),(6,2) (5); with a 3: (3,5),(5,3) (2): 2/5.

### 4.2 Multiplication theorem; independent events

**Rule.** P(A∩B) = P(A)P(B|A); independent iff P(A∩B) = P(A)P(B).

**Key facts**
1. Mutually exclusive ≠ independent (exclusive events with non-zero P are dependent).
2. If A, B independent so are A and B′.

**Worked example.** P(A) = 0.3, P(B) = 0.4 independent: P(A∪B) = 0.3 + 0.4 − 0.12 = 0.58.

### 4.3 Total probability and Bayes's theorem

**Rule.** P(A) = ΣP(Eᵢ)P(A|Eᵢ); P(Eᵢ|A) = P(Eᵢ)P(A|Eᵢ)/ΣP(Eⱼ)P(A|Eⱼ).

**Worked example.** Machines A, B produce 60%, 40% with 2%, 3% defective; a defective item is from A: (0.6×0.02)/(0.6×0.02 + 0.4×0.03) = 0.012/0.024 = 1/2.

**Common errors**
- Not first stating the partition.

> **🧠 Mnemonic — Bayes steps**
> **PLT-D: Prior, Likelihood, Total, Divide**
> P — prior P(Eᵢ); L — likelihood P(A|Eᵢ); T — total probability (sum); D — divide
> *Why it sticks:* the table of three columns, then one division.

### 4.4 Random variables and their distributions; mean and variance

**Key facts**
1. Σp(xᵢ) = 1; mean E(X) = Σxᵢpᵢ; variance Var(X) = E(X²) − [E(X)]²; SD = √Var.

**Worked example.** Two coins, X = number of heads: P = 1/4, 1/2, 1/4; E = 1; E(X²) = 1/2 + 1 = 3/2; Var = 1/2.

### 4.5 Bernoulli trials and binomial distribution

**Rule.** P(X = r) = ⁿCᵣ pʳqⁿ⁻ʳ; mean np; variance npq; q = 1 − p.

**Key facts**
1. Conditions: finite n, independent trials, two outcomes, constant p.

**Worked example.** 5 tosses, exactly 2 heads: ⁵C₂(½)⁵ = 10/32 = 5/16.

**Common errors**
- Using the binomial for dependent trials (sampling without replacement).

---

## Unit 5 — Vectors (Section B)

### 5.1 Vectors and scalars; magnitude and direction; direction cosines and ratios

**Key facts**
1. |a| = √(a₁² + a₂² + a₃²) for a = a₁i + a₂j + a₃k; unit vector â = a/|a|.
2. Direction cosines l = cosα, m = cosβ, n = cosγ; l² + m² + n² = 1; direction ratios a, b, c ∝ (l, m, n).

### 5.2 Types of vectors

**Key facts**
1. Zero, unit, coinitial, collinear (parallel), equal, negative vectors.

> **🧠 Mnemonic — Types of vectors**
> **Zebras Usually Climb Cliffs Easily, Nimbly**
> Zero; Unit; Coinitial; Collinear; Equal; Negative
> *Why it sticks:* six animals, six types.

### 5.3 Position vector; components; addition; scalar multiplication; section formula

**Key facts**
1. AB = OB − OA; triangle law; a + b with parallelogram law.
2. Section formula (internal, m:n): r = (m b + n a)/(m + n); midpoint (a + b)/2; external: (m b − n a)/(m − n).

**Worked example.** P(1,2,3), Q(3,4,5): midpoint (2,3,4); |PQ| = √12.

### 5.4 Scalar (dot) product; projection

**Rule.** a·b = |a||b|cosθ = a₁b₁ + a₂b₂ + a₃b₃; projection of a on b = a·b/|b|.

**Key facts**
1. a ⊥ b iff a·b = 0; i·i = 1, i·j = 0.

**Worked example.** a = (1,2,2), b = (2,−1,1): a·b = 2 − 2 + 2 = 2; |a| = 3, |b| = √6; cosθ = 2/(3√6).

### 5.5 Vector (cross) product

**Rule.** a×b = |a||b|sinθ n̂ = det[[i,j,k],[a₁,a₂,a₃],[b₁,b₂,b₃]].

**Key facts**
1. a×b = −b×a; a ∥ b iff a×b = 0; area of parallelogram = |a×b|; area of triangle = ½|a×b|.

**Worked example.** a = i + j, b = j + k: a×b = i(1·1 − 0·1) − j(1·1 − 0·0) + k(1·1 − 0·1) = i − j + k.

**Common errors**
- Treating a×b as commutative.

### 5.6 Scalar triple product and its geometrical interpretation

**Rule.** [a b c] = a·(b×c) = det of the three rows.

**Key facts**
1. Volume of the parallelepiped = |[a b c]|; tetrahedron = ⅙|[a b c]|; coplanar iff [a b c] = 0; cyclic permutation preserves the value.

**Worked example.** a = (1,0,0), b = (0,1,0), c = (0,0,1): [a b c] = 1.

---

## Unit 6 — Three-Dimensional Geometry (Section B)

### 6.1 Direction cosines and ratios of a line joining two points

**Key facts**
1. Direction ratios of PQ: (x₂−x₁, y₂−y₁, z₂−z₁); dc's = ratios/√(Σ).

### 6.2 Equation of a line in space

**Rule.** Vector: r = a + λb; Cartesian: (x−x₁)/a = (y−y₁)/b = (z−z₁)/c; through two points: (x−x₁)/(x₂−x₁) = ….

### 6.3 Angle between two lines; coplanar and skew lines

**Rule.** cosθ = |a₁a₂ + b₁b₂ + c₁c₂|/(√Σ₁√Σ₂); perpendicular if the dot product of direction ratios = 0; parallel if proportional.

**Key facts**
1. Skew lines: neither parallel nor intersecting; coplanar if (a₂ − a₁)·(b₁×b₂) = 0.

### 6.4 Shortest distance between two lines

**Rule.** Skew: d = |(a₂ − a₁)·(b₁×b₂)|/|b₁×b₂|; parallel: d = |(a₂ − a₁)×b|/|b|.

**Worked example.** r = (i + j) + λ(2i − j + k), r = (2i + j − k) + μ(3i − 5j + 2k): b₁×b₂ = (−2+5, −(4−3), −10+3) = (3,−1,−7); (a₂−a₁) = (1,0,−1); dot = 3 + 7 = 10; |b₁×b₂| = √59; d = 10/√59.

### 6.5 Equation of a plane

**Rule.** Normal form r·n̂ = d (lx + my + nz = p); through a point and normal: a(x−x₁) + b(y−y₁) + c(z−z₁) = 0; through three points: determinant = 0; intercept form x/a + y/b + z/c = 1.

**Worked example.** Plane through (1,0,0), (0,2,0), (0,0,3): x/1 + y/2 + z/3 = 1.

### 6.6 Angle between planes; line and plane; distance of a point from a plane

**Rule.** cosθ = |n₁·n₂|/(|n₁||n₂|) for planes; sinφ = |b·n|/(|b||n|) for a line and plane; d = |ax₁ + by₁ + cz₁ + d|/√(a²+b²+c²).

**Worked example.** Distance of (1,2,3) from x + 2y + 2z − 3 = 0: |1 + 4 + 6 − 3|/3 = 8/3.

**Common errors**
- Using cosθ for the line–plane angle.

> **🧠 Mnemonic — Angle formulas in 3-D**
> **LL-cos, PP-cos, LP-sin**
> Line–line: cos with direction ratios; Plane–plane: cos with normals; Line–plane: sin
> *Why it sticks:* only the mixed pair uses sine.

---

## Unit 7B — Applications of Integrals (Section B)

### 7B.1 Area of bounded regions

**Rule.** See 3.4; sketch the region, find intersection points, choose vertical or horizontal strips.

**Worked example.** Area bounded by y² = 4x and y = x: intersections x = 0, 4; area = ∫₀⁴(2√x − x)dx = [4x^{3/2}/3 − x²/2]₀⁴ = 32/3 − 8 = 8/3.

### 7B.2 Area between a curve and a line, or between two curves

**Rule.** A = ∫ₐᵇ|f(x) − g(x)|dx; for y as a function of x with limits on y: A = ∫|x₂ − x₁|dy.

**Worked example.** Area under y = x² and y = 2x: x = 0, 2: ∫₀²(2x − x²)dx = 4 − 8/3 = 4/3.

**Common errors**
- Not splitting the integral where curves cross.

---

## Unit 7C — Application of Calculus in Commerce & Economics (Section C)

### 7C.1 Cost function — total, average and marginal cost

**Definition.** **Total cost** C(x) = fixed + variable; **average cost** AC = C(x)/x; **marginal cost** MC = dC/dx (cost of one more unit).

**Worked example.** C(x) = 0.1x³ − 2x² + 15x + 1000: MC = 0.3x² − 4x + 15; at x = 10: MC = 30 − 40 + 15 = 5.

### 7C.2 Revenue function — total, average, marginal revenue

**Definition.** R(x) = p·x; AR = R/x = p (demand); MR = dR/dx.

**Worked example.** p = 20 − 0.5x: R = 20x − 0.5x²; MR = 20 − x; at x = 8: 12.

### 7C.3 Profit function and profit maximisation

**Rule.** P = R − C; maximise: P′ = 0 (MR = MC) and P″ < 0.

**Worked example.** R = 20x − x², C = 4x + 10: P = 16x − x² − 10; P′ = 16 − 2x = 0, x = 8; P″ = −2 < 0; P(8) = 16·8 − 64 − 10 = 54.

### 7C.4 Break-even point and graphical interpretation

**Definition.** **Break-even** is where R = C (profit zero).

**Key facts**
1. Linear: C = a + bx, R = px: x = a/(p − b).
2. Graph: lines C and R cross at the break-even point; loss region before, profit after.

**Worked example.** C = 2000 + 5x, R = 10x: x = 2000/5 = 400 units.

### 7C.5 Relationship between marginal cost and average cost

**Key facts**
1. d(AC)/dx = (MC − AC)/x; at minimum AC, MC = AC; AC falls when MC < AC and rises when MC > AC.

### 7C.6 Elasticity of demand

**Definition.** Price elasticity of demand: e_d = −(p/x)(dx/dp) = −(dx/dp)(p/x).

**Key facts**
1. |e_d| > 1 elastic; = 1 unitary; < 1 inelastic.
2. Revenue rises with price if inelastic; MR = p(1 − 1/e_d).

**Worked example.** x = 100 − 2p at p = 20: x = 60; dx/dp = −2; e_d = 2 × 20/60 = 2/3 (inelastic).

> **🧠 Mnemonic — Reading elasticity**
> **Greater than 1: Elastic — price changes matter**
> |e|>1 elastic; |e|=1 unitary; |e|<1 inelastic
> *Why it sticks:* "Elastic stretches beyond 1".

**Common errors**
- Forgetting the negative sign so e_d comes out negative.

---

## Unit 8 — Linear Regression (Section C)

### 8.1 Lines of regression of y on x and x on y

**Rule.** y on x: y − ȳ = b_yx(x − x̄); x on y: x − x̄ = b_xy(y − ȳ).

**Key facts**
1. Both lines pass through (x̄, ȳ), found by solving the two equations.

### 8.2 Regression coefficients and properties

**Rule.** b_yx = r σ_y/σ_x = [nΣxy − ΣxΣy]/[nΣx² − (Σx)²]; b_xy = r σ_x/σ_y.

**Key facts**
1. b_yx · b_xy = r²; r has the same sign as both coefficients; both coefficients have the same sign.
2. AM of coefficients ≥ |r|; if one coefficient > 1, the other < 1.
3. Unaffected by shift of origin, affected by scale.

**Worked example.** b_yx = 0.8, b_xy = 0.5: r = √0.4 = 0.632 (positive).

### 8.3 Angle between regression lines

**Rule.** tanθ = [(1 − r²)/r]·[σ_xσ_y/(σ_x² + σ_y²)]; r = 0 gives perpendicular; r = ±1 gives coincident.

### 8.4 Karl Pearson's coefficient of correlation

**Rule.** r = Cov(x,y)/(σ_xσ_y) = [nΣxy − ΣxΣy]/√{[nΣx² − (Σx)²][nΣy² − (Σy)²]}; −1 ≤ r ≤ 1.

**Worked example.** n = 5, Σx = 15, Σy = 20, Σxy = 66, Σx² = 55, Σy² = 86: numerator 5·66 − 15·20 = 30; denominator √[(275 − 225)(430 − 400)] = √1500 = 38.7; r = 0.775.

### 8.5 Rank correlation

**Rule.** ρ = 1 − 6Σd²/[n(n² − 1)], d = difference of ranks.

**Worked example.** n = 5, Σd² = 4: ρ = 1 − 24/120 = 0.8.

**Common errors**
- Using this formula with tied ranks without the correction.

---

## Unit 9 — Linear Programming (Section C)

### 9.1 Formulation of an LPP

**Key facts**
1. Define decision variables, objective function Z = ax + by (max or min), constraints (linear inequalities), non-negativity x, y ≥ 0.

### 9.2 Terminology

**Key facts**
1. Objective function; constraints; feasible region (all constraints satisfied); infeasible; feasible solution; optimal solution.

### 9.3 Graphical solution; corner-point method; bounded and unbounded regions

**Rule.** Shade the feasible region; find its corner points; evaluate Z; for a bounded region the max/min is at a corner; for an unbounded region, check whether the half-plane Z < M (max) or Z > m (min) has a common point with the feasible region.

**Worked example.** Max Z = 3x + 2y; x + y ≤ 4, x ≤ 3, x, y ≥ 0. Corners: (0,0)→0, (3,0)→9, (3,1)→11, (0,4)→8. Max Z = 11 at (3,1).

**Common errors**
- Evaluating Z at non-corner points or missing intersection points.

> **🧠 Mnemonic — LPP method**
> **F-S-C-E-A: Formulate, Sketch, Corners, Evaluate, Answer**
> F — formulate; S — sketch the region; C — find corner points; E — evaluate Z; A — state the answer
> *Why it sticks:* five steps in order.

### 9.4 Manufacturing, diet, transportation and allocation problems

**Key facts**
1. Manufacturing: maximise profit given machine-hour limits. Diet: minimise cost subject to minimum nutrient. Transportation: minimise shipping cost subject to supply/demand. Allocation: assign resources.

**Worked example.** Diet: min Z = 4x + 3y subject to x + y ≥ 4, 2x + y ≥ 6, x, y ≥ 0: corners (0,6)→18, (2,2)→14, (4,0)→16. Min Z = 14 at (2,2) (region unbounded, confirm half-plane 4x + 3y < 14 has no feasible point).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Properties of an equivalence relation | RST | R — Reflexive; S — Symmetric; T — Transitive |
| 2 | Principal value ranges | Sin & Cosec: −π/2 to π/2; Cos & Sec: 0 to π; Tan: −π/2 to π/2; Cot: 0 to π | Sin, tan, cosec → (−π/2, π/2) (the "S-T-C" bunch); cos, cot, sec → (0, π) |
| 3 | Types of matrix | RC-SD-SIZ | R — Row; C — Column; S — Square; D — Diagonal; S — Scalar; I — Identity; Z — Zero |
| 4 | Derivatives of inverse trigonometric functions | co- functions are negative | sin⁻¹ +, cos⁻¹ −; tan⁻¹ +, cot⁻¹ −; sec⁻¹ +, cosec⁻¹ − |
| 5 | ILATE for choosing u in integration by parts | ILATE | I — Inverse trig; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 6 | Steps for a linear ODE | P-IF-Q-C | P — read P; IF — compute e^{∫P}; Q — integrate Q·IF; C — add the constant |
| 7 | Bayes steps | PLT-D: Prior, Likelihood, Total, Divide | P — prior P(Eᵢ); L — likelihood P(A/Eᵢ); T — total probability (sum); D — divide |
| 8 | Types of vectors | Zebras Usually Climb Cliffs Easily, Nimbly | Zero; Unit; Coinitial; Collinear; Equal; Negative |
| 9 | Angle formulas in 3-D | LL-cos, PP-cos, LP-sin | Line–line: cos with direction ratios; Plane–plane: cos with normals; Line–plane: sin |
| 10 | Reading elasticity | Greater than 1: Elastic — price changes matter | /e/>1 elastic; /e/=1 unitary; /e/<1 inelastic |
| 11 | LPP method | F-S-C-E-A: Formulate, Sketch, Corners, Evaluate, Answer | F — formulate; S — sketch the region; C — find corner points; E — evaluate Z; A — state the answer |

---
## Sources
- ISC Mathematics Class 12 (O.P. Malhotra, S.K. Gupta, Anubhuti Gangal, S. Chand); Understanding ISC Mathematics Class 12 (M.L. Aggarwal, Avichal); NCERT Mathematics Part I & II, Class XII.
- Parent syllabus files: `../CISCE_Class-12_Science-PCM.md` (3.3) and `../CISCE_Class-12_Commerce.md` (3.6).
