---
notes_for: school|NIOS|Class-11|Science-PCB
board: NIOS
level: Class 11 (Senior Secondary)
subject: Physics (312)
textbook: NIOS Physics (312) Senior Secondary, Book 1 and Book 2, plus Laboratory Manual
session: 2026-27
mnemonic_count: 33
last_written: 2026-10-09
---

# NIOS Class 11 — Physics (312): Complete Study Notes
*Based on the syllabus in `../NIOS_Class-11_Science-PCM.md` (section 3.2) · Course: NIOS Physics (312), eight modules, thirty lessons*

## How to use these notes
Each `##` is one of the eight modules; each `###` is one indicative sub-topic named in the module table, plus a final `###` for the practicals. Every sub-topic runs Definition, Key facts, Rules/formulas, Worked example, Common errors and Mnemonic (where a list or sequence exists). Mnemonic blocks start with the brain symbol and are collected in the Master List at the end. Constants used: g = 9.8 m/s², G = 6.67 × 10⁻¹¹ N m² kg⁻², c = 3 × 10⁸ m/s, h = 6.63 × 10⁻³⁴ J s, e = 1.6 × 10⁻¹⁹ C, k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻², μ₀ = 4π × 10⁻⁷ T m/A.

> ⚠️ Unverified — The official NIOS lesson titles and the exact lesson order inside each module could not be parsed; headings follow the syllabus module table. Content is standard senior-secondary physics. Use g = 9.8 m/s² unless a problem says 10.

---

## Module I — Motion, Force and Energy

### Units, dimensions and vectors

**Definition.** A **physical quantity** is anything measurable; its **unit** is the agreed standard of comparison. The **dimensions** of a quantity are the powers to which the base quantities (M, L, T, I, Θ, N, J) are raised to represent it. A **vector** has magnitude and direction and obeys the vector laws of addition; a **scalar** has magnitude only.

**Key facts**
1. SI has seven base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd). Plane angle (radian) and solid angle (steradian) are supplementary units.
2. Dimensional formulae: velocity [LT⁻¹]; acceleration [LT⁻²]; force [MLT⁻²]; work and energy [ML²T⁻²]; power [ML²T⁻³]; pressure [ML⁻¹T⁻²]; momentum [MLT⁻¹].
3. Significant figures: all non-zero digits count; zeros between non-zero digits count; leading zeros do not.
4. Scalars: mass, time, distance, speed, energy, work. Vectors: displacement, velocity, force, momentum, torque.

**Rules / formulas**
- Principle of homogeneity: every term of a valid equation has the same dimensions.
- Triangle/parallelogram law: R = √(A² + B² + 2AB cosθ), θ = angle between A and B. Direction: tan α = B sinθ /(A + B cosθ).
- Resolution: Aₓ = A cosθ, A_y = A sinθ.
- Dot product A·B = AB cosθ (scalar). Cross product |A × B| = AB sinθ (vector, direction by right-hand rule).
- Uses of dimensions: check equations, convert units, derive relations (not numerical constants). They cannot handle trigonometric/exponential functions or sums of different quantities.

**Worked example.** *Check s = ut + ½at².* [s] = L. [ut] = LT⁻¹ × T = L. [½at²] = LT⁻² × T² = L. Every term is L, so the equation is dimensionally consistent (the ½ is dimensionless).
*Resultant:* two forces 3 N and 4 N act at 90°. R = √(9 + 16 + 0) = 5 N; tan α = 4 sin90 /(3 + 0) = 4/3, α ≈ 53° from the 3 N force.
*Dimension of G:* F = G m₁m₂/r² gives G = F r²/(m₁m₂) = [MLT⁻²][L²]/[M²] = [M⁻¹L³T⁻²].

**Common errors.** Adding quantities of different dimensions; thinking a dimensionally correct equation must be physically correct (it can be off by a numerical factor); using the cosine in the cross product; forgetting that displacement is a vector but distance is not.

> **🧠 Mnemonic — the seven SI base units**
> **MKS AKMC**
> M — Metre (length)
> K — Kilogram (mass)
> S — Second (time)
> A — Ampere (current)
> K — Kelvin (temperature)
> M — Mole (amount of substance)
> C — Candela (luminous intensity)
> *Why it sticks:* the old MKS system with "A K M C" tacked on in the order of the SI list.

> **🧠 Mnemonic — resolving a vector into components**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse (so A_y = A sinθ is the side opposite the angle)
> CAH — Cosine = Adjacent / Hypotenuse (so Aₓ = A cosθ is the side next to the angle)
> TOA — Tangent = Opposite / Adjacent (so tanθ = A_y / Aₓ)
> *Why it sticks:* the standard trigonometry chant; the angle is always measured from the x-axis.

### Motion in a straight line

**Definition.** **Displacement** is the shortest directed distance between initial and final positions. **Velocity** is rate of change of displacement; **acceleration** is rate of change of velocity. **Uniform acceleration** means constant acceleration in magnitude and direction.

**Key facts**
1. Average speed = total distance / total time; average velocity = displacement / time. Average speed ≥ |average velocity|.
2. Slope of a position-time graph = velocity; slope of a velocity-time graph = acceleration; area under a v-t graph = displacement.
3. Free fall near Earth: a = g = 9.8 m/s² downward (air resistance neglected).
4. Relative velocity along a line: v_AB = v_A − v_B.

**Rules / formulas (uniform acceleration, straight line)**
- v = u + at
- s = ut + ½at²
- v² = u² + 2as
- s_nth = u + a(2n − 1)/2
Symbols: u initial velocity, v final velocity (m/s), a acceleration (m/s²), t time (s), s displacement (m). Valid only for constant a; use signs for direction.

**Worked example.** A car moving at 20 m/s brakes with a = −5 m/s². Time to stop: 0 = 20 − 5t gives t = 4 s. Stopping distance: v² = u² + 2as gives 0 = 400 − 10s, so s = 40 m. Now a train at u = 10 m/s with a = 2 m/s² for 5 s: v = 10 + 2×5 = 20 m/s; s = 10×5 + ½×2×25 = 75 m.
*Ball thrown up at 19.6 m/s:* time to top t = u/g = 2 s; maximum height = u²/(2g) = 384.16/19.6 = 19.6 m; total flight time 4 s.

**Common errors.** Using the equations when acceleration changes; forgetting a negative sign for retardation; mixing km/h with m/s (multiply km/h by 5/18); treating distance as displacement; saying a body at the top of its flight has zero acceleration (a = g still).

> **🧠 Mnemonic — equations of uniformly accelerated motion**
> **VAT, SUAT, VUAS**
> VAT — v = u + at (no s)
> SUAT — s = ut + ½at² (no v)
> VUAS — v² = u² + 2as (no t)
> *Why it sticks:* each name tells which letters appear; the missing letter is the one you do not need.

### Laws of motion

**Definition.** **Newton's first law:** a body stays at rest or in uniform motion in a straight line unless acted on by a net external force (defines inertia). **Second law:** the rate of change of momentum is proportional to the net applied force, F = dp/dt, which for constant mass gives F = ma. **Third law:** to every action there is an equal and opposite reaction, acting on different bodies.

**Key facts**
1. Linear momentum p = mv (kg m/s). Impulse = F Δt = change in momentum (N s).
2. Law of conservation of momentum: if net external force is zero, total momentum is constant.
3. Friction opposes relative motion. Static friction f_s ≤ μ_s N; kinetic friction f_k = μ_k N, with μ_k < μ_s. The angle of repose θ satisfies tanθ = μ_s.
4. Centripetal force is not a new force; it is the net inward force for circular motion.
5. Inertial frames are unaccelerated; pseudo forces appear in accelerating frames.

**Rules / formulas.** F = ma (N = kg m/s²). Weight W = mg. Banked/flat circular motion: F = mv²/r. For a lift accelerating up with a: apparent weight N = m(g + a); down: m(g − a).

**Worked example.** *Recoil:* a bullet of 0.02 kg fired at 400 m/s from a gun of 4 kg. Initial momentum 0. 0 = 0.02 × 400 + 4V so V = −8/4 = −2 m/s, a recoil of 2 m/s opposite to the bullet.
*Friction:* 10 kg block on a table with μ_s = 0.4. N = 10 × 9.8 = 98 N; f_max = 0.4 × 98 = 39.2 N. A pull of 30 N does not move it (friction adjusts to 30 N); a pull of 50 N does, with net force 50 − μ_k N.
*Lift:* a 60 kg person in a lift accelerating up at 2 m/s²: N = 60(9.8 + 2) = 708 N.

**Common errors.** Placing action and reaction on the same body; saying friction always opposes motion (it opposes relative motion and can drive a walker forward); using mass for weight; forgetting that the normal reaction is not always mg.

> **🧠 Mnemonic — Newton's three laws**
> **I-FA-AR**
> I — Inertia (first law)
> FA — Force = mass × Acceleration (second law)
> AR — Action–Reaction (third law)
> *Why it sticks:* one sound per law, in order.

### Motion in a plane

**Definition.** Motion with two independent perpendicular components, as in a **projectile** (a body thrown at an angle under gravity alone) and **uniform circular motion** (constant speed on a circle, with acceleration directed to the centre).

**Key facts**
1. Horizontal and vertical motions are independent; horizontally a = 0, vertically a = g downward.
2. The path of a projectile is a parabola.
3. For a given speed, range is maximum at 45°; angles θ and 90° − θ give equal ranges.
4. In uniform circular motion speed is constant but velocity changes, so acceleration a = v²/r = ω²r exists, directed inward.

**Rules / formulas** (launch speed u, angle θ above horizontal)
- Time of flight T = 2u sinθ / g
- Maximum height H = u² sin²θ / (2g)
- Range R = u² sin2θ / g
- v = ωr, ω = 2π/T = 2πf (rad/s); centripetal acceleration a = v²/r.
Valid for level ground, no air resistance.

**Worked example.** u = 20 m/s at 30°. T = 2 × 20 × 0.5 / 9.8 = 2.04 s. H = 400 × 0.25 / (2 × 9.8) = 100/19.6 = 5.10 m. R = 400 × sin60° / 9.8 = 400 × 0.866 / 9.8 = 35.3 m.
*Circular:* 0.5 kg at 4 m/s on a string of 2 m. F = mv²/r = 0.5 × 16 / 2 = 4 N.

**Common errors.** Using R = u² sinθ/g (the angle must be doubled); taking vertical velocity at the top as zero and then also zeroing the horizontal one; thinking centripetal force acts in addition to the tension; using degrees in ω calculations.

> **🧠 Mnemonic — projectile formulae**
> **TIME-HIGH-FAR**
> T — Time of flight uses 2u sinθ over g
> H — Height uses u² sin²θ over 2g
> F — Far (range) uses u² sin2θ over g
> *Why it sticks:* the longer the word, the "more" of the angle: sin, sin², sin2θ.

### Gravitation

**Definition.** **Newton's law of gravitation:** every particle attracts every other with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them. **Acceleration due to gravity (g)** is the acceleration of a freely falling body near a planet.

**Key facts**
1. G = 6.67 × 10⁻¹¹ N m² kg⁻²; it is a universal constant, not to be confused with g.
2. g = GM/R² ≈ 9.8 m/s² at Earth's surface. g decreases with height and with depth, and is slightly lower at the equator than at the poles (rotation and equatorial bulge).
3. Kepler's laws: orbits are ellipses with the Sun at one focus; the radius vector sweeps equal areas in equal times (angular momentum conservation); T² ∝ a³.
4. Satellite: orbital speed v₀ = √(GM/r); escape speed v_e = √(2GM/R) = √(2gR) ≈ 11.2 km/s for Earth. Geostationary satellites have T = 24 h, orbit at about 36,000 km above Earth.

**Rules / formulas**
- F = G m₁m₂ / r² (N)
- g at height h: g' = g (R/(R + h))² ; for small h, g' ≈ g(1 − 2h/R)
- g at depth d: g' = g(1 − d/R)
- Gravitational potential energy U = −GMm/r.

**Worked example.** At h = R, g' = g/(1+1)² = 9.8/4 = 2.45 m/s².
Escape speed of Earth: R = 6.4 × 10⁶ m, v_e = √(2 × 9.8 × 6.4 × 10⁶) = √(1.2544 × 10⁸) = 1.12 × 10⁴ m/s = 11.2 km/s. Orbital speed near surface = √(gR) = √(6.272 × 10⁷) = 7.92 × 10³ m/s ≈ 7.9 km/s.
Kepler: a planet whose orbital radius is 4 times another's has T = 4^1.5 = 8 times the period.

**Common errors.** Calling a satellite "weightless because gravity is zero" (it is in free fall); using r as height rather than distance from the centre; thinking escape speed depends on the mass of the escaping body; confusing G with g.

> **🧠 Mnemonic — Kepler's three laws**
> **OAP**
> O — Orbits are ellipses (Sun at a focus)
> A — Areas swept are equal in equal times
> P — Period squared is proportional to semi-major axis cubed
> *Why it sticks:* "oh, a P" is the order the laws were published (1609, 1609, 1619).

### Work, energy and power

**Definition.** **Work** is the product of the force component along displacement and the displacement: W = F s cosθ. **Energy** is the capacity to do work. **Power** is the rate of doing work.

**Key facts**
1. Units: work and energy in joule (J = N m); power in watt (W = J/s). 1 kWh = 3.6 × 10⁶ J; 1 horsepower = 746 W.
2. Kinetic energy K = ½mv²; gravitational potential energy U = mgh; spring energy U = ½kx².
3. Work-energy theorem: net work = change in kinetic energy.
4. Conservative forces (gravity, spring) have path-independent work; friction is non-conservative. Mechanical energy is conserved under conservative forces only.
5. Collisions: momentum is always conserved; kinetic energy is conserved only in elastic collisions.

**Rules / formulas.** W = F·s = Fs cosθ; P = W/t = F v; K = p²/2m; elastic head-on collision of equal masses exchanges velocities. Coefficient of restitution e = (relative speed after)/(relative speed before).

**Worked example.** Lifting 2 kg through 5 m: W = mgh = 2 × 9.8 × 5 = 98 J.
A 1000 kg car at 20 m/s: K = ½ × 1000 × 400 = 2 × 10⁵ J.
A motor lifts 100 kg through 15 m in 10 s: P = 100 × 9.8 × 15 / 10 = 1470 W.
Spring, k = 200 N/m, stretched 0.1 m: U = ½ × 200 × 0.01 = 1 J.
Free fall from 10 m: v = √(2gh) = √196 = 14 m/s (from mgh = ½mv²).

**Common errors.** Taking W = Fs when force and displacement are not parallel; calling a person holding a weight "doing work" physically (no displacement, so none); forgetting to square the speed in kinetic energy (doubling speed quadruples K); treating kWh as a unit of power.

> **🧠 Mnemonic — energy and power units**
> **JWK-P**
> J — Joule for work/energy
> W — Watt for power
> K — kWh = 3.6 × 10⁶ J (the electricity "unit")
> P — Power = Work / time
> *Why it sticks:* joule is energy, watt is joule per second, bills use kWh.

### Motion of a rigid body

**Definition.** A **rigid body** keeps fixed distances between its particles. **Moment of inertia** I = Σ m r² is the rotational analogue of mass. **Torque** τ = r × F is the turning effect of a force.

**Key facts**
1. Centre of mass of a symmetric uniform body is at its geometric centre.
2. Rotational analogues: displacement θ, velocity ω, acceleration α; force becomes torque, mass becomes I, momentum becomes angular momentum L = Iω.
3. Conservation of angular momentum: with no external torque, Iω is constant (skater, diver).
4. Rolling without slipping: v = ωR; total kinetic energy = ½mv² + ½Iω².
5. Parallel axis theorem I = I_cm + Md²; perpendicular axis theorem (lamina) I_z = I_x + I_y.
6. Equilibrium needs net force = 0 and net torque = 0.

**Rules / formulas.** τ = Iα (N m); L = Iω; rotational K = ½Iω²; ω = ω₀ + αt, θ = ω₀t + ½αt², ω² = ω₀² + 2αθ. Moments of inertia about the central axis: ring MR²; disc ½MR²; solid sphere (diameter) ⅖MR²; hollow thin sphere ⅔MR².

**Worked example.** Disc M = 2 kg, R = 0.5 m: I = ½ × 2 × 0.25 = 0.25 kg m². A torque of 5 N m gives α = 5 / 0.25 = 20 rad/s².
*Skater:* I₁ = 4 kg m², ω₁ = 2 rad/s; arms in, I₂ = 1 kg m². I₁ω₁ = I₂ω₂ so ω₂ = 8 rad/s; K rises from ½ × 4 × 4 = 8 J to ½ × 1 × 64 = 32 J (extra energy from the skater's work).
*Rolling disc:* K_total = ½mv² + ½(½mR²)(v/R)² = ¾mv².

**Common errors.** Using the same axis for different bodies; ignoring the rotational part of rolling energy; forgetting that I depends on the axis; using rpm instead of rad/s (1 rpm = 2π/60 rad/s).

> **🧠 Mnemonic — moments of inertia (1 : ½ : ⅖ : ⅔)**
> **Rich Dads Send Hampers**
> Rich — Ring, MR² (factor 1)
> Dads — Disc, ½MR²
> Send — Solid sphere, ⅖MR²
> Hampers — Hollow sphere, ⅔MR²
> *Why it sticks:* the factors fall 1, ½, ⅖ then rise to ⅔ for the hollow shell; the order of the words matches.

---

## Module II — Mechanics of Solids and Fluids

### Elasticity, stress and strain, Hooke's law

**Definition.** **Elasticity** is the property of a body to regain its original shape and size after the deforming force is removed. **Stress** is restoring force per unit area (N/m² = Pa). **Strain** is the fractional change in dimension (no unit). **Hooke's law:** within the elastic limit, stress is proportional to strain.

**Key facts**
1. Types of stress/strain: longitudinal (tensile/compressive), volumetric, shear.
2. Moduli of elasticity (stress/strain): Young's modulus Y (longitudinal), bulk modulus B (volume), modulus of rigidity η (shear). Compressibility = 1/B.
3. Stress-strain curve: proportional limit, elastic limit, yield point, ultimate strength, fracture point.
4. Poisson's ratio = lateral strain / longitudinal strain (dimensionless).
5. Steel is more elastic than rubber because it develops a larger restoring stress for the same strain.

**Rules / formulas**
- Y = (F/A) / (ΔL/L) = F L /(A ΔL)
- B = −ΔP / (ΔV/V)
- η = (F/A) / θ (shear angle θ in radians)
- Elastic energy stored per unit volume = ½ × stress × strain.
- Spring: F = −kx.

**Worked example.** A steel wire of length 2 m, cross-section 1 mm² = 10⁻⁶ m², stretched by a load of 100 N; Y = 2 × 10¹¹ Pa. ΔL = F L /(A Y) = 100 × 2 /(10⁻⁶ × 2 × 10¹¹) = 200 / (2 × 10⁵) = 1 × 10⁻³ m = 1 mm. Strain = 10⁻³/2 = 5 × 10⁻⁴; stress = 100/10⁻⁶ = 10⁸ Pa. Energy stored = ½ × stress × strain × volume = ½ × 10⁸ × 5 × 10⁻⁴ × (2 × 10⁻⁶) = 0.05 J; check: ½FΔL = ½ × 100 × 10⁻³ = 0.05 J.

**Common errors.** Confusing stress with force; ignoring the unit conversion mm² to m²; treating the elastic modulus as depending on the dimensions of the sample (it depends only on material); using Hooke's law beyond the elastic limit.

> **🧠 Mnemonic — the three moduli**
> **Young Boys Run**
> Young — Young's modulus (length change, longitudinal stress)
> Boys — Bulk modulus (volume change, pressure)
> Run — Rigidity modulus (shape change, shear)
> *Why it sticks:* three modulus types in the order stretch, squeeze, slide.

### Fluid pressure, viscosity, surface tension, Bernoulli's principle

**Definition.** **Pressure** is normal force per unit area. **Viscosity** is the internal friction of a fluid opposing relative motion between layers. **Surface tension** is force per unit length acting along the surface of a liquid (S = F/l). **Bernoulli's principle:** for steady, incompressible, non-viscous flow, the sum of pressure, kinetic energy per unit volume and potential energy per unit volume is constant along a streamline.

**Key facts**
1. Pressure at depth h: P = P₀ + ρgh. Pascal's law: pressure applied to an enclosed fluid is transmitted undiminished (hydraulic lift). Archimedes' principle: buoyant force = weight of fluid displaced.
2. Equation of continuity: A₁v₁ = A₂v₂ (incompressible flow).
3. Newton's law of viscosity: F = ηA (dv/dx). SI unit of η: Pa s (also called poiseuille); CGS unit: poise (1 Pa s = 10 poise). Viscosity of liquids falls with temperature, that of gases rises.
4. Stokes' law: viscous drag on a sphere F = 6πηrv. Terminal velocity v_t = 2r²(ρ − σ)g / (9η).
5. Surface tension decreases with temperature and with added detergent. Angle of contact is acute for wetting liquids (water-glass) and obtuse for non-wetting (mercury-glass).
6. Excess pressure inside a drop 2S/r; inside a soap bubble (two surfaces) 4S/r.
7. Capillary rise h = 2S cosθ /(r ρ g).
8. Streamline flow turns turbulent when Reynolds number exceeds about 2000-3000.

**Rules / formulas.** Bernoulli: P + ½ρv² + ρgh = constant (Pa). Torricelli's speed of efflux v = √(2gh). Hydraulic lift: F₂ = F₁ (A₂/A₁).

**Worked example.** Pressure at 10 m depth in water: P = 1.01 × 10⁵ + 1000 × 9.8 × 10 = 1.01 × 10⁵ + 0.98 × 10⁵ = 1.99 × 10⁵ Pa (about 2 atm).
Continuity: water at 2 m/s in a pipe of cross-section 20 cm² enters a 5 cm² section: v₂ = 20 × 2 / 5 = 8 m/s. If the pipe is horizontal, pressure drop = ½ρ(v₂² − v₁²) = ½ × 1000 × (64 − 4) = 30000 Pa.
Capillary: water, S = 0.072 N/m, θ ≈ 0°, r = 0.5 mm, h = 2 × 0.072 /(0.5 × 10⁻³ × 1000 × 9.8) = 0.144 / 4.9 = 0.0294 m ≈ 2.9 cm.

**Common errors.** Using gauge pressure and absolute pressure interchangeably; applying Bernoulli to viscous or compressible flow; saying fluid speed is higher where the pipe is wider (it is lower); forgetting the factor 2 surfaces in soap bubbles.

> **🧠 Mnemonic — terms in Bernoulli's equation**
> **PKP**
> P — Pressure term (P)
> K — Kinetic energy per volume (½ρv²)
> P — Potential energy per volume (ρgh)
> *Why it sticks:* three terms, one total: "PKP is constant" along a streamline.

---

## Module III — Thermal Physics

### Thermal expansion, calorimetry, heat transfer

**Definition.** **Thermal expansion** is the increase in dimensions with a rise in temperature. **Heat** is energy transferred because of a temperature difference. **Specific heat capacity** c is heat needed to raise 1 kg by 1 K. **Latent heat** L is heat per unit mass absorbed or released during a change of state at constant temperature.

**Key facts**
1. Linear expansion ΔL = αLΔT; areal β ≈ 2α; volumetric γ ≈ 3α. For gases (constant pressure) γ = 1/273 per kelvin.
2. Water is anomalous: it contracts from 0 °C to 4 °C and has maximum density at 4 °C.
3. Specific heat of water = 4200 J kg⁻¹ K⁻¹ (4.2 J g⁻¹ K⁻¹); latent heat of fusion of ice = 3.34 × 10⁵ J/kg; latent heat of vaporisation of water = 2.26 × 10⁶ J/kg.
4. Heat transfer: conduction (through matter, no bulk motion), convection (bulk motion of fluid), radiation (electromagnetic waves, needs no medium).
5. Principle of calorimetry: heat lost by hot bodies = heat gained by cold bodies (no losses).
6. Radiation laws: Stefan-Boltzmann E = σT⁴ (σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴); Wien's displacement λ_max T = constant; Newton's law of cooling: rate of cooling ∝ temperature excess (small differences).
7. Temperature scales: K = °C + 273 (273.15 exactly); F = 9C/5 + 32.

**Rules / formulas.** Q = mcΔT; Q = mL; conduction H = KA (T₁ − T₂)/d (K = thermal conductivity, W m⁻¹ K⁻¹); heat capacity = mc; water equivalent = mc/4200 kg-equivalent.

**Worked example.** Mixing 0.2 kg water at 80 °C with 0.3 kg water at 20 °C: let final temperature T. 0.2 × (80 − T) = 0.3 × (T − 20); 16 − 0.2T = 0.3T − 6; 22 = 0.5T so T = 44 °C.
Ice: heat needed to turn 0.1 kg ice at 0 °C into water at 20 °C = 0.1 × 3.34 × 10⁵ + 0.1 × 4200 × 20 = 33400 + 8400 = 41800 J.
Expansion: steel rod 1 m, α = 1.2 × 10⁻⁵ K⁻¹, heated 50 K: ΔL = 1.2 × 10⁻⁵ × 1 × 50 = 6 × 10⁻⁴ m = 0.6 mm.

**Common errors.** Forgetting the latent heat step when phase changes; using °C and K inconsistently for T⁴ in radiation; thinking temperature rises during melting (it does not); saying heat is stored in a body (internal energy is stored; heat is transfer).

> **🧠 Mnemonic — modes of heat transfer**
> **CCR**
> C — Conduction (contact, solids)
> C — Convection (moving fluid)
> R — Radiation (waves, vacuum possible)
> *Why it sticks:* "CCR" like a CCTV-type code; only R works through empty space.

### Kinetic theory of gases

**Definition.** The **kinetic theory** explains gas properties by the random motion of a large number of tiny molecules. An **ideal gas** obeys PV = nRT at all pressures and temperatures, with negligible molecular volume and no intermolecular forces except at collision.

**Key facts**
1. Assumptions: many identical point molecules; random motion; elastic collisions; negligible collision time; no forces between collisions.
2. Gas laws: Boyle (T constant) PV = constant; Charles (P constant) V/T = constant; Gay-Lussac (V constant) P/T = constant; Avogadro: equal volumes at same T, P hold equal numbers of molecules.
3. Universal gas constant R = 8.314 J mol⁻¹ K⁻¹; Boltzmann constant k_B = R/N_A = 1.38 × 10⁻²³ J/K; N_A = 6.02 × 10²³ mol⁻¹.
4. Pressure of a gas P = ⅓ρ v²_rms. Mean translational kinetic energy per molecule = (3/2)k_BT, depends only on temperature.
5. Law of equipartition: each degree of freedom contributes ½k_BT per molecule. Monatomic: 3 degrees; diatomic (rigid): 5.
6. Root-mean-square speed v_rms = √(3RT/M) = √(3k_BT/m).
7. Mean free path is the average distance between collisions.

**Rules / formulas.** PV = nRT = N k_B T; U (monatomic, n moles) = (3/2)nRT; C_v = (3/2)R and C_p = (5/2)R for monatomic gas; C_p − C_v = R (Mayer); γ = C_p/C_v = 5/3 (monatomic), 7/5 (diatomic).

**Worked example.** v_rms of oxygen (M = 0.032 kg/mol) at 300 K: √(3 × 8.314 × 300 / 0.032) = √(7482.6 / 0.032) = √(233831) ≈ 484 m/s.
Mean KE per molecule at 300 K: 1.5 × 1.38 × 10⁻²³ × 300 = 6.21 × 10⁻²¹ J.
Boyle: 2 L of gas at 1 atm compressed isothermally to 0.5 L gives P = 1 × 2 / 0.5 = 4 atm.

**Common errors.** Using Celsius in gas laws; mixing M in g/mol with SI (use kg/mol); saying temperature measures total energy (it measures mean translational KE); claiming pressure is due to molecule-molecule collisions (it is wall collisions).

> **🧠 Mnemonic — which gas law holds which quantity constant**
> **BCG = TPV**
> B — Boyle: Temperature constant
> C — Charles: Pressure constant
> G — Gay-Lussac: Volume constant
> *Why it sticks:* B-C-G (the vaccine) lines up with T-P-V in the same order.

### Laws of thermodynamics and heat engines

**Definition.** The **zeroth law:** two bodies each in thermal equilibrium with a third are in equilibrium with each other (defines temperature). The **first law:** heat supplied to a system equals the change in internal energy plus the work done by the system. The **second law** (Kelvin-Planck): no cyclic engine can convert all absorbed heat into work; (Clausius): heat cannot flow by itself from a colder to a hotter body.

**Key facts**
1. First law ΔQ = ΔU + W; internal energy U is a state function, Q and W are path functions.
2. Processes: isothermal (T constant, ΔU = 0), isochoric (V constant, W = 0), isobaric (P constant, W = PΔV), adiabatic (Q = 0, PV^γ = constant).
3. Isothermal work W = nRT ln(V₂/V₁).
4. A **heat engine** takes Q₁ from a hot reservoir at T₁, does work W, and rejects Q₂ to a cold sink at T₂. Efficiency η = W/Q₁ = 1 − Q₂/Q₁.
5. Carnot engine (reversible) has the maximum efficiency η = 1 − T₂/T₁ (temperatures in kelvin). Efficiency can never be 100%.
6. A refrigerator is a reversed engine; coefficient of performance = Q₂/W = T₂/(T₁ − T₂) (Carnot).
7. Entropy never decreases for an isolated system.

**Rules / formulas.** ΔQ = ΔU + W (J); adiabatic: PV^γ = constant, TV^(γ−1) = constant; W (adiabatic) = (P₁V₁ − P₂V₂)/(γ − 1).

**Worked example.** A gas absorbs 500 J of heat and does 200 J of work: ΔU = 500 − 200 = +300 J.
A Carnot engine works between 500 K and 300 K: η = 1 − 300/500 = 0.4 = 40%. If it absorbs 2000 J per cycle, W = 0.4 × 2000 = 800 J and heat rejected = 1200 J.
Isobaric: 2 × 10⁵ Pa, volume rises from 1 to 3 L (2 × 10⁻³ m³): W = 2 × 10⁵ × 2 × 10⁻³ = 400 J.

**Common errors.** Using Celsius in Carnot efficiency; sign errors (W is positive when the gas expands); forgetting ΔU = 0 only for isothermal ideal-gas process; believing a reversible engine with η = 1 can exist.

> **🧠 Mnemonic — thermodynamic processes**
> **Tom Visits Paris Quietly**
> Tom — Isothermal: Temperature constant (ΔU = 0)
> Visits — Isochoric: Volume constant (W = 0)
> Paris — Isobaric: Pressure constant
> Quietly — Adiabatic: Q = 0 (no heat exchanged)
> *Why it sticks:* the capitals T-V-P-Q name the quantity held fixed in each process.

---

## Module IV — Oscillations and Waves

### Simple harmonic motion

**Definition.** **Simple harmonic motion (SHM)** is periodic motion in which the restoring force (or acceleration) is proportional to the displacement from the mean position and directed towards it: a = −ω²x.

**Key facts**
1. Displacement x = A sin(ωt + φ); velocity v = ω√(A² − x²); acceleration a = −ω²x.
2. Period T = 2π/ω = 1/f. Amplitude A is the maximum displacement. Phase φ is the initial angle.
3. Velocity is maximum (Aω) at the mean position and zero at extremes; acceleration is maximum (ω²A) at the extremes.
4. Total energy E = ½kA² = ½mω²A²; KE = ½mω²(A² − x²), PE = ½mω²x²; energy interchanges but total is constant.
5. Spring-mass system: T = 2π√(m/k). Simple pendulum (small angles): T = 2π√(l/g), independent of mass and amplitude. Seconds pendulum has T = 2 s (length ≈ 0.99 m).
6. Free, damped and forced oscillations; resonance occurs when the driving frequency equals the natural frequency.

**Rules / formulas.** ω = √(k/m) for a spring (rad/s); frequency f = ω/2π (Hz). Springs in series: 1/k = 1/k₁ + 1/k₂; in parallel: k = k₁ + k₂.

**Worked example.** Mass 0.5 kg on a spring of k = 200 N/m: T = 2π√(0.5/200) = 2π × 0.05 = 0.314 s; f = 3.18 Hz. For A = 0.1 m, maximum speed = ωA = 20 × 0.1 = 2 m/s (ω = √400 = 20 rad/s); total energy = ½ × 200 × 0.01 = 1 J.
Pendulum of length 1 m: T = 2π√(1/9.8) = 2π × 0.3194 = 2.007 s.
At x = 0.06 m with A = 0.1 m: v = ω√(A² − x²) = 20 × √(0.01 − 0.0036) = 20 × 0.08 = 1.6 m/s.

**Common errors.** Calling any periodic motion SHM (a bouncing ball is periodic, not SHM); using degrees in sin(ωt); thinking the pendulum period depends on bob mass; applying T = 2π√(l/g) for large angles.

> **🧠 Mnemonic — speed and acceleration in SHM**
> **MEAN-fast, END-pull**
> MEAN — at the mean position speed is maximum, acceleration zero
> END — at the end points speed is zero, acceleration maximum
> *Why it sticks:* the pendulum rushes through the middle and "pauses" at the ends where the pull is strongest.

### Wave motion, superposition, sound

**Definition.** A **wave** transfers energy and momentum without transfer of matter. In a **transverse wave** the particle motion is perpendicular to the direction of travel; in a **longitudinal wave** it is parallel. **Superposition principle:** when waves overlap, the resultant displacement is the algebraic sum of individual displacements.

**Key facts**
1. v = fλ for any wave. Wave number k = 2π/λ; angular frequency ω = 2πf; equation y = A sin(kx − ωt).
2. Speed on a string v = √(T/μ) (T tension, μ mass per unit length). Speed of sound in a gas v = √(γP/ρ) (Laplace); about 330-343 m/s in air at 0 to 20 °C, increasing about 0.6 m/s per °C. Order: solids > liquids > gases.
3. Sound is a longitudinal mechanical wave; it needs a medium. Audible range 20 Hz to 20 kHz; infrasound below, ultrasound above.
4. Interference: constructive when path difference = nλ, destructive when (n + ½)λ. Beats: two close frequencies f₁ and f₂ give beat frequency |f₁ − f₂|.
5. Standing waves: nodes and antinodes. String fixed at both ends: f_n = n v/(2L). Open organ pipe: f_n = n v/(2L), all harmonics; closed pipe: f_n = (2n − 1) v/(4L), odd harmonics only.
6. Doppler effect: f' = f (v ± v_o)/(v ∓ v_s); the observer approaching or source approaching raises the frequency.
7. Intensity I = power/area; loudness in decibels β = 10 log₁₀(I/I₀), I₀ = 10⁻¹² W/m². Reflection of sound gives echo (minimum distance about 17 m for a 0.1 s gap) and reverberation.

**Rules / formulas.** v = fλ (m/s); beats = |f₁ − f₂|; closed pipe fundamental f = v/4L.

**Worked example.** A 40 cm string vibrates in its fundamental at 100 Hz. Wave speed = 2Lf = 2 × 0.4 × 100 = 80 m/s.
Closed pipe, L = 0.25 m, v = 340 m/s: f₁ = 340 / (4 × 0.25) = 340 Hz; next resonance 3 × 340 = 1020 Hz.
Beats: tuning forks 256 Hz and 260 Hz give 4 beats per second.
Doppler: source at 500 Hz moving towards a stationary observer at 20 m/s, v = 340 m/s: f' = 500 × 340/(340 − 20) = 500 × 1.0625 = 531 Hz.
Decibel: I = 10⁻⁶ W/m² gives β = 10 log(10⁻⁶/10⁻¹²) = 60 dB.

**Common errors.** Using the open pipe formula for a closed pipe; claiming sound can travel in vacuum; adding source and observer speeds with the wrong sign in Doppler problems; thinking the particles travel along with the wave.

> **🧠 Mnemonic — harmonics in pipes**
> **Open ALL, Closed ODD**
> Open — open pipe gives all harmonics (1, 2, 3...)
> Closed — closed pipe gives only odd harmonics (1, 3, 5...)
> *Why it sticks:* an open door lets everyone in; a closed pipe lets only odd numbers through.

---

## Module V — Electricity and Magnetism

### Electric charge and field

**Definition.** **Electric charge** is a basic property of matter; it is of two kinds (positive and negative), quantised and conserved. **Coulomb's law:** the force between two point charges is proportional to the product of the charges and inversely proportional to the square of their separation. The **electric field** E at a point is the force per unit positive test charge.

**Key facts**
1. Quantisation: q = ne with e = 1.6 × 10⁻¹⁹ C. Charge is conserved; like charges repel, unlike attract.
2. k = 1/(4πε₀) = 9 × 10⁹ N m² C⁻²; ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻².
3. Field lines start on positive charges, end on negative ones, never cross, and are closer where the field is stronger.
4. Electric dipole: two equal opposite charges ±q separated by 2a; dipole moment p = q(2a) (C m). Torque in a field τ = pE sinθ.
5. Gauss's law: total flux through a closed surface = q_enclosed/ε₀. Field of an infinite line charge λ/(2πε₀r); of an infinite sheet σ/(2ε₀); inside a charged conducting shell zero.
6. Superposition: the force/field of several charges is the vector sum.

**Rules / formulas.** F = k q₁q₂/r² (N); E = F/q = kq/r² (N/C or V/m) for a point charge; flux Φ = E A cosθ (N m² C⁻¹).

**Worked example.** Two charges of 2 μC and 3 μC, 0.3 m apart: F = 9 × 10⁹ × 2 × 10⁻⁶ × 3 × 10⁻⁶ / 0.09 = 9 × 10⁹ × 6 × 10⁻¹² / 0.09 = 0.054 / 0.09 = 0.6 N (repulsive).
Field at 0.5 m from a 5 μC charge: E = 9 × 10⁹ × 5 × 10⁻⁶ / 0.25 = 1.8 × 10⁵ N/C.
Number of electrons in 1 μC: 10⁻⁶ / 1.6 × 10⁻¹⁹ = 6.25 × 10¹² electrons.

**Common errors.** Forgetting to square r; using μC without converting to C; adding fields as scalars; thinking field lines are paths of charges; taking the force between charges to change when other charges are nearby (superposition still holds pairwise).

> **🧠 Mnemonic — behaviour of charges**
> **Like repel, Unlike attract (LURA)**
> L — Like charges repel
> U — Unlike charges attract
> *Why it sticks:* opposites attract is also the everyday rule for people.

### Electric potential and capacitance

**Definition.** **Electric potential** at a point is the work done per unit positive charge in bringing it from infinity to that point (V = W/q, volt = J/C). **Capacitance** C = Q/V is the charge stored per unit potential difference (farad, F = C/V). A **capacitor** is two conductors separated by an insulator (dielectric).

**Key facts**
1. Potential of a point charge V = kq/r (scalar); potential difference V_AB = work per unit charge from B to A. E = −dV/dx; equipotential surfaces are perpendicular to field lines.
2. Parallel-plate capacitor C = ε₀A/d; with a dielectric of constant K, C = Kε₀A/d.
3. Energy stored U = ½CV² = ½QV = Q²/2C; energy density ½ε₀E².
4. Series: 1/C = 1/C₁ + 1/C₂ (same charge). Parallel: C = C₁ + C₂ (same voltage).
5. Potential energy of two point charges U = kq₁q₂/r. An electron volt (eV) = 1.6 × 10⁻¹⁹ J.
6. Conductors in electrostatic equilibrium: E = 0 inside, the surface is an equipotential, charge resides on the outside.

**Rules / formulas.** V = kq/r; C = Q/V; U = ½CV²; work to move charge q through V: W = qV.

**Worked example.** Two capacitors 3 μF and 6 μF. Series: C = (3 × 6)/(3 + 6) = 2 μF. Parallel: 9 μF. At 12 V across the series pair: Q = 2 × 12 = 24 μC on each; the 3 μF capacitor has V = 24/3 = 8 V, and the 6 μF has 4 V. Energy = ½ × 2 × 10⁻⁶ × 144 = 1.44 × 10⁻⁴ J.
Parallel plate: A = 0.01 m², d = 1 mm: C = 8.85 × 10⁻¹² × 0.01 / 10⁻³ = 8.85 × 10⁻¹¹ F = 88.5 pF.
Electron accelerated through 100 V gains KE = 100 eV = 1.6 × 10⁻¹⁷ J.

**Common errors.** Adding capacitors in series like resistors in series (the rule is reversed); forgetting that energy is stored in the field; reading potential as a vector; using d in mm without conversion.

> **🧠 Mnemonic — capacitor combinations**
> **CAPS: Capacitors Add in Parallel, Series reciprocal**
> C — Capacitors
> A — Add directly
> P — in Parallel
> S — Series uses the reciprocal sum
> *Why it sticks:* it is the opposite of resistors, so remember the swap.

### Current electricity

**Definition.** **Electric current** is the rate of flow of charge, I = Q/t (ampere = C/s). **Ohm's law:** at constant temperature, the current through a conductor is proportional to the potential difference across it, V = IR. **Resistivity** ρ is the resistance of a unit-length, unit-area sample of the material.

**Key facts**
1. R = ρl/A; ρ in Ω m. Conductivity σ = 1/ρ. Resistance of metals rises with temperature; semiconductors and insulators fall.
2. Drift velocity v_d = I/(n e A) is of order 10⁻⁴ m/s; mobility μ = v_d/E.
3. Series resistors: R = R₁ + R₂ (same current). Parallel: 1/R = 1/R₁ + 1/R₂ (same voltage).
4. Cell: emf ε is the work done per unit charge by the source; terminal voltage V = ε − Ir where r is internal resistance.
5. Kirchhoff's laws: the junction rule (sum of currents at a node is zero, charge conservation); the loop rule (sum of potential changes around a loop is zero, energy conservation).
6. Wheatstone bridge balanced when P/Q = R/S. Meter bridge and potentiometer measure resistance and emf. The potentiometer compares emfs without drawing current at balance.
7. Electrical power P = VI = I²R = V²/R; heating H = I²Rt (Joule); 1 kWh = 3.6 × 10⁶ J.

**Rules / formulas.** V = IR (V, A, Ω); R = ρl/A; R_T = R₀(1 + αΔT); P = VI.

**Resistor colour code.** First two bands give digits, third the multiplier (power of ten), fourth the tolerance (gold ±5%, silver ±10%, none ±20%).

**Worked example.** A wire of 2 m, A = 0.5 mm² = 5 × 10⁻⁷ m², ρ = 1.7 × 10⁻⁸ Ω m (copper): R = 1.7 × 10⁻⁸ × 2 / 5 × 10⁻⁷ = 0.068 Ω.
Cell ε = 1.5 V, r = 0.5 Ω connected to R = 2.5 Ω: I = 1.5 / (2.5 + 0.5) = 0.5 A; terminal voltage = 1.5 − 0.5 × 0.5 = 1.25 V.
Resistors 6 Ω and 3 Ω in parallel: 1/R = 1/6 + 1/3 = 1/2, R = 2 Ω. With a 12 V battery, I = 6 A and P = 12 × 6 = 72 W.
Colour code: red, violet, orange, gold = 27 × 10³ Ω = 27 kΩ ± 5%.

**Common errors.** Saying electrons in a wire move at nearly light speed (the field does; drift is slow); confusing emf with terminal voltage; using P = V²/R with a changed V while R is assumed fixed; reading the tolerance band as a digit.

> **🧠 Mnemonic — resistor colour code (0 to 9)**
> **BB ROY of Great Britain had a Very Good Wife**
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
> *Why it sticks:* the classic sentence; the first B is black (0) and the second is brown (1).

### Magnetism and magnetic effects of current

**Definition.** A **magnetic field** B (tesla, T) is the region around a magnet or current in which a moving charge experiences a force. **Biot-Savart law:** the field due to a current element I dl at distance r is dB = (μ₀/4π) I dl sinθ / r². **Ampere's circuital law:** ∮B·dl = μ₀I_enclosed.

**Key facts**
1. Force on a moving charge F = qvB sinθ (Lorentz force, perpendicular to v and B, so it does no work). Force on a current-carrying wire F = BIl sinθ.
2. Straight long wire B = μ₀I/(2πr). Circular coil centre B = μ₀NI/(2R). Solenoid B = μ₀nI (n turns per metre).
3. Fleming's left-hand rule gives the direction of force on a conductor (motor effect). Right-hand thumb rule gives the direction of the field around a wire.
4. Two parallel wires with currents in the same direction attract; opposite directions repel. Force per unit length = μ₀I₁I₂/(2πd). The ampere is defined from this.
5. Moving coil galvanometer: deflection ∝ current; it becomes an ammeter with a low-value shunt in parallel and a voltmeter with a high series resistance.
6. Magnetic materials: diamagnetic (weakly repelled), paramagnetic (weakly attracted), ferromagnetic (strongly attracted, with hysteresis). Earth's field is about 3 × 10⁻⁵ T to 6 × 10⁻⁵ T.
7. Bar-magnet field lines run outside from N to S; magnetic monopoles do not exist (net magnetic flux through a closed surface is zero).
8. Cyclotron radius r = mv/(qB); period T = 2πm/(qB).

**Rules / formulas.** F = qvB (N); r = mv/qB for a charge circling in a field; torque on a coil τ = NIAB sinθ; μ₀ = 4π × 10⁻⁷ T m A⁻¹.

**Worked example.** Wire of 0.5 m carrying 4 A in a field of 0.2 T at 90°: F = 0.2 × 4 × 0.5 = 0.4 N.
Electron (m = 9.1 × 10⁻³¹ kg, q = 1.6 × 10⁻¹⁹ C) at 2 × 10⁶ m/s in 0.01 T: r = 9.1 × 10⁻³¹ × 2 × 10⁶ / (1.6 × 10⁻¹⁹ × 0.01) = 1.82 × 10⁻²⁴ / 1.6 × 10⁻²¹ = 1.14 × 10⁻³ m = 1.14 mm.
Long wire, 10 A at 5 cm: B = 4π × 10⁻⁷ × 10 / (2π × 0.05) = 4 × 10⁻⁵ T.
Solenoid with 1000 turns/m, 2 A: B = 4π × 10⁻⁷ × 1000 × 2 = 2.51 × 10⁻³ T.

**Common errors.** Using the right hand where the left is needed; forgetting that a magnetic force does no work; mixing conventional current with electron flow when applying Fleming's rule; treating shunt and series resistance as interchangeable.

> **🧠 Mnemonic — Fleming's rules**
> **Left = Motor, Right = Generator (FBI)**
> Left hand — Motor: thuMb = Motion (force), First finger = Field, seCond finger = Current
> Right hand — Generator: thuMb = Motion, First finger = Field, seCond finger = induced Current
> FBI — Force, B (field), I (current) are the three directions
> *Why it sticks:* left hand uses a motor (current in, motion out); right hand is the generator (motion in, current out). The fingers follow the order F-B-I.

### Electromagnetic induction and alternating current

**Definition.** **Faraday's law:** the induced emf in a circuit equals the negative rate of change of magnetic flux through it, ε = −N dΦ/dt. **Lenz's law:** the direction of induced current opposes the change of flux that produces it. **Alternating current** varies sinusoidally with time, I = I₀ sin ωt.

**Key facts**
1. Magnetic flux Φ = BA cosθ (weber, Wb = T m²).
2. Motional emf ε = Blv.
3. Self-inductance L: ε = −L dI/dt (henry); energy stored ½LI²; solenoid L = μ₀n²Al. Mutual inductance M links two coils.
4. Generator (dynamo): rotating coil in a field, ε = NBAω sin ωt. Transformer: V_s/V_p = N_s/N_p = I_p/I_s (ideal); it works only on AC.
5. RMS values: I_rms = I₀/√2 ≈ 0.707 I₀; V_rms = V₀/√2. Household AC in India: 230 V rms, 50 Hz.
6. Reactances: X_L = ωL (rises with frequency); X_C = 1/(ωC) (falls with frequency). Impedance in series LCR: Z = √(R² + (X_L − X_C)²).
7. Resonance: X_L = X_C, ω₀ = 1/√(LC); impedance is minimum (= R) and current maximum. Quality factor Q = ω₀L/R.
8. Average power P = V_rms I_rms cosφ, with power factor cosφ = R/Z. For pure L or C the average power is zero (wattless current).
9. Phase: in a pure inductor, current lags voltage by 90°; in a pure capacitor, it leads by 90°; in a resistor they are in phase.

**Rules / formulas.** ε = −dΦ/dt (V); Z (Ω); f₀ = 1/(2π√(LC)).

**Worked example.** A coil of 100 turns and area 0.01 m² in a field changing from 0 to 0.5 T in 0.1 s (normal to the coil): ε = 100 × 0.01 × 0.5 / 0.1 = 5 V.
Transformer: 230 V primary with 1000 turns; to get 23 V use 100 turns; if the secondary supplies 2 A, the primary draws 2 × 23/230 = 0.2 A.
Series LCR with R = 30 Ω, X_L = 50 Ω, X_C = 10 Ω: Z = √(900 + 1600) = 50 Ω; with 100 V rms, I = 2 A; power factor = 30/50 = 0.6; P = 100 × 2 × 0.6 = 120 W (check I²R = 4 × 30 = 120 W).
Resonance: L = 0.1 H, C = 10 μF: f₀ = 1/(2π√(10⁻⁶)) = 1/(2π × 10⁻³) = 159 Hz.

**Common errors.** Quoting peak instead of rms for household voltage; saying a transformer works on DC; dropping the minus sign (Lenz's law) when judging direction; thinking a capacitor passes DC.

> **🧠 Mnemonic — phase in AC circuits**
> **CIVIL**
> C-I-V — in a Capacitor, I (current) leads V (voltage)
> V-I-L — in an inductor (L), V leads I
> *Why it sticks:* read the word as C-I-V (capacitor: I before V) and V-I-L (inductor: V before I).

---

## Module VI — Optics and Optical Instruments

### Reflection and refraction at plane and curved surfaces

**Definition.** **Reflection** is the return of light at a surface; **refraction** is the change of direction of light when it passes from one medium to another. **Refractive index** n = c/v = sin i / sin r. **Total internal reflection (TIR)** occurs when light travelling in a denser medium meets the boundary at an angle greater than the critical angle C, with sin C = 1/n.

**Key facts**
1. Laws of reflection: angle of incidence = angle of reflection; incident ray, reflected ray and normal lie in one plane. Plane mirror image: virtual, erect, same size, as far behind as the object is in front, laterally inverted.
2. Snell's law: n₁ sin i = n₂ sin r. Light bends towards the normal on entering a denser medium.
3. New Cartesian sign convention: distances measured from the pole/optical centre; the direction of incident light is positive; heights above the axis positive.
4. Spherical mirrors: f = R/2. Concave mirror: converging; convex: diverging (always a virtual, diminished image).
5. Lens: convex converges, concave diverges. Power P = 1/f (f in metres; unit dioptre). Power of combined thin lenses in contact adds.
6. TIR applications: optical fibre, prism binoculars, mirage, brilliance of diamond (critical angle about 24.4°).
7. Real depth / apparent depth = n. Glass slab shifts the ray laterally, not angularly.
8. Prism: δ = i + e − A; at minimum deviation n = sin((A + δ_m)/2) / sin(A/2); thin prism δ = (n − 1)A.

**Rules / formulas** (u object, v image, f focal length; lengths in m or cm)
- Mirror: 1/v + 1/u = 1/f; magnification m = −v/u = h'/h.
- Lens: 1/v − 1/u = 1/f; m = v/u.
- Refraction at a spherical surface: n₂/v − n₁/u = (n₂ − n₁)/R.
- Lens-maker: 1/f = (n − 1)(1/R₁ − 1/R₂).

**Worked example.** Concave mirror f = −10 cm, object at u = −30 cm: 1/v = 1/f − 1/u = −1/10 + 1/30 = −2/30, v = −15 cm (real, in front). m = −v/u = −(−15)/(−30) = −0.5: inverted, half-size.
Convex lens f = +20 cm, object at u = −40 cm: 1/v = 1/20 − 1/40 = 1/40, v = +40 cm; m = v/u = −1 (real, inverted, same size).
Critical angle for glass n = 1.5: sin C = 1/1.5 = 0.667, C = 41.8°.
Refraction: i = 30°, n = 1.5: sin r = 0.5/1.5 = 0.333, r = 19.5°.

**Common errors.** Ignoring signs (all distances in front of a mirror are negative in this convention); using 1/v + 1/u for lenses; treating f for a convex mirror as negative; thinking TIR can occur from rarer to denser medium; forgetting that power of a concave lens is negative.

> **🧠 Mnemonic — image nature at a glance**
> **RIVE**
> R — Real images are
> I — Inverted
> V — Virtual images are
> E — Erect
> *Why it sticks:* Real-Inverted and Virtual-Erect always go together for a single mirror or lens.

### Dispersion and scattering

**Definition.** **Dispersion** is the splitting of white light into its constituent colours on refraction, because refractive index varies with wavelength (violet bends most). **Scattering** is the redirection of light by particles; Rayleigh scattering intensity ∝ 1/λ⁴.

**Key facts**
1. Order in the spectrum from least to most bent: red, orange, yellow, green, blue, indigo, violet (red has the longest wavelength and the lowest n in glass).
2. Rainbow: refraction, internal reflection and dispersion in raindrops; primary bow has red outside, violet inside, viewed with the Sun behind the observer (about 42° from the antisolar direction).
3. The sky is blue and the Sun red at sunrise/sunset because short wavelengths scatter more; clouds look white as droplets are large and scatter all colours.
4. Dispersive power ω = (n_v − n_r)/(n_y − 1); an achromatic combination of crown and flint prisms/lenses removes colour fringes.
5. Electromagnetic spectrum, longest to shortest wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Visible range about 400 nm (violet) to 700 nm (red).
6. In vacuum all colours travel at c; in a medium, violet is slowest.

**Rules / formulas.** Cauchy: n = A + B/λ² (empirical); scattered intensity I ∝ 1/λ⁴; ratio for red (700 nm) to violet (400 nm) scattering: (700/400)⁴ = 9.4.

**Worked example.** Violet (400 nm) is scattered (700/400)⁴ = 1.75⁴ = 9.38 times more strongly than red (700 nm), explaining the blue sky.
Thin prism of angle 5° and n = 1.50 deviates: δ = (1.50 − 1)5° = 2.5°. For a flint prism with n_v = 1.66, n_r = 1.62, A = 5°: angular dispersion = (n_v − n_r)A = 0.04 × 5° = 0.2°.

**Common errors.** Saying red bends most; claiming the sky is blue because it reflects the sea; thinking a prism creates colours rather than separating them; reversing the rainbow order.

> **🧠 Mnemonic — colours of the spectrum**
> **VIBGYOR**
> V — Violet
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red
> *Why it sticks:* the standard name read from the shortest wavelength to the longest.

> **🧠 Mnemonic — electromagnetic spectrum (long to short wavelength)**
> **Raging Martians Invaded Venus Using X-ray Guns**
> Raging — Radio waves
> Martians — Microwaves
> Invaded — Infrared
> Venus — Visible light
> Using — Ultraviolet
> X-ray — X-rays
> Guns — Gamma rays
> *Why it sticks:* the alien sentence follows rising frequency and energy.

### Wave optics

**Definition.** **Wave optics** treats light as a wave. A **wavefront** is the locus of points in the same phase. **Huygens' principle:** every point on a wavefront is a source of secondary wavelets whose envelope gives the new wavefront. **Coherent sources** keep a constant phase difference. **Interference** is the redistribution of energy where coherent waves overlap; **diffraction** is the bending of waves around obstacles or apertures comparable to the wavelength.

**Key facts**
1. Young's double-slit experiment: fringe width β = λD/d (D slit-screen distance, d slit separation). Bright fringes at path difference nλ; dark at (n + ½)λ. Fringes are equally spaced for monochromatic light.
2. Single-slit diffraction: central maximum is wide and bright; minima at a sinθ = nλ (n = 1, 2, ...); width of the central maximum 2λD/a.
3. Polarisation shows light is transverse. Brewster's law: tan i_p = n. Polaroids transmit one plane of vibration; Malus's law I = I₀ cos²θ.
4. Reflection and refraction can be explained from Huygens' construction; the wave speed is lower in a denser medium, and frequency stays unchanged.
5. Resolving power depends on λ and aperture; Rayleigh criterion θ = 1.22λ/D.
6. Thin-film colours (soap bubbles) arise from interference; the path difference includes a phase change of π on reflection at a denser medium.

**Rules / formulas.** β = λD/d (m); path difference Δ = d sinθ ≈ dy/D; Malus I = I₀ cos²θ; Brewster tan i_p = n.

**Worked example.** λ = 600 nm, d = 0.3 mm, D = 1.5 m: β = 600 × 10⁻⁹ × 1.5 / (0.3 × 10⁻³) = 9 × 10⁻⁷ / 3 × 10⁻⁴ = 3 × 10⁻³ m = 3 mm. The third bright fringe lies at 3β = 9 mm from the centre.
Single slit: a = 0.2 mm, λ = 500 nm, D = 1 m: first minimum at y = λD/a = 5 × 10⁻⁷ / 2 × 10⁻⁴ = 2.5 × 10⁻³ m = 2.5 mm.
Malus: unpolarised light of 100 units through a polariser gives 50; through a second polariser at 60°: 50 × cos²60° = 12.5.
Brewster angle for glass n = 1.5: i_p = tan⁻¹(1.5) = 56.3°.

**Common errors.** Using white light and expecting equal-width fringes; confusing interference with diffraction; thinking sound can be polarised; saying frequency changes on refraction (it does not; speed and wavelength change).

> **🧠 Mnemonic — Young's fringe conditions**
> **Whole = Bright, Half = Dark**
> Whole — path difference nλ (whole number of wavelengths) gives bright
> Half — path difference (n + ½)λ (half-integer) gives dark
> *Why it sticks:* whole waves line up crest-to-crest; a half wave puts crest on trough.

### Optical instruments

**Definition.** Optical instruments use lenses/mirrors to form magnified or sharper images. Common ones: the human eye, simple microscope (magnifier), compound microscope, astronomical telescope, camera.

**Key facts**
1. Eye: near point 25 cm (least distance of distinct vision D), far point infinity. Myopia (short-sightedness) is corrected by a concave lens; hypermetropia by a convex lens; presbyopia by bifocals; astigmatism by cylindrical lenses.
2. Simple microscope: M = 1 + D/f (image at near point) or D/f (image at infinity).
3. Compound microscope: objective of short focal length and eyepiece; M ≈ (L/f_o)(D/f_e) for final image at infinity (tube length L ≈ v_o). Final image inverted and virtual.
4. Astronomical telescope: M = f_o / f_e in normal adjustment (final image at infinity); tube length f_o + f_e. Large aperture gives greater light gathering and resolving power. Reflecting telescopes avoid chromatic aberration.
5. Camera: lens forms a real inverted image on a film/sensor; f-number = f/aperture.
6. Lens defects: spherical and chromatic aberration.

**Rules / formulas.** Lens-power for correction: P = 1/f (dioptre). M (telescope) = −f_o/f_e (negative sign for inversion).

**Worked example.** Telescope with f_o = 100 cm and f_e = 5 cm: M = 100/5 = 20; length = 105 cm.
Compound microscope: f_o = 1 cm, f_e = 5 cm, tube length L = 15 cm, D = 25 cm: M = (15/1)(25/5) = 15 × 5 = 75.
Myopia: far point 2 m. Required lens has f = −2 m (image of a distant object at the far point): P = −0.5 D.
Magnifier f = 5 cm: M = 1 + 25/5 = 6 (image at near point) or 5 (image at infinity).

**Common errors.** Using the wrong lens for myopia; using D = 25 cm in metres inconsistently; claiming a telescope magnifies objects (it increases the apparent angular size); mixing up the objective and eyepiece roles in the microscope (short f for both, but objective much shorter).

> **🧠 Mnemonic — defects of vision and their lenses**
> **MyoCave, HyperConvex**
> Myo — Myopia (short sight) uses Concave (diverging) lens
> Hyper — Hypermetropia (long sight) uses Convex (converging) lens
> *Why it sticks:* the "Myo" words end the problem with "cave" (concave), "Hyper" with "vex".

---

## Module VII — Atoms and Nuclei

### Structure of the atom

**Definition.** The **Bohr model** (hydrogen-like atoms) postulates that an electron moves in certain stationary circular orbits without radiating, with angular momentum mvr = nh/2π (n = 1, 2, 3...), and emits or absorbs a photon of energy hf = E_i − E_f on jumping between orbits.

**Key facts**
1. Rutherford's alpha-scattering experiment: most alpha particles pass through, a few deflect by large angles, very few rebound; the atom has a tiny dense positively charged nucleus (about 10⁻¹⁵ m) while the atom is about 10⁻¹⁰ m. Thomson's plum pudding model was replaced.
2. Bohr energies for hydrogen: Eₙ = −13.6 eV / n². Ground state E₁ = −13.6 eV; ionisation energy = 13.6 eV. Bohr radius a₀ = 0.529 × 10⁻¹⁰ m; orbital radius rₙ = n² a₀.
3. Spectral series: Lyman (to n = 1, ultraviolet), Balmer (to n = 2, visible), Paschen (to n = 3, infrared), Brackett (to n = 4), Pfund (to n = 5).
4. Rydberg formula 1/λ = R (1/n_f² − 1/n_i²), with R = 1.097 × 10⁷ m⁻¹.
5. Limitations: Bohr's model fails for multi-electron atoms and does not explain fine structure or intensities.

**Rules / formulas.** hf = E_i − E_f; E (eV) = 1240 / λ (nm) (since hc = 1240 eV nm); 1 eV = 1.6 × 10⁻¹⁹ J.

**Worked example.** n = 3 to n = 2 transition (Balmer H-α): ΔE = 13.6 (1/4 − 1/9) = 13.6 × 5/36 = 1.89 eV; λ = 1240 / 1.89 = 656 nm (red). Check with Rydberg: 1/λ = 1.097 × 10⁷ × 5/36 = 1.524 × 10⁶ m⁻¹, λ = 656 nm.
Energy of n = 4 in H: −13.6/16 = −0.85 eV. Radius of n = 2: 4 × 0.529 = 2.12 Å.
Energy to ionise from n = 2: 13.6/4 = 3.4 eV.

**Common errors.** Forgetting the negative sign (bound states have negative energy); using the Balmer formula for the Lyman series; claiming Bohr's orbits are visible paths (quantum mechanics replaces them with probabilities); using Å and m together.

> **🧠 Mnemonic — hydrogen spectral series (final level 1 to 5)**
> **Large Bears Pick Big Pears**
> Large — Lyman (n = 1, UV)
> Bears — Balmer (n = 2, visible)
> Pick — Paschen (n = 3, IR)
> Big — Brackett (n = 4, IR)
> Pears — Pfund (n = 5, far IR)
> *Why it sticks:* the initials L-B-P-B-P give the order of the final level 1 to 5.

### Dual nature of radiation and matter

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficient frequency falls on it. **de Broglie hypothesis:** all moving matter has an associated wavelength λ = h/p. Light has both wave and particle (photon) properties.

**Key facts**
1. Experimental facts: there is a threshold frequency f₀ below which no emission occurs, however intense the light; emission is instantaneous; the maximum kinetic energy depends on frequency, not intensity; the photocurrent (number of electrons) is proportional to intensity.
2. Einstein's equation: hf = φ + K_max, with work function φ = hf₀. Stopping potential V₀: eV₀ = K_max.
3. Photon energy E = hf = hc/λ; momentum p = h/λ. Planck's constant h = 6.63 × 10⁻³⁴ J s.
4. Electron diffraction (Davisson-Germer) confirmed matter waves.
5. de Broglie wavelength for an electron accelerated through V volts: λ = 1.227 / √V nm (V in volts).
6. The wave theory of light could not explain threshold frequency or instantaneous emission.

**Rules / formulas.** K_max = hf − φ; λ = h/(mv) = h/√(2mK); hc = 1240 eV nm = 1.99 × 10⁻²⁵ J m.

**Worked example.** Sodium, φ = 2.3 eV, light of λ = 400 nm: photon energy = 1240/400 = 3.1 eV; K_max = 3.1 − 2.3 = 0.8 eV; stopping potential 0.8 V. The threshold wavelength = 1240/2.3 = 539 nm.
de Broglie: electron at 100 V: λ = 1.227/√100 = 0.1227 nm. A 0.1 kg ball at 10 m/s: λ = 6.63 × 10⁻³⁴ / 1 = 6.63 × 10⁻³⁴ m (undetectably small).
Number of photons: a 100 W bulb emitting 5% as 500 nm light: photon energy 1240/500 = 2.48 eV = 3.97 × 10⁻¹⁹ J; N per second = 5 / 3.97 × 10⁻¹⁹ = 1.26 × 10¹⁹.

**Common errors.** Believing brighter light gives faster electrons; using intensity to change the threshold; forgetting to convert eV to J; thinking macroscopic objects show wave behaviour.

> **🧠 Mnemonic — photoelectric facts**
> **FIT-I**
> F — Frequency sets the electron energy
> I — Intensity sets the number of electrons
> T — Threshold frequency must be crossed
> I — Instantaneous emission
> *Why it sticks:* the electrons "fit" only if frequency passes the threshold.

### Nuclei and radioactivity

**Definition.** The **nucleus** has protons and neutrons (nucleons). The **mass number** A = Z + N. **Radioactivity** is spontaneous disintegration of unstable nuclei emitting α, β or γ radiation.

**Key facts**
1. Nuclear radius R = R₀ A^(1/3), R₀ ≈ 1.2 × 10⁻¹⁵ m; density about 10¹⁷ kg/m³, the same for all nuclei.
2. Atomic mass unit 1 u = 1.66 × 10⁻²⁷ kg = 931.5 MeV/c². Isotopes: same Z, different A; isobars: same A; isotones: same N.
3. Mass defect Δm = (Zm_p + Nm_n) − M_nucleus; binding energy BE = Δm × 931.5 MeV (Δm in u). Binding energy per nucleon peaks near iron (A ≈ 56, about 8.8 MeV).
4. Alpha: helium nucleus (₂He⁴), strongly ionising, least penetrating. Beta: electron or positron, medium. Gamma: photon, weakly ionising, most penetrating. Alpha decay lowers A by 4 and Z by 2; β⁻ decay raises Z by 1.
5. Decay law: N = N₀ e^(−λt); half-life T½ = 0.693/λ; mean life τ = 1/λ; activity A = λN (becquerel, 1 Bq = 1 decay/s; 1 curie = 3.7 × 10¹⁰ Bq).
6. After n half-lives, N = N₀ / 2ⁿ.
7. The strong nuclear force is short-range, attractive, charge independent.

**Rules / formulas.** N = N₀(1/2)^(t/T½); E = Δm c²; A = A₀ e^(−λt).

**Worked example.** Half-life 10 days; initial 80 g. After 30 days (3 half-lives): 80/8 = 10 g left.
Binding energy of helium-4: mass of 2p + 2n = 2(1.00728) + 2(1.00867) = 4.03190 u (using nucleon masses); nuclear mass ≈ 4.00151 u; Δm = 0.03039 u; BE = 0.03039 × 931.5 = 28.3 MeV, i.e. 7.1 MeV per nucleon.
λ for T½ = 1600 years: 0.693/1600 = 4.33 × 10⁻⁴ per year.
Decay chain: ₉₂U²³⁸ emits α: ₉₀Th²³⁴.

**Common errors.** Using atomic masses and nuclear masses interchangeably without noting electrons; thinking half-life means half the total life; claiming gamma emission changes Z or A; forgetting that radioactivity is statistical.

> **🧠 Mnemonic — penetrating power of radiations**
> **A-B-C: Alpha stopped by paper, Beta by aluminium, Gamma by lead**
> Alpha — stopped by a sheet of paper
> Beta — stopped by a thin sheet of aluminium
> Gamma — needs thick lead (or concrete)
> *Why it sticks:* the alphabet runs from least penetrating to most.

### Nuclear fission and fusion

**Definition.** **Nuclear fission** is the splitting of a heavy nucleus into two lighter nuclei with release of energy and neutrons. **Nuclear fusion** is the joining of two light nuclei into a heavier one with release of energy.

**Key facts**
1. Fission example: ₉₂U²³⁵ + ₀n¹ → Ba + Kr + 3 ₀n¹ + about 200 MeV. Chain reaction needs a critical mass; controlled in a reactor, uncontrolled in a bomb.
2. Reactor parts: fuel (enriched uranium), moderator (heavy water, graphite) to slow neutrons, control rods (cadmium or boron) to absorb neutrons, coolant, shielding.
3. Fusion: ₁H² + ₁H³ → ₂He⁴ + ₀n¹ + 17.6 MeV. Requires temperatures of about 10⁷ to 10⁸ K to overcome Coulomb repulsion. The Sun's energy comes from fusion (proton-proton cycle: 4 ¹H → He⁴ + 2 positrons + 2 neutrinos + about 26.7 MeV).
4. Energy per unit mass is greater for fusion than for fission.
5. Energy arises from higher binding energy per nucleon in the products (mass converted: E = Δm c²).
6. Hazards of fission: radioactive waste, accidents. Fusion is cleaner but not yet commercially achieved.

**Rules / formulas.** Q = (m_reactants − m_products) c²; 1 u of mass → 931.5 MeV.

**Worked example.** Mass converted in a reactor: if a plant releases 3 × 10¹⁶ J per year from fission, Δm = E/c² = 3 × 10¹⁶ / (9 × 10¹⁶) = 0.33 kg per year.
Fission energy per gram of U-235: 200 MeV × (6.02 × 10²³ / 235) = 200 × 2.56 × 10²¹ MeV = 5.1 × 10²³ MeV = 5.1 × 10²³ × 1.6 × 10⁻¹³ J = 8.2 × 10¹⁰ J.
Fusion: deuteron mass 2.0141 u + tritium 3.0160 u = 5.0301 u; products He-4 4.0026 u + n 1.0087 u = 5.0113 u; Δm = 0.0188 u; Q = 0.0188 × 931.5 = 17.5 MeV.

**Common errors.** Confusing which process joins and which splits; thinking control rods are fuel; claiming fission needs high temperature (fusion does); forgetting that heavy water or graphite only slows neutrons.

> **🧠 Mnemonic — fission versus fusion**
> **FISsion = SPLIT, FUSion = FUSE**
> FIS — Fission splits heavy nuclei (U, Pu)
> FUS — Fusion fuses light nuclei (H isotopes)
> *Why it sticks:* the first three letters of each word carry the action.

---

## Module VIII — Semiconductor Devices and Communication Systems

### Semiconductors and p-n junction

**Definition.** A **semiconductor** has conductivity between conductor and insulator, with a small energy gap (silicon about 1.1 eV, germanium about 0.7 eV). **Doping** adds impurity atoms. A **p-n junction** forms when p-type and n-type regions join.

**Key facts**
1. Energy bands: valence band, conduction band, forbidden gap. Conductors: overlapping bands; insulators: wide gap (above about 3 eV).
2. Intrinsic semiconductor: electrons and holes in equal numbers; resistance falls with temperature.
3. n-type: doped with pentavalent donors (P, As, Sb); electrons are majority carriers. p-type: doped with trivalent acceptors (B, Al, In); holes are majority carriers. Both remain electrically neutral overall.
4. At the junction, diffusion of carriers sets up a depletion region and a barrier potential (about 0.7 V for Si, 0.3 V for Ge).
5. Forward bias (p to positive): depletion layer narrows, current flows. Reverse bias: it widens, only a tiny leakage current flows.
6. Mass-action law: n_i² = n_e n_h in doped material.

**Rules / formulas.** Current I = I₀ (e^(eV/kT) − 1) (diode equation, ideal); conductivity σ = e(n_e μ_e + n_h μ_h).

**Worked example.** Silicon with n_i = 1.5 × 10¹⁶ m⁻³ doped with 5 × 10²² m⁻³ donors: n_e ≈ 5 × 10²², so n_h = n_i²/n_e = 2.25 × 10³² / 5 × 10²² = 4.5 × 10⁹ m⁻³.
Wavelength for photon of silicon gap: λ = 1240/1.1 = 1127 nm (infrared).

> ⚠️ Unverified — Typical intrinsic carrier density for Si at 300 K is quoted differently in sources (about 1.5 × 10¹⁶ m⁻³ here); the NIOS book may use another value. Method is unaffected.

**Common errors.** Saying a p-type crystal is positively charged; thinking holes are physical particles that move as such (they represent missing electrons); claiming conductivity of a semiconductor falls with heating; mixing majority and minority carriers.

> **🧠 Mnemonic — dopants**
> **N-Penta, P-Tri**
> N — n-type uses Pentavalent donors (extra electron)
> P — p-type uses Trivalent acceptors (a hole)
> *Why it sticks:* N goes with five-valent "Penta", P with three-valent "Tri".

### Diodes and transistors

**Definition.** A **diode** is a p-n junction that conducts mainly in one direction. A **transistor** is a three-terminal device (emitter, base, collector) with two junctions (n-p-n or p-n-p) used for amplification and switching.

**Key facts**
1. Rectifiers: half-wave (one diode, output frequency equals input), full-wave (two or four diodes, output frequency twice input). A filter capacitor smooths the output.
2. Zener diode works in reverse breakdown for voltage regulation. LEDs emit light when forward biased; photodiodes work in reverse bias; solar cells convert light to emf.
3. Transistor currents: I_E = I_B + I_C. The emitter is heavily doped, the base thin and lightly doped, the collector larger. Normal operation: emitter-base forward biased, collector-base reverse biased.
4. Common-emitter: current gain β = I_C/I_B (about 20-200); α = I_C/I_E (<1), β = α/(1 − α). Voltage gain in CE amplifier has a 180° phase shift.
5. Transistor as a switch: cut-off (OFF) and saturation (ON). As an amplifier: active region.
6. Logic gates: AND (output 1 only if all inputs are 1), OR (1 if any input is 1), NOT (inverts), NAND and NOR are universal gates; Boolean: Y = A·B (AND), Y = A + B (OR), Y = Ā (NOT).

**Rules / formulas.** I_E = I_B + I_C; β = ΔI_C/ΔI_B; voltage gain A_v = β R_L / R_in.

**Worked example.** I_B = 40 μA, β = 100: I_C = 4 mA; I_E = 4 + 0.04 = 4.04 mA; α = 4/4.04 = 0.99.
Amplifier: R_in = 1 kΩ, R_L = 5 kΩ, β = 100: A_v = 100 × 5000/1000 = 500.
Rectifier: 50 Hz input: half-wave output ripple 50 Hz; full-wave 100 Hz.
NAND of inputs 1,1: AND gives 1, NOT gives 0.

**Common errors.** Reverse-biasing the emitter-base junction; calling ripple frequency the same for full-wave; confusing α and β; thinking the transistor creates energy (the supply provides it).

> **🧠 Mnemonic — logic gates**
> **AND = ALL, OR = ANY, NOT = FLIP**
> AND — output 1 only if all inputs are 1
> OR — output 1 if any input is 1
> NOT — flips the input
> *Why it sticks:* the words ALL, ANY and FLIP give the truth rule directly.

### Communication systems

**Definition.** A **communication system** transfers information from a source to a destination. **Modulation** varies a characteristic (amplitude, frequency or phase) of a high-frequency **carrier** wave in accordance with the message (baseband) signal.

**Key facts**
1. Block diagram: information source, transmitter (with modulator), channel, receiver (with demodulator), destination (also noise enters at the channel).
2. Analog signals are continuous; digital signals are discrete (binary). Bandwidth is the range of frequencies a signal or channel needs; audio about 20 Hz-20 kHz, speech about 3 kHz.
3. Types of modulation: amplitude (AM), frequency (FM), phase (PM); pulse modulation for digital. In AM, modulation index m = A_m/A_c (≤ 1 to avoid distortion); AM produces sidebands f_c ± f_m, bandwidth 2f_m. AM broadcast is typically in MF/HF; FM has better noise immunity.
4. Propagation: ground (surface) wave for low frequencies; sky wave through reflection by the ionosphere (about 3-30 MHz); space (line-of-sight) wave for VHF and higher; satellite communication uses microwaves with uplink and downlink.
5. Maximum range for line-of-sight TV: d = √(2Rh) for one antenna of height h (R = 6.4 × 10⁶ m).
6. Why modulate: practical antenna size (about λ/4), avoiding overlap of signals, reducing noise.
7. Media: twisted pair, coaxial cable, optical fibre (TIR), free space. Examples: radio, television, mobile, internet, radar.

**Rules / formulas.** Modulation index m = A_m / A_c; AM bandwidth = 2f_m; antenna length ≈ λ/4 with λ = c/f.

**Worked example.** Carrier 1 MHz modulated by a 5 kHz tone, A_c = 10 V, A_m = 6 V: m = 0.6; sidebands at 995 kHz and 1005 kHz; bandwidth = 10 kHz.
Antenna for 1 MHz: λ = 3 × 10⁸ / 10⁶ = 300 m; λ/4 = 75 m (hence modulation is required for audio at 5 kHz where λ/4 would be 15 km).
Tower of 100 m: d = √(2 × 6.4 × 10⁶ × 100) = √(1.28 × 10⁹) = 3.58 × 10⁴ m ≈ 36 km.

**Common errors.** Mixing up carrier and message; taking m > 1 as acceptable; saying FM changes amplitude; thinking sky waves work at all frequencies (very high frequencies pass through the ionosphere).

> **🧠 Mnemonic — block diagram of communication**
> **Some Taxis Carry Rich Dads**
> Some — Source
> Taxis — Transmitter
> Carry — Channel
> Rich — Receiver
> Dads — Destination
> *Why it sticks:* the story of a taxi carrying a person from the start to the finish.

---

## Practicals (Laboratory work, 20 marks)

### Practicals

**Definition.** The practical component is assessed at the Accredited Institution against the NIOS Physics laboratory manual. Skills tested: measurement, observation, tabulation, graph plotting, calculation of the result with error discussion, and viva.

> ⚠️ Unverified — The experiment list is indicative (per the syllabus note); the definitive list is in the NIOS Physics (312) Lab Manual. Typical experiments covered here: vernier callipers and screw gauge, simple pendulum, spring constant, resonance tube, Ohm's law and resistivity, potentiometer, focal length of mirrors and lenses, refractive index of a prism, diode characteristics.

**Key facts and formulas**
1. Least count (LC) of vernier callipers = 1 main scale division − 1 vernier scale division (typically 0.1 mm = 0.01 cm). Reading = MSR + VSR × LC − zero error. Screw gauge LC = pitch / number of circular divisions (typically 0.5 mm / 50 = 0.01 mm).
2. Simple pendulum: T = 2π√(l/g) so g = 4π²l/T²; plot l against T² (slope = g/4π²). Measure time for 20-30 oscillations, length from the point of suspension to the centre of the bob; use small angles (< 10°).
3. Spring constant: F = kx, or T = 2π√(m/k) so T² vs m has slope 4π²/k.
4. Resonance tube: first resonance l₁ + e = λ/4 and second l₂ + e = 3λ/4, so λ = 2(l₂ − l₁), v = fλ; end correction e = 0.3d (d = tube diameter) is also commonly quoted.
5. Ohm's law and resistivity: V-I graph is a straight line with slope R; ρ = RA/l with A = πd²/4. Ammeter in series, voltmeter in parallel.
6. Potentiometer: the null (balance) condition draws no current from the cell, so emf ratio ε₁/ε₂ = l₁/l₂.
7. Focal length: concave mirror by finding the real inverted image at u = v = 2f (centre of curvature) or by the u-v method (1/f = 1/u + 1/v); convex lens by the u-v graph or the distant object method; the displacement method gives f = (D² − x²)/(4D) (D object-screen distance, x lens shift between the two positions).
8. Prism: plot the angle of deviation against angle of incidence; the minimum of the curve is δ_m; then n = sin((A + δ_m)/2) / sin(A/2).
9. Diode characteristics: plot I against V for forward and reverse bias; knee voltage about 0.7 V (Si) and 0.3 V (Ge).

**Worked example.** *Vernier:* main scale 1 mm per division, 10 vernier divisions = 9 main divisions, so LC = 1 − 0.9 = 0.1 mm. Reading: MSR 2.4 cm, vernier coincidence 6th division, zero error +0.02 cm: reading = 2.4 + 6 × 0.01 − 0.02 = 2.44 cm.
*Pendulum:* l = 1.000 m, 20 oscillations in 40.2 s: T = 2.01 s; g = 4π² × 1.000 / 2.01² = 39.478 / 4.040 = 9.77 m/s².
*Resonance tube:* f = 512 Hz, l₁ = 16.0 cm, l₂ = 49.5 cm: λ = 2 × 33.5 = 67.0 cm; v = 512 × 0.67 = 343 m/s.
*Resistivity:* R = 4.0 Ω, l = 1.0 m, d = 0.40 mm: A = π(0.4 × 10⁻³)²/4 = 1.257 × 10⁻⁷ m²; ρ = 4.0 × 1.257 × 10⁻⁷ / 1.0 = 5.0 × 10⁻⁷ Ω m.

**Common errors.** Ignoring zero error (add if negative, subtract if positive); measuring a single oscillation; including the bob's length wrongly in a pendulum; leaving the screw gauge ratchet unused; connecting the ammeter in parallel; reading the meniscus or scale from the side (parallax); using more than the small-angle amplitude.

> **🧠 Mnemonic — laboratory measurements**
> **LC-ZERO-PAR**
> LC — find the Least Count first
> ZERO — note and correct the Zero error
> PAR — avoid Parallax when reading a scale
> *Why it sticks:* the three steps before every reading, in order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | the seven SI base units | MKS AKMC | M — Metre (length) · K — Kilogram (mass) · S — Second (time) · A — Ampere (current) · K — Kelvin (temperature) · M — Mole (amount of substance) · C — Candela (luminous intensity) |
| 2 | resolving a vector into components | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse (so A_y = A sinθ is the side opposite the angle) · CAH — Cosine = Adjacent / Hypotenuse (so Aₓ = A cosθ is the side next to the angle) · TOA — Tangent = Opposite / Adjacent (so tanθ = A_y / Aₓ) |
| 3 | equations of uniformly accelerated motion | VAT, SUAT, VUAS | VAT — v = u + at (no s) · SUAT — s = ut + ½at² (no v) · VUAS — v² = u² + 2as (no t) |
| 4 | Newton's three laws | I-FA-AR | I — Inertia (first law) · FA — Force = mass × Acceleration (second law) · AR — Action–Reaction (third law) |
| 5 | projectile formulae | TIME-HIGH-FAR | T — Time of flight uses 2u sinθ over g · H — Height uses u² sin²θ over 2g · F — Far (range) uses u² sin2θ over g |
| 6 | Kepler's three laws | OAP | O — Orbits are ellipses (Sun at a focus) · A — Areas swept are equal in equal times · P — Period squared is proportional to semi-major axis cubed |
| 7 | energy and power units | JWK-P | J — Joule for work/energy · W — Watt for power · K — kWh = 3.6 × 10⁶ J (the electricity "unit") · P — Power = Work / time |
| 8 | moments of inertia (1 : ½ : ⅖ : ⅔) | Rich Dads Send Hampers | Rich — Ring, MR² (factor 1) · Dads — Disc, ½MR² · Send — Solid sphere, ⅖MR² · Hampers — Hollow sphere, ⅔MR² |
| 9 | the three moduli | Young Boys Run | Young — Young's modulus (length change, longitudinal stress) · Boys — Bulk modulus (volume change, pressure) · Run — Rigidity modulus (shape change, shear) |
| 10 | terms in Bernoulli's equation | PKP | P — Pressure term (P) · K — Kinetic energy per volume (½ρv²) · P — Potential energy per volume (ρgh) |
| 11 | modes of heat transfer | CCR | C — Conduction (contact, solids) · C — Convection (moving fluid) · R — Radiation (waves, vacuum possible) |
| 12 | which gas law holds which quantity constant | BCG = TPV | B — Boyle: Temperature constant · C — Charles: Pressure constant · G — Gay-Lussac: Volume constant |
| 13 | thermodynamic processes | Tom Visits Paris Quietly | Tom — Isothermal: Temperature constant (ΔU = 0) · Visits — Isochoric: Volume constant (W = 0) · Paris — Isobaric: Pressure constant · Quietly — Adiabatic: Q = 0 (no heat exchanged) |
| 14 | speed and acceleration in SHM | MEAN-fast, END-pull | MEAN — at the mean position speed is maximum, acceleration zero · END — at the end points speed is zero, acceleration maximum |
| 15 | harmonics in pipes | Open ALL, Closed ODD | Open — open pipe gives all harmonics (1, 2, 3...) · Closed — closed pipe gives only odd harmonics (1, 3, 5...) |
| 16 | behaviour of charges | Like repel, Unlike attract (LURA) | L — Like charges repel · U — Unlike charges attract |
| 17 | capacitor combinations | CAPS: Capacitors Add in Parallel, Series reciprocal | C — Capacitors · A — Add directly · P — in Parallel · S — Series uses the reciprocal sum |
| 18 | resistor colour code (0 to 9) | BB ROY of Great Britain had a Very Good Wife | B — Black 0 · B — Brown 1 · R — Red 2 · O — Orange 3 · Y — Yellow 4 · G — Green 5 · B — Blue 6 · V — Violet 7 · G — Grey 8 · W — White 9 |
| 19 | Fleming's rules | Left = Motor, Right = Generator (FBI) | Left hand — Motor: thuMb = Motion (force), First finger = Field, seCond finger = Current · Right hand — Generator: thuMb = Motion, First finger = Field, seCond finger = induced Current · FBI — Force, B (field), I (current) are the three directions |
| 20 | phase in AC circuits | CIVIL | C-I-V — in a Capacitor, I (current) leads V (voltage) · V-I-L — in an inductor (L), V leads I |
| 21 | image nature at a glance | RIVE | R — Real images are · I — Inverted · V — Virtual images are · E — Erect |
| 22 | colours of the spectrum | VIBGYOR | V — Violet · I — Indigo · B — Blue · G — Green · Y — Yellow · O — Orange · R — Red |
| 23 | electromagnetic spectrum (long to short wavelength) | Raging Martians Invaded Venus Using X-ray Guns | Raging — Radio waves · Martians — Microwaves · Invaded — Infrared · Venus — Visible light · Using — Ultraviolet · X-ray — X-rays · Guns — Gamma rays |
| 24 | Young's fringe conditions | Whole = Bright, Half = Dark | Whole — path difference nλ (whole number of wavelengths) gives bright · Half — path difference (n + ½)λ (half-integer) gives dark |
| 25 | defects of vision and their lenses | MyoCave, HyperConvex | Myo — Myopia (short sight) uses Concave (diverging) lens · Hyper — Hypermetropia (long sight) uses Convex (converging) lens |
| 26 | hydrogen spectral series (final level 1 to 5) | Large Bears Pick Big Pears | Large — Lyman (n = 1, UV) · Bears — Balmer (n = 2, visible) · Pick — Paschen (n = 3, IR) · Big — Brackett (n = 4, IR) · Pears — Pfund (n = 5, far IR) |
| 27 | photoelectric facts | FIT-I | F — Frequency sets the electron energy · I — Intensity sets the number of electrons · T — Threshold frequency must be crossed · I — Instantaneous emission |
| 28 | penetrating power of radiations | A-B-C: Alpha stopped by paper, Beta by aluminium, Gamma by lead | Alpha — stopped by a sheet of paper · Beta — stopped by a thin sheet of aluminium · Gamma — needs thick lead (or concrete) |
| 29 | fission versus fusion | FISsion = SPLIT, FUSion = FUSE | FIS — Fission splits heavy nuclei (U, Pu) · FUS — Fusion fuses light nuclei (H isotopes) |
| 30 | dopants | N-Penta, P-Tri | N — n-type uses Pentavalent donors (extra electron) · P — p-type uses Trivalent acceptors (a hole) |
| 31 | logic gates | AND = ALL, OR = ANY, NOT = FLIP | AND — output 1 only if all inputs are 1 · OR — output 1 if any input is 1 · NOT — flips the input |
| 32 | block diagram of communication | Some Taxis Carry Rich Dads | Some — Source · Taxis — Transmitter · Carry — Channel · Rich — Receiver · Dads — Destination |
| 33 | laboratory measurements | LC-ZERO-PAR | LC — find the Least Count first · ZERO — note and correct the Zero error · PAR — avoid Parallax when reading a scale |

---

## Sources
- NIOS Senior Secondary Physics (312), Book 1 (Modules I-IV) and Book 2 (Modules V-VIII), and the Physics laboratory manual (as named in the parent syllabus; text not available to the notes builder).
- NCERT Physics Part 1 and Part 2 (Classes XI and XII) for standard derivations and formulas; CODATA values for constants, rounded as in school textbooks.
- Parent syllabus: `../NIOS_Class-11_Science-PCM.md`, section 3.2 (Physics 312).
