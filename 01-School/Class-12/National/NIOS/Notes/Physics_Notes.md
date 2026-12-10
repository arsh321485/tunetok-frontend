---
notes_for: school|NIOS|Class-12|Science-PCM
board: NIOS
level: Class 12 (Senior Secondary)
subject: Physics (312)
textbook: NIOS self-learning material, Physics (312) Senior Secondary Course, Books 1-4
session: 2026-27
mnemonic_count: 37
last_written: 2026-10-15
---

# NIOS Class 12 Science (PCM / PCB) — Physics (312): Complete Study Notes

*Based on the syllabus in `../NIOS_Class-12_Science-PCM.md` (section 3.1) · Textbook: NIOS Physics (312) Senior Secondary Course self-learning material*

## How to use these notes

Eight core modules (70 marks) and the four optional modules (choose one, 10 marks) are each a `##` section. Inside a module, the syllabus units appear as bold lines and every semicolon-separated sub-topic has its own `###` heading in syllabus order, numbered module.unit.topic. Numerical topics carry worked arithmetic. Mnemonics are in blockquotes marked with the brain symbol and collected in the Master List at the end. Practical work is not covered.

Constants used: g = 9.8 m s⁻² (10 for quick estimates, say so in the answer); G = 6.67×10⁻¹¹ N m² kg⁻²; c = 3×10⁸ m s⁻¹; e = 1.6×10⁻¹⁹ C; k = 1/(4πε₀) = 9×10⁹ N m² C⁻²; h = 6.63×10⁻³⁴ J s; R = 8.31 J mol⁻¹ K⁻¹; 1 u = 931 MeV/c².

> ⚠️ Unverified — NIOS book-wise numbering and exact textbook wording could not be checked against the current NIOS PDFs; content follows standard senior-secondary physics and the syllabus sub-topic list.

---

## Module 1 — Motion, Force and Energy

**Unit 1.1 — Dimensional Analysis and Vectors**

### 1.1.1 Units

**Definition.** A **unit** is an agreed standard used to measure a physical quantity. The **SI** system has seven base units.

**Key facts**
1. Base quantities and units: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), temperature (kelvin, K), amount of substance (mole, mol), luminous intensity (candela, cd).
2. Supplementary: plane angle (radian), solid angle (steradian).
3. Derived units are combinations: newton = kg m s⁻², joule = N m, watt = J s⁻¹, pascal = N m⁻².
4. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².

**Worked example.** Convert 72 km h⁻¹ to m s⁻¹: 72 × 1000 / 3600 = 20 m s⁻¹.

**Common errors**
- Writing kilogram's prefix as a separate unit; the kg is the base unit, not the gram.
- Mixing CGS and SI in one formula.

> **🧠 Mnemonic — Seven SI base quantities**
> **"Lazy Mice Take Cheese And Keep Lighting"**
> L — Length (metre)
> M — Mass (kilogram)
> T — Time (second)
> C — electric Current (ampere)
> A — Amount of substance (mole)
> K — Kelvin (temperature)
> L — Luminous intensity (candela)
> *Why it sticks:* one beat of the sentence per base quantity (order differs from the official table; it is only a recall aid).

### 1.1.2 Dimensions

**Definition.** The **dimensions** of a physical quantity are the powers to which the base quantities (M, L, T, ...) must be raised to represent it.

**Key facts**
1. Square brackets denote dimensions: [velocity] = [L T⁻¹].
2. Dimensionless quantities: angle, strain, refractive index, relative density.
3. Only quantities of the same dimensions can be added, subtracted or equated.

**Common errors**
- Treating numerical constants (½, 2π) as having dimensions; they are dimensionless.

### 1.1.3 Dimensional formulae and their applications

**Definition.** A **dimensional formula** expresses a quantity as M^a L^b T^c.

**Key facts**
1. Force [M L T⁻²]; work/energy [M L² T⁻²]; power [M L² T⁻³]; pressure [M L⁻¹ T⁻²]; momentum [M L T⁻¹]; G [M⁻¹ L³ T⁻²]; h [M L² T⁻¹].
2. Applications: (a) check correctness of an equation (principle of homogeneity); (b) convert units; (c) derive relations (in the form of proportionality).
3. Limits: cannot give numerical constants; cannot handle trigonometric/exponential functions; fails if a quantity depends on more than the available number of base dimensions.

**Worked example.** Derive time period T of a simple pendulum depending on length l, mass m, g. T = k mᵃ lᵇ gᶜ. Dimensions: [T] = Mᵃ Lᵇ (L T⁻²)ᶜ → a = 0, b + c = 0, −2c = 1 → c = −½, b = ½. So T = k √(l/g).

**Common errors**
- Declaring an equation "correct" only because it is dimensionally consistent; it may still be wrong by a numerical factor.

### 1.1.4 Graphical representation of vectors

**Definition.** A **vector** has magnitude and direction; a **scalar** has magnitude only. A vector is drawn as a directed line segment whose length is proportional to magnitude.

**Key facts**
1. Vectors: displacement, velocity, force, momentum, torque. Scalars: distance, speed, mass, energy, work.
2. Equal vectors: same magnitude and direction. Negative of a vector: same magnitude, opposite direction.
3. Unit vector â = A/|A|; î, ĵ, k̂ along x, y, z.
4. Current and area-with-direction are special cases: current is a scalar though it has direction.

**Common errors**
- Calling current a vector (it does not obey the vector addition rule).

### 1.1.5 Resolution into rectangular components

**Definition.** **Resolution** splits a vector into two mutually perpendicular components.

**Rules.** For A at angle θ to the x-axis: Aₓ = A cos θ, A_y = A sin θ; A = √(Aₓ² + A_y²); tan θ = A_y/Aₓ.

**Worked example.** A force of 10 N at 30° to the horizontal: Fₓ = 10 cos 30° = 8.66 N; F_y = 10 sin 30° = 5 N.

**Common errors**
- Using sin for the component along the reference line; the component adjacent to the angle uses cos.

> **🧠 Mnemonic — Trigonometric ratios**
> **"SOH-CAH-TOA"**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* standard school mnemonic; the component next to the angle is the "A" one.

### 1.1.6 Addition and subtraction of vectors

**Definition.** Vectors add by the **triangle law** (head to tail) or **parallelogram law**.

**Rules.** Resultant magnitude R = √(A² + B² + 2AB cos θ); direction tan α = B sin θ / (A + B cos θ), α from A. Subtraction: A − B = A + (−B). Range: |A − B| ≤ R ≤ A + B.

**Worked example.** A = 3, B = 4, perpendicular (θ = 90°): R = √(9 + 16) = 5; tan α = 4/3 → α = 53°.

**Common errors**
- Adding magnitudes directly; only collinear same-direction vectors do this.

---

**Unit 1.2 — Motion in a Straight Line**

### 1.2.1 Distance and displacement

**Definition.** **Distance** is the total length of the path (scalar). **Displacement** is the shortest straight-line change in position from initial to final point (vector).

**Key facts**
1. Distance ≥ |displacement|; equal only for straight-line motion without reversal.
2. Displacement can be zero or negative; distance is never negative.

**Worked example.** A runner circles a 400 m track once: distance = 400 m, displacement = 0.

### 1.2.2 Speed and velocity, average and relative velocity

**Definition.** **Speed** = distance/time (scalar). **Velocity** = displacement/time (vector). **Average velocity** = total displacement / total time. **Relative velocity** of A with respect to B: v_AB = v_A − v_B.

**Rules.** Average speed = total distance / total time. For equal distances at speeds v₁, v₂: v_avg = 2v₁v₂/(v₁ + v₂).

**Worked example.** A car goes 60 km at 30 km h⁻¹ and returns at 60 km h⁻¹: v_avg = 2×30×60/90 = 40 km h⁻¹. Two trains on parallel tracks at 60 and 40 km h⁻¹ in opposite directions: relative speed = 100 km h⁻¹.

**Common errors**
- Taking the arithmetic mean of two speeds for equal distances.

### 1.2.3 Instantaneous velocity

**Definition.** **Instantaneous velocity** is the velocity at a given instant: v = lim(Δt→0) Δx/Δt = dx/dt. It is the slope of the tangent on a position-time graph.

**Common errors**
- Using the chord slope (average) when the tangent is required.

### 1.2.4 Uniform and non-uniform motion

**Definition.** Motion is **uniform** when equal displacements occur in equal time intervals (constant velocity, zero acceleration); otherwise **non-uniform**. **Acceleration** a = dv/dt; uniform acceleration means constant a.

**Key facts**
1. Deceleration is negative acceleration relative to velocity.
2. Acceleration may be non-zero even when speed is momentarily zero (top of a throw).

### 1.2.5 Graphical representation

**Key facts**
1. x–t graph: slope = velocity; a straight line means uniform velocity; curved means acceleration.
2. v–t graph: slope = acceleration; area under the curve = displacement.
3. a–t graph: area = change in velocity.
4. Parallel to time axis on x–t: at rest; on v–t: uniform velocity.

**Worked example.** v–t graph rises 0→10 m s⁻¹ in 5 s then stays 10 for 5 s: a = 2 m s⁻²; displacement = ½×5×10 + 10×5 = 75 m.

**Common errors**
- Reading a v–t graph as the path of the body.

### 1.2.6 Equations of motion with numericals

**Rules** (constant acceleration a): v = u + at; s = ut + ½at²; v² = u² + 2as; s_n(th second) = u + a(2n − 1)/2.

**Worked example.** A car accelerates from 10 m s⁻¹ at 2 m s⁻² for 5 s: v = 20 m s⁻¹; s = 10×5 + ½×2×25 = 75 m. Free fall from rest through 20 m (g = 10): t = √(2h/g) = 2 s, v = 20 m s⁻¹.

**Common errors**
- Applying the equations when acceleration is not constant.
- Sign mistakes: choose upward positive and use a = −g consistently.

> **🧠 Mnemonic — Three equations of motion**
> **"VUAT, SUTAT, VUAS"**
> V U A T — v = u + at
> S U T A T — s = ut + ½at²
> V U A S — v² = u² + 2as
> *Why it sticks:* the letters spoken aloud give the three formulas in order of what is missing (s, v, t respectively).

---

**Unit 1.3 — Newton's Laws of Motion**

### 1.3.1 Force and inertia

**Definition.** **Force** is a push or pull that changes, or tends to change, the state of rest or motion of a body. **Inertia** is the property of a body to resist change in its state of rest or uniform motion; mass is its measure.

**Key facts**
1. SI unit newton: 1 N = 1 kg m s⁻². CGS: dyne (1 N = 10⁵ dyne).
2. Types of inertia: of rest, of motion, of direction.
3. Examples: passenger jerks forward when bus brakes; dust shaken from a carpet.

### 1.3.2 The three laws

**Definition.** **First law:** a body stays at rest or in uniform motion in a straight line unless acted on by an external force. **Second law:** the rate of change of momentum is proportional to the applied force and takes place in the direction of the force; F = ma for constant mass. **Third law:** to every action there is an equal and opposite reaction.

**Key facts**
1. First law defines inertia and gives the meaning of force.
2. Second law gives the measure of force; first law is a special case (F = 0 gives a = 0).
3. Action and reaction act on different bodies, so they never cancel.

**Worked example.** A 5 kg block pushed by 20 N with no friction: a = 20/5 = 4 m s⁻².

**Common errors**
- Thinking action and reaction cancel because they are equal and opposite.

> **🧠 Mnemonic — Newton's three laws**
> **"I F R"**
> I — Inertia (first law)
> F — F = ma (second law)
> R — Reaction equal and opposite (third law)
> *Why it sticks:* three letters in the order of the laws.

### 1.3.3 Momentum

**Definition.** **Linear momentum** p = mv, a vector in the direction of velocity; unit kg m s⁻¹.

**Rules.** F = dp/dt. **Impulse** = F Δt = change in momentum (unit N s).

**Worked example.** A 0.15 kg ball arrives at 20 m s⁻¹ and rebounds at 20 m s⁻¹: Δp = 0.15×20 − (−0.15×20) = 6 kg m s⁻¹; if contact is 0.01 s, F = 600 N.

### 1.3.4 Free-body diagrams

**Definition.** A **free-body diagram** isolates one body and shows all external forces acting on it as arrows.

**Key facts**
1. Steps: isolate the body; draw weight (mg, down), normal reaction (N, perpendicular to surface), tension (along string), friction (along surface).
2. Choose axes along the acceleration; resolve forces; write ΣF = ma along each axis.
3. Inclined plane: component mg sin θ along the slope; mg cos θ perpendicular; N = mg cos θ.

**Worked example.** Block of mass m on a smooth incline of angle 30°: a = g sin 30° = g/2 = 4.9 m s⁻².

**Common errors**
- Drawing forces the body exerts on others, or adding an imaginary "force of motion".

### 1.3.5 Conservation of linear momentum

**Definition.** If no net external force acts on a system, its total linear momentum remains constant.

**Rules.** m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂. Recoil of gun: v_gun = −(m_bullet v_bullet)/M_gun.

**Worked example.** A 2 kg gun fires a 20 g bullet at 100 m s⁻¹: gun recoil speed = 0.02×100/2 = 1 m s⁻¹, opposite to bullet.

**Common errors**
- Forgetting the vector sign of velocities.

### 1.3.6 Friction and lubrication

**Definition.** **Friction** is the force opposing relative motion (or its tendency) between surfaces in contact.

**Key facts**
1. Static friction f_s ≤ μ_s N (self-adjusting); limiting friction = μ_s N; kinetic f_k = μ_k N; μ_k < μ_s.
2. Rolling friction is much less than sliding friction.
3. Angle of friction λ: tan λ = μ. Angle of repose θ: tan θ = μ.
4. Friction is independent of apparent contact area (for ordinary surfaces).
5. **Lubrication** (oil, grease, graphite, ball bearings) replaces solid friction with fluid friction and reduces wear.

**Worked example.** Block of 10 kg on a floor with μ_s = 0.4: limiting friction = 0.4×10×10 = 40 N.

**Common errors**
- Saying friction always opposes motion; on a walker it acts forward and enables walking.

---

**Unit 1.4 — Motion in a Plane**

### 1.4.1 Projectile motion — equation, time of flight, range, maximum height

**Definition.** A **projectile** moves under gravity alone after being launched at speed u at angle θ to the horizontal.

**Rules.**
- Horizontal: uₓ = u cos θ constant; vertical: u_y = u sin θ with a = −g.
- Equation of path: y = x tan θ − g x² / (2u² cos² θ) (a parabola).
- Time of flight T = 2u sin θ / g.
- Maximum height H = u² sin² θ / (2g).
- Range R = u² sin 2θ / g; maximum at 45°; same range for θ and 90° − θ; R_max = u²/g.
- Relation: tan θ = 4H/R.

**Worked example.** u = 20 m s⁻¹, θ = 30°, g = 10: T = 2×20×0.5/10 = 2 s; H = 400×0.25/20 = 5 m; R = 400×sin 60°/10 = 34.6 m.

**Common errors**
- Using the full speed u in the vertical formulas; use u sin θ.
- Believing horizontal velocity decreases; it is constant when air resistance is ignored.

> **🧠 Mnemonic — Projectile formulas**
> **"T-H-R: Two sin, Half, Rsin2"**
> T — 2u sin θ / g
> H — u² sin²θ / 2g
> R — u² sin 2θ / g
> *Why it sticks:* T has "2", H has "2g" under it, R has "2θ" inside the sine.

### 1.4.2 Uniform circular motion

**Definition.** **Uniform circular motion** is motion in a circle at constant speed; velocity changes in direction, so the body is accelerated.

**Key facts**
1. v = rω = 2πr/T; ω = 2π/T = 2πf.
2. Velocity is tangential; acceleration is directed to the centre.
3. Speed is constant but velocity and acceleration are not.

**Worked example.** A stone whirled on a 0.5 m string makes 2 revolutions per second: ω = 4π = 12.6 rad s⁻¹; v = 6.28 m s⁻¹.

### 1.4.3 Radial and tangential acceleration

**Definition.** In general circular motion, **radial (centripetal)** acceleration a_r = v²/r changes direction of velocity; **tangential** acceleration a_t = dv/dt = rα changes its magnitude.

**Rules.** Total a = √(a_r² + a_t²). In uniform circular motion a_t = 0.

### 1.4.4 Centripetal acceleration

**Definition.** **Centripetal acceleration** is the acceleration directed towards the centre: a_c = v²/r = ω²r. The **centripetal force** F = mv²/r = mω²r.

**Key facts**
1. Provided by tension (string), gravity (planets), friction (car on bend), normal reaction components (banked road).
2. Banked road: tan θ = v²/(rg); safe speed on flat road v ≤ √(μ r g).

**Worked example.** A 1000 kg car on a bend of radius 50 m with μ = 0.5: v_max = √(0.5×10×50) = 15.8 m s⁻¹.

**Common errors**
- Treating centripetal force as an extra force on the free-body diagram; it is the net inward force.

### 1.4.5 Rotating frames and centrifugal force

**Definition.** In a frame rotating with the body, an observer needs a fictitious (pseudo) force, the **centrifugal force** mω²r, directed outward, to apply Newton's laws.

**Key facts**
1. It has no reaction and exists only in the rotating (non-inertial) frame.
2. Applications: cream separator, centrifuge, washing machine drier.
3. Passenger thrown outwards on a turn is really inertia of direction.

**Common errors**
- Calling centrifugal force the reaction to centripetal force.

### 1.4.6 Velocity–angular velocity relation

**Rules.** v = ω × r (vector); in magnitude v = ωr. Angular acceleration α = dω/dt; tangential a_t = αr. Rotational kinematics: ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ.

**Worked example.** A wheel starts from rest with α = 2 rad s⁻²: after 5 s ω = 10 rad s⁻¹; for r = 0.3 m the rim speed is 3 m s⁻¹.

---

**Unit 1.5 — Gravitational Motion**

### 1.5.1 Newton's law of gravitation

**Definition.** Every particle attracts every other with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them.

**Rules.** F = G m₁m₂ / r², G = 6.67×10⁻¹¹ N m² kg⁻²; dimensions [M⁻¹L³T⁻²]. The force is attractive, central, and an action-reaction pair.

**Worked example.** Two 1 kg masses 1 m apart: F = 6.67×10⁻¹¹ N.

**Common errors**
- Confusing G (universal constant) with g (local acceleration).

### 1.5.2 Inertial vs gravitational mass

**Definition.** **Inertial mass** m_i = F/a measures resistance to acceleration. **Gravitational mass** m_g is defined by the gravitational force it feels or exerts.

**Key facts**
1. Experimentally m_i = m_g to high precision (Eötvös); this is why all bodies fall with the same acceleration in vacuum.
2. Inertial mass is a property independent of location; weight (m g) varies with place.

### 1.5.3 g and its variation

**Rules.**
- g = GM/R² = 9.8 m s⁻² at Earth's surface; relation g = (4/3)πGρR.
- Height h above surface: g_h = g R²/(R + h)² ≈ g(1 − 2h/R) for h ≪ R.
- Depth d: g_d = g(1 − d/R); zero at the centre.
- Latitude λ: g' = g − Rω² cos²λ; least at the equator, greatest at the poles.

**Worked example.** At height h = R above the surface: g_h = g R²/(2R)² = g/4 = 2.45 m s⁻².

**Common errors**
- Writing the depth formula with (1 − 2d/R).

### 1.5.4 Kepler's laws

**Definition.** **I (orbits):** planets move in ellipses with the Sun at one focus. **II (areas):** the line joining planet and Sun sweeps equal areas in equal times (areal velocity constant; follows from conservation of angular momentum). **III (periods):** T² ∝ a³ (a = semi-major axis).

**Worked example.** If a planet's orbital radius is 4 times Earth's, T² ∝ 64, so T = 8 years.

> **🧠 Mnemonic — Kepler's laws**
> **"O-A-P: Orbit, Area, Period"**
> O — Orbit is an ellipse (law 1)
> A — equal Areas in equal times (law 2)
> P — Period squared ∝ distance cubed (law 3)
> *Why it sticks:* the initials O, A, P follow the order of the laws.

### 1.5.5 Orbital and escape velocity

**Rules.**
- Orbital velocity near the surface: v_o = √(gR) = √(GM/R) ≈ 7.9 km s⁻¹; at height h, v = √(GM/(R + h)).
- Escape velocity v_e = √(2gR) = √(2GM/R) ≈ 11.2 km s⁻¹; v_e = √2 v_o.
- Satellite energies: KE = GMm/2r, PE = −GMm/r, total E = −GMm/2r.
- Period T = 2π √(r³/GM).

**Worked example.** For Earth R = 6.4×10⁶ m, g = 9.8: v_o = √(9.8 × 6.4×10⁶) = 7.9×10³ m s⁻¹.

**Common errors**
- Thinking escape velocity depends on the mass or direction of projection of the escaping body; it does not.

### 1.5.6 Geostationary satellites

**Definition.** A **geostationary satellite** orbits above the equator in the Earth's rotation direction with period 24 h, so it appears fixed above a point.

**Key facts**
1. Height ≈ 36,000 km above the surface (orbit radius ≈ 42,400 km).
2. Used for communication, TV broadcast, weather. Polar satellites orbit at about 800 km for remote sensing.

### 1.5.7 Weightlessness

**Definition.** **Weightlessness** is the state in which the apparent weight is zero.

**Key facts**
1. In a freely falling lift or an orbiting satellite, both body and frame have acceleration g, so the normal reaction is zero.
2. Gravity still acts; true weight is not zero.
3. In a lift accelerating up apparent weight = m(g + a); down m(g − a).

---

**Unit 1.6 — Work, Energy and Power**

### 1.6.1 Work by constant and varying force

**Definition.** **Work** W = F·d = F d cos θ (scalar); unit joule. For a varying force W = ∫F dx = area under the F–x graph.

**Key facts**
1. Work is zero if displacement is zero or force is perpendicular to displacement (circular motion).
2. Work by a spring: W = ½kx².

**Worked example.** 10 N at 60° over 5 m: W = 10×5×cos 60° = 25 J.

### 1.6.2 Work–energy theorem

**Definition.** The net work done on a body equals its change in kinetic energy: W = ½mv² − ½mu².

**Worked example.** A 2 kg body at 3 m s⁻¹ is brought to 5 m s⁻¹: W = ½×2×(25 − 9) = 16 J.

### 1.6.3 Conservative and non-conservative forces

**Definition.** A force is **conservative** if the work done is independent of path (zero over a closed loop), e.g. gravity, spring, electrostatic. **Non-conservative** forces such as friction depend on path.

**Key facts**
1. F = −dU/dx for a conservative force.
2. Mechanical energy is conserved only with conservative forces.

### 1.6.4 Kinetic and potential energy

**Definition.** **Kinetic energy** K = ½mv² = p²/2m. **Potential energy** is stored energy due to position or configuration.

**Rules.** Gravitational U = mgh; elastic U = ½kx².

**Worked example.** A 2 kg mass at 5 m height: U = 2×10×5 = 100 J; on falling to ground K = 100 J.

### 1.6.5 Conservation of energy

**Definition.** Energy can be neither created nor destroyed, only transformed. For conservative forces K + U = constant.

**Worked example.** Body dropped from 20 m, g = 10: speed at ground v = √(2gh) = 20 m s⁻¹; at 10 m height K = U, each half the total.

**Common errors**
- Ignoring energy lost to friction/heat when it is present.

### 1.6.6 Elastic and inelastic collisions

**Definition.** In an **elastic** collision both momentum and kinetic energy are conserved; in an **inelastic** collision only momentum is. In a **perfectly inelastic** collision bodies stick together (maximum KE loss).

**Rules.** Elastic head-on: v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂). Equal masses exchange velocities. Coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂): e = 1 elastic, 0 < e < 1 inelastic, e = 0 perfectly inelastic.

**Worked example.** A 2 kg block at 6 m s⁻¹ hits a stationary 4 kg block and sticks: v = 12/6 = 2 m s⁻¹; KE lost = 36 − 12 = 24 J.

**Common errors**
- Saying momentum is not conserved in an inelastic collision.

### 1.6.7 Power and units

**Definition.** **Power** is the rate of doing work: P = W/t = F·v. SI unit watt; 1 hp = 746 W; 1 kWh = 3.6×10⁶ J.

**Worked example.** A pump lifts 100 kg of water through 10 m in 10 s: P = 100×10×10/10 = 1000 W.

---

**Unit 1.7 — Rotational Motion**

### 1.7.1 Rigid-body motion

**Definition.** A **rigid body** has fixed distances between all its particles. Its motion is pure translation, pure rotation about an axis, or a combination.

**Key facts**
1. In pure translation all particles have the same velocity.
2. A rigid body has 6 degrees of freedom (3 translational, 3 rotational).

### 1.7.2 Centre of mass

**Definition.** The **centre of mass** is the point where the whole mass can be taken as concentrated for translational motion.

**Rules.** x_cm = Σmᵢxᵢ / Σmᵢ. For two masses: x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂). External force acts as F = M a_cm.

**Worked example.** 1 kg at x = 0 and 3 kg at x = 4 m: x_cm = 12/4 = 3 m.

### 1.7.3 Couple and torque

**Definition.** **Torque** τ = r × F (magnitude rF sin θ), the turning effect of a force. A **couple** is two equal, opposite, parallel forces with different lines of action; moment = F × perpendicular distance.

**Key facts**
1. A couple causes pure rotation without translation.
2. Equilibrium: ΣF = 0 and Στ = 0. Principle of moments: clockwise moments = anticlockwise moments.
3. τ = Iα.

**Worked example.** A 20 N force at the end of a 0.5 m spanner perpendicular: τ = 10 N m.

### 1.7.4 Moment of inertia and radius of gyration

**Definition.** **Moment of inertia** I = Σmr²; it is rotational inertia (unit kg m²). **Radius of gyration** k: I = Mk².

**Key facts**
1. Ring (axis through centre, perpendicular) MR²; disc ½MR²; solid sphere (diameter) (2/5)MR²; thin rod (centre) ML²/12; rod (end) ML²/3; hollow sphere (2/3)MR².
2. Rotational KE = ½Iω².

> **🧠 Mnemonic — Moments of inertia (axis through centre)**
> **"Ring Rules One, Disc Dines Half, Sphere Strains Two-Fifths"**
> Ring — MR²
> Disc — ½ MR²
> Solid Sphere — (2/5) MR²
> *Why it sticks:* the more mass at the rim, the larger the coefficient: ring 1 > disc ½ > sphere 0.4.

### 1.7.5 Theorems of motion (no derivation)

**Rules.**
- **Parallel-axis theorem:** I = I_cm + Md² (d = distance between parallel axes).
- **Perpendicular-axis theorem** (plane lamina): I_z = I_x + I_y.
- Rotational analogues: τ = Iα, L = Iω, K = ½Iω².

**Worked example.** Disc about a tangent perpendicular to plane: ½MR² + MR² = (3/2)MR².

**Common errors**
- Using the perpendicular-axis theorem for a three-dimensional body.

### 1.7.6 Angular momentum and its conservation

**Definition.** **Angular momentum** L = r × p = Iω; unit kg m² s⁻¹. τ = dL/dt. If no external torque acts, L is conserved.

**Worked example.** A skater with I = 4 kg m² at 2 rev s⁻¹ pulls arms in to I = 2: ω doubles to 4 rev s⁻¹.

**Key facts**
1. Examples: diver somersaults, planets sweeping faster near perihelion (Kepler II).

### 1.7.7 Rolling motion

**Definition.** **Rolling** is combined translation and rotation; without slipping v = Rω.

**Rules.** KE = ½Mv² + ½Iω² = ½Mv²(1 + k²/R²). Acceleration on a slope: a = g sin θ / (1 + k²/R²); ring slowest, solid sphere fastest of ring/disc/sphere.

**Worked example.** Solid sphere (k²/R² = 2/5): fraction of KE as rotation = (2/5)/(7/5) = 2/7.

---

## Module 2 — Mechanical Properties of Matter

**Unit 2.1 — Properties of Solids**

### 2.1.1 Elasticity and Hooke's law

**Definition.** **Elasticity** is the property by which a body regains its original shape and size after the deforming force is removed. **Stress** = restoring force per unit area (N m⁻²); **strain** = fractional change (dimensionless). **Hooke's law:** within the elastic limit, stress ∝ strain.

**Key facts**
1. Stress–strain curve: proportional limit, elastic limit, yield point, breaking point.
2. Elastic energy stored per unit volume = ½ × stress × strain.
3. Spring: F = −kx.

**Common errors**
- Treating the proportionality as valid up to the breaking point.

### 2.1.2 Young's modulus, bulk modulus, modulus of rigidity, compressibility

**Rules.**
- Young's modulus Y = (F/A)/(ΔL/L) = FL/(AΔL) (longitudinal).
- Bulk modulus B = −ΔP/(ΔV/V); compressibility = 1/B.
- Modulus of rigidity η = shear stress / shear strain = F/(A θ).
- Poisson's ratio σ = lateral strain / longitudinal strain.

**Worked example.** A steel wire (L = 2 m, A = 1 mm² = 10⁻⁶ m², Y = 2×10¹¹ N m⁻²) with 100 N load: ΔL = FL/(AY) = 100×2/(10⁻⁶×2×10¹¹) = 1×10⁻³ m = 1 mm.

**Common errors**
- Using diameter instead of area; remember A = πd²/4.

> **🧠 Mnemonic — Three moduli**
> **"Y-B-R: Young Lengthens, Bulk Squeezes, Rigidity Shears"**
> Y — Young's modulus: change in length
> B — Bulk modulus: change in volume
> R — Rigidity modulus: change in shape (shear)
> *Why it sticks:* each letter names the deformation type.

### 2.1.3 Cantilevers and girders

**Definition.** A **cantilever** is a beam fixed at one end and loaded at the other. A **girder** is a beam supported at two ends and loaded between them.

**Key facts**
1. Depression of cantilever δ = Wl³/(3YI); for rectangular section δ = 4Wl³/(Ybd³).
2. Depression is least for large depth d; hence I-section girders and deep beams (material saved where stress is small).
3. Bridges, railway rails and roof beams use I-shaped cross sections.

---

**Unit 2.2 — Properties of Liquids**

### 2.2.1 Hydrostatic pressure and buoyancy

**Definition.** **Pressure** P = F/A (pascal). Hydrostatic pressure at depth h: P = P₀ + hρg. **Buoyancy:** a body immersed in a fluid experiences an upward force equal to the weight of the fluid displaced (**Archimedes' principle**).

**Key facts**
1. Floating condition: weight of body = weight of displaced fluid; body floats if ρ_body < ρ_fluid.
2. 1 atm = 1.013×10⁵ Pa = 76 cm Hg.

**Worked example.** Pressure at 10 m depth in water: ρgh = 1000×10×10 = 10⁵ Pa (gauge).

### 2.2.2 Pascal's law

**Definition.** Pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and the container walls.

**Rules.** Hydraulic press: F₂/F₁ = A₂/A₁.

**Worked example.** Pistons of area 10 cm² and 500 cm²: a 100 N push gives 5000 N.

### 2.2.3 Cohesion and adhesion

**Definition.** **Cohesion** is the force of attraction between molecules of the same substance; **adhesion** is between molecules of different substances.

**Key facts**
1. Water wets glass since adhesion > cohesion; mercury does not wet glass since cohesion > adhesion.

### 2.2.4 Surface energy and surface tension

**Definition.** **Surface tension** T = F/l, force per unit length on an imaginary line in the surface (N m⁻¹). **Surface energy** = work done to increase area by unit amount; numerically equal to T (J m⁻²).

**Key facts**
1. Surface tension decreases as temperature rises and with soluble impurities (soap); it is zero at the critical temperature.
2. Work done to enlarge a surface by ΔA: W = TΔA (a film has two surfaces).

**Worked example.** Soap film (T = 0.03 N m⁻¹) area increased by 20 cm² with two surfaces: W = 0.03 × 2 × 20×10⁻⁴ = 1.2×10⁻⁴ J.

### 2.2.5 Angle of contact and capillarity

**Definition.** **Angle of contact** is the angle between the tangent to the liquid surface and the solid surface, measured inside the liquid. **Capillarity** is the rise or fall of a liquid in a narrow tube.

**Rules.** h = 2T cos θ / (rρg). θ < 90°: liquid rises (water–glass, ~0°); θ > 90°: depression (mercury–glass, ~135-140°).

**Worked example.** Water (T = 0.07 N m⁻¹, θ = 0) in r = 0.5 mm: h = 2×0.07/(5×10⁻⁴×1000×10) = 0.028 m = 2.8 cm.

**Common errors**
- Using diameter in place of radius.

### 2.2.6 Drops, bubbles, detergents

**Rules.** Excess pressure inside a drop 2T/R; soap bubble (two surfaces) 4T/R; air bubble in liquid 2T/R.

**Key facts**
1. Small bubbles have greater excess pressure than larger ones.
2. **Detergents** lower the surface tension of water so it penetrates fabric fibres, and their molecules surround dirt in micelles.

**Worked example.** Soap bubble radius 1 cm, T = 0.03 N m⁻¹: excess pressure = 4×0.03/0.01 = 12 Pa.

### 2.2.7 Laminar and turbulent flow, Reynolds number

**Definition.** In **laminar (streamline)** flow, each particle follows the path of its predecessor in layers; in **turbulent** flow, motion is irregular with eddies. **Reynolds number** R = ρvD/η.

**Key facts**
1. R < 1000 (approx. 2000 for pipes): laminar; R > 3000: turbulent; between: unstable.
2. Critical velocity v_c = Rη/(ρD).

> ⚠️ Unverified — the exact numerical limits for R vary by book (1000/2000 and 3000); the textbook value should be quoted if the question asks.

### 2.2.8 Viscosity and Stokes' law

**Definition.** **Viscosity** is the internal friction of a fluid opposing relative motion between layers. **Newton's law of viscosity:** F = ηA(dv/dx). The unit of η is Pa s (poise in CGS; 1 Pa s = 10 poise).

**Rules.** **Stokes' law:** viscous drag on a sphere F = 6πηrv. **Terminal velocity** v_t = 2r²(ρ − σ)g / (9η).

**Key facts**
1. Viscosity of liquids falls with temperature; of gases rises.

**Worked example.** Ball radius 1 mm, ρ = 8000 in oil σ = 900, η = 0.9 Pa s: v_t = 2×10⁻⁶×7100×10/(9×0.9) = 0.0175 m s⁻¹.

**Common errors**
- Writing the drag with diameter instead of radius.

### 2.2.9 Bernoulli's theorem and applications

**Definition.** For steady, incompressible, non-viscous flow, P + ½ρv² + ρgh = constant along a streamline. The **equation of continuity** A₁v₁ = A₂v₂ expresses mass conservation.

**Key facts**
1. Applications: aerofoil lift, Venturi meter, atomiser/spray gun, Bunsen burner, blowing off roof in storm.
2. Speed of efflux from hole at depth h: v = √(2gh) (Torricelli).
3. Speed up means pressure down.

**Worked example.** Pipe narrows from 4 cm² to 2 cm²; if speed is 1 m s⁻¹ in the wide part, speed in the narrow part is 2 m s⁻¹.

**Common errors**
- Applying Bernoulli's equation to viscous or turbulent flow.

---

**Unit 2.3 — Properties of Gases**

### 2.3.1 Kinetic theory with derivation of the ideal gas equation

**Definition.** Kinetic theory models a gas as a large number of identical point-like molecules in random motion.

**Key facts**
1. Postulates: molecules are tiny compared to separation; no intermolecular forces except in collisions; collisions are perfectly elastic; motion obeys Newton's laws; motion is random and the number of molecules is large.
2. Derivation: one molecule colliding with a wall of a cube of side L changes momentum 2mvₓ in time 2L/vₓ, giving force mvₓ²/L; for N molecules, P = (1/3)(mN/V)v̄² = (1/3)ρc̄² (c̄² the mean square speed).
3. Since P V = (1/3)mN c̄² and PV = nRT = NkT, we obtain the ideal gas equation PV = nRT.
4. Gas laws: Boyle (PV const at constant T), Charles (V/T const at constant P), Gay-Lussac (P/T const at constant V), Avogadro.

**Worked example.** 1 mol at STP: V = nRT/P = 8.31×273/1.013×10⁵ = 22.4×10⁻³ m³.

**Common errors**
- Using Celsius temperature in the gas equation; use kelvin.

> **🧠 Mnemonic — Gas laws and what is fixed**
> **"BCG: Boyle-T, Charles-P, Gay-Lussac-V"**
> B — Boyle: temperature constant, P ∝ 1/V
> C — Charles: pressure constant, V ∝ T
> G — Gay-Lussac: volume constant, P ∝ T
> *Why it sticks:* each name is paired with the single variable held fixed.

### 2.3.2 KE–temperature relation

**Rules.** Mean KE per molecule = (3/2)kT; k = 1.38×10⁻²³ J K⁻¹. Per mole (3/2)RT. rms speed c_rms = √(3RT/M) = √(3P/ρ). Ratio of speeds: c_mp : c_av : c_rms = 1 : 1.128 : 1.224 (√2 : √(8/π) : √3).

**Worked example.** Temperature is raised from 300 K to 1200 K: c_rms doubles.

**Common errors**
- Thinking molecules of all gases at the same T have the same speed; same mean KE, not same speed.

### 2.3.3 Specific heats Cp and Cv and their relationship

**Definition.** **C_v** is the heat needed to raise the temperature of one mole by 1 K at constant volume; **C_p** at constant pressure.

**Rules.**
- **Mayer's relation:** C_p − C_v = R (per mole).
- γ = C_p/C_v. Monatomic: C_v = 3R/2, γ = 5/3; diatomic: C_v = 5R/2, γ = 7/5; polyatomic nonlinear γ = 4/3.
- C_p > C_v because at constant P the gas also does expansion work.

**Worked example.** For a monatomic gas C_p = 5R/2 = 20.8 J mol⁻¹ K⁻¹.

> **🧠 Mnemonic — γ values**
> **"Mono 5/3, Di 7/5, Poly 4/3"**
> Mono — 1.67
> Di — 1.40
> Poly — 1.33
> *Why it sticks:* more atoms means more ways to store energy, so γ falls.

---

## Module 3 — Heat and Thermodynamics

**Unit 3.1 — Laws of Thermodynamics**

### 3.1.1 Thermodynamic variables and equilibrium

**Definition.** **State variables** (P, V, T, U, S) describe the equilibrium state of a system. **Thermal equilibrium:** no net heat flow between bodies in contact. **Zeroth law:** if A and B are each in thermal equilibrium with C, they are in equilibrium with each other.

**Key facts**
1. Extensive variables depend on amount (V, U); intensive do not (P, T).
2. Systems: open, closed, isolated.

### 3.1.2 Temperature measurement

**Key facts**
1. Scales: Celsius (0-100), Fahrenheit (32-212), Kelvin (absolute zero 0 K = −273.15 °C).
2. Conversion: F = (9/5)C + 32; K = C + 273.15; (C)/5 = (F − 32)/9.
3. Thermometers: mercury/alcohol (expansion), constant-volume gas, platinum resistance, thermocouple, pyrometer (high T).

**Worked example.** 98.6 °F = (98.6 − 32) × 5/9 = 37 °C = 310 K.

### 3.1.3 Calorimetry

**Definition.** **Calorimetry** is the measurement of heat. **Specific heat** s: Q = m s ΔT (J kg⁻¹ K⁻¹). **Heat capacity** = ms.

**Rules.** Principle of mixtures: heat lost by hot body = heat gained by cold body (no loss). 1 cal = 4.18 J. Water s = 4186 J kg⁻¹ K⁻¹.

**Worked example.** 100 g at 80 °C mixed with 200 g water at 20 °C: 100(80 − T) = 200(T − 20) → T = 40 °C.

### 3.1.4 Isothermal, adiabatic, reversible, irreversible and cyclic processes

**Definition.** **Isothermal:** T constant; PV = constant. **Adiabatic:** no heat exchange, Q = 0; PV^γ = constant, TV^(γ−1) = constant. **Isochoric:** V constant. **Isobaric:** P constant. **Reversible:** can be retraced exactly (quasi-static, no dissipation). **Irreversible:** natural, spontaneous processes (friction, free expansion, heat conduction). **Cyclic:** system returns to initial state; ΔU = 0, and work = area enclosed on the PV diagram.

**Rules.** Work isothermal: W = nRT ln(V₂/V₁); adiabatic: W = (P₁V₁ − P₂V₂)/(γ − 1).

**Common errors**
- Confusing adiabatic with isothermal: in adiabatic compression temperature rises.

> **🧠 Mnemonic — Process constants**
> **"Iso = same: T, P, V"**
> Isothermal — T same
> Isobaric — P same
> Isochoric — V same
> Adiabatic — Q (heat) zero
> *Why it sticks:* the Greek prefix iso means "equal"; the suffix tells which quantity.

### 3.1.5 First law and internal energy

**Definition.** The heat supplied to a system equals the increase in internal energy plus the work done by the system: **Q = ΔU + W**. Internal energy U is a state function.

**Key facts**
1. Isothermal (ideal gas): ΔU = 0, so Q = W.
2. Adiabatic: Q = 0, so W = −ΔU.
3. Isochoric: W = 0, Q = ΔU = nC_vΔT.
4. Isobaric: W = PΔV, Q = nC_pΔT.

**Worked example.** 500 J of heat to a gas that does 200 J of work: ΔU = 300 J.

**Common errors**
- Sign convention: Q positive when absorbed; W positive when done by the system.

### 3.1.6 Phase change, latent heat, triple point, entropy

**Definition.** **Latent heat** L is the heat per unit mass to change phase at constant temperature. **Triple point:** the unique (T, P) at which solid, liquid and vapour coexist (water: 273.16 K, 4.58 mm Hg). **Entropy** S is a measure of disorder, ΔS = Q_rev/T.

**Key facts**
1. Latent heat of fusion of ice = 3.36×10⁵ J kg⁻¹ (80 cal g⁻¹); of vaporisation of water = 2.26×10⁶ J kg⁻¹ (540 cal g⁻¹).
2. Second law: entropy of an isolated system never decreases.
3. **Kelvin-Planck:** no engine can convert heat entirely to work in a cycle. **Clausius:** heat cannot flow from cold to hot by itself.

**Worked example.** Heat to melt 50 g of ice: 50×80 = 4000 cal = 16,720 J.

### 3.1.7 Carnot cycle and efficiency

**Definition.** The **Carnot engine** is an ideal reversible engine operating between a source at T₁ and sink at T₂ with four steps.

**Key facts**
1. Steps: isothermal expansion (absorbs Q₁ at T₁); adiabatic expansion; isothermal compression (rejects Q₂ at T₂); adiabatic compression.
2. Efficiency η = 1 − Q₂/Q₁ = 1 − T₂/T₁ (kelvin).
3. No engine working between the same temperatures is more efficient than Carnot's; efficiency is 100% only if T₂ = 0 K.
4. Refrigerator coefficient of performance = T₂/(T₁ − T₂).

**Worked example.** Source 500 K, sink 300 K: η = 1 − 300/500 = 40%.

**Common errors**
- Using Celsius temperatures in efficiency.

> **🧠 Mnemonic — Carnot cycle steps**
> **"I A I A: Iso-Adia-Iso-Adia"**
> I — Isothermal expansion
> A — Adiabatic expansion
> I — Isothermal compression
> A — Adiabatic compression
> *Why it sticks:* the alternating pattern spells "I A I A".

---

**Unit 3.2 — Transfer of Heat**

### 3.2.1 Conduction, convection, radiation

**Definition.** **Conduction:** heat flows through matter without bulk motion (solids). **Convection:** heat carried by the bulk movement of fluid. **Radiation:** transfer by electromagnetic waves, needing no medium.

**Rules.** Conduction: Q/t = K A (T₁ − T₂)/d, K = thermal conductivity (W m⁻¹ K⁻¹).

**Key facts**
1. Examples of convection: sea breeze, land breeze, ocean currents, boiling water.
2. Series slabs: same heat flow; parallel slabs: effective K = sum.

**Worked example.** Slab A = 1 m², d = 0.1 m, K = 0.8, ΔT = 50 K: Q/t = 0.8×1×50/0.1 = 400 W.

> **🧠 Mnemonic — Modes of heat transfer**
> **"CCR: Contact, Currents, Rays"**
> C — Conduction through contact
> C — Convection by currents
> R — Radiation by rays
> *Why it sticks:* each letter pairs a mode with how heat travels.

### 3.2.2 Black-body radiation

**Definition.** A **black body** absorbs all radiation incident on it; at thermal equilibrium it emits the maximum possible radiation (the cavity with a tiny hole, Ferry's body).

**Key facts**
1. Good absorbers are good emitters (Kirchhoff).
2. Emissive power depends on T and wavelength; the spectrum has a peak that moves to shorter wavelength at higher T.

### 3.2.3 Wien's law

**Rules.** λ_max T = b, where b = 2.9×10⁻³ m K.

**Worked example.** Sun's surface peaks at 500 nm: T = 2.9×10⁻³/5×10⁻⁷ = 5800 K.

### 3.2.4 Stefan's law

**Rules.** Energy radiated per second per unit area by a black body E = σT⁴, σ = 5.67×10⁻⁸ W m⁻² K⁻⁴. For a body at T in surroundings T₀: net = σ(T⁴ − T₀⁴); total power P = σAT⁴ (e for non-black bodies).

**Worked example.** Doubling the absolute temperature raises radiated power 16 times.

### 3.2.5 Greenhouse effect

**Definition.** The **greenhouse effect** is the trapping of the Earth's outgoing infrared radiation by atmospheric gases (CO₂, CH₄, water vapour, N₂O, CFCs), keeping the planet warmer.

**Key facts**
1. Visible sunlight passes through; re-emitted long-wavelength IR is absorbed.
2. Enhanced emissions cause global warming.

### 3.2.6 Newton's law of cooling

**Definition.** The rate of loss of heat of a body is proportional to the excess of its temperature over the surroundings, for a small difference.

**Rules.** dT/dt = −k(T − T₀); T = T₀ + (T₁ − T₀)e^(−kt). Approx: (T₁ − T₂)/t = k[(T₁ + T₂)/2 − T₀].

**Worked example.** A body cools from 80 °C to 70 °C in 5 min in 30 °C surroundings; fall in the next 5 min is less than 10 °C since the difference is smaller.

---

## Module 4 — Electricity and Magnetism

**Unit 4.1 — Electrostatics**

### 4.1.1 Quantisation and conservation of charge

**Definition.** Charge is **quantised**: q = ne, where e = 1.6×10⁻¹⁹ C and n is an integer. Charge is **conserved**: the total charge of an isolated system is constant.

**Key facts**
1. Like charges repel, unlike attract. SI unit coulomb (C).
2. Charge is additive and invariant with speed.
3. Quarks carry ±e/3, ±2e/3 but are never isolated.

**Worked example.** Charge of 10¹² electrons = 10¹² × 1.6×10⁻¹⁹ = 1.6×10⁻⁷ C.

### 4.1.2 Coulomb's law in vector form

**Rules.** F₁₂ = (1/4πε₀) q₁q₂ r̂₁₂ / r² with 1/4πε₀ = 9×10⁹ N m² C⁻²; ε₀ = 8.85×10⁻¹² C² N⁻¹ m⁻². In a medium of dielectric constant K the force falls by a factor K. F₂₁ = −F₁₂.

**Worked example.** Two charges of 1 μC, 10 cm apart in air: F = 9×10⁹ × 10⁻¹²/10⁻² = 0.9 N.

**Common errors**
- Forgetting the vector sign; like charges give a force along r̂ (repulsion).

### 4.1.3 Electric field of a point charge

**Definition.** **Electric field** E = F/q₀, the force per unit positive test charge (N C⁻¹ = V m⁻¹).

**Rules.** E = (1/4πε₀) q/r², radially outward for +q. Superposition: E = ΣEᵢ. Field lines start on +, end on −, never cross.

**Worked example.** At 30 cm from 2 μC: E = 9×10⁹ × 2×10⁻⁶/0.09 = 2×10⁵ N C⁻¹.

### 4.1.4 Force on a charge

**Rules.** F = qE. Acceleration a = qE/m. A charge starting from rest in a uniform field moves along the field (positive) or opposite (negative).

**Worked example.** An electron in E = 10⁴ N C⁻¹: a = 1.6×10⁻¹⁹×10⁴/9.1×10⁻³¹ = 1.76×10¹⁵ m s⁻².

### 4.1.5 Dipole and dipole moment

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by a small distance 2a. **Dipole moment** p = q × 2a, directed from − to +; unit C m.

**Key facts**
1. Axial field (at distance r on axis): E = 2p/(4πε₀ r³) (for r ≫ a).
2. Equatorial field: E = p/(4πε₀ r³), antiparallel to p.
3. Axial field is twice the equatorial at the same distance.

**Common errors**
- Writing dipole moment direction from + to −.

### 4.1.6 Dipole in a uniform field

**Rules.** Net force zero; torque τ = p × E, magnitude pE sin θ. Potential energy U = −pE cos θ. Stable equilibrium at θ = 0 (U = −pE), unstable at 180°.

**Worked example.** p = 2×10⁻⁸ C m, E = 10⁵ N C⁻¹, θ = 30°: τ = 2×10⁻⁸ × 10⁵ × 0.5 = 10⁻³ N m.

### 4.1.7 Potential due to point charge and dipole

**Definition.** **Electric potential** V at a point is the work done per unit positive charge in bringing it from infinity to that point (volt = J C⁻¹).

**Rules.**
- Point charge: V = q/(4πε₀ r); scalar; potentials add algebraically.
- Dipole on axis: V = p/(4πε₀ r²); on the equatorial line V = 0.
- Potential energy of two charges U = q₁q₂/(4πε₀ r).
- Work moving q between points: W = q(V_B − V_A).

**Worked example.** V at 0.5 m from a 5 nC charge: 9×10⁹ × 5×10⁻⁹/0.5 = 90 V.

### 4.1.8 Field–potential relation

**Rules.** E = −dV/dr (the field points toward falling potential; its magnitude is the potential gradient). In a uniform field V = Ed. Equipotential surfaces are perpendicular to field lines; no work is done moving along them.

**Worked example.** 100 V across plates 2 cm apart: E = 100/0.02 = 5000 V m⁻¹.

### 4.1.9 Gauss's theorem applied to point charge, line charge, plane sheet, solid sphere and shell

**Definition.** The net electric flux through a closed surface = enclosed charge / ε₀: ∮E·dA = q/ε₀.

**Key facts**
1. Point charge: E = q/(4πε₀r²).
2. Infinite line charge (λ per unit length): E = λ/(2πε₀ r).
3. Infinite plane sheet (σ per unit area): E = σ/(2ε₀), independent of distance; near a conductor surface E = σ/ε₀.
4. Uniformly charged thin spherical shell: outside E = q/(4πε₀r²); inside E = 0; at surface q/(4πε₀R²).
5. Uniformly charged solid (non-conducting) sphere: outside same as point charge; inside E = qr/(4πε₀R³) (zero at centre, linear in r).
6. Flux is a scalar; unit N m² C⁻¹.

**Worked example.** Sheet with σ = 8.85×10⁻⁸ C m⁻²: E = σ/2ε₀ = 8.85×10⁻⁸/(2×8.85×10⁻¹²) = 5000 N C⁻¹.

**Common errors**
- Applying Gauss's law without symmetry to find E; it is still true but useless.

> **🧠 Mnemonic — Gauss results by geometry**
> **"Point 1/r², Line 1/r, Sheet constant"**
> Point charge — E ∝ 1/r²
> Line charge — E ∝ 1/r
> Sheet — E independent of r
> *Why it sticks:* each step up in extent of the charge lowers the power of r by one.

### 4.1.10 Conductors and electrostatic shielding

**Key facts**
1. Inside a conductor in electrostatic equilibrium, E = 0 and potential is constant.
2. Excess charge resides on the outer surface; field just outside is normal to the surface with magnitude σ/ε₀.
3. **Electrostatic shielding:** a hollow conductor shields its cavity from external fields; also the principle of Faraday cage and car safe during lightning.
4. Charge density is greatest at sharp points (corona discharge; lightning arrester).

### 4.1.11 Capacitors and combinations

**Definition.** A **capacitor** stores charge; **capacitance** C = Q/V (farad, F).

**Rules.**
- Parallel plate: C = ε₀A/d (with dielectric K: C = Kε₀A/d).
- Energy U = ½CV² = Q²/2C = ½QV.
- Series: 1/C = 1/C₁ + 1/C₂ + ... (same charge). Parallel: C = C₁ + C₂ + ... (same voltage).
- Spherical conductor C = 4πε₀R.

**Worked example.** 2 μF and 3 μF: parallel 5 μF; series 6/5 = 1.2 μF. A 5 μF at 100 V stores ½ × 5×10⁻⁶ × 10⁴ = 0.025 J.

**Common errors**
- Reversing the series and parallel formulas relative to resistors.

> **🧠 Mnemonic — Capacitor vs resistor combinations**
> **"C is the opposite of R"**
> Capacitors in parallel add (C = C₁ + C₂)
> Capacitors in series use reciprocals
> Resistors do the reverse
> *Why it sticks:* capacitors and resistors are mirror images in their rules.

### 4.1.12 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulator that is polarised in an electric field. **Polarisation** creates induced surface charge that reduces the net field inside.

**Key facts**
1. Dielectric constant K = C/C₀ = ε/ε₀ > 1.
2. Polar molecules (water) align permanent dipoles; non-polar molecules acquire induced dipoles.
3. With the battery disconnected, inserting a dielectric lowers V and E by factor K and raises C by K; with the battery connected, V stays constant and Q rises by K.

**Worked example.** A 10 μF capacitor charged to 100 V and isolated, K = 5 inserted: V = 20 V, C = 50 μF.

---

**Unit 4.2 — Electric Current**

### 4.2.1 Current in a conductor

**Definition.** **Electric current** I = dQ/dt (ampere). Conventional current flows from + to −, opposite to electron flow.

**Rules.** I = n e A v_d, where v_d is the drift velocity (about 10⁻⁴ m s⁻¹), n number density. Current density J = I/A. Mobility μ = v_d/E.

**Worked example.** Copper wire A = 1 mm², n = 8.5×10²⁸ m⁻³, I = 1 A: v_d = 1/(8.5×10²⁸ × 1.6×10⁻¹⁹ × 10⁻⁶) = 7.4×10⁻⁵ m s⁻¹.

**Common errors**
- Assuming electrons travel the length of a circuit instantly; the field propagates fast, the drift is slow.

### 4.2.2 Ohm's law

**Definition.** At constant temperature, the current through a conductor is proportional to the potential difference across it: V = IR. R = ρL/A (unit ohm).

**Key facts**
1. Ohmic: straight V–I line (metals); non-ohmic: diodes, filament lamps, thermistors.
2. Conductance G = 1/R (siemens).
3. Resistance of a metal rises with T; of semiconductors falls.

**Worked example.** 12 V across 4 Ω: I = 3 A.

### 4.2.3 Resistivity and colour coding

**Definition.** **Resistivity** ρ = RA/L (Ω m) is a property of the material, independent of shape; conductivity σ = 1/ρ.

**Key facts**
1. Stretching a wire to n times its length makes R rise n² times.
2. Temperature coefficient: R_t = R₀(1 + αt).
3. **Colour code**: first two bands = digits, third = multiplier, fourth = tolerance (gold 5%, silver 10%, none 20%).
4. Digits: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9.

**Worked example.** Brown-Black-Orange-Gold = 1,0 × 10³ ± 5% = 10 kΩ ± 5%.

> **🧠 Mnemonic — Resistor colour code**
> **"B B ROY of Great Britain had a Very Good Wife"**
> B — Black 0
> B — Brown 1
> R — Red 2
> O — Orange 3
> Y — Yellow 4
> G — Green 5
> B — Blue 6
> V — Violet 7
> G — Grey 8
> W — White 9
> *Why it sticks:* standard sentence; the "of Great Britain" pair is Green and Blue.

### 4.2.4 Series and parallel resistance

**Rules.** Series: R = R₁ + R₂ + ... (same current). Parallel: 1/R = 1/R₁ + 1/R₂ + ... (same voltage); two resistors R = R₁R₂/(R₁ + R₂).

**Worked example.** 6 Ω and 3 Ω in parallel: R = 18/9 = 2 Ω.

**Common errors**
- Forgetting to take the reciprocal at the end for parallel.

### 4.2.5 Kirchhoff's laws

**Definition.** **Junction rule (KCL):** the algebraic sum of currents at a junction is zero (charge conservation). **Loop rule (KVL):** the algebraic sum of potential changes around a closed loop is zero (energy conservation).

**Key facts**
1. Sign convention: crossing a cell from − to + is +E; crossing a resistor along the current is −IR.
2. EMF E = V + Ir (terminal voltage V); cells in series add, in parallel same emf with lower internal resistance.

**Worked example.** Cell E = 12 V, r = 1 Ω with R = 5 Ω: I = 12/6 = 2 A; terminal V = 10 V.

### 4.2.6 Wheatstone bridge

**Rules.** Balanced when P/Q = R/S, so no current flows in the galvanometer. Metre bridge: X = R(100 − l)/l.

**Worked example.** R = 10 Ω, balance at l = 40 cm: X = 10 × 60/40 = 15 Ω.

### 4.2.7 Potentiometer

**Definition.** A **potentiometer** is a long uniform wire carrying steady current; potential gradient k = V/L along it.

**Key facts**
1. Compare emfs: E₁/E₂ = l₁/l₂.
2. Measure internal resistance: r = R(l₁ − l₂)/l₂.
3. It draws no current at balance, so it measures the true emf (superior to a voltmeter).

---

**Unit 4.3 — Chemical and Thermal Effects**

### 4.3.1 Joule's law of heating

**Rules.** H = I²Rt = VIt = V²t/R joules. Power P = VI = I²R. Fuse wire: low melting point, high resistance. 1 kWh = 3.6×10⁶ J.

**Worked example.** 1 kW heater on for 3 h at ₹6 per unit: 3 kWh costs ₹18.

**Common errors**
- Using P = V²/R for a lamp at a voltage other than rated; resistance stays nearly the same only roughly.

### 4.3.2 Electrolysis and Faraday's laws

**Definition.** **First law:** mass deposited m = Zit (Z electrochemical equivalent). **Second law:** for the same charge, masses are proportional to equivalent weights: m ∝ E.

**Rules.** Z = E/F, F = 96,500 C mol⁻¹.

**Worked example.** 2 A for 965 s through copper sulfate (E = 31.75): m = 31.75×2×965/96500 = 0.635 g.

### 4.3.3 Thermoelectricity — Seebeck, Peltier and Thomson effects (qualitative)

**Definition.** **Seebeck effect:** an emf arises in a loop of two different metals when their junctions are at different temperatures (thermocouple). **Peltier effect:** current through a junction of two metals absorbs or releases heat (reverse of Seebeck). **Thomson effect:** heat is absorbed/released along a single conductor carrying current in a temperature gradient.

**Key facts**
1. Thermocouples (Cu-Fe, Pt-Rh) measure temperature; thermopile detects radiation; Peltier cooling.
2. Neutral temperature: thermo-emf is maximum; inversion temperature: emf reverses.

> **🧠 Mnemonic — Thermoelectric effects**
> **"S-P-T: Seebeck Starts (heat gives emf), Peltier Pushes (current gives heat), Thomson Travels (heat along one wire)"**
> S — Seebeck: temperature difference produces emf
> P — Peltier: current produces heating/cooling at junction
> T — Thomson: heating/cooling along a single wire
> *Why it sticks:* P and S are mirror effects.

---

**Unit 4.4 — Magnetic Effect of Current**

### 4.4.1 Biot–Savart law

**Rules.** dB = (μ₀/4π) I dl sin θ / r², μ₀ = 4π×10⁻⁷ T m A⁻¹; direction by right-hand screw or right-hand thumb rule. Infinite straight wire: B = μ₀I/(2πr).

**Worked example.** 10 A wire at 5 cm: B = 2×10⁻⁷×10/0.05 = 4×10⁻⁵ T.

### 4.4.2 Field at the centre of a coil

**Rules.** Circular coil of N turns, radius R: B = μ₀NI/(2R) at centre; on axis B = μ₀NIR²/[2(R² + x²)^(3/2)]. Direction by right-hand rule (curl fingers with current, thumb gives B).

**Worked example.** N = 100, R = 0.1 m, I = 2 A: B = 4π×10⁻⁷×100×2/(0.2) = 1.26×10⁻³ T.

### 4.4.3 Ampère's circuital law applied to wire loop, toroid and solenoid

**Definition.** ∮B·dl = μ₀ I_enclosed.

**Key facts**
1. Long straight wire: B = μ₀I/2πr.
2. Solenoid (inside, n turns per metre): B = μ₀nI; outside ≈ 0.
3. Toroid (N turns, radius r): B = μ₀NI/(2πr) inside the core; zero outside and in the central hole.
4. For a loop, Ampère gives the field of a long wire; a loop is treated with Biot–Savart.

**Worked example.** Solenoid with 1000 turns per metre carrying 2 A: B = 4π×10⁻⁷×1000×2 = 2.5×10⁻³ T.

### 4.4.4 Force on a current-carrying wire

**Rules.** F = I (l × B), magnitude BIl sin θ; direction by Fleming's left-hand rule: Forefinger = Field, Middle = Current, Thumb = Thrust (motion).

**Worked example.** 0.5 m wire, 4 A, perpendicular to 0.2 T: F = 0.2×4×0.5 = 0.4 N.

> **🧠 Mnemonic — Fleming's left-hand rule (motor)**
> **"FCT"**
> F — Forefinger: magnetic Field
> C — Centre (middle) finger: Current
> T — Thumb: Thrust (motion of the wire)
> *Why it sticks:* the three fingers in order of the formula F = I l B; use the left hand for motors and the right hand for generators.

### 4.4.5 Definition of the ampere

**Rules.** Force per unit length between two parallel wires F/l = μ₀I₁I₂/(2πd). Parallel currents attract; antiparallel repel.

**Definition.** **One ampere** is the current which, in two infinitely long parallel straight conductors 1 m apart in vacuum, produces a force of 2×10⁻⁷ N per metre of length.

> ⚠️ Unverified — since 2019 the SI defines the ampere via the fixed value of e; older books, including NIOS print editions, may still give the force-based definition.

### 4.4.6 Lorentz force

**Rules.** F = q(E + v × B). Magnetic part: qvB sin θ, perpendicular to v, does no work. In a uniform B (v ⊥ B) a charge moves in a circle: r = mv/(qB), T = 2πm/(qB) (independent of speed), the basis of the cyclotron.

**Worked example.** A proton at 10⁶ m s⁻¹ in 0.1 T: r = 1.67×10⁻²⁷×10⁶/(1.6×10⁻¹⁹×0.1) = 0.104 m.

**Common errors**
- Thinking a magnetic force changes the speed; it changes only direction.

### 4.4.7 Magnetic dipole moment of a loop

**Rules.** m = NIA, direction by right-hand rule normal to the plane (unit A m²). An orbiting electron has m = evr/2 with angular momentum relation m/L = e/2m.

**Worked example.** 50 turns, A = 0.02 m², I = 2 A: m = 2 A m².

### 4.4.8 Torque on a loop

**Rules.** τ = m × B, magnitude NIAB sin θ; U = −mB cos θ; net force zero in a uniform field. Maximum torque with plane parallel to B.

**Worked example.** m = 2 A m², B = 0.5 T, plane of the loop parallel to B (θ = 90° between m and B): τ = 2×0.5 = 1 N m.

### 4.4.9 Moving-coil galvanometer and its conversion

**Definition.** A **moving-coil galvanometer** has a coil in a radial magnetic field; deflection balances the spring torque: NIAB = kφ, so I = (k/NAB)φ.

**Key facts**
1. Current sensitivity φ/I = NAB/k; voltage sensitivity φ/V = NAB/(kR).
2. **To ammeter:** shunt S in parallel: S = I_g G/(I − I_g); the ammeter resistance is low.
3. **To voltmeter:** series resistance R_s = V/I_g − G; voltmeter resistance is high.

**Worked example.** G = 100 Ω, I_g = 1 mA: ammeter for 1 A needs S = 0.001×100/0.999 = 0.1 Ω; voltmeter for 10 V needs R_s = 10/0.001 − 100 = 9900 Ω.

**Common errors**
- Putting a voltmeter in series or ammeter in parallel.

---

**Unit 4.5 — Magnetism**

### 4.5.1 Magnets and magnetic field

**Key facts**
1. Poles are inseparable (no monopole); like poles repel, unlike attract.
2. Field lines are closed loops, exit N and enter S outside the magnet, never cross.
3. Bar magnet as dipole: axial field B = μ₀·2M/(4πr³); equatorial B = μ₀M/(4πr³).
4. Torque on a magnet in a field τ = MB sin θ.

### 4.5.2 Components of Earth's field

**Definition.** **Declination** (D) is the angle between the geographic and magnetic meridians. **Dip** (I) is the angle the total field makes with the horizontal. **Horizontal component** B_H = B cos I; B_V = B sin I; tan I = B_V/B_H.

**Key facts**
1. At magnetic equator I = 0; at the poles I = 90°.
2. B_H ≈ 3×10⁻⁵ T in India.

**Worked example.** B = 5×10⁻⁵ T, dip 60°: B_H = 2.5×10⁻⁵ T; B_V = 4.3×10⁻⁵ T.

> **🧠 Mnemonic — Elements of Earth's magnetism**
> **"D-D-H: Declination, Dip, Horizontal"**
> D — Declination
> D — Dip (inclination)
> H — Horizontal component
> *Why it sticks:* three elements, three letters.

### 4.5.3 Molecular theory of magnetism

**Key facts**
1. Every molecule is a tiny magnet (atomic currents); in unmagnetised iron they point randomly and cancel.
2. Magnetising aligns them; saturation when all aligned.
3. Breaking a magnet gives two smaller magnets; heating/hammering demagnetises.

### 4.5.4 Dia-, para- and ferromagnetic materials

**Definition.** **Diamagnetic:** weakly repelled (χ small negative, μ_r < 1), e.g. Bi, Cu, water. **Paramagnetic:** weakly attracted (χ small positive, μ_r slightly > 1), e.g. Al, Na, O₂. **Ferromagnetic:** strongly attracted (χ large positive), e.g. Fe, Co, Ni.

**Key facts**
1. Ferromagnets lose property above the Curie temperature and become paramagnetic; show hysteresis.
2. Soft iron: low retentivity and coercivity, used in transformer cores and electromagnets. Steel: high retentivity and coercivity, used for permanent magnets.
3. Magnetic susceptibility χ = I/H; μ_r = 1 + χ.

> **🧠 Mnemonic — Dia, Para, Ferro**
> **"Dia Departs, Para Pulls a little, Ferro Fetches"**
> Dia — repelled
> Para — weakly attracted
> Ferro — strongly attracted
> *Why it sticks:* each starts with a hint of the behaviour.

---

**Unit 4.6 — Electromagnetic Induction and AC**

### 4.6.1 Faraday's law

**Definition.** The induced emf equals the negative rate of change of magnetic flux: ε = −dΦ/dt (N turns: −N dΦ/dt). Φ = BA cos θ (weber, Wb = T m²).

**Key facts**
1. Motional emf: ε = Blv for a rod of length l moving at v ⊥ B.
2. Induced charge q = ΔΦ/R.

**Worked example.** Rod 0.5 m at 4 m s⁻¹ in 0.2 T: ε = 0.2×0.5×4 = 0.4 V.

### 4.6.2 Lenz's law

**Definition.** The direction of induced current is such that it opposes the change in flux that produces it. It expresses conservation of energy (the negative sign in Faraday's law).

**Key facts**
1. Approaching N pole induces N pole facing it (repulsion); receding induces S (attraction).
2. Eddy currents arise from Lenz's law; used in induction furnace and magnetic braking.

### 4.6.3 Self and mutual induction

**Rules.** Self: φ = LI, ε = −L dI/dt; solenoid L = μ₀n²Al. Energy U = ½LI². Mutual: φ₂ = MI₁, ε₂ = −M dI₁/dt. Unit henry (H).

**Worked example.** L = 2 H; current falls from 5 A to 0 in 0.1 s: |ε| = 2×5/0.1 = 100 V.

**Common errors**
- Treating inductance as resistance; it opposes the change in current, not current itself.

### 4.6.4 Growth and decay in LR and CR circuits (qualitative)

**Key facts**
1. LR: current grows I = I₀(1 − e^(−t/τ)), decays I = I₀e^(−t/τ); time constant τ = L/R (63% in one τ).
2. CR: charging q = q₀(1 − e^(−t/τ)), discharging q = q₀e^(−t/τ); τ = RC.
3. Inductor delays current change; capacitor delays voltage change.

### 4.6.5 AC voltage and current, peak and RMS values

**Rules.** e = e₀ sin ωt; I_rms = I₀/√2 = 0.707 I₀; V_rms = V₀/√2. Mean over a full cycle is zero; the mean over half a cycle is 2I₀/π = 0.637 I₀. Indian mains: 230 V rms, 50 Hz, peak 325 V.

**Worked example.** V_rms = 230 V gives V₀ = 230×1.414 = 325 V.

**Common errors**
- Quoting the peak value for household voltage; meters read rms.

### 4.6.6 R, L, C circuits separately and phase relations

**Key facts**
1. Resistor: V and I in phase.
2. Inductor: X_L = ωL; current lags voltage by 90°.
3. Capacitor: X_C = 1/ωC; current leads voltage by 90°.
4. Average power in pure L or C is zero.

> **🧠 Mnemonic — Phase in L and C**
> **"CIVIL"**
> C-I-V — in a Capacitor, current (I) leads voltage (V)
> V-I-L — Voltage (V) leads current (I) in an inductor (L)
> *Why it sticks:* read the word CIVIL as two chunks, CIV and VIL (equivalent to "ELI the ICE man").

### 4.6.7 Power factor and wattless current

**Rules.** P_avg = V_rms I_rms cos φ; cos φ = R/Z is the power factor. Wattless current has cos φ = 0 (pure L or C), so no power is consumed.

**Worked example.** V = 200 V, I = 5 A, φ = 60°: P = 200×5×0.5 = 500 W.

### 4.6.8 Series LCR by phasor diagram

**Rules.** Impedance Z = √(R² + (X_L − X_C)²); tan φ = (X_L − X_C)/R. V = √(V_R² + (V_L − V_C)²).

**Worked example.** R = 3 Ω, X_L = 8 Ω, X_C = 4 Ω: Z = √(9 + 16) = 5 Ω; at 10 V, I = 2 A.

### 4.6.9 Resonance

**Rules.** At resonance X_L = X_C so ω₀ = 1/√(LC), f₀ = 1/(2π√(LC)); Z = R is minimum, current maximum, φ = 0. Quality factor Q = ω₀L/R = (1/R)√(L/C); sharper resonance for larger Q.

**Worked example.** L = 1 mH, C = 10 μF: f₀ = 1/(2π√(10⁻⁸)) = 1592 Hz.

**Common errors**
- Saying the series circuit has maximum impedance at resonance (that holds for parallel).

---

**Unit 4.7 — Power Generation and Transmission**

### 4.7.1 AC and DC generators

**Definition.** A **generator** converts mechanical energy into electrical energy by electromagnetic induction (Fleming's right-hand rule gives direction).

**Key facts**
1. AC generator (alternator): armature coil rotating in a field; slip rings and brushes; e = NBAω sin ωt.
2. DC generator: split-ring commutator makes output unidirectional.
3. Eddy-current and other losses are reduced with laminated cores.

### 4.7.2 Transformers

**Rules.** V_s/V_p = N_s/N_p = I_p/I_s (ideal). Step-up N_s > N_p; step-down N_s < N_p. Efficiency = P_out/P_in.

**Key facts**
1. Works on mutual induction, AC only.
2. Losses: copper (I²R), iron (eddy, hysteresis), flux leakage, humming; reduced by laminated soft-iron core and thick wire.

**Worked example.** 220 V to 11 V with 2000 primary turns: N_s = 100.

### 4.7.3 Domestic and industrial transmission

**Key facts**
1. Power is transmitted at high voltage to reduce I²R loss (P = VI; lower I at higher V).
2. Chain: generating station (11 kV), step-up (132/220/400 kV), grid, step-down (33/11 kV substation), distribution (415 V three-phase / 230 V single-phase).
3. Domestic wiring: live, neutral and earth; fuse/MCB in the live wire.

**Worked example.** 100 kW at 2 kV over 5 Ω line: loss = (50 A)² × 5 = 12.5 kW; at 20 kV, I = 5 A, loss = 125 W.

### 4.7.4 Hydro, chemical, wind and solar sources

**Key facts**
1. Hydro: potential energy of water drives turbines (renewable).
2. Thermal: coal-fired steam turbine; nuclear: fission heat.
3. Chemical: cells and batteries (primary, secondary).
4. Wind: turbine generators in windy regions; solar: photovoltaic cells (direct) and solar thermal.
5. Renewable: hydro, wind, solar, biomass, tidal.

### 4.7.5 Status of electric power in India

> ⚠️ Unverified — figures such as installed capacity and the share of renewables change yearly; check the latest NIOS text or CEA data. In outline, thermal (coal) power dominates the mix, followed by renewables and hydro, with nuclear a small share; distribution losses are significant.

### 4.7.6 Low voltage and load shedding

**Key facts**
1. Low voltage arises when demand exceeds supply or from long lines/overloaded transformers; it harms motors and appliances (use stabiliser).
2. **Load shedding** is deliberate scheduled disconnection to balance supply and demand.
3. Remedies: increase generation, reduce transmission and distribution losses, efficient appliances (LED, star-rated), conservation, renewable sources.

---

## Module 5 — Oscillations and Waves

**Unit 5.1 — Simple Harmonic Motion**

### 5.1.1 Periodic motion — amplitude, period, frequency, phase

**Definition.** **Periodic motion** repeats at regular intervals. **Amplitude** A is the maximum displacement; **period** T is the time for one oscillation; **frequency** f = 1/T (hertz); **angular frequency** ω = 2πf. **Phase** is the argument (ωt + φ) of the sine function that specifies the state of oscillation.

**Key facts**
1. SHM: acceleration a = −ω²x, directed towards the mean position (restoring force F = −kx).
2. x = A sin(ωt + φ); v = ω√(A² − x²); v_max = Aω at the mean position; a_max = Aω² at the extremes.
3. Energy: total E = ½kA² = ½mω²A²; KE = ½k(A² − x²), PE = ½kx²; they are equal at x = ±A/√2.

**Worked example.** x = 0.1 sin(20πt): A = 0.1 m, ω = 20π, f = 10 Hz, T = 0.1 s, v_max = 6.28 m s⁻¹.

**Common errors**
- Calling any periodic motion SHM; SHM needs a linear restoring force.

### 5.1.2 SHM as projection of uniform circular motion

**Key facts**
1. The projection of a particle in uniform circular motion (radius A, angular speed ω) on a diameter performs SHM of amplitude A and angular frequency ω.
2. Reference circle: x = A sin ωt gives v = Aω cos ωt, matching the projected velocity component.

### 5.1.3 Spring and simple pendulum

**Rules.**
- Spring-mass: T = 2π√(m/k). Series springs: 1/k = 1/k₁ + 1/k₂; parallel: k = k₁ + k₂.
- Simple pendulum: T = 2π√(l/g) (small angles, less than about 5-10°); independent of mass and amplitude. Seconds pendulum: T = 2 s, l ≈ 0.994 m.
- Effective g in a lift accelerating up: g + a, so T falls.

**Worked example.** A pendulum of length 1 m on Earth: T = 2π√(1/9.8) = 2.0 s. On the Moon (g/6): T = 2.0 × √6 = 4.9 s.

**Common errors**
- Writing T = 2π√(g/l) or including mass in the pendulum's period.

### 5.1.4 Forced oscillation and resonance

**Definition.** **Free** oscillations occur at the natural frequency; **forced** oscillations occur at the frequency of an external periodic driver; **resonance** is a large amplitude when driving frequency equals natural frequency.

**Key facts**
1. Examples: swing pushed in rhythm; radio tuning; shattering a glass by sound; marching soldiers on a bridge; Tacoma Narrows (wind-induced).
2. Amplitude at resonance is limited only by damping.

### 5.1.5 Damped oscillation (non-mathematical)

**Definition.** In **damped** oscillation, amplitude decays with time because of resistive forces (air, friction) which take away energy.

**Key facts**
1. Energy lost as heat; period slightly increases.
2. Types: under-damped, critically damped (fastest return without oscillating; door closers, shock absorbers), over-damped.
3. Maintained oscillation needs a periodic energy supply (clock escapement).

---

**Unit 5.2 — Elastic Waves**

### 5.2.1 Moving pulse and harmonic waves

**Definition.** A **wave** transfers energy and momentum without bulk transfer of matter. A **pulse** is a single disturbance; a **harmonic wave** is a continuous sinusoidal one: y = A sin(kx − ωt) for travelling in +x with k = 2π/λ.

**Key facts**
1. **Transverse** waves: particle motion ⊥ to propagation (string, light, EM waves), with crests and troughs.
2. **Longitudinal** waves: parallel (sound in air), with compressions and rarefactions.
3. Mechanical waves need a medium; EM waves do not.

> **🧠 Mnemonic — Transverse versus longitudinal**
> **"T is Across, L is Along"**
> T — Transverse: particles move across the direction of wave
> L — Longitudinal: particles move along it
> *Why it sticks:* the first letters pair with the alliteration.

### 5.2.2 Wavelength, frequency, speed relation

**Rules.** v = fλ = λ/T. Frequency is set by the source; speed by the medium; wavelength follows. On entering a new medium f is unchanged. Wave number k = 2π/λ; ω = vk.

**Worked example.** Sound of 340 Hz at 340 m s⁻¹: λ = 1 m. In water (1500 m s⁻¹) same f gives λ = 4.4 m.

### 5.2.3 Waves in a taut string and in gases

**Rules.**
- String: v = √(T/μ) (T tension, μ mass per unit length).
- Gas (Laplace): v = √(γP/ρ) = √(γRT/M); Newton's isothermal value √(P/ρ) was incorrect (~280 m s⁻¹) since compression is adiabatic.
- Liquids/solids: v = √(B/ρ) and √(Y/ρ).
- v ∝ √T (kelvin); about 0.61 m s⁻¹ rise per °C near 0 °C; v₀ = 332 m s⁻¹ at 0 °C. Independent of pressure at constant T.

**Worked example.** Speed of sound in air at 27 °C ≈ 332 × √(300/273) = 348 m s⁻¹.

**Common errors**
- Thinking pressure change alters the speed in a gas at fixed temperature.

### 5.2.4 Phase difference

**Rules.** Phase difference φ = 2π Δx/λ = 2π Δt/T. Path difference of λ gives 2π (in phase); λ/2 gives π (opposite phase).

**Worked example.** Two points 0.25 m apart on a wave of λ = 1 m differ in phase by π/2.

### 5.2.5 Superposition, interference, reflection from a rigid boundary, standing waves and beats

**Definition.** **Superposition:** displacement of a particle is the vector sum of displacements from each wave. **Interference:** redistribution of energy; constructive when path difference = nλ, destructive when (n + ½)λ. **Reflection from a rigid boundary:** a phase change of π (crest becomes trough); from a free boundary no phase change. **Standing waves** arise from two identical waves travelling in opposite directions, with nodes (zero amplitude) and antinodes. **Beats:** periodic rise and fall of loudness when two sources of slightly different frequencies f₁, f₂ superpose; beat frequency = |f₁ − f₂|.

**Key facts**
1. Adjacent nodes are λ/2 apart; node–antinode λ/4.
2. In a standing wave there is no net energy transport.

**Worked example.** Two tuning forks at 256 and 260 Hz give 4 beats per second.

**Common errors**
- Saying energy is destroyed in destructive interference; it is redistributed.

### 5.2.6 Characteristics of sound

**Key facts**
1. **Loudness** depends on intensity and amplitude (decibel scale); **pitch** on frequency; **quality (timbre)** on waveform (overtones present).
2. Audible range 20 Hz to 20 kHz; infrasonic below, ultrasonic above.
3. Speed: air about 340 m s⁻¹, water ~1480 m s⁻¹, steel ~5000 m s⁻¹.
4. Echo needs a reflector ≥ 17 m away (0.1 s persistence of hearing); reverberation is repeated reflection in halls.

> **🧠 Mnemonic — Sound characteristics**
> **"L-P-Q: Loudness–Amplitude, Pitch–Frequency, Quality–Waveform"**
> L — Loudness depends on amplitude/intensity
> P — Pitch depends on frequency
> Q — Quality depends on waveform
> *Why it sticks:* each characteristic pairs with one physical property.

### 5.2.7 Threshold of hearing and intensity

**Rules.** Intensity I = power/area (W m⁻²). Threshold of hearing I₀ = 10⁻¹² W m⁻² at 1 kHz; pain threshold ≈ 1 W m⁻². Sound level β = 10 log₁₀(I/I₀) decibels. Intensity ∝ A² and ∝ 1/r² from a point source.

**Worked example.** I = 10⁻⁶ W m⁻²: β = 10 log₁₀(10⁶) = 60 dB. Doubling intensity adds 3 dB.

### 5.2.8 Shock waves and noise pollution

**Definition.** A **shock wave** forms when a source moves faster than the wave speed in the medium; for a supersonic jet the cone has half-angle with sin θ = v/v_s (1/Mach number). **Mach number** = v_source / v_sound.

**Key facts**
1. Sonic boom is heard as the cone sweeps the ground.
2. **Noise pollution:** unwanted loud sound; limits about 55 dB day (residential), 45 dB night; harms hearing, sleep, causes stress.
3. Control: silencers, sound barriers, trees, regulation of horns and loudspeakers.

### 5.2.9 Resonance column, overtones and harmonics

**Rules.**
- Closed pipe (one end closed): f_n = (2n − 1) v/(4L): only odd harmonics (f, 3f, 5f); fundamental v/4L.
- Open pipe: f_n = n v/(2L): all harmonics (f, 2f, 3f...); fundamental v/2L.
- Resonance column: first resonance L₁ + e = λ/4, second L₂ + e = 3λ/4, so λ = 2(L₂ − L₁) and v = fλ; end correction e = 0.3 d (d diameter).
- String (fixed ends): f_n = n v/(2L).

**Worked example.** Fork 512 Hz, L₁ = 16 cm and L₂ = 49.5 cm: λ = 2×33.5 = 67 cm; v = 512×0.67 = 343 m s⁻¹.

**Common errors**
- Missing end correction in closed-pipe calculations.

> **🧠 Mnemonic — Pipes and harmonics**
> **"Open = All, Closed = Odd"**
> Open pipe — all harmonics
> Closed pipe — odd harmonics only
> *Why it sticks:* rhyme with the pair of words.

### 5.2.10 Doppler effect

**Definition.** The apparent change in frequency of a wave due to relative motion between the source and the observer.

**Rules.** f' = f (v ± v_o)/(v ∓ v_s): take observer moving toward the source as +v_o in the numerator, source moving toward observer as −v_s in the denominator. Approach gives higher pitch, recession lower.

**Worked example.** Ambulance (700 Hz, 30 m s⁻¹) approaches a stationary observer, v = 340: f' = 700 × 340/310 = 768 Hz; receding: 700 × 340/370 = 643 Hz.

**Common errors**
- Assuming the source's real frequency changes; only the perceived value does.
- Applying relative speeds for light; for EM waves Δf/f ≈ v/c (redshift/blueshift).

---

## Module 6 — Optics and Optical Instruments

**Unit 6.1 — Reflection and Refraction**

### 6.1.1 Reflection at spherical mirrors and sign convention

**Definition.** A **concave** mirror converges and a **convex** mirror diverges parallel rays. Terms: pole P, centre of curvature C, radius R, principal focus F, focal length f = R/2.

**Key facts**
1. Laws: incident ray, reflected ray and normal are coplanar; angle of incidence = angle of reflection.
2. **Cartesian sign convention:** distances measured from the pole; along the incident direction positive, opposite negative; heights above the axis positive. Concave: f, R negative; convex: positive.
3. Concave mirror images: object beyond C gives real, inverted, diminished image between F and C; at C real inverted same-size; between C and F real inverted magnified; at F image at infinity; between F and P virtual, erect, magnified. Convex mirror: always virtual, erect, diminished.
4. Uses: concave in shaving, headlights, dentists; convex as rear-view mirrors (wide field).

> **🧠 Mnemonic — Concave mirror image positions**
> **"Beyond C, At C, Between, At F, Inside"**
> Beyond C → small real inverted between F and C
> At C → same size at C
> Between C and F → large, beyond C
> At F → at infinity
> Inside F → virtual, large, erect
> *Why it sticks:* walk the object towards the mirror; the image moves the opposite way and changes from small to large.

### 6.1.2 Mirror formula and numericals

**Rules.** 1/v + 1/u = 1/f; magnification m = −v/u = h'/h.

**Worked example.** A concave mirror f = −15 cm, object at u = −30 cm: 1/v = 1/f − 1/u = −1/15 + 1/30 = −1/30; v = −30 cm (real, at C), m = −1 (inverted, same size).

**Common errors**
- Omitting signs; always insert u and f with signs.

### 6.1.3 Snell's law

**Definition.** Refraction is bending of light at the interface of two media. **Snell's law:** n₁ sin i = n₂ sin r; refractive index n = c/v.

**Key facts**
1. n(air) ≈ 1, water 1.33, glass 1.5, diamond 2.42.
2. Entering a denser medium the ray bends towards the normal; frequency is unchanged, speed and wavelength decrease.
3. Lateral shift through a slab; apparent depth = real depth/n.

**Worked example.** Light in air at 30° enters glass (n = 1.5): sin r = 0.5/1.5 = 0.333, r = 19.5°. A coin under 12 cm of water appears at 12/1.33 = 9 cm.

### 6.1.4 Total internal reflection and applications

**Definition.** When light travels from a denser to a rarer medium at angle of incidence greater than the **critical angle** C, it is totally reflected. sin C = n₂/n₁ = 1/n (for medium to air).

**Key facts**
1. Conditions: denser to rarer, i > C.
2. Applications: optical fibres (core-cladding; communication, endoscopy), prisms in binoculars (right-angle prisms turn rays by 90° or 180°), diamond sparkle (C = 24.4°), mirage, shining of air bubble in water.
3. C for water ≈ 48.6°, glass ≈ 41.8°.

**Worked example.** Glass n = 1.5: C = sin⁻¹(1/1.5) = 41.8°.

### 6.1.5 Refraction at a single curved surface and at lenses

**Rules.** Single spherical surface: n₂/v − n₁/u = (n₂ − n₁)/R. Thin lens formula: 1/v − 1/u = 1/f (note the minus sign, unlike the mirror formula).

**Key facts**
1. Convex lens converges (f positive); concave lens diverges (f negative).
2. A convex lens gives real inverted images for u beyond f and a virtual erect magnified one for u < f; a concave lens always gives virtual, erect, diminished image.

**Worked example.** Convex lens f = 10 cm, object at u = −30 cm: 1/v = 1/10 − 1/30 = 1/15; v = +15 cm; m = v/u = −0.5.

**Common errors**
- Using mirror formula signs for lenses.

### 6.1.6 Lens-maker's formula and magnification

**Rules.** 1/f = (n − 1)(1/R₁ − 1/R₂) (lens in air); in a medium (n_g/n_m − 1). Lens magnification m = v/u = h'/h.

**Worked example.** Biconvex lens n = 1.5, R₁ = +20 cm, R₂ = −20 cm: 1/f = 0.5 × (1/20 + 1/20) = 0.05; f = 20 cm.

### 6.1.7 Power of a lens

**Rules.** P = 1/f in metres (dioptre D); convex lens positive, concave negative. For thin lenses in contact P = P₁ + P₂.

**Worked example.** A lens with f = −50 cm: P = −2 D (myopia correction).

### 6.1.8 Combination of lenses

**Rules.** Lenses in contact: 1/f = 1/f₁ + 1/f₂; total magnification m = m₁ × m₂. Lenses separated by d: 1/f = 1/f₁ + 1/f₂ − d/(f₁f₂).

**Worked example.** +10 cm and −20 cm in contact: 1/f = 1/10 − 1/20 = 1/20; f = +20 cm (P = +5 D).

---

**Unit 6.2 — Dispersion and Scattering**

### 6.2.1 Dispersion through a prism

**Definition.** **Dispersion** is the splitting of white light into its constituent colours since n depends on wavelength (violet bends most, red least).

**Rules.** Prism: A + δ = i + e (deviation δ); at minimum deviation n = sin[(A + δ_m)/2]/sin(A/2); for a small prism δ = (n − 1)A. Angular dispersion = δ_v − δ_r = (n_v − n_r)A; dispersive power ω = (n_v − n_r)/(n_y − 1).

> **🧠 Mnemonic — Spectrum colours**
> **"VIBGYOR"**
> V — Violet
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red
> *Why it sticks:* standard; reading from short to long wavelength (violet bends most).

**Worked example.** Small prism A = 5°, n = 1.5: δ = 0.5×5 = 2.5°.

### 6.2.2 Spectrometer

**Key facts**
1. Parts: collimator (parallel beam), prism table, telescope, circular scale.
2. Uses: measure angle of prism, minimum deviation, hence refractive index; study spectra.
3. Spectra: continuous (hot solids), emission line (excited gases), absorption (cool gas in front of a hot source, e.g. Fraunhofer lines).

### 6.2.3 Spherical and chromatic aberration

**Definition.** **Spherical aberration:** rays far from the axis focus at different points than paraxial rays. **Chromatic aberration:** different colours focus at different points (f_violet < f_red) because n varies with wavelength.

**Key facts**
1. Spherical aberration reduced with stops (diaphragms), plano-convex lens with curved side to the incident beam, parabolic mirrors, combinations.
2. Chromatic aberration reduced with an achromatic doublet (convex crown + concave flint glass): ω₁/f₁ + ω₂/f₂ = 0.

### 6.2.4 Atmospheric scattering

**Definition.** **Rayleigh scattering** intensity ∝ 1/λ⁴ (for particles smaller than wavelength).

**Key facts**
1. Blue sky: shorter wavelengths scattered more.
2. Red sunrise and sunset: long path; blue removed.
3. Clouds white: large droplets scatter all colours (Mie). Danger signals are red since red is scattered least.
4. In space (no atmosphere) the sky is black.

### 6.2.5 Rainbow

**Key facts**
1. Formed by refraction, internal reflection and dispersion in raindrops; observer's back to the Sun.
2. Primary rainbow: one internal reflection, about 42° for red (outer) and 40° for violet (inner); secondary: two reflections, about 51°-54°, colours reversed and fainter.

---

**Unit 6.3 — Electromagnetic Waves**

### 6.3.1 Maxwell's theory

**Key facts**
1. Maxwell's equations unify electricity, magnetism and light. Modification of Ampère's law: a changing electric field produces a magnetic field (**displacement current** I_d = ε₀ dΦ_E/dt).
2. Predicted EM waves with speed c = 1/√(μ₀ε₀) = 3×10⁸ m s⁻¹; Hertz produced them (1888).
3. Charges accelerated emit EM waves.

### 6.3.2 Properties of EM waves

**Key facts**
1. Transverse; E, B and direction of propagation mutually perpendicular; E and B in phase with E₀/B₀ = c.
2. Travel through vacuum at c; carry energy and momentum; not deflected by electric or magnetic fields.
3. In a medium v = c/n.
4. Energy density shared equally between E and B.

### 6.3.3 The EM spectrum

**Key facts**
1. Radio (> 0.1 m): communication; microwaves (1 mm - 0.1 m): radar, ovens, satellite; infrared (700 nm - 1 mm): heating, remote controls, night vision; visible (400-700 nm): vision; ultraviolet (1-400 nm): sterilisation, vitamin D, forgery detection; X-rays (0.01-10 nm): medical imaging, crystallography; gamma rays (< 0.01 nm): cancer treatment, sterilisation.
2. Order of increasing frequency: R M I V U X G.

> **🧠 Mnemonic — EM spectrum (low to high frequency)**
> **"Raj Made Indian Veg Upma, X-tra Good"**
> R — Radio
> M — Microwave
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma
> *Why it sticks:* a sentence in order of increasing frequency/energy and decreasing wavelength. Reverse the order for decreasing frequency.

### 6.3.4 Propagation and applications

**Key facts**
1. Ground waves (< 2 MHz, AM), sky waves via ionosphere reflection (2-30 MHz, shortwave), space waves/line of sight (> 30 MHz, FM, TV, satellite).
2. Range of TV tower height h: d = √(2Rh).
3. Applications: radar, mobile communication, satellite links, GPS, remote sensing.

**Worked example.** TV tower of 100 m: d = √(2×6.4×10⁶×100) = 35.8 km.

---

**Unit 6.4 — Wave Properties of Light**

### 6.4.1 Nature of light

**Key facts**
1. History: Newton's corpuscular theory (explained reflection but gave faster speed in water, wrongly); Huygens' wave theory; Young's interference; Maxwell's EM wave theory; Planck/Einstein quanta (photoelectric effect).
2. Modern: wave-particle duality; speed in vacuum c = 2.998×10⁸ m s⁻¹.
3. Foucault measured speed in water < in air, confirming the wave theory.

### 6.4.2 Huygens' wave theory, reflection and refraction

**Definition.** A **wavefront** is the locus of points in the same phase. **Huygens' principle:** each point on a wavefront is a source of secondary wavelets; the new wavefront is the forward envelope of the wavelets.

**Key facts**
1. Wavefront shapes: point source spherical; far source plane; line source cylindrical.
2. Reflection law (i = r) and Snell's law (sin i/sin r = v₁/v₂ = n₂/n₁) follow from the construction.
3. Wavefront slows in the denser medium and bends toward the normal.

### 6.4.3 Young's double-slit interference

**Rules.**
- Fringe width β = λD/d (D screen distance, d slit separation).
- Bright fringes at y = nλD/d; dark at (n + ½)λD/d.
- Intensity maxima 4I₀, minima 0 for equal sources; I_max/I_min = (√I₁ + √I₂)²/(√I₁ − √I₂)².
- Sustained interference needs coherent sources.

**Worked example.** λ = 600 nm, D = 1 m, d = 1 mm: β = 6×10⁻⁷ × 1/10⁻³ = 0.6 mm.

**Common errors**
- Using slit width rather than slit separation for d.

### 6.4.4 Diffraction (qualitative)

**Key facts**
1. Bending of waves around obstacles or apertures when size is comparable to wavelength.
2. Single slit: central maximum twice as wide as the others; minima at a sin θ = nλ; the angular width 2λ/a.
3. Diffraction differs from interference: all fringes in diffraction have unequal intensity and width.
4. Sound diffracts easily because its wavelength is metres; light needs micron-scale obstacles.

### 6.4.5 Polarisation, polarisation by reflection and everyday applications

**Definition.** **Polarisation** restricts vibrations of the electric vector to a single plane; proves light is transverse. **Brewster's law:** at the polarising angle i_p, tan i_p = n, the reflected ray is completely plane polarised, perpendicular to the refracted ray.

**Key facts**
1. **Malus' law:** I = I₀ cos²θ for a polariser followed by an analyser. Unpolarised light through a polariser: intensity halves.
2. Polaroids made from aligned long-chain molecules; used in sunglasses (cut glare), 3D cinema, LCD displays, photographic filters, stress analysis.
3. Sound (longitudinal) cannot be polarised.

**Worked example.** i_p for glass (n = 1.5): tan⁻¹1.5 = 56.3°. Polarised light of I₀ through an analyser at 60°: I = I₀/4.

---

**Unit 6.5 — Optical Instruments**

### 6.5.1 Compound microscope and magnifying power

**Key facts**
1. Two convex lenses: objective (short f, small aperture) and eyepiece; object just outside f_o, the intermediate image falls within f_e.
2. Magnifying power (final image at D = 25 cm): M = (v_o/u_o)(1 + D/f_e) ≈ (L/f_o)(1 + D/f_e) where L is tube length. Final image at infinity: M = (L/f_o)(D/f_e).
3. A simple microscope has M = 1 + D/f (image at near point) or D/f (at infinity).

**Worked example.** f_o = 1 cm, f_e = 5 cm, L = 20 cm: M = 20 × (1 + 5) = 120 (final image at 25 cm).

### 6.5.2 Astronomical (Newtonian reflector) and terrestrial telescopes

**Key facts**
1. Refracting astronomical: objective (large f_o and aperture) and eyepiece; normal adjustment: M = f_o/f_e, length f_o + f_e; final image inverted.
2. Newtonian reflector: parabolic concave primary mirror and a plane secondary at 45° send light to a side eyepiece; no chromatic aberration; larger apertures; Hubble and large observatory telescopes are reflectors.
3. Terrestrial telescope: adds an erecting lens (or prisms in binoculars) to give an erect image; length f_o + 4f + f_e.

**Worked example.** f_o = 100 cm, f_e = 2.5 cm: M = 40, tube length 102.5 cm.

### 6.5.3 Rayleigh's criterion

**Definition.** Two point sources are just resolved when the central maximum of the diffraction pattern of one coincides with the first minimum of the other: minimum angle dθ = 1.22 λ/D (D aperture).

### 6.5.4 Resolving power of the eye, telescope and microscope

**Rules.**
- Telescope: R.P. = 1/dθ = D/(1.22λ); larger aperture improves resolution.
- Microscope: smallest separation d = 1.22λ/(2 n sin θ); R.P. = 2n sin θ/(1.22λ) (n sin θ numerical aperture); shorter wavelength improves resolution.
- Human eye: limit about 1 arcminute (≈ 3×10⁻⁴ rad); pupil diameter ~2-3 mm.

**Common errors**
- Confusing magnifying power (size of image) with resolving power (ability to separate close objects).

---

## Module 7 — Atoms and Nuclei

**Unit 7.1 — Structure of Atom**

### 7.1.1 Alpha-particle scattering and Rutherford's model

**Definition.** In the Geiger–Marsden experiment, α-particles were fired at thin gold foil.

**Key facts**
1. Observations: most pass straight; a few deflect at large angles; about 1 in 8000 (10⁴) rebounds back.
2. Conclusions: atom is mostly empty; positive charge and nearly all mass are concentrated in a tiny **nucleus** (~10⁻¹⁵ m, atom ~10⁻¹⁰ m); electrons orbit it.
3. Impact parameter b = 0 gives head-on, distance of closest approach r₀ = 2Ze²/(4πε₀ K).
4. Limitations: an orbiting (accelerated) electron should radiate and spiral into the nucleus; it cannot explain line spectra.

**Worked example.** α-particle (K = 5 MeV) on gold (Z = 79): r₀ = 9×10⁹ × 2×79×(1.6×10⁻¹⁹)²/(5×1.6×10⁻¹³) = 4.5×10⁻¹⁴ m.

### 7.1.2 Bohr model and energy levels in eV

**Definition.** **Bohr's postulates:** (1) electrons move in stable circular orbits without radiating; (2) allowed orbits have angular momentum mvr = nh/2π; (3) radiation is emitted or absorbed when an electron jumps between orbits: hf = E_i − E_f.

**Rules.**
- Radius r_n = 0.529 n² Å (n²a₀); speed v_n = 2.19×10⁶/n m s⁻¹.
- Energy E_n = −13.6/n² eV (for hydrogen; Z² for hydrogen-like ions); ground state −13.6 eV; ionisation energy 13.6 eV.
- 1 eV = 1.6×10⁻¹⁹ J.

**Worked example.** E₂ = −13.6/4 = −3.4 eV; excitation from n = 1 to 2 needs 10.2 eV.

**Common errors**
- Dropping the negative sign; bound states have negative energy.

### 7.1.3 Hydrogen spectrum

**Rules.** 1/λ = R(1/n_f² − 1/n_i²), Rydberg constant R = 1.097×10⁷ m⁻¹.

**Key facts**
1. Lyman (n_f = 1, UV), Balmer (n_f = 2, visible; Hα 656 nm), Paschen (3, IR), Brackett (4, IR), Pfund (5, IR).
2. Series limit (n_i = ∞): Lyman 91 nm; Balmer 365 nm.
3. Number of lines from level n to ground: n(n − 1)/2.

**Worked example.** Balmer Hα (n = 3 → 2): 1/λ = 1.097×10⁷(1/4 − 1/9) = 1.097×10⁷ × 5/36; λ = 656 nm.

> **🧠 Mnemonic — Hydrogen series (n_f = 1 to 5)**
> **"Little Boys Play Basketball Passionately" (Lyman, Balmer, Paschen, Brackett, Pfund)**
> L — Lyman, UV, n = 1
> B — Balmer, visible, n = 2
> P — Paschen, IR, n = 3
> B — Brackett, IR, n = 4
> P — Pfund, IR, n = 5
> *Why it sticks:* initials follow n = 1, 2, 3, 4, 5.

---

**Unit 7.2 — Photoelectric Effect and Matter Waves**

### 7.2.1 Emission of electrons

**Key facts**
1. Ways to free electrons from a metal: thermionic (heating), field emission (strong field), photoelectric emission (light), secondary emission (electron impact).
2. **Work function** φ: the minimum energy to remove an electron (a few eV, e.g. Cs 2.1 eV, Na 2.3 eV, Cu 4.7 eV).

### 7.2.2 Photoelectric effect and its explanation

**Definition.** Emission of electrons from a metal surface when light of sufficient frequency falls on it.

**Rules.** **Einstein's equation:** hf = φ + K_max, so K_max = hf − φ = h(f − f₀); eV₀ = K_max (stopping potential). Threshold frequency f₀ = φ/h. Photon energy E = hf = hc/λ = 1240/λ(nm) eV.

**Key facts**
1. K_max depends on frequency, not intensity; saturation current ∝ intensity (for f > f₀).
2. No time lag (≤ 10⁻⁹ s); no emission below f₀ however intense the light.
3. The wave theory failed on these three; the photon (quantum) picture explains them.
4. V₀–f graph: straight line, slope h/e, intercept f₀.

**Worked example.** UV of 200 nm on a metal with φ = 4.2 eV: E = 1240/200 = 6.2 eV; K_max = 2.0 eV; V₀ = 2.0 V.

**Common errors**
- Thinking brighter light raises the electron's energy; it raises their number.

### 7.2.3 Photocell and applications

**Key facts**
1. Photocell: evacuated glass bulb with a photosensitive cathode and a collecting anode; current flows on illumination.
2. Applications: automatic doors, burglar alarms, street-light switches, light meters, sound-film reproduction, counting devices, smoke alarms.

### 7.2.4 de Broglie waves

**Definition.** Matter has wave nature, wavelength λ = h/p = h/mv.

**Rules.** For an electron accelerated through V volts: λ = 12.27/√V Å (150/V)^½ Å. For a particle with KE K: λ = h/√(2mK).

**Worked example.** Electron at 100 V: λ = 12.27/10 = 1.227 Å. A 0.1 kg ball at 10 m s⁻¹: λ = 6.6×10⁻³⁴ m (unobservable).

**Common errors**
- Applying de Broglie wavelength to macroscopic objects as observable.

### 7.2.5 Davisson–Germer experiment

**Key facts**
1. Electrons from a heated filament, accelerated by 54 V, scatter off a nickel crystal; a maximum of intensity appears at 50° scattering angle.
2. The Bragg condition gives λ = 1.65 Å, matching de Broglie's λ = 12.27/√54 = 1.67 Å, confirming electron wave nature.
3. G. P. Thomson also observed electron diffraction; basis of the electron microscope.

---

**Unit 7.3 — Nuclei and Radioactivity**

### 7.3.1 Atomic mass unit, mass number, nuclear size

**Definition.** **1 u** = 1/12 of the mass of a ¹²C atom = 1.66×10⁻²⁷ kg = 931.5 MeV/c². **Mass number** A = Z + N (protons plus neutrons); Z is the atomic number.

**Rules.** Nuclear radius R = R₀A^(1/3), R₀ ≈ 1.2 fm (1 fm = 10⁻¹⁵ m). Density ≈ 2.3×10¹⁷ kg m⁻³, the same for all nuclei.

**Worked example.** R of ²⁷Al: 1.2 × 3 = 3.6 fm.

### 7.3.2 Isotopes and neutrons

**Definition.** **Isotopes** have the same Z but different A (¹H, ²H, ³H); **isobars** same A; **isotones** same N.

**Key facts**
1. Neutron discovered by Chadwick (1932): neutral, mass 1.0087 u; free neutron decays with half-life ~10.3 min.
2. The nuclear force is strong, short-range (~fm), charge-independent and attractive.

### 7.3.3 Mass–energy equivalence

**Rules.** E = mc² (Einstein). 1 u ↔ 931.5 MeV. Mass is a form of energy.

**Worked example.** Annihilating 1 g of matter gives 10⁻³ × 9×10¹⁶ = 9×10¹³ J.

### 7.3.4 Mass defect and binding-energy curve

**Definition.** **Mass defect** Δm = [Zm_p + (A − Z)m_n] − M_nucleus; **binding energy** B.E. = Δm × 931.5 MeV; binding energy per nucleon = B.E./A.

**Key facts**
1. Curve rises steeply for light nuclei, peaks near ⁵⁶Fe (~8.8 MeV per nucleon), and falls slowly to ~7.6 MeV for U.
2. Fusion of light nuclei and fission of heavy nuclei both move towards the peak and release energy.
3. ⁴He has high B.E. per nucleon (7.07 MeV), a very stable "alpha" nucleus.

**Worked example.** Deuteron: m_p + m_n − m_d = 1.00728 + 1.00866 − 2.01355 = 0.00239 u = 2.23 MeV, i.e. 1.11 MeV per nucleon.

### 7.3.5 α, β decay and γ emission

**Key facts**
1. α-decay: ᴬ_ZX → ᴬ⁻⁴_(Z−2)Y + ⁴₂He (Z falls by 2, A by 4). Strongly ionising, least penetrating (stopped by paper).
2. β⁻-decay: n → p + e⁻ + antineutrino; Z increases by 1, A unchanged. β⁺: p → n + e⁺ + neutrino. Continuous β spectrum led to the neutrino. Moderate ionisation and penetration (stopped by thin aluminium).
3. γ emission: nucleus de-excites from an excited state; no change in Z or A; weakly ionising, most penetrating (stopped by thick lead).
4. Conservation of charge, mass number, energy and momentum.

**Worked example.** ²³⁸₉₂U → α → ²³⁴₉₀Th → β⁻ → ²³⁴₉₁Pa.

> **🧠 Mnemonic — Penetrating power of radiations**
> **"Alpha Always Paper, Beta Barely Aluminium, Gamma Goes Lead"**
> α — stopped by paper
> β — stopped by aluminium sheet
> γ — needs thick lead
> *Why it sticks:* alliteration pairs each radiation with its shield.

### 7.3.6 Half-life and decay constant

**Rules.** Activity A = −dN/dt = λN. N = N₀e^(−λt); half-life T½ = 0.693/λ; mean life τ = 1/λ = 1.44 T½. After n half-lives N = N₀/2ⁿ. Units: becquerel (1 decay s⁻¹); curie = 3.7×10¹⁰ Bq.

**Worked example.** T½ = 10 days; sample falls from 80 g to 10 g in 3 half-lives = 30 days.

**Common errors**
- Thinking all nuclei decay after two half-lives; each half-life halves what remains.

### 7.3.7 Carbon dating, medical and agricultural applications

**Key facts**
1. **Carbon dating:** living things hold ¹⁴C/¹²C at atmospheric ratio; after death ¹⁴C (T½ = 5730 y) decays; age t = (T½/0.693) ln(N₀/N). Used for ages up to ~50,000 years. Uranium-lead and potassium-argon dating for rocks.
2. Medical: ⁶⁰Co γ-rays for cancer; ¹³¹I for thyroid; ⁹⁹ᵐTc tracers; PET and sterilisation of instruments.
3. Agriculture: ³²P tracer in fertiliser uptake; gamma irradiation to preserve food and induce crop mutations; pest control by sterile males.

**Worked example.** A fossil with one quarter of the original ¹⁴C is 2 × 5730 = 11,460 years old.

---

**Unit 7.4 — Fission and Fusion**

### 7.4.1 Fission and fusion reactions

**Definition.** **Fission:** a heavy nucleus splits into two medium fragments, e.g. ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + ~200 MeV. **Fusion:** light nuclei combine into a heavier one, e.g. ²H + ³H → ⁴He + n + 17.6 MeV.

**Key facts**
1. Fission releases about 0.9 MeV per nucleon; fusion about 3.5 MeV per nucleon of fuel.
2. Chain reaction: each fission releases neutrons causing further fissions; controlled (reactor) or uncontrolled (bomb); the multiplication factor k = 1 for steady operation.
3. Fusion needs ~10⁷-10⁸ K to overcome Coulomb repulsion (thermonuclear).

**Common errors**
- Saying fusion produces radioactive waste at the scale of fission; it produces far less.

### 7.4.2 Energy in stars

**Key facts**
1. Stars are powered by fusion. In the Sun the proton–proton chain: 4¹H → ⁴He + 2e⁺ + 2ν + 26.7 MeV.
2. Heavier stars use the carbon–nitrogen cycle.
3. The Sun converts about 4×10⁹ kg of mass per second to energy.

### 7.4.3 Nuclear reactors

**Key facts**
1. Components: fuel (enriched U-235 or natural uranium), **moderator** (heavy water, graphite, light water; slows neutrons), **control rods** (cadmium, boron; absorb neutrons), **coolant** (water, liquid sodium, heavy water), shielding (concrete).
2. India's three-stage programme: natural-uranium pressurised heavy water reactors (PHWR), fast breeder reactors (plutonium), thorium-U-233 thermal breeders.

> ⚠️ Unverified — details of reactor-site lists and capacity are not given here; check current DAE/NPCIL data.

> **🧠 Mnemonic — Reactor parts**
> **"F-M-C-C: Fuel, Moderator, Control rods, Coolant"**
> F — Fuel: fissile material
> M — Moderator: slows neutrons
> C — Control rods: absorb neutrons
> C — Coolant: carries heat away
> *Why it sticks:* the four letters give the four basic parts in working order.

### 7.4.4 Peaceful and destructive applications

**Key facts**
1. Peaceful: electricity, research reactors, radioisotope production for medicine, industry (thickness gauges), agriculture, food irradiation, space probes (RTGs).
2. Destructive: **atom bomb** (uncontrolled fission, critical mass), **hydrogen bomb** (fusion triggered by a fission bomb).
3. Hiroshima and Nagasaki (1945) show devastating effects.

### 7.4.5 Nuclear pollution

**Key facts**
1. Sources: nuclear power waste, weapons tests, accidents (Chernobyl 1986, Fukushima 2011), medical and industrial sources.
2. Effects: radiation sickness, cancer, genetic mutations, contaminated soil and water.
3. Control: safe design, containment, vitrified waste in deep geological storage, regulation (AERB in India), shielding and protection.

---

## Module 8 — Semiconductors and their Applications

**Unit 8.1 — Basics of Semiconductors**

### 8.1.1 Energy bands in solids

**Definition.** In a solid, the discrete atomic levels broaden into **bands**: the **valence band** (filled by valence electrons), the **conduction band** (free electrons), and the **forbidden gap** E_g between them.

**Key facts**
1. Conductors: bands overlap or the conduction band is partly filled (E_g = 0).
2. Semiconductors: small gap (Ge 0.67 eV, Si 1.1 eV).
3. Insulators: large gap (> 3 eV; diamond ~5.4 eV).

### 8.1.2 Conductors, insulators, semiconductors by conductivity

**Key facts**
1. Resistivity: conductors 10⁻⁸-10⁻⁵ Ω m; semiconductors 10⁻⁵-10⁶ Ω m; insulators > 10⁸ Ω m.
2. Conductors' resistance rises with T; semiconductors' falls (negative temperature coefficient) as more carriers are freed.
3. At 0 K a pure semiconductor behaves as an insulator.

> **🧠 Mnemonic — Band gap ordering**
> **"C is Close, S is Short, I is Isolated"**
> C — Conductor: bands overlap (zero gap)
> S — Semiconductor: small gap (about 1 eV)
> I — Insulator: large gap (several eV)
> *Why it sticks:* the gap grows in the order C, S, I.

### 8.1.3 Holes and electrons

**Definition.** When a covalent bond breaks, a free **electron** (negative carrier) and an empty state, a **hole** (effectively a positive carrier) are created in pairs.

**Key facts**
1. Holes move opposite to electrons under an electric field; hole mobility is less than electron mobility.
2. Current I = I_e + I_h.

### 8.1.4 Conductivity of semiconductors

**Rules.** σ = e(n_e μ_e + n_h μ_h). In an intrinsic semiconductor n_e = n_h = n_i. Conductivity increases with temperature and doping.

**Worked example.** For Si with n_i = 1.5×10¹⁶ m⁻³: σ is very small, which is why pure Si is a poor conductor at room temperature.

### 8.1.5 Intrinsic and extrinsic

**Definition.** **Intrinsic** semiconductor: pure (Si, Ge); n_e = n_h. **Extrinsic**: doped with a trace of impurity (1 in 10⁶ - 10⁸) to increase conductivity.

**Key facts**
1. Mass-action law: n_e n_h = n_i².
2. Doping increases conductivity enormously but the crystal stays electrically neutral.

### 8.1.6 p-type and n-type

**Definition.** **n-type:** Si/Ge doped with pentavalent atoms (P, As, Sb) giving extra free electrons; majority carriers electrons, minority holes. **p-type:** doped with trivalent atoms (B, Al, Ga, In) giving holes; majority carriers holes.

**Key facts**
1. n-type: donor level just below the conduction band; p-type: acceptor level just above the valence band.
2. Both are electrically neutral.

> **🧠 Mnemonic — Dopants**
> **"Pent-Negative, Tri-Positive"**
> Pentavalent (5) → n-type (extra electrons, negative carriers)
> Trivalent (3) → p-type (holes, positive carriers)
> *Why it sticks:* P-entavalent gives N; T-rivalent gives P (swap letters to remember).

---

**Unit 8.2 — Semiconductor Devices**

### 8.2.1 pn-junction diode and its characteristics

**Definition.** A **pn junction** forms when p-type and n-type are joined; diffusion creates a **depletion region** with a **barrier potential** (Si 0.7 V, Ge 0.3 V).

**Key facts**
1. **Forward bias:** p to positive terminal; depletion region narrows; current flows after the knee voltage (exponential rise).
2. **Reverse bias:** depletion region widens; only a tiny leakage (minority) current (μA); breakdown at a large reverse voltage.
3. Dynamic resistance r = ΔV/ΔI; rectifies because it conducts mainly in one direction.

**Common errors**
- Saying the junction is charged; it is neutral overall, with a depletion layer of immobile ions.

### 8.2.2 Types of diode

**Key facts**
1. **Zener diode:** heavily doped, works in reverse breakdown; used for voltage regulation.
2. **LED:** light-emitting diode (forward-biased; GaAs, GaP) converts electrical energy to light; low power, long life.
3. **Photodiode:** reverse-biased; current rises with light; used in detectors and optical communication.
4. **Solar cell:** unbiased photovoltaic junction, converts light into electricity.

### 8.2.3 pnp and npn transistors

**Definition.** A **transistor** has three regions: **emitter** (heavily doped, supplies carriers), **base** (thin, lightly doped), **collector** (larger area, collects carriers).

**Key facts**
1. npn: arrow on emitter points outward; pnp: arrow points inward.
2. Operation (active): emitter–base forward biased and collector–base reverse biased.
3. I_E = I_B + I_C; α = I_C/I_E (<1, ~0.95-0.99); β = I_C/I_B (~50-200); β = α/(1 − α).

**Worked example.** I_B = 20 μA, β = 100: I_C = 2 mA; I_E = 2.02 mA.

> **🧠 Mnemonic — Arrow direction in transistor symbols**
> **"npn: Not Pointing iN, pnp: Pointing iN Proudly"**
> npn — the emitter arrow points out
> pnp — the emitter arrow points in
> *Why it sticks:* the arrow follows the conventional current from p toward n.

### 8.2.4 Transistor characteristic curves

**Key facts**
1. Common-emitter **input** characteristic: I_B versus V_BE at fixed V_CE (diode-like); input resistance r_i = ΔV_BE/ΔI_B.
2. **Output** characteristic: I_C versus V_CE at fixed I_B; flat in the active region; output resistance r_o = ΔV_CE/ΔI_C.
3. **Transfer**: I_C versus I_B; current gain β = ΔI_C/ΔI_B.
4. Regions: cut-off (I_B = 0), active (amplification), saturation (switch ON).

---

**Unit 8.3 — Applications**

### 8.3.1 Diode as rectifier

**Definition.** A **rectifier** converts AC into DC.

**Key facts**
1. Half-wave: one diode conducts in positive half cycles; output frequency = input; efficiency ≈ 40.6%; ripple factor 1.21.
2. Full-wave: two diodes with centre-tapped transformer, or bridge of four diodes; output frequency = twice the input; efficiency ≈ 81.2%.
3. Smoothing: a capacitor filter (or LC / π filter) reduces ripples.

**Worked example.** For 50 Hz mains the full-wave rectifier ripple frequency is 100 Hz and half-wave 50 Hz.

### 8.3.2 Transistor as common-emitter amplifier

**Key facts**
1. Input between base-emitter, output across load R_L in collector circuit; emitter common to both.
2. Voltage gain A_v = −β R_L/r_i; the output is **180° out of phase** with the input.
3. Power gain = current gain × voltage gain; energy for extra power comes from the DC supply.
4. Biasing fixes the operating point in the active region (otherwise distortion).

**Worked example.** β = 100, R_L = 4 kΩ, r_i = 1 kΩ: A_v = −400.

### 8.3.3 Transistor as a switch

**Key facts**
1. Cut-off (V_in low): transistor OFF, V_out ≈ V_CC.
2. Saturation (V_in high): transistor ON, V_out ≈ 0.2 V.
3. Used in digital circuits, relays, automatic lights; basis of the CE inverter (NOT gate).

### 8.3.4 Logic gates — OR, AND, NOT, NAND, NOR, and their realisation

**Key facts**
1. **OR:** Y = A + B (output 1 if any input 1). **AND:** Y = A·B (1 only if all inputs 1). **NOT:** Y = Ā. **NAND:** Y = (AB)′; **NOR:** Y = (A + B)′.
2. Truth tables for inputs (A, B) = 00, 01, 10, 11: OR 0,1,1,1; AND 0,0,0,1; NAND 1,1,1,0; NOR 1,0,0,0; NOT: 0→1, 1→0.
3. NAND and NOR are **universal gates**: NOT = NAND with joined inputs; AND = NAND followed by NAND-as-NOT; OR = NAND of inverted inputs (de Morgan: A + B = (Ā·B̄)′).
4. Realisation: OR/AND by diodes and a resistor; NOT by a transistor in CE switch mode; NAND/NOR by combining.

**Worked example.** Make an OR gate from NAND gates: invert A and B (NAND with inputs tied) and feed to a NAND; for A = 1, B = 0: inverted 0,1; NAND(0,1) = 1, matching OR.

**Common errors**
- Mixing the NAND and NOR outputs (NAND is 0 only when all inputs are 1).

> **🧠 Mnemonic — Gate behaviour**
> **"AND = All, OR = Any; N = Not (flip it)"**
> AND — output 1 only if All inputs 1
> OR — output 1 if Any input 1
> NAND/NOR — the same followed by NOT
> *Why it sticks:* the pairs "All" and "Any" decode the two basic gates and the N prefix flips them.

---

## Optional Module A — Astrophysics

> ⚠️ Unverified — the parent syllabus lists only the module titles for the four optional modules (choose one, 10 marks), not their sub-topics. The headings below outline standard topics for each module and should be aligned with the current NIOS optional-module booklet.

### A.1 Stars and stellar evolution

**Key facts**
1. Distance units: astronomical unit (1.5×10¹¹ m), light-year (9.46×10¹⁵ m), parsec (3.26 ly).
2. Stars are born in nebulae, shine by fusion, and evolve by mass: low-mass stars become white dwarfs; high-mass ones explode as supernovae leaving neutron stars or black holes. Chandrasekhar limit 1.4 solar masses.
3. Spectral classes O B A F G K M (hot to cool); Hertzsprung–Russell diagram plots luminosity versus temperature; the Sun is a G star on the main sequence.

> **🧠 Mnemonic — Spectral classes**
> **"Oh Be A Fine Girl, Kiss Me"**
> O, B, A, F, G, K, M — hottest to coolest
> *Why it sticks:* standard astronomy sentence.

### A.2 Galaxies and the universe

**Key facts**
1. The Milky Way is a spiral galaxy (~10¹¹ stars); the Universe is expanding (Hubble's law v = H₀d), supporting the Big Bang (~13.8 billion years ago); evidence includes the cosmic microwave background.
2. Telescopes in radio, optical, X-ray and other bands are used in observational astronomy; India's GMRT and ISRO's AstroSat are examples.

---

## Optional Module B — Electronics in Daily Life

> ⚠️ Unverified — sub-topics are not given in the parent syllabus; this outline is based on standard content for such a module.

### B.1 Electronic components and circuits

**Key facts**
1. Passive: resistor, capacitor, inductor. Active: diode, transistor, IC.
2. Power supplies: transformer, rectifier, filter, regulator. Oscillators and amplifiers.
3. Sensors and transducers: LDR, thermistor, microphone, loudspeaker.

### B.2 Communication and consumer devices

**Key facts**
1. Modulation (AM, FM) puts audio on a carrier wave; antenna, demodulator.
2. Everyday devices: radio, TV, mobile phone, remote controls, digital clocks, microcontrollers, and logic-gate-based alarms.
3. Safety: earthing, fuses, MCBs and e-waste disposal.

---

## Optional Module C — Photography and Video-Audiography

> ⚠️ Unverified — sub-topics are not given in the parent syllabus; this outline is based on standard content for such a module.

### C.1 Camera, exposure and image formation

**Key facts**
1. A camera forms a real, inverted image on film or sensor through a convex lens; focusing moves the lens.
2. Exposure is set by aperture (f-number N = f/D), shutter speed and sensitivity (ISO); smaller f-number means larger aperture; each full stop doubles light.
3. Depth of field increases with smaller aperture; digital sensors (CCD/CMOS) record pixels.

> **🧠 Mnemonic — Exposure triangle**
> **"A-S-I: Aperture, Shutter, ISO"**
> A — Aperture: how wide the lens opens
> S — Shutter speed: how long it stays open
> I — ISO: how sensitive the sensor is
> *Why it sticks:* the three controls spell "ASI".

### C.2 Video and audio recording

**Key facts**
1. Video: frames per second (24, 25, 30), resolution (HD, 4K), persistence of vision.
2. Audio: microphone converts sound to electrical signal; sampling and bit-depth in digital recording; speakers reproduce.
3. Editing, storage and compression (JPEG, MP3, MPEG).

---

## Optional Module D — Physics in Medical Sciences

> ⚠️ Unverified — sub-topics are not given in the parent syllabus; this outline is based on standard content for such a module.

### D.1 Diagnostic physics

**Key facts**
1. X-rays and CT scans (differential absorption); ultrasound imaging (echo of high-frequency sound); MRI (nuclear magnetic resonance); ECG/EEG record electrical activity; endoscopy (total internal reflection in optical fibres).
2. Radioisotope tracers and PET/gamma cameras.

### D.2 Therapeutic physics and safety

**Key facts**
1. Radiotherapy (⁶⁰Co, linear accelerators); laser surgery; lithotripsy (shock waves); ultrasound therapy; pacemakers.
2. Radiation safety: time, distance, shielding; units gray (absorbed dose) and sievert (equivalent dose).

> **🧠 Mnemonic — Radiation protection**
> **"T-D-S: Time, Distance, Shielding"**
> T — minimise exposure Time
> D — maximise Distance from the source
> S — use Shielding (lead)
> *Why it sticks:* three letters, three protective actions.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Seven SI base quantities | Lazy Mice Take Cheese And Keep Lighting | L — Length (metre); M — Mass (kilogram); T — Time (second); C — electric Current (ampere); A — Amount of substance (mole); K — Kelvin (temperature); L — Luminous intensity (candela) |
| 2 | Trigonometric ratios | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 3 | Three equations of motion | VUAT, SUTAT, VUAS | V U A T — v = u + at; S U T A T — s = ut + ½at²; V U A S — v² = u² + 2as |
| 4 | Newton's three laws | I F R | I — Inertia (first law); F — F = ma (second law); R — Reaction equal and opposite (third law) |
| 5 | Projectile formulas | T-H-R: Two sin, Half, Rsin2 | T — 2u sin θ / g; H — u² sin²θ / 2g; R — u² sin 2θ / g |
| 6 | Kepler's laws | O-A-P: Orbit, Area, Period | O — Orbit is an ellipse (law 1); A — equal Areas in equal times (law 2); P — Period squared ∝ distance cubed (law 3) |
| 7 | Moments of inertia (axis through centre) | Ring Rules One, Disc Dines Half, Sphere Strains Two-Fifths | Ring — MR²; Disc — ½ MR²; Solid Sphere — (2/5) MR² |
| 8 | Three moduli | Y-B-R: Young Lengthens, Bulk Squeezes, Rigidity Shears | Y — Young's modulus: change in length; B — Bulk modulus: change in volume; R — Rigidity modulus: change in shape (shear) |
| 9 | Gas laws and what is fixed | BCG: Boyle-T, Charles-P, Gay-Lussac-V | B — Boyle: temperature constant, P ∝ 1/V; C — Charles: pressure constant, V ∝ T; G — Gay-Lussac: volume constant, P ∝ T |
| 10 | γ values | Mono 5/3, Di 7/5, Poly 4/3 | Mono — 1.67; Di — 1.40; Poly — 1.33 |
| 11 | Process constants | Iso = same: T, P, V | Isothermal — T same; Isobaric — P same; Isochoric — V same; Adiabatic — Q (heat) zero |
| 12 | Carnot cycle steps | I A I A: Iso-Adia-Iso-Adia | I — Isothermal expansion; A — Adiabatic expansion; I — Isothermal compression; A — Adiabatic compression |
| 13 | Modes of heat transfer | CCR: Contact, Currents, Rays | C — Conduction through contact; C — Convection by currents; R — Radiation by rays |
| 14 | Gauss results by geometry | Point 1/r², Line 1/r, Sheet constant | Point charge — E ∝ 1/r²; Line charge — E ∝ 1/r; Sheet — E independent of r |
| 15 | Capacitor vs resistor combinations | C is the opposite of R | Capacitors in parallel add (C = C₁ + C₂); Capacitors in series use reciprocals; Resistors do the reverse |
| 16 | Resistor colour code | B B ROY of Great Britain had a Very Good Wife | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 17 | Thermoelectric effects | S-P-T: Seebeck Starts (heat gives emf), Peltier Pushes (current gives heat), Thomson Travels (heat along one wire) | S — Seebeck: temperature difference produces emf; P — Peltier: current produces heating/cooling at junction; T — Thomson: heating/cooling along a single wire |
| 18 | Fleming's left-hand rule (motor) | FCT | F — Forefinger: magnetic Field; C — Centre (middle) finger: Current; T — Thumb: Thrust (motion of the wire) |
| 19 | Elements of Earth's magnetism | D-D-H: Declination, Dip, Horizontal | D — Declination; D — Dip (inclination); H — Horizontal component |
| 20 | Dia, Para, Ferro | Dia Departs, Para Pulls a little, Ferro Fetches | Dia — repelled; Para — weakly attracted; Ferro — strongly attracted |
| 21 | Phase in L and C | CIVIL | C-I-V — in a Capacitor, current (I) leads voltage (V); V-I-L — Voltage (V) leads current (I) in an inductor (L) |
| 22 | Transverse versus longitudinal | T is Across, L is Along | T — Transverse: particles move across the direction of wave; L — Longitudinal: particles move along it |
| 23 | Sound characteristics | L-P-Q: Loudness–Amplitude, Pitch–Frequency, Quality–Waveform | L — Loudness depends on amplitude/intensity; P — Pitch depends on frequency; Q — Quality depends on waveform |
| 24 | Pipes and harmonics | Open = All, Closed = Odd | Open pipe — all harmonics; Closed pipe — odd harmonics only |
| 25 | Concave mirror image positions | Beyond C, At C, Between, At F, Inside | Beyond C → small real inverted between F and C; At C → same size at C; Between C and F → large, beyond C; At F → at infinity; Inside F → virtual, large, erect |
| 26 | Spectrum colours | VIBGYOR | V — Violet; I — Indigo; B — Blue; G — Green; Y — Yellow; O — Orange; R — Red |
| 27 | EM spectrum (low to high frequency) | Raj Made Indian Veg Upma, X-tra Good | R — Radio; M — Microwave; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma |
| 28 | Hydrogen series (n_f = 1 to 5) | Little Boys Play Basketball Passionately" (Lyman, Balmer, Paschen, Brackett, Pfund) | L — Lyman, UV, n = 1; B — Balmer, visible, n = 2; P — Paschen, IR, n = 3; B — Brackett, IR, n = 4; P — Pfund, IR, n = 5 |
| 29 | Penetrating power of radiations | Alpha Always Paper, Beta Barely Aluminium, Gamma Goes Lead | α — stopped by paper; β — stopped by aluminium sheet; γ — needs thick lead |
| 30 | Reactor parts | F-M-C-C: Fuel, Moderator, Control rods, Coolant | F — Fuel: fissile material; M — Moderator: slows neutrons; C — Control rods: absorb neutrons; C — Coolant: carries heat away |
| 31 | Band gap ordering | C is Close, S is Short, I is Isolated | C — Conductor: bands overlap (zero gap); S — Semiconductor: small gap (about 1 eV); I — Insulator: large gap (several eV) |
| 32 | Dopants | Pent-Negative, Tri-Positive | Pentavalent (5) → n-type (extra electrons, negative carriers); Trivalent (3) → p-type (holes, positive carriers) |
| 33 | Arrow direction in transistor symbols | npn: Not Pointing iN, pnp: Pointing iN Proudly | npn — the emitter arrow points out; pnp — the emitter arrow points in |
| 34 | Gate behaviour | AND = All, OR = Any; N = Not (flip it) | AND — output 1 only if All inputs 1; OR — output 1 if Any input 1; NAND/NOR — the same followed by NOT |
| 35 | Spectral classes | Oh Be A Fine Girl, Kiss Me | O, B, A, F, G, K, M — hottest to coolest |
| 36 | Exposure triangle | A-S-I: Aperture, Shutter, ISO | A — Aperture: how wide the lens opens; S — Shutter speed: how long it stays open; I — ISO: how sensitive the sensor is |
| 37 | Radiation protection | T-D-S: Time, Distance, Shielding | T — minimise exposure Time; D — maximise Distance from the source; S — use Shielding (lead) |

---

## Sources

- NIOS, *Physics (312), Senior Secondary Course*, self-learning material, Books 1-4 (nios.ac.in; SWAYAM).
- Parent syllabus: `01-School/Class-12/National/NIOS/NIOS_Class-12_Science-PCM.md`, section 3.1 Physics (312).
- Standard senior-secondary physics references (NCERT Physics Class XI and XII) for worked values and standard mnemonics; no board-specific wording was copied.
