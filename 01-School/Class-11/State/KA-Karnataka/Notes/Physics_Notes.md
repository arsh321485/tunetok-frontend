---
notes_for: school|KA|Class-11
board: KSEAB / DPUE (Karnataka)
unit_id: school|KA|Class-11|Science-PCB ; school|KA|Class-11|Science-PCM
level: Class 11 (I PUC, Science — PCB and PCM)
subject: Physics
textbook: NCERT Physics Part I and Part II, Class XI (current edition), as adopted by DPUE
session: 2026-27
mnemonic_count: 97
last_written: 2026-10-11
---

# Karnataka I PUC (Class 11) Science — Physics: Complete Study Notes

*Based on the syllabus in `../KA_Class-11_Science-PCB.md` §3.2 and `../KA_Class-11_Science-PCM.md` §3.1 (the union of the two tables; the content is the same NCERT course) · Textbook: NCERT Physics Part I and II, Class XI*

> ⚠️ Unverified — the DPUE (Karnataka Department of Pre-University Education) subject blueprint and unit-wise marks weightage for 2026-27 were not retrieved. These notes follow the **NCERT Class 11 Physics** content base that the Karnataka syllabus files name as the prescribed textbook, organised under the unit and sub-topic lists of both Karnataka syllabus files. The exam pattern in the syllabus files is 70 marks theory + 30 marks practical; no unit-wise weightage is asserted.

## How to use these notes

Every unit of the Karnataka syllabus tables is a `##` heading and every listed sub-topic is its own `###` heading, in syllabus order (the ten Karnataka units map onto the ten `##` sections below; the table that follows the next paragraph shows the mapping). Where a sub-topic needed more than one textbook idea, the supporting ideas appear as `####` sub-headings under it. Each sub-topic gives Definition, Key facts, Rules/formulas, a Worked example, Common errors and, where there is a list, sequence or classification, a mnemonic marked 🧠. All mnemonics are collected in the master list at the end. Standard values: g = 9.8 m/s² (10 for quick estimates), G = 6.67 × 10⁻¹¹ N m²/kg², R = 8.314 J/(mol K), k_B = 1.38 × 10⁻²³ J/K, N_A = 6.022 × 10²³ /mol.


**Mapping of the Karnataka (DPUE) units to the sections below**

| Karnataka unit | Section(s) in these notes |
|---|---|
| I. Physical World and Measurement | Unit 1 (§1.1–1.7) |
| II. Kinematics | Unit 2 |
| III. Laws of Motion | Unit 3 |
| IV. Work, Energy and Power | Unit 4 |
| V. Motion of System of Particles and Rigid Body | Unit 5 |
| VI. Gravitation | Unit 6 |
| VII. Properties of Bulk Matter (solids, fluids, thermal properties) | Unit 7, plus §8.1–8.6 (thermal expansion, calorimetry, latent heat, conduction/convection/radiation, Stefan's law, Newton's law of cooling) |
| VIII. Thermodynamics | Unit 8, §8.7–8.11 |
| IX. Behaviour of Perfect Gas and Kinetic Theory | Unit 9 (including §9.9 Avogadro's number) |
| X. Oscillations and Waves | Unit 10 (including §10.12 damped, forced oscillations and resonance) |

> Stefan's law and blackbody radiation (§8.5), specific heats of gases (§9.7) and Poisson's ratio are extra to the Karnataka list and are kept as enrichment. Sub-topics unique to the Karnataka PCM table (nature of physical laws, two-dimensional collisions, Avogadro's number, free/forced/damped oscillations, sonometer) were added to the sibling base text.

---

## Unit 1 — Physical world and measurement

### 1.1 Scope of physics

**Definition.** **Physics** is the study of the basic laws of nature and their manifestation in different natural phenomena.

**Key facts**
1. Two broad domains: *macroscopic* (mechanics, electrodynamics, optics, thermodynamics) and *microscopic* (atomic, nuclear, particle physics).
2. Four fundamental forces: gravitational, electromagnetic, strong nuclear, weak nuclear.
3. Gravitational is the weakest; the strong nuclear force is the strongest, but short ranged (~10⁻¹⁵ m).
4. Conservation laws (energy, linear momentum, angular momentum, charge) underlie all physics.
5. Physics links to technology: steam engine (thermodynamics), radio (electromagnetism), nuclear reactor (fission).

**Worked example.** Which force holds protons together in a nucleus despite electrical repulsion? The strong nuclear force: attractive, much larger than Coulomb repulsion at ~1 fm, negligible beyond a few fm.

**Common errors.** Saying gravity is the strongest because it keeps planets in orbit; it is the weakest, but always attractive and long ranged, so it dominates at large scale.

> **🧠 Mnemonic — four fundamental forces, strongest to weakest**
> **"Strong Electric Weak Gravity" → "SEWG"**
> S — Strong nuclear
> E — Electromagnetic
> W — Weak nuclear
> G — Gravitational
> *Why it sticks:* picture a "sewage" pipe that gets thinner from strong to weak.

### 1.2 Units and dimensions, SI system

#### SI units

**Definition.** A **unit** is an accepted standard of measurement of a physical quantity. The **SI** (Système International) has 7 base units and 2 supplementary units (radian, steradian).

**Key facts**
1. Base units: length metre (m), mass kilogram (kg), time second (s), current ampere (A), temperature kelvin (K), amount of substance mole (mol), luminous intensity candela (cd).
2. Derived units: newton N = kg m s⁻²; joule J = N m; watt W = J s⁻¹; pascal Pa = N m⁻².
3. Since 2019 SI is defined through fixed constants (h, c, e, k_B, N_A).
4. Prefixes: kilo 10³, mega 10⁶, giga 10⁹, milli 10⁻³, micro 10⁻⁶, nano 10⁻⁹, pico 10⁻¹².
5. Useful: 1 light-year = 9.46 × 10¹⁵ m; 1 astronomical unit = 1.496 × 10¹¹ m; 1 parsec = 3.08 × 10¹⁶ m; 1 amu = 1.66 × 10⁻²⁷ kg.

**Worked example.** Convert 72 km/h to m/s: 72 × 1000/3600 = 20 m/s.

**Common errors.** Treating gram as the SI base unit of mass (it is kg); writing 'Kg' or 'KM' (symbols are case-sensitive).

> **🧠 Mnemonic — seven SI base quantities**
> **"Let My Teacher Care; Keep My Candle"**
> L — Length (metre)
> M — Mass (kilogram)
> T — Time (second)
> C — Current (ampere)
> K — Kelvin (temperature)
> M — Mole (amount of substance)
> C — Candela (luminous intensity)
> *Why it sticks:* the seven initials L-M-T-C-K-M-C follow the sentence's words.

#### Fundamental and derived units

**Definition.** **Fundamental (base) units** are the units of the base quantities, chosen independently of each other. **Derived units** are obtained by combining base units through the defining equation of a quantity.

**Key facts**
1. The seven SI base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).
2. Derived units: speed m s⁻¹, acceleration m s⁻², force N = kg m s⁻², work/energy J = kg m² s⁻², power W = kg m² s⁻³, pressure Pa = kg m⁻¹ s⁻².
3. Some derived units have special names (newton, joule, watt, pascal, hertz = s⁻¹).
4. Radian and steradian are the supplementary (dimensionless) units of plane and solid angle.

**Worked example.** Express the unit of pressure in base units. Pressure = force/area = N/m² = (kg m s⁻²)/m² = kg m⁻¹ s⁻².

**Common errors.** Treating the litre or the calorie as SI units (they are not); calling the newton a base unit.

#### Length, mass and time measurements

**Definition.** **Length, mass and time** are three of the SI base quantities; each is measured by methods suited to the size of the quantity (direct, or indirect for very large and very small values).

**Key facts**
1. **Length.** Metre is the SI unit, now defined from the fixed speed of light (distance light travels in 1/299 792 458 s). Everyday: metre scale (least count 1 mm), **vernier callipers** (LC 0.1 mm), **screw gauge** (LC 0.01 mm). Large distances: **parallax** method; small sizes: electron microscope, scattering. Units: 1 light-year = 9.46 × 10¹⁵ m; 1 parsec = 3.08 × 10¹⁶ m; 1 fermi = 10⁻¹⁵ m; 1 angstrom = 10⁻¹⁰ m.
2. **Mass.** Kilogram is the SI unit (defined since 2019 through the fixed Planck constant). Measured with a physical balance; atomic masses in **atomic mass unit**, 1 u = 1.66 × 10⁻²⁷ kg (1/12 of the mass of a carbon-12 atom). Mass ranges from 10⁻³⁰ kg (electron) to 10⁵⁵ kg (observable universe).
3. **Time.** Second is the SI unit, defined by the caesium-133 atomic clock (9 192 631 770 periods of its hyperfine-transition radiation). Everyday: stop-watch, pendulum clock. Range: 10⁻²² s (light crossing a nucleus) to about 10¹⁸ s (age of the universe).
4. Least count of vernier = 1 main-scale division − 1 vernier division; of screw gauge = pitch / number of circular-scale divisions.

**Rules / formulas.**
- Parallax distance: D = b / θ (b = basis, θ = parallax angle in radian).
- Screw gauge reading = main-scale reading + (circular-scale reading × LC) ± zero correction.

**Worked example.** A screw gauge has pitch 1 mm and 100 circular divisions, so LC = 1/100 = 0.01 mm. Main-scale reading 3 mm, circular reading 27, zero error = 0: reading = 3 + 27 × 0.01 = 3.27 mm.

**Common errors.** Forgetting the zero correction (subtract a positive zero error, add a negative one); mixing up the pitch and the least count of a screw gauge.

> **🧠 Mnemonic — least count of common instruments**
> **"Metre 1, Vernier tenth, Screw hundredth"**
> Metre scale — 1 mm
> Vernier callipers — 0.1 mm
> Screw gauge — 0.01 mm
> *Why it sticks:* each instrument is ten times finer than the previous one.

### 1.3 Dimensional analysis

**Definition.** The **dimensions** of a physical quantity are the powers to which the base quantities [M], [L], [T] (etc.) are raised to represent it. **Dimensional analysis** uses these to check, derive and convert relations.

**Key facts**
1. Force [MLT⁻²]; energy/work [ML²T⁻²]; pressure [ML⁻¹T⁻²]; momentum [MLT⁻¹]; power [ML²T⁻³]; angular momentum [ML²T⁻¹]; G = [M⁻¹L³T⁻²]; surface tension [MT⁻²]; viscosity coefficient [ML⁻¹T⁻¹]; Planck's h = [ML²T⁻¹].
2. **Principle of homogeneity:** every term of a correct equation has the same dimensions.
3. Uses: (a) check correctness, (b) derive relation among quantities, (c) convert units.
4. Limits: cannot give dimensionless constants (½, 2π); fails for sums of functions (sin, exp need dimensionless arguments); cannot decide between equal-dimension quantities (work and torque).

**Rules.** Unit conversion: n₂ = n₁ [M₁/M₂]^a [L₁/L₂]^b [T₁/T₂]^c.

**Worked example.** Derive time period T of a simple pendulum depending on l, m, g. Let T = k mᵃ lᵇ gᶜ. [T] = [M]ᵃ[L]ᵇ[LT⁻²]ᶜ → a = 0, b + c = 0, −2c = 1 → c = −½, b = ½. So T = k√(l/g) (k = 2π from experiment).

**Common errors.** Believing a dimensionally correct equation must be physically correct (e.g. E = mc² vs E = 2mc² are both dimensionally fine); and mixing terms such as s = ut + at, where each term must have the dimension of length.

> **🧠 Mnemonic — dimensions of key quantities**
> **"F-E-P: Force MLT⁻², Energy ML²T⁻², Pressure ML⁻¹T⁻²"**
> Pressure = Force/Area → drop one L from force, giving ML⁻¹T⁻².
> *Why it sticks:* Energy = Force × length (add one L); Pressure = Force ÷ area (remove two L, net ML⁻¹T⁻²).

### 1.4 Significant figures

**Definition.** **Significant figures** are all reliably known digits in a measurement plus the first uncertain digit.

**Key facts**
1. Non-zero digits always significant. Zeros between non-zero digits are significant (2005 → 4). Leading zeros are not (0.0042 → 2). Trailing zeros after the decimal are significant (4.300 → 4). Trailing zeros in a whole number without decimal are ambiguous (use scientific notation).
2. Change of units does not change the count (2.50 m = 250 cm in 3 sf is written 2.50 × 10² cm).
3. Addition/subtraction: result has as many *decimal places* as the least precise term.
4. Multiplication/division: result has as many *sig. figs.* as the least precise factor.
5. Rounding: if digit dropped < 5 keep; > 5 raise; exactly 5 → make preceding digit even.

**Worked example.** 12.9 + 1.23 + 0.456 = 14.586 → report 14.6 (one decimal place). 2.5 × 3.42 = 8.55 → 8.6 (2 sf).

**Common errors.** Applying the sig-fig rule of multiplication to addition; counting leading zeros.

> **🧠 Mnemonic — zero rules**
> **"Leading lose, Captive keep, Trailing-with-point keep"**
> Leading zeros — not significant
> Captive (between digits) — significant
> Trailing after a decimal point — significant
> *Why it sticks:* zeros "trapped" between digits are prisoners that count.

### 1.5 Errors — systematic, random, absolute, relative, percentage

#### Accuracy and precision

**Definition.** **Accuracy** is how close a measured value is to the true value. **Precision** is how close repeated measurements are to one another (limited by the resolution of the instrument).

**Key facts**
1. A measurement can be precise but not accurate (all readings close together but all off by a constant zero error).
2. Accuracy is lowered by systematic errors; precision is lowered by random errors and limited by the instrument's least count.
3. Higher precision is shown by reporting more significant figures; the last digit is uncertain.
4. Repeating a measurement and averaging reduces random error, not systematic error.

**Worked example.** True length = 5.00 cm. Student A: 4.99, 5.01, 5.00 (accurate and precise). Student B: 5.31, 5.32, 5.31 (precise, not accurate — a constant error of about +0.3 cm). Student C: 4.6, 5.4, 5.0 (mean accurate, not precise).

**Common errors.** Using "accuracy" and "precision" as synonyms; thinking many readings remove a zero error.

> **🧠 Mnemonic — accuracy versus precision**
> **"Accuracy = Aim at truth; Precision = Pack together"**
> A — Accuracy: the Aim hits the true value
> P — Precision: the readings Pack close to each other
> *Why it sticks:* a dart-board picture — bull's-eye versus a tight cluster.

#### Errors in measurement — systematic, random, absolute, relative and percentage

**Definition.** **Error** is the difference between measured and true value. **Absolute error** Δa = |a_mean − a_i|; **relative error** = Δa_mean/a_mean; **percentage error** = relative × 100.

**Key facts**
1. Systematic errors (instrumental, personal, imperfection in procedure, zero error) are one-sided; random errors vary in sign.
2. Least count error: ± least count.
3. Mean absolute error Δa_mean = Σ|Δaᵢ|/n.
4. Sum/difference: Δz = ΔA + ΔB (absolute errors add).
5. Product/quotient: Δz/z = ΔA/A + ΔB/B. Power: z = Aᵖ → Δz/z = p ΔA/A.

**Worked example.** Readings of a length: 3.2, 3.3, 3.1 cm. Mean = 3.2; errors 0, 0.1, 0.1 → mean error 0.067 ≈ 0.07 cm; percent error = 0.07/3.2 × 100 ≈ 2.1%.

**Common errors.** Subtracting errors in a difference; actually errors add. Radius error counted once in A = πr² (it is doubled: 2Δr/r).

### 1.6 Propagation of errors

**Definition.** **Combination of errors** is the rule for finding the error in a quantity calculated from several measured quantities, each with its own error.

**Rules / formulas**
1. Sum or difference, Z = A ± B: **ΔZ = ΔA + ΔB** (absolute errors add, even for a difference).
2. Product or quotient, Z = A × B or A/B: **ΔZ/Z = ΔA/A + ΔB/B** (relative errors add).
3. Power, Z = Aᵖ Bᵠ / Cʳ: **ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)** (the power multiplies the relative error; all terms are added).
4. Maximum possible percentage error is the sum of the percentage errors (with powers).

**Worked example.** Density ρ = m/V, with m = 50 ± 0.5 g and V = 10 ± 0.2 cm³. Relative error = 0.5/50 + 0.2/10 = 0.01 + 0.02 = 0.03, i.e. 3%. ρ = 5.0 g cm⁻³ ± 3%, i.e. 5.0 ± 0.15 g cm⁻³.

**Common errors.** Subtracting errors for a difference or a quotient; forgetting to multiply by the power (A = πr² has 2Δr/r).

> **🧠 Mnemonic — error propagation**
> **"Add for plus-minus, Add the relatives for times-divide"**
> A ± B — add absolute errors
> A × B or A/B — add relative errors
> Aⁿ — multiply relative error by n
> *Why it sticks:* errors never cancel; they always pile up.

### 1.7 Nature of physical laws and the excitement of physics

**Definition.** A **physical law** is a concise, usually mathematical statement of a regularity in nature that has been tested by observation and experiment; it is expected to hold universally within its domain of validity.

**Key facts**
1. Physics seeks a small number of basic laws that explain a wide range of phenomena (*unification*) and *reductionism* explains complex systems through simpler constituents.
2. Laws are tested by prediction: a good theory explains known facts and correctly predicts new ones; a single reliable contradicting experiment forces revision.
3. Four fundamental forces: gravitational, electromagnetic, strong nuclear, weak nuclear (see the mnemonic in §1.1).
4. **Conservation laws** are the most general laws: conservation of energy, linear momentum, angular momentum and electric charge.
5. Conservation laws are linked to symmetries of nature: invariance under time translation gives energy conservation, under space translation gives linear momentum conservation, and under rotation gives angular momentum conservation (stated qualitatively at this level).
6. Physics drives technology (steam engine → thermodynamics; electromagnetic induction → generators; semiconductors → computers) and is connected with chemistry, biology and mathematics.
7. Classical physics works for everyday sizes and speeds; quantum ideas are needed for atomic scales and relativity for speeds comparable with that of light.

**Rules.** Energy conservation for a freely falling body: mgh = ½mv² (neglecting air resistance), so v = √(2gh).

**Worked example.** *Q: A stone falls freely from rest through 20 m. Use energy conservation to find its speed (g = 10 m/s²).* *Model answer:* mgh = ½mv² ⇒ v = √(2 × 10 × 20) = √400 = 20 m/s.

**Common errors.** Treating a law as a mere definition, or saying a theory is "proved" for all time (it is only supported by evidence so far); stating that energy conservation holds only when there is no friction (total energy is always conserved; only *mechanical* energy is lost to heat).

> **🧠 Mnemonic — the four universal conservation laws**
> **ECMA → "Eager Monkeys Always Climb"**
> E — Energy
> M — linear Momentum
> A — Angular momentum
> C — electric Charge
> *Why it sticks:* a monkey that climbs conserves what it has: energy, momentum, angular momentum, charge.

---

## Unit 2 — Kinematics

### 2.1 Frame of reference

**Definition.** A **frame of reference** is a coordinate system (with a clock) relative to which the position and motion of a body are described.

**Key facts**
1. Rest and motion are relative.
2. An **inertial frame** is one in which Newton's first law holds (non-accelerating); a frame accelerating relative to it is non-inertial.
3. Earth is approximately inertial for short laboratory experiments.
4. Point object approximation: valid when size ≪ distances considered.

**Worked example.** A man walks at 1 m/s inside a train moving at 20 m/s in the same direction: velocity relative to ground = 21 m/s; relative to train = 1 m/s.

**Common errors.** Saying a body "is at rest" absolutely; always state the frame.

> **🧠 Mnemonic — inertial versus non-inertial frames**
> **"NF: Newton Works, Fictitious Absent"**
> N — Newton's laws hold as stated (inertial frame: at rest or moving with constant velocity)
> F — Fictitious (pseudo) forces are needed only in an accelerating (non-inertial) frame
> *Why it sticks:* a frame with no acceleration needs no made-up forces.

### 2.2 Motion in a straight line — position–time and velocity–time graphs

#### Position–time graphs (motion in a straight line)

**Definition.** The **position–time (x–t) graph** plots position x against time t for 1-D motion; its slope at a point gives instantaneous velocity.

**Key facts**
1. Horizontal line → at rest; straight inclined line → uniform velocity; curve → changing velocity.
2. Slope = velocity; curvature upward (concave up) → positive acceleration.
3. Displacement ≠ distance; displacement is a vector, distance a scalar ≥ |displacement|.
4. Steeper line = greater speed.

**Worked example.** Graph is straight from (0 s, 2 m) to (4 s, 14 m). Slope = (14−2)/4 = 3 m/s.

**Common errors.** Reading an x–t graph as the path; it only plots position vs time.

#### Speed and velocity

**Definition.** **Speed** = total path length/time (scalar). **Velocity** = displacement/time (vector).

**Key facts**
1. Average speed ≥ |average velocity|.
2. For a round trip average velocity = 0.
3. Equal distances at speeds v₁ and v₂: average speed = 2v₁v₂/(v₁+v₂) (harmonic mean). Equal times: (v₁+v₂)/2.
4. SI unit m s⁻¹; 1 km/h = 5/18 m/s.

**Worked example.** A car goes 60 km at 30 km/h and returns at 60 km/h. Avg speed = 2(30)(60)/90 = 40 km/h.

**Common errors.** Taking the arithmetic mean for unequal times.

#### Uniform and non-uniform motion

**Definition.** Motion is **uniform** if the body covers equal displacements in equal intervals of time (constant velocity); otherwise **non-uniform**.

**Key facts**
1. Uniform motion: a = 0, x = vt.
2. Non-uniform: velocity changes in magnitude or direction (or both).
3. Uniform circular motion is non-uniform in velocity (direction changes) though speed is constant.

**Worked example.** A body covers 5 m in the 1st s, 5 m in the 2nd s, 5 m in the 3rd: uniform, v = 5 m/s.

**Common errors.** Calling uniform circular motion "uniform velocity".

#### Average speed and instantaneous velocity

**Definition.** **Average velocity** v̄ = Δx/Δt. **Instantaneous velocity** v = lim(Δt→0) Δx/Δt = dx/dt.

**Key facts**
1. Instantaneous speed = magnitude of instantaneous velocity.
2. Average acceleration ā = Δv/Δt; instantaneous a = dv/dt = d²x/dt².
3. Slope of x–t at a point gives v; slope of v–t gives a.

**Worked example.** x = 3t² + 2t. v = dx/dt = 6t + 2; at t = 2 s, v = 14 m/s; a = 6 m/s².

**Common errors.** Using average velocity formula where acceleration is not constant.

#### Acceleration

**Definition.** **Acceleration** is the rate of change of velocity with time: average a = Δv/Δt; instantaneous a = dv/dt. It is a vector.

**Key facts**
1. SI unit m s⁻²; dimensions [LT⁻²].
2. Positive a with positive v speeds the body up; opposite signs mean it slows down (retardation).
3. In a v–t graph the slope gives a; for uniform acceleration the graph is a straight line.
4. A body can have zero velocity and non-zero acceleration (a ball at the top of its throw: v = 0, a = −g).

**Worked example.** A car goes from 10 m/s to 30 m/s in 5 s. a = (30 − 10)/5 = 4 m/s². A car slows from 20 m/s to 5 m/s in 3 s: a = (5 − 20)/3 = −5 m/s² (retardation of 5 m/s²).

**Common errors.** Calling a negative acceleration "deceleration" in every case: a is negative whenever velocity changes in the negative direction, even while speeding up in that direction.

> **🧠 Mnemonic — what slopes and areas of motion graphs give**
> **"Slope-Slope-Area (SSA)"**
> Slope of the x–t graph = velocity
> Slope of the v–t graph = acceleration
> Area under the v–t graph = displacement
> *Why it sticks:* two slopes, then one area: the order x, v, a climbs one derivative at a time.

### 2.3 Uniformly accelerated motion

**Definition.** Motion with constant acceleration a.

**Rules (equations of motion)**
1. v = u + at
2. s = ut + ½at²
3. v² = u² + 2as
4. s_nth = u + a(2n − 1)/2 (distance in the nth second)
5. s = (u+v)t/2

**Key facts**
1. v–t graph: straight line, slope = a, area under it = displacement.
2. x–t graph: parabola (concave up if a > 0).
3. Free fall: a = −g (up positive); at max height v = 0; time up = time down = u/g; H = u²/2g.
4. Equations valid only for constant a, in 1-D with sign convention.

**Worked example.** A car accelerates from 10 m/s to 30 m/s in 5 s. a = 4 m/s²; s = (10×5) + ½(4)(25) = 100 m.

**Common errors.** Mixing signs (taking g positive for upward motion); using s for distance when direction reverses.

> **🧠 Mnemonic — three equations of motion**
> **"V-U-A-T, S-U-T-A, V-U-A-S"**
> v = u + at (no s)
> s = ut + ½at² (no v)
> v² = u² + 2as (no t)
> *Why it sticks:* choose the equation that omits the quantity not given.

### 2.4 Vectors — scalars and vectors, addition

#### Scalars and vectors

**Definition.** A **scalar** has magnitude only; a **vector** has magnitude and direction and obeys the vector addition laws.

**Key facts**
1. Scalars: distance, speed, mass, time, work, energy, temperature, charge. Vectors: displacement, velocity, acceleration, force, momentum, torque.
2. Equal vectors: same magnitude and direction. Negative vector: same magnitude, opposite direction.
3. Multiplying a vector by scalar λ scales magnitude by |λ|.
4. Current and pressure have direction-like sense but are scalars.

**Worked example.** Displacement from A to B is 3 km east, then 4 km north: distance = 7 km, |displacement| = 5 km.

**Common errors.** Calling current a vector (it does not obey vector addition).

#### Vector addition and subtraction

**Definition.** Vectors add by the **triangle law** (head-to-tail) or **parallelogram law**.

**Rules.** For vectors A and B at angle θ:
R = √(A² + B² + 2AB cosθ); tan α = B sinθ/(A + B cosθ) (α measured from A).
Subtraction: A − B = A + (−B); |A − B| = √(A² + B² − 2AB cosθ).
Max resultant A + B (θ = 0); min |A − B| (θ = 180°).

**Key facts.** Commutative (A+B = B+A) and associative.

**Worked example.** A = 3, B = 4 at 90°: R = 5, tan α = 4/3 → α = 53°.

**Common errors.** Using + sign inside root for subtraction.

> **🧠 Mnemonic — triangle and parallelogram laws**
> **"Head-to-Tail makes a Triangle; Tail-to-Tail makes a Parallelogram"**
> Triangle law — place the tail of B at the head of A; the resultant joins the free ends
> Parallelogram law — draw both vectors from the same point; the diagonal from that point is the resultant
> *Why it sticks:* say 'head-to-tail' aloud while sliding the second arrow along the first.

### 2.5 Vectors — resolution

**Definition.** **Resolution** splits a vector into components along chosen axes.

**Rules.** Aₓ = A cosθ, A_y = A sinθ; A = √(Aₓ²+A_y²); θ = tan⁻¹(A_y/Aₓ).

**Key facts.** Rectangular components are independent; basis of projectile analysis and inclined-plane problems.

**Worked example.** Force 10 N at 30° above horizontal: Fₓ = 8.66 N, F_y = 5 N.

**Common errors.** Swapping sin/cos when the angle is measured from the vertical.

> **🧠 Mnemonic — components of a vector**
> **"SOH-CAH-TOA" (standard)**
> A_x = A cos θ (Adjacent side, CAH)
> A_y = A sin θ (Opposite side, SOH)
> tan θ = A_y / A_x (TOA)
> *Why it sticks:* the same triangle mnemonic from trigonometry gives both components, with θ measured from the x-axis.

### 2.6 Vectors — unit vectors

**Definition.** A **unit vector** n̂ = A/|A| has magnitude 1 and gives direction only.

**Key facts**
1. î, ĵ, k̂ along x, y, z; A = Aₓî + A_yĵ + A_zk̂; |A| = √(Aₓ²+A_y²+A_z²).
2. Dimensionless, no unit.
3. Position vector r = xî + yĵ + zk̂.

**Worked example.** A = 3î + 4ĵ; |A| = 5; unit vector = (3î + 4ĵ)/5 = 0.6î + 0.8ĵ.

**Common errors.** Writing unit vector with units or magnitude ≠ 1.

> **🧠 Mnemonic — unit vectors and their axes**
> **"i, j, k = x, y, z"**
> î — along the x-axis
> ĵ — along the y-axis
> k̂ — along the z-axis
> *Why it sticks:* i-j-k and x-y-z are both in alphabetical order.

### 2.7 Scalar and vector products

**Definition.** **Scalar (dot) product** A·B = AB cosθ (scalar). **Vector (cross) product** A×B = AB sinθ n̂ (vector perpendicular to both; direction by right-hand rule).

**Key facts**
1. Dot: commutative; î·î = 1, î·ĵ = 0; A·B = AₓBₓ + A_yB_y + A_zB_z. Examples: W = F·d, P = F·v.
2. Cross: anti-commutative (A×B = −B×A); î×ĵ = k̂, ĵ×k̂ = î, k̂×î = ĵ; A×A = 0. Examples: τ = r×F, L = r×p, v = ω×r.
3. |A×B| = area of parallelogram on A, B.

**Worked example.** A = 2î + 3ĵ, B = î − ĵ. A·B = 2 − 3 = −1. A×B = (2)(−1) − (3)(1) = −5 k̂.

**Common errors.** Assuming A×B = B×A.

> **🧠 Mnemonic — cyclic order of cross products**
> **"i-j-k cycle: î×ĵ=k̂, ĵ×k̂=î, k̂×î=ĵ"**
> Going round the cycle is +; going against it is −.
> *Why it sticks:* a clockwise roundabout of three letters.

### 2.8 Relative velocity

**Definition.** The **relative velocity** of A with respect to B is the velocity of A as seen from B: v_AB = v_A − v_B (vector subtraction).

**Key facts**
1. In one dimension, same direction: |v_AB| = |v_A − v_B|; opposite directions: |v_AB| = v_A + v_B.
2. v_AB = −v_BA.
3. For a boat crossing a river or rain seen from a moving person, use vector triangles: v_rain,man = v_rain − v_man.

**Rules / formulas**
- v_AB = v_A − v_B; magnitude in 2-D: |v_AB| = √(v_A² + v_B² − 2 v_A v_B cosθ), where θ is the angle between v_A and v_B.

**Worked example.** Two trains move on parallel tracks, A at 60 km/h and B at 40 km/h in the opposite direction. Relative speed = 60 + 40 = 100 km/h. If both move the same way, relative speed = 60 − 40 = 20 km/h.

**Common errors.** Adding speeds when the bodies move in the same direction; forgetting that relative velocity is a vector.

> **🧠 Mnemonic — relative velocity formula**
> **"Observer is Subtracted"**
> v of A relative to B = v_A − v_B
> The velocity of the observer (B) is the one subtracted
> *Why it sticks:* a passenger on a train subtracts the train's speed from everything outside.

### 2.9 Projectile motion

**Definition.** **Projectile motion** is the motion of a body thrown into the air under gravity alone; it is the superposition of uniform horizontal and uniformly accelerated vertical motions.

**Rules.** Launch speed u at angle θ:
Time of flight T = 2u sinθ/g; Max height H = u² sin²θ/2g; Range R = u² sin2θ/g; trajectory y = x tanθ − gx²/(2u²cos²θ).

**Key facts**
1. R is max at θ = 45° (R_max = u²/g); equal ranges for θ and 90° − θ.
2. R = 4H/tanθ; at θ = 45°, R = 4H.
3. Horizontal velocity constant; vertical changes; speed minimum at the top (= u cosθ).
4. Path is a parabola.

**Worked example.** u = 20 m/s, θ = 30°, g = 10: T = 2(20)(0.5)/10 = 2 s; H = 400(0.25)/20 = 5 m; R = 400(0.866)/10 = 34.6 m.

**Common errors.** Taking velocity zero at the top (only the vertical component is zero).

> **🧠 Mnemonic — projectile formulas**
> **"T-H-R: Two-sine over g, Half-square-sine-squared, Range sin-two-theta"**
> T = 2u sinθ/g
> H = u² sin²θ/2g
> R = u² sin2θ/g
> *Why it sticks:* T has one sine, H has sine squared, R has sine of double angle.

### 2.10 Uniform circular motion

**Definition.** **Uniform circular motion** is motion along a circle with constant speed.

**Rules.** Angular velocity ω = 2π/T = 2πf; v = ωr; centripetal acceleration a_c = v²/r = ω²r, directed toward the centre.

**Key facts**
1. Speed constant but velocity changes direction, so acceleration ≠ 0.
2. Time period T = 2πr/v. Angular displacement in radians.
3. Linear velocity is tangential.

**Worked example.** A stone on a string 0.5 m long moves at 4 m/s: a_c = 16/0.5 = 32 m/s²; ω = 8 rad/s; T = 2π/8 = 0.785 s.

**Common errors.** Believing centripetal acceleration changes speed (it only changes direction).

> **🧠 Mnemonic — what stays constant and what changes**
> **"Speed Stays, Velocity Varies, Acceleration to the centre"**
> Speed — constant
> Velocity — direction keeps changing
> Acceleration a_c = v²/r = ω²r — directed to the centre
> *Why it sticks:* the speedometer needle is steady, yet the car is always turning towards the centre.

---

## Unit 3 — Laws of motion

### 3.1 Newton's three laws

#### Force and inertia

**Definition.** **Force** is a push or pull that changes (or tends to change) the state of rest or motion of a body. **Inertia** is the property of a body to resist any change in its state of rest or uniform motion; mass is its measure.

**Key facts**
1. Types of inertia: of rest, of motion, of direction.
2. SI unit of force: newton; 1 kgf = 9.8 N; 1 dyne = 10⁻⁵ N.
3. Fundamental forces: gravitational, electromagnetic, strong, weak.
4. Contact forces: normal, friction, tension; non-contact: gravity, electrostatic, magnetic.

**Worked example.** Passengers lurch forward when a bus brakes: inertia of motion keeps the body moving.

**Common errors.** Equating inertia with force; it is not a force.

#### Newton's first law

**Definition.** *Every body continues in its state of rest or of uniform motion in a straight line unless compelled by an external force to change that state.*

**Key facts**
1. Defines inertial frames and qualitatively defines force.
2. Net force zero ⇒ constant velocity (including rest).
3. Galileo's inclined-plane experiment is the basis.

**Worked example.** A coin on a card over a glass drops into the glass when the card is flicked sharply (inertia of rest).

**Common errors.** Thinking a force is needed to keep a body moving at constant velocity.

#### Newton's second law

**Definition.** *The rate of change of momentum of a body is proportional to the applied force and takes place in the direction of the force.* F = dp/dt.

**Rules.** For constant mass F = ma. Component form Fₓ = maₓ etc. Unit: N = kg m s⁻².

**Key facts**
1. First law is contained in the second (F = 0 ⇒ a = 0).
2. F is the net external force.
3. Valid in inertial frames; at relativistic speeds F = dp/dt still used.

**Worked example.** A 5 kg block pulled by 20 N with 5 N friction: a = (20 − 5)/5 = 3 m/s².

**Common errors.** Using a force that is internal to the system; omitting friction or weight components.

#### Newton's third law

**Definition.** *To every action there is an equal and opposite reaction.*

**Key facts**
1. Action and reaction act on *different* bodies, hence never cancel.
2. They are simultaneous and of same type (both contact or both gravitational).
3. Basis of rocket propulsion, recoil of gun, walking.

**Worked example.** A gun (2 kg) fires a bullet (20 g) at 200 m/s; recoil speed = 0.02 × 200/2 = 2 m/s.

**Common errors.** Claiming action–reaction cancel so nothing moves.

> **🧠 Mnemonic — Newton's three laws**
> **"I-F-R: Inertia, F = ma, Reaction"**
> I — First: inertia
> F — Second: F = ma
> R — Third: equal and opposite Reaction
> *Why it sticks:* numbers 1-2-3 matched to I-F-R in order.

### 3.2 Momentum and impulse

**Definition.** **Linear momentum** p = mv. **Impulse** J = F Δt = Δp = change in momentum (for variable force J = ∫F dt = area under F–t graph).

**Key facts**
1. Units: kg m s⁻¹ (same as N s). Both vectors.
2. Impulse–momentum theorem: F_avg = Δp/Δt.
3. Longer contact time ⇒ smaller force (cricket catching, airbags).

**Worked example.** A 0.15 kg ball hits a wall at 20 m/s and rebounds at 20 m/s: Δp = 0.15(20 − (−20)) = 6 N s; if contact lasts 0.01 s, F = 600 N.

**Common errors.** Forgetting the reversal of sign on rebound.

> **🧠 Mnemonic — impulse–momentum theorem**
> **"Cricketer's catch: lengthen t, shrink F"**
> Impulse J = F Δt = Δp
> For a fixed Δp, a longer contact time t gives a smaller average force F
> *Why it sticks:* a fielder pulls the hands back while catching to spread the stop over more time.

### 3.3 Conservation of linear momentum

**Definition.** If net external force on a system is zero, its total linear momentum remains constant.

**Rules.** m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂. Recoil: m v + M V = 0. Rocket: thrust = −u_rel (dm/dt).

**Key facts**
1. Follows from second and third laws.
2. Applications: recoil of gun, rocket and jet propulsion, collisions, explosion (centre of mass unchanged).
3. In collisions momentum is conserved in all types; kinetic energy only in elastic ones.

**Worked example.** A 60 kg man jumps horizontally at 3 m/s from a 120 kg boat at rest: boat speed = 60×3/120 = 1.5 m/s opposite.

**Common errors.** Applying conservation when external forces (friction) are significant.

> **🧠 Mnemonic — conservation of momentum**
> **"Gun and bullet: sum stays zero"**
> Before firing total p = 0
> Bullet moves forward with +p
> Gun recoils backward with −p so the total remains 0
> *Why it sticks:* recoil is the memory of the rule: if one goes forward, the other must go back.

### 3.4 Equilibrium of concurrent forces

**Definition.** Concurrent forces (lines of action meet at one point) are in **equilibrium** if their vector sum is zero: ΣF = 0, so ΣFₓ = 0 and ΣF_y = 0.

**Key facts**
1. **Lami's theorem** for three concurrent forces in equilibrium: F₁/sinα = F₂/sinβ = F₃/sinγ (each angle opposite the force).
2. Three forces in equilibrium form a closed triangle.
3. Tension in a string supporting weight W by two strings at angles: resolve horizontally and vertically.

**Worked example.** A 10 N weight hangs from two equal strings each at 60° to the vertical... Vertical: 2T cos60° = 10 ⇒ T = 10 N.

**Common errors.** Taking angle between forces in Lami's theorem instead of the angle opposite the force.

> **🧠 Mnemonic — Lami's theorem for three forces**
> **"Each Force over Sine of the Opposite angle"**
> F₁ / sin α = F₂ / sin β = F₃ / sin γ
> α, β, γ are the angles opposite to F₁, F₂, F₃ respectively
> *Why it sticks:* pair every force with the sine of the angle that faces it.

### 3.5 Friction — static and kinetic

#### Static and kinetic friction

**Definition.** **Friction** is the contact force opposing relative motion (or its tendency) between surfaces. **Static friction** f_s ≤ μ_s N acts when there is no motion; **kinetic friction** f_k = μ_k N acts during sliding.

**Key facts**
1. Limiting friction f_max = μ_s N; μ_k < μ_s.
2. Static friction is self-adjusting up to the limit.
3. Independent of apparent contact area and (approximately) of speed.
4. **Angle of friction** λ: tanλ = μ. **Angle of repose** α: tanα = μ (equal to λ).
5. Block on incline slides when tanθ > μ_s; a = g(sinθ − μ_k cosθ).

**Worked example.** A 10 kg block on a floor (μ_s = 0.4, g = 10): f_max = 0.4 × 100 = 40 N. A 30 N push does not move it; friction = 30 N.

**Common errors.** Using f = μN for static friction when below the limit.

#### Laws of friction

**Definition.** Statements describing friction: (1) f is proportional to the normal reaction; (2) independent of the area of contact; (3) kinetic friction independent of velocity; (4) depends on nature of surfaces.

**Key facts**
1. Coefficient μ is dimensionless.
2. Origin: interlocking and cold welding of surface asperities.
3. Lubrication, ball bearings reduce friction.
4. Advantages: walking, braking; disadvantages: wear, heat loss.

**Worked example.** A force of 25 N keeps a 5 kg block (g = 10) moving uniformly: μ_k = 25/50 = 0.5.

**Common errors.** Claiming larger contact area gives larger friction.

> **🧠 Mnemonic — order of friction types**
> **"Sleepy Kids Rest: S > K > R"**
> S — Static (limiting) friction, the largest
> K — Kinetic (sliding) friction, smaller
> R — Rolling friction, the smallest
> *Why it sticks:* it is hardest to start a box, easier to keep it sliding, easiest to roll it.

### 3.6 Friction — rolling

**Definition.** **Rolling friction** is the resistance to motion when one body rolls over another; it is much smaller than sliding friction.

**Key facts**
1. Order: static > kinetic (sliding) > rolling.
2. Arises from deformation of surface and wheel.
3. Wheels and ball-bearings replace sliding with rolling.

**Worked example.** Pushing a loaded trolley is easier than dragging it, because μ_rolling ≪ μ_sliding.

**Common errors.** Thinking pure rolling needs zero friction; static friction is needed for pure rolling.

> **🧠 Mnemonic — order of friction**
> **"Sticky Static, Kinetic Slides, Rolling Rests-least"**
> Static (largest) > Sliding/kinetic > Rolling (smallest)
> *Why it sticks:* sticky glue is hardest to break; a wheel hardly resists.

### 3.7 Friction — lubrication

**Definition.** **Lubrication** is the introduction of a thin layer of oil, grease or another fluid between two surfaces in contact so that solid-on-solid sliding friction is replaced by much smaller fluid (viscous) friction.

**Key facts**
1. Friction is a *necessary evil*: it lets us walk, grip and brake, but it also causes wear, heat and loss of energy in machines.
2. Methods of reducing friction: lubricants (oil, grease, graphite powder), ball or roller bearings, air cushions (air track, hovercraft) and streamlining (against fluid drag).
3. Ball bearings replace sliding by rolling; rolling friction is far smaller than sliding friction for the same load.
4. In a lubricated joint, the resistance comes from the viscosity of the lubricant layer, not from the roughness of the solid surfaces.
5. A highly viscous lubricant (grease) is used for slow, heavy loads; a thin oil for fast, light loads.

**Rules / formulas.** Sliding friction f = μN. Lubrication lowers the effective μ (typically by a factor of 5 to 10 or more). Rolling friction f_r = μ_r N with μ_r much less than μ_k.

**Worked example.** A 20 kg block rests on a dry floor with μ_k = 0.5 (g = 10 m/s²). N = 200 N, so f = 0.5 × 200 = 100 N. After oiling, if μ_k = 0.05, f = 0.05 × 200 = 10 N, so the force needed to keep it sliding falls tenfold.

**Common errors.** Believing that polishing a surface without limit always lowers friction. Extremely smooth clean surfaces can increase friction because of molecular adhesion (cold welding). Another slip: saying lubricants *remove* friction; they only reduce it.

> **🧠 Mnemonic — ways to reduce friction**
> **"BLAS"**
> B — Ball bearings (rolling instead of sliding)
> L — Lubricants (oil, grease, graphite)
> A — Air cushion (air track, hovercraft)
> S — Streamlining (reduces fluid drag)
> *Why it sticks:* friction is "blasted" away by these four tricks.

### 3.8 Dynamics of uniform circular motion and centripetal force

**Definition.** **Centripetal force** is the net inward force that keeps a body in circular motion: F = mv²/r = mω²r.

**Key facts**
1. Not a new force; provided by tension, gravity, friction, normal component.
2. Perpendicular to velocity, does no work.
3. If it vanishes, the body flies off tangentially.
4. Vertical circle: at the top T_min needs v ≥ √(gr); at the bottom v ≥ √(5gr) to complete the loop.

**Worked example.** A 2 kg mass whirled at 3 m/s on a 1.5 m string: T = 2 × 9/1.5 = 12 N.

**Common errors.** Drawing centripetal force as an extra force on the free-body diagram.

> **🧠 Mnemonic — centripetal versus centrifugal**
> **"Centri-PETAL seeks, Centri-FUGAL flees"**
> Centripetal — 'centre-seeking' real force, F = mv²/r = mω²r
> Centrifugal — 'centre-fleeing' pseudo force seen only from the rotating frame
> *Why it sticks:* petal (Latin petere, to seek) versus fugal (fugere, to flee).

### 3.9 Banking of roads

**Definition.** On a **level road** friction supplies centripetal force; on a **banked road** the normal reaction's horizontal component (and friction) does.

**Rules.**
1. Level road: maximum safe speed v_max = √(μ_s r g).
2. Banked road, no friction: tanθ = v²/(rg), v = √(rg tanθ) (optimum speed).
3. With friction: v_max = √[rg (μ + tanθ)/(1 − μ tanθ)].

**Key facts.** Banking lets speed be independent of friction at the optimum value; outer edge raised.

**Worked example.** r = 50 m, μ = 0.5, g = 10: v_max = √(0.5×50×10) = 15.8 m/s on a level road. Banking angle for 20 m/s: tanθ = 400/500 = 0.8 → θ ≈ 38.7°.

**Common errors.** Including mass in v_max (it cancels).

> **🧠 Mnemonic — angle of banking for no friction**
> **"Tan θ = V² over R G"**
> tan θ = v² / (r g)
> v — safe speed, r — radius of the curve, g — acceleration due to gravity
> *Why it sticks:* read 'T-V-R-G' as 'Tan = V-square over R-G'.

---

## Unit 4 — Work, energy and power

### 4.1 Work by constant and variable force

**Definition.** **Work** W = F·d = Fd cosθ for a constant force; for a variable force W = ∫F·dx = area under F–x graph.

**Key facts**
1. Unit joule (J) = N m; 1 kWh = 3.6 × 10⁶ J; 1 erg = 10⁻⁷ J; 1 eV = 1.6 × 10⁻¹⁹ J.
2. θ < 90° positive work; θ = 90° zero (centripetal force, normal force); θ > 90° negative (friction).
3. Work done by gravity = ±mgh; by a spring = −½kx².
4. Work is a scalar.

**Worked example.** A 10 N force at 60° moves a body 5 m: W = 10×5×cos60° = 25 J.

**Common errors.** Using the full force when only the component along displacement does work.

> **🧠 Mnemonic — sign of work by angle**
> **"0° Full, 90° None, 180° Negative"**
> W = F d cos θ
> θ = 0° — maximum positive work
> θ = 90° — zero work (e.g. centripetal force)
> θ = 180° — negative work (e.g. friction)
> *Why it sticks:* cosine runs 1, 0, −1 at those three angles.

### 4.2 Kinetic energy

**Definition.** **Kinetic energy** K = ½mv² is the energy due to motion.

**Key facts**
1. Scalar, always ≥ 0; K = p²/2m, p = √(2mK).
2. Frame dependent.
3. For equal momentum, lighter body has greater K; for equal K, heavier body has greater p.

**Worked example.** 2 kg at 6 m/s: K = ½×2×36 = 36 J.

**Common errors.** Doubling speed doubles K (it quadruples it).

> **🧠 Mnemonic — how K depends on speed**
> **"Double v, Four K"**
> K = ½ m v²
> Speed doubled gives K × 4; speed tripled gives K × 9
> *Why it sticks:* energy follows the square of the speed, which is why high-speed crashes are far worse.

### 4.3 Work–energy theorem

**Definition.** The net work done on a body equals the change in its kinetic energy: W_net = K_f − K_i.

**Key facts**
1. Valid for constant and variable forces, in inertial frames.
2. Negative net work reduces K.
3. Stopping distance s = v²/(2μg) for a braking vehicle; s ∝ v².

**Worked example.** A 1000 kg car at 20 m/s brakes to rest: W = 0 − ½(1000)(400) = −2×10⁵ J; for F = 4000 N, distance = 50 m.

**Common errors.** Forgetting to include work of friction in W_net.

> **🧠 Mnemonic — statement of the theorem**
> **"Net Work = Change in K"**
> W_net — total work by all forces
> ΔK = K_final − K_initial
> *Why it sticks:* the net work is the bill, the change in kinetic energy is the receipt.

### 4.4 Power

**Definition.** **Power** is the rate of doing work: P = W/t; instantaneous P = F·v.

**Key facts**
1. Unit watt (W); 1 hp = 746 W.
2. Energy = power × time (kWh).
3. Efficiency η = output/input.

**Worked example.** A pump lifts 100 kg of water through 20 m in 10 s (g = 10): P = 100×10×20/10 = 2000 W.

**Common errors.** Confusing kilowatt-hour (energy) with kilowatt (power).

> **🧠 Mnemonic — power and the horsepower**
> **"Power = Fv; Horse = 746 W"**
> P = W/t = F·v (average or instantaneous)
> 1 horse-power (hp) = 746 W
> *Why it sticks:* 746 is 'seven-four-six': think of a horse trotting at 7-4-6 beats per minute.

### 4.5 Potential energy

**Definition.** **Potential energy** is the energy stored by virtue of position or configuration. Gravitational U = mgh (near Earth).

**Key facts**
1. U is defined for conservative forces: F = −dU/dx.
2. Zero level is arbitrary; only changes ΔU matter.
3. Gravitational PE of two masses: U = −GMm/r.

**Worked example.** 5 kg raised 3 m (g = 10): U = 150 J.

**Common errors.** Quoting absolute PE without a reference level.

> **🧠 Mnemonic — gravitational PE near the Earth**
> **"m g h: My Great Height"**
> m — mass
> g — acceleration due to gravity
> h — height above the chosen reference level
> *Why it sticks:* the higher you stand, the greater the energy you hold.

### 4.6 Spring potential energy

**Definition.** For a spring of force constant k stretched/compressed by x: U = ½kx²; restoring force F = −kx (Hooke).

**Key facts**
1. Work done in stretching from x₁ to x₂ = ½k(x₂² − x₁²).
2. Force–extension graph is a straight line; area = energy.
3. Spring in series: 1/k = 1/k₁ + 1/k₂; parallel k = k₁ + k₂.

**Worked example.** k = 200 N/m, x = 0.1 m: U = ½×200×0.01 = 1 J.

**Common errors.** Using U = kx²; the half is essential.

> **🧠 Mnemonic — spring energy and force**
> **"Half K X Squared; F = −kx"**
> U = ½ k x²
> k — spring constant (N/m)
> x — extension or compression
> F = −k x — restoring force opposes displacement
> *Why it sticks:* the same half-and-square shape as kinetic energy, with k replacing m.

### 4.7 Conservative forces

**Definition.** A force is **conservative** if the work done in a closed path is zero (or work is independent of the path).

**Key facts**
1. Examples: gravity, spring force, electrostatic force. Non-conservative: friction, air drag, viscous forces.
2. A potential energy can be defined only for conservative forces.
3. Work by a conservative force = −ΔU.

**Worked example.** Lifting a book to a shelf by any path gives the same mgh work by gravity (−mgh).

**Common errors.** Treating friction as conservative because "it has a formula".

> **🧠 Mnemonic — which forces are conservative**
> **"G-S-E conserve; F-A do not"**
> G — Gravitational
> S — Spring (elastic)
> E — Electrostatic
> F — Friction (non-conservative)
> A — Air resistance / drag (non-conservative)
> *Why it sticks:* work by a conservative force over a closed path is zero; friction always drains energy.

### 4.8 Conservation of mechanical energy

#### Conservation of mechanical energy

**Definition.** In the presence of only conservative forces, K + U = constant.

**Key facts**
1. Freely falling body: ½mv² + mgh constant.
2. Pendulum: bottom speed v = √(2gh).
3. With non-conservative forces: ΔK + ΔU = W_nc.
4. Spring-mass: ½mv² + ½kx² = ½kA².

**Worked example.** A ball dropped from 20 m (g = 10): speed at 5 m height: v² = 2×10×15 = 300 → v = 17.3 m/s.

**Common errors.** Applying conservation on a rough surface.

#### Motion in a vertical circle

**Definition.** In **motion in a vertical circle** a body of mass m moves on a circle of radius r in a vertical plane (bob on a string, or a loop-the-loop); its speed varies because gravity does work, while the net inward force supplies the centripetal force.

**Key facts**
1. At the **lowest point** (speed v_L): T_L − mg = m v_L²/r.
2. At the **highest point** (speed v_H): T_H + mg = m v_H²/r.
3. Conservation of mechanical energy between bottom and top: v_L² = v_H² + 4gr.
4. **Minimum speed at the top** to keep the string taut (T_H = 0): v_H = √(gr).
5. Hence the **minimum speed at the bottom** to complete the circle: v_L = √(5gr).
6. Tension difference: T_L − T_H = 6mg (complete circle, string).
7. If v_L ≤ √(2gr) the body only swings as a pendulum and does not rise above the level of the centre.

**Worked example.** A stone on a string of length 0.4 m is whirled in a vertical circle. Minimum speed at the top = √(9.8 × 0.4) = 1.98 m/s; minimum at the bottom = √(5 × 9.8 × 0.4) = √19.6 = 4.43 m/s.

**Common errors.** Using √(gr) at the bottom; treating the speed as constant; forgetting that tension is zero (not mg) at the critical top position.

> **🧠 Mnemonic — critical speeds in a vertical circle**
> **"Top root-g-r, Bottom root-five-g-r"**
> Top (string just taut) — v = √(gr)
> Bottom (to complete the loop) — v = √(5gr)
> Tension difference bottom − top — 6 mg
> *Why it sticks:* the five is the one from the top plus the four from the 2r rise (v² gains 4gr), 1 + 4 = 5.

### 4.9 Elastic and inelastic collisions

**Definition.** **Elastic** collision conserves momentum and kinetic energy; **inelastic** conserves momentum only; **perfectly inelastic**: bodies stick together (maximum KE loss).

**Rules.**
1. 1-D elastic: v₁ = [(m₁ − m₂)u₁ + 2m₂u₂]/(m₁+m₂); v₂ = [(m₂ − m₁)u₂ + 2m₁u₁]/(m₁+m₂). Relative speed of approach = relative speed of separation.
2. Equal masses elastic: velocities exchange.
3. Perfectly inelastic: v = (m₁u₁ + m₂u₂)/(m₁+m₂).
4. Coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂); e = 1 elastic, 0 perfectly inelastic.
5. 2-D: conserve momentum along x and y separately; for equal masses, elastic, target initially at rest, the final velocities are at 90°.

**Worked example.** 2 kg at 3 m/s hits 1 kg at rest and they stick: v = 6/3 = 2 m/s; KE lost = ½×2×9 − ½×3×4 = 9 − 6 = 3 J.

**Common errors.** Believing KE is conserved in all collisions.

> **🧠 Mnemonic — collision types**
> **"E-I-P: Elastic keeps both, Inelastic keeps Momentum, Perfectly sticks"**
> E — Elastic: p and KE conserved
> I — Inelastic: p only
> P — Perfectly inelastic: bodies stick, max KE loss
> *Why it sticks:* momentum is always conserved; KE is the thing that is lost.

### 4.10 Elastic and inelastic collisions in two dimensions

**Definition.** In a **two-dimensional (oblique) collision** the bodies move in a plane before and after impact, so momentum conservation is applied separately along two perpendicular axes.

**Key facts**
1. Total linear momentum is conserved in every collision (no external impulse), in both x and y directions.
2. Kinetic energy is conserved only in an elastic collision; in an inelastic collision some KE becomes heat, sound or deformation.
3. If a body m₁ moving along +x with speed u₁ strikes a stationary m₂ and they leave at angles θ₁ and θ₂ to the x-axis on opposite sides, then:
   - x: m₁u₁ = m₁v₁ cos θ₁ + m₂v₂ cos θ₂
   - y: 0 = m₁v₁ sin θ₁ − m₂v₂ sin θ₂
   - elastic only: ½m₁u₁² = ½m₁v₁² + ½m₂v₂²
4. **Equal masses, target at rest, elastic**: the two bodies move off at right angles, θ₁ + θ₂ = 90°.
5. In a perfectly inelastic collision the bodies stick together and move with the common velocity found from momentum conservation alone.

**Worked example.** *Q: A ball of mass m moving at 3 m/s strikes an identical ball at rest elastically. The first leaves at 30° to its original line. Find both speeds.* *Model answer:* Equal masses, elastic ⇒ the balls separate at 90°, so the second moves at 60° on the other side. Along the original direction the speeds are v₁ = u cos 30° = 3 × 0.866 = 2.6 m/s and v₂ = u cos 60° = 1.5 m/s. Check: v₁² + v₂² = 6.75 + 2.25 = 9 = u², so KE is conserved.

**Common errors.** Applying momentum conservation only along x; assuming kinetic energy is conserved in every collision; adding speeds instead of resolving vectors.

> **🧠 Mnemonic — two-dimensional collision recipe**
> **"Resolve, Conserve, Check"**
> Resolve — break each velocity into x and y components
> Conserve — momentum along x and along y separately
> Check — kinetic energy: equal only if the collision is elastic
> *Why it sticks:* three verbs in the order you actually write the solution.

---

## Unit 5 — System of particles and rotational motion

### 5.1 Centre of mass

#### Centre of mass of a two-particle system and of a rigid body

**Definition.** **Centre of mass (CM)** is the point where the whole mass of a system can be considered concentrated for translational motion: R = Σmᵢrᵢ/Σmᵢ.

**Key facts**
1. Two particles on a line: x_cm = (m₁x₁ + m₂x₂)/(m₁+m₂); lies nearer the heavier mass.
2. Uniform rigid bodies: CM at geometric centre (rod, ring, disc, sphere); triangle at centroid (⅓ height from base); semicircular disc at 4R/3π; hemisphere (solid) 3R/8.
3. CM may lie outside the body (ring).

**Worked example.** 1 kg at x = 0 and 3 kg at x = 4 m: x_cm = 12/4 = 3 m.

**Common errors.** Confusing CM with centre of gravity (same for uniform g).

#### Momentum conservation and centre-of-mass motion

**Definition.** For a system, M a_cm = F_ext; P = M v_cm.

**Key facts**
1. Internal forces do not alter CM motion.
2. If F_ext = 0, v_cm constant (explosion of a projectile mid-air: CM continues on the original parabola).
3. Two-body: reduced system motion treated about CM.

**Worked example.** A shell explodes into two pieces mid-flight; CM of fragments keeps on the original path until a piece lands.

**Common errors.** Thinking internal explosion moves the CM.

> **🧠 Mnemonic — position of the centre of mass**
> **"Mass-Weighted Average (MWA)"**
> x_cm = (m₁x₁ + m₂x₂ + …) / (m₁ + m₂ + …)
> The heavier particle drags the centre of mass towards itself
> *Why it sticks:* it is just the average of positions, weighted by how heavy each particle is.

### 5.2 Torque

**Definition.** **Torque** τ = r × F, magnitude rF sinθ = F × perpendicular distance (moment arm).

**Key facts**
1. Unit N m; vector along axis (right-hand rule).
2. Couple: two equal, opposite parallel forces, torque = F × separation.
3. τ = Iα; also τ = dL/dt.

**Worked example.** 20 N at the end of a 0.5 m spanner perpendicular: τ = 10 N m.

**Common errors.** Using r instead of the perpendicular distance, ignoring sinθ.

> **🧠 Mnemonic — torque as a twist**
> **"Far from the hinge, Perpendicular push"**
> τ = r F sin θ
> r — distance from the axis, F — force, θ — angle between r and F
> Maximum when F is perpendicular to r
> *Why it sticks:* a door opens easily when pushed at the handle (far), at right angles to the door.

### 5.3 Angular momentum and its conservation

**Definition.** **Angular momentum** L = r × p = Iω (rigid body about a fixed axis).

**Key facts**
1. Unit kg m² s⁻¹. dL/dt = τ_ext.
2. If τ_ext = 0, L constant: Iω = constant. Ice-skater pulls in arms → I falls, ω rises. Kepler's second law follows.
3. Kinetic energy of rotation = ½Iω² (not conserved when I changes).

**Worked example.** I₁ = 4, ω₁ = 2; I falls to 2: ω₂ = 4 rad/s.

**Common errors.** Assuming KE also stays constant.

> **🧠 Mnemonic — skater effect**
> **"Skater: I down, ω up"**
> L = I ω is constant when net torque is zero
> Arms pulled in — I decreases
> So ω must increase
> *Why it sticks:* the faster spin of a skater who tucks the arms in is the picture to recall.

### 5.4 Equilibrium of rigid bodies

**Definition.** A rigid body is in **mechanical equilibrium** if ΣF = 0 and Στ = 0 (about any point).

**Key facts**
1. Principle of moments: at balance, Σclockwise moments = Σanticlockwise moments (lever).
2. Stable: CM lowest; unstable: CM highest; neutral: CM at constant height.
3. A body stays upright if the vertical through the CM falls within its base.

**Worked example.** A 2 m uniform plank (10 kg) rests on a pivot at its centre; a 20 kg child sits 1 m left; to balance a 40 kg child sits 0.5 m right.

**Common errors.** Satisfying ΣF = 0 only (a couple has zero net force yet rotates).

> **🧠 Mnemonic — conditions for equilibrium**
> **"F-T Zero: Force and Torque both Zero"**
> F — net external force Σ F = 0 (no translation)
> T — net external torque Σ τ = 0 (no rotation)
> *Why it sticks:* two zeros make a body sit still and not spin.

### 5.5 Moment of inertia and radius of gyration

#### Moment of inertia and radius of gyration

**Definition.** **Moment of inertia** I = Σmᵢrᵢ² is the rotational analogue of mass. **Radius of gyration** k: I = Mk².

**Key facts**
1. Unit kg m², dimension ML².
2. Depends on mass distribution and axis.
3. Rolling without slipping: K_total = ½Mv²(1 + k²/R²); acceleration on an incline a = g sinθ/(1 + k²/R²).

**Worked example.** I = 8 kg m², M = 2 kg: k = √(8/2) = 2 m.

**Common errors.** Forgetting that I depends on the axis.

#### Values of moment of inertia for simple geometrical objects

**Key facts (about axis through centre)**
| Body | Axis | I |
|---|---|---|
| Thin ring | perpendicular to plane | MR² |
| Ring | diameter | ½MR² |
| Disc | perpendicular to plane | ½MR² |
| Disc | diameter | ¼MR² |
| Solid sphere | diameter | (2/5)MR² |
| Hollow sphere | diameter | (2/3)MR² |
| Rod | perpendicular through centre | ML²/12 |
| Rod | perpendicular through end | ML²/3 |
| Solid cylinder | own axis | ½MR² |

**Worked example.** Disc M = 2 kg, R = 0.5 m: I = ½×2×0.25 = 0.25 kg m².

**Common errors.** Mixing 2/5 (solid) with 2/3 (hollow) for spheres.

> **🧠 Mnemonic — moments of inertia**
> **"Ring Rules (1), Disc Decides half, Solid-sphere Two-fifths, Hollow Two-thirds"**
> Ring MR²; Disc ½MR²; Solid sphere 2/5 MR²; Hollow sphere 2/3 MR²
> *Why it sticks:* the more mass near the rim, the larger the fraction: 1 > ⅔ > ½ > ⅖.

### 5.6 Perpendicular and parallel axes theorems

**Definition.** **Parallel axes:** I = I_cm + Md² (d = distance between axes). **Perpendicular axes (planar bodies only):** I_z = I_x + I_y.

**Key facts**
1. Parallel theorem works for any body; perpendicular only for flat lamina with the axes meeting at a point in the plane.
2. Ring diameter: I = ½MR² (from perpendicular axes theorem: I_z = MR², I_x = I_y).

**Worked example.** Rod about end: ML²/12 + M(L/2)² = ML²/3.

**Common errors.** Using perpendicular axes theorem for a 3-D body, or using d from a non-CM axis.

> **🧠 Mnemonic — two axes theorems**
> **"Parallel = Plus Md²; Perpendicular = Plane (z = x + y)"**
> Parallel axes: I = I_cm + M d²
> Perpendicular axes (plane laminae only): I_z = I_x + I_y
> *Why it sticks:* 'Plane' reminds you the perpendicular-axes theorem works only for flat bodies.

### 5.7 Rotational kinetic energy

**Definition.** The **rotational kinetic energy** of a rigid body rotating with angular speed ω about a fixed axis is the sum of the kinetic energies of all its particles: K = ½ I ω², where I is the moment of inertia about that axis.

**Key facts**
1. Derivation: a particle of mass m_i at distance r_i from the axis has speed v_i = ω r_i, so K = Σ ½ m_i v_i² = ½ (Σ m_i r_i²) ω² = ½ I ω².
2. The form ½Iω² mirrors ½mv²: I plays the role of mass and ω that of speed.
3. Work done by a torque: W = τ θ (constant torque, angle θ in radians); the work-energy theorem gives W = ΔK_rot.
4. Power delivered by a torque: P = τ ω.
5. For a body that both translates and rotates (rolling), total K = ½ M v_cm² + ½ I_cm ω².
6. A flywheel stores energy as rotational KE: a large I at moderate ω.

**Rules / formulas.** K_rot = ½ I ω² (joule; I in kg m², ω in rad/s). Convert rpm to rad/s by multiplying by 2π/60.

**Worked example.** A uniform disc of mass 2 kg and radius 0.5 m spins at 10 rad/s about its axis. I = ½ M R² = ½ × 2 × 0.25 = 0.25 kg m². K = ½ × 0.25 × 10² = 12.5 J.

**Common errors.** Using ω in rpm directly in the formula, or substituting ½ M v² with the *linear* speed of the rim for the whole body. Also forgetting that I depends on the chosen axis.

> **🧠 Mnemonic — rotational analogue of kinetic energy**
> **"Half-I-Omega-Squared"**
> ½ — the same half as in ½mv²
> I — replaces mass m
> ω² — replaces v²
> *Why it sticks:* swap the linear letters for the rotational ones and the formula keeps its shape.

#### Rotational kinematics and dynamics about a fixed axis (comparison with linear motion)

**Key facts**
| Linear | Rotational |
|---|---|
| displacement s | angular displacement θ |
| velocity v | ω |
| acceleration a | α |
| mass m | moment of inertia I |
| force F | torque τ |
| momentum p = mv | L = Iω |
| F = ma | τ = Iα |
| KE ½mv² | ½Iω² |
| Power Fv | τω |
| v = u + at | ω = ω₀ + αt |
| s = ut + ½at² | θ = ω₀t + ½αt² |

**Worked example.** Flywheel I = 0.5, τ = 2 N m: α = 4 rad/s²; after 3 s from rest ω = 12 rad/s.

**Common errors.** Mixing radian with degree in rotational formulas; v = rω only holds with ω in rad/s.

### 5.8 Rolling motion

**Definition.** **Rolling motion** is the combination of translation of the centre of mass and rotation about it. **Pure rolling (rolling without slipping)** means the contact point is instantaneously at rest, so v_cm = ωR.

**Key facts**
1. Pure rolling needs static friction at the contact point; this friction does no work and no energy is dissipated.
2. Total kinetic energy = translational + rotational: K = ½Mv² + ½Iω².
3. With I = Mk² and ω = v/R: K = ½Mv²(1 + k²/R²).
4. Fraction of K that is translational = 1/(1 + k²/R²).
5. Values of k²/R²: ring 1, hollow sphere 2/3, disc/solid cylinder 1/2, solid sphere 2/5.

**Rules / formulas**
- v_cm = ωR (condition for rolling without slipping).
- K = ½Mv²(1 + k²/R²).
- On an incline of angle θ: a = g sinθ / (1 + k²/R²).
- Speed at bottom after height h: v = √[2gh / (1 + k²/R²)].

**Worked example.** A solid cylinder (k²/R² = ½) rolls down a 30° incline without slipping. a = g sin30° / (1 + ½) = 9.8 × 0.5 / 1.5 = 3.27 m/s². A frictionless block would slide with a = 4.9 m/s².

**Common errors.** Using a = g sinθ for a rolling body (that is the sliding value); thinking friction must dissipate energy in pure rolling (static friction does no work); forgetting that the larger k²/R², the slower the descent, regardless of mass or radius.

> **🧠 Mnemonic — race down an incline (fastest to slowest)**
> **"Sphere Dashes, Disc Drifts, Hollow Hurries-less, Ring Rests"**
> Solid sphere (2/5) > disc or solid cylinder (1/2) > hollow sphere (2/3) > ring (1)
> *Why it sticks:* the less mass sits near the rim (smaller k²/R²), the more energy goes into forward motion rather than spin.

---

## Unit 6 — Gravitation

### 6.1 Kepler's laws

**Definition.** Three empirical laws of planetary motion.

**Key facts**
1. **Law of orbits:** planets move in ellipses with the Sun at one focus.
2. **Law of areas:** the line from the Sun to the planet sweeps equal areas in equal times (constant areal velocity ⇒ conservation of angular momentum).
3. **Law of periods:** T² ∝ a³ (a = semi-major axis).
4. Planet is fastest at perihelion, slowest at aphelion.

**Worked example.** A planet with orbital radius 4 times Earth's: T = 8 years (T² ∝ r³: 64 → 8).

**Common errors.** Saying the Sun lies at the centre of the ellipse.

> **🧠 Mnemonic — Kepler's laws**
> **"O-A-P: Orbits, Areas, Periods"**
> 1 — Ellipse orbit; 2 — equal Areas; 3 — T² ∝ a³ Period
> *Why it sticks:* the order 1-2-3 spells O-A-P.

### 6.2 Universal law of gravitation

**Definition.** Every particle attracts every other with a force F = Gm₁m₂/r² along the line joining them.

**Key facts**
1. G = 6.67 × 10⁻¹¹ N m² kg⁻²; dimension [M⁻¹L³T⁻²].
2. Central, conservative, always attractive, obeys Newton's third law.
3. Acceleration due to gravity g = GM/R² = 9.8 m/s².
4. Mass of Earth M = gR²/G ≈ 6 × 10²⁴ kg.

**Worked example.** Two 1 kg masses 1 m apart: F = 6.67 × 10⁻¹¹ N.

**Common errors.** Confusing G with g.

> **🧠 Mnemonic — Newton's law of gravitation**
> **"Masses on top, Distance squared below"**
> F = G m₁ m₂ / r²
> G = 6.67 × 10⁻¹¹ N m² kg⁻²
> *Why it sticks:* like the inverse-square law of light: double the distance, quarter the force.

### 6.3 Variation of g with altitude and depth

**Rules.**
1. Altitude h: g_h = g(R/(R+h))² ≈ g(1 − 2h/R) for h ≪ R.
2. Depth d: g_d = g(1 − d/R) (decreases linearly to zero at the centre).
3. Latitude/rotation: g' = g − Rω²cos²λ; greatest at poles, least at equator.

**Key facts.** g_poles > g_equator; at the Earth's centre g = 0.

**Worked example.** At d = R/2 depth: g' = g/2 = 4.9 m/s². At height R: g/4.

**Common errors.** Applying the altitude formula (1 − 2h/R) for large h.

> **🧠 Mnemonic — how g changes**
> **"Up: Square drop; Down: Linear drop; Poles: Peak"**
> Height h — g falls roughly as 1/(R+h)²
> Depth d — g′ = g (1 − d/R), a linear decrease; zero at the centre
> Poles — g is maximum; equator — minimum
> *Why it sticks:* going up the fall is quick (square), going down it is steady (linear).

### 6.4 Gravitational potential energy and potential

**Definition.** U = −GMm/r (zero at infinity); near the surface ΔU = mgh.

**Key facts**
1. Negative ⇒ bound system.
2. Gravitational potential V = −GM/r.
3. Total energy of orbiting satellite E = −GMm/2r.

**Gravitational potential.** The **gravitational potential** V at a point is the work done per unit mass in bringing a small test mass from infinity to that point: V = −GM/r (unit J kg⁻¹, dimension L²T⁻²). Potential energy of a mass m there is U = mV = −GMm/r. The potential is negative and rises to zero at infinity. Field and potential are related by g = −dV/dr.

**Worked example.** Raising 1 kg from surface to infinity requires GM/R = gR = 6.4 × 10⁷ J.

**Common errors.** Using mgh at large heights.

> **🧠 Mnemonic — sign of gravitational PE**
> **"Bound means Below zero"**
> U = −G M m / r
> V = −G M / r
> Zero at infinity; negative at any finite distance because the system is bound
> *Why it sticks:* you must add energy to free a bound object, so it starts below zero.

### 6.5 Escape velocity

**Definition.** Minimum speed to leave a planet's gravitational field: v_e = √(2GM/R) = √(2gR).

**Key facts**
1. Earth: 11.2 km/s; Moon: 2.4 km/s.
2. Independent of mass and direction of the projectile.
3. v_e = √2 v_orbit(near surface).

**Worked example.** √(2 × 9.8 × 6.4×10⁶) = 11.2 km/s.

**Common errors.** Thinking heavier bodies need a larger escape speed.

> **🧠 Mnemonic — two key speeds of the Earth**
> **"11.2 and 7.9: ratio root-two"**
> Escape speed v_e = 11.2 km/s
> Orbital speed near surface v_o = 7.9 km/s
> v_e = √2 × v_o
> *Why it sticks:* escape speed is just √2 times the speed of a grazing orbit.

### 6.6 Orbital velocity

**Definition.** Speed to keep a satellite in circular orbit: v₀ = √(GM/(R+h)); near surface √(gR) = 7.9 km/s.

**Key facts**
1. Time period T = 2π√((R+h)³/GM); near surface ≈ 84.6 min (about 1.4 h).
2. Higher orbit ⇒ lower speed, longer period.
3. Energy: KE = GMm/2r, PE = −GMm/r, E = −GMm/2r. Binding energy = GMm/2r.
4. Weightlessness inside satellite (free fall).

**Worked example.** v₀ at height R above surface: √(gR/2) = 5.6 km/s.

**Common errors.** Saying satellite is out of gravity.

> **🧠 Mnemonic — orbit height, speed and period**
> **"FSL: Farther, Slower, Longer"**
> Farther — larger orbit radius
> Slower — smaller orbital speed v = √(GM/r)
> Longer — longer period (T² ∝ r³)
> *Why it sticks:* outer planets crawl and take years; inner planets race.

### 6.7 Geostationary satellites

**Definition.** A satellite which appears fixed over one point of Earth: period 24 h, orbit in the equatorial plane, same sense as Earth's rotation.

**Key facts**
1. Height ≈ 36,000 km (3.6 × 10⁴) above surface; radius 42,400 km.
2. Orbital speed ≈ 3.1 km/s.
3. Uses: communication, weather, broadcasting (INSAT series in India).
4. Polar satellites: low orbit (~800 km), period ~100 min, used for remote sensing.

**Worked example.** T = 24 h = 86,400 s; r³ = GMT²/4π² gives r ≈ 4.2 × 10⁷ m.

**Common errors.** Placing a geostationary orbit over the poles.

> **🧠 Mnemonic — geostationary conditions**
> **"E-W-24: Equator, West-to-East, 24 hours"**
> E — equatorial plane
> W — rotation west→east, same as Earth
> 24 — period 24 h
> *Why it sticks:* three checks, all must hold.

---

## Unit 7 — Properties of bulk matter

### 7.1 Elasticity — stress and strain

#### Elastic behaviour

**Definition.** **Elasticity** is the property of a body to regain its original shape and size after the deforming force is removed.

**Key facts**
1. Elastic limit: maximum stress up to which recovery is complete.
2. Perfectly elastic: quartz; perfectly plastic: putty.
3. Steel is more elastic than rubber (greater restoring force per strain).
4. Elastic fatigue and hysteresis are practical effects.

**Worked example.** A wire returns to length after a small load but stays elongated after a large one: second load was beyond the elastic limit.

**Common errors.** Equating "more stretch" with "more elastic".

#### Stress–strain relationship

**Definition.** **Stress** = restoring force/area (N m⁻², Pa); **strain** = change/original (dimensionless). Types: longitudinal, volumetric, shear.

**Key facts**
1. Stress–strain curve: proportional limit → elastic limit → yield point → plastic region → ultimate tensile strength → fracture.
2. Ductile materials show a long plastic region; brittle break soon after the elastic limit.
3. Elastic energy density = ½ × stress × strain.

**Worked example.** 100 N on a wire of area 1 mm²: stress = 10⁸ Pa.

**Common errors.** Taking stress and pressure as different in dimension (both ML⁻¹T⁻²).

> **🧠 Mnemonic — stress and strain**
> **"Stress has units, Strain is shy"**
> Stress = F/A, unit Pa (N/m²)
> Strain = change / original, dimensionless
> *Why it sticks:* strain is a ratio of like quantities, so it hides its unit.

### 7.2 Hooke's law

**Definition.** Within the elastic limit, stress is proportional to strain: stress = E × strain.

**Key facts**
1. F = kx for a spring.
2. Valid only till proportional limit.
3. The constant E is the modulus of elasticity.

**Worked example.** A spring stretches 2 cm under 4 N; for 10 N extension is 5 cm.

**Common errors.** Applying Hooke's law beyond the elastic limit.

> **🧠 Mnemonic — stress–strain curve stages**
> **"Pretty Elephants Yawn Under Fences"**
> P — Proportional limit (Hooke's law holds)
> E — Elastic limit (body regains shape)
> Y — Yield point (permanent deformation starts)
> U — Ultimate tensile strength
> F — Fracture point
> *Why it sticks:* follow the curve left to right, from straight line to break.

### 7.3 Young's modulus

**Definition.** Y = longitudinal stress/longitudinal strain = (F/A)/(ΔL/L) = FL/(AΔL).

**Key facts**
1. Unit Pa (N m⁻²); steel 2 × 10¹¹ Pa; copper 1.1 × 10¹¹; rubber is small.
2. Elongation under own weight: ΔL = ρgL²/2Y.
3. Energy stored = ½F ΔL = ½YA(ΔL)²/L.

**Worked example.** Steel wire 2 m, A = 1 mm², F = 100 N, Y = 2×10¹¹: ΔL = 100×2/(10⁻⁶×2×10¹¹) = 1 mm.

**Common errors.** Using diameter instead of area.

> **🧠 Mnemonic — definition of Y**
> **"Stress over Strain, lengthwise"**
> Y = (F/A) / (ΔL/L) = F L / (A ΔL)
> Longitudinal stress with change in length
> *Why it sticks:* steel has a larger Y than rubber, so it is stiffer.

### 7.4 Bulk modulus

**Definition.** K = −ΔP/(ΔV/V): ratio of volumetric stress to volumetric strain. Compressibility = 1/K.

**Key facts**
1. Gases have the least K; solids the largest.
2. Isothermal bulk modulus of a gas = P; adiabatic = γP.
3. Applies to solids, liquids, gases.

**Worked example.** Water K = 2.2 × 10⁹ Pa: pressure rise 2.2 × 10⁷ Pa shrinks V by 1%.

**Common errors.** Forgetting the negative sign convention.

> **🧠 Mnemonic — compressibility**
> **"Compressibility = 1/B"**
> B = − V Δp / ΔV
> Compressibility k = 1/B
> Solids have large B; gases very small B
> *Why it sticks:* a large bulk modulus means a hard-to-squeeze substance, so compressibility is its flip side.

### 7.5 Shear modulus (modulus of rigidity)

#### Elastic moduli: modulus of rigidity

**Definition.** η = shear stress/shear strain = (F/A)/θ.

**Key facts**
1. Only solids have a shear modulus; fluids have zero.
2. Shear strain θ = Δx/L (angle).
3. Torsion in wire: τ = πηr⁴θ/2L.
4. Poisson's ratio = lateral strain/longitudinal strain (−1 to 0.5).

**Worked example.** F = 50 N on a face of area 0.01 m², θ = 10⁻³: η = 5000/10⁻³ = 5 × 10⁶ Pa.

**Common errors.** Assigning a rigidity modulus to liquids.

> **🧠 Mnemonic — three moduli**
> **"YBR: Young–Bulk–Rigidity ≈ Length, Volume, Shape"**
> Y — change of length
> B — change of volume
> R — change of shape
> *Why it sticks:* "Why Be Rigid?" pairs each modulus with one kind of change.

#### Poisson's ratio

**Definition.** **Poisson's ratio** σ is the ratio of the **lateral strain** (change in diameter/original diameter) to the **longitudinal strain** (change in length/original length) in a stretched wire: σ = (Δd/d)/(Δl/l).

**Key facts**
1. It is a pure number (no unit, no dimensions).
2. Theoretical limits: −1 to 0.5; for most materials 0 to 0.5 (steel about 0.28 to 0.30, rubber about 0.5).
3. Because the lateral strain is a contraction when the wire is stretched, the magnitude is taken as positive.
4. It links the moduli: Y = 3B(1 − 2σ) = 2η(1 + σ).

**Worked example.** A wire of diameter 2 mm stretches by 0.1% (longitudinal strain 10⁻³) and its diameter falls by 0.0002 mm. Lateral strain = 0.0002/2 = 10⁻⁴. σ = 10⁻⁴/10⁻³ = 0.1.

**Common errors.** Writing a unit for σ; inverting the ratio.

#### Elastic energy

**Definition.** **Elastic potential energy** is the work done in deforming a body within the elastic limit, stored in the body as strain energy and released on unloading.

**Key facts**
1. Energy stored per unit volume u = ½ × stress × strain = ½ Y (strain)² = stress²/(2Y).
2. For a wire, total energy U = ½ F e = ½ Y A e²/L, where e is the extension.
3. Energy in a stretched spring is ½kx² (same idea with F = kx).
4. The area under the force–extension (or stress–strain) graph is the work done / energy stored.

**Worked example.** Steel wire L = 2 m, A = 1 mm² = 10⁻⁶ m², Y = 2 × 10¹¹ Pa, extension e = 1 mm = 10⁻³ m. U = ½ × (2 × 10¹¹ × 10⁻⁶ × (10⁻³)²)/2 = ½ × (2 × 10⁻¹)/2 = 0.05 J.

**Common errors.** Using F × e instead of ½Fe; using the full load for the work when it is applied gradually.

### 7.6 Fluid pressure

**Definition.** Pressure P = F/A; at depth h in a liquid of density ρ: P = P₀ + ρgh.

**Key facts**
1. Pascal (Pa); 1 atm = 1.013 × 10⁵ Pa = 760 mm Hg.
2. Pressure depends on depth, not on shape of vessel.
3. Gauge pressure = ρgh.
4. Barometer: P = hρg.

**Worked example.** Pressure at 10 m depth in water: 10⁵ + 1000×10×10 = 2×10⁵ Pa.

**Common errors.** Using total length of column rather than vertical height.

> **🧠 Mnemonic — pressure at depth**
> **"D-D-G: Depth, Density, g — not shape"**
> P = P₀ + ρ g h
> Depends on depth h, density ρ and g only
> Independent of the shape or width of the vessel
> *Why it sticks:* this is the hydrostatic paradox: wide or thin vessels give the same pressure at equal depth.

### 7.7 Pascal's law

**Definition.** Pressure applied to an enclosed fluid is transmitted undiminished to every part of the fluid and the walls.

**Key facts**
1. Hydraulic lift: F₂ = F₁(A₂/A₁); the load is gained at the expense of distance moved.
2. Applications: hydraulic press, jack, brakes.
3. Work output = work input (ideal).

**Worked example.** A₁ = 10 cm², A₂ = 1000 cm², F₁ = 50 N: F₂ = 5000 N.

**Common errors.** Believing work is multiplied.

> **🧠 Mnemonic — hydraulic machines**
> **"F₁/A₁ = F₂/A₂: small push, big lift"**
> Pressure applied to an enclosed fluid is transmitted undiminished
> Small piston area A₁ with small force F₁ balances a large area A₂ with large force F₂
> *Why it sticks:* the hydraulic jack and brakes are the picture.

### 7.8 Viscosity

**Definition.** **Viscosity** is the internal friction between layers of a fluid. F = ηA(dv/dx), η = coefficient of viscosity.

**Key facts**
1. Unit Pa s (poiseuille); CGS poise; 1 Pa s = 10 poise. Dimension ML⁻¹T⁻¹.
2. For liquids η decreases with temperature; for gases it increases.
3. Greater for honey than for water.

**Worked example.** Plate A = 0.1 m² on oil film 1 mm, velocity 0.5 m/s, η = 0.8 Pa s: F = 0.8×0.1×0.5/10⁻³ = 40 N.

**Common errors.** Saying gas viscosity decreases on heating.

> **🧠 Mnemonic — effect of temperature on viscosity**
> **"Liquid Loosens, Gas Gets sticky"**
> Liquids — viscosity decreases with rising temperature
> Gases — viscosity increases with rising temperature
> *Why it sticks:* warm honey flows freely, but a hot gas has faster molecules colliding more.

### 7.9 Stokes' law and terminal velocity

**Definition.** Viscous drag on a sphere: F = 6πηrv. **Terminal velocity** is the constant velocity when weight = buoyancy + drag.

**Rules.** v_t = 2r²(ρ − σ)g/(9η) (ρ sphere, σ fluid).

**Key facts**
1. v_t ∝ r².
2. Raindrops reach terminal speed.
3. Used in Millikan's oil-drop experiment.

**Worked example.** A steel ball r = 1 mm in glycerine: larger radius gives faster fall by r².

**Common errors.** Forgetting buoyancy in the force balance.

> **🧠 Mnemonic — Stokes' drag formula**
> **"Six Pies Eat Rice Very much: 6 π η r v"**
> 6 — the number six
> π — pi
> η — coefficient of viscosity
> r — radius of the sphere
> v — velocity
> F = 6 π η r v
> *Why it sticks:* read the drag as a lunch order; terminal velocity is when drag + buoyancy equals weight.

### 7.10 Bernoulli's theorem

#### Streamline and turbulent flow

**Definition.** **Streamline flow:** every particle follows the path of its predecessor with steady velocity. **Turbulent flow:** irregular, eddies. **Reynolds number** Re = ρvd/η decides.

**Key facts**
1. Re < 1000 streamline; > 2000 turbulent (in pipes).
2. Equation of continuity: A₁v₁ = A₂v₂.
3. Critical velocity v_c = Reη/ρd.

**Worked example.** Pipe halves its radius: area ÷4, velocity ×4.

**Common errors.** Confusing the continuity equation with Bernoulli's.

#### Critical velocity

**Definition.** The **critical velocity** v_c is the speed of a fluid in a pipe above which streamline (laminar) flow becomes turbulent: v_c = Re·η/(ρd), where Re is the Reynolds number, η the viscosity, ρ the density and d the diameter.

**Key facts**
1. Below v_c the flow is steady and streamline; above it, eddies form and the flow is turbulent.
2. For water in a pipe Re is about 1000 to 2000 (critical region).
3. v_c is larger for a more viscous liquid and smaller for a wider tube.
4. Turbulent flow wastes energy and makes noise.

**Worked example.** Water (η = 10⁻³ Pa s, ρ = 10³ kg m⁻³) in a pipe of d = 1 cm, Re = 2000: v_c = 2000 × 10⁻³/(10³ × 0.01) = 0.2 m/s.

**Common errors.** Using radius instead of diameter; saying turbulent flow occurs below v_c.

> Note — the Reynolds number is named in the Karnataka PCM syllabus (Properties of Bulk Matter); it gives the critical velocity a formula here.

#### Bernoulli's theorem and applications

**Definition.** For an ideal fluid in steady flow: P + ½ρv² + ρgh = constant.

**Key facts**
1. Conserves energy per unit volume.
2. Applications: Venturimeter, aerofoil lift, atomiser, Magnus effect (spinning ball), speed of efflux v = √(2gh) (Torricelli).
3. Fails for viscous or compressible flow.

**Worked example.** Water leaves an opening 5 m below the surface: v = √(2×10×5) = 10 m/s.

**Common errors.** Applying to turbulent or viscous flow.

> **🧠 Mnemonic — three terms of Bernoulli's equation**
> **"Pressure + Pace + Place"**
> P — pressure
> ½ρv² — 'pace' (kinetic energy per unit volume)
> ρgh — 'place' (potential energy per unit volume)
> P + ½ρv² + ρgh = constant
> *Why it sticks:* all three p-words add up to the same total along a streamline.

### 7.11 Surface tension and surface energy

#### Surface tension and surface energy

**Definition.** **Surface tension** T = F/l (force per unit length on an imaginary line in the surface); **surface energy** = work per unit area to increase the area (equal to T).

**Key facts**
1. Unit N m⁻¹ or J m⁻²; dimension MT⁻²; decreases with temperature and with detergents.
2. Excess pressure inside a drop 2T/r; soap bubble (two surfaces) 4T/r.
3. Work to blow a bubble of radius r = 8πr²T (2 surfaces).
4. Drops merging: energy released = T × (decrease in area).

**Worked example.** Excess pressure in a soap bubble r = 1 cm, T = 0.03 N/m: 4×0.03/0.01 = 12 Pa.

**Common errors.** Using 2T/r for a soap bubble.

#### Excess pressure across a curved surface

**Definition.** Because of surface tension, the pressure on the concave side of a curved liquid surface exceeds that on the convex side by an **excess pressure**.

**Rules / formulas**
- Liquid drop (one surface): P_in − P_out = 2T/r.
- Soap bubble (two surfaces): P_in − P_out = 4T/r.
- Air bubble inside a liquid: 2T/r.

**Key facts**
1. A smaller bubble has a larger excess pressure, so air flows from the small bubble to the big one when they are connected.
2. Excess pressure vanishes for a plane surface (r infinite).
3. Derivation idea (drop): balance of force on a hemisphere, ΔP × πr² = T × 2πr.

**Worked example.** Mercury drop of radius 2 mm, T = 0.465 N/m: excess = 2 × 0.465/(2 × 10⁻³) = 465 Pa.

**Common errors.** Using 2T/r for a soap bubble; using diameter for r.

> **🧠 Mnemonic — excess pressure**
> **"Bubble Four, Drop Two"**
> Liquid drop: ΔP = 2S/r (one surface)
> Soap bubble: ΔP = 4S/r (two surfaces)
> *Why it sticks:* a soap bubble has an inner and an outer skin, so twice the drop's pressure.

### 7.12 Angle of contact

**Definition.** The angle between the tangent to the liquid surface and the solid surface, measured inside the liquid.

**Key facts**
1. Acute (<90°) for wetting liquids (water–glass): concave meniscus.
2. Obtuse (>90°) for non-wetting (mercury–glass): convex.
3. Depends on the nature of the liquid, solid and temperature.

**Worked example.** Water on clean glass: ~0°; mercury on glass: ~140°.

**Common errors.** Measuring the angle inside the solid.

> **🧠 Mnemonic — wetting and non-wetting**
> **"Acute Attracts, Obtuse Opposes"**
> θ < 90° — liquid wets the surface (water on glass), concave meniscus
> θ > 90° — liquid does not wet (mercury on glass), convex meniscus
> *Why it sticks:* acute is 'attractive' to the glass, obtuse resists it.

### 7.13 Capillary rise

**Definition.** The rise (or fall) of liquid in a narrow tube: h = 2T cosθ/(rρg).

**Key facts**
1. h ∝ 1/r: thinner tube, higher rise.
2. Mercury shows depression (θ > 90°).
3. Seen in oil rising in a wick, sap in plants.

**Worked example.** Water (T = 0.07), r = 0.5 mm, θ = 0: h = 2×0.07/(5×10⁻⁴×1000×10) = 0.028 m = 2.8 cm.

**Common errors.** Using diameter in place of radius.

> **🧠 Mnemonic — capillary-rise formula**
> **"2 S Cos, over R Rho G"**
> h = 2 S cos θ / (r ρ g)
> Narrower tube — greater rise
> Mercury (θ > 90°) shows a fall
> *Why it sticks:* the narrower the tube, the more dramatic the climb.

---

## Unit 8 — Thermodynamics

### 8.1 Thermal equilibrium and the zeroth law

#### Heat and temperature

**Definition.** **Heat** is energy in transit due to temperature difference (J, calorie: 1 cal = 4.186 J). **Temperature** measures hotness/average KE of molecules.

**Key facts**
1. Scales: C/5 = (F − 32)/9 = (K − 273)/5.
2. Absolute zero −273.15 °C.
3. Triple point of water 273.16 K.

**Worked example.** 98.6 °F = (98.6 − 32)×5/9 = 37 °C.

**Common errors.** Calling heat a property "contained" in the body.

#### Thermal equilibrium and the zeroth law

**Definition.** Two systems are in **thermal equilibrium** when they have the same temperature. **Zeroth law:** if A and B are each in thermal equilibrium with C, they are in thermal equilibrium with each other.

**Key facts**
1. The law justifies thermometers and the concept of temperature.
2. Heat flows from higher to lower temperature.

**Worked example.** A thermometer reading equal for two bodies shows they have no net heat flow between them.

**Common errors.** Believing equal heat content means equal temperature.

> **🧠 Mnemonic — zeroth law**
> **"Friend of a friend is a friend"**
> If A is in thermal equilibrium with C, and B is with C, then A and B are in thermal equilibrium
> This defines temperature
> *Why it sticks:* a thermometer (C) is the common friend.

### 8.2 Thermal expansion

#### Thermal expansion

**Definition.** Expansion on heating. Linear ΔL = αLΔT; area β = 2α; volume γ = 3α.

**Key facts**
1. α_steel ≈ 1.2×10⁻⁵ K⁻¹.
2. Water is anomalous: maximum density at 4 °C.
3. Gas: γ_real ≈ 1/273 K⁻¹.
4. Thermal stress = YαΔT.

**Worked example.** A 10 m steel rail heated by 30 °C expands 10×1.2×10⁻⁵×30 = 3.6 mm.

**Common errors.** Using α for volume expansion.

#### Anomalous expansion of water

**Definition.** **Anomalous expansion of water:** between 0 °C and 4 °C water contracts on heating instead of expanding; its density is maximum (1000 kg m⁻³) at 4 °C.

**Key facts**
1. Above 4 °C water expands normally.
2. Reason: in the 0–4 °C range the breaking of open hydrogen-bonded ice-like clusters lets molecules pack closer, outweighing normal thermal expansion.
3. Consequence: in a cold lake the 4 °C water is densest and sinks; ice forms on top while water at the bottom stays near 4 °C, so aquatic life survives.
4. The volume–temperature graph of water has a minimum at 4 °C.

**Worked example.** A lake at 10 °C cools: surface water cools and sinks until the whole lake is at 4 °C. Further cooling makes the surface water lighter, so it stays on top and freezes at 0 °C.

**Common errors.** Thinking ice is densest at 4 °C (it is water); saying water contracts on all heating.

> **🧠 Mnemonic — anomalous expansion of water**
> **"4 degrees = Fullest water"**
> Water contracts from 0 °C to 4 °C
> Maximum density at 4 °C
> Above 4 °C it expands normally
> *Why it sticks:* lakes freeze from the top because the 4 °C water sinks.

### 8.3 Specific heat capacity, calorimetry and latent heat

#### Specific heat capacity

**Definition.** Heat needed to raise 1 kg by 1 K: c = Q/(mΔT).

**Key facts**
1. Water 4186 J kg⁻¹K⁻¹ (high).
2. Heat capacity C = mc; molar heat capacity.
3. Cp − Cv = R (gases).

**Worked example.** 2 kg water heated 10 °C: Q = 2×4186×10 = 83.7 kJ.

**Common errors.** Confusing heat capacity (extensive) with specific heat (intensive).

#### Calorimetry

**Definition.** Measurement of heat using the principle: heat lost by hot bodies = heat gained by cold bodies.

**Key facts**
1. Water equivalent = mc (mass of water with the same heat capacity).
2. Assumes no loss to surroundings.
3. Final temperature T = (m₁c₁T₁ + m₂c₂T₂)/(m₁c₁ + m₂c₂).

**Worked example.** 100 g at 80 °C into 200 g at 20 °C (same liquid): T = (100×80 + 200×20)/300 = 40 °C.

**Common errors.** Mixing grams and kilograms.

#### Change of state and latent heat

**Definition.** **Latent heat** L = Q/m: heat per unit mass for change of state at constant temperature.

**Key facts**
1. Ice fusion 3.34×10⁵ J/kg (80 cal/g); steam 2.26×10⁶ J/kg (540 cal/g).
2. Temperature stays constant during phase change.
3. Sublimation, regelation.

**Worked example.** Heat to melt 0.5 kg ice at 0 °C: 0.5×3.34×10⁵ = 1.67×10⁵ J.

**Common errors.** Thinking temperature rises during melting.

> **🧠 Mnemonic — latent heats of water**
> **"Eighty to melt, Five-forty to boil"**
> Latent heat of fusion of ice ≈ 80 cal/g (3.33 × 10⁵ J/kg)
> Latent heat of vaporisation of water ≈ 540 cal/g (2.26 × 10⁶ J/kg)
> *Why it sticks:* boiling needs about seven times the heat of melting.

### 8.4 Conduction, convection and radiation

#### Heat transfer — conduction, convection and radiation

**Definition.** **Conduction:** molecule-to-molecule in solids; **convection:** bulk movement of fluid; **radiation:** electromagnetic waves, needs no medium.

**Rules.**
1. Conduction: Q/t = KA(T₁−T₂)/L; K = thermal conductivity.
2. Stefan's law: P = eσAT⁴, σ = 5.67×10⁻⁸ W m⁻² K⁻⁴.
3. Wien's law: λ_m T = 2.9×10⁻³ m K.
4. Thermal resistance R = L/KA; series add, parallel reciprocal.

**Key facts.** Good absorbers are good emitters (Kirchhoff); black body absorbs all; metals conduct best.

**Worked example.** Copper rod K = 400, A = 10⁻⁴ m², L = 1 m, ΔT = 100: Q/t = 400×10⁻⁴×100 = 4 W.

**Common errors.** Applying T in Celsius in Stefan's law.

> **🧠 Mnemonic — modes of heat transfer**
> **"C-C-R: Contact, Currents, Rays"**
> Conduction — contact of particles
> Convection — currents of fluid
> Radiation — rays (EM waves)
> *Why it sticks:* medium needed for first two; rays travel in vacuum.

#### Thermal conductivity

**Definition.** **Thermal conductivity** K is the heat flowing per second through a slab of unit area and unit thickness when the temperature difference between its faces is 1 K: Q/t = K A (T₁ − T₂)/L.

**Key facts**
1. Unit W m⁻¹ K⁻¹.
2. Metals have high K (copper about 400, silver about 430); wood, glass and air have low K (air about 0.025).
3. **Thermal resistance** R = L/(KA); in series R = R₁ + R₂, in parallel 1/R = 1/R₁ + 1/R₂.
4. Series slabs in steady state carry the same heat current.
5. Woollen clothes, double glazing and cavity walls trap still air to reduce conduction.

**Worked example.** Two slabs of equal area and thickness, K₁ = 2K₂, outer faces at 100 °C and 0 °C. Interface T = (2K₂ × 100 + K₂ × 0)/(2K₂ + K₂) = 66.7 °C.

**Common errors.** Mixing up thermal conductivity with specific heat; adding conductivities in series.

### 8.5 Stefan's law

#### Blackbody radiation

**Definition.** A **blackbody** is an ideal body that absorbs all radiation falling on it at every wavelength; when heated it emits **blackbody radiation** whose spectrum depends only on its temperature.

**Key facts**
1. A good absorber is a good emitter at the same wavelength (Kirchhoff's law).
2. A small hole in a hollow, blackened cavity (Ferry's blackbody) acts as an approximate blackbody.
3. The emitted spectrum is continuous; its peak shifts to shorter wavelength as T rises (Wien), and total power rises as T⁴ (Stefan).
4. Lampblack absorbs about 97%; the Sun and stars behave approximately as blackbodies.
5. Emissivity e (0 to 1) is the ratio of emission to that of a blackbody at the same temperature.

**Worked example.** At the same T, a matt black surface (e near 1) radiates and absorbs more than polished silver (e near 0.02), so a black kettle cools faster than a shiny one.

**Common errors.** Calling a "black body" one that looks black at room temperature; thinking a blackbody does not emit.

#### Wien's displacement law

**Definition.** **Wien's displacement law:** the wavelength λ_m at which a blackbody emits maximum energy is inversely proportional to its absolute temperature: λ_m T = b.

**Key facts**
1. Wien's constant b = 2.9 × 10⁻³ m K.
2. As T increases the peak shifts toward shorter wavelength (red, then white, then blue).
3. Used to estimate the temperature of the Sun and stars.
4. T must be in kelvin.

**Worked example.** Sun's peak wavelength about 480 nm: T = 2.9 × 10⁻³/(480 × 10⁻⁹) = 6040 K, about 6000 K.

**Common errors.** Using °C; saying the peak moves to longer wavelength when heated.

> **🧠 Mnemonic — colour sequence as a body is heated**
> **"Red Orange Yellow White Blue"**
> R — Red (about 1000 K)
> O — Orange
> Y — Yellow
> W — White (about 6000 K)
> B — Blue (hotter stars)
> *Why it sticks:* a heated iron rod glows red, then yellow, then white-hot.

#### Stefan's law

**Definition.** **Stefan's law (Stefan–Boltzmann law):** the total energy radiated per second per unit area of a blackbody is proportional to the fourth power of its absolute temperature: E = σT⁴.

**Key facts**
1. σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴.
2. For a real body: P = eσAT⁴. Net loss to surroundings at T₀: P = eσA(T⁴ − T₀⁴).
3. Doubling T raises the radiated power 16 times.
4. T must be in kelvin.

**Worked example.** A blackbody sphere of area 0.01 m² at 1000 K: P = 5.67 × 10⁻⁸ × 0.01 × 10¹² = 567 W.

**Common errors.** Using °C; forgetting the area; using T² or T³.

### 8.6 Newton's law of cooling

**Definition.** The rate of loss of heat by a body is proportional to the excess of its temperature over its surroundings (for small differences).

**Rules**
- dT/dt = −k(T − T_s); T(t) = T_s + (T0 − T_s)e^(−kt).
- Approximate: (T1 − T2)/t = K [(T1 + T2)/2 − T_s].

**Worked example.** Water cools from 80 °C to 70 °C in 5 min in a 30 °C room, with mean 75 °C: K = (10/5)/(75 − 30) = 0.0444 /min.

**Common errors.** Applying it to large temperature differences; using temperature in kelvin and Celsius inconsistently.

> **🧠 Mnemonic — rate of cooling**
> **"Bigger gap, Faster loss"**
> Rate of cooling is proportional to the excess temperature (T − T₀) over the surroundings
> *Why it sticks:* a very hot cup loses heat faster than a lukewarm one.

### 8.7 First law of thermodynamics

#### Heat, work and internal energy

**Definition.** **Internal energy** U is the sum of molecular KE and PE; a state function. Heat and work are path functions.

**Key facts**
1. Ideal gas U depends only on T: U = (f/2)nRT.
2. Work by gas W = ∫P dV = area under P–V curve.
3. Sign: W positive when gas expands.

**Worked example.** Isobaric expansion of gas at 10⁵ Pa from 2 L to 5 L: W = 10⁵×3×10⁻³ = 300 J.

**Common errors.** Treating heat as a state function.

#### First law of thermodynamics

**Definition.** Energy conservation: ΔQ = ΔU + ΔW (heat supplied = rise in internal energy + work done by the system).

**Key facts**
1. Isochoric: W = 0, Q = ΔU = nCvΔT. Isobaric: Q = nCpΔT, W = PΔV. Isothermal: ΔU = 0, Q = W. Adiabatic: Q = 0.
2. Cp − Cv = R; γ = Cp/Cv.
3. Cyclic process: ΔU = 0, Q = W (area of loop).

**Worked example.** 500 J heat given and gas does 200 J work: ΔU = 300 J.

**Common errors.** Wrong sign for work done on the gas.

> **🧠 Mnemonic — sign convention**
> **"Heat In +, Work Out +: Q = ΔU + W"**
> Q — heat given to the system (positive when absorbed)
> ΔU — change in internal energy
> W — work done by the system (positive when it expands)
> *Why it sticks:* energy supplied is split between warming up and doing work.

### 8.8 Isothermal and adiabatic processes

**Definition.** **Isothermal:** T constant, PV = const. **Adiabatic:** no heat exchange, PV^γ = const; TV^(γ−1) = const.

**Rules.**
1. Isothermal work W = nRT ln(V₂/V₁).
2. Adiabatic work W = (P₁V₁ − P₂V₂)/(γ − 1) = nR(T₁ − T₂)/(γ − 1).
3. Adiabatic curve steeper than isothermal.

**Key facts.** Sudden compression/expansion ≈ adiabatic; slow in conducting vessel ≈ isothermal. γ = 5/3 mono, 7/5 diatomic.

**Worked example.** 1 mole ideal gas isothermally doubles volume at 300 K: W = 8.31×300×ln2 = 1728 J.

**Common errors.** Using PV^γ for isothermal changes.

> **🧠 Mnemonic — named thermodynamic processes**
> **"Iso-Thermal T, Iso-Baric P, Iso-Choric V, Adiabatic Q = 0"**
> Isothermal — T constant
> Isobaric — P constant
> Isochoric — V constant
> Adiabatic — no heat exchange, Q = 0
> *Why it sticks:* thermal ~ temperature, baric ~ barometer, choric ~ volume.

### 8.9 Second law of thermodynamics

#### Second law of thermodynamics

**Definition.** **Kelvin–Planck:** no heat engine can convert heat completely to work in a cycle. **Clausius:** heat cannot spontaneously flow from a colder to a hotter body without external work.

**Key facts**
1. Implies entropy of the universe increases.
2. The two statements are equivalent.
3. No engine has 100% efficiency.

**Worked example.** A refrigerator needs a compressor (work) to move heat from inside to outside.

**Common errors.** Confusing it with the first law (energy conservation).

#### Reversible and irreversible processes

**Definition.** A **reversible** process can be retraced exactly with no change in surroundings; everything else is **irreversible**.

**Key facts**
1. Conditions: quasi-static, no friction, no dissipation.
2. All natural processes are irreversible: diffusion, free expansion, heat flow across a finite ΔT.
3. Reversible = ideal limit.

**Worked example.** Slow isothermal expansion against a frictionless piston is nearly reversible; gas bursting into a vacuum is irreversible.

**Common errors.** Calling any slow process reversible regardless of friction.

> **🧠 Mnemonic — two statements**
> **"Kelvin-Planck kills 100% engines; Clausius needs Cash"**
> Kelvin-Planck — no engine can convert all absorbed heat to work
> Clausius — heat cannot flow from cold to hot by itself; it needs work (Cash)
> *Why it sticks:* engine = Kelvin-Planck, refrigerator = Clausius.

### 8.10 Heat engines

**Definition.** A **heat engine** converts heat to work in a cycle: it takes Q1 from a hot reservoir at T1, rejects Q2 to a cold reservoir at T2, and does W = Q1 − Q2.

**Rules**
- Efficiency η = W/Q1 = 1 − Q2/Q1.
- Carnot engine: η = 1 − T2/T1 (kelvin); no engine between two reservoirs is more efficient.
- Carnot cycle: isothermal expansion, adiabatic expansion, isothermal compression, adiabatic compression.

**Worked example.** Source 500 K, sink 300 K: η = 1 − 300/500 = 0.4 (40%). For Q1 = 1000 J, W = 400 J.

**Common errors.** Using Celsius in the Carnot formula; η = 1 attainable.

> **🧠 Mnemonic — Carnot cycle steps**
> **"Iso-Adia-Iso-Adia" → "I Am In Alert"**
> I — isothermal expansion (heat in); A — adiabatic expansion; I — isothermal compression (heat out); A — adiabatic compression.
> *Why it sticks:* alternate between "iso" and "adia" four times.

### 8.11 Refrigerators

**Definition.** A **refrigerator** (heat pump) is a heat engine run backwards: it takes Q2 from a cold reservoir, takes work W, and rejects Q1 = Q2 + W to a hot reservoir.

**Rules**
- Coefficient of performance α = Q2/W = Q2/(Q1 − Q2); for an ideal one α = T2/(T1 − T2).
- Relation to efficiency: α = (1 − η)/η.

**Worked example.** Freezer at 270 K, room at 300 K: α = 270/30 = 9, so 1 J of work removes 9 J of heat.

**Common errors.** Defining COP as W/Q2; claiming α ≤ 1.

> **🧠 Mnemonic — coefficient of performance**
> **"COP: Cold over Hot-minus-Cold"**
> COP = T_cold / (T_hot − T_cold) for an ideal (Carnot) refrigerator
> Smaller temperature gap — larger COP
> *Why it sticks:* cooling a little is cheap; cooling a lot costs more work.

---

## Unit 9 — Kinetic theory of gases

### 9.1 Equation of state of a perfect gas

#### Equation of state of a perfect gas

**Definition.** An ideal gas obeys PV = nRT = Nk_BT. R = 8.314 J mol⁻¹K⁻¹; k_B = 1.38×10⁻²³ J K⁻¹.

**Key facts**
1. Boyle: PV const (T const). Charles: V/T const (P const). Gay-Lussac: P/T const (V const).
2. Avogadro: equal volumes contain equal numbers of molecules (same P, T).
3. At STP 1 mole = 22.4 L; P = ρRT/M.
4. Dalton's law: P = ΣPᵢ.

**Worked example.** 1 mol at 300 K, P = 1 atm: V = 8.314×300/1.013×10⁵ = 0.0246 m³.

**Common errors.** Using T in Celsius.

#### Work done in compressing a gas

**Definition.** W = ∫P dV; isothermal compression requires W = nRT ln(V₁/V₂) done on gas.

**Key facts**
1. Area under P–V curve.
2. For same compression, adiabatic work > isothermal (temperature rises).
3. Heat is released in isothermal compression.

**Worked example.** Compressing 1 mol at 300 K to half volume: work on gas = 8.31×300×0.693 = 1728 J.

**Common errors.** Sign: work on gas is positive in compression convention.

> **🧠 Mnemonic — ideal gas equation**
> **"PiVNeRT (Pivert)"**
> P V = n R T
> P — pressure, V — volume, n — moles, R — gas constant, T — absolute temperature
> *Why it sticks:* say 'Pi-V-N-e-R-T' like a name.

### 9.2 Kinetic theory — assumptions and pressure

#### Kinetic theory — assumptions

**Definition.** Kinetic theory models a gas as a large number of tiny molecules in random motion.

**Key facts (assumptions)**
1. Molecules are point-sized; volume negligible.
2. No intermolecular forces except during collisions.
3. Collisions perfectly elastic.
4. Random, continuous motion; molecules obey Newton's laws.
5. Gravity negligible; average KE ∝ absolute temperature.

**Worked example.** Real gas fails at high pressure/low temperature since volume and forces matter.

**Common errors.** Assuming molecules all have the same speed.

> **🧠 Mnemonic — assumptions of kinetic theory**
> **"P-F-E-R: Point, Force-free, Elastic, Random"**
> P — point particles; F — no forces; E — elastic collisions; R — random motion
> *Why it sticks:* "PFER" like "pure fair".

#### Concept of pressure

**Definition.** P = ⅓ρ⟨v²⟩ = ⅓(N/V) m v²_rms, caused by molecular impacts on walls.

**Key facts**
1. P = ⅔ (N/V)·(½mv²) = ⅔ × KE per unit volume.
2. Combined with PV = NkT ⇒ KE = (3/2)kT.

**Worked example.** Gas density 1.2 kg/m³, v_rms = 500 m/s: P = ⅓×1.2×25×10⁴ = 10⁵ Pa.

**Common errors.** Forgetting the factor ⅓ (three dimensions).

### 9.3 Kinetic interpretation of temperature

**Definition.** Average translational KE per molecule = (3/2)k_BT; temperature is a measure of this.

**Key facts**
1. Independent of gas type.
2. Total KE of n moles = (3/2)nRT.
3. At absolute zero, translational motion ceases (classically).

**Worked example.** At 300 K: ⟨KE⟩ = 1.5×1.38×10⁻²³×300 = 6.2×10⁻²¹ J.

**Common errors.** Believing heavier molecules carry more KE at same T.

> **🧠 Mnemonic — average kinetic energy**
> **"Three-halves kT"**
> Average translational KE per molecule = (3/2) k_B T
> Temperature is a measure of mean kinetic energy
> *Why it sticks:* the three halves come from three translation directions, each carrying ½ kT.

### 9.4 rms speed

**Definition.** v_rms = √(3k_BT/m) = √(3RT/M) = √(3P/ρ).

**Key facts**
1. v_rms > v_avg (√(8RT/πM)) > v_mp (√(2RT/M)); ratio 1.73 : 1.60 : 1.41.
2. v ∝ √T, ∝ 1/√M.
3. Air at 300 K: ≈ 500 m/s.

**Worked example.** O₂ (M = 0.032) at 300 K: √(3×8.31×300/0.032) = 483 m/s.

**Common errors.** Using grams instead of kg for M.

> **🧠 Mnemonic — order of molecular speeds**
> **"MAR: Most probable < Average < RMS"**
> v_mp = √(2kT/m)
> v_av = √(8kT/πm)
> v_rms = √(3kT/m)
> Ratio ≈ 1 : 1.13 : 1.22
> *Why it sticks:* 'mar' marks the order in which the three speeds rise.

### 9.5 Degrees of freedom

**Definition.** Independent ways a molecule can store energy (independent coordinates).

**Key facts**
1. Monatomic f = 3; diatomic (rigid) f = 5 (3 trans + 2 rot); nonlinear polyatomic f = 6; extra vibrational modes at high T (each counts 2 in energy).
2. Cv = (f/2)R, Cp = (f/2 + 1)R, γ = 1 + 2/f.
3. Monatomic γ = 1.67; diatomic 1.40.

**Worked example.** Diatomic Cv = 5R/2, Cp = 7R/2.

**Common errors.** Counting vibration at room temperature for diatomics.

> **🧠 Mnemonic — degrees of freedom by molecule type**
> **"Three, Five, Six (T-F-S)"**
> Monatomic — 3 (translation)
> Diatomic — 5 (3 translation + 2 rotation at ordinary temperature)
> Non-linear polyatomic — 6 (3 + 3)
> *Why it sticks:* mono-di-poly climbs 3, 5, 6.

### 9.6 Law of equipartition of energy

**Definition.** For a system in thermal equilibrium at temperature T, each quadratic degree of freedom contributes ½k_BT of energy per molecule (½RT per mole).

**Key facts**
1. Energy per molecule = (f/2)k_BT.
2. A vibrational mode contributes kT (KE + PE).
3. Fails at low temperature (quantum effects).

**Worked example.** One mole of diatomic gas at 300 K: U = (5/2)RT = 6.2 kJ.

**Common errors.** Using 3/2 for all gases.

> **🧠 Mnemonic — equipartition**
> **"Half kT per mode — the Fair Share Rule"**
> Each quadratic degree of freedom has average energy ½ k_B T per molecule (½ R T per mole)
> *Why it sticks:* the energy is shared equally in every available mode.

### 9.7 Specific heats of gases

**Definition.** The **molar specific heat at constant volume** C_v is the heat needed to raise the temperature of one mole of gas by 1 K at constant volume; **C_p** is the same at constant pressure. The ratio γ = C_p / C_v.

**Key facts**
1. At constant volume no work is done, so Q = ΔU and C_v = (dU/dT) per mole.
2. By the law of equipartition each degree of freedom contributes ½ R to C_v, so C_v = (f/2) R and C_p = (f/2 + 1) R.
3. Mayer's relation: C_p − C_v = R for an ideal gas, so C_p > C_v because at constant pressure the gas also does expansion work.
4. Monatomic gas (f = 3): C_v = 3R/2, C_p = 5R/2, γ = 5/3 ≈ 1.67.
5. Diatomic gas, rigid rotor (f = 5): C_v = 5R/2, C_p = 7R/2, γ = 7/5 = 1.40.
6. Non-linear polyatomic gas (f = 6): C_v = 3R, C_p = 4R, γ = 4/3. In general γ = 1 + 2/f.
7. Diatomic gases at high temperature also show vibrational modes, adding more to C_v.

**Rules / formulas.** Q = n C_v ΔT (constant V); Q = n C_p ΔT (constant P); γ = 1 + 2/f; R = 8.314 J/(mol K).

**Worked example.** Heat needed to raise 2 mol of a monatomic ideal gas by 10 K. At constant volume: Q = 2 × (3/2)(8.314) × 10 = 249.4 J. At constant pressure: Q = 2 × (5/2)(8.314) × 10 = 415.7 J. The extra 166.3 J (= nRΔT) goes into expansion work.

**Common errors.** Using C_p for a constant-volume process, or taking γ = 1.4 for every gas (it holds only for rigid diatomic gases).

> **🧠 Mnemonic — γ for gas types**
> **"Mono 5/3, Di 7/5, Poly 4/3"**
> Mono — f = 3, γ = 5/3
> Di — f = 5, γ = 7/5
> Poly — f = 6, γ = 4/3
> *Why it sticks:* numerators run 5-7-4, denominators 3-5-3; γ falls as the molecule gets more complicated.

### 9.8 Mean free path

**Definition.** Average distance travelled by a molecule between successive collisions: λ = 1/(√2 π n d²) = k_BT/(√2 π d² P).

**Key facts**
1. n = number density, d = molecular diameter.
2. λ ∝ T/P; decreases with pressure.
3. Air at STP ≈ 10⁻⁷ m.

**Worked example.** Doubling the pressure halves the mean free path (T fixed).

**Common errors.** Believing λ depends on speed alone.

> **🧠 Mnemonic — what changes the mean free path**
> **"Crowd and Size shrink the path"**
> λ = 1 / (√2 π d² n)
> Larger molecular diameter d — shorter λ
> Higher number density n — shorter λ
> *Why it sticks:* in a bigger, denser crowd a walker bumps into someone sooner.

### 9.9 Avogadro's number

**Definition.** **Avogadro's number** N_A is the number of elementary entities (atoms or molecules) in one mole of a substance: N_A = 6.022 × 10²³ mol⁻¹.

**Key facts**
1. **Avogadro's law**: equal volumes of all (ideal) gases at the same temperature and pressure contain the same number of molecules.
2. One mole of any ideal gas at STP (273 K, 1 atm) occupies about 22.4 litres.
3. Number of molecules in n moles: N = n N_A; mass of one molecule = M/N_A.
4. Boltzmann constant k_B = R/N_A = 1.38 × 10⁻²³ J/K, linking the macroscopic gas equation PV = nRT to the molecular form PV = N k_B T.

**Worked example.** *Q: How many molecules are there in 1 litre of an ideal gas at STP?* *Model answer:* 22.4 L contain 6.022 × 10²³ molecules, so 1 L contains 6.022 × 10²³ / 22.4 ≈ 2.69 × 10²² molecules.

**Common errors.** Using 22.4 L/mol at room temperature (it is for STP); confusing N_A with k_B; writing the unit of N_A as plain "per gram".

> **🧠 Mnemonic — what N_A connects**
> **"R = N_A × k"**
> R — gas constant (per mole)
> N_A — Avogadro's number (molecules per mole)
> k — Boltzmann constant (per molecule)
> *Why it sticks:* gas constant per mole = molecules per mole times constant per molecule.

---

## Unit 10 — Oscillations and waves

### 10.1 Simple harmonic motion — displacement equation

#### Periodic motion

**Definition.** Motion that repeats itself at regular intervals. **Period** T, **frequency** f = 1/T (Hz), angular frequency ω = 2πf.

**Key facts**
1. All oscillatory motions are periodic; not all periodic motions are oscillatory (uniform circular).
2. Displacement vs time can be sine or cosine curves.

**Worked example.** f = 50 Hz: T = 0.02 s, ω = 314 rad/s.

**Common errors.** Mixing ω with f.

#### Simple harmonic motion and its equation

**Definition.** SHM: acceleration proportional to displacement and directed toward the mean position: a = −ω²x.

**Rules.** x = A sin(ωt + φ); v = ω√(A² − x²); a = −ω²x; v_max = Aω; a_max = Aω²; T = 2π/ω.

**Key facts**
1. Projection of uniform circular motion on a diameter is SHM.
2. v is max at mean position, a is max at extreme.
3. v and x are 90° out of phase.

**Worked example.** A = 0.1 m, T = 2 s: ω = π; v_max = 0.314 m/s; a_max = 0.99 m/s².

**Common errors.** Using SHM equations for large-angle pendulum swings.

> **🧠 Mnemonic — speed and acceleration in SHM**
> **"Mean: max speed, zero acceleration; Edge: zero speed, max acceleration"**
> At the mean position — v maximum, a = 0
> At the extreme position — v = 0, a maximum
> *Why it sticks:* a swing is fastest at the bottom and turns around at the top.

### 10.2 Phase

**Definition.** The argument (ωt + φ) is the **phase**; φ is the initial phase (epoch).

**Key facts**
1. Phase difference of 0 = in phase; π = opposite.
2. Velocity leads displacement by π/2; acceleration leads by π.
3. Phase difference for path difference Δx: Δφ = 2πΔx/λ.

**Worked example.** Δx = λ/4: Δφ = π/2.

**Common errors.** Reporting phase in degrees in formulas that need radians.

> **🧠 Mnemonic — phase relation**
> **"In-phase 0 or 2π; Anti-phase π"**
> x = A sin(ωt + φ); φ is the initial phase
> Phase difference 0 or 2π — in phase
> Phase difference π — in opposite phase
> *Why it sticks:* φ tells where the oscillator is at time zero.

### 10.3 Energy in simple harmonic motion

**Definition.** Total E = ½kA² = ½mω²A² remains constant.

**Key facts**
1. K = ½k(A² − x²); U = ½kx².
2. Average KE = average PE = E/2.
3. K and U oscillate at frequency 2f; K = U at x = ±A/√2.

**Worked example.** m = 0.2 kg, ω = 10, A = 0.05: E = ½×0.2×100×0.0025 = 0.025 J.

**Common errors.** Saying total energy varies with time.

> **🧠 Mnemonic — energy exchange**
> **"Mean = all Moving; Ends = all Stored"**
> Total energy E = ½ k A², constant
> At the mean position all energy is kinetic
> At the extremes all energy is potential
> *Why it sticks:* kinetic and potential energy swap like a see-saw while the total is fixed.

### 10.4 Spring oscillations and force constant

#### Oscillations of a spring

**Definition.** Mass m attached to a spring of constant k oscillates with T = 2π√(m/k).

**Key facts**
1. Series: k_eff = k₁k₂/(k₁+k₂); parallel: k₁ + k₂.
2. Independent of g; same period on Moon, vertical or horizontal.
3. A spring cut in half doubles k.

**Worked example.** m = 0.5 kg, k = 200 N/m: T = 2π√(0.0025) = 0.314 s.

**Common errors.** Including g in the time period.

#### Restoring force and force constant

**Definition.** F = −kx; k is the **force constant**, the force per unit displacement (N m⁻¹).

**Key facts**
1. k = mω².
2. Linear restoring force defines SHM.
3. Stiffer spring gives larger k and shorter T.

**Worked example.** 5 N stretches the spring 2 cm: k = 250 N/m.

**Common errors.** Missing the negative sign meaning restoring.

> **🧠 Mnemonic — time period of a spring**
> **"Mass over K"**
> T = 2π √(m/k)
> Heavier mass — slower
> Stiffer spring (larger k) — faster
> *Why it sticks:* stiffer springs snap back quicker.

### 10.5 Simple pendulum

**Definition.** A point mass on an inextensible string. For small angle θ: restoring torque −mgl sinθ ≈ −mglθ.

**Derivation.** ma = −mg sinθ ≈ −mgθ = −mg x/l ⇒ a = −(g/l)x ⇒ ω² = g/l ⇒ **T = 2π√(l/g)**.

**Key facts**
1. Independent of mass and amplitude (small).
2. Seconds pendulum: T = 2 s, l ≈ 0.994 m.
3. T ∝ √l, ∝ 1/√g; in a lift accelerating up g_eff = g + a.
4. Length is measured to centre of bob.

**Worked example.** l = 1 m, g = 9.8: T = 2π√(1/9.8) = 2.007 s. Length increased 4x ⇒ T doubles.

**Common errors.** Claiming T depends on mass.

> **🧠 Mnemonic — time period of a pendulum**
> **"Length over g"**
> T = 2π √(l/g)
> Independent of the mass of the bob
> A seconds pendulum has T = 2 s and l ≈ 1 m
> *Why it sticks:* longer string, longer swing; stronger gravity, quicker swing.

### 10.6 Wave motion — longitudinal and transverse waves

#### Wave motion

**Definition.** A **wave** is a disturbance that transports energy and momentum without transport of matter.

**Key facts**
1. Mechanical waves need a medium; EM waves do not.
2. v = fλ.
3. Speed depends on the medium; frequency on the source.

**Worked example.** f = 500 Hz, λ = 0.68 m: v = 340 m/s.

**Common errors.** Thinking the medium travels with the wave.

#### Transverse and longitudinal waves

**Definition.** **Transverse:** particle motion ⟂ wave direction (crests/troughs); **longitudinal:** particle motion ∥ wave direction (compressions/rarefactions).

**Key facts**
1. Transverse need rigidity (solids; strings); longitudinal travel in solids, liquids, gases.
2. Sound in air is longitudinal.
3. Polarisation shown only by transverse waves.
4. Speeds: transverse in string v = √(T/μ); solids longitudinal v = √(Y/ρ); fluids √(B/ρ); gas (Laplace) √(γP/ρ).

**Worked example.** String T = 100 N, μ = 0.01 kg/m: v = √10⁴ = 100 m/s.

**Common errors.** Newton's isothermal formula for sound; Laplace used adiabatic γP/ρ.

#### Speed of a travelling wave

**Rules.** v = fλ = ω/k; v_sound in air ≈ 331 + 0.6t m/s (t in °C); v ∝ √T (kelvin).

**Key facts**
1. Sound speed increases with temperature and humidity; independent of pressure for an ideal gas.
2. Order: solids > liquids > gases.
3. Light 3×10⁸ m/s (EM).

**Worked example.** At 27 °C: v = 331 + 16.2 = 347 m/s.

**Common errors.** Believing denser always implies slower sound.

#### Displacement relation for a progressive wave

**Definition.** y = A sin(kx − ωt + φ) (wave in +x); y = A sin(kx + ωt + φ) in −x. Wave number k = 2π/λ.

**Key facts**
1. ω = 2πf, v = ω/k.
2. Particle velocity ∂y/∂t = −Aω cos(kx − ωt).
3. Phase difference between two points Δφ = kΔx.
4. Intensity ∝ A²f²; I ∝ 1/r² from a point source.

**Worked example.** y = 0.02 sin(2x − 40t): k = 2 ⇒ λ = π m; ω = 40 ⇒ v = 20 m/s.

**Common errors.** Mixing signs for direction of travel.

> **🧠 Mnemonic — types of waves**
> **"Transverse Tilts, Longitudinal Lines up"**
> Transverse — particles vibrate perpendicular to the wave (crests and troughs)
> Longitudinal — particles vibrate along the wave (compressions and rarefactions)
> Speed v = f λ for both
> *Why it sticks:* transverse shakes sideways like a rope; longitudinal pushes along like a slinky.

### 10.7 Superposition of waves

**Definition.** The resultant displacement is the algebraic sum of the displacements due to individual waves: y = y₁ + y₂.

**Key facts**
1. Constructive: Δx = nλ; destructive: Δx = (n + ½)λ.
2. Amplitude resultant A = √(A₁² + A₂² + 2A₁A₂cosφ).
3. Basis for beats, interference and standing waves.

**Worked example.** Two equal waves in phase give A_res = 2A, intensity 4I.

**Common errors.** Adding intensities directly rather than amplitudes.

> **🧠 Mnemonic — constructive and destructive interference**
> **"Crest-Crest Constructs, Crest-Trough Destroys"**
> Same phase — amplitudes add (A₁ + A₂)
> Opposite phase — amplitudes subtract (|A₁ − A₂|)
> *Why it sticks:* matching peaks build, opposite peaks cancel.

### 10.8 Reflection of waves

**Definition.** Waves turn back at a boundary. At a **rigid (denser)** boundary the reflected wave has phase change π (a node is formed); at a **free (rarer)** boundary there is no phase change (an antinode forms).

**Key facts**
1. Angle of incidence = angle of reflection.
2. Echo requires a minimum distance of 17 m (sound).
3. Frequency and speed in the same medium do not change.

**Worked example.** An echo is heard after 2 s; v = 340 m/s: distance = 340 m.

**Common errors.** Assuming all reflections invert the wave.

> **🧠 Mnemonic — reflection at a boundary**
> **"Fixed = Flip, Free = Follow"**
> Rigid or fixed end — reflected wave inverted (phase change π), node forms
> Free or open end — no phase change, antinode forms
> *Why it sticks:* a fixed end pushes back, so the pulse flips.

### 10.9 Standing waves in strings and organ pipes

**Definition.** Stationary pattern from the superposition of two identical waves travelling in opposite directions: y = 2A sin kx cos ωt.

**Key facts**
1. Nodes separated by λ/2; node-to-antinode λ/4.
2. String fixed at both ends: f_n = nv/2L (n = 1, 2, 3…).
3. Closed pipe (one end closed): f = (2n−1)v/4L — odd harmonics only.
4. Open pipe: f = nv/2L — all harmonics.
5. End correction e = 0.6r.

**Worked example.** String 1 m, v = 200 m/s: f₁ = 100 Hz. Closed pipe L = 0.25 m, v = 340: f₁ = 340 Hz.

**Common errors.** Saying a closed pipe has even harmonics.

> **🧠 Mnemonic — nodes and antinodes**
> **"Node = No motion; Antinode = Always moving most"**
> Node — zero amplitude, successive nodes λ/2 apart
> Antinode — maximum amplitude
> Node to adjacent antinode is λ/4
> *Why it sticks:* 'N' for node and 'no', 'A' for antinode and 'always'.

### 10.10 Harmonics

**Definition.** The lowest frequency is the **fundamental** (first harmonic); integral multiples are **harmonics**; for a closed pipe the overtones are the 3rd, 5th, ... harmonics.

**Key facts**
1. String/open pipe: f₁ : f₂ : f₃ = 1 : 2 : 3.
2. Closed pipe: 1 : 3 : 5.
3. Closed pipe fundamental is half that of an open pipe of equal length.

**Worked example.** Fundamental 100 Hz open pipe: harmonics 100, 200, 300; closed pipe of same length: 50, 150, 250.

**Common errors.** Calling the first overtone of a closed pipe the second harmonic.

> **🧠 Mnemonic — organ pipe harmonics**
> **"Open = Obviously all; Closed = Curious odds only"**
> Open pipe — all harmonics (1,2,3…)
> Closed pipe — only odd (1,3,5…)
> *Why it sticks:* O for open/all, C for closed/Curious-odd.

### 10.11 Beats

**Definition.** Periodic waxing and waning of loudness when two waves of slightly different frequencies f₁ and f₂ superpose. Beat frequency = |f₁ − f₂|.

**Key facts**
1. Resultant amplitude varies at |f₁−f₂|; loudness maxima separated by 1/|f₁−f₂| s.
2. Audible if the beat frequency < ~10 Hz.
3. Used to tune musical instruments; loading a fork with wax lowers its frequency.

**Worked example.** 256 Hz and 260 Hz: 4 beats per second.

**Common errors.** Adding frequencies instead of subtracting.

> **🧠 Mnemonic — beat frequency**
> **"Beats subtract"**
> Beat frequency = |f₁ − f₂|
> Beats occur for two nearby frequencies
> *Why it sticks:* the throbbing you hear is the difference of the two notes.

### 10.12 Free, forced and damped oscillations; resonance (qualitative)

**Definition.** A **free oscillation** occurs at the system's natural frequency with no external agency after the start; a **damped oscillation** loses amplitude because a dissipative force acts; a **forced oscillation** is driven by an external periodic force; **resonance** is the large-amplitude response when the driving frequency equals the natural frequency.

**Key facts**
1. Free, undamped SHM of a spring: ω = √(k/m); the amplitude stays constant.
2. Damping force (small speeds) F_d = −bv, where b is the damping constant. The amplitude decays roughly as x = A e^(−bt/2m) cos(ω′t + φ), with ω′ = √(k/m − b²/4m²), slightly below ω.
3. In a forced oscillation the system eventually vibrates at the **driving** frequency ω_d, not its natural frequency.
4. Steady-state amplitude A = F₀ / √[m²(ω² − ω_d²)² + ω_d² b²]; it is maximum when ω_d ≈ ω (resonance), and the peak is taller and sharper when damping b is smaller.
5. Examples of resonance: pushing a swing in step with its swing, a tuned radio circuit, breaking step while marching across a bridge, sympathetic vibrations of tuning forks.

**Worked example.** *Q: A 1 kg mass on a spring of k = 100 N/m is driven by a periodic force. At what driving frequency is the response greatest?* *Model answer:* ω = √(k/m) = √100 = 10 rad/s, so f = ω/2π = 10/(2π) ≈ 1.6 Hz.

**Common errors.** Saying a damped oscillator stays at constant frequency forever with constant amplitude; claiming a forced oscillator vibrates at its natural frequency; forgetting that resonance is sharper with *less* damping.

> **🧠 Mnemonic — three kinds of oscillation**
> **"Free = Fine, Damped = Dying, Forced = Fed"**
> Free — oscillates at its natural frequency, amplitude steady (ideal)
> Damped — amplitude Dying away because of friction or drag
> Forced — Fed energy by an external periodic force; resonance when frequencies match
> *Why it sticks:* a swing left alone (free), friction slowing it (damped), a child pushing it (forced).

---

## Practical work

The Karnataka syllabus lists these laboratory items: vernier callipers and screw gauge; simple pendulum; Young's modulus (Searle's apparatus); surface tension; coefficient of viscosity; speed of sound by resonance column; specific heat capacity; sonometer; activities, project, record and viva. They are experiments of the NCERT Class XI laboratory manual.

1. **Vernier callipers** — least count = 1 MSD − 1 VSD (usually 0.1 mm = 0.01 cm). Reading = MSR + (VSR × LC) ± zero correction.
2. **Screw gauge** — least count = pitch / number of circular-scale divisions (commonly 0.01 mm). Check for zero error before use.
3. **Spherometer** — radius of curvature R = l²/(6h) + h/2, where l is the mean distance between legs and h the measured height.
4. **Simple pendulum** — plot T² against l; the slope is 4π²/g.
5. **Young's modulus** — stretching of a wire: Y = (F/A)/(ΔL/L) = F L / (π r² ΔL).
6. **Viscosity** — Stokes' method: η = 2 r² (ρ − σ) g / (9 v_t).
7. **Surface tension** — capillary rise: S = r h ρ g / (2 cos θ).
8. **Calorimetry** — method of mixtures: m₁c₁(T₁ − T) = m₂c₂(T − T₂) + water-equivalent terms.
9. **Resonance tube** — speed of sound v = 2 f (L₂ − L₁), which eliminates the end correction.
10. **Sonometer** — for a stretched wire the fundamental frequency is f = (1/2l)√(T/μ), where l is the vibrating length, T the tension and μ the mass per unit length. With a tuning fork of known f, adjust l until the wire resonates (paper rider falls off); l ∝ 1/f at constant T and l ∝ √T at constant f.
11. **Specific heat capacity** — by the method of mixtures (item 8 above) using a calorimeter, stirrer and thermometer; allow for the calorimeter's water equivalent.
12. **Practical record, project work and viva voce.**

> ⚠️ Unverified — the DPUE-prescribed experiment list and mark split within the 30 practical marks were not retrieved; none is asserted here. The list above follows the Karnataka syllabus text and the NCERT manual. Young's modulus (item 5) is done on a wire by Searle's method in the lab.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | four fundamental forces, strongest to weakest | "Strong Electric Weak Gravity" → "SEWG" | S — Strong nuclear; E — Electromagnetic; W — Weak nuclear; G — Gravitational |
| 2 | seven SI base quantities | "Let My Teacher Care; Keep My Candle" | L — Length (metre); M — Mass (kilogram); T — Time (second); C — Current (ampere); K — Kelvin (temperature); M — Mole (amount of substance); C — Candela (luminous intensity) |
| 3 | least count of common instruments | "Metre 1, Vernier tenth, Screw hundredth" | Metre scale — 1 mm; Vernier callipers — 0.1 mm; Screw gauge — 0.01 mm |
| 4 | dimensions of key quantities | "F-E-P: Force MLT⁻², Energy ML²T⁻², Pressure ML⁻¹T⁻²" | Pressure = Force/Area → drop one L from force, giving ML⁻¹T⁻². |
| 5 | zero rules | "Leading lose, Captive keep, Trailing-with-point keep" | Leading zeros — not significant; Captive (between digits) — significant; Trailing after a decimal point — significant |
| 6 | accuracy versus precision | "Accuracy = Aim at truth; Precision = Pack together" | A — Accuracy: the Aim hits the true value; P — Precision: the readings Pack close to each other |
| 7 | error propagation | "Add for plus-minus, Add the relatives for times-divide" | A ± B — add absolute errors; A × B or A/B — add relative errors; Aⁿ — multiply relative error by n |
| 8 | inertial versus non-inertial frames | "NF: Newton Works, Fictitious Absent" | N — Newton's laws hold as stated (inertial frame: at rest or moving with constant velocity); F — Fictitious (pseudo) forces are needed only in an accelerating (non-inertial) frame |
| 9 | what slopes and areas of motion graphs give | "Slope-Slope-Area (SSA)" | Slope of the x–t graph = velocity; Slope of the v–t graph = acceleration; Area under the v–t graph = displacement |
| 10 | three equations of motion | "V-U-A-T, S-U-T-A, V-U-A-S" | v = u + at (no s); s = ut + ½at² (no v); v² = u² + 2as (no t) |
| 11 | triangle and parallelogram laws | "Head-to-Tail makes a Triangle; Tail-to-Tail makes a Parallelogram" | Triangle law — place the tail of B at the head of A; the resultant joins the free ends; Parallelogram law — draw both vectors from the same point; the diagonal from that point is the resultant |
| 12 | components of a vector | "SOH-CAH-TOA" (standard) | A_x = A cos θ (Adjacent side, CAH); A_y = A sin θ (Opposite side, SOH); tan θ = A_y / A_x (TOA) |
| 13 | unit vectors and their axes | "i, j, k = x, y, z" | î — along the x-axis; ĵ — along the y-axis; k̂ — along the z-axis |
| 14 | cyclic order of cross products | "i-j-k cycle: î×ĵ=k̂, ĵ×k̂=î, k̂×î=ĵ" | Going round the cycle is +; going against it is −. |
| 15 | relative velocity formula | "Observer is Subtracted" | v of A relative to B = v_A − v_B; The velocity of the observer (B) is the one subtracted |
| 16 | projectile formulas | "T-H-R: Two-sine over g, Half-square-sine-squared, Range sin-two-theta" | T = 2u sinθ/g; H = u² sin²θ/2g; R = u² sin2θ/g |
| 17 | what stays constant and what changes | "Speed Stays, Velocity Varies, Acceleration to the centre" | Speed — constant; Velocity — direction keeps changing; Acceleration a_c = v²/r = ω²r — directed to the centre |
| 18 | Newton's three laws | "I-F-R: Inertia, F = ma, Reaction" | I — First: inertia; F — Second: F = ma; R — Third: equal and opposite Reaction |
| 19 | impulse–momentum theorem | "Cricketer's catch: lengthen t, shrink F" | Impulse J = F Δt = Δp; For a fixed Δp, a longer contact time t gives a smaller average force F |
| 20 | conservation of momentum | "Gun and bullet: sum stays zero" | Before firing total p = 0; Bullet moves forward with +p; Gun recoils backward with −p so the total remains 0 |
| 21 | Lami's theorem for three forces | "Each Force over Sine of the Opposite angle" | F₁ / sin α = F₂ / sin β = F₃ / sin γ; α, β, γ are the angles opposite to F₁, F₂, F₃ respectively |
| 22 | order of friction types | "Sleepy Kids Rest: S > K > R" | S — Static (limiting) friction, the largest; K — Kinetic (sliding) friction, smaller; R — Rolling friction, the smallest |
| 23 | order of friction | "Sticky Static, Kinetic Slides, Rolling Rests-least" | Static (largest) > Sliding/kinetic > Rolling (smallest) |
| 24 | ways to reduce friction | "BLAS" | B — Ball bearings (rolling instead of sliding); L — Lubricants (oil, grease, graphite); A — Air cushion (air track, hovercraft); S — Streamlining (reduces fluid drag) |
| 25 | centripetal versus centrifugal | "Centri-PETAL seeks, Centri-FUGAL flees" | Centripetal — 'centre-seeking' real force, F = mv²/r = mω²r; Centrifugal — 'centre-fleeing' pseudo force seen only from the rotating frame |
| 26 | angle of banking for no friction | "Tan θ = V² over R G" | tan θ = v² / (r g); v — safe speed, r — radius of the curve, g — acceleration due to gravity |
| 27 | sign of work by angle | "0° Full, 90° None, 180° Negative" | W = F d cos θ; θ = 0° — maximum positive work; θ = 90° — zero work (e.g. centripetal force); θ = 180° — negative work (e.g. friction) |
| 28 | how K depends on speed | "Double v, Four K" | K = ½ m v²; Speed doubled gives K × 4; speed tripled gives K × 9 |
| 29 | statement of the theorem | "Net Work = Change in K" | W_net — total work by all forces; ΔK = K_final − K_initial |
| 30 | power and the horsepower | "Power = Fv; Horse = 746 W" | P = W/t = F·v (average or instantaneous); 1 horse-power (hp) = 746 W |
| 31 | gravitational PE near the Earth | "m g h: My Great Height" | m — mass; g — acceleration due to gravity; h — height above the chosen reference level |
| 32 | spring energy and force | "Half K X Squared; F = −kx" | U = ½ k x²; k — spring constant (N/m); x — extension or compression; F = −k x — restoring force opposes displacement |
| 33 | which forces are conservative | "G-S-E conserve; F-A do not" | G — Gravitational; S — Spring (elastic); E — Electrostatic; F — Friction (non-conservative); A — Air resistance / drag (non-conservative) |
| 34 | critical speeds in a vertical circle | "Top root-g-r, Bottom root-five-g-r" | Top (string just taut) — v = √(gr); Bottom (to complete the loop) — v = √(5gr); Tension difference bottom − top — 6 mg |
| 35 | collision types | "E-I-P: Elastic keeps both, Inelastic keeps Momentum, Perfectly sticks" | E — Elastic: p and KE conserved; I — Inelastic: p only; P — Perfectly inelastic: bodies stick, max KE loss |
| 36 | position of the centre of mass | "Mass-Weighted Average (MWA)" | x_cm = (m₁x₁ + m₂x₂ + …) / (m₁ + m₂ + …); The heavier particle drags the centre of mass towards itself |
| 37 | torque as a twist | "Far from the hinge, Perpendicular push" | τ = r F sin θ; r — distance from the axis, F — force, θ — angle between r and F; Maximum when F is perpendicular to r |
| 38 | skater effect | "Skater: I down, ω up" | L = I ω is constant when net torque is zero; Arms pulled in — I decreases; So ω must increase |
| 39 | conditions for equilibrium | "F-T Zero: Force and Torque both Zero" | F — net external force Σ F = 0 (no translation); T — net external torque Σ τ = 0 (no rotation) |
| 40 | moments of inertia | "Ring Rules (1), Disc Decides half, Solid-sphere Two-fifths, Hollow Two-thirds" | Ring MR²; Disc ½MR²; Solid sphere 2/5 MR²; Hollow sphere 2/3 MR² |
| 41 | two axes theorems | "Parallel = Plus Md²; Perpendicular = Plane (z = x + y)" | Parallel axes: I = I_cm + M d²; Perpendicular axes (plane laminae only): I_z = I_x + I_y |
| 42 | rotational analogue of kinetic energy | "Half-I-Omega-Squared" | ½ — the same half as in ½mv²; I — replaces mass m; ω² — replaces v² |
| 43 | race down an incline (fastest to slowest) | "Sphere Dashes, Disc Drifts, Hollow Hurries-less, Ring Rests" | Solid sphere (2/5) > disc or solid cylinder (1/2) > hollow sphere (2/3) > ring (1) |
| 44 | Kepler's laws | "O-A-P: Orbits, Areas, Periods" | 1 — Ellipse orbit; 2 — equal Areas; 3 — T² ∝ a³ Period |
| 45 | Newton's law of gravitation | "Masses on top, Distance squared below" | F = G m₁ m₂ / r²; G = 6.67 × 10⁻¹¹ N m² kg⁻² |
| 46 | how g changes | "Up: Square drop; Down: Linear drop; Poles: Peak" | Height h — g falls roughly as 1/(R+h)²; Depth d — g′ = g (1 − d/R), a linear decrease; zero at the centre; Poles — g is maximum; equator — minimum |
| 47 | sign of gravitational PE | "Bound means Below zero" | U = −G M m / r; V = −G M / r; Zero at infinity; negative at any finite distance because the system is bound |
| 48 | two key speeds of the Earth | "11.2 and 7.9: ratio root-two" | Escape speed v_e = 11.2 km/s; Orbital speed near surface v_o = 7.9 km/s; v_e = √2 × v_o |
| 49 | orbit height, speed and period | "FSL: Farther, Slower, Longer" | Farther — larger orbit radius; Slower — smaller orbital speed v = √(GM/r); Longer — longer period (T² ∝ r³) |
| 50 | geostationary conditions | "E-W-24: Equator, West-to-East, 24 hours" | E — equatorial plane; W — rotation west→east, same as Earth; 24 — period 24 h |
| 51 | stress and strain | "Stress has units, Strain is shy" | Stress = F/A, unit Pa (N/m²); Strain = change / original, dimensionless |
| 52 | stress–strain curve stages | "Pretty Elephants Yawn Under Fences" | P — Proportional limit (Hooke's law holds); E — Elastic limit (body regains shape); Y — Yield point (permanent deformation starts); U — Ultimate tensile strength; F — Fracture point |
| 53 | definition of Y | "Stress over Strain, lengthwise" | Y = (F/A) / (ΔL/L) = F L / (A ΔL); Longitudinal stress with change in length |
| 54 | compressibility | "Compressibility = 1/B" | B = − V Δp / ΔV; Compressibility k = 1/B; Solids have large B; gases very small B |
| 55 | three moduli | "YBR: Young–Bulk–Rigidity ≈ Length, Volume, Shape" | Y — change of length; B — change of volume; R — change of shape |
| 56 | pressure at depth | "D-D-G: Depth, Density, g — not shape" | P = P₀ + ρ g h; Depends on depth h, density ρ and g only; Independent of the shape or width of the vessel |
| 57 | hydraulic machines | "F₁/A₁ = F₂/A₂: small push, big lift" | Pressure applied to an enclosed fluid is transmitted undiminished; Small piston area A₁ with small force F₁ balances a large area A₂ with large force F₂ |
| 58 | effect of temperature on viscosity | "Liquid Loosens, Gas Gets sticky" | Liquids — viscosity decreases with rising temperature; Gases — viscosity increases with rising temperature |
| 59 | Stokes' drag formula | "Six Pies Eat Rice Very much: 6 π η r v" | 6 — the number six; π — pi; η — coefficient of viscosity; r — radius of the sphere; v — velocity; F = 6 π η r v |
| 60 | three terms of Bernoulli's equation | "Pressure + Pace + Place" | P — pressure; ½ρv² — 'pace' (kinetic energy per unit volume); ρgh — 'place' (potential energy per unit volume); P + ½ρv² + ρgh = constant |
| 61 | excess pressure | "Bubble Four, Drop Two" | Liquid drop: ΔP = 2S/r (one surface); Soap bubble: ΔP = 4S/r (two surfaces) |
| 62 | wetting and non-wetting | "Acute Attracts, Obtuse Opposes" | θ < 90° — liquid wets the surface (water on glass), concave meniscus; θ > 90° — liquid does not wet (mercury on glass), convex meniscus |
| 63 | capillary-rise formula | "2 S Cos, over R Rho G" | h = 2 S cos θ / (r ρ g); Narrower tube — greater rise; Mercury (θ > 90°) shows a fall |
| 64 | zeroth law | "Friend of a friend is a friend" | If A is in thermal equilibrium with C, and B is with C, then A and B are in thermal equilibrium; This defines temperature |
| 65 | anomalous expansion of water | "4 degrees = Fullest water" | Water contracts from 0 °C to 4 °C; Maximum density at 4 °C; Above 4 °C it expands normally |
| 66 | latent heats of water | "Eighty to melt, Five-forty to boil" | Latent heat of fusion of ice ≈ 80 cal/g (3.33 × 10⁵ J/kg); Latent heat of vaporisation of water ≈ 540 cal/g (2.26 × 10⁶ J/kg) |
| 67 | modes of heat transfer | "C-C-R: Contact, Currents, Rays" | Conduction — contact of particles; Convection — currents of fluid; Radiation — rays (EM waves) |
| 68 | colour sequence as a body is heated | "Red Orange Yellow White Blue" | R — Red (about 1000 K); O — Orange; Y — Yellow; W — White (about 6000 K); B — Blue (hotter stars) |
| 69 | rate of cooling | "Bigger gap, Faster loss" | Rate of cooling is proportional to the excess temperature (T − T₀) over the surroundings |
| 70 | sign convention | "Heat In +, Work Out +: Q = ΔU + W" | Q — heat given to the system (positive when absorbed); ΔU — change in internal energy; W — work done by the system (positive when it expands) |
| 71 | named thermodynamic processes | "Iso-Thermal T, Iso-Baric P, Iso-Choric V, Adiabatic Q = 0" | Isothermal — T constant; Isobaric — P constant; Isochoric — V constant; Adiabatic — no heat exchange, Q = 0 |
| 72 | two statements | "Kelvin-Planck kills 100% engines; Clausius needs Cash" | Kelvin-Planck — no engine can convert all absorbed heat to work; Clausius — heat cannot flow from cold to hot by itself; it needs work (Cash) |
| 73 | Carnot cycle steps | "Iso-Adia-Iso-Adia" → "I Am In Alert" | I — isothermal expansion (heat in); A — adiabatic expansion; I — isothermal compression (heat out); A — adiabatic compression. |
| 74 | coefficient of performance | "COP: Cold over Hot-minus-Cold" | COP = T_cold / (T_hot − T_cold) for an ideal (Carnot) refrigerator; Smaller temperature gap — larger COP |
| 75 | ideal gas equation | "PiVNeRT (Pivert)" | P V = n R T; P — pressure, V — volume, n — moles, R — gas constant, T — absolute temperature |
| 76 | assumptions of kinetic theory | "P-F-E-R: Point, Force-free, Elastic, Random" | P — point particles; F — no forces; E — elastic collisions; R — random motion |
| 77 | average kinetic energy | "Three-halves kT" | Average translational KE per molecule = (3/2) k_B T; Temperature is a measure of mean kinetic energy |
| 78 | order of molecular speeds | "MAR: Most probable < Average < RMS" | v_mp = √(2kT/m); v_av = √(8kT/πm); v_rms = √(3kT/m); Ratio ≈ 1 : 1.13 : 1.22 |
| 79 | degrees of freedom by molecule type | "Three, Five, Six (T-F-S)" | Monatomic — 3 (translation); Diatomic — 5 (3 translation + 2 rotation at ordinary temperature); Non-linear polyatomic — 6 (3 + 3) |
| 80 | equipartition | "Half kT per mode — the Fair Share Rule" | Each quadratic degree of freedom has average energy ½ k_B T per molecule (½ R T per mole) |
| 81 | γ for gas types | "Mono 5/3, Di 7/5, Poly 4/3" | Mono — f = 3, γ = 5/3; Di — f = 5, γ = 7/5; Poly — f = 6, γ = 4/3 |
| 82 | what changes the mean free path | "Crowd and Size shrink the path" | λ = 1 / (√2 π d² n); Larger molecular diameter d — shorter λ; Higher number density n — shorter λ |
| 83 | speed and acceleration in SHM | "Mean: max speed, zero acceleration; Edge: zero speed, max acceleration" | At the mean position — v maximum, a = 0; At the extreme position — v = 0, a maximum |
| 84 | phase relation | "In-phase 0 or 2π; Anti-phase π" | x = A sin(ωt + φ); φ is the initial phase; Phase difference 0 or 2π — in phase; Phase difference π — in opposite phase |
| 85 | energy exchange | "Mean = all Moving; Ends = all Stored" | Total energy E = ½ k A², constant; At the mean position all energy is kinetic; At the extremes all energy is potential |
| 86 | time period of a spring | "Mass over K" | T = 2π √(m/k); Heavier mass — slower; Stiffer spring (larger k) — faster |
| 87 | time period of a pendulum | "Length over g" | T = 2π √(l/g); Independent of the mass of the bob; A seconds pendulum has T = 2 s and l ≈ 1 m |
| 88 | types of waves | "Transverse Tilts, Longitudinal Lines up" | Transverse — particles vibrate perpendicular to the wave (crests and troughs); Longitudinal — particles vibrate along the wave (compressions and rarefactions); Speed v = f λ for both |
| 89 | constructive and destructive interference | "Crest-Crest Constructs, Crest-Trough Destroys" | Same phase — amplitudes add (A₁ + A₂); Opposite phase — amplitudes subtract (/A₁ − A₂/) |
| 90 | reflection at a boundary | "Fixed = Flip, Free = Follow" | Rigid or fixed end — reflected wave inverted (phase change π), node forms; Free or open end — no phase change, antinode forms |
| 91 | nodes and antinodes | "Node = No motion; Antinode = Always moving most" | Node — zero amplitude, successive nodes λ/2 apart; Antinode — maximum amplitude; Node to adjacent antinode is λ/4 |
| 92 | organ pipe harmonics | "Open = Obviously all; Closed = Curious odds only" | Open pipe — all harmonics (1,2,3…); Closed pipe — only odd (1,3,5…) |
| 93 | beat frequency | "Beats subtract" | Beat frequency = /f₁ − f₂/; Beats occur for two nearby frequencies |
| 94 | four general conservation laws | "Eager Monkeys Always Climb" (E-M-A-C) | E — Energy; M — linear Momentum; A — Angular momentum; C — electric Charge |
| 95 | steps for 2-D collisions | "Resolve, Conserve, Check" | Resolve velocities into x and y; Conserve momentum along each axis; Check kinetic energy (equal only if elastic) |
| 96 | link between R, N_A and k_B | "R = N_A × k" | R — molar gas constant 8.314 J/(mol K); N_A — 6.022×10²³ per mole; k — Boltzmann constant 1.38×10⁻²³ J/K |
| 97 | free, damped and forced oscillations | "Free = Fine, Damped = Dying, Forced = Fed" | Free — natural frequency, steady amplitude; Damped — amplitude decays through dissipation; Forced — driven externally, resonance when driving frequency = natural frequency |

---

## Sources

- NCERT *Physics Part I and Part II, Class XI* (current edition) — prescribed textbook per the Karnataka (DPUE) syllabus files.
- NCERT Laboratory Manual, Class XI (practical work).
- Parent syllabi: `../KA_Class-11_Science-PCB.md` §3.2 and `../KA_Class-11_Science-PCM.md` §3.1 (Karnataka DPUE; adapted from the sibling Jammu & Kashmir Physics notes on the same NCERT base, then checked against both tables and extended).
