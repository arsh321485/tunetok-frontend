---
notes_for: school|AP|Class-12|Science-PCM
board: BSEAP / BIEAP (Board of Intermediate Education, Andhra Pradesh)
level: Class 12 / Intermediate Second Year (Senior Secondary / Board)
subject: Mathematics II-A
textbook: Mathematics II-A, Intermediate Second Year (Telugu Akademi, current BIEAP edition)
session: 2026-27
mnemonic_count: 44
last_written: 2026-10-15
---

# Andhra Pradesh (BIEAP) Class 12 — Mathematics II-A: Complete Study Notes

*Based on the syllabus in `../AP_Class-12_Science-PCM.md` (section 3.1) · Textbook: Mathematics II-A, Telugu Akademi*

## How to use these notes

Ten chapters follow the syllabus order. Every listed sub-topic has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and a 🧠 Mnemonic. Formulas are in plain text (sqrt, ^ for powers, C(n,r) for combinations). All mnemonics are collected in the Master List at the end.

Exam pattern: 75 marks, 3 hours. Section A: 10 x 2 marks; Section B: 5 x 4 marks; Section C: 5 x 7 marks.

> ⚠️ Unverified — BIEAP does not publish a chapter-wise marks blueprint, so no weightage is claimed here. Follow the notation and proofs printed in your Telugu Akademi textbook.

---

## Chapter 1 — Complex Numbers

### 1.1 Complex number as an ordered pair of reals

**Definition.** A **complex number** is an ordered pair (a, b) of real numbers, written z = a + ib, where i = sqrt(-1) and i^2 = -1. The set of complex numbers is C.

**Key facts**
1. (a, b) = (c, d) if and only if a = c and b = d.
2. Real numbers are pairs (a, 0); the pure imaginary number i is the pair (0, 1).
3. Powers of i repeat in a cycle of four: i^1 = i, i^2 = -1, i^3 = -i, i^4 = 1.

**Rules**
- Addition: (a, b) + (c, d) = (a + c, b + d)
- Multiplication: (a, b)(c, d) = (ac - bd, ad + bc)
- i^n depends on n mod 4.

**Worked example.** Find i^57 + i^70 + i^87 + i^101. Remainders mod 4: 57 -> 1, 70 -> 2, 87 -> 3, 101 -> 1. So the sum = i + (-1) + (-i) + i = -1 + i.

**Common errors**
- Writing i^2 = 1 (it is -1).
- Using sqrt(a)sqrt(b) = sqrt(ab) when both a, b are negative: sqrt(-2)sqrt(-3) = -sqrt(6), not +sqrt(6).

> **🧠 Mnemonic — Cycle of powers of i**
> **I-N-D-I**  (i, Negative one, Down to -i, then 1 = Initial)
> i — i^1 = i
> N — i^2 = Negative one
> D — i^3 = minus i (Down)
> I — i^4 = 1 (Initial, back to start)
> *Why it sticks:* the four steps loop like a clock, so only n mod 4 matters.

### 1.2 Fundamental operations

**Definition.** The **fundamental operations** on z1 = a + ib and z2 = c + id are addition, subtraction, multiplication and division, defined so that i^2 = -1 and the usual algebraic laws hold.

**Key facts**
1. z1 + z2 = (a + c) + i(b + d); z1 - z2 = (a - c) + i(b - d).
2. z1 z2 = (ac - bd) + i(ad + bc).
3. The **conjugate** of z = a + ib is z-bar = a - ib; z + z-bar = 2a, z z-bar = a^2 + b^2.
4. Multiplicative inverse of z (z not 0): 1/z = z-bar / (a^2 + b^2).

**Rules**
- Division: z1 / z2 = z1 z2-bar / (c^2 + d^2) — multiply numerator and denominator by the conjugate of the denominator.
- conj(z1 + z2) = conj(z1) + conj(z2); conj(z1 z2) = conj(z1) conj(z2).

**Worked example.** Express (2 + 3i)/(4 - i) in the form a + ib. Multiply by (4 + i)/(4 + i): numerator (2 + 3i)(4 + i) = 8 + 2i + 12i + 3i^2 = 5 + 14i; denominator 16 + 1 = 17. Result = 5/17 + (14/17)i.

**Common errors**
- Forgetting to multiply the numerator by the conjugate too.
- Denominator computed as c^2 - d^2 instead of c^2 + d^2.

> **🧠 Mnemonic — Rationalising a complex denominator**
> **C-U-D**
> C — take the Conjugate of the denominator
> U — multiply Up and down (numerator and denominator)
> D — Denominator becomes real: c^2 + d^2
> *Why it sticks:* "CUD" the denominator until it is cleanly real.

### 1.3 Representation in the form a + ib

**Definition.** Every complex number can be written uniquely as **z = a + ib**, with **Re(z) = a** the real part and **Im(z) = b** the imaginary part (b itself is real).

**Key facts**
1. z is real iff Im(z) = 0; purely imaginary iff Re(z) = 0 and Im(z) not 0.
2. Two complex numbers are equal iff their real parts and imaginary parts are equal separately.
3. z is real iff z = z-bar; z is purely imaginary iff z = -z-bar (z not 0).
4. Square root of a + ib: sqrt(a + ib) = ± [ sqrt((|z| + a)/2) + i sign(b) sqrt((|z| - a)/2) ], where |z| = sqrt(a^2 + b^2).

**Rules.** To find the square root of a + ib set (x + iy)^2 = a + ib, so x^2 - y^2 = a and 2xy = b; use x^2 + y^2 = |z|.

**Worked example.** Find sqrt(3 + 4i). |z| = 5. x^2 = (5 + 3)/2 = 4, y^2 = (5 - 3)/2 = 1. Since b = 4 > 0, x and y have the same sign: sqrt(3 + 4i) = ±(2 + i).

**Common errors**
- Treating "ib" as the imaginary part (it is b).
- Dropping the ± in the square root, or giving x and y wrong relative signs.

> **🧠 Mnemonic — Square root of a + ib**
> **S-X-Y**
> S — Set (x + iy)^2 = a + ib
> X — compare to get x^2 - y^2 = a
> Y — compare to get 2xy = b (sign of b fixes signs of x, y)
> *Why it sticks:* three moves, always in this order.

### 1.4 Modulus and amplitude

**Definition.** The **modulus** of z = a + ib is |z| = sqrt(a^2 + b^2). The **amplitude (argument)** of z, arg z = theta, is the angle the line from the origin to (a, b) makes with the positive real axis, with tan(theta) = b/a. The **principal value** lies in (-pi, pi].

**Key facts**
1. |z| >= 0, and |z| = 0 iff z = 0; |z|^2 = z z-bar.
2. |z1 z2| = |z1||z2|; |z1/z2| = |z1|/|z2|; |z1 + z2| <= |z1| + |z2| (triangle inequality).
3. arg(z1 z2) = arg z1 + arg z2 (mod 2 pi); arg(z1/z2) = arg z1 - arg z2.
4. Quadrant rule: take alpha = tan^-1 |b/a|; theta = alpha (Q1), pi - alpha (Q2), -(pi - alpha) (Q3), -alpha (Q4).

**Worked example.** Find modulus and principal amplitude of -1 - i. |z| = sqrt(1 + 1) = sqrt 2. alpha = tan^-1(1) = pi/4; point is in Q3, so theta = -(pi - pi/4) = -3 pi/4.

**Common errors**
- Using theta = tan^-1(b/a) blindly without checking the quadrant.
- Giving the amplitude as 5 pi/4 when the principal value (-pi, pi] is required.

> **🧠 Mnemonic — Quadrant and amplitude**
> **A-S-T-C (All Students Take Calculus)**
> A — Q1: all positive, theta = alpha
> S — Q2: theta = pi - alpha
> T — Q3: theta = -(pi - alpha)
> C — Q4: theta = -alpha
> *Why it sticks:* go anticlockwise A-S-T-C and match each quadrant to its formula.

### 1.5 Geometrical and polar representation in the Argand plane

**Definition.** In the **Argand plane**, z = a + ib is represented by the point P(a, b); the x-axis is the real axis and the y-axis the imaginary axis. The **polar form** is z = r (cos theta + i sin theta) = r cis theta, with r = |z| and theta = arg z.

**Key facts**
1. a = r cos theta, b = r sin theta.
2. Geometrically, z1 + z2 is the vector sum (parallelogram law); |z1 - z2| is the distance between the points.
3. Multiplying by r2 cis(theta2) scales by r2 and rotates by theta2.
4. Euler form: z = r e^(i theta).

**Rules**
- z1 z2 = r1 r2 cis(theta1 + theta2); z1/z2 = (r1/r2) cis(theta1 - theta2).

**Worked example.** Write 1 + i sqrt3 in polar form. r = sqrt(1 + 3) = 2; tan(theta) = sqrt3, Q1, so theta = pi/3. z = 2(cos pi/3 + i sin pi/3).

**Common errors**
- Mixing degrees and radians in one expression.
- Writing the polar form as r(cos theta - i sin theta) for a number whose argument is positive.

> **🧠 Mnemonic — Polar conversion**
> **R-C-S**
> R — find r = sqrt(a^2 + b^2)
> C — a = r Cos theta
> S — b = r Sin theta
> *Why it sticks:* "RCS" - radius first, then cosine for the x part and sine for the y part.

### 1.6 Argand diagram

**Definition.** An **Argand diagram** is the plot of complex numbers as points (or vectors from the origin) in the plane, used to read modulus, argument and geometric relations.

**Key facts**
1. z-bar is the reflection of z in the real axis; -z is the reflection in the origin.
2. |z - z0| = r is a circle with centre z0 and radius r.
3. |z - z1| = |z - z2| is the perpendicular bisector of the segment joining z1 and z2.
4. arg(z - z0) = alpha is a ray from z0.
5. Multiplying by i rotates z by 90 degrees anticlockwise about the origin.

**Rules.** Distance between z1 and z2: |z1 - z2|. Area of triangle with vertices z1, z2, z3 follows from their coordinates.

**Worked example.** Describe |z - 2 + i| = 3. Write as |z - (2 - i)| = 3: a circle with centre (2, -1) and radius 3.

**Common errors**
- Reading |z - 2 + i| as centre (-2, 1); the centre is the number being subtracted, here 2 - i.
- Forgetting that |z - z1| = |z - z2| is a line, not a circle.

> **🧠 Mnemonic — Loci in the Argand plane**
> **C-P-R**
> C — |z - z0| = r is a Circle
> P — |z - z1| = |z - z2| is a Perpendicular bisector
> R — arg(z - z0) = alpha is a Ray
> *Why it sticks:* one locus type per letter.

---

## Chapter 2 — De Moivre's Theorem

### 2.1 De Moivre's theorem for integral and rational indices

**Definition.** **De Moivre's theorem:** for any integer n, (cos theta + i sin theta)^n = cos(n theta) + i sin(n theta). For a rational index p/q (q a positive integer), cos(p theta/q) + i sin(p theta/q) is **one of the q values** of (cos theta + i sin theta)^(p/q).

**Key facts**
1. Proof for positive n is by induction; for negative n use the reciprocal.
2. In Euler form: (e^(i theta))^n = e^(i n theta).
3. Used to expand cos(n theta), sin(n theta) in powers of cos and sin, and to find powers/roots of complex numbers.

**Rules**
- (r cis theta)^n = r^n cis(n theta).
- Values of z^(1/q): r^(1/q) cis((theta + 2 k pi)/q), k = 0, 1, ..., q - 1.

**Worked example.** Compute (1 + i)^8. 1 + i = sqrt2 cis(pi/4). Then (1 + i)^8 = (sqrt2)^8 cis(2 pi) = 16(1 + 0i) = 16.

**Common errors**
- Applying the theorem to r(cos theta + i sin theta) without raising r to n.
- For rational index, giving only one value instead of q values.

> **🧠 Mnemonic — De Moivre**
> **N-T-I-M-E**
> N — the exponent n comes down
> T — theta gets multiplied: n theta
> I — i stays attached to sin
> M — Modulus becomes r^n
> E — Each (rational) index gives q values
> *Why it sticks:* power on the outside multiplies the angle on the inside.

### 2.2 nth roots of unity

**Definition.** The **nth roots of unity** are the n complex solutions of z^n = 1. They are z_k = cos(2 k pi/n) + i sin(2 k pi/n) = w^k, k = 0, 1, ..., n - 1, where w = cis(2 pi/n).

**Key facts**
1. The roots are 1, w, w^2, ..., w^(n-1) and form a geometric progression.
2. Sum of all nth roots of unity = 0; product = (-1)^(n-1).
3. For cube roots: 1, w, w^2 with w = (-1 + i sqrt3)/2, w^3 = 1 and 1 + w + w^2 = 0.
4. Complex roots occur in conjugate pairs: w^(n-k) = conj(w^k).

**Rules**
- 1 + w + w^2 + ... + w^(n-1) = 0.
- For cube roots of unity: w^2 = conj(w) = 1/w.

**Worked example.** Simplify (1 + w)^3 where w is a cube root of unity. 1 + w = -w^2, so (1 + w)^3 = -w^6 = -(w^3)^2 = -1.

**Common errors**
- Writing 1 + w + w^2 = 1 or 3 (it is 0).
- Reducing w^k without taking exponent mod 3.

> **🧠 Mnemonic — Cube roots of unity**
> **O-W-W-Z**
> O — One is a root
> W — w and w^2 are the other two
> W — w^3 = 1 (Wrap-around)
> Z — 1 + w + w^2 = Zero
> *Why it sticks:* three roots, cube equals one, sum is zero.

### 2.3 Geometrical interpretation

**Definition.** Geometrically, the **nth roots of unity** are the n vertices of a **regular n-gon inscribed in the unit circle |z| = 1**, with one vertex at 1, successive vertices separated by an angle 2 pi/n.

**Key facts**
1. Cube roots of unity form an equilateral triangle; fourth roots (1, i, -1, -i) form a square.
2. Multiplying a root by w rotates it through 2 pi/n.
3. Roots of z^n = a (|a| = r) lie on the circle of radius r^(1/n), equally spaced by 2 pi/n.
4. Multiplying z by cis(alpha) rotates it by alpha about the origin.

**Rules.** If z0 is one nth root of a, the others are z0 w, z0 w^2, ..., z0 w^(n-1).

**Worked example.** Find all fourth roots of -16. -16 = 16 cis(pi). Roots: 2 cis((pi + 2 k pi)/4), k = 0..3: 2cis(45 deg), 2cis(135 deg), 2cis(225 deg), 2cis(315 deg), i.e. ±sqrt2 ± i sqrt2. They are the vertices of a square on the circle of radius 2.

**Common errors**
- Using angle theta/n only and forgetting +2 k pi.
- Plotting roots on the unit circle when |a| is not 1.

> **🧠 Mnemonic — Roots as polygon**
> **N-GON**
> N — n roots
> G — Geometric spacing: 2 pi/n apart
> O — all on one circle (radius r^(1/n))
> N — n-gon (regular polygon) is formed
> *Why it sticks:* n roots make an n-sided regular shape.

---

## Chapter 3 — Quadratic Expressions

### 3.1 Quadratic expressions and equations in one variable

**Definition.** A **quadratic expression** in x is ax^2 + bx + c with a, b, c real and a not 0. Setting it to zero gives a **quadratic equation** ax^2 + bx + c = 0.

**Key facts**
1. Roots: x = [-b ± sqrt(b^2 - 4ac)] / (2a).
2. **Discriminant** D = b^2 - 4ac: D > 0 two distinct real roots; D = 0 equal real roots; D < 0 two conjugate complex roots.
3. Sum of roots = -b/a; product = c/a.
4. If a, b, c are rational and D is a perfect square, roots are rational; if D > 0 is not a perfect square, irrational roots occur in conjugate pairs (p ± sqrt q).

**Rules**
- Equation with roots alpha, beta: x^2 - (alpha + beta)x + alpha beta = 0.
- Both roots equal iff b^2 = 4ac.

**Worked example.** For which k does x^2 + kx + 9 = 0 have equal roots? D = k^2 - 36 = 0, so k = ±6.

**Common errors**
- Forgetting that a must not be zero.
- Taking sum of roots as b/a (it is -b/a).

> **🧠 Mnemonic — Nature of roots**
> **P-Z-N**
> P — D Positive: two distinct real roots
> Z — D Zero: equal (repeated) roots
> N — D Negative: complex conjugate roots
> *Why it sticks:* Positive, Zero, Negative gives Real-different, Real-same, Not real.

### 3.2 Sign of a quadratic expression, change in sign, maximum and minimum

**Definition.** The **sign** of f(x) = ax^2 + bx + c is its positivity or negativity as x varies over R. **Maximum/minimum** values occur at the vertex x = -b/(2a).

**Key facts**
1. If D < 0: f(x) has the same sign as a for every real x.
2. If D = 0: f(x) has the sign of a except at x = -b/(2a), where f = 0.
3. If D > 0 with roots alpha < beta: f(x) has the sign of a outside [alpha, beta] and opposite sign of a between the roots.
4. If a > 0, f has minimum value (4ac - b^2)/(4a) at x = -b/(2a); if a < 0, it has a maximum of the same value.
5. The expression changes sign only when x passes through a root of odd multiplicity.

**Rules**
- Min/max value = c - b^2/(4a) = -D/(4a).

**Worked example.** Find the minimum of x^2 - 6x + 11. a = 1 > 0, vertex x = 3, value 9 - 18 + 11 = 2. Minimum = 2.

**Common errors**
- Writing the maximum for a > 0 (the parabola opens up; it has a minimum).
- Using x = b/(2a) for the vertex.

> **🧠 Mnemonic — Sign of quadratic**
> **S-O-B (Same Outside, Between opposite)**
> S — Same sign as a
> O — Outside the roots
> B — Between the roots the sign is opposite
> *Why it sticks:* "SOB" - the sign is the Same Outside and flips Between.

### 3.3 Quadratic inequations

**Definition.** A **quadratic inequation** is an inequality such as ax^2 + bx + c > 0 (or <, >=, <=). Its **solution set** is the set of real x satisfying it.

**Key facts**
1. Factorise or find roots alpha < beta, then use the sign rule from 3.2.
2. For a > 0: f > 0 gives x < alpha or x > beta; f < 0 gives alpha < x < beta.
3. For a rational inequality, such as (x - 1)/(x + 2) > 0, use the sign-chart (wavy curve) method; the denominator's zero is always excluded.
4. For non-strict inequalities include the roots (except where the denominator is zero).

**Rules.** Never multiply an inequality by an expression of unknown sign. Multiplying by a negative number reverses the inequality.

**Worked example.** Solve x^2 - 5x + 6 < 0. Factorise (x - 2)(x - 3) < 0. Roots 2 and 3, a > 0, so negative between them: 2 < x < 3.

**Common errors**
- Giving x < 2 or x > 3 (that solves > 0, not < 0).
- Cancelling a common factor (x - a) from both sides, losing the root x = a.

> **🧠 Mnemonic — Solving inequations**
> **R-S-S**
> R — find the Roots
> S — Sketch the sign chart
> S — Select the intervals that match the inequality
> *Why it sticks:* roots mark the boundaries, the chart picks the regions.

---

## Chapter 4 — Theory of Equations

### 4.1 Relation between roots and coefficients

**Definition.** For a polynomial equation a0 x^n + a1 x^(n-1) + ... + an = 0 with roots x1, ..., xn, the **relations between roots and coefficients** (Vieta's relations) express the symmetric sums of the roots through the coefficients.

**Key facts**
1. Sum of roots S1 = -a1/a0; sum of products two at a time S2 = a2/a0; S3 = -a3/a0; and so on with alternating signs.
2. Product of all roots = (-1)^n an/a0.
3. Cubic x^3 + px^2 + qx + r = 0 gives S1 = -p, S2 = q, S3 = -r.
4. Quartic: S1 = -a1/a0, S2 = a2/a0, S3 = -a3/a0, S4 = a4/a0.

**Rules.** A degree-n equation has exactly n roots in C (counted with multiplicity).

**Worked example.** If a, b, c are roots of x^3 - 6x^2 + 11x - 6 = 0, find a^2 + b^2 + c^2. S1 = 6, S2 = 11, so a^2 + b^2 + c^2 = S1^2 - 2 S2 = 36 - 22 = 14.

**Common errors**
- Dropping the alternating sign: S3 = -a3/a0 (negative), S2 = +a2/a0.
- Using the relations without first making the equation's terms ordered by powers (missing terms have coefficient 0).

> **🧠 Mnemonic — Signs of Vieta**
> **M-P-M-P**
> M — S1 = Minus a1/a0
> P — S2 = Plus a2/a0
> M — S3 = Minus a3/a0
> P — S4 = Plus a4/a0
> *Why it sticks:* the sign alternates starting from minus.

### 4.2 Solving when roots are connected by a relation

**Definition.** Some equations give a **relation among roots** (e.g. they are in A.P., G.P., or one is the sum of two others). We use this relation together with Vieta's formulas to solve.

**Key facts**
1. Roots in A.P.: take a - d, a, a + d (cubic); then S1 gives a directly.
2. Roots in G.P.: take a/r, a, ar; the product equals a^3.
3. Roots in H.P.: the reciprocals are in A.P.
4. Roots like "two roots equal" or "one root = sum of the others" give an extra equation to solve.

**Rules.** Choose the symmetric parametrisation that makes one of S1 or S3 simple.

**Worked example.** Solve x^3 - 12x^2 + 39x - 28 = 0 given roots in A.P. Let roots be a - d, a, a + d: S1 = 3a = 12, so a = 4. Product = a(a^2 - d^2) = 28, so 4(16 - d^2) = 28, d^2 = 9, d = ±3. Roots: 1, 4, 7.

**Common errors**
- Choosing a, a + d, a + 2d for a cubic, making equations clumsy.
- Not verifying the remaining Vieta relation (S2) as a check.

> **🧠 Mnemonic — Parametrising roots**
> **A-G-H**
> A — A.P.: a - d, a, a + d
> G — G.P.: a/r, a, ar
> H — H.P.: reciprocals in A.P.
> *Why it sticks:* alphabetical order A, G, H matches the A.M.-G.M.-H.M. family.

### 4.3 Equations with real coefficients and conjugate complex roots

**Definition.** If a polynomial equation has **real coefficients**, its non-real roots occur in **conjugate pairs**: if p + iq is a root, so is p - iq. Irrational roots of the form a + sqrt b occur with a - sqrt b when coefficients are rational.

**Key facts**
1. A real-coefficient polynomial of odd degree has at least one real root.
2. The quadratic factor for roots p ± iq is x^2 - 2px + (p^2 + q^2).
3. For rational coefficients, a + sqrt b (b not a perfect square) and a - sqrt b both are roots.
4. If a quartic has rational coefficients and root sqrt a + sqrt b, then ± sqrt a ± sqrt b are all roots.

**Rules.** Given one complex root, write down its conjugate and divide out the quadratic.

**Worked example.** Form the real equation of least degree with root 2 + 3i and 1. Roots: 2 ± 3i and 1. Quadratic factor: x^2 - 4x + 13. Equation: (x - 1)(x^2 - 4x + 13) = x^3 - 5x^2 + 17x - 13 = 0.

**Common errors**
- Forgetting the conjugate, giving an equation with non-real coefficients.
- Applying the conjugate-pair rule to equations having non-real coefficients.

> **🧠 Mnemonic — Conjugate pairs**
> **R-C-P**
> R — Real coefficients
> C — Complex roots come
> P — in conjugate Pairs
> *Why it sticks:* real equations never have a lonely complex root.

### 4.4 Transformation of equations

**Definition.** A **transformation of an equation** produces a new equation whose roots are a given function of the roots of the original, without solving the original.

**Key facts**
1. Roots increased by h (new root y = x + h): replace x by y - h.
2. Roots multiplied by k (y = kx): replace x by y/k.
3. Reciprocal roots (y = 1/x): replace x by 1/y and clear fractions (reverse coefficient order).
4. Roots with opposite sign (y = -x): replace x by -y.
5. **Removing a term:** for a cubic x^3 + a1 x^2 + ..., put x = y - a1/3 to remove the x^2 term.

**Rules.** Horner's synthetic division repeated gives the transformed coefficients for y = x - h.

**Worked example.** Find the equation whose roots are twice those of x^3 - 3x^2 + 4x - 5 = 0. Put x = y/2: y^3/8 - 3y^2/4 + 2y - 5 = 0. Multiply by 8: y^3 - 6y^2 + 16y - 40 = 0.

**Common errors**
- Substituting y = x - h when the roots are to be increased (it should be x = y - h).
- Not clearing fractions for the final integer-coefficient form.

> **🧠 Mnemonic — Direction of substitution**
> **S-W-A-P**
> S — roots Shift by h: put x = y - h
> W — roots Widen by k: put x = y/k
> A — roots Add negative sign: x = -y
> P — roots Power -1 (reciprocal): x = 1/y
> *Why it sticks:* always put the OLD variable in terms of the NEW one.

### 4.5 Reciprocal equations

**Definition.** A **reciprocal equation** is one that remains unchanged when x is replaced by 1/x (after clearing fractions, possibly with a sign change). If a is a root, 1/a is also a root.

**Key facts**
1. **Class I:** even degree, coefficients palindromic (a_k = a_(n-k)).
2. **Class II:** odd degree with a_k = a_(n-k) (then x = -1 is a root), or any degree with a_k = -a_(n-k) (then x = 1 is a root, and for odd degree also).
3. An even-degree anti-palindromic equation has both +1 and -1 as roots.
4. Divide out the factor (x ± 1) to reduce to an even-degree palindromic equation.

**Rules.** For a standard (even) reciprocal equation of degree 4, divide by x^2 and put z = x + 1/x; then x^2 + 1/x^2 = z^2 - 2.

**Worked example.** Solve 2x^4 - 9x^3 + 14x^2 - 9x + 2 = 0. Divide by x^2: 2(x^2 + 1/x^2) - 9(x + 1/x) + 14 = 0. Put z: 2(z^2 - 2) - 9z + 14 = 0, so 2z^2 - 9z + 10 = 0, z = 2 or 5/2. x + 1/x = 2 gives x = 1 (twice); x + 1/x = 5/2 gives x = 2, 1/2.

**Common errors**
- Treating an odd-degree palindromic equation as standard without first dividing by (x + 1).
- Forgetting x^2 + 1/x^2 = z^2 - 2 (not z^2).

> **🧠 Mnemonic — Reciprocal equation types**
> **P-A-L-I-N**
> P — Palindromic even degree: standard form
> A — Anti-palindromic: x = 1 is a root
> L — odd-degree palindromic: x = -1 is a root
> I — Inverse of each root is also a root
> N — put z = x + 1/x and reduce degree
> *Why it sticks:* the coefficients read the same both ways, like a palindrome.

---

## Chapter 5 — Permutations and Combinations

### 5.1 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one task can be done in m ways and, following it, another in n ways, the two together can be done in m x n ways. **Addition principle:** if two tasks are mutually exclusive, with m and n ways, then either one can occur in m + n ways.

**Key facts**
1. Extends to any number of stages.
2. Multiplication corresponds to "and" (sequence); addition corresponds to "or" (alternatives).
3. **Factorial:** n! = n(n - 1)...2.1, with 0! = 1.
4. Number of subsets of an n-element set = 2^n.

**Rules.** Total ways = product of choices at each stage; if cases are disjoint, add the case totals.

**Worked example.** How many 3-digit numbers can be formed from 1-5 with no repetition? Hundreds: 5 ways, tens: 4, units: 3, total = 5 x 4 x 3 = 60.

**Common errors**
- Adding where stages are sequential.
- Counting overlapping cases twice in the addition principle.

> **🧠 Mnemonic — Which principle?**
> **A-O / M-A**
> A-O — Addition goes with Or (alternatives)
> M-A — Multiplication goes with And (stages)
> *Why it sticks:* "AO" and "MA" pair the operation and conjunction.

### 5.2 Linear and circular permutations

**Definition.** A **permutation** is an ordered arrangement of objects. A **linear permutation** arranges objects in a line; a **circular permutation** arranges them around a circle where only relative positions matter.

**Key facts**
1. n distinct objects in a line: n! arrangements.
2. n distinct objects in a circle: (n - 1)! arrangements (rotations are identical).
3. If clockwise and anticlockwise are the same (necklace, garland): (n - 1)!/2 for n >= 3.
4. For arrangements around a table with a restricted pair together, glue the pair and multiply by 2!.

**Rules**
- Circular: fix one object, arrange the remaining n - 1 in a line.
- Linear with items together: treat as one block, multiply by the internal arrangements.

**Worked example.** In how many ways can 6 people sit around a round table with two particular persons adjacent? Treat the pair as one: 5 objects in a circle = 4! = 24; pair can swap: x 2 = 48.

**Common errors**
- Using n! for a circular table.
- Dividing by 2 for tables (only for necklaces/garlands where flipping gives the same arrangement).

> **🧠 Mnemonic — Circular formulas**
> **C-1-F-2**
> C — Circle: (n - 1)!
> 1 — fix One person
> F — Flip allowed (necklace): divide by 2
> *Why it sticks:* circle minus one; flipping halves it.

### 5.3 Permutations of n dissimilar things taken r at a time

**Definition.** The number of arrangements of n distinct things taken r at a time (0 <= r <= n) is **nPr = n!/(n - r)! = n(n - 1)...(n - r + 1)**.

**Key facts**
1. nPn = n!; nP0 = 1; nP1 = n.
2. nPr = n x (n-1)P(r-1).
3. Permutations with a fixed object always included: r x (n-1)P(r-1).
4. Number of words in which specified r objects are always together (as a block) = (n - r + 1)! x r!.

**Rules.** r positions are filled one by one: n choices, then n - 1, ..., giving r factors.

**Worked example.** If nP4 = 20 x nP2, find n. n(n-1)(n-2)(n-3) = 20 n(n-1) -> (n-2)(n-3) = 20 -> n^2 - 5n - 14 = 0 -> n = 7 (reject -2).

**Common errors**
- Writing nPr = n!/r!.
- Not rejecting negative or fractional n.

> **🧠 Mnemonic — nPr**
> **P-R-O-D (r factors falling)**
> P — start at n
> R — take r factors
> O — Each one smaller than the previous
> D — Descending to n - r + 1
> *Why it sticks:* "nPr = r descending factors from n".

### 5.4 Permutations with repetition

**Definition.** When objects may be **repeated**, each of r positions can be filled in n ways independently, giving **n^r** arrangements of r items selected from n types.

**Key facts**
1. Number of r-digit strings from n symbols: n^r.
2. Number of functions from a set of r elements to a set of n elements: n^r.
3. Number of n-digit numbers using digits 0-9: 9 x 10^(n-1) (first digit non-zero).
4. If repetition is allowed for some positions only, multiply accordingly.

**Rules.** n^r when repetition is permitted; nPr when it is not.

**Worked example.** How many 4-digit numbers can be formed using 1, 2, 3, 4, 5 if digits can repeat? Each of 4 places has 5 options: 5^4 = 625.

**Common errors**
- Using nPr when repetition is allowed.
- Allowing 0 in the first place of a multi-digit number.

> **🧠 Mnemonic — Repetition power**
> **R-E-P-E-A-T**
> R/E — Repeats allowed
> P — Positions r
> E/A — Each position has n choices
> T — Total n^r (n to the power r)
> *Why it sticks:* repeating gives a power.

### 5.5 Permutations with constrained repetitions

**Definition.** For n objects in which p are alike of one kind, q alike of a second kind, r alike of a third, the number of distinct arrangements of all n is **n!/(p! q! r!)**.

**Key facts**
1. Used for letter arrangements of words with repeated letters (e.g. MISSISSIPPI).
2. Rank of a word in a dictionary: count the words that come before it letter by letter.
3. With the condition "vowels together", treat the vowels as a block and divide by repeats separately.
4. With "no two alike together", use gap method.

**Rules.** Arrangements = n! / (product of factorials of the counts of identical items).

**Worked example.** Arrangements of letters of MISSISSIPPI: n = 11; I x4, S x4, P x2, M x1. 11!/(4! 4! 2!) = 39916800/(24 x 24 x 2) = 34650.

**Common errors**
- Forgetting to divide for every repeated letter.
- Using n! then dividing by (p + q + r)! instead of the product.

> **🧠 Mnemonic — Identical items**
> **D-I-V-I-D-E**
> D — Divide the factorial
> I — by Identical counts' factorials
> V — separately for each kind
> E — Every repeated kind needs its own factorial
> *Why it sticks:* identical objects can't be told apart, so we divide by their internal shuffles.

### 5.6 Combinations — definitions and theorems

**Definition.** A **combination** is a selection of objects where order does not matter. The number of selections of r from n distinct objects is **C(n, r) = nCr = n!/(r!(n - r)!)**.

**Key facts**
1. nCr = nC(n - r); nC0 = nCn = 1.
2. nCr = nPr / r!.
3. Pascal's rule: nCr + nC(r-1) = (n+1)Cr.
4. nCx = nCy implies x = y or x + y = n.
5. Sum of all selections (any number) from n objects = 2^n; at least one: 2^n - 1.
6. r nCr = n (n-1)C(r-1).
7. Dividing into groups: n objects into groups of sizes a, b (a + b = n, a not b) = n!/(a! b!); equal groups of size a, m groups: n!/((a!)^m m!).

**Worked example.** A committee of 5 is chosen from 6 men and 4 women with at least 2 women. Cases: 2W3M = 4C2 x 6C3 = 6 x 20 = 120; 3W2M = 4C3 x 6C2 = 4 x 15 = 60; 4W1M = 4C4 x 6C1 = 6. Total = 186.

**Common errors**
- Using permutations when order is irrelevant.
- Forgetting to divide by m! when groups are of equal size and unlabelled.

> **🧠 Mnemonic — Permutation vs combination**
> **P-O-C-N**
> P — Permutation = arrangement
> O — Order matters
> C — Combination = selection
> N — No order
> *Why it sticks:* nCr = nPr / r!, dividing out the r! orderings.

---

## Chapter 6 — Binomial Theorem

### 6.1 Binomial theorem for positive integral index

**Definition.** For a positive integer n, **(x + a)^n = nC0 x^n + nC1 x^(n-1) a + nC2 x^(n-2) a^2 + ... + nCn a^n**. The coefficients nCr are the **binomial coefficients**.

**Key facts**
1. There are n + 1 terms; general term T(r+1) = nCr x^(n-r) a^r.
2. Middle term: n even -> T(n/2 + 1); n odd -> two middle terms T((n+1)/2) and T((n+3)/2).
3. Sum of coefficients: nC0 + nC1 + ... + nCn = 2^n; alternating sum = 0.
4. Sum of even-place coefficients = sum of odd-place = 2^(n-1).
5. Greatest coefficient: nC(n/2) for even n.
6. Coefficient ratio: T(r+1)/T(r) = (n - r + 1)a / (r x).

**Rules.** To find the term independent of x, set the exponent of x in T(r+1) equal to zero and solve for r.

**Worked example.** Find the term independent of x in (2x - 1/x)^6. T(r+1) = 6Cr (2x)^(6-r) (-1/x)^r = 6Cr 2^(6-r) (-1)^r x^(6-2r). For 6 - 2r = 0, r = 3: T4 = 6C3 x 2^3 x (-1) = -160.

**Common errors**
- Writing T(r) instead of T(r+1) for nCr x^(n-r) a^r.
- Ignoring the sign of a when a is negative.

> **🧠 Mnemonic — General term**
> **T-R-1**
> T — Term number is r + 1
> R — choose R for the power of the second quantity
> 1 — plus one gives term number
> *Why it sticks:* the "r" in nCr is always one less than the term number.

### 6.2 Binomial theorem for rational index

**Definition.** For any rational n and |x| < 1, **(1 + x)^n = 1 + nx + n(n-1)/2! x^2 + n(n-1)(n-2)/3! x^3 + ...**, an infinite series if n is not a non-negative integer.

**Key facts**
1. General term T(r+1) = n(n-1)...(n-r+1)/r! x^r.
2. (1 - x)^(-1) = 1 + x + x^2 + ...; (1 + x)^(-1) = 1 - x + x^2 - ...
3. (1 - x)^(-2) = 1 + 2x + 3x^2 + 4x^3 + ...
4. (1 - x)^(-n) coefficient of x^r for positive integer n = (n + r - 1)Cr.
5. Valid only for |x| < 1; for (a + x)^n write a^n (1 + x/a)^n, needs |x/a| < 1.

**Rules.** Always factor out the larger term so the expansion variable is less than 1 in modulus.

**Worked example.** Expand (1 + x)^(-2) up to x^3. n = -2: 1 + (-2)x + (-2)(-3)/2 x^2 + (-2)(-3)(-4)/6 x^3 = 1 - 2x + 3x^2 - 4x^3.

**Common errors**
- Applying the series without |x| < 1.
- Using nCr notation with negative or fractional n; only the falling-factorial form is valid.

> **🧠 Mnemonic — Series of (1 + x)^n**
> **N-F-F-D**
> N — start with n
> F — Falling factors n(n-1)(n-2)...
> F — over Factorial r!
> D — times x^r (Descending powers of n, ascending powers of x)
> *Why it sticks:* numerator falls, denominator is a factorial.

### 6.3 Approximations using the binomial theorem

**Definition.** For small x, **(1 + x)^n is approximately 1 + nx**, giving quick approximate values of roots and powers; further terms improve the accuracy.

**Key facts**
1. (1 + x)^n ≈ 1 + nx + n(n-1)x^2/2 (second-order accuracy).
2. Error is smaller than the first neglected term when terms decrease in absolute value and alternate in sign.
3. Write the number as a nearby perfect power: e.g. 99 = 100(1 - 0.01), 1.02^5 = (1 + 0.02)^5.
4. Roots: n-th root of N = (a^n + b)^(1/n) = a (1 + b/a^n)^(1/n).

**Rules.** Choose the closest convenient base so that |x| is as small as possible.

**Worked example.** Approximate sqrt(99). sqrt(100 - 1) = 10 (1 - 0.01)^(1/2) ≈ 10 (1 - 0.005 - 0.0000125) = 10 x 0.9949875 ≈ 9.9499.

**Common errors**
- Using a large x, which gives poor accuracy.
- Forgetting the factor a^n outside the bracket.

> **🧠 Mnemonic — Approximation recipe**
> **S-S-E**
> S — Split into base times (1 + small)
> S — Series: 1 + nx
> E — Evaluate and multiply back the base
> *Why it sticks:* simple three-beat routine.

---

## Chapter 7 — Partial Fractions

### 7.1 Rational fractions

**Definition.** A **rational fraction** is a quotient N(x)/D(x) of two polynomials. It is **proper** if deg N < deg D and **improper** if deg N >= deg D.

**Key facts**
1. An improper fraction is first divided: N/D = Q(x) + R(x)/D(x), with deg R < deg D.
2. Only proper fractions are resolved into partial fractions.
3. Denominator is factorised into real linear and irreducible quadratic factors.
4. The resolution is unique.

**Rules.** The number of unknown constants equals the degree of the denominator.

**Worked example.** Is (x^3 + 1)/(x^2 - 1) proper? deg N = 3 > 2, so improper. Divide: x^3 + 1 = x(x^2 - 1) + (x + 1). So it equals x + (x + 1)/(x^2 - 1) = x + 1/(x - 1).

**Common errors**
- Attempting partial fractions on an improper fraction directly.
- Not factorising the denominator completely.

> **🧠 Mnemonic — Proper or improper**
> **T-B (Top-Bottom)**
> T — Top degree
> B — Bottom degree; Top smaller = proper
> *Why it sticks:* a fraction is "proper" when the top is lighter than the bottom.

### 7.2 Partial fractions where the denominator has non-repeated linear factors

**Definition.** If D(x) = (x - a1)(x - a2)...(x - an) with distinct factors, then N(x)/D(x) = A1/(x - a1) + A2/(x - a2) + ... + An/(x - an).

**Key facts**
1. Constants found by the **cover-up (Heaviside) method**: A_k = N(a_k)/D'(a_k), i.e. cover the factor (x - a_k) and substitute x = a_k in the rest.
2. Alternatively, multiply out and compare coefficients, or substitute convenient values.
3. Works for any distinct real linear factors.

**Rules.** A/(x - a) + B/(x - b) with common denominator and equate numerators identically.

**Worked example.** Resolve (3x + 5)/((x - 1)(x + 2)). Write A/(x - 1) + B/(x + 2). A = (3 + 5)/(1 + 2) = 8/3; B = (-6 + 5)/(-2 - 1) = 1/3. Result: 8/(3(x - 1)) + 1/(3(x + 2)).

**Common errors**
- Substituting the wrong root (use a root of the covered factor).
- Sign errors when the root is negative.

> **🧠 Mnemonic — Cover-up method**
> **C-O-V-E-R**
> C — Cover the factor
> O — Of the constant being found
> V — Value of x = its root
> E — Evaluate the remaining expression
> R — Result is the constant
> *Why it sticks:* hide one factor, plug in its root.

### 7.3 Repeated linear factors

**Definition.** If D(x) contains (x - a)^k, the partial fractions contain one term for each power: A1/(x - a) + A2/(x - a)^2 + ... + Ak/(x - a)^k.

**Key facts**
1. Do not skip lower powers: a factor (x - a)^3 needs three terms.
2. The highest-power constant Ak is found by cover-up; others by substitution or comparing coefficients.
3. Mixed case: repeated and non-repeated factors are all included together.

**Rules.** Total number of constants = degree of the denominator.

**Worked example.** Resolve 1/((x - 1)^2 (x - 2)). Write A/(x - 1) + B/(x - 1)^2 + C/(x - 2). C = 1/(1)^2 = 1; B = 1/(1 - 2) = -1. Identity: 1 = A(x-1)(x-2) + B(x-2) + C(x-1)^2. Put x = 0: 1 = 2A - 2B + C = 2A + 2 + 1, so A = -1. Result: -1/(x - 1) - 1/(x - 1)^2 + 1/(x - 2).

**Common errors**
- Writing only A/(x - a)^k and omitting the lower powers.
- Mistakes when comparing coefficients; always verify by substituting a simple value.

> **🧠 Mnemonic — Repeated factor terms**
> **E-V-E-R-Y power**
> E — Each power appears
> V — from 1 up to k
> E-R-Y — every power has its own numerator
> *Why it sticks:* a cube has three terms: first, second, third power.

### 7.4 Irreducible quadratic factors

**Definition.** A quadratic factor (ax^2 + bx + c) with b^2 - 4ac < 0 is **irreducible** over R. Each such factor contributes a term (Ax + B)/(ax^2 + bx + c).

**Key facts**
1. Numerator is linear (two unknowns A, B), not a constant.
2. For a repeated quadratic factor, include (A1 x + B1)/Q + (A2 x + B2)/Q^2 + ...
3. Combine with linear factors: 1/((x - 1)(x^2 + 1)) = A/(x - 1) + (Bx + C)/(x^2 + 1).
4. Find constants by substitution of real roots and comparing coefficients of x^2, x.

**Rules.** The numerator degree is always one less than the degree of the factor it sits over.

**Worked example.** Resolve 1/((x - 1)(x^2 + 1)). A/(x - 1) + (Bx + C)/(x^2 + 1). A = 1/2. Comparing: 1 = A(x^2 + 1) + (Bx + C)(x - 1). x^2: A + B = 0 so B = -1/2; constant: A - C = 1 so C = -1/2. Result: 1/(2(x - 1)) - (x + 1)/(2(x^2 + 1)).

**Common errors**
- Using a constant numerator over a quadratic.
- Trying to factorise x^2 + 1 over reals.

> **🧠 Mnemonic — Numerator shape**
> **L-C-Q-L (Linear: Constant; Quadratic: Linear)**
> L — Linear factor gets a Constant numerator
> Q — Quadratic factor gets a Linear numerator (Ax + B)
> *Why it sticks:* numerator is always one degree less than its factor.

---

## Chapter 8 — Measures of Dispersion

### 8.1 Range

**Definition.** The **range** of a data set is **Maximum value - Minimum value**. The **coefficient of range** = (L - S)/(L + S), where L is the largest and S the smallest value.

**Key facts**
1. Range is the simplest measure of dispersion but is affected by extreme values.
2. For a frequency table, range uses the class limits (largest upper limit - smallest lower limit).
3. Coefficient of range is unit-free, so can compare different data sets.
4. Range ignores all values between the extremes.

**Rules.** Range = L - S; coefficient = (L - S)/(L + S).

**Worked example.** Marks: 12, 15, 20, 25, 38. Range = 38 - 12 = 26. Coefficient = 26/50 = 0.52.

**Common errors**
- Using L + S in the numerator.
- Confusing range with mean deviation.

> **🧠 Mnemonic — Range**
> **L-S-L-S**
> L-S — Largest minus Smallest = range
> L+S — Largest plus Smallest in the coefficient denominator
> *Why it sticks:* "LS" over "LS": minus on top, plus below.

### 8.2 Mean deviation

**Definition.** The **mean deviation** about a point A is the arithmetic mean of the absolute deviations of the observations from A: **MD = Sum f|x - A| / Sum f**. A is usually the mean, median or mode.

**Key facts**
1. MD is least when taken about the median.
2. Use absolute values: negatives are not allowed.
3. Coefficient of MD = MD / A.
4. For grouped data, x is the class mark (mid value).

**Rules**
- MD about mean = Sum f|x - x-bar| / N.
- MD about median = Sum f|x - M| / N.

**Worked example.** Data 3, 5, 7, 9, 11. Mean = 7. Deviations 4, 2, 0, 2, 4. MD = 12/5 = 2.4.

**Common errors**
- Not taking absolute values, giving sum 0 about the mean.
- Using median as A but the mean in the coefficient.

> **🧠 Mnemonic — Mean deviation steps**
> **A-D-A-M**
> A — choose the Average (mean/median)
> D — find the Deviations
> A — take Absolute values
> M — Mean of those
> *Why it sticks:* ADAM walks through the four steps in order.

### 8.3 Variance and standard deviation of grouped and ungrouped data

**Definition.** **Variance** sigma^2 is the mean of the squared deviations from the mean; **standard deviation** sigma is its positive square root.

**Key facts**
1. Ungrouped: sigma^2 = Sum (x - x-bar)^2 / n = Sum x^2 / n - (x-bar)^2.
2. Grouped: sigma^2 = Sum f(x - x-bar)^2 / N = Sum f x^2 / N - (x-bar)^2.
3. Step-deviation method: with d = (x - A)/h, sigma^2 = h^2 [Sum f d^2 / N - (Sum f d / N)^2].
4. Adding a constant to all values does not change sigma; multiplying by k multiplies sigma by |k|.

**Rules.** sigma = sqrt(variance); N = Sum f. Variance is in squared units; SD in the original units.

**Worked example.** Data 2, 4, 4, 4, 5, 5, 7, 9. Mean = 40/8 = 5. Sum x^2 = 4 + 16x3 + 25x2 + 49 + 81 = 232. Variance = 232/8 - 25 = 4. SD = 2.

**Common errors**
- Forgetting to subtract (x-bar)^2 in the shortcut.
- Not multiplying by h^2 in the step-deviation formula.

> **🧠 Mnemonic — Variance shortcut**
> **M-S-M-S**
> M — Mean of Squares
> S — Subtract
> M — the Square of the Mean
> S — gives variance (the Shortcut)
> *Why it sticks:* "mean of squares minus square of the mean."

### 8.4 Coefficient of variation

**Definition.** The **coefficient of variation (C.V.)** is the relative measure of dispersion **C.V. = (sigma / x-bar) x 100**, expressed as a percentage.

**Key facts**
1. C.V. has no unit, so data sets with different units can be compared.
2. A lower C.V. means greater consistency (more stability).
3. A higher C.V. means more variability.
4. Defined only when the mean is not zero.

**Rules.** C.V. = 100 sigma / x-bar.

**Worked example.** Team A: mean 50, sigma 5; Team B: mean 40, sigma 6. CV(A) = 10%, CV(B) = 15%. Team A is more consistent.

**Common errors**
- Calling the higher C.V. "more consistent".
- Using variance instead of SD.

> **🧠 Mnemonic — Consistency**
> **L-L-C**
> L — Lower C.V. means
> L — Lower variability, which means
> C — more Consistent
> *Why it sticks:* low number, calm data.

### 8.5 Comparing distributions with equal means and different variances

**Definition.** When two distributions have **equal means**, the one with the **smaller variance (or SD)** is more consistent (less scattered about the mean).

**Key facts**
1. With equal means, comparing C.V. reduces to comparing sigma.
2. With unequal means, compare C.V., not sigma alone.
3. Consistency applies to performance, production, scores, etc.
4. Combined variance of two groups of sizes n1, n2: sigma^2 = [n1(s1^2 + d1^2) + n2(s2^2 + d2^2)]/(n1 + n2), d_i = mean_i - combined mean.

**Rules.** Equal means: smaller sigma wins. Unequal means: smaller C.V. wins.

**Worked example.** Two batsmen average 50. Variances 36 and 64. SD 6 and 8. The first, with SD 6, is more consistent.

**Common errors**
- Declaring the larger variance as more consistent.
- Using SD when means are unequal.

> **🧠 Mnemonic — Which to compare**
> **E-S-U-C**
> E — Equal means
> S — compare SD
> U — Unequal means
> C — compare C.V.
> *Why it sticks:* ESUC: Equal-SD, Unequal-CV.

---

## Chapter 9 — Probability

### 9.1 Random experiments and events

**Definition.** A **random experiment** is one whose outcome cannot be predicted with certainty though all possible outcomes are known. The set of all outcomes is the **sample space S**; an **event** is a subset of S.

**Key facts**
1. **Elementary (simple) event:** a single outcome; **compound event:** more than one outcome.
2. **Sure event** = S; **impossible event** = empty set.
3. **Complement** A' = S - A; **union** A or B; **intersection** A and B.
4. **Mutually exclusive:** A ∩ B is empty. **Exhaustive:** A ∪ B ∪ ... = S.
5. Tossing a coin n times: 2^n outcomes; throwing a die: 6; two dice: 36.

**Rules.** De Morgan: (A ∪ B)' = A' ∩ B'; (A ∩ B)' = A' ∪ B'.

**Worked example.** Two coins are tossed. S = {HH, HT, TH, TT}. Event "at least one head" = {HH, HT, TH}, 3 outcomes.

**Common errors**
- Treating mutually exclusive events as independent (they are generally dependent).
- Writing S for two dice with 12 outcomes.

> **🧠 Mnemonic — Types of events**
> **S-I-C-E-M**
> S — Sure (S)
> I — Impossible (empty)
> C — Complement
> E — Exhaustive (cover everything)
> M — Mutually exclusive (no overlap)
> *Why it sticks:* a quick checklist for event vocabulary.

### 9.2 Classical and axiomatic definitions

**Definition.** **Classical:** if a random experiment has n equally likely, exhaustive outcomes, of which m favour event A, then **P(A) = m/n**. **Axiomatic (Kolmogorov):** P is a real function on events with (i) P(A) >= 0, (ii) P(S) = 1, (iii) P(A ∪ B) = P(A) + P(B) for mutually exclusive A, B.

**Key facts**
1. 0 <= P(A) <= 1; P(empty) = 0.
2. P(A') = 1 - P(A).
3. Odds in favour of A = m : (n - m).
4. Classical needs equally likely outcomes and a finite sample space; the axiomatic definition does not.

**Rules.** P(A) = favourable / total. For mutually exclusive events A1, A2, ..., P(A1 ∪ A2 ∪ ...) = Sum P(Ai).

**Worked example.** Two dice are thrown. P(sum = 7)? Favourable pairs: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) = 6. P = 6/36 = 1/6.

**Common errors**
- Applying m/n when outcomes are not equally likely (e.g. sum of two dice has 11 outcomes but they are not equally likely).
- Giving probabilities greater than 1.

> **🧠 Mnemonic — Kolmogorov axioms**
> **N-U-A**
> N — Non-negative: P(A) >= 0
> U — Unit total: P(S) = 1
> A — Additive for mutually exclusive events
> *Why it sticks:* three axioms, three letters.

### 9.3 Addition theorem

**Definition.** **Addition theorem:** for any two events A and B, **P(A ∪ B) = P(A) + P(B) - P(A ∩ B)**.

**Key facts**
1. For mutually exclusive events P(A ∩ B) = 0, so P(A ∪ B) = P(A) + P(B).
2. For three events: P(A ∪ B ∪ C) = ΣP(A) - ΣP(A ∩ B) + P(A ∩ B ∩ C).
3. P(neither A nor B) = 1 - P(A ∪ B).
4. P(A only) = P(A) - P(A ∩ B).
5. Boole: P(A ∪ B) <= P(A) + P(B).

**Rules.** Subtract the overlap to avoid double counting.

**Worked example.** P(A) = 0.5, P(B) = 0.4, P(A ∩ B) = 0.2. P(A ∪ B) = 0.5 + 0.4 - 0.2 = 0.7. P(neither) = 0.3.

**Common errors**
- Not subtracting the intersection.
- Using the mutually exclusive form for overlapping events.

> **🧠 Mnemonic — Inclusion-exclusion**
> **P-M-P-I**
> P — Probability of A, Plus
> M — probability of B, Minus
> P — the overlap P(A and B),
> I — Inclusion-exclusion: subtract it once
> *Why it sticks:* the overlap gets counted twice, so remove it once.

### 9.4 Independent and dependent events

**Definition.** Events A and B are **independent** if the occurrence of one does not affect the probability of the other, i.e. **P(A ∩ B) = P(A) P(B)**. Otherwise they are **dependent**.

**Key facts**
1. If A and B are independent, so are A and B', A' and B, A' and B'.
2. Mutually exclusive events with non-zero probabilities are always dependent.
3. Drawing with replacement gives independent events; without replacement gives dependent events.
4. For three events: pairwise independence plus P(A ∩ B ∩ C) = P(A)P(B)P(C) is needed for mutual independence.

**Rules.** Independence test: P(A ∩ B) = P(A)P(B).

**Worked example.** P(A) = 1/2, P(B) = 1/3, P(A ∩ B) = 1/6. Since 1/2 x 1/3 = 1/6, A and B are independent.

**Common errors**
- Equating "mutually exclusive" with "independent".
- Checking only pairwise independence for three events.

> **🧠 Mnemonic — Independence test**
> **I-P-P**
> I — Independent iff
> P — P(A and B) equals
> P — Product P(A) P(B)
> *Why it sticks:* "I Pay Product".

### 9.5 Conditional probability

**Definition.** The **conditional probability** of A given that B has occurred (P(B) > 0) is **P(A|B) = P(A ∩ B) / P(B)**.

**Key facts**
1. P(A|B) is computed on the reduced sample space B.
2. P(A'|B) = 1 - P(A|B).
3. If A and B are independent, P(A|B) = P(A).
4. 0 <= P(A|B) <= 1 and the three axioms hold with B as the new sample space.

**Rules.** P(A|B) = n(A ∩ B)/n(B) for equally likely outcomes.

**Worked example.** A die is thrown. Given that the result is even, find P(result is 4 or 6). B = {2, 4, 6}; A ∩ B = {4, 6}. P = 2/3.

**Common errors**
- Dividing by P(A) instead of P(B).
- Confusing P(A|B) with P(B|A).

> **🧠 Mnemonic — Conditional**
> **G-I-V-E-N**
> G — Given goes in the denominator
> I-V — Intersection is the numerator
> E-N — the Event "Given" sets the new sample space
> *Why it sticks:* what is "given" sits below the line.

### 9.6 Multiplication theorem

**Definition.** **Multiplication theorem:** for events A and B, **P(A ∩ B) = P(A) P(B|A) = P(B) P(A|B)**.

**Key facts**
1. For independent events it reduces to P(A)P(B).
2. For three events: P(A ∩ B ∩ C) = P(A) P(B|A) P(C|A ∩ B).
3. Drawing without replacement: multiply successive conditional probabilities.
4. Used to compute P(both red) type problems from urns.

**Rules.** P(A ∩ B) = P(A) x P(B given A).

**Worked example.** A bag has 4 red and 6 black balls. Two are drawn without replacement. P(both red) = 4/10 x 3/9 = 12/90 = 2/15.

**Common errors**
- Using 4/10 x 4/10 for draws without replacement.
- Forgetting to reduce the second denominator.

> **🧠 Mnemonic — Chain rule**
> **F-T-A-G**
> F — First event's probability
> T — Times
> A — Adjusted (conditional) probability of the next
> G — Gives the joint probability
> *Why it sticks:* each step updates the bag.

### 9.7 Bayes' theorem

**Definition.** If E1, E2, ..., En are mutually exclusive, exhaustive events with P(Ei) > 0 and A is any event with P(A) > 0, then **P(Ei|A) = P(Ei) P(A|Ei) / Σ P(Ej) P(A|Ej)**.

**Key facts**
1. Denominator is the **total probability** P(A) = Σ P(Ej) P(A|Ej).
2. P(Ei) are **prior** probabilities; P(Ei|A) are **posterior**.
3. Used in "reverse" questions: given the effect, find the cause.
4. Draw a tree diagram to organise the numbers.

**Rules.** Posterior = (prior x likelihood) / total.

**Worked example.** Machine A makes 60% of items (2% defective); machine B makes 40% (3% defective). An item is defective; P(from A)? Total = 0.6 x 0.02 + 0.4 x 0.03 = 0.012 + 0.012 = 0.024. P(A|D) = 0.012/0.024 = 1/2.

**Common errors**
- Forgetting the denominator sums over all causes.
- Using P(A|Ei) instead of P(Ei|A) in the answer.

> **🧠 Mnemonic — Bayes**
> **P-L-T**
> P — Prior x
> L — Likelihood, divided by
> T — Total probability
> *Why it sticks:* "PLT" marks the three pieces of every Bayes sum.

---

## Chapter 10 — Random Variables and Probability Distributions

### 10.1 Random variables

**Definition.** A **random variable** X is a real-valued function defined on the sample space of a random experiment. A **discrete** random variable takes finitely or countably many values.

**Key facts**
1. **Probability distribution:** the table of values xi with probabilities pi = P(X = xi), pi >= 0, Σ pi = 1.
2. **Mean (expectation):** E(X) = μ = Σ xi pi.
3. **Variance:** Var(X) = Σ xi^2 pi - μ^2 = E(X^2) - [E(X)]^2; SD = sqrt(Var).
4. E(aX + b) = aE(X) + b; Var(aX + b) = a^2 Var(X).

**Rules.** Check Σ pi = 1 first; then compute E(X) and E(X^2).

**Worked example.** Two coins are tossed; X = number of heads. P(0) = 1/4, P(1) = 1/2, P(2) = 1/4. E(X) = 0 + 1/2 + 1/2 = 1. E(X^2) = 0 + 1/2 + 1 = 3/2. Var = 3/2 - 1 = 1/2.

**Common errors**
- Writing variance as E(X^2) without subtracting the squared mean.
- Probabilities that do not sum to 1.

> **🧠 Mnemonic — Mean and variance of X**
> **M-X-P, V-S-M**
> M-X-P — Mean = Σ X times P
> V — Variance =
> S-M — Square-mean E(X^2) minus mean-squared
> *Why it sticks:* same "mean of squares minus square of mean" as in statistics.

### 10.2 Theoretical discrete distributions — binomial and Poisson

**Definition.** **Binomial distribution B(n, p):** X = number of successes in n independent Bernoulli trials, each with success probability p (q = 1 - p): **P(X = r) = nCr p^r q^(n-r), r = 0, 1, ..., n**. **Poisson distribution:** **P(X = r) = e^(-λ) λ^r / r!, r = 0, 1, 2, ...**, λ > 0, obtained as the limit of the binomial when n is large and p small with np = λ.

**Key facts**
1. Binomial: mean = np; variance = npq; so variance < mean.
2. Poisson: mean = variance = λ.
3. Binomial conditions: fixed n, two outcomes, independent trials, constant p.
4. e^(-1) ≈ 0.3679, e^(-2) ≈ 0.1353 (use values given in the question).
5. Σ P(X = r) = 1 in both.

**Rules.** Binomial recurrence P(r+1)/P(r) = (n - r) p / ((r + 1) q); Poisson P(r+1)/P(r) = λ/(r + 1).

**Worked example.** A fair coin is tossed 6 times. P(exactly 2 heads) = 6C2 (1/2)^6 = 15/64. For a Poisson with λ = 2: P(X = 0) = e^(-2) ≈ 0.1353.

**Common errors**
- Using n p as the variance (it is npq).
- Using the Poisson when n is small or p is not small.

> **🧠 Mnemonic — Binomial vs Poisson**
> **B-N-P-Q / P-L-L**
> B-N-P-Q — Binomial: mean n p, variance n p q
> P-L-L — Poisson: Lambda is mean and variance Alike (mean = variance = λ)
> *Why it sticks:* Poisson has a single parameter, so mean and variance coincide.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Cycle of powers of i | I-N-D-I**  (i, Negative one, Down to -i, then 1 = Initial) | i — i^1 = i; N — i^2 = Negative one; D — i^3 = minus i (Down); I — i^4 = 1 (Initial, back to start) |
| 2 | Rationalising a complex denominator | C-U-D | C — take the Conjugate of the denominator; U — multiply Up and down (numerator and denominator); D — Denominator becomes real: c^2 + d^2 |
| 3 | Square root of a + ib | S-X-Y | S — Set (x + iy)^2 = a + ib; X — compare to get x^2 - y^2 = a; Y — compare to get 2xy = b (sign of b fixes signs of x, y) |
| 4 | Quadrant and amplitude | A-S-T-C (All Students Take Calculus) | A — Q1: all positive, theta = alpha; S — Q2: theta = pi - alpha; T — Q3: theta = -(pi - alpha); C — Q4: theta = -alpha |
| 5 | Polar conversion | R-C-S | R — find r = sqrt(a^2 + b^2); C — a = r Cos theta; S — b = r Sin theta |
| 6 | Loci in the Argand plane | C-P-R | C — /z - z0/ = r is a Circle; P — /z - z1/ = /z - z2/ is a Perpendicular bisector; R — arg(z - z0) = alpha is a Ray |
| 7 | De Moivre | N-T-I-M-E | N — the exponent n comes down; T — theta gets multiplied: n theta; I — i stays attached to sin; M — Modulus becomes r^n; E — Each (rational) index gives q values |
| 8 | Cube roots of unity | O-W-W-Z | O — One is a root; W — w and w^2 are the other two; W — w^3 = 1 (Wrap-around); Z — 1 + w + w^2 = Zero |
| 9 | Roots as polygon | N-GON | N — n roots; G — Geometric spacing: 2 pi/n apart; O — all on one circle (radius r^(1/n)); N — n-gon (regular polygon) is formed |
| 10 | Nature of roots | P-Z-N | P — D Positive: two distinct real roots; Z — D Zero: equal (repeated) roots; N — D Negative: complex conjugate roots |
| 11 | Sign of quadratic | S-O-B (Same Outside, Between opposite) | S — Same sign as a; O — Outside the roots; B — Between the roots the sign is opposite |
| 12 | Solving inequations | R-S-S | R — find the Roots; S — Sketch the sign chart; S — Select the intervals that match the inequality |
| 13 | Signs of Vieta | M-P-M-P | M — S1 = Minus a1/a0; P — S2 = Plus a2/a0; M — S3 = Minus a3/a0; P — S4 = Plus a4/a0 |
| 14 | Parametrising roots | A-G-H | A — A.P.: a - d, a, a + d; G — G.P.: a/r, a, ar; H — H.P.: reciprocals in A.P. |
| 15 | Conjugate pairs | R-C-P | R — Real coefficients; C — Complex roots come; P — in conjugate Pairs |
| 16 | Direction of substitution | S-W-A-P | S — roots Shift by h: put x = y - h; W — roots Widen by k: put x = y/k; A — roots Add negative sign: x = -y; P — roots Power -1 (reciprocal): x = 1/y |
| 17 | Reciprocal equation types | P-A-L-I-N | P — Palindromic even degree: standard form; A — Anti-palindromic: x = 1 is a root; L — odd-degree palindromic: x = -1 is a root; I — Inverse of each root is also a root; N — put z = x + 1/x and reduce degree |
| 18 | Which principle? | A-O / M-A | A-O — Addition goes with Or (alternatives); M-A — Multiplication goes with And (stages) |
| 19 | Circular formulas | C-1-F-2 | C — Circle: (n - 1)!; 1 — fix One person; F — Flip allowed (necklace): divide by 2 |
| 20 | nPr | P-R-O-D (r factors falling) | P — start at n; R — take r factors; O — Each one smaller than the previous; D — Descending to n - r + 1 |
| 21 | Repetition power | R-E-P-E-A-T | R/E — Repeats allowed; P — Positions r; E/A — Each position has n choices; T — Total n^r (n to the power r) |
| 22 | Identical items | D-I-V-I-D-E | D — Divide the factorial; I — by Identical counts' factorials; V — separately for each kind; E — Every repeated kind needs its own factorial |
| 23 | Permutation vs combination | P-O-C-N | P — Permutation = arrangement; O — Order matters; C — Combination = selection; N — No order |
| 24 | General term | T-R-1 | T — Term number is r + 1; R — choose R for the power of the second quantity; 1 — plus one gives term number |
| 25 | Series of (1 + x)^n | N-F-F-D | N — start with n; F — Falling factors n(n-1)(n-2)...; F — over Factorial r!; D — times x^r (Descending powers of n, ascending powers of x) |
| 26 | Approximation recipe | S-S-E | S — Split into base times (1 + small); S — Series: 1 + nx; E — Evaluate and multiply back the base |
| 27 | Proper or improper | T-B (Top-Bottom) | T — Top degree; B — Bottom degree; Top smaller = proper |
| 28 | Cover-up method | C-O-V-E-R | C — Cover the factor; O — Of the constant being found; V — Value of x = its root; E — Evaluate the remaining expression; R — Result is the constant |
| 29 | Repeated factor terms | E-V-E-R-Y power | E — Each power appears; V — from 1 up to k; E-R-Y — every power has its own numerator |
| 30 | Numerator shape | L-C-Q-L (Linear: Constant; Quadratic: Linear) | L — Linear factor gets a Constant numerator; Q — Quadratic factor gets a Linear numerator (Ax + B) |
| 31 | Range | L-S-L-S | L-S — Largest minus Smallest = range; L+S — Largest plus Smallest in the coefficient denominator |
| 32 | Mean deviation steps | A-D-A-M | A — choose the Average (mean/median); D — find the Deviations; A — take Absolute values; M — Mean of those |
| 33 | Variance shortcut | M-S-M-S | M — Mean of Squares; S — Subtract; M — the Square of the Mean; S — gives variance (the Shortcut) |
| 34 | Consistency | L-L-C | L — Lower C.V. means; L — Lower variability, which means; C — more Consistent |
| 35 | Which to compare | E-S-U-C | E — Equal means; S — compare SD; U — Unequal means; C — compare C.V. |
| 36 | Types of events | S-I-C-E-M | S — Sure (S); I — Impossible (empty); C — Complement; E — Exhaustive (cover everything); M — Mutually exclusive (no overlap) |
| 37 | Kolmogorov axioms | N-U-A | N — Non-negative: P(A) >= 0; U — Unit total: P(S) = 1; A — Additive for mutually exclusive events |
| 38 | Inclusion-exclusion | P-M-P-I | P — Probability of A, Plus; M — probability of B, Minus; P — the overlap P(A and B),; I — Inclusion-exclusion: subtract it once |
| 39 | Independence test | I-P-P | I — Independent iff; P — P(A and B) equals; P — Product P(A) P(B) |
| 40 | Conditional | G-I-V-E-N | G — Given goes in the denominator; I-V — Intersection is the numerator; E-N — the Event "Given" sets the new sample space |
| 41 | Chain rule | F-T-A-G | F — First event's probability; T — Times; A — Adjusted (conditional) probability of the next; G — Gives the joint probability |
| 42 | Bayes | P-L-T | P — Prior x; L — Likelihood, divided by; T — Total probability |
| 43 | Mean and variance of X | M-X-P, V-S-M | M-X-P — Mean = Σ X times P; V — Variance =; S-M — Square-mean E(X^2) minus mean-squared |
| 44 | Binomial vs Poisson | B-N-P-Q / P-L-L | B-N-P-Q — Binomial: mean n p, variance n p q; P-L-L — Poisson: Lambda is mean and variance Alike (mean = variance = λ) |

---

## Sources

- Mathematics II-A, Intermediate Second Year — Telugu Akademi / Andhra Pradesh State Council of Higher Education, current BIEAP edition.
- Board of Intermediate Education, Andhra Pradesh — https://bie.ap.gov.in
- Parent syllabus file: `../AP_Class-12_Science-PCM.md` (section 3.1).
