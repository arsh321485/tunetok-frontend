---
notes_for: school|CISCE|Class-11|Science-PCM
board: CISCE
level: Class 11 (Senior Secondary, ISC Year 2028 cycle)
subject: Physics
textbook: ISC Physics Class 11 (Nootan / Kumar & Mittal); reference H.C. Verma Concepts of Physics Vol 1; NCERT Physics Class 11
session: 2026-27
units_covered: 10
mnemonic_count: 10
last_written: 2026-10-20
---

# CISCE ISC Class 11 — Physics: Complete Study Notes
*Based on the syllabus in `../CISCE_Class-11_Science-PCM.md` (section 3.1) · Theory 70 + Practical 15 + Project 10 + File 5*

## How to use these notes
Every sub-topic of the syllabus table is its own heading, in syllabus order. Each has definition, key facts, formulae, a worked example, common errors and (where there is a list) a mnemonic. All mnemonics are collected in the Master List at the end. Take g = 9.8 m/s² unless stated; the syllabus unit weightages are flagged as indicative in the parent file.

---

## Unit 1 — Physical World & Measurement

### 1.1 Scope and excitement of physics
**Definition.** **Physics** is the study of the basic laws of nature and their manifestation in different phenomena.
**Key facts**
1. Two approaches: **unification** (explain many phenomena by few laws) and **reductionism** (derive properties of a complex system from its constituents).
2. Scope runs from ~10⁻¹⁵ m (nuclear) to ~10²⁶ m (universe); time from ~10⁻²² s to ~10¹⁸ s.
3. Links to technology: steam engine–thermodynamics, diode/transistor–semiconductor physics, nuclear reactor–fission.
**Worked example.** Newton's law of gravitation explains both a falling apple and planetary motion: an example of unification.
**Common errors.** Calling physics "only formulae"; examiners want the idea of laws, scope and technology links.

### 1.2 Fundamental forces
**Definition.** The four **fundamental forces** are the basic interactions from which all other forces arise.
**Key facts**
| Force | Relative strength | Range | Mediator |
|---|---|---|---|
| Strong nuclear | 1 | ~10⁻¹⁵ m | gluons (mesons in older treatment) |
| Electromagnetic | ~10⁻² | infinite | photon |
| Weak nuclear | ~10⁻⁶ | ~10⁻¹⁸ m | W and Z bosons |
| Gravitational | ~10⁻³⁸ | infinite | graviton (hypothetical) |
**Worked example.** Why is gravity noticeable on large scales though weakest? It is always attractive and matter is electrically neutral overall, so EM forces cancel.
**Common errors.** Saying gravity is strongest because planets are held by it.
> **🧠 Mnemonic — Four fundamental forces, strongest to weakest**
> **S E W G ("Some Elephants Walk Gracefully")**
> S — Strong
> E — Electromagnetic
> W — Weak
> G — Gravitational
> *Why it sticks:* Elephants walking gracefully is an odd image, so the order stays.

### 1.3 Nature of physical laws
**Definition.** A **physical law** is a statement, usually mathematical, of a regularity in nature that holds under stated conditions.
**Key facts**
1. Laws are universal and verified by experiment; theories are revised when contradicted.
2. **Conservation laws**: energy, linear momentum, angular momentum, charge.
3. Symmetries (space, time translation, rotation) underlie conservation laws (Noether; mention only).
**Worked example.** Conservation of momentum is used in collisions regardless of the force involved.
**Common errors.** Treating conservation of KE as a law; it holds only in elastic collisions.

### 1.4 Units and dimensions
**Definition.** A **unit** is the standard used to measure a physical quantity; the **dimensions** of a quantity are the powers to which fundamental quantities must be raised to represent it.
**Key facts**
1. Fundamental (base) quantities: length [L], mass [M], time [T], current [A], temperature [K], amount of substance [mol], luminous intensity [cd].
2. Derived quantities are expressed through them: velocity [LT⁻¹], force [MLT⁻²], energy [ML²T⁻²], pressure [ML⁻¹T⁻²], power [ML²T⁻³].
3. Dimensionless: angle, strain, refractive index, relative density.
**Worked example.** Dimensions of force: F = ma → [M][LT⁻²] = [MLT⁻²].
**Common errors.** Confusing unit with dimension; writing dimensions of angle as [L].
> **🧠 Mnemonic — Seven SI base quantities and units**
> **"Large Mice Take Cheese; Kittens Make Cats"** (L, M, T, C, K, M, C)
> L — length: metre
> M — mass: kilogram
> T — time: second
> C — electric current: ampere
> K — temperature: kelvin
> M — amount of substance: mole
> C — luminous intensity: candela
> *Why it sticks:* A silly cartoon chain in the standard textbook order. (Home-made; no standard one exists.)

### 1.5 SI system
**Definition.** The **International System of Units (SI)** is the coherent metric system adopted worldwide, with seven base units and two supplementary angle units (radian, steradian).
**Key facts**
1. 1 m = distance light travels in 1/299 792 458 s in vacuum.
2. Since 2019 SI base units are defined via fixed constants (h, e, k, N_A, c, Δν_Cs, K_cd).
3. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, tera 10¹², milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹², femto 10⁻¹⁵.
**Worked example.** 5 nm = 5 × 10⁻⁹ m; 3 GHz = 3 × 10⁹ Hz.
**Common errors.** Writing "Kg" or "KM"; the symbol is kg, km, and unit names are not capitalised (newton, but N).

### 1.6 Dimensional analysis and its applications
**Definition.** **Dimensional analysis** uses the principle of homogeneity: every term in a valid equation has the same dimensions.
**Rules**
1. **Check** correctness of an equation.
2. **Derive** a relation among quantities (assuming product-of-powers form).
3. **Convert** units from one system to another: n₂ = n₁[M₁/M₂]ᵃ[L₁/L₂]ᵇ[T₁/T₂]ᶜ.
**Worked example.** Time period of a pendulum T ∝ lᵃ mᵇ gᶜ. [T] = [L]ᵃ[M]ᵇ[LT⁻²]ᶜ → b = 0, a + c = 0, −2c = 1 → c = −½, a = ½. T = k√(l/g).
**Common errors.** Believing dimensional analysis gives numerical constants (k = 2π needs experiment/theory) or works for sums of functions like sin, exp; it cannot handle quantities with more than three unknown powers.

### 1.7 Errors — systematic and random
**Definition.** An **error** is the difference between measured and true value. **Systematic errors** tend to be in one direction (instrumental, personal, imperfection in method, zero error); **random errors** vary unpredictably in magnitude and sign.
**Key facts**
1. Systematic errors can be reduced by better instruments/correcting zero error.
2. Random errors reduce by taking many readings and averaging.
3. Least count = smallest value an instrument can measure; it sets the instrumental error.
**Worked example.** A screw gauge with zero error +0.02 mm reads 3.56 mm; corrected reading = 3.56 − 0.02 = 3.54 mm.
**Common errors.** Applying zero correction with the wrong sign (positive error is subtracted).

### 1.8 Errors — absolute, relative and percentage
**Definition.** For readings a₁…aₙ, mean a_m = Σaᵢ/n. **Absolute error** Δaᵢ = |a_m − aᵢ|; **mean absolute error** Δa_mean = ΣΔaᵢ/n; **relative error** = Δa_mean/a_m; **percentage error** = (Δa_mean/a_m) × 100 %.
**Worked example.** Readings 2.63, 2.56, 2.42, 2.71, 2.80 s. Mean = 2.62. Absolute errors: 0.01, 0.06, 0.20, 0.09, 0.18; mean = 0.108 ≈ 0.11 s. Relative error = 0.11/2.62 = 0.042; percentage ≈ 4.2 %.
**Common errors.** Reporting the answer with more digits than the error allows; absolute error has units, relative error has none.

### 1.9 Propagation of errors
**Rules**
1. Sum/difference: Z = A ± B → ΔZ = ΔA + ΔB (absolute errors add).
2. Product/quotient: Z = AB or A/B → ΔZ/Z = ΔA/A + ΔB/B.
3. Power: Z = Aᵖ Bᵠ / Cʳ → ΔZ/Z = p ΔA/A + q ΔB/B + r ΔC/C.
**Worked example.** Density ρ = m/V, m = 5.0 ± 0.1 g, V = 2.0 ± 0.1 cm³. ρ = 2.5; Δρ/ρ = 0.02 + 0.05 = 0.07; Δρ = 0.175 ≈ 0.2. ρ = 2.5 ± 0.2 g/cm³.
**Common errors.** Subtracting errors in a difference (they always add); forgetting to multiply by the power.

### 1.10 Significant figures
**Definition.** **Significant figures** are the reliably known digits plus one uncertain digit.
**Rules**
1. All non-zero digits are significant. 2. Zeros between non-zero digits are significant. 3. Leading zeros are not. 4. Trailing zeros after a decimal point are significant. 5. Trailing zeros without a decimal point are ambiguous (use scientific notation).
6. Multiplication/division: result has as many sig. figs as the least precise factor. 7. Addition/subtraction: result has as many decimal places as the least precise term.
**Worked example.** 12.5 × 1.2 = 15 (2 s.f.). 12.62 + 0.4 = 13.0.
**Common errors.** Counting leading zeros (0.0045 has 2 s.f.); treating exact counts/definitions as limiting.

---

## Unit 2 — Kinematics

### 2.1 Motion in a straight line — position, displacement, average and instantaneous velocity and acceleration
**Definition.** **Displacement** is the shortest vector from initial to final position. **Average velocity** = displacement/time. **Instantaneous velocity** v = dx/dt. **Average acceleration** = Δv/Δt; **instantaneous** a = dv/dt = d²x/dt².
**Key facts**
1. Distance ≥ |displacement|; speed ≥ |velocity| (average).
2. Slope of x–t graph = velocity; slope of v–t = acceleration; area under v–t = displacement.
**Worked example.** x = 3t² + 2t. v = 6t + 2; at t = 2 s, v = 14 m/s; a = 6 m/s².
**Common errors.** Taking average speed as mean of speeds when distances (not times) are equal; use total distance/total time.

### 2.2 Uniformly accelerated motion and graphs
**Rules.** v = u + at; s = ut + ½at²; v² = u² + 2as; sₙ(th second) = u + a(2n − 1)/2.
**Key facts.** Free fall: a = g downward; v–t graph is straight line, x–t graph parabola.
**Worked example.** A car goes 10 → 30 m/s in 5 s. a = 4 m/s²; s = (10)(5) + ½(4)(25) = 100 m.
**Common errors.** Using the equations for non-constant acceleration; sign mistakes for upward throw (a = −g).
> **🧠 Mnemonic — Equations of motion**
> **"VUAT, SUAT, VUAS"** (v = u+at, s = ut+½at², v² = u²+2as)
> Each equation omits one variable: first omits s, second omits v, third omits t.
> *Why it sticks:* Pick the equation that lacks the quantity neither given nor asked.

### 2.3 Relative velocity
**Definition.** Velocity of A relative to B: v_AB = v_A − v_B (vector).
**Rules.** Same direction: |v_AB| = difference; opposite: sum. River problems: v_resultant = v_boat + v_river.
**Worked example.** Boat speed 4 m/s in still water, river 3 m/s; heading directly across gives ground speed √(4² + 3²) = 5 m/s.
**Common errors.** Adding speeds without vector directions.

### 2.4 Scalars and vectors — addition, subtraction, resolution, unit vectors
**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction and obeys the triangle/parallelogram law.
**Rules**
1. |A + B| = √(A² + B² + 2AB cosθ); direction tan α = B sinθ /(A + B cosθ).
2. A − B = A + (−B).
3. Resolution: Aₓ = A cosθ, A_y = A sinθ.
4. Unit vector â = A/|A|; î, ĵ, k̂ are along x, y, z.
**Worked example.** Two forces 3 N and 4 N at 90°: R = 5 N.
**Common errors.** Treating current or pressure as vector (they are scalars with direction-like behaviour).

### 2.5 Scalar and vector products
**Rules**
1. Dot: A·B = AB cosθ (scalar); î·î = 1, î·ĵ = 0.
2. Cross: A × B = AB sinθ n̂ (vector, right-hand rule); î × ĵ = k̂; A × B = −B × A.
3. Examples: W = F·s, P = F·v, τ = r × F, L = r × p.
**Worked example.** A = 2î + 3ĵ, B = î − ĵ: A·B = 2 − 3 = −1.
**Common errors.** Assuming cross product is commutative.

### 2.6 Motion in a plane — projectile motion
**Rules.** Launch speed u at angle θ: x = u cosθ t; y = u sinθ t − ½gt². Time of flight T = 2u sinθ/g; max height H = u² sin²θ/2g; range R = u² sin2θ/g; trajectory is a parabola; R_max at 45°; R same for θ and 90° − θ.
**Worked example.** u = 20 m/s, θ = 30°, g = 10: T = 2, H = 5 m, R = 400×0.866/10 ≈ 34.6 m.
**Common errors.** Using total speed in vertical equations; forgetting horizontal velocity stays constant.

### 2.7 Uniform circular motion
**Definition.** Motion in a circle at constant speed. ω = 2π/T = 2πf; v = ωr.
**Key facts.** Velocity changes in direction so acceleration exists; period T = 2πr/v.
**Worked example.** r = 0.5 m, 120 rpm: f = 2 Hz, ω = 4π rad/s, v = 2π m/s.
**Common errors.** Saying speed changes; only velocity does.

### 2.8 Centripetal acceleration
**Rules.** a_c = v²/r = ω²r, directed toward the centre; F_c = mv²/r.
**Worked example.** v = 10 m/s, r = 5 m: a_c = 20 m/s².
**Common errors.** Showing centripetal force as an additional force in free-body diagrams; it is the net inward force.

---

## Unit 3 — Laws of Motion

### 3.1 Newton's three laws
**Definition.** **First law:** a body stays at rest or in uniform motion unless acted on by a net external force. **Second law:** F = dp/dt (= ma for constant mass). **Third law:** to every action there is an equal and opposite reaction (acting on different bodies).
**Key facts.** 1 N = 1 kg·m/s². Second law is a vector equation; the first law defines inertial frames.
**Worked example.** 5 kg mass, F = 20 N: a = 4 m/s².
**Common errors.** Believing action–reaction pairs cancel (they act on different bodies).

### 3.2 Inertia
**Definition.** **Inertia** is the property of a body to resist change in its state of rest or uniform motion. Mass is its measure.
**Key facts.** Inertia of rest, motion, direction. Passenger jerks backward when bus starts (inertia of rest).
**Common errors.** Confusing mass with weight.

### 3.3 Momentum and impulse
**Definition.** **Momentum** p = mv. **Impulse** J = F Δt = Δp (area under F–t graph).
**Worked example.** 0.15 kg ball at 12 m/s reversed at same speed: J = 0.15 × 24 = 3.6 N·s.
**Common errors.** Ignoring direction in Δp when velocity reverses.

### 3.4 Conservation of linear momentum and applications
**Rules.** If net external force is zero, total momentum is constant: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂.
**Applications.** Recoil of gun (v_gun = −mv/M), rocket propulsion, collisions.
**Worked example.** 4 g bullet at 300 m/s from 2 kg gun: recoil = 0.004×300/2 = 0.6 m/s.
**Common errors.** Applying it with an unbalanced external force.

### 3.5 Equilibrium of concurrent forces
**Definition.** Concurrent forces are in equilibrium when ΣF = 0 (ΣFₓ = 0, ΣF_y = 0). **Lami's theorem:** for three forces, F₁/sinα = F₂/sinβ = F₃/sinγ, with α, β, γ the angles opposite the respective forces.
**Worked example.** 10 N weight hung by two equal strings each at 60° to the horizontal: 2T sin60° = 10 → T = 5.77 N.
**Common errors.** Using angle between forces instead of the opposite angle in Lami's theorem.

### 3.6 Friction — static, kinetic, rolling
**Definition.** **Friction** opposes relative motion or its tendency. Static friction f_s ≤ μ_s N; kinetic f_k = μ_k N; μ_s > μ_k > μ_rolling.
**Key facts.** Limiting friction is maximum static friction. Angle of friction λ: tanλ = μ. Angle of repose θ: tanθ = μ_s.
**Worked example.** Block of 10 kg on rough floor μ = 0.3: f_k = 0.3 × 98 = 29.4 N.
**Common errors.** Saying friction depends on contact area (at this level it does not).

### 3.7 Laws of friction and lubrication
**Key facts.** 1. f independent of apparent area; 2. f ∝ normal reaction; 3. kinetic friction independent of speed (approximately). Lubrication, ball bearings, streamlining reduce friction. Friction is also useful (walking, brakes).
**Common errors.** Calling friction "always a nuisance".

### 3.8 Dynamics of uniform circular motion — banking of roads
**Rules.** Level road: μ_s mg ≥ mv²/r → v_max = √(μ_s r g). Banked road without friction: tanθ = v²/(rg). With friction: v² = rg (μ + tanθ)/(1 − μ tanθ).
**Worked example.** r = 50 m, μ = 0.4, g = 10: v_max = √200 ≈ 14.1 m/s.
**Common errors.** Using weight instead of normal reaction components.

### 3.9 Vehicle on a level and banked curve
**Key facts.** On a level curve friction supplies the centripetal force; on banked curve the horizontal component of N does. Optimum speed v₀ = √(rg tanθ) needs no friction. Cyclist leans at tanθ = v²/rg.
**Worked example.** r = 100 m, θ = 14°, g = 10: v₀ = √(1000×0.249) ≈ 15.8 m/s.
**Common errors.** Mixing up the "ideal" speed with the maximum safe speed.

---

## Unit 4 — Work, Power & Energy

### 4.1 Work done by a constant force
**Definition.** W = F·s = Fs cosθ (joule). Work is zero when F ⟂ s.
**Worked example.** 10 N at 60° over 5 m: W = 10×5×0.5 = 25 J.
**Common errors.** Calling carrying a load horizontally "work done by the carrier" in physics terms (it is zero).

### 4.2 Work done by a variable force
**Rules.** W = ∫F dx = area under F–x graph; spring: W = ½kx².
**Worked example.** F = 3x N from 0 to 2 m: W = ∫3x dx = 6 J.
**Common errors.** Using F×s with the final force.

### 4.3 Kinetic energy
**Definition.** K = ½mv² = p²/2m.
**Worked example.** 2 kg at 3 m/s: 9 J.
**Common errors.** Forgetting K is a scalar and never negative.

### 4.4 Work–energy theorem
**Rules.** W_net = ΔK = ½mv² − ½mu².
**Worked example.** 1000 kg car brakes from 20 m/s to rest over 40 m; F = ½×1000×400/40 = 5000 N.
**Common errors.** Omitting work by friction or gravity.

### 4.5 Potential energy and conservative forces
**Definition.** A force is **conservative** if the work done is path-independent (zero over a closed loop); P.E. is defined for it: U = mgh (gravity), ½kx² (spring). F = −dU/dx.
**Key facts.** Gravity, spring, electrostatic forces are conservative; friction is not.
**Common errors.** Taking h from the wrong reference level; only changes in U matter.

### 4.6 Conservation of mechanical energy
**Rules.** If only conservative forces do work, K + U = constant.
**Worked example.** Drop from 20 m: v = √(2gh) = 19.8 m/s (g = 9.8).
**Common errors.** Using it when friction acts without adding its loss.

### 4.7 Power
**Definition.** P = W/t = F·v (watt = J/s); 1 hp = 746 W.
**Worked example.** Lifting 100 kg through 10 m in 20 s: P = 100×9.8×10/20 = 490 W.
**Common errors.** Confusing kWh (energy) with kW (power).

### 4.8 Elastic and inelastic collisions in one and two dimensions
**Definition.** **Elastic:** momentum and KE conserved. **Inelastic:** only momentum conserved; **perfectly inelastic:** bodies stick.
**Rules (1D elastic).** v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁ + m₂); relative speed of approach = relative speed of separation; e = (v₂ − v₁)/(u₁ − u₂) (e = 1 elastic, 0 perfectly inelastic). Equal masses exchange velocities. In 2D conserve momentum along x and y separately; for equal-mass elastic collision with a stationary body the outgoing paths are at 90°.
**Worked example.** 2 kg at 6 m/s hits stationary 4 kg and sticks: v = 12/6 = 2 m/s; KE lost = 36 − 12 = 24 J.
**Common errors.** Assuming KE is conserved in all collisions.

---

## Unit 5 — Motion of System of Particles & Rigid Body

### 5.1 Centre of mass of two-particle systems
**Rules.** x_cm = (m₁x₁ + m₂x₂)/(m₁ + m₂); it lies on the line joining them, nearer the heavier.
**Worked example.** 1 kg at 0 and 3 kg at 4 m: x_cm = 3 m.
**Common errors.** Averaging positions without weights.

### 5.2 Centre of mass of rigid bodies and uniform objects
**Key facts.** Uniform rod: midpoint; ring/disc/sphere: centre; triangle: centroid (⅓ height from base); hemisphere (solid) 3R/8 from flat face; semi-circular ring 2R/π.
**Common errors.** Assuming CM must lie within the material (a ring's CM is in the hole).

### 5.3 Motion of the centre of mass
**Rules.** M a_cm = F_ext; if F_ext = 0, CM moves with constant velocity (explosion: CM path unchanged).
**Worked example.** A shell exploding in flight: CM continues along the original parabola.
**Common errors.** Believing internal forces can shift the CM.

### 5.4 Torque
**Definition.** τ = r × F = rF sinθ (N·m); τ = Iα.
**Worked example.** 20 N at 0.5 m perpendicular: 10 N·m.
**Common errors.** Using distance along the force instead of perpendicular distance.

### 5.5 Angular momentum and its conservation
**Rules.** L = r × p = Iω; τ = dL/dt; if τ_ext = 0, L is conserved (figure skater, planets).
**Worked example.** Skater I = 4 kg m² at 2 rad/s pulls arms to I = 2: ω = 4 rad/s.
**Common errors.** Conserving KE along with L (KE rises).

### 5.6 Moment of inertia and radius of gyration
**Definition.** I = Σmr²; radius of gyration K: I = MK². Rotational analogue of mass; K_rot = ½Iω².
**Worked example.** Two 1 kg masses 2 m from axis: I = 8 kg m².
**Common errors.** Forgetting I depends on the axis.

### 5.7 Theorems of parallel and perpendicular axes
**Rules.** Parallel: I = I_cm + Md². Perpendicular (laminar bodies only): I_z = I_x + I_y.
**Worked example.** Rod about end: ML²/12 + M(L/2)² = ML²/3.
**Common errors.** Applying perpendicular axes theorem to 3D bodies; parallel axis requires one axis through the CM.

### 5.8 Moments of inertia of standard bodies
**Key facts**
| Body, axis | I |
|---|---|
| Thin ring, central ⟂ axis | MR² |
| Disc, central ⟂ axis | ½MR² |
| Rod, centre ⟂ | ML²/12 |
| Solid sphere, diameter | (2/5)MR² |
| Hollow sphere, diameter | (2/3)MR² |
| Solid cylinder, own axis | ½MR² |
**Common errors.** Mixing up solid vs hollow sphere factors.
> **🧠 Mnemonic — Moment of inertia coefficients (axis through centre)**
> **"Ring 1, Disc ½, Solid sphere 2/5, Hollow sphere 2/3"**
> R — ring/hollow cylinder: 1 (MR²)
> D — disc/solid cylinder: ½
> S — solid sphere: 2/5
> H — hollow sphere: 2/3
> *Why it sticks:* The more mass at the rim, the larger the number: 1 > 2/3 > ½ > 2/5.

### 5.9 Equations of rotational motion
**Rules.** ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² = ω₀² + 2αθ (same form as linear with s→θ, v→ω, a→α, m→I, F→τ).
**Worked example.** ω₀ = 0, α = 2 rad/s², t = 5 s: ω = 10 rad/s, θ = 25 rad.
**Common errors.** Mixing rpm and rad/s.

### 5.10 Rolling motion
**Rules.** Rolling without slipping: v = ωR; K_total = ½mv²(1 + k²/R²). Acceleration down an incline: a = g sinθ/(1 + k²/R²). Solid sphere k²/R² = 2/5, disc ½, ring 1.
**Worked example.** Disc down 30° incline: a = 5/(1.5) = 3.33 m/s² (g=10).
**Common errors.** Ignoring rotational KE.

---

## Unit 6 — Gravitation

### 6.1 Universal law of gravitation
**Rules.** F = Gm₁m₂/r²; G = 6.67 × 10⁻¹¹ N m² kg⁻²; dimensions [M⁻¹L³T⁻²].
**Worked example.** Two 1 kg masses 1 m apart: 6.67 × 10⁻¹¹ N.
**Common errors.** Using r as distance from surface not centre.

### 6.2 Acceleration due to gravity and its variation with altitude, depth and latitude
**Rules.** g = GM/R². Altitude h: g_h = g(R/(R+h))² ≈ g(1 − 2h/R). Depth d: g_d = g(1 − d/R); zero at centre. Latitude λ (rotation): g_λ = g − Rω²cos²λ; equator least, poles greatest (no rotation effect at poles).
**Worked example.** At h = R: g_h = g/4.
**Common errors.** Applying the (1 − 2h/R) form for large h.

### 6.3 Gravitational potential energy and potential
**Rules.** U = −GMm/r; V = −GM/r; U = mV. Near Earth, ΔU = mgh.
**Common errors.** Dropping the negative sign.

### 6.4 Escape velocity
**Rules.** v_e = √(2GM/R) = √(2gR) = 11.2 km/s for Earth (Moon ≈ 2.4 km/s).
**Worked example.** Independent of mass of the escaping body; also v_e = √2 v_o.
**Common errors.** Thinking heavier bodies need higher escape speed.

### 6.5 Orbital velocity
**Rules.** v_o = √(GM/r) = √(gR²/(R+h)); near surface 7.9 km/s; T = 2π√(r³/GM).
**Common errors.** Believing satellites at higher orbits move faster (they are slower).

### 6.6 Satellites — geostationary and polar
**Key facts.** **Geostationary:** orbit in equatorial plane, period 24 h, west-to-east, height ≈ 36 000 km (35 800), same angular speed as Earth. **Polar:** orbit passes over poles, period ≈ 100 min, height ≈ 500–800 km, scans whole Earth. Energy of satellite: K = GMm/2r, U = −GMm/r, E = −GMm/2r.
**Worked example.** Binding energy equals GMm/2r.
**Common errors.** Saying geostationary satellites are stationary in space.

### 6.7 Kepler's laws
**Rules.** 1. Orbit is an ellipse with Sun at one focus. 2. Radius vector sweeps equal areas in equal times (angular momentum conservation; dA/dt = L/2m). 3. T² ∝ a³.
**Worked example.** Planet with a 4 times Earth's: T = 8 years.
> **🧠 Mnemonic — Kepler's three laws**
> **OAP — Orbits, Areas, Periods**
> O — Law of Orbits: ellipse, Sun at focus
> A — Law of Areas: equal areas in equal times
> P — Law of Periods: T² ∝ a³
> *Why it sticks:* O-A-P is the order 1-2-3 of the laws.
**Common errors.** Placing the Sun at the centre of the ellipse.

---

## Unit 7 — Properties of Bulk Matter

### 7.1 Elastic behaviour, stress–strain
**Definition.** **Stress** = restoring force/area (N/m²); **strain** = change/original (dimensionless). Types: longitudinal, volumetric, shear.
**Key facts.** Stress–strain curve: proportional limit, elastic limit, yield point, ultimate strength, fracture. Elastomers (rubber) have large strain without being linear.
**Common errors.** Calling stress "force".

### 7.2 Hooke's law
**Rules.** Within the elastic limit, stress ∝ strain; F = −kx for a spring.
**Worked example.** k = 200 N/m, extension 0.05 m → F = 10 N.
**Common errors.** Applying beyond elastic limit.

### 7.3 Young's modulus
**Rules.** Y = (F/A)/(ΔL/L) = FL/(AΔL); unit Pa. Steel > copper > rubber.
**Worked example.** Wire L = 2 m, A = 1 mm², F = 100 N, ΔL = 1 mm: Y = (100×2)/(10⁻⁶×10⁻³) = 2 × 10¹¹ Pa.
**Common errors.** Not converting mm² to m².

### 7.4 Bulk modulus
**Rules.** B = −ΔP/(ΔV/V); compressibility = 1/B. Gases: B = P (isothermal), γP (adiabatic).
**Common errors.** Forgetting the negative sign.

### 7.5 Modulus of rigidity
**Rules.** η = shear stress/shear strain = F/(Aθ). Applies only to solids.
**Common errors.** Assuming liquids have a rigidity modulus.

### 7.6 Poisson's ratio
**Rules.** σ = lateral strain/longitudinal strain; theoretical range −1 to 0.5; no unit.
**Common errors.** Giving it units.

### 7.7 Elastic energy
**Rules.** U = ½ × stress × strain × volume = ½Fx = ½kx² (energy per unit volume = ½ stress × strain).
**Worked example.** k = 200 N/m, x = 0.1 m: U = 1 J.
**Common errors.** Using Fx instead of ½Fx.

### 7.8 Pressure in fluids
**Rules.** P = F/A; P = P₀ + hρg; pressure is the same at the same depth. 1 atm = 1.013 × 10⁵ Pa.
**Worked example.** At 10 m of water: ΔP = 10³×9.8×10 ≈ 9.8×10⁴ Pa.
**Common errors.** Using gauge and absolute pressure interchangeably.

### 7.9 Pascal's law and applications
**Rules.** Pressure applied to enclosed fluid is transmitted undiminished. Hydraulic lift: F₂ = F₁ (A₂/A₁).
**Worked example.** A₂/A₁ = 100, F₁ = 50 N → F₂ = 5000 N (work conserved: distance shrinks 100×).
**Common errors.** Thinking energy is multiplied.

### 7.10 Viscosity
**Definition.** Internal friction in fluids: F = −ηA(dv/dx); unit Pa·s (poise = 0.1 Pa·s). η of liquids decreases with temperature; of gases increases.
**Common errors.** Assuming both liquids and gases behave the same way with temperature.

### 7.11 Stokes's law and terminal velocity
**Rules.** Drag F = 6πηrv; terminal velocity v_t = 2r²(ρ − σ)g/9η.
**Worked example.** v_t ∝ r²: doubling radius quadruples v_t.
**Common errors.** Dropping the σ (fluid density) term.

### 7.12 Streamline and turbulent flow; Reynolds number
**Key facts.** **Streamline:** layers do not cross, each particle follows the same path. **Turbulent:** irregular. Reynolds number R_e = ρvd/η; R_e < 1000 laminar, > 2000 turbulent, between unstable.
**Common errors.** Using the ranges as exact.

### 7.13 Bernoulli's theorem and applications
**Rules.** For ideal fluid: P + ½ρv² + ρgh = constant. Equation of continuity: A₁v₁ = A₂v₂. Applications: venturimeter, atomiser, aerofoil lift, Magnus effect, speed of efflux v = √(2gh).
**Worked example.** Water flows 2 m/s in pipe area 4 cm² into 1 cm²: v₂ = 8 m/s.
**Common errors.** Applying it to viscous or compressible flow without caveat.

### 7.14 Surface tension and surface energy
**Rules.** S = F/l (N/m) = W/ΔA = surface energy per unit area. Decreases with temperature and impurities (detergents).
**Worked example.** Soap film of two surfaces, wire length 5 cm, force 0.02 N: S = 0.02/(2×0.05) = 0.2 N/m.
**Common errors.** Forgetting two surfaces for soap films.

### 7.15 Angle of contact
**Key facts.** θ < 90° wets (water on glass, concave meniscus); θ > 90° does not wet (mercury on glass, convex meniscus).
**Common errors.** Mixing which liquid has which meniscus.

### 7.16 Capillary rise
**Rules.** h = 2S cosθ/(rρg). Water rises; mercury is depressed.
**Worked example.** r = 0.5 mm, S = 0.072, θ = 0, ρ = 1000: h = 2(0.072)/(5×10⁻⁴×1000×9.8) ≈ 2.9 cm.
**Common errors.** Using diameter for r.

### 7.17 Excess pressure in a drop and bubble
**Rules.** Liquid drop: ΔP = 2S/R. Soap bubble (two surfaces): ΔP = 4S/R. Air bubble in liquid: 2S/R.
**Worked example.** Soap bubble R = 1 cm, S = 0.03: ΔP = 12 Pa.
**Common errors.** Using 2S/R for a soap bubble.

---

## Unit 8 — Heat & Thermodynamics

### 8.1 Thermal expansion of solids, liquids and gases
**Rules.** Linear ΔL = αLΔT; area β = 2α; volume γ = 3α. Liquids: real = apparent + container expansion. Water anomalous 0–4 °C (max density at 4 °C). Gases: γ_V = 1/273 per K.
**Worked example.** 2 m rod, α = 12 × 10⁻⁶, ΔT = 50: ΔL = 1.2 mm.
**Common errors.** Using the approximate formulas for very large ΔT; mixing up α, β, γ.
> **🧠 Mnemonic — Expansion coefficients**
> **α : β : γ = 1 : 2 : 3**
> α — linear
> β — area (superficial)
> γ — volume (cubical)
> *Why it sticks:* Dimensions 1, 2, 3 match line, area, volume.

### 8.2 Specific heat capacity
**Rules.** Q = mcΔT; molar heat capacity C = Mc. c_water = 4200 J kg⁻¹ K⁻¹.
**Common errors.** Mixing J and calories (1 cal = 4.2 J).

### 8.3 Calorimetry
**Rules.** Heat lost = heat gained (no loss); water equivalent W = mc.
**Worked example.** 200 g at 80 °C mixed with 300 g at 20 °C: T = (200×80 + 300×20)/500 = 44 °C.
**Common errors.** Ignoring calorimeter heat capacity.

### 8.4 Change of state, latent heat
**Rules.** Q = mL. L_f(ice) = 336 kJ/kg (80 cal/g); L_v(water) = 2260 kJ/kg (540 cal/g).
**Worked example.** Melting 100 g ice: 33.6 kJ.
**Common errors.** Expecting temperature to rise during a phase change.

### 8.5 Heat transfer — conduction
**Rules.** Q/t = KA(T₁ − T₂)/d; K in W m⁻¹ K⁻¹. Series: R = Σd/KA.
**Worked example.** K = 400, A = 10⁻⁴ m², d = 0.5 m, ΔT = 100: Q/t = 8 W.
**Common errors.** Mixing conductivity and thermal resistance.

### 8.6 Heat transfer — convection
**Key facts.** Transfer by bulk movement of fluid; natural (sea breeze) and forced (fan). Needs a medium.

### 8.7 Heat transfer — radiation
**Key facts.** Requires no medium, travels at the speed of light; good absorbers are good emitters (Kirchhoff).

### 8.8 Newton's law of cooling
**Rules.** dT/dt = −k(T − T₀); valid for small temperature differences (<~30 °C); for small ΔT: (T₁ − T₂)/t = K[(T₁ + T₂)/2 − T₀].
**Common errors.** Applying it to large ΔT or treating k as universal.

### 8.9 Stefan's law
**Rules.** E = σT⁴ (blackbody); P = eσAT⁴; net = eσA(T⁴ − T₀⁴); σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.
**Worked example.** Doubling T gives 16 times power.
**Common errors.** Using Celsius.

### 8.10 Blackbody radiation and Wien's law
**Rules.** λ_m T = b, b = 2.9 × 10⁻³ m·K. A blackbody absorbs all radiation; peak shifts to shorter λ as T rises.
**Worked example.** Sun peak 500 nm → T ≈ 5800 K.
**Common errors.** Saying the intensity peak moves to longer λ at higher T.

### 8.11 Thermal equilibrium and the zeroth law
**Definition.** If A and B are each in thermal equilibrium with C, they are in equilibrium with each other. This defines temperature.

### 8.12 First law of thermodynamics
**Rules.** ΔQ = ΔU + ΔW; W = PΔV. Sign: Q positive when added; W positive when done by the gas.
**Worked example.** 500 J heat added, gas does 200 J: ΔU = 300 J.
**Common errors.** Sign convention slips (texts differ: some write Q = ΔU + W, others ΔU = Q + W; follow the sign convention your text states).

### 8.13 Isothermal and adiabatic processes
**Rules.** Isothermal: PV = const, ΔU = 0, W = nRT ln(V₂/V₁). Adiabatic: PV^γ = const, TV^{γ−1} = const, Q = 0, W = nR(T₁ − T₂)/(γ − 1). Isochoric W = 0; isobaric W = PΔV.
**Common errors.** Calling adiabatic "constant temperature".

### 8.14 Second law of thermodynamics
**Statements.** Kelvin–Planck: no engine converts heat wholly to work in a cycle. Clausius: heat cannot flow from cold to hot unaided.

### 8.15 Reversible and irreversible processes
**Key facts.** Reversible: quasi-static, no dissipation (ideal). Real processes (friction, free expansion, diffusion) are irreversible.

### 8.16 Heat engine, refrigerator and Carnot cycle
**Rules.** η = W/Q₁ = 1 − Q₂/Q₁; Carnot η = 1 − T₂/T₁ (kelvin). Refrigerator COP = Q₂/W = T₂/(T₁ − T₂). Carnot cycle: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.
**Worked example.** Source 500 K, sink 300 K: η = 40 %.
**Common errors.** Using °C.
> **🧠 Mnemonic — Carnot cycle sequence**
> **"I A I A" — Isothermal, Adiabatic, Isothermal, Adiabatic**
> I — isothermal expansion (absorbs Q₁)
> A — adiabatic expansion (cools)
> I — isothermal compression (rejects Q₂)
> A — adiabatic compression (heats)
> *Why it sticks:* Alternating I, A, I, A, expand first then compress.

---

## Unit 9 — Behaviour of Perfect Gases & Kinetic Theory

### 9.1 Equation of state of a perfect gas
**Rules.** PV = nRT = NkT; R = 8.314 J mol⁻¹ K⁻¹; k = 1.38 × 10⁻²³ J/K. Laws: Boyle (T const, PV const), Charles (V/T const), Gay-Lussac (P/T const).
**Worked example.** 1 mol at STP (273 K, 1 atm): V = 22.4 L.
**Common errors.** Using Celsius.

### 9.2 Work done in compressing a gas
**Rules.** W = ∫P dV = area under P–V curve; isothermal compression work = nRT ln(V₁/V₂) done on gas.

### 9.3 Assumptions of kinetic theory
**Key facts.** Gas is of many identical point-like molecules; random motion; collisions elastic; no intermolecular forces except in collisions; collision time ≪ time between collisions; molecular volume ≪ container volume.
> **🧠 Mnemonic — Kinetic theory postulates (key words)**
> **"PEARL" — Point, Elastic, Attraction none, Random, Large number**
> P — point-sized molecules
> E — elastic collisions
> A — no attractive forces
> R — random motion
> L — large number of molecules
> *Why it sticks:* A pearl is a single round particle.

### 9.4 Concept of pressure
**Rules.** P = ⅓ρ v²_rms = ⅓(mN/V)v²_rms = (2/3)(N/V)(½mv²).

### 9.5 Kinetic interpretation of temperature
**Rules.** Mean KE per molecule = (3/2)kT, depends only on T; absolute zero is where this vanishes classically.
**Worked example.** At 300 K: (3/2)(1.38 × 10⁻²³)(300) = 6.2 × 10⁻²¹ J.

### 9.6 rms speed
**Rules.** v_rms = √(3kT/m) = √(3RT/M) = √(3P/ρ); v_rms : v_avg : v_mp = √3 : √(8/π) : √2.
**Worked example.** Ratio of v_rms for H₂ and O₂ at same T: √(32/2) = 4.
**Common errors.** Using molar mass in g.

### 9.7 Degrees of freedom
**Key facts.** Monatomic 3 (translational); diatomic 5 (3 translational + 2 rotational) at moderate T; vibrational modes add 2 at high T; nonlinear polyatomic 6.

### 9.8 Law of equipartition of energy
**Rules.** Each degree of freedom carries ½kT per molecule (½RT per mole). U = (f/2)nRT; C_v = (f/2)R; C_p = C_v + R; γ = 1 + 2/f (monatomic 5/3, diatomic 7/5).
**Common errors.** Mayer's relation: C_p − C_v = R.

### 9.9 Mean free path
**Rules.** λ = 1/(√2 π d² n), d = molecular diameter, n = number density.
**Common errors.** Forgetting √2.

### 9.10 Avogadro's number
**Key facts.** N_A = 6.022 × 10²³ mol⁻¹; equal volumes of gases at same T and P contain equal numbers of molecules (Avogadro's law).
**Worked example.** 32 g O₂ = 1 mole = 6.022 × 10²³ molecules.

---

## Unit 10 — Oscillations & Waves

### 10.1 Periodic motion, period, frequency, displacement as a function of time
**Definition.** Motion repeating itself at regular intervals. T = 1/f. SHM displacement: x = A sin(ωt + φ), ω = 2πf.

### 10.2 Simple harmonic motion — equation, phase, energy
**Rules.** a = −ω²x; v = ω√(A² − x²); v_max = Aω; a_max = Aω². Phase = ωt + φ. E = ½kA² (constant); K = ½k(A² − x²), U = ½kx². K = U at x = A/√2.
**Worked example.** A = 0.1 m, T = 2 s: ω = π, v_max = 0.314 m/s.
**Common errors.** Saying velocity is maximum at the extremes (it is at mean position).

### 10.3 Oscillations of a spring, restoring force, force constant
**Rules.** F = −kx; T = 2π√(m/k). Series: 1/k = 1/k₁ + 1/k₂; parallel: k = k₁ + k₂.
**Worked example.** m = 0.5 kg, k = 50 N/m: T = 0.628 s.
**Common errors.** Adding g into the period (T is independent of g for a spring).

### 10.4 Simple pendulum and its time period
**Rules.** T = 2π√(l/g) for small angles (<~10°), independent of mass and amplitude. Seconds pendulum: T = 2 s, l ≈ 0.994 m.
**Worked example.** l = 1 m: T ≈ 2.0 s.
**Common errors.** Using l as string length alone; include bob radius.

### 10.5 Free, damped and forced oscillations, resonance
**Key facts.** **Free:** at natural frequency, no loss. **Damped:** amplitude decays (x = Ae^{−bt/2m}). **Forced:** driven at frequency ω_d; **resonance** when ω_d = ω₀, amplitude maximum.

### 10.6 Wave motion — longitudinal and transverse
**Key facts.** Transverse: particle motion ⟂ propagation (strings, EM); crests and troughs. Longitudinal: parallel (sound), compressions and rarefactions. v = fλ.

### 10.7 Speed of a travelling wave
**Rules.** String v = √(T/μ); sound in gas v = √(γP/ρ) (Laplace); solid √(Y/ρ); liquid √(B/ρ). Sound in air ≈ 331 m/s at 0 °C, v ∝ √T.

### 10.8 Displacement relation
**Rules.** y = A sin(kx − ωt + φ), k = 2π/λ, v = ω/k; phase difference = (2π/λ) × path difference.

### 10.9 Principle of superposition
**Rules.** Net displacement = algebraic sum y = y₁ + y₂; results in interference. Constructive when path diff nλ, destructive when (n + ½)λ.

### 10.10 Reflection of waves
**Key facts.** Fixed end: phase change π (reflected pulse inverted). Free end: no phase change.

### 10.11 Standing waves in strings and organ pipes
**Key facts.** Nodes (zero displacement), antinodes (maximum), node spacing λ/2.
- String fixed both ends: f_n = nv/2L.
- Open pipe: f_n = nv/2L (all harmonics).
- Closed pipe: f_n = (2n − 1)v/4L (odd harmonics only).

### 10.12 Fundamental mode and harmonics
**Key facts.** First harmonic = fundamental. Open pipe: ratio 1:2:3; closed: 1:3:5. Overtone = harmonic above fundamental.
**Worked example.** Closed pipe L = 0.5 m, v = 340: f₁ = 170 Hz, then 510 Hz.
**Common errors.** Calling the second harmonic of a closed pipe 2f (it does not exist).
> **🧠 Mnemonic — Closed vs open pipes**
> **"Closed = Odd, Open = Every"**
> Closed pipe: only odd harmonics (1, 3, 5)
> Open pipe: every harmonic (1, 2, 3)
> *Why it sticks:* Closed pipes are lonely, accepting only odd guests.

### 10.13 Beats
**Rules.** Beat frequency = |f₁ − f₂|; amplitude varies as 2A cos(Δω t/2).
**Worked example.** 256 Hz and 260 Hz: 4 beats/s.

### 10.14 Doppler effect
**Rules.** f' = f (v ± v_o)/(v ∓ v_s): observer toward source +, source toward observer −. Approach raises pitch.
**Worked example.** Source 500 Hz approaches stationary observer at 34 m/s (v = 340): f' = 500×340/306 = 555.6 Hz.
**Common errors.** Reversing signs; the medium's velocity is fixed (v), not changed by source.
> **🧠 Mnemonic — Doppler sign convention**
> **"Toward = Higher"**
> Observer toward source: numerator + (v + v_o)
> Source toward observer: denominator − (v − v_s)
> *Why it sticks:* Anything approaching shortens wavelength, raises frequency.

---

## Practical (15 marks), Project (10) and File (5)
Experiments: vernier callipers and screw gauge (least count, zero error); simple pendulum and g; spring constant; Young's modulus by Searle's method; viscosity by Stokes's method; surface tension by capillary rise; specific heat capacity; speed of sound by resonance tube; Boyle's law. Record observations in the file and submit a Council-approved project.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Four fundamental forces, strongest to weakest | S E W G ("Some Elephants Walk Gracefully") | S — Strong; E — Electromagnetic; W — Weak; G — Gravitational |
| 2 | Seven SI base quantities and units | "Large Mice Take Cheese; Kittens Make Cats"** (L, M, T, C, K, M, C) | L — length: metre; M — mass: kilogram; T — time: second; C — electric current: ampere; K — temperature: kelvin; M — amount of substance: mole; C — luminous intensity: candela |
| 3 | Equations of motion | "VUAT, SUAT, VUAS"** (v = u+at, s = ut+½at², v² = u²+2as) | Each equation omits one variable: first omits s, second omits v, third omits t. |
| 4 | Moment of inertia coefficients (axis through centre) | "Ring 1, Disc ½, Solid sphere 2/5, Hollow sphere 2/3" | R — ring/hollow cylinder: 1 (MR²); D — disc/solid cylinder: ½; S — solid sphere: 2/5; H — hollow sphere: 2/3 |
| 5 | Kepler's three laws | OAP — Orbits, Areas, Periods | O — Law of Orbits: ellipse, Sun at focus; A — Law of Areas: equal areas in equal times; P — Law of Periods: T² ∝ a³ |
| 6 | Expansion coefficients | α : β : γ = 1 : 2 : 3 | α — linear; β — area (superficial); γ — volume (cubical) |
| 7 | Carnot cycle sequence | "I A I A" — Isothermal, Adiabatic, Isothermal, Adiabatic | I — isothermal expansion (absorbs Q₁); A — adiabatic expansion (cools); I — isothermal compression (rejects Q₂); A — adiabatic compression (heats) |
| 8 | Kinetic theory postulates (key words) | "PEARL" — Point, Elastic, Attraction none, Random, Large number | P — point-sized molecules; E — elastic collisions; A — no attractive forces; R — random motion; L — large number of molecules |
| 9 | Closed vs open pipes | "Closed = Odd, Open = Every" | Closed pipe: only odd harmonics (1, 3, 5); Open pipe: every harmonic (1, 2, 3) |
| 10 | Doppler sign convention | "Toward = Higher" | Observer toward source: numerator + (v + v_o); Source toward observer: denominator − (v − v_s) |

---

## Sources
- NCERT, *Physics Part I & II*, Class 11 (reference for derivations and values).
- H.C. Verma, *Concepts of Physics* Vol. 1 (Bharati Bhawan).
- ISC Physics Class 11 (Nootan / Kumar & Mittal, Nageen Prakashan).
- CISCE *Regulations and Syllabuses, ISC Year 2028* (as summarised in the parent syllabus; unit marks indicative).
- Parent syllabus: `../CISCE_Class-11_Science-PCM.md` section 3.1.
