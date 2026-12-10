---
notes_for: school|IB-India|Class-11
board: IB-India
level: Class 11 (IB Diploma Programme, Year 1)
subject: Mathematics - Analysis and Approaches (AA), HL/SL
textbook: Mathematics: Analysis and Approaches HL (OUP, 2019); Mathematics: Analysis and Approaches HL (Haese, 2019); Mathematics for the IB Diploma: Analysis and Approaches HL (Hodder, 2019)
session: 2026-27
mnemonic_count: 35
last_written: 2026-10-09
---

# IB-India Class 11 — Mathematics: Analysis and Approaches: Complete Study Notes
*Based on the syllabus in `../IB-India_Class-11_Science-PCM.md` (section 3.3) · IB Diploma Programme*

## How to use these notes
The five content topics (Number and algebra, Functions, Geometry and trigonometry, Statistics and probability, Calculus) are written as Units 1 to 5. Every sub-topic named in the parent syllabus has its own heading; where the syllabus lists several items in one cell, each is given its own heading. The syllabus table is the AA HL list; items that are Higher Level only in the guide are marked (HL) where known. Mnemonic blocks carry the brain icon and are decoded line by line; all are collected in the Mnemonics Master List at the end. A graphic display calculator (GDC) is required for Paper 2, so answers say "use the GDC" in places but the method is always shown.
> ⚠️ Unverified — The IB subject guide is restricted to the Programme Resource Centre. Sub-topic names follow the parent syllabus file (drawn from public subject briefs). The exact SL/HL boundary of individual sub-topics and the formula-booklet contents should be confirmed against the current guide. Assessment: Paper 1 (no calculator), Paper 2 (GDC), Paper 3 (HL only) and the Mathematical Exploration are described in the parent syllabus section 3.3.

---

## Unit 1 — Number and algebra

### 1.1 Sequences and series

**Definition.** A **sequence** is an ordered list of terms uₙ. A **series** is the sum of terms. An **arithmetic sequence** has a constant difference d; a **geometric sequence** has a constant ratio r.

**Key facts**
1. Arithmetic: each term is the previous plus d. Geometric: each term is the previous times r.
2. A geometric series converges when −1 < r < 1, and then the sum to infinity exists.
3. Sigma notation Σ writes sums compactly. Compound interest is geometric growth.

**Rules / formulas**
- Arithmetic: uₙ = u₁ + (n − 1)d ; Sₙ = (n/2)[2u₁ + (n − 1)d] = (n/2)(u₁ + uₙ). Geometric: uₙ = u₁rⁿ⁻¹ ; Sₙ = u₁(1 − rⁿ)/(1 − r) ; S∞ = u₁/(1 − r) for the absolute value of r below 1.

**Worked example**
Find the sum of the first 20 terms of 3, 7, 11, …
u₁ = 3, d = 4. S₂₀ = (20/2)[2(3) + 19(4)] = 10(6 + 76) = 820.

**Common errors**
- Using the geometric sum formula for an arithmetic series.
- Using S∞ when the absolute value of r is not below 1.

> **🧠 Mnemonic — the two sequence types**
> **Arithmetic Adds, Geometric Grows by multiplying**
> Arithmetic — Adds a common difference d
> Geometric — Gets multiplied by a common ratio r
> *Why it sticks:* Initial letters tell you the operation.

### 1.2 Exponents and logarithms

**Definition.** The **logarithm** log_a b is the power to which a must be raised to give b: aˣ = b ⇔ x = log_a b, for a > 0, a ≠ 1, b > 0. **ln** is the logarithm to base e.

**Key facts**
1. log_a 1 = 0 and log_a a = 1. Logs and exponentials are inverse functions.
2. Domain: log arguments must be positive.

**Rules / formulas**
- aᵐ × aⁿ = aᵐ⁺ⁿ ; aᵐ/aⁿ = aᵐ⁻ⁿ ; (aᵐ)ⁿ = aᵐⁿ ; a⁻ⁿ = 1/aⁿ ; a^(1/n) = ⁿ√a. log(xy) = log x + log y ; log(x/y) = log x − log y ; log xᵐ = m log x ; log_a b = log_c b / log_c a.

**Worked example**
Solve 2^(x+1) = 20.
x + 1 = log₂ 20 = ln 20 ÷ ln 2 = 4.32. So x = 3.32.

**Common errors**
- Writing log(x + y) = log x + log y.
- Forgetting to check that solutions keep every log argument positive.

> **🧠 Mnemonic — the three log laws**
> **Plus, Minus, Multiply**
> Product becomes Plus
> Quotient becomes Minus
> Power becomes Multiply (pulled down in front)
> *Why it sticks:* Matches the order of the laws in the rules above.

### 1.3 Binomial theorem

**Definition.** The **binomial theorem** expands (a + b)ⁿ as a sum of terms with binomial coefficients ⁿCᵣ.

**Key facts**
1. The general term is the (r + 1)th term. Coefficients form Pascal's triangle.
2. (HL) For rational n, |x| < 1: (1 + x)ⁿ = 1 + nx + n(n − 1)x²/2! + n(n − 1)(n − 2)x³/3! + …

**Rules / formulas**
- (a + b)ⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ (r = 0 to n) ; ⁿCᵣ = n!/[r!(n − r)!] ; T_(r+1) = ⁿCᵣ aⁿ⁻ʳ bʳ.

**Worked example**
Find the coefficient of x³ in (2 + x)⁵.
T₄ = ⁵C₃ 2² x³ = 10 × 4 x³ = 40x³. Coefficient = 40.
For (1 + x)⁻²: n(n − 1)/2! = (−2)(−3)/2 = 3, so (1 + x)⁻² = 1 − 2x + 3x² − …

**Common errors**
- Confusing the term number with r; the (r + 1)th term uses r.
- Using the infinite expansion without checking |x| < 1.

> **🧠 Mnemonic — how the powers move**
> **a goes Down, b goes Up, total stays n**
> a goes Down — power of a falls from n to 0
> b goes Up — power of b rises from 0 to n
> total stays n — the powers add to n in every term
> *Why it sticks:* A seesaw on the powers.

### 1.4 Proof — direct, contradiction, counterexample, induction

**Definition.** A **proof** is a logical argument showing a statement is always true. Methods: direct proof, proof by contradiction, disproof by counterexample, and proof by mathematical induction.

**Key facts**
1. Direct: start from known facts and deduce the result. Contradiction: assume the opposite and reach an impossibility. Counterexample: a single case disproves a universal claim. Induction: prove a base case and an inductive step.
2. Induction structure: prove true for n = 1; assume true for n = k; show true for n = k + 1; conclude true for all positive integers n.

**Worked example**
Prove by induction that 1 + 2 + … + n = n(n + 1)/2.
Base: n = 1 gives 1 = 1(2)/2 = 1.
Assume 1 + … + k = k(k + 1)/2. Then 1 + … + k + (k + 1) = k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2, which is the formula with n = k + 1.
Therefore, true for n = 1, and true for k implies true for k + 1, so true for all positive integers n.

**Common errors**
- Forgetting the base case.
- Omitting the concluding sentence that the IB mark scheme expects.

> **🧠 Mnemonic — induction steps**
> **BASC**
> B — Base case
> A — Assume true for k
> S — Show true for k + 1
> C — Conclude for all n
> *Why it sticks:* Like dominoes: the first falls, each one knocks over the next.

### 1.5 Complex numbers — Cartesian, modulus–argument and Euler forms

**Definition.** A **complex number** is z = a + bi with i² = −1. The **modulus** is the distance from the origin, and the **argument** is the angle from the positive real axis.

**Key facts**
1. Conjugate z* = a − bi ; z z* is real and equals the square of the modulus.
2. Polar (modulus-argument) form: z = r(cosθ + i sinθ) = r cisθ. Euler form: z = reⁱᶿ.
3. The Argand diagram plots a as horizontal and b as vertical.

**Rules / formulas**
- modulus r = √(a² + b²) ; arg θ = arctan(b/a) adjusted for the quadrant ; z₁z₂ = r₁r₂ cis(θ₁ + θ₂) ; z₁/z₂ = (r₁/r₂) cis(θ₁ − θ₂).

**Worked example**
Write 1 + i√3 in polar and Euler forms.
r = √(1 + 3) = 2. Quadrant I, tanθ = √3, θ = π/3. So z = 2 cis(π/3) = 2e^(iπ/3).

**Common errors**
- Taking the principal argument from arctan(b/a) without checking the quadrant.
- Forgetting that complex roots of real polynomials come in conjugate pairs.

> **🧠 Mnemonic — product of complex numbers**
> **Moduli Multiply, Arguments Add**
> Moduli Multiply — r₁r₂
> Arguments Add — θ₁ + θ₂
> *Why it sticks:* The initials M and A repeat in each half.

### 1.6 De Moivre's theorem

**Definition.** **De Moivre's theorem**: for integer n, [r(cosθ + i sinθ)]ⁿ = rⁿ(cos nθ + i sin nθ).

**Key facts**
1. Equivalent Euler form: (reⁱᶿ)ⁿ = rⁿeⁱⁿᶿ.
2. The n distinct nth roots of a complex number are equally spaced by 2π/n on a circle.
3. Used to derive multiple-angle identities such as cos 3θ.

**Rules / formulas**
- z^(1/n) roots: r^(1/n) cis[(θ + 2πk)/n] for k = 0, 1, …, n − 1.

**Worked example**
Evaluate (1 + i)⁸.
1 + i = √2 cis(π/4). (1 + i)⁸ = (√2)⁸ cis(8π/4) = 16 cis(2π) = 16.

**Common errors**
- Forgetting the +2πk term when finding roots.
- Applying De Moivre without writing the number in polar form first.

> **🧠 Mnemonic — nth roots**
> **n roots, n equal slices**
> n roots — exactly n distinct nth roots
> equal slices — they sit 2π/n apart on a circle of radius r^(1/n)
> *Why it sticks:* Cut a pizza into n equal slices.

### 1.7 Systems of linear equations

**Definition.** A **system of linear equations** is a set of linear equations in the same unknowns. A **solution** satisfies all of them.

**Key facts**
1. Three equations in three unknowns represent three planes: unique solution (meet at a point), infinitely many (share a line or coincide), or none (inconsistent).
2. Methods: elimination, substitution, row reduction and the GDC's matrix or polynomial solver.

**Worked example**
Solve x + y + z = 6 ; x − y + z = 2 ; 2x + y − z = 1.
Adding the first two: 2x + 2z = 8, so x + z = 4. Subtracting: 2y = 4, so y = 2.
Substitute into the third: 2x + 2 − z = 1, so 2x − z = −1. Add to x + z = 4: 3x = 3, x = 1, then z = 3.
Check: 1 + 2 + 3 = 6 ; 1 − 2 + 3 = 2 ; 2 + 2 − 3 = 1.

**Common errors**
- Not checking for dependent or inconsistent systems; a zero row with non-zero right side means no solution.
- Dropping a sign when subtracting equations.

### 1.8 Partial fractions

**Definition.** **Partial fractions** rewrite a rational expression as a sum of simpler fractions with linear or quadratic denominators.

**Key facts**
1. Distinct linear factors: A/(x − a) + B/(x − b). Repeated factor: A/(x − a) + B/(x − a)². Irreducible quadratic: (Bx + C)/(x² + px + q).
2. If the degree of the numerator is not smaller than that of the denominator, divide first.

**Worked example**
Write (3x + 5)/[(x + 1)(x + 2)] in partial fractions.
(3x + 5) = A(x + 2) + B(x + 1). At x = −1: 2 = A. At x = −2: −1 = −B, so B = 1.
Result: 2/(x + 1) + 1/(x + 2). Check x = 0: 5/2 = 2 + 1/2.

**Common errors**
- Using partial fractions on an improper fraction without dividing first.
- Forgetting the squared term for a repeated factor.

### 1.9 Solutions of polynomial equations

**Definition.** A **polynomial equation** of degree n has exactly n roots in the complex numbers, counted with multiplicity (fundamental theorem of algebra).

**Key facts**
1. If a polynomial has real coefficients, non-real roots occur in conjugate pairs.
2. Roots can be found by factorising, using the factor theorem, or by the GDC.

**Worked example**
Solve x³ − 3x² + 4x − 2 = 0.
x = 1 is a root (1 − 3 + 4 − 2 = 0). Dividing: (x − 1)(x² − 2x + 2) = 0. Then x = (2 ± √(4 − 8))/2 = 1 ± i.
Roots: 1, 1 + i, 1 − i.

**Common errors**
- Giving only the real roots when the question asks for all roots.
- Missing multiplicity: a repeated root counts twice.

---

## Unit 2 — Functions

### 2.1 Function notation, domain, range, composite and inverse functions

**Definition.** A **function** f assigns each input in the **domain** exactly one output in the **range**. A **composite** (f∘g)(x) = f(g(x)). An **inverse** f⁻¹ undoes f.

**Key facts**
1. f⁻¹ exists only if f is one-to-one (passes the horizontal line test); domain of f⁻¹ = range of f.
2. The graph of f⁻¹ is the reflection of f in y = x. (f∘f⁻¹)(x) = x.

**Worked example**
Find the inverse of f(x) = 2x − 3.
Write y = 2x − 3, swap: x = 2y − 3, solve: y = (x + 3)/2. So f⁻¹(x) = (x + 3)/2.
For f(x) = x², restrict the domain to x ≥ 0 so that f⁻¹(x) = √x.

**Common errors**
- Writing f⁻¹(x) as 1/f(x); the inverse is a function, not a reciprocal.
- Forgetting that composition is not commutative.

> **🧠 Mnemonic — finding an inverse**
> **Swap, then Solve**
> Swap — interchange x and y
> Solve — rearrange for y
> *Why it sticks:* Two actions, always in this order.

### 2.2 Quadratic, rational, exponential and logarithmic functions

**Definition.** A **quadratic** is f(x) = ax² + bx + c. A **rational function** is a ratio of polynomials. **Exponential** functions have the variable in the power; **logarithmic** functions are their inverses.

**Key facts**
1. Quadratic forms: standard ax² + bx + c ; vertex a(x − h)² + k ; factored a(x − p)(x − q). Vertex at x = −b/(2a).
2. Rational (ax + b)/(cx + d): vertical asymptote x = −d/c, horizontal y = a/c.
3. Exponential aˣ: horizontal asymptote y = 0, passes through (0, 1). Logarithm: vertical asymptote x = 0, passes through (1, 0).

**Rules / formulas**
- Δ = b² − 4ac ; roots x = [−b ± √Δ]/(2a).

**Worked example**
Find the vertex and roots of x² − 6x + 5.
Complete the square: (x − 3)² − 4, vertex (3, −4). Roots: (x − 1)(x − 5) = 0, so x = 1 and x = 5.

**Common errors**
- Forgetting that the logarithm graph is only defined for x > 0.
- Mis-signing the vertex from (x − h)².

> **🧠 Mnemonic — discriminant**
> **Positive: two, Zero: touch, Negative: none**
> Positive — two real roots
> Zero — one repeated root (touches the axis)
> Negative — no real roots
> *Why it sticks:* A one-line rhyme for the three cases.

### 2.3 Transformations of graphs

**Definition.** A **transformation** changes a graph by translation, stretch or reflection.

**Key facts**
1. y = f(x) + k: up k. y = f(x − h): right h. y = af(x): vertical stretch factor a. y = f(bx): horizontal stretch factor 1/b. y = −f(x): reflect in x-axis. y = f(−x): reflect in y-axis.
2. Apply transformations in a consistent order; stretches and translations do not always commute.

**Worked example**
Describe y = 2(x − 3)² + 1 from y = x².
Translate right 3, stretch vertically by factor 2, translate up 1.

**Common errors**
- Moving the wrong way for a horizontal shift: f(x + 3) moves left.
- Applying a horizontal stretch factor b instead of 1/b.

> **🧠 Mnemonic — inside versus outside the function**
> **Inside is Opposite, Outside is Obvious**
> Inside — changes to x do the opposite of what they appear (x + 3 moves left)
> Outside — changes to y do as expected (+ 3 moves up)
> *Why it sticks:* Remember which side the bracket is on.

### 2.4 Polynomial factor and remainder theorems

**Definition.** The **remainder theorem**: when f(x) is divided by (x − a) the remainder is f(a). The **factor theorem**: (x − a) is a factor of f(x) if and only if f(a) = 0.

**Key facts**
1. For a divisor (ax − b), evaluate f(b/a).
2. Use the theorem to find roots then factor by division.

**Worked example**
Factorise f(x) = x³ − 2x² − 5x + 6 and find the remainder when x³ + 2x + 1 is divided by x − 2.
f(1) = 0, so (x − 1) is a factor; f(3) = 0 and f(−2) = 0. So f(x) = (x − 1)(x − 3)(x + 2).
Remainder: 2³ + 2(2) + 1 = 13.

**Common errors**
- Evaluating f(−a) for a factor (x − a).
- Dividing by (2x − 1) and using f(1) instead of f(1/2).

### 2.5 Sums and products of roots

**Definition.** For a polynomial with roots α, β, …, the **sums and products of roots** are related to the coefficients by Vieta's formulas.

**Key facts**
1. Quadratic ax² + bx + c: α + β = −b/a ; αβ = c/a.
2. Cubic ax³ + bx² + cx + d: Σα = −b/a ; Σαβ = c/a ; αβγ = −d/a. Signs alternate starting with minus.

**Worked example**
The roots of x² − 5x + 3 are α and β. Find α² + β².
α + β = 5, αβ = 3. α² + β² = (α + β)² − 2αβ = 25 − 6 = 19.

**Common errors**
- Getting the sign of the sum wrong (it is −b/a).
- Trying to solve for the roots when only symmetric expressions are needed.

> **🧠 Mnemonic — sign pattern**
> **Minus, Plus, Minus**
> −b/a for the sum of roots
> +c/a for the sum of pairs
> −d/a for the product of three
> *Why it sticks:* Signs alternate with the coefficient position.

### 2.6 Odd and even functions

**Definition.** A function is **even** if f(−x) = f(x) (symmetric about the y-axis) and **odd** if f(−x) = −f(x) (180° rotational symmetry about the origin).

**Key facts**
1. Even: x², cos x, |x|. Odd: x³, sin x, tan x.
2. Products: even × even = even, odd × odd = even, even × odd = odd.

**Worked example**
Is f(x) = x³ − x odd or even?
f(−x) = (−x)³ − (−x) = −x³ + x = −f(x). So f is odd.

**Common errors**
- Assuming every function is either odd or even; most are neither.

> **🧠 Mnemonic — trig parity**
> **Even Cosine, Odd Sine and Tangent**
> Even — cos x
> Odd — sin x and tan x
> *Why it sticks:* Cosine mirrors across the y-axis; sine and tangent flip.

### 2.7 Self-inverse functions

**Definition.** A function is **self-inverse** if f = f⁻¹, equivalently f(f(x)) = x. Its graph is symmetric about y = x.

**Key facts**
1. Examples: f(x) = 1/x, f(x) = a − x, and f(x) = (ax + b)/(cx − a).

**Worked example**
Show f(x) = (2x + 3)/(x − 2) is self-inverse.
f(f(x)) = [2(2x + 3)/(x − 2) + 3] ÷ [(2x + 3)/(x − 2) − 2] = (4x + 6 + 3x − 6) ÷ (2x + 3 − 2x + 4) = 7x/7 = x.

**Common errors**
- Confusing self-inverse with even; f(−x) = f(x) is a different property.

### 2.8 Graphs of reciprocals, moduli and rational functions

**Definition.** The graph of y = 1/f(x) is built from y = f(x); y = |f(x)| reflects negative parts in the x-axis; a rational function is a ratio of polynomials.

**Key facts**
1. y = 1/f: zeros of f give vertical asymptotes; maxima of f give minima of 1/f; invariant points where f = ±1. y = |f(x)|: parts below the x-axis flip upward. y = f(|x|): the right-hand part is reflected into the left.
2. Rational functions: find vertical asymptotes (denominator zero), horizontal or oblique asymptotes (by degree or division), intercepts.

**Worked example**
Sketch f(x) = (x + 1)/(x − 2).
Vertical asymptote x = 2. As x → ±∞, f → 1, so y = 1. Intercepts: x = −1 and y = −1/2.

**Common errors**
- Confusing |f(x)| with f(|x|).
- Putting an asymptote through a point of the curve.

> **🧠 Mnemonic — reciprocal rule**
> **Zeros become walls**
> Zeros of f — become vertical asymptotes (walls) of 1/f
> Large values — become values near zero
> *Why it sticks:* A zero in the denominator is a wall the graph cannot cross.

---

## Unit 3 — Geometry and trigonometry

### 3.1 3-D coordinate geometry

**Definition.** **3-D coordinate geometry** works with points (x, y, z) in space: distances, midpoints, and the volumes and surface areas of solids.

**Rules / formulas**
- d = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²] ; midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2, (z₁ + z₂)/2) ; pyramid and cone V = ⅓Ah ; sphere V = (4/3)πr³, A = 4πr² ; cone curved area = πrl.

**Worked example**
Find the distance between A(1, 2, 3) and B(4, 6, 15).
d = √(3² + 4² + 12²) = √169 = 13.

**Common errors**
- Forgetting the z-term.
- Mixing the slant height with the vertical height of a cone.

> **🧠 Mnemonic — solid volumes**
> **One-third pyramids and cones, four-thirds sphere**
> ⅓ — cone and pyramid
> 4/3 — sphere
> *Why it sticks:* Count thirds and four-thirds of the base times height or πr³.

### 3.2 Sine and cosine rules

**Definition.** The **sine rule** and **cosine rule** solve non-right triangles.

**Key facts**
1. Sine rule on an angle-opposite-side pair. Cosine rule when given two sides and the included angle (SAS) or three sides (SSS).
2. The ambiguous case (SSA) can give two triangles.

**Rules / formulas**
- a/sinA = b/sinB = c/sinC ; c² = a² + b² − 2ab cosC ; area = ½ab sinC.

**Worked example**
In a triangle a = 7, b = 9, C = 60°. Find c.
c² = 49 + 81 − 2(7)(9)cos60° = 130 − 63 = 67, so c = 8.19.

**Common errors**
- Setting the calculator to radians for degree data.
- Missing the second solution in the ambiguous case.

> **🧠 Mnemonic — choosing the rule**
> **Pair means Sine, SAS or SSS means Cosine**
> Pair — a known angle with its opposite side: sine rule
> SAS or SSS — cosine rule
> *Why it sticks:* Check what you are given before choosing.

### 3.3 Radian measure, arc length and sector area

**Definition.** One **radian** is the angle subtended at the centre by an arc equal in length to the radius. π rad = 180°.

**Rules / formulas**
- s = rθ ; A_sector = ½r²θ ; A_segment = ½r²(θ − sinθ) (θ in radians) ; degrees to radians: multiply by π/180.

**Worked example**
Find the arc length and sector area for r = 6, θ = 2π/3.
s = 6 × 2π/3 = 4π ≈ 12.6. A = ½ × 36 × 2π/3 = 12π ≈ 37.7.

**Common errors**
- Using degrees in s = rθ.

> **🧠 Mnemonic — common angles**
> **Six, Four, Three, Two**
> π/6 = 30°
> π/4 = 45°
> π/3 = 60°
> π/2 = 90°
> *Why it sticks:* The denominators 6, 4, 3, 2 count down while the angle grows.

### 3.4 Unit circle and trigonometric identities

**Definition.** On the **unit circle**, the point at angle θ is (cosθ, sinθ). tanθ = sinθ/cosθ.

**Key facts**
1. Exact values: sin 30° = ½, cos 60° = ½, sin 45° = cos 45° = √2/2, sin 60° = cos 30° = √3/2, tan 45° = 1.
2. (HL) secθ = 1/cosθ, cosecθ = 1/sinθ, cotθ = 1/tanθ.

**Rules / formulas**
- sin²θ + cos²θ = 1 ; 1 + tan²θ = sec²θ ; 1 + cot²θ = cosec²θ ; sin(π − θ) = sinθ ; cos(π − θ) = −cosθ.

**Worked example**
Given sinθ = 3/5 with θ obtuse, find cosθ.
cos²θ = 1 − 9/25 = 16/25; θ is in quadrant II, so cosθ = −4/5.

**Common errors**
- Forgetting the sign for the quadrant.

> **🧠 Mnemonic — signs by quadrant**
> **All Students Take Calculus**
> All — quadrant I: all positive
> Students — II: sine positive
> Take — III: tangent positive
> Calculus — IV: cosine positive
> *Why it sticks:* The standard counter-clockwise CAST diagram.

### 3.5 Compound-angle and double-angle identities

**Definition.** **Compound-angle identities** give trig functions of A ± B; **double-angle identities** are the special case A = B.

**Rules / formulas**
- sin(A ± B) = sinA cosB ± cosA sinB ; cos(A ± B) = cosA cosB ∓ sinA sinB ; tan(A ± B) = (tanA ± tanB)/(1 ∓ tanA tanB) ; sin2θ = 2sinθ cosθ ; cos2θ = cos²θ − sin²θ = 2cos²θ − 1 = 1 − 2sin²θ ; tan2θ = 2tanθ/(1 − tan²θ).

**Worked example**
Find the exact value of sin 75°.
sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(½) = (√6 + √2)/4 ≈ 0.966.

**Common errors**
- Writing sin(A + B) = sinA + sinB.
- Missing the sign flip in the cosine formula.

> **🧠 Mnemonic — sign rule for compound angles**
> **Sin Same, Cos Contrary**
> Sin Same — sin(A + B) keeps the plus
> Cos Contrary — cos(A + B) uses the opposite sign, minus
> *Why it sticks:* One word each for the sine and cosine rule.

### 3.6 Inverse trigonometric functions

**Definition.** The **inverse trig functions** arcsin, arccos, arctan return the angle whose sine, cosine or tangent is given, on restricted ranges.

**Rules / formulas**
- arcsin: domain [−1, 1], range [−π/2, π/2] ; arccos: domain [−1, 1], range [0, π] ; arctan: domain ℝ, range (−π/2, π/2).

**Worked example**
Evaluate arcsin(−½) and arccos(−½).
arcsin(−½) = −π/6 ; arccos(−½) = 2π/3.

**Common errors**
- Giving an angle outside the principal range.
- Treating sin⁻¹ as 1/sin.

> **🧠 Mnemonic — principal ranges**
> **Sin and Tan straddle zero, Cos starts at zero**
> Sin and Tan — outputs between −π/2 and π/2
> Cos — outputs between 0 and π
> *Why it sticks:* The two negative-allowed functions straddle zero.

### 3.7 Trigonometric equations

**Definition.** A **trigonometric equation** is solved for all angles in a given interval, or generally, using identities and inverse functions.

**Key facts**
1. General solutions: sin x = k gives x = nπ + (−1)ⁿ arcsin k ; cos x = k gives x = 2nπ ± arccos k ; tan x = k gives x = nπ + arctan k.
2. Use identities to reduce to one function, then factorise.

**Worked example**
Solve 2sin²x + sinx − 1 = 0 for 0 ≤ x ≤ 2π.
(2sinx − 1)(sinx + 1) = 0. sinx = ½: x = π/6, 5π/6. sinx = −1: x = 3π/2.

**Common errors**
- Dividing both sides by a trig function and losing roots.
- Giving only the calculator's principal value.

### 3.8 Vectors — scalar and vector products

**Definition.** The **scalar (dot) product** gives a number; the **vector (cross) product** gives a vector perpendicular to both.

**Key facts**
1. a·b = 0 means perpendicular (non-zero vectors). a × b = 0 means parallel.

**Rules / formulas**
- a·b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b|cosθ ; |a × b| = |a||b|sinθ ; a × b = (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁) ; area of triangle = ½|a × b|.

**Worked example**
For a = (1, 2, 3), b = (2, −1, 4) find a·b and a × b.
a·b = 2 − 2 + 12 = 12. a × b = (8 + 3, 6 − 4, −1 − 4) = (11, 2, −5). Check a·(a × b) = 11 + 4 − 15 = 0.

**Common errors**
- Giving a vector for a dot product.
- Getting the sign of the middle component of the cross product wrong.

> **🧠 Mnemonic — the two products**
> **Dot gives a number, Cross gives a vector**
> Dot — scalar result
> Cross — vector result perpendicular to both
> *Why it sticks:* Dot is a point (one number), cross is an arrow.

### 3.9 Vectors — lines and planes in 3-D

**Definition.** A **line** in 3-D: r = a + λb, with position vector a and direction b. A **plane**: r·n = a·n, with normal n.

**Key facts**
1. Cartesian line: (x − x₀)/l = (y − y₀)/m = (z − z₀)/n. Plane: ax + by + cz = d with normal (a, b, c). Parametric plane: r = a + λb + μc.
2. Two lines in 3-D can be parallel, intersecting or skew.

**Worked example**
Find the Cartesian equation of the plane through (1, 0, 2) with normal (2, −1, 3).
2x − y + 3z = 2(1) − 0 + 3(2) = 8.

**Common errors**
- Mixing up a position vector with a direction vector.
- Assuming non-parallel lines in 3-D must meet.

### 3.10 Vectors — intersections and angles

**Definition.** The **intersection** of lines and planes is found by solving the equations; **angles** are found from dot products of direction or normal vectors.

**Rules / formulas**
- angle between lines: cosθ = |b₁·b₂|/(|b₁||b₂|) ; between planes: use normals ; line and plane: sinθ = |b·n|/(|b||n|) ; distance from point to plane = |ax₀ + by₀ + cz₀ − d|/√(a² + b² + c²).

**Worked example**
Find where r = (1, 0, 2) + t(1, 2, −1) meets x + y + z = 5.
(1 + t) + 2t + (2 − t) = 5, so 2t + 3 = 5 and t = 1. Point (2, 2, 1).

**Common errors**
- Using the direction vector instead of the normal for the angle with a plane.
- Forgetting that two lines may be skew rather than intersecting.

---

## Unit 4 — Statistics and probability

### 4.1 Sampling and data presentation

**Definition.** A **population** is the whole group of interest; a **sample** is a subset used to estimate population properties.

**Key facts**
1. Sampling methods: simple random, systematic, stratified, quota, convenience. Bias arises when the sample is unrepresentative.
2. Data types: discrete or continuous; presentation: frequency tables, histograms, cumulative frequency graphs, box plots.
3. Outlier rule: below Q₁ − 1.5×IQR or above Q₃ + 1.5×IQR.

**Worked example**
A school has 120 boys and 80 girls. A stratified sample of 50 is taken. How many of each?
Boys: 50 × 120/200 = 30. Girls: 50 × 80/200 = 20.

**Common errors**
- Calling a convenience sample random.
- Plotting a histogram with gaps between continuous classes.

> **🧠 Mnemonic — sampling methods**
> **Really Smart Students Quietly Compete**
> Really — Random
> Smart — Systematic
> Students — Stratified
> Quietly — Quota
> Compete — Convenience
> *Why it sticks:* The first four are probability-style or structured; the last is the weakest.

### 4.2 Measures of central tendency and dispersion

**Definition.** **Central tendency** locates the middle of data (mean, median, mode); **dispersion** measures spread (range, interquartile range, variance, standard deviation).

**Key facts**
1. For grouped data use class midpoints; the GDC gives the statistics.

**Rules / formulas**
- mean x̄ = Σfx/Σf ; variance σ² = Σf(x − x̄)²/n ; σ = √σ² ; IQR = Q₃ − Q₁. Adding k to every value: mean + k, σ unchanged. Multiplying by k: mean × k, σ × |k|.

**Worked example**
Find the mean and standard deviation of 2, 4, 4, 6, 9.
Mean = 25/5 = 5. Deviations squared: 9, 1, 1, 1, 16, total 28. σ² = 5.6, σ = 2.37.

**Common errors**
- Using the sample divisor n − 1 when the population divisor is asked for.
- Using the mean of grouped data without midpoints.

> **🧠 Mnemonic — the three averages**
> **Mode is Most, Median is Middle, Mean is Mathematical**
> Mode — Most frequent value
> Median — Middle value
> Mean — total divided by count
> *Why it sticks:* The three M words each carry their meaning.

### 4.3 Linear regression and correlation

**Definition.** **Correlation** measures the strength and direction of a linear relationship; the **regression line** y = ax + b predicts y from x.

**Key facts**
1. Pearson's r lies between −1 and 1; values near ±1 mean strong linear association, near 0 means weak or none.
2. The regression line passes through (x̄, ȳ). Interpolation (inside the data range) is more reliable than extrapolation.
3. Correlation does not imply causation.

**Worked example**
The regression line has gradient 2 through (x̄, ȳ) = (4, 10). Write it.
y − 10 = 2(x − 4), so y = 2x + 2.

**Common errors**
- Using the y-on-x line to predict x from y.
- Extrapolating far beyond the data.

### 4.4 Probability, conditional probability and Bayes' theorem

**Definition.** **Probability** measures likelihood from 0 to 1. **Conditional probability** P(A|B) is the probability of A given that B has occurred.

**Rules / formulas**
- P(A ∪ B) = P(A) + P(B) − P(A ∩ B) ; P(A ∩ B) = P(A)P(B|A) ; P(A|B) = P(A ∩ B)/P(B) ; independent: P(A ∩ B) = P(A)P(B) ; Bayes: P(A|B) = P(B|A)P(A)/P(B), with P(B) = P(B|A)P(A) + P(B|A′)P(A′).

**Worked example**
A disease has prevalence 1%. A test detects 95% of cases and gives false positives for 5% of healthy people. Find P(disease | positive).
P(+) = 0.01 × 0.95 + 0.99 × 0.05 = 0.0095 + 0.0495 = 0.059. P(D|+) = 0.0095/0.059 = 0.161.

**Common errors**
- Confusing P(A|B) with P(B|A).
- Treating mutually exclusive events as independent.

> **🧠 Mnemonic — AND or OR**
> **AND multiplies, OR adds**
> AND — multiply (independent events)
> OR — add (mutually exclusive events)
> *Why it sticks:* Two verbs for two operations.

### 4.5 Discrete and continuous random variables

**Definition.** A **discrete random variable** takes countable values with probabilities P(X = x) that sum to 1. A **continuous random variable** takes values on an interval and has a probability density function.

**Key facts**
1. Discrete: ΣP(X = x) = 1 and 0 ≤ P ≤ 1.
2. Continuous: P(X = a) = 0; only intervals have probability.

**Worked example**
P(X = x) = kx for x = 1, 2, 3, 4. Find k.
k(1 + 2 + 3 + 4) = 1, so k = 1/10.

**Common errors**
- Writing P(X = x) for a single value of a continuous variable.

### 4.6 Expectation and variance

**Definition.** The **expected value** E(X) is the long-run mean of X. **Variance** Var(X) measures the spread of X.

**Rules / formulas**
- E(X) = Σx P(x) ; E(X²) = Σx² P(x) ; Var(X) = E(X²) − [E(X)]².

**Worked example**
Find E(X) and Var(X) for a fair die.
E(X) = 3.5. E(X²) = 91/6 ≈ 15.17. Var(X) = 91/6 − 12.25 = 35/12 ≈ 2.92.
For P(X = x) = x/10, x = 1..4: E(X) = (1 + 4 + 9 + 16)/10 = 3.

**Common errors**
- Forgetting to square the mean in the variance formula.
- Taking E(X) as the most likely value (the mode).

> **🧠 Mnemonic — variance formula**
> **Mean of the squares minus Square of the mean**
> Mean of the squares — E(X²)
> minus Square of the mean — [E(X)]²
> *Why it sticks:* The two terms in the order they appear.

### 4.7 Binomial and normal distributions

**Definition.** X ~ B(n, p) counts successes in n independent trials with constant probability p. X ~ N(μ, σ²) is the bell-shaped continuous distribution.

**Key facts**
1. Binomial conditions: fixed number of trials, two outcomes, independent trials, constant probability.
2. Normal: symmetric about μ; about 68% of values within 1σ, 95% within 2σ, 99.7% within 3σ.

**Rules / formulas**
- Binomial: P(X = x) = ⁿCₓ pˣ(1 − p)ⁿ⁻ˣ ; E = np ; Var = np(1 − p). Normal: z = (x − μ)/σ ; use the GDC for probabilities and inverse normal.

**Worked example**
X ~ B(10, 0.3): find P(X = 3). X ~ N(50, 16): find P(X > 58).
P(X = 3) = 120 × 0.027 × 0.7⁷ = 0.267. z = (58 − 50)/4 = 2, so P(X > 58) = 0.0228.

**Common errors**
- Using 16 as σ instead of σ² = 16 (σ = 4).
- Using binomial where trials are not independent.

> **🧠 Mnemonic — binomial conditions**
> **BINS**
> B — Binary outcome (success or failure)
> I — Independent trials
> N — fixed Number of trials
> S — Same probability each trial
> *Why it sticks:* A BIN of coloured balls is a fixed set of identical trials.

### 4.8 Probability density functions

**Definition.** A **probability density function** f(x) describes a continuous random variable; probabilities are areas under the curve.

**Key facts**
1. The mode is the x at the maximum of f.

**Rules / formulas**
- f(x) ≥ 0 ; ∫f(x)dx = 1 over all x ; P(a < X < b) = ∫ₐᵇ f(x)dx ; E(X) = ∫x f(x)dx ; Var(X) = ∫x² f(x)dx − μ² ; median m: ∫ f dx from the lower end to m = 0.5.

**Worked example**
f(x) = kx² on [0, 3]. Find k and E(X).
∫₀³ kx² dx = 9k = 1, so k = 1/9. E(X) = ∫₀³ x(x²/9) dx = (1/9)(81/4) = 9/4 = 2.25.

**Common errors**
- Forgetting that total area must be 1.
- Reading f(x) as a probability; it is a density and can exceed 1.

### 4.9 Linear transformations and combinations of random variables

**Definition.** A **linear transformation** aX + b rescales and shifts X. A **linear combination** such as X ± Y combines independent variables.

**Key facts**
1. Sums and differences of independent normal variables are normal.
2. (HL) Unbiased estimators: x̄ for μ and s²ₙ₋₁ for σ².

**Rules / formulas**
- E(aX + b) = aE(X) + b ; Var(aX + b) = a²Var(X) ; E(X ± Y) = E(X) ± E(Y) ; Var(X ± Y) = Var(X) + Var(Y) for independent X and Y.

**Worked example**
X ~ N(10, 4) and Y ~ N(6, 9) are independent. Find the distribution of X − Y.
E = 10 − 6 = 4. Var = 4 + 9 = 13. So X − Y ~ N(4, 13).

**Common errors**
- Subtracting variances for X − Y.
- Squaring b in the variance formula; b disappears.

> **🧠 Mnemonic — variance rules**
> **Variances always add; b disappears; a squares**
> Variances always add — Var(X − Y) = Var X + Var Y
> b disappears — shifting does not change spread
> a squares — scaling multiplies variance by a²
> *Why it sticks:* Three short rules.

---

## Unit 5 — Calculus

### 5.1 Limits and continuity

**Definition.** The **limit** of f(x) as x → a is the value f approaches. f is **continuous** at a if the limit exists and equals f(a).

**Rules / formulas**
- lim (f ± g) = lim f ± lim g ; lim (fg) = lim f · lim g ; lim (f/g) = lim f / lim g if lim g ≠ 0.

**Worked example**
Find lim x→2 (x² − 4)/(x − 2).
Factorise: (x − 2)(x + 2)/(x − 2) = x + 2 → 4.

**Common errors**
- Substituting into a 0/0 expression and stopping.
- Assuming a limit equals the function value.

### 5.2 Differentiation from first principles

**Definition.** The **derivative** of f at x is f′(x) = lim as h → 0 of [f(x + h) − f(x)]/h, the gradient of the tangent.

**Worked example**
Differentiate f(x) = x² from first principles.
[(x + h)² − x²]/h = (2xh + h²)/h = 2x + h → 2x as h → 0.

**Common errors**
- Letting h = 0 before cancelling h.
- Dropping the limit notation.

> **🧠 Mnemonic — the four-step method**
> **Add, Subtract, Divide, Limit**
> Add h to x
> Subtract f(x)
> Divide by h
> take the Limit as h goes to 0
> *Why it sticks:* The steps follow the formula from the inside out.

### 5.3 Product, quotient and chain rules

**Definition.** The **product, quotient and chain rules** differentiate combinations and compositions of functions.

**Rules / formulas**
- (uv)′ = u′v + uv′ ; (u/v)′ = (u′v − uv′)/v² ; dy/dx = (dy/du)(du/dx). Standard: (xⁿ)′ = nxⁿ⁻¹ ; (eˣ)′ = eˣ ; (ln x)′ = 1/x ; (sin x)′ = cos x ; (cos x)′ = −sin x ; (tan x)′ = sec²x ; (aˣ)′ = aˣ ln a ; arcsin: 1/√(1 − x²) ; arctan: 1/(1 + x²).

**Worked example**
Differentiate y = x² sin x and y = (3x + 1)⁴.
First: 2x sin x + x² cos x. Second: 4(3x + 1)³ × 3 = 12(3x + 1)³.

**Common errors**
- Forgetting the inner derivative in the chain rule.
- Swapping the numerator order in the quotient rule.

> **🧠 Mnemonic — quotient rule**
> **Low d-High minus High d-Low, over Low squared**
> Low d-High — v u′
> minus High d-Low — u v′
> over Low squared — v²
> *Why it sticks:* The classic spoken form, matching (u′v − uv′)/v².

### 5.4 Implicit differentiation

**Definition.** **Implicit differentiation** differentiates both sides of an equation in x and y with respect to x, using dy/dx for terms in y.

**Worked example**
Find dy/dx for x² + y² = 25 at (3, 4).
2x + 2y dy/dx = 0, so dy/dx = −x/y = −3/4.

**Common errors**
- Forgetting dy/dx on y terms.
- Not using the product rule on terms like xy.

### 5.5 Related rates of change

**Definition.** **Related rates** link the rates of change of quantities that depend on each other through a formula.

**Key facts**
1. Method: draw a diagram, write the formula, differentiate with respect to t, substitute values.

**Rules / formulas**
- dV/dt = (dV/dr)(dr/dt).

**Worked example**
A sphere's radius grows at 2 cm s⁻¹. Find dV/dt when r = 5 cm.
V = (4/3)πr³, dV/dr = 4πr². dV/dt = 4π(25)(2) = 200π ≈ 628 cm³ s⁻¹.

**Common errors**
- Substituting values before differentiating.
- Treating a variable as constant when it changes with time.

> **🧠 Mnemonic — solving related rates**
> **Sketch, Relate, Differentiate, Substitute**
> Sketch — draw it
> Relate — write the formula
> Differentiate — with respect to t
> Substitute — only then insert numbers
> *Why it sticks:* Substitute last.

### 5.6 Optimisation

**Definition.** **Optimisation** finds the maximum or minimum of a quantity under constraints.

**Key facts**
1. Set the derivative to zero; confirm with f″ or a sign change; check end points of a closed interval.

**Worked example**
A rectangle has perimeter 24 m. Find the maximum area.
x + y = 12, A = x(12 − x). A′ = 12 − 2x = 0 gives x = 6. A″ = −2 < 0 (maximum). A = 36 m².

**Common errors**
- Not testing whether the stationary point is a max or min.
- Forgetting the constraint, or the end points.

> **🧠 Mnemonic — optimisation steps**
> **Model, Differentiate, Zero, Test**
> Model — write one-variable formula
> Differentiate — find f′
> Zero — solve f′ = 0
> Test — second derivative or sign change
> *Why it sticks:* In order.

### 5.7 Higher derivatives, concavity and points of inflexion

**Definition.** The **second derivative** f″ measures the rate of change of the gradient. A function is **concave up** where f″ > 0 and **concave down** where f″ < 0. A **point of inflexion** is where concavity changes.

**Key facts**
1. f″ = 0 is necessary but not sufficient for inflexion; f″ must change sign.
2. At a stationary point: f″ > 0 minimum, f″ < 0 maximum, f″ = 0 inconclusive.

**Worked example**
Classify the stationary points of f(x) = x³ − 3x².
f′ = 3x² − 6x = 0 at x = 0, 2. f″ = 6x − 6. f″(0) = −6 maximum; f″(2) = 6 minimum. Inflexion at x = 1.

**Common errors**
- Claiming an inflexion whenever f″ = 0 without a sign change.

> **🧠 Mnemonic — second derivative sign**
> **Positive smiles, negative frowns**
> f″ > 0 — concave up, smile, minimum
> f″ < 0 — concave down, frown, maximum
> *Why it sticks:* A smile has a minimum at the bottom.

### 5.8 Integration by substitution and by parts

**Definition.** **Integration** reverses differentiation. **Substitution** reverses the chain rule; **integration by parts** reverses the product rule.

**Rules / formulas**
- ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C (n ≠ −1) ; ∫1/x dx = ln|x| + C ; ∫eˣ dx = eˣ + C ; ∫sin x dx = −cos x + C ; ∫cos x dx = sin x + C ; ∫sec²x dx = tan x + C ; ∫1/(1 + x²) dx = arctan x + C ; by parts ∫u dv = uv − ∫v du.

**Worked example**
Find ∫ 2xe^(x²) dx and ∫ x eˣ dx.
Let u = x²: du = 2x dx, ∫eᵘ du = e^(x²) + C.
By parts: u = x, dv = eˣ dx, so uv − ∫v du = xeˣ − eˣ + C. Check: derivative is eˣ + xeˣ − eˣ = xeˣ.

**Common errors**
- Forgetting + C, or forgetting to change the limits in a definite integral.
- Choosing u badly in by parts.

> **🧠 Mnemonic — choosing u in by parts**
> **LIATE**
> L — Logarithmic
> I — Inverse trig
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* Choose u as the type that comes first.

### 5.9 Volumes of revolution

**Definition.** A **volume of revolution** is generated by rotating a region about an axis; slicing it into discs gives an integral.

**Rules / formulas**
- about the x-axis: V = π∫ y² dx ; about the y-axis: V = π∫ x² dy.

**Worked example**
Rotate y = √x for 0 ≤ x ≤ 4 about the x-axis.
V = π∫₀⁴ x dx = π[x²/2]₀⁴ = 8π.

**Common errors**
- Forgetting π or squaring only part of the function.
- Integrating with respect to the wrong variable.

> **🧠 Mnemonic — disc method**
> **Pi times Square, then integrate**
> Pi — factor out π
> Square — square the radius y
> Integrate — over the interval
> *Why it sticks:* The volume is a stack of discs of area πy².

### 5.10 Kinematics via calculus

**Definition.** **Kinematics** links displacement s, velocity v and acceleration a by differentiation and integration with respect to time.

**Rules / formulas**
- v = ds/dt ; a = dv/dt = v dv/ds ; s = ∫v dt ; displacement = ∫v dt ; distance = ∫|v| dt.

**Worked example**
s = t³ − 3t². Find the displacement and distance from t = 0 to 3.
v = 3t² − 6t = 0 at t = 2. s(2) = −4 and s(3) = 0, so displacement = 0. Distance = 4 + 4 = 8.

**Common errors**
- Using displacement when distance is asked.
- Not adding the constant of integration for initial conditions.

> **🧠 Mnemonic — the motion ladder**
> **Differentiate Down, Integrate Up**
> s to v to a — differentiate going down
> a to v to s — integrate going up
> *Why it sticks:* Think of a ladder with s at the top.

### 5.11 First-order differential equations — separation of variables

**Definition.** A **first-order differential equation** involves dy/dx. When it can be written f(y) dy = g(x) dx, it is solved by **separation of variables**.

**Worked example**
Solve dy/dx = xy.
∫ dy/y = ∫ x dx, so ln|y| = x²/2 + C, giving y = Ae^(x²/2).

**Common errors**
- Forgetting the constant on one side.
- Dividing by a variable that could be zero without checking.

### 5.12 First-order differential equations — homogeneous

**Definition.** A **homogeneous** first-order equation has the form dy/dx = f(y/x). Substitute y = vx.

**Rules / formulas**
- y = vx gives dy/dx = v + x dv/dx.

**Worked example**
Solve dy/dx = (x + y)/x.
v + x dv/dx = 1 + v, so x dv/dx = 1 and v = ln|x| + C. Thus y = x(ln|x| + C).

**Common errors**
- Substituting without rewriting the derivative with the product rule.

### 5.13 First-order differential equations — integrating factor

**Definition.** For dy/dx + P(x)y = Q(x), the **integrating factor** I = e^(∫P dx) makes the left side an exact derivative.

**Rules / formulas**
- d/dx (yI) = IQ, so y = (1/I)∫IQ dx.

**Worked example**
Solve dy/dx + 2y = eˣ.
I = e^(2x). d/dx(ye^(2x)) = e^(3x), so ye^(2x) = e^(3x)/3 + C and y = eˣ/3 + Ce^(−2x).

**Common errors**
- Not putting the equation in standard form first.

### 5.14 First-order differential equations — Euler's method

**Definition.** **Euler's method** approximates the solution of dy/dx = f(x, y) by stepping along the tangent.

**Rules / formulas**
- yₙ₊₁ = yₙ + h f(xₙ, yₙ) ; xₙ₊₁ = xₙ + h.

**Worked example**
dy/dx = x + y, y(0) = 1, h = 0.1. Find y at x = 0.2.
y₁ = 1 + 0.1(0 + 1) = 1.1. y₂ = 1.1 + 0.1(0.1 + 1.1) = 1.22. The exact value 2e^0.2 − 1.2 = 1.243, so Euler underestimates here.

**Common errors**
- Updating x and y in the wrong order.
- Expecting Euler's method to be exact.

### 5.15 Maclaurin series

**Definition.** The **Maclaurin series** of f is its Taylor series about x = 0: f(x) = Σ f⁽ⁿ⁾(0)xⁿ/n!.

**Rules / formulas**
- eˣ = 1 + x + x²/2! + x³/3! + … ; sin x = x − x³/3! + x⁵/5! − … ; cos x = 1 − x²/2! + x⁴/4! − … ; ln(1 + x) = x − x²/2 + x³/3 − … (−1 < x ≤ 1).

**Worked example**
Find the Maclaurin series for e^(2x) up to x³.
Replace x by 2x: 1 + 2x + (2x)²/2 + (2x)³/6 = 1 + 2x + 2x² + (4/3)x³.

**Common errors**
- Forgetting the factorials.
- Using a series outside its interval of validity.

> **🧠 Mnemonic — sine and cosine series**
> **Sin is Odd, Cos is Even**
> Sin is Odd — only odd powers of x
> Cos is Even — only even powers of x
> *Why it sticks:* The series respect the odd and even symmetry of the functions.

### 5.16 L'Hôpital's rule

**Definition.** **L'Hôpital's rule**: if lim f/g gives 0/0 or ∞/∞, then lim f/g = lim f′/g′, provided the latter limit exists.

**Worked example**
Find lim x→0 (eˣ − 1 − x)/x².
0/0, so differentiate: (eˣ − 1)/(2x), still 0/0, so again: eˣ/2 → 1/2.

**Common errors**
- Applying the rule when the form is not indeterminate.
- Using the quotient rule on f/g instead of differentiating top and bottom separately.

> **🧠 Mnemonic — when to use it**
> **Top and bottom, separately**
> Top and bottom — differentiate numerator and denominator
> Separately — not the quotient rule
> *Why it sticks:* Valid only for 0/0 or ∞/∞.

---

## § Mnemonics Master List

| # | Section | Encodes | Trigger | Expansion |
|---|---|---|---|---|
| 1 | 1.1 | the two sequence types | Arithmetic Adds, Geometric Grows by multiplying | Arithmetic — Adds a common difference d; Geometric — Gets multiplied by a common ratio r |
| 2 | 1.2 | the three log laws | Plus, Minus, Multiply | Product becomes Plus; Quotient becomes Minus; Power becomes Multiply (pulled down in front) |
| 3 | 1.3 | how the powers move | a goes Down, b goes Up, total stays n | a goes Down — power of a falls from n to 0; b goes Up — power of b rises from 0 to n; total stays n — the powers add to n in every term |
| 4 | 1.4 | induction steps | BASC | B — Base case; A — Assume true for k; S — Show true for k + 1; C — Conclude for all n |
| 5 | 1.5 | product of complex numbers | Moduli Multiply, Arguments Add | Moduli Multiply — r₁r₂; Arguments Add — θ₁ + θ₂ |
| 6 | 1.6 | nth roots | n roots, n equal slices | n roots — exactly n distinct nth roots; equal slices — they sit 2π/n apart on a circle of radius r^(1/n) |
| 7 | 2.1 | finding an inverse | Swap, then Solve | Swap — interchange x and y; Solve — rearrange for y |
| 8 | 2.2 | discriminant | Positive: two, Zero: touch, Negative: none | Positive — two real roots; Zero — one repeated root (touches the axis); Negative — no real roots |
| 9 | 2.3 | inside versus outside the function | Inside is Opposite, Outside is Obvious | Inside — changes to x do the opposite of what they appear (x + 3 moves left); Outside — changes to y do as expected (+ 3 moves up) |
| 10 | 2.5 | sign pattern | Minus, Plus, Minus | −b/a for the sum of roots; +c/a for the sum of pairs; −d/a for the product of three |
| 11 | 2.6 | trig parity | Even Cosine, Odd Sine and Tangent | Even — cos x; Odd — sin x and tan x |
| 12 | 2.8 | reciprocal rule | Zeros become walls | Zeros of f — become vertical asymptotes (walls) of 1/f; Large values — become values near zero |
| 13 | 3.1 | solid volumes | One-third pyramids and cones, four-thirds sphere | ⅓ — cone and pyramid; 4/3 — sphere |
| 14 | 3.2 | choosing the rule | Pair means Sine, SAS or SSS means Cosine | Pair — a known angle with its opposite side: sine rule; SAS or SSS — cosine rule |
| 15 | 3.3 | common angles | Six, Four, Three, Two | π/6 = 30°; π/4 = 45°; π/3 = 60°; π/2 = 90° |
| 16 | 3.4 | signs by quadrant | All Students Take Calculus | All — quadrant I: all positive; Students — II: sine positive; Take — III: tangent positive; Calculus — IV: cosine positive |
| 17 | 3.5 | sign rule for compound angles | Sin Same, Cos Contrary | Sin Same — sin(A + B) keeps the plus; Cos Contrary — cos(A + B) uses the opposite sign, minus |
| 18 | 3.6 | principal ranges | Sin and Tan straddle zero, Cos starts at zero | Sin and Tan — outputs between −π/2 and π/2; Cos — outputs between 0 and π |
| 19 | 3.8 | the two products | Dot gives a number, Cross gives a vector | Dot — scalar result; Cross — vector result perpendicular to both |
| 20 | 4.1 | sampling methods | Really Smart Students Quietly Compete | Really — Random; Smart — Systematic; Students — Stratified; Quietly — Quota; Compete — Convenience |
| 21 | 4.2 | the three averages | Mode is Most, Median is Middle, Mean is Mathematical | Mode — Most frequent value; Median — Middle value; Mean — total divided by count |
| 22 | 4.4 | AND or OR | AND multiplies, OR adds | AND — multiply (independent events); OR — add (mutually exclusive events) |
| 23 | 4.6 | variance formula | Mean of the squares minus Square of the mean | Mean of the squares — E(X²); minus Square of the mean — [E(X)]² |
| 24 | 4.7 | binomial conditions | BINS | B — Binary outcome (success or failure); I — Independent trials; N — fixed Number of trials; S — Same probability each trial |
| 25 | 4.9 | variance rules | Variances always add; b disappears; a squares | Variances always add — Var(X − Y) = Var X + Var Y; b disappears — shifting does not change spread; a squares — scaling multiplies variance by a² |
| 26 | 5.2 | the four-step method | Add, Subtract, Divide, Limit | Add h to x; Subtract f(x); Divide by h; take the Limit as h goes to 0 |
| 27 | 5.3 | quotient rule | Low d-High minus High d-Low, over Low squared | Low d-High — v u′; minus High d-Low — u v′; over Low squared — v² |
| 28 | 5.5 | solving related rates | Sketch, Relate, Differentiate, Substitute | Sketch — draw it; Relate — write the formula; Differentiate — with respect to t; Substitute — only then insert numbers |
| 29 | 5.6 | optimisation steps | Model, Differentiate, Zero, Test | Model — write one-variable formula; Differentiate — find f′; Zero — solve f′ = 0; Test — second derivative or sign change |
| 30 | 5.7 | second derivative sign | Positive smiles, negative frowns | f″ > 0 — concave up, smile, minimum; f″ < 0 — concave down, frown, maximum |
| 31 | 5.8 | choosing u in by parts | LIATE | L — Logarithmic; I — Inverse trig; A — Algebraic; T — Trigonometric; E — Exponential |
| 32 | 5.9 | disc method | Pi times Square, then integrate | Pi — factor out π; Square — square the radius y; Integrate — over the interval |
| 33 | 5.10 | the motion ladder | Differentiate Down, Integrate Up | s to v to a — differentiate going down; a to v to s — integrate going up |
| 34 | 5.15 | sine and cosine series | Sin is Odd, Cos is Even | Sin is Odd — only odd powers of x; Cos is Even — only even powers of x |
| 35 | 5.16 | when to use it | Top and bottom, separately | Top and bottom — differentiate numerator and denominator; Separately — not the quotient rule |

---

## Sources
- *Mathematics for the IB Diploma: Analysis and Approaches HL*, Hodder Education, 2019.
