---
notes_for: school|UK|Class-12|Science-PCM
board: UBSE
level: Class 12 (Intermediate, second year)
subject: Mathematics (Code 128)
textbook: Mathematics - Textbook for Class XII, Parts I and II (NCERT)
session: 2026-27
mnemonic_count: 18
last_written: 2026-10-20
---

# UBSE Class 12 (Science-PCM) — Mathematics (Code 128): Complete Study Notes

> **UBSE scope note.** Uttarakhand Board (UBSE) Intermediate Class 12 Mathematics (Code 128) is NCERT-based: 100 marks theory, no practical. UBSE unit-wise weightage was not established, so none is asserted.

> ⚠️ Unverified — whether UBSE trims any NCERT sub-topic beyond the syllabus table. These notes cover exactly the sub-topics in the table of `../UK_Class-12_Science-PCM.md` §3.3.

*Based on `../UK_Class-12_Science-PCM.md` §3.3 · Textbook: Mathematics Part I and II, Class XII (NCERT)*

## How to use these notes

Six units, thirteen chapters. Every semicolon-separated sub-topic of the syllabus table has its own `###` heading with Definition, Key facts, Rules/formulas (plain text: ^ power, sqrt( ) root, int = integral, pi, theta), a fully worked example, Common errors and a mnemonic where there is a list or sequence. Mnemonics are marked with the brain symbol and collected in the Master List at the end.

---

## Unit 1 — I. Relations and Functions

**Chapter 1 — Relations and Functions**

### 1.1 Types of relations — reflexive, symmetric, transitive, equivalence

**Definition.** A **relation** R from A to B is a subset of A x B. On a set A: **reflexive** if (a,a) in R for all a; **symmetric** if (a,b) in R implies (b,a) in R; **transitive** if (a,b), (b,c) in R imply (a,c) in R. An **equivalence relation** is reflexive, symmetric and transitive.

**Key facts**
1. Empty relation: no element related; universal relation: every element related to every element.
2. Equivalence relation partitions A into disjoint **equivalence classes**.
3. If |A| = n then number of relations on A = 2^(n^2).
4. Number of reflexive relations on A = 2^(n^2 - n).

**Worked example.** On Z, R = {(a,b): a - b is divisible by 3}. Reflexive: a - a = 0 is divisible by 3. Symmetric: if a - b = 3k then b - a = -3k. Transitive: a - b = 3k, b - c = 3m gives a - c = 3(k + m). So R is an equivalence relation; classes are [0], [1], [2].

**Common errors.** Proving symmetry with one example only. Thinking a relation that is symmetric and transitive is automatically reflexive (it fails if some element is related to nothing).

> **🧠 Mnemonic — equivalence relation**
> **"RST"**
> R — Reflexive
> S — Symmetric
> T — Transitive
> *Why it sticks:* all three must hold; "RST" order of checking.

### 1.2 One-to-one and onto functions

**Definition.** A **function** f: A → B assigns each element of A exactly one element of B. **One-one (injective):** f(x1) = f(x2) implies x1 = x2. **Onto (surjective):** range = codomain. **Bijective:** both.

**Key facts**
1. Composition: (g o f)(x) = g(f(x)). Composition is associative but not commutative.
2. f is invertible iff f is bijective; then f^(-1)(f(x)) = x.
3. If |A| = m and |B| = n: number of functions = n^m; one-one functions = n!/(n - m)! (n >= m); bijections = n! when m = n.
4. Horizontal line test shows one-one; range vs codomain test shows onto.

**Worked example.** f: R → R, f(x) = 3x + 5. One-one: 3x1 + 5 = 3x2 + 5 gives x1 = x2. Onto: for any y, x = (y - 5)/3 is real and f(x) = y. So bijective; inverse f^(-1)(y) = (y - 5)/3. For g(x) = x^2 on R: g(2) = g(-2) = 4 so not one-one; negatives are not in the range so not onto.

**Common errors.** Confusing codomain with range. Forgetting to restrict the domain before inverting x^2.

> **🧠 Mnemonic — function types**
> **"One-one = Injective (In-jective: no two In to one); Onto = Surjective (Sur = Super covers all)"**
> Injective — distinct inputs have distinct outputs
> Surjective — every codomain element is hit
> Bijective — both
> *Why it sticks:* "Sur" sounds like "cover"; "In" for inputs distinct.

**Chapter 2 — Inverse Trigonometric Functions**

### 1.3 Definition, range, domain and principal value branch of inverse trigonometric functions

**Definition.** An **inverse trigonometric function** is the inverse of a trigonometric function restricted to a branch on which it is bijective. The **principal value branch** is the standard choice of range.

**Key facts** (function: domain; principal range)
1. sin^(-1) x: [-1, 1]; [-pi/2, pi/2]
2. cos^(-1) x: [-1, 1]; [0, pi]
3. tan^(-1) x: R; (-pi/2, pi/2)
4. cot^(-1) x: R; (0, pi)
5. sec^(-1) x: R - (-1, 1); [0, pi] - {pi/2}
6. cosec^(-1) x: R - (-1, 1); [-pi/2, pi/2] - {0}
7. Identities: sin^(-1)(-x) = -sin^(-1) x; cos^(-1)(-x) = pi - cos^(-1) x; tan^(-1)(-x) = -tan^(-1) x; sin^(-1) x + cos^(-1) x = pi/2; tan^(-1) x + cot^(-1) x = pi/2; sec^(-1) x + cosec^(-1) x = pi/2.
8. tan^(-1) x + tan^(-1) y = tan^(-1)[(x + y)/(1 - xy)], xy < 1. 2tan^(-1) x = sin^(-1)[2x/(1 + x^2)] = cos^(-1)[(1 - x^2)/(1 + x^2)] = tan^(-1)[2x/(1 - x^2)] with the usual range limits.

**Worked example.** Find sin^(-1)(sin 5pi/6). 5pi/6 is not in [-pi/2, pi/2]; sin(5pi/6) = sin(pi/6) = 1/2, so the answer is pi/6, not 5pi/6. Also tan^(-1)(1/2) + tan^(-1)(1/3) = tan^(-1)[(1/2 + 1/3)/(1 - 1/6)] = tan^(-1)[(5/6)/(5/6)] = tan^(-1)(1) = pi/4.

**Common errors.** Writing sin^(-1)(sin x) = x for all x. Confusing sin^(-1) x with 1/sin x.

> **🧠 Mnemonic — principal value ranges**
> **"Sin and Tan and Cosec centre on zero; Cos, Cot, Sec start at zero"**
> sin^(-1), tan^(-1), cosec^(-1): range around 0, from -pi/2 to pi/2
> cos^(-1), cot^(-1), sec^(-1): range from 0 to pi
> *Why it sticks:* the "co-" ones, except cosec, run 0 to pi; cosec follows sin.

### 1.4 Graphs of inverse trigonometric functions

**Definition.** The graph of an inverse function is the mirror image of the restricted trigonometric graph in the line y = x.

**Key facts**
1. sin^(-1): increasing curve through the origin from (-1, -pi/2) to (1, pi/2).
2. cos^(-1): decreasing curve from (-1, pi) to (1, 0); crosses the y-axis at pi/2.
3. tan^(-1): increasing curve through the origin with horizontal asymptotes y = +/- pi/2.
4. cot^(-1): decreasing curve with asymptotes y = 0 and y = pi.
5. sec^(-1) and cosec^(-1): defined for |x| >= 1 only, with a gap in (-1, 1).

**Worked example.** Plot points of y = tan^(-1) x: x = 0 gives 0; x = 1 gives pi/4 (about 0.785); x = -1 gives -pi/4; as x → infinity y → pi/2 (about 1.571).

**Common errors.** Drawing sin^(-1) outside [-1, 1]; drawing tan^(-1) with vertical asymptotes.

---

## Unit 2 — II. Algebra

**Chapter 3 — Matrices**

### 2.1 Concept, notation, order, types of matrices

**Definition.** A **matrix** is a rectangular array of numbers in m rows and n columns; its **order** is m x n.

**Key facts**
1. Notation A = [a_ij]; a_ij is the element in row i and column j. Number of elements = mn.
2. Types: row matrix (1 x n), column matrix (m x 1), square (m = n), diagonal, scalar (equal diagonal entries), identity I, zero matrix O, upper/lower triangular.
3. Number of matrices of order m x n with entries from a set of k elements = k^(mn).

**Worked example.** Construct 2 x 2 matrix with a_ij = i + 2j: a11 = 3, a12 = 5, a21 = 4, a22 = 6, so A = [[3, 5], [4, 6]].

**Common errors.** Reading order as columns x rows.

> **🧠 Mnemonic — order of a matrix**
> **"RC Cola: Rows then Columns"**
> m x n means m Rows, n Columns
> *Why it sticks:* "RC" in order.

### 2.2 Equality of matrices

**Definition.** Two matrices are **equal** if they have the same order and all corresponding elements are equal.

**Key facts**
1. A = B iff order same and a_ij = b_ij for all i, j.
2. Equality of matrices gives simultaneous equations.

**Worked example.** [[x + y, 2], [3, x - y]] = [[5, 2], [3, 1]]. Then x + y = 5 and x - y = 1; adding gives 2x = 6, x = 3, y = 2.

**Common errors.** Equating matrices of different orders.

### 2.3 Transpose

**Definition.** The **transpose** A' (or A^T) of A is formed by interchanging rows and columns; order m x n becomes n x m.

**Key facts**
1. (A')' = A; (kA)' = kA'; (A + B)' = A' + B'; (AB)' = B'A' (order reverses).
2. Any square matrix = symmetric part + skew part: A = (A + A')/2 + (A - A')/2.

**Worked example.** A = [[1, 2, 3], [4, 5, 6]]; A' = [[1, 4], [2, 5], [3, 6]] (3 x 2).

**Common errors.** Writing (AB)' = A'B'.

### 2.4 Symmetric and skew symmetric matrices

**Definition.** A square matrix is **symmetric** if A' = A and **skew symmetric** if A' = -A.

**Key facts**
1. Diagonal elements of a skew symmetric matrix are all 0.
2. For any square A: A + A' is symmetric and A - A' is skew symmetric.
3. Symmetric: a_ij = a_ji. Skew: a_ij = -a_ji.

**Worked example.** A = [[1, 5], [3, 7]]. P = (A + A')/2 = [[1, 4], [4, 7]] (symmetric); Q = (A - A')/2 = [[0, 1], [-1, 0]] (skew). P + Q = [[1, 5], [3, 7]] = A.

**Common errors.** Saying a skew symmetric matrix can have non-zero diagonal.

### 2.5 Addition, scalar multiplication and multiplication of matrices

**Definition.** Addition is element-wise for matrices of the same order; scalar multiplication multiplies each element by k; product AB (A is m x n, B is n x p) is m x p with (AB)_ij = sum over k of a_ik b_kj.

**Key facts**
1. Addition is commutative and associative; O is the additive identity.
2. AB exists only if columns of A = rows of B.
3. A(BC) = (AB)C; A(B + C) = AB + AC; IA = AI = A.
4. AB = O does not imply A = O or B = O.

**Worked example.** A = [[1, 2], [3, 4]], B = [[2, 0], [1, 3]]. AB = [[1x2 + 2x1, 1x0 + 2x3], [3x2 + 4x1, 3x0 + 4x3]] = [[4, 6], [10, 12]].

**Common errors.** Multiplying element by element. Adding matrices of unequal order.

> **🧠 Mnemonic — matrix multiplication rule**
> **"Row meets Column, Inner numbers match, Outer numbers give the order"**
> (m x n)(n x p): inner n = n must match; result is m x p
> Entry (i, j) = row i of A dotted with column j of B
> *Why it sticks:* inner match, outer result.

### 2.6 Non-commutativity of multiplication of matrices

**Definition.** In general AB != BA.

**Key facts**
1. AB may exist while BA does not (order mismatch).
2. Even when both exist, they usually differ.
3. (A + B)^2 = A^2 + AB + BA + B^2, not A^2 + 2AB + B^2 unless AB = BA.

**Worked example.** With A and B as in 2.5: BA = [[2x1 + 0x3, 2x2 + 0x4], [1x1 + 3x3, 1x2 + 3x4]] = [[2, 4], [10, 14]], which differs from AB = [[4, 6], [10, 12]].

**Common errors.** Using (A + B)^2 = A^2 + 2AB + B^2.

### 2.7 Invertible matrices and uniqueness of inverse

**Definition.** A square matrix A is **invertible** if there is B with AB = BA = I; B = A^(-1).

**Key facts**
1. Inverse, if it exists, is **unique**: if B and C are inverses, B = BI = B(AC) = (BA)C = IC = C.
2. (AB)^(-1) = B^(-1) A^(-1); (A')^(-1) = (A^(-1))'.
3. A is invertible iff |A| != 0 (non-singular).
4. Elementary row operations can be used to find inverse: [A | I] → [I | A^(-1)].

**Worked example.** A = [[2, 1], [1, 1]]. Guess B = [[1, -1], [-1, 2]]: AB = [[2 - 1, -2 + 2], [1 - 1, -1 + 2]] = [[1, 0], [0, 1]] = I. So A^(-1) = B.

**Common errors.** Writing (AB)^(-1) = A^(-1)B^(-1).

**Chapter 4 — Determinants**

### 2.8 Determinant of a square matrix up to 3 x 3

**Definition.** The **determinant** |A| (det A) is a scalar associated with a square matrix.

**Key facts**
1. For 2 x 2: |a b; c d| = ad - bc.
2. For 3 x 3, expand along a row: |A| = a11(a22a33 - a23a32) - a12(a21a33 - a23a31) + a13(a21a32 - a22a31).
3. Properties: |A'| = |A|; swapping two rows changes sign; two identical rows give 0; multiplying a row by k multiplies |A| by k; adding a multiple of one row to another leaves |A| unchanged; |AB| = |A||B|; |kA| = k^n |A| for order n.
4. Singular if |A| = 0.

**Worked example.** |A| for rows (1, 2, 3), (0, 4, 5), (1, 0, 6): = 1(24 - 0) - 2(0 - 5) + 3(0 - 4) = 24 + 10 - 12 = 22.

**Common errors.** Sign pattern errors; using |kA| = k|A|.

> **🧠 Mnemonic — sign pattern of cofactor expansion**
> **"+ - + / - + - / + - +"**
> Sign of element in row i, column j is (-1)^(i + j)
> *Why it sticks:* a chessboard starting with plus at top-left.

### 2.9 Minors and cofactors

**Definition.** The **minor** M_ij is the determinant left after deleting row i and column j; the **cofactor** A_ij = (-1)^(i + j) M_ij.

**Key facts**
1. |A| = sum of a_ij A_ij along any row or column.
2. Sum of a_ij times the cofactors of another row is 0.

**Worked example.** For A with rows (1, 2, 3), (0, 4, 5), (1, 0, 6): M11 = 4x6 - 5x0 = 24, A11 = +24. M12 = 0x6 - 5x1 = -5, A12 = -(-5) = 5. M13 = 0x0 - 4x1 = -4, A13 = -4.

**Common errors.** Forgetting the (-1)^(i + j) factor.

### 2.10 Area of a triangle

**Definition.** Area of triangle with vertices (x1, y1), (x2, y2), (x3, y3) is given by a determinant.

**Key facts**
1. Area = (1/2) |det of rows (x1, y1, 1), (x2, y2, 1), (x3, y3, 1)|, taken as absolute value.
2. Three points are collinear iff this determinant = 0.

**Worked example.** Vertices (0, 0), (4, 0), (0, 3): det = x1(y2 - y3) + x2(y3 - y1) + x3(y1 - y2) = 0(0 - 3) + 4(3 - 0) + 0(0 - 0) = 12. Area = 1/2 x 12 = 6 square units.

**Common errors.** Reporting a negative area.

### 2.11 Adjoint and inverse

**Definition.** The **adjoint** adj A is the transpose of the cofactor matrix.

**Key facts**
1. A (adj A) = (adj A) A = |A| I.
2. A^(-1) = (adj A)/|A| if |A| != 0.
3. |adj A| = |A|^(n - 1).
4. For 2 x 2 [a b; c d]: adj = [d -b; -c a].

**Worked example.** A = [[2, 3], [1, 4]]: |A| = 8 - 3 = 5. adj A = [[4, -3], [-1, 2]]. A^(-1) = (1/5)[[4, -3], [-1, 2]]. Check: A A^(-1) first row: (2x4 + 3x(-1))/5 = 5/5 = 1 and (2x(-3) + 3x2)/5 = 0.

**Common errors.** Forgetting to transpose the cofactor matrix.

### 2.12 Consistency and solution of a system of linear equations in two or three variables by matrix inverse

**Definition.** A system AX = B is **consistent** if it has at least one solution, **inconsistent** if none.

**Key facts**
1. If |A| != 0: unique solution X = A^(-1) B.
2. If |A| = 0 and (adj A)B != O: no solution (inconsistent).
3. If |A| = 0 and (adj A)B = O: either infinitely many solutions or none, consistent only when infinite.

**Worked example.** Solve 2x + 3y = 8, x + 4y = 7. A = [[2, 3], [1, 4]], A^(-1) = (1/5)[[4, -3], [-1, 2]]. X = (1/5)[[4x8 - 3x7], [-8 + 14]] = (1/5)[[11], [6]]: x = 11/5, y = 6/5. Check: 2(11/5) + 3(6/5) = 40/5 = 8 and 11/5 + 24/5 = 7.

**Common errors.** Computing B A^(-1) rather than A^(-1) B.

---

## Unit 3 — III. Calculus

**Chapter 5 — Continuity and Differentiability**

### 3.1 Continuity and differentiability

**Definition.** f is **continuous at x = c** if lim (x→c) f(x) = f(c), i.e. left limit = right limit = f(c). f is **differentiable at c** if f'(c) = lim (h→0) [f(c + h) - f(c)]/h exists.

**Key facts**
1. Differentiable implies continuous; the converse is false (|x| at 0).
2. Sums, products, quotients (denominator non-zero) and compositions of continuous functions are continuous.
3. Polynomials, sin, cos, exp are continuous everywhere; tan x is continuous except at odd multiples of pi/2.
4. Rolle's theorem and Mean Value Theorem: if f is continuous on [a, b] and differentiable on (a, b), there is c with f'(c) = [f(b) - f(a)]/(b - a); if f(a) = f(b), f'(c) = 0.

**Worked example.** f(x) = 2x + 3 for x <= 1 and f(x) = kx + 1 for x > 1; find k for continuity at x = 1: left limit at 1 = 2 + 3 = 5; right limit = k + 1. Equal when k + 1 = 5, so k = 4.

**Common errors.** Believing continuous implies differentiable. Checking only one side's limit.

### 3.2 Derivatives of composite, implicit and inverse trigonometric functions

**Definition.** **Chain rule:** if y = f(g(x)), dy/dx = f'(g(x)) g'(x).

**Key facts**
1. d/dx(sin x) = cos x; d/dx(cos x) = -sin x; d/dx(tan x) = sec^2 x; d/dx(sec x) = sec x tan x; d/dx(cot x) = -cosec^2 x; d/dx(cosec x) = -cosec x cot x.
2. d/dx(sin^(-1) x) = 1/sqrt(1 - x^2); d/dx(cos^(-1) x) = -1/sqrt(1 - x^2); d/dx(tan^(-1) x) = 1/(1 + x^2); d/dx(cot^(-1) x) = -1/(1 + x^2); d/dx(sec^(-1) x) = 1/(|x| sqrt(x^2 - 1)); d/dx(cosec^(-1) x) = -1/(|x| sqrt(x^2 - 1)), for |x| > 1.
3. **Implicit differentiation:** differentiate both sides w.r.t. x, treating y as function of x, then solve for dy/dx.
4. Product rule: (uv)' = u'v + uv'. Quotient rule: (u/v)' = (u'v - uv')/v^2.

**Worked example.** (a) y = sin(x^2): dy/dx = cos(x^2) x 2x = 2x cos(x^2). (b) x^2 + y^2 = 25: 2x + 2y dy/dx = 0, so dy/dx = -x/y. At (3, 4): -3/4.

**Common errors.** Forgetting the inner derivative; forgetting the dy/dx factor in implicit differentiation.

> **🧠 Mnemonic — product and quotient rules**
> **"Lo d-Hi plus Hi d-Lo; quotient: Lo d-Hi minus Hi d-Lo over Lo-Lo"**
> (uv)' = u'v + uv'
> (u/v)' = (v u' - u v')/v^2, with u = Hi (numerator), v = Lo (denominator)
> *Why it sticks:* the chant "Low dee-high minus high dee-low, over low squared".

> **🧠 Mnemonic — derivatives of "co" functions**
> **"Co-functions take a minus"**
> cos, cot, cosec, cos^(-1), cot^(-1), cosec^(-1): all derivatives carry a negative sign
> *Why it sticks:* every "co" has a minus.

### 3.3 Derivatives of exponential and logarithmic functions

**Definition.** The exponential e^x and logarithm ln x are inverse functions.

**Key facts**
1. d/dx(e^x) = e^x; d/dx(a^x) = a^x ln a; d/dx(ln x) = 1/x (x > 0); d/dx(log_a x) = 1/(x ln a).
2. Chain: d/dx(e^(f(x))) = f'(x) e^(f(x)); d/dx(ln f(x)) = f'(x)/f(x).

**Worked example.** y = e^(3x) ln x. dy/dx = 3e^(3x) ln x + e^(3x)/x. At x = 1: 3e^3 x 0 + e^3 = e^3.

**Common errors.** Writing d/dx(a^x) = x a^(x-1).

### 3.4 Logarithmic differentiation

**Definition.** Take ln of both sides, then differentiate; used for y = [f(x)]^(g(x)) and long products/quotients.

**Key facts**
1. ln y = g(x) ln f(x), so (1/y) y' = g'(x) ln f(x) + g(x) f'(x)/f(x).
2. Rules: ln(ab) = ln a + ln b; ln(a/b) = ln a - ln b; ln(a^n) = n ln a.

**Worked example.** y = x^x. ln y = x ln x. (1/y) dy/dx = ln x + x(1/x) = ln x + 1. So dy/dx = x^x (1 + ln x). At x = e: e^e x 2.

**Common errors.** Treating x^x as a power rule or exponential rule alone.

### 3.5 Derivatives of functions in parametric forms

**Definition.** If x = f(t), y = g(t), then dy/dx = (dy/dt)/(dx/dt), provided dx/dt != 0.

**Key facts**
1. Examples: circle x = a cos t, y = a sin t; parabola x = at^2, y = 2at.
2. d^2y/dx^2 = d/dt(dy/dx) / (dx/dt).

**Worked example.** x = a cos t, y = a sin t: dy/dt = a cos t, dx/dt = -a sin t, so dy/dx = -cot t. At t = pi/4: -1.

**Common errors.** Dividing dx/dt by dy/dt.

### 3.6 Second order derivatives

**Definition.** d^2y/dx^2 = d/dx(dy/dx).

**Key facts**
1. Notation f''(x) = y'' = y_2.
2. Used for concavity, acceleration and maxima/minima.

**Worked example.** y = x^3 + 2x^2: y' = 3x^2 + 4x; y'' = 6x + 4. At x = 1: 10.

**Common errors.** Writing d^2y/dx^2 = (dy/dx)^2.

**Chapter 6 — Applications of Derivatives**

### 3.7 Rate of change

**Definition.** dy/dx is the **rate of change** of y with respect to x.

**Key facts**
1. Related rates: if x and y both depend on t, dy/dt = (dy/dx)(dx/dt).
2. Circle: A = pi r^2; sphere: V = (4/3) pi r^3, S = 4 pi r^2.

**Worked example.** Radius of a circle grows at 2 cm/s. Rate of change of area at r = 5: dA/dt = 2 pi r dr/dt = 2 pi x 5 x 2 = 20 pi cm^2/s (about 62.8).

**Common errors.** Substituting the value of r before differentiating.

### 3.8 Increasing and decreasing functions

**Definition.** f is **increasing** on an interval if x1 < x2 gives f(x1) <= f(x2); **strictly increasing** if <; similarly for decreasing.

**Key facts**
1. If f'(x) > 0 on (a, b), f is strictly increasing; if f'(x) < 0, strictly decreasing.
2. Find intervals by solving f'(x) = 0 and testing signs.

**Worked example.** f(x) = x^3 - 3x. f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1). f' > 0 for x < -1 or x > 1 (increasing); f' < 0 for -1 < x < 1 (decreasing).

**Common errors.** Including a stationary point incorrectly in the interval.

### 3.9 Maxima and minima (first and second derivative tests)

**Definition.** A **local maximum** at c: f(c) >= f(x) near c; local minimum similarly. **Critical point:** f'(c) = 0 or f' undefined.

**Key facts**
1. **First derivative test:** f' changes + to - at c: local max; - to +: local min; no change: point of inflexion.
2. **Second derivative test:** f'(c) = 0 and f''(c) < 0: local max; f''(c) > 0: local min; f''(c) = 0: test fails.
3. **Absolute max/min** on [a, b]: compare values at critical points and endpoints.

**Worked example.** f(x) = x^3 - 3x. f'(x) = 0 at x = +/-1. f''(x) = 6x. f''(1) = 6 > 0: local min f(1) = -2. f''(-1) = -6 < 0: local max f(-1) = 2. Optimisation: rectangle of perimeter 40 has max area when square: x + y = 20, A = x(20 - x), A' = 20 - 2x = 0, x = 10, A = 100.

**Common errors.** Not checking endpoints for absolute extremes.

> **🧠 Mnemonic — second derivative test**
> **"Positive is a smile (min), negative is a frown (max)"**
> f'' > 0: concave up, minimum
> f'' < 0: concave down, maximum
> *Why it sticks:* smile and frown faces.

**Chapter 7 — Integrals**

### 3.10 Integration as the inverse of differentiation

**Definition.** If d/dx F(x) = f(x), then int f(x) dx = F(x) + C (**indefinite integral**; C = constant).

**Key facts**
1. int x^n dx = x^(n+1)/(n+1) + C (n != -1); int 1/x dx = ln|x| + C; int e^x dx = e^x + C; int a^x dx = a^x/ln a + C.
2. int sin x dx = -cos x + C; int cos x dx = sin x + C; int sec^2 x dx = tan x + C; int cosec^2 x dx = -cot x + C; int sec x tan x dx = sec x + C; int cosec x cot x dx = -cosec x + C.
3. int dx/sqrt(1 - x^2) = sin^(-1) x + C; int dx/(1 + x^2) = tan^(-1) x + C.
4. int tan x dx = ln|sec x| + C; int cot x dx = ln|sin x| + C; int sec x dx = ln|sec x + tan x| + C; int cosec x dx = ln|cosec x - cot x| + C.
5. Standard forms: int dx/(x^2 + a^2) = (1/a) tan^(-1)(x/a); int dx/(x^2 - a^2) = (1/2a) ln|(x - a)/(x + a)|; int dx/sqrt(a^2 - x^2) = sin^(-1)(x/a); int dx/sqrt(x^2 + a^2) = ln|x + sqrt(x^2 + a^2)|; int sqrt(a^2 - x^2) dx = (x/2) sqrt(a^2 - x^2) + (a^2/2) sin^(-1)(x/a).

**Worked example.** int (3x^2 + 2/x + e^x) dx = x^3 + 2 ln|x| + e^x + C.

**Common errors.** Omitting + C; applying the power rule with n = -1.

> **🧠 Mnemonic — which integrals pick up a minus sign**
> **"Co-integrals: cos gives sin, but sin gives MINUS cos"**
> int sin x = -cos x; int cosec^2 x = -cot x; int cosec x cot x = -cosec x
> int cos x = +sin x; int sec^2 x = +tan x; int sec x tan x = +sec x
> *Why it sticks:* integrals of sin-type and cosec-type pick up the minus sign.

### 3.11 Integration by substitution

**Definition.** Put t = g(x), dt = g'(x) dx to reduce the integral to a standard form.

**Key facts**
1. int f(g(x)) g'(x) dx = int f(t) dt.
2. Use when the integrand contains a function and its derivative: int f'(x)/f(x) dx = ln|f(x)| + C.

**Worked example.** int 2x cos(x^2) dx: t = x^2, dt = 2x dx, giving int cos t dt = sin t + C = sin(x^2) + C. Another: int tan x dx = int sin x/cos x dx, t = cos x, dt = -sin x dx: -ln|cos x| + C.

**Common errors.** Not converting dx; not returning to x at the end.

### 3.12 Integration by partial fractions

**Definition.** Decompose a proper rational function P(x)/Q(x) into simpler fractions.

**Key facts**
1. Linear factor (x - a): A/(x - a). Repeated: A/(x - a) + B/(x - a)^2. Quadratic irreducible: (Ax + B)/(x^2 + bx + c).
2. If degree P >= degree Q, divide first.

**Worked example.** int dx/((x - 1)(x + 2)). 1/((x - 1)(x + 2)) = A/(x - 1) + B/(x + 2). 1 = A(x + 2) + B(x - 1). x = 1: A = 1/3. x = -2: B = -1/3. Integral = (1/3) ln|x - 1| - (1/3) ln|x + 2| + C = (1/3) ln|(x - 1)/(x + 2)| + C.

**Common errors.** Not dividing an improper fraction first.

### 3.13 Integration by parts

**Definition.** int u v dx = u int v dx - int [u' int v dx] dx.

**Key facts**
1. Choose u by **ILATE**; the first in order is u.
2. int e^x [f(x) + f'(x)] dx = e^x f(x) + C.
3. int ln x dx = x ln x - x + C (u = ln x, v = 1).

**Worked example.** int x e^x dx: u = x, v = e^x. = x e^x - int 1 x e^x dx = x e^x - e^x + C = e^x (x - 1) + C.

**Common errors.** Choosing u = e^x, making the integral harder; dropping the minus sign.

> **🧠 Mnemonic — ILATE (choice of u in integration by parts)**
> **"ILATE"**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the first function in the list becomes u.

### 3.14 Definite integrals as a limit of a sum

**Definition.** int from a to b of f(x) dx = lim (n→infinity) h [f(a) + f(a + h) + ... + f(a + (n - 1)h)], h = (b - a)/n.

**Key facts**
1. Useful sums: sum of first n integers = n(n + 1)/2; sum of squares = n(n + 1)(2n + 1)/6; sum of cubes = [n(n + 1)/2]^2.
2. Geometric meaning: area under the curve.

**Worked example.** int from 0 to 2 of x dx: h = 2/n; sum = h[0 + h + 2h + ... + (n - 1)h] = h^2 n(n - 1)/2 = (4/n^2) n(n - 1)/2 = 2(n - 1)/n → 2. Matches x^2/2 from 0 to 2 = 2.

**Common errors.** Mixing up the number of terms (n versus n - 1).

### 3.15 Fundamental theorem of calculus

**Definition.** **First FTC:** if A(x) = int from a to x of f(t) dt, then A'(x) = f(x). **Second FTC:** int from a to b of f(x) dx = F(b) - F(a), F any antiderivative.

**Key facts**
1. The constant C cancels in the definite integral.
2. d/dx [int from a to g(x) of f(t) dt] = f(g(x)) g'(x).

**Worked example.** d/dx int from 0 to x^2 of sin t dt = sin(x^2) x 2x = 2x sin(x^2).

**Common errors.** Forgetting g'(x).

### 3.16 Evaluation of definite integrals and their properties

**Definition.** Compute F(b) - F(a) using substitution (change limits) or parts.

**Key facts**
1. int from a to b f(x) dx = -int from b to a f(x) dx; = int a to c + int c to b.
2. int from a to b f(x) dx = int from a to b f(a + b - x) dx.
3. int from 0 to a f(x) dx = int from 0 to a f(a - x) dx.
4. int from -a to a f(x) dx = 2 int 0 to a f(x) dx if f even; = 0 if f odd.
5. int from 0 to 2a f(x) dx = 2 int 0 to a f(x) dx if f(2a - x) = f(x); 0 if f(2a - x) = -f(x).

**Worked example.** int from 0 to pi/2 of sin x/(sin x + cos x) dx = I. By property 3, I = int cos x/(cos x + sin x) dx. Add: 2I = int 1 dx = pi/2, so I = pi/4. Another: int from 1 to 2 of 2x dx = x^2 from 1 to 2 = 4 - 1 = 3.

**Common errors.** Not changing limits after substitution; sign errors for odd functions.

**Chapter 8 — Applications of the Integrals**

### 3.17 Area under simple curves — lines, circles, parabolas, ellipses

**Definition.** Area bounded by y = f(x), the x-axis, x = a and x = b is int from a to b of |y| dx.

**Key facts**
1. Area between curves y = f(x) and y = g(x) from a to b where f >= g: int (f - g) dx.
2. Circle x^2 + y^2 = a^2 has area pi a^2. Ellipse x^2/a^2 + y^2/b^2 = 1 has area pi a b.
3. Area bounded by parabola y^2 = 4ax and its latus rectum = 8a^2/3.
4. Area below the x-axis is negative in the integral; take its modulus.

**Worked example.** Area between y = x^2 and y = x: intersections at x = 0, 1. Area = int from 0 to 1 of (x - x^2) dx = [x^2/2 - x^3/3] = 1/2 - 1/3 = 1/6 square units. Ellipse with a = 3, b = 2: area = 6 pi.

**Common errors.** Not finding intersection points; ignoring signs for regions below the axis.

**Chapter 9 — Differential Equations**

### 3.18 Order and degree of a differential equation

**Definition.** The **order** is the highest derivative order; the **degree** is the power of the highest-order derivative once the equation is a polynomial in derivatives.

**Key facts**
1. Degree is not defined if the equation is not a polynomial in derivatives (e.g. sin(dy/dx)).
2. Order and degree are positive integers.

**Worked example.** (d^2y/dx^2)^3 + (dy/dx)^4 + y = 0: order 2, degree 3. dy/dx + sin(dy/dx) = 0: order 1, degree not defined.

**Common errors.** Mixing order and degree.

> **🧠 Mnemonic — order vs degree**
> **"Order = Obtain the highest derivative; Degree = Dominant power"**
> Order — highest derivative's order
> Degree — power of that highest derivative
> *Why it sticks:* O with order, D with degree and dominant.

### 3.19 General and particular solutions

**Definition.** The **general solution** contains arbitrary constants (as many as the order); a **particular solution** has constants fixed by given conditions.

**Key facts**
1. Forming the equation: differentiate as many times as constants, eliminate them.

**Worked example.** y = Ae^x: dy/dx = Ae^x = y; so dy/dx = y is the differential equation (order 1, one constant). With y(0) = 3: A = 3, particular solution y = 3e^x.

**Common errors.** Leaving out the constant of integration.

### 3.20 Solution by separation of variables

**Definition.** Write the equation as f(y) dy = g(x) dx and integrate both sides.

**Key facts**
1. Applicable when dy/dx = h(x) k(y).
2. Constant introduced once on one side.

**Worked example.** dy/dx = xy. dy/y = x dx, ln|y| = x^2/2 + C, y = A e^(x^2/2). If y(0) = 2, A = 2. Another: dy/dx = (1 + y^2)/(1 + x^2): tan^(-1) y = tan^(-1) x + C.

**Common errors.** Dividing by an expression that may be zero without comment.

### 3.21 Homogeneous differential equations of the first order and first degree

**Definition.** dy/dx = F(x, y) is **homogeneous** if F(x, y) = g(y/x) (F(lambda x, lambda y) = F(x, y)).

**Key facts**
1. Put y = vx, dy/dx = v + x dv/dx, then separate variables v and x.
2. Replace v by y/x at the end.

**Worked example.** dy/dx = (x + y)/x. y = vx: v + x dv/dx = 1 + v, so x dv/dx = 1, dv = dx/x, v = ln|x| + C, so y = x (ln|x| + C).

**Common errors.** Forgetting that dy/dx = v + x dv/dx has two terms.

### 3.22 Linear differential equations

**Definition.** A **linear** first-order equation: dy/dx + P y = Q, where P, Q are functions of x. Its integrating factor is IF = e^(int P dx).

**Key facts**
1. Solution: y x IF = int (Q x IF) dx + C.
2. Form dx/dy + P1 x = Q1 with IF = e^(int P1 dy), if linear in x.

**Worked example.** dy/dx + y = x. IF = e^x. y e^x = int x e^x dx = x e^x - e^x + C. So y = x - 1 + C e^(-x).

**Common errors.** Not writing the equation in standard form first (coefficient of dy/dx must be 1).

> **🧠 Mnemonic — steps for a linear DE**
> **"S-I-M-S: Standard, Integrating factor, Multiply, Solve"**
> S — put in standard form
> I — compute IF = e^(int P dx)
> M — multiply both sides
> S — integrate to solve
> *Why it sticks:* four steps in order.

---

## Unit 4 — IV. Vectors and Three-Dimensional Geometry

**Chapter 10 — Vector Algebra**

### 4.1 Vectors and scalars

**Definition.** A **scalar** has magnitude only (mass, speed); a **vector** has magnitude and direction (velocity, force).

**Key facts**
1. Vector AB has initial point A and terminal point B; written a (with an arrow).
2. Two vectors are equal if same magnitude and direction.

**Worked example.** Speed 40 km/h is a scalar; velocity 40 km/h north is a vector.

**Common errors.** Calling distance a vector.

### 4.2 Magnitude and direction

**Definition.** For a = x i + y j + z k, magnitude |a| = sqrt(x^2 + y^2 + z^2); direction is given by the unit vector a_hat = a/|a|.

**Key facts**
1. |a| >= 0; |a| = 0 iff a is the zero vector.
2. Unit vector has magnitude 1.

**Worked example.** a = 2i - 3j + 6k: |a| = sqrt(4 + 9 + 36) = 7. a_hat = (2i - 3j + 6k)/7.

**Common errors.** Forgetting to square the negative component's sign (it vanishes on squaring).

### 4.3 Direction cosines and direction ratios

**Definition.** If a vector makes angles alpha, beta, gamma with the axes, its **direction cosines** are l = cos alpha, m = cos beta, n = cos gamma. **Direction ratios** are numbers a, b, c proportional to l, m, n.

**Key facts**
1. l^2 + m^2 + n^2 = 1.
2. For a = x i + y j + z k: l = x/|a|, m = y/|a|, n = z/|a|. Direction ratios (x, y, z) give l = a/sqrt(a^2 + b^2 + c^2) etc.
3. Direction cosines are unique up to sign for a line; vector direction fixes the sign.

**Worked example.** a = 2i - 3j + 6k: DCs = (2/7, -3/7, 6/7). Check: 4/49 + 9/49 + 36/49 = 1.

**Common errors.** Using the direction ratios as direction cosines without normalising.

### 4.4 Types of vectors

**Definition.** Classification of vectors by relation.

**Key facts**
1. **Zero vector** (magnitude 0). **Unit vector** (magnitude 1). **Co-initial** (same initial point). **Collinear** (parallel to same line). **Equal**. **Negative** of a (same magnitude, opposite direction). **Free vector**: can be moved parallel.

**Worked example.** a = 2i + 4j and b = i + 2j are collinear since a = 2b.

**Common errors.** Confusing collinear with equal.

> **🧠 Mnemonic — types of vectors**
> **"Zero Unit Co-initial Collinear Equal Negative"**
> Z, U, C, C, E, N: "Zebras Under Cover, Cats Eat Nuts"
> Zero, Unit, Co-initial, Collinear, Equal, Negative
> *Why it sticks:* a short sentence in the order listed.

### 4.5 Position vector

**Definition.** The **position vector** of point P(x, y, z) relative to origin O is OP = x i + y j + z k.

**Key facts**
1. Vector AB = (position of B) - (position of A).
2. |AB| = distance AB = sqrt((x2 - x1)^2 + (y2 - y1)^2 + (z2 - z1)^2).

**Worked example.** A(1, 2, 3), B(4, 6, 15): AB = 3i + 4j + 12k, |AB| = sqrt(9 + 16 + 144) = 13.

**Common errors.** Subtracting in the wrong order (A - B).

### 4.6 Components of a vector

**Definition.** Any vector a = a1 i + a2 j + a3 k; a1, a2, a3 are **scalar components** along the axes.

**Key facts**
1. i, j, k are unit vectors along x, y, z.
2. a1 i, a2 j, a3 k are vector components.

**Worked example.** Vector from (1, 1, 0) to (3, 4, 6): components (2, 3, 6), magnitude sqrt(4 + 9 + 36) = 7.

**Common errors.** Writing components of a point instead of a displacement.

### 4.7 Addition of vectors

**Definition.** By the **triangle law**, if AB = a and BC = b then AC = a + b; **parallelogram law** for co-initial vectors.

**Key facts**
1. Commutative and associative; a + 0 = a; a + (-a) = 0.
2. Component-wise: (a1 + b1) i + (a2 + b2) j + (a3 + b3) k.
3. Triangle inequality: |a + b| <= |a| + |b|.

**Worked example.** a = 2i + j - k, b = i - 3j + 4k: a + b = 3i - 2j + 3k.

**Common errors.** Adding magnitudes instead of vectors.

### 4.8 Multiplication of a vector by a scalar

**Definition.** lambda a has magnitude |lambda||a|; direction the same if lambda > 0, opposite if lambda < 0.

**Key facts**
1. Components multiply: lambda a = lambda a1 i + lambda a2 j + lambda a3 k.
2. Unit vector in direction of a: a/|a|. Vector of magnitude m along a: m a/|a|.
3. a and b are parallel iff b = lambda a.

**Worked example.** Vector of magnitude 14 along 2i + 3j + 6k: |a| = 7, so 14 x (2i + 3j + 6k)/7 = 4i + 6j + 12k.

**Common errors.** Scaling magnitude but not direction.

### 4.9 Section formula

**Definition.** The point R dividing PQ in ratio m:n has position vector (n p + m q)/(m + n) (internally) and (m q - n p)/(m - n) (externally).

**Key facts**
1. Midpoint: (p + q)/2.
2. Coordinates: ((m x2 + n x1)/(m + n), ...).

**Worked example.** P(1, 2, 3), Q(7, 8, 9), ratio 1:2 internally: R = (2 x P + 1 x Q)/3 = ((2 + 7)/3, (4 + 8)/3, (6 + 9)/3) = (3, 4, 5).

**Common errors.** Swapping m and n in the numerator.

> **🧠 Mnemonic — section formula (internal)**
> **"Cross-multiply: m goes with Q, n goes with P"**
> R = (m Q + n P)/(m + n)
> *Why it sticks:* the ratio m:n is "P to R : R to Q"; the far end gets the near weight.

### 4.10 Scalar (dot) product and projection

**Definition.** a . b = |a||b| cos theta, 0 <= theta <= pi.

**Key facts**
1. a . b = a1b1 + a2b2 + a3b3; commutative and distributive.
2. a . b = 0 iff a is perpendicular to b (non-zero vectors). a . a = |a|^2.
3. i.i = j.j = k.k = 1; i.j = j.k = k.i = 0.
4. cos theta = (a . b)/(|a||b|).
5. **Projection** of a on b = (a . b)/|b|; projection vector = ((a . b)/|b|^2) b.

**Worked example.** a = 2i + 3j + k, b = i - 2j + 4k: a . b = 2 - 6 + 4 = 0, so perpendicular. For a = i + j + k, b = i + 2j + 3k: a . b = 6; |b| = sqrt(14); projection = 6/sqrt(14).

**Common errors.** Producing a vector from the dot product (it is a scalar).

### 4.11 Vector (cross) product

**Definition.** a x b = |a||b| sin theta n_hat, where n_hat is the unit vector perpendicular to both by the right-hand rule.

**Key facts**
1. a x b = determinant with rows (i, j, k), (a1, a2, a3), (b1, b2, b3).
2. a x b = -(b x a); a x a = 0; parallel vectors have a x b = 0.
3. i x j = k, j x k = i, k x i = j.
4. Area of parallelogram with adjacent sides a, b = |a x b|; area of triangle = (1/2)|a x b|.

**Worked example.** a = i + 2j + 3k, b = 3i - 2j + k. a x b = i(2x1 - 3x(-2)) - j(1x1 - 3x3) + k(1x(-2) - 2x3) = 8i + 8j - 8k. Area of parallelogram = sqrt(64 x 3) = 8 sqrt(3).

**Common errors.** Forgetting the minus sign for the j component; treating cross product as commutative.

> **🧠 Mnemonic — i, j, k cross products**
> **"i j k i j k: forward is positive"**
> i x j = k, j x k = i, k x i = j
> Backward (j x i etc.) gives a negative
> *Why it sticks:* write i j k i j k in a circle; moving forward is plus.

**Chapter 11 — Three-Dimensional Geometry**

### 4.12 Direction cosines and ratios of a line joining two points

**Definition.** For points P(x1, y1, z1), Q(x2, y2, z2), the direction ratios are (x2 - x1, y2 - y1, z2 - z1).

**Key facts**
1. Direction cosines = ratios / sqrt(sum of squares).
2. Axes have DCs (1, 0, 0), (0, 1, 0), (0, 0, 1).

**Worked example.** P(2, 3, 4), Q(5, 7, 16): DRs (3, 4, 12); length sqrt(9 + 16 + 144) = 13; DCs (3/13, 4/13, 12/13).

**Common errors.** Using coordinates of a single point.

### 4.13 Cartesian and vector equations of a line

**Definition.** Line through point a with direction b: vector equation r = a + lambda b.

**Key facts**
1. Cartesian: (x - x1)/l = (y - y1)/m = (z - z1)/n (l, m, n are direction ratios).
2. Through two points (x1, y1, z1), (x2, y2, z2): (x - x1)/(x2 - x1) = (y - y1)/(y2 - y1) = (z - z1)/(z2 - z1).
3. Vector form through a1 and a2: r = a1 + lambda (a2 - a1).

**Worked example.** Line through (1, 2, 3) with direction 2i + j - 2k: r = (i + 2j + 3k) + lambda (2i + j - 2k); Cartesian (x - 1)/2 = (y - 2)/1 = (z - 3)/(-2).

**Common errors.** Writing the position vector sign incorrectly in the Cartesian form.

### 4.14 Coplanar and skew lines

**Definition.** Lines in a plane are **coplanar**; lines that are neither parallel nor intersecting are **skew**.

**Key facts**
1. Lines r = a1 + lambda b1 and r = a2 + mu b2 are coplanar iff (a2 - a1) . (b1 x b2) = 0.
2. Skew lines: (a2 - a1) . (b1 x b2) != 0 (shortest distance non-zero).

**Worked example.** L1: r = (i + j) + lambda (2i - j + k); L2: r = (2i + j - k) + mu (3i - 5j + 2k). b1 x b2 = i(-2 + 5) - j(4 - 3) + k(-10 + 3) = 3i - j - 7k. a2 - a1 = i - k. Dot = 3 + 0 + 7 = 10 != 0, so skew.

**Common errors.** Calling non-parallel lines intersecting.

### 4.15 Shortest distance between two lines

**Definition.** The shortest distance is along the common perpendicular.

**Key facts**
1. For skew lines: d = |(a2 - a1) . (b1 x b2)| / |b1 x b2|.
2. For parallel lines r = a1 + lambda b and r = a2 + mu b: d = |b x (a2 - a1)| / |b|.
3. d = 0 for intersecting lines.

**Worked example.** For the lines in 4.14: |b1 x b2| = sqrt(9 + 1 + 49) = sqrt(59). d = 10/sqrt(59), about 1.30.

**Common errors.** Using |b1||b2| in the denominator.

### 4.16 Angle between two lines

**Definition.** The angle between lines with direction vectors b1, b2 is the angle between those vectors.

**Key facts**
1. cos theta = |b1 . b2| / (|b1||b2|).
2. In terms of direction ratios: cos theta = |a1a2 + b1b2 + c1c2| / (sqrt(a1^2 + b1^2 + c1^2) sqrt(a2^2 + b2^2 + c2^2)).
3. Perpendicular: a1a2 + b1b2 + c1c2 = 0; parallel: ratios proportional.

**Worked example.** DRs (1, 2, 2) and (2, 1, -2): dot = 2 + 2 - 4 = 0, so perpendicular. With (1, 1, 0) and (1, 0, 0): cos theta = 1/sqrt(2), theta = 45 degrees.

**Common errors.** Taking the angle obtuse when the acute angle is required.

---

## Unit 5 — V. Linear Programming

**Chapter 12 — Linear Programming**

### 5.1 Introduction and related terminology — constraints, objective function, optimisation

**Definition.** **Linear programming** optimises (maximises or minimises) a linear **objective function** Z = ax + by subject to linear **constraints** (inequalities) and non-negativity x, y >= 0.

**Key facts**
1. **Decision variables** x, y. **Optimisation:** finding maximum or minimum.
2. Constraints come from limited resources.

**Worked example.** Maximise Z = 3x + 2y subject to x + y <= 4, x >= 0, y >= 0. Here Z = 3x + 2y is the objective function and the three inequalities are constraints.

**Common errors.** Forgetting non-negativity restrictions.

### 5.2 Graphical method of solution for problems in two variables

**Definition.** Draw each constraint as a half-plane; the intersection is the **feasible region**; examine the corner points.

**Key facts**
1. **Corner point theorem:** if the feasible region is bounded, the optimum value of Z occurs at a corner point. If unbounded, the maximum/minimum exists only if justified (check the half-plane ax + by > M or < m has no common points with the region).
2. If two corner points give the same optimal value, every point on the segment between them is optimal.

**Worked example.** Maximise Z = 3x + 2y with x + y <= 4, x >= 0, y >= 0. Corner points: (0, 0): 0; (4, 0): 12; (0, 4): 8. Maximum Z = 12 at (4, 0).

**Common errors.** Shading the wrong side; omitting a corner point.

> **🧠 Mnemonic — graphical LPP steps**
> **"Form, Plot, Region, Corners, Compare"**
> Form the problem (objective, constraints)
> Plot the lines
> Shade the feasible Region
> List the Corner points
> Compare the values of Z
> *Why it sticks:* five actions in order.

### 5.3 Feasible and infeasible regions (bounded and unbounded)

**Definition.** The **feasible region** is the common region satisfying all constraints. If it can be enclosed in a circle it is **bounded**; otherwise **unbounded**. If the constraints have no common region it is **infeasible**.

**Key facts**
1. Feasible region is convex.
2. Unbounded region: Z may have no maximum.

**Worked example.** x + y <= 4, x, y >= 0 forms a triangle (bounded). x + y >= 4, x, y >= 0 extends infinitely (unbounded). x + y <= 2 and x + y >= 5 share no points (infeasible).

**Common errors.** Calling an unbounded region infeasible.

### 5.4 Feasible and infeasible solutions

**Definition.** A **feasible solution** is a point in the feasible region; any point outside is **infeasible**.

**Key facts**
1. Test by substituting into all constraints.

**Worked example.** For x + y <= 4: (1, 2) satisfies (3 <= 4) so feasible; (3, 3) gives 6 > 4 so infeasible.

**Common errors.** Checking only one constraint.

### 5.5 Optimal feasible solutions (up to three non-trivial constraints)

**Definition.** An **optimal feasible solution** is a feasible point giving the best value of Z.

**Key facts**
1. Evaluate Z at every corner point; compare.
2. Corner points are intersections of boundary lines inside the region.

**Worked example.** Minimise Z = 2x + 3y subject to x + y >= 4, x <= 5, y <= 5, x, y >= 0. Corner points: (4, 0): 8; (5, 0): 10; (5, 5): 25; (0, 5): 15; (0, 4): 12. Minimum Z = 8 at (4, 0). With three constraints: x + y <= 6, x <= 4, y <= 4: corners (0,0), (4,0), (4,2), (2,4), (0,4); Z = x + 2y gives 0, 4, 8, 10, 8: maximum 10 at (2, 4).

**Common errors.** Missing an intersection point; taking the first corner as the optimum.

---

## Unit 6 — VI. Probability

**Chapter 13 — Probability**

### 6.1 Conditional probability

**Definition.** P(E|F) = P(E ∩ F)/P(F), P(F) != 0, the probability of E given that F has occurred.

**Key facts**
1. 0 <= P(E|F) <= 1; P(E'|F) = 1 - P(E|F).
2. P((E ∪ G)|F) = P(E|F) + P(G|F) - P((E ∩ G)|F).

**Worked example.** A die is thrown; E = {2, 4, 6}, F = {4, 5, 6}. P(E ∩ F) = 2/6, P(F) = 3/6, so P(E|F) = 2/3.

**Common errors.** Reversing P(E|F) with P(F|E).

### 6.2 Multiplication theorem

**Definition.** P(E ∩ F) = P(E) P(F|E) = P(F) P(E|F).

**Key facts**
1. Extends: P(E ∩ F ∩ G) = P(E) P(F|E) P(G|E ∩ F).
2. Used for draws without replacement.

**Worked example.** Two cards drawn without replacement from 52. P(both aces) = (4/52)(3/51) = 12/2652 = 1/221.

**Common errors.** Using 4/52 for the second draw.

### 6.3 Independent events

**Definition.** E and F are **independent** if P(E ∩ F) = P(E) P(F).

**Key facts**
1. Independence equivalent to P(E|F) = P(E).
2. If E, F are independent, so are E and F', E' and F, E' and F'.
3. Independent is not the same as mutually exclusive (mutually exclusive non-empty events are dependent).
4. Three events pairwise independent plus P(E∩F∩G) = P(E)P(F)P(G) for mutual independence.

**Worked example.** P(A) = 1/2, P(B) = 1/3, A and B independent: P(A ∩ B) = 1/6; P(A ∪ B) = 1/2 + 1/3 - 1/6 = 2/3; P(neither) = (1/2)(2/3) = 1/3.

**Common errors.** Equating independence with mutual exclusivity.

### 6.4 Total probability

**Definition.** If E1, ..., En form a partition of the sample space with P(Ei) > 0, then P(A) = sum of P(Ei) P(A|Ei).

**Key facts**
1. Partition: mutually exclusive and exhaustive.
2. Tree diagram helps.

**Worked example.** Bag I has 3 red, 4 black; Bag II has 5 red, 6 black. A bag is chosen at random and a ball drawn. P(red) = (1/2)(3/7) + (1/2)(5/11) = 3/14 + 5/22 = (33 + 35)/154 = 68/154 = 34/77.

**Common errors.** Forgetting the bag-selection probabilities.

### 6.5 Bayes' theorem

**Definition.** P(Ei|A) = P(Ei) P(A|Ei) / sum over j of P(Ej) P(A|Ej).

**Key facts**
1. **Prior** P(Ei), **likelihood** P(A|Ei), **posterior** P(Ei|A).
2. Reverses conditioning; the denominator is the total probability of A.

**Worked example.** Continuing 6.4: given the ball is red, probability it came from Bag I = (3/14)/(34/77) = (3/14)(77/34) = 231/476 = 33/68 (about 0.485).

**Common errors.** Dropping the denominator.

> **🧠 Mnemonic — Bayes' ingredients**
> **"PLP: Prior x Likelihood / Probability of evidence"**
> P — Prior
> L — Likelihood
> P — total Probability of the evidence
> *Why it sticks:* posterior = (prior x likelihood) / evidence.

### 6.6 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function on the sample space; its **probability distribution** lists values xi with probabilities pi.

**Key facts**
1. pi >= 0 and sum pi = 1.
2. Discrete random variable has countable values.

**Worked example.** Two coins tossed; X = number of heads. P(X = 0) = 1/4, P(X = 1) = 1/2, P(X = 2) = 1/4. Sum = 1.

**Common errors.** Probabilities not summing to 1.

### 6.7 Mean of a random variable

**Definition.** The **mean (expectation)** E(X) = sum xi pi.

**Key facts**
1. Variance Var(X) = E(X^2) - [E(X)]^2; standard deviation = sqrt(Var).
2. E(X^2) = sum xi^2 pi.

**Worked example.** Distribution in 6.6: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1. E(X^2) = 0 + 1/2 + 4/4 = 3/2. Var = 3/2 - 1 = 1/2.

**Common errors.** Using Var = E(X^2) without subtracting the square of the mean.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | equivalence relation | "RST" | R — Reflexive; S — Symmetric; T — Transitive |
| 2 | function types | "One-one = Injective (In-jective: no two In to one); Onto = Surjective (Sur = Super covers all)" | Injective — distinct inputs have distinct outputs; Surjective — every codomain element is hit; Bijective — both |
| 3 | principal value ranges | "Sin and Tan and Cosec centre on zero; Cos, Cot, Sec start at zero" | sin^(-1), tan^(-1), cosec^(-1): range around 0, from -pi/2 to pi/2; cos^(-1), cot^(-1), sec^(-1): range from 0 to pi |
| 4 | order of a matrix | "RC Cola: Rows then Columns" | m x n means m Rows, n Columns |
| 5 | matrix multiplication rule | "Row meets Column, Inner numbers match, Outer numbers give the order" | (m x n)(n x p): inner n = n must match; result is m x p; Entry (i, j) = row i of A dotted with column j of B |
| 6 | sign pattern of cofactor expansion | "+ - + / - + - / + - +" | Sign of element in row i, column j is (-1)^(i + j) |
| 7 | product and quotient rules | "Lo d-Hi plus Hi d-Lo; quotient: Lo d-Hi minus Hi d-Lo over Lo-Lo" | (uv)' = u'v + uv'; (u/v)' = (v u' - u v')/v^2, with u = Hi (numerator), v = Lo (denominator) |
| 8 | derivatives of "co" functions | "Co-functions take a minus" | cos, cot, cosec, cos^(-1), cot^(-1), cosec^(-1): all derivatives carry a negative sign |
| 9 | second derivative test | "Positive is a smile (min), negative is a frown (max)" | f'' > 0: concave up, minimum; f'' < 0: concave down, maximum |
| 10 | which integrals pick up a minus sign | "Co-integrals: cos gives sin, but sin gives MINUS cos" | int sin x = -cos x; int cosec^2 x = -cot x; int cosec x cot x = -cosec x; int cos x = +sin x; int sec^2 x = +tan x; int sec x tan x = +sec x |
| 11 | ILATE (choice of u in integration by parts) | "ILATE" | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 12 | order vs degree | "Order = Obtain the highest derivative; Degree = Dominant power" | Order — highest derivative's order; Degree — power of that highest derivative |
| 13 | steps for a linear DE | "S-I-M-S: Standard, Integrating factor, Multiply, Solve" | S — put in standard form; I — compute IF = e^(int P dx); M — multiply both sides; S — integrate to solve |
| 14 | types of vectors | "Zero Unit Co-initial Collinear Equal Negative" | Z, U, C, C, E, N: "Zebras Under Cover, Cats Eat Nuts"; Zero, Unit, Co-initial, Collinear, Equal, Negative |
| 15 | section formula (internal) | "Cross-multiply: m goes with Q, n goes with P" | R = (m Q + n P)/(m + n) |
| 16 | i, j, k cross products | "i j k i j k: forward is positive" | i x j = k, j x k = i, k x i = j; Backward (j x i etc.) gives a negative |
| 17 | graphical LPP steps | "Form, Plot, Region, Corners, Compare" | Form the problem (objective, constraints); Plot the lines; Shade the feasible Region; List the Corner points; Compare the values of Z |
| 18 | Bayes' ingredients | "PLP: Prior x Likelihood / Probability of evidence" | P — Prior; L — Likelihood; P — total Probability of the evidence |

---

## Sources
- NCERT Mathematics, Class XII, Parts I and II (Chapters 1-13).
- UBSE syllabus *128-Mathematics xi-xii 2025-26*, as tabulated in `../UK_Class-12_Science-PCM.md` §3.3.
