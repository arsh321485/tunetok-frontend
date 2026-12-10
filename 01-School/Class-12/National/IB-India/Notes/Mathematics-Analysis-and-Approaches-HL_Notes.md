---
notes_for: school|IB-India|Class-12|Science-PCM
board: IB-India
level: Class 12 (IB DP Year 2)
subject: Mathematics: Analysis and Approaches HL
textbook: IB Mathematics AA guide (2019)
session: 2026-27
mnemonic_count: 10
last_written: 2026-10-15
---

# IB-India Class 12 — Mathematics: Analysis and Approaches HL: Complete Study Notes
*Based on the syllabus in `../IB-India_Class-12_Science-PCM.md` §3.3 · IB Mathematics AA guide (2019)*

## How to use these notes
The syllabus lists five topics, with named sub-topics. Each sub-topic has its own `###`. 🧠 marks mnemonics; see the master list at the end.

---

## Topic 1 — Number and algebra

### 1.1 Proof
**Definition.** A **proof** is a logical argument establishing that a statement is always true; a counter-example disproves a universal claim.
**Key facts**
1. Direct proof, proof by contradiction, counter-example.
2. Contradiction: assume the negation, derive an impossibility (e.g. √2 irrational).
**Worked example.** Show √2 irrational: assume √2 = p/q in lowest terms → p² = 2q² → p even → q even, contradiction.
**Common errors.** Proving by testing examples only.

### 1.2 Mathematical induction
**Definition.** To prove P(n) for all n ≥ n₀: show base case, then P(k) ⇒ P(k+1).
**Key facts**
1. Steps: Base, Assume, Show, Conclude.
2. Works for sums, divisibility, inequalities.
**Worked example.** Σ r (1..n) = n(n+1)/2. Base n=1: 1 = 1. Assume true for k; add (k+1): k(k+1)/2 + (k+1) = (k+1)(k+2)/2. ✓.
**Common errors.** Omitting the concluding sentence; assuming P(k+1).
> **🧠 Mnemonic — induction steps**
> **"BASC"** — Base case, Assume P(k), Show P(k+1), Conclude
> *Why it sticks:* a "basic" 4-step recipe.

### 1.3 Complex numbers
**Definition.** A **complex number** z = a + bi with i² = −1.
**Key facts**
1. Modulus `|z| = √(a²+b²)`; argument θ; conjugate z* = a − bi; z z* = |z|².
2. Forms: Cartesian, polar `r(cosθ + i sinθ) = r cisθ`, Euler `re^(iθ)`.
3. Roots of real polynomials occur in conjugate pairs.
4. Multiply: multiply moduli, add arguments.
**Worked example.** (2+3i)/(1−i) = (2+3i)(1+i)/2 = (−1+5i)/2.
**Common errors.** Wrong quadrant for the argument.
> **🧠 Mnemonic — quadrant of arg**
> **"ASTC (All Students Take Calculus)"** — positive ratios in each quadrant.
> *Why it sticks:* quadrants anticlockwise from I.

### 1.4 De Moivre's theorem
**Definition.** `(r cisθ)ⁿ = rⁿ cis(nθ)`.
**Key facts**
1. nth roots of z: `r^(1/n) cis((θ + 2πk)/n)`, k = 0…n−1, equally spaced.
2. Use to derive multiple-angle identities and sums.
**Worked example.** Cube roots of 8: 2cis(0), 2cis(2π/3), 2cis(4π/3).
**Common errors.** Forgetting the 2πk term.

### 1.5 Binomial theorem and sequences
**Definition.** `(a+b)ⁿ = Σ nCr aⁿ⁻ʳ bʳ`.
**Key facts**
1. Arithmetic: `uₙ = u₁ + (n−1)d`, `Sₙ = n/2 (2u₁ + (n−1)d)`.
2. Geometric: `uₙ = u₁rⁿ⁻¹`, `Sₙ = u₁(1−rⁿ)/(1−r)`, `S∞ = u₁/(1−r)` for |r|<1.
**Worked example.** Coefficient of x³ in (1+x)⁵: 5C3 = 10.
**Common errors.** Off-by-one in r.
> **🧠 Mnemonic — AP vs GP**
> **"AP adds, GP multiplies"**
> *Why it sticks:* "A" for add, "G" for grow by factor.

---

## Topic 2 — Functions

### 2.1 Function concepts and graphs
**Definition.** A **function** assigns each input exactly one output; domain, range.
**Key facts**
1. Composite `(f∘g)(x) = f(g(x))`; inverse reflects in y = x.
2. Transformations: `y = af(b(x−c)) + d`.
3. Asymptotes: vertical (zeros of denominator), horizontal/oblique.
4. Self-inverse functions satisfy f = f⁻¹.
**Worked example.** f(x)=2x+3 → f⁻¹(x) = (x−3)/2.
**Common errors.** Applying transformations in wrong order.
> **🧠 Mnemonic — transformation direction**
> **"Inside opposite, outside obvious"** (inside brackets does the opposite; outside does what it says)
> *Why it sticks:* f(x−2) moves right by 2.

### 2.2 Polynomials, rational functions, exponentials and logs
**Definition.** Polynomial, rational (p/q), exponential `aˣ`, logarithm `log_a x`.
**Key facts**
1. Factor theorem; remainder theorem; sum of roots `−b/a`, product `c/a` (quadratics).
2. Log laws: `log(ab) = log a + log b`; `log aᵇ = b log a`; change of base.
3. Discriminant Δ = b² − 4ac.
**Worked example.** Solve 2ˣ = 7: x = ln7/ln2 ≈ 2.81.
**Common errors.** log(a+b) ≠ log a + log b.
> **🧠 Mnemonic — log laws**
> **"Times → plus, Divide → minus, Power → front"**
> *Why it sticks:* three-line chant.

---

## Topic 3 — Geometry and trigonometry

### 3.1 Trigonometry and identities
**Definition.** Radian: angle subtending arc = radius; `π rad = 180°`.
**Key facts**
1. `sin²θ + cos²θ = 1`; double angle `sin2θ = 2sinθcosθ`, `cos2θ = cos²θ − sin²θ`.
2. Arc `s = rθ`; sector area `½r²θ`.
3. Sine rule `a/sinA = b/sinB`; cosine rule `c² = a² + b² − 2ab cosC`.
**Worked example.** Triangle a=7, b=5, C=60°: c² = 49+25−35 = 39 → c = 6.24.
**Common errors.** Calculator mode.
> **🧠 Mnemonic — SOH-CAH-TOA**
> S = O/H, C = A/H, T = O/A
> *Why it sticks:* standard.

### 3.2 Vectors
**Definition.** Vectors have magnitude and direction. Dot product `a·b = |a||b|cosθ`; cross product `|a×b| = |a||b|sinθ`.
**Key facts**
1. Perpendicular ⇔ a·b = 0; parallel ⇔ a×b = 0.
2. Area of triangle `½|a×b|`.
**Worked example.** a=(1,2,3), b=(2,0,1): a·b = 5; a×b = (2,5,−4).
**Common errors.** Cross product sign mistakes.

### 3.3 Lines and planes in 3-D
**Definition.** Line `r = a + λb`; plane `r·n = a·n` or `ax+by+cz = d`.
**Key facts**
1. Angle between lines = angle between directions; line–plane angle uses sin with the normal.
2. Distance point–plane `|ax₀+by₀+cz₀−d|/√(a²+b²+c²)`.
3. Lines can be parallel, intersecting or skew.
**Worked example.** Plane through (1,0,0) with normal (1,1,1): x+y+z = 1.
**Common errors.** Using cosine instead of sine for line–plane angle.

---

## Topic 4 — Statistics and probability

### 4.1 Probability and Bayes' theorem
**Definition.** `P(A|B) = P(A∩B)/P(B)`.
**Key facts**
1. Independent: P(A∩B)=P(A)P(B); mutually exclusive: P(A∩B)=0.
2. Bayes: `P(A|B) = P(B|A)P(A)/P(B)`.
**Worked example.** Disease 1 %, test sensitivity 99 %, false positive 5 %: P(D|+) = 0.0099/(0.0099+0.0495)=0.167.
**Common errors.** Confusing P(A|B) with P(B|A).

### 4.2 Distributions
**Definition.** Discrete random variable (binomial, Poisson at HL), continuous (normal).
**Key facts**
1. Binomial `X~B(n,p)`: E=np, Var=np(1−p).
2. Normal: z = (x−μ)/σ; 68–95–99.7 %.
3. Expected value `E(X) = Σ x P(x)`; Var = E(X²) − [E(X)]².
**Worked example.** B(10,0.3): E=3, Var=2.1.
**Common errors.** Using Var instead of SD in z.
> **🧠 Mnemonic — empirical rule**
> **"68-95-99.7 → 1-2-3 sigma"**
> *Why it sticks:* counting sigma.

---

## Topic 5 — Calculus

### 5.1 Differentiation and implicit differentiation
**Definition.** Derivative `f′(x) = lim (f(x+h) − f(x))/h`.
**Key facts**
1. Chain, product, quotient rules; `d/dx sinx = cosx`, `d/dx eˣ = eˣ`, `d/dx ln x = 1/x`.
2. Implicit: differentiate both sides w.r.t. x, `dy/dx` factors.
3. Stationary points f′=0; points of inflection f″=0 with sign change.
**Worked example.** x² + y² = 25 → dy/dx = −x/y.
**Common errors.** Forgetting dy/dx in implicit.
> **🧠 Mnemonic — product & quotient**
> **"Low d-High minus High d-Low over Low-Low"**
> *Why it sticks:* chant for quotient rule.

### 5.2 Integration techniques
**Definition.** Antiderivative; definite integral gives area.
**Key facts**
1. Substitution; integration by parts `∫u dv = uv − ∫v du`.
2. Partial fractions; volume of revolution `π∫y² dx`.
3. Standard: ∫1/x = ln|x| + C.
**Worked example.** ∫x eˣ dx = xeˣ − eˣ + C.
**Common errors.** Missing +C; forgetting to change limits.
> **🧠 Mnemonic — choosing u (LIATE)**
> **LIATE** — Log, Inverse trig, Algebraic, Trig, Exponential
> *Why it sticks:* u = whichever comes first.

### 5.3 Differential equations
**Definition.** An equation involving derivatives; separable `dy/dx = f(x)g(y)`.
**Key facts**
1. Separate variables and integrate; use initial conditions.
2. Integrating-factor method for first-order linear.
3. Euler's method `y_{n+1} = y_n + h f(x_n,y_n)`.
**Worked example.** dy/dx = 2y, y(0)=1 → y = e^(2x).
**Common errors.** Dividing by y without checking y=0.

### 5.4 Maclaurin series
**Definition.** `f(x) = Σ f⁽ⁿ⁾(0)xⁿ/n!`.
**Key facts**
1. `eˣ = 1 + x + x²/2! + …`; `sinx = x − x³/3! + …`; `cosx = 1 − x²/2! + …`; `ln(1+x) = x − x²/2 + x³/3…`.
2. L'Hôpital for indeterminate limits.
**Worked example.** lim (sinx)/x → 1.
**Common errors.** Mixing sin and cos terms.
> **🧠 Mnemonic — series parity**
> **"Sin is odd, Cos is even"**
> *Why it sticks:* odd powers only in sin.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Induction steps | BASC | Base, Assume, Show, Conclude |
| 2 | Trig signs | ASTC | All, Sin, Tan, Cos |
| 3 | AP vs GP | AP adds, GP multiplies | |
| 4 | Transformations | Inside opposite | |
| 5 | Log laws | Times→plus… | |
| 6 | SOH-CAH-TOA | SOH-CAH-TOA | |
| 7 | Empirical rule | 68-95-99.7 | |
| 8 | Quotient rule | Low d-High… | |
| 9 | Parts | LIATE | |
| 10 | Series parity | Sin odd, Cos even | |

---

## Sources
IB Mathematics: Analysis and Approaches guide (2019). Parent syllabus: `01-School/Class-12/National/IB-India/IB-India_Class-12_Science-PCM.md`.
