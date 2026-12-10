---
notes_for: school|MH|Class-11|Science-PCB (also serves Science-PCM)
board: MSBSHSE (Maharashtra State Board)
level: Class 11 (FYJC, Science)
subject: Physics
textbook: Physics, Standard Eleven, Balbharati, Pune (2019 edition)
session: 2026-27
chapters_covered: 14
mnemonic_count: 24
last_written: 2026-10-12
---

# Maharashtra Class 11 (FYJC Science) — Physics: Complete Study Notes
*Based on the syllabus in `../MH_Class-11_Science-PCB.md` §3.2 (sub-topics per `../MH_Class-11_Science-PCM.md` §3.1) · Textbook: Physics, Standard Eleven (Balbharati, 2019)*

## How to use these notes
The 14 Balbharati chapters are the `##` sections; each sub-topic of the Maharashtra chapter table is its own `###` heading. Formulas are plain text, numericals show arithmetic, g = 9.8 m/s² (or 10 where stated). Mnemonics carry a brain symbol, are decoded beneath, and are collected in the master list. The PCB parent file lists only chapter names and states the syllabus does not differ between PCM and PCB, so sub-topic headings follow the PCM file's chapter table. Theory 70 + practical 30 (see syllabus file for the unverified split caveat).

---

## Chapter 1 — Units and Measurements

### 1.1 Quantitative science; the SI system, base, derived and supplementary units; rules for writing SI units

**Definition.** A **physical quantity** can be measured; a **unit** is the standard used. **SI** (Système International, 1960) is the internationally accepted metric system.

**Key facts**
1. Seven base quantities and units: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), temperature (kelvin, K), amount of substance (mole, mol), luminous intensity (candela, cd).
2. **Derived units:** newton (kg m s⁻²), joule (kg m² s⁻²), watt (J s⁻¹), pascal (N m⁻²).
3. **Supplementary units:** radian (plane angle) and steradian (solid angle); now classed as dimensionless derived units.
4. **Rules of writing:** unit symbols are in roman type, not italic; no full stop after them; no plural "s" (5 kg, not 5 kgs); unit named after a person is written in lower case but its symbol starts with a capital (newton, N); a space separates number and unit; a prefix and unit form one symbol (km).

> **🧠 Mnemonic — seven SI base quantities**
> **"My Lazy Teacher Comes Kindly, Making Cookies"**
> M — Mass; L — Length; T — Time; C — Current; K — Kelvin (temperature); M — Mole; C — Candela
> *Why it sticks:* a kind-teacher picture; each word starts with one base quantity.

### 1.2 Measurement of length (parallax method, astronomical units), mass (kilogram redefinition, amu) and time (caesium clock)

**Key facts**
1. **Length:** metre scale, vernier, screw gauge for small lengths; large distances by **parallax**: D = b / θ (b = basis, θ = parallax angle in radian). Astronomical unit 1 AU = 1.496 × 10¹¹ m; light year = 9.46 × 10¹⁵ m; parsec = 3.08 × 10¹⁶ m (3.26 ly). Small: 1 Å = 10⁻¹⁰ m; fermi = 10⁻¹⁵ m.
2. **Mass:** kilogram now defined from the Planck constant h = 6.62607015 × 10⁻³⁴ J s (2019). Atomic scale: 1 amu (u) = 1/12 of the mass of a carbon-12 atom = 1.66 × 10⁻²⁷ kg.
3. **Time:** the second is defined from 9,192,631,770 oscillations of the radiation of the caesium-133 atom (caesium atomic clock).

**Worked example.** Parallax of a star with basis 2 × 1.5 × 10¹¹ m = 3 × 10¹¹ m is 1″ = 4.85 × 10⁻⁶ rad: D = 3 × 10¹¹ / 4.85 × 10⁻⁶ = 6.2 × 10¹⁶ m, about 6.5 ly.

### 1.3 Dimensions and dimensional analysis and its limitations

**Definition.** The **dimensions** of a quantity are the powers to which base quantities are raised to represent it: [M^a L^b T^c].

**Key facts**
1. [velocity] = [L T⁻¹]; [acceleration] = [L T⁻²]; [force] = [M L T⁻²]; [energy] = [M L² T⁻²]; [pressure] = [M L⁻¹ T⁻²]; [G] = [M⁻¹ L³ T⁻²]; [h] = [M L² T⁻¹].
2. **Uses:** check homogeneity (principle of homogeneity: only like dimensions add), convert units, derive relations.
3. **Limitations:** cannot find dimensionless constants (½, 2π); cannot handle trigonometric/exponential dependence; fails if a quantity depends on more than three others in a simple product form; does not tell whether a quantity is scalar or vector.

**Worked example.** Period T of a pendulum depends on l, m, g. T = k l^a g^b m^c. [T] = [L]^a [L T⁻²]^b [M]^c gives c = 0, a + b = 0, -2b = 1 so b = -½, a = ½: T = k √(l/g).

**Common errors.** Believing a dimensionally correct equation must be physically correct.

### 1.4 Accuracy, precision and uncertainty; systematic and random errors

**Definition.** **Accuracy** = closeness to the true value; **precision** = closeness of repeated readings to each other (resolution).

**Key facts.** Systematic errors (instrument zero error, personal, imperfection in method) shift all readings one way; random errors vary irregularly and are reduced by averaging. Least count error is half the least count in some conventions (the board uses the least count as the error).

### 1.5 Absolute, mean absolute, relative and percentage error

**Rules**
1. Mean a_mean = (a₁ + a₂ + ... + aₙ)/n.
2. Absolute error Δaᵢ = |a_mean - aᵢ|; mean absolute error Δa_mean = (Σ|Δaᵢ|)/n.
3. Relative error = Δa_mean / a_mean; percentage error = (Δa_mean / a_mean) × 100 %.

**Worked example.** Readings 2.63, 2.56, 2.42, 2.71, 2.80 s: mean = 13.12/5 = 2.62 s. |Δa| = 0.01, 0.06, 0.20, 0.09, 0.18; sum 0.54; mean 0.108 ≈ 0.11 s. Result: 2.62 ± 0.11 s; percentage error = 0.11/2.62 × 100 = 4.2 %.

### 1.6 Combination of errors in sums, differences, products, quotients and powers

**Rules**
1. Sum or difference: Δx = Δa + Δb (errors always add).
2. Product or quotient: Δx/x = Δa/a + Δb/b.
3. Power x = aⁿ: Δx/x = n (Δa/a); for aᵖ bᑫ / cʳ: Δx/x = p Δa/a + q Δb/b + r Δc/c.

**Worked example.** Density ρ = m/V with m = 5.0 ± 0.1 g, V = 2.0 ± 0.1 cm³: relative error = 0.1/5 + 0.1/2 = 0.02 + 0.05 = 0.07 = 7 %.

**Common errors.** Subtracting errors in a difference, or ignoring the power factor n in a radius-based volume.

> **🧠 Mnemonic — error combination**
> **"Add the errors; Multiply by the power"**
> Sum/difference: add absolute errors; product/quotient: add relative errors; power: multiply relative error by the power.
> *Why it sticks:* errors never cancel; they only pile up.

### 1.7 Significant figures

**Rules**
1. All non-zero digits are significant. 2. Zeros between non-zero digits are significant (2005 has 4). 3. Leading zeros are not (0.0045 has 2). 4. Trailing zeros after a decimal point are significant (4.500 has 4). 5. Trailing zeros in a number without decimal are ambiguous; scientific notation removes it.
6. In addition/subtraction keep the least number of decimal places; in multiplication/division keep the least number of significant figures.

**Worked example.** 12.11 + 18.0 + 1.012 = 31.122 -> 31.1 (one decimal place). 2.5 × 1.25 = 3.125 -> 3.1.

> **🧠 Mnemonic — significant figure rules**
> **"Non-zero Counts; Leading Loses; Trailing after Dot Counts"**
> N — non-zero digits count; L — leading zeros do not; T — trailing zeros after a decimal point count
> *Why it sticks:* three quick checks cover most cases.

### 1.8 The 2019 SI redefinition and the seven defining constants

**Key facts.** Since 20 May 2019 all SI base units are defined by fixing seven constants: Δν_Cs = 9,192,631,770 Hz (second), c = 299,792,458 m/s (metre), h = 6.62607015 × 10⁻³⁴ J s (kilogram), e = 1.602176634 × 10⁻¹⁹ C (ampere), k = 1.380649 × 10⁻²³ J/K (kelvin), N_A = 6.02214076 × 10²³ mol⁻¹ (mole), K_cd = 683 lm/W (candela).

> **🧠 Mnemonic — seven defining constants**
> **"Cesium Clocks Help Every Kid Notice Light"**
> Cs frequency; c; h; e; k; N_A; K_cd (luminous efficacy)
> *Why it sticks:* the order is the same as SI redefinition lists: second, metre, kilogram, ampere, kelvin, mole, candela.

---

## Chapter 2 — Mathematical Methods

### 2.1 Scalars and vectors; types of vectors

**Definition.** A **scalar** has magnitude only (mass, time, work); a **vector** has magnitude and direction and obeys vector addition (displacement, velocity, force).

**Key facts.** Types: equal vectors, negative vector, null (zero) vector, unit vector (n̂ = A/|A|), position vector, collinear / co-initial / coplanar vectors, polar vs axial vectors (torque, angular velocity are axial). Electric current has direction but is a scalar (does not obey the vector law).

### 2.2 Multiplication of a vector by a scalar

**Rules.** λA has magnitude |λ||A|; the same direction if λ > 0, opposite if λ < 0. Hence F = ma: force is parallel to acceleration.

### 2.3 Addition and subtraction; triangle law and parallelogram law

**Rules**
1. **Triangle law:** if two vectors are the two sides of a triangle in order, the closing side in reverse order is the resultant.
2. **Parallelogram law:** the resultant of two vectors from a point is the diagonal from that point. For angle θ between A and B: R = √(A² + B² + 2AB cos θ); tan α = B sin θ / (A + B cos θ) (α from A).
3. Subtraction: A - B = A + (-B).
4. Special cases: θ = 0, R = A + B (max); θ = 180°, R = |A - B| (min); θ = 90°, R = √(A² + B²).

**Worked example.** A = 3, B = 4 at 90°: R = 5; tan α = 4/3, α = 53° from A.

**Common errors.** Adding magnitudes directly; using cos θ with a minus sign in the resultant formula (the plus applies when θ is the angle between tails).

### 2.4 Resolution and rectangular components in 2D and 3D

**Rules.** A = Ax î + Ay ĵ (+ Az k̂); Ax = A cos θ, Ay = A sin θ; |A| = √(Ax² + Ay² + Az²); tan θ = Ay/Ax.

**Worked example.** A force of 10 N at 30° to the x-axis: Fx = 10 cos 30° = 8.66 N, Fy = 5 N.

### 2.5 Scalar (dot) product and vector (cross) product, properties and applications

**Rules**
1. **Dot product:** A·B = AB cos θ (scalar); commutative, distributive; î·î = 1, î·ĵ = 0; A·B = AxBx + AyBy + AzBz. Used in work W = F·d, power P = F·v.
2. **Cross product:** A × B = AB sin θ n̂ (vector, right-hand rule); anticommutative (A × B = -B × A); î × ĵ = k̂, ĵ × k̂ = î, k̂ × î = ĵ. Used in torque τ = r × F, angular momentum L = r × p, magnetic force F = qv × B. |A × B| = area of parallelogram.

**Worked example.** A = 2î + 3ĵ, B = î - ĵ: A·B = 2 - 3 = -1; A × B = (2)(-1) - (3)(1) = -5 k̂.

> **🧠 Mnemonic — dot vs cross**
> **"Dot = Cos = Scalar; Cross = Sin = Vector"**
> Dot product uses cosine and gives a scalar; cross uses sine and gives a vector perpendicular to both.
> *Why it sticks:* D-C-S and C-S-V pairs are ordered.

### 2.6 Introduction to calculus — differentiation and integration, standard derivatives and integrals

**Rules**
1. d(xⁿ)/dx = n xⁿ⁻¹; d(sin x)/dx = cos x; d(cos x)/dx = -sin x; d(eˣ)/dx = eˣ; d(ln x)/dx = 1/x; product rule (uv)' = u'v + uv'; chain rule.
2. ∫xⁿ dx = xⁿ⁺¹/(n+1) + C (n ≠ -1); ∫sin x dx = -cos x; ∫cos x dx = sin x; ∫dx/x = ln x; ∫eˣ dx = eˣ.
3. Physics use: v = dx/dt, a = dv/dt; x = ∫v dt; W = ∫F dx.

**Worked example.** x = 3t² + 2t: v = 6t + 2; a = 6 m/s². At t = 2 s v = 14 m/s.

---

## Chapter 3 — Motion in a Plane

### 3.1 Concept and types of motion

**Key facts.** Motion in 1-D (straight line), 2-D (plane; projectile, circular), 3-D (space). A body is at rest or in motion relative to a **reference frame**.

### 3.2 Rectilinear motion — displacement, path length, average and instantaneous velocity and speed, acceleration

**Definition.** **Displacement** = shortest distance with direction (vector); **path length** = total distance (scalar); **velocity** v = dx/dt; **acceleration** a = dv/dt.

**Key facts.** Average velocity = Δx/Δt; average speed = total path/total time (≥ |average velocity|). Slope of the x-t graph = velocity; slope of the v-t graph = acceleration; area under the v-t graph = displacement.

**Worked example.** A runner goes 40 m east in 10 s then returns 10 m: path = 50 m, displacement = 30 m; average speed = 5 m/s, average velocity = 3 m/s.

### 3.3 Equations of motion (calculus derivation)

**Rules (constant acceleration)**
1. v = u + at (from ∫dv = ∫a dt).
2. s = ut + ½at² (integrate v dt).
3. v² = u² + 2as (from v dv = a ds).
4. Distance in nth second: sₙ = u + a(2n - 1)/2.

**Worked example.** A car from rest accelerates at 2 m/s² for 5 s: v = 10 m/s; s = ½ × 2 × 25 = 25 m.

> **🧠 Mnemonic — which equation to use**
> **"Missing one variable"** — v = u + at (no s); s = ut + ½at² (no v); v² = u² + 2as (no t)
> *Why it sticks:* pick the equation lacking the quantity you do not have.

### 3.4 Relative velocity

**Rules.** v_AB = v_A - v_B. Same direction: subtract; opposite: add. Rain-man problems: v_rm = v_r - v_m.

**Worked example.** Train A at 60 km/h and B at 40 km/h moving towards each other: relative speed = 100 km/h.

### 3.5 Projectile motion — trajectory, time of flight, maximum height, horizontal range

**Definition.** A **projectile** moves in 2-D under gravity alone; horizontal velocity is constant, vertical motion is uniformly accelerated.

**Rules (launch speed u, angle θ)**
1. Trajectory: y = x tan θ - g x² / (2 u² cos² θ) (parabola).
2. Time of flight T = 2u sin θ / g.
3. Maximum height H = u² sin² θ / (2g).
4. Range R = u² sin 2θ / g; maximum at 45°; same range for θ and (90° - θ).
5. Relation: R = 4H / tan θ (equivalently H/R = tan θ / 4).

**Worked example.** u = 20 m/s, θ = 30°, g = 10: T = 2 × 20 × 0.5/10 = 2 s; H = 400 × 0.25/20 = 5 m; R = 400 × sin 60°/10 = 34.6 m.

**Common errors.** Using total speed for horizontal motion; forgetting that vertical velocity is zero at the top, not total velocity.

> **🧠 Mnemonic — projectile formulae**
> **"T-H-R: Two sin, sin-squared by two, sin-two"**
> T = 2u sinθ / g; H = u² sin²θ / 2g; R = u² sin2θ / g
> *Why it sticks:* the number of sines doubles from T to R.

### 3.6 Uniform circular motion — angular displacement, velocity and acceleration, centripetal acceleration

**Definition.** **Uniform circular motion** is motion at constant speed on a circle; velocity changes direction, so acceleration exists.

**Rules**
1. ω = Δθ/Δt = 2π/T = 2πf; v = ωr.
2. **Centripetal acceleration** a_c = v²/r = ω²r, directed to the centre; centripetal force F = mv²/r.
3. Angular acceleration α = dω/dt; tangential a_t = αr.

**Worked example.** A stone on a 0.5 m string at 2 rev/s: ω = 4π = 12.57 rad/s; a_c = ω²r = 158 × 0.5 = 79 m/s².

---

## Chapter 4 — Laws of Motion

### 4.1 Aristotle's fallacy; Newton's three laws; inertial and non-inertial frames

**Key facts.** Aristotle: force is needed to keep a body moving; Galileo showed that force is needed to change the state of motion.
1. **First law (inertia):** a body continues in rest or uniform motion unless acted on by an external force.
2. **Second law:** F = dp/dt = ma.
3. **Third law:** to every action there is an equal and opposite reaction (on different bodies).
4. Inertial frames are unaccelerated; Newton's laws hold there. Non-inertial frames need pseudo forces.

**Worked example.** A 2 kg body is pushed with 10 N against 4 N friction: a = (10 - 4)/2 = 3 m/s².

**Common errors.** Treating action and reaction as acting on the same body (they never cancel).

### 4.2 Types of force — fundamental interactions

**Key facts.** Gravitational (weakest), electromagnetic, strong nuclear, weak nuclear; contact forces (normal, tension, friction) are electromagnetic in origin.

### 4.3 Work, energy and power; work done by a variable force

**Rules.** W = F·d = F d cos θ; W = ∫F dx (area under the F-x graph); power P = W/t = F·v; 1 hp = 746 W; kWh = 3.6 × 10⁶ J.

### 4.4 Kinetic and potential energy and the work–energy theorem; conservation of energy

**Rules.** KE = ½mv² = p²/2m; gravitational PE = mgh; spring PE = ½kx². **Work-energy theorem:** W_net = ΔKE. Conservative forces conserve KE + PE.

**Worked example.** A 1 kg ball dropped from 20 m: v at ground = √(2 × 10 × 20) = 20 m/s; KE = ½ × 1 × 400 = 200 J = mgh.

### 4.5 Collisions — elastic and inelastic, coefficient of restitution, collisions in one and two dimensions

**Rules**
1. Momentum is conserved in all collisions; KE conserved only in elastic.
2. **Coefficient of restitution** e = (v₂ - v₁)/(u₁ - u₂); e = 1 elastic, e = 0 perfectly inelastic, 0 < e < 1 inelastic.
3. Elastic head-on: v₁ = [(m₁ - m₂)u₁ + 2m₂u₂]/(m₁ + m₂); equal masses exchange velocities.
4. Perfectly inelastic: v = (m₁u₁ + m₂u₂)/(m₁ + m₂).
5. 2-D: conserve momentum separately along x and y.

**Worked example.** 2 kg at 3 m/s hits 1 kg at rest and sticks: v = 6/3 = 2 m/s. KE lost = 9 - 6 = 3 J.

> **🧠 Mnemonic — collision conservation**
> **"Momentum Always, Energy Elastic-only"**
> P conserved always; KE conserved only when e = 1
> *Why it sticks:* P-A and E-E alliteration.

### 4.6 Impulse

**Rules.** Impulse J = F Δt = Δp (area under F-t graph). It explains why a cricketer draws hands back while catching (longer time, less force).

### 4.7 Friction — static, kinetic and rolling

**Rules.** f_s ≤ μ_s N (limiting friction at the point of sliding); f_k = μ_k N, μ_k < μ_s; rolling friction smallest. Angle of friction tan λ = μ; angle of repose θ = λ. On an incline just sliding: tan θ = μ.

**Worked example.** A 5 kg block on rough floor (μ_s = 0.4): limiting friction = 0.4 × 5 × 10 = 20 N.

**Common errors.** Taking friction proportional to contact area.

### 4.8 Centre of mass

**Rules.** x_cm = Σmᵢxᵢ/Σmᵢ; for two masses on a line at distance d, cm lies d m₂/(m₁ + m₂) from m₁. The cm moves as if all external force acts on the total mass at it: M a_cm = F_ext. Cm of a uniform rod is at the middle.

### 4.9 Moment of a force and couple

**Rules.** Torque τ = r × F = rF sin θ; a **couple** is two equal and opposite parallel forces not along the same line; moment of a couple = F × (perpendicular distance).

### 4.10 Conservation of linear and angular momentum

**Rules.** If F_ext = 0, p = constant (rocket propulsion, recoil: m_gun v_gun = -m_bullet v_bullet). If τ_ext = 0, L = Iω = constant (ice-skater spinning faster by pulling in the arms).

### 4.11 Conditions for equilibrium

**Rules.** Translational: ΣF = 0; rotational: Στ = 0. Principle of moments: clockwise = anticlockwise moments about any point. Types: stable, unstable, neutral equilibrium.

> **🧠 Mnemonic — Newton's laws in one line**
> **"I F A"**
> I — Inertia (first); F — Force = rate of change of momentum (second); A — Action-reaction (third)
> *Why it sticks:* "IFA" lines up first, second and third.

---

## Chapter 5 — Gravitation

### 5.1 Kepler's laws and their derivation

**Key facts**
1. **Law of orbits:** planets move in ellipses with the sun at one focus.
2. **Law of areas:** the radius vector sweeps equal areas in equal times (conservation of angular momentum): dA/dt = L/2m.
3. **Law of periods:** T² ∝ r³ (a for an ellipse).
4. Derivation for circular orbit: GMm/r² = mω²r gives T² = (4π²/GM) r³.

**Worked example.** Earth: r = 1 AU, T = 1 yr. For Mars T = 1.88 yr: r³ = 1.88² = 3.53 -> r = 1.52 AU.

> **🧠 Mnemonic — Kepler's laws**
> **"Orbits, Areas, Periods" — OAP**
> 1st: ellipse; 2nd: equal areas; 3rd: T² ∝ r³
> *Why it sticks:* an "old-age pensioner" visiting the sun regularly.

### 5.2 The universal law of gravitation

**Rules.** F = G m₁ m₂ / r²; G = 6.67 × 10⁻¹¹ N m² kg⁻²; attractive, central, conservative, acts through any medium.

### 5.3 Measurement of the gravitational constant

**Key facts.** Cavendish (1798) torsion balance: small lead spheres attract large ones; the twist of the quartz fibre gives G. g = GM/R²; Earth's mass M = gR²/G ≈ 6 × 10²⁴ kg.

### 5.4 Acceleration due to gravity and its variation with altitude, depth, latitude and shape of the earth

**Rules**
1. g = GM/R² = 9.8 m/s².
2. Altitude h: g_h = g R²/(R + h)² ≈ g(1 - 2h/R) for h << R.
3. Depth d: g_d = g(1 - d/R); zero at the centre.
4. Latitude λ: g' = g - Rω² cos²λ; zero effect at the poles, maximum at equator reduction.
5. Shape: Earth bulges at the equator (R_eq > R_pole), so g is greater at poles.

**Worked example.** At h = R/2: g_h = g/(1.5)² = 0.44 g.

**Common errors.** Saying g is lowest at the poles (it is least at the equator).

### 5.5 Gravitational potential and potential energy

**Rules.** V = -GM/r; U = -GMm/r (zero at infinity); near the surface ΔU = mgh. Total energy of an orbiting body = -GMm/2r.

### 5.6 Escape velocity

**Rules.** v_e = √(2GM/R) = √(2gR) = 11.2 km/s for the Earth; the moon 2.4 km/s; independent of the mass of the body and the direction of projection.

**Worked example.** √(2 × 9.8 × 6.4 × 10⁶) = √(1.25 × 10⁸) = 1.12 × 10⁴ m/s.

> **🧠 Mnemonic — orbital vs escape speed**
> **"Escape = root-2 times orbital"**
> v_orbit = √(gR) = 7.9 km/s; v_escape = √2 × 7.9 = 11.2 km/s
> *Why it sticks:* 7.9 × 1.414 = 11.2.

### 5.7 Earth satellites — critical velocity, period, binding energy, weightlessness in a satellite

**Rules**
1. Critical (orbital) velocity v_o = √(GM/(R + h)); near surface 7.9 km/s.
2. Period T = 2π √((R + h)³/GM); near the earth ≈ 84.6 min. **Geostationary:** T = 24 h, h ≈ 36,000 km, orbit in equatorial plane west to east.
3. Binding energy = +GMm/2r.
4. Weightlessness: in free fall, the satellite and the occupant have the same acceleration, so the normal reaction is zero (apparent weight zero) though gravity still acts.

**Common errors.** Saying there is no gravity inside a satellite.

---

## Chapter 6 — Mechanical Properties of Solids

### 6.1 Elastic behaviour, deformation

**Definition.** **Elasticity** is the property of a body to regain its original shape on removal of the deforming force; **plasticity** is the opposite. Quartz and steel are highly elastic (steel more elastic than rubber, as it develops larger stress for the same strain).

### 6.2 Stress and strain

**Rules.** Stress = F/A (N m⁻², pascal; dimensions [M L⁻¹ T⁻²]). Types: tensile, compressive, shear (tangential), hydraulic (volume). Strain = change/original (dimensionless): longitudinal ΔL/L, volumetric ΔV/V, shear = tan θ ≈ θ.

### 6.3 Hooke's law

**Rules.** Within the elastic limit stress ∝ strain; stress/strain = modulus of elasticity (constant for the material).

### 6.4 Elastic moduli — Young's, bulk and modulus of rigidity

**Rules**
1. **Young's modulus** Y = (F/A)/(ΔL/L) = FL/(AΔL); steel 2 × 10¹¹ Pa.
2. **Bulk modulus** K = -ΔP/(ΔV/V); compressibility = 1/K.
3. **Modulus of rigidity** η = (F/A)/θ.
4. Gases have only bulk modulus; liquids bulk modulus (no Young's or shear).

**Worked example.** Steel wire L = 2 m, A = 1 mm² = 10⁻⁶ m², F = 100 N, Y = 2 × 10¹¹: ΔL = FL/(AY) = 100 × 2/(10⁻⁶ × 2 × 10¹¹) = 10⁻³ m = 1 mm.

### 6.5 Poisson's ratio

**Rules.** σ = lateral strain / longitudinal strain; between -1 and 0.5 (typically 0.2-0.4); dimensionless.

### 6.6 Stress–strain curve

**Key facts.** Proportional limit (Hooke's law), elastic limit, yield point, plastic region, ultimate tensile strength, fracture (breaking) point. Ductile materials extend a lot beyond the elastic limit; brittle snap soon; elastomers (rubber) have no proper Hooke's region, large strain, and show elastic hysteresis.

### 6.7 Strain energy

**Rules.** Energy stored U = ½ × stress × strain × volume = ½ F ΔL; energy per unit volume = ½ Y (strain)².

**Worked example.** For the wire above: U = ½ × 100 × 10⁻³ = 0.05 J.

### 6.8 Hardness, friction in solids

**Key facts.** Hardness is the resistance to scratching or indentation (diamond hardest, measured by Mohs scale 1-10). Friction opposes relative motion of surfaces in contact (see Chapter 4).

### 6.9 Applications of elastic behaviour

**Key facts.** Bridges use I-beams (depression of a beam δ = Wl³/4bd³Y: deeper beam, less bending); cranes use stranded ropes; metal ropes more flexible; pillars with distributed shape; steel is preferred over rubber; safety factor of 3-10 in design.

> **🧠 Mnemonic — three elastic moduli**
> **"YBR: Young-Bulk-Rigidity — Length, Volume, Shape"**
> Young's modulus - change in length; bulk modulus - change in volume; rigidity - change in shape
> *Why it sticks:* matches the type of strain.

---

## Chapter 7 — Thermal Properties of Matter

### 7.1 Temperature and heat

**Definition.** **Temperature** measures the degree of hotness; **heat** is energy in transit due to a temperature difference (joule; 1 cal = 4.186 J).

### 7.2 Thermometers and scales

**Rules.** Celsius (0-100), Fahrenheit (32-212), Kelvin: C/5 = (F - 32)/9 = (K - 273.15)/5. Relation: K = °C + 273.15.

**Worked example.** 98.6 °F: C = (98.6 - 32) × 5/9 = 37 °C = 310 K.

### 7.3 Ideal-gas equation and absolute temperature

**Rules.** PV = nRT (R = 8.314 J mol⁻¹ K⁻¹); Boyle P ∝ 1/V; Charles V ∝ T; absolute zero 0 K = -273.15 °C.

### 7.4 Thermal expansion of solids, liquids and gases

**Rules.** Linear ΔL = αLΔT; areal β = 2α; volume γ = 3α. For liquids two coefficients (apparent and real; γ_real = γ_app + γ_vessel). Water is anomalous: maximum density at 4 °C. For ideal gas γ_V = 1/273 per °C.

**Worked example.** A 10 m steel rail (α = 1.2 × 10⁻⁵/K) heats by 40 K: ΔL = 1.2 × 10⁻⁵ × 10 × 40 = 4.8 mm.

### 7.5 Specific heat capacity

**Rules.** Q = mcΔT; molar heat capacity C = Q/(nΔT); water c = 4186 J kg⁻¹ K⁻¹ (large; moderates climate). C_p - C_v = R.

### 7.6 Calorimetry

**Rules.** Heat lost = heat gained (principle of calorimetry); m₁c₁(T₁ - T) = m₂c₂(T - T₂).

**Worked example.** 200 g water at 80 °C + 300 g at 20 °C: T = (200 × 80 + 300 × 20)/500 = 44 °C.

### 7.7 Change of state, latent heat

**Rules.** Q = mL. L_f (ice) = 3.34 × 10⁵ J/kg; L_v (steam) = 2.26 × 10⁶ J/kg. Temperature remains constant during change of state. Sublimation; triple point of water 273.16 K.

### 7.8 Heat transfer — conduction, convection, radiation; thermal conductivity

**Rules**
1. **Conduction:** Q/t = kA(T₁ - T₂)/d; k in W m⁻¹ K⁻¹. Good conductors: metals.
2. **Convection:** bulk movement of fluid (sea breeze, land breeze).
3. **Radiation:** electromagnetic waves, needs no medium, speed c.
4. Series conduction: same Q/t through each; interface temperature from equal heat flow.

### 7.9 Newton's law of cooling

**Rules.** dT/dt = -k(T - T₀); approximately valid for small temperature difference; rate of cooling ∝ (T - T₀); T = T₀ + (T₁ - T₀)e^(-kt).

### 7.10 Stefan–Boltzmann law

**Rules.** E = σT⁴ per unit area (blackbody), σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴; for a body of emissivity e: P = eσAT⁴; net rate = eσA(T⁴ - T₀⁴). Wien's law: λ_m T = 2.9 × 10⁻³ m K.

**Worked example.** Doubling absolute temperature increases radiated power 2⁴ = 16 times.

### 7.11 The perfect blackbody and Kirchhoff's law

**Key facts.** A blackbody absorbs all radiation incident (a = 1). **Kirchhoff's law:** at a given temperature and wavelength, the ratio of emissive power to absorptive power is the same for all bodies and equals the emissive power of the blackbody. Good absorbers are good emitters; Fraunhofer lines in the solar spectrum explained.

### 7.12 The greenhouse effect

**Key facts.** Atmospheric gases (CO2, CH4, water vapour, N2O) transmit visible sunlight but absorb and re-radiate the infrared from the earth, warming the surface; natural effect raises the average temperature to about 15 °C instead of -18 °C; increased emissions cause global warming.

> **🧠 Mnemonic — three modes of heat transfer**
> **"CCR — Conduction through solids, Convection in fluids, Radiation in vacuum"**
> *Why it sticks:* "see-see-are" matches medium needed: solid, fluid, none.

---

## Chapter 8 — Sound

### 8.1 The wave equation and common properties of waves

**Definition.** A **wave** is a disturbance carrying energy without net transport of matter. v = fλ; y = A sin(ωt - kx), k = 2π/λ, ω = 2πf.

### 8.2 Transverse and longitudinal waves

**Key facts.** Transverse: particles oscillate perpendicular to propagation (light, waves on string; crest and trough). Longitudinal: parallel (sound; compression and rarefaction). Speed in a string v = √(T/μ); in a fluid v = √(B/ρ); in a gas (Laplace) v = √(γP/ρ) = √(γRT/M) = 332 m/s at 0 °C, rises ~0.61 m/s per °C. Newton's isothermal formula was wrong; Laplace used adiabatic.

### 8.3 Progressive waves and their mathematical description

**Rules.** y = A sin(kx - ωt + φ); particle velocity v_p = ∂y/∂t; wave speed v = ω/k.

### 8.4 Reflection of waves

**Key facts.** From a rigid boundary the wave inverts (phase change π); from a free end no phase change. Echo needs a minimum distance 17 m (0.1 s persistence of hearing at 340 m/s).

### 8.5 Superposition, interference and beats

**Rules.** y = y₁ + y₂. Constructive: path difference nλ; destructive: (n + ½)λ. **Beats:** two frequencies f₁, f₂ give beat frequency |f₁ - f₂|; amplitude varies as 2A cos(π Δf t).

**Worked example.** 256 Hz and 260 Hz tuning forks: 4 beats per second.

### 8.6 Stationary waves

**Key facts.** Formed by two identical waves in opposite directions; nodes (zero amplitude) and antinodes; distance between consecutive nodes λ/2; no net energy transport; y = 2A sin(kx) cos(ωt).

### 8.7 Harmonics and overtones in strings and air columns

**Rules**
1. **Stretched string (fixed ends):** f_n = n v/2L, n = 1, 2, 3...; all harmonics present.
2. **Open pipe:** f_n = n v/2L, all harmonics.
3. **Closed pipe:** f_n = (2n - 1)v/4L; only odd harmonics.
4. Fundamental = first harmonic; overtones start at the second harmonic in an open pipe.

**Worked example.** Closed pipe of 0.5 m, v = 340: f₁ = 340/2 = 170 Hz; next 510 Hz.

> **🧠 Mnemonic — pipes**
> **"Open = All, Closed = Odd"**
> Open pipe supports every harmonic; closed supports odd only.
> *Why it sticks:* an open door lets everything in; a closed door lets only odd ones.

### 8.8 Free, forced and resonant vibrations; end correction

**Key facts.** Free (natural frequency), forced (driven), **resonance** (driving frequency = natural; amplitude maximum). Resonance tube experiment: first resonance L₁ + e = λ/4, second L₂ + e = 3λ/4; so λ = 2(L₂ - L₁) and e = (L₂ - 3L₁)/2; **end correction** e ≈ 0.6 r for a closed pipe.

### 8.9 The Doppler effect for a moving source and a moving observer

**Rules.** f' = f (v ± v_o)/(v ∓ v_s): observer moving towards source: + in numerator; source moving towards observer: minus in denominator. For light: f'/f = √((1 + β)/(1 - β)) approximately Δf/f = v/c.

**Worked example.** Source of 500 Hz moves at 20 m/s towards a stationary observer (v = 340): f' = 500 × 340/320 = 531 Hz.

**Common errors.** Reversing the signs; using the speed of source for observer.

---

## Chapter 9 — Optics

### 9.1 Nature of light — the rectilinear-propagation and wave pictures

**Key facts.** Light travels in straight lines in a homogeneous medium (ray optics); wave nature explains interference/diffraction; c = 3 × 10⁸ m/s in vacuum; speed in a medium v = c/n.

### 9.2 Reflection at plane and spherical surfaces

**Rules.** Laws: i = r; incident ray, reflected ray and normal coplanar. Plane mirror: image virtual, same size, laterally inverted. Spherical mirrors: f = R/2; mirror formula 1/v + 1/u = 1/f; magnification m = -v/u. Sign convention: distances measured from the pole, positive along the incident light.

**Worked example.** Concave mirror f = -10 cm, object at u = -30 cm: 1/v = -1/10 + 1/30 = -2/30 so v = -15 cm (real, m = -0.5).

### 9.3 Refraction, refractive index and Snell's law

**Rules.** n = c/v; n₁ sin i = n₂ sin r; apparent depth = real depth/n; lateral shift through a slab t sin(i - r)/cos r.

### 9.4 Total internal reflection and optical fibre

**Rules.** Critical angle sin C = 1/n (light going from denser to rarer, i > C). Examples: diamond sparkle (C = 24.4°), mirage, optical fibres (core-cladding, endoscopy, communication), prism reflectors.

### 9.5 Dispersion and the prism — the prism formula and angle of minimum deviation

**Rules.** Prism: δ = i + e - A; at minimum deviation i = e, r = A/2; n = sin((A + δ_m)/2)/sin(A/2). Thin prism: δ = (n - 1)A. Dispersion: violet deviates most (n larger); VIBGYOR.

**Worked example.** A = 60°, δ_m = 30°: n = sin 45°/sin 30° = 0.707/0.5 = 1.414.

> **🧠 Mnemonic — colour order in the spectrum**
> **"VIBGYOR"**
> Violet, Indigo, Blue, Green, Yellow, Orange, Red (violet bends most)
> *Why it sticks:* standard acronym; violet at the base of the prism.

### 9.6 Refraction at a spherical surface and the lens-maker's formula

**Rules.** n₂/v - n₁/u = (n₂ - n₁)/R. Lens maker: 1/f = (n - 1)(1/R₁ - 1/R₂); thin lens 1/v - 1/u = 1/f; magnification m = v/u; power P = 1/f (dioptre, f in m).

### 9.7 Combination of lenses

**Rules.** In contact: 1/f = 1/f₁ + 1/f₂; P = P₁ + P₂; m = m₁m₂.

**Worked example.** +4 D and -2 D in contact: P = 2 D, f = 0.5 m.

### 9.8 Defects of lenses (spherical and chromatic aberration)

**Key facts.** Spherical aberration: marginal and paraxial rays focus at different points; reduced by stops, plano-convex lens, parabolic mirror. Chromatic aberration: different colours focus at different points (f_violet < f_red); cured by an achromatic doublet (convex crown + concave flint, ω₁/f₁ + ω₂/f₂ = 0).

### 9.9 Optical instruments — the simple and compound microscope and the telescope, and their magnifying power

**Rules**
1. **Simple microscope:** M = 1 + D/f (image at near point D = 25 cm), D/f (at infinity).
2. **Compound microscope:** M = m_o m_e = (v_o/u_o)(1 + D/f_e); at normal adjustment M ≈ (L/f_o)(D/f_e).
3. **Astronomical telescope:** M = -f_o/f_e (normal adjustment; tube length f_o + f_e); at near point M = (f_o/f_e)(1 + f_e/D).
4. Resolving power of a telescope increases with aperture.

**Worked example.** f_o = 100 cm, f_e = 5 cm: M = 20; length 105 cm.

**Common errors.** Using D/f instead of 1 + D/f when the image is at the near point.

---

## Chapter 10 — Electrostatics

### 10.1 Electric charge and its properties

**Key facts.** Two types (positive, negative); quantised q = ne (e = 1.6 × 10⁻¹⁹ C); additive; conserved; invariant with speed; like charges repel; charging by friction, conduction, induction.

### 10.2 Coulomb's law and the permittivity of free space

**Rules.** F = (1/4πε₀) q₁q₂/r² = k q₁q₂/r²; k = 9 × 10⁹ N m² C⁻²; ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻². In a medium F = F₀/ε_r.

**Worked example.** Two 1 μC charges 10 cm apart: F = 9 × 10⁹ × 10⁻¹²/10⁻² = 0.9 N.

### 10.3 The principle of superposition

**Rules.** The force on a charge due to many charges is the vector sum of individual forces.

### 10.4 Electric field and field lines

**Rules.** E = F/q; point charge E = kq/r². Field lines start on positive and end on negative charges, never cross, are closer where the field is stronger, and are perpendicular to a conductor's surface.

### 10.5 The electric dipole and dipole moment

**Rules.** p = q × 2a (direction -q to +q). Axial field E = 2kp/r³; equatorial E = kp/r³ (opposite to p).

### 10.6 Torque on a dipole

**Rules.** τ = p × E = pE sin θ; potential energy U = -pE cos θ; stable at θ = 0, unstable at θ = 180°.

### 10.7 Continuous charge distribution

**Rules.** Linear λ = dq/dl, surface σ = dq/dA, volume ρ = dq/dV; E = ∫k dq/r².

### 10.8 Electric flux and Gauss's law with applications (infinite line, plane sheet, charged shell)

**Rules.** Flux Φ = E·A = EA cos θ; **Gauss's law**: Φ = q_enclosed/ε₀.
1. Infinite line: E = λ/(2πε₀r).
2. Infinite plane sheet: E = σ/2ε₀ (independent of distance); conductor surface E = σ/ε₀.
3. Spherical shell: E = kQ/r² outside; zero inside; surface kQ/R².

**Worked example.** A cube encloses +8.85 nC: flux = 8.85 × 10⁻⁹/8.85 × 10⁻¹² = 1000 N m²/C.

> **🧠 Mnemonic — field of symmetric distributions**
> **"Line 1/r, Sheet constant, Shell 1/r², inside zero"**
> Line ∝ 1/r; sheet independent of r; shell ∝ 1/r² outside and 0 inside
> *Why it sticks:* the powers of r fall 1, 0, 2.

### 10.9 Electric potential and potential energy

**Rules.** V = W/q = kq/r; E = -dV/dr; potential energy of two charges U = kq₁q₂/r; 1 eV = 1.6 × 10⁻¹⁹ J.

### 10.10 Equipotential surfaces

**Key facts.** Work along an equipotential is zero; field lines are perpendicular to them; for a point charge they are concentric spheres; for a uniform field planes.

### 10.11 Electrical energy of two/three point charges

**Rules.** U = k q₁q₂/r₁₂ for two; for three U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₃q₁/r₃₁).

### 10.12 Conductors and insulators, free electrons in a metal

**Key facts.** In a conductor E inside = 0 at electrostatic equilibrium; excess charge sits on the surface; potential is constant; charge concentrates at sharp points (lightning rod, corona discharge); electrostatic shielding.

### 10.13 Dielectrics and polarisation

**Key facts.** Dielectrics are insulators that polarise in a field (polar and non-polar); induced field reduces the net field E = E₀/K (K = dielectric constant).

### 10.14 Capacitors — parallel-plate capacitance, dielectric effect, series and parallel, energy stored

**Rules**
1. C = Q/V (farad); parallel plates C = ε₀A/d; with dielectric C = Kε₀A/d.
2. Series: 1/C = 1/C₁ + 1/C₂; parallel: C = C₁ + C₂.
3. Energy U = ½CV² = Q²/2C = ½QV; energy density ½ε₀E².

**Worked example.** 2 μF and 3 μF in series: C = 6/5 = 1.2 μF; in parallel 5 μF. At 10 V in parallel, U = ½ × 5 × 10⁻⁶ × 100 = 2.5 × 10⁻⁴ J.

**Common errors.** Using the resistor series/parallel rule for capacitors without inversion.

### 10.15 Van de Graaff generator

**Key facts.** A moving belt carries charge from a comb to a large hollow metal sphere; charge moves to the outer surface; potentials up to millions of volts; limited by dielectric strength of air (3 × 10⁶ V/m); used to accelerate charged particles; corona prevented by a pressurised gas.

---

## Chapter 11 — Electric Current Through Conductors

### 11.1 Electric current

**Definition.** Current I = dq/dt (ampere = coulomb per second); conventional direction from positive to negative; a scalar. Current density J = I/A (vector).

### 11.2 Flow of current through a conductor and drift speed

**Rules.** I = n e A v_d; drift speed ~10⁻⁴ m/s though the field propagates near c. Relaxation time τ; v_d = (eE/m)τ; mobility μ = v_d/E.

**Worked example.** Copper wire A = 1 mm², I = 1 A, n = 8.5 × 10²⁸: v_d = 1/(8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 10⁻⁶) = 7.4 × 10⁻⁵ m/s.

### 11.3 Ohm's law

**Rules.** V = IR at constant temperature; R in ohm; G = 1/R siemens. Microscopic: J = σE.

### 11.4 Resistivity, conductivity and their temperature dependence

**Rules.** R = ρL/A; ρ = m/(ne²τ); σ = 1/ρ. Metals: ρ rises with T (R_T = R₀(1 + αΔT)); semiconductors and insulators: ρ falls with T; alloys (manganin, constantan) have small α, used for standard resistors.

### 11.5 Limitations of Ohm's law

**Key facts.** Non-ohmic: diode, thermistor, vacuum tube, electrolytes, transistor; V-I curve non-linear; also fails for variation with sign of V.

### 11.6 Electrical power

**Rules.** P = VI = I²R = V²/R; energy = Pt; 1 kWh = 3.6 × 10⁶ J. Heating H = I²Rt (Joule's law).

**Worked example.** A 100 W, 220 V bulb has R = 220²/100 = 484 Ω and I = 0.45 A.

### 11.7 Resistors in series and parallel

**Rules.** Series R = R₁ + R₂ (same current); parallel 1/R = 1/R₁ + 1/R₂ (same voltage). Two resistors in parallel: R = R₁R₂/(R₁ + R₂).

### 11.8 Specific resistance and colour code

**Rules.** Colour code bands: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9; third band multiplier; fourth band tolerance (gold 5 %, silver 10 %).

> **🧠 Mnemonic — resistor colour code**
> **"B B ROY of Great Britain had a Very Good Wife"** (standard)
> B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9
> *Why it sticks:* a famous sentence; the colours go from 0 to 9.

### 11.9 EMF and internal resistance of a cell

**Rules.** Terminal voltage V = E - Ir; I = E/(R + r); open circuit V = E; short circuit I = E/r. Lost volt = Ir.

### 11.10 Cells in series and parallel; types of cell

**Rules.** Series (n cells): E_eq = nE, r_eq = nr; parallel: E_eq = E, r_eq = r/n. Primary (Leclanché, non-rechargeable), secondary (lead-acid, rechargeable; Ni-Cd).

### 11.11 Combination of resistors

**Key facts.** Complex networks reduced to series/parallel pieces; symmetric networks use equipotential points.

### 11.12 Kirchhoff's laws

**Rules.** **KCL (junction rule):** ΣI in = ΣI out (conservation of charge). **KVL (loop rule):** Σ(emf) = Σ(IR) around a loop (conservation of energy). Sign: going with the current across a resistor -IR; through a cell from - to + is +E.

**Worked example.** E = 12 V, r = 1 Ω, R = 5 Ω: I = 12/6 = 2 A; terminal V = 12 - 2 = 10 V.

### 11.13 The Wheatstone bridge

**Rules.** Balanced when P/Q = R/S (no galvanometer current); metre bridge: X = R (l/(100 - l)); most sensitive when all four arms are of the same order.

### 11.14 The potentiometer

**Rules.** Potential gradient k = V/L along the wire; E₁/E₂ = l₁/l₂; internal resistance r = R(l₁ - l₂)/l₂; ideal voltmeter (draws no current at balance).

### 11.15 Galvanometer, ammeter and voltmeter

**Rules.** Ammeter: shunt S = I_g G/(I - I_g) in parallel; low resistance. Voltmeter: series R = V/I_g - G; high resistance. Current sensitivity = θ/I.

**Worked example.** G = 100 Ω, I_g = 1 mA, to read 1 A: S = 10⁻³ × 100/(1 - 10⁻³) = 0.1 Ω.

**Common errors.** Connecting an ammeter in parallel or a voltmeter in series.

> **🧠 Mnemonic — meter connections**
> **"Ammeter in Series, Voltmeter in Parallel (A-S, V-P)"**
> *Why it sticks:* "A Spy, V Pirate": current flows through the ammeter, voltage is across.

---

## Chapter 12 — Magnetism

### 12.1 Magnetic field and lines of force

**Key facts.** Field lines form closed loops, emerge from N and enter S outside the magnet, never cross; density gives the strength; B in tesla (1 T = 10⁴ gauss). Monopoles do not exist (Gauss's law for magnetism: net flux = 0).

### 12.2 The bar magnet and magnetic dipole moment

**Rules.** m = pole strength × length; axial field B = (μ₀/4π) 2m/r³; equatorial B = (μ₀/4π) m/r³. Torque τ = m × B; U = -mB cos θ. Cutting a magnet gives two magnets.

### 12.3 A current loop as a magnetic dipole

**Rules.** m = NIA (ampere metre²), direction by right-hand rule; Bohr magneton μ_B = 9.27 × 10⁻²⁴ A m²; solenoid is like a bar magnet.

**Worked example.** 100 turns, 0.1 A, area 0.01 m²: m = 100 × 0.1 × 0.01 = 0.1 A m².

### 12.4 Torque on a magnetic dipole

**Rules.** τ = mB sin θ; period of oscillation T = 2π √(I/mB); a magnetometer uses it to compare fields.

### 12.5 Magnetic potential and potential energy

**Rules.** U = -m·B (min at θ = 0, max at 180°); work in rotating θ₁ to θ₂: mB(cos θ₁ - cos θ₂).

### 12.6 The earth's magnetism — declination, dip and horizontal component

**Key facts**
1. **Declination (D):** angle between the geographic and magnetic meridians.
2. **Dip/inclination (I):** angle of the total field with the horizontal; 0° at the magnetic equator, 90° at the poles.
3. **Horizontal component** B_H = B_E cos I; B_V = B_E sin I; tan I = B_V/B_H; B_E ~ 0.3-0.6 gauss.

> **🧠 Mnemonic — elements of the earth's magnetic field**
> **"D-I-H: Declination, Inclination (dip), Horizontal component"**
> *Why it sticks:* three elements: "D-I-H" listed in the syllabus order.

### 12.7 Magnetisation and magnetic intensity

**Rules.** B = μ₀(H + M); M = magnetic moment per unit volume; H = nI for a solenoid; susceptibility χ = M/H; μ_r = 1 + χ; B = μH.

### 12.8 Magnetic properties of materials — dia-, para- and ferromagnetism

**Key facts**
| Type | χ | μ_r | Behaviour | Examples |
|---|---|---|---|---|
| Diamagnetic | small negative | < 1 | Weakly repelled | Bi, Cu, water, Au |
| Paramagnetic | small positive | slightly > 1 | Weakly attracted | Al, Na, O₂ |
| Ferromagnetic | large positive | >> 1 | Strongly attracted, domains | Fe, Co, Ni |

Above the **Curie temperature** a ferromagnet becomes paramagnetic (iron 1043 K).

### 12.9 Curie's law

**Rules.** For paramagnetics χ = C/T. Ferromagnetic above Tc: χ = C/(T - Tc) (Curie-Weiss).

### 12.10 Hysteresis (introduction)

**Key facts.** B-H loop: retentivity (B at H = 0), coercivity (H to reduce B to zero); area of the loop = energy lost per cycle. Soft iron: narrow loop (transformer cores, electromagnets); steel: broad loop (permanent magnets).

> **🧠 Mnemonic — three types of magnetic material**
> **"Dia Dislikes, Para Prefers, Ferro Fancies"**
> Diamagnetic repelled; paramagnetic weakly attracted; ferromagnetic strongly attracted
> *Why it sticks:* the strength of attraction increases with each word.

---

## Chapter 13 — Electromagnetic Waves and Communication System

### 13.1 The displacement current and Maxwell's equations (conceptual)

**Key facts.** Displacement current I_d = ε₀ dΦ_E/dt, present where the electric field changes (between capacitor plates), makes Ampère's law consistent. Maxwell's four equations: Gauss's law (electric), Gauss's law (magnetic), Faraday's law, Ampère-Maxwell law.

### 13.2 Electromagnetic waves and their properties

**Key facts.** Transverse; E and B perpendicular to each other and to propagation; in phase; c = 1/√(μ₀ε₀) = 3 × 10⁸ m/s; E/B = c; carry energy and momentum; need no medium; produced by accelerating charges; Hertz demonstrated them (1887).

### 13.3 The EM spectrum from radio waves to gamma rays and the uses of each band

**Key facts (long wavelength to short)**
| Band | Wavelength | Use |
|---|---|---|
| Radio | > 0.1 m | Broadcasting, communication |
| Microwave | 1 mm - 0.1 m | Radar, ovens, satellite links |
| Infrared | 700 nm - 1 mm | Heat, remote control, night vision |
| Visible | 400-700 nm | Vision |
| Ultraviolet | 1-400 nm | Sterilisation, LASIK, vitamin D |
| X-rays | 0.01-10 nm | Medical imaging, crystallography |
| Gamma | < 0.01 nm | Cancer therapy, sterilisation |

> **🧠 Mnemonic — EM spectrum**
> **"Rabbits Mate In Very Unusual eXpensive Gardens"**
> R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma
> *Why it sticks:* the sentence orders the spectrum by increasing frequency.

### 13.4 Propagation of EM waves — ground, sky and space wave

**Key facts.** **Ground (surface) wave:** up to ~2 MHz (AM broadcast), follows the earth's curvature. **Sky wave:** 3-30 MHz, reflected by the ionosphere (shortwave). **Space wave:** > 30 MHz, line of sight (TV, FM, satellite); range d = √(2Rh) for a transmitter of height h; with receiver d = √(2Rh_T) + √(2Rh_R).

**Worked example.** TV tower height 100 m: d = √(2 × 6.4 × 10⁶ × 100) = 35.8 km.

### 13.5 Elements of a communication system

**Key facts.** Information source -> transmitter -> channel -> receiver -> destination (user). Signals: analog and digital; noise; attenuation; amplification; repeaters.

### 13.6 Modulation — amplitude, frequency and phase; bandwidth

**Key facts.** Modulation superposes the message on a high-frequency carrier. AM: amplitude varies, modulation index m = A_m/A_c ≤ 1; bandwidth 2 f_m. FM: frequency varies (better noise immunity); PM: phase varies. Need for modulation: practical antenna length (λ/4), avoid interference, multiplexing.

**Common errors.** Taking AM modulation index above 1 (over-modulation distorts).

### 13.7 Antennas

**Key facts.** Antenna length ~ λ/4; transmits/receives EM waves; dish antennas for microwaves.

### 13.8 Modem, fax, satellite communication, mobile telephony

**Key facts.** **Modem** (modulator-demodulator) converts digital to analog and back for telephone lines; **fax** transmits scanned images; **satellite** (geostationary, uplink/downlink via transponder); **mobile telephony** uses a cellular network of base stations, frequency re-use, GSM/CDMA.

> **🧠 Mnemonic — communication chain**
> **"Some Tired Camels Roam Daily"**
> S — Source; T — Transmitter; C — Channel; R — Receiver; D — Destination
> *Why it sticks:* initials in order of the signal path.

---

## Chapter 14 — Semiconductors

### 14.1 Conductors, insulators and semiconductors on the band picture

**Key facts.** Valence band and conduction band; energy gap E_g: conductors overlap (0), semiconductors small (Si 1.1 eV, Ge 0.67 eV), insulators large (> 3 eV, diamond 5.4 eV). Resistivity: conductors 10⁻² - 10⁻⁸ Ω m, semiconductors 10⁻⁵ - 10⁶, insulators > 10¹¹.

### 14.2 Intrinsic and extrinsic semiconductors

**Key facts.** Intrinsic: pure; n_e = n_h = n_i; conduction by electrons and holes; conductivity increases with temperature (negative temperature coefficient of resistance). Extrinsic: doped.

### 14.3 n-type and p-type doping

**Key facts.** **n-type:** pentavalent donors (P, As, Sb); extra electron; majority carrier electron. **p-type:** trivalent acceptors (B, Al, In, Ga); hole; majority carrier hole. Law of mass action n_e n_h = n_i². Overall neutral.

> **🧠 Mnemonic — doping**
> **"Pentavalent = n (Negative carriers); Trivalent = p (Positive holes)"**
> Five valence electrons give extra electron (n-type); three give a hole (p-type)
> *Why it sticks:* the donor (five-valent) atom gives a spare negative electron, so n goes with 5; the trivalent atom leaves a positive hole, so p goes with 3.

### 14.4 The p–n junction, depletion layer and potential barrier

**Key facts.** Diffusion of holes and electrons across the junction leaves immobile ions, forming the **depletion region** (~10⁻⁶ m) and a barrier potential (0.7 V Si, 0.3 V Ge) opposing further diffusion; drift current balances diffusion.

### 14.5 Forward and reverse bias and the I–V characteristics

**Key facts.** Forward bias (p to +): barrier reduces, current rises sharply beyond the knee voltage (0.7 V Si); reverse bias: barrier widens, small leakage (μA) from minority carriers; breakdown at high reverse voltage. Dynamic resistance r = ΔV/ΔI.

### 14.6 The junction diode as a rectifier — half-wave and full-wave

**Key facts.** **Half-wave:** one diode, output for one half cycle, ripple frequency = input frequency f, efficiency 40.6 %. **Full-wave:** two diodes (centre-tapped) or four (bridge); ripple frequency 2f; efficiency 81.2 %. A capacitor/filter smooths the output.

**Worked example.** Input 50 Hz: half-wave ripple 50 Hz; full-wave 100 Hz.

### 14.7 Special-purpose diodes — Zener, photodiode, LED, solar cell

**Key facts**
1. **Zener:** heavily doped, operated in reverse breakdown, voltage regulator.
2. **Photodiode:** reverse biased, light increases current; detector.
3. **LED:** forward biased, recombination emits light; E_g sets colour; low power, long life.
4. **Solar cell:** no bias, converts light to voltage (photovoltaic); Si, GaAs.

### 14.8 Thermistor

**Key facts.** Temperature-sensitive resistor; NTC (resistance falls rapidly with rising T) widely used for temperature sensing and compensation.

### 14.9 Applications of semiconductors

**Key facts.** Rectifiers, amplifiers, switches, logic gates and ICs, LEDs, solar panels, sensors, memory and microprocessors.

> **🧠 Mnemonic — diode uses by type**
> **"Zener Zaps voltage, Photo Perceives light, LED Lights, Solar Supplies power"**
> Zener regulates; photodiode detects; LED emits; solar cell generates
> *Why it sticks:* each device is a verb starting with its own initial.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | seven SI base quantities | "My Lazy Teacher Comes Kindly, Making Cookies" | M — Mass; L — Length; T — Time; C — Current; K — Kelvin (temperature); M — Mole; C — Candela |
| 2 | error combination | "Add the errors; Multiply by the power" | Sum/difference: add absolute errors; product/quotient: add relative errors; power: multiply relative error by the power. |
| 3 | significant figure rules | "Non-zero Counts; Leading Loses; Trailing after Dot Counts" | N — non-zero digits count; L — leading zeros do not; T — trailing zeros after a decimal point count |
| 4 | seven defining constants | "Cesium Clocks Help Every Kid Notice Light" | Cs frequency; c; h; e; k; N_A; K_cd (luminous efficacy) |
| 5 | dot vs cross | "Dot = Cos = Scalar; Cross = Sin = Vector" | Dot product uses cosine and gives a scalar; cross uses sine and gives a vector perpendicular to both. |
| 6 | which equation to use | "Missing one variable"** — v = u + at (no s); s = ut + ½at² (no v); v² = u² + 2as (no t) |  |
| 7 | projectile formulae | "T-H-R: Two sin, sin-squared by two, sin-two" | T = 2u sinθ / g; H = u² sin²θ / 2g; R = u² sin2θ / g |
| 8 | collision conservation | "Momentum Always, Energy Elastic-only" | P conserved always; KE conserved only when e = 1 |
| 9 | Newton's laws in one line | "I F A" | I — Inertia (first); F — Force = rate of change of momentum (second); A — Action-reaction (third) |
| 10 | Kepler's laws | "Orbits, Areas, Periods" — OAP | 1st: ellipse; 2nd: equal areas; 3rd: T² ∝ r³ |
| 11 | orbital vs escape speed | "Escape = root-2 times orbital" | v_orbit = √(gR) = 7.9 km/s; v_escape = √2 × 7.9 = 11.2 km/s |
| 12 | three elastic moduli | "YBR: Young-Bulk-Rigidity — Length, Volume, Shape" | Young's modulus - change in length; bulk modulus - change in volume; rigidity - change in shape |
| 13 | three modes of heat transfer | "CCR — Conduction through solids, Convection in fluids, Radiation in vacuum" |  |
| 14 | pipes | "Open = All, Closed = Odd" | Open pipe supports every harmonic; closed supports odd only. |
| 15 | colour order in the spectrum | "VIBGYOR" | Violet, Indigo, Blue, Green, Yellow, Orange, Red (violet bends most) |
| 16 | field of symmetric distributions | "Line 1/r, Sheet constant, Shell 1/r², inside zero" | Line ∝ 1/r; sheet independent of r; shell ∝ 1/r² outside and 0 inside |
| 17 | resistor colour code | "B B ROY of Great Britain had a Very Good Wife"** (standard) | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 18 | meter connections | "Ammeter in Series, Voltmeter in Parallel (A-S, V-P)" |  |
| 19 | elements of the earth's magnetic field | "D-I-H: Declination, Inclination (dip), Horizontal component" |  |
| 20 | three types of magnetic material | "Dia Dislikes, Para Prefers, Ferro Fancies" | Diamagnetic repelled; paramagnetic weakly attracted; ferromagnetic strongly attracted |
| 21 | EM spectrum | "Rabbits Mate In Very Unusual eXpensive Gardens" | R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma |
| 22 | communication chain | "Some Tired Camels Roam Daily" | S — Source; T — Transmitter; C — Channel; R — Receiver; D — Destination |
| 23 | doping | "Pentavalent = n (Negative carriers); Trivalent = p (Positive holes)" | Five valence electrons give extra electron (n-type); three give a hole (p-type) |
| 24 | diode uses by type | "Zener Zaps voltage, Photo Perceives light, LED Lights, Solar Supplies power" | Zener regulates; photodiode detects; LED emits; solar cell generates |

---

## Sources
- Physics, Standard Eleven, Balbharati (Maharashtra State Bureau of Textbook Production and Curriculum Research, Pune), 2019 edition.
- Physics, Class XI and XII, NCERT (for cross-checking standard values and formulae).
- Parent syllabus files: `../MH_Class-11_Science-PCB.md` §3.2 and `../MH_Class-11_Science-PCM.md` §3.1.

> ⚠️ Unverified — the PCB file lists chapter titles only; sub-topic headings follow the PCM file's chapter table. Balbharati's own sub-section titles and numbering were not available in this run, and some derivations are given in the standard NCERT form.
