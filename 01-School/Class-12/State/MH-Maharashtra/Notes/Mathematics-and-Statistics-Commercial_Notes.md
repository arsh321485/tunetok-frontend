---
notes_for: school|MH|Class-12|Commerce
board: MSBSHSE (Maharashtra State Board, HSC)
level: Class 12 (SYJC) - Commerce
subject: Mathematics and Statistics (Commercial) - Part I and Part II
textbook: Mathematics and Statistics (Commerce) Part I and Part II, Standard Twelve (Balbharati, 2020 edition)
session: 2026-27
mnemonic_count: 16
last_written: 2026-10-17
---

# Maharashtra HSC Class 12 Commerce — Mathematics & Statistics (Commercial), Parts I & II: Complete Study Notes
*Based on the syllabus in `../MH_Class-12_Commerce.md` §3.4 · Textbook: Mathematics and Statistics (Commerce) Parts I and II, Std XII (Balbharati)*

## How to use these notes
Part I (Chapters 1-8) and Part II (Chapters 1-8) are sixteen `##` sections; each syllabus sub-topic has a `###` heading. Notation: `^` for powers, `√` for roots, `Σ` for sum, `∫` for integral.

> ⚠️ Unverified — the Balbharati text's exact chapter contents (for example the switching-circuit and quantifier depth in logic, and whether Walsh's index number and restricted assignments are examinable) follow the parent syllabus and standard treatment; confirm in the edition.

---

# PART I

## Part I, Chapter 1 — Mathematical Logic

### 1.1 Statements and logical connectives

**Definition.** A **statement** is a declarative sentence that is either true or false but not both. Connectives: **and (∧)**, **or (∨)**, **not (~)**, **if…then (→)**, **if and only if (↔)**.

**Key facts.** Questions, commands, exclamations are not statements. Negation: ~p. Conjunction p∧q true only if both true. Disjunction p∨q false only if both false. Conditional p→q false only when p is T and q is F. Biconditional p↔q true when both have the same truth value.

### 1.2 Truth tables

**Rules.** For n statements, 2^n rows.

| p | q | p∧q | p∨q | p→q | p↔q |
|---|---|---|---|---|---|
| T | T | T | T | T | T |
| T | F | F | T | F | F |
| F | T | F | T | T | F |
| F | F | F | F | T | T |

> **🧠 Mnemonic — When is a conditional false?**
> **"Promise broken"**
> p→q is false only when
> p — True (the promise was made)
> q — False (the promise not kept)
> *Why it sticks:* a promise is broken only if the condition happens and the result does not.

### 1.3 Statement patterns and logical equivalence

**Definition.** Two statement patterns are **logically equivalent (≡)** if they have identical truth tables.

**Key facts.** p→q ≡ ~p∨q; p↔q ≡ (p→q)∧(q→p); ~(p→q) ≡ p∧~q.

### 1.4 Tautology, contradiction and contingency

**Definition.** **Tautology**: always true; **contradiction**: always false; **contingency**: sometimes true, sometimes false.

**Worked example.** p∨~p is a tautology; p∧~p a contradiction.

### 1.5 Quantifiers and quantified statements

**Definition.** **Universal quantifier ∀** ("for all") and **existential quantifier ∃** ("there exists"). A statement with a quantifier is a quantified statement.

### 1.6 Duality

**Definition.** The **dual** of a statement is obtained by interchanging ∧ with ∨, and T (tautology) with F (contradiction); other symbols remain unchanged.

**Worked example.** Dual of (p∧q)∨r is (p∨q)∧r.

### 1.7 Negation of compound and quantified statements

**Rules (De Morgan).** ~(p∧q) ≡ ~p∨~q; ~(p∨q) ≡ ~p∧~q; ~(∀x p(x)) ≡ ∃x ~p(x); ~(∃x p(x)) ≡ ∀x ~p(x).

### 1.8 Converse, inverse and contrapositive

**Rules.** For p→q: **converse** q→p; **inverse** ~p→~q; **contrapositive** ~q→~p. The conditional and its contrapositive are equivalent; the converse and the inverse are equivalent to each other.

> **🧠 Mnemonic — Forms of a conditional**
> **"C-I-C"**
> C — Converse: swap (q→p)
> I — Inverse: negate both (~p→~q)
> C — Contrapositive: swap and negate (~q→~p)
> *Why it sticks:* only the contrapositive "counters" the original — same truth value.

### 1.9 Algebra of statements

**Key facts.** Idempotent (p∧p ≡ p), commutative, associative, distributive (p∧(q∨r) ≡ (p∧q)∨(p∧r)), identity (p∧T ≡ p, p∨F ≡ p), complement (p∨~p ≡ T), involution (~~p ≡ p), De Morgan, absorption.

### 1.10 Switching circuits

**Key facts.** Switches in **series** ↔ conjunction (∧); in **parallel** ↔ disjunction (∨). Current flows when the switch is closed (T). Simplify using the algebra of statements.

**Worked example.** Series switches p and q in parallel with ~p: (p∧q)∨~p ≡ ~p∨q.

---

## Part I, Chapter 2 — Matrices

### 2.1 Elementary transformations

**Definition.** Three **elementary row (column) transformations**: (i) interchange Ri ↔ Rj; (ii) multiply a row by non-zero k, Ri → kRi; (iii) add k times a row to another, Ri → Ri + kRj.

### 2.2 Inverse of a matrix by elementary transformations

**Rule.** Write A = IA and apply **only row** (or only column) transformations to reduce the left side to I; the right-side identity becomes A^(-1). A^(-1) exists only if |A| ≠ 0.

**Worked example.** A = [[1,2],[3,5]]. [A | I]: R2 → R2 − 3R1 gives [[1,2 | 1,0],[0,−1 | −3,1]]; R2 → −R2: [[1,2 | 1,0],[0,1 | 3,−1]]; R1 → R1 − 2R2: [[1,0 | −5,2],[0,1 | 3,−1]]. So A^(-1) = [[−5,2],[3,−1]].

### 2.3 Inverse by the adjoint method

**Formula.** **A^(-1) = (1/|A|) adj A**; adj A is the transpose of the cofactor matrix. For 2×2 [[a,b],[c,d]]: adj = [[d,−b],[−c,a]].

### 2.4 Solving a system of linear equations by the method of inversion

**Rule.** For AX = B with |A| ≠ 0, **X = A^(-1)B**.

**Worked example.** x + 2y = 4, 3x + 5y = 11. A^(-1) = [[−5,2],[3,−1]]; X = [[−5·4+2·11],[3·4−11]] = [[2],[1]]. So x = 2, y = 1.

### 2.5 Solving by the method of reduction

**Rule.** Write the augmented matrix [A | B] and reduce A to upper triangular/identity by row operations; back-substitute. Row of zeros with non-zero constant → inconsistent.

> **🧠 Mnemonic — Adjoint method steps**
> **"MCTD"**
> M — Minors
> C — Cofactors (signs)
> T — Transpose → adjoint
> D — Divide by determinant
> *Why it sticks:* "Many Cats Tire Dogs."

**Common errors.** Mixing row and column operations in one inverse; forgetting to divide by |A|.

---

## Part I, Chapter 3 — Differentiation

### 3.1 Derivatives of composite functions

**Rule (chain rule).** If y = f(u), u = g(x): dy/dx = (dy/du)(du/dx).

**Worked example.** y = (3x²+1)^5 → dy/dx = 5(3x²+1)^4 · 6x = 30x(3x²+1)^4.

### 3.2 Derivatives of inverse functions

**Rule.** dy/dx = 1/(dx/dy), dx/dy ≠ 0.

### 3.3 Implicit functions

**Rule.** Differentiate both sides with respect to x, treating y as a function of x, and solve for dy/dx.

**Worked example.** x² + y² = 25 → 2x + 2y dy/dx = 0 → dy/dx = −x/y.

### 3.4 Parametric functions

**Rule.** x = f(t), y = g(t): dy/dx = (dy/dt) ÷ (dx/dt).

### 3.5 Logarithmic differentiation

**Rule.** For y = u^v or products/quotients of many factors: take log, differentiate. d/dx(x^x) = x^x(1 + log x).

### 3.6 Derivatives of inverse trigonometric functions

**Formulas.** d/dx(sin⁻¹x) = 1/√(1−x²); d/dx(cos⁻¹x) = −1/√(1−x²); d/dx(tan⁻¹x) = 1/(1+x²); d/dx(cot⁻¹x) = −1/(1+x²); d/dx(sec⁻¹x) = 1/(x√(x²−1)); d/dx(cosec⁻¹x) = −1/(x√(x²−1)).

> **🧠 Mnemonic — Inverse trig derivatives**
> **"Co- flips the sign"**
> sin⁻¹, tan⁻¹, sec⁻¹ — positive
> cos⁻¹, cot⁻¹, cosec⁻¹ — negative (the "co" ones)
> *Why it sticks:* every "co-" function is the negative of its partner.

### 3.7 Second- and higher-order derivatives

**Rule.** d²y/dx² = d/dx(dy/dx). For parametric: d²y/dx² = d/dt(dy/dx) ÷ (dx/dt).

---

## Part I, Chapter 4 — Applications of Derivatives

### 4.1 The derivative as a rate measure

**Rule.** dy/dx is the rate of change of y with respect to x. If s is displacement, v = ds/dt, a = dv/dt.

### 4.2 Demand and supply functions

**Definition.** **Demand function** p = f(x) or x = D(p); **supply function** x = S(p). Revenue R = p·x; Cost C(x); Profit π = R − C.

### 4.3 Elasticity of demand by the calculus method

**Formula.** **η = −(p/x)(dx/dp)** (equivalently η = −(dx/dp)/(x/p)). Demand is elastic if η > 1, inelastic if η < 1, unitary if η = 1.

**Worked example.** x = 100 − 2p at p = 20: x = 60, dx/dp = −2 → η = (20/60)(2) = 2/3 (inelastic).

### 4.4 Marginal cost and marginal revenue; relation to elasticity

**Formulas.** MC = dC/dx; MR = dR/dx; AR = R/x = p; AC = C/x. **MR = p(1 − 1/η)** (where η is demand elasticity).

### 4.5 Increasing and decreasing functions

**Rule.** f′(x) > 0 on an interval → increasing; f′(x) < 0 → decreasing.

### 4.6 Maxima and minima

**Rule.** Stationary points: f′(x) = 0. If f″(x) < 0 → local maximum; f″(x) > 0 → local minimum; if f″ = 0, test fails (use first-derivative test).

### 4.7 Profit maximisation and cost minimisation

**Rule.** Profit is maximum where MR = MC and d²π/dx² < 0; average cost is minimum where MC = AC (dAC/dx = 0, d²AC/dx² > 0).

**Worked example.** R = 20x − x², C = 2x + 5. π = 18x − x² − 5; dπ/dx = 18 − 2x = 0 → x = 9; d²π/dx² = −2 < 0 → maximum; π = 162 − 81 − 5 = 76.

> **🧠 Mnemonic — Second-derivative test**
> **"Negative = Nest top (max), Positive = Pit (min)"**
> f″ < 0 — Maximum (curve like ∩)
> f″ > 0 — Minimum (curve like ∪)
> *Why it sticks:* a frown is a max, a smile is a min.

**Common errors.** Not checking the second derivative; forgetting x must be positive/in domain.

---

## Part I, Chapter 5 — Integration

### 5.1 Integration as the inverse of differentiation

**Definition.** ∫f(x)dx = F(x) + c where F′(x) = f(x); c is the constant of integration.

### 5.2 Standard integrals

**Formulas.** ∫x^n dx = x^(n+1)/(n+1) + c (n ≠ −1); ∫1/x dx = log|x| + c; ∫e^x dx = e^x + c; ∫a^x dx = a^x/log a + c; ∫sin x dx = −cos x + c; ∫cos x dx = sin x + c; ∫sec²x dx = tan x + c; ∫1/(1+x²) dx = tan⁻¹x + c; ∫1/√(1−x²) dx = sin⁻¹x + c.

### 5.3 Integration by substitution

**Rule.** Put t = g(x), dt = g′(x)dx. **Standard**: ∫f′(x)/f(x) dx = log|f(x)| + c.

**Worked example.** ∫2x/(x²+1) dx = log(x²+1) + c.

### 5.4 Integration by parts

**Formula.** **∫u·v dx = u∫v dx − ∫(u′ ∫v dx)dx**. Choose u by **ILATE**.

> **🧠 Mnemonic — Choice of u in integration by parts**
> **"ILATE"**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the first function in the list becomes u. Standard: ∫e^x[f(x)+f′(x)]dx = e^x f(x) + c.

### 5.5 Integration by partial fractions

**Rule.** Resolve proper rational functions: (px+q)/((x−a)(x−b)) = A/(x−a) + B/(x−b); repeated factor (x−a)² → A/(x−a) + B/(x−a)²; irreducible quadratic → (Ax+B)/(x²+…).

**Worked example.** 1/((x−1)(x−2)) = 1/(x−2) − 1/(x−1) → ∫ = log|(x−2)/(x−1)| + c.

### 5.6 Integrals of the standard algebraic forms

**Formulas.** ∫dx/(x²−a²) = (1/2a)log|(x−a)/(x+a)| + c; ∫dx/(a²−x²) = (1/2a)log|(a+x)/(a−x)| + c; ∫dx/(x²+a²) = (1/a)tan⁻¹(x/a) + c; ∫dx/√(x²+a²) = log|x+√(x²+a²)| + c; ∫dx/√(x²−a²) = log|x+√(x²−a²)| + c; ∫dx/√(a²−x²) = sin⁻¹(x/a) + c.

---

## Part I, Chapter 6 — Definite Integration

### 6.1 The definite integral as the limit of a sum

**Definition.** ∫ₐᵇ f(x)dx = lim(n→∞) Σ f(xᵢ)Δx — the area under the curve from a to b.

### 6.2 The fundamental theorem

**Theorem.** If F′(x) = f(x), **∫ₐᵇ f(x)dx = F(b) − F(a)**.

### 6.3 Evaluation by substitution and by parts

**Rule.** In substitution, **change the limits** with the variable. By parts: ∫ₐᵇ u v dx = [u∫v]ₐᵇ − ∫ₐᵇ u′(∫v)dx.

**Worked example.** ∫₀¹ 2x(x²+1)^3 dx, t = x²+1 → ∫₁² t³ dt = (16−1)/4 = 15/4.

### 6.4 Properties of definite integrals

**Properties.**
1. ∫ₐᵇ f(x)dx = ∫ₐᵇ f(t)dt (variable is a dummy).
2. ∫ₐᵇ = −∫ᵦₐ.
3. ∫ₐᵇ = ∫ₐᶜ + ∫ᶜᵇ.
4. **King property**: ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx.
5. ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx.
6. ∫₋ₐᵃ f(x)dx = 2∫₀ᵃ f(x)dx if f is even; 0 if odd.
7. ∫₀²ᵃ f(x)dx = 2∫₀ᵃ f(x)dx if f(2a−x) = f(x); 0 if f(2a−x) = −f(x).

> **🧠 Mnemonic — Even/odd limits**
> **"Even doubles, Odd zeroes"**
> Even f over (−a, a) — 2∫₀ᵃ
> Odd f over (−a, a) — 0
> *Why it sticks:* an odd function cancels itself, an even one adds.

---

## Part I, Chapter 7 — Applications of Definite Integration

### 7.1 Area under a curve

**Formula.** Area under y = f(x) from x = a to x = b above x-axis = ∫ₐᵇ y dx (take modulus if below).

### 7.2 Area bounded by a curve and a line

**Rule.** Find the points of intersection and integrate the difference (upper − lower) between those limits.

### 7.3 Area between two curves

**Formula.** Area = ∫ₐᵇ [f(x) − g(x)]dx, where f(x) ≥ g(x).

**Worked example.** Area under y = x² from 0 to 3: [x³/3]₀³ = 9 sq. units.

### 7.4 Consumer's surplus and producer's surplus

**Formulas.** At equilibrium (x₀, p₀): **CS = ∫₀^(x₀) D(x)dx − p₀x₀**; **PS = p₀x₀ − ∫₀^(x₀) S(x)dx**.

**Worked example.** D(x) = 20 − x, equilibrium x₀ = 5, p₀ = 15: CS = [20x − x²/2]₀⁵ − 75 = (100 − 12.5) − 75 = 12.5.

### 7.5 Total cost/revenue from marginal functions

**Rule.** C(x) = ∫MC dx + k (k = fixed cost); R(x) = ∫MR dx (R(0) = 0).

---

## Part I, Chapter 8 — Differential Equation and Applications

### 8.1 Order and degree

**Definition.** **Order** = order of the highest derivative; **degree** = power of the highest-order derivative when the equation is a polynomial in derivatives (positive integer).

### 8.2 Formation of a differential equation

**Rule.** For a family with n arbitrary constants, differentiate n times and eliminate the constants; the result is of order n.

### 8.3 Variables separable

**Rule.** dy/dx = f(x)g(y) → ∫dy/g(y) = ∫f(x)dx + c.

### 8.4 Homogeneous equations

**Rule.** dy/dx = f(y/x): put y = vx, dy/dx = v + x dv/dx, separate.

### 8.5 Linear differential equations of the first order

**Rule.** dy/dx + Py = Q (P, Q functions of x): **integrating factor I.F. = e^(∫P dx)**; solution y·(I.F.) = ∫Q·(I.F.)dx + c.

**Worked example.** dy/dx + y = e^(−x): P = 1, I.F. = e^x; y e^x = ∫1 dx = x + c → y = (x + c)e^(−x).

### 8.6 Applications — growth and decay, population growth, Newton's law of cooling, economics

**Rules.** Growth/decay: dN/dt = kN → N = N₀e^(kt) (k > 0 growth, k < 0 decay). Newton's cooling: dT/dt = −k(T − Tₛ) → T = Tₛ + (T₀ − Tₛ)e^(−kt). Economics: use MC or MR (rate) relations, e.g. dC/dx = f(x) with C(0) = fixed cost.

> **🧠 Mnemonic — Types of first-order equations**
> **"VHL"**
> V — Variables separable
> H — Homogeneous (y = vx)
> L — Linear (I.F. = e^(∫P dx))
> *Why it sticks:* "Very High Level" — identify the type first.

---

# PART II

## Part II, Chapter 1 — Commission, Brokerage and Discount

### 1.1 Meaning of commission, brokerage, del credere agent and factor

**Definition.** **Commission** is a payment, usually a percentage of the transaction value, to an agent. **Brokerage** is the fee of a broker who brings buyers and sellers together. A **del credere agent** guarantees payment by the buyer and gets an extra commission for that risk. A **factor** is an agent who has possession of goods and can sell in his own name.

### 1.2 Computation of commission and brokerage

**Formulas.** Commission = Rate % × Sale value. Agent sells goods worth S at c% commission: Net to principal = S − cS/100. If the agent buys goods, amount spent = price × (1 + rate).

**Worked example.** Goods sold 50,000; commission 4% → 2,000; net 48,000.

### 1.3 Bills of exchange — face value, present worth, true discount, banker's discount, banker's gain

**Formulas.** Face value (F) = amount due at maturity. **True discount (TD)** = F − PW; **Present worth** PW = F/(1 + rt) where r is rate per annum (decimal) and t years; **TD = PW·r·t = F·rt/(1+rt)**. **Banker's discount (BD)** = F·r·t (simple interest on face value). **Banker's gain (BG)** = BD − TD = TD·r·t = (TD)²/PW.

### 1.4 Relationships and discounting of bills

**Relations.** BD = TD + BG; BG = TD × rt; F = (BD × TD)/BG; PW = TD²/BG; BD = F·rt. Cash value (proceeds) of a discounted bill = F − BD.

**Worked example.** F = 5,100, r = 8%, t = 3 months = 0.25: BD = 5100 × 0.08 × 0.25 = 102; PW = 5100/1.02 = 5000; TD = 100; BG = 2.

> **🧠 Mnemonic — Discount identities**
> **"BD = TD + BG"**
> B — Banker's discount (on face value F)
> T — True discount (on present worth)
> G — Gain = interest on TD
> *Why it sticks:* the banker earns an extra "gain" by charging interest on the larger base F.

### 1.5 Date of maturity and days of grace

**Rule.** Legal due date = nominal due date + 3 days of grace. Unexpired time is counted from the discounting date to the legal due date.

---

## Part II, Chapter 2 — Insurance and Annuity

### 2.1 Principles of insurance

**Key facts.** Utmost good faith, insurable interest, indemnity, contribution, subrogation.

### 2.2 Fire, marine, accident and life insurance

**Key facts.** **Fire**: insures property against fire; indemnity contract. **Marine**: cargo, ship, freight. **Accident**: personal injury, motor, burglary. **Life**: sum assured paid at maturity or death; not a contract of indemnity.

### 2.3 Policy value, property value and the average clause; claims

**Rules.** Premium = rate × policy value. **Average clause**: if the property is under-insured, claim = (Policy value ÷ Property value) × Loss (limited to policy value). If fully insured (policy ≥ property value), claim = actual loss (up to the policy).

**Worked example.** Property worth 10,00,000, insured for 6,00,000, loss 4,00,000 under average clause: claim = 6/10 × 4,00,000 = 2,40,000.

### 2.4 Annuity — meaning and types

**Definition.** An **annuity** is a series of equal payments at regular intervals. **Ordinary (immediate)** — at end of each period; **annuity due** — at start; **deferred** — begins after a delay; **perpetuity** — continues forever.

### 2.5 Accumulated value and present value of an annuity

**Formulas** (payment C, rate i per period, n periods). **Accumulated value** of an ordinary annuity: **A = C[(1+i)^n − 1]/i**. **Present value**: **P = C[1 − (1+i)^(−n)]/i**. Annuity due: multiply by (1+i). Perpetuity: **P = C/i**.

**Worked example.** C = 1,000, i = 10%, n = 3: A = 1000 × (1.331 − 1)/0.1 = 3,310; P = 1000 × (1 − 0.7513)/0.1 = 2,487.

### 2.6 Sinking fund and the equated monthly instalment (EMI)

**Formulas.** **Sinking fund** instalment C = A·i/[(1+i)^n − 1] for a target A. **EMI** for a loan P: **EMI = P·i·(1+i)^n/[(1+i)^n − 1]**, i monthly rate.

> **🧠 Mnemonic — Annuity formulas**
> **"A grows, P discounts"**
> A — Accumulated: ((1+i)^n − 1)/i
> P — Present: (1 − (1+i)^(−n))/i
> Due — times (1+i)
> Perpetuity — C/i
> *Why it sticks:* growth has (1+i)^n on top; present value brings it to the bottom.

**Common errors.** Using years for n when payments are monthly; using annual rate for monthly periods.

---

## Part II, Chapter 3 — Linear Regression

### 3.1 Meaning of regression; correlation versus regression

**Definition.** **Regression** is the statistical method of estimating the average value of one variable from the known value of another. Correlation measures the degree of linear relationship; regression gives the functional relationship and allows prediction. r is symmetric, regression coefficients are not.

### 3.2 Lines of regression of Y on X and X on Y

**Formulas.** **Y on X**: Y − Ȳ = b_yx(X − X̄). **X on Y**: X − X̄ = b_xy(Y − Ȳ). Both lines pass through (X̄, Ȳ).

### 3.3 Regression coefficients and their properties

**Formulas.** **b_yx = r·σ_y/σ_x = [nΣxy − ΣxΣy]/[nΣx² − (Σx)²]** and **b_xy = r·σ_x/σ_y**. Properties: **r² = b_yx·b_xy**; both have the same sign as r; both cannot exceed 1 in magnitude simultaneously (b_yx·b_xy ≤ 1); AM of b_yx and b_xy ≥ r; regression coefficients are independent of change of origin but not of scale.

### 3.4 Relation between r and the regression coefficients

**Formula.** **r = ±√(b_yx·b_xy)**; the sign is that of the regression coefficients.

**Worked example.** b_yx = 0.8, b_xy = 0.45 → r = √0.36 = 0.6.

### 3.5 Estimation from the lines

**Rule.** Use the line of Y on X to estimate Y for a given X; use the X on Y line to estimate X for a given Y.

### 3.6 Problems on regression

**Worked example.** n = 5, Σx = 15, Σy = 20, Σxy = 70, Σx² = 55. b_yx = (5×70 − 15×20)/(5×55 − 225) = 50/50 = 1; X̄ = 3, Ȳ = 4. Line Y on X: Y − 4 = 1(X − 3) → Y = X + 1. Estimate at X = 6: Y = 7.

> **🧠 Mnemonic — Which regression coefficient?**
> **"b_yx has σ_y on top"**
> b_yx = r·σ_y/σ_x (Y on X)
> b_xy = r·σ_x/σ_y (X on Y)
> r² = b_yx × b_xy
> *Why it sticks:* the first subscript letter is the numerator's σ.

**Common errors.** Using the wrong line for estimation; wrong sign of r.

---

## Part II, Chapter 4 — Time Series

### 4.1 Meaning and uses of a time series

**Definition.** A **time series** is a set of observations of a variable arranged in chronological order. Uses: forecasting, planning, comparing, understanding past behaviour.

### 4.2 Components

**Key facts.** **Secular trend (T)** — long-term movement; **seasonal variation (S)** — regular within a year; **cyclical variation (C)** — oscillation over more than a year (business cycle); **irregular variation (I)** — random (floods, strikes). Models: additive Y = T + S + C + I; multiplicative Y = T × S × C × I.

> **🧠 Mnemonic — Components of a time series**
> **"TSCI"**
> T — Trend (long term)
> S — Seasonal (within a year)
> C — Cyclical (several years)
> I — Irregular (random)
> *Why it sticks:* "Time Shows Cycles, Irregularities."

### 4.3 Measurement of trend — graphical method

**Rule.** Plot the series, draw a free-hand smooth curve through the plotted points to show the general direction. Simple but subjective.

### 4.4 Method of moving averages

**Rule.** For a period m: average of m consecutive values placed at the middle. For odd m, the centre value is the trend; for even m, centre the averages by taking a 2-term moving average of the moving averages. Eliminates cyclical fluctuations if m equals the cycle length. Loses (m−1) values at the ends.

**Worked example.** Values 5, 7, 9, 11, 13; 3-yearly moving averages: 7, 9, 11.

### 4.5 Method of least squares — fitting a straight-line trend

**Formulas.** Y = a + bX. Normal equations: ΣY = na + bΣX; ΣXY = aΣX + bΣX². If X is measured from the middle (ΣX = 0): **a = ΣY/n, b = ΣXY/ΣX²**.

**Worked example.** Years −2…+2 (X): Y = 4, 6, 8, 10, 12: a = 8; b = (−8−6+0+10+24)/10 = 2 → Y = 8 + 2X.

### 4.6 Estimation of trend values

**Rule.** Substitute X for the required year in the fitted trend line. Forecast for X = 3: Y = 8 + 6 = 14.

---

## Part II, Chapter 5 — Index Numbers

### 5.1 Meaning, types and uses

**Definition.** An **index number** is a number measuring the relative change in a variable over time against a base period (= 100). Uses: price movements, cost of living, wage adjustment, policy.

### 5.2 Simple and weighted aggregate index numbers

**Formulas.** Simple aggregate: **ΣP₁/ΣP₀ × 100**. Weighted: ΣP₁W/ΣP₀W × 100.

### 5.3 Laspeyre's, Paasche's, Dorbish–Bowley, Fisher's ideal and Marshall–Edgeworth

**Formulas.**
1. **Laspeyre**: P₀₁(L) = ΣP₁Q₀/ΣP₀Q₀ × 100 (base-year quantities).
2. **Paasche**: P₀₁(P) = ΣP₁Q₁/ΣP₀Q₁ × 100 (current-year quantities).
3. **Dorbish–Bowley**: arithmetic mean of Laspeyre and Paasche.
4. **Fisher**: geometric mean = √(L × P) — "ideal" (satisfies the time-reversal and factor-reversal tests).
5. **Marshall–Edgeworth**: Σ(Q₀+Q₁)P₁ / Σ(Q₀+Q₁)P₀ × 100.

> **🧠 Mnemonic — Index formulae**
> **"L-base, P-present; D-B mean, F-geometric, M-E sum"**
> L — Laspeyre: base-year quantities
> P — Paasche: current-year quantities
> D-B — Dorbish–Bowley: arithmetic mean of L and P
> F — Fisher: geometric mean of L and P
> M-E — Marshall–Edgeworth: sum of Q₀ + Q₁ as weights
> *Why it sticks:* "Base-first" is Laspeyre, "Present-first" is Paasche.

**Worked example.** ΣP₁Q₀ = 540, ΣP₀Q₀ = 450, ΣP₁Q₁ = 600, ΣP₀Q₁ = 480: L = 120; P = 125; DB = 122.5; F = √(120×125) = 122.47.

### 5.4 Walsh's index number

**Formula.** **Walsh = ΣP₁√(Q₀Q₁) / ΣP₀√(Q₀Q₁) × 100**, weights the geometric mean of the quantities.

### 5.5 Cost of living index number — aggregate expenditure and family budget methods

**Formulas.** **Aggregate expenditure (Laspeyre)**: CLI = ΣP₁Q₀/ΣP₀Q₀ × 100. **Family budget method**: CLI = ΣIW/ΣW where I = (P₁/P₀) × 100 and W = P₀Q₀ (weights = expenditure).

### 5.6 Real income and deflating

**Formulas.** **Real income = (Money income ÷ CLI) × 100**; **real wage index = (Money wage index ÷ CLI) × 100**. Deflating: dividing money values by the price index to find real values.

### 5.7 Limitations and errors

**Key facts.** Sampling errors; base-year choice; formula bias (Laspeyre overestimates, Paasche underestimates); changing quality and tastes; approximations.

---

## Part II, Chapter 6 — Linear Programming

### 6.1 Formulation of a linear programming problem

**Definition.** An **LPP** optimises (maximises or minimises) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities) and **non-negativity** x, y ≥ 0. **Decision variables** x, y are the quantities to be decided.

**Worked example.** A factory makes products A (profit 40) and B (profit 30); machine hours: 2x + y ≤ 100; labour: x + y ≤ 70; x, y ≥ 0. Maximise Z = 40x + 30y.

### 6.2 Graphical solution method

**Steps.** (1) Convert inequalities to equations and draw lines; (2) shade the feasible region; (3) identify corner points; (4) evaluate Z at each; (5) choose max/min.

### 6.3 Feasible and infeasible regions; bounded and unbounded regions

**Key facts.** **Feasible region** — set of points satisfying all constraints (including non-negativity); **infeasible** — no common region (no solution). Bounded: closed; max and min both exist. Unbounded: min may exist but max may not (check by the half-plane test).

### 6.4 Corner-point evaluation

**Theorem.** If an optimal solution exists, it occurs at a **corner (vertex)** of the feasible region.

**Worked example (continued).** Corners: (0,0), (50,0), (30,40), (0,70), where (30,40) is the intersection of 2x+y = 100 and x+y = 70. Z(0,0) = 0; Z(50,0) = 2000; Z(30,40) = 1200 + 1200 = 2400; Z(0,70) = 2100. Maximum Z = 2400 at (30, 40).

### 6.5 Problems on manufacturing, diet, transportation and allocation

**Key facts.** Manufacturing: maximise profit with resource limits. Diet: minimise cost subject to minimum nutrients (≥ constraints; usually unbounded region). Transportation/allocation: minimise cost of supply–demand shipping with ≤ and ≥ constraints.

> **🧠 Mnemonic — Steps in graphical LPP**
> **"FDCE"**
> F — Formulate (objective + constraints)
> D — Draw the lines
> C — Corner points of the feasible region
> E — Evaluate Z, pick optimum
> *Why it sticks:* "Find Drawn Corners, Evaluate."

**Common errors.** Forgetting x, y ≥ 0; not testing corner points of an unbounded region.

---

## Part II, Chapter 7 — Assignment Problem and Sequencing

### 7.1 The assignment problem — formulation

**Definition.** The **assignment problem** assigns n jobs to n workers (one each) to minimise total cost/time (or maximise profit). Cost matrix is n × n.

### 7.2 Solution by the Hungarian method

**Steps.** (1) Row reduction: subtract the row minimum from each row. (2) Column reduction: subtract column minimum from each column. (3) Cover all zeros with the minimum number of lines. (4) If lines = n, an assignment of zeros is possible; if not, subtract the smallest uncovered element from uncovered elements, add it at line intersections, repeat. (5) Make assignments, starting with rows/columns with a single zero. Total cost = sum of the original costs of assigned cells.

**Worked example.** Matrix [[9,11],[6,4]]. Row reduction: [[0,2],[2,0]]; assignments (1,1) and (2,2): cost 9 + 4 = 13.

### 7.3 Balanced and unbalanced assignment problems

**Rule.** If the number of jobs ≠ workers, add dummy rows/columns with zero cost to make it square.

### 7.4 Maximisation-type problems

**Rule.** Subtract every element from the largest element of the matrix (to form an opportunity-loss matrix) and then minimise; or multiply by −1 and add a constant.

### 7.5 Restricted assignments

**Rule.** If a worker cannot do a certain job, assign a very large cost M to that cell and proceed.

### 7.6 The sequencing problem — n jobs through two machines (Johnson's rule)

**Rule.** (1) Find the smallest processing time in the table. (2) If it is on Machine 1, schedule that job **first** (as early as possible); if on Machine 2, schedule it **last**. (3) Delete the job; repeat. Compute total elapsed time and idle time.

**Worked example.** Jobs A(3,6), B(7,2), C(4,5) on M1, M2. Min = 2 (B on M2) → last. Next min = 3 (A on M1) → first. Remaining C → middle: sequence A – C – B. Elapsed times: M1: A 0–3, C 3–7, B 7–14. M2: A 3–9, C 9–14, B 14–16. Total elapsed time = 16; idle time of M2 = 3 (before A); M1 idle after 14 = 2.

### 7.7 n jobs through three machines

**Rule.** Convert to two machines if min(M1) ≥ max(M2) or min(M3) ≥ max(M2): fictitious machines G = M1 + M2 and H = M2 + M3, then apply Johnson's rule; compute elapsed time using the original three machines.

> **🧠 Mnemonic — Johnson's rule**
> **"Small on M1 → Front, Small on M2 → Back"**
> Smallest time on Machine 1 — schedule first
> Smallest time on Machine 2 — schedule last
> *Why it sticks:* the machine that starts the work keeps its short jobs at the front.

**Common errors.** Not adding a dummy to unbalanced matrices; computing elapsed time with the converted times.

---

## Part II, Chapter 8 — Probability Distributions

### 8.1 Random variables — discrete and continuous

**Definition.** A **random variable** X assigns a real number to each outcome of an experiment. **Discrete** takes countable values; **continuous** takes any value in an interval.

### 8.2 Probability mass function and the distribution of a discrete random variable

**Rules.** pmf: P(X = xᵢ) = pᵢ with **0 ≤ pᵢ ≤ 1 and Σpᵢ = 1**. Cumulative: F(x) = P(X ≤ x).

### 8.3 Expected value, variance and standard deviation

**Formulas.** **E(X) = μ = Σxᵢpᵢ**; **Var(X) = E(X²) − [E(X)]² = Σxᵢ²pᵢ − μ²**; **SD = √Var**.

**Worked example.** X = 0, 1, 2 with p = 0.2, 0.5, 0.3: E = 0.5 + 0.6 = 1.1; E(X²) = 0.5 + 1.2 = 1.7; Var = 1.7 − 1.21 = 0.49; SD = 0.7.

### 8.4 Probability density function and the cumulative distribution function

**Rules.** pdf f(x) ≥ 0 and ∫f(x)dx = 1 over the range; P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx; F(x) = ∫₋∞ˣ f(t)dt; f(x) = dF/dx. E(X) = ∫x f(x)dx; Var = ∫x²f(x)dx − μ².

### 8.5 Binomial distribution

**Definition.** n independent **Bernoulli trials** (each success p, failure q = 1 − p). **P(X = r) = nCr·p^r·q^(n−r)**, r = 0, 1, …, n.

**Formulas.** **Mean = np; Variance = npq; SD = √(npq)**.

**Worked example.** A fair coin tossed 4 times; P(exactly 2 heads) = 4C2 (½)⁴ = 6/16 = 3/8.

### 8.6 Poisson distribution

**Formula.** For rare events with mean m (conditions: n large, p small, np = m finite): **P(X = r) = e^(−m) m^r / r!**, r = 0, 1, 2, …; **mean = variance = m**. Used as an approximation to the binomial when n is large and p is small; take m = np.

**Worked example.** m = 2: P(X = 0) = e^(−2) = 0.1353; P(X = 1) = 2e^(−2) = 0.2707.

> **🧠 Mnemonic — Binomial vs Poisson**
> **"B: np, npq; P: m, m"**
> Binomial — mean np, variance npq (less than mean)
> Poisson — mean = variance = m
> *Why it sticks:* "Poisson is a Pair of equals" (mean = variance).

**Common errors.** Using Poisson when p is not small; forgetting q = 1 − p; not checking Σp = 1.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | When is a conditional false? | "Promise broken" | p→q is false only when; p — True (the promise was made); q — False (the promise not kept) |
| 2 | Forms of a conditional | "C-I-C" | C — Converse: swap (q→p); I — Inverse: negate both (~p→~q); C — Contrapositive: swap and negate (~q→~p) |
| 3 | Adjoint method steps | "MCTD" | M — Minors; C — Cofactors (signs); T — Transpose → adjoint; D — Divide by determinant |
| 4 | Inverse trig derivatives | "Co- flips the sign" | sin⁻¹, tan⁻¹, sec⁻¹ — positive; cos⁻¹, cot⁻¹, cosec⁻¹ — negative (the "co" ones) |
| 5 | Second-derivative test | "Negative = Nest top (max), Positive = Pit (min)" | f″ < 0 — Maximum (curve like ∩); f″ > 0 — Minimum (curve like ∪) |
| 6 | Choice of u in integration by parts | "ILATE" | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 7 | Even/odd limits | "Even doubles, Odd zeroes" | Even f over (−a, a) — 2∫₀ᵃ; Odd f over (−a, a) — 0 |
| 8 | Types of first-order equations | "VHL" | V — Variables separable; H — Homogeneous (y = vx); L — Linear (I.F. = e^(∫P dx)) |
| 9 | Discount identities | "BD = TD + BG" | B — Banker's discount (on face value F); T — True discount (on present worth); G — Gain = interest on TD |
| 10 | Annuity formulas | "A grows, P discounts" | A — Accumulated: ((1+i)^n − 1)/i; P — Present: (1 − (1+i)^(−n))/i; Due — times (1+i); Perpetuity — C/i |
| 11 | Which regression coefficient? | "b_yx has σ_y on top" | b_yx = r·σ_y/σ_x (Y on X); b_xy = r·σ_x/σ_y (X on Y); r² = b_yx × b_xy |
| 12 | Components of a time series | "TSCI" | T — Trend (long term); S — Seasonal (within a year); C — Cyclical (several years); I — Irregular (random) |
| 13 | Index formulae | "L-base, P-present; D-B mean, F-geometric, M-E sum" | L — Laspeyre: base-year quantities; P — Paasche: current-year quantities; D-B — Dorbish–Bowley: arithmetic mean of L and P; F — Fisher: geometric mean of L and P; M-E — Marshall–Edgeworth: sum of Q₀ + Q₁ as weights |
| 14 | Steps in graphical LPP | "FDCE" | F — Formulate (objective + constraints); D — Draw the lines; C — Corner points of the feasible region; E — Evaluate Z, pick optimum |
| 15 | Johnson's rule | "Small on M1 → Front, Small on M2 → Back" | Smallest time on Machine 1 — schedule first; Smallest time on Machine 2 — schedule last |
| 16 | Binomial vs Poisson | "B: np, npq; P: m, m" | Binomial — mean np, variance npq (less than mean); Poisson — mean = variance = m |

---

## Sources
- Mathematics and Statistics (Commerce) Part I and Part II, Std XII, Balbharati (2020 edition).
- Parent syllabus: `../MH_Class-12_Commerce.md` §3.4.
