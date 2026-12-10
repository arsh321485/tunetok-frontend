---
notes_for: school|IB-India|Class-12|Humanities-Arts
board: IB-India
level: Class 12 (IB DP Year 2)
subject: Mathematics: Applications and Interpretation SL (AI SL)
textbook: IB Mathematics: Applications and interpretation guide (first assessment 2021); standard AI SL course texts
session: 2026-27
mnemonic_count: 36
last_written: 2026-10-15
---

# IB-India Class 12 (IB DP Year 2) — Mathematics: Applications and Interpretation SL: Complete Study Notes

*Based on section 3.7 of `../IB-India_Class-12_Humanities-Arts.md` · Guide: IB Mathematics AI (2019)*

## How to use these notes
Section 3.7 lists the AI SL strands: applied number and algebra, functions and modelling, geometry and trigonometry, a heavy statistics strand, introductory calculus, Papers 1 and 2 and the exploration IA (20%). Each strand is a `##` unit; each named topic is a `###` with definition, key facts, rules, a fully worked numeric example, errors and mnemonic. All numerical answers were computed and checked. Results are quoted to 3 significant figures unless stated, as the IB expects. Mnemonics are collected in the Master List.

> ⚠️ Unverified — paper durations and mark totals (commonly quoted: two 90-minute papers of 80 marks each, 40% each, plus the IA at 20%) and the exact guide section numbers of individual content items are not confirmed in the syllabus file; the syllabus only gives Papers 1 and 2 and the IA at 20%. Check against the guide. The syllabus also mentions the group-4 subject (ESS SL or Biology SL) in section 3.7; it is outside these notes.

---

## Unit 1 — Applied Number and Algebra

### 1.1 Number forms, approximation and error

**Definition.** **Standard form** (scientific notation) writes a number as a × 10^k with 1 ≤ a < 10 and k an integer. **Significant figures** (s.f.) count digits from the first non-zero digit; **decimal places** (d.p.) count digits after the decimal point.

**Key facts**
1. Rounding: look at the digit after the last one kept; 5 or more rounds up.
2. Estimates and bounds: a measured length of 12.4 cm (to 1 d.p.) lies in 12.35 ≤ L < 12.45.
3. **Percentage error** = |v_A − v_E| / v_E × 100%, where v_A is the approximate value and v_E the exact value.
4. SI units and conversions: 1 km = 10^3 m; 1 m² = 10^4 cm²; 1 m³ = 10^6 cm³ = 1000 L.

**Rules.** Never round intermediate values; round only the final answer (store values on the GDC). Unless stated, give answers to 3 s.f.

**Worked example.** Approximate 3.14 for π (exact 3.14159265…). Percentage error = |3.14 − 3.14159| / 3.14159 × 100 = 0.00159 / 3.14159 × 100 = 0.0507%. Write 0.00043 in standard form: 4.3 × 10^−4.

**Common errors**
- Writing 43 × 10^−5 as standard form (a must be between 1 and 10).
- Dividing by the approximate value instead of the exact value in percentage error.
- Counting leading zeros as significant.

> **🧠 Mnemonic — Counting significant figures**
> **"Leading zeros don't lead"**
> Leading zeros — never significant (0.0043 has 2 s.f.)
> Captive zeros — between digits, always significant (4.003 has 4 s.f.)
> Trailing zeros — significant only after a decimal point (4.300 has 4 s.f.)
> *Why it sticks:* zeros at the front are followers, not leaders.

### 1.2 Arithmetic and geometric sequences and series

**Definition.** An **arithmetic sequence** has a constant difference d between terms; a **geometric sequence** has a constant ratio r.

**Key facts**
1. Arithmetic: u_n = u_1 + (n − 1)d; sum S_n = (n/2)(2u_1 + (n − 1)d) = (n/2)(u_1 + u_n).
2. Geometric: u_n = u_1 r^(n−1); sum S_n = u_1(r^n − 1)/(r − 1) for r ≠ 1 (or u_1(1 − r^n)/(1 − r)).
3. Applications: linear growth (simple interest), exponential growth (compound interest, population).
4. Sigma notation Σ is a compact way of writing a sum.

**Rules.** Identify the type by checking differences first, then ratios. Always state the first term, d or r, and n.

**Worked example.** (a) Arithmetic with u_1 = 7, d = 4: u_20 = 7 + 19×4 = 83; S_20 = 20/2 × (2×7 + 19×4) = 10 × 90 = 900. (b) Geometric with u_1 = 3, r = 2: u_8 = 3 × 2^7 = 384; S_8 = 3(2^8 − 1)/(2 − 1) = 3 × 255 = 765.

**Common errors**
- Using n instead of n − 1 in the nth-term formula.
- Using r^n for u_n rather than r^(n−1).

> **🧠 Mnemonic — Arithmetic or geometric**
> **"A adds, G Grows by times"**
> A adds — arithmetic: add a constant d
> G times — geometric: multiply by constant r
> *Why it sticks:* A for Add, G for Growth-multiplier.

### 1.3 Exponents, logarithms and exponential equations

**Definition.** A **logarithm** is the inverse of exponentiation: log_a(x) = y means a^y = x. The **natural logarithm** ln x is log base e (e ≈ 2.71828).

**Key facts**
1. Laws of exponents: a^m × a^n = a^(m+n); a^m ÷ a^n = a^(m−n); (a^m)^n = a^(mn); a^(−n) = 1/a^n; a^(1/n) = n-th root of a.
2. Laws of logarithms: log(xy) = log x + log y; log(x/y) = log x − log y; log(x^k) = k log x.
3. To solve a^x = b: x = log b / log a (or ln b / ln a).
4. Exponential growth: y = A × b^t (b > 1); decay: 0 < b < 1.

**Rules.** In AI SL exponential equations are normally solved on the GDC or by taking logs; both are accepted when working is shown.

**Worked example.** An investment grows at 5% per year. Time to double: 1.05^t = 2, so t = ln 2 / ln 1.05 = 0.693147 / 0.048790 = 14.2 years.

**Common errors**
- Writing log(x + y) = log x + log y.
- Forgetting that the base of a log must be positive and not 1.

> **🧠 Mnemonic — Log laws**
> **"Multiply → Add, Divide → Subtract, Power → Pull down"**
> Multiply → Add — log(xy) = log x + log y
> Divide → Subtract — log(x/y) = log x − log y
> Power → Pull down — log(x^k) = k log x
> *Why it sticks:* the log lowers each operation one level.

### 1.4 Financial mathematics — interest, depreciation, loans and annuities

**Definition.** **Compound interest** is interest calculated on the principal plus accumulated interest. A **loan** is repaid by regular payments of interest and principal (amortisation); an **annuity** is a series of equal regular payments.

**Key facts**
1. Compound interest formula: FV = PV × (1 + r/(100k))^(kn), where PV = present value, r = nominal annual interest rate (%), k = compounding periods per year, n = years.
2. Simple interest: I = PV × r × n / 100.
3. **Depreciation** by a fixed percentage uses a negative rate: V = V_0 × (1 − d/100)^n.
4. **Inflation** adjusts value: real value = nominal value ÷ (1 + inflation)^n.
5. Loans and annuities are solved with the GDC **TVM solver**: N (number of payments), I% (annual rate), PV, PMT, FV, P/Y and C/Y (payments and compounding periods per year). Cash paid out is negative and cash received positive.
6. Annual interest rate versus effective rate: effective = (1 + r/k)^k − 1.

**Rules.** Be careful with the sign convention in TVM; for loans the payments PMT are negative if PV is positive, and FV = 0 at the end of a fully repaid loan.

**Worked example 1 (compound).** Invest Rs 5000 at 6% p.a. compounded monthly for 5 years: FV = 5000 × (1 + 0.06/12)^60 = 5000 × 1.34885 = Rs 6744.25.
**Worked example 2 (depreciation).** A car worth Rs 30 000 loses 15% a year. After 4 years: 30 000 × 0.85^4 = 30 000 × 0.52201 = Rs 15 660.19.
**Worked example 3 (loan).** Borrow Rs 200 000 at 7% p.a. compounded monthly over 20 years (N = 240, I% = 7, PV = 200 000, FV = 0, P/Y = C/Y = 12). Monthly payment: PMT = 200 000 × (0.07/12) / (1 − (1 + 0.07/12)^−240) = Rs 1550.60. Total paid = 1550.60 × 240 = Rs 372 143.49; total interest = Rs 172 143.49. Balance after 12 payments: 200 000 × (1.005833)^12 − 1550.60 × ((1.005833)^12 − 1)/0.005833 = Rs 195 242.10.
**Worked example 4 (savings annuity).** Deposit Rs 300 at the end of every month at 6% p.a. compounded monthly for 10 years: FV = 300 × ((1.005)^120 − 1)/0.005 = 300 × 163.879 = Rs 49 163.80.

**Common errors**
- Using r as a decimal in the formula that already divides by 100 (or vice versa).
- Using years as n when the compounding is monthly.
- Entering a payment with the wrong sign into the TVM solver.

> **🧠 Mnemonic — TVM solver entries**
> **"N-I-P-P-F-P-C"**: "Never Ignore Present Payment, Future, Per-year, Compounding"
> N — number of periods
> I — interest rate (annual %)
> P — present value (PV)
> P — payment (PMT)
> F — future value (FV)
> P — payments per year (P/Y)
> C — compounding periods per year (C/Y)
> *Why it sticks:* the sentence follows the order the GDC asks for them.

### 1.5 Solving systems and polynomial equations with technology

**Definition.** A **system of equations** is a set of equations to be satisfied simultaneously; a **polynomial equation** involves powers of the unknown.

**Key facts**
1. Systems of up to three linear equations in three unknowns are solved on the GDC (or by elimination).
2. A quadratic ax² + bx + c = 0 has solutions x = (−b ± √(b² − 4ac)) / 2a; the **discriminant** Δ = b² − 4ac gives two real roots (Δ > 0), one repeated root (Δ = 0) or none (Δ < 0).
3. Higher-degree polynomials are solved by graphing and finding intersections or zeros.

**Rules.** Always check solutions by substituting into the original equations.

**Worked example.** Solve 2x + y = 11 and x − y = 1. Add: 3x = 12, so x = 4, y = 3. Check: 2(4) + 3 = 11 and 4 − 3 = 1. Quadratic 2x² − 3x − 5 = 0: Δ = 9 + 40 = 49, x = (3 ± 7)/4, giving x = 2.5 or x = −1.

**Common errors**
- Dropping the ± in the quadratic formula.
- Solving only for the first unknown and forgetting to back-substitute.

> **🧠 Mnemonic — Discriminant**
> **"Positive Two, Zero One, Negative None"**
> Positive Two — Δ > 0: two real roots
> Zero One — Δ = 0: one repeated root
> Negative None — Δ < 0: no real roots
> *Why it sticks:* the rhyme counts the roots.

---

## Unit 2 — Functions and Modelling

### 2.1 Function concepts, graphs and features

**Definition.** A **function** assigns to each input x in the **domain** exactly one output f(x) in the **range**. The **inverse** f⁻¹ reverses it (reflection in y = x).

**Key facts**
1. Notation f(x); the composite (f∘g)(x) = f(g(x)).
2. Graph features: x-intercepts (roots, zeros), y-intercept, vertex/turning points (maximum and minimum), axes of symmetry, **asymptotes** (lines a graph approaches), intersections.
3. The **vertical line test** checks whether a graph is a function.
4. On the GDC, key features are found with the graph tools (zero, minimum/maximum, intersect).

**Rules.** State the domain when it is restricted by context (e.g. time t ≥ 0).

**Worked example.** f(x) = 2x + 3 and g(x) = x². (f∘g)(x) = f(x²) = 2x² + 3; (g∘f)(x) = (2x + 3)² = 4x² + 12x + 9. Inverse of f: y = 2x + 3, x = (y − 3)/2, so f⁻¹(x) = (x − 3)/2. Check f(f⁻¹(5)) = f(1) = 5.

**Common errors**
- Writing f(g(x)) as g(f(x)); order matters.
- Reading f⁻¹ as 1/f.

> **🧠 Mnemonic — Key features of a graph**
> **"Z-Y-T-A-I"**: "Zero, Y-intercept, Turning point, Asymptote, Intersection"
> Z — zeros
> Y — y-intercept
> T — turning points
> A — asymptotes
> I — intersections
> *Why it sticks:* a checklist for every sketch.

### 2.2 Linear models

**Definition.** A **linear model** has the form y = mx + c, where m is the gradient (rate of change) and c the y-intercept (starting value).

**Key facts**
1. Gradient m = (y₂ − y₁)/(x₂ − x₁).
2. Parallel lines: equal gradients; perpendicular lines: m₁ × m₂ = −1.
3. Forms: y = mx + c; y − y₁ = m(x − x₁); ax + by + d = 0.
4. Interpretation: m is the change in y per unit increase in x with units; c is the value at x = 0.

**Rules.** Always interpret parameters in context with units.

**Worked example.** A taxi charges Rs 50 plus Rs 12 per km: C = 12d + 50. A 15 km trip costs 12 × 15 + 50 = Rs 230. Interpretation: Rs 12 is the cost per km; Rs 50 is the fixed charge.

**Common errors**
- Confusing gradient and intercept in context statements.
- Using decimal rounding too early.

> **🧠 Mnemonic — Linear model parameters**
> **"M for Move, C for Constant"**
> M — gradient: how much y moves per unit x
> C — intercept: the constant starting value
> *Why it sticks:* the letters hint at their meaning.

### 2.3 Quadratic models

**Definition.** A **quadratic function** f(x) = ax² + bx + c has a parabola as graph; a > 0 opens upward (minimum), a < 0 opens downward (maximum).

**Key facts**
1. Axis of symmetry x = −b/(2a); vertex at (−b/2a, f(−b/2a)).
2. Vertex form: f(x) = a(x − h)² + k with vertex (h, k); factored form: f(x) = a(x − p)(x − q) with zeros p and q.
3. Applications: projectile motion, area maximisation, profit models.

**Rules.** The vertex gives the maximum or minimum value of the model; the zeros give break-even or landing points.

**Worked example.** A ball's height h = −5t² + 20t + 1 (metres, seconds). Axis: t = −20/(2×−5) = 2 s. Maximum height = −5(4) + 40 + 1 = 21 m. Lands when h = 0: t = (−20 − √(400 + 20))/(−10) = (20 + 20.494)/10 = 4.05 s (positive root).

**Common errors**
- Taking the vertex x-coordinate as the maximum value itself.
- Choosing the negative-time root.

> **🧠 Mnemonic — Vertex x-coordinate**
> **"Minus b over 2a"** (standard)
> −b — negative b
> 2a — twice a
> *Why it sticks:* a chant that sounds like a fixed phrase.

### 2.4 Exponential and logarithmic models

**Definition.** An **exponential model** has the form y = A × b^t or y = A e^(kt); growth if b > 1 (k > 0), decay if 0 < b < 1 (k < 0).

**Key facts**
1. y = A e^(kt): A = initial value; k = continuous growth rate.
2. The horizontal asymptote of y = A b^t + c is y = c.
3. Doubling time T_d = ln 2 / k; half-life T_½ = ln 2 / |k|.
4. Applications: populations, radioactive decay, cooling (with asymptote at room temperature), compound growth.

**Rules.** Use the GDC to fit models and to solve for time; give the asymptote's real-world meaning (e.g. limiting population).

**Worked example.** Bacteria N = 200e^(0.03t), t in hours. At t = 10: N = 200e^0.3 = 270 (3 s.f.). Doubling time = ln 2 / 0.03 = 23.1 hours.

**Common errors**
- Using base-10 logs when the model uses e.
- Interpreting k as a percentage directly (k = 0.03 gives about 3.05% per hour, since e^0.03 − 1 = 0.0305).

> **🧠 Mnemonic — Exponential model meaning**
> **"A is Start, k is Speed"**
> A — initial amount
> k — rate of growth (sign gives growth/decay)
> *Why it sticks:* start-line and speed describe a race.

### 2.5 Trigonometric (sinusoidal) models

**Definition.** A **sinusoidal model** has the form f(t) = a sin(b(t − c)) + d, modelling periodic phenomena such as tides, seasons and daylight.

**Key facts**
1. Amplitude = |a|; period = 360°/b (or 2π/b in radians); principal axis (midline) y = d; horizontal shift c.
2. Maximum = d + |a|; minimum = d − |a|.
3. cos is sin shifted: cos x = sin(x + 90°).
4. Set the GDC to the correct angle mode (degrees/radians).

**Rules.** Find d = (max + min)/2, a = (max − min)/2, b from the period.

**Worked example.** Tide depth: maximum 8 m, minimum 2 m, period 12 hours, maximum at t = 0. Then d = 5, a = 3, b = 360/12 = 30, model h = 3cos(30t) + 5. At t = 2: h = 3cos(60°) + 5 = 6.5 m.

**Common errors**
- Wrong calculator mode.
- Using the full range instead of half for amplitude.

> **🧠 Mnemonic — Sinusoidal parameters**
> **"A-B-C-D"**: "Amplitude, Beat (period), Change (shift), Datum (midline)"
> A — amplitude
> B — b gives period
> C — horizontal shift
> D — vertical shift/midline
> *Why it sticks:* the alphabet itself gives the order.

### 2.6 Other models — cubic, power, piecewise, direct and inverse variation

**Definition.** A **power model** is y = a x^k; **direct variation** y = kx; **inverse variation** y = k/x; **piecewise** models use different rules on different intervals; **cubic** f(x) = ax³ + bx² + cx + d.

**Key facts**
1. Direct variation: y doubles when x doubles; inverse variation: y halves when x doubles.
2. Piecewise: each piece has its own domain (e.g. tax slabs, taxi tariffs).
3. Cubic models have up to two turning points and up to three real roots.
4. Model selection: examine the scatter plot and residual pattern; check reasonableness outside the data range (extrapolation is risky).

**Rules.** Model, solve, interpret, then evaluate the limitations (the modelling cycle).

**Worked example.** Electricity tariff: Rs 5 per unit for the first 100 units, Rs 7 per unit beyond. Cost C(x) = 5x for x ≤ 100; C(x) = 500 + 7(x − 100) for x > 100. For 150 units: 500 + 350 = Rs 850.

**Common errors**
- Forgetting the fixed part (Rs 500) accumulated from the first interval.
- Extrapolating beyond a sensible domain.

> **🧠 Mnemonic — Modelling cycle**
> **"M-S-I-E"**: "Make, Solve, Interpret, Evaluate"
> M — make a model
> S — solve
> I — interpret in context
> E — evaluate limitations
> *Why it sticks:* the cycle is also the order of every IA discussion.

---

## Unit 3 — Geometry and Trigonometry

### 3.1 Coordinate geometry in two and three dimensions

**Definition.** **Coordinate geometry** describes points, lines and distances using coordinates.

**Key facts**
1. Distance between (x₁, y₁) and (x₂, y₂): d = √((x₂ − x₁)² + (y₂ − y₁)²); in 3D add (z₂ − z₁)².
2. Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2) (and z similarly).
3. Gradient m = Δy/Δx; equation of a line y − y₁ = m(x − x₁).
4. Perpendicular bisector of a segment passes through the midpoint with gradient −1/m.

**Rules.** Draw a quick sketch before calculating.

**Worked example.** A(1, 2) and B(7, 10). Distance = √(36 + 64) = 10. Midpoint = (4, 6). Gradient AB = 8/6 = 4/3. Perpendicular bisector gradient = −3/4 through (4, 6): y − 6 = −(3/4)(x − 4), so y = −0.75x + 9.

**Common errors**
- Forgetting the square root in the distance formula.
- Using the same gradient (not the negative reciprocal) for a perpendicular line.

> **🧠 Mnemonic — Perpendicular gradient**
> **"Flip and Flop"**
> Flip — take the reciprocal
> Flop — change the sign
> *Why it sticks:* turn the fraction over and reverse its sign.

### 3.2 Volume and surface area of 3D solids

**Definition.** **Volume** measures the space inside a solid; **surface area** the total area of its faces.

**Key facts**
1. Prism/cylinder: V = base area × height; cylinder V = πr²h, curved area = 2πrh.
2. Pyramid/cone: V = (1/3) × base area × height; cone V = (1/3)πr²h, curved area = πrl where l is the slant height.
3. Sphere: V = (4/3)πr³; surface area = 4πr².
4. Composite solids: add or subtract component volumes.

**Rules.** These formulae are in the formula booklet; the skill is choosing and applying them with the right units.

**Worked example.** Cone with r = 5 cm, h = 12 cm. Slant l = √(25 + 144) = 13 cm. Volume = (1/3)π(25)(12) = 100π = 314 cm³. Total surface area = πrl + πr² = π(5)(13) + π(25) = 65π + 25π = 90π = 283 cm².

**Common errors**
- Using height instead of slant height for curved area.
- Forgetting to convert units (cm³ to litres: ÷1000).

> **🧠 Mnemonic — Cone pieces**
> **"Third of a cylinder"**
> Third — one third
> Cylinder — of the matching cylinder
> *Why it sticks:* three cones fill one cylinder of the same base and height.

### 3.3 Right-angled trigonometry and angles in 3D

**Definition.** **Trigonometric ratios** relate angles to sides in a right-angled triangle.

**Key facts**
1. sin θ = opp/hyp; cos θ = adj/hyp; tan θ = opp/adj.
2. Inverse functions find angles: θ = sin⁻¹(opp/hyp), etc.
3. In 3D, find the angle between a line and a plane by constructing a right triangle with the line, its projection on the plane and a perpendicular.
4. Pythagoras: a² + b² = c².

**Rules.** Check the calculator is in degree mode.

**Worked example.** A cuboid is 6 cm × 8 cm × 5 cm. The base diagonal = √(36 + 64) = 10 cm. The angle between the space diagonal and the base satisfies tan θ = 5/10 = 0.5, so θ = tan⁻¹(0.5) = 26.6°.

**Common errors**
- Using the space diagonal instead of the base diagonal in the denominator.
- Calculator in radians.

> **🧠 Mnemonic — Trigonometric ratios**
> **"SOH-CAH-TOA"** (standard)
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* a chant used worldwide.

### 3.4 Sine rule, cosine rule and area of a triangle

**Definition.** The **sine rule** and **cosine rule** solve non-right triangles.

**Key facts**
1. Sine rule: a/sin A = b/sin B = c/sin C.
2. Cosine rule: c² = a² + b² − 2ab cos C; or cos C = (a² + b² − c²)/(2ab).
3. Area = ½ab sin C.
4. The **ambiguous case**: given two sides and a non-included angle, two triangles may be possible (angle θ and 180° − θ).

**Rules.** Use the cosine rule when given SAS or SSS; use the sine rule when given AAS/ASA or SSA.

**Worked example.** (a) Sine rule: A = 40°, B = 65°, a = 8 cm. b = 8 sin 65° / sin 40° = 8 × 0.9063 / 0.6428 = 11.3 cm. (b) Cosine rule: a = 7, b = 9, C = 50°. c² = 49 + 81 − 2(7)(9)cos 50° = 130 − 126(0.6428) = 49.0; c = 7.00 cm. Area = ½(7)(9)sin 50° = 31.5 × 0.7660 = 24.1 cm².

**Common errors**
- Using the sine rule for SAS (use cosine).
- Forgetting the ambiguous case when finding an obtuse angle.

> **🧠 Mnemonic — Which rule**
> **"S-A-S/S-S-S → Cosine; Angle-Side pair → Sine"**
> SAS or SSS — cosine rule
> Any angle with its opposite side — sine rule
> *Why it sticks:* if the known angle is not facing a known side, cosine is needed.

### 3.5 Bearings, angles of elevation and depression

**Definition.** A **bearing** is a direction measured clockwise from North as a three-digit angle (e.g. 045°); the **angle of elevation** is above the horizontal and **depression** below it.

**Key facts**
1. Bearing of B from A is measured at A; the back bearing differs by 180°.
2. Alternate (Z) angles make the angle of depression from a high point equal to the angle of elevation from the low point.
3. Applications: navigation, surveying, height problems.

**Rules.** Draw a North line at every point and mark angles clockwise.

**Worked example.** A ship sails 10 km on a bearing 060°, then 8 km on 150°. The ship turns through 150° − 60° = 90°, so the two legs are perpendicular. Distance from start = √(100 + 64) = 12.8 km.

**Common errors**
- Measuring bearings anticlockwise.
- Not drawing a North line at the second point.

> **🧠 Mnemonic — Bearings**
> **"Clockwise from North, Always Three Digits"**
> Clockwise — direction of measurement
> North — reference
> Three Digits — e.g. 045° not 45°
> *Why it sticks:* the rule is the sentence.

### 3.6 Voronoi diagrams

**Definition.** A **Voronoi diagram** partitions a plane into regions (cells) based on distance to a set of points called **sites**: each cell contains all points closer to its site than to any other.

**Key facts**
1. Cell boundaries lie on **perpendicular bisectors** between neighbouring sites; they meet at **vertices**, each equidistant from three (or more) sites.
2. A vertex is the centre of a circle passing through the three nearest sites and containing no other site.
3. **Nearest neighbour interpolation** estimates a value at a point as the value of its nearest site.
4. Adding a new site changes the diagram locally (the new cell takes area from neighbours).
5. **Largest empty circle problem**: the best location for a new facility farthest from all existing sites is a Voronoi vertex (or a boundary point).
6. Applications: placing schools, hospitals, cell towers; the "toxic waste dump" problem.

**Rules.** To build by hand: draw the perpendicular bisector of each pair of adjacent sites, then trim at vertices. Use the perpendicular-bisector formula for equations.

**Worked example.** Sites A(0, 0) and B(6, 0) on a coordinate plane. Midpoint (3, 0); AB is horizontal, so the perpendicular bisector is x = 3. Any point with x < 3 is closer to A. Add C(0, 6): bisector of AC is y = 3; bisector of BC passes through (3, 3) with gradient 1 (since BC has gradient −1): y − 3 = x − 3, so y = x. All three bisectors meet at (3, 3), the vertex, which is √(9 + 9) = 4.24 units from each site. A new facility placed at (3, 3) is farthest from all three sites.

**Common errors**
- Using the midpoint line (not the perpendicular) as the boundary.
- Forgetting to trim a bisector where cells meet.

> **🧠 Mnemonic — Voronoi essentials**
> **"B-V-S"**: "Bisectors make Vertices around Sites"
> B — perpendicular bisectors form the edges
> V — vertices equidistant from three sites
> S — sites at the centre of each cell
> *Why it sticks:* three words that build the diagram step by step.

---

## Unit 4 — Statistics and Probability

### 4.1 Types of data and sampling

**Definition.** **Data** may be **discrete** (counts), **continuous** (measurements), **categorical** (non-numerical) or **ordinal**; a **sample** is a subset of a **population**.

**Key facts**
1. Sampling methods: simple random, systematic, stratified (proportional), quota, convenience.
2. Bias arises when the sample does not represent the population; non-response and leading questions also create bias.
3. Stratified sample size from a stratum = (stratum size / population) × sample size.
4. Reliability and validity of data collection.

**Rules.** State and justify the sampling method, and comment on its limitations.

**Worked example.** A school has 600 students: 240 in Class 11 and 360 in Class 12. A stratified sample of 50: Class 11 = 240/600 × 50 = 20, Class 12 = 360/600 × 50 = 30.

**Common errors**
- Calling a convenience sample random.
- Rounding stratified sample sizes so the total is not the sample size.

> **🧠 Mnemonic — Sampling methods**
> **"Real Students Study Quietly, Constantly"**
> Real — Random
> Students — Systematic
> Study — Stratified
> Quietly — Quota
> Constantly — Convenience
> *Why it sticks:* the sentence runs from best to weakest in rigour.

### 4.2 Descriptive statistics — averages, spread and displays

**Definition.** **Descriptive statistics** summarise a data set using measures of centre (mean, median, mode) and spread (range, interquartile range, standard deviation).

**Key facts**
1. Mean x̄ = Σx/n; median = middle value; mode = most frequent.
2. Range = max − min; IQR = Q3 − Q1.
3. Standard deviation σ (population) uses divisor n; the sample version s uses n − 1; the GDC gives both.
4. **Outliers**: values below Q1 − 1.5×IQR or above Q3 + 1.5×IQR.
5. Displays: histograms, box-and-whisker plots, cumulative frequency graphs (median and quartiles read at 50%, 25%, 75%), stem-and-leaf diagrams.
6. Effect of change: adding a constant changes the mean (not the SD); multiplying by k multiplies the mean and SD by k.

**Rules.** For grouped data use mid-interval values to estimate mean and SD.

**Worked example.** Data: 2, 4, 5, 7, 8, 10. Mean = 36/6 = 6. Population SD σ = 2.65; sample SD s = 2.90. Q1 = 4, Q3 = 8 (GDC method), IQR = 4; outlier fences: 4 − 6 = −2 and 8 + 6 = 14; no outliers.

**Common errors**
- Using the population SD when the question asks for the sample SD.
- Reading cumulative frequency graphs at the wrong percentage.

> **🧠 Mnemonic — Outlier fences**
> **"1.5 beyond the box"**
> 1.5 — multiply the IQR by 1.5
> beyond the box — add to Q3, subtract from Q1
> *Why it sticks:* the whisker length is the 1.5 rule.

### 4.3 Bivariate data — Pearson's r and Spearman's rank

**Definition.** **Correlation** measures the strength and direction of a relationship between two variables. **Pearson's product-moment correlation coefficient r** measures linear correlation; **Spearman's rank correlation coefficient r_s** measures monotonic association on ranks.

**Key facts**
1. −1 ≤ r ≤ 1; r near ±1 means strong linear correlation; r ≈ 0 means no linear correlation.
2. Strength guide (common): |r| ≥ 0.9 very strong; 0.7–0.9 strong; 0.5–0.7 moderate; 0.3–0.5 weak; below 0.3 very weak.
3. Spearman: r_s = 1 − 6Σd² / (n(n² − 1)), where d is the difference between ranks (no ties), or Pearson's r applied to the ranks.
4. Use Spearman when the relation is monotonic but not linear, or data are ordinal or have outliers.
5. **Correlation is not causation.**

> ⚠️ Unverified — whether the guide places Spearman's rank in AI SL (it is commonly taught in the AI SL statistics strand) and the exact strength bands used on papers; the bands above are a conventional guide.

**Rules.** Plot a scatter diagram before calculating; Pearson is meaningful only for roughly linear data.

**Worked example 1 (Pearson).** x: 2, 4, 5, 7, 8, 10; y: 5, 9, 10, 14, 15, 19. x̄ = 6, ȳ = 12; Σ(x − x̄)(y − ȳ) = 72, Σ(x − x̄)² = 42, Σ(y − ȳ)² = 124. r = 72/√(42 × 124) = 72/72.17 = 0.998: very strong positive linear correlation.
**Worked example 2 (Spearman).** Eight students' scores in two tests: A: 56, 75, 45, 71, 62, 64, 58, 80; B: 66, 70, 40, 60, 65, 56, 59, 77. Rank (1 = highest): A: 7, 2, 8, 3, 5, 4, 6, 1; B: 3, 2, 8, 5, 4, 7, 6, 1. Differences d: 4, 0, 0, −2, 1, −3, 0, 0; Σd² = 16 + 0 + 0 + 4 + 1 + 9 + 0 + 0 = 30. r_s = 1 − 6(30)/(8 × 63) = 1 − 180/504 = 0.643: moderate positive association.

**Common errors**
- Concluding causation from a high r.
- Applying Pearson to a clearly curved relationship.
- Mistakes in ranking tied values (average the ranks).

> **🧠 Mnemonic — Pearson vs Spearman**
> **"Pearson = Plot-line, Spearman = Steps (ranks)"**
> Pearson — linear relationship
> Spearman — ranks, monotonic
> *Why it sticks:* P is for the straight line plot; S is for stair-step ranks.

### 4.4 Linear regression

**Definition.** **Linear regression** fits the least-squares line y = ax + b to data, used to predict a dependent variable y from an independent variable x.

**Key facts**
1. Regression line of y on x: gradient a = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)²; intercept b = ȳ − a x̄. The line passes through (x̄, ȳ).
2. Interpolation (within the data range) is more reliable than extrapolation.
3. Use the line of y on x only to predict y from x.
4. Interpret a (change in y per unit x) and b (value of y at x = 0, if meaningful).

**Rules.** Always comment on r and the context before predicting.

**Worked example.** With the data above, a = 72/42 = 1.714 and b = 12 − 1.714 × 6 = 1.714, so y = 1.71x + 1.71. Predict x = 6.5: y = 1.714 × 6.5 + 1.714 = 12.9 (interpolation). Predict x = 20: y = 36.0, an extrapolation and unreliable.

**Common errors**
- Using the y-on-x line to predict x.
- Interpreting the intercept when x = 0 is meaningless.

> **🧠 Mnemonic — Regression line passes through**
> **"The Means Meet"**
> Means — x̄ and ȳ
> Meet — the line goes through (x̄, ȳ)
> *Why it sticks:* a built-in check of your equation.

### 4.5 Probability — rules, diagrams, conditional and expected value

**Definition.** **Probability** P(A) is a number from 0 to 1 measuring how likely event A is.

**Key facts**
1. P(A′) = 1 − P(A); P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
2. Mutually exclusive: P(A ∩ B) = 0; independent: P(A ∩ B) = P(A) P(B).
3. Conditional: P(A | B) = P(A ∩ B)/P(B).
4. Tools: Venn diagrams, tree diagrams, sample space tables, two-way tables.
5. Expected value of a discrete variable: E(X) = Σ x P(X = x). A game is fair if E(X) equals the cost to play.

**Rules.** With replacement keeps probabilities constant; without replacement changes them.

**Worked example.** A bag has 5 red and 3 blue counters; two are drawn without replacement. P(both red) = 5/8 × 4/7 = 20/56 = 5/14 = 0.357. P(second red | first red) = 4/7. Expected winnings: win Rs 10 on both red, lose Rs 4 otherwise: E = 10 × 0.357 − 4 × 0.643 = 3.57 − 2.57 = Rs 1.00 per game.

**Common errors**
- Treating events as independent when drawing without replacement.
- Forgetting to subtract P(A ∩ B) in the union formula.

> **🧠 Mnemonic — AND vs OR**
> **"AND multiplies, OR adds"**
> AND — multiply along tree branches
> OR — add across branches
> *Why it sticks:* the pair is a classic probability chant.

### 4.6 The binomial distribution

**Definition.** A **binomial random variable** X ~ B(n, p) counts successes in n independent trials, each with success probability p.

**Key facts**
1. P(X = k) = C(n, k) p^k (1 − p)^(n−k).
2. Mean E(X) = np; variance = np(1 − p).
3. Conditions: fixed n, two outcomes, constant p, independent trials.
4. GDC functions: binomial pdf for P(X = k); cdf for P(X ≤ k).

**Rules.** P(X ≥ k) = 1 − P(X ≤ k − 1).

**Worked example.** X ~ B(10, 0.3). P(X = 3) = C(10, 3)(0.3)³(0.7)⁷ = 120 × 0.027 × 0.08235 = 0.267. P(X ≤ 3) = 0.650. P(X ≥ 4) = 1 − 0.650 = 0.350. E(X) = 3; variance = 2.1.

**Common errors**
- Using cdf when pdf is needed.
- Writing P(X ≥ 4) = 1 − P(X ≤ 4).

> **🧠 Mnemonic — Binomial conditions**
> **"B-I-N-S"**: "Binary, Independent, Number fixed, Same probability"
> B — two outcomes (binary)
> I — independent trials
> N — fixed number of trials
> S — same p each trial
> *Why it sticks:* a shopping list of four checks.

### 4.7 The normal distribution

**Definition.** A **normal random variable** X ~ N(μ, σ²) has a symmetric bell-shaped distribution with mean μ and standard deviation σ.

**Key facts**
1. About 68%, 95% and 99.7% of values lie within 1, 2 and 3 standard deviations of the mean.
2. The standardised score is z = (x − μ)/σ.
3. GDC normal cdf finds probabilities; inverse normal finds the value for a given probability.
4. The total area under the curve is 1.

**Rules.** Sketch and shade the region first; the GDC gives lower and upper bounds (use ±1E99 for infinity).

**Worked example.** Marks X ~ N(70, 10²). P(60 < X < 75) = Φ(0.5) − Φ(−1) = 0.6915 − 0.1587 = 0.533. The mark exceeded by the top 10%: inverse normal for P(X < x) = 0.9 gives x = 70 + 1.2816 × 10 = 82.8.

**Common errors**
- Typing variance instead of standard deviation into the GDC.
- Confusing "top 10%" with a lower-tail area.

> **🧠 Mnemonic — Empirical rule**
> **"68-95-99.7"**
> 68 — within 1 SD
> 95 — within 2 SD
> 99.7 — within 3 SD
> *Why it sticks:* a number chant.

### 4.8 Hypothesis testing — the chi-squared (χ²) tests

**Definition.** A **hypothesis test** decides whether sample data give enough evidence to reject a **null hypothesis H₀** in favour of an **alternative hypothesis H₁**. The **χ² test for independence** checks association between two categorical variables; the **χ² goodness-of-fit test** checks whether data fit a stated distribution.

**Key facts**
1. Expected frequency (independence): E = (row total × column total) / grand total.
2. Test statistic: χ² = Σ (O − E)² / E.
3. Degrees of freedom for independence = (rows − 1)(columns − 1); for goodness of fit = number of categories − 1 − (parameters estimated).
4. Decision: reject H₀ if p-value < significance level α (usually 5%), or if χ² exceeds the critical value.
5. Conditions: every expected frequency should be at least 5 (merge categories otherwise).
6. Critical values at 5%: df = 1: 3.841; df = 2: 5.991; df = 5: 11.07.

**Rules.** Always state H₀ and H₁, df, χ² statistic, p-value, conclusion in context.

**Worked example 1 (independence).** 100 students: observed counts for "uses public transport" (rows: boys, girls) and "yes/no": Boys 30 yes, 20 no; Girls 20 yes, 30 no. H₀: transport use is independent of gender. Expected = (50 × 50)/100 = 25 in each cell. χ² = 4 × (5²/25) = 4. df = (2 − 1)(2 − 1) = 1; critical value 3.841; p-value ≈ 0.0455. Since 4 > 3.841 (p < 0.05), reject H₀: there is evidence of an association at the 5% level.
**Worked example 2 (goodness of fit).** A die rolled 120 times: faces 1–6 occur 18, 22, 16, 25, 19, 20 times. H₀: fair die; E = 20 each. χ² = (4 + 4 + 16 + 25 + 1 + 0)/20 = 50/20 = 2.5; df = 5; critical 11.07. 2.5 < 11.07, so do not reject H₀: no evidence the die is unfair.

**Common errors**
- Using observed instead of expected frequencies in the denominator.
- Saying "accept H₀" (write "do not reject H₀").
- Not combining cells with expected frequency below 5.

> **🧠 Mnemonic — Hypothesis test steps**
> **"H-E-D-P-C"**: "Hypotheses, Expected, Degrees, P-value, Conclusion"
> H — state H₀ and H₁
> E — find expected frequencies
> D — degrees of freedom
> P — p-value / compare to α
> C — conclusion in context
> *Why it sticks:* the order of any write-up.

### 4.9 Hypothesis testing — the t-test and the Pearson test

**Definition.** The **two-sample t-test** compares the means of two independent groups drawn from approximately normal populations; a test on **Pearson's r** can test whether a population correlation is zero.

**Key facts**
1. H₀: μ₁ = μ₂ (no difference); H₁ may be two-tailed (μ₁ ≠ μ₂) or one-tailed.
2. Pooled-variance statistic: t = (x̄₁ − x̄₂) / √(s_p² (1/n₁ + 1/n₂)), df = n₁ + n₂ − 2, where s_p² = ((n₁ − 1)s₁² + (n₂ − 1)s₂²)/(n₁ + n₂ − 2).
3. The GDC performs the test and provides p-value; assumptions of normality and (for pooled) equal variances.
4. Significance level α = 0.05 is standard.

> ⚠️ Unverified — the exact set of tests required in AI SL (two-sample t-test and the test for the Pearson correlation are commonly listed) was not confirmed against the guide here.

**Rules.** Choose two-tailed unless the question gives a direction.

**Worked example.** Test scores: Group 1 (n = 6): 12, 15, 14, 16, 13, 17 (mean 14.5, s² = 3.5); Group 2 (n = 6): 10, 12, 11, 13, 9, 12 (mean 11.17, s² = 2.17). s_p² = (5×3.5 + 5×2.167)/10 = 2.833. t = 3.333/√(2.833 × 0.3333) = 3.333/0.9718 = 3.43, df = 10. Critical value (two-tailed, 5%) = 2.228. Since 3.43 > 2.228 (p ≈ 0.006 < 0.05), reject H₀: the group means differ significantly.

**Common errors**
- Using a one-tailed p-value for a two-tailed hypothesis.
- Dropping the "in context" conclusion.

> **🧠 Mnemonic — Reject or not**
> **"Low p, Reject; High p, Hold"**
> Low p — p-value < α: reject H₀
> High p — p-value ≥ α: do not reject H₀
> *Why it sticks:* "if p is low, the null must go".

---

## Unit 5 — Introductory Calculus

### 5.1 Limits, gradient and the derivative

**Definition.** The **derivative** f′(x) = dy/dx is the instantaneous rate of change of f at x, equal to the gradient of the tangent to the curve; it is the limit of gradients of chords as the interval shrinks to zero.

**Key facts**
1. Idea of a limit: the value a function approaches as x approaches a point.
2. Gradient of a chord between x and x + h: [f(x + h) − f(x)]/h; as h → 0 this gives f′(x).
3. Units of dy/dx are (units of y) per (unit of x), e.g. metres per second.
4. Positive derivative: f increasing; negative: decreasing.

**Rules.** The GDC can compute the numerical derivative at a point; interpret the result in context.

**Worked example.** s = t² metres. Average speed between t = 3 and t = 3.1: (9.61 − 9)/0.1 = 6.1 m/s. Over a shorter interval t = 3 to 3.01: (9.0601 − 9)/0.01 = 6.01 m/s. The limit is 6 m/s, which is ds/dt at t = 3.

**Common errors**
- Reading dy/dx as a fraction to cancel.
- Giving the derivative without units.

> **🧠 Mnemonic — Derivative meaning**
> **"Derivative = Direction of change = Dy over Dx"**
> Direction — slope of the tangent
> Dy over Dx — rate of change
> *Why it sticks:* every D in the phrase is the derivative's job.

### 5.2 Differentiation of polynomials

**Definition.** **Differentiation** is the process of finding the derivative.

**Key facts**
1. Power rule: if f(x) = a xⁿ then f′(x) = a n xⁿ⁻¹.
2. Sum rule: differentiate term by term; the derivative of a constant is 0.
3. Rewrite roots and reciprocals as powers first: 1/x² = x⁻², √x = x^(1/2) (for terms of the form a xⁿ with n rational in the syllabus, check the guide).
4. Second derivative f″(x) gives the rate of change of the gradient.

**Rules.** Multiply by the power, then reduce the power by 1.

**Worked example.** f(x) = 3x⁴ − 5x² + 2x − 7. f′(x) = 12x³ − 10x + 2. At x = 2: f′(2) = 96 − 20 + 2 = 78.

**Common errors**
- Differentiating a constant to the constant instead of 0.
- Forgetting to reduce the power.

> **🧠 Mnemonic — Power rule**
> **"Bring down, take one"**
> Bring down — multiply by the power
> take one — subtract 1 from the power
> *Why it sticks:* two motions of the pencil.

### 5.3 Tangents and normals

**Definition.** The **tangent** at a point touches the curve with the same gradient as the curve; the **normal** is perpendicular to the tangent at that point.

**Key facts**
1. Tangent gradient m_t = f′(a); normal gradient m_n = −1/f′(a).
2. Equation of a line through (a, f(a)): y − f(a) = m(x − a).
3. A horizontal tangent has gradient 0.

**Rules.** Find the point first, then the gradient, then the equation.

**Worked example.** y = x² − 4x + 5 at x = 3: y = 9 − 12 + 5 = 2; dy/dx = 2x − 4 = 2. Tangent: y − 2 = 2(x − 3), so y = 2x − 4. Normal gradient −1/2: y − 2 = −0.5(x − 3), so y = −0.5x + 3.5.

**Common errors**
- Using the y-value in the gradient formula.
- Using the tangent gradient for the normal.

> **🧠 Mnemonic — Tangent and normal**
> **"Tangent = f′, Normal = flip and flop"**
> Tangent — gradient f′(a)
> Normal — negative reciprocal
> *Why it sticks:* the same flip-and-flop as perpendicular lines.

### 5.4 Increasing and decreasing functions and stationary points

**Definition.** A function is **increasing** where f′(x) > 0 and **decreasing** where f′(x) < 0. A **stationary point** has f′(x) = 0 and may be a local maximum, local minimum or a point of inflection.

**Key facts**
1. First-derivative test: sign of f′ changes + to − (maximum), − to + (minimum), no change (inflection).
2. Second-derivative test: f″ < 0 maximum; f″ > 0 minimum.
3. Use GDC graphs to check turning points.

**Rules.** Solve f′(x) = 0, then classify and find the y-value.

**Worked example.** f(x) = x³ − 6x² + 9x. f′ = 3x² − 12x + 9 = 3(x − 1)(x − 3) = 0, so x = 1 or 3. f″ = 6x − 12: f″(1) = −6 (maximum, f(1) = 4); f″(3) = 6 (minimum, f(3) = 0). Increasing for x < 1 and x > 3; decreasing for 1 < x < 3.

**Common errors**
- Treating all stationary points as maxima or minima.
- Giving only x, not the coordinates.

> **🧠 Mnemonic — Second derivative test**
> **"Smile is Minimum, Frown is Maximum"**
> Smile (f″ > 0) — minimum
> Frown (f″ < 0) — maximum
> *Why it sticks:* the shape of the curve is the face.

### 5.5 Optimisation

**Definition.** **Optimisation** finds the maximum or minimum value of a quantity under constraints, using derivatives.

**Key facts**
1. Steps: define variables, write the quantity to optimise, use the constraint to reduce to one variable, differentiate, set derivative to 0, classify, answer in context.
2. Typical contexts: maximum area, minimum cost, minimum surface area.

**Rules.** Check endpoints and the domain of the context.

**Worked example.** 40 m of fencing encloses a rectangle against a wall (three sides). Let width x: length 40 − 2x. Area A = x(40 − 2x) = 40x − 2x². dA/dx = 40 − 4x = 0 gives x = 10; d²A/dx² = −4 (maximum). Dimensions 10 m by 20 m; maximum area 200 m².

**Common errors**
- Forgetting to use the constraint.
- Reporting x instead of the requested quantity (area).

> **🧠 Mnemonic — Optimisation steps**
> **"V-C-D-Z-C"**: "Variables, Constraint, Differentiate, Zero, Conclude"
> V — define variables
> C — constraint
> D — differentiate
> Z — set to zero
> C — conclude in context
> *Why it sticks:* the order reads like a recipe.

### 5.6 Integration and area under a curve

**Definition.** **Integration** is the reverse of differentiation; the **definite integral** ∫ₐᵇ f(x) dx gives the area between the curve and the x-axis from x = a to x = b (area above the axis counted positive).

**Key facts**
1. ∫ a xⁿ dx = a xⁿ⁺¹/(n + 1) + C (n ≠ −1).
2. Definite integral: ∫ₐᵇ f(x) dx = F(b) − F(a), where F is an antiderivative.
3. Area between a curve and the x-axis: integrate |f|, splitting where the graph crosses the axis. The GDC evaluates definite integrals.
4. Distance travelled = ∫ speed dt (area under a speed–time graph).

**Rules.** Include + C for indefinite integrals; exclude it for definite ones.

**Worked example.** Find the area under y = x² from x = 0 to 3: ∫₀³ x² dx = [x³/3]₀³ = 27/3 − 0 = 9 square units. Indefinite: ∫ (6x² − 4x + 1) dx = 2x³ − 2x² + x + C. Given dy/dx = 2x and passing through (1, 5): y = x² + C; 5 = 1 + C so C = 4, y = x² + 4.

**Common errors**
- Forgetting + C and then being unable to find the particular solution.
- Treating area below the axis as positive in the integral without splitting.

> **🧠 Mnemonic — Reverse of the power rule**
> **"Add one, divide by the new"**
> Add one — increase the power by 1
> divide by the new — divide by the new power
> *Why it sticks:* it mirrors "bring down, take one".

### 5.7 The trapezoidal rule

**Definition.** The **trapezoidal rule** approximates the area under a curve by dividing it into trapezoids.

**Key facts**
1. For n strips of width h = (b − a)/n: Area ≈ (h/2)[y₀ + 2(y₁ + y₂ + … + yₙ₋₁) + yₙ].
2. Useful when only tabulated data are given or no antiderivative is practical.
3. Over-estimates for concave-up curves; underestimates for concave-down curves.

> ⚠️ Unverified — whether the trapezoidal rule is examined in AI SL (it appears in the AI course content); confirm in the guide.

**Rules.** Check that h is constant and the number of strips matches the number of ordinates minus 1.

**Worked example.** ∫₀⁴ x² dx with 4 strips (h = 1): ordinates 0, 1, 4, 9, 16. Area ≈ (1/2)[0 + 2(1 + 4 + 9) + 16] = (1/2)(44) = 22. Exact value = 64/3 = 21.33. The estimate is an overestimate because x² is concave up.

**Common errors**
- Not doubling the interior ordinates.
- Using the number of ordinates in place of the number of strips.

> **🧠 Mnemonic — Trapezoid pattern**
> **"First, Last once; Middle twice"**
> First, Last once — y₀ and yₙ counted once
> Middle twice — interior ordinates doubled
> *Why it sticks:* the outer walls are shared by nobody; the inner walls by two trapezoids.

---

## Unit 6 — Exploration (Internal Assessment, 20%)

### 6.1 The exploration — task and criteria

**Definition.** The **exploration** is an individual piece of written work (a mathematical investigation) that applies mathematics to a topic chosen by the student; it is internally assessed and externally moderated, and counts for 20% of the final grade (syllabus).

**Key facts**
1. Commonly quoted length: 12–20 pages (a guideline, not a rule).
2. Five criteria (20 marks): **A Presentation** (4), **B Mathematical communication** (4), **C Personal engagement** (3), **D Reflection** (3), **E Use of mathematics** (6).
3. Must be the student's own work with sources acknowledged.
4. Mathematics used should be at or above the level of the course and should be correct and relevant.

> ⚠️ Unverified — the length guideline and the mark split per criterion are quoted from general IB briefings and were not re-checked against the guide in this run.

**Rules.** A good exploration has a clear aim, a rationale, a plan, mathematics with explanations, discussion of limitations, and a conclusion that answers the aim.

**Worked example.** Title: "Optimal locations for new fire stations in my city using Voronoi diagrams." Aim: to find where a new station reduces response distance. Method: plot existing stations, draw Voronoi cells, locate largest empty circles, compare with population density. Reflection: compare straight-line distance with road distance and discuss limits.

**Common errors**
- Topic too broad or descriptive, with little mathematics.
- Copying formulas without explaining them.
- Treating reflection as a summary rather than critique.

> **🧠 Mnemonic — IA criteria**
> **"P-M-P-R-U"**: "Pupils Make Pretty Real Understanding"
> P — Presentation
> M — Mathematical communication
> P — Personal engagement
> R — Reflection
> U — Use of mathematics
> *Why it sticks:* the letters spell the order A–E.

### 6.2 Choosing a topic and structuring the exploration

**Definition.** **Topic choice and structure** is the planning stage that ensures the investigation is personal, mathematical and manageable.

**Key facts**
1. Good topics come from the student's interests (sport, music, finance, medicine, environment) and need data or a model.
2. Structure: title, introduction and aim, rationale, background mathematics, analysis, conclusion, evaluation, bibliography.
3. Use technology (spreadsheet, graphing software, GDC) where it adds value and explain what it does.
4. Define notation and label graphs and tables clearly.
5. Draft early; keep a log of data sources and decisions.

**Rules.** Ask: *Is there enough mathematics? Can I explain every step in my own words?*

**Worked example.** Topic: "How accurate is the Elo rating in predicting cricket match results?" Data: 50 match results; model: logistic expected score; test: χ² goodness of fit comparing predicted and observed win rates; limitation: team form changes.

**Common errors**
- Starting too late; data collection takes time.
- Using advanced mathematics without understanding it.

> **🧠 Mnemonic — Exploration structure**
> **"A-R-M-A-C-E"**: "Aim, Rationale, Maths, Analysis, Conclusion, Evaluation"
> A — Aim
> R — Rationale
> M — Mathematics
> A — Analysis
> C — Conclusion
> E — Evaluation
> *Why it sticks:* the word "ARMACE" sounds like a toolkit for armouring your IA.

### 6.3 Papers 1 and 2 — exam technique

**Definition.** **Papers 1 and 2** are the externally assessed written exams; the syllabus lists both with the exploration IA (20%).

**Key facts**
1. Paper 1: short-response questions; Paper 2: extended-response questions (commonly described); a graphic display calculator is used in both.
2. Use method marks: show working, including formulae and substituted values.
3. Give exact or 3 s.f. answers with units; label sketches with intercepts and asymptotes.
4. Use the formula booklet; learn the GDC functions for statistics, TVM, graphs and solvers.
5. Rounding: do not round intermediate working; the final answer to 3 s.f. unless stated.

> ⚠️ Unverified — paper structure, duration and marks, as noted at the top of the file.

**Rules.** In "show that" questions, produce full working to the stated result; do not work backwards.

**Worked example.** Question: "Calculate the area of triangle ABC with a = 7, b = 9, C = 50°." Answer: Area = ½(7)(9)sin 50° (method mark) = 24.1 cm² (answer mark, 3 s.f., units).

**Common errors**
- Writing only the answer (no method marks if wrong).
- Rounding early.

> **🧠 Mnemonic — Exam checks**
> **"W-U-3"**: "Working, Units, 3 s.f."
> W — show working
> U — include units
> 3 — three significant figures
> *Why it sticks:* a three-item checklist before every answer.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Counting significant figures | "Leading zeros don't lead" | Leading zeros — never significant (0.0043 has 2 s.f.); Captive zeros — between digits, always significant (4.003 has 4 s.f.); Trailing zeros — significant only after a decimal point (4.300 has 4 s.f.) |
| 2 | Arithmetic or geometric | "A adds, G Grows by times" | A adds — arithmetic: add a constant d; G times — geometric: multiply by constant r |
| 3 | Log laws | "Multiply → Add, Divide → Subtract, Power → Pull down" | Multiply → Add — log(xy) = log x + log y; Divide → Subtract — log(x/y) = log x − log y; Power → Pull down — log(x^k) = k log x |
| 4 | TVM solver entries | "N-I-P-P-F-P-C"**: "Never Ignore Present Payment, Future, Per-year, Compounding" | N — number of periods; I — interest rate (annual %); P — present value (PV); P — payment (PMT); F — future value (FV); P — payments per year (P/Y); C — compounding periods per year (C/Y) |
| 5 | Discriminant | "Positive Two, Zero One, Negative None" | Positive Two — Δ > 0: two real roots; Zero One — Δ = 0: one repeated root; Negative None — Δ < 0: no real roots |
| 6 | Key features of a graph | "Z-Y-T-A-I"**: "Zero, Y-intercept, Turning point, Asymptote, Intersection" | Z — zeros; Y — y-intercept; T — turning points; A — asymptotes; I — intersections |
| 7 | Linear model parameters | "M for Move, C for Constant" | M — gradient: how much y moves per unit x; C — intercept: the constant starting value |
| 8 | Vertex x-coordinate | "Minus b over 2a"** (standard) | −b — negative b; 2a — twice a |
| 9 | Exponential model meaning | "A is Start, k is Speed" | A — initial amount; k — rate of growth (sign gives growth/decay) |
| 10 | Sinusoidal parameters | "A-B-C-D"**: "Amplitude, Beat (period), Change (shift), Datum (midline)" | A — amplitude; B — b gives period; C — horizontal shift; D — vertical shift/midline |
| 11 | Modelling cycle | "M-S-I-E"**: "Make, Solve, Interpret, Evaluate" | M — make a model; S — solve; I — interpret in context; E — evaluate limitations |
| 12 | Perpendicular gradient | "Flip and Flop" | Flip — take the reciprocal; Flop — change the sign |
| 13 | Cone pieces | "Third of a cylinder" | Third — one third; Cylinder — of the matching cylinder |
| 14 | Trigonometric ratios | "SOH-CAH-TOA"** (standard) | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 15 | Which rule | "S-A-S/S-S-S → Cosine; Angle-Side pair → Sine" | SAS or SSS — cosine rule; Any angle with its opposite side — sine rule |
| 16 | Bearings | "Clockwise from North, Always Three Digits" | Clockwise — direction of measurement; North — reference; Three Digits — e.g. 045° not 45° |
| 17 | Voronoi essentials | "B-V-S"**: "Bisectors make Vertices around Sites" | B — perpendicular bisectors form the edges; V — vertices equidistant from three sites; S — sites at the centre of each cell |
| 18 | Sampling methods | "Real Students Study Quietly, Constantly" | Real — Random; Students — Systematic; Study — Stratified; Quietly — Quota; Constantly — Convenience |
| 19 | Outlier fences | "1.5 beyond the box" | 1.5 — multiply the IQR by 1.5; beyond the box — add to Q3, subtract from Q1 |
| 20 | Pearson vs Spearman | "Pearson = Plot-line, Spearman = Steps (ranks)" | Pearson — linear relationship; Spearman — ranks, monotonic |
| 21 | Regression line passes through | "The Means Meet" | Means — x̄ and ȳ; Meet — the line goes through (x̄, ȳ) |
| 22 | AND vs OR | "AND multiplies, OR adds" | AND — multiply along tree branches; OR — add across branches |
| 23 | Binomial conditions | "B-I-N-S"**: "Binary, Independent, Number fixed, Same probability" | B — two outcomes (binary); I — independent trials; N — fixed number of trials; S — same p each trial |
| 24 | Empirical rule | "68-95-99.7" | 68 — within 1 SD; 95 — within 2 SD; 99.7 — within 3 SD |
| 25 | Hypothesis test steps | "H-E-D-P-C"**: "Hypotheses, Expected, Degrees, P-value, Conclusion" | H — state H₀ and H₁; E — find expected frequencies; D — degrees of freedom; P — p-value / compare to α; C — conclusion in context |
| 26 | Reject or not | "Low p, Reject; High p, Hold" | Low p — p-value < α: reject H₀; High p — p-value ≥ α: do not reject H₀ |
| 27 | Derivative meaning | "Derivative = Direction of change = Dy over Dx" | Direction — slope of the tangent; Dy over Dx — rate of change |
| 28 | Power rule | "Bring down, take one" | Bring down — multiply by the power; take one — subtract 1 from the power |
| 29 | Tangent and normal | "Tangent = f′, Normal = flip and flop" | Tangent — gradient f′(a); Normal — negative reciprocal |
| 30 | Second derivative test | "Smile is Minimum, Frown is Maximum" | Smile (f″ > 0) — minimum; Frown (f″ < 0) — maximum |
| 31 | Optimisation steps | "V-C-D-Z-C"**: "Variables, Constraint, Differentiate, Zero, Conclude" | V — define variables; C — constraint; D — differentiate; Z — set to zero; C — conclude in context |
| 32 | Reverse of the power rule | "Add one, divide by the new" | Add one — increase the power by 1; divide by the new — divide by the new power |
| 33 | Trapezoid pattern | "First, Last once; Middle twice" | First, Last once — y₀ and yₙ counted once; Middle twice — interior ordinates doubled |
| 34 | IA criteria | "P-M-P-R-U"**: "Pupils Make Pretty Real Understanding" | P — Presentation; M — Mathematical communication; P — Personal engagement; R — Reflection; U — Use of mathematics |
| 35 | Exploration structure | "A-R-M-A-C-E"**: "Aim, Rationale, Maths, Analysis, Conclusion, Evaluation" | A — Aim; R — Rationale; M — Mathematics; A — Analysis; C — Conclusion; E — Evaluation |
| 36 | Exam checks | "W-U-3"**: "Working, Units, 3 s.f." | W — show working; U — include units; 3 — three significant figures |

---

## Sources
- IB Diploma Programme *Mathematics: applications and interpretation guide* (first assessment 2021), including the formula booklet — to confirm all items marked unverified.
- Parent syllabus: `../IB-India_Class-12_Humanities-Arts.md`, section 3.7.
- Standard course texts for IB Mathematics AI SL; numerical examples were calculated and checked independently.
