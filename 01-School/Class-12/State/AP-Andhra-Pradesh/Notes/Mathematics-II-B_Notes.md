---
notes_for: school|AP|Class-12|Science-PCM
board: BSEAP / BIEAP (Board of Intermediate Education, Andhra Pradesh)
level: Class 12 / Intermediate Second Year (Senior Secondary / Board)
subject: Mathematics II-B
textbook: Mathematics II-B, Intermediate Second Year (Telugu Akademi, current BIEAP edition)
session: 2026-27
mnemonic_count: 35
last_written: 2026-10-15
---

# Andhra Pradesh (BIEAP) Class 12 — Mathematics II-B: Complete Study Notes

*Based on the syllabus in `../AP_Class-12_Science-PCM.md` (section 3.2) · Textbook: Mathematics II-B, Telugu Akademi*

## How to use these notes

Eight chapters follow the syllabus order: coordinate geometry (circle to hyperbola), then calculus (integration, definite integrals) and differential equations. Every listed sub-topic has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and a 🧠 Mnemonic. Formulas are in plain text (sqrt, ^ for powers, integral written as INT). All mnemonics are collected in the Master List at the end.

Exam pattern: 75 marks, 3 hours. Section A: 10 x 2 marks; Section B: 5 x 4 marks; Section C: 5 x 7 marks.

> ⚠️ Unverified — BIEAP does not publish a chapter-wise marks blueprint, so no weightage is claimed. Integration constants (+C) are omitted in some worked lines for brevity; always write +C in indefinite integrals.

---

## Chapter 1 — Circle

### 1.1 Equation of a circle in standard form, centre and radius

**Definition.** A **circle** is the locus of a point at a constant distance (the **radius** r) from a fixed point (the **centre** C).

**Key facts**
1. Centre (h, k), radius r: (x - h)^2 + (y - k)^2 = r^2.
2. Centre at origin: x^2 + y^2 = r^2.
3. General form: x^2 + y^2 + 2gx + 2fy + c = 0, centre (-g, -f), radius sqrt(g^2 + f^2 - c).
4. The general second-degree equation represents a circle iff coefficient of x^2 = coefficient of y^2 and the xy term is absent.
5. Circle with diameter ends (x1, y1), (x2, y2): (x - x1)(x - x2) + (y - y1)(y - y2) = 0.
6. Parametric form: x = h + r cos t, y = k + r sin t.

**Rules.** The circle is real if g^2 + f^2 - c > 0, a point if it equals 0, imaginary if less.

**Worked example.** Find the centre and radius of x^2 + y^2 - 6x + 4y - 12 = 0. 2g = -6, g = -3; 2f = 4, f = 2. Centre (3, -2). r = sqrt(9 + 4 + 12) = 5.

**Common errors**
- Reading centre as (g, f) instead of (-g, -f).
- Dividing by the coefficient of x^2 forgotten when it is not 1.

> **🧠 Mnemonic — General circle**
> **G-F-C**
> G — Gx: centre x = minus g
> F — Fy: centre y = minus f
> C — radius uses C: sqrt(g^2 + f^2 - c)
> *Why it sticks:* centre is "minus g, minus f"; radius is the square root of "g-squared plus f-squared minus c".

### 1.2 Position of a point relative to a circle

**Definition.** A point P(x1, y1) lies **inside, on or outside** the circle S = x^2 + y^2 + 2gx + 2fy + c = 0 according to the sign of S1 = x1^2 + y1^2 + 2g x1 + 2f y1 + c.

**Key facts**
1. S1 < 0: P is inside; S1 = 0: on the circle; S1 > 0: outside.
2. **Power of a point** P w.r.t. the circle = S1 = (length of tangent from P)^2 when P is outside.
3. Length of the tangent from P = sqrt(S1).
4. Greatest and least distance from P to the circle = |CP| ± r.

**Rules.** Substitute the point in the left side of the equation (right side zero).

**Worked example.** Position of (2, 3) w.r.t. x^2 + y^2 - 4x - 6y + 9 = 0. S1 = 4 + 9 - 8 - 18 + 9 = -4 < 0: inside.

**Common errors**
- Comparing S1 with r^2 instead of with zero (the equation must be in the form with RHS 0).
- Taking the square root of a negative S1 for tangent length.

> **🧠 Mnemonic — Inside, on, outside**
> **N-Z-P**
> N — Negative S1: inside
> Z — Zero S1: on the circle
> P — Positive S1: outside
> *Why it sticks:* Negative = Near (inside), Positive = far.

### 1.3 Definition of a tangent

**Definition.** A **tangent** to a circle at a point P is the straight line that touches the circle at exactly one point P (two coincident intersection points); it is perpendicular to the radius at P.

**Key facts**
1. Tangent at (x1, y1) on x^2 + y^2 + 2gx + 2fy + c = 0: x x1 + y y1 + g(x + x1) + f(y + y1) + c = 0 (i.e. S1 = 0 form).
2. For x^2 + y^2 = a^2: x x1 + y y1 = a^2.
3. **Normal** at P passes through the centre.
4. Slope form: y = mx ± a sqrt(1 + m^2) touches x^2 + y^2 = a^2.
5. Tangent length from an external point: sqrt(S1).

**Rules.** Replace x^2 -> x x1, y^2 -> y y1, 2x -> (x + x1), 2y -> (y + y1) (**T = 0** rule).

**Worked example.** Tangent to x^2 + y^2 = 25 at (3, 4). x(3) + y(4) = 25, i.e. 3x + 4y = 25.

**Common errors**
- Using the formula for a point that is not on the circle (that gives the chord of contact).
- Forgetting that the normal passes through the centre.

> **🧠 Mnemonic — Tangent by replacement**
> **S-S-T**
> S — Square terms: x^2 -> x x1, y^2 -> y y1
> S — Single terms: 2gx -> g(x + x1)
> T — Tangent equation written as T = 0
> *Why it sticks:* split every square and every single term into "one of each point".

### 1.4 Position of a straight line relative to a circle and the tangency condition

**Definition.** A line L and a circle can **intersect in two points** (secant), **touch** (tangent) or **miss**. The line is a tangent iff the **perpendicular distance from the centre to the line equals the radius**.

**Key facts**
1. d < r: secant; d = r: tangent; d > r: no intersection.
2. d = |a h + b k + c| / sqrt(a^2 + b^2) for line ax + by + c = 0 and centre (h, k).
3. Line y = mx + c touches x^2 + y^2 = a^2 iff c^2 = a^2 (1 + m^2).
4. Length of chord cut by the line = 2 sqrt(r^2 - d^2).
5. Alternatively substitute y from the line into the circle and use discriminant D = 0.

**Rules.** Tangency: d = r, or D = 0 of the resulting quadratic.

**Worked example.** Show 3x + 4y - 25 = 0 touches x^2 + y^2 = 25. d = |0 + 0 - 25| / 5 = 5 = r. Tangent.

**Common errors**
- Forgetting sqrt(a^2 + b^2) in the denominator.
- Using c^2 = a^2 (1 + m^2) with a^2 replaced by the radius instead of radius squared.

> **🧠 Mnemonic — Distance vs radius**
> **D-R-S-T-N**
> D < R — Secant (cuts)
> D = R — Tangent (touches)
> D > R — None (misses)
> *Why it sticks:* distance versus radius decides cut, touch, miss.

### 1.5 Chord of contact and polar

**Definition.** From an external point P(x1, y1), two tangents touch the circle at A and B; the line AB is the **chord of contact**. The **polar** of P w.r.t. the circle is the line S1-form **T = 0**, which for an external P is its chord of contact; P is the **pole**.

**Key facts**
1. Chord of contact (and polar) of P: x x1 + y y1 + g(x + x1) + f(y + y1) + c = 0.
2. For x^2 + y^2 = a^2: x x1 + y y1 = a^2.
3. If P is on the circle, the polar is the tangent at P.
4. If P is inside, the polar is still a line outside the circle.
5. **Conjugate points:** each lies on the other's polar.
6. Length of chord of contact = 2 r L / sqrt(r^2 + L^2), L = tangent length.

**Rules.** Polar of P = T = 0; pole of a line is found by comparing with T = 0.

**Worked example.** Find the chord of contact of P(5, 0) with x^2 + y^2 = 9. Replace: 5x + 0 = 9, i.e. x = 9/5.

**Common errors**
- Giving the tangent formula but calling it chord of contact for an inside point without noting polar.
- Not equating the coefficients properly when finding a pole.

> **🧠 Mnemonic — Polar = T = 0**
> **P-T-Z**
> P — Polar of P
> T — is the T equation
> Z — set to Zero (T = 0)
> *Why it sticks:* tangent, chord of contact and polar all share the same T = 0 expression.

### 1.6 Relative position of two circles

**Definition.** Two circles with centres C1, C2 and radii r1, r2 are placed relative to each other according to the distance d = C1C2 compared with r1 + r2 and |r1 - r2|.

**Key facts**
1. d > r1 + r2: separate (4 common tangents).
2. d = r1 + r2: touch externally (3 common tangents).
3. |r1 - r2| < d < r1 + r2: intersect (2 common tangents).
4. d = |r1 - r2|: touch internally (1 common tangent).
5. d < |r1 - r2|: one inside the other (0 common tangents).
6. Common tangents: 2 direct and 2 transverse when separate.

**Rules.** Compare d with the sum and difference of radii; count tangents from the case.

**Worked example.** Circles x^2 + y^2 = 4 and (x - 3)^2 + y^2 = 1. C1 = (0, 0), r1 = 2; C2 = (3, 0), r2 = 1; d = 3 = r1 + r2: touch externally.

**Common errors**
- Confusing internal and external touch.
- Forgetting that no common tangent exists when one lies wholly inside.

> **🧠 Mnemonic — Common tangents 4-3-2-1-0**
> **4-3-2-1-0 countdown**
> 4 — Far apart (separate)
> 3 — touch externally
> 2 — intersect
> 1 — touch internally
> 0 — one inside the other
> *Why it sticks:* as the circles move closer, the tangent count counts down 4, 3, 2, 1, 0.

---

## Chapter 2 — System of Circles

### 2.1 Angle between two intersecting circles

**Definition.** The **angle between two intersecting circles** is the angle between their tangents (or equivalently radii) at a common point of intersection. Circles are **orthogonal** when this angle is 90 degrees.

**Key facts**
1. For circles with radii r1, r2 and centre distance d: cos(theta) = (r1^2 + r2^2 - d^2) / (2 r1 r2).
2. For S1 = x^2 + y^2 + 2g1 x + 2f1 y + c1 = 0 and S2 = x^2 + y^2 + 2g2 x + 2f2 y + c2 = 0: cos(theta) = |c1 + c2 - 2 g1 g2 - 2 f1 f2| / (2 sqrt(g1^2 + f1^2 - c1) sqrt(g2^2 + f2^2 - c2)).
3. Orthogonality condition: 2 g1 g2 + 2 f1 f2 = c1 + c2.
4. For orthogonal circles d^2 = r1^2 + r2^2.

**Rules.** The angle between tangents equals the angle between the radii (or its supplement).

**Worked example.** Show that x^2 + y^2 - 2x = 0 and x^2 + y^2 - 2y = 0 cut orthogonally. Here g1 = -1, f1 = 0, c1 = 0 and g2 = 0, f2 = -1, c2 = 0. LHS: 2g1g2 + 2f1f2 = 0 + 0 = 0; RHS: c1 + c2 = 0. Equal, so orthogonal. Check: centres (1, 0), (0, 1), d^2 = 2 = r1^2 + r2^2 = 1 + 1.

**Common errors**
- Applying the orthogonality condition when the circles are not in the form with x^2 and y^2 coefficients 1.
- Using the sum instead of the signed combination 2g1g2 + 2f1f2.

> **🧠 Mnemonic — Orthogonal circles**
> **2GG + 2FF = C + C**
> 2 g1 g2 + 2 f1 f2 = c1 + c2
> *Why it sticks:* read it aloud as "two gee-gee plus two eff-eff equals see plus see".

### 2.2 Radical axis of two circles

**Definition.** The **radical axis** of two circles is the locus of a point whose **powers** with respect to the two circles are equal. For S1 = 0 and S2 = 0 it is **S1 - S2 = 0**, a straight line.

**Key facts**
1. For intersecting circles it is the common chord; for touching circles, the common tangent at the contact point.
2. It is perpendicular to the line of centres.
3. **Radical centre:** the three radical axes of three circles (centres not collinear) meet at a point, from which tangents to all three circles have equal length.
4. The radical axis is the same as the locus from which tangents drawn to both circles are equal in length.
5. Circles x^2 + y^2 + 2g1 x + ... : radical axis 2(g1 - g2)x + 2(f1 - f2)y + c1 - c2 = 0.

**Rules.** Subtract the two equations (both with x^2 + y^2 coefficient 1).

**Worked example.** Radical axis of x^2 + y^2 - 4x - 6y + 9 = 0 and x^2 + y^2 - 2x - 4y + 4 = 0. Subtract: -2x - 2y + 5 = 0, i.e. 2x + 2y - 5 = 0.

**Common errors**
- Subtracting without normalising coefficient of x^2 and y^2 to 1.
- Forgetting that for concentric circles the radical axis does not exist (it lies at infinity).

> **🧠 Mnemonic — Radical axis**
> **R-A-M-S**
> R — Radical axis = locus of equal power
> A — Axis is a line perpendicular to the line of centres
> M — Minus: S1 minus S2 = 0
> S — Same tangent length from every point
> *Why it sticks:* subtract ("minus") the two circles to get the axis.

---

## Chapter 3 — Parabola

### 3.1 Conic sections

**Definition.** A **conic section** is the locus of a point P whose distance from a fixed point (**focus**) bears a constant ratio **e** (the **eccentricity**) to its perpendicular distance from a fixed line (**directrix**): SP / PM = e.

**Key facts**
1. e < 1: **ellipse**; e = 1: **parabola**; e > 1: **hyperbola**; e = 0 gives a circle (limit).
2. Conics arise by cutting a double cone with a plane.
3. Axis: the line through the focus perpendicular to the directrix; vertex: the point on the conic on the axis.
4. **Latus rectum:** the chord through the focus perpendicular to the axis.
5. Second-degree equation ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0: pair of lines/conic depending on the determinant, with h^2 - ab < 0 ellipse type, = 0 parabola type, > 0 hyperbola type.

**Rules.** Find the conic's type from e: compare e with 1.

**Worked example.** Focus (2, 0), directrix x = -2, e = 1: SP^2 = PM^2 gives (x - 2)^2 + y^2 = (x + 2)^2, so y^2 = 8x: a parabola.

**Common errors**
- Assuming e is defined for the circle (e = 0 is a limiting case).
- Measuring PM to the wrong line.

> **🧠 Mnemonic — Eccentricity**
> **E-P-H**
> E — e < 1: Ellipse
> P — e = 1: Parabola
> H — e > 1: Hyperbola
> *Why it sticks:* alphabetical E, P, H follows the increasing size of e.

### 3.2 Equation of the parabola in standard form

**Definition.** A **parabola** is the locus of a point equidistant from a fixed point (focus S) and a fixed line (directrix). Its **standard form** is **y^2 = 4ax** (a > 0).

**Key facts** (for y^2 = 4ax)
1. Vertex (0, 0); focus (a, 0); directrix x = -a; axis: x-axis.
2. Latus rectum: x = a, length 4a; ends (a, ±2a).
3. Focal distance of P(x1, y1): x1 + a.
4. Parametric form: x = a t^2, y = 2at.
5. Other forms: y^2 = -4ax (opens left), x^2 = 4ay (opens up), x^2 = -4ay (opens down).
6. For (y - k)^2 = 4a(x - h): vertex (h, k), focus (h + a, k).

**Rules.** Compare the given equation with y^2 = 4ax to read off a.

**Worked example.** Find the focus, directrix and latus rectum of y^2 = 12x. 4a = 12, a = 3. Focus (3, 0); directrix x = -3; LR length = 12.

**Common errors**
- Taking 'a' as the coefficient (it is coefficient/4).
- Writing the directrix as x = a.

> **🧠 Mnemonic — y^2 = 4ax at a glance**
> **V-F-D-L**
> V — Vertex (0, 0)
> F — Focus (a, 0)
> D — Directrix x = -a
> L — Latus rectum 4a
> *Why it sticks:* focus and directrix sit at +a and -a, equally far on either side of the vertex.

### 3.3 Equation of tangent and normal at a point

**Definition.** The **tangent** at P touches the parabola at P only; the **normal** at P is the line through P perpendicular to the tangent.

**Key facts** (for y^2 = 4ax)
1. Tangent at (x1, y1): y y1 = 2a(x + x1).
2. Tangent at the parameter t: t y = x + a t^2.
3. Normal at (x1, y1): y - y1 = -(y1 / 2a)(x - x1).
4. Normal at t: y = -t x + 2at + a t^3.
5. Slope form: tangent y = mx + a/m; condition for y = mx + c to touch: c = a/m.
6. Normal slope form: y = mx - 2am - a m^3.

**Rules.** Slope of tangent at (x1, y1) = 2a/y1; slope of normal = -y1/(2a).

**Worked example.** Tangent to y^2 = 8x at (2, 4). a = 2. y(4) = 4(x + 2), so y = x + 2.

**Common errors**
- Writing y y1 = 2a(x - x1) (sign error: it is x + x1).
- Using the tangent slope for the normal.

> **🧠 Mnemonic — Parabola tangent by replacement**
> **Y-Y1 / 2A-X-X1**
> Y-Y1 — y^2 becomes y times y1
> 2A-X-X1 — 4ax becomes 2a times (x + x1)
> *Why it sticks:* the T = 0 trick on y^2 - 4ax = 0.

---

## Chapter 4 — Ellipse

### 4.1 Equation of the ellipse in standard form

**Definition.** An **ellipse** is the locus of a point whose distances from two fixed points (**foci**) have a constant sum 2a. Equivalently e < 1 in the focus-directrix definition. **Standard form:** **x^2/a^2 + y^2/b^2 = 1**, a > b > 0.

**Key facts**
1. Centre (0, 0); vertices (±a, 0); major axis length 2a; minor axis length 2b.
2. b^2 = a^2 (1 - e^2); eccentricity e = sqrt(1 - b^2/a^2) < 1.
3. Foci (±ae, 0); directrices x = ±a/e.
4. Latus rectum length 2b^2/a; ends (ae, ±b^2/a).
5. Sum of focal distances of any point = 2a; focal distances: a ± e x1.
6. If b > a, major axis is along y: foci (0, ±be), e = sqrt(1 - a^2/b^2).

**Rules.** a^2 is under the larger denominator in the major-axis direction.

**Worked example.** For x^2/25 + y^2/9 = 1: a = 5, b = 3; e = sqrt(1 - 9/25) = 4/5; foci (±4, 0); directrices x = ±25/4; LR = 2(9)/5 = 18/5.

**Common errors**
- Using e = sqrt(a^2 + b^2)/a (hyperbola formula).
- Putting the foci on the wrong axis.

> **🧠 Mnemonic — Ellipse constants**
> **B-A-E**
> B — b^2 = a^2 (1 - e^2)
> A — focal distances Add to 2a
> E — foci at (±ae, 0)
> *Why it sticks:* "bae" holds the relation, the sum and the focus.

### 4.2 Parametric equations

**Definition.** The **parametric equations** of the ellipse x^2/a^2 + y^2/b^2 = 1 are **x = a cos theta, y = b sin theta**, where theta is the **eccentric angle** of the point.

**Key facts**
1. The auxiliary circle x^2 + y^2 = a^2: the point (a cos theta, a sin theta) corresponds to P.
2. theta is not the angle OP makes with the x-axis.
3. Point (a cos theta, b sin theta) always satisfies the ellipse equation.
4. For centre (h, k): x = h + a cos theta, y = k + b sin theta.
5. Area of the ellipse = pi a b.

**Rules.** Replace (x, y) by (a cos theta, b sin theta) to use a single variable.

**Worked example.** Find the point of the ellipse x^2/16 + y^2/9 = 1 with eccentric angle 60 degrees. (4 cos 60, 3 sin 60) = (2, 3 sqrt3 / 2).

**Common errors**
- Interchanging a and b (cos goes with a, the x semi-axis).
- Treating theta as the polar angle.

> **🧠 Mnemonic — Which goes with which**
> **A-C-B-S**
> A — a goes with
> C — Cos (x = a cos theta)
> B — b goes with
> S — Sin (y = b sin theta)
> *Why it sticks:* alphabetical A, B pair with C, S in order.

### 4.3 Tangent and normal at a point

**Definition.** The **tangent** at P(x1, y1) on the ellipse touches it only at P; the **normal** is the perpendicular to the tangent at P.

**Key facts** (for x^2/a^2 + y^2/b^2 = 1)
1. Tangent at (x1, y1): x x1/a^2 + y y1/b^2 = 1.
2. Tangent at eccentric angle theta: x cos(theta)/a + y sin(theta)/b = 1.
3. Normal at (x1, y1): a^2 x / x1 - b^2 y / y1 = a^2 - b^2.
4. Normal at theta: a x sec(theta) - b y cosec(theta) = a^2 - b^2.
5. Slope form tangent: y = mx ± sqrt(a^2 m^2 + b^2); condition c^2 = a^2 m^2 + b^2.
6. Tangent slope at (x1, y1) = -b^2 x1 / (a^2 y1).

**Rules.** T = 0 rule: x^2 -> x x1, y^2 -> y y1.

**Worked example.** Tangent to x^2/9 + y^2/4 = 1 at (0, 2). x(0)/9 + y(2)/4 = 1 gives y = 2.

**Common errors**
- Writing x x1/a + y y1/b = 1 (denominators must be squared).
- Mixing the normal and tangent formulas.

> **🧠 Mnemonic — Ellipse tangent form**
> **XX1-over-A2**
> xx1 over a^2, plus yy1 over b^2, equals 1
> *Why it sticks:* each x^2 becomes "x times x1", and denominators stay the same squares.

---

## Chapter 5 — Hyperbola

### 5.1 Equation of the hyperbola in standard form

**Definition.** A **hyperbola** is the locus of a point whose distances from two fixed points (**foci**) have a constant difference 2a. Equivalent: e > 1. **Standard form:** **x^2/a^2 - y^2/b^2 = 1**.

**Key facts**
1. Centre (0, 0); vertices (±a, 0); transverse axis 2a (x-axis); conjugate axis 2b.
2. b^2 = a^2 (e^2 - 1); e = sqrt(1 + b^2/a^2) > 1.
3. Foci (±ae, 0); directrices x = ±a/e.
4. Latus rectum length 2b^2/a.
5. Asymptotes: y = ± (b/a) x (equation x^2/a^2 - y^2/b^2 = 0).
6. Rectangular hyperbola: a = b, e = sqrt 2; conjugate hyperbola: -x^2/a^2 + y^2/b^2 = 1.

**Rules.** The positive term identifies the transverse axis.

**Worked example.** For x^2/16 - y^2/9 = 1: a = 4, b = 3; e = sqrt(1 + 9/16) = 5/4; foci (±5, 0); asymptotes y = ±(3/4)x; LR = 2(9)/4 = 9/2.

**Common errors**
- Using 1 - b^2/a^2 (the ellipse formula).
- Choosing the wrong axis as transverse.

> **🧠 Mnemonic — Ellipse vs hyperbola**
> **E-H**
> E — Ellipse: b^2 = a^2 (1 minus e^2)
> H — Hyperbola: b^2 = a^2 (e^2 minus 1)
> *Why it sticks:* the ellipse has e < 1, so 1 comes first; the hyperbola has e > 1, so e^2 comes first.

### 5.2 Parametric equations

**Definition.** The hyperbola x^2/a^2 - y^2/b^2 = 1 has parametric equations **x = a sec(theta), y = b tan(theta)**, theta being the parameter.

**Key facts**
1. sec^2 - tan^2 = 1 verifies the equation.
2. Another form: x = a cosh t, y = b sinh t (right branch).
3. For the rectangular hyperbola xy = c^2: x = ct, y = c/t.
4. For centre (h, k): x = h + a sec(theta), y = k + b tan(theta).
5. theta is restricted away from pi/2 and 3 pi/2.

**Rules.** Use x = a sec(theta), y = b tan(theta) to reduce the problem to one variable.

**Worked example.** Verify (a sec t, b tan t) lies on the hyperbola: sec^2 t - tan^2 t = 1. True. For a = 3, b = 2, t = 60 degrees: (3 x 2, 2 sqrt3) = (6, 2 sqrt3).

**Common errors**
- Using cos and sin (that is the ellipse).
- Confusing sec with 1/sin.

> **🧠 Mnemonic — Hyperbola parametrisation**
> **SEC-TAN**
> SEC — x = a Sec(theta)
> TAN — y = b Tan(theta)
> (Cos and Sin are for the ellipse)
> *Why it sticks:* sec^2 - tan^2 = 1 has a minus, just like the hyperbola.

### 5.3 Tangent and normal at a point

**Definition.** The **tangent** at P on the hyperbola touches it at P only; the **normal** is perpendicular to it at P.

**Key facts** (for x^2/a^2 - y^2/b^2 = 1)
1. Tangent at (x1, y1): x x1/a^2 - y y1/b^2 = 1.
2. Tangent at theta: x sec(theta)/a - y tan(theta)/b = 1.
3. Normal at (x1, y1): a^2 x / x1 + b^2 y / y1 = a^2 + b^2.
4. Normal at theta: a x cos(theta) + b y cot(theta) = a^2 + b^2.
5. Slope form: y = mx ± sqrt(a^2 m^2 - b^2); condition c^2 = a^2 m^2 - b^2.
6. Tangent slope = b^2 x1 / (a^2 y1).

**Rules.** T = 0 rule again; change the sign of the y term compared with the ellipse.

**Worked example.** Tangent to x^2/9 - y^2/16 = 1 at (5, 16/3). The point lies on the curve since 25/9 - (256/9)/16 = 25/9 - 16/9 = 1. Tangent: 5x/9 - (16/3)y/16 = 1 -> 5x/9 - y/3 = 1 -> 5x - 3y = 9.

**Common errors**
- Using plus in the tangent form.
- In the slope condition using a^2 m^2 + b^2 (ellipse).

> **🧠 Mnemonic — Signs: ellipse vs hyperbola**
> **E-P / H-M**
> E-P — Ellipse: Plus in c^2 = a^2 m^2 + b^2
> H-M — Hyperbola: Minus in c^2 = a^2 m^2 - b^2
> *Why it sticks:* the sign in the tangency condition follows the sign in the curve's equation.

---

## Chapter 6 — Integration

### 6.1 Integration as the inverse of differentiation

**Definition.** If d/dx [F(x)] = f(x), then F is an **antiderivative** of f and the **indefinite integral** is **INT f(x) dx = F(x) + C**, where C is the arbitrary constant of integration.

**Key facts**
1. Integration reverses differentiation; the answer is a family of curves differing by a constant.
2. d/dx [INT f dx] = f.
3. C is needed in an indefinite integral; omitted in a definite integral.
4. INT f dx is called the integral; f the integrand.

**Rules.** To verify, differentiate the result and get back the integrand.

**Worked example.** INT x^3 dx = x^4/4 + C, because d/dx (x^4/4) = x^3.

**Common errors**
- Omitting +C.
- Differentiating instead of integrating.

> **🧠 Mnemonic — Power rule**
> **U-D-I-V (Up, Divide)**
> U — raise the power Up by 1
> D — Divide by the new power
> *Why it sticks:* the reverse of differentiate (bring power down, reduce by 1).

### 6.2 Standard forms and properties

**Definition.** **Standard integrals** are basic results derived directly from standard derivatives, from which all other integrals are built.

**Key facts**
1. INT x^n dx = x^(n+1)/(n+1) + C (n not -1); INT dx/x = ln|x| + C.
2. INT e^x dx = e^x + C; INT a^x dx = a^x / ln a + C.
3. INT sin x dx = -cos x + C; INT cos x dx = sin x + C; INT sec^2 x dx = tan x + C; INT cosec^2 x dx = -cot x + C; INT sec x tan x dx = sec x + C; INT cosec x cot x dx = -cosec x + C.
4. INT dx/sqrt(1 - x^2) = sin^-1 x + C; INT dx/(1 + x^2) = tan^-1 x + C; INT dx/(x sqrt(x^2 - 1)) = sec^-1 x + C.
5. INT dx/(x^2 - a^2) = (1/2a) ln|(x - a)/(x + a)| + C; INT dx/(a^2 - x^2) = (1/2a) ln|(a + x)/(a - x)| + C; INT dx/sqrt(x^2 ± a^2) = ln|x + sqrt(x^2 ± a^2)| + C.
6. **Properties:** INT k f dx = k INT f dx; INT (f ± g) dx = INT f dx ± INT g dx.

**Rules.** INT f(ax + b) dx = F(ax + b)/a + C.

**Worked example.** INT (3x^2 + 2/x - e^x) dx = x^3 + 2 ln|x| - e^x + C.

**Common errors**
- Writing INT cos x dx = -sin x, or INT sin x dx = cos x (the minus belongs to INT sin x dx = -cos x).
- Forgetting division by a in INT f(ax + b) dx.

> **🧠 Mnemonic — Signs of trig integrals**
> **CO-means-MINUS**
> CO — every result that starts with "co" (cos, cot, cosec) carries a minus sign
> INT sin x = -cos x
> INT cosec^2 x = -cot x
> INT cosec x cot x = -cosec x
> *Why it sticks:* every integral whose result starts with "co" carries a minus sign.

### 6.3 Method of substitution for algebraic, exponential, logarithmic, trigonometric and inverse trigonometric functions

**Definition.** **Integration by substitution** changes the variable: put x = g(t) (or t = h(x)) so that INT f(g(t)) g'(t) dt replaces INT f(x) dx.

**Key facts**
1. **Algebraic:** t = inner expression, e.g. INT x sqrt(x^2 + 1) dx, t = x^2 + 1.
2. **Exponential/logarithmic:** INT f'(x)/f(x) dx = ln|f(x)| + C; INT (ln x)^n / x dx, t = ln x.
3. **Trigonometric:** INT tan x dx = ln|sec x| + C; INT cot x dx = ln|sin x| + C; INT sec x dx = ln|sec x + tan x| + C; INT cosec x dx = ln|cosec x - cot x| + C.
4. **Inverse trigonometric:** put x = a sin t, a tan t or a sec t to remove square roots; INT sin^-1 x dx via parts.
5. Standard: INT f'(x) [f(x)]^n dx = [f(x)]^(n+1)/(n+1) + C.

**Rules.** Always change dx to dt and the limits (for definite integrals) along with the substitution.

**Worked example.** INT 2x cos(x^2) dx. Put t = x^2, dt = 2x dx: INT cos t dt = sin t + C = sin(x^2) + C.

**Common errors**
- Not converting dx fully.
- Leaving the answer in t.

> **🧠 Mnemonic — Steps of substitution**
> **I-N-S-I-D-E**
> I — Identify the inner function
> N — Name it t
> S — Substitute
> I — Integrate in t
> D — Differentiate to convert dx
> E — Express back in x
> *Why it sticks:* the recipe walks inwards then back out.

### 6.4 Integration by parts

**Definition.** **Integration by parts:** **INT u v dx = u INT v dx - INT (u' INT v dx) dx**, derived from the product rule.

**Key facts**
1. Choice of u by **ILATE**: Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential, in that priority.
2. INT e^x [f(x) + f'(x)] dx = e^x f(x) + C.
3. INT ln x dx = x ln x - x + C; INT tan^-1 x dx = x tan^-1 x - (1/2) ln(1 + x^2) + C.
4. For a product that repeats (e.g. e^x sin x), apply parts twice and solve for the integral.
5. INT sqrt(a^2 - x^2) dx = (x/2) sqrt(a^2 - x^2) + (a^2/2) sin^-1(x/a) + C.

**Rules.** The first function u is chosen by ILATE; the second v is integrated.

**Worked example.** INT x e^x dx: u = x, v = e^x. = x e^x - INT e^x dx = e^x (x - 1) + C.

**Common errors**
- Choosing u = e^x and v = x, which complicates the integral.
- Missing the minus sign in the formula.

> **🧠 Mnemonic — ILATE**
> **I-L-A-T-E**
> I — Inverse trigonometric
> L — Logarithmic
> A — Algebraic
> T — Trigonometric
> E — Exponential
> *Why it sticks:* the first function in this list is taken as u (the one to differentiate).

### 6.5 Partial-fraction method

**Definition.** To integrate a rational function, first resolve it into **partial fractions** (see Mathematics II-A, Chapter 7) and then integrate each term.

**Key facts**
1. INT dx/(x - a) = ln|x - a| + C.
2. INT dx/(x - a)^2 = -1/(x - a) + C.
3. INT (Ax + B)/(x^2 + a^2) dx = (A/2) ln(x^2 + a^2) + (B/a) tan^-1(x/a) + C.
4. For an improper fraction, divide first.
5. Linear denominators with distinct factors give logs; repeated factors give reciprocal terms; irreducible quadratics give logs and inverse tangents.

**Rules.** Integrand -> proper fraction -> partial fractions -> term-by-term integration.

**Worked example.** INT dx/((x - 1)(x - 2)). 1/((x - 1)(x - 2)) = 1/(x - 2) - 1/(x - 1). Integral = ln|x - 2| - ln|x - 1| + C = ln|(x - 2)/(x - 1)| + C.

**Common errors**
- Not dividing an improper fraction.
- Wrong signs of the constants A, B.

> **🧠 Mnemonic — Partial fraction integration**
> **D-R-S-I**
> D — Divide if improper
> R — Resolve into partial fractions
> S — Separate the terms
> I — Integrate each
> *Why it sticks:* four steps in order.

### 6.6 Reduction formulae

**Definition.** A **reduction formula** expresses an integral I_n in terms of a similar integral with a lower index (I_(n-1) or I_(n-2)), so repeated use reduces the problem to a basic integral.

**Key facts**
1. I_n = INT sin^n x dx = -(sin^(n-1) x cos x)/n + ((n - 1)/n) I_(n-2).
2. J_n = INT cos^n x dx = (cos^(n-1) x sin x)/n + ((n - 1)/n) J_(n-2).
3. INT tan^n x dx = tan^(n-1) x/(n - 1) - INT tan^(n-2) x dx.
4. INT x^n e^(ax) dx = x^n e^(ax)/a - (n/a) INT x^(n-1) e^(ax) dx.
5. INT (ln x)^n dx = x (ln x)^n - n INT (ln x)^(n-1) dx.
6. Derived by integration by parts.

**Rules.** Apply the formula repeatedly until the index reaches 0 or 1.

**Worked example.** INT sin^3 x dx using I_n with n = 3: I_3 = -(sin^2 x cos x)/3 + (2/3) I_1, I_1 = -cos x. So I_3 = -(sin^2 x cos x)/3 - (2/3) cos x + C.

**Common errors**
- Writing (n-1)/n as n/(n-1).
- Not stopping at the base case.

> **🧠 Mnemonic — Reduction pattern**
> **N-1-OVER-N**
> n minus 1, over n, times the integral with index n - 2
> *Why it sticks:* the coefficient is (n-1)/n and the index drops by 2 for sine and cosine powers.

---

## Chapter 7 — Definite Integrals

### 7.1 Definite integral as the limit of a sum

**Definition.** For a continuous f on [a, b], the **definite integral** is **INT[a to b] f(x) dx = lim (n -> infinity) Σ f(a + r h) h**, where h = (b - a)/n and the sum runs r = 1 to n (right-end Riemann sum).

**Key facts**
1. Divide [a, b] into n equal strips of width h.
2. Useful sums: Σr = n(n+1)/2; Σr^2 = n(n+1)(2n+1)/6; Σr^3 = [n(n+1)/2]^2.
3. As n -> infinity, h -> 0 and nh = b - a.
4. Also used to evaluate limits of series: lim (1/n) Σ f(r/n) = INT[0 to 1] f(x) dx.
5. Geometrically, the sum of areas of thin rectangles under the curve.

**Rules.** INT[a to b] f dx = lim h Σ[r=1 to n] f(a + rh), nh = b - a.

**Worked example.** Evaluate INT[0 to 1] x dx by the limit of a sum. h = 1/n, f(rh) = r/n. Sum = (1/n) Σ r/n = (1/n^2)(n(n+1)/2) = (n+1)/(2n) -> 1/2.

**Common errors**
- Using wrong limits for r (starting at 0 vs 1 only affects a finite number of terms but changes the form).
- Forgetting the factor h.

> **🧠 Mnemonic — Limit-of-sum recipe**
> **H-S-L**
> H — find h = (b - a)/n
> S — write the Sum of f(a + rh) h
> L — take the Limit as n -> infinity
> *Why it sticks:* H, S, L are the three moves in order.

### 7.2 Interpretation as area

**Definition.** For f(x) >= 0 on [a, b], **INT[a to b] f(x) dx is the area bounded by the curve y = f(x), the x-axis and the lines x = a, x = b**.

**Key facts**
1. If f(x) < 0 on part of the interval, that part contributes a negative value; area is taken as the absolute value.
2. Total area = sum of areas of segments where the sign is constant.
3. Area is a positive quantity; the definite integral is a signed quantity.
4. Area w.r.t. the y-axis: INT x dy between y-limits.

**Rules.** Area = INT |f(x)| dx. Split at the zeros of f where the sign changes.

**Worked example.** Area under y = x^2 from x = 0 to x = 3: INT[0 to 3] x^2 dx = 27/3 = 9 square units.

**Common errors**
- Integrating sin x from 0 to 2 pi and getting 0 as the "area".
- Writing area as negative.

> **🧠 Mnemonic — Area signs**
> **A-B-S**
> A — Above the axis: positive
> B — Below the axis: negative integral
> S — Split and take Sizes (absolute values) for area
> *Why it sticks:* ABS reminds us to use absolute values.

### 7.3 Fundamental theorem of integral calculus

**Definition.** **Fundamental theorem:** if F is an antiderivative of the continuous f on [a, b], then **INT[a to b] f(x) dx = F(b) - F(a)**. The first form: if G(x) = INT[a to x] f(t) dt, then G'(x) = f(x).

**Key facts**
1. No constant is needed: C cancels in F(b) - F(a).
2. It links the limit-of-sum definition with antiderivatives.
3. Notation: [F(x)] from a to b.
4. Leibniz rule: d/dx INT[g(x) to h(x)] f(t) dt = f(h) h' - f(g) g'.

**Rules.** Find antiderivative, substitute upper then lower limit, subtract.

**Worked example.** INT[1 to 2] (3x^2 + 1) dx = [x^3 + x] from 1 to 2 = (8 + 2) - (1 + 1) = 8.

**Common errors**
- Subtracting in the wrong order, F(a) - F(b).
- Adding C and then forgetting that it cancels.

> **🧠 Mnemonic — Fundamental theorem**
> **U-M-L (Upper Minus Lower)**
> U — Upper limit value
> M — Minus
> L — Lower limit value
> *Why it sticks:* upper minus lower, always in that order.

### 7.4 Properties

**Definition.** The **properties of definite integrals** are rules that simplify evaluation without finding the antiderivative.

**Key facts**
1. INT[a to b] f(x) dx = INT[a to b] f(t) dt (variable is dummy).
2. INT[a to b] f dx = -INT[b to a] f dx.
3. INT[a to b] f dx = INT[a to c] f dx + INT[c to b] f dx.
4. INT[0 to a] f(x) dx = INT[0 to a] f(a - x) dx.
5. INT[a to b] f(x) dx = INT[a to b] f(a + b - x) dx.
6. INT[-a to a] f dx = 2 INT[0 to a] f dx if f is even; 0 if f is odd.
7. INT[0 to 2a] f dx = 2 INT[0 to a] f dx if f(2a - x) = f(x); 0 if f(2a - x) = -f(x).

**Rules.** Use property 5 (a + b - x) to evaluate integrals like INT[0 to pi/2] sin x/(sin x + cos x) dx.

**Worked example.** I = INT[0 to pi/2] sin x/(sin x + cos x) dx. Using property 4, I = INT cos x/(sin x + cos x) dx. Adding: 2I = INT 1 dx = pi/2, so I = pi/4.

**Common errors**
- Applying the even/odd property when limits are not symmetric.
- Forgetting to double after using the even-function rule.

> **🧠 Mnemonic — Symmetry of limits**
> **E-2 / O-0**
> E-2 — Even function over [-a, a]: twice the half integral
> O-0 — Odd function over [-a, a]: zero
> *Why it sticks:* Even gives Two, Odd gives Zero.

### 7.5 Reduction formulae

**Definition.** **Reduction formulae for definite integrals** relate I_n over a fixed interval to I_(n-2) (or I_(n-1)), leading to closed-form values such as Wallis' formulae.

**Key facts**
1. INT[0 to pi/2] sin^n x dx = INT[0 to pi/2] cos^n x dx = ((n-1)/n) INT[0 to pi/2] sin^(n-2) x dx.
2. For even n: (n-1)(n-3)...1 / n(n-2)...2 x (pi/2); for odd n: (n-1)(n-3)...2 / n(n-2)...3.
3. INT[0 to pi/2] sin^m x cos^n x dx: the same pattern (Gamma-type products).
4. INT[0 to infinity] x^n e^(-x) dx = n! for positive integer n.

**Rules.** Multiply the descending alternate fractions down to 1 or 2; include pi/2 only when n is even.

**Worked example.** INT[0 to pi/2] sin^6 x dx = (5/6)(3/4)(1/2)(pi/2) = 5 pi/32.

**Common errors**
- Including pi/2 for odd n.
- Mixing numerators and denominators.

> **🧠 Mnemonic — Wallis' formula**
> **E-P / O-N**
> E-P — Even power: includes Pi/2
> O-N — Odd power: No pi/2
> *Why it sticks:* "even gives pi" is the only factor that distinguishes the two cases.

### 7.6 Applications to areas

**Definition.** The **area between curves** y = f(x) and y = g(x) from x = a to x = b (f >= g) is **INT[a to b] [f(x) - g(x)] dx**.

**Key facts**
1. Find the points of intersection first to fix limits.
2. Area of the circle x^2 + y^2 = a^2: pi a^2 (4 INT[0 to a] sqrt(a^2 - x^2) dx).
3. Area of the ellipse x^2/a^2 + y^2/b^2 = 1: pi a b.
4. Area bounded by y^2 = 4ax and its latus rectum x = a: (8/3) a^2.
5. Area between y^2 = 4ax and x^2 = 4by: 16ab/3.
6. For regions symmetric about an axis, double the half.

**Rules.** Area = INT (upper curve - lower curve) dx, or INT (right - left) dy.

**Worked example.** Area between y = x and y = x^2. Intersect at x = 0, 1. Area = INT[0 to 1] (x - x^2) dx = 1/2 - 1/3 = 1/6.

**Common errors**
- Taking the lower curve minus the upper.
- Not splitting the region where the curves cross.

> **🧠 Mnemonic — Area between curves**
> **T-M-B**
> T — Top curve
> M — Minus
> B — Bottom curve, then integrate over the limits
> *Why it sticks:* "top minus bottom" keeps area positive.

---

## Chapter 8 — Differential Equations

### 8.1 Formation of differential equations

**Definition.** A **differential equation (DE)** is an equation containing derivatives of an unknown function. To **form** a DE from a family of curves with n arbitrary constants, differentiate n times and **eliminate the constants**.

**Key facts**
1. One arbitrary constant -> differentiate once; two constants -> differentiate twice.
2. The number of arbitrary constants equals the order of the formed DE.
3. **General solution** has as many constants as the order; **particular solution** assigns values to them.
4. Eliminate by substitution or by determinants.

**Rules.** Differentiate, eliminate, simplify.

**Worked example.** Form the DE of y = A x + A^2. Differentiating: dy/dx = A. Substituting: y = x (dy/dx) + (dy/dx)^2.

**Common errors**
- Leaving a constant uneliminated.
- Differentiating fewer times than the number of constants.

> **🧠 Mnemonic — Forming a DE**
> **D-E-S**
> D — Differentiate (as many times as constants)
> E — Eliminate the constants
> S — Simplify
> *Why it sticks:* DES is the three-step routine.

### 8.2 Degree and order

**Definition.** The **order** of a DE is the order of the highest derivative present. The **degree** is the power of the highest-order derivative after the equation is made free of radicals and fractions in the derivatives (it must be a polynomial in the derivatives).

**Key facts**
1. y'' + y = 0: order 2, degree 1.
2. (y')^3 + y = 0: order 1, degree 3.
3. If a derivative appears inside sin, exp or log (e.g. sin(y')), the degree is not defined.
4. Remove square roots/fractions before reading the degree.

**Rules.** Order = highest derivative; degree = its exponent after clearing radicals.

**Worked example.** [1 + (dy/dx)^2]^(3/2) = k d^2y/dx^2. Square both sides: [1 + (y')^2]^3 = k^2 (y'')^2. Order 2, degree 2.

**Common errors**
- Reading the degree before clearing the fractional power.
- Confusing the exponent of y with the degree.

> **🧠 Mnemonic — Order vs degree**
> **O-H-D-P**
> O-H — Order = Highest derivative
> D-P — Degree = Power of that highest derivative
> *Why it sticks:* order is what you see, degree is its power.

### 8.3 Variables-separable method

**Definition.** A DE is of **variables-separable** type if it can be written as f(y) dy = g(x) dx. The solution is **INT f(y) dy = INT g(x) dx + C**.

**Key facts**
1. Separate each variable to its own side with its differential.
2. Add one constant C only.
3. Check for solutions lost by dividing by a function of y.
4. dy/dx = f(ax + by + c) can be made separable with t = ax + by + c.

**Rules.** dy/dx = g(x) h(y) -> dy/h(y) = g(x) dx.

**Worked example.** dy/dx = x y. Separate: dy/y = x dx. Integrate: ln|y| = x^2/2 + C, i.e. y = A e^(x^2/2).

**Common errors**
- Adding constants on both sides.
- Splitting dy/dx as a fraction and then losing a variable on the wrong side.

> **🧠 Mnemonic — Separate**
> **S-I-C**
> S — Separate x and y
> I — Integrate both sides
> C — add one Constant
> *Why it sticks:* SIC: Separate, Integrate, Constant.

### 8.4 Homogeneous equations

**Definition.** A DE dy/dx = f(x, y)/g(x, y) is **homogeneous** if f and g are homogeneous functions of the same degree, i.e. dy/dx = F(y/x).

**Key facts**
1. Put y = v x, so dy/dx = v + x dv/dx.
2. The equation becomes separable in v and x.
3. Solve and replace v by y/x.
4. Alternatively, for dx/dy = F(x/y) put x = v y.

**Rules.** x dv/dx = F(v) - v -> dv/(F(v) - v) = dx/x.

**Worked example.** dy/dx = (x + y)/x = 1 + y/x. Put y = vx: v + x dv/dx = 1 + v, so x dv/dx = 1, dv = dx/x, v = ln|x| + C. Solution: y = x ln|x| + C x.

**Common errors**
- Forgetting the term v from dy/dx = v + x dv/dx.
- Not replacing v by y/x at the end.

> **🧠 Mnemonic — Homogeneous substitution**
> **V-X**
> V — put y = V x
> X — then dy/dx = v + X dv/dx
> *Why it sticks:* the product rule on v x gives two terms.

### 8.5 Non-homogeneous equations

**Definition.** Equations of the form **dy/dx = (a1 x + b1 y + c1)/(a2 x + b2 y + c2)** are **non-homogeneous** (reducible to homogeneous) when the constants c1, c2 are not zero.

**Key facts**
1. If a1/a2 is not equal to b1/b2: shift the origin, x = X + h, y = Y + k, where (h, k) solves a1 h + b1 k + c1 = 0 and a2 h + b2 k + c2 = 0. The equation becomes homogeneous in X, Y.
2. If a1/a2 = b1/b2 = m: put t = a2 x + b2 y (or a1 x + b1 y); the equation becomes variables-separable.
3. Always check the ratio condition first.

**Rules.** Lines intersect -> shift origin; parallel lines -> substitute t.

**Worked example.** dy/dx = (x + y + 1)/(x + y - 1). Ratios are equal (1/1 = 1/1), so put t = x + y, dt/dx = 1 + (t + 1)/(t - 1) = 2t/(t - 1). Separate: (t - 1)/(2t) dt = dx -> (1/2)(t - ln t) = x + C. So (x + y) - ln(x + y) = 2x + C1, i.e. y - x - ln(x + y) = C1.

**Common errors**
- Not testing a1/a2 against b1/b2 first.
- Mistakes in solving for (h, k).

> **🧠 Mnemonic — Two cases**
> **I-S / P-T**
> I-S — Intersecting lines: Shift origin
> P-T — Parallel lines: substitute T
> *Why it sticks:* different geometry needs different treatment.

### 8.6 Linear differential equations

**Definition.** A **first-order linear DE** has the form **dy/dx + P y = Q**, where P and Q are functions of x only (or constants).

**Key facts**
1. **Integrating factor:** I.F. = e^(INT P dx).
2. Solution: y (I.F.) = INT Q (I.F.) dx + C.
3. For dx/dy + P x = Q (P, Q functions of y), I.F. = e^(INT P dy) and x (I.F.) = INT Q (I.F.) dy + C.
4. Bernoulli's equation dy/dx + P y = Q y^n reduces to linear by putting z = y^(1-n).
5. Useful identities: e^(ln f) = f.

**Rules.** First put the equation into standard form with coefficient of dy/dx equal to 1.

**Worked example.** dy/dx + y = e^(-x). Here P = 1, I.F. = e^x. y e^x = INT e^(-x) e^x dx = x + C, so y = (x + C) e^(-x).

**Common errors**
- Not dividing so that the coefficient of dy/dx is 1.
- Dropping the I.F. on the right side.

> **🧠 Mnemonic — Linear DE**
> **P-I-F-Q**
> P — find P
> I-F — Integrating Factor e^(INT P dx)
> Q — y times I.F. = INT (Q times I.F.) dx
> *Why it sticks:* "P gives IF, Q goes inside."

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | General circle | G-F-C | G — Gx: centre x = minus g; F — Fy: centre y = minus f; C — radius uses C: sqrt(g^2 + f^2 - c) |
| 2 | Inside, on, outside | N-Z-P | N — Negative S1: inside; Z — Zero S1: on the circle; P — Positive S1: outside |
| 3 | Tangent by replacement | S-S-T | S — Square terms: x^2 -> x x1, y^2 -> y y1; S — Single terms: 2gx -> g(x + x1); T — Tangent equation written as T = 0 |
| 4 | Distance vs radius | D-R-S-T-N | D < R — Secant (cuts); D = R — Tangent (touches); D > R — None (misses) |
| 5 | Polar = T = 0 | P-T-Z | P — Polar of P; T — is the T equation; Z — set to Zero (T = 0) |
| 6 | Common tangents 4-3-2-1-0 | 4-3-2-1-0 countdown | 4 — Far apart (separate); 3 — touch externally; 2 — intersect; 1 — touch internally; 0 — one inside the other |
| 7 | Orthogonal circles | 2GG + 2FF = C + C | 2 g1 g2 + 2 f1 f2 = c1 + c2 |
| 8 | Radical axis | R-A-M-S | R — Radical axis = locus of equal power; A — Axis is a line perpendicular to the line of centres; M — Minus: S1 minus S2 = 0; S — Same tangent length from every point |
| 9 | Eccentricity | E-P-H | E — e < 1: Ellipse; P — e = 1: Parabola; H — e > 1: Hyperbola |
| 10 | y^2 = 4ax at a glance | V-F-D-L | V — Vertex (0, 0); F — Focus (a, 0); D — Directrix x = -a; L — Latus rectum 4a |
| 11 | Parabola tangent by replacement | Y-Y1 / 2A-X-X1 | Y-Y1 — y^2 becomes y times y1; 2A-X-X1 — 4ax becomes 2a times (x + x1) |
| 12 | Ellipse constants | B-A-E | B — b^2 = a^2 (1 - e^2); A — focal distances Add to 2a; E — foci at (±ae, 0) |
| 13 | Which goes with which | A-C-B-S | A — a goes with; C — Cos (x = a cos theta); B — b goes with; S — Sin (y = b sin theta) |
| 14 | Ellipse tangent form | XX1-over-A2 | xx1 over a^2, plus yy1 over b^2, equals 1 |
| 15 | Ellipse vs hyperbola | E-H | E — Ellipse: b^2 = a^2 (1 minus e^2); H — Hyperbola: b^2 = a^2 (e^2 minus 1) |
| 16 | Hyperbola parametrisation | SEC-TAN | SEC — x = a Sec(theta); TAN — y = b Tan(theta); (Cos and Sin are for the ellipse) |
| 17 | Signs: ellipse vs hyperbola | E-P / H-M | E-P — Ellipse: Plus in c^2 = a^2 m^2 + b^2; H-M — Hyperbola: Minus in c^2 = a^2 m^2 - b^2 |
| 18 | Power rule | U-D-I-V (Up, Divide) | U — raise the power Up by 1; D — Divide by the new power |
| 19 | Signs of trig integrals | CO-means-MINUS | CO — every result that starts with "co" (cos, cot, cosec) carries a minus sign; INT sin x = -cos x; INT cosec^2 x = -cot x; INT cosec x cot x = -cosec x |
| 20 | Steps of substitution | I-N-S-I-D-E | I — Identify the inner function; N — Name it t; S — Substitute; I — Integrate in t; D — Differentiate to convert dx; E — Express back in x |
| 21 | ILATE | I-L-A-T-E | I — Inverse trigonometric; L — Logarithmic; A — Algebraic; T — Trigonometric; E — Exponential |
| 22 | Partial fraction integration | D-R-S-I | D — Divide if improper; R — Resolve into partial fractions; S — Separate the terms; I — Integrate each |
| 23 | Reduction pattern | N-1-OVER-N | n minus 1, over n, times the integral with index n - 2 |
| 24 | Limit-of-sum recipe | H-S-L | H — find h = (b - a)/n; S — write the Sum of f(a + rh) h; L — take the Limit as n -> infinity |
| 25 | Area signs | A-B-S | A — Above the axis: positive; B — Below the axis: negative integral; S — Split and take Sizes (absolute values) for area |
| 26 | Fundamental theorem | U-M-L (Upper Minus Lower) | U — Upper limit value; M — Minus; L — Lower limit value |
| 27 | Symmetry of limits | E-2 / O-0 | E-2 — Even function over [-a, a]: twice the half integral; O-0 — Odd function over [-a, a]: zero |
| 28 | Wallis' formula | E-P / O-N | E-P — Even power: includes Pi/2; O-N — Odd power: No pi/2 |
| 29 | Area between curves | T-M-B | T — Top curve; M — Minus; B — Bottom curve, then integrate over the limits |
| 30 | Forming a DE | D-E-S | D — Differentiate (as many times as constants); E — Eliminate the constants; S — Simplify |
| 31 | Order vs degree | O-H-D-P | O-H — Order = Highest derivative; D-P — Degree = Power of that highest derivative |
| 32 | Separate | S-I-C | S — Separate x and y; I — Integrate both sides; C — add one Constant |
| 33 | Homogeneous substitution | V-X | V — put y = V x; X — then dy/dx = v + X dv/dx |
| 34 | Two cases | I-S / P-T | I-S — Intersecting lines: Shift origin; P-T — Parallel lines: substitute T |
| 35 | Linear DE | P-I-F-Q | P — find P; I-F — Integrating Factor e^(INT P dx); Q — y times I.F. = INT (Q times I.F.) dx |

---

## Sources

- Mathematics II-B, Intermediate Second Year — Telugu Akademi, current BIEAP edition.
- Board of Intermediate Education, Andhra Pradesh — https://bie.ap.gov.in
- Parent syllabus file: `../AP_Class-12_Science-PCM.md` (section 3.2).
