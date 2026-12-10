---
notes_for: school|TS|Class-12|Science-PCM
board: TGBIE (Telangana State Board of Intermediate Education)
level: Class 12 / Intermediate Second Year (Senior Secondary / Board)
subject: Mathematics IIA
textbook: Telugu Akademi Intermediate Second Year Mathematics IIA
session: 2026-27
mnemonic_count: 28
last_written: 2026-10-20
---

# Telangana (TGBIE) Class 12 — Mathematics IIA: Complete Study Notes

*Based on the syllabus in `../TS_Class-12_Science-PCM.md` (section 4.1, Mathematics Paper IIA, 75 marks) · Textbook: Telugu Akademi Intermediate Second Year Mathematics IIA*

## How to use these notes

Ten units follow the syllabus chapter order (algebra, probability and statistics). Every sub-topic named in the syllabus has its own `###` heading with a definition, key facts, formulas in plain text, a worked example, common errors and, wherever a list, sequence or classification exists, a 🧠 mnemonic that is decoded immediately. Formulas are written in plain text: `^` is a power, `sqrt()` a square root, `C(n,r)` = nCr, `P(n,r)` = nPr, `cis t` = cos t + i sin t. All mnemonics are gathered in the **§ Mnemonics Master List** at the end.

> ⚠️ Unverified — The ten-chapter structure is confirmed from the Telugu Akademi contents; the sub-topic split is the standard treatment and is reported rather than confirmed against a TGBIE notification. A report records that TGBIE has cut some Mathematics topics, but no source identifies which, so these notes do not guess: check your current-year list of deleted portions. No unit-wise marks weightage is published, so none is stated.

---

## Unit 1 — Complex Numbers

### 1.1 Complex numbers as ordered pairs

**Definition.** A **complex number** is an ordered pair z = (a, b) of real numbers, written z = a + ib, where i = (0, 1) and i^2 = (-1, 0) = -1. a = Re(z) is the real part and b = Im(z) the imaginary part. The set of complex numbers is denoted C.

**Key facts**
1. Equality: (a, b) = (c, d) if and only if a = c and b = d.
2. Addition: (a, b) + (c, d) = (a + c, b + d).
3. Multiplication: (a, b)(c, d) = (ac - bd, ad + bc).
4. Real numbers are pairs (a, 0); purely imaginary numbers are (0, b), b not 0.
5. Powers of i repeat with period 4: i = i, i^2 = -1, i^3 = -i, i^4 = 1.

**Rules.** i^n depends only on n mod 4: i^(4k) = 1, i^(4k+1) = i, i^(4k+2) = -1, i^(4k+3) = -i. Also sqrt(a) sqrt(b) = sqrt(ab) holds only when at least one of a, b is non-negative.

**Worked example.** Find (2, 3)(1, -1). ac - bd = 2(1) - 3(-1) = 5; ad + bc = 2(-1) + 3(1) = 1. Answer (5, 1) = 5 + i. Also i^47: 47 = 4(11) + 3, so i^47 = i^3 = -i.

**Common errors.** Writing sqrt(-2) sqrt(-3) = sqrt(6); correct: (i sqrt2)(i sqrt3) = -sqrt6. Forgetting that i^2 = -1 inside products.

> **🧠 Mnemonic — the cycle of powers of i**
> **1 - i - (-1) - (-i)**
> i^0 = 1 — start at 1 on the right of the Argand plane
> i^1 = i — rotate 90 degrees to the top
> i^2 = -1 — rotate to the left
> i^3 = -i — rotate to the bottom, then back to 1
> *Why it sticks:* multiplying by i is a quarter-turn anticlockwise, so four turns bring you home; reduce the exponent mod 4.

### 1.2 Modulus and amplitude

**Definition.** For z = a + ib, the **modulus** is |z| = sqrt(a^2 + b^2), the distance of z from the origin. The **amplitude (argument)** arg z = theta is the angle the line from the origin to (a, b) makes with the positive real axis, with cos(theta) = a/|z| and sin(theta) = b/|z|. The **principal value** satisfies -pi < theta <= pi.

**Key facts**
1. |z| >= 0, and |z| = 0 only for z = 0; amplitude of 0 is undefined.
2. |z1 z2| = |z1||z2|; |z1/z2| = |z1|/|z2|.
3. arg(z1 z2) = arg z1 + arg z2 (mod 2 pi); arg(z1/z2) = arg z1 - arg z2 (mod 2 pi).
4. Triangle inequality: |z1 + z2| <= |z1| + |z2|; also | |z1| - |z2| | <= |z1 - z2|.
5. Parallelogram law: |z1 + z2|^2 + |z1 - z2|^2 = 2(|z1|^2 + |z2|^2).

**Rules.** Find the reference angle alpha = tan^-1 |b/a|, then place it by the quadrant of (a, b): Q1 theta = alpha; Q2 theta = pi - alpha; Q3 theta = alpha - pi (principal); Q4 theta = -alpha.

**Worked example.** z = -1 + i sqrt3. |z| = sqrt(1 + 3) = 2. alpha = tan^-1(sqrt3) = pi/3. (-, +) is Q2, so theta = pi - pi/3 = 2 pi/3.

**Common errors.** Using theta = tan^-1(b/a) without checking the quadrant (gives the wrong answer for Q2 and Q3). Quoting arg in degrees and radians mixed.

> **🧠 Mnemonic — sign of cos, sin in each quadrant (to place the amplitude)**
> **ASTC — "All Students Take Chocolate"**
> A — All positive in Q1
> S — Sine positive in Q2
> T — Tangent positive in Q3
> C — Cosine positive in Q4
> *Why it sticks:* read the quadrants anticlockwise from Q1; the letter names the ratio that stays positive.

### 1.3 Polar form

**Definition.** The **polar (trigonometric) form** of z = a + ib is z = r(cos theta + i sin theta) = r cis theta, where r = |z| and theta = arg z. Euler's form is z = r e^(i theta).

**Key facts**
1. a = r cos theta, b = r sin theta.
2. Product: r1 cis t1 . r2 cis t2 = r1 r2 cis(t1 + t2).
3. Quotient: (r1 cis t1)/(r2 cis t2) = (r1/r2) cis(t1 - t2).
4. Reciprocal: 1/(r cis t) = (1/r) cis(-t) = (1/r) cis t conjugated.

**Rules.** To convert: compute r, then theta from 1.2, then write r cis theta. Never put a negative r.

**Worked example.** Write 1 + i in polar form: r = sqrt2, theta = pi/4, so 1 + i = sqrt2 (cos pi/4 + i sin pi/4). Then (1 + i)(sqrt3 - i): second number has r = 2, theta = -pi/6, so product = 2 sqrt2 cis(pi/4 - pi/6) = 2 sqrt2 cis(pi/12).

**Common errors.** Writing cos theta - i sin theta and calling it polar (it is cis(-theta)). Adding the moduli when multiplying (you multiply them).

### 1.4 Geometrical representation and the Argand diagram

**Definition.** The **Argand diagram** (complex plane) represents z = a + ib by the point P(a, b); the x-axis is the **real axis** and the y-axis the **imaginary axis**.

**Key facts**
1. |z1 - z2| is the distance between the points z1 and z2.
2. Midpoint of z1, z2 is (z1 + z2)/2; the point dividing in ratio m:n internally is (m z2 + n z1)/(m + n).
3. Addition z + c is a translation by vector c; multiplication by r cis t is a rotation through t together with scaling by r.
4. Multiplying by i rotates z through 90 degrees anticlockwise about the origin.
5. Rotation of z1 about z0 through angle t: z - z0 = (z1 - z0) cis t.

**Worked example.** Distance between 1 + 2i and 4 + 6i = |3 + 4i| = 5. If z1, z2, z3 are vertices and z1 + w z2 + w^2 z3 = 0 (w a complex cube root of unity), the triangle is equilateral (standard result).

**Common errors.** Plotting (a, b) as (b, a). Using |z1| - |z2| as the distance instead of |z1 - z2|.

### 1.5 Algebra of complex numbers

**Definition.** Complex numbers are added, subtracted, multiplied and divided using the rules of real algebra with i^2 = -1.

**Key facts**
1. (a + ib) + (c + id) = (a + c) + i(b + d).
2. (a + ib)(c + id) = (ac - bd) + i(ad + bc).
3. Division: (a + ib)/(c + id) = (a + ib)(c - id)/(c^2 + d^2).
4. Addition and multiplication are commutative, associative and distributive; 0 and 1 are the identities; C is a field. There is no order relation: z1 < z2 is meaningless unless both are real.
5. Cube roots of unity 1, w, w^2 with w = (-1 + i sqrt3)/2: w^3 = 1 and 1 + w + w^2 = 0.

**Rules.** Rationalise a denominator by multiplying by its conjugate. For a quotient in polar form use 1.3.

**Worked example.** (2 + 3i)/(1 - i) = (2 + 3i)(1 + i)/2 = (2 + 2i + 3i - 3)/2 = (-1 + 5i)/2.

**Common errors.** Comparing complex numbers with < or >. Forgetting to multiply numerator and denominator by the same conjugate.

### 1.6 Conjugate and its properties

**Definition.** The **conjugate** of z = a + ib is z-bar = a - ib, the reflection of z in the real axis.

**Key facts**
1. conj(z1 + z2) = conj z1 + conj z2; conj(z1 z2) = conj z1 . conj z2; conj(z1/z2) = conj z1 / conj z2.
2. z . z-bar = |z|^2; z + z-bar = 2 Re z; z - z-bar = 2i Im z.
3. z is real iff z = z-bar; purely imaginary iff z = -z-bar.
4. |z-bar| = |z|; conj(conj z) = z; arg(z-bar) = -arg z.
5. 1/z = z-bar/|z|^2.
6. Non-real roots of a polynomial with real coefficients occur in conjugate pairs.

**Worked example.** Find the modulus of (1 + i)^2 (2 - i)/(3 + 4i). |1 + i|^2 = 2, |2 - i| = sqrt5, |3 + 4i| = 5, so the modulus is 2 sqrt5/5 = 2/sqrt5.

**Common errors.** Taking conj(z1 + z2) as product of conjugates. Forgetting that the conjugate only flips the sign of the imaginary part.

### 1.7 Square root of a complex number

**Definition.** A **square root** of z = a + ib is a complex number x + iy with (x + iy)^2 = a + ib. Every non-zero z has exactly two square roots, negatives of each other.

**Rules.** With |z| = sqrt(a^2 + b^2):
sqrt(a + ib) = ± [ sqrt((|z| + a)/2) + i sqrt((|z| - a)/2) ] if b >= 0,
sqrt(a + ib) = ± [ sqrt((|z| + a)/2) - i sqrt((|z| - a)/2) ] if b < 0.
Derivation: equate x^2 - y^2 = a and 2xy = b, and use x^2 + y^2 = |z|.

**Worked example.** sqrt(3 + 4i): |z| = 5; x = sqrt((5 + 3)/2) = 2; y = sqrt((5 - 3)/2) = 1; b > 0 so the roots are ±(2 + i). Check (2 + i)^2 = 4 + 4i - 1 = 3 + 4i.

**Common errors.** Choosing the wrong relative sign of x and y: the sign of xy must match the sign of b. Giving only one root.

### 1.8 Geometrical interpretation of complex equations

**Definition.** A relation between z and fixed complex numbers describes a **locus** (set of points) in the Argand plane.

**Key facts**
1. |z - z1| = r : circle, centre z1, radius r. |z - z1| < r is the interior.
2. |z - z1| = |z - z2| : perpendicular bisector of the segment z1 z2.
3. |z - z1| + |z - z2| = k with k > |z1 - z2| : ellipse with foci z1, z2.
4. | |z - z1| - |z - z2| | = k with 0 < k < |z1 - z2| : hyperbola with foci z1, z2.
5. arg(z - z1) = alpha : ray from z1 inclined at alpha (z1 excluded).
6. |z - z1|/|z - z2| = k, k not 1 : Apollonius circle; if k = 1 it is the perpendicular bisector.
7. Re z = c is a vertical line; Im z = c a horizontal line.

**Worked example.** Describe |z - 2| = |z + 2i|. Put z = x + iy: (x - 2)^2 + y^2 = x^2 + (y + 2)^2, so -4x + 4 = 4y + 4, i.e. x + y = 0, a straight line through the origin.

**Common errors.** Calling |z - a| + |z - b| = k a straight line without checking k vs |a - b| (if k = |a - b| it is the segment). Mixing up circle and perpendicular bisector.

> **🧠 Mnemonic — loci in the Argand plane**
> **"Clever People Easily Handle Rays"**
> C — Circle: |z - a| = r
> P — Perpendicular bisector: |z - a| = |z - b|
> E — Ellipse: sum of distances constant
> H — Hyperbola: difference of distances constant
> R — Ray: arg(z - a) = alpha
> *Why it sticks:* the five loci come in the order students meet them; the words follow the initials.

---

## Unit 2 — De Moivre's Theorem

### 2.1 Statement and proof for integral and rational indices

**Definition.** **De Moivre's theorem:** for every integer n, (cos t + i sin t)^n = cos nt + i sin nt. For a rational index p/q (q > 0), cos(pt/q) + i sin(pt/q) is **one of the values** of (cos t + i sin t)^(p/q).

**Key facts**
1. Proof for positive integers by induction: true for n = 1. Assume (cis t)^k = cis kt. Then (cis t)^(k+1) = cis kt . cis t = cis(kt + t) = cis(k+1)t.
2. n = 0: both sides equal 1.
3. Negative n = -m: (cis t)^(-m) = 1/(cis t)^m = 1/cis(mt) = cis(-mt) = cis nt.
4. Rational index: let y = cis(pt/q). Then y^q = cis(pt) = (cis t)^p, so y is a q-th root of (cis t)^p, i.e. one value of (cis t)^(p/q).
5. cis t . cis s = cis(t + s) is the engine of the proof (addition formulae for cosine and sine).

**Rules.** (r cis t)^n = r^n cis nt. The theorem with a fractional index gives only one of q values; the complete set is in 2.3.

**Worked example.** (1 + i)^8: 1 + i = sqrt2 cis(pi/4), so (1 + i)^8 = (sqrt2)^8 cis(2 pi) = 16.

**Common errors.** Forgetting to raise r to the power n. Using the theorem for cos t + i sin t with a different angle in cos and sin (e.g. cos t + i sin 2t). Claiming it gives all fractional-power values.

### 2.2 nth roots of unity and their properties and geometrical representation

**Definition.** The **nth roots of unity** are the n solutions of z^n = 1:
w_k = cos(2 k pi/n) + i sin(2 k pi/n), k = 0, 1, ..., n - 1. With w = cis(2 pi/n) they are 1, w, w^2, ..., w^(n-1).

**Key facts**
1. The roots are in geometric progression with ratio w; w^n = 1.
2. Sum of all nth roots = 0 (n > 1): 1 + w + ... + w^(n-1) = (1 - w^n)/(1 - w) = 0.
3. Product of all nth roots = (-1)^(n-1).
4. Non-real roots occur in conjugate pairs: w^(n-k) = conj(w^k).
5. Geometrically the roots are the vertices of a **regular n-gon** inscribed in the unit circle, one vertex at 1.
6. Cube roots: 1, w, w^2 with w = (-1 + i sqrt3)/2, w^2 = (-1 - i sqrt3)/2; 1 + w + w^2 = 0, w^3 = 1, w^2 = conj w = 1/w.
7. Fourth roots: 1, i, -1, -i (a square).

**Rules.** The sum of the k-th powers of the roots is 0 unless n divides k, when it equals n.

**Worked example.** Find (1 + w)^3 where w is a cube root of unity. 1 + w = -w^2, so (1 + w)^3 = -w^6 = -1. Another: (1 + w^2)^6 with 1 + w^2 = -w gives w^6 = 1.

**Common errors.** Taking only the real roots. Writing the angle as k pi/n instead of 2 k pi/n. Forgetting 1 + w + w^2 = 0 and expanding clumsily.

> **🧠 Mnemonic — properties of the cube roots of unity**
> **"One Plus Wo Plus Wo-Square is Zero; Wo-Cube is One"**
> 1 + w + w^2 = 0 — the three roots balance on the circle
> w^3 = 1 — three rotations of 120 degrees return to start
> w^2 = 1/w = conjugate of w
> *Why it sticks:* three equal 120-degree steps around a circle cancel out, and three of them make one full turn.

### 2.3 nth roots of a complex number

**Definition.** The **nth roots** of z = r cis t are the n distinct numbers w with w^n = z.

**Rules.** z^(1/n) = r^(1/n) cis((t + 2 k pi)/n), k = 0, 1, ..., n - 1. The roots lie on a circle of radius r^(1/n), equally spaced by 2 pi/n; they are r^(1/n) cis(t/n) multiplied by the nth roots of unity.

**Key facts**
1. There are exactly n distinct nth roots for z not 0; k = n gives the same as k = 0.
2. Their sum is 0 for n > 1.
3. Product of the roots = (-1)^(n-1) z.

**Worked example.** Cube roots of 8i: 8i = 8 cis(pi/2), so roots are 2 cis(pi/6 + 2 k pi/3): k = 0: 2 cis 30 deg = sqrt3 + i; k = 1: 2 cis 150 deg = -sqrt3 + i; k = 2: 2 cis 270 deg = -2i.

**Common errors.** Using only k = 0 (one root). Dropping 2 k pi from the amplitude. Taking amplitude out of the principal range and losing roots (any amplitude plus 2 k pi works).

### 2.4 Applications to trigonometric identities and to the solution of equations

**Definition.** De Moivre's theorem converts powers into multiple angles and back, and solves equations of the type z^n = a.

**Rules**
1. Multiple angles: expand (cos t + i sin t)^n by the binomial theorem; equate real and imaginary parts.
2. Powers: with z = cis t, z + 1/z = 2 cos t, z - 1/z = 2i sin t, z^n + 1/z^n = 2 cos nt, z^n - 1/z^n = 2i sin nt.
3. For z^n = a, write a in polar form and use 2.3.

**Worked examples**
(a) cos 3t: cos 3t + i sin 3t = (c + is)^3 = c^3 + 3 i c^2 s - 3 c s^2 - i s^3. Real part: cos 3t = c^3 - 3 c s^2 = 4 c^3 - 3c. Imaginary: sin 3t = 3 c^2 s - s^3 = 3s - 4 s^3.
(b) cos^4 t: (2 cos t)^4 = (z + 1/z)^4 = z^4 + 4z^2 + 6 + 4/z^2 + 1/z^4 = 2 cos 4t + 8 cos 2t + 6, so cos^4 t = (cos 4t + 4 cos 2t + 3)/8.
(c) Solve z^4 + 16 = 0: z^4 = 16 cis pi; z = 2 cis((pi + 2 k pi)/4), k = 0..3, giving ±sqrt2 ± i sqrt2.

**Common errors.** Forgetting that the sine power expansion has i factors (sin^2 and sin^4 need care with signs). Mixing real and imaginary parts when comparing. Dropping a root when solving z^n = a.

> **🧠 Mnemonic — z and 1/z formulas for powers of sin/cos**
> **"Z-plus is Cos, Z-minus is i-Sin"**
> z + 1/z = 2 cos t
> z - 1/z = 2i sin t
> z^n + 1/z^n = 2 cos nt; z^n - 1/z^n = 2i sin nt
> *Why it sticks:* plus gives the even function cosine, minus gives the odd function sine, which carries the i.

---

## Unit 3 — Quadratic Expressions

### 3.1 Roots of a quadratic equation and the nature of roots

**Definition.** A **quadratic equation** is ax^2 + bx + c = 0 (a not 0). Its roots are x = [-b ± sqrt(b^2 - 4ac)]/(2a). The **discriminant** is D = b^2 - 4ac.

**Key facts**
1. D > 0: two real, distinct roots.
2. D = 0: two real, equal roots, x = -b/(2a).
3. D < 0: two non-real complex conjugate roots.
4. a, b, c rational and D a perfect square: roots rational. a, b, c rational and D positive non-square: roots are conjugate surds p ± sqrt q.
5. a, b, c real and D < 0: roots are conjugate complex numbers.

**Rules.** Use D to find the range of a parameter. For real roots, D >= 0.

**Worked example.** For which k does x^2 + kx + 9 = 0 have equal roots? D = k^2 - 36 = 0, so k = ±6. Also x^2 - 4x + 13 = 0: D = 16 - 52 = -36 < 0; roots 2 ± 3i.

**Common errors.** Using D > 0 when equal roots are allowed ("real roots" means D >= 0). Applying the rational-roots conclusion when the coefficients are not rational.

> **🧠 Mnemonic — discriminant and nature of roots**
> **"Positive Two, Zero One, Negative None (real)"**
> D > 0 — two real roots
> D = 0 — one repeated real root
> D < 0 — no real root (a conjugate pair)
> *Why it sticks:* count of real x-intercepts of the parabola equals the count in the rhyme.

### 3.2 Relation between roots and coefficients

**Definition.** If alpha, beta are the roots of ax^2 + bx + c = 0, then alpha + beta = -b/a and alpha beta = c/a.

**Key facts**
1. alpha^2 + beta^2 = (alpha + beta)^2 - 2 alpha beta.
2. alpha^3 + beta^3 = (alpha + beta)^3 - 3 alpha beta (alpha + beta).
3. (alpha - beta)^2 = (alpha + beta)^2 - 4 alpha beta = D/a^2, so |alpha - beta| = sqrt(D)/|a|.
4. Roots equal in magnitude and opposite in sign iff b = 0; reciprocal of each other iff c = a; one root zero iff c = 0.
5. One root is k times the other iff k b^2 = (k + 1)^2 a c. In particular one root double the other iff 2 b^2 = 9 a c.

**Worked example.** x^2 - 5x + 6 = 0: alpha + beta = 5, alpha beta = 6. alpha^2 + beta^2 = 25 - 12 = 13; alpha^3 + beta^3 = 125 - 3(6)(5) = 35. (Check roots 2, 3: 8 + 27 = 35.)

**Common errors.** Writing alpha + beta = b/a (sign lost). Forgetting the 2 in alpha^2 + beta^2.

### 3.3 Change of sign and maximum / minimum of a quadratic expression

**Definition.** For f(x) = ax^2 + bx + c, the graph is a parabola. If a > 0 it has a **minimum** value; if a < 0 a **maximum** value, attained at x = -b/(2a).

**Key facts**
1. Extreme value = (4ac - b^2)/(4a) = -D/(4a).
2. D < 0: f(x) has the same sign as a for every real x.
3. D = 0: f(x) has the sign of a except at the repeated root, where it is 0.
4. D > 0 with roots alpha < beta: f(x) has the sign of a when x < alpha or x > beta, and the opposite sign for alpha < x < beta.
5. To find the range of a rational expression y = f(x)/g(x), form a quadratic in x with y as a parameter and require D >= 0 for real x.

**Worked example.** (i) f(x) = x^2 - 5x + 6: a > 0, minimum at x = 5/2, value (24 - 25)/4 = -1/4. (ii) Range of y = (x^2 - x + 1)/(x^2 + x + 1): (y - 1)x^2 + (y + 1)x + (y - 1) = 0; D = (y + 1)^2 - 4(y - 1)^2 >= 0 gives (3 - y)(3y - 1) >= 0, so 1/3 <= y <= 3.

**Common errors.** Saying a quadratic with a < 0 has a minimum. Missing the case y = 1 where the coefficient of x^2 vanishes.

### 3.4 Quadratic inequations

**Definition.** A **quadratic inequation** is ax^2 + bx + c > 0 (or <, >=, <=). Its solution set is found from the sign rule in 3.3.

**Rules.** Take a > 0 (multiply by -1 and reverse the sign if needed) and roots alpha < beta:
ax^2 + bx + c > 0 for x < alpha or x > beta; ax^2 + bx + c < 0 for alpha < x < beta.
If D < 0: > 0 holds for all real x, < 0 for none.
For a quotient, find the sign of numerator and denominator on each interval (critical points), and exclude zeros of the denominator.

**Worked example.** Solve x^2 - 5x + 6 < 0: roots 2, 3; the expression is negative between them, so 2 < x < 3. Solve (x - 1)/(x + 2) > 0: critical points 1, -2; positive for x < -2 or x > 1.

**Common errors.** Cancelling a common factor from both sides of an inequality (losing the sign information). Including a root where the denominator is zero.

> **🧠 Mnemonic — sign of a quadratic with a > 0**
> **"Greater goes Out, Less stays In"**
> f(x) > 0 — x lies outside the roots
> f(x) < 0 — x lies between (inside) the roots
> *Why it sticks:* an upward parabola is above the axis on the two arms and below it in the bowl.

### 3.5 Common roots

**Definition.** Two quadratics a1 x^2 + b1 x + c1 = 0 and a2 x^2 + b2 x + c2 = 0 have a **common root** alpha if both are satisfied by x = alpha.

**Rules**
1. One common root: eliminate by cross-multiplication, alpha^2/(b1 c2 - b2 c1) = alpha/(c1 a2 - c2 a1) = 1/(a1 b2 - a2 b1). Hence the condition
(c1 a2 - c2 a1)^2 = (b1 c2 - b2 c1)(a1 b2 - a2 b1).
2. Both roots common iff a1/a2 = b1/b2 = c1/c2.
3. For real coefficients, a non-real common root forces both roots common.

**Worked example.** Common root of x^2 - 3x + 2 = 0 and x^2 - 5x + 4 = 0: subtract, 2x - 2 = 0, so x = 1. Check: 1 - 3 + 2 = 0 and 1 - 5 + 4 = 0.

**Common errors.** Applying the one-root condition and forgetting to check it by substitution. Mixing the order in b1 c2 - b2 c1.

### 3.6 Formation of equations with given roots

**Definition.** The quadratic with roots alpha, beta is x^2 - (alpha + beta)x + alpha beta = 0, i.e. x^2 - Sx + P = 0.

**Rules.** Compute S and P of the new roots from the symmetric functions of the old ones; e.g. for new roots 1/alpha, 1/beta: S = (alpha + beta)/(alpha beta), P = 1/(alpha beta). For a cubic with roots alpha, beta, gamma: x^3 - (sum)x^2 + (sum of pairs)x - (product) = 0.

**Worked example.** If alpha, beta are roots of x^2 - 5x + 6 = 0, form the equation with roots alpha + 2, beta + 2. S = 5 + 4 = 9; P = alpha beta + 2(alpha + beta) + 4 = 6 + 10 + 4 = 20. The equation is x^2 - 9x + 20 = 0 (roots 4, 5).

**Common errors.** Writing x^2 + Sx + P. Forgetting the leading coefficient when the new equation must have a given a.

---

## Unit 4 — Theory of Equations

### 4.1 Relation between the roots and coefficients of a polynomial equation

**Definition.** A **polynomial equation** of degree n is a0 x^n + a1 x^(n-1) + ... + an = 0 (a0 not 0). By the fundamental theorem of algebra it has exactly n roots in C, counted with multiplicity.

**Key facts**
1. If roots are x1, ..., xn: sum of roots = -a1/a0; sum of products two at a time = a2/a0; three at a time = -a3/a0; ... product of all = (-1)^n an/a0.
2. Cubic ax^3 + bx^2 + cx + d: sum = -b/a, sum of pairs = c/a, product = -d/a.
3. Quartic ax^4 + bx^3 + cx^2 + dx + e: sum = -b/a, pairs = c/a, triples = -d/a, product = e/a.
4. Factor theorem: (x - r) divides f(x) iff f(r) = 0.
5. For real coefficients non-real roots occur in conjugate pairs; for rational coefficients p + sqrt q occurs with p - sqrt q.

**Rules.** Identities: sum alpha^2 = (sum alpha)^2 - 2 (sum of pairs).

**Worked example.** x^3 - 6x^2 + 11x - 6 = 0 has sum 6, pairs 11, product 6 (roots 1, 2, 3). sum alpha^2 = 36 - 22 = 14. Cross-check 1 + 4 + 9 = 14.

**Common errors.** Ignoring the alternating sign pattern. Forgetting to divide by a0.

> **🧠 Mnemonic — signs in the root-coefficient relations**
> **"Minus, Plus, Minus, Plus" starting from the x^(n-1) coefficient**
> a1/a0 gives sum of roots with minus
> a2/a0 gives sum of pairs with plus
> a3/a0 gives sum of triples with minus
> and so on alternating; the last is (-1)^n an/a0 for the product
> *Why it sticks:* the signs alternate because (x - r1)(x - r2)... brings a minus with each root.

### 4.2 Transformation of equations

**Definition.** A **transformation** replaces the roots of f(x) = 0 by a related set, producing a new equation without solving the original.

**Rules.** Let f(x) = 0 have roots alpha_i.
1. Roots alpha_i - h (diminished by h): replace x by x + h.
2. Roots alpha_i + h (increased by h): replace x by x - h.
3. Roots k alpha_i: replace x by x/k.
4. Roots -alpha_i: replace x by -x.
5. Roots 1/alpha_i: replace x by 1/x and clear fractions.
6. Roots alpha_i^2: write f(x) = E(x^2) + x O(x^2); the new equation is E(y)^2 - y O(y)^2 = 0 (y = x^2).
7. To remove the second term of a degree-n polynomial, diminish the roots by h = -a1/(n a0).

**Worked example.** Remove the x^2 term from x^3 - 6x^2 + 11x - 6 = 0. h = 6/3 = 2. Put x = y + 2: (y + 2)^3 - 6(y + 2)^2 + 11(y + 2) - 6 = y^3 + 6y^2 + 12y + 8 - 6y^2 - 24y - 24 + 11y + 22 - 6 = y^3 - y. Roots y = 0, ±1 so x = 2, 3, 1.

**Common errors.** Using x - h when the roots are to be diminished. Forgetting to multiply out denominators for reciprocal roots.

### 4.3 Reciprocal equations

**Definition.** A **reciprocal equation** is one that is unchanged (up to sign) when x is replaced by 1/x, so if alpha is a root so is 1/alpha. The coefficients are palindromic (a_r = a_(n-r)) or anti-palindromic (a_r = -a_(n-r)).

**Key facts**
1. **Class I** (like): even degree, a_r = a_(n-r).
2. **Class II** (unlike): a_r = -a_(n-r); the middle coefficient of an even-degree one is 0; x = 1 is a root, and for even degree also x = -1.
3. Odd degree with a_r = a_(n-r): x = -1 is a root. Odd degree with a_r = -a_(n-r): x = 1 is a root.
4. After removing the roots ±1, the quotient is a standard even-degree reciprocal equation of Class I.
5. For an even-degree Class I equation of degree 2m, divide by x^m and put y = x + 1/x (y^2 = x^2 + 1/x^2 + 2).

**Worked example.** Solve 2x^4 - x^3 - 6x^2 - x + 2 = 0. Divide by x^2: 2(x^2 + 1/x^2) - (x + 1/x) - 6 = 0. With y = x + 1/x: 2(y^2 - 2) - y - 6 = 2y^2 - y - 10 = 0, so y = 5/2 or y = -2. y = 5/2: 2x^2 - 5x + 2 = 0, x = 2 or 1/2. y = -2: x^2 + 2x + 1 = 0, x = -1 (twice). Check x = 2: 32 - 8 - 24 - 2 + 2 = 0.

**Common errors.** Applying y = x + 1/x to an anti-palindromic equation without first removing the roots ±1. Using y^2 = x^2 + 1/x^2 (forgetting the +2).

### 4.4 Descartes' rule of signs

**Definition.** **Descartes' rule of signs:** the number of positive real roots of f(x) = 0 equals the number of sign changes in the coefficients of f(x), or is less than it by an even number; the number of negative real roots similarly equals the sign changes in f(-x), or less by an even number. (Zero coefficients are ignored; roots counted with multiplicity.)

**Key facts**
1. Maximum number of positive roots p = sign changes of f(x); of negative roots q = sign changes of f(-x).
2. The number of non-real roots is at least n - (p + q) (when 0 is not a root).
3. If all coefficients are positive, there is no positive root.
4. Missing intermediate terms: if two consecutive coefficients are zero, the equation has non-real roots.

**Worked example.** f(x) = x^3 - 6x^2 + 11x - 6: signs + - + -, three changes so 3 or 1 positive roots. f(-x) = -x^3 - 6x^2 - 11x - 6: no change, so no negative root. (Actual roots 1, 2, 3 — three positive.) For x^4 + 3x^2 + 5 = 0: no changes in f(x) or f(-x), so all four roots are non-real.

**Common errors.** Counting the number of sign changes as the exact number of roots. Forgetting to apply the rule to f(-x) for negative roots.

> **🧠 Mnemonic — Descartes' rule**
> **"Count the Changes, Cut by Twos"**
> Count — sign changes in f(x) give the positive-root maximum; in f(-x) the negative
> Cut — the true number may be that count, minus 2, minus 4, ... (never below 0)
> *Why it sticks:* complex roots come in pairs, so real roots drop in steps of two.

### 4.5 Equations with multiple roots

**Definition.** x = alpha is a **root of multiplicity m** of f(x) = 0 if (x - alpha)^m divides f(x) but (x - alpha)^(m+1) does not.

**Rules.** alpha has multiplicity m iff f(alpha) = f'(alpha) = ... = f^(m-1)(alpha) = 0 and f^(m)(alpha) not 0. So multiple roots of f are the common roots of f and f' (found by the highest common factor of f and f').

**Key facts.** A double root is a root of f' with multiplicity one lower. A multiple root of f is a simple (or lower-multiplicity) root of f'.

**Worked example.** Solve x^3 - 7x^2 + 16x - 12 = 0 given a double root. f' = 3x^2 - 14x + 16 = (3x - 8)(x - 2). Test x = 2: 8 - 28 + 32 - 12 = 0, so 2 is the double root. Sum of roots = 7, so the third root is 7 - 4 = 3. Roots 2, 2, 3. (Check: product = 12.)

**Common errors.** Testing the roots of f' without substituting into f. Counting a double root once when applying the sum/product relations.

### 4.6 Solving equations with given conditions on the roots

**Definition.** When the roots satisfy a stated relation (in AP, GP, HP, sum of two equals the third, product of two equals 1, etc.) the relation lets us choose a convenient parametrisation and solve.

**Rules**
1. Roots in AP: take a - d, a, a + d (cubic). Sum gives a.
2. Roots in GP: take a/r, a, a r. Product gives a^3.
3. Roots in HP: their reciprocals are in AP.
4. If two roots sum to zero, the equation has the form (x^2 - p^2)(x - q) type; use root-coefficient relations.
5. Use known root (including conjugate surd or complex root) to reduce the degree.

**Worked example.** Solve x^3 - 12x^2 + 39x - 28 = 0 with roots in AP. Take a - d, a, a + d: 3a = 12 so a = 4; product a(a^2 - d^2) = 28: 4(16 - d^2) = 28, d^2 = 9, d = ±3. Roots 1, 4, 7. Check pairs: 4 + 7 + 28 = 39.

**Common errors.** Taking AP roots as a, a + d, a + 2d (messier). Forgetting to verify against the remaining coefficient relation.

> **🧠 Mnemonic — choosing roots by the given progression**
> **"Middle man first"**
> AP — a - d, a, a + d (sum gives the middle root)
> GP — a/r, a, a r (product gives the middle root)
> HP — reciprocals form an AP
> *Why it sticks:* always name the middle root a, so that the sum (AP) or product (GP) isolates it at once.

---

## Unit 5 — Permutations and Combinations

### 5.1 Fundamental principle of counting

**Definition.** **Multiplication principle:** if one task can be done in m ways and, following it, a second task in n ways, the two together can be done in m x n ways. **Addition principle:** if two tasks are mutually exclusive and can be done in m and n ways, then either one can be done in m + n ways.

**Key facts**
1. Extends to any number of tasks: product for "and" (in sequence), sum for "or" (alternatives).
2. n! = n(n - 1)...3 . 2 . 1, with 0! = 1.
3. The number of ways to fill r places one by one from n items without repetition is n(n - 1)...(n - r + 1).

**Worked example.** A person has 3 shirts and 4 trousers: 3 x 4 = 12 outfits. Number of ways to travel from A to B by 2 buses or 3 trains: 2 + 3 = 5.

**Common errors.** Adding where steps are sequential (should multiply). Multiplying where the choices are alternatives (should add).

> **🧠 Mnemonic — which principle**
> **"AND means Multiply, OR means Add"**
> AND — tasks one after another: multiply
> OR — either-or alternatives: add
> *Why it sticks:* the longer word AND gets the stronger operation.

### 5.2 Linear and circular permutations

**Definition.** A **permutation** is an arrangement of objects in a definite order. nPr is the number of arrangements of r objects chosen from n distinct objects. A **circular permutation** is an arrangement around a circle where only relative positions matter.

**Rules**
1. nPr = n!/(n - r)!; nPn = n!; nP0 = 1; nP1 = n.
2. nPr = n . (n-1)P(r-1); nPr = (n-1)Pr + r . (n-1)P(r-1).
3. Circular arrangements of n distinct objects (clockwise and anticlockwise different): (n - 1)!.
4. If clockwise and anticlockwise arrangements are the same (necklace, garland, bracelet): (n - 1)!/2.
5. Circular arrangements of r objects selected from n: nPr / r.

**Worked example.** (i) 5 people in a row: 5! = 120. (ii) 5 people round a table: 4! = 24. (iii) A necklace of 6 distinct beads: 5!/2 = 60. (iv) How many 3-letter arrangements from A, B, C, D, E: 5P3 = 60.

**Common errors.** Using (n - 1)! for a garland. Using (n - 1)! for objects not all distinct. Using n! for arrangements around a table.

> **🧠 Mnemonic — circular arrangements**
> **"Fix one, arrange the rest"**
> Fix one object as the reference (it removes rotation): (n - 1)!
> Flip allowed (necklace, garland) — divide by 2: (n - 1)!/2
> *Why it sticks:* a round table has no head, so seat one person first and then arrange the others relative to them.

### 5.3 Permutations with repetition

**Definition.** When each object may be used more than once, the number of arrangements of r places from n kinds is n^r.

**Key facts**
1. r places, each filled in n ways: n^r.
2. Number of r-digit numbers using the digits of a set of n digits (repetition allowed): n^r, but if 0 is in the set the first place has n - 1 choices: (n - 1) n^(r-1).
3. Number of functions from a set with r elements to a set with n elements = n^r.

**Worked example.** (i) 5-digit numbers formed using 1, 2, 3, 4, 5 with repetition: 5^5 = 3125. (ii) Four-digit numbers with digits 0 to 9, repetition allowed: 9 x 10^3 = 9000. (iii) Ways to post 4 letters in 3 letter-boxes: 3^4 = 81.

**Common errors.** Putting 0 in the first place of a number. Using nPr when repetition is allowed.

### 5.4 Permutations with restrictions

**Definition.** A **restricted permutation** counts arrangements subject to conditions such as some objects being together, apart, or in fixed positions.

**Rules**
1. Objects always together: treat them as one block, arrange the block with the rest, then arrange inside the block.
2. Objects never together: (total arrangements) - (arrangements with them together); or place the other objects first and put the restricted ones into the gaps.
3. A given object in a fixed place: fix it and arrange the rest.
4. Vowels in odd places / consonants in even places etc.: choose places first, then arrange.
5. Numbers formed from digits with conditions (even, divisible by 5, greater than N): fill the restricted position (units, leading) first.
6. Rank of a word: count the words that come before it in dictionary order, letter by letter.

**Worked examples**
(a) Arrange the letters of EQUATION so vowels are together: vowels E, U, A, I, O (5) form a block; blocks + 3 consonants = 4 units: 4! x 5! = 24 x 120 = 2880.
(b) 5 boys and 3 girls in a row so that no two girls are adjacent: arrange boys 5! = 120; 6 gaps; choose 3 gaps for the girls in order: 6P3 = 120; total 120 x 120 = 14400.
(c) Numbers of 4 digits from 1, 2, 3, 4, 5 (no repetition) that are even: units digit 2 or 4 (2 ways), then 4P3 = 24 for the rest: 48.

**Common errors.** Forgetting the internal arrangement of a block. Counting "never together" as a single subtraction without checking gaps. Placing 0 first.

> **🧠 Mnemonic — together vs not together**
> **"Tie them to stay together; Total minus Tie to keep them apart"**
> Together — tie the objects into one block, count the block, then the order inside
> Not together — Total arrangements minus the Tied (together) arrangements
> *Why it sticks:* the same word "tie" is the glue in both cases.

### 5.5 Permutations of like things

**Definition.** The number of permutations of n objects in which p are alike of one kind, q alike of a second kind, r alike of a third, the rest all different, is n!/(p! q! r!).

**Key facts**
1. Dividing by p! removes the repeated counting of identical objects.
2. Words from the letters of a word with repeated letters use this formula.
3. Words that begin or end with a given letter: fix it and use the rest.

**Worked example.** MISSISSIPPI: 11 letters with I = 4, S = 4, P = 2, M = 1. Arrangements = 11!/(4! 4! 2!) = 39916800/1152 = 34650. Also, arrangements of 2 red, 3 blue and 4 green flags in a line: 9!/(2! 3! 4!) = 1260.

**Common errors.** Dividing by n! for objects that are all different (no division). Forgetting to divide by the factorial of one kind of repeated letter.

### 5.6 Combinations and their properties

**Definition.** A **combination** is a selection without regard to order. nCr = number of ways to select r objects from n distinct objects = n!/(r!(n - r)!), 0 <= r <= n.

**Key facts**
1. nCr = nPr/r!, so nPr = nCr x r!.
2. nCr = nC(n - r); nC0 = nCn = 1; nC1 = n.
3. nCx = nCy implies x = y or x + y = n.
4. nCr + nC(r-1) = (n + 1)Cr (Pascal's rule).
5. nCr = (n/r) . (n-1)C(r-1).
6. Total selections of any number from n distinct objects (including none) = 2^n; at least one = 2^n - 1.
7. Selections from p alike of one kind, q alike of another and r different objects: (p + 1)(q + 1) 2^r - 1 (at least one).
8. Number of diagonals of an n-sided polygon = nC2 - n; number of triangles from n points with no 3 collinear = nC3; with m collinear, nC3 - mC3.

**Rules.** Use "at least" = total minus none; "at most" = sum of cases.

**Worked example.** A committee of 3 from 5 men and 4 women with at least one woman: total 9C3 = 84, none = 5C3 = 10; answer 74. Also 10C3 = 10 . 9 . 8/6 = 120.

**Common errors.** Using nPr where order does not matter. Forgetting the "at least one" subtraction. Using nCr with r > n.

> **🧠 Mnemonic — permutation vs combination**
> **"Combination = Committee (no order); Permutation = Position (order matters)"**
> Combination — Committee, handful, selection
> Permutation — Position, queue, arrangement, code
> *Why it sticks:* a committee has no ranking of members; a queue does.

### 5.7 Division and distribution into groups

**Definition.** **Division into groups** splits a set of objects into subsets with specified sizes; **distribution** gives the subsets to named recipients.

**Rules**
1. n distinct objects into groups of sizes p, q, r with p + q + r = n and all different sizes: n!/(p! q! r!).
2. Into m groups of equal size k (mk = n), groups unlabelled: n!/((k!)^m m!).
3. If the m equal groups are given to m distinct persons: n!/(k!)^m.
4. For two equal-size groups among others: divide by 2! once per set of equal-sized groups.
5. n identical objects distributed among r persons (each may get none): (n + r - 1)C(r - 1); each gets at least one: (n - 1)C(r - 1).

**Worked examples**
(a) 12 persons into 3 groups of 4: 12!/((4!)^3 3!) = 34650/6 = 5775. If the groups go to 3 named teams: 34650.
(b) 8 persons into groups of 3, 3, 2: 8!/(3! 3! 2! 2!) = 280 (the last 2! is for the two equal groups of 3).
(c) 5 identical sweets among 3 children (any number each): 7C2 = 21.

**Common errors.** Forgetting the m! when groups of equal size are unlabelled. Dividing by it when the groups are named.

> **🧠 Mnemonic — groups of equal size**
> **"Unlabelled equals divide by factorial of the number of equal groups"**
> Labelled / named groups — n!/(k!)^m
> Unlabelled equal groups — also divide by m!
> *Why it sticks:* swapping unlabelled equal groups gives the same grouping, and there are m! swaps.

---

## Unit 6 — Binomial Theorem

### 6.1 Binomial theorem for a positive integral index

**Definition.** For any positive integer n,
(x + a)^n = nC0 x^n + nC1 x^(n-1) a + nC2 x^(n-2) a^2 + ... + nCn a^n = sum from r = 0 to n of nCr x^(n-r) a^r.

**Key facts**
1. There are n + 1 terms; in each term the sum of the indices of x and a is n.
2. Coefficients nC0, nC1, ..., nCn are the **binomial coefficients** and are symmetric: nCr = nC(n - r).
3. (x - a)^n has alternate signs.
4. Pascal's triangle: each entry is the sum of the two above it; row n gives the coefficients of (x + a)^n.
5. Proof is by induction using nCr + nC(r-1) = (n + 1)Cr.

**Worked example.** (x + 2)^4 = x^4 + 4(2)x^3 + 6(4)x^2 + 4(8)x + 16 = x^4 + 8x^3 + 24x^2 + 32x + 16.

**Common errors.** Forgetting the sign alternation in (x - a)^n. Writing nCr x^r a^(n-r) with the wrong index pairing (leading term is x^n).

### 6.2 General and middle terms

**Definition.** The **general term** of (x + a)^n is T(r+1) = nCr x^(n-r) a^r, the (r + 1)th term from the beginning. The **middle term(s)** are those with equal numbers of terms on either side.

**Key facts**
1. n even: one middle term, T(n/2 + 1) = nC(n/2) x^(n/2) a^(n/2).
2. n odd: two middle terms, T((n + 1)/2) and T((n + 3)/2).
3. The (r + 1)th term from the end of (x + a)^n is T(n - r + 1) from the beginning.
4. **Term independent of x**: put the exponent of x equal to 0 in T(r+1).
5. Coefficient of x^k: set exponent of x equal to k.
6. Ratio T(r+1)/T(r) = (n - r + 1)/r . (a/x).

**Worked example.** Term independent of x in (x^2 + 1/x)^9: T(r+1) = 9Cr (x^2)^(9-r) (1/x)^r = 9Cr x^(18 - 3r). Exponent 0 gives r = 6; the term is 9C6 = 84. Middle term of (1 + x)^10: T6 = 10C5 x^5 = 252 x^5.

**Common errors.** Calling T(r) the general term (the general term is T(r+1)). Counting terms from the wrong end.

> **🧠 Mnemonic — which term is which**
> **"r plus one"**
> General term = T with index r + 1 (r goes from 0, the index counts from 1)
> Binomial coefficient is nCr with the same r
> *Why it sticks:* r starts at 0, so the first term has r = 0 and is called T1.

### 6.3 Numerically greatest term

**Definition.** The **numerically greatest term** in the expansion of (1 + x)^n is the term with the largest absolute value for the given x.

**Rules.** T(r+1)/T(r) = (n - r + 1)/r . |x|. T(r+1) >= T(r) iff r <= (n + 1)|x|/(1 + |x|). Let m = (n + 1)|x|/(1 + |x|).
1. If m is not an integer, the greatest term is T([m] + 1) where [m] is the integer part.
2. If m is an integer, T(m) and T(m + 1) are equal and greatest.
3. For (a + x)^n, write it as a^n (1 + x/a)^n and apply with x/a.

**Worked example.** (1 + x)^10 with x = 1/3: m = 11(1/3)/(4/3) = 11/4 = 2.75; [m] = 2, so T3 is greatest: T3 = 10C2 (1/3)^2 = 5; check T2 = 10/3 = 3.33 and T4 = 120/27 = 4.44, both smaller.

**Common errors.** Using |x| without the absolute value. Reporting only one term when m is an integer.

### 6.4 Binomial coefficients and their properties and sums

**Definition.** The numbers C0, C1, ..., Cn, where Cr = nCr, are the **binomial coefficients** of (1 + x)^n.

**Key facts** (obtained by putting x = 1, x = -1 and by differentiating)
1. C0 + C1 + ... + Cn = 2^n.
2. C0 - C1 + C2 - ... + (-1)^n Cn = 0 (n >= 1).
3. C0 + C2 + C4 + ... = C1 + C3 + C5 + ... = 2^(n-1).
4. C1 + 2C2 + 3C3 + ... + nCn = n 2^(n-1).
5. C0^2 + C1^2 + ... + Cn^2 = (2n)Cn.
6. Greatest coefficient: n even, nC(n/2); n odd, nC((n-1)/2) = nC((n+1)/2).
7. r Cr = n . (n-1)C(r-1).

**Worked example.** Find C0 + 2C1 + 3C2 + ... + (n + 1)Cn. = sum Cr + sum r Cr = 2^n + n 2^(n-1) = (n + 2) 2^(n-1). For n = 3: 1 + 6 + 9 + 4 = 20 = 5 x 4 ✓.

**Common errors.** Forgetting the n = 0 exception for alternating sum. Mixing up sums of squares and squares of sums.

> **🧠 Mnemonic — how to get the standard sums**
> **"One for plus, minus-one for alternate, differentiate for r"**
> x = 1 — total sum 2^n
> x = -1 — alternating sum 0, so even-sum equals odd-sum
> differentiate then x = 1 — sums with r as a multiplier
> *Why it sticks:* the three tricks need only (1 + x)^n and a substitution.

### 6.5 Binomial theorem for rational indices

**Definition.** For any real or rational n and |x| < 1,
(1 + x)^n = 1 + n x + n(n - 1)/2! x^2 + n(n - 1)(n - 2)/3! x^3 + ...
The series is infinite unless n is a non-negative integer.

**Key facts**
1. (1 - x)^(-1) = 1 + x + x^2 + x^3 + ...
2. (1 + x)^(-1) = 1 - x + x^2 - x^3 + ...
3. (1 - x)^(-2) = 1 + 2x + 3x^2 + 4x^3 + ...; (1 + x)^(-2) = 1 - 2x + 3x^2 - 4x^3 + ...
4. (1 - x)^(-3) = 1 + 3x + 6x^2 + 10x^3 + ... (coefficient of x^r = (r + 1)(r + 2)/2).
5. (1 - x)^(-n) has coefficient of x^r equal to (n + r - 1)Cr for positive integer n.
6. (1 + x)^(1/2) = 1 + x/2 - x^2/8 + x^3/16 - ...
7. General term (r + 1th): n(n - 1)...(n - r + 1)/r! x^r.
8. Validity: |x| < 1. For (a + x)^n with n not a positive integer, write a^n (1 + x/a)^n and require |x/a| < 1.

**Worked example.** Expand (1 + x)^(-3) to four terms: 1 + (-3)x + (-3)(-4)/2 x^2 + (-3)(-4)(-5)/6 x^3 = 1 - 3x + 6x^2 - 10x^3.

**Common errors.** Using the expansion for |x| >= 1. Forgetting to factor out a^n before applying the (1 + x)^n form.

> **🧠 Mnemonic — sign pattern of the standard expansions**
> **"Minus inside, Plus outside"**
> (1 - x)^(-n) — minus inside, all terms plus
> (1 + x)^(-n) — plus inside, alternating signs
> *Why it sticks:* a minus inside cancels the minus coming from the negative index, so signs are all plus.

### 6.6 Approximations

**Definition.** When |x| is small, higher powers of x are negligible, so (1 + x)^n is approximated by the first few terms.

**Rules.** (1 + x)^n is approximately 1 + n x (first order) and 1 + n x + n(n - 1)x^2/2 (second order), valid for rational n and |x| small. Write the number as a convenient value times (1 + small).

**Worked example.** sqrt(99) = sqrt(100 - 1) = 10 (1 - 0.01)^(1/2) = 10 (1 - 0.005 - 0.0000125 - ...) = 9.949875 (approximately; true value 9.949874). Also 1001^(1/3) = 10 (1 + 0.001)^(1/3) = 10 (1 + 1/3000) = 10.00333.

**Common errors.** Choosing a reference number so that |x| is not small. Stopping at the first term when the question asks for a given decimal accuracy.

---

## Unit 7 — Partial Fractions

### 7.1 Rational fractions, proper and improper

**Definition.** A **rational fraction** is a quotient f(x)/g(x) of two polynomials, g not zero. It is **proper** if deg f < deg g and **improper** if deg f >= deg g.

**Key facts**
1. An improper fraction is first divided: f/g = q(x) + r(x)/g(x), with q the quotient polynomial and r/g proper.
2. Only a proper fraction is resolved into partial fractions.
3. The denominator is factorised over the reals into linear factors and irreducible quadratic factors (D < 0).
4. The resolution into partial fractions is unique.

**Worked example.** (x^2 + 1)/(x - 1) is improper: divide, x^2 + 1 = (x + 1)(x - 1) + 2, so (x^2 + 1)/(x - 1) = x + 1 + 2/(x - 1).

**Common errors.** Trying to set up partial fractions for an improper fraction without dividing first. Leaving a quadratic factor like x^2 + 1 split over complex numbers.

> **🧠 Mnemonic — form of partial fractions by type of factor**
> **"Numerator is one degree lower than its denominator factor"**
> linear factor (x - a): constant A over it
> irreducible quadratic: linear Ax + B over it
> repeated factor: one term for each power up to the repetition
> *Why it sticks:* every numerator is the highest degree that cannot be absorbed into a simpler fraction.

### 7.2 Resolution with non-repeated linear factors

**Definition.** If g(x) = (x - a1)(x - a2)...(x - an) with distinct a_i and f is proper, then f/g = A1/(x - a1) + ... + An/(x - an).

**Rules.** **Cover-up (Heaviside) method:** A_i = value of f(x)/[g(x) without the factor (x - a_i)] at x = a_i. Alternatively equate coefficients or substitute convenient values of x in f = A1 (x - a2)... + ...

**Worked example.** (3x + 5)/((x - 1)(x + 3)): A = (3 + 5)/(1 + 3) = 2; B = (-9 + 5)/(-3 - 1) = 1. So = 2/(x - 1) + 1/(x + 3). Check at x = 0: left -5/3; right -2 + 1/3 = -5/3 ✓.

**Common errors.** Applying cover-up to repeated or quadratic factors. Sign slip when evaluating at a negative root.

### 7.3 Resolution with repeated linear factors

**Definition.** A factor (x - a)^k contributes k terms: A1/(x - a) + A2/(x - a)^2 + ... + Ak/(x - a)^k.

**Rules.** Cover-up gives the highest-power coefficient directly; the rest by equating coefficients or by substituting values.

**Worked example.** (x + 2)/((x - 1)^2 (x + 1)) = A/(x - 1) + B/(x - 1)^2 + C/(x + 1). B = (1 + 2)/(1 + 1) = 3/2; C = (-1 + 2)/(-2)^2 = 1/4. Compare x^2 coefficients in x + 2 = A(x^2 - 1) + B(x + 1) + C(x - 1)^2: 0 = A + C, A = -1/4. Result: -1/(4(x - 1)) + 3/(2(x - 1)^2) + 1/(4(x + 1)). Check x = 0: 2 = 1/4 + 3/2 + 1/4 ✓.

**Common errors.** Writing only A/(x - 1)^2 and omitting A/(x - 1). Not checking.

### 7.4 Resolution with non-repeated irreducible quadratic factors

**Definition.** A quadratic factor (x^2 + px + q) with p^2 - 4q < 0 contributes (Ax + B)/(x^2 + px + q).

**Rules.** Equate coefficients of powers of x after multiplying out; substitute the real root first for the linear parts.

**Worked example.** 1/((x + 1)(x^2 + 1)) = A/(x + 1) + (Bx + C)/(x^2 + 1). Then 1 = A(x^2 + 1) + (Bx + C)(x + 1). x = -1: 1 = 2A, A = 1/2. x^2: 0 = A + B, B = -1/2. Constant: 1 = A + C, C = 1/2. So = 1/(2(x + 1)) + (1 - x)/(2(x^2 + 1)). Check at x = 1: 1/4 = 1/4 + 0 ✓.

**Common errors.** Putting just a constant over the quadratic. Treating x^2 + 1 as factorable over the reals.

### 7.5 Resolution with repeated quadratic factors

**Definition.** A factor (x^2 + a)^k gives (A1 x + B1)/(x^2 + a) + (A2 x + B2)/(x^2 + a)^2 + ... + (Ak x + Bk)/(x^2 + a)^k.

**Rules.** Equate coefficients; it is often quicker to divide the numerator step by step by x^2 + a.

**Worked example.** x^3/(x^2 + 1)^2: x^3 = x(x^2 + 1) - x, so = x/(x^2 + 1) - x/(x^2 + 1)^2. Another: 1/(x^2 (x^2 + 1)) = 1/x^2 - 1/(x^2 + 1) (using 1 = (x^2 + 1) - x^2).

**Common errors.** Using a constant numerator for the second power. Forgetting the lower power term when the factor is repeated.

---

## Unit 8 — Measures of Dispersion

### 8.1 Range

**Definition.** The **range** of a data set is the difference between the largest and smallest values: Range = L - S. The **coefficient of range** is (L - S)/(L + S).

**Key facts**
1. For a frequency table with classes, range = upper limit of the highest class - lower limit of the lowest class.
2. Range is simple but depends only on the two extreme values and is easily distorted by outliers.
3. The coefficient of range is unit-free, so it allows comparison.

**Worked example.** Data 3, 6, 6, 7, 8, 11, 15, 16: range = 16 - 3 = 13; coefficient = 13/19 = 0.684.

**Common errors.** Using the smallest class mid-point instead of the class limit. Quoting the range as an interval rather than a difference.

### 8.2 Mean deviation

**Definition.** The **mean deviation about a point a** is the mean of the absolute deviations from a: M.D.(a) = (1/n) sum |x_i - a| for ungrouped data; M.D.(a) = (sum f_i |x_i - a|)/(sum f_i) for grouped data (x_i = class mid-points for continuous data).

**Key facts**
1. a is usually the mean x-bar or the median M.
2. M.D. about the median is the least among all M.D. about any point.
3. Coefficient of mean deviation = M.D./a (about the chosen average).
4. Absolute values are essential: otherwise the deviations about the mean sum to zero.

**Worked example.** Data 3, 6, 6, 7, 8, 11, 15, 16: mean = 72/8 = 9. |x - 9| = 6, 3, 3, 2, 1, 2, 6, 7, sum 30; M.D. about mean = 30/8 = 3.75. Median = (7 + 8)/2 = 7.5; |x - 7.5| sum = 28; M.D. about median = 3.5 (smaller).

**Common errors.** Not taking absolute values. Using the mean as the centre when the question asks for the median. Using the class limits rather than mid-points.

### 8.3 Variance and standard deviation

**Definition.** The **variance** of x1, ..., xn with mean x-bar is sigma^2 = (1/n) sum (x_i - x-bar)^2 = (sum x_i^2)/n - (x-bar)^2. The **standard deviation** is sigma = sqrt(variance), in the same units as the data.

**Rules**
1. Ungrouped: sigma^2 = (sum x^2)/n - (x-bar)^2.
2. Grouped (discrete): sigma^2 = (sum f x^2)/N - ((sum f x)/N)^2, N = sum f.
3. Adding a constant to every value does not change sigma; multiplying every value by k multiplies sigma by |k| and variance by k^2.
4. Variance of the first n natural numbers = (n^2 - 1)/12.

**Worked example.** Data 3, 6, 6, 7, 8, 11, 15, 16: sum x^2 = 9 + 36 + 36 + 49 + 64 + 121 + 225 + 256 = 796; sigma^2 = 796/8 - 81 = 99.5 - 81 = 18.5; sigma = 4.30 (approx).

**Common errors.** Dividing by n - 1 (sample variance is not in this syllabus). Reporting variance as the standard deviation. Forgetting to square the mean in the shortcut formula.

> **🧠 Mnemonic — shortcut variance formula**
> **"Mean of the squares minus square of the mean"**
> Mean of the squares — (sum x^2)/n
> Square of the mean — (x-bar)^2
> Variance = first minus second
> *Why it sticks:* the order of the words is the order of the subtraction.

### 8.4 Ungrouped and grouped data — computational methods

**Definition.** For grouped data the working can be shortened by taking an **assumed mean** A and a class width h: let d = (x - A)/h.

**Rules**
1. x-bar = A + h (sum f d)/N.
2. sigma^2 = h^2 [ (sum f d^2)/N - ((sum f d)/N)^2 ].
3. Continuous classes: use mid-points x for x.
4. Combined variance of two groups with sizes n1, n2, means m1, m2 and variances s1^2, s2^2: combined mean m = (n1 m1 + n2 m2)/(n1 + n2), combined variance = [n1 (s1^2 + d1^2) + n2 (s2^2 + d2^2)]/(n1 + n2) where d1 = m1 - m, d2 = m2 - m.

**Worked example.** Classes 0-10, 10-20, 20-30, 30-40 with f = 2, 3, 3, 2: mid-points 5, 15, 25, 35. A = 25, h = 10: d = -2, -1, 0, 1. N = 10; sum f d = -4 - 3 + 0 + 2 = -5; sum f d^2 = 8 + 3 + 0 + 2 = 13. Mean = 25 + 10(-0.5) = 20. sigma^2 = 100 (1.3 - 0.25) = 105; sigma = 10.25 (approx). (Check by direct method: sum f (x - 20)^2 = 450 + 75 + 75 + 450 = 1050, 1050/10 = 105 ✓.) Discrete example: x = 1..5 with f = 1, 2, 4, 2, 1: mean 3; sum f x^2 = 102; sigma^2 = 10.2 - 9 = 1.2.

**Common errors.** Forgetting the factor h^2 in the variance. Using d with different class widths. Taking class limits as x for continuous data.

### 8.5 Coefficient of variation

**Definition.** The **coefficient of variation** is C.V. = (sigma/x-bar) x 100 percent, a unit-free measure of relative dispersion.

**Key facts**
1. Used to compare the variability of two distributions with different units or different means.
2. Smaller C.V. means greater consistency (less relative variation).
3. Defined for non-zero mean.

**Worked example.** A: mean 50, sigma 5, C.V. = 10 percent. B: mean 80, sigma 6, C.V. = 7.5 percent. B is the more consistent although its absolute spread is larger.

**Common errors.** Calling the larger sigma "more variable" without dividing by the mean. Omitting the factor of 100.

### 8.6 Comparison of distributions

**Definition.** Two distributions are compared by their averages and measures of dispersion.

**Rules**
1. If the means are equal, the one with the smaller standard deviation is more consistent.
2. If the means differ, compare C.V.; the smaller C.V. is more consistent.
3. For a "more variable" question, the larger C.V. is the answer.

**Worked example.** Marks of two batsmen over several matches: P has mean 50 and sigma 8; Q has mean 40 and sigma 5. C.V. of P = 16 percent; of Q = 12.5 percent. Q is more consistent; P has the higher average score.

**Common errors.** Comparing standard deviations when the means differ. Confusing "greater average" with "more consistent".

> **🧠 Mnemonic — measures of dispersion**
> **"Really Many Voters Support Candidates" (Range, Mean deviation, Variance, Standard deviation, Coefficient of variation)**
> R — Range: L - S
> M — Mean deviation: average absolute deviation
> V — Variance: mean squared deviation
> S — Standard deviation: square root of variance
> C — Coefficient of variation: sigma/mean x 100
> *Why it sticks:* the order is simplest to most refined.

---

## Unit 9 — Probability

### 9.1 Random experiments, sample space and events

**Definition.** A **random experiment** is a repeatable process whose outcome is not certain in advance but belongs to a known set. The set of all possible outcomes is the **sample space** S. An **event** is any subset of S.

**Key facts**
1. **Sure (certain) event** = S; **impossible event** = the empty set.
2. **Simple (elementary) event**: one outcome; **compound event**: more than one.
3. **Mutually exclusive** events: A and B cannot occur together (A intersect B is empty).
4. **Exhaustive** events: their union is S.
5. **Complementary event** A': all outcomes of S not in A.
6. Event algebra: A union B ("A or B"), A intersect B ("A and B"), A' ("not A"), A - B = A intersect B' ("A but not B"); De Morgan's laws (A union B)' = A' intersect B' and (A intersect B)' = A' union B'.
7. Standard sample spaces: one coin {H, T}; two coins 4 outcomes; two dice 36 outcomes; a card drawn from a pack of 52 (13 in each of 4 suits: 26 red, 26 black, 12 face cards, 4 aces).

**Worked example.** Two coins tossed: S = {HH, HT, TH, TT}. Event A = at least one head = {HH, HT, TH}; A' = {TT}. The events "two heads" and "two tails" are mutually exclusive but not exhaustive.

**Common errors.** Listing HT and TH as the same outcome. Confusing "mutually exclusive" with "independent". Missing outcomes in two-dice problems (the sample space has 36, not 21).

> **🧠 Mnemonic — kinds of events**
> **"Seven Idle Sailors Carry Empty Eggs Cheerfully"**
> Seven — Sure event (= S)
> Idle — Impossible event (empty set)
> Sailors — Simple event (one outcome)
> Carry — Compound event (several outcomes)
> Empty — mutually Exclusive events (no common outcome)
> Eggs — Exhaustive events (union is S)
> Cheerfully — Complementary events (A and A')
> *Why it sticks:* a silly sailor story fixes the seven names in the order students are taught them.

### 9.2 Classical and axiomatic definitions of probability

**Definition.** **Classical definition:** if a random experiment has n(S) equally likely outcomes of which n(A) favour event A, then P(A) = n(A)/n(S). **Axiomatic definition (Kolmogorov):** a function P on events satisfying (i) P(A) >= 0; (ii) P(S) = 1; (iii) if A and B are mutually exclusive, P(A union B) = P(A) + P(B) (extended to any countable family).

**Key facts**
1. 0 <= P(A) <= 1; P(empty set) = 0; P(S) = 1.
2. P(A') = 1 - P(A).
3. If A is a subset of B then P(A) <= P(B) and P(B - A) = P(B) - P(A).
4. If outcomes are equally likely, probability is a ratio; if not (loaded coin) the axioms still apply.
5. Odds in favour of A are n(A) : n(A'); if the odds in favour are m : n then P(A) = m/(m + n).
6. Classical definition requires finite S and equally likely outcomes; the axiomatic definition does not.

**Worked example.** Two dice thrown: P(sum 7) = 6/36 = 1/6 (outcomes 16, 25, 34, 43, 52, 61). P(sum not 7) = 5/6.

**Common errors.** Using the classical definition when outcomes are not equally likely (e.g. "sum of two dice" outcomes 2 to 12 are not equally likely). Giving a probability above 1.

> **🧠 Mnemonic — the three axioms of probability**
> **"NNA"**
> N — Non-negative: P(A) >= 0
> N — Normed: P(S) = 1
> A — Additive: P(A union B) = P(A) + P(B) for exclusive events
> *Why it sticks:* the three letters name the three conditions in order.

### 9.3 Addition theorem

**Definition.** **Addition theorem:** for any events A and B, P(A union B) = P(A) + P(B) - P(A intersect B).

**Key facts**
1. For mutually exclusive A, B: P(A union B) = P(A) + P(B).
2. Three events: P(A union B union C) = P(A) + P(B) + P(C) - P(A intersect B) - P(B intersect C) - P(C intersect A) + P(A intersect B intersect C).
3. P(A union B) <= P(A) + P(B) (Boole's inequality).
4. P(neither A nor B) = 1 - P(A union B). P(exactly one of A, B) = P(A) + P(B) - 2 P(A intersect B).
5. P(A intersect B') = P(A) - P(A intersect B).

**Worked example.** One card drawn from 52: P(king or heart) = 4/52 + 13/52 - 1/52 = 16/52 = 4/13.

**Common errors.** Adding probabilities of overlapping events without subtracting the intersection. Ignoring the triple-intersection term in the three-event formula.

> **🧠 Mnemonic — inclusion-exclusion for three events**
> **"Singles minus Pairs plus Triple"**
> Singles — add P(A), P(B), P(C)
> Pairs — subtract the three pairwise intersections
> Triple — add back the triple intersection
> *Why it sticks:* signs alternate +, -, + as the overlaps get deeper.

### 9.4 Conditional probability and the multiplication theorem

**Definition.** The **conditional probability** of A given that B has occurred is P(A|B) = P(A intersect B)/P(B), where P(B) > 0.

**Rules**
1. **Multiplication theorem:** P(A intersect B) = P(A) P(B|A) = P(B) P(A|B).
2. For three events: P(A intersect B intersect C) = P(A) P(B|A) P(C|A intersect B).
3. P(A'|B) = 1 - P(A|B).
4. P(A union B | C) = P(A|C) + P(B|C) - P(A intersect B | C).
5. Drawing without replacement changes the probabilities after each draw; with replacement it does not.

**Worked example.** Two cards drawn without replacement from 52: P(both aces) = 4/52 x 3/51 = 12/2652 = 1/221. Two dice: given the sum is 8, P(at least one die is 6): sum-8 outcomes are 26, 35, 44, 53, 62 (5 outcomes); with a 6: 26 and 62 (2); so 2/5.

**Common errors.** Reversing the condition (P(A|B) is not P(B|A)). Using the same probability for the second draw in a without-replacement problem.

### 9.5 Independent events

**Definition.** Events A and B are **independent** if the occurrence of one does not affect the probability of the other, i.e. P(A intersect B) = P(A) P(B).

**Key facts**
1. If A and B are independent, so are A and B', A' and B, A' and B'.
2. Three events are **mutually independent** if P(A intersect B) = P(A)P(B), P(B intersect C) = P(B)P(C), P(A intersect C) = P(A)P(C) and P(A intersect B intersect C) = P(A)P(B)P(C). Pairwise independence alone is not enough.
3. Two mutually exclusive events with non-zero probabilities are never independent (P(A intersect B) = 0 but P(A)P(B) > 0).
4. For independent A, B: P(A union B) = 1 - P(A')P(B').
5. P(at least one of n independent events) = 1 - product of P(Ai').

**Worked example.** A coin and a die are tossed: P(H and 6) = 1/2 x 1/6 = 1/12. If P(A) = 1/2, P(B) = 1/3 and they are independent, P(A union B) = 1/2 + 1/3 - 1/6 = 2/3 (equivalently 1 - 1/2 x 2/3 = 2/3).

**Common errors.** Treating "mutually exclusive" as "independent" (they are almost opposite ideas). Assuming pairwise independence is enough for three events.

### 9.6 Bayes' theorem and its applications

**Definition.** Let E1, ..., En be mutually exclusive, exhaustive events (a **partition** of S) with P(Ei) > 0, and A any event with P(A) > 0. **Total probability:** P(A) = sum of P(Ei) P(A|Ei). **Bayes' theorem:** P(Ei|A) = P(Ei) P(A|Ei) / sum over j of P(Ej) P(A|Ej).

**Key facts**
1. P(Ei) are **prior** probabilities; P(A|Ei) the **likelihoods**; P(Ei|A) the **posterior** probabilities.
2. The posteriors sum to 1.
3. Derived from the multiplication theorem: P(Ei|A) = P(Ei intersect A)/P(A).
4. Typical applications: choosing a bag or urn then a ball; machines or factories producing defective items; medical tests.

**Worked example.** Bag I has 3 red and 4 black balls; bag II has 5 red and 6 black. A bag is chosen at random and a red ball drawn. Find P(it came from bag I). P(R) = 1/2 x 3/7 + 1/2 x 5/11 = 3/14 + 5/22 = 33/154 + 35/154 = 68/154. P(I|R) = (33/154)/(68/154) = 33/68.

**Common errors.** Forgetting that the denominator is the total probability of A, not just one term. Using P(A|Ei) in place of P(Ei|A).

> **🧠 Mnemonic — steps of a Bayes problem**
> **"Hypotheses, Prior, Likelihood, Total, Posterior"**
> Hypotheses — list the partition E1, E2, ...
> Prior — write P(Ei)
> Likelihood — write P(A|Ei)
> Total — sum P(Ei) P(A|Ei) for the denominator
> Posterior — divide the one you want by the total
> *Why it sticks:* a fixed five-step routine turns any word problem into a table.

---

## Unit 10 — Random Variables and Probability Distributions

### 10.1 Random variable and its probability distribution

**Definition.** A **random variable** X is a real-valued function defined on the sample space of a random experiment. It is **discrete** if it takes finitely many or countably many values. The **probability distribution** of X is the list of values x_i with their probabilities p_i = P(X = x_i).

**Key facts**
1. Conditions: p_i >= 0 for all i, and the sum of all p_i = 1.
2. The probability that X lies in a set is the sum of the p_i for the values in it.
3. The distribution is written as a table: x : x1, x2, ..., xn; P(X = x) : p1, p2, ..., pn.
4. Cumulative probability: F(x) = P(X <= x).

**Worked example.** Two coins tossed, X = number of heads: P(X = 0) = 1/4, P(X = 1) = 1/2, P(X = 2) = 1/4; the total is 1. P(at least one head) = P(X >= 1) = 3/4. Another: if P(X = x) = k x for x = 1, 2, 3, 4, then k(1 + 2 + 3 + 4) = 1 gives k = 1/10.

**Common errors.** A distribution whose probabilities do not add to 1. Assigning values to the wrong outcome in the sample space.

### 10.2 Mean and variance of a random variable

**Definition.** The **mean (expectation)** of X is E(X) = mu = sum x_i p_i. The **variance** is Var(X) = sigma^2 = sum (x_i - mu)^2 p_i = E(X^2) - [E(X)]^2, where E(X^2) = sum x_i^2 p_i. The **standard deviation** is sigma = sqrt(Var X).

**Rules**
1. E(aX + b) = a E(X) + b.
2. Var(aX + b) = a^2 Var(X).
3. Var(X) >= 0, with equality only for a constant.
4. E(X + Y) = E(X) + E(Y) for any random variables X, Y.

**Worked example.** (i) X = number of heads in two tosses: E(X) = 0(1/4) + 1(1/2) + 2(1/4) = 1; E(X^2) = 0 + 1/2 + 4/4 = 3/2; Var = 3/2 - 1 = 1/2. (ii) A fair die: E = (1 + 2 + ... + 6)/6 = 7/2; E(X^2) = 91/6; Var = 91/6 - 49/4 = 35/12.

**Common errors.** Computing Var as E(X)^2 instead of E(X^2) - [E(X)]^2. Forgetting to use probabilities (using a plain mean of the values).

> **🧠 Mnemonic — variance of a random variable**
> **"Expectation of the square minus square of the expectation"**
> E(X^2) — sum x^2 p
> [E(X)]^2 — square of the mean
> Var = first - second
> *Why it sticks:* the same subtraction as for a data set: mean of squares minus square of the mean.

### 10.3 The binomial distribution and its mean and variance

**Definition.** A **Bernoulli trial** has exactly two outcomes, success (probability p) and failure (probability q = 1 - p). In n independent trials, X = number of successes has the **binomial distribution** B(n, p): P(X = r) = nCr p^r q^(n-r), r = 0, 1, ..., n.

**Key facts**
1. The probabilities are the terms of (q + p)^n, so they add to 1.
2. Mean = n p; Variance = n p q; standard deviation = sqrt(n p q).
3. Mean > variance (since q < 1).
4. Derivation of the mean: sum r nCr p^r q^(n-r) = n p sum (n-1)C(r-1) p^(r-1) q^(n-r) = n p (q + p)^(n-1) = n p.
5. P(at least one success) = 1 - q^n.
6. Conditions: fixed number of trials, only two outcomes, independence, constant p.

**Worked example.** Six fair coins tossed: P(exactly 4 heads) = 6C4 (1/2)^6 = 15/64. P(at least one head) = 1 - 1/64 = 63/64. Mean = 3, variance = 1.5. If a binomial has mean 4 and variance 2: np = 4, npq = 2, so q = 1/2, p = 1/2, n = 8.

**Common errors.** Using the binomial when trials are not independent (drawing without replacement from a small lot) or p is not constant. Using nCr p^(n-r) q^r with the exponents swapped.

> **🧠 Mnemonic — when to use the binomial**
> **"BINS"**
> B — Binary outcomes (success / failure)
> I — Independent trials
> N — fixed Number of trials
> S — Same probability of success every trial
> *Why it sticks:* a bin collects n identical independent two-way trials.

### 10.4 The Poisson distribution and its mean and variance

**Definition.** A discrete random variable X has the **Poisson distribution** with parameter lambda > 0 if P(X = r) = e^(-lambda) lambda^r / r!, r = 0, 1, 2, ... It arises as the limit of B(n, p) when n is large, p is small and n p = lambda stays fixed, and models counts of rare events (misprints per page, calls per minute).

**Key facts**
1. The probabilities sum to 1: e^(-lambda) (1 + lambda + lambda^2/2! + ...) = e^(-lambda) e^(lambda) = 1.
2. Mean = lambda and variance = lambda (they are equal).
3. Derivation of the mean: sum r e^(-lambda) lambda^r / r! = lambda e^(-lambda) sum lambda^(r-1)/(r-1)! = lambda.
4. P(X >= 1) = 1 - e^(-lambda).
5. Recurrence: P(X = r + 1) = lambda/(r + 1) . P(X = r).

**Worked example.** Mean 3 (lambda = 3): P(X = 2) = e^(-3) x 9/2 = 4.5 x 0.0498 = 0.224 (approx). If lambda = 2, P(X = 0) = e^(-2) = 0.1353 (approx) and P(X >= 1) = 0.8647. If P(X = 1) = P(X = 2), then lambda = lambda^2/2, so lambda = 2.

> ⚠️ Unverified — numerical values of e^(-lambda) used above are decimals worked from standard values of e; the examination normally supplies the needed value, but that is not confirmed here.

**Common errors.** Using the Poisson distribution with a finite maximum number of events (use binomial). Forgetting that variance equals mean, so a given variance directly gives lambda.

> **🧠 Mnemonic — binomial versus Poisson**
> **"Binomial has n; Poisson has no n"**
> Binomial — mean np, variance npq, mean is larger than variance
> Poisson — one parameter lambda; mean = variance = lambda
> Poisson is the limit of binomial for large n, small p
> *Why it sticks:* Poisson needs only one number, binomial needs two (n and p).


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | the cycle of powers of i | 1 - i - (-1) - (-i) | i^0 = 1 — start at 1 on the right of the Argand plane; i^1 = i — rotate 90 degrees to the top; i^2 = -1 — rotate to the left; i^3 = -i — rotate to the bottom, then back to 1 |
| 2 | sign of cos, sin in each quadrant (to place the amplitude) | ASTC — "All Students Take Chocolate" | A — All positive in Q1; S — Sine positive in Q2; T — Tangent positive in Q3; C — Cosine positive in Q4 |
| 3 | loci in the Argand plane | "Clever People Easily Handle Rays" | C — Circle: /z - a/ = r; P — Perpendicular bisector: /z - a/ = /z - b/; E — Ellipse: sum of distances constant; H — Hyperbola: difference of distances constant; R — Ray: arg(z - a) = alpha |
| 4 | properties of the cube roots of unity | "One Plus Wo Plus Wo-Square is Zero; Wo-Cube is One" | 1 + w + w^2 = 0 — the three roots balance on the circle; w^3 = 1 — three rotations of 120 degrees return to start; w^2 = 1/w = conjugate of w |
| 5 | z and 1/z formulas for powers of sin/cos | "Z-plus is Cos, Z-minus is i-Sin" | z + 1/z = 2 cos t; z - 1/z = 2i sin t; z^n + 1/z^n = 2 cos nt; z^n - 1/z^n = 2i sin nt |
| 6 | discriminant and nature of roots | "Positive Two, Zero One, Negative None (real)" | D > 0 — two real roots; D = 0 — one repeated real root; D < 0 — no real root (a conjugate pair) |
| 7 | sign of a quadratic with a > 0 | "Greater goes Out, Less stays In" | f(x) > 0 — x lies outside the roots; f(x) < 0 — x lies between (inside) the roots |
| 8 | signs in the root-coefficient relations | "Minus, Plus, Minus, Plus" starting from the x^(n-1) coefficient | a1/a0 gives sum of roots with minus; a2/a0 gives sum of pairs with plus; a3/a0 gives sum of triples with minus; and so on alternating; the last is (-1)^n an/a0 for the product |
| 9 | Descartes' rule | "Count the Changes, Cut by Twos" | Count — sign changes in f(x) give the positive-root maximum; in f(-x) the negative; Cut — the true number may be that count, minus 2, minus 4, ... (never below 0) |
| 10 | choosing roots by the given progression | "Middle man first" | AP — a - d, a, a + d (sum gives the middle root); GP — a/r, a, a r (product gives the middle root); HP — reciprocals form an AP |
| 11 | which principle | "AND means Multiply, OR means Add" | AND — tasks one after another: multiply; OR — either-or alternatives: add |
| 12 | circular arrangements | "Fix one, arrange the rest" | Fix one object as the reference (it removes rotation): (n - 1)!; Flip allowed (necklace, garland) — divide by 2: (n - 1)!/2 |
| 13 | together vs not together | "Tie them to stay together; Total minus Tie to keep them apart" | Together — tie the objects into one block, count the block, then the order inside; Not together — Total arrangements minus the Tied (together) arrangements |
| 14 | permutation vs combination | "Combination = Committee (no order); Permutation = Position (order matters)" | Combination — Committee, handful, selection; Permutation — Position, queue, arrangement, code |
| 15 | groups of equal size | "Unlabelled equals divide by factorial of the number of equal groups" | Labelled / named groups — n!/(k!)^m; Unlabelled equal groups — also divide by m! |
| 16 | which term is which | "r plus one" | General term = T with index r + 1 (r goes from 0, the index counts from 1); Binomial coefficient is nCr with the same r |
| 17 | how to get the standard sums | "One for plus, minus-one for alternate, differentiate for r" | x = 1 — total sum 2^n; x = -1 — alternating sum 0, so even-sum equals odd-sum; differentiate then x = 1 — sums with r as a multiplier |
| 18 | sign pattern of the standard expansions | "Minus inside, Plus outside" | (1 - x)^(-n) — minus inside, all terms plus; (1 + x)^(-n) — plus inside, alternating signs |
| 19 | form of partial fractions by type of factor | "Numerator is one degree lower than its denominator factor" | linear factor (x - a): constant A over it; irreducible quadratic: linear Ax + B over it; repeated factor: one term for each power up to the repetition |
| 20 | shortcut variance formula | "Mean of the squares minus square of the mean" | Mean of the squares — (sum x^2)/n; Square of the mean — (x-bar)^2; Variance = first minus second |
| 21 | measures of dispersion | "Really Many Voters Support Candidates" (Range, Mean deviation, Variance, Standard deviation, Coefficient of variation) | R — Range: L - S; M — Mean deviation: average absolute deviation; V — Variance: mean squared deviation; S — Standard deviation: square root of variance; C — Coefficient of variation: sigma/mean x 100 |
| 22 | kinds of events | "Seven Idle Sailors Carry Empty Eggs Cheerfully" | Seven — Sure event (= S); Idle — Impossible event (empty set); Sailors — Simple event (one outcome); Carry — Compound event (several outcomes); Empty — mutually Exclusive events (no common outcome); Eggs — Exhaustive events (union is S); Cheerfully — Complementary events (A and A') |
| 23 | the three axioms of probability | "NNA" | N — Non-negative: P(A) >= 0; N — Normed: P(S) = 1; A — Additive: P(A union B) = P(A) + P(B) for exclusive events |
| 24 | inclusion-exclusion for three events | "Singles minus Pairs plus Triple" | Singles — add P(A), P(B), P(C); Pairs — subtract the three pairwise intersections; Triple — add back the triple intersection |
| 25 | steps of a Bayes problem | "Hypotheses, Prior, Likelihood, Total, Posterior" | Hypotheses — list the partition E1, E2, ...; Prior — write P(Ei); Likelihood — write P(A/Ei); Total — sum P(Ei) P(A/Ei) for the denominator; Posterior — divide the one you want by the total |
| 26 | variance of a random variable | "Expectation of the square minus square of the expectation" | E(X^2) — sum x^2 p; [E(X)]^2 — square of the mean; Var = first - second |
| 27 | when to use the binomial | "BINS" | B — Binary outcomes (success / failure); I — Independent trials; N — fixed Number of trials; S — Same probability of success every trial |
| 28 | binomial versus Poisson | "Binomial has n; Poisson has no n" | Binomial: mean np, variance npq, mean larger than variance; Poisson: one parameter lambda, mean = variance = lambda; Poisson is the limit of binomial for large n, small p |

---

## Sources

- Parent syllabus: `../TS_Class-12_Science-PCM.md`, section 4.1 (Mathematics Paper IIA).
- Telugu Akademi, Intermediate Second Year Mathematics IIA (TGBIE prescribed textbook): chapter structure as reported in the parent syllabus file.
- TS Board Solutions, Maths 2A study material (principal source cited by the parent syllabus for the chapter structure); CollegeDekho TS Intermediate Mathematics syllabus (corroboration).
- Standard results (De Moivre, Vieta, Descartes' rule, binomial theorem, Bayes, binomial and Poisson distributions) are textbook content; worked examples were computed and checked by substitution for these notes.
