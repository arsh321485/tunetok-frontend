---
notes_for: school|TS|Class-12|Science-PCM
board: TGBIE (Telangana State Board of Intermediate Education)
level: Class 12 / Intermediate Second Year (Senior Secondary / Board)
subject: Mathematics IIB
textbook: Telugu Akademi Intermediate Second Year Mathematics IIB
session: 2026-27
mnemonic_count: 30
last_written: 2026-10-20
---

# Telangana (TGBIE) Class 12 — Mathematics Paper IIB (Coordinate Geometry and Calculus): Complete Study Notes

*Based on the syllabus in `../TS_Class-12_Science-PCM.md` (section 4.2) · Textbook: Telugu Akademi Intermediate Second Year Mathematics IIB*

## How to use these notes

The eight units follow the syllabus chapter order: Circle, System of Circles, Parabola, Ellipse, Hyperbola, Integration, Definite Integrals, Differential Equations. Every sub-topic named in the syllabus has its own `###` heading with a definition, key facts, formulas in plain text, a worked example, common errors and, wherever a list, sequence or classification exists, a brain-icon mnemonic that is decoded straight away. All mnemonics are collected in the **§ Mnemonics Master List** at the end.

Notation: `x1` means x subscript 1; `^` means power; `sqrt(...)` is a square root; `S11` is S evaluated at (x1, y1). Throughout, `S = x^2 + y^2 + 2gx + 2fy + c`.

> ⚠️ Unverified — The eight chapter titles are confirmed from the Telugu Akademi contents; the sub-topic split is the standard treatment reported by the parent syllabus file and not confirmed against a TGBIE notification. TGBIE is reported to have trimmed topics in Mathematics for 2026-27, but no source identifies which; these notes therefore cover the full standard content, and you should check your textbook edition for omitted items. No unit-wise marks weightage is published, so none is stated.

---

## Unit 1 — Circle

### 1.1 Equation of a circle — standard, general, centre-radius, diameter and parametric forms

**Definition.** A **circle** is the locus of a point that moves in a plane so that its distance from a fixed point (the **centre**) is constant (the **radius**).

**Key facts**
1. Standard form (centre at origin): x^2 + y^2 = r^2.
2. Centre-radius form: (x - h)^2 + (y - k)^2 = r^2, centre (h, k).
3. General form: x^2 + y^2 + 2gx + 2fy + c = 0, centre (-g, -f), radius r = sqrt(g^2 + f^2 - c). It is real only if g^2 + f^2 - c > 0; equals a point circle if = 0.
4. Diameter form: if A(x1, y1) and B(x2, y2) are ends of a diameter, the circle is (x - x1)(x - x2) + (y - y1)(y - y2) = 0.
5. Parametric form: centre (h, k), radius r: x = h + r cos(theta), y = k + r sin(theta), 0 <= theta < 2 pi. For x^2 + y^2 = r^2 the point is (r cos(theta), r sin(theta)).
6. Conditions for a second-degree equation ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0 to be a circle: a = b (non-zero) and h = 0.

**Rules / formulas.** Circle through three non-collinear points: substitute each into the general form and solve for g, f, c. Circle touching the x-axis with centre (h, k): radius |k|.

**Worked example.** Find centre and radius of x^2 + y^2 - 6x + 4y - 12 = 0, and the circle on the join of A(1, 2), B(5, 4) as diameter.
Here 2g = -6, 2f = 4, so g = -3, f = 2, c = -12. Centre = (-g, -f) = (3, -2). r = sqrt(9 + 4 + 12) = sqrt(25) = 5.
Diameter circle: (x - 1)(x - 5) + (y - 2)(y - 4) = 0, i.e. x^2 - 6x + 5 + y^2 - 6y + 8 = 0, so x^2 + y^2 - 6x - 6y + 13 = 0.

**Common errors**
- Writing the centre as (g, f) instead of (-g, -f).
- Forgetting that the coefficient of x is 2g, so g is half of it.
- Dropping the "-c" sign: r^2 = g^2 + f^2 - c, not + c.
- Applying the general form before making coefficients of x^2 and y^2 equal to 1.

> **🧠 Mnemonic — centre and radius from the general form**
> **MINUS-G MINUS-F, ROOT G-F-C**
> Minus-g, minus-f — centre = (-g, -f)
> Root — radius = sqrt( g^2 + f^2 - c )
> *Why it sticks:* the centre "opposes" the signs you see in the equation, while the radius takes the squares and subtracts the loner c.

### 1.2 Position of a point relative to a circle

**Definition.** For a circle S = 0 and a point P(x1, y1), the **position of P** is decided by the sign of S11 = x1^2 + y1^2 + 2g x1 + 2f y1 + c.

**Key facts**
1. S11 > 0: P is outside the circle.
2. S11 = 0: P lies on the circle.
3. S11 < 0: P is inside the circle.
4. Equivalent test: compare distance d = CP from centre with radius r (d > r outside, d = r on, d < r inside).
5. Greatest and least distance from an outside point P to the circle are d + r and d - r.

**Worked example.** Position of (4, 3) with respect to x^2 + y^2 - 2x - 4y - 4 = 0.
S11 = 16 + 9 - 8 - 12 - 4 = 1 > 0, so the point is outside. Check: centre (1, 2), r = 3, d = sqrt(9 + 1) = sqrt(10) = 3.16 > 3. Yes.

**Common errors**
- Using a circle equation not in the form "= 0" with RHS moved; S11 must be computed from the form with zero on the right.
- Using x^2 + y^2 = r^2 and forgetting to subtract r^2.

> **🧠 Mnemonic — sign of S11**
> **PO – ZO – NI**
> PO — Positive = Outside
> ZO — Zero = On
> NI — Negative = Inside
> *Why it sticks:* three syllables in the order of the three signs +, 0, -.

### 1.3 Power of a point

**Definition.** The **power of a point** P(x1, y1) with respect to the circle S = 0 is S11. Geometrically, for any secant through P meeting the circle at A and B, PA × PB = S11 (signed).

**Key facts**
1. Power is positive outside, zero on, negative inside.
2. For an outside point, power = (length of tangent)^2.
3. Power = d^2 - r^2 where d is the distance from the centre.
4. Power of the centre itself = -r^2.

**Worked example.** Power of (1, 2) with respect to x^2 + y^2 - 4x - 6y + 9 = 0: S11 = 1 + 4 - 4 - 12 + 9 = -2. Negative, so the point is inside; any chord through it is divided into segments with product 2.

**Common errors**
- Calling power "length"; power can be negative.
- Mixing the sign when the point is inside (use absolute value only for the product of lengths).

### 1.4 Tangent and normal

**Definition.** A **tangent** to a circle at a point is the line meeting the circle at exactly one point (coincident intersections); the **normal** at that point is the line through it perpendicular to the tangent and passes through the centre.

**Key facts**
1. Tangent at P(x1, y1) on S = 0: x x1 + y y1 + g(x + x1) + f(y + y1) + c = 0 (written S1 = 0).
2. For x^2 + y^2 = a^2: tangent is x x1 + y y1 = a^2; normal is x y1 - y x1 = 0.
3. Normal at (x1, y1) on general circle: (y - y1)(x1 + g) = (x - x1)(y1 + f).
4. Slope form for x^2 + y^2 = a^2: y = mx ± a sqrt(1 + m^2).
5. Tangent at parameter theta: x cos(theta) + y sin(theta) = a.
6. Line y = mx + c touches x^2 + y^2 = a^2 iff c^2 = a^2(1 + m^2); line lx + my + n = 0 touches iff n^2 = a^2(l^2 + m^2). In general: distance from centre to the line = radius.

**Worked example.** Tangent and normal to x^2 + y^2 = 25 at (3, 4): tangent 3x + 4y = 25; normal (using x y1 - y x1 = 0) is 4x - 3y = 0. Tangents of slope 3/4: y = (3/4)x ± 5 sqrt(1 + 9/16) = (3/4)x ± 25/4, i.e. 3x - 4y ± 25 = 0.

> **🧠 Mnemonic — replacement rule (T = 0 rule) for tangent at a point**
> **SQUARE-SPLIT, LINEAR-HALF, XY-CROSS**
> Square-split — x^2 becomes x x1, y^2 becomes y y1
> Linear-half — 2gx becomes g(x + x1), 2fy becomes f(y + y1)
> XY-cross — 2hxy becomes h(x y1 + x1 y)
> Constant stays — c stays c
> *Why it sticks:* one square is "split" into two letters, one linear term is "halved" into two; the same rule works for every conic.

**Common errors**
- Using the tangent formula at a point that is not on the circle (then S1 = 0 is the polar).
- For tangent from slope, forgetting the ± sign (two parallel tangents).
- Sign slips in the normal's slope: normal slope = -1/(tangent slope).

### 1.5 Length of the tangent

**Definition.** The **length of the tangent** from an external point P(x1, y1) to S = 0 is the distance from P to the point of contact.

**Rules / formulas.** L = sqrt(S11) = sqrt(x1^2 + y1^2 + 2g x1 + 2f y1 + c). For x^2 + y^2 = a^2: L = sqrt(x1^2 + y1^2 - a^2).

**Key facts**
1. Two tangents can be drawn from an outside point, equal in length.
2. The condition S11 > 0 is required; L = 0 for a point on the circle.
3. Locus of point whose tangent length to circle is constant k: a concentric circle.

**Worked example.** From (7, 1) to x^2 + y^2 = 25: S11 = 49 + 1 - 25 = 25, so L = 5.

**Common errors**
- Forgetting the square root (answering S11).
- Applying it to an interior point (S11 negative).

### 1.6 Chord of contact

**Definition.** The **chord of contact** of P(x1, y1) is the chord joining the two points where the tangents from P touch the circle.

**Key facts**
1. Equation: S1 = 0, i.e. x x1 + y y1 + g(x + x1) + f(y + y1) + c = 0 (same form as the tangent formula).
2. Length of chord of contact = 2 r L / sqrt(r^2 + L^2), where L is the tangent length.
3. Area of the triangle formed by the tangents and the chord = r L^3 / (r^2 + L^2).
4. The chord of contact is perpendicular to CP.

**Worked example.** Chord of contact of (7, 1) with respect to x^2 + y^2 = 25: 7x + y = 25. Length: L = 5, r = 5, so 2·5·5/sqrt(25 + 25) = 50/(5 sqrt 2) = 5 sqrt 2. Check: distance of origin from chord = 25/sqrt(50) = 5/sqrt 2; half chord = sqrt(25 - 12.5) = 5/sqrt 2; full chord = 5 sqrt 2. Yes.

**Common errors**
- Treating the chord of contact formula as valid for an inside point (it then gives the polar, not a real chord of contact).
- Using the tangent length for the chord length.

### 1.7 Pole and polar

**Definition.** The **polar** of a point P (the **pole**) with respect to a circle is the line S1 = 0 (the chord of contact when P is outside).

**Key facts**
1. Polar of (x1, y1) w.r.t. x^2 + y^2 = a^2: x x1 + y y1 = a^2.
2. Pole of lx + my + n = 0 w.r.t. x^2 + y^2 = a^2: (-l a^2 / n, -m a^2 / n).
3. Pole of lx + my + n = 0 w.r.t. S = 0 is found by comparing with the polar equation.
4. If P is on the circle, polar = tangent; if P is inside, polar lies outside the circle.
5. Polar of the centre is the line at infinity; the pole of any diameter is at infinity (direction perpendicular).
6. Polar is perpendicular to the line joining centre and pole.

**Worked example.** Pole of x + 2y - 5 = 0 w.r.t. x^2 + y^2 = 25: l = 1, m = 2, n = -5, so pole = (-25/(-5), -50/(-5)) = (5, 10). Check: polar of (5, 10) is 5x + 10y = 25, i.e. x + 2y = 5. Yes.

> **🧠 Mnemonic — one equation, three names**
> **TCP: Tangent, Chord of contact, Polar**
> T — Tangent when the point is on the circle
> C — Chord of contact when the point is outside
> P — Polar for any point
> *Why it sticks:* the same line S1 = 0 changes its name only with the position of the point.

**Common errors**
- Forgetting the pole formula needs the equation in the form lx + my + n = 0 with n on the same side.
- Dividing by n = 0 (a line through the centre has its pole at infinity).

### 1.8 Conjugate points and lines

**Definition.** Two points are **conjugate points** w.r.t. a circle if each lies on the polar of the other. Two lines are **conjugate lines** if the pole of one lies on the other.

**Key facts**
1. Points P(x1, y1) and Q(x2, y2) are conjugate w.r.t. S = 0 iff S12 = x1 x2 + y1 y2 + g(x1 + x2) + f(y1 + y2) + c = 0.
2. For x^2 + y^2 = a^2: x1 x2 + y1 y2 = a^2.
3. Lines l1 x + m1 y + n1 = 0 and l2 x + m2 y + n2 = 0 are conjugate w.r.t. x^2 + y^2 = a^2 iff a^2(l1 l2 + m1 m2) = n1 n2.
4. Conjugacy is symmetric.
5. If P lies on the polar of Q then Q lies on the polar of P; hence the polar of a point P passes through every point conjugate to P.

**Worked example.** Points (1, 2) and (5, 10) w.r.t. x^2 + y^2 = 25: 1·5 + 2·10 = 25 = a^2, so they are conjugate. Lines x + y - 5 = 0 and x - y = 0: a^2(l1 l2 + m1 m2) = 25(1 - 1) = 0 and n1 n2 = (-5)(0) = 0. So they are conjugate. Check: pole of x + y = 5 is (5, 5), which lies on x = y.

**Common errors**
- Using S11 formula instead of the mixed S12.
- Confusing "conjugate lines" condition with "perpendicular lines" condition.

### 1.9 Angle between two circles and the condition for orthogonality

**Definition.** The **angle between two intersecting circles** is the angle between their tangents at a common point (equal to the angle between the radii at that point, or its supplement). Two circles are **orthogonal** if this angle is 90 degrees.

**Rules / formulas**
For circles S1 = x^2 + y^2 + 2g1 x + 2f1 y + c1 = 0 and S2 similarly, with radii r1, r2 and distance between centres d:
- cos(theta) = |r1^2 + r2^2 - d^2| / (2 r1 r2) = |c1 + c2 - 2g1 g2 - 2f1 f2| / (2 sqrt(g1^2 + f1^2 - c1) sqrt(g2^2 + f2^2 - c2)).
- Orthogonality: d^2 = r1^2 + r2^2, equivalent to 2g1 g2 + 2f1 f2 = c1 + c2.
- Touching: d = r1 + r2 (external) or d = |r1 - r2| (internal).

**Worked example.** Show x^2 + y^2 - 4x - 6y + 9 = 0 and x^2 + y^2 + 2x + 2y - 19 = 0 are orthogonal.
g1 = -2, f1 = -3, c1 = 9; g2 = 1, f2 = 1, c2 = -19. 2g1 g2 + 2f1 f2 = -4 - 6 = -10; c1 + c2 = -10. Equal, so orthogonal.

> **🧠 Mnemonic — orthogonality condition**
> **TWICE-GG, TWICE-FF = SUM-OF-Cs**
> Twice-gg — 2 g1 g2
> Twice-ff — 2 f1 f2
> Sum-of-Cs — c1 + c2
> *Why it sticks:* the left side collects the "cross" terms, the right side the constants; the condition is just d^2 = r1^2 + r2^2 rewritten.

**Common errors**
- Writing 2g1g2 + 2f1f2 = c1 - c2.
- Forgetting the absolute value, leading to an obtuse angle.
- Using the condition for circles not in the form with unit coefficient of x^2 and y^2.

---

## Unit 2 — System of Circles

### 2.1 Angle between two intersecting circles

**Definition.** The **angle of intersection** of two circles is the angle between the tangents at a common point, equal to the angle between radii drawn to that point (or its supplement).

**Key facts**
1. In triangle C1 P C2 with sides r1, r2, d: cos(angle C1 P C2) = (r1^2 + r2^2 - d^2)/(2 r1 r2) (cosine rule).
2. The angle between the circles is taken as the acute angle (hence the modulus).
3. Two circles that do not intersect have no angle of intersection (|r1 - r2| < d < r1 + r2 is required).
4. At both intersection points the angle is the same.

**Rules / formulas.** cos(theta) = |c1 + c2 - 2g1 g2 - 2f1 f2| / (2 r1 r2).

**Worked example.** Circles x^2 + y^2 = 4 and x^2 + y^2 - 4x = 0 (centre (2, 0), r2 = 2). r1 = 2, r2 = 2, d = 2. cos(theta) = |4 + 4 - 4|/(2·2·2) = 1/2, so theta = 60 degrees.

**Common errors**
- Applying the cosine rule with d^2 on the wrong side (sign).
- Computing d wrongly: d^2 = (g1 - g2)^2 + (f1 - f2)^2 (differences of the centre coordinates).

### 2.2 Radical axis of two circles and its properties

**Definition.** The **radical axis** of two circles is the locus of a point whose powers with respect to the two circles are equal.

**Rules / formulas.** For S1 = 0 and S2 = 0 (both with unit coefficients of x^2 and y^2), the radical axis is S1 - S2 = 0, i.e. 2(g1 - g2)x + 2(f1 - f2)y + (c1 - c2) = 0.

**Key facts**
1. It is a straight line perpendicular to the line of centres.
2. If the circles intersect, the radical axis is the common chord; if they touch, it is the common tangent at the point of contact.
3. From any point on the radical axis outside the circles, the tangent lengths to the two circles are equal.
4. The midpoint of a direct common tangent lies on the radical axis (it bisects the common tangents).
5. The radical axis of two concentric circles does not exist (parallel lines at infinity).
6. Radical axis of S = 0 and a point circle is obtained by the same subtraction.

**Worked example.** Radical axis of x^2 + y^2 - 4x - 6y + 9 = 0 and x^2 + y^2 + 2x + 2y - 19 = 0: subtract: -6x - 8y + 28 = 0, i.e. 3x + 4y = 14. Slope -3/4; centres (2, 3), (-1, -1): slope of line of centres = 4/3. Product of slopes = -1. Perpendicular, confirmed.

> **🧠 Mnemonic — properties of the radical axis**
> **PEC: Perpendicular, Equal tangents, Common chord**
> P — Perpendicular to the line of centres
> E — Equal tangent lengths from any point on it
> C — Common chord for intersecting circles (common tangent for touching ones)
> *Why it sticks:* "PEC" sounds like a muscle - the radical axis is the "strong line" between the circles.

**Common errors**
- Subtracting when the coefficients of x^2 and y^2 are not equal to 1; normalise first.
- Taking the radical axis as the line of centres (it is perpendicular to it).

### 2.3 Radical centre

**Definition.** The **radical centre** of three circles (centres non-collinear) is the point of concurrency of the three radical axes taken in pairs.

**Key facts**
1. The three radical axes S1 - S2 = 0, S2 - S3 = 0, S3 - S1 = 0 are concurrent since their equations add to zero.
2. The radical centre has equal power with respect to all three circles.
3. If the centres are collinear the radical axes are parallel and there is no radical centre (finite).
4. If the radical centre lies outside, the tangent lengths from it to the three circles are equal.
5. The circle with the radical centre as centre and the common tangent length as radius cuts all three circles orthogonally.

**Worked example.** Circles S1: x^2 + y^2 - 4 = 0; S2: x^2 + y^2 - 4x = 0; S3: x^2 + y^2 - 4y = 0 (each of radius 2, with centres (0, 0), (2, 0), (0, 2)). S1 - S2: 4x - 4 = 0 so x = 1. S1 - S3: 4y - 4 = 0 so y = 1. Radical centre (1, 1). Power = 1 + 1 - 4 = -2 (inside - radical centre is inside S1). Check with S2: 1 + 1 - 4 = -2. Same. Check with S3: 1 + 1 - 4 = -2. Same.

**Common errors**
- Solving only two axes but not verifying the third when the question asks for a check.
- Forgetting that collinear centres give no radical centre.

### 2.4 The circle orthogonal to given circles

**Definition.** A circle that cuts every circle of a given set at right angles is **orthogonal** to the set.

**Key facts**
1. For three circles with non-collinear centres and radical centre R outside all of them, there is exactly one orthogonal circle: centre R, radius = sqrt(power of R) (the tangent length).
2. If the radical centre is inside the circles, no real orthogonal circle exists.
3. A circle orthogonal to two given circles has its centre on their radical axis.
4. To find a circle x^2 + y^2 + 2gx + 2fy + c = 0 orthogonal to S1 and S2, apply 2g g1 + 2f f1 = c + c1 and 2g g2 + 2f f2 = c + c2.
5. For orthogonality to the circle through three given points, use the three orthogonality equations in g, f, c.

**Worked example.** Find circles x^2 + y^2 + 2gx + 2fy + c = 0 orthogonal to both x^2 + y^2 = 4 and x^2 + y^2 - 4x = 0. Condition with first circle (g1 = f1 = 0, c1 = -4): 0 = c - 4, so c = 4. With second (g2 = -2, f2 = 0, c2 = 0): 2g(-2) + 0 = c + 0, so -4g = 4, g = -1. Circle: x^2 + y^2 - 2x + 2f y + 4 = 0 for any f - a family (coaxal) as expected since only two circles were given.

**Common errors**
- Using orthogonality condition with sign errors on c.
- Assuming a unique orthogonal circle with only two given circles (it is a family).

### 2.5 The family of circles through the intersection of two circles

**Definition.** A **family (pencil, coaxal system) of circles** through the intersection of S1 = 0 and S2 = 0 is S1 + lambda S2 = 0, lambda ≠ -1.

**Key facts**
1. For lambda = -1 it degenerates to the radical axis (a line).
2. The family of circles through the intersection of circle S = 0 and line L = 0 is S + lambda L = 0.
3. The family of circles touching S = 0 at the point (x1, y1): S + lambda (tangent at that point) = 0; this includes the case of the point circle.
4. All members have a common radical axis and centres on one line.
5. To fix lambda, use one more condition (a point through which the circle passes, or a centre on a line).

**Worked example.** Find the circle through the intersection of x^2 + y^2 = 4 and the line x + y = 2 that also passes through the origin. Writing S + lambda L = 0 with S = x^2 + y^2 - 4, L = x + y - 2, the origin gives (0 + 0 - 4) + lambda(-2) = 0, so lambda = -2. Equation: x^2 + y^2 - 4 - 2(x + y - 2) = 0 i.e. x^2 + y^2 - 2x - 2y = 0. Check: it passes through the origin and through (2, 0) and (0, 2), which lie on both the circle x^2 + y^2 = 4 and the line.

**Common errors**
- Writing S1 + lambda S2 = 0 when the circles are not in the form with unit coefficients (the pencil is still valid but the degenerate value changes).
- Forgetting the exceptional value lambda = -1.

> **🧠 Mnemonic — circle pencils**
> **S + λ·(something) = 0**
> S + λ S' — circle through the intersection of two circles
> S + λ L — circle through the intersection of a circle and a line
> S + λ T — circle touching a given circle at a given point (T = tangent there)
> *Why it sticks:* the family is always "the circle plus a multiple of whatever it must pass through".

---

## Unit 3 — Parabola

### 3.1 Conic sections and the focus-directrix definition

**Definition.** A **conic** is the locus of a point P that moves in a plane so that the ratio of its distance from a fixed point S (the **focus**) to its distance from a fixed line (the **directrix**) is a constant e (the **eccentricity**): SP/PM = e.

**Key facts**
1. e < 1: ellipse; e = 1: parabola; e > 1: hyperbola.
2. They are plane sections of a double cone: ellipse (oblique cut, closed), parabola (cut parallel to a generator), hyperbola (cut meeting both nappes). A circle is the case e = 0 (cut perpendicular to the axis).
3. Degenerate conics arise when the plane passes through the vertex: a point, a line or a pair of lines.
4. The focus must not lie on the directrix.
5. General second-degree equation ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0 represents a conic; the discriminant h^2 - ab decides: h^2 - ab < 0 ellipse, = 0 parabola, > 0 hyperbola (non-degenerate case).

**Worked example.** Locus of P with distance from (2, 0) equal to its distance from x = -2: (x - 2)^2 + y^2 = (x + 2)^2, which gives y^2 = 8x, a parabola (e = 1).

> **🧠 Mnemonic — type of conic by eccentricity**
> **E – P – H = Less – Just – Hyper**
> E — Ellipse: e is less than 1
> P — Parabola: e is just 1
> H — Hyperbola: e is hyper (greater than 1)
> *Why it sticks:* the letters E, P, H appear in the same order as the numbers on the number line.

**Common errors**
- Assuming the parabola has two foci or two directrices (only the ellipse and hyperbola do).
- Taking e = 0 for the parabola.

### 3.2 Standard equation of the parabola and its forms

**Definition.** A **parabola** is the locus of a point equidistant from a fixed point (focus) and a fixed line (directrix) not through it.

**Rules / formulas.** Four standard forms (a > 0):

| Equation | Focus | Directrix | Axis | Opens |
|---|---|---|---|---|
| y^2 = 4ax | (a, 0) | x = -a | x-axis | right |
| y^2 = -4ax | (-a, 0) | x = a | x-axis | left |
| x^2 = 4ay | (0, a) | y = -a | y-axis | up |
| x^2 = -4ay | (0, -a) | y = a | y-axis | down |

**Key facts**
1. Vertex is at the origin; the vertex is the midpoint of the focus and the foot of the directrix on the axis.
2. Latus rectum: the focal chord perpendicular to the axis; length 4a; ends (a, ±2a) for y^2 = 4ax; its equation is x = a.
3. Focal distance of P(x1, y1) on y^2 = 4ax is x1 + a.
4. Parabola with vertex (h, k) and axis parallel to x-axis: (y - k)^2 = 4a(x - h).
5. A parabola with axis parallel to a coordinate axis has the form x = Ay^2 + By + C or y = Ax^2 + Bx + C.

**Worked example.** For y^2 = 12x: 4a = 12, a = 3. Focus (3, 0), directrix x = -3, LR = 12, ends of the latus rectum (3, ±6).

> **🧠 Mnemonic — which way does it open?**
> **THE SQUARED LETTER IS NOT THE AXIS**
> y^2 = ... — the parabola opens along the x-axis (the other letter)
> x^2 = ... — the parabola opens along the y-axis
> +4a — opens toward the positive side; -4a — toward the negative side
> *Why it sticks:* the squared variable is "busy" being squared, so the curve runs along the other axis.

**Common errors**
- Reading a from y^2 = 4ax as the coefficient itself (it is coefficient/4).
- Placing the directrix on the same side as the focus.

### 3.3 Parametric equations of the parabola

**Definition.** Any point on y^2 = 4ax can be written as P(t) = (a t^2, 2 a t), where t is the **parameter**.

**Key facts**
1. For x^2 = 4ay: (2 a t, a t^2).
2. t = 0 gives the vertex; t = 1 gives the end (a, 2a) of the latus rectum.
3. The chord joining t1 and t2 has equation 2x - (t1 + t2) y + 2 a t1 t2 = 0.
4. A chord joining t1 and t2 passes through the focus iff t1 t2 = -1 (focal chord); then the other end is t2 = -1/t1.
5. The slope of the chord = 2/(t1 + t2).

**Worked example.** On y^2 = 8x (a = 2) the point with t = 3 is (2·9, 2·2·3) = (18, 12). Check: 144 = 8·18 = 144. The other end of the focal chord through it is at t = -1/3: (2/9, -4/3).

> **🧠 Mnemonic — parabola parameter point and focal chord**
> **"A-T-SQUARE, TWO-A-T" and "t TIMES t-dash = MINUS ONE"**
> a t^2 — x-coordinate: a times t squared
> 2 a t — y-coordinate: two a t
> t1 t2 = -1 — the two ends of a focal chord
> *Why it sticks:* the coordinates are read aloud as the rhythm "at-square, two-at"; and a focal chord "flips" the parameter to its negative reciprocal.

**Common errors**
- Putting 2at in x and at^2 in y.
- Using t1 t2 = 1 for a focal chord.

### 3.4 Tangent and normal to the parabola

**Definition.** The **tangent** at a point is the line touching the parabola there; the **normal** is the line perpendicular to the tangent at the point of contact.

**Rules / formulas** (parabola y^2 = 4ax)
- Tangent at (x1, y1): y y1 = 2a(x + x1).
- Tangent at t: t y = x + a t^2.
- Normal at (x1, y1): y - y1 = -(y1/(2a)) (x - x1).
- Normal at t: y + t x = 2 a t + a t^3.
- Slope form tangent: y = m x + a/m (m ≠ 0); slope form normal: y = m x - 2 a m - a m^3.
- Tangents at t1 and t2 meet at (a t1 t2, a (t1 + t2)).

**Key facts**
1. Tangent at the vertex is x = 0 (the y-axis).
2. Subtangent = 2 x1; subnormal = 2a (constant).
3. Tangents at the ends of a focal chord are perpendicular and meet on the directrix.
4. Up to three normals can be drawn from a point to a parabola.

**Worked example.** For y^2 = 12x at t = 2: the point is (12, 12). Tangent: 2y = x + 12; check by the T = 0 rule: 12y = 6(x + 12), the same. Normal: y + 2x = 12 + 24 = 36, i.e. 2x + y = 36. The point satisfies it: 24 + 12 = 36.

**Common errors**
- Using the ellipse tangent formula by mistake.
- Writing the normal slope as +t instead of -t in the form y = -t x + ...
- Forgetting that normal in slope form carries the cube term.

### 3.5 Conditions for a line to be a tangent

**Definition.** A line is a tangent to the parabola iff substituting it into the equation gives a quadratic with equal roots (discriminant zero).

**Rules / formulas** (y^2 = 4ax)
- Line y = m x + c is a tangent iff c = a/m, and the point of contact is (a/m^2, 2a/m).
- Line l x + m y + n = 0 is a tangent iff a m^2 = l n.
- For the parabola x^2 = 4ay: y = m x + c is a tangent iff c = -a m^2.

**Key facts**
1. For given slope m there is only one tangent to y^2 = 4ax (unlike the circle, ellipse, hyperbola which have two).
2. From an external point (x1, y1), two tangents exist; they are real when S11 > 0.
3. Chord of contact of (x1, y1): y y1 = 2a(x + x1) (the T = 0 form).
4. Pair of tangents from (x1, y1): S S11 = T^2.

**Worked example.** For which c is y = x + c tangent to y^2 = 8x? a = 2, m = 1, so c = a/m = 2. Check: substitute y = x + 2: (x + 2)^2 = 8x, so x^2 - 4x + 4 = 0, (x - 2)^2 = 0. Equal roots, confirmed.

> **🧠 Mnemonic — tangency conditions, all four conics**
> **CPEH: c-squared, c-equals, plus, minus**
> Circle x^2 + y^2 = a^2 — c^2 = a^2 (1 + m^2)
> Parabola y^2 = 4ax — c = a/m
> Ellipse — c^2 = a^2 m^2 + b^2 (plus)
> Hyperbola — c^2 = a^2 m^2 - b^2 (minus)
> *Why it sticks:* ellipse is "plus" (it adds, closed curve), hyperbola is "minus" (it subtracts, open curve); the parabola is the odd one with c = a/m.

**Common errors**
- Applying c = a/m to x^2 = 4ay.
- Forgetting that m = 0 (horizontal line) is not tangent to y^2 = 4ax.

### 3.6 Properties of the parabola

**Definition.** The **focal chord** is a chord through the focus; the **focal distance** of a point is its distance from the focus.

**Key facts**
1. Focal distance of P(at^2, 2at) is a(1 + t^2) = a t^2 + a.
2. Length of focal chord with parameters t and -1/t: a (t + 1/t)^2; minimum is 4a (the latus rectum).
3. For a focal chord, 1/SP + 1/SQ = 1/a (the semi-latus rectum is the harmonic mean of the segments).
4. The foot of the perpendicular from the focus to any tangent lies on the tangent at the vertex (x = 0).
5. Reflection property: a ray parallel to the axis reflects through the focus; the tangent at P bisects the angle between the focal radius SP and the line through P parallel to the axis.
6. The circle on a focal chord as diameter touches the directrix.
7. The director circle of the parabola degenerates into the directrix.

**Worked example.** Focal chord of y^2 = 4x (a = 1) with t = 2 at one end: other end t = -1/2. Length = a (t + 1/t)^2 = (2 + 1/2)^2 = 25/4. Check: ends (4, 4) and (1/4, -1); distance via focal distances: (4 + 1) + (1/4 + 1) = 25/4. Yes.

**Common errors**
- Using the latus rectum length (4a) for every focal chord.
- Forgetting that "tangents at ends of focal chord meet on the directrix" holds only for focal chords.

---

## Unit 4 — Ellipse

### 4.1 Standard equation of the ellipse and its properties

**Definition.** An **ellipse** is the locus of a point P such that SP/PM = e with 0 < e < 1 (S the focus, PM the perpendicular to the directrix). Equivalently, the sum of the distances of P from two fixed points (foci) is constant, SP + S'P = 2a.

**Key facts**
1. Standard equation (centre at origin, major axis along x-axis): x^2/a^2 + y^2/b^2 = 1, with a > b > 0 and b^2 = a^2 (1 - e^2).
2. Vertices (±a, 0); major axis length 2a; minor axis length 2b with ends (0, ±b).
3. Centre is the midpoint of the foci; the curve is symmetric about both axes.
4. If b > a, the major axis lies along the y-axis (foci on the y-axis).
5. If the centre is (h, k): (x - h)^2/a^2 + (y - k)^2/b^2 = 1.
6. A point (x1, y1) is inside, on or outside according as x1^2/a^2 + y1^2/b^2 - 1 is negative, zero or positive.
7. The ellipse lies within the rectangle |x| <= a, |y| <= b.

**Rules / formulas.** Focal distances of P(x1, y1): SP = a - e x1, S'P = a + e x1; their sum is 2a.

**Worked example.** Find the equation of the ellipse with foci (±3, 0) and sum of focal distances 10. 2a = 10, so a = 5; ae = 3 gives e = 3/5; b^2 = a^2 - (ae)^2 = 25 - 9 = 16. Equation x^2/25 + y^2/16 = 1.

**Common errors**
- Writing b^2 = a^2 + (ae)^2 (that is the hyperbola).
- Taking the larger denominator as b^2 (a^2 is always the larger one when the major axis is along x).
- Forgetting that for a vertical ellipse the roles of a and b exchange in the eccentricity formula.

### 4.2 Eccentricity, foci, directrices and latus rectum

**Definition.** The **eccentricity** e = sqrt(1 - b^2/a^2) measures flatness; the **foci** are S(ae, 0), S'(-ae, 0); the **directrices** are the lines x = ±a/e; a **latus rectum** is a focal chord perpendicular to the major axis.

**Rules / formulas** (for x^2/a^2 + y^2/b^2 = 1, a > b)
- Eccentricity e = sqrt(1 - b^2/a^2); b^2 = a^2 (1 - e^2).
- Foci (±ae, 0); distance between foci 2ae.
- Directrices x = ±a/e; distance between directrices 2a/e.
- Latus rectum length 2 b^2 / a; its ends are (±ae, ±b^2/a); equations x = ±ae.
- For the vertical ellipse (b > a): e = sqrt(1 - a^2/b^2); foci (0, ±be); directrices y = ±b/e; LR = 2a^2/b.

**Key facts**
1. 0 < e < 1; as e approaches 0 the ellipse approaches a circle; as e approaches 1 it flattens.
2. Four latus recta end points are (±ae, ±b^2/a) - there are two latus recta.
3. The distance from the centre to a focus times that to the matching directrix is (ae)(a/e) = a^2.

**Worked example.** For x^2/25 + y^2/16 = 1: a = 5, b = 4, e = sqrt(1 - 16/25) = 3/5. Foci (±3, 0); directrices x = ±25/3; LR = 2·16/5 = 32/5; ends of one LR: (3, ±16/5).

> **🧠 Mnemonic — ellipse numbers: foci, directrices, latus rectum**
> **"AE multiplies, A-by-E divides, two-B-squared over A"**
> ae — foci at (±ae, 0)
> a/e — directrices at x = ±a/e
> 2b^2/a — length of the latus rectum
> *Why it sticks:* foci use multiply, directrices use divide, and "two B-squared over A" sounds like a sentence.

> **🧠 Mnemonic — ellipse vs hyperbola relation**
> **ELLIPSE SUBTRACTS, HYPERBOLA ADDS**
> Ellipse — b^2 = a^2 (1 - e^2) = a^2 - (ae)^2
> Hyperbola — b^2 = a^2 (e^2 - 1) = (ae)^2 - a^2
> *Why it sticks:* the ellipse is closed and "smaller" (e < 1, so the bracket is 1 minus e^2); the hyperbola stretches out and adds.

**Common errors**
- Using the vertical formulas for an ellipse whose larger denominator is under x^2.
- Not checking which denominator is a^2: in a vertical ellipse the latus rectum is 2a^2/b, not 2b^2/a.

### 4.3 Auxiliary circle and eccentric angle

**Definition.** The **auxiliary circle** of an ellipse is the circle on the major axis as diameter: x^2 + y^2 = a^2. The **eccentric angle** of a point P(x1, y1) on the ellipse is the angle theta that the radius OQ makes with the x-axis, where Q is the point on the auxiliary circle with the same abscissa as P (x1 = a cos(theta)).

**Key facts**
1. P = (a cos(theta), b sin(theta)); Q = (a cos(theta), a sin(theta)).
2. P and Q lie on the same ordinate line (perpendicular to the major axis).
3. Ordinate ratio PN/QN = b/a.
4. Area of the ellipse = pi a b (by compressing the auxiliary circle by the factor b/a).
5. The eccentric angle is not the angle made by OP with the axis.
6. The auxiliary circle is the locus of the foot of the perpendicular from a focus to any tangent.

**Worked example.** Eccentric angle of (5/2, 2 sqrt 3) on x^2/25 + y^2/16 = 1: cos(theta) = (5/2)/5 = 1/2 and sin(theta) = 2 sqrt 3/4 = sqrt 3/2, so theta = 60 degrees.

> **🧠 Mnemonic — which coordinate takes cos and which sin**
> **A-B with C-S: alphabetical pairing**
> a — goes with cos (x = a cos(theta))
> b — goes with sin (y = b sin(theta))
> *Why it sticks:* a, b and c(os), s(in) are in the same alphabetical order.

**Common errors**
- Mixing up P and Q (the auxiliary circle carries a sin(theta), not b sin(theta)).
- Reading theta as the angle of OP.

### 4.4 Parametric equations of the ellipse

**Definition.** The **parametric equations** x = a cos(theta), y = b sin(theta) (0 <= theta < 2 pi) represent every point of x^2/a^2 + y^2/b^2 = 1; theta is the eccentric angle.

**Key facts**
1. Eliminating theta: cos^2 + sin^2 = 1 gives the standard equation.
2. The point with parameter theta is written P(theta); its antipode is P(theta + pi).
3. The chord joining P(alpha) and P(beta): (x/a) cos((alpha + beta)/2) + (y/b) sin((alpha + beta)/2) = cos((alpha - beta)/2).
4. For centre (h, k): x = h + a cos(theta), y = k + b sin(theta).
5. Ends of a latus rectum: cos(theta) = ±e.

**Worked example.** Point on x^2/9 + y^2/4 = 1 at theta = 30 degrees: (3 cos 30, 2 sin 30) = (3 sqrt 3/2, 1). Check: 27/4/9 + 1/4 = 3/4 + 1/4 = 1.

**Common errors**
- Writing x = a sin(theta).
- Treating theta as the polar angle of the point.

### 4.5 Tangent and normal to the ellipse

**Definition.** The **tangent** at P is the line touching the ellipse at P; the **normal** at P is the perpendicular to the tangent at P.

**Rules / formulas** (x^2/a^2 + y^2/b^2 = 1)
- Tangent at (x1, y1): x x1/a^2 + y y1/b^2 = 1.
- Tangent at theta: (x cos(theta))/a + (y sin(theta))/b = 1.
- Normal at (x1, y1): a^2 x/x1 - b^2 y/y1 = a^2 - b^2.
- Normal at theta: a x sec(theta) - b y cosec(theta) = a^2 - b^2.
- Slope form tangents: y = m x ± sqrt(a^2 m^2 + b^2).
- Slope of tangent at (x1, y1): -(b^2 x1)/(a^2 y1).

**Key facts**
1. Tangents at the ends of a diameter are parallel.
2. The product of the perpendicular distances from the two foci to any tangent is b^2.
3. The normal at P bisects the angle S P S' (internal bisector).
4. The tangent at P is the external bisector of angle SPS'; this gives the reflection property (a ray from one focus reflects through the other).
5. Pair of tangents from (x1, y1): S S11 = T^2.

**Worked example.** Tangent at theta = 60 degrees to x^2/25 + y^2/16 = 1: point (5/2, 2 sqrt 3). Tangent x cos 60/5 + y sin 60/4 = 1: x/10 + sqrt 3 y/8 = 1. Check at the point: 1/4 + (sqrt 3)(2 sqrt 3)/8 = 1/4 + 6/8 = 1. Yes. Normal at the point: 25x/(5/2) - 16y/(2 sqrt 3) = 9, i.e. 10x - (8/sqrt 3) y = 9. Check: 25 - 16 = 9. Yes.

> **🧠 Mnemonic — T = 0 rule for the ellipse tangent**
> **SQUARE-SPLIT: x^2 to x x1, y^2 to y y1, constant stays**
> x^2/a^2 — becomes x x1/a^2
> y^2/b^2 — becomes y y1/b^2
> 1 — stays 1
> *Why it sticks:* the same replacement rule as for the circle; one square is "split" into two letters.

**Common errors**
- Forgetting to square a and b in the denominators of the tangent equation.
- Using the sign of the hyperbola tangent (plus instead of minus) or vice versa.
- Writing the normal with a^2 - b^2 on the wrong side or sign.

### 4.6 Condition for tangency

**Definition.** A line is a tangent to the ellipse iff solving the line with the ellipse gives a repeated root of the quadratic.

**Rules / formulas**
- Line y = m x + c touches x^2/a^2 + y^2/b^2 = 1 iff c^2 = a^2 m^2 + b^2; point of contact (-a^2 m/c, b^2/c).
- Line l x + m y + n = 0 touches iff n^2 = a^2 l^2 + b^2 m^2.
- For a vertical ellipse the same formulas hold with the proper a, b roles (a^2 under x^2).

**Key facts**
1. A given slope gives two parallel tangents (c = ±).
2. For a given external point, there are two tangents; they are real iff the point is outside.
3. The tangents with slope m touch at antipodal points.

**Worked example.** Tangents to x^2/9 + y^2/4 = 1 with slope 1: c^2 = 9 + 4 = 13, so y = x ± sqrt 13. Contact points (-9/c, 4/c) = (-9/sqrt 13, 4/sqrt 13) and its negative.

**Common errors**
- Using c^2 = a^2 m^2 - b^2 (hyperbola condition).
- Forgetting the ± sign.

### 4.7 Director circle

**Definition.** The **director circle** of an ellipse is the locus of the point from which two perpendicular tangents can be drawn to the ellipse.

**Key facts**
1. Equation: x^2 + y^2 = a^2 + b^2 (concentric with the ellipse; radius sqrt(a^2 + b^2)).
2. Derivation: tangents y = m x ± sqrt(a^2 m^2 + b^2) through (h, k) give a quadratic in m with product of roots (k^2 - b^2)/(h^2 - a^2) = -1.
3. Its radius exceeds that of the auxiliary circle, so it lies outside the ellipse.
4. For the circle (a = b) it gives radius a sqrt 2.
5. For a point on the director circle the two tangents are at right angles.

**Worked example.** Director circle of x^2/25 + y^2/16 = 1: x^2 + y^2 = 41. From (sqrt 41, 0) the two tangents are perpendicular.

**Common errors**
- Writing a^2 - b^2 (that is the hyperbola's director circle).
- Confusing the director circle with the auxiliary circle (radius a).

---

## Unit 5 — Hyperbola

### 5.1 Standard equation of the hyperbola and its properties

**Definition.** A **hyperbola** is the locus of a point P with SP/PM = e, e > 1. Equivalently, the absolute difference of the focal distances is constant: |SP - S'P| = 2a.

**Key facts**
1. Standard equation: x^2/a^2 - y^2/b^2 = 1 with b^2 = a^2 (e^2 - 1).
2. Vertices (±a, 0); transverse axis 2a (along x); conjugate axis 2b with ends (0, ±b) (these are not on the curve).
3. The curve has two branches; there are no points with |x| < a.
4. Symmetric about both axes; centre at the origin.
5. Position of (x1, y1): x1^2/a^2 - y1^2/b^2 - 1 is zero on the curve, positive inside a branch (the region containing a focus) and negative in the region between the branches.
6. Focal distances for P on the right branch: SP = e x1 - a, S'P = e x1 + a, difference 2a.
7. With centre (h, k): (x - h)^2/a^2 - (y - k)^2/b^2 = 1.

**Worked example.** Hyperbola with vertices (±4, 0) and foci (±5, 0). a = 4, ae = 5, so e = 5/4, b^2 = 25 - 16 = 9. Equation x^2/16 - y^2/9 = 1.

**Common errors**
- Writing the focus as (e, 0) or (a e^2, 0) instead of (ae, 0).
- Forgetting that b^2 = (ae)^2 - a^2 (not a^2 - (ae)^2).

### 5.2 Eccentricity, foci, directrices and latus rectum

**Rules / formulas** (x^2/a^2 - y^2/b^2 = 1)
- Eccentricity e = sqrt(1 + b^2/a^2) > 1.
- Foci (±ae, 0).
- Directrices x = ±a/e.
- Latus rectum length 2 b^2/a; ends (±ae, ±b^2/a).
- Distance between foci 2ae; between directrices 2a/e.
- For y^2/a^2 - x^2/b^2 = 1 (transverse axis along y): foci (0, ±ae), directrices y = ±a/e.

**Key facts**
1. e > 1; a rectangular hyperbola has e = sqrt 2.
2. The distance between foci exceeds the transverse axis (2ae > 2a).
3. The foci and directrix lie "inside" the branches' opening.

**Worked example.** For x^2/16 - y^2/9 = 1: e = sqrt(1 + 9/16) = 5/4; foci (±5, 0); directrices x = ±16/5; LR = 2·9/4 = 9/2.

**Common errors**
- Applying the ellipse formula for e (with minus).
- Taking the latus rectum as 2a^2/b by interchanging a and b.

### 5.3 Conjugate hyperbola

**Definition.** The **conjugate hyperbola** of x^2/a^2 - y^2/b^2 = 1 is the hyperbola whose transverse and conjugate axes are the conjugate and transverse axes of the original: x^2/a^2 - y^2/b^2 = -1, i.e. y^2/b^2 - x^2/a^2 = 1.

**Key facts**
1. It has the same asymptotes and same centre as the original.
2. Foci (0, ±be'), vertices (0, ±b), where e' is its eccentricity: a^2 = b^2 (e'^2 - 1).
3. Relation between eccentricities: 1/e^2 + 1/e'^2 = 1.
4. The foci of the two hyperbolas are concyclic (lie on a circle of radius sqrt(a^2 + b^2) centred at the origin).
5. The two hyperbolas and their asymptotes have equations differing only in the constant.

**Worked example.** Conjugate of x^2/16 - y^2/9 = 1 is y^2/9 - x^2/16 = 1; e' = sqrt(1 + 16/9) = 5/3. Check: 1/e^2 + 1/e'^2 = 16/25 + 9/25 = 1.

**Common errors**
- Writing the conjugate as x^2/b^2 - y^2/a^2 = 1 (that is a different hyperbola, with the roles of a and b swapped but not the same asymptotes).
- Forgetting that its foci are on the y-axis.

### 5.4 Asymptotes

**Definition.** An **asymptote** of a hyperbola is a tangent whose point of contact lies at infinity; the curve approaches it indefinitely closely but never meets it.

**Key facts**
1. For x^2/a^2 - y^2/b^2 = 1: asymptotes y = ±(b/a) x, i.e. x/a ± y/b = 0.
2. Combined equation: x^2/a^2 - y^2/b^2 = 0.
3. Hyperbola, asymptotes and conjugate hyperbola: x^2/a^2 - y^2/b^2 = 1, 0, -1 respectively.
4. Angle between asymptotes = 2 tan^-1 (b/a).
5. The equation of a hyperbola and its asymptotes differ only by a constant term: asymptote-pair = hyperbola - k.
6. The product of the perpendicular distances from any point on the hyperbola to the asymptotes is a^2 b^2/(a^2 + b^2) (constant).
7. The part of any tangent intercepted between the asymptotes is bisected at the point of contact; the triangle so formed with the asymptotes has constant area a b.

**Worked example.** Asymptotes of x^2/16 - y^2/9 = 1: y = ±(3/4) x; pair: x^2/16 - y^2/9 = 0, i.e. 9x^2 - 16y^2 = 0. Angle between them: 2 tan^-1(3/4) (about 73.7 degrees).

> **🧠 Mnemonic — hyperbola, asymptotes, conjugate**
> **H – A – C = 1 – 0 – (-1)**
> H — hyperbola: x^2/a^2 - y^2/b^2 = 1
> A — asymptotes: the same expression = 0 (replace 1 by 0)
> C — conjugate hyperbola: the same expression = -1
> *Why it sticks:* only the constant on the right changes, like a dial turning from +1 to 0 to -1.

**Common errors**
- Writing asymptotes as y = ±(a/b) x.
- Forgetting to find asymptotes of hyperbolas not centred at the origin by shifting the centre.

### 5.5 Rectangular hyperbola

**Definition.** A hyperbola is **rectangular** (equilateral) if its asymptotes are perpendicular, i.e. a = b (transverse axis equals conjugate axis).

**Key facts**
1. Equation x^2 - y^2 = a^2; e = sqrt 2; asymptotes y = ±x.
2. Referred to its asymptotes as axes: x y = c^2, with c^2 = a^2/2; asymptotes are the coordinate axes.
3. For x y = c^2: parametric (c t, c/t); vertices (c, c) and (-c, -c); foci (c sqrt 2, c sqrt 2) and (-c sqrt 2, -c sqrt 2); directrices x + y = ±c sqrt 2.
4. Latus rectum length = 2a = transverse axis.
5. The conjugate of x y = c^2 is x y = -c^2.
6. Tangent at (x1, y1) on x y = c^2: x y1 + y x1 = 2 c^2; at t: x/t + y t = 2c.
7. Normal at t: x t^3 - y t - c t^4 + c = 0.

**Worked example.** For x^2 - y^2 = 8: a = b = 2 sqrt 2, e = sqrt 2, foci (±4, 0). In asymptote-axes form, x y = c^2 with c^2 = a^2/2 = 4.

> **🧠 Mnemonic — rectangular hyperbola in one line**
> **A = B, E = ROOT-TWO, ASYMPTOTES AT RIGHT ANGLES**
> A = B — equal axes
> E = root 2 — eccentricity
> Right angles — asymptotes perpendicular, x y = c^2 form
> *Why it sticks:* "rectangular" suggests the right angle between asymptotes; equal axes give the symmetrical square-like box.

**Common errors**
- Using c^2 = a^2 instead of a^2/2.
- Forgetting that the foci in the x y = c^2 form lie on the line y = x.

### 5.6 Parametric equations of the hyperbola

**Definition.** The **parametric equations** of x^2/a^2 - y^2/b^2 = 1 are x = a sec(theta), y = b tan(theta).

**Key facts**
1. Eliminating theta: sec^2 - tan^2 = 1 gives the equation.
2. Alternative (right branch): x = a cosh(u), y = b sinh(u).
3. The point of parameter theta is written P(theta).
4. For the rectangular hyperbola x y = c^2: (c t, c/t).
5. For the conjugate hyperbola: x = a tan(theta), y = b sec(theta).
6. The auxiliary circle x^2 + y^2 = a^2 is used to define theta geometrically: sec(theta) = x/a.

**Worked example.** On x^2/16 - y^2/9 = 1 the point with theta = 60 degrees is (4 sec 60, 3 tan 60) = (8, 3 sqrt 3). Check: 64/16 - 27/9 = 4 - 3 = 1.

**Common errors**
- Using cos and sin (these describe an ellipse).
- Forgetting that sec(theta) has absolute value >= 1 (no points for |x| < a).

### 5.7 Tangent and normal to the hyperbola

**Rules / formulas** (x^2/a^2 - y^2/b^2 = 1)
- Tangent at (x1, y1): x x1/a^2 - y y1/b^2 = 1.
- Tangent at theta: x sec(theta)/a - y tan(theta)/b = 1.
- Normal at (x1, y1): a^2 x/x1 + b^2 y/y1 = a^2 + b^2.
- Normal at theta: a x cos(theta) + b y cot(theta) = a^2 + b^2.
- Slope form tangent: y = m x ± sqrt(a^2 m^2 - b^2), exists only if a^2 m^2 > b^2.
- Tangency condition: line l x + m y + n = 0 touches iff n^2 = a^2 l^2 - b^2 m^2.
- Director circle: x^2 + y^2 = a^2 - b^2 (real only if a > b; none if a = b; imaginary if a < b).

**Key facts**
1. The tangent at P bisects the angle S P S' (internal bisector) - the reflection property.
2. The normal at P is the external bisector of angle S P S'.
3. The foot of the perpendicular from a focus to any tangent lies on the auxiliary circle.
4. Product of perpendiculars from the foci to a tangent is b^2.

**Worked example.** At (5, 9/4) on x^2/16 - y^2/9 = 1: check 25/16 - (81/16)/9 = 25/16 - 9/16 = 1. Tangent: 5x/16 - (9/4)y/9 = 1, i.e. 5x - 4y = 16. Normal: 16x/5 + 9y/(9/4) = 25, i.e. 16x/5 + 4y = 25, so 16x + 20y = 125. Point check: 80 + 45 = 125.

> **🧠 Mnemonic — tangency conditions for a line y = mx + c**
> **ELLIPSE PLUS, HYPERBOLA MINUS**
> Ellipse — c^2 = a^2 m^2 + b^2
> Hyperbola — c^2 = a^2 m^2 - b^2
> Director circles — ellipse x^2 + y^2 = a^2 + b^2; hyperbola x^2 + y^2 = a^2 - b^2
> *Why it sticks:* the sign inside always matches the sign of the second term in the curve's own equation.

**Common errors**
- Using the ellipse tangent form (plus sign) for the hyperbola.
- Writing the normal with a^2 - b^2 (ellipse) instead of a^2 + b^2.
- Not checking that a^2 m^2 > b^2 before finding tangents of slope m.

---

## Unit 6 — Integration

### 6.1 Integration as the inverse of differentiation

**Definition.** If d/dx [F(x)] = f(x), then F is an **antiderivative** (primitive) of f, and the **indefinite integral** is ∫ f(x) dx = F(x) + C, where C is the arbitrary constant of integration.

**Key facts**
1. Two antiderivatives of the same function differ by a constant, so the integral is a family of curves.
2. d/dx [∫ f(x) dx] = f(x); ∫ f'(x) dx = f(x) + C.
3. Linearity: ∫ [a f(x) + b g(x)] dx = a ∫ f dx + b ∫ g dx.
4. Every continuous function has an antiderivative, but not every antiderivative is elementary (e.g. e^(x^2) has none in elementary terms).
5. Geometrically, C shifts the curve vertically; the value of C is fixed by a point condition.

**Worked example.** ∫ (3x^2 + 2 sin x - 5/x) dx = x^3 - 2 cos x - 5 ln|x| + C. Find the curve through (1, 0) with slope 2x: y = x^2 + C and 0 = 1 + C, so y = x^2 - 1.

**Common errors**
- Omitting + C.
- Differentiating instead of integrating a term (confusing the direction).
- Splitting a product or quotient: ∫ f g dx is not (∫ f)(∫ g).

### 6.2 Standard integrals

**Definition.** The **standard integrals** are the basic results obtained by reversing the standard derivatives; all other integrals are reduced to them.

**Rules / formulas** (C omitted; a > 0)
- ∫ x^n dx = x^(n+1)/(n+1), n ≠ -1; ∫ dx/x = ln|x|; ∫ e^x dx = e^x; ∫ a^x dx = a^x / ln a.
- ∫ sin x = -cos x; ∫ cos x = sin x; ∫ sec^2 x = tan x; ∫ cosec^2 x = -cot x.
- ∫ sec x tan x = sec x; ∫ cosec x cot x = -cosec x.
- ∫ tan x = ln|sec x|; ∫ cot x = ln|sin x|; ∫ sec x = ln|sec x + tan x|; ∫ cosec x = ln|cosec x - cot x|.
- ∫ dx/sqrt(a^2 - x^2) = sin^-1 (x/a); ∫ dx/(a^2 + x^2) = (1/a) tan^-1 (x/a).
- ∫ dx/(x^2 - a^2) = (1/2a) ln|(x - a)/(x + a)|; ∫ dx/(a^2 - x^2) = (1/2a) ln|(a + x)/(a - x)|.
- ∫ dx/sqrt(x^2 + a^2) = ln|x + sqrt(x^2 + a^2)|; ∫ dx/sqrt(x^2 - a^2) = ln|x + sqrt(x^2 - a^2)|.
- ∫ sqrt(a^2 - x^2) dx = (x/2) sqrt(a^2 - x^2) + (a^2/2) sin^-1 (x/a).
- ∫ sqrt(x^2 + a^2) dx = (x/2) sqrt(x^2 + a^2) + (a^2/2) ln|x + sqrt(x^2 + a^2)|.
- ∫ sqrt(x^2 - a^2) dx = (x/2) sqrt(x^2 - a^2) - (a^2/2) ln|x + sqrt(x^2 - a^2)|.
- ∫ f'(x)/f(x) dx = ln|f(x)|; ∫ [f(x)]^n f'(x) dx = [f(x)]^(n+1)/(n+1).
- ∫ e^x [f(x) + f'(x)] dx = e^x f(x).
- ∫ e^(ax) sin(bx) dx = e^(ax) (a sin bx - b cos bx)/(a^2 + b^2); ∫ e^(ax) cos(bx) dx = e^(ax) (a cos bx + b sin bx)/(a^2 + b^2).

**Key facts**
1. Several answers have two equivalent forms (e.g. ln|cosec x - cot x| = ln|tan(x/2)|; sin^-1 vs -cos^-1 differ by a constant).
2. The inverse-trig integrals require the correct sign pattern: plus under the root of a square gives tan^-1 or ln, minus gives sin^-1.
3. For ∫ dx/(ax + b) the answer is (1/a) ln|ax + b|; for ∫ f(ax + b) dx divide the result by a.

**Worked example.** ∫ dx/(x^2 + 4x + 13): complete the square, x^2 + 4x + 13 = (x + 2)^2 + 9, so the integral is (1/3) tan^-1 ((x + 2)/3) + C.

> **🧠 Mnemonic — signs in the trigonometric integrals**
> **CO-functions go negative**
> ∫ sin x = -cos x
> ∫ cosec^2 x = -cot x
> ∫ cosec x cot x = -cosec x
> *Why it sticks:* the "co" members (cos, cot, cosec) appear with a minus sign in the answers; sec x, tan x and sin x results stay positive.

**Common errors**
- ∫ sin x = cos x (wrong sign).
- Writing ∫ dx/x^2 = ln x^2 (should be -1/x).
- Treating ∫ dx/(a^2 - x^2) as a sin^-1 form (it is the logarithmic one; sin^-1 needs the root).
- Forgetting 1/a in ∫ dx/(a^2 + x^2).

### 6.3 Integration by substitution

**Definition.** The method of **substitution** replaces a part of the integrand by a new variable t = g(x) so that the integral takes a standard form: ∫ f(g(x)) g'(x) dx = ∫ f(t) dt.

**Key facts**
1. Look for a function and its derivative in the integrand (chain-rule in reverse).
2. Trigonometric substitutions: x = a sin(theta) for sqrt(a^2 - x^2); x = a tan(theta) for sqrt(a^2 + x^2) or a^2 + x^2; x = a sec(theta) for sqrt(x^2 - a^2).
3. For rational functions of sin and cos: t = tan(x/2) gives sin x = 2t/(1 + t^2), cos x = (1 - t^2)/(1 + t^2), dx = 2 dt/(1 + t^2).
4. Return to the original variable at the end (for an indefinite integral).
5. Useful special forms: ∫ f(ax + b) dx = (1/a) F(ax + b); ∫ tan x = -ln|cos x|.

**Worked example.** ∫ 2x cos(x^2) dx: let t = x^2, dt = 2x dx; the integral is ∫ cos t dt = sin t + C = sin(x^2) + C. Another: ∫ sin x / (1 + cos x)^2 dx with t = 1 + cos x, dt = -sin x dx: -∫ dt/t^2 = 1/t + C = 1/(1 + cos x) + C.

**Common errors**
- Leaving a mixture of x and t in the integrand.
- Forgetting the factor from dt = g'(x) dx.
- Not substituting back at the end.

### 6.4 Integration by parts

**Definition.** **Integration by parts** is derived from the product rule: ∫ u v dx = u ∫ v dx - ∫ [u' (∫ v dx)] dx, where u and v are the first and second functions.

**Key facts**
1. Choose u by the ILATE order (Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential); the one earliest in the list is u.
2. For ∫ ln x dx or ∫ tan^-1 x dx, take 1 as the second function.
3. For cyclic integrals (e^x sin x, e^x cos x, sec^3 x) apply parts twice and solve for the integral algebraically.
4. Repeated parts: tabular arrangement for x^n e^(ax).
5. ∫ e^x [f + f'] dx = e^x f is a special case.

**Worked example.** ∫ x e^x dx: u = x, v = e^x: x e^x - ∫ e^x dx = e^x (x - 1) + C. And ∫ x ln x dx: u = ln x, v = x: (x^2/2) ln x - ∫ (1/x)(x^2/2) dx = (x^2/2) ln x - x^2/4 + C.

> **🧠 Mnemonic — choosing the first function**
> **I L A T E**
> I — Inverse trigonometric (sin^-1, tan^-1 ...)
> L — Logarithmic
> A — Algebraic (powers of x)
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the standard Indian-classroom word "ILATE" lists the priority; the earlier letter becomes u and is differentiated.

**Common errors**
- Choosing u as the exponential and ending in a harder integral.
- Dropping the minus sign before the second integral.
- Forgetting to integrate v (the second function) the first time.

### 6.5 Integration of rational functions using partial fractions

**Definition.** A **rational function** P(x)/Q(x) is integrated by splitting it into **partial fractions**, whose individual integrals are standard (a ln or tan^-1 form).

**Key facts**
1. If degree P >= degree Q, divide first to get a polynomial plus a proper fraction.
2. Non-repeated linear factor (x - a): term A/(x - a).
3. Repeated linear factor (x - a)^2: terms A/(x - a) + B/(x - a)^2.
4. Non-repeated irreducible quadratic: term (Ax + B)/(ax^2 + bx + c).
5. Constants found by comparing coefficients or by substituting convenient values of x (cover-up method for simple linear factors).
6. For (px + q)/(ax^2 + bx + c), write px + q = lambda (2ax + b) + mu: the first part gives a log, the second a tan^-1 or log.

**Worked example.** ∫ (3x + 5)/((x + 1)(x + 2)) dx. Put (3x + 5)/((x + 1)(x + 2)) = A/(x + 1) + B/(x + 2). Then 3x + 5 = A(x + 2) + B(x + 1). x = -1: 2 = A. x = -2: -1 = -B so B = 1. Integral = 2 ln|x + 1| + ln|x + 2| + C. (Check A + B = 3, the coefficient of x.)

> **🧠 Mnemonic — partial-fraction shapes**
> **L-R-Q: Linear, Repeated, Quadratic**
> L — Linear factor (x - a): A/(x - a)
> R — Repeated factor (x - a)^2: A/(x - a) + B/(x - a)^2 (add one term per power)
> Q — Quadratic factor: (Ax + B)/(quadratic) - numerator one degree lower
> *Why it sticks:* the numerator is always "one degree less than its denominator's factor".

**Common errors**
- Not dividing first for an improper fraction.
- Using a constant numerator over an irreducible quadratic.
- Omitting the lower power of a repeated factor.

### 6.6 Integration of trigonometric, exponential, logarithmic and irrational functions

**Definition.** These are integrals of special function classes reduced to standard forms by identities or substitution.

**Rules / formulas**
- Trigonometric: use sin^2 x = (1 - cos 2x)/2, cos^2 x = (1 + cos 2x)/2; sin A cos B = ½ [sin(A + B) + sin(A - B)] etc. (product-to-sum); for odd powers of sin or cos put the other function as t.
- ∫ dx/(a + b cos x) and ∫ dx/(a sin x + b cos x): use t = tan(x/2) or write a sin x + b cos x = R sin(x + alpha), R = sqrt(a^2 + b^2).
- Exponential: ∫ e^(ax) sin bx, ∫ e^(ax) cos bx by parts twice (formulas in 6.2); ∫ a^x dx = a^x / ln a.
- Logarithmic: ∫ ln x dx = x ln x - x + C; ∫ (ln x)^n dx via reduction.
- Irrational: ∫ dx/sqrt(ax^2 + bx + c) and ∫ sqrt(ax^2 + bx + c) dx by completing the square and using the standard forms; ∫ (px + q)/sqrt(ax^2 + bx + c) dx by writing px + q = lambda (derivative) + mu.

**Key facts**
1. ∫ sin^2 x dx = x/2 - sin 2x/4 + C; ∫ cos^2 x dx = x/2 + sin 2x/4 + C.
2. ∫ sin^3 x dx = -cos x + cos^3 x/3 + C.
3. ∫ tan^2 x = tan x - x; ∫ cot^2 x = -cot x - x.
4. For ∫ dx/(x sqrt(x^2 - 1)) use x = sec(theta) giving sec^-1 x.

**Worked example.** ∫ dx / sqrt(x^2 + 2x + 5): x^2 + 2x + 5 = (x + 1)^2 + 4; integral = ln|(x + 1) + sqrt(x^2 + 2x + 5)| + C. And ∫ sin 3x cos x dx = ½ ∫ (sin 4x + sin 2x) dx = -cos 4x/8 - cos 2x/4 + C.

**Common errors**
- Applying sin^2 x = 1 - cos^2 x for every power without simplification.
- Missing the factor 1/2 in product-to-sum.
- Not completing the square before using a standard root integral.
- Assuming ∫ ln x dx = 1/x.

### 6.7 Reduction formulae

**Definition.** A **reduction formula** expresses an integral I_n (depending on an integer parameter n) in terms of integrals with a lower value, I_(n-1) or I_(n-2), so that it can be applied repeatedly.

**Rules / formulas**
- I_n = ∫ sin^n x dx = -(sin^(n-1) x cos x)/n + ((n - 1)/n) I_(n-2).
- I_n = ∫ cos^n x dx = (cos^(n-1) x sin x)/n + ((n - 1)/n) I_(n-2).
- I_n = ∫ tan^n x dx = tan^(n-1) x/(n - 1) - I_(n-2), n ≥ 2.
- I_n = ∫ sec^n x dx = (sec^(n-2) x tan x)/(n - 1) + ((n - 2)/(n - 1)) I_(n-2).
- ∫ x^n e^(ax) dx = x^n e^(ax)/a - (n/a) ∫ x^(n-1) e^(ax) dx.
- ∫ (ln x)^n dx = x (ln x)^n - n ∫ (ln x)^(n-1) dx.
- ∫ x^n cos(ax) dx, ∫ x^n sin(ax) dx by two successive reductions.

**Key facts**
1. Each is proved by integrating by parts once and using sin^2 = 1 - cos^2 (or analogue).
2. Base cases: I_0 = x, I_1 as in the standard list.
3. A formula for the same integral may be written in different but equivalent forms.

**Worked example.** I_4 for sin: I_4 = -(sin^3 x cos x)/4 + (3/4) I_2 and I_2 = -(sin x cos x)/2 + x/2. So ∫ sin^4 x dx = -(sin^3 x cos x)/4 - (3/8) sin x cos x + 3x/8 + C. Check I_2 against x/2 - sin 2x/4: sin 2x/4 = sin x cos x/2. Yes.

> **🧠 Mnemonic — pattern of the reduction formula**
> **"Boundary term, then (n-1)/n times the n-2 integral"**
> Boundary term — -sin^(n-1) cos / n (cos^(n-1) sin / n for cosine)
> (n - 1)/n — the multiplier
> I_(n-2) — the integral two powers down
> *Why it sticks:* the powers drop by two each time, so the chain ends at I_0 or I_1 - "drop by two, stop at zero or one".

**Common errors**
- Using I_(n-1) in place of I_(n-2).
- Sign slip for sin (negative boundary term) versus cos (positive).
- Applying the tan^n formula with a plus sign.

---

## Unit 7 — Definite Integrals

### 7.1 Definite integral as the limit of a sum

**Definition.** For a continuous f on [a, b], the **definite integral** is ∫_a^b f(x) dx = lim (n → ∞) h [f(a + h) + f(a + 2h) + ... + f(a + nh)], where h = (b - a)/n. (Equivalently, the sum may run from r = 0 to n - 1.)

**Key facts**
1. Geometrically, it is the signed area between the curve, the x-axis and the lines x = a, x = b.
2. Area above the axis is positive; below the axis is negative.
3. Useful sums: Σr = n(n + 1)/2; Σr^2 = n(n + 1)(2n + 1)/6; Σr^3 = [n(n + 1)/2]^2.
4. Useful limits: as n → ∞, h → 0 and n h = b - a.
5. Standard sum results for exponentials: Σ a^r (geometric progression).

**Worked example.** ∫_0^2 x^2 dx. Here h = 2/n, f(rh) = r^2 h^2. Sum = h^3 Σ r^2 = (8/n^3)(n(n + 1)(2n + 1)/6) = (8/6)(1 + 1/n)(2 + 1/n). As n → ∞: (8/6)(2) = 8/3.

> **🧠 Mnemonic — three sums**
> **ONE, SQUARE, CUBE: n(n+1)/2, n(n+1)(2n+1)/6, and the square of the first**
> Sum of r — n(n + 1)/2
> Sum of r^2 — n(n + 1)(2n + 1)/6
> Sum of r^3 — the square of the first sum
> *Why it sticks:* sums of cubes equal "the first formula, squared".

**Common errors**
- Using h = (b - a) without dividing by n.
- Forgetting to take the limit as n → ∞.
- Evaluating with sum from r = 1 to n but using a starting value of f(a) rather than f(a + h).

### 7.2 Fundamental theorem of integral calculus

**Definition.** **First fundamental theorem:** if f is continuous on [a, b], the function A(x) = ∫_a^x f(t) dt is differentiable with A'(x) = f(x). **Second fundamental theorem:** if F is any antiderivative of f, then ∫_a^b f(x) dx = F(b) - F(a).

**Key facts**
1. The constant C cancels in F(b) - F(a), so it is omitted for definite integrals.
2. The notation [F(x)]_a^b stands for F(b) - F(a).
3. Leibniz rule: d/dx ∫_(g(x))^(h(x)) f(t) dt = f(h(x)) h'(x) - f(g(x)) g'(x).
4. When substituting in a definite integral, change the limits as well.
5. The theorem requires f continuous on the whole interval (a vertical asymptote inside breaks it).

**Worked example.** ∫_0^(pi/2) cos x dx = [sin x]_0^(pi/2) = 1 - 0 = 1. And d/dx ∫_0^(x^2) sin t dt = sin(x^2) · 2x.

**Common errors**
- Applying the theorem across a discontinuity (e.g. ∫_(-1)^1 dx/x^2 is not -2).
- Forgetting to change limits after substitution.
- Writing F(a) - F(b).

### 7.3 Properties of definite integrals

**Rules / formulas**
1. ∫_a^b f(x) dx = ∫_a^b f(t) dt (dummy variable).
2. ∫_a^b f dx = -∫_b^a f dx.
3. ∫_a^b f dx = ∫_a^c f dx + ∫_c^b f dx.
4. ∫_0^a f(x) dx = ∫_0^a f(a - x) dx.
5. ∫_a^b f(x) dx = ∫_a^b f(a + b - x) dx (the "King" property).
6. ∫_(-a)^a f(x) dx = 2 ∫_0^a f(x) dx if f is even; = 0 if f is odd.
7. ∫_0^(2a) f(x) dx = 2 ∫_0^a f(x) dx if f(2a - x) = f(x); = 0 if f(2a - x) = -f(x).
8. If f has period T: ∫_0^(nT) f dx = n ∫_0^T f dx.
9. If f ≥ g on [a, b], ∫ f ≥ ∫ g; |∫ f| ≤ ∫ |f|.

**Worked example.** I = ∫_0^(pi/2) sin x/(sin x + cos x) dx. By property 4, I = ∫_0^(pi/2) cos x/(cos x + sin x) dx. Adding: 2I = ∫_0^(pi/2) 1 dx = pi/2, so I = pi/4. Also ∫_(-1)^1 x^3 cos x dx = 0 since x^3 cos x is odd.

> **🧠 Mnemonic — the King property and symmetry rules**
> **KING: a + b - x; EVEN doubles, ODD zeroes**
> KING — replace x by (a + b - x), then add the two forms to get 2I
> EVEN — f(-x) = f(x): integral over (-a, a) is double that over (0, a)
> ODD — f(-x) = -f(x): integral over (-a, a) is zero
> *Why it sticks:* "King" is the nickname used in coaching classes; "even doubles, odd zeroes" rhymes.

**Common errors**
- Using the even/odd result when limits are not symmetric.
- After substitution, forgetting to add the two integrals and halve.
- Treating |x| or x^2 sin x as odd/even incorrectly (x^2 is even, sin x odd, so the product is odd).

### 7.4 Reduction formulae for definite integrals

**Definition.** A **reduction formula for a definite integral** relates I_n = ∫_a^b f_n(x) dx to a lower-order I_(n-2) or I_(n-1) with limits fixed, and the boundary term is usually zero.

**Rules / formulas**
- Wallis (n ≥ 2): ∫_0^(pi/2) sin^n x dx = ∫_0^(pi/2) cos^n x dx = ((n - 1)/n) · ∫_0^(pi/2) sin^(n-2) x dx.
 For even n: (n-1)(n-3)...1 / (n(n-2)...2) × (pi/2); for odd n: (n-1)(n-3)...2 / (n(n-2)...3).
- General: ∫_0^(pi/2) sin^m x cos^n x dx = [(m-1)(m-3)... (n-1)(n-3)...] / [(m+n)(m+n-2)...] × (pi/2 if both m and n are even, otherwise 1), each descending product ending at 1 or 2.
- ∫_0^∞ x^n e^(-x) dx = n! (n a non-negative integer).
- ∫_0^(pi/2) tan^n x dx: I_n + I_(n-2) = 1/(n - 1).

**Key facts**
1. The boundary term sin^(n-1) x cos x/n vanishes at 0 and pi/2, giving the clean multiplier.
2. For limits 0 to pi: ∫_0^pi sin^n x dx = 2 ∫_0^(pi/2) sin^n x dx (n even or odd, since sin(pi - x) = sin x).
3. For limits 0 to 2 pi use period arguments.

**Worked example.** ∫_0^(pi/2) sin^6 x dx = (5/6)(3/4)(1/2)(pi/2) = 5 pi/32. And ∫_0^(pi/2) sin^4 x cos^2 x dx = [(3·1)(1)]/[(6·4·2)] × (pi/2) = 3/48 × pi/2 = pi/32. And ∫_0^(pi/2) sin^5 x dx = (4/5)(2/3) = 8/15.

> **🧠 Mnemonic — Wallis's formula**
> **"Drop by two; if ALL even, pi/2 appears"**
> Drop by two — numerator and denominator products descend by 2
> All even — multiply by pi/2
> Any odd — no pi/2 (the answer is a pure fraction)
> *Why it sticks:* pi comes from the even-power (area of a circle-like) case.

**Common errors**
- Applying it to limits other than 0 to pi/2 without symmetry reduction.
- Ending the product at 0 instead of 1 or 2.
- Forgetting pi/2 when both exponents are even (including zero, as in sin^6).

### 7.5 Applications — area under a curve, area between curves, volumes of revolution

**Definition.** The **area under a curve** y = f(x) from x = a to x = b is ∫_a^b |y| dx; the **area between two curves** is ∫ (upper − lower) dx; the **volume of revolution** is that of the solid generated by revolving a plane region about an axis.

**Rules / formulas**
- Area under y = f(x) between a and b (f ≥ 0): A = ∫_a^b y dx.
- Area bounded by the curve and the y-axis between y = c and y = d: A = ∫_c^d x dy.
- Area between y = f(x) and y = g(x), f ≥ g: A = ∫_a^b [f(x) - g(x)] dx, where a, b are intersection abscissae.
- Volume about the x-axis (a to b): V = pi ∫_a^b y^2 dx. About the y-axis (c to d): V = pi ∫_c^d x^2 dy.
- Standard results: area of the circle x^2 + y^2 = a^2 is pi a^2; area of the ellipse x^2/a^2 + y^2/b^2 = 1 is pi a b; volume of a sphere (4/3) pi a^3.

**Key facts**
1. Sketch the region first; split the integral where the curve crosses the axis.
2. A region below the x-axis yields a negative integral; take the absolute value for area.
3. For volume, rotating about the x-axis uses the y^2 of the bounding curve (disc method).

**Worked example.** Area between y = x and y = x^2: intersect at 0 and 1; A = ∫_0^1 (x − x^2) dx = 1/2 − 1/3 = 1/6. Sphere: rotate x^2 + y^2 = a^2 about the x-axis: V = pi ∫_(−a)^a (a^2 − x^2) dx = pi (2a^3 − 2a^3/3) = 4 pi a^3/3.

> **🧠 Mnemonic — area and volume integrals**
> **AREA is y-dx; VOLUME is PI y-squared dx**
> Area — A = ∫ y dx (about x-axis)
> Volume — V = pi ∫ y^2 dx
> Switch — about the y-axis swap x and y
> *Why it sticks:* volume of a disc is pi r^2 times thickness, so pi and a square must both appear.

**Common errors**
- Using ∫ y dx for the volume (missing pi and the square).
- Forgetting to take (top − bottom) in the correct order.
- Integrating across the axis crossing without splitting, so positive and negative parts cancel.

---

## Unit 8 — Differential Equations

### 8.1 Formation of a differential equation

**Definition.** A **differential equation** (DE) is an equation containing an independent variable, a dependent variable and derivatives of the dependent variable. **Formation** means eliminating arbitrary constants from a family of curves.

**Key facts**
1. A family with n independent arbitrary constants gives a DE of order n.
2. Procedure: differentiate n times, then eliminate the n constants between the n + 1 equations.
3. The solution containing as many arbitrary constants as the order is the **general solution**; giving constants particular values gives a **particular solution**.
4. A DE of order n has a general solution with exactly n essential constants.

**Worked example.** Form the DE of y = A cos x + B sin x. y' = −A sin x + B cos x; y'' = −A cos x − B sin x = −y. So y'' + y = 0 (order 2, two constants). Second: parabolas y^2 = 4ax: 2 y y' = 4a, so y^2 = 2 x y y', i.e. y = 2 x y'.

**Common errors**
- Leaving an arbitrary constant in the final equation.
- Differentiating fewer times than the number of constants.
- Keeping constants such as A + B that merge into one.

### 8.2 Order and degree

**Definition.** The **order** of a DE is the order of the highest derivative present. The **degree** is the power of the highest-order derivative after the equation has been made a polynomial in the derivatives (free from radicals and fractions in the derivatives).

**Key facts**
1. Order and degree are positive integers.
2. Degree is defined only if the DE is polynomial in the derivatives (sin(y') has no degree).
3. dy/dx = ... and (dy/dx)^2 + y = 0 both have order 1.
4. Clear radicals first: y = x y' + sqrt(1 + y'^2) → (y − x y')^2 = 1 + y'^2, degree 2.

**Worked example.** (y'')^2 + (y')^3 + y = 0 has order 2, degree 2. And y' = sqrt(1 + y''): square both sides to get y'^2 = 1 + y'', order 2, degree 1.

> **🧠 Mnemonic — order and degree**
> **ORDER = RANK of the highest derivative; DEGREE = its EXPONENT**
> Order — which derivative is highest (y', y'', ...)
> Degree — the power to which that highest derivative is raised, once radicals are cleared
> *Why it sticks:* order sounds like rank (first, second ...) and degree like the power on that rank-holder.

**Common errors**
- Taking the highest power of any derivative as the degree.
- Counting the degree before removing radicals.
- Claiming a degree for an equation like sin(y') + y = 0.

### 8.3 Variables separable

**Definition.** A DE is **variables separable** if it can be written as f(y) dy = g(x) dx (or dy/dx = f(x) g(y)).

**Rules / formulas.** Solution: ∫ dy/g(y) = ∫ f(x) dx + C.

**Key facts**
1. Divide by g(y) and watch for lost solutions where g(y) = 0.
2. Equations of the form dy/dx = f(ax + by + c) become separable with z = ax + by + c.
3. Sometimes the constant is written as ln C to combine logarithms.
4. Initial conditions fix C.

**Worked example.** dy/dx = e^(x − y): e^y dy = e^x dx, so e^y = e^x + C. Also dy/dx = (1 + y^2)/(1 + x^2): tan^-1 y = tan^-1 x + C. Reducible type: dy/dx = (x + y)^2: put z = x + y, dz/dx = 1 + z^2, so tan^-1 z = x + C, i.e. tan^-1 (x + y) = x + C.

**Common errors**
- Failing to separate completely before integrating.
- Missing the constant of integration on one side.
- Losing the solution y = constant where the divisor vanishes.

### 8.4 Homogeneous and reducible-to-homogeneous equations

**Definition.** A DE dy/dx = f(x, y)/g(x, y) is **homogeneous** if f and g are homogeneous functions of the same degree, i.e. dy/dx = F(y/x).

**Rules / formulas**
- Substitute y = v x: dy/dx = v + x dv/dx, giving separable form x dv/dx = F(v) − v.
- If it is easier in x/y, put x = v y.
- Reducible type: dy/dx = (a1 x + b1 y + c1)/(a2 x + b2 y + c2). If a1/a2 ≠ b1/b2, shift origin: x = X + h, y = Y + k where (h, k) is the point of intersection of the two lines; then it is homogeneous in X, Y. If a1/a2 = b1/b2, put z = a1 x + b1 y (separable).

**Key facts**
1. Homogeneous test: replace x by λx and y by λy; the ratio is unchanged.
2. After solving, replace v by y/x.

**Worked example.** dy/dx = (x + y)/x: put y = v x: v + x v' = 1 + v, so x v' = 1, v = ln|x| + C, y = x (ln|x| + C). Reducible: dy/dx = (x + y + 1)/(x − y − 1). The lines x + y + 1 = 0 and x − y − 1 = 0 meet at (0, −1). Put x = X, y = Y − 1: dY/dX = (X + Y)/(X − Y). Y = vX: X v' = (1 + v^2)/(1 − v). ∫ (1 − v)/(1 + v^2) dv = ∫ dX/X: tan^-1 v − ½ ln(1 + v^2) = ln|X| + C, so tan^-1 ((y + 1)/x) = ½ ln (x^2 + (y + 1)^2) + C.

**Common errors**
- Not verifying that both numerator and denominator have the same degree.
- Substituting v = y/x but forgetting dy/dx = v + x dv/dx.
- Forgetting to shift back to x, y at the end.

### 8.5 Linear differential equations of the first order and the integrating factor

**Definition.** A **first-order linear DE** has the form dy/dx + P y = Q, where P and Q are functions of x only (or constants). The **integrating factor** is IF = e^(∫ P dx).

**Rules / formulas**
- Solution: y × IF = ∫ Q × IF dx + C.
- For dx/dy + P x = Q (P, Q functions of y): IF = e^(∫ P dy), x × IF = ∫ Q × IF dy + C.
- Bernoulli: dy/dx + P y = Q y^n reduces to linear by z = y^(1 − n) (optional).

**Key facts**
1. Multiplying by the IF makes the left side the exact derivative d(y × IF)/dx.
2. No constant is needed in ∫ P dx when computing the IF.
3. e^(ln f) = f is used to simplify: IF for P = 1/x is x.

**Worked example.** dy/dx + y/x = x^2. IF = e^(∫ dx/x) = x. Then x y = ∫ x^3 dx = x^4/4 + C, so y = x^3/4 + C/x. And x dy/dx − y = x^2 → dy/dx − y/x = x; IF = 1/x; y/x = ∫ 1 dx = x + C; y = x^2 + C x.

> **🧠 Mnemonic — linear DE recipe**
> **"P goes up into e": IF = e^(∫P dx), then y·IF = ∫(Q·IF) dx**
> Standard form — dy/dx + P y = Q (coefficient of dy/dx made 1)
> IF — e raised to the integral of P
> Solution — y times IF equals integral of Q times IF
> *Why it sticks:* P is "raised" into the power of e; the answer mirrors the product rule.

**Common errors**
- Not dividing by the coefficient of dy/dx first (P is then wrong).
- Using IF = ∫ P dx without the exponential.
- Forgetting the IF on the right-hand side.
- Using dy/dx form when the equation is linear in x (dx/dy form is simpler).

### 8.6 Exact differential equations

**Definition.** The DE M(x, y) dx + N(x, y) dy = 0 is **exact** if there is a function u(x, y) with du = M dx + N dy = 0, so that u = C is the solution.

**Rules / formulas**
- Test: ∂M/∂y = ∂N/∂x.
- Solution: ∫ M dx (treating y as constant) + ∫ (terms of N not containing x) dy = C.
- Integrating factors for non-exact equations (optional): if (M_y − N_x)/N is a function of x alone, IF = e^(∫ that dx).

**Key facts**
1. For an exact equation the solution is a level curve of u.
2. Several equations can be recognised by inspection: d(xy) = x dy + y dx; d(x/y) = (y dx − x dy)/y^2; d(x^2 + y^2) = 2(x dx + y dy).
3. The linear DE, after multiplying by the IF, becomes exact.

**Worked example.** (2xy + 3) dx + (x^2 + 4y) dy = 0. M = 2xy + 3, N = x^2 + 4y: M_y = 2x = N_x, so exact. ∫ M dx = x^2 y + 3x. Terms of N with no x: 4y, ∫ = 2y^2. Solution: x^2 y + 3x + 2y^2 = C.

> **🧠 Mnemonic — choosing the method**
> **S – H – E – L: Separable, Homogeneous, Exact, Linear**
> S — try separating the variables first
> H — if dy/dx = F(y/x), put y = vx
> E — if M_y = N_x, it is exact
> L — if dy/dx + Py = Q, use the integrating factor
> *Why it sticks:* the four letters spell SHEL, a checklist ordered from easiest to most elaborate.

> **🧠 Mnemonic — exactness test**
> **M-y equals N-x**
> M — coefficient of dx; differentiate with respect to y
> N — coefficient of dy; differentiate with respect to x
> Equal — the equation is exact
> *Why it sticks:* the "cross" derivatives match, just like the equality of mixed partials.

**Common errors**
- Testing M_x = N_y (wrong pair).
- Adding the term of N containing x again (double counting).
- Forgetting to put "= C" at the end.
- Treating a non-exact equation as exact without checking.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | centre and radius from the general form | MINUS-G MINUS-F, ROOT G-F-C | Minus-g, minus-f — centre = (-g, -f); Root — radius = sqrt( g^2 + f^2 - c ) |
| 2 | sign of S11 | PO – ZO – NI | PO — Positive = Outside; ZO — Zero = On; NI — Negative = Inside |
| 3 | replacement rule (T = 0 rule) for tangent at a point | SQUARE-SPLIT, LINEAR-HALF, XY-CROSS | Square-split — x^2 becomes x x1, y^2 becomes y y1; Linear-half — 2gx becomes g(x + x1), 2fy becomes f(y + y1); XY-cross — 2hxy becomes h(x y1 + x1 y); Constant stays — c stays c |
| 4 | one equation, three names | TCP: Tangent, Chord of contact, Polar | T — Tangent when the point is on the circle; C — Chord of contact when the point is outside; P — Polar for any point |
| 5 | orthogonality condition | TWICE-GG, TWICE-FF = SUM-OF-Cs | Twice-gg — 2 g1 g2; Twice-ff — 2 f1 f2; Sum-of-Cs — c1 + c2 |
| 6 | properties of the radical axis | PEC: Perpendicular, Equal tangents, Common chord | P — Perpendicular to the line of centres; E — Equal tangent lengths from any point on it; C — Common chord for intersecting circles (common tangent for touching ones) |
| 7 | circle pencils | S + λ·(something) = 0 | S + λ S' — circle through the intersection of two circles; S + λ L — circle through the intersection of a circle and a line; S + λ T — circle touching a given circle at a given point (T = tangent there) |
| 8 | type of conic by eccentricity | E – P – H = Less – Just – Hyper | E — Ellipse: e is less than 1; P — Parabola: e is just 1; H — Hyperbola: e is hyper (greater than 1) |
| 9 | which way does it open? | THE SQUARED LETTER IS NOT THE AXIS | y^2 = ... — the parabola opens along the x-axis (the other letter); x^2 = ... — the parabola opens along the y-axis; +4a — opens toward the positive side; -4a — toward the negative side |
| 10 | parabola parameter point and focal chord | "A-T-SQUARE, TWO-A-T" and "t TIMES t-dash = MINUS ONE" | a t^2 — x-coordinate: a times t squared; 2 a t — y-coordinate: two a t; t1 t2 = -1 — the two ends of a focal chord |
| 11 | tangency conditions, all four conics | CPEH: c-squared, c-equals, plus, minus | Circle x^2 + y^2 = a^2 — c^2 = a^2 (1 + m^2); Parabola y^2 = 4ax — c = a/m; Ellipse — c^2 = a^2 m^2 + b^2 (plus); Hyperbola — c^2 = a^2 m^2 - b^2 (minus) |
| 12 | ellipse numbers: foci, directrices, latus rectum | "AE multiplies, A-by-E divides, two-B-squared over A" | ae — foci at (±ae, 0); a/e — directrices at x = ±a/e; 2b^2/a — length of the latus rectum |
| 13 | ellipse vs hyperbola relation | ELLIPSE SUBTRACTS, HYPERBOLA ADDS | Ellipse — b^2 = a^2 (1 - e^2) = a^2 - (ae)^2; Hyperbola — b^2 = a^2 (e^2 - 1) = (ae)^2 - a^2 |
| 14 | which coordinate takes cos and which sin | A-B with C-S: alphabetical pairing | a — goes with cos (x = a cos(theta)); b — goes with sin (y = b sin(theta)) |
| 15 | T = 0 rule for the ellipse tangent | SQUARE-SPLIT: x^2 to x x1, y^2 to y y1, constant stays | x^2/a^2 — becomes x x1/a^2; y^2/b^2 — becomes y y1/b^2; 1 — stays 1 |
| 16 | hyperbola, asymptotes, conjugate | H – A – C = 1 – 0 – (-1) | H — hyperbola: x^2/a^2 - y^2/b^2 = 1; A — asymptotes: the same expression = 0 (replace 1 by 0); C — conjugate hyperbola: the same expression = -1 |
| 17 | rectangular hyperbola in one line | A = B, E = ROOT-TWO, ASYMPTOTES AT RIGHT ANGLES | A = B — equal axes; E = root 2 — eccentricity; Right angles — asymptotes perpendicular, x y = c^2 form |
| 18 | tangency conditions for a line y = mx + c | ELLIPSE PLUS, HYPERBOLA MINUS | Ellipse — c^2 = a^2 m^2 + b^2; Hyperbola — c^2 = a^2 m^2 - b^2; Director circles — ellipse x^2 + y^2 = a^2 + b^2; hyperbola x^2 + y^2 = a^2 - b^2 |
| 19 | signs in the trigonometric integrals | CO-functions go negative | ∫ sin x = -cos x; ∫ cosec^2 x = -cot x; ∫ cosec x cot x = -cosec x |
| 20 | choosing the first function | I L A T E | I — Inverse trigonometric (sin^-1, tan^-1 ...); L — Logarithmic; A — Algebraic (powers of x); T — Trigonometric; E — Exponential |
| 21 | partial-fraction shapes | L-R-Q: Linear, Repeated, Quadratic | L — Linear factor (x - a): A/(x - a); R — Repeated factor (x - a)^2: A/(x - a) + B/(x - a)^2 (add one term per power); Q — Quadratic factor: (Ax + B)/(quadratic) - numerator one degree lower |
| 22 | pattern of the reduction formula | "Boundary term, then (n-1)/n times the n-2 integral" | Boundary term — -sin^(n-1) cos / n (cos^(n-1) sin / n for cosine); (n - 1)/n — the multiplier; I_(n-2) — the integral two powers down |
| 23 | three sums | ONE, SQUARE, CUBE: n(n+1)/2, n(n+1)(2n+1)/6, and the square of the first | Sum of r — n(n + 1)/2; Sum of r^2 — n(n + 1)(2n + 1)/6; Sum of r^3 — the square of the first sum |
| 24 | the King property and symmetry rules | KING: a + b - x; EVEN doubles, ODD zeroes | KING — replace x by (a + b - x), then add the two forms to get 2I; EVEN — f(-x) = f(x): integral over (-a, a) is double that over (0, a); ODD — f(-x) = -f(x): integral over (-a, a) is zero |
| 25 | Wallis's formula | "Drop by two; if ALL even, pi/2 appears" | Drop by two — numerator and denominator products descend by 2; All even — multiply by pi/2; Any odd — no pi/2 (the answer is a pure fraction) |
| 26 | area and volume integrals | AREA is y-dx; VOLUME is PI y-squared dx | Area — A = ∫ y dx (about x-axis); Volume — V = pi ∫ y^2 dx; Switch — about the y-axis swap x and y |
| 27 | order and degree | ORDER = RANK of the highest derivative; DEGREE = its EXPONENT | Order — which derivative is highest (y', y'', ...); Degree — the power to which that highest derivative is raised, once radicals are cleared |
| 28 | linear DE recipe | "P goes up into e": IF = e^(∫P dx), then y·IF = ∫(Q·IF) dx | Standard form — dy/dx + P y = Q (coefficient of dy/dx made 1); IF — e raised to the integral of P; Solution — y times IF equals integral of Q times IF |
| 29 | choosing the method | S – H – E – L: Separable, Homogeneous, Exact, Linear | S — try separating the variables first; H — if dy/dx = F(y/x), put y = vx; E — if M_y = N_x, it is exact; L — if dy/dx + Py = Q, use the integrating factor |
| 30 | exactness test | M-y equals N-x | M — coefficient of dx; differentiate with respect to y; N — coefficient of dy; differentiate with respect to x; Equal — the equation is exact |

---

## Sources

- Parent syllabus: `../TS_Class-12_Science-PCM.md`, section 4.2 (Mathematics Paper IIB), which records the eight-chapter structure from the Telugu Akademi Intermediate Second Year Mathematics IIB contents and corroborating syllabus summaries.
- Telugu Akademi, Intermediate Second Year Mathematics IIB textbook (Circle; System of Circles; Parabola; Ellipse; Hyperbola; Integration; Definite Integrals; Differential Equations).
- Standard coordinate-geometry and calculus results as treated in NCERT Class 11-12 Mathematics (Conic Sections, Integrals, Applications of Integrals, Differential Equations), used for cross-checking formulas.
- Sub-topic split and the reported 2026-27 content reductions: see the Unverified note under 'How to use these notes'.
