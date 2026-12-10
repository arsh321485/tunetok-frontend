---
notes_for: school|TN-Tamil-Nadu|Class-12
board: Tamil Nadu State Board
level: Class 12 (Higher Secondary, Commerce stream, fourth optional)
subject: Business Mathematics and Statistics
textbook: Business Mathematics and Statistics, Standard Twelve, Vol. I and II (TN Textbook Corporation)
session: 2026-27
mnemonic_count: 38
last_written: 2026-10-19
---

# Tamil Nadu Class 12 — Business Mathematics and Statistics: Complete Study Notes
*Based on the syllabus in `../TN_Class-12_Commerce.md` §3.4 · Textbook: Business Mathematics and Statistics, Std XII, Vol. I and II (TN Textbook Corporation) · 90 theory + 10 internal marks*

## How to use these notes
Ten chapters (Vol. I: 1-5, Vol. II: 6-10) are ten `##` sections; every sub-topic of the syllabus table has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and (where a list/sequence exists) a Mnemonic. Each mnemonic is decoded directly beneath its trigger and all are collected in the Master List at the end. Arithmetic in the worked examples has been checked by back-substitution.

> ⚠️ Unverified — chapter-wise marks weightage of the 90-mark paper is not published in a retrievable form; these notes do not assert any. Standard table values (normal-curve areas, control-chart constants) are quoted from common statistical tables; in the exam use the tables printed in the textbook.

---

## Chapter 1 — Applications of Matrices and Determinants (Vol. I)

### 1.1 Rank of a matrix — by minors

**Definition.** The **rank** ρ(A) of a matrix A is the largest order r of a non-zero minor of A (a minor is the determinant of a square sub-matrix). ρ(A) = 0 only for the null matrix.

**Key facts**
1. For an m × n matrix, ρ(A) ≤ min(m, n).
2. ρ(A) = r means some r × r minor ≠ 0 and every minor of order greater than r is 0.
3. Rank of a non-singular n × n matrix is n; of the unit matrix Iₙ is n.
4. ρ(A) = ρ(Aᵀ).

**Rules.** Start with the highest-order minor. If it is non-zero, rank = that order. If zero, test the next lower order; the first order that gives a non-zero minor is the rank.

**Worked example.** A = [[1,2,3],[2,4,7],[3,6,10]].
|A| = 1(4·10 − 7·6) − 2(2·10 − 7·3) + 3(2·6 − 4·3) = 1(−2) − 2(−1) + 3(0) = 0. So ρ(A) < 3.
The 2 × 2 minor [[1,3],[2,7]] = 7 − 6 = 1 ≠ 0. Hence **ρ(A) = 2**.

**Common errors.** Stopping after finding one zero 2 × 2 minor and declaring rank 1 (you need *all* minors of that order to vanish). Treating rank as the number of non-zero rows of the *original* matrix.

> **🧠 Mnemonic — Procedure for rank by minors**
> **TOP-DOWN**
> T — Take the highest-order minor first
> O — If it is non-zero, rank equals that order
> P — Else Proceed to the next lower order
> D — Determinants of all minors of an order must vanish to reject it
> *Why it sticks:* you walk down a staircase from the top and stop at the first step that is non-zero.

### 1.2 Rank of a matrix — by elementary transformation

**Definition.** Rank by **elementary (row) transformations** means reducing A to **echelon form** using row operations (which do not change rank); the rank is the number of **non-zero rows** in the echelon form.

**Key facts**
1. Elementary operations: interchange Rᵢ ↔ Rⱼ; multiply a row by a non-zero constant; add a multiple of one row to another.
2. Echelon form: zero rows at the bottom; leading entry of each non-zero row lies to the right of the leading entry above.
3. Equivalent matrices have equal rank.

**Worked example.** A = [[1,2,−1,3],[2,4,1,−2],[3,6,3,−7]].
R₂ → R₂ − 2R₁: (0,0,3,−8). R₃ → R₃ − 3R₁: (0,0,6,−16). R₃ → R₃ − 2R₂: (0,0,0,0).
Echelon form has 2 non-zero rows, so **ρ(A) = 2**.

**Common errors.** Using column and row operations mixed carelessly in a system (for rank alone it is allowed, for solving it is not). Counting a row like (0,0,0,0) as non-zero.

> **🧠 Mnemonic — The three elementary row operations**
> **SAM**
> S — Swap two rows
> A — Add a multiple of one row to another
> M — Multiply a row by a non-zero constant
> *Why it sticks:* "Sam" is the friend who never changes the rank of the matrix.

### 1.3 Consistency of a system of linear equations

**Definition.** A system AX = B of m equations in n unknowns is **consistent** if it has at least one solution, **inconsistent** otherwise. The **augmented matrix** is [A | B].

**Key facts (Rouché–Capelli / rank test)**
1. ρ(A) ≠ ρ([A|B]) → inconsistent (no solution).
2. ρ(A) = ρ([A|B]) = n → consistent, **unique** solution.
3. ρ(A) = ρ([A|B]) < n → consistent, **infinitely many** solutions (n − ρ free variables).
4. Homogeneous system AX = 0 is always consistent; non-trivial solutions exist iff ρ(A) < n (i.e., |A| = 0 for square A).

**Worked example.** (a) x + y = 2, 2x + 2y = 5. [A|B] = [[1,1|2],[2,2|5]]; R₂ − 2R₁ = (0,0|1). ρ(A) = 1, ρ([A|B]) = 2 → **inconsistent**.
(b) x + y + z = 3, x − y + z = 1, 2x + 2z = 4. R₂ − R₁: (0,−2,0|−2); R₃ − 2R₁: (0,−2,0|−2); R₃ − R₂: zero row. ρ(A) = ρ([A|B]) = 2 < 3 → **infinitely many solutions** (y = 1, x + z = 2).

**Common errors.** Comparing ρ(A) with the number of *equations* instead of the number of *unknowns*. Forgetting that equal ranks alone do not mean "unique".

> **🧠 Mnemonic — Rank test outcomes**
> **NUI**
> N — Not equal ranks: No solution
> U — Equal and = n: Unique solution
> I — Equal and < n: Infinitely many solutions
> *Why it sticks:* "NUI" sounds like "new-ee": three results, one word.

### 1.4 Solution by Cramer's rule

**Definition.** **Cramer's rule** solves a square system AX = B with |A| ≠ 0 using ratios of determinants.

**Rules.** For x, y, z: x = Δₓ/Δ, y = Δ_y/Δ, z = Δ_z/Δ, where Δ = |A| and Δₓ is Δ with the x-column replaced by the constants. Valid only if Δ ≠ 0 (if Δ = 0, rule fails — use rank test).

**Worked example.** 2x + y = 5, x − 3y = −8.
Δ = 2(−3) − 1(1) = −7. Δₓ = 5(−3) − 1(−8) = −7. Δ_y = 2(−8) − 5(1) = −21.
x = −7/−7 = **1**, y = −21/−7 = **3**. Check: 2 + 3 = 5 ✓; 1 − 9 = −8 ✓.

**Common errors.** Replacing the wrong column; sign slips when expanding; applying the rule when Δ = 0.

> **🧠 Mnemonic — Cramer's replacement idea**
> **SWAP-DIVIDE**
> S — Substitute the constants column into the variable's column
> W — Work out that determinant (Δₓ, Δ_y, Δ_z)
> A — Also compute Δ of the coefficients
> P — Put Δ-variable over Δ
> *Why it sticks:* you swap one column, then divide by the original.

### 1.5 Solution by matrix inversion

**Definition.** For AX = B with |A| ≠ 0, **X = A⁻¹B**, where A⁻¹ = adj A / |A|.

**Rules.** For 2 × 2 A = [[a,b],[c,d]]: A⁻¹ = (1/(ad − bc))·[[d,−b],[−c,a]]. For larger A: adj A = transpose of the cofactor matrix.

**Worked example.** x + y = 5, 2x + 3y = 12. A = [[1,1],[2,3]], |A| = 1, A⁻¹ = [[3,−1],[−2,1]].
X = A⁻¹B = [3·5 − 12, −2·5 + 12] = [3, 2]. So **x = 3, y = 2**. Check: 2·3 + 3·2 = 12 ✓.

**Common errors.** Computing BA⁻¹ instead of A⁻¹B (order matters); forgetting to divide by |A|; wrong signs in the adjoint.

### 1.6 Solution by Gaussian elimination

**Definition.** **Gaussian elimination** reduces the augmented matrix [A|B] to upper-triangular (echelon) form by row operations, then solves by **back-substitution**.

**Worked example.** x + y + z = 6, x + 2y + 3z = 14, x + 4y + 9z = 36.
[1 1 1|6; 1 2 3|14; 1 4 9|36]. R₂ − R₁: (0,1,2|8). R₃ − R₁: (0,3,8|30). R₃ − 3R₂: (0,0,2|6).
z = 3; y + 2(3) = 8 → y = 2; x + 2 + 3 = 6 → x = 1. Check eq. 3: 1 + 8 + 27 = 36 ✓.

**Common errors.** Applying an operation to only some entries of a row (including the constant column); using column operations on the augmented matrix.

> **🧠 Mnemonic — Gaussian steps**
> **FEB**
> F — Form the augmented matrix
> E — Eliminate below each pivot (echelon form)
> B — Back-substitute from the last row up
> *Why it sticks:* three months' worth of steps: February comes before the rest of the year, as elimination comes before back-substitution.

### 1.7 Transition probability matrices and their business application

**Definition.** A **transition probability matrix (TPM)** P = [pᵢⱼ] gives the probability pᵢⱼ of moving from state i to state j in one step (a **Markov chain**). 

**Key facts**
1. 0 ≤ pᵢⱼ ≤ 1 and **each row sums to 1** (a stochastic matrix).
2. Distribution after n steps: π⁽ⁿ⁾ = π⁽⁰⁾ Pⁿ.
3. **Steady state** (equilibrium) π satisfies πP = π with Σπᵢ = 1.
4. Business use: **market-share** (brand switching) forecasts, customer retention, loan default states.

**Worked example.** Brands A, B. P = [[0.8,0.2],[0.3,0.7]]; initial shares (0.5, 0.5).
After 1 period: A = 0.5(0.8) + 0.5(0.3) = 0.55; B = 0.5(0.2) + 0.5(0.7) = 0.45.
After 2: A = 0.55(0.8) + 0.45(0.3) = 0.575; B = 0.425.
Steady state: 0.2π₁ = 0.3π₂ and π₁ + π₂ = 1 → π₁ = 0.6, π₂ = 0.4. Long-run shares 60 % and 40 %.

**Common errors.** Multiplying P by the vector in the wrong order; rows that do not sum to 1; using columns as the "from" state.

> **🧠 Mnemonic — Properties of a TPM**
> **ROW-1**
> R — Rows are probabilities (each between 0 and 1)
> O — Only rows (not columns) sum to one
> W — Ways to move: from-state is the row, to-state is the column
> 1 — Steady state: πP = π and Σπ = 1
> *Why it sticks:* the number 1 appears twice — row sum and steady-state sum.

### 1.8 Input–output analysis (Leontief): the technology matrix

**Definition.** **Input–output analysis** (Wassily Leontief) studies inter-industry flows: each industry's output is partly consumed by other industries (intermediate demand) and partly by final consumers. The **technology matrix** A = [aᵢⱼ] has aᵢⱼ = input from industry i needed per unit output of industry j.

**Key facts**
1. Basic model: X = AX + D, i.e. **(I − A)X = D**, X = output vector, D = final demand vector.
2. Column sums of A (for a productive economy) are less than 1.
3. Solution: **X = (I − A)⁻¹ D**; (I − A)⁻¹ is the Leontief inverse.

### 1.9 The Hawkins–Simon conditions

**Definition.** The **Hawkins–Simon conditions** guarantee a non-negative solution X ≥ 0 for every D ≥ 0 (a *viable* economy).

**Rules.** All leading principal minors of (I − A) must be positive: for a 2-sector economy, 1 − a₁₁ > 0 and |I − A| > 0.

**Common errors.** Checking only the determinant and ignoring the first minor.

### 1.10 Determination of output levels

**Worked example.** A = [[0.2,0.3],[0.4,0.1]], final demand D = (10, 20).
I − A = [[0.8,−0.3],[−0.4,0.9]]. H-S: 0.8 > 0 and |I − A| = 0.72 − 0.12 = 0.60 > 0 ✓.
(I − A)⁻¹ = (1/0.6)[[0.9,0.3],[0.4,0.8]].
X = (1/0.6)(0.9·10 + 0.3·20, 0.4·10 + 0.8·20) = (1/0.6)(15, 20) = **(25, 33.33)**.
Check: x₁ = 0.2(25) + 0.3(33.33) + 10 = 25 ✓.

**Common errors.** Using (A − I) or forgetting final demand; reading aᵢⱼ with indices reversed (row = supplier, column = user).

> **🧠 Mnemonic — Steps for Leontief output**
> **HIS-X**
> H — Hawkins–Simon check on I − A
> I — Invert (I − A)
> S — Substitute D (final demand)
> X — X = (I − A)⁻¹ D is the output vector
> *Why it sticks:* "his X" — the output belongs to the economy once all four steps are done.

---

## Chapter 2 — Integral Calculus – I (Vol. I)

### 2.1 Indefinite integrals

**Definition.** If d/dx[F(x)] = f(x), then **∫ f(x) dx = F(x) + c** is the **indefinite integral** of f; c is the arbitrary constant of integration.

**Key facts**
1. Integration is the reverse of differentiation.
2. The answer is a *family* of curves differing by a constant.
3. d/dx(∫f dx) = f(x).

**Worked example.** ∫(3x² + 2x + 1) dx = x³ + x² + x + c.

**Common errors.** Omitting + c; integrating a product as the product of integrals.

### 2.2 Standard forms and properties

**Rules (standard forms)**
- ∫xⁿ dx = xⁿ⁺¹/(n+1) + c (n ≠ −1); ∫1/x dx = log|x| + c
- ∫eˣ dx = eˣ + c; ∫aˣ dx = aˣ/log a + c
- ∫e^(ax+b) dx = e^(ax+b)/a + c; ∫(ax+b)ⁿ dx = (ax+b)ⁿ⁺¹/[a(n+1)] + c
- ∫sin x dx = −cos x + c; ∫cos x dx = sin x + c; ∫sec²x dx = tan x + c

**Properties.** ∫k f dx = k∫f dx; ∫(f ± g) dx = ∫f dx ± ∫g dx.

**Worked example.** ∫(4x³ − 5/x + 3e^(2x)) dx = x⁴ − 5 log|x| + (3/2)e^(2x) + c.

**Common errors.** ∫1/x dx written as x⁰/0; forgetting the 1/a factor for linear arguments.

### 2.3 Methods of integration — decomposition

**Definition.** The **decomposition method** splits the integrand into a sum of simpler terms by algebra (expanding, dividing, using identities) before integrating.

**Worked example.** ∫(x + 1)²/x dx = ∫(x + 2 + 1/x) dx = x²/2 + 2x + log|x| + c.

### 2.4 Methods of integration — substitution

**Rules.** Put u = g(x), du = g′(x)dx. Works when the integrand has the form f(g(x))·g′(x). Special: ∫f′(x)/f(x) dx = log|f(x)| + c.

**Worked example.** ∫2x(x² + 1)⁴ dx: u = x² + 1, du = 2x dx → ∫u⁴ du = (x² + 1)⁵/5 + c.

**Common errors.** Not changing dx to du; leaving the answer in u.

### 2.5 Integration by parts and Bernoulli's formula

**Rules.** **∫u dv = uv − ∫v du.** Choose u by the **ILATE** order (Inverse, Logarithmic, Algebraic, Trigonometric, Exponential). **Bernoulli's formula** (repeated parts, polynomial u): ∫u v dx = u v₁ − u′ v₂ + u″ v₃ − …, where v₁, v₂, … are successive integrals of v and u′, u″ successive derivatives.

**Worked example.** (i) ∫x eˣ dx = x eˣ − ∫eˣ dx = eˣ(x − 1) + c.
(ii) Bernoulli: ∫x² e^(2x) dx: u = x², v = e^(2x). = x²(e^(2x)/2) − 2x(e^(2x)/4) + 2(e^(2x)/8) = e^(2x)(x²/2 − x/2 + 1/4) + c. (Differentiating returns x²e^(2x) ✓.)

**Common errors.** Choosing u = exponential and making the integral harder; sign alternation lost in Bernoulli's formula.

> **🧠 Mnemonic — Choosing u in integration by parts**
> **ILATE**
> I — Inverse trigonometric (tan⁻¹x)
> L — Logarithmic (log x)
> A — Algebraic (x², x)
> T — Trigonometric (sin x)
> E — Exponential (eˣ)
> *Why it sticks:* take as u the function that comes first in the word; the later one is integrated as dv.

### 2.6 Integration by partial fractions

**Rules.** For a proper rational function split by factors: 1/((x−a)(x−b)) = A/(x−a) + B/(x−b); repeated factor (x−a)² gives A/(x−a) + B/(x−a)²; quadratic factor gives (Ax+B)/(ax²+bx+c). If degree numerator ≥ denominator, divide first.

**Worked example.** ∫dx/((x−1)(x+2)): 1 = A(x+2) + B(x−1). x = 1 → A = 1/3; x = −2 → B = −1/3.
Integral = (1/3)log|x−1| − (1/3)log|x+2| + c = (1/3) log|(x−1)/(x+2)| + c.

**Common errors.** Not dividing an improper fraction first; omitting the A/(x−a) term of a repeated factor.

> **🧠 Mnemonic — Forms of partial fractions**
> **LRQ**
> L — Linear factor: one constant, A/(x−a)
> R — Repeated factor: one term per power
> Q — Quadratic factor: linear numerator, (Ax+B)
> *Why it sticks:* "Lorry": each factor type gets its own load.

### 2.7 Definite integrals and their properties

**Definition.** **∫ₐᵇ f(x) dx = F(b) − F(a)** (Fundamental Theorem of Calculus). It is a number.

**Key properties**
1. ∫ₐᵇ f dx = −∫ᵦₐ f dx; ∫ₐᵃ f = 0.
2. ∫ₐᵇ f dx = ∫ₐᶜ f + ∫꜀ᵇ f (a < c < b).
3. ∫ₐᵇ f(x)dx = ∫ₐᵇ f(a+b−x)dx.
4. ∫₀ᵃ f(x)dx = ∫₀ᵃ f(a−x)dx.
5. ∫₋ₐᵃ f dx = 2∫₀ᵃ f dx if f even; = 0 if f odd.

**Worked example.** ∫₀² (x² + 1) dx = [x³/3 + x]₀² = 8/3 + 2 = **14/3**.
Property 4 use: I = ∫₀^(π/2) sin x/(sin x + cos x) dx = ∫₀^(π/2) cos x/(sin x + cos x) dx; adding, 2I = π/2, so **I = π/4**.

**Common errors.** Forgetting to change limits when substituting; applying the even/odd property to non-symmetric limits.

> **🧠 Mnemonic — Definite-integral property list**
> **RASE-O**
> R — Reverse limits changes sign
> A — Additivity over [a,c] + [c,b]
> S — Substitute (a+b−x) leaves value unchanged
> E — Even function: double the half-interval
> O — Odd function over symmetric limits is zero
> *Why it sticks:* "raise-O": you raise a property each time you see limits.

### 2.8 The definite integral as the limit of a sum

**Definition.** ∫ₐᵇ f(x) dx = lim (n→∞) h Σ f(a + rh), r = 1…n, with h = (b − a)/n (area as the limit of sum of rectangles).

**Rules.** Σr = n(n+1)/2; Σr² = n(n+1)(2n+1)/6; Σr³ = [n(n+1)/2]².

**Worked example.** ∫₀¹ x dx: h = 1/n, f(rh) = r/n. Sum = (1/n)Σ r/n = (1/n²)·n(n+1)/2 = (n+1)/(2n) → **1/2** as n → ∞.

**Common errors.** Using r = 0…n−1 with the wrong formula; not taking the limit.

### 2.9 Improper integrals

**Definition.** An integral with an **infinite limit** (or an unbounded integrand) is **improper**; it is defined as a limit: ∫ₐ^∞ f dx = lim (t→∞) ∫ₐᵗ f dx. It **converges** if the limit is finite.

**Worked example.** ∫₁^∞ x⁻² dx = lim [−1/x]₁ᵗ = 1 (convergent). ∫₁^∞ 1/x dx = lim log t = ∞ (divergent). ∫₀^∞ e⁻ˣ dx = 1.

**Common errors.** Plugging ∞ in directly without a limit; claiming ∫₁^∞ 1/x dx converges.

### 2.10 Gamma integrals

**Definition.** **Γ(n) = ∫₀^∞ e⁻ˣ xⁿ⁻¹ dx** (n > 0).

**Key facts**
1. Γ(n+1) = nΓ(n); for positive integer n, **Γ(n+1) = n!**.
2. Γ(1) = 1; **Γ(½) = √π**.
3. ∫₀^∞ e^(−ax) xⁿ dx = Γ(n+1)/aⁿ⁺¹ = n!/aⁿ⁺¹ (n integer).

**Worked example.** ∫₀^∞ x³ e^(−2x) dx = 3!/2⁴ = 6/16 = **3/8**. Also Γ(5/2) = (3/2)(1/2)√π = 3√π/4.

**Common errors.** Using Γ(n) = n! (it is (n−1)!); forgetting the factor aⁿ⁺¹.

> **🧠 Mnemonic — Gamma facts**
> **GAMMA-1/2**
> G — Gamma of n is (n−1) factorial
> A — Add one: Γ(n+1) = nΓ(n)
> M — Multiply by e⁻ˣ and xⁿ⁻¹ inside the integral
> M — Minus-half special: Γ(½) = √π
> A — a-power in the denominator: n!/aⁿ⁺¹
> *Why it sticks:* the name carries the whole list of facts.

### 2.11 Evaluation of definite integrals

**Worked example.** (i) ∫₀¹ x e^(x²) dx: u = x², du = 2x dx → ½∫₀¹ eᵘ du = ½(e − 1).
(ii) ∫₋₁¹ x³ dx = 0 (odd). (iii) ∫₁² (1/x + 2x) dx = [log x + x²]₁² = log 2 + 3.

**Common errors.** Not converting limits to u-values (or back-substituting and then using x-limits wrongly).

---

## Chapter 3 — Integral Calculus – II (Vol. I)

### 3.1 Applications of integration in economics and commerce — area under a curve and between curves

**Definition.** The area bounded by y = f(x), the x-axis and x = a, x = b is **∫ₐᵇ f(x)dx** (f ≥ 0). Area between two curves y = f(x) (upper) and y = g(x) (lower): **∫ₐᵇ [f(x) − g(x)] dx**.

**Worked example.** (i) Area under y = x² from 0 to 3 = [x³/3]₀³ = **9**.
(ii) Between y = x and y = x²: intersect at x = 0, 1. Area = ∫₀¹ (x − x²) dx = ½ − ⅓ = **1/6**.

**Common errors.** Subtracting upper from lower (negative area); ignoring points of intersection.

### 3.2 Consumer's surplus and producer's surplus

**Definition.** **Consumer's surplus (CS)** = what consumers would have been willing to pay minus what they actually pay. **Producer's surplus (PS)** = what producers actually receive minus the minimum they would accept.

**Rules.** With demand p = f(x), supply p = g(x), equilibrium (x₀, p₀):
- **CS = ∫₀^x₀ f(x)dx − p₀x₀**
- **PS = p₀x₀ − ∫₀^x₀ g(x)dx**

**Worked example.** Demand p = 25 − x², x₀ = 3 → p₀ = 16.
CS = ∫₀³ (25 − x²)dx − 16·3 = (75 − 9) − 48 = **18**.
Supply p = 2x + 7 with x₀ = 3, p₀ = 13: PS = 39 − ∫₀³(2x + 7)dx = 39 − (9 + 21) = **9**.

**Common errors.** Forgetting to subtract the rectangle p₀x₀; mixing demand and supply functions; using price as the variable without adjusting formulas.

> **🧠 Mnemonic — Which formula for which surplus**
> **CAP-DOWN**
> C — Consumer's surplus: area under the demand Curve minus the rectangle p₀x₀
> A — Above the price line lies the demand curve (consumers gain there)
> P — Producer's surplus: the rectangle p₀x₀ minus the area under the supply curve
> *Why it sticks:* consumers gain above the price line, producers gain below it.

### 3.3 The relation between marginal and total functions

**Definition.** Marginal cost, revenue = derivatives of total cost, revenue. Hence total = integral of marginal: **C = ∫MC dx + k**, **R = ∫MR dx + k**.

**Key facts**
1. Constant k is fixed by an initial condition: C(0) = fixed cost; R(0) = 0.
2. Average cost = C/x; AR = R/x = price.
3. Profit π = R − C, so marginal profit = MR − MC; profit is maximal when MR = MC and slope condition holds.

**Common errors.** Adding no constant; setting R(0) ≠ 0.

### 3.4 Determination of cost, revenue and profit functions from marginal functions

**Worked example.** MC = 6x + 4, fixed cost = 100 → C = 3x² + 4x + 100.
MR = 20 − 4x, R(0) = 0 → R = 20x − 2x²; demand p = R/x = 20 − 2x.
Profit = R − C = 16x − 5x² − 100... (compute: 20x − 2x² − 3x² − 4x − 100 = 16x − 5x² − 100).
Maximum where MR = MC: 20 − 4x = 6x + 4 → x = 1.6 units.

**Common errors.** Using the constant of C for R; setting MR = MC and not checking the second-order condition.

### 3.5 Inventory and the economic order quantity treated via calculus

**Definition.** **EOQ** is the order size minimising total inventory cost = ordering cost + carrying cost.

**Rules.** With annual demand D, ordering cost S per order, carrying cost H per unit per year, order size q:
TC(q) = DS/q + Hq/2. dTC/dq = −DS/q² + H/2 = 0 → **q* = √(2DS/H)**; d²TC/dq² = 2DS/q³ > 0 (minimum). At the optimum ordering cost = carrying cost.

**Worked example.** D = 1600, S = 50, H = 4: q* = √(2·1600·50/4) = √40000 = **200**. TC = 1600·50/200 + 4·200/2 = 400 + 400 = **800**. Orders per year = 1600/200 = 8.

**Common errors.** Using H on q instead of q/2 (average stock); mixing time units.

> **🧠 Mnemonic — EOQ ingredients**
> **DSH-2**
> D — Demand per year
> S — Set-up (ordering) cost per order
> H — Holding cost per unit
> 2 — Twice D times S over H, then square-root
> *Why it sticks:* "dash-2": q* = √(2DS/H).

---

## Chapter 4 — Differential Equations (Vol. I)

### 4.1 Formation of a differential equation

**Definition.** A **differential equation (DE)** is an equation containing derivatives of an unknown function. To **form** a DE from a family of curves with n arbitrary constants, differentiate n times and eliminate the constants.

**Worked example.** y = Aeˣ: one constant → differentiate once: y′ = Aeˣ = y. DE: **dy/dx = y**.
y = mx + c (two constants): y′ = m, y″ = 0. DE: **d²y/dx² = 0**.

**Common errors.** Differentiating fewer times than the number of constants; leaving a constant in the final DE.

### 4.2 Order and degree

**Definition.** **Order** = order of the highest derivative present. **Degree** = power of the highest-order derivative after the equation is made free of radicals and fractions in derivatives (must be a polynomial in the derivatives).

**Worked example.** (y″)³ + (y′)² + y = 0: order 2, degree 3. dy/dx + y = x: order 1, degree 1. y = x y′ + √(1 + y′²) → squaring: (y − xy′)² = 1 + y′²: order 1, degree 2.

**Common errors.** Taking the degree as the power of the *first* derivative; stating degree for non-polynomial forms such as sin(y′).

### 4.3 General and particular solutions

**Definition.** The **general solution** contains as many arbitrary constants as the order. A **particular solution** is obtained by assigning values to the constants using given conditions.

**Worked example.** dy/dx = y has general solution y = ceˣ; with y(0) = 2, c = 2 and **y = 2eˣ**.

### 4.4 First-order first-degree equations — variables separable

**Rules.** Write dy/dx = f(x)g(y) as dy/g(y) = f(x)dx and integrate both sides.

**Worked example.** dy/dx = xy → ∫dy/y = ∫x dx → log|y| = x²/2 + k → **y = c e^(x²/2)**.

### 4.5 First-order first-degree equations — homogeneous

**Definition.** dy/dx = f(x,y)/g(x,y) is **homogeneous** if f and g are homogeneous of the same degree. **Rules.** Put y = vx, dy/dx = v + x dv/dx, then separate variables.

**Worked example.** dy/dx = (x + y)/x. y = vx: v + x dv/dx = 1 + v → x dv/dx = 1 → v = log|x| + c → **y = x(log|x| + c)**.

**Common errors.** Forgetting that dy/dx = v + x(dv/dx), not x(dv/dx) alone.

### 4.6 Linear differential equations with the integrating factor

**Definition.** A first-order **linear DE** has the form **dy/dx + Py = Q** (P, Q functions of x).

**Rules.** Integrating factor **IF = e^(∫P dx)**. Solution: **y·(IF) = ∫Q·(IF) dx + c**. (For dx/dy + Px = Q with P, Q functions of y, interchange roles.)

**Worked example.** dy/dx + 2y = eˣ. IF = e^(2x). y e^(2x) = ∫e^(3x)dx = e^(3x)/3 + c → **y = eˣ/3 + c e^(−2x)**.

**Common errors.** Using IF = ∫P dx (forgetting the exponential); not multiplying Q by the IF.

> **🧠 Mnemonic — Methods for first-order DEs**
> **SHL**
> S — Separable: split x and y, integrate
> H — Homogeneous: put y = vx
> L — Linear: multiply by the integrating factor e^(∫P dx)
> *Why it sticks:* "She" — three types, one letter each, in increasing difficulty.

### 4.7 Second-order linear differential equations with constant coefficients — auxiliary equation and particular integral

**Definition.** The equation **a y″ + b y′ + c y = f(x)** (a, b, c constants). Solution = **Complementary Function (CF) + Particular Integral (PI)**. With D = d/dx: (aD² + bD + c)y = f(x). The **auxiliary equation** is am² + bm + c = 0.

**Rules (CF by roots)**
- Real distinct m₁, m₂: CF = Ae^(m₁x) + Be^(m₂x)
- Real equal m: CF = (A + Bx)e^(mx)
- Complex α ± iβ: CF = e^(αx)(A cos βx + B sin βx)

**PI (for f = e^(kx))**: PI = e^(kx)/φ(k) if φ(k) ≠ 0; if φ(k) = 0, multiply by x and divide by φ′(k).

**Worked example.** (i) y″ − 5y′ + 6y = 0: m² − 5m + 6 = 0, m = 2, 3 → **y = Ae^(2x) + Be^(3x)**.
(ii) y″ − 3y′ + 2y = e^(3x): CF with m = 1, 2: Aeˣ + Be^(2x). PI = e^(3x)/(9 − 9 + 2) = e^(3x)/2. **y = Aeˣ + Be^(2x) + e^(3x)/2**.

**Common errors.** Wrong sign in auxiliary equation; using PI formula when φ(k) = 0; forgetting both constants.

> **🧠 Mnemonic — CF according to roots**
> **DEC**
> D — Distinct real roots: two exponentials
> E — Equal roots: (A + Bx)e^(mx)
> C — Complex roots: e^(αx)(cos, sin)
> *Why it sticks:* "dec" as in December: the last month, the three cases of the quadratic's discriminant.

### 4.8 Applications to business — growth and decay

**Rules.** Growth/decay: dP/dt = kP → **P = P₀e^(kt)** (k > 0 growth, k < 0 decay).

**Worked example.** A population of customers 1000 doubles in 5 years: 2000 = 1000e^(5k) → k = (ln 2)/5. After 10 years P = 1000e^(2 ln 2) = **4000**.
Depreciation: V = V₀e^(−kt), V₀ = ₹1,00,000, k = 0.1: V(1) = 1,00,000·e^(−0.1) ≈ **₹90,484** (e^(−0.1) = 0.904837).

**Common errors.** Using e^(kt) with negative k mislabelled; using years inconsistently.

### 4.9 Applications to business — demand and supply problems

**Rules.** If elasticity of demand η = −(p/x)(dx/dp) = constant k, then dx/x = −k dp/p → **x = A p^(−k)**.

**Worked example.** η = 2, and x = 100 when p = 1: x = A p⁻² with A = 100 → **x = 100/p²**; at p = 2, x = 25.
Marginal revenue relation: if MR = 20 − 4x then R = 20x − 2x² (R(0) = 0).

**Common errors.** Taking elasticity with sign error; not applying the initial condition.

---

## Chapter 5 — Numerical Methods (Vol. I)

### 5.1 Finite differences — forward and backward difference operators

**Definition.** For equal interval h: **forward difference** Δf(x) = f(x + h) − f(x); **backward difference** ∇f(x) = f(x) − f(x − h). Higher: Δ²f = Δ(Δf).

**Key facts.** Δ of a polynomial of degree n is of degree n − 1; Δⁿ is constant; Δⁿ⁺¹ = 0.

### 5.2 The shift operator and relations between operators

**Definition.** The **shift operator** E: Ef(x) = f(x + h); E⁻¹f(x) = f(x − h).

**Rules.** **Δ = E − 1; ∇ = 1 − E⁻¹; E = 1 + Δ; ∇ = ΔE⁻¹ (so E∇ = Δ).** Also Δⁿ y₀ = Σ (−1)ᵏ ⁿCₖ yₙ₋ₖ, e.g. Δ⁴y₀ = y₄ − 4y₃ + 6y₂ − 4y₁ + y₀.

**Common errors.** Writing Δ = E + 1; confusing ∇yₙ = yₙ − yₙ₋₁ with Δyₙ.

> **🧠 Mnemonic — Operator relations**
> **EΔ-1**
> E — E is the shifter: Ef(x) = f(x+h)
> Δ — Delta is E minus one
> ∇ — Nabla is one minus E-inverse
> 1 — Sum "1 + Δ = E" is the same fact written the other way
> *Why it sticks:* every relation is the basic one, Δ = E − 1, rearranged.

### 5.3 Difference tables

**Definition.** A **difference table** lists x, y and successive differences in columns.

**Worked example.** f(x) = x² + 1 at x = 0,1,2,3,4: y = 1, 2, 5, 10, 17; Δy = 1, 3, 5, 7; Δ²y = 2, 2, 2; Δ³y = 0. Constant second difference confirms a quadratic.

**Common errors.** Subtracting in the wrong direction; misplacing entries diagonal rows.

### 5.4 Interpolation — Newton's forward and backward difference formulae (equal intervals)

**Definition.** **Interpolation** estimates f(x) for x inside the data range.

**Rules.** Forward (near start), u = (x − x₀)/h:
**y = y₀ + uΔy₀ + u(u−1)/2! Δ²y₀ + u(u−1)(u−2)/3! Δ³y₀ + …**
Backward (near end), v = (x − xₙ)/h:
**y = yₙ + v∇yₙ + v(v+1)/2! ∇²yₙ + v(v+1)(v+2)/3! ∇³yₙ + …**

**Worked example.** Using the table above, f(1.5): u = 1.5. y = 1 + 1.5(1) + (1.5)(0.5)/2 ·2 = 1 + 1.5 + 0.75 = **3.25** (exact 1.5² + 1 ✓).
Backward f(3.5): xₙ = 4, v = −0.5: y = 17 + (−0.5)(7) + (−0.5)(0.5)/2 ·2 = 17 − 3.5 − 0.25 = **13.25** ✓.

**Common errors.** Using the forward formula near the end of the table; (v+1) vs (u−1) signs mixed.

> **🧠 Mnemonic — Which Newton formula**
> **FRONT-F / BACK-B**
> F — Forward formula when the point is near the Front of the table (u, minus signs)
> B — Backward formula when near the Back (v, plus signs)
> *Why it sticks:* "front uses minus, back uses plus" in the factors (u−1) and (v+1).

### 5.5 Lagrange's interpolation formula (unequal intervals)

**Rules.** For points (x₀,y₀)…(xₙ,yₙ):
**y = Σᵢ yᵢ · Π(ⱼ≠ᵢ) (x − xⱼ)/(xᵢ − xⱼ)**

**Worked example.** (0,1), (1,3), (3,13); find y at x = 2.
Term 1: 1·(2−1)(2−3)/((0−1)(0−3)) = −1/3. Term 2: 3·(2−0)(2−3)/((1−0)(1−3)) = 3. Term 3: 13·(2−0)(2−1)/((3−0)(3−1)) = 13/3.
Sum = −1/3 + 3 + 13/3 = **7** (data from y = x² + x + 1 ✓).

**Common errors.** Including the factor (x − xᵢ) in the numerator of term i; arithmetic with signs.

### 5.6 Missing-term problems

**Rules.** If n values are given with one or more missing and the underlying function is a polynomial of degree < n, then Δⁿy = 0. Use the expansion in terms of E or the binomial form.

**Worked example.** y = 1, 3, 9, ?, 81 at equal steps. Four known values + one missing: Δ⁴y₀ = 0 → y₄ − 4y₃ + 6y₂ − 4y₁ + y₀ = 0 → 81 − 4y₃ + 54 − 12 + 1 = 0 → 124 = 4y₃ → **y₃ = 31**.

**Common errors.** Using Δ³ = 0 with 4 known entries; wrong binomial coefficients (1, 4, 6, 4, 1).

> **🧠 Mnemonic — Binomial coefficients for missing terms**
> **PASCAL-ROW**
> P — Pascal's row gives the coefficients: 1 4 6 4 1 (for Δ⁴)
> A — Alternate the signs + − + − +
> S — Start with the highest y and go down
> *Why it sticks:* Δⁿ expands exactly like (a − b)ⁿ.

### 5.7 Applications to business data

**Worked example.** Sales (₹ lakh) in 2019, 2020, 2021, 2022: 10, 12, 15, 19. Estimate 2020.5? Using Newton forward with y₀ = 10, Δ = 2, 3, 4; Δ² = 1, 1: u = 1.5: y = 10 + 1.5(2) + (1.5)(0.5)/2 ·1 = 10 + 3 + 0.375 = **13.375**.
Uses: estimating production at a missing year, interpolating insurance premia, filling gaps in price lists.

> ⚠️ Unverified — the exact business-data examples used in the state textbook exercises have not been checked; the example above is illustrative.

---

## Chapter 6 — Random Variable and Mathematical Expectation (Vol. II)

### 6.1 Random variables — discrete and continuous

**Definition.** A **random variable (r.v.)** X is a real-valued function defined on the sample space of a random experiment. A **discrete** r.v. takes finite or countably many values (number of defective items); a **continuous** r.v. takes any value in an interval (weight, time).

**Key facts**
1. Discrete: described by a probability mass function.
2. Continuous: P(X = a) = 0 for every single point; only intervals have probability.

**Common errors.** Calling "number of customers" continuous; assigning positive probability to a single value of a continuous r.v.

### 6.2 Probability mass function and probability density function

**Definition.** **p.m.f.**: p(x) = P(X = x) with **p(x) ≥ 0 and Σp(x) = 1**. **p.d.f.**: f(x) ≥ 0 with **∫₋∞^∞ f(x)dx = 1**; P(a ≤ X ≤ b) = ∫ₐᵇ f(x)dx.

**Worked example.** (i) p(0) = k, p(1) = 2k, p(2) = 3k: 6k = 1 → **k = 1/6**.
(ii) f(x) = kx on 0 ≤ x ≤ 2: ∫₀² kx dx = 2k = 1 → **k = 1/2**.

**Common errors.** Using Σ for continuous or ∫ for discrete; not checking total = 1.

> **🧠 Mnemonic — Two conditions of a valid distribution**
> **NT**
> N — Non-negative: p(x) ≥ 0 (or f(x) ≥ 0)
> T — Total one: Σp = 1 (or ∫f = 1)
> *Why it sticks:* "NT" - "no negatives, total one".

### 6.3 Cumulative distribution function and its properties

**Definition.** **F(x) = P(X ≤ x)**; discrete: F(x) = Σ_{t≤x} p(t); continuous: F(x) = ∫₋∞ˣ f(t)dt, and f(x) = F′(x).

**Key properties**
1. 0 ≤ F(x) ≤ 1.
2. F is non-decreasing.
3. F(−∞) = 0, F(+∞) = 1.
4. P(a < X ≤ b) = F(b) − F(a).

**Worked example.** f(x) = x/2 on [0,2]: F(x) = x²/4. P(X ≤ 1) = 1/4; P(1 ≤ X ≤ 2) = F(2) − F(1) = 1 − 1/4 = **3/4**.

**Common errors.** Not adding the lower-range integral; using F′ for discrete variables.

> **🧠 Mnemonic — CDF properties**
> **BIND**
> B — Bounded between 0 and 1
> I — Increasing (non-decreasing)
> N — Negative infinity gives 0
> D — Difference F(b) − F(a) gives interval probability
> *Why it sticks:* the CDF is "bound" and "indeed" always rising.

### 6.4 Mathematical expectation and its properties

**Definition.** **E(X) = Σ x p(x)** (discrete); **E(X) = ∫ x f(x) dx** (continuous). It is the long-run average.

**Key properties**
1. E(c) = c; E(aX + b) = aE(X) + b.
2. E(X + Y) = E(X) + E(Y).
3. E(XY) = E(X)E(Y) if X, Y independent.

**Worked example.** p = 1/6, 2/6, 3/6 at x = 0, 1, 2: E(X) = 0 + 2/6 + 6/6 = **4/3**. For f = x/2 on [0,2]: E = ∫₀² x²/2 dx = 8/6 = **4/3**.

### 6.5 Variance and standard deviation of a random variable

**Rules.** **Var(X) = E(X²) − [E(X)]²**; SD = √Var. Var(aX + b) = a²Var(X); Var(c) = 0.

**Worked example.** (Distribution above) E(X²) = 0 + 2/6 + 12/6 = 7/3. Var = 7/3 − 16/9 = 21/9 − 16/9 = **5/9**; SD = 0.745.

**Common errors.** Squaring E(X²) rather than E(X); applying Var(aX + b) = aVar(X) + b.

> **🧠 Mnemonic — Variance formula**
> **MoSM**
> M — Mean of the Squares
> o — minus
> S M — the Square of the Mean
> *Why it sticks:* "mean of squares minus square of mean" — squares and means swap order.

### 6.6 Expectation of a function of a random variable

**Rules.** E[g(X)] = Σ g(x)p(x) or ∫ g(x)f(x)dx. **Do not** assume E[g(X)] = g(E(X)) (false unless g is linear).

**Worked example.** X as above: E(X²) = 7/3 (not (4/3)² = 16/9). Profit P = 10X − 5: E(P) = 10(4/3) − 5 = **25/3**.

### 6.7 Applications to decision problems

**Rules.** **Expected monetary value (EMV)** of an action = Σ(payoff × probability). Choose the action with the maximum EMV (or minimum expected cost).

**Worked example.** Action A: profit ₹50,000 with p = 0.6, loss ₹10,000 with p = 0.4 → EMV = 30,000 − 4,000 = ₹26,000. Action B: sure ₹20,000. Choose **A**.

**Common errors.** Ignoring losses (negative payoffs); treating probabilities that do not sum to 1.

---

## Chapter 7 — Probability Distributions (Vol. II)

### 7.1 The binomial distribution — conditions and probability function

**Definition.** A r.v. X ~ B(n, p) counts the successes in n trials satisfying the **Bernoulli conditions**: fixed n; two outcomes (success/failure); constant p; independent trials.

**Rules.** **P(X = x) = ⁿCₓ pˣ qⁿ⁻ˣ**, x = 0, 1, …, n; q = 1 − p.

**Worked example.** n = 5, p = 0.4: P(X = 2) = 10(0.16)(0.216) = **0.3456**.

> **🧠 Mnemonic — Binomial conditions**
> **BINS**
> B — Binary outcomes (success/failure)
> I — Independent trials
> N — Number of trials fixed
> S — Same probability of success every trial
> *Why it sticks:* picture trials dropping into two "bins".

### 7.2 Binomial distribution — mean and variance

**Rules.** **Mean = np; Variance = npq; SD = √(npq).** Mean > variance always (since q < 1).

**Worked example.** n = 5, p = 0.4: mean 2, variance 5(0.4)(0.6) = **1.2**. Given mean 6 and variance 4 → q = 4/6 = 2/3, p = 1/3, n = 18.

**Common errors.** Reading "mean 6, var 4" and taking p = 4/6.

### 7.3 Fitting a binomial distribution

**Definition.** Fitting means computing **expected frequencies N·P(X = x)** and comparing with observed.

**Worked example.** Observing 4-coin tosses 160 times. n = 4, p = 1/2: probabilities 1/16, 4/16, 6/16, 4/16, 1/16 → expected frequencies **10, 40, 60, 40, 10** (sum 160). If p is not given, estimate p = mean/n from data.

### 7.4 The Poisson distribution — derivation as a limiting case

**Definition.** The **Poisson distribution** is the limit of the binomial when n → ∞, p → 0 with np = m (a finite constant). Used for rare events.

**Rules.** **P(X = x) = e⁻ᵐ mˣ / x!**, x = 0, 1, 2, …

**Derivation sketch.** ⁿCₓ pˣ qⁿ⁻ˣ with p = m/n: (n(n−1)…(n−x+1)/x!)(m/n)ˣ(1 − m/n)ⁿ⁻ˣ → mˣ e⁻ᵐ/x! because (1 − m/n)ⁿ → e⁻ᵐ.

**Worked example.** m = 2 (e⁻² = 0.1353): P(0) = 0.1353; P(1) = 0.2707; P(2) = 2²/2 · 0.1353 = **0.2707**.

### 7.5 Poisson distribution — constants (mean and variance)

**Rules.** **Mean = Variance = m.** Recurrence: P(x+1) = m/(x+1) · P(x).

**Worked example.** If the variance is 3, the mean is 3 and P(X = 0) = e⁻³.

**Common errors.** Treating the Poisson variance as m² or √m.

### 7.6 Fitting a Poisson distribution to observed data

**Rules.** Estimate m = Σfx/Σf; P(0) = e⁻ᵐ; successive terms via recurrence; expected frequency = N·P(x).

**Worked example.** N = 100, mean m = 1: P(0) = 0.3679 → 36.8; P(1) = 0.3679 → 36.8; P(2) = 0.1839 → 18.4; P(3) = 0.0613 → 6.1.

> **🧠 Mnemonic — Binomial vs Poisson vs Normal choice**
> **BiPoN**
> Bi — Binomial: fixed n, two outcomes, moderate p
> Po — Poisson: rare events, n large, p small, mean = variance
> N — Normal: continuous, bell-shaped, symmetric
> *Why it sticks:* the name tells the story: "bipolar" - both ends rare vs symmetric.

### 7.7 The normal distribution — properties of the normal curve

**Definition.** X ~ N(μ, σ²) has p.d.f. f(x) = (1/(σ√(2π))) e^(−(x−μ)²/(2σ²)).

**Key facts**
1. Bell-shaped and symmetric about x = μ; mean = median = mode = μ.
2. Total area under the curve = 1; the x-axis is an asymptote.
3. Points of inflection at μ ± σ.
4. Area within μ ± σ = 68.26 %; μ ± 2σ = 95.44 %; μ ± 3σ = 99.74 %.
5. Quartile deviation ≈ 0.6745σ; mean deviation ≈ 0.7979σ.

> **🧠 Mnemonic — Empirical area rule**
> **68-95-99.7**
> 68 — one sigma each side
> 95 — two sigma each side
> 99.7 — three sigma each side
> *Why it sticks:* the numbers climb 68, 95, 99.7 as the width goes 1, 2, 3.

### 7.8 The standard normal distribution and the use of the area table

**Definition.** Z = (X − μ)/σ ~ N(0, 1). The table gives the area between 0 and z.

**Worked example.** X ~ N(50, 10²). P(X > 65): z = 1.5; area (0–1.5) = 0.4332 → P = 0.5 − 0.4332 = **0.0668**. P(40 < X < 60): z = ±1 → 2(0.3413) = **0.6826**.

**Common errors.** Reading the area as P(Z < z) (the table gives 0 to z only); forgetting 0.5 on each side.

### 7.9 Normal approximation to the binomial

**Rules.** For n large, np and nq both ≥ 5 (commonly > 10): X ≈ N(np, npq). Apply a **continuity correction** of ± 0.5.

**Worked example.** n = 100, p = 0.5: μ = 50, σ = 5. P(X ≥ 60) → z = (59.5 − 50)/5 = 1.9; area 0.4713 → **0.0287**.

**Common errors.** Omitting the continuity correction; using σ² as the denominator.

### 7.10 Applications to quality control and business problems

**Worked example.** (Poisson) A machine produces defects at mean 2 per batch. P(no defects) = e⁻² = 0.1353; P(at most 1) = 0.1353 + 0.2707 = **0.4060**.
(Normal) Bulb life ~ N(1000 h, 100²): P(life < 850) = 0.5 − 0.4332 = **0.0668**.
(Binomial) Lot of 10 with 10 % defectives: P(0 defective) = 0.9¹⁰ = 0.3487.

---

## Chapter 8 — Sampling Techniques and Statistical Inference (Vol. II)

### 8.1 Population and sample

**Definition.** The **population (universe)** is the entire collection of units under study; a **sample** is a part of it chosen to represent it. A **parameter** describes a population (μ, σ); a **statistic** describes a sample (x̄, s).

### 8.2 Need for sampling

**Key facts.** Sampling reduces cost, time and labour; is essential for destructive testing (bulb life, shells); gives greater accuracy in careful hands; is the only option for infinite populations.

### 8.3 Sampling methods — random (simple, stratified, systematic)

**Definition.** **Random (probability) sampling**: each unit has a known chance of selection.
- **Simple random**: every unit has equal chance (lottery, random numbers).
- **Stratified**: population split into homogeneous strata, random sample from each; proportional allocation nᵢ = n·Nᵢ/N.
- **Systematic**: every k-th unit, k = N/n, after a random start.

**Worked example.** N = 1000 (600 men, 400 women), n = 100, stratified proportional: 100·600/1000 = **60 men**, 40 women. Systematic: N = 1000, n = 50 → k = 20; random start 7 → units 7, 27, 47, …

> **🧠 Mnemonic — Random sampling types**
> **SSS**
> S — Simple random: equal chance
> S — Stratified: each layer represented
> S — Systematic: every k-th unit
> *Why it sticks:* "triple S" — simple, strata, step.

### 8.4 Sampling methods — non-random (purposive, quota, convenience)

**Definition.** Selection depends on the investigator's judgement: **purposive** (deliberate choice of typical units), **quota** (fixed numbers from each category, chosen by the interviewer), **convenience** (whatever units are easily available). Probabilities of selection are unknown; sampling error cannot be measured.

> **🧠 Mnemonic — Non-random sampling types**
> **PQC**
> P — Purposive: the judge picks
> Q — Quota: fill the quotas
> C — Convenience: whoever is at hand
> *Why it sticks:* "PQC" is "please quit counting" — no scientific counting of chances.

### 8.5 Sampling and non-sampling errors

**Definition.** **Sampling error** is the difference between a statistic and the parameter due to examining only part of the population; it falls as n rises. **Non-sampling errors** (faulty design, non-response, measurement and recording errors, bias) arise even in a census and do not fall with larger n.

### 8.6 Sampling distribution and standard error

**Definition.** The **sampling distribution** of a statistic is its distribution over all possible samples of size n. The **standard error (SE)** is the SD of that distribution.

**Rules.** SE(x̄) = σ/√n (for finite population multiply by √((N−n)/(N−1))). SE(p) = √(PQ/n).

**Worked example.** σ = 20, n = 100: SE = 20/10 = **2**. To halve the SE, quadruple n.

**Common errors.** Using σ/n; confusing SE with σ.

### 8.7 Estimation — point and interval

**Definition.** A **point estimate** is a single value (x̄ for μ). An **interval estimate** gives a range (confidence interval) expected to contain the parameter.

### 8.8 Properties of a good estimator

**Key facts.** **Unbiasedness** E(t) = θ; **consistency** (converges to θ as n → ∞); **efficiency** (smallest variance); **sufficiency** (uses all information in the sample).

> **🧠 Mnemonic — Properties of a good estimator**
> **UCES**
> U — Unbiased
> C — Consistent
> E — Efficient
> S — Sufficient
> *Why it sticks:* "uces" — "use" the estimator that has them all.

### 8.9 Confidence intervals for the mean

**Rules.** Large sample (n ≥ 30): **x̄ ± z_(α/2) · σ/√n**. z = 1.645 (90 %), 1.96 (95 %), 2.58 (99 %). If σ unknown use s.

**Worked example.** x̄ = 50, σ = 10, n = 100: SE = 1; 95 % CI = 50 ± 1.96 = **(48.04, 51.96)**. 99 % CI = 50 ± 2.58 = (47.42, 52.58).

**Common errors.** Interpreting 95 % as "95 % of data lie in the interval"; using σ instead of SE.

### 8.10 Testing of hypotheses — null and alternative hypotheses

**Definition.** **Null hypothesis H₀** is the statement tested (no difference, e.g. μ = μ₀); **alternative H₁** is the contrary (μ ≠ μ₀ two-tailed; μ > μ₀ or μ < μ₀ one-tailed).

### 8.11 Types of error and level of significance

**Definition.** **Type I error**: rejecting a true H₀; probability = α (level of significance). **Type II error**: accepting a false H₀; probability = β. Power = 1 − β. Usual α = 5 % or 1 %.

> **🧠 Mnemonic — Type I vs Type II errors**
> **FALSE ALARM / MISSED SIGNAL**
> Type I — a false alarm: you reject H₀ though it is true (probability α)
> Type II — a missed signal: you accept H₀ though it is false (probability β)
> *Why it sticks:* the fire alarm that rings without a fire is Type I; the fire you do not notice is Type II.

### 8.12 The large-sample test for the mean

**Rules.** Test statistic **z = (x̄ − μ₀)/(σ/√n)**. Critical values (|z|): 1.96 at 5 % and 2.58 at 1 % (two-tailed); 1.645 and 2.33 (one-tailed). Reject H₀ if |z| exceeds the critical value.

**Worked example.** H₀: μ = 500; n = 64, x̄ = 510, σ = 40. SE = 40/8 = 5; z = 10/5 = **2.0 > 1.96** → reject H₀ at 5 %, but 2.0 < 2.58 → do not reject at 1 %.

**Common errors.** Mixing one- and two-tailed critical values; stating "accept" H₀ as proved.

> **🧠 Mnemonic — Steps of a hypothesis test**
> **HALT-D**
> H — Hypotheses H₀ and H₁
> A — Alpha (level of significance)
> L — Locate the test statistic z
> T — Tabulate the critical value
> D — Decide: reject or do not reject H₀
> *Why it sticks:* "halt" - stop and follow the five steps before concluding.

---

## Chapter 9 — Applied Statistics (Vol. II)

### 9.1 Time series analysis — components

**Definition.** A **time series** is a set of observations arranged in time order. Its components are: **secular trend** (long-term movement), **seasonal variation** (regular within a year), **cyclical variation** (multi-year swings, e.g. business cycle), **irregular (random) variation** (floods, strikes).

**Models.** Additive: Y = T + S + C + I. Multiplicative: Y = T × S × C × I.

> **🧠 Mnemonic — Components of a time series**
> **TSCI**
> T — Trend
> S — Seasonal
> C — Cyclical
> I — Irregular
> *Why it sticks:* read it as "Tsk, I..." - four effects, in order of how long they last.

### 9.2 Measurement of trend — graphic and semi-average methods

**Rules.** Graphic: plot and draw a free-hand smooth line. **Semi-average**: split the data into two equal halves (omit the middle year if odd), find each half's average, place it at the half's mid-point; slope b = difference of averages / years between mid-points.

**Worked example.** Sales (₹ lakh) 2018–2023: 20, 22, 24, 28, 30, 32. Half averages: (20+22+24)/3 = 22 (at 2019); (28+30+32)/3 = 30 (at 2022). Slope = (30 − 22)/3 = **2.67 per year**. Trend value for 2023 ≈ 30 + 2.67 = 32.67.

**Common errors.** Placing averages at the wrong year; dividing by 2 instead of the gap.

### 9.3 Measurement of trend — moving-average method

**Rules.** m-period moving average = average of successive m values, placed at the centre. Removes cyclical/irregular fluctuations; for even m, centre by taking a 2-point average of the m-averages.

**Worked example.** Same data, 3-yearly: (20+22+24)/3 = 22 (2019); (22+24+28)/3 = 24.67 (2020); (24+28+30)/3 = 27.33 (2021); (28+30+32)/3 = **30** (2022). Trend values lost at both ends.

### 9.4 Measurement of trend — the method of least squares

**Rules.** Fit Y = a + bX with X = deviation from the middle year (odd n: ΣX = 0). **a = ΣY/n; b = ΣXY/ΣX².**

**Worked example.** Y = 12, 15, 17, 20, 21 for 2019–2023; X = −2, −1, 0, 1, 2. ΣY = 85 → a = 17. ΣXY = −24 − 15 + 0 + 20 + 42 = 23; ΣX² = 10 → b = 2.3. Trend **Y = 17 + 2.3X**. Forecast 2024 (X = 3): 17 + 6.9 = **23.9**.

**Common errors.** Not shifting the origin to the mid-year; using ΣX² with unsigned X.

> **🧠 Mnemonic — Methods of measuring trend**
> **GSMLS**
> G — Graphic (free-hand)
> S — Semi-average
> M — Moving average
> L — Least squares (the most accurate)
> *Why it sticks:* "Get Some More Little Squares": arranged from easiest to most precise.

### 9.5 Measurement of seasonal variation — simple average method

**Rules.** Average each season (month/quarter) across years; **seasonal index = (season average / grand average) × 100**; indices add to 100 × (number of seasons).

**Worked example.** Quarterly data, 2 years: Q1 30, 34; Q2 40, 44; Q3 50, 54; Q4 20, 24. Averages 32, 42, 52, 22; grand average = 148/4 = 37. Indices: 86.49, 113.51, 140.54, 59.46 (sum = 400 ✓).

**Common errors.** Dividing by the largest value; indices not summing to 400.

### 9.6 Index numbers — meaning and uses

**Definition.** An **index number** is a statistical measure of the relative change in a variable (price, quantity, value) over time or places compared to a base. **Uses**: measuring change in cost of living, deflating income, policy and wage fixing; "economic barometers".

### 9.7 Index numbers — construction

**Rules.** Price relation = (p₁/p₀) × 100. Simple aggregate index = Σp₁/Σp₀ × 100. Weighted aggregate: weights are quantities. Base year p₀, current year p₁.

### 9.8 Laspeyres, Paasche and Fisher's index numbers

**Rules.**
- **Laspeyres** L = Σp₁q₀ / Σp₀q₀ × 100 (base-year quantities)
- **Paasche** P = Σp₁q₁ / Σp₀q₁ × 100 (current-year quantities)
- **Fisher** F = √(L × P) (geometric mean of the two; the "ideal" index)

**Worked example.** Item A: p₀ = 10, q₀ = 5, p₁ = 12, q₁ = 6. Item B: p₀ = 20, q₀ = 3, p₁ = 25, q₁ = 2.
Σp₀q₀ = 50 + 60 = 110; Σp₁q₀ = 60 + 75 = 135; Σp₀q₁ = 60 + 40 = 100; Σp₁q₁ = 72 + 50 = 122.
L = 135/110 × 100 = **122.73**; P = 122/100 × 100 = **122.00**; F = √(122.73 × 122) = **122.36**.

**Common errors.** Mixing q₀ and q₁ between numerator and denominator.

> **🧠 Mnemonic — Laspeyres vs Paasche**
> **L-0 / P-1**
> L — Laspeyres uses base-year (zero) quantities q₀
> P — Paasche uses present-year (one) quantities q₁
> F — Fisher is the geometric mean (root of the product)
> *Why it sticks:* Laspeyres looks Last (old year); Paasche looks at Present.

### 9.9 Tests of adequacy — time-reversal and factor-reversal

**Rules.** **Time reversal test:** P₀₁ × P₁₀ = 1 (interchanging base and current period gives the reciprocal). **Factor reversal test:** P₀₁ × Q₀₁ = Σp₁q₁/Σp₀q₀ (price index × quantity index = value ratio). **Fisher's index satisfies both**; Laspeyres and Paasche satisfy neither.

**Worked example.** Fisher: P₀₁ = √(Σp₁q₀/Σp₀q₀ · Σp₁q₁/Σp₀q₁); P₁₀ = √(Σp₀q₁/Σp₁q₁ · Σp₀q₀/Σp₁q₀); the product is √1 = 1 ✓.

> **🧠 Mnemonic — Tests of adequacy**
> **TIME 1, FACTOR V**
> T — Time reversal: the product P₀₁P₁₀ equals 1
> F — Factor reversal: P × Q equals the Value ratio
> *Why it sticks:* time goes round to 1, factors multiply to Value.

### 9.10 The cost of living index

**Rules.** (i) **Aggregate expenditure (Laspeyres) method:** CLI = Σp₁q₀/Σp₀q₀ × 100. (ii) **Family budget method:** CLI = ΣIW/ΣW, I = (p₁/p₀)×100, W = p₀q₀ (or given weights).

**Worked example.** Items: Food I = 150, W = 5; Rent I = 120, W = 2; Clothing I = 110, W = 1.
ΣIW = 750 + 240 + 110 = 1100; ΣW = 8; CLI = **137.5**. Real wage = money wage / CLI × 100.

### 9.11 Statistical quality control — control charts for variables (mean and range charts)

**Definition.** **SQC** monitors a process using samples. **X̄-chart** controls the process average; **R-chart** the variability. Points beyond control limits indicate assignable causes.

**Rules.** X̄-chart: CL = X̿; UCL = X̿ + A₂R̄; LCL = X̿ − A₂R̄. R-chart: CL = R̄; UCL = D₄R̄; LCL = D₃R̄. For n = 5: A₂ = 0.577, D₃ = 0, D₄ = 2.114.

**Worked example.** X̿ = 50, R̄ = 10, n = 5: X̄ limits = 50 ± 0.577(10) = **55.77 and 44.23**. R limits: UCL = 2.114(10) = **21.14**, LCL = 0.

> ⚠️ Unverified — the constants quoted (n = 5) are standard control-chart table values; use the table printed in the state textbook.

**Common errors.** Using D₃ for the LCL of the mean chart; reading a point inside the limits as proof of perfect quality.

---

## Chapter 10 — Operations Research (Vol. II)

### 10.1 Transportation problem — mathematical formulation

**Definition.** Ship goods from m sources (supplies aᵢ) to n destinations (demands bⱼ) at unit costs cᵢⱼ to **minimise total cost** Σcᵢⱼxᵢⱼ, subject to Σⱼxᵢⱼ = aᵢ, Σᵢxᵢⱼ = bⱼ, xᵢⱼ ≥ 0.

**Key facts.** Balanced if Σaᵢ = Σbⱼ. A basic feasible solution has **m + n − 1** allocations (non-degenerate).

### 10.2 Initial basic feasible solution — north-west corner rule

**Rules.** Start at the top-left cell; allocate min(supply, demand); strike the exhausted row/column; move right or down.

**Problem for 10.2–10.4.** Supplies S₁ = 20, S₂ = 30, S₃ = 25; demands D₁ = 10, D₂ = 25, D₃ = 40. Costs: S₁ (8, 6, 10); S₂ (9, 12, 13); S₃ (14, 9, 16).

**Worked example (NWC).** S₁D₁ = 10; S₁D₂ = 10; S₂D₂ = 15; S₂D₃ = 15; S₃D₃ = 25. Allocations 5 = 3 + 3 − 1 ✓.
Cost = 10·8 + 10·6 + 15·12 + 15·13 + 25·16 = 80 + 60 + 180 + 195 + 400 = **₹915**.

**Common errors.** Ignoring costs is by design in NWC, so it is cheap but usually far from optimal.

### 10.3 Least-cost method

**Rules.** Allocate as much as possible to the cell with the smallest cost; cross out the satisfied row/column; repeat.

**Worked example.** Smallest cost 6 (S₁D₂): 20 (S₁ exhausted; D₂ left 5). Cost 9 cells: S₂D₁ = 10 (D₁ done; S₂ left 20); S₃D₂ = 5 (D₂ done; S₃ left 20). Then S₂D₃ = 20, S₃D₃ = 20.
Cost = 20·6 + 10·9 + 5·9 + 20·13 + 20·16 = 120 + 90 + 45 + 260 + 320 = **₹835**.

### 10.4 Vogel's approximation method (VAM), balanced and unbalanced problems

**Rules (VAM).** (1) For each row and column find the **penalty** = difference between the two smallest costs. (2) Choose the largest penalty; allocate maximum to the least-cost cell in that row/column. (3) Strike off, recompute, repeat.

**Worked example.** Row penalties: S₁ 2, S₂ 3, S₃ 5; column penalties: D₁ 1, D₂ 3, D₃ 3. Largest = 5 (S₃): least cost 9 at D₂ → allocate 25 (S₃ and D₂ exhausted).
Remaining S₁ 20, S₂ 30; D₁ 10, D₃ 40. Penalties: S₁ 2, S₂ 4; D₁ 1, D₃ 3. Largest = 4 (S₂): least cost 9 at D₁ → allocate 10. Then S₁D₃ = 20, S₂D₃ = 20.
Cost = 25·9 + 10·9 + 20·10 + 20·13 = 225 + 90 + 200 + 260 = **₹775** (lowest of the three, as VAM usually gives).

**Unbalanced problems.** If Σa > Σb add a **dummy destination** (demand = difference); if Σa < Σb add a dummy source. Dummy costs are **zero**.

**Common errors.** Penalty as the *smallest* cost instead of a difference; forgetting zero-cost dummies.

> **🧠 Mnemonic — IBFS methods in order of quality**
> **NLV**
> N — North-West corner (fast, crude)
> L — Least-cost (uses costs)
> V — Vogel's (penalty method, nearest to optimal)
> *Why it sticks:* Nothing, Less, Very good — as the letters go, the answer improves (₹915, ₹835, ₹775 here).

### 10.5 Assignment problem — formulation

**Definition.** Assign n jobs to n workers, one each, to minimise total cost (or maximise profit): a transportation problem with all supplies and demands = 1. Cost matrix must be **square**; if not, add a dummy row/column of zeros. For maximisation, subtract every entry from the largest entry (or multiply by −1).

### 10.6 The Hungarian method

**Rules.** (1) Row reduction: subtract each row's minimum. (2) Column reduction. (3) Cover all zeros with the minimum number of lines. (4) If lines = n, assign using zeros; else subtract the smallest uncovered entry from uncovered cells, add it to cells at line intersections, repeat.

**Worked example.** Cost matrix (rows A, B, C; columns J₁, J₂, J₃): A (10, 12, 19); B (5, 10, 7); C (12, 14, 13).
Row reduce: A (0, 2, 9); B (0, 5, 2); C (0, 2, 1). Column reduce (col 2 min 2, col 3 min 1): A (0, 0, 8); B (0, 3, 1); C (0, 0, 0).
Three lines (col 1, col 2 and row C) cover all zeros; n = 3 → optimal. B has only J₁ → B–J₁; A–J₂; C–J₃. Cost = 5 + 12 + 13 = **30** (all other permutations cost 31 or more).

**Common errors.** Row-reducing only; using more than the minimum lines; assigning two jobs to one worker.

> **🧠 Mnemonic — Hungarian method steps**
> **RCCA**
> R — Row-reduce
> C — Column-reduce
> C — Cover zeros with minimum lines
> A — Assign (if lines = n), else adjust and repeat
> *Why it sticks:* "Are CCA" — "R, C, Cover, Assign" in order.

### 10.7 Sequencing — n jobs on two machines (Johnson's rule)

**Rules (Johnson).** Every job passes M₁ then M₂. (1) Find the smallest time in the table. (2) If it is on M₁ put the job at the **first** open position; if on M₂ at the **last** open position. (3) Remove the job; repeat. Ties may be broken arbitrarily.

**Worked example.** Jobs (M₁, M₂): 1 (5, 2); 2 (1, 6); 3 (9, 7); 4 (3, 8); 5 (10, 4).
Min = 1 (job 2, M₁) → first. Min = 2 (job 1, M₂) → last. Then 3 (job 4, M₁) → second. Then 4 (job 5, M₂) → fourth. Job 3 in the middle. **Sequence 2–4–3–5–1.**
M₁: J2 0–1; J4 1–4; J3 4–13; J5 13–23; J1 23–28. M₂: J2 1–7; J4 7–15; J3 15–22; J5 23–27; J1 28–30. **Total elapsed time = 30**; idle time on M₂ = 30 − 27 = 3; on M₁ after finishing = 2.

> **🧠 Mnemonic — Johnson's rule**
> **MIN-FRONT / BACK**
> M — Minimum time first
> F — if on Machine 1, push the job to the Front
> B — if on Machine 2, push it to the Back
> *Why it sticks:* quick starts feed machine 2 early; quick finishes keep the tail short.

### 10.8 Sequencing — n jobs on three machines

**Rules.** Johnson's rule can be applied if **min M₁ ≥ max M₂**, or **min M₃ ≥ max M₂**. Then create two fictitious machines **G = M₁ + M₂** and **H = M₂ + M₃** and apply the two-machine rule.

**Worked example.** Jobs (M₁, M₂, M₃): J1 (3, 3, 5); J2 (8, 4, 8); J3 (7, 2, 10); J4 (5, 1, 6). Min M₃ = 5 ≥ max M₂ = 4 ✓.
(G, H): J1 (6, 8); J2 (12, 12); J3 (9, 12); J4 (6, 7). Sequence: J1, J4, J3, J2.
M₁: 0–3, 3–8, 8–15, 15–23. M₂: J1 3–6; J4 8–9; J3 15–17; J2 23–27. M₃: J1 6–11; J4 11–17; J3 17–27; J2 27–35. **Total = 35.**

**Common errors.** Applying the rule without checking the condition; adding wrong columns.

### 10.9 Decision theory / game theory — two-person zero-sum games and the saddle point

**Definition.** A **two-person zero-sum game**: one player's gain equals the other's loss. Payoffs shown for the row player A (maximiser); B (columns) minimises. **Maximin** = max of row minima; **minimax** = min of column maxima. If they are equal there is a **saddle point** and the game is **strictly determined**; the common value is the **value of the game**.

**Worked example.** Payoff matrix: A₁ (3, 5, 4); A₂ (1, 6, 2); A₃ (0, 4, 2). Row minima: 3, 1, 0 → maximin = 3. Column maxima: 3, 6, 4 → minimax = 3. **Saddle point (A₁, B₁), value = 3.**

**Common errors.** Computing minimax of rows; assuming every game has a saddle point.

> **🧠 Mnemonic — Maximin-minimax**
> **ROW-MIN / COL-MAX**
> R — Row player finds the row minima, then takes the maximum (maximin)
> C — Column player finds the column maxima, then takes the minimum (minimax)
> *Why it sticks:* each player assumes the worst: the maximiser looks at the minimum of each row, the minimiser at the maximum of each column.

### 10.10 Dominance and games without a saddle point (2 × 2)

**Rules (dominance).** Delete a row dominated by another row (all entries ≤); delete a column dominated by another column (all entries ≥, since B minimises). **For a 2 × 2 game** [[a, b],[c, d]] without a saddle point: A's probability p of A₁ = (d − c)/(a + d − b − c); B's probability q of B₁ = (d − b)/(a + d − b − c); **value = (ad − bc)/(a + d − b − c)**.

**Worked example.** (i) [[3, −1],[−2, 1]]: maximin = −1, minimax = 1 → no saddle. a + d − b − c = 3 + 1 + 1 + 2 = 7. p = (1 + 2)/7 = **3/7**; q = (1 + 1)/7 = **2/7**; value = (3 − 2)/7 = **1/7**. Check: A at (3/7, 4/7) against B₁: 9/7 − 8/7 = 1/7; against B₂: −3/7 + 4/7 = 1/7 ✓.
(ii) Dominance: [[1, 7, 2],[6, 2, 7],[5, 1, 6]]. R₃ ≤ R₂ → delete R₃. Column 3 (2, 7) ≥ column 1 (1, 6) → delete C₃ → [[1, 7],[6, 2]]. Maximin = 2, minimax = 6 → no saddle. p = (2 − 6)/(1 + 2 − 7 − 6) = **2/5**; value = (2 − 42)/(−10) = **4**. Check: 2/5·1 + 3/5·6 = 4 and 2/5·7 + 3/5·2 = 4 ✓.

> ⚠️ Unverified — whether the textbook states the 2 × 2 formulas as above or uses the oddments method (the same results) should be checked against the Chapter 10 exercise (Ex 10.4).

**Common errors.** Deleting a column with *smaller* entries (that is B's favourite); applying the formula when a saddle point exists.

> **🧠 Mnemonic — Dominance rule**
> **ROWS-LOW, COLS-HIGH**
> R — Rows: delete the row with smaller (dominated) payoffs
> C — Columns: delete the column with larger payoffs
> *Why it sticks:* the maximiser never plays a row that is worse; the minimiser never plays a column that costs more.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Procedure for rank by minors | TOP-DOWN | T — Take the highest-order minor first; O — If it is non-zero, rank equals that order; P — Else Proceed to the next lower order; D — Determinants of all minors of an order must vanish to reject it |
| 2 | The three elementary row operations | SAM | S — Swap two rows; A — Add a multiple of one row to another; M — Multiply a row by a non-zero constant |
| 3 | Rank test outcomes | NUI | N — Not equal ranks: No solution; U — Equal and = n: Unique solution; I — Equal and < n: Infinitely many solutions |
| 4 | Cramer's replacement idea | SWAP-DIVIDE | S — Substitute the constants column into the variable's column; W — Work out that determinant (Δₓ, Δ_y, Δ_z); A — Also compute Δ of the coefficients; P — Put Δ-variable over Δ |
| 5 | Gaussian steps | FEB | F — Form the augmented matrix; E — Eliminate below each pivot (echelon form); B — Back-substitute from the last row up |
| 6 | Properties of a TPM | ROW-1 | R — Rows are probabilities (each between 0 and 1); O — Only rows (not columns) sum to one; W — Ways to move: from-state is the row, to-state is the column; 1 — Steady state: πP = π and Σπ = 1 |
| 7 | Steps for Leontief output | HIS-X | H — Hawkins–Simon check on I − A; I — Invert (I − A); S — Substitute D (final demand); X — X = (I − A)⁻¹ D is the output vector |
| 8 | Choosing u in integration by parts | ILATE | I — Inverse trigonometric (tan⁻¹x); L — Logarithmic (log x); A — Algebraic (x², x); T — Trigonometric (sin x); E — Exponential (eˣ) |
| 9 | Forms of partial fractions | LRQ | L — Linear factor: one constant, A/(x−a); R — Repeated factor: one term per power; Q — Quadratic factor: linear numerator, (Ax+B) |
| 10 | Definite-integral property list | RASE-O | R — Reverse limits changes sign; A — Additivity over [a,c] + [c,b]; S — Substitute (a+b−x) leaves value unchanged; E — Even function: double the half-interval; O — Odd function over symmetric limits is zero |
| 11 | Gamma facts | GAMMA-1/2 | G — Gamma of n is (n−1) factorial; A — Add one: Γ(n+1) = nΓ(n); M — Multiply by e⁻ˣ and xⁿ⁻¹ inside the integral; M — Minus-half special: Γ(½) = √π; A — a-power in the denominator: n!/aⁿ⁺¹ |
| 12 | Which formula for which surplus | CAP-DOWN | C — Consumer's surplus: area under the demand Curve minus the rectangle p₀x₀; A — Above the price line lies the demand curve (consumers gain there); P — Producer's surplus: the rectangle p₀x₀ minus the area under the supply curve |
| 13 | EOQ ingredients | DSH-2 | D — Demand per year; S — Set-up (ordering) cost per order; H — Holding cost per unit; 2 — Twice D times S over H, then square-root |
| 14 | Methods for first-order DEs | SHL | S — Separable: split x and y, integrate; H — Homogeneous: put y = vx; L — Linear: multiply by the integrating factor e^(∫P dx) |
| 15 | CF according to roots | DEC | D — Distinct real roots: two exponentials; E — Equal roots: (A + Bx)e^(mx); C — Complex roots: e^(αx)(cos, sin) |
| 16 | Operator relations | EΔ-1 | E — E is the shifter: Ef(x) = f(x+h); Δ — Delta is E minus one; ∇ — Nabla is one minus E-inverse; 1 — Sum "1 + Δ = E" is the same fact written the other way |
| 17 | Which Newton formula | FRONT-F / BACK-B | F — Forward formula when the point is near the Front of the table (u, minus signs); B — Backward formula when near the Back (v, plus signs) |
| 18 | Binomial coefficients for missing terms | PASCAL-ROW | P — Pascal's row gives the coefficients: 1 4 6 4 1 (for Δ⁴); A — Alternate the signs + − + − +; S — Start with the highest y and go down |
| 19 | Two conditions of a valid distribution | NT | N — Non-negative: p(x) ≥ 0 (or f(x) ≥ 0); T — Total one: Σp = 1 (or ∫f = 1) |
| 20 | CDF properties | BIND | B — Bounded between 0 and 1; I — Increasing (non-decreasing); N — Negative infinity gives 0; D — Difference F(b) − F(a) gives interval probability |
| 21 | Variance formula | MoSM | M — Mean of the Squares; o — minus; S M — the Square of the Mean |
| 22 | Binomial conditions | BINS | B — Binary outcomes (success/failure); I — Independent trials; N — Number of trials fixed; S — Same probability of success every trial |
| 23 | Binomial vs Poisson vs Normal choice | BiPoN | Bi — Binomial: fixed n, two outcomes, moderate p; Po — Poisson: rare events, n large, p small, mean = variance; N — Normal: continuous, bell-shaped, symmetric |
| 24 | Empirical area rule | 68-95-99.7 | 68 — one sigma each side; 95 — two sigma each side; 99.7 — three sigma each side |
| 25 | Random sampling types | SSS | S — Simple random: equal chance; S — Stratified: each layer represented; S — Systematic: every k-th unit |
| 26 | Non-random sampling types | PQC | P — Purposive: the judge picks; Q — Quota: fill the quotas; C — Convenience: whoever is at hand |
| 27 | Properties of a good estimator | UCES | U — Unbiased; C — Consistent; E — Efficient; S — Sufficient |
| 28 | Type I vs Type II errors | FALSE ALARM / MISSED SIGNAL | Type I — a false alarm: you reject H₀ though it is true (probability α); Type II — a missed signal: you accept H₀ though it is false (probability β) |
| 29 | Steps of a hypothesis test | HALT-D | H — Hypotheses H₀ and H₁; A — Alpha (level of significance); L — Locate the test statistic z; T — Tabulate the critical value; D — Decide: reject or do not reject H₀ |
| 30 | Components of a time series | TSCI | T — Trend; S — Seasonal; C — Cyclical; I — Irregular |
| 31 | Methods of measuring trend | GSMLS | G — Graphic (free-hand); S — Semi-average; M — Moving average; L — Least squares (the most accurate) |
| 32 | Laspeyres vs Paasche | L-0 / P-1 | L — Laspeyres uses base-year (zero) quantities q₀; P — Paasche uses present-year (one) quantities q₁; F — Fisher is the geometric mean (root of the product) |
| 33 | Tests of adequacy | TIME 1, FACTOR V | T — Time reversal: the product P₀₁P₁₀ equals 1; F — Factor reversal: P × Q equals the Value ratio |
| 34 | IBFS methods in order of quality | NLV | N — North-West corner (fast, crude); L — Least-cost (uses costs); V — Vogel's (penalty method, nearest to optimal) |
| 35 | Hungarian method steps | RCCA | R — Row-reduce; C — Column-reduce; C — Cover zeros with minimum lines; A — Assign (if lines = n), else adjust and repeat |
| 36 | Johnson's rule | MIN-FRONT / BACK | M — Minimum time first; F — if on Machine 1, push the job to the Front; B — if on Machine 2, push it to the Back |
| 37 | Maximin-minimax | ROW-MIN / COL-MAX | R — Row player finds the row minima, then takes the maximum (maximin); C — Column player finds the column maxima, then takes the minimum (minimax) |
| 38 | Dominance rule | ROWS-LOW, COLS-HIGH | R — Rows: delete the row with smaller (dominated) payoffs; C — Columns: delete the column with larger payoffs |

---

## Sources
- Parent syllabus: `../TN_Class-12_Commerce.md` §3.4 (Fourth optional — Business Mathematics and Statistics).
- Business Mathematics and Statistics, Higher Secondary Second Year, Vol. I and Vol. II, Tamil Nadu Textbook and Educational Services Corporation (Samacheer Kalvi).
- Standard statistical tables (normal-curve areas, control-chart constants) and standard operations-research methods (Johnson's rule, Vogel's approximation, Hungarian method).
