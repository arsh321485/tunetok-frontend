---
notes_for: school|DL|Class-12|Science-PCM
board: DBSE / CBSE (Delhi)
level: Class 12 (Senior Secondary / Board)
subject: Mathematics (041)
textbook: Mathematics Part I and Part II (NCERT, Class XII)
session: 2026-27
units_covered: 6
mnemonic_count: 7
last_written: 2026-10-16
---

# Delhi Class 12 PCM — Mathematics (041): Complete Study Notes

*Based on the syllabus in `../DL_Class-12_Science-PCM.md` · Textbook: Mathematics Part I and Part II (NCERT, Class XII)*

## How to use these notes

Every unit and sub-topic of the Delhi (CBSE-pattern) Mathematics syllabus has its own heading in syllabus order. Each gives Definition, Key facts, Formulas, a fully worked example, Common errors and a Mnemonic block where a list or sequence exists. Formulas are in plain text (integral of f dx is written int f dx; sqrt for square root; ^ for powers). All mnemonics are collected at the end.


---

## Unit I — Relations and Functions


### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence

**Definition.** A **relation** R from A to B is a subset of A x B. On a set A, R is **reflexive** if (a,a) in R for all a; **symmetric** if (a,b) in R implies (b,a) in R; **transitive** if (a,b),(b,c) in R imply (a,c) in R. An **equivalence relation** is reflexive, symmetric and transitive.

**Key facts**

1. Empty relation: no pair related; universal relation: all pairs.
2. An equivalence relation partitions A into disjoint equivalence classes.
3. Number of relations on a set of n elements = 2^(n^2); number of reflexive ones = 2^(n^2 - n).
4. Examples: "is parallel to" on lines, "has same remainder mod 3" on integers (equivalence); "is less than" (transitive only).

**Rules / formulas**

- To prove equivalence show R, S, T separately.
- To disprove, give one counterexample.

**Worked example**

On Z, R = {(a,b): a - b divisible by 5}. Reflexive: a - a = 0 is divisible. Symmetric: if 5 divides a - b then 5 divides b - a. Transitive: 5 | (a - b) and 5 | (b - c) gives 5 | (a - c). So R is an equivalence relation.

**Common errors**

- Checking only one property.
- Assuming symmetric and transitive imply reflexive (false if some element is unrelated to everything).

> **🧠 Mnemonic — Equivalence relation**
> **RST**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* "RST": all three letters needed.


### 1.2 One-one and onto functions

**Definition.** A function f: A to B is **one-one** (injective) if f(x1) = f(x2) implies x1 = x2; **onto** (surjective) if every element of B is an image; **bijective** if both.

**Key facts**

1. A bijection has an inverse.
2. For finite sets with |A| = |B|, one-one iff onto.
3. Number of functions A to B = |B|^|A|; one-one = P(|B|, |A|); bijections (equal sets of n) = n!.
4. Composition (g o f)(x) = g(f(x)); composition of bijections is a bijection.

**Rules / formulas**

- One-one test: f(x1) = f(x2) implies x1 = x2.
- Onto test: for any y in codomain solve y = f(x) for x in domain.
- Inverse: y = f(x) gives x = f^-1(y).

**Worked example**

f: R to R, f(x) = 3x + 5. One-one: 3x1 + 5 = 3x2 + 5 gives x1 = x2. Onto: y = 3x + 5 gives x = (y - 5)/3 in R. So f is bijective with f^-1(y) = (y - 5)/3.

**Common errors**

- Confusing range with codomain.
- Declaring f(x) = x^2 on R as one-one.


### 1.3 Inverse trigonometric functions — definition, range, domain, principal value branches

**Definition.** **Inverse trigonometric functions** are defined on restricted domains where trigonometric functions are bijective; the restricted range is the **principal value branch**.

**Key facts**

1. sin^-1: domain [-1,1], range [-pi/2, pi/2].
2. cos^-1: [-1,1], range [0, pi].
3. tan^-1: R, range (-pi/2, pi/2).
4. cot^-1: R, range (0, pi).
5. sec^-1: |x| >= 1, range [0, pi] minus {pi/2}.
6. cosec^-1: |x| >= 1, range [-pi/2, pi/2] minus {0}.

**Rules / formulas**

- sin^-1(sin x) = x for x in [-pi/2, pi/2].
- sin^-1 x + cos^-1 x = pi/2; tan^-1 x + cot^-1 x = pi/2; sec^-1 x + cosec^-1 x = pi/2.
- sin^-1(-x) = -sin^-1 x; cos^-1(-x) = pi - cos^-1 x.
- tan^-1 x + tan^-1 y = tan^-1[(x + y)/(1 - xy)], xy < 1.
- 2 tan^-1 x = sin^-1[2x/(1 + x^2)] = cos^-1[(1 - x^2)/(1 + x^2)] = tan^-1[2x/(1 - x^2)].

**Worked example**

Find cos^-1(cos 7pi/6). 7pi/6 is not in [0, pi]; cos(7pi/6) = cos(5pi/6), and 5pi/6 is in [0, pi]. So the value is 5pi/6.

**Common errors**

- Writing sin^-1 x as 1/sin x.
- Applying sin^-1(sin x) = x for all x.

> **🧠 Mnemonic — Principal value ranges**
> **CO-functions start at zero**
> sin^-1, tan^-1, cosec^-1 take -pi/2 to pi/2
> cos^-1, cot^-1, sec^-1 take 0 to pi
> *Why it sticks:* The "co-" functions (cos, cot, sec) all start at 0.


### 1.4 Graphs of inverse trigonometric functions

**Definition.** The graph of f^-1 is the reflection of the graph of the restricted f in the line y = x.

**Key facts**

1. sin^-1 x is increasing, odd, passes through (0,0) with ends (-1, -pi/2), (1, pi/2).
2. cos^-1 x is decreasing, from (-1, pi) to (1, 0), passes (0, pi/2).
3. tan^-1 x is increasing, odd, with horizontal asymptotes y = +/- pi/2.
4. cot^-1 x decreasing with asymptotes y = 0 and y = pi.
5. sec^-1 and cosec^-1 exist only for |x| >= 1.

**Rules / formulas**

- Reflection in y = x swaps (a,b) with (b,a).

**Worked example**

Since sin(pi/3) = sqrt3/2, the point (pi/3, sqrt3/2) is on y = sin x, so its reflection (sqrt3/2, pi/3) lies on y = sin^-1 x.

**Common errors**

- Drawing sin^-1 over the full period.


---

## Unit II — Algebra


### 2.1 Concept, notation, order, types of matrices

**Definition.** A **matrix** is a rectangular array of numbers; a matrix with m rows and n columns has **order** m x n.

**Key facts**

1. Types: row, column, square, diagonal, scalar, identity (I), zero (O), upper and lower triangular.
2. Element a_ij sits in row i, column j.
3. A m x n matrix has mn elements.

**Rules / formulas**

- Identity: a_ij = 1 for i = j, 0 otherwise.

**Worked example**

Construct a 2 x 2 matrix with a_ij = i + 2j: [[3,5],[4,6]].

**Common errors**

- Swapping rows and columns in order.


### 2.2 Equality of matrices

**Definition.** Two matrices are **equal** if they have the same order and corresponding elements are equal.

**Key facts**

1. Used to solve for unknowns.
2. Equal matrices give one equation per element.

**Rules / formulas**

- A = B iff a_ij = b_ij for all i, j.

**Worked example**

[[x+y, 2],[5, x-y]] = [[7, 2],[5, 1]] gives x + y = 7, x - y = 1: x = 4, y = 3.

**Common errors**

- Comparing matrices of different order.


### 2.3 Addition, scalar multiplication and multiplication of matrices

**Definition.** Matrices of the same order add element-wise; scalar multiplication multiplies every element; the product AB exists when columns of A equal rows of B.

**Key facts**

1. Addition is commutative and associative.
2. Matrix multiplication is associative and distributive but not commutative.
3. AB = O does not imply A = O or B = O.
4. (AB)C = A(BC); IA = AI = A.

**Rules / formulas**

- (AB)_ij = sum over k of a_ik b_kj.
- Order: (m x n)(n x p) = m x p.

**Worked example**

A = [[1,2],[3,4]], B = [[0,1],[1,0]]: AB = [[2,1],[4,3]], BA = [[3,4],[1,2]].

**Common errors**

- Assuming AB = BA.
- Multiplying element-wise.


### 2.4 Transpose

**Definition.** The **transpose** A' (or A^T) is obtained by interchanging rows and columns.

**Key facts**

1. (A')' = A; (A + B)' = A' + B'; (kA)' = kA'; (AB)' = B'A' (order reverses).
2. An m x n matrix has transpose n x m.

**Rules / formulas**

- (AB)' = B'A'.

**Worked example**

A = [[1,2,3]]: A' = column [1,2,3].

**Common errors**

- Writing (AB)' = A'B'.


### 2.5 Symmetric and skew-symmetric matrices

**Definition.** A square matrix is **symmetric** if A' = A and **skew-symmetric** if A' = -A.

**Key facts**

1. Diagonal elements of a skew-symmetric matrix are 0.
2. For any square A, A + A' is symmetric and A - A' is skew-symmetric.
3. Every square matrix is uniquely a sum of a symmetric and a skew-symmetric matrix: A = (A + A')/2 + (A - A')/2.

**Rules / formulas**

- P = (A + A')/2; Q = (A - A')/2.

**Worked example**

A = [[1,2],[4,3]]: P = [[1,3],[3,3]], Q = [[0,-1],[1,0]].

**Common errors**

- Non-zero diagonal in a skew-symmetric matrix.


### 2.6 Invertible matrices

**Definition.** A square matrix A is **invertible** if there is B with AB = BA = I; B = A^-1.

**Key facts**

1. Inverse, if it exists, is unique.
2. (AB)^-1 = B^-1 A^-1.
3. A is invertible iff |A| not 0.
4. Elementary row operations can also find A^-1 (A | I) to (I | A^-1).

**Rules / formulas**

- (A^-1)^-1 = A; (A')^-1 = (A^-1)'.

**Worked example**

A = [[2,1],[1,1]]: |A| = 1, A^-1 = [[1,-1],[-1,2]].

**Common errors**

- Writing (AB)^-1 = A^-1 B^-1.


### 2.7 Determinant of a square matrix up to 3 x 3

**Definition.** The **determinant** |A| is a scalar associated with a square matrix.

**Key facts**

1. 2 x 2: |A| = ad - bc.
2. 3 x 3: expansion along any row or column using cofactors.
3. Properties: swapping two rows changes sign; two identical rows give 0; scalar k times a row multiplies |A| by k; |kA| = k^n |A| for order n; |AB| = |A
4. B|; |A'| = |A|.
5. Row operation R_i to R_i + k R_j leaves |A| unchanged.

**Rules / formulas**

- |A| = a11 C11 + a12 C12 + a13 C13.

**Worked example**

|[[1,2,3],[0,4,5],[1,0,6]]| = 1(24 - 0) - 2(0 - 5) + 3(0 - 4) = 24 + 10 - 12 = 22.

**Common errors**

- Missing the alternating sign pattern + - +.
- Using |kA| = k|A|.


### 2.8 Minors and cofactors

**Definition.** The **minor** M_ij is the determinant left after deleting row i and column j; the **cofactor** C_ij = (-1)^(i+j) M_ij.

**Key facts**

1. Sum of products of elements of a row with cofactors of another row is 0.
2. Sign pattern for 3 x 3: + - + / - + - / + - +.

**Rules / formulas**

- C_ij = (-1)^(i+j) M_ij.

**Worked example**

A = [[1,2],[3,4]]: M11 = 4, C12 = -3.

**Common errors**

- Forgetting the sign (-1)^(i+j).


### 2.9 Adjoint and inverse

**Definition.** The **adjoint** adj A is the transpose of the cofactor matrix; the inverse is A^-1 = adj A / |A|.

**Key facts**

1. A (adj A) = (adj A) A = |A| I.
2. |adj A| = |A|^(n-1).
3. A is **singular** if |A| = 0 and non-singular otherwise.

**Rules / formulas**

- A^-1 = (1/|A|) adj A.
- For 2 x 2 [[a,b],[c,d]]: adj = [[d,-b],[-c,a]].

**Worked example**

A = [[1,2],[3,4]]: |A| = -2; adj A = [[4,-2],[-3,1]]; A^-1 = [[-2,1],[3/2,-1/2]].

**Common errors**

- Not transposing the cofactor matrix.


### 2.10 Area of a triangle

**Definition.** The area of a triangle with vertices (x1,y1), (x2,y2), (x3,y3) is half the absolute value of a determinant.

**Key facts**

1. Three points are collinear iff the determinant is 0.
2. Use absolute value for area.

**Rules / formulas**

- Area = (1/2) |det [[x1,y1,1],[x2,y2,1],[x3,y3,1]]|.

**Worked example**

(0,0), (4,0), (0,3): det = 0(0 - 3) - 0 + 1(12 - 0) → area = (1/2)(12) = 6.

**Common errors**

- Forgetting the half or the absolute value.


### 2.11 Consistency and solution of a system of linear equations in two or three variables by the inverse method

**Definition.** A system AX = B is **consistent** if it has a solution and **inconsistent** otherwise.

**Key facts**

1. If |A| not 0: unique solution X = A^-1 B.
2. If |A| = 0 and (adj A)B not 0: inconsistent (no solution).
3. If |A| = 0 and (adj A)B = O: infinitely many solutions (consistent).

**Rules / formulas**

- X = A^-1 B = (adj A) B / |A|.

**Worked example**

2x + y = 5, x + y = 3: A = [[2,1],[1,1]], |A| = 1, A^-1 = [[1,-1],[-1,2]]; X = A^-1 [5,3] = [2,1], so x = 2, y = 1.

**Common errors**

- Using inverse when |A| = 0.

> **🧠 Mnemonic — Cases for AX = B**
> **DETERMINANT RULE**
> |A| not 0 — unique
> |A| = 0 and adj A.B not 0 — none
> |A| = 0 and adj A.B = 0 — infinite
> *Why it sticks:* Three cases listed in order.


---

## Unit III — Calculus


### 3.1 Continuity and differentiability

**Definition.** f is **continuous** at a if lim x to a f(x) = f(a); **differentiable** at a if lim h to 0 [f(a+h) - f(a)]/h exists.

**Key facts**

1. Continuity needs LHL = RHL = f(a).
2. Differentiable implies continuous; converse false (|x| at 0).
3. Sum, product, quotient (denominator not 0) and composition of continuous functions are continuous.
4. Standard limits: sin x / x to 1; (e^x - 1)/x to 1; (1+x)^(1/x) to e.

**Rules / formulas**

- f'(a) exists iff left and right derivatives are equal.

**Worked example**

f(x) = |x| at 0: LHD = -1, RHD = 1, so not differentiable though continuous.

**Common errors**

- Saying continuous implies differentiable.

> **🧠 Mnemonic — Continuity condition**
> **LRF**
> L (left limit) = R (right limit) = F (function value)
> *Why it sticks:* Three quantities must all agree.


### 3.2 Derivatives of composite, implicit, inverse trigonometric, exponential and logarithmic functions

**Definition.** Rules to differentiate: **chain rule** dy/dx = (dy/du)(du/dx); **implicit differentiation** differentiates both sides w.r.t. x.

**Key facts**

1. Product rule (uv)' = u'v + uv'; quotient (u/v)' = (u'v - uv')/v^2.
2. d(sin^-1 x) = 1/sqrt(1 - x^2); d(cos^-1 x) = -1/sqrt(1 - x^2); d(tan^-1 x) = 1/(1 + x^2); d(cot^-1 x) = -1/(1 + x^2); d(sec^-1 x) = 1/(|x| sqrt(x^2 - 1)); d(cosec^-1 x) = -1/(|x| sqrt(x^2 - 1)).
3. d(e^x) = e^x; d(a^x) = a^x ln a; d(ln x) = 1/x.
4. Parametric: dy/dx = (dy/dt)/(dx/dt).

**Rules / formulas**

- d(sin x) = cos x; d(cos x) = -sin x; d(tan x) = sec^2 x; d(sec x) = sec x tan x.

**Worked example**

y = sin^-1(2x). dy/dx = 2/sqrt(1 - 4x^2). Implicit: x^2 + y^2 = 25 gives 2x + 2y y' = 0, y' = -x/y.

**Common errors**

- Omitting inner derivative in chain rule.
- Wrong signs for cos^-1.


### 3.3 Logarithmic differentiation

**Definition.** To differentiate y = f(x)^g(x) or long products, take ln of both sides and differentiate.

**Key facts**

1. Useful for x^x, (sin x)^x, products of many factors.
2. Result: y' = y [g' ln f + g f'/f].

**Rules / formulas**

- ln y = g ln f.

**Worked example**

y = x^x: ln y = x ln x; y'/y = ln x + 1; y' = x^x (1 + ln x).

**Common errors**

- Treating x^x as power rule.


### 3.4 Second-order derivatives

**Definition.** The **second derivative** d^2y/dx^2 is the derivative of the first derivative.

**Key facts**

1. Used for concavity and second-derivative test.
2. Parametric: d2y/dx2 = d/dt(dy/dx) / (dx/dt).

**Rules / formulas**

- y'' = d/dx (dy/dx).

**Worked example**

y = x^3 + sin x: y' = 3x^2 + cos x; y'' = 6x - sin x.

**Common errors**

- Differentiating parametric formula without dividing by dx/dt again.


### 3.5 Rate of change

**Definition.** dy/dx is the **rate of change** of y with respect to x.

**Key facts**

1. Related rates: differentiate relation w.r.t. t.
2. Sphere: V = (4/3) pi r^3, S = 4 pi r^2.
3. Circle area A = pi r^2.

**Rules / formulas**

- dA/dt = (dA/dr)(dr/dt).

**Worked example**

Radius of circle increases at 2 cm/s; at r = 5, dA/dt = 2 pi r (dr/dt) = 20 pi cm^2/s.

**Common errors**

- Substituting values before differentiating.


### 3.6 Increasing and decreasing functions

**Definition.** f is **increasing** on an interval if f' >= 0 and **strictly increasing** if f' > 0; decreasing if f' <= 0.

**Key facts**

1. Find critical points; test sign of f' in each interval.
2. f is increasing if x1 < x2 gives f(x1) <= f(x2).

**Rules / formulas**

- f' > 0 on (a,b) implies strictly increasing.

**Worked example**

f(x) = x^2 - 4x: f' = 2x - 4; decreasing for x < 2, increasing for x > 2.

**Common errors**

- Using f'' instead of f'.


### 3.7 Maxima and minima including first- and second-derivative tests and applied problems

**Definition.** A **local maximum/minimum** is a point where f has the largest/smallest value in a neighbourhood. A **critical point** has f' = 0 or undefined.

**Key facts**

1. First-derivative test: f' changes + to - (max), - to + (min).
2. Second-derivative test: f'(c) = 0 and f''(c) < 0 gives max, f''(c) > 0 gives min; f''(c) = 0 inconclusive.
3. Absolute max/min on closed [a,b]: compare critical values with endpoints.
4. Applied: write the quantity in one variable.

**Rules / formulas**

- Max/min: f'(c) = 0; check f''(c).

**Worked example**

Rectangle of perimeter 40 with maximum area: x + y = 20; A = x(20 - x); A' = 20 - 2x = 0 gives x = 10; A'' = -2 < 0 gives maximum; area = 100 (square).

**Common errors**

- Forgetting endpoints for absolute extrema.


### 3.8 Integration as the inverse of differentiation

**Definition.** **Indefinite integral** int f(x) dx = F(x) + C where F' = f.

**Key facts**

1. Constant C.
2. int x^n dx = x^(n+1)/(n+1) (n not -1); int 1/x = ln|x|; int e^x = e^x; int a^x = a^x/ln a.
3. int sin x = -cos x; int cos x = sin x; int sec^2 x = tan x; int cosec^2 x = -cot x; int sec x tan x = sec x; int cosec x cot x = -cosec x.
4. int dx/sqrt(a^2 - x^2) = sin^-1(x/a); int dx/(a^2 + x^2) = (1/a) tan^-1(x/a).
5. int tan x = ln|sec x|; int cot x = ln|sin x|; int sec x = ln|sec x + tan x|; int cosec x = ln|cosec x - cot x|.

**Rules / formulas**

- int dx/(x^2 - a^2) = (1/2a) ln|(x - a)/(x + a)|.
- int dx/sqrt(x^2 +/- a^2) = ln|x + sqrt(x^2 +/- a^2)|.

**Worked example**

int (3x^2 + 2 cos x) dx = x^3 + 2 sin x + C.

**Common errors**

- Omitting +C.
- Sign errors on cos and cosec integrals.


### 3.9 Integration by substitution, partial fractions and parts

**Definition.** **Substitution**: put u = g(x). **Partial fractions**: split rational function. **By parts**: int u v dx = u int v dx - int (u' int v dx) dx.

**Key facts**

1. ILATE for choosing u: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential.
2. int e^x [f(x) + f'(x)] dx = e^x f(x).
3. int sqrt(a^2 - x^2) dx = (x/2) sqrt(a^2 - x^2) + (a^2/2) sin^-1(x/a).
4. Partial fractions: linear factors A/(x - a); repeated factors; irreducible quadratic (Ax + B)/(x^2 + ...).

**Rules / formulas**

- int u v = u int v - int u' (int v).

**Worked example**

int x e^x dx: u = x, v = e^x gives x e^x - e^x + C.

**Common errors**

- Using the wrong choice of u.
- Not changing limits/variables back.

> **🧠 Mnemonic — Choosing u in integration by parts**
> **ILATE**
> I — Inverse trig
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* Earlier letter becomes u (first function).


### 3.10 Definite integrals as a limit of a sum and by the fundamental theorem

**Definition.** The **definite integral** int from a to b f(x) dx is the limit of Riemann sums. **Fundamental theorem of calculus**: int from a to b f dx = F(b) - F(a).

**Key facts**

1. First theorem: d/dx int from a to x f(t) dt = f(x).
2. Limit of sum: int from a to b f dx = lim h to 0 h [f(a) + f(a+h) + ... + f(a+(n-1)h)], h = (b-a)/n.
3. Standard sums: sum of first n integers = n(n+1)/2; squares = n(n+1)(2n+1)/6.

**Rules / formulas**

- int from a to b f dx = F(b) - F(a).

**Worked example**

int from 0 to 2 x^2 dx = [x^3/3] from 0 to 2 = 8/3.

**Common errors**

- Substituting without changing limits.


### 3.11 Properties of definite integrals

**Definition.** Properties used to simplify definite integrals.

**Key facts**

1. P1: int a to b f(x) dx = int a to b f(t) dt.
2. P2: int b to a = - int a to b.
3. P3: int a to b = int a to c + int c to b.
4. P4: int a to b f(x) dx = int a to b f(a + b - x) dx.
5. P5: int 0 to a f(x) dx = int 0 to a f(a - x) dx.
6. P6: int 0 to 2a f(x) dx = 2 int 0 to a f if f(2a - x) = f(x); 0 if f(2a - x) = -f(x).
7. P7: int -a to a f(x) dx = 2 int 0 to a f if f even; 0 if f odd.

**Rules / formulas**

- P4 is the "king" property for symmetric integrands.

**Worked example**

int from 0 to pi/2 sin x/(sin x + cos x) dx = I; by P4 I = int cos x/(sin x + cos x); adding 2I = pi/2; I = pi/4.

**Common errors**

- Applying even/odd property to wrong function.

> **🧠 Mnemonic — Integral property list**
> **KING**
> K — a+b-x swap (King property, P4)
> I — Interchange limits changes sign (P2)
> N — iNterval split at c (P3)
> G — Gives 2x or 0 for even/odd (P6, P7)
> *Why it sticks:* A king rule plus three companions.


### 3.12 Area under simple curves

**Definition.** Area under y = f(x) between x = a and x = b is int from a to b |f(x)| dx.

**Key facts**

1. Area between curves y = f(x) and y = g(x): int (f - g) dx between intersection points.
2. Area of circle x^2 + y^2 = a^2 is pi a^2; ellipse x^2/a^2 + y^2/b^2 = 1 is pi a b.
3. Area bounded by parabola y^2 = 4ax and line x = a: (8/3) a^2.
4. Take absolute value for regions below the x-axis.

**Rules / formulas**

- Area = int a to b y dx (about x-axis) = int c to d x dy (about y-axis).

**Worked example**

Area between y = x^2 and y = x: intersections at 0, 1; area = int 0 to 1 (x - x^2) dx = 1/2 - 1/3 = 1/6.

**Common errors**

- Not splitting the integral where the curve crosses the axis.


### 3.13 Order and degree of a differential equation

**Definition.** **Order** is the order of the highest derivative; **degree** is the power of that derivative after the equation is a polynomial in derivatives.

**Key facts**

1. Degree is defined only when polynomial in derivatives.
2. General solution has as many arbitrary constants as the order.
3. Particular solution fixes constants using conditions.

**Rules / formulas**

- Order = highest derivative; degree = its exponent (if polynomial).

**Worked example**

(d2y/dx2)^3 + (dy/dx)^2 + y = 0: order 2, degree 3.

**Common errors**

- Counting degree when a derivative sits inside sin().


### 3.14 Solution by separation of variables

**Definition.** A DE of form dy/dx = f(x) g(y) is solved by writing dy/g(y) = f(x) dx and integrating.

**Key facts**

1. Add arbitrary constant after integration.
2. Apply initial conditions for particular solution.

**Rules / formulas**

- int dy/g(y) = int f(x) dx + C.

**Worked example**

dy/dx = xy: dy/y = x dx; ln|y| = x^2/2 + C; y = A e^(x^2/2).

**Common errors**

- Dividing by y when y = 0 is a solution.


### 3.15 Homogeneous differential equations

**Definition.** dy/dx = F(y/x) is **homogeneous**; both coefficients have the same degree.

**Key facts**

1. Substitute y = vx so dy/dx = v + x dv/dx.
2. Then separate variables in v and x.
3. If dx/dy = F(x/y), put x = vy.

**Rules / formulas**

- v + x dv/dx = F(v).

**Worked example**

dy/dx = (x + y)/x: y = vx gives v + x v' = 1 + v, so x v' = 1, v = ln|x| + C, y = x (ln|x| + C).

**Common errors**

- Forgetting dy/dx = v + x dv/dx.


### 3.16 Linear differential equations

**Definition.** A **linear first-order DE** has the form dy/dx + P y = Q (P, Q functions of x).

**Key facts**

1. Integrating factor IF = e^(int P dx).
2. Solution: y (IF) = int Q (IF) dx + C.
3. For dx/dy + P x = Q (P, Q in y), IF = e^(int P dy).

**Rules / formulas**

- y e^(int P dx) = int Q e^(int P dx) dx + C.

**Worked example**

dy/dx + y = e^-x: IF = e^x; y e^x = int 1 dx = x + C; y = (x + C) e^-x.

**Common errors**

- Not reducing to standard form with coefficient of dy/dx = 1.


---

## Unit IV — Vectors and Three-Dimensional Geometry


### 4.1 Vectors and scalars

**Definition.** A **vector** has magnitude and direction; a **scalar** has only magnitude.

**Key facts**

1. Examples: displacement, velocity, force (vectors); mass, time, speed (scalars).
2. Vector AB from A to B; notation a (bold) or with arrow.

**Rules / formulas**

- Vector AB = position vector of B minus A.

**Worked example**

Speed is scalar; velocity is vector.

**Common errors**

- Treating displacement as scalar.


### 4.2 Magnitude and direction

**Definition.** Magnitude |a| = sqrt(a1^2 + a2^2 + a3^2) for a = a1 i + a2 j + a3 k; the direction is given by the unit vector a_hat = a / |a|.

**Key facts**

1. |a| >= 0; |a| = 0 iff a is the zero vector.
2. Unit vector has magnitude 1.

**Rules / formulas**

- a_hat = a/|a|.

**Worked example**

a = 2i - j + 2k: |a| = sqrt(4 + 1 + 4) = 3; a_hat = (2i - j + 2k)/3.

**Common errors**

- Forgetting square root.


### 4.3 Direction cosines and ratios

**Definition.** If a vector makes angles alpha, beta, gamma with the axes, then l = cos alpha, m = cos beta, n = cos gamma are its **direction cosines**; any proportional triple (a, b, c) is **direction ratios**.

**Key facts**

1. l^2 + m^2 + n^2 = 1.
2. For vector a1 i + a2 j + a3 k: l = a1/|a|, etc.
3. Unit vector = l i + m j + n k.

**Rules / formulas**

- l = a/sqrt(a^2 + b^2 + c^2).

**Worked example**

Direction ratios (2, -1, 2): sqrt(9) = 3; cosines (2/3, -1/3, 2/3).

**Common errors**

- Using direction ratios as cosines.


### 4.4 Types of vectors

**Definition.** Types: zero, unit, free, localised, coinitial, collinear, equal, negative.

**Key facts**

1. Zero vector has no direction; equal vectors have same magnitude and direction; collinear vectors are parallel to the same line; coplanar vectors lie in one plane.
2. Collinear: a = lambda b.

**Rules / formulas**

- Two vectors are equal iff all components are equal.

**Worked example**

a = 2i + 4j, b = i + 2j: a = 2b, collinear.

**Common errors**

- Confusing equal with collinear.


### 4.5 Position vector

**Definition.** The **position vector** of P is OP from origin.

**Key facts**

1. Position vector of point (x,y,z) is x i + y j + z k.
2. AB = OB - OA.

**Rules / formulas**

- Section formula (internal) for ratio m:n: (m b + n a)/(m + n); external: (m b - n a)/(m - n); midpoint (a + b)/2.

**Worked example**

Divide A(1,2,3) and B(4,5,6) in 1:2: (1(4,5,6) + 2(1,2,3))/3 = (2,3,4).

**Common errors**

- Interchanging m and n.


### 4.6 Components

**Definition.** Any vector can be written in its components a = a1 i + a2 j + a3 k with i, j, k unit vectors along axes.

**Key facts**

1. i, j, k are mutually perpendicular unit vectors.
2. a1 = projection on x-axis.

**Rules / formulas**

- |a| from components as above.

**Worked example**

Vector from (1,1,1) to (4,5,13): 3i + 4j + 12k, magnitude 13.

**Common errors**

- Subtracting in the wrong order.


### 4.7 Addition

**Definition.** Vector addition obeys triangle law (a + b is the closing side) and parallelogram law.

**Key facts**

1. Commutative, associative; a + (-a) = 0.
2. Triangle inequality |a + b| <= |a| + |b|.

**Rules / formulas**

- (a1 + b1) i + (a2 + b2) j + (a3 + b3) k.

**Worked example**

(i + 2j) + (3i - j) = 4i + j.

**Common errors**

- Adding magnitudes.


### 4.8 Scalar multiplication

**Definition.** Multiplying a vector by scalar lambda scales its magnitude by |lambda| and reverses direction if lambda < 0.

**Key facts**

1. |lambda a| = |lambda
2. a|.
3. lambda (a + b) = lambda a + lambda b.

**Rules / formulas**

- lambda a = lambda a1 i + lambda a2 j + lambda a3 k.

**Worked example**

3(i - 2j) = 3i - 6j.

**Common errors**

- Changing magnitude by lambda without absolute value.


### 4.9 Scalar (dot) and vector (cross) product

**Definition.** **Dot product** a.b = |a||b| cos theta (scalar). **Cross product** a x b = |a||b| sin theta n_hat (vector perpendicular to both).

**Key facts**

1. a.b = 0 iff perpendicular (nonzero vectors); a x b = 0 iff parallel.
2. i.i = 1, i.j = 0; i x j = k, j x k = i, k x i = j.
3. a x b = - b x a; dot is commutative.
4. Area of parallelogram with adjacent sides a, b = |a x b|; triangle = (1/2)|a x b|.

**Rules / formulas**

- a.b = a1b1 + a2b2 + a3b3.
- a x b = determinant of [[i,j,k],[a1,a2,a3],[b1,b2,b3]].
- cos theta = a.b/(|a
- b|).
- Lagrange: |a x b|^2 = |a|^2|b|^2 - (a.b)^2.

**Worked example**

a = i + 2j + 3k, b = 2i - j + k: a.b = 2 - 2 + 3 = 3. a x b = i(2 + 3) - j(1 - 6) + k(-1 - 4) = 5i + 5j - 5k.

**Common errors**

- Treating cross product as commutative.

> **🧠 Mnemonic — Cross product of unit vectors**
> **i j k cycle**
> i x j = k
> j x k = i
> k x i = j
> reversed order gives a minus
> *Why it sticks:* Cyclic order i - j - k forward is positive.


### 4.10 Projection

**Definition.** **Projection of a on b** is (a.b)/|b|; the vector projection is ((a.b)/|b|^2) b.

**Key facts**

1. Projection may be negative.
2. Scalar projection of a on b = |a| cos theta.

**Rules / formulas**

- proj_b a = a.b / |b|.

**Worked example**

a = 2i + 3j + k, b = i + 2j: a.b = 8; |b| = sqrt5; projection = 8/sqrt5.

**Common errors**

- Dividing by |a| instead of |b|.


### 4.11 Direction cosines and ratios of a line

**Definition.** Direction cosines (l, m, n) of a line are those of any directed vector along it; the line through (x1,y1,z1) and (x2,y2,z2) has direction ratios (x2 - x1, y2 - y1, z2 - z1).

**Key facts**

1. A line has two sets of cosines (l,m,n) and (-l,-m,-n).
2. l^2 + m^2 + n^2 = 1.
3. Coordinate axes: x-axis (1,0,0).

**Rules / formulas**

- l = a / sqrt(a^2 + b^2 + c^2).

**Worked example**

Line through (1,2,3) and (3,0,2): direction ratios (2, -2, -1); sqrt(9) = 3; cosines (2/3, -2/3, -1/3).

**Common errors**

- Using points instead of differences.


### 4.12 Equation of a line in space

**Definition.** A line is determined by a point and a direction (or two points).

**Key facts**

1. Vector form: r = a + lambda b.
2. Cartesian: (x - x1)/a = (y - y1)/b = (z - z1)/c.
3. Two points: (x - x1)/(x2 - x1) = (y - y1)/(y2 - y1) = (z - z1)/(z2 - z1).

**Rules / formulas**

- r = a + lambda b; or r = a + lambda (b2 - a).

**Worked example**

Line through (1,2,3) with direction (2,3,4): (x - 1)/2 = (y - 2)/3 = (z - 3)/4.

**Common errors**

- Using position vector sign errors.


### 4.13 Skew lines and the shortest distance

**Definition.** **Skew lines** are non-parallel, non-intersecting lines in space. The **shortest distance** is the length of the common perpendicular.

**Key facts**

1. Parallel lines r = a1 + lambda b and r = a2 + mu b: d = |b x (a2 - a1)| / |b|.
2. Skew: d = |(b1 x b2).(a2 - a1)| / |b1 x b2|.
3. If d = 0 the lines intersect (coplanar).

**Rules / formulas**

- d = |(a2 - a1).(b1 x b2)| / |b1 x b2|.

**Worked example**

L1: r = i + j + lambda(2i - j + k); L2: r = 2i + j - k + mu(3i - 5j + 2k). b1 x b2 = i(-2 + 5) - j(4 - 3) + k(-10 + 3) = 3i - j - 7k; |b1 x b2| = sqrt59. a2 - a1 = i - k; dot = 3 + 7 = 10. d = 10/sqrt59.

**Common errors**

- Forgetting to take absolute value or magnitude of cross product.


### 4.14 Angle between two lines

**Definition.** The angle between two lines is the angle between their direction vectors.

**Key facts**

1. cos theta = |b1.b2|/(|b1
2. b2|).
3. Perpendicular iff b1.b2 = 0; parallel iff b1 = lambda b2.
4. With direction cosines: cos theta = |l1 l2 + m1 m2 + n1 n2|.

**Rules / formulas**

- cos theta = |a1a2 + b1b2 + c1c2| / (sqrt(a1^2 + b1^2 + c1^2) sqrt(a2^2 + b2^2 + c2^2)).

**Worked example**

Lines with direction ratios (1,2,2) and (2,3,6): dot = 2 + 6 + 12 = 20; magnitudes 3 and 7; cos theta = 20/21.

**Common errors**

- Using vectors that are not direction vectors (position vectors).


---

## Unit V — Linear Programming


### 5.1 Related terminology — constraints, objective function, optimisation

**Definition.** **Linear programming** optimises (maximises or minimises) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities), including non-negativity x, y >= 0.

**Key facts**

1. Decision variables x, y.
2. Optimisation problem: manufacturing, diet, transportation.
3. Objective function is linear.

**Rules / formulas**

- Z = ax + by.

**Worked example**

Maximise Z = 3x + 2y subject to x + y <= 10, x, y >= 0.

**Common errors**

- Forgetting non-negativity constraints.


### 5.2 Graphical method of solution for problems in two variables

**Definition.** Solve by drawing constraints and finding the **feasible region**, then evaluating Z at corner points.

**Key facts**

1. Corner point theorem: optimum of Z occurs at a corner point of a bounded feasible region.
2. If the region is unbounded, check that the half-plane Z < M (max) or Z > m (min) has no point in common with the feasible region.
3. Multiple optimal points on a line segment between two corners give infinitely many solutions.

**Rules / formulas**

- Steps: draw lines, shade region, mark corners, evaluate Z, pick max/min.

**Worked example**

Max Z = 3x + 2y, x + y <= 10, x <= 6, x, y >= 0. Corners: (0,0), (6,0), (6,4), (0,10). Z: 0, 18, 26, 20. Max 26 at (6,4).

**Common errors**

- Shading the wrong side of an inequality.


### 5.3 Feasible and infeasible regions

**Definition.** The **feasible region** is the set of points satisfying all constraints; if empty, the region is **infeasible**.

**Key facts**

1. Feasible region is convex.
2. Bounded if it can be enclosed in a circle; otherwise unbounded.

**Rules / formulas**

- Intersection of half-planes.

**Worked example**

x + y <= 1 and x + y >= 3 has no common point: infeasible.

**Common errors**

- Calling an unbounded region infeasible.


### 5.4 Feasible and infeasible solutions

**Definition.** A point in the feasible region is a **feasible solution**; a point outside is **infeasible**.

**Key facts**

1. An **optimal feasible solution** gives the best objective value.
2. Test by substituting into all constraints.

**Rules / formulas**

- Feasible if all constraints hold.

**Worked example**

(2,3) in x + y <= 10 is feasible; (7,7) is not.

**Common errors**

- Testing only some constraints.


### 5.5 Optimal feasible solutions up to three non-trivial constraints

**Definition.** An **optimal feasible solution** is a feasible point that maximises or minimises Z.

**Key facts**

1. Up to three non-trivial constraints (besides x, y >= 0).
2. Check corner points; solve pairs of lines simultaneously.
3. For minimisation in unbounded region, confirm minimum exists.

**Rules / formulas**

- Evaluate Z at all corners.

**Worked example**

Min Z = 4x + 3y, x + y >= 4, x >= 1, y >= 1 (unbounded). Corners: (1,3) Z = 13; (3,1) Z = 15; check 4x + 3y < 13 does not meet region: min is 13 at (1,3).

**Common errors**

- Skipping the open half-plane test in an unbounded region.


---

## Unit VI — Probability


### 6.1 Conditional probability

**Definition.** The **conditional probability** of A given B is P(A|B) = P(A and B)/P(B), P(B) > 0.

**Key facts**

1. 0 <= P(A|B) <= 1; P(S|B) = 1.
2. P(A'|B) = 1 - P(A|B).
3. Sample space reduces to B.

**Rules / formulas**

- P(A|B) = P(A ∩ B)/P(B).

**Worked example**

Two dice, sum 8 given that first shows 3: favourable (3,5); P = 1/6.

**Common errors**

- Reversing the conditioning.


### 6.2 Multiplication theorem

**Definition.** P(A ∩ B) = P(A) P(B|A) = P(B) P(A|B).

**Key facts**

1. Extends to three events: P(A ∩ B ∩ C) = P(A) P(B|A) P(C|A ∩ B).
2. Used for drawing without replacement.

**Rules / formulas**

- P(A ∩ B) = P(A) P(B|A).

**Worked example**

Two cards drawn without replacement from 52, both aces: (4/52)(3/51) = 1/221.

**Common errors**

- Using independent formula for dependent events.


### 6.3 Independent events

**Definition.** A and B are **independent** if P(A ∩ B) = P(A) P(B).

**Key facts**

1. Equivalent: P(A|B) = P(A).
2. If A, B independent, so are A and B', A' and B'.
3. Mutually exclusive non-zero events are not independent.
4. For three events pairwise independence is not enough for mutual independence.

**Rules / formulas**

- P(A ∩ B) = P(A) P(B).

**Worked example**

P(A) = 1/2, P(B) = 1/3 independent: P(A or B) = 1/2 + 1/3 - 1/6 = 2/3.

**Common errors**

- Equating mutually exclusive with independent.


### 6.4 Total probability

**Definition.** If E1, ..., En form a partition of S, then for any A: P(A) = sum P(Ei) P(A|Ei).

**Key facts**

1. Events are mutually exclusive and exhaustive.
2. Used with Bayes' theorem.

**Rules / formulas**

- P(A) = P(E1)P(A|E1) + ... + P(En)P(A|En).

**Worked example**

Bag I has 3 red 4 black, Bag II has 5 red 6 black; pick a bag at random, then a ball. P(red) = (1/2)(3/7) + (1/2)(5/11) = 3/14 + 5/22 = (33 + 35)/154 = 68/154 = 34/77.

**Common errors**

- Not weighting by P(Ei).


### 6.5 Bayes' theorem

**Definition.** **Bayes' theorem**: P(Ei|A) = P(Ei) P(A|Ei) / sum P(Ej) P(A|Ej).

**Key facts**

1. Gives posterior (cause) probabilities from prior and likelihood.
2. Denominator = total probability of A.

**Rules / formulas**

- P(Ei|A) = P(Ei)P(A|Ei) / P(A).

**Worked example**

Using the above bags, probability the red ball came from Bag I = (3/14) / (34/77) = (3/14)(77/34) = 33/68.

**Common errors**

- Forgetting the denominator.


### 6.6 Random variable and its probability distribution

**Definition.** A **random variable** X assigns a real number to each outcome; its **probability distribution** lists values x_i with probabilities p_i.

**Key facts**

1. Sum of p_i = 1; each p_i >= 0.
2. Discrete random variable has finite or countable values.

**Rules / formulas**

- Sum p_i = 1.

**Worked example**

Two coins tossed, X = number of heads: P(0) = 1/4, P(1) = 1/2, P(2) = 1/4.

**Common errors**

- Probabilities not adding to 1.


### 6.7 Mean of a random variable

**Definition.** The **mean (expectation)** is E(X) = sum x_i p_i.

**Key facts**

1. Variance Var(X) = E(X^2) - [E(X)]^2.
2. Standard deviation = sqrt(Var).
3. Binomial B(n, p): mean = np, variance = npq.

**Rules / formulas**

- E(X) = sum x_i p_i; Var(X) = sum x_i^2 p_i - mu^2.

**Worked example**

For the two-coin distribution: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1; Var = (0 + 1/2 + 4/4) - 1 = 1/2.

**Common errors**

- Confusing E(X^2) with [E(X)]^2.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Equivalence relation | RST | R — Reflexive · S — Symmetric · T — Transitive |
| 2 | Principal value ranges | CO-functions start at zero | sin^-1, tan^-1, cosec^-1 take -pi/2 to pi/2 · cos^-1, cot^-1, sec^-1 take 0 to pi |
| 3 | Cases for AX = B | DETERMINANT RULE | |A| not 0 — unique · |A| = 0 and adj A.B not 0 — none · |A| = 0 and adj A.B = 0 — infinite |
| 4 | Continuity condition | LRF | L (left limit) = R (right limit) = F (function value) |
| 5 | Choosing u in integration by parts | ILATE | I — Inverse trig · L — Logarithmic · A — Algebraic · T — Trigonometric · E — Exponential |
| 6 | Integral property list | KING | K — a+b-x swap (King property, P4) · I — Interchange limits changes sign (P2) · N — iNterval split at c (P3) · G — Gives 2x or 0 for even/odd (P6, P7) |
| 7 | Cross product of unit vectors | i j k cycle | i x j = k · j x k = i · k x i = j · reversed order gives a minus |

---

## Sources

NCERT Mathematics Part I and II (Class XII); CBSE Senior Secondary Curriculum 2026-27; parent syllabus `../DL_Class-12_Science-PCM.md` section 3.3.
