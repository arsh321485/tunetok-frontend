---
notes_for: school|AP|Class-12|Science-PCM+Science-PCB
board: BSEAP / BIEAP (Board of Intermediate Education, Andhra Pradesh)
level: Class 12 / Intermediate Second Year (Senior Secondary / Board)
subject: Physics (Paper II)
textbook: Physics — Intermediate Second Year (Telugu Akademi, current BIEAP edition); NCERT Physics Part I & II Class 12
session: 2026-27
mnemonic_count: 122
last_written: 2026-10-15
---

# Andhra Pradesh (BIEAP) Class 12 — Physics (Paper II): Complete Study Notes

*Based on the syllabus in `../AP_Class-12_Science-PCM.md` (section 3.3), shared by the MPC/PCM and BiPC/PCB groups · Textbook: Physics — Intermediate Second Year, Telugu Akademi*

## How to use these notes

Sixteen chapters follow the syllabus order. Every listed sub-topic has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and a 🧠 Mnemonic. All mnemonics are collected in the Master List at the end. Exam pattern: theory 60 marks / 3 hours (Section A 10x2, B 6x4, C 2x8); practical 30 marks. Take g = 9.8 m/s² (10 where stated), c = 3x10⁸ m/s, e = 1.6x10⁻¹⁹ C, h = 6.63x10⁻³⁴ J s.

> ⚠️ Unverified — Chapter 16 (Communication Systems) was removed from NCERT Class 12 Physics in the 2023 rationalisation. Whether BIEAP retains it for 2026-27 could not be confirmed; it is covered here in case it is examined. Verify against the BIEAP notification.

---

## Chapter 1 — Waves

### 1.1 Transverse and longitudinal waves

**Definition.** A **wave** is a disturbance that transfers energy and momentum without net transfer of matter. In a **transverse wave** particles vibrate perpendicular to the direction of propagation; in a **longitudinal wave** they vibrate parallel to it.

**Key facts**
1. Transverse waves (string, light) need rigidity; they form crests and troughs and exist in solids and on liquid surfaces.
2. Longitudinal waves (sound) form compressions and rarefactions and travel in all media.
3. Wavelength λ = distance between two successive crests (or compressions).

**Rules.** v = fλ = λ/T; ω = 2πf; k = 2π/λ.

**Worked example.** A 440 Hz sound in air (v = 330 m/s): λ = v/f = 330/440 = 0.75 m.

**Common errors.** Saying particles travel with the wave; they only oscillate about their mean position.

> **🧠 Mnemonic — Transverse vs longitudinal**
> **"TP-LP"**
> T — Transverse: crest/trough
> P — Perpendicular vibration
> L — Longitudinal: compression/rarefaction
> P — Parallel vibration
> *Why it sticks:* Both pairs start T-P / L-P, matching the type to its direction.

### 1.2 Displacement relation in a progressive wave

**Definition.** A **progressive wave** is a wave that carries energy continuously through the medium; its displacement depends on both position x and time t.

**Key facts**
1. Wave moving in +x: y = a sin(kx − ωt + φ).
2. Wave moving in −x: y = a sin(kx + ωt + φ).
3. Phase = kx − ωt; phase difference Δφ = (2π/λ)Δx.

**Rules.** y = a sin(ωt − kx); v = ω/k = fλ; particle velocity = ∂y/∂t (not equal to wave speed).

**Worked example.** y = 0.02 sin(10πt − 2πx/3) m. ω = 10π so f = 5 Hz; k = 2π/3 so λ = 3 m; v = fλ = 15 m/s.

**Common errors.** Confusing particle velocity (∂y/∂t) with wave velocity (ω/k); using the wrong sign for direction.

> **🧠 Mnemonic — Sign of travelling wave**
> **"Minus goes Plus"**
> kx − ωt — minus between the terms
> Travels towards +x
> kx + ωt — plus between terms travels towards −x
> *Why it sticks:* "Minus → plus direction" is the rhyme.

### 1.3 Speed of a travelling wave

**Definition.** The **wave speed** is the rate at which a given phase (crest) moves; it depends on the elasticity and inertia of the medium.

**Key facts**
1. Stretched string: v = √(T/μ).
2. Longitudinal wave in solid rod: v = √(Y/ρ); in fluid v = √(B/ρ).
3. Ideal gas (Laplace): v = √(γP/ρ) = √(γRT/M); Newton's isothermal value √(P/ρ) is wrong.
4. v ∝ √T (absolute temperature); v at t °C ≈ v₀ + 0.61t m/s.

**Rules.** T = tension (N), μ = mass per unit length (kg/m), γ = Cp/Cv.

**Worked example.** String of mass 5 g, length 2 m, tension 90 N: μ = 0.005/2 = 2.5x10⁻³ kg/m; v = √(90/0.0025) = √36000 ≈ 190 m/s.

**Common errors.** Using total mass instead of mass per unit length; using the isothermal formula for sound in air.

> **🧠 Mnemonic — Speed formulas**
> **"TeMp Yields Big Gamma"**
> T/μ — string
> Y/ρ — solid
> B/ρ — liquid
> γP/ρ — gas
> *Why it sticks:* Each medium swaps its elastic modulus over density.

### 1.4 Principle of superposition

**Definition.** The **principle of superposition** states that when two or more waves overlap, the resultant displacement at any point is the algebraic sum of the individual displacements: y = y₁ + y₂ + ….

**Key facts**
1. Valid for linear (small amplitude) media.
2. For y₁ = a₁ sin ωt and y₂ = a₂ sin(ωt + φ), resultant amplitude A = √(a₁² + a₂² + 2a₁a₂ cos φ).
3. Constructive: φ = 2nπ (path diff nλ); destructive: φ = (2n+1)π (path diff (n+½)λ).

**Worked example.** a₁ = 3, a₂ = 4 cm in quadrature (φ = 90°): A = √(9+16+0) = 5 cm. In phase: 7 cm; opposite phase: 1 cm.

**Common errors.** Adding intensities directly; intensity ∝ A², so I ≠ I₁ + I₂ unless the cross term vanishes.

> **🧠 Mnemonic — Interference conditions**
> **"Even Constructs, Odd Destroys"**
> Even multiples of π (or λ/2 path) — constructive
> Odd multiples — destructive
> *Why it sticks:* Even = strong, odd = cancel.

### 1.5 Reflection of waves

**Definition.** **Reflection** is the turning back of a wave at a boundary. A rigid (fixed) boundary reflects with a phase change of π; a free boundary reflects with no phase change.

**Key facts**
1. Fixed end: a crest returns as a trough (node at boundary).
2. Free end: a crest returns as a crest (antinode at boundary).
3. For sound: reflection from a denser medium = fixed end analogue; rarefaction returns as compression at closed pipe end.
4. Echo needs a minimum distance of about 17 m (0.1 s persistence of hearing, v = 340 m/s).

**Rules.** Incident y_i = a sin(kx − ωt); reflected from fixed end at x = 0: y_r = −a sin(kx + ωt).

**Worked example.** Echo heard after 2 s, v = 340 m/s: distance = vt/2 = 340x2/2 = 340 m.

**Common errors.** Forgetting to halve the time in echo problems; mixing the phase change rules for fixed vs free end.

> **🧠 Mnemonic — Reflection phase**
> **"Fixed Flips, Free Follows"**
> Fixed end — phase flips by π
> Free end — wave follows with no change
> *Why it sticks:* Alliteration pairs boundary and behaviour.

### 1.6 Standing waves

**Definition.** A **standing (stationary) wave** forms when two identical waves travel in opposite directions; it has fixed nodes (zero amplitude) and antinodes (maximum amplitude).

**Key facts**
1. y = 2a sin(kx) cos(ωt).
2. Node-to-node (or antinode-to-antinode) distance = λ/2.
3. String fixed at both ends: f_n = nv/2L (n = 1, 2, 3…), all harmonics.
4. Open pipe: f_n = nv/2L (all harmonics); closed pipe: f_n = (2n−1)v/4L (odd harmonics only).
5. End correction e ≈ 0.6r for an open end.

**Worked example.** Closed pipe L = 0.85 m, v = 340 m/s: f₁ = 340/(4x0.85) = 100 Hz; next overtones 300 Hz, 500 Hz.

**Common errors.** Saying nodes carry energy across; energy is not transported. Applying even harmonics to closed pipes.

> **🧠 Mnemonic — Pipes**
> **"Open is Overflowing, Closed is Choosy"**
> Open pipe — all harmonics
> Closed pipe — only odd harmonics
> *Why it sticks:* Choosy closed pipe skips even ones.

### 1.7 Beats

**Definition.** **Beats** are periodic fluctuations in loudness when two sound waves of nearly equal frequencies overlap.

**Key facts**
1. Beat frequency = |f₁ − f₂|.
2. Resultant: y = 2a cos(π Δf t) sin(2π f_avg t); the amplitude waxes and wanes.
3. Waxing a tuning fork (increasing mass) lowers frequency; filing raises it.

**Rules.** f_beat = |f₁ − f₂|; beat period = 1/f_beat.

**Worked example.** A 256 Hz fork and an unknown fork give 4 beats/s, so the unknown is 252 or 260 Hz. Loading the unknown with wax lowers its frequency; if beats then fall to 2/s, the frequency moved closer to 256, so it was 260 Hz (becoming 258 Hz). If beats had risen, it would have been 252 Hz.

**Common errors.** Forgetting that loading lowers frequency; ignoring the two possible values from |f1 - f2|.

> **🧠 Mnemonic — Wax and File**
> **"Wax Weakens, File Fastens"**
> Wax — frequency decreases
> File — frequency increases
> *Why it sticks:* W-W and F-F pairings.

### 1.8 Doppler effect

**Definition.** The **Doppler effect** is the apparent change in frequency of a wave due to relative motion between source and observer.

**Key facts**
1. Approach raises apparent frequency; recession lowers it.
2. Medium at rest: f′ = f (v ± v_o)/(v ∓ v_s). Observer moving toward source: +v_o; source moving toward observer: −v_s.
3. For light with v << c: Δf/f ≈ v/c (red shift for recession).
4. Effect is not symmetric for source vs observer motion in sound.

**Rules.** f′ = f (v + v_o)/(v − v_s) when both approach (sign of velocity taken positive from observer to source).

**Worked example.** Train at 30 m/s sounding 500 Hz approaches a stationary listener, v = 330 m/s: f′ = 500x330/(330−30) = 550 Hz.

**Common errors.** Putting v_o in the denominator; flipping signs when the source recedes.

> **🧠 Mnemonic — Doppler signs**
> **"Observer Over, Source Sub"**
> Observer toward source — add v_o in numerator
> Source toward observer — subtract v_s in denominator
> *Why it sticks:* Moving toward = bigger f′ in both cases.

---

## Chapter 2 — Ray Optics and Optical Instruments

### 2.1 Reflection by spherical mirrors

**Definition.** A **spherical mirror** is part of a hollow sphere; **focal length f = R/2**, where R is the radius of curvature.

**Key facts**
1. Concave mirror converges; convex diverges.
2. Cartesian sign convention: distances measured from the pole; along incident light positive. Concave: f < 0, R < 0.
3. Linear magnification m = −v/u = h′/h.

**Rules.** Mirror formula: 1/v + 1/u = 1/f.

**Worked example.** Object 30 cm from a concave mirror f = −20 cm: 1/v = 1/f − 1/u = −1/20 + 1/30 = −1/60, v = −60 cm (real); m = −v/u = −(−60)/(−30) = −2 (inverted, double size).

**Common errors.** Ignoring signs; treating u as positive for real objects.

> **🧠 Mnemonic — Sign convention**
> **"Pole Origin, Right Positive"**
> Origin at pole
> Right of pole (along incident light) positive
> Upward heights positive
> *Why it sticks:* Same as co-ordinate geometry.

### 2.2 Refraction

**Definition.** **Refraction** is the bending of light at the interface of two media due to change in speed. **Refractive index n = c/v**.

**Key facts**
1. Snell's law: n₁ sin i = n₂ sin r.
2. Light going into a denser medium bends toward the normal.
3. Apparent depth = real depth / n; lateral shift in slab d = t sin(i−r)/cos r.
4. Frequency stays the same; v and λ change.

**Worked example.** Light enters glass (n = 1.5) at 30°: sin r = sin30°/1.5 = 0.333, r ≈ 19.5°. Coin at 6 cm in water n = 4/3 appears at 6/(4/3) = 4.5 cm.

**Common errors.** Believing frequency changes; measuring angles from the surface instead of the normal.

> **🧠 Mnemonic — Bending direction**
> **"Rare to Dense, Toward Normal"**
> Rare → dense: bends toward normal
> Dense → rare: bends away
> *Why it sticks:* Light slows in dense medium, like a car turning into mud.

### 2.3 Total internal reflection

**Definition.** **Total internal reflection (TIR)** occurs when light travelling from a denser to a rarer medium is incident above the **critical angle** and is wholly reflected.

**Key facts**
1. sin C = n₂/n₁ = 1/n (rarer medium air).
2. Conditions: denser → rarer, i > C.
3. Applications: optical fibres, prisms in binoculars, mirage, brilliance of diamond (C ≈ 24.4°).

**Worked example.** Glass n = 1.5: sin C = 1/1.5 = 0.667, C ≈ 41.8°. For water n = 4/3, C = sin⁻¹(0.75) ≈ 48.6°.

**Common errors.** Applying TIR for rare → dense; using n instead of 1/n.

> **🧠 Mnemonic — TIR conditions**
> **"DRIC"**
> D — Dense to
> R — Rare medium
> I — Incidence greater than
> C — Critical angle
> *Why it sticks:* Four letters, four requirements.

### 2.4 Refraction at spherical surfaces and by lenses

**Definition.** For a single spherical refracting surface with radius R separating media n₁ and n₂, the image distance v satisfies the relation below. A **lens** is a transparent medium bounded by two such surfaces.

**Key facts**
1. Surface: n₂/v − n₁/u = (n₂ − n₁)/R.
2. Thin lens formula: 1/v − 1/u = 1/f.
3. Magnification m = v/u.
4. Power P = 1/f (f in metres), unit dioptre (D); convex +, concave −.

**Worked example.** Convex lens f = 20 cm, object at 30 cm (u = −30): 1/v = 1/20 − 1/30 = 1/60, v = 60 cm; m = 60/−30 = −2.

**Common errors.** Using the mirror formula sign pattern (1/v + 1/u) for lenses.

> **🧠 Mnemonic — Mirror vs lens**
> **"Mirror Plus, Lens Minus"**
> Mirror: 1/v + 1/u
> Lens: 1/v − 1/u
> *Why it sticks:* Different object-side sign handled by different operators.

### 2.5 Lens-maker's formula

**Definition.** The **lens-maker's formula** relates the focal length of a thin lens to its refractive index and the radii of curvature.

**Key facts**
1. 1/f = (n − 1)(1/R₁ − 1/R₂), with n the relative index n_lens/n_medium.
2. Convex R₁ > 0, R₂ < 0 so f > 0.
3. Two thin lenses in contact: 1/F = 1/f₁ + 1/f₂, P = P₁ + P₂.
4. A glass lens in water has longer f.

**Worked example.** Biconvex n = 1.5, R₁ = 20 cm, R₂ = −20 cm: 1/f = 0.5(1/20 + 1/20) = 0.05, f = 20 cm.

**Common errors.** Forgetting that R₂ is negative for the second curved surface of a biconvex lens.

> **🧠 Mnemonic — Lens-maker**
> **"N-Minus-One Times Difference"**
> (n − 1) times
> (1/R₁ − 1/R₂)
> *Why it sticks:* Read it aloud as the formula.

### 2.6 Refraction through a prism

**Definition.** A **prism** is a transparent wedge; the **angle of deviation δ** is the angle between the incident and emergent rays.

**Key facts**
1. δ = i + e − A; r₁ + r₂ = A.
2. At minimum deviation i = e, r₁ = r₂ = A/2.
3. n = sin[(A + δ_m)/2] / sin(A/2).
4. For a thin prism δ = (n − 1)A.

**Worked example.** A = 60°, δ_m = 30°: n = sin45°/sin30° = 0.707/0.5 = 1.414.

**Common errors.** Using a thin-prism formula for large angles; mixing A with the base angle.

> **🧠 Mnemonic — Prism relations**
> **"Delta is I-E-Away"**
> δ = i + e − A
> Plus symmetric minimum when i = e
> *Why it sticks:* Spell out the letters in order.

### 2.7 Dispersion

**Definition.** **Dispersion** is the splitting of white light into its constituent colours because refractive index varies with wavelength.

**Key facts**
1. Violet deviates most, red least (n_v > n_r).
2. Cauchy: n = A + B/λ².
3. Dispersive power ω = (n_v − n_r)/(n_y − 1).
4. Achromatic combination: ω₁/f₁ + ω₂/f₂ = 0.

**Worked example.** n_v = 1.532, n_r = 1.514, n_y = 1.523: ω = 0.018/0.523 = 0.0344.

**Common errors.** Reversing the order of deviation; thinking speed in vacuum depends on colour.

> **🧠 Mnemonic — Spectrum order**
> **"VIBGYOR"**
> V — Violet, I — Indigo, B — Blue, G — Green, Y — Yellow, O — Orange, R — Red
> *Why it sticks:* Standard spectrum word, violet bends most.

### 2.8 Natural phenomena due to sunlight

**Definition.** Rainbows, blue sky, red sunsets and scattering effects arise from refraction, internal reflection, dispersion and scattering of sunlight.

**Key facts**
1. Primary rainbow: one internal reflection, red outside, 42° for red; secondary: two reflections, 51°, colours reversed.
2. Rayleigh scattering ∝ 1/λ⁴: blue scatters more.
3. Sun appears red at sunrise/sunset because of the longer path length.
4. Danger signals use red since it scatters least.

**Worked example.** Ratio of scattering for blue (450 nm) to red (700 nm) = (700/450)⁴ ≈ 5.9.

**Common errors.** Saying the sky is blue because of reflection of the sea.

> **🧠 Mnemonic — Rainbow order**
> **"Primary Red On Top"**
> Primary bow — red outer edge
> Secondary — violet outer edge
> *Why it sticks:* Remember "P-Red-Top".

### 2.9 Microscope and telescope

**Definition.** A **microscope** magnifies near small objects; a **telescope** magnifies angular size of distant objects.

**Key facts**
1. Compound microscope: m = −(L/f_o)(1 + D/f_e) at near point; = −(v_o/u_o)(D/f_e). At infinity m = (L/f_o)(D/f_e).
2. Astronomical telescope normal adjustment: m = −f_o/f_e; length = f_o + f_e.
3. Objective of microscope has short f; of telescope has large f and aperture.
4. Resolving power of telescope ∝ D/λ.

**Worked example.** Telescope f_o = 100 cm, f_e = 5 cm: m = 20; tube length 105 cm.

**Common errors.** Mixing which lens has larger focal length (microscope: f_o < f_e is typical; telescope: f_o > f_e).

> **🧠 Mnemonic — Lens roles**
> **"Micro Objective Small, Telescope Objective Tall"**
> Microscope objective: small f
> Telescope objective: large f
> *Why it sticks:* Small things need a short lens; far things need a long one.

---

## Chapter 3 — Wave Optics

### 3.1 Huygens' principle

**Definition.** **Huygens' principle**: every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the forward envelope of those wavelets.

**Key facts**
1. Wavefront = surface of constant phase.
2. Point source: spherical; distant source: plane wavefront.
3. Rays are perpendicular to wavefronts.
4. Explains reflection, refraction, interference.

**Rules.** Wavelet radius after time t is vt.

**Worked example.** After 2 ns in vacuum a wavelet has radius 3x10⁸x2x10⁻⁹ = 0.6 m.

**Common errors.** Thinking wavelets also generate a backward wave in the construction; only the forward envelope is used.

> **🧠 Mnemonic — Huygens steps**
> **"Point, Wavelet, Envelope"**
> Point — each wavefront point
> Wavelet — emits secondary wavelets
> Envelope — tangent surface = new front
> *Why it sticks:* Three words give the construction order.

### 3.2 Reflection and refraction of plane waves

**Definition.** Using Huygens' construction, a plane wave incident on a surface produces reflected and refracted plane wavefronts obeying the laws of reflection and Snell's law.

**Key facts**
1. i = r for reflection.
2. n₁ sin i = n₂ sin r; v₁/v₂ = sin i / sin r.
3. In refraction, frequency is unchanged; λ changes as λ₂ = λ₁ v₂/v₁.
4. Thin prism/lens do not change a plane wavefront's shape the same way: convex lens converts plane into converging spherical wavefront.

**Worked example.** v₁ = 3x10⁸ and v₂ = 2x10⁸: n = 1.5; if i = 45°, sin r = 0.707/1.5 = 0.471, r ≈ 28.1°. λ₂ = (2/3)λ₁.

**Common errors.** Stating that frequency changes in a medium.

> **🧠 Mnemonic — What changes**
> **"Frequency Fixed, Speed and Wavelength Slip"**
> f — fixed
> v and λ — change together
> *Why it sticks:* f is the signature of the source.

### 3.3 Coherent and incoherent addition

**Definition.** **Coherent** sources have a constant phase difference; **incoherent** sources have randomly varying phase.

**Key facts**
1. Coherent: I = I₁ + I₂ + 2√(I₁I₂) cos φ; I_max = (√I₁ + √I₂)², I_min = (√I₁ − √I₂)².
2. Incoherent: I = I₁ + I₂ (average cross term zero).
3. Two separate bulbs are incoherent.

**Worked example.** I₁ = 9I₀, I₂ = 4I₀: I_max = (3+2)²I₀ = 25I₀, I_min = (3−2)²I₀ = I₀.

**Common errors.** Believing two independent lamps give fringes.

> **🧠 Mnemonic — Max/min**
> **"Sum Square, Difference Square"**
> I_max = (√I₁+√I₂)²
> I_min = (√I₁−√I₂)²
> *Why it sticks:* Amplitudes add, then square.

### 3.4 Interference and Young's double-slit experiment

**Definition.** **Interference** is the redistribution of energy when coherent waves overlap. In **Young's double-slit experiment (YDSE)** two slits separated by d, screen at distance D, produce alternating bright and dark fringes.

**Key facts**
1. Path difference = d sin θ ≈ yd/D.
2. Bright: y_n = nλD/d; dark: y = (n + ½)λD/d.
3. Fringe width β = λD/d (equal width, equally spaced).
4. Whole apparatus in a medium: λ → λ/n so β decreases.

**Worked example.** λ = 600 nm, D = 1 m, d = 0.5 mm: β = 6x10⁻⁷x1/5x10⁻⁴ = 1.2 mm; third bright fringe at 3.6 mm.

**Common errors.** Using d as the screen distance; using nλ for dark fringes.

> **🧠 Mnemonic — Fringe width**
> **"Lambda D over d"**
> β = λD/d
> *Why it sticks:* "Big D, small d" widens fringes.

### 3.5 Diffraction at a single slit

**Definition.** **Diffraction** is the bending of waves around obstacles or through apertures of size comparable to λ. At a single slit of width a, a central maximum flanked by weaker maxima appears.

**Key facts**
1. Minima: a sin θ = nλ (n = ±1, ±2…).
2. Central maximum width = 2λD/a (twice any secondary maximum).
3. Intensity falls rapidly for secondary maxima.
4. Narrower slit gives wider pattern.

**Worked example.** a = 0.2 mm, λ = 500 nm, D = 2 m: central width = 2x5x10⁻⁷x2/2x10⁻⁴ = 1 cm.

**Common errors.** Using the interference formula (nλ for bright) for diffraction minima.

> **🧠 Mnemonic — Single slit**
> **"a Sin Theta Equals n Lambda — Dark"**
> a sinθ = nλ gives dark fringes
> *Why it sticks:* Opposite of YDSE bright rule.

### 3.6 Polarisation, Malus' law, Brewster's law

**Definition.** **Polarisation** restricts the oscillation of the electric vector to one plane; it shows that light is transverse.

**Key facts**
1. Unpolarised light through a polaroid: intensity halves, I = I₀/2.
2. **Malus' law:** I = I₀ cos²θ.
3. **Brewster's law:** tan i_p = n; reflected and refracted rays are perpendicular; reflected light fully polarised.
4. Polarisation by scattering and by selective absorption also exist.

**Worked example.** I₀ = 8 W/m² polarised light through an analyser at 60°: I = 8x(0.5)² = 2 W/m². For glass n = 1.5, i_p = tan⁻¹1.5 ≈ 56.3°.

**Common errors.** Using cos θ instead of cos²θ; applying Malus' law to unpolarised light.

> **🧠 Mnemonic — Polarisation laws**
> **"Malus Squares Cosine, Brewster Tans n"**
> I = I₀cos²θ
> tan i_p = n
> *Why it sticks:* Each name attached to its trigonometric ratio.

---

## Chapter 4 — Electric Charges and Fields

### 4.1 Electric charge

**Definition.** **Electric charge** is a basic property of matter that causes it to experience a force in an electric field; unit coulomb (C).

**Key facts**
1. Two types: positive and negative; like repel, unlike attract.
2. Charge is **quantised**: q = ne, e = 1.6x10⁻¹⁹ C.
3. Charge is **conserved** and additive.
4. Charge is invariant (does not change with speed).

**Worked example.** Number of electrons in 1 C = 1/1.6x10⁻¹⁹ = 6.25x10¹⁸.

**Common errors.** Saying charge can be created; it is only transferred.

> **🧠 Mnemonic — Properties**
> **"QCA"**
> Q — Quantised
> C — Conserved
> A — Additive
> *Why it sticks:* Looks like "QCA" like a short quiz code.

### 4.2 Conductors and insulators

**Definition.** **Conductors** allow charge to move freely (metals, electrolytes); **insulators** do not (glass, rubber, plastic).

**Key facts**
1. Conductors have free electrons; charge on an isolated conductor resides on the outer surface.
2. Semiconductors lie between.
3. Earth acts as a large conductor and charge reservoir.

**Worked example.** A charged metal sphere touched to an identical neutral one shares charge equally: Q → Q/2 each.

**Common errors.** Thinking insulators cannot be charged; they hold charge locally.

> **🧠 Mnemonic — Examples**
> **"Metals Move, Glass Gets Stuck"**
> Metals — conductors
> Glass, rubber — insulators
> *Why it sticks:* Movement vs stuck charge.

### 4.3 Charging by induction

**Definition.** **Induction** charges a body without contact by bringing a charged object near, grounding, and removing the ground before the charged object.

**Key facts**
1. Steps: bring rod near; earth the far side; remove earth; remove rod.
2. The induced charge is opposite to the inducing charge.
3. The inducing rod loses no charge.

**Worked example.** Negative rod near a neutral sphere → far side negative, near side positive; earthing removes electrons; sphere ends positively charged.

**Common errors.** Removing the rod before disconnecting earth leaves the sphere neutral again.

> **🧠 Mnemonic — Induction order**
> **"Near, Earth, Cut, Take"**
> Near — bring rod near
> Earth — ground
> Cut — remove ground
> Take — take rod away
> *Why it sticks:* Four verbs in sequence.

### 4.4 Basic properties of charge

**Definition.** The basic properties are additivity, conservation and quantisation of charge.

**Key facts**
1. Total charge of a system is the algebraic sum.
2. Charge in an isolated system is conserved in all processes (including pair production).
3. Quantisation holds at macroscopic scales as n is very large; quarks carry ±e/3, ±2e/3 but are not found free.

**Worked example.** Two bodies +5 μC and −3 μC touched: net = +2 μC, shared +1 μC each if identical.

**Common errors.** Ignoring signs when adding.

> **🧠 Mnemonic — Charge properties**
> **"ACQ"**
> A — Additive
> C — Conserved
> Q — Quantised
> *Why it sticks:* Like a grade, ACQ.

### 4.5 Coulomb's law

**Definition.** **Coulomb's law**: the force between two point charges is directly proportional to the product of charges and inversely proportional to the square of the distance, along the line joining them.

**Key facts**
1. F = k q₁q₂/r², k = 1/(4πε₀) = 9x10⁹ N m²/C².
2. ε₀ = 8.85x10⁻¹² C²/(N m²).
3. In medium of relative permittivity K: F = F₀/K.
4. Vector form: F₁₂ = k q₁q₂ r̂₁₂/r².

**Worked example.** q₁ = q₂ = 1 μC, r = 3 cm: F = 9x10⁹x10⁻¹²/(9x10⁻⁴) = 10 N.

**Common errors.** Using cm for r; adding signs to the magnitude formula.

> **🧠 Mnemonic — Coulomb**
> **"K Q Q over R Square"**
> F = kq₁q₂/r²
> *Why it sticks:* Read it aloud.

### 4.6 Forces between multiple charges

**Definition.** The force on one charge due to several others is the vector sum of the individual Coulomb forces (**superposition principle**).

**Key facts**
1. F_net = ΣF_i, pairwise forces unaffected by others.
2. Resolve into components before adding.
3. Symmetry may cancel components.

**Worked example.** +q at each of two corners of an equilateral triangle of side a: force on a third +q = 2(kq²/a²)cos30° = √3 kq²/a².

**Common errors.** Adding magnitudes instead of vectors.

> **🧠 Mnemonic — Vector sum**
> **"Pairs, Components, Add"**
> Pairs — one pair at a time
> Components — resolve
> Add — vector addition
> *Why it sticks:* Process order.

### 4.7 Electric field and field lines

**Definition.** The **electric field** E at a point is the force per unit positive test charge: E = F/q₀ (N/C = V/m).

**Key facts**
1. Point charge: E = kq/r².
2. Field lines start from + and end on −, never cross, are perpendicular to conductor surface, and density measures magnitude.
3. They do not form closed loops in electrostatics.

**Worked example.** Charge 4 μC at 2 m: E = 9x10⁹x4x10⁻⁶/4 = 9000 N/C. Force on 2 μC placed there = 9000x2x10⁻⁶ = 0.018 N.

**Common errors.** Believing field lines are particle paths.

> **🧠 Mnemonic — Field line rules**
> **"Out Plus, In Minus, Never Cross"**
> Leave + charges; enter − charges; never intersect
> *Why it sticks:* Rhyme.

### 4.8 Electric dipole and dipole in a uniform field

**Definition.** An **electric dipole** is a pair of equal and opposite charges ±q separated by 2a; **dipole moment p = q(2a)**, directed −q to +q.

**Key facts**
1. Axial field: E = 2kp/r³ (r >> a); equatorial: E = kp/r³ (opposite to p).
2. In uniform field: net force 0, torque τ = p x E, magnitude pE sinθ.
3. Potential energy U = −p·E.
4. Stable equilibrium θ = 0°, unstable θ = 180°.

**Worked example.** p = 4x10⁻⁹ C m in E = 5x10⁴ N/C at 30°: τ = 4x10⁻⁹x5x10⁴x0.5 = 1x10⁻⁴ N m.

**Common errors.** Forgetting that axial field is twice the equatorial.

> **🧠 Mnemonic — Axial vs equatorial**
> **"Axis Twice"**
> Axial: 2kp/r³; Equatorial: kp/r³
> *Why it sticks:* Axis doubles.

### 4.9 Continuous charge distribution

**Definition.** For continuous bodies, charge is described by densities: linear λ = dq/dl, surface σ = dq/dA, volume ρ = dq/dV.

**Key facts**
1. E = ∫ k dq r̂ / r².
2. Infinite line: E = λ/(2πε₀r).
3. Infinite plane sheet: E = σ/(2ε₀) (independent of distance).
4. Charged ring on axis: E = kQx/(R² + x²)^{3/2}.

**Worked example.** λ = 2x10⁻⁶ C/m, r = 0.18 m: E = 2kλ/r = 2x9x10⁹x2x10⁻⁶/0.18 = 2x10⁵ N/C.

**Common errors.** Using point-charge formula for extended bodies at close range.

> **🧠 Mnemonic — Densities**
> **"Line Lambda, Surface Sigma, Volume Rho"**
> λ, σ, ρ for 1D, 2D, 3D
> *Why it sticks:* Letters move down the alphabet in dimension order.

### 4.10 Gauss's law and applications

**Definition.** **Gauss's law**: the net electric flux through a closed surface equals the enclosed charge divided by ε₀: Φ = ∮E·dA = q_enc/ε₀.

**Key facts**
1. Flux unit N m²/C.
2. Infinite line: E = λ/2πε₀r; plane sheet σ/2ε₀; charged conducting surface σ/ε₀.
3. Spherical shell: outside E = kQ/r²; inside 0.
4. Uniformly charged solid sphere: inside E = kQr/R³.

**Worked example.** Shell with Q = 10 μC; flux through concentric sphere = 10⁻⁵/8.85x10⁻¹² = 1.13x10⁶ N m²/C.

**Common errors.** Using Gauss's law for asymmetric surfaces to find E directly.

> **🧠 Mnemonic — Gauss shapes**
> **"Sphere, Line, Sheet"**
> Spherical, Cylindrical (line), Planar (sheet) symmetries
> *Why it sticks:* Three shapes where Gauss works easily.

---

## Chapter 5 — Electrostatic Potential and Capacitance

### 5.1 Electrostatic potential

**Definition.** **Electrostatic potential V** at a point is the work done per unit positive charge in bringing it from infinity to that point: V = W/q (volt = J/C).

**Key facts**
1. Scalar quantity.
2. E = −dV/dr; unit of E also V/m.
3. Potential difference between A and B: V_B − V_A = −∫E·dl.

**Worked example.** Work 2 J to bring 0.5 C from infinity: V = 4 V.

**Common errors.** Treating V as a vector.

> **🧠 Mnemonic — V and E**
> **"E is Minus Slope of V"**
> E = −dV/dx
> *Why it sticks:* Field points downhill in potential.

### 5.2 Potential due to a point charge, a dipole and a system of charges

**Definition.** Potential of a point charge: V = kq/r. For several charges V is the algebraic sum.

**Key facts**
1. Dipole on axis: V = kp/r²; on equatorial plane V = 0.
2. System: V = k Σ q_i/r_i.
3. Potential of charged sphere at surface = kQ/R.

**Worked example.** Charges +2 μC and −2 μC at corners of a 10 cm line, midpoint V = 0; at 5 cm from +2 μC only: V = 9x10⁹x2x10⁻⁶/0.05 = 3.6x10⁵ V.

**Common errors.** Adding potentials as vectors.

> **🧠 Mnemonic — Dipole potential**
> **"Equator Zero"**
> V = 0 on equatorial plane
> *Why it sticks:* Equator = zero latitude.

### 5.3 Equipotential surfaces

**Definition.** An **equipotential surface** has the same potential at all points.

**Key facts**
1. E is perpendicular to it.
2. No work moving charge on it.
3. Point charge: concentric spheres; uniform field: parallel planes.
4. Closer surfaces mean stronger field.

**Worked example.** Moving 3 μC between points at same potential: W = qΔV = 0.

**Common errors.** Believing two equipotential surfaces can intersect.

> **🧠 Mnemonic — Equipotential**
> **"Perpendicular, No Work, No Cross"**
> E ⟂ surface; W = 0; surfaces never intersect
> *Why it sticks:* Three nos.

### 5.4 Potential energy of a system of charges and in an external field

**Definition.** The **potential energy** of a system is the work done to assemble the charges from infinity.

**Key facts**
1. Two charges: U = kq₁q₂/r.
2. Three charges: U = k(q₁q₂/r₁₂ + q₂q₃/r₂₃ + q₁q₃/r₁₃).
3. In an external potential V: U = qV; dipole in field: U = −pE cosθ.

**Worked example.** Charges +1, +1, −1 μC at corners of 10 cm equilateral triangle: U = 9x10⁹x10⁻¹²(1 − 1 − 1)/0.1 = −0.09 J.

**Common errors.** Dropping signs of the charges.

> **🧠 Mnemonic — Pair energy**
> **"Every Pair Counts Once"**
> Sum over distinct pairs only
> *Why it sticks:* Prevents double counting.

### 5.5 Conductors in electrostatics

**Definition.** In electrostatic equilibrium, a conductor has constant potential and zero field inside.

**Key facts**
1. E = 0 inside; charge on surface only.
2. E at surface = σ/ε₀ and normal to surface.
3. **Electrostatic shielding:** a cavity is free of external fields.
4. Charge density is greater at sharp points (corona discharge, lightning rod).

**Worked example.** σ = 8.85x10⁻⁸ C/m² → E = 10⁴ N/C outside.

**Common errors.** Saying the field is σ/2ε₀ near conductor surface.

> **🧠 Mnemonic — Conductor facts**
> **"Zero Inside, Surface Sigma"**
> E = 0 inside; E = σ/ε₀ at surface
> *Why it sticks:* Two facts in one phrase.

### 5.6 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulator which gets polarised in an external field, producing an internal field opposite to the applied field.

**Key facts**
1. Polar molecules have permanent dipoles; non-polar acquire induced dipoles.
2. Dielectric constant K = ε/ε₀ = E₀/E.
3. Net field E = E₀/K.

**Worked example.** E₀ = 6000 V/m, K = 3 → E = 2000 V/m.

**Common errors.** Mixing polar and non-polar.

> **🧠 Mnemonic — Dielectric**
> **"Dielectric Dilutes"**
> Field reduced by factor K
> *Why it sticks:* Dilutes the field.

### 5.7 Capacitors, parallel-plate capacitor, effect of dielectric

**Definition.** A **capacitor** stores charge; **capacitance C = Q/V** (farad).

**Key facts**
1. Parallel plate: C = ε₀A/d.
2. With dielectric filling: C = Kε₀A/d.
3. Slab of thickness t: C = ε₀A/[d − t + t/K].
4. Sphere: C = 4πε₀R.

**Worked example.** A = 100 cm², d = 1 mm: C = 8.85x10⁻¹²x10⁻²/10⁻³ = 88.5 pF; with K = 5, 442 pF.

**Common errors.** Using area in cm² directly.

> **🧠 Mnemonic — Capacitance**
> **"Area Up, Distance Down"**
> C increases with A, decreases with d
> *Why it sticks:* Large plates, small gap.

### 5.8 Combination of capacitors

**Definition.** Capacitors in **series** share charge; in **parallel** share voltage.

**Key facts**
1. Series: 1/C = 1/C₁ + 1/C₂ + …
2. Parallel: C = C₁ + C₂ + …
3. Opposite to resistors.

**Worked example.** 6 μF and 3 μF in series: C = 18/9 = 2 μF; in parallel: 9 μF.

**Common errors.** Using resistor rules.

> **🧠 Mnemonic — Capacitor combos**
> **"Capacitors Contrary to Resistors"**
> Series — reciprocals; parallel — sum
> *Why it sticks:* Opposite of R.

### 5.9 Energy stored

**Definition.** Energy stored in a charged capacitor: U = ½CV².

**Key facts**
1. U = Q²/2C = ½QV.
2. Energy density u = ½ε₀E².
3. Connecting two capacitors loses energy as heat.

**Worked example.** C = 10 μF, V = 100 V: U = 0.5x10⁻⁵x10⁴ = 0.05 J.

**Common errors.** Using U = CV².

> **🧠 Mnemonic — Energy forms**
> **"Half C V Squared"**
> U = ½CV² = Q²/2C = ½QV
> *Why it sticks:* Always the half.

### 5.10 Van de Graaff generator

**Definition.** A **Van de Graaff generator** produces very high voltages (several MV) by carrying charge on a moving belt to a hollow metal sphere.

**Key facts**
1. Principle: charge on a hollow conductor resides on the outside; points leak charge (corona).
2. Components: belt, spray comb, collector comb, large hollow sphere, insulating column.
3. Enclosed in gas under pressure to prevent leakage.
4. Used to accelerate particles.

**Worked example.** Sphere radius 0.5 m: maximum potential V = E_max R = 3x10⁶x0.5 = 1.5x10⁶ V (air breakdown).

**Common errors.** Saying the sphere is solid.

> **🧠 Mnemonic — Parts**
> **"Belt, Comb, Sphere"**
> Belt carries; combs spray/collect; sphere stores
> *Why it sticks:* Flow order.

---

## Chapter 6 — Current Electricity

### 6.1 Electric current and current in conductors

**Definition.** **Electric current** is the rate of flow of charge: I = dq/dt (ampere, A).

**Key facts**
1. Conventional direction: positive to negative.
2. Current density J = I/A.
3. In metals current is due to electrons; scalar quantity.

**Worked example.** 3.2x10¹⁹ electrons pass in 2 s: I = 3.2x10¹⁹x1.6x10⁻¹⁹/2 = 2.56 A.

**Common errors.** Calling current a vector.

> **🧠 Mnemonic — Current**
> **"I Equals Charge over Time"**
> I = q/t
> *Why it sticks:* Rate.

### 6.2 Drift velocity

**Definition.** **Drift velocity** is the average velocity gained by electrons under an electric field.

**Key facts**
1. v_d = eEτ/m; mobility μ = v_d/E.
2. I = neAv_d.
3. v_d is of order mm/s.

**Worked example.** n = 8.5x10²⁸ m⁻³, A = 1 mm², I = 1 A: v_d = 1/(8.5x10²⁸x1.6x10⁻¹⁹x10⁻⁶) = 7.4x10⁻⁵ m/s.

**Common errors.** Confusing with the speed of the electric signal.

> **🧠 Mnemonic — n e A v**
> **"Nice Electric Area Velocity"**
> I = n e A v_d
> *Why it sticks:* Each word starts with a symbol.

### 6.3 Ohm's law

**Definition.** **Ohm's law**: at constant temperature, current is proportional to the potential difference: V = IR.

**Key facts**
1. R = ρl/A, unit ohm.
2. Microscopic: J = σE.
3. Non-ohmic: diode, thermistor.

**Worked example.** 12 V across a 4 Ω resistor: I = 3 A.

**Common errors.** Applying to non-ohmic devices.

> **🧠 Mnemonic — Triangle**
> **"VIR"**
> V on top; I and R below
> *Why it sticks:* Cover the quantity you want and read off the other two.

### 6.4 Resistivity and its temperature dependence

**Definition.** **Resistivity ρ** is resistance of unit-length, unit-area material: ρ = m/(ne²τ).

**Key facts**
1. Metals: ρ_T = ρ₀[1 + α(T − T₀)].
2. Semiconductors: ρ decreases with T (negative α).
3. Alloys (nichrome, manganin) have small α.

**Worked example.** R₀ = 100 Ω at 0 °C, α = 4x10⁻³/°C: at 50 °C R = 100x1.2 = 120 Ω.

**Common errors.** Using ρ as dependent on dimensions.

> **🧠 Mnemonic — Temperature**
> **"Metals Mount, Semis Slide"**
> Metals: ρ rises; semiconductors: falls
> *Why it sticks:* Opposite behaviours.

### 6.5 Electrical energy and power

**Definition.** **Power** P = VI is the rate of energy dissipation.

**Key facts**
1. P = I²R = V²/R.
2. Energy W = Pt; 1 kWh = 3.6x10⁶ J.
3. Heating: H = I²Rt (Joule's law).

**Worked example.** 100 W, 220 V bulb: R = 220²/100 = 484 Ω; energy in 10 h = 1 kWh.

**Common errors.** Using P = V²/R for fixed I.

> **🧠 Mnemonic — Power forms**
> **"VI, I-Square-R, V-Square-over-R"**
> P = VI = I²R = V²/R
> *Why it sticks:* Three forms in a row.

### 6.6 Series and parallel combination of resistors

**Definition.** Series: same current; parallel: same voltage.

**Key facts**
1. Series R = R₁ + R₂ + …
2. Parallel 1/R = 1/R₁ + 1/R₂ + …
3. Two in parallel: R = R₁R₂/(R₁ + R₂).

**Worked example.** 6 Ω and 3 Ω parallel: R = 18/9 = 2 Ω.

**Common errors.** Forgetting reciprocal.

> **🧠 Mnemonic — Product over sum**
> **"Parallel is Product over Sum"**
> R = R₁R₂/(R₁+R₂)
> *Why it sticks:* Remember two resistors.

### 6.7 Cells, emf and internal resistance

**Definition.** **emf ε** is the work per unit charge by a cell; terminal voltage V = ε − Ir.

**Key facts**
1. Open circuit: V = ε.
2. Current I = ε/(R + r).
3. Maximum power when R = r.

**Worked example.** ε = 6 V, r = 1 Ω, R = 5 Ω: I = 1 A; V = 5 V.

**Common errors.** Taking terminal voltage equal to emf.

> **🧠 Mnemonic — Terminal voltage**
> **"Emf Eats Ir"**
> V = ε − Ir
> *Why it sticks:* Loss inside.

### 6.8 Cells in series and parallel

**Definition.** Series: emfs add; parallel: identical cells keep emf the same, r reduces.

**Key facts**
1. n cells in series: ε_eq = nε, r_eq = nr.
2. m in parallel: ε, r/m.
3. Series for high voltage; parallel for large current at a fixed emf.

**Worked example.** Three 1.5 V, 0.5 Ω cells series: 4.5 V, 1.5 Ω.

**Common errors.** Reversing a cell.

> **🧠 Mnemonic — Series vs parallel cells**
> **"Series Sum emf, Parallel Pools r"**
> Series adds emf; parallel divides r
> *Why it sticks:* Opposite roles.

### 6.9 Kirchhoff's rules

**Definition.** KCL: algebraic sum of currents at a junction is zero. KVL: algebraic sum of potential changes around a loop is zero.

**Key facts**
1. KCL from charge conservation; KVL from energy conservation.
2. Crossing resistor with current: −IR; against: +IR.
3. Crossing cell − to +: +ε.

**Worked example.** Loop: 10 V, R₁ = 2 Ω, R₂ = 3 Ω: 10 − 2I − 3I = 0, I = 2 A.

**Common errors.** Sign mistakes when crossing a resistor or a cell against its direction.

> **🧠 Mnemonic — Kirchhoff**
> **"Junction Charge, Loop Energy"**
> KCL → charge; KVL → energy
> *Why it sticks:* Pairs rule to conservation.

### 6.10 Wheatstone bridge

**Definition.** A **Wheatstone bridge** measures resistance; balanced when P/Q = R/S.

**Key facts**
1. Balance: galvanometer reads zero.
2. Most sensitive when all arms are comparable.
3. Unknown S = QR/P.

**Worked example.** P = 10, Q = 20, R = 15: S = 30 Ω.

**Common errors.** Swapping arms.

> **🧠 Mnemonic — Balance**
> **"P over Q Equals R over S"**
> P/Q = R/S
> *Why it sticks:* Just read it.

### 6.11 Metre bridge

**Definition.** The **metre bridge** is a Wheatstone bridge with a 100 cm wire.

**Key facts**
1. S = R(100 − l)/l.
2. Balance near 50 cm for accuracy.
3. Use end corrections.

**Worked example.** R = 10 Ω, l = 40 cm: S = 10x60/40 = 15 Ω.

**Common errors.** Interchanging l and 100−l.

> **🧠 Mnemonic — Metre bridge**
> **"Known Left Unknown Remaining"**
> S = R(100−l)/l
> *Why it sticks:* Shows the arms.

### 6.12 Potentiometer

**Definition.** A **potentiometer** compares emfs or measures emf without drawing current.

**Key facts**
1. Potential gradient k = V/L.
2. ε₁/ε₂ = l₁/l₂.
3. Internal resistance r = R(l₁ − l₂)/l₂.

**Worked example.** l₁ = 60 cm, l₂ = 50 cm, R = 10 Ω: r = 10x10/50 = 2 Ω.

**Common errors.** Thinking it draws current at balance.

> **🧠 Mnemonic — Potentiometer**
> **"Balance Lengths Beat Volts"**
> ε ∝ l
> *Why it sticks:* Direct proportion.

---

## Chapter 7 — Moving Charges and Magnetism

### 7.1 Magnetic force on a charge and on a current-carrying conductor

**Definition.** Magnetic (Lorentz) force F = qv x B; on wire F = I l x B.

**Key facts**
1. Magnitude qvB sinθ.
2. Does no work.
3. Direction by Fleming's left-hand rule.

**Worked example.** v = 10⁶ m/s ⟂ B = 0.5 T, q = 1.6x10⁻¹⁹ C: F = 8x10⁻¹⁴ N.

**Common errors.** Using right-hand rule instead of left.

> **🧠 Mnemonic — Fleming's left hand**
> **"FBI"**
> F — Force (thumb)
> B — Field (forefinger)
> I — Current (middle)
> *Why it sticks:* FBI = Force, B, I.

### 7.2 Motion in a magnetic field

**Definition.** A charge moving perpendicular to B follows a circle.

**Key facts**
1. r = mv/qB.
2. T = 2πm/qB, independent of v.
3. Pitch of helix p = v cosθ T.

**Worked example.** Proton v = 10⁶ m/s, B = 1 T: r = 1.67x10⁻²⁷x10⁶/(1.6x10⁻¹⁹) = 1.04x10⁻² m.

**Common errors.** Believing speed changes.

> **🧠 Mnemonic — Radius**
> **"MV over QB"**
> r = mv/qB
> *Why it sticks:* Spoken as MVQB.

### 7.3 Motion in combined electric and magnetic fields (cyclotron)

**Definition.** Velocity selector: qE = qvB gives v = E/B. A **cyclotron** accelerates ions with an alternating field.

**Key facts**
1. f = qB/2πm.
2. K_max = q²B²R²/2m.
3. Not suited for electrons (relativistic).

**Worked example.** B = 1.5 T, deuteron (m = 3.34x10⁻²⁷ kg): f = 1.6x10⁻¹⁹x1.5/(2πx3.34x10⁻²⁷) = 1.14x10⁷ Hz.

**Common errors.** Thinking the magnetic field accelerates.

> **🧠 Mnemonic — Cyclotron**
> **"Electric Accelerates, Magnetic Bends"**
> E gives energy; B turns path
> *Why it sticks:* Roles.

### 7.4 Biot–Savart law

**Definition.** dB = (μ₀/4π) I dl sinθ / r².

**Key facts**
1. μ₀ = 4πx10⁻⁷ T m/A.
2. Straight wire: B = μ₀I/2πr.
3. Direction by right-hand thumb rule.

**Worked example.** I = 5 A, r = 10 cm: B = 2x10⁻⁷x5/0.1 = 10⁻⁵ T.

**Common errors.** Forgetting sinθ.

> **🧠 Mnemonic — Biot-Savart**
> **"Idl Sine over R Square"**
> dB ∝ I dl sinθ / r²
> *Why it sticks:* Same as Coulomb form.

### 7.5 Field on the axis of a circular loop

**Definition.** For loop radius R at axial distance x.

**Key facts**
1. B = μ₀IR²/[2(R² + x²)^{3/2}].
2. Centre: B = μ₀I/2R; N turns multiplied by N.
3. Far: B = μ₀IR²/2x³.

**Worked example.** N = 100, I = 0.5 A, R = 5 cm: B = 4πx10⁻⁷x100x0.5/(0.1) = 6.28x10⁻⁴ T.

**Common errors.** Forgetting N.

> **🧠 Mnemonic — Loop centre**
> **"Mu I Over 2R"**
> B = μ₀I/2R
> *Why it sticks:* Rhyme.

### 7.6 Ampère's circuital law

**Definition.** ∮B·dl = μ₀I_enclosed.

**Key facts**
1. Used for symmetric current distributions.
2. Long wire: B = μ₀I/2πr.
3. Inside a thick wire: B ∝ r.

**Worked example.** I = 10 A, r = 5 cm: B = 4x10⁻⁵ T.

**Common errors.** Counting current outside loop.

> **🧠 Mnemonic — Ampère**
> **"Loop Integral Equals Mu Times Enclosed"**
> ∮B·dl = μ₀I
> *Why it sticks:* Reading.

### 7.7 Solenoid and toroid

**Definition.** Solenoid: long cylindrical coil; toroid: ring-shaped.

**Key facts**
1. Solenoid B = μ₀nI inside, ~0 outside.
2. Toroid B = μ₀NI/2πr.
3. With core B = μ₀μ_r nI.

**Worked example.** n = 1000 turns/m, I = 2 A: B = 4πx10⁻⁷x1000x2 = 2.5x10⁻³ T.

**Common errors.** Using N instead of n.

> **🧠 Mnemonic — Solenoid**
> **"Mu n I"**
> B = μ₀nI
> *Why it sticks:* Short.

### 7.8 Force between parallel currents

**Definition.** Parallel currents attract; antiparallel repel.

**Key facts**
1. F/l = μ₀I₁I₂/2πd.
2. Defines the ampere: 2x10⁻⁷ N/m for 1 A at 1 m.

**Worked example.** I₁ = I₂ = 10 A, d = 5 cm: F/l = 2x10⁻⁷x100/0.05 = 4x10⁻⁴ N/m.

**Common errors.** Reversing attraction rule.

> **🧠 Mnemonic — Direction**
> **"Same Sticks, Opposite Opposes"**
> Same direction attract
> *Why it sticks:* Opposite to charges.

### 7.9 Torque on a current loop

**Definition.** τ = NIAB sinθ.

**Key facts**
1. τ = m x B, m = NIA.
2. Max when plane parallel to B.
3. Uniform field gives zero net force.

**Worked example.** N = 50, I = 2 A, A = 0.02 m², B = 0.1 T, plane ∥ B: τ = 0.2 N m.

**Common errors.** θ is between B and normal.

> **🧠 Mnemonic — Torque**
> **"NIAB Sine"**
> τ = NIAB sinθ
> *Why it sticks:* Sound.

### 7.10 Magnetic dipole

**Definition.** A current loop behaves as a magnetic dipole with moment m = IA.

**Key facts**
1. Axial field B = μ₀2m/4πr³.
2. U = −m·B.
3. Orbiting electron: m = (e/2m_e)L.

**Worked example.** I = 1 A, R = 0.1 m: m = π x 0.01 = 0.0314 A m².

**Common errors.** Direction of m (right-hand rule).

> **🧠 Mnemonic — Dipole moment**
> **"Current Times Area"**
> m = IA
> *Why it sticks:* Simple.

### 7.11 Moving-coil galvanometer and its conversion

**Definition.** Galvanometer detects small currents: current causes deflection by NIAB = kφ.

**Key facts**
1. Sensitivity I_s: φ/I = NAB/k.
2. Ammeter: shunt S = I_g G/(I − I_g) in parallel.
3. Voltmeter: series R = V/I_g − G.

**Worked example.** G = 50 Ω, I_g = 2 mA to read 1 A: S = 0.002x50/0.998 ≈ 0.1 Ω.

**Common errors.** Series shunt for ammeter.

> **🧠 Mnemonic — Conversions**
> **"Ammeter Shunts, Voltmeter Series"**
> Ammeter parallel resistor; voltmeter series resistor
> *Why it sticks:* Alliteration.

---

## Chapter 8 — Magnetism and Matter

### 8.1 The bar magnet

**Definition.** A bar magnet is a dipole with north and south poles; pole strength m_p, magnetic moment M = m_p x 2l.

**Key facts**
1. Poles inseparable.
2. Axial B = μ₀2M/4πr³; equatorial B = μ₀M/4πr³.
3. Torque τ = MB sinθ.

**Worked example.** M = 5 A m², r = 0.2 m axial: B = 10⁻⁷x2x5/0.008 = 1.25x10⁻⁴ T.

**Common errors.** Believing monopoles exist.

> **🧠 Mnemonic — Magnet fields**
> **"Axis Doubles"**
> Axial = 2 x equatorial
> *Why it sticks:* Same as electric dipole.

### 8.2 Magnetic field lines

**Definition.** Closed curves showing direction of B.

**Key facts**
1. Outside: N to S; inside: S to N.
2. Never cross.
3. Density shows strength.

**Worked example.** Lines through area 0.01 m² with B = 0.2 T: flux 2x10⁻³ Wb.

**Common errors.** Saying lines start at N.

> **🧠 Mnemonic — Loops**
> **"Closed Loops Always"**
> B-lines close
> *Why it sticks:* Contrast with E.

### 8.3 Magnetism and Gauss's law

**Definition.** Gauss's law for magnetism: ∮B·dA = 0.

**Key facts**
1. No isolated monopole.
2. Net flux through any closed surface is zero.

**Worked example.** Flux in = 5 Wb, out = −5 Wb net zero.

**Common errors.** Applying electric Gauss law.

> **🧠 Mnemonic — Zero flux**
> **"No Monopole, No Flux"**
> ∮B·dA = 0
> *Why it sticks:* Phrase.

### 8.4 The Earth's magnetism and magnetic elements

**Definition.** Elements: declination θ, dip δ, horizontal component B_H.

**Key facts**
1. B_H = B cosδ, B_V = B sinδ, tanδ = B_V/B_H.
2. B_E ≈ 3x10⁻⁵ T.
3. At poles δ = 90°, equator δ = 0.

**Worked example.** B_H = 0.3 G, δ = 60°: B = 0.6 G.

**Common errors.** Confusing H and V.

> **🧠 Mnemonic — Elements**
> **"DDH"**
> D — Declination, D — Dip, H — Horizontal
> *Why it sticks:* Three-letter code.

### 8.5 Magnetisation and magnetic intensity

**Definition.** M = m_net/V; H = B/μ₀ − M.

**Key facts**
1. B = μ₀(H + M).
2. M = χH; μ_r = 1 + χ.
3. Unit of H and M: A/m.

**Worked example.** χ = 2x10⁻⁵ and H = 1000 A/m: M = 0.02 A/m.

**Common errors.** Mixing up B and H; B includes the magnetisation of the material.

> **🧠 Mnemonic — Relation**
> **"Mu Naught H Plus M"**
> B = μ₀(H+M)
> *Why it sticks:* Spoken.

### 8.6 Diamagnetic, paramagnetic and ferromagnetic materials

**Definition.** Classes by susceptibility χ.

**Key facts**
1. Dia: χ small negative, repelled (Cu, Bi).
2. Para: small positive (Al, Na).
3. Ferro: large positive (Fe, Co, Ni); Curie law χ = C/T; Curie temperature.

**Worked example.** χ for paramagnetic at 300 K is 2x10⁻⁵; at 600 K 1x10⁻⁵.

**Common errors.** Saying ferromagnets never lose magnetism.

> **🧠 Mnemonic — Classes**
> **"Dia Drives away, Para Pulls, Ferro Fixes"**
> Dia repels; para weakly attracts; ferro strongly attracts
> *Why it sticks:* Alliteration.

### 8.7 Permanent magnets and electromagnets

**Definition.** Permanent magnets keep magnetism; electromagnets magnetised by current.

**Key facts**
1. Permanent: high retentivity and coercivity (steel).
2. Electromagnet: soft iron, high permeability, low retentivity.
3. Hysteresis loop area = energy loss.

**Worked example.** Loop area 100 J/m³ per cycle at 50 Hz: loss 5000 W/m³.

**Common errors.** Using steel for electromagnets; soft iron is used because it demagnetises easily.

> **🧠 Mnemonic — Materials**
> **"Steel Stays, Soft Switches"**
> Steel — permanent; soft iron — electromagnet
> *Why it sticks:* S-S pair.

---

## Chapter 9 — Electromagnetic Induction

### 9.1 Experiments of Faraday and Henry

**Definition.** Relative motion between magnet and coil, or change of current in neighbouring coil, induces current.

**Key facts**
1. Induced current only while flux changes.
2. Faster change gives larger emf.

**Worked example.** Magnet pushed in 0.1 s vs 0.5 s: deflection five times larger in first.

**Common errors.** Thinking a steady magnet at rest next to a coil induces a current; only a changing flux does.

> **🧠 Mnemonic — Induction**
> **"Change Creates Current"**
> flux change induces emf
> *Why it sticks:* Change, not presence, creates current.

### 9.2 Magnetic flux

**Definition.** Φ = B·A = BA cosθ (weber).

**Key facts**
1. 1 Wb = 1 T m².
2. Maximum when B ⟂ area.

**Worked example.** B = 0.4 T, A = 0.05 m², θ = 60°: Φ = 0.01 Wb.

**Common errors.** Using angle with plane.

> **🧠 Mnemonic — Flux**
> **"BA Cos"**
> Φ = BA cosθ
> *Why it sticks:* Short.

### 9.3 Faraday's law

**Definition.** ε = −N dΦ/dt.

**Key facts**
1. Emf proportional to rate.
2. Charge q = ΔΦ/R.

**Worked example.** N = 100, ΔΦ = 0.02 Wb in 0.2 s: ε = 10 V.

**Common errors.** Forgetting to multiply by the number of turns N, or dropping the sign.

> **🧠 Mnemonic — Faraday**
> **"Emf Equals Minus N dPhi dt"**
> ε = −N dΦ/dt
> *Why it sticks:* Reading.

### 9.4 Lenz's law and conservation of energy

**Definition.** Induced current opposes the change causing it.

**Key facts**
1. Reflects energy conservation.
2. Minus sign.

**Worked example.** North pole approaching: face becomes north.

**Common errors.** Saying the induced current opposes the flux itself; it opposes the change in flux.

> **🧠 Mnemonic — Lenz**
> **"Lenz Lazy"**
> opposes change
> *Why it sticks:* The circuit is 'lazy' and resists change, like inertia.

### 9.5 Motional emf

**Definition.** ε = Blv.

**Key facts**
1. Force F = B²l²v/R.
2. Power = B²l²v²/R.

**Worked example.** B = 0.5 T, l = 0.2 m, v = 5 m/s: ε = 0.5 V.

**Common errors.** Using Blv when v is not perpendicular to B; use the perpendicular component.

> **🧠 Mnemonic — Motional**
> **"B L V"**
> ε = Blv
> *Why it sticks:* Three letters.

### 9.6 Eddy currents

**Definition.** Circulating currents in bulk conductors.

**Key facts**
1. Reduce by lamination.
2. Used in induction furnaces, braking, meters.

**Worked example.** Thin laminations raise R, reducing I²R.

**Common errors.** Calling them useful only.

> **🧠 Mnemonic — Eddy**
> **"Laminate to Limit"**
> lamination reduces eddy
> *Why it sticks:* L-L.

### 9.7 Self- and mutual inductance

**Definition.** Φ = LI; ε = −L dI/dt. Mutual: Φ₂ = MI₁.

**Key facts**
1. Solenoid L = μ₀n²Al.
2. Energy ½LI².
3. Henry unit.

**Worked example.** L = 2 H, dI/dt = 5 A/s: ε = 10 V.

**Common errors.** Forgetting n².

> **🧠 Mnemonic — Inductance**
> **"L Squares n"**
> L ∝ n²
> *Why it sticks:* Squared.

### 9.8 AC generator

**Definition.** Rotating coil in field: ε = NBAω sinωt.

**Key facts**
1. ε₀ = NBAω.
2. Slip rings.

**Worked example.** N = 100, B = 0.1, A = 0.02, f = 50: ε₀ = 100x0.1x0.02x314 = 62.8 V.

**Common errors.** Mixing f and omega; omega = 2 pi f.

> **🧠 Mnemonic — Generator**
> **"NBA Omega"**
> ε₀ = NBAω
> *Why it sticks:* NBA.

---

## Chapter 10 — Alternating Current

### 10.1 AC applied to a resistor, inductor and capacitor

**Definition.** For v = V_m sinωt.

**Key facts**
1. R: in phase.
2. L: X_L = ωL, current lags 90°.
3. C: X_C = 1/ωC, leads 90°.
4. rms = peak/√2.

**Worked example.** L = 0.1 H, 50 Hz: X_L = 31.4 Ω.

**Common errors.** Confusing lag and lead: in an inductor current lags voltage, in a capacitor it leads.

> **🧠 Mnemonic — CIVIL**
> **"CIVIL"**
> C: I leads V
> L: V leads I
> *Why it sticks:* standard.

### 10.2 Phasor representation

**Definition.** Phasors are rotating vectors.

**Key facts**
1. Length is amplitude.
2. Projection gives instantaneous value.

**Worked example.** V_L ahead of V_R by 90°.

**Common errors.** Adding magnitudes.

> **🧠 Mnemonic — Phasor**
> **"Anticlockwise Ahead"**
> leading phasor is ahead anticlockwise
> *Why it sticks:* Counter-clock.

### 10.3 Series LCR circuit and resonance

**Definition.** Z = √(R² + (X_L − X_C)²).

**Key facts**
1. tanφ = (X_L − X_C)/R.
2. Resonance ω₀ = 1/√LC, Q = ω₀L/R.

**Worked example.** L = 1 H, C = 1 μF: f₀ = 159 Hz.

**Common errors.** Believing impedance is zero at resonance; Z is minimum and equals R.

> **🧠 Mnemonic — Resonance**
> **"Z Equals R"**
> At resonance Z = R
> *Why it sticks:* Minimal.

### 10.4 Power in an AC circuit and power factor

**Definition.** P = V_rms I_rms cosφ.

**Key facts**
1. cosφ = R/Z.
2. Wattless current for pure L, C.

**Worked example.** V = 220, I = 5, cosφ = 0.8: P = 880 W.

**Common errors.** Taking P = VI.

> **🧠 Mnemonic — Power factor**
> **"Cos is R over Z"**
> cosφ = R/Z
> *Why it sticks:* easy.

### 10.5 LC oscillations

**Definition.** Energy swaps between L and C: ω = 1/√LC.

**Key facts**
1. Q = Q₀cosωt.
2. Total energy constant.

**Worked example.** L = 10 mH, C = 10 μF: ω = 3162 rad/s.

**Common errors.** Ignoring analogy to SHM.

> **🧠 Mnemonic — Analogy**
> **"L is Mass, 1/C is Spring"**
> L ↔ m; 1/C ↔ k
> *Why it sticks:* mapping.

### 10.6 Transformers

**Definition.** Mutual induction device: V_s/V_p = N_s/N_p.

**Key facts**
1. Step-up N_s > N_p.
2. Efficiency = P_out/P_in.

**Worked example.** 200 V to 20 V at N_p = 1000: N_s = 100.

**Common errors.** Using DC.

> **🧠 Mnemonic — Transformer**
> **"Step-up More Secondary"**
> Ns > Np
> *Why it sticks:* simple.

---

## Chapter 11 — Electromagnetic Waves

### 11.1 Displacement current

**Definition.** I_d = ε₀ dΦ_E/dt.

**Key facts**
1. Maxwell's correction to Ampère.
2. Exists between capacitor plates.

**Worked example.** dΦ_E/dt = 10¹¹ V m/s: I_d = 0.885 A.

**Common errors.** Not a flow of charge.

> **🧠 Mnemonic — Displacement**
> **"Changing E Equals Current"**
> changing E acts as current
> *Why it sticks:* idea.

### 11.2 Electromagnetic waves and their characteristics

**Definition.** Transverse waves of E and B.

**Key facts**
1. c = 1/√(μ₀ε₀).
2. E/B = c.
3. E ⟂ B ⟂ propagation.
4. Energy density equal in E and B.

**Worked example.** E₀ = 30 V/m: B₀ = 10⁻⁷ T.

**Common errors.** Needing a medium.

> **🧠 Mnemonic — EM wave**
> **"E B Perpendicular, Speed c"**
> E ⟂ B ⟂ direction
> *Why it sticks:* Right-handed.

### 11.3 The electromagnetic spectrum and uses of each band

**Definition.** Range of EM waves.

**Key facts**
1. Radio, microwave, infrared, visible, UV, X-ray, gamma.
2. Uses: radar (microwave), remote (IR), sterilising (UV), imaging (X), cancer (gamma).

**Worked example.** λ = 3 m: f = 100 MHz (radio).

**Common errors.** Getting the order of wavelengths wrong; gamma has the shortest wavelength and highest frequency.

> **🧠 Mnemonic — Spectrum**
> **"Raj Might Invite Very Unusual Xerox Guests"**
> Radio, Microwave, Infrared, Visible, UV, X-ray, Gamma
> *Why it sticks:* Name story.

---

## Chapter 12 — Dual Nature of Radiation and Matter

### 12.1 Electron emission

**Definition.** Ejecting electrons from metals needs work function φ₀.

**Key facts**
1. Thermionic, field, photoelectric.
2. φ₀ in eV; 1 eV = 1.6x10⁻¹⁹ J.

**Worked example.** φ₀ = 2.3 eV = 3.68x10⁻¹⁹ J.

**Common errors.** Mixing units of work function (eV) and joules.

> **🧠 Mnemonic — Emission types**
> **"Thermal, Field, Photo"**
> three types
> *Why it sticks:* Three ways to eject an electron: heat, field, light.

### 12.2 Photoelectric effect and its experimental study

**Definition.** Emission by light.

**Key facts**
1. Threshold frequency.
2. Stopping potential V₀.
3. Instantaneous.
4. Current ∝ intensity.

**Worked example.** V₀ = 2 V: K_max = 2 eV.

**Common errors.** Thinking brighter light gives faster electrons; intensity changes the number, not the maximum energy.

> **🧠 Mnemonic — Findings**
> **"Threshold, Instant, Intensity"**
> findings
> *Why it sticks:* TII.

### 12.3 Failure of wave theory

**Definition.** Wave theory cannot explain features.

**Key facts**
1. Predicts K depends on intensity.
2. No threshold.
3. Delay.

**Worked example.** Wave theory delay estimate minutes.

**Common errors.** Mixing which features of the experiment contradict the wave picture.

> **🧠 Mnemonic — Failures**
> **"KTD"**
> K, Threshold, Delay
> *Why it sticks:* initials.

### 12.4 Einstein's photoelectric equation

**Definition.** hf = φ₀ + K_max.

**Key facts**
1. K_max = eV₀.
2. h = 6.63x10⁻³⁴.
3. Slope of V₀–f is h/e.

**Worked example.** λ = 300 nm, φ = 2.3 eV: E = 4.13 eV, K = 1.83 eV.

**Common errors.** Forgetting to convert eV to joules (or vice versa) in the equation.

> **🧠 Mnemonic — Einstein**
> **"Energy In = Cost + Kinetic"**
> hf = φ + K
> *Why it sticks:* accounting.

### 12.5 Particle nature of light — the photon

**Definition.** Photon: E = hf, p = h/λ.

**Key facts**
1. Zero rest mass.
2. E = 12400/λ(Å) eV.

**Worked example.** 6000 Å: 2.07 eV.

**Common errors.** Giving the photon a charge or a rest mass; both are zero.

> **🧠 Mnemonic — Photon**
> **"E h f, P h over lambda"**
> formulas
> *Why it sticks:* sound.

### 12.6 de Broglie's wave nature of matter

**Definition.** λ = h/p.

**Key facts**
1. For electron accelerated through V: λ = 12.27/√V Å.
2. K: λ = h/√(2mK).

**Worked example.** V = 100: λ = 1.227 Å.

**Common errors.** Applying de Broglie wavelength to macroscopic bodies, where it is immeasurably small.

> **🧠 Mnemonic — de Broglie**
> **"Lambda Equals h over p"**
> λ = h/p
> *Why it sticks:* simple.

### 12.7 Davisson–Germer experiment

**Definition.** Electron diffraction from nickel.

**Key facts**
1. 54 V, 50° peak.
2. d sinθ = λ confirms 1.65 Å.

**Worked example.** d = 2.15 Å: λ = 2.15 sin50° = 1.65 Å.

**Common errors.** Confusing the experiment with X-ray diffraction; here electrons are diffracted.

> **🧠 Mnemonic — D-G**
> **"54 and 50"**
> 54 V, 50°
> *Why it sticks:* numbers.

---

## Chapter 13 — Atoms

### 13.1 Alpha-particle scattering and Rutherford's nuclear model

**Definition.** Gold foil scattering.

**Key facts**
1. Most pass, few deflect, very few reverse.
2. Nuclear size ~10⁻¹⁵ m.
3. Distance of closest approach r₀ = 2kZe²/K.

**Worked example.** K = 5 MeV, Au: r₀ ≈ 4.5x10⁻¹⁴ m.

**Common errors.** Describing the Thomson 'plum pudding' picture instead of the nuclear model.

> **🧠 Mnemonic — Observations**
> **"Most Pass, Few Bend, Rare Rebound"**
> observation
> *Why it sticks:* rhyme.

### 13.2 Atomic spectra

**Definition.** Line spectra.

**Key facts**
1. Emission/absorption.
2. 1/λ = R(1/n₁² − 1/n₂²), R = 1.097x10⁷.

**Worked example.** Balmer first: 656 nm.

**Common errors.** Saying atomic spectra are continuous; atoms give line spectra.

> **🧠 Mnemonic — Series**
> **"Lazy Bears Play Beautiful Harmonica"**
> Lyman, Balmer, Paschen, Brackett, Pfund
> *Why it sticks:* initials.

### 13.3 Bohr model of the hydrogen atom

**Definition.** Quantised angular momentum mvr = nh/2π.

**Key facts**
1. r_n = 0.529 n²/Z Å.
2. E_n = −13.6 Z²/n² eV.
3. v_n = 2.19x10⁶ Z/n.

**Worked example.** n = 3: E = −1.51 eV.

**Common errors.** Dropping the negative sign of the energy of a bound electron.

> **🧠 Mnemonic — Bohr**
> **"r n-squared, E 1 over n-squared"**
> scaling
> *Why it sticks:* inverse.

### 13.4 Line spectra of hydrogen

**Definition.** Transitions.

**Key facts**
1. hf = E_i − E_f.
2. Lyman UV, Balmer visible, Paschen IR.

**Worked example.** n=3→2: 1.89 eV.

**Common errors.** Reversing initial and final levels: emission has n_i > n_f.

> **🧠 Mnemonic — Regions**
> **"LUV BVis PIR"**
> Lyman UV; Balmer visible; Paschen IR
> *Why it sticks:* sound.

### 13.5 de Broglie's explanation of Bohr's second postulate

**Definition.** 2πr = nλ.

**Key facts**
1. standing wave.
2. mvr = nh/2π.

**Worked example.** n=2 two wavelengths.

**Common errors.** Confusing the circumference condition 2 pi r = n lambda with the Bohr quantum rule; they are equivalent.

> **🧠 Mnemonic — Standing**
> **"Circumference Counts Wavelengths"**
> 2πr = nλ
> *Why it sticks:* idea.

---

## Chapter 14 — Nuclei

### 14.1 Atomic masses and composition of the nucleus

**Definition.** Z protons, N neutrons, A = Z + N.

**Key facts**
1. 1 u = 931.5 MeV/c² = 1.66x10⁻²⁷ kg.
2. Isotopes, isobars, isotones.

**Worked example.** ²³⁵U: Z=92, N=143.

**Common errors.** Mixing isotopes, isobars and isotones.

> **🧠 Mnemonic — Types**
> **"Iso-TOPE same proton, BAR same A, TONE same neutron"**
> isotope/isobar/isotone
> *Why it sticks:* sound.

### 14.2 Size of the nucleus

**Definition.** R = R₀A^{1/3}.

**Key facts**
1. R₀ = 1.2 fm.
2. Density constant ~2.3x10¹⁷ kg/m³.

**Worked example.** A = 64: R = 4.8 fm.

**Common errors.** Using Z instead of A in the cube-root relation.

> **🧠 Mnemonic — Radius**
> **"R Naught Cube Root A"**
> formula
> *Why it sticks:* cube.

### 14.3 Mass–energy relation and nuclear binding energy

**Definition.** E = mc²; BE = Δm c².

**Key facts**
1. Δm = Zm_p + Nm_n − M.
2. Peak BE/A ~8.75 MeV near Fe.

**Worked example.** He-4: Δm=0.0304 u, BE = 28.3 MeV.

**Common errors.** Using atomic masses without correcting for electron masses carelessly.

> **🧠 Mnemonic — Binding**
> **"Mass Missing Makes Energy"**
> Δm
> *Why it sticks:* alliteration.

### 14.4 Nuclear force

**Definition.** Strong short range force.

**Key facts**
1. Range ~ fm.
2. Charge-independent.
3. Spin-dependent.

**Worked example.** Beyond 1 fm weak.

**Common errors.** Treating the nuclear force like an inverse-square force.

> **🧠 Mnemonic — Properties**
> **"Strong Short Same"**
> strong, short-range, charge independent
> *Why it sticks:* triple S.

### 14.5 Radioactivity — alpha, beta and gamma decay

**Definition.** Spontaneous decay: N = N₀e^{−λt}.

**Key facts**
1. T½ = 0.693/λ.
2. α: A−4, Z−2. β⁻: Z+1. γ no change.

**Worked example.** After 3 half-lives 12.5% remains.

**Common errors.** Confusing half-life with mean life (tau = 1/lambda = 1.44 T-half).

> **🧠 Mnemonic — Decay**
> **"Alpha Loses 4 and 2"**
> shifts
> *Why it sticks:* numbers.

### 14.6 Nuclear energy, fission and fusion

**Definition.** Fission splits heavy; fusion joins light.

**Key facts**
1. U-235 ~200 MeV.
2. Chain reaction.
3. Fusion in stars needs high T.

**Worked example.** 1 kg U-235 about 8x10¹³ J.

**Common errors.** Mixing up fission (heavy splits) and fusion (light joins).

> **🧠 Mnemonic — Fission vs fusion**
> **"Fission Splits, Fusion Fuses"**
> definition
> *Why it sticks:* rhyme.

---

## Chapter 15 — Semiconductor Electronics

### 15.1 Classification of metals, conductors and semiconductors

**Definition.** Band theory.

**Key facts**
1. Metals overlap; semiconductors Eg < 3 eV; insulators > 3 eV.
2. Ge 0.7, Si 1.1 eV.

**Worked example.** Si absorbs below 1130 nm.

**Common errors.** Confusing the Fermi level with the band gap.

> **🧠 Mnemonic — Gap**
> **"Insulator Big, Semi Small, Metal None"**
> gap
> *Why it sticks:* order.

### 15.2 Intrinsic and extrinsic semiconductors

**Definition.** Pure vs doped.

**Key facts**
1. n-type: pentavalent donors.
2. p-type: trivalent acceptors.
3. n_e n_h = n_i².

**Worked example.** n_i = 10¹⁶, n_e = 10²²: n_h = 10¹⁰.

**Common errors.** Calling an n-type crystal negatively charged; it is electrically neutral.

> **🧠 Mnemonic — Doping**
> **"Five Gives n, Three Gives p"**
> doping
> *Why it sticks:* numbers.

### 15.3 p-n junction

**Definition.** Depletion layer.

**Key facts**
1. Forward: low R; reverse: high.
2. Barrier 0.3 V Ge, 0.7 V Si.

**Worked example.** Si forward 5 V, 1 kΩ: I = 4.3 mA.

**Common errors.** Reversing the polarity of forward and reverse bias.

> **🧠 Mnemonic — Bias**
> **"Plus to P Forward"**
> forward bias
> *Why it sticks:* simple.

### 15.4 Junction diode as a rectifier

**Definition.** Converts AC to DC.

**Key facts**
1. Half wave f out = f.
2. Full wave 2f.
3. Filter capacitor.

**Worked example.** 50 Hz full wave gives 100 Hz.

**Common errors.** Forgetting that a full-wave rectifier doubles the ripple frequency.

> **🧠 Mnemonic — Rectifier**
> **"Full Doubles"**
> 2f
> *Why it sticks:* Full wave: both half-cycles used, so twice the frequency.

### 15.5 Special-purpose diodes (Zener, LED, photodiode, solar cell)

**Definition.** Variants.

**Key facts**
1. Zener reverse breakdown regulator.
2. LED forward emits.
3. Photodiode reverse detects.
4. Solar cell no bias.

**Worked example.** Zener 5.1 V from 9 V: R = 3.9/10 mA = 390 Ω.

**Common errors.** Mixing up the bias conditions of the Zener, LED and photodiode.

> **🧠 Mnemonic — Bias modes**
> **"Zener Reverse, LED Forward, Photo Reverse, Solar None"**
> modes
> *Why it sticks:* list.

### 15.6 Junction transistor

**Definition.** npn/pnp.

**Key facts**
1. I_E = I_B + I_C.
2. β = I_C/I_B, α = I_C/I_E.

**Worked example.** I_B = 20 μA, β = 100: I_C = 2 mA.

**Common errors.** Thinking the base is thick; it is thin and lightly doped.

> **🧠 Mnemonic — Terminals**
> **"Emitter Emits, Collector Collects"**
> roles
> *Why it sticks:* naming.

### 15.7 Logic gates

**Definition.** Digital circuits.

**Key facts**
1. OR, AND, NOT, NAND, NOR universal.
2. XOR.

**Worked example.** NAND(1,1)=0.

**Common errors.** Mixing up the truth tables of NAND and NOR.

> **🧠 Mnemonic — Universal**
> **"Nand Nor Are Universal"**
> gates
> *Why it sticks:* simple.

### 15.8 Integrated circuits

**Definition.** Many components on chip.

**Key facts**
1. SSI, MSI, LSI, VLSI.
2. Silicon wafer.

**Worked example.** VLSI has >10⁵ components.

**Common errors.** Mixing up the SSI to VLSI scales.

> **🧠 Mnemonic — Scale**
> **"Small Medium Large Very"**
> SSI MSI LSI VLSI
> *Why it sticks:* sizes.

---

## Chapter 16 — Communication Systems

> ⚠️ Unverified — retention of this chapter in BIEAP 2026-27 not confirmed.

### 16.1 Elements of a communication system

**Definition.** Transmitter, channel, receiver.

**Key facts**
1. Message, transducer.
2. Noise.

**Worked example.** Telephone.

**Common errors.** Skipping the channel or noise when drawing the block diagram.

> **🧠 Mnemonic — Elements**
> **"TCR"**
> Transmitter Channel Receiver
> *Why it sticks:* Three boxes: send, carry, receive.

### 16.2 Basic terminology

**Definition.** Signal, noise, attenuation, amplification, range, bandwidth, repeater.

**Key facts**
1. Analog/digital.

**Worked example.** Repeater.

**Common errors.** Mixing up attenuation (loss) and amplification (gain).

> **🧠 Mnemonic — Terms**
> **"SNARB"**
> Signal Noise Attenuation Range Bandwidth
> *Why it sticks:* word.

### 16.3 Bandwidth of signals and of transmission media

**Definition.** Frequency range.

**Key facts**
1. Speech 300–3100 Hz.
2. TV 6 MHz.
3. Coaxial, optical fibre.

**Worked example.** 4.2 MHz.

**Common errors.** Mixing the bandwidth of speech and video signals.

> **🧠 Mnemonic — Bandwidth**
> **"Speech 3K, TV 6M"**
> numbers
> *Why it sticks:* rhyme.

### 16.4 Propagation of electromagnetic waves

**Definition.** Ground, sky, space waves.

**Key facts**
1. Ground < 2 MHz.
2. Sky 3–30 MHz.
3. d = √(2Rh).

**Worked example.** h = 100 m: d = 35.7 km.

**Common errors.** Mixing up which wave mode suits which frequency range.

> **🧠 Mnemonic — Modes**
> **"Ground Low, Sky Mid, Space High"**
> frequency
> *Why it sticks:* ladder.

### 16.5 Need for modulation

**Definition.** Impress message on carrier.

**Key facts**
1. Antenna size ~λ/4.
2. Avoid interference.

**Worked example.** 1 kHz: λ/4 = 75 km.

**Common errors.** Forgetting that practical antenna length is about lambda/4 and so impractical for audio.

> **🧠 Mnemonic — Need**
> **"Size, Power, Mix-up"**
> reasons
> *Why it sticks:* Reasons to modulate: size, power, separation of stations.

### 16.6 Amplitude modulation

**Definition.** Amplitude of carrier varies with message.

**Key facts**
1. m = A_m/A_c.
2. Sidebands f_c ± f_m.
3. Bandwidth 2f_m.

**Worked example.** A_m = 4, A_c = 5: m = 0.8.

**Common errors.** Allowing modulation index greater than 1, which causes distortion.

> **🧠 Mnemonic — AM**
> **"Carrier Plus Minus Message"**
> f_c ± f_m
> *Why it sticks:* phrase.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Transverse vs longitudinal | TP-LP | T — Transverse: crest/trough ; P — Perpendicular vibration ; L — Longitudinal: compression/rarefaction ; P — Parallel vibration |
| 2 | Sign of travelling wave | Minus goes Plus | kx − ωt — minus between the terms ; Travels towards +x ; kx + ωt — plus between terms travels towards −x |
| 3 | Speed formulas | TeMp Yields Big Gamma | T/μ — string ; Y/ρ — solid ; B/ρ — liquid ; γP/ρ — gas |
| 4 | Interference conditions | Even Constructs, Odd Destroys | Even multiples of π (or λ/2 path) — constructive ; Odd multiples — destructive |
| 5 | Reflection phase | Fixed Flips, Free Follows | Fixed end — phase flips by π ; Free end — wave follows with no change |
| 6 | Pipes | Open is Overflowing, Closed is Choosy | Open pipe — all harmonics ; Closed pipe — only odd harmonics |
| 7 | Wax and File | Wax Weakens, File Fastens | Wax — frequency decreases ; File — frequency increases |
| 8 | Doppler signs | Observer Over, Source Sub | Observer toward source — add v_o in numerator ; Source toward observer — subtract v_s in denominator |
| 9 | Sign convention | Pole Origin, Right Positive | Origin at pole ; Right of pole (along incident light) positive ; Upward heights positive |
| 10 | Bending direction | Rare to Dense, Toward Normal | Rare → dense: bends toward normal ; Dense → rare: bends away |
| 11 | TIR conditions | DRIC | D — Dense to ; R — Rare medium ; I — Incidence greater than ; C — Critical angle |
| 12 | Mirror vs lens | Mirror Plus, Lens Minus | Mirror: 1/v + 1/u ; Lens: 1/v − 1/u |
| 13 | Lens-maker | N-Minus-One Times Difference | (n − 1) times ; (1/R₁ − 1/R₂) |
| 14 | Prism relations | Delta is I-E-Away | δ = i + e − A ; Plus symmetric minimum when i = e |
| 15 | Spectrum order | VIBGYOR | V — Violet, I — Indigo, B — Blue, G — Green, Y — Yellow, O — Orange, R — Red |
| 16 | Rainbow order | Primary Red On Top | Primary bow — red outer edge ; Secondary — violet outer edge |
| 17 | Lens roles | Micro Objective Small, Telescope Objective Tall | Microscope objective: small f ; Telescope objective: large f |
| 18 | Huygens steps | Point, Wavelet, Envelope | Point — each wavefront point ; Wavelet — emits secondary wavelets ; Envelope — tangent surface = new front |
| 19 | What changes | Frequency Fixed, Speed and Wavelength Slip | f — fixed ; v and λ — change together |
| 20 | Max/min | Sum Square, Difference Square | I_max = (√I₁+√I₂)² ; I_min = (√I₁−√I₂)² |
| 21 | Fringe width | Lambda D over d | β = λD/d |
| 22 | Single slit | a Sin Theta Equals n Lambda — Dark | a sinθ = nλ gives dark fringes |
| 23 | Polarisation laws | Malus Squares Cosine, Brewster Tans n | I = I₀cos²θ ; tan i_p = n |
| 24 | Properties | QCA | Q — Quantised ; C — Conserved ; A — Additive |
| 25 | Examples | Metals Move, Glass Gets Stuck | Metals — conductors ; Glass, rubber — insulators |
| 26 | Induction order | Near, Earth, Cut, Take | Near — bring rod near ; Earth — ground ; Cut — remove ground ; Take — take rod away |
| 27 | Charge properties | ACQ | A — Additive ; C — Conserved ; Q — Quantised |
| 28 | Coulomb | K Q Q over R Square | F = kq₁q₂/r² |
| 29 | Vector sum | Pairs, Components, Add | Pairs — one pair at a time ; Components — resolve ; Add — vector addition |
| 30 | Field line rules | Out Plus, In Minus, Never Cross | Leave + charges; enter − charges; never intersect |
| 31 | Axial vs equatorial | Axis Twice | Axial: 2kp/r³; Equatorial: kp/r³ |
| 32 | Densities | Line Lambda, Surface Sigma, Volume Rho | λ, σ, ρ for 1D, 2D, 3D |
| 33 | Gauss shapes | Sphere, Line, Sheet | Spherical, Cylindrical (line), Planar (sheet) symmetries |
| 34 | V and E | E is Minus Slope of V | E = −dV/dx |
| 35 | Dipole potential | Equator Zero | V = 0 on equatorial plane |
| 36 | Equipotential | Perpendicular, No Work, No Cross | E ⟂ surface; W = 0; surfaces never intersect |
| 37 | Pair energy | Every Pair Counts Once | Sum over distinct pairs only |
| 38 | Conductor facts | Zero Inside, Surface Sigma | E = 0 inside; E = σ/ε₀ at surface |
| 39 | Dielectric | Dielectric Dilutes | Field reduced by factor K |
| 40 | Capacitance | Area Up, Distance Down | C increases with A, decreases with d |
| 41 | Capacitor combos | Capacitors Contrary to Resistors | Series — reciprocals; parallel — sum |
| 42 | Energy forms | Half C V Squared | U = ½CV² = Q²/2C = ½QV |
| 43 | Parts | Belt, Comb, Sphere | Belt carries; combs spray/collect; sphere stores |
| 44 | Current | I Equals Charge over Time | I = q/t |
| 45 | n e A v | Nice Electric Area Velocity | I = n e A v_d |
| 46 | Triangle | VIR | V on top; I and R below |
| 47 | Temperature | Metals Mount, Semis Slide | Metals: ρ rises; semiconductors: falls |
| 48 | Power forms | VI, I-Square-R, V-Square-over-R | P = VI = I²R = V²/R |
| 49 | Product over sum | Parallel is Product over Sum | R = R₁R₂/(R₁+R₂) |
| 50 | Terminal voltage | Emf Eats Ir | V = ε − Ir |
| 51 | Series vs parallel cells | Series Sum emf, Parallel Pools r | Series adds emf; parallel divides r |
| 52 | Kirchhoff | Junction Charge, Loop Energy | KCL → charge; KVL → energy |
| 53 | Balance | P over Q Equals R over S | P/Q = R/S |
| 54 | Metre bridge | Known Left Unknown Remaining | S = R(100−l)/l |
| 55 | Potentiometer | Balance Lengths Beat Volts | ε ∝ l |
| 56 | Fleming's left hand | FBI | F — Force (thumb) ; B — Field (forefinger) ; I — Current (middle) |
| 57 | Radius | MV over QB | r = mv/qB |
| 58 | Cyclotron | Electric Accelerates, Magnetic Bends | E gives energy; B turns path |
| 59 | Biot-Savart | Idl Sine over R Square | dB ∝ I dl sinθ / r² |
| 60 | Loop centre | Mu I Over 2R | B = μ₀I/2R |
| 61 | Ampère | Loop Integral Equals Mu Times Enclosed | ∮B·dl = μ₀I |
| 62 | Solenoid | Mu n I | B = μ₀nI |
| 63 | Direction | Same Sticks, Opposite Opposes | Same direction attract |
| 64 | Torque | NIAB Sine | τ = NIAB sinθ |
| 65 | Dipole moment | Current Times Area | m = IA |
| 66 | Conversions | Ammeter Shunts, Voltmeter Series | Ammeter parallel resistor; voltmeter series resistor |
| 67 | Magnet fields | Axis Doubles | Axial = 2 x equatorial |
| 68 | Loops | Closed Loops Always | B-lines close |
| 69 | Zero flux | No Monopole, No Flux | ∮B·dA = 0 |
| 70 | Elements | DDH | D — Declination, D — Dip, H — Horizontal |
| 71 | Relation | Mu Naught H Plus M | B = μ₀(H+M) |
| 72 | Classes | Dia Drives away, Para Pulls, Ferro Fixes | Dia repels; para weakly attracts; ferro strongly attracts |
| 73 | Materials | Steel Stays, Soft Switches | Steel — permanent; soft iron — electromagnet |
| 74 | Induction | Change Creates Current | flux change induces emf |
| 75 | Flux | BA Cos | Φ = BA cosθ |
| 76 | Faraday | Emf Equals Minus N dPhi dt | ε = −N dΦ/dt |
| 77 | Lenz | Lenz Lazy | opposes change |
| 78 | Motional | B L V | ε = Blv |
| 79 | Eddy | Laminate to Limit | lamination reduces eddy |
| 80 | Inductance | L Squares n | L ∝ n² |
| 81 | Generator | NBA Omega | ε₀ = NBAω |
| 82 | CIVIL | CIVIL | C: I leads V ; L: V leads I |
| 83 | Phasor | Anticlockwise Ahead | leading phasor is ahead anticlockwise |
| 84 | Resonance | Z Equals R | At resonance Z = R |
| 85 | Power factor | Cos is R over Z | cosφ = R/Z |
| 86 | Analogy | L is Mass, 1/C is Spring | L ↔ m; 1/C ↔ k |
| 87 | Transformer | Step-up More Secondary | Ns > Np |
| 88 | Displacement | Changing E Equals Current | changing E acts as current |
| 89 | EM wave | E B Perpendicular, Speed c | E ⟂ B ⟂ direction |
| 90 | Spectrum | Raj Might Invite Very Unusual Xerox Guests | Radio, Microwave, Infrared, Visible, UV, X-ray, Gamma |
| 91 | Emission types | Thermal, Field, Photo | three types |
| 92 | Findings | Threshold, Instant, Intensity | findings |
| 93 | Failures | KTD | K, Threshold, Delay |
| 94 | Einstein | Energy In = Cost + Kinetic | hf = φ + K |
| 95 | Photon | E h f, P h over lambda | formulas |
| 96 | de Broglie | Lambda Equals h over p | λ = h/p |
| 97 | D-G | 54 and 50 | 54 V, 50° |
| 98 | Observations | Most Pass, Few Bend, Rare Rebound | observation |
| 99 | Series | Lazy Bears Play Beautiful Harmonica | Lyman, Balmer, Paschen, Brackett, Pfund |
| 100 | Bohr | r n-squared, E 1 over n-squared | scaling |
| 101 | Regions | LUV BVis PIR | Lyman UV; Balmer visible; Paschen IR |
| 102 | Standing | Circumference Counts Wavelengths | 2πr = nλ |
| 103 | Types | Iso-TOPE same proton, BAR same A, TONE same neutron | isotope/isobar/isotone |
| 104 | Radius | R Naught Cube Root A | formula |
| 105 | Binding | Mass Missing Makes Energy | Δm |
| 106 | Properties | Strong Short Same | strong, short-range, charge independent |
| 107 | Decay | Alpha Loses 4 and 2 | shifts |
| 108 | Fission vs fusion | Fission Splits, Fusion Fuses | definition |
| 109 | Gap | Insulator Big, Semi Small, Metal None | gap |
| 110 | Doping | Five Gives n, Three Gives p | doping |
| 111 | Bias | Plus to P Forward | forward bias |
| 112 | Rectifier | Full Doubles | 2f |
| 113 | Bias modes | Zener Reverse, LED Forward, Photo Reverse, Solar None | modes |
| 114 | Terminals | Emitter Emits, Collector Collects | roles |
| 115 | Universal | Nand Nor Are Universal | gates |
| 116 | Scale | Small Medium Large Very | SSI MSI LSI VLSI |
| 117 | Elements | TCR | Transmitter Channel Receiver |
| 118 | Terms | SNARB | Signal Noise Attenuation Range Bandwidth |
| 119 | Bandwidth | Speech 3K, TV 6M | numbers |
| 120 | Modes | Ground Low, Sky Mid, Space High | frequency |
| 121 | Need | Size, Power, Mix-up | reasons |
| 122 | AM | Carrier Plus Minus Message | f_c ± f_m |

---

## Sources

- Parent syllabus: `../AP_Class-12_Science-PCM.md` (section 3.3) and `../AP_Class-12_Science-PCB.md`.
- Physics — Intermediate Second Year, Telugu Akademi (BIEAP); NCERT Physics Part I & II, Class 12.
