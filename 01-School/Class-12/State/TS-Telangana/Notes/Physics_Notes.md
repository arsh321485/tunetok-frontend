---
notes_for: school|TS|Class-12|Science-PCM
board: TGBIE (Telangana State Board of Intermediate Education)
level: Class 12 / Intermediate Second Year (Senior Secondary / Board)
subject: Physics (Physics-II)
textbook: Telugu Akademi Intermediate Physics Second Year
session: 2026-27
mnemonic_count: 35
last_written: 2026-10-20
---

# Telangana (TGBIE) Class 12 — Physics (Physics-II): Complete Study Notes

*Based on the syllabus in `../TS_Class-12_Science-PCM.md` (section 4.3) · Textbook: Telugu Akademi Intermediate Physics Second Year*

## How to use these notes

Sixteen chapters follow the syllabus order; every section named in the syllabus has its own `###` heading with Definition, Key facts, Rules/formulas (plain text), a worked example, Common errors and, wherever there is a list or sequence, a decoded 🧠 mnemonic. All mnemonics are gathered in the **§ Mnemonics Master List** at the end. Formulas are written in plain text (e.g. `F = k q1 q2 / r^2`); `^` means power, `sqrt` is square root. Use g = 9.8 m/s^2 and other constants as stated in the examples unless your question says otherwise.

> ⚠️ Unverified — The sixteen-chapter structure and section list come from the TGBIE Physics-II syllabus text headed "w.e.f. 2013-14"; this is the syllabus of record, not confirmed as the 2026-27 revision. The board's unit-wise weightage blueprint could not be read, so no marks weightage is stated. The prescribed practical list was not retrieved and is not covered. The source numbering has two transcription artefacts (Chapter 8 "8.8" for "8.5"; Chapter 10 "10.8" twice); these notes number sections in plain sequence.

---

## Chapter 1 — Waves

### 1.1 Introduction

**Definition.** A **wave** is a disturbance that transfers energy and momentum from one point to another through a medium (or through space for electromagnetic waves) without net transport of matter.

**Key facts**
1. Mechanical waves need a medium (elastic and inertial properties); light does not.
2. Particles of the medium oscillate about mean positions; only the disturbance travels.
3. Classes: mechanical, electromagnetic, matter waves.

**Rules / formulas**
Wave speed v = nu × lambda (frequency × wavelength); period T = 1/nu.

**Worked example.** A source of frequency 500 Hz makes waves of wavelength 0.68 m. v = 500 × 0.68 = 340 m/s.

**Common errors.** Thinking that the medium moves along with the wave; confusing particle velocity (changes with phase) with wave velocity (constant for the medium).

### 1.2 Transverse and longitudinal waves

**Definition.** In a **transverse wave** the particles vibrate perpendicular to the direction of propagation; in a **longitudinal wave** they vibrate parallel to it.

**Key facts**
1. Transverse: crests and troughs; possible in solids and on liquid surfaces (and strings); light is transverse.
2. Longitudinal: compressions and rarefactions; sound in air/fluids is longitudinal; fluids cannot support transverse mechanical waves because they lack shear modulus.
3. Both can be progressive (travelling) or stationary.

**Rules / formulas**
Transverse on a string: v = sqrt(T/mu), T = tension, mu = mass per unit length.
Longitudinal in a fluid: v = sqrt(B/rho); in a solid rod: v = sqrt(Y/rho). Ideal gas (Laplace): v = sqrt(gamma P / rho).

**Worked example.** String of mu = 0.01 kg/m under T = 100 N: v = sqrt(100/0.01) = 100 m/s.

**Common errors.** Using Newton's isothermal formula for sound in air (gives 280 m/s); Laplace's adiabatic form gives ~331 m/s at 0 deg C. Doubling tension does not double speed (v is proportional to sqrt T).

> **🧠 Mnemonic — Transverse vs longitudinal**
> **TRANSVERSE = "T for Top-and-bottom, L for Along"**
> T — Transverse: vibration at a Tangle (right angle) to travel
> L — Longitudinal: vibration Lies along the line of travel
> *Why it sticks:* the letter L looks like a line along the path; T looks like a cross.

### 1.3 Displacement relation in a progressive wave

**Definition.** A **progressive wave** moving along +x has displacement y(x,t) = a sin(kx - omega t + phi) at position x and time t.

**Key facts**
1. a = amplitude, k = 2 pi / lambda = angular wave number, omega = 2 pi nu = angular frequency.
2. Speed v = omega / k = nu lambda.
3. A wave travelling in -x direction: y = a sin(kx + omega t).
4. Phase difference between two points separated by dx: delta phi = k dx = 2 pi dx / lambda.

**Rules / formulas**
y = a sin(omega t - kx); particle velocity = dy/dt = a omega cos(omega t - kx); maximum particle speed = a omega.

**Worked example.** y = 0.02 sin(100 t - 5 x) in SI units. omega = 100, k = 5; v = 100/5 = 20 m/s; lambda = 2 pi/5 = 1.26 m; frequency = 100/(2 pi) = 15.9 Hz.

**Common errors.** Sign of kx: (omega t - kx) is +x travel. Taking wave speed as a omega (that is the maximum particle speed).

### 1.4 The speed of a travelling wave

**Definition.** The **speed of a wave** is the distance the wave pattern (a given phase) moves per unit time, fixed by the elastic and inertial properties of the medium.

**Key facts**
1. String: v = sqrt(T/mu). Gas: v = sqrt(gamma P/rho) = sqrt(gamma R T/M).
2. Speed of sound in air rises about 0.61 m/s for each 1 deg C rise; proportional to sqrt(absolute T).
3. Independent of pressure at constant temperature (P/rho constant); humidity raises speed slightly.
4. Independent of frequency and amplitude in a non-dispersive medium.

**Rules / formulas**
v_t / v_0 = sqrt(T_t / T_0) with temperatures in kelvin.

**Worked example.** Speed of sound at 27 deg C (300 K) if it is 332 m/s at 0 deg C (273 K): v = 332 × sqrt(300/273) = 332 × 1.048 = 348 m/s.

**Common errors.** Using Celsius in the ratio; expecting speed to change with atmospheric pressure alone.

### 1.5 The principle of superposition of waves

**Definition.** **Superposition principle:** when two or more waves overlap in a medium, the resultant displacement at any point is the algebraic (vector) sum of the displacements due to each wave separately.

**Key facts**
1. Valid for small amplitudes (linear media).
2. Waves pass through each other unchanged.
3. Gives interference, standing waves and beats.
4. Two equal-amplitude waves a, phase difference phi: resultant amplitude = 2a cos(phi/2).

**Rules / formulas**
Constructive: phi = 2 n pi (path difference n lambda). Destructive: phi = (2n+1) pi (path difference (n + 1/2) lambda).
Standing wave on a string of length L: fixed both ends nu_n = n v / 2L (n = 1,2,3...); node-to-node distance = lambda/2.
Open pipe: nu_n = n v / 2L (all harmonics); closed pipe: nu_n = (2n-1) v / 4L (odd harmonics only).

**Worked example.** Closed pipe of 0.85 m, v = 340 m/s: fundamental = 340/(4×0.85) = 100 Hz; next = 300 Hz.

**Common errors.** Saying a closed pipe has all harmonics; forgetting that the open end is an antinode and closed end a node (for displacement).

> **🧠 Mnemonic — Pipe harmonics**
> **"OPEN = ALL, CLOSED = ODD"**
> O — Open pipe: All harmonics (1f, 2f, 3f...)
> C — Closed pipe: Odd harmonics only (1f, 3f, 5f...)
> *Why it sticks:* closed has a "lock" on one end, so it permits only half the choices.

### 1.6 Reflection of waves

**Definition.** **Reflection** is the turning back of a wave at a boundary between two media.

**Key facts**
1. Reflection from a rigid (fixed) end: phase change of pi (crest returns as trough); a node forms at the boundary.
2. Reflection from a free end: no phase change; antinode at the boundary.
3. Incident and reflected waves superpose to form stationary (standing) waves.
4. Standing wave: nodes have zero amplitude, antinodes maximum 2a; no energy transport.

**Rules / formulas**
Standing wave: y = 2a sin(kx) cos(omega t). Nodes at x = n lambda/2, antinodes at x = (n + 1/2) lambda/2.

**Worked example.** String 1 m fixed at both ends, v = 200 m/s: fundamental lambda = 2 m, nu = 100 Hz; harmonics 200, 300 Hz...

**Common errors.** Saying nodes are points where there is zero energy motion at all times *and* energy flows through them; in a standing wave energy does not travel.

### 1.7 Beats

**Definition.** **Beats** are the periodic waxing and waning of loudness heard when two sound waves of nearly equal frequencies superpose.

**Key facts**
1. Beat frequency = |nu1 - nu2| (beats per second).
2. Human ear can distinguish beats up to about 10 per second.
3. Used to tune musical instruments.
4. Loading (wax) a tuning fork lowers its frequency; filing raises it.

**Rules / formulas**
y = 2a cos(pi (nu1 - nu2) t) sin(pi (nu1 + nu2) t). Intensity maximum when |cos| = 1; beat period = 1/|nu1 - nu2|.

**Worked example.** A 256 Hz fork gives 4 beats/s with an unknown fork, so the unknown is 252 or 260 Hz. On loading (waxing) the unknown its frequency falls. If the beats then drop to 2, the unknown must have been 260 Hz (260 falls towards 258, giving 2 beats); if it had been 252 the beats would have increased.

**Common errors.** Taking the sum of frequencies as the beat frequency; reversing the effect of loading/filing.

> **🧠 Mnemonic — Loading/filing and beats**
> **"WAX the fork, it Weakens (lower) the pitch; FILE it, the pitch Flies up"**
> W — Wax/loading — Weaker (lower) frequency
> F — Filing — Frequency rises
> *Why it sticks:* wax adds weight (slows), filing removes it (speeds).

### 1.8 The Doppler effect

**Definition.** The **Doppler effect** is the apparent change in the frequency of a wave heard by an observer due to relative motion between source and observer.

**Key facts**
1. Source towards observer: frequency rises; away: falls.
2. Applies to sound; for light only relative velocity matters (and is small compared with c, nu'/nu ~ 1 - v/c).
3. Medium at rest assumed for the sound formulas below.

**Rules / formulas**
nu' = nu (v + vo) / (v - vs), taking velocity direction from observer to source as positive: observer moving towards source: +vo; source moving towards observer: -vs in the denominator. v = speed of sound.
Reverse (away) signs for receding motion. Wind modifies v (only if specified).

**Worked example.** Siren 400 Hz, source moves at 20 m/s towards a stationary observer (v = 340): nu' = 400 × 340/(340 - 20) = 425 Hz. Receding: 400 × 340/360 = 377.8 Hz.

**Common errors.** Reversing the signs (numerator for observer, denominator for source); using source velocity in the numerator.

> **🧠 Mnemonic — Doppler signs**
> **"Observer On top, Source Below"**
> O — Observer velocity goes in numerator (+ if towards)
> S — Source velocity goes in denominator (- if towards)
> *Why it sticks:* a fraction has one "top" and one "bottom"; observer is on top.

---

## Chapter 2 — Ray Optics and Optical Instruments

### 2.1 Introduction

**Definition.** **Ray optics (geometrical optics)** treats light as straight-line rays, valid when the sizes of objects/apertures are much larger than the wavelength.

**Key facts**
1. Speed of light in vacuum c = 3 × 10^8 m/s.
2. Laws of reflection and refraction govern ray behaviour.
3. Sign convention (Cartesian): distances measured from the pole/optical centre; along incident light positive.

**Rules / formulas**
Refractive index n = c/v; for small wavelengths ray optics breaks down into wave effects (Chapter 3).

**Worked example.** Glass n = 1.5: v = 3×10^8/1.5 = 2×10^8 m/s.

**Common errors.** Mixing sign conventions; applying ray optics to slits comparable with wavelength.

### 2.2 Reflection of light by spherical mirrors

**Definition.** A **spherical mirror** is a part of a reflecting spherical surface; concave converges, convex diverges parallel rays.

**Key facts**
1. Focal length f = R/2; focus is on the reflecting side for concave.
2. Magnification m = h'/h = -v/u.
3. Convex mirror always forms a virtual, erect, diminished image.
4. Concave mirror: object beyond C gives real, inverted, diminished image; between F and P gives virtual, erect, enlarged image.

**Rules / formulas**
Mirror equation: 1/v + 1/u = 1/f (Cartesian sign convention: u negative for real object, f negative for concave).

**Worked example.** Concave mirror f = -10 cm, object at u = -30 cm. 1/v = 1/f - 1/u = -1/10 + 1/30 = -2/30, v = -15 cm (real); m = -v/u = -(-15)/(-30) = -0.5 (inverted, half size).

**Common errors.** Forgetting the sign of f for concave; treating the paraxial formula as valid for wide apertures (spherical aberration).

> **🧠 Mnemonic — Cartesian sign convention**
> **"Right is Right, Left is Lost" (RL)**
> R — Right of the pole (direction of incident light): positive distances
> L — Left of the pole: negative distances; heights upward positive
> *Why it sticks:* light travels left to right, so distances along it count positive.

### 2.3 Refraction

**Definition.** **Refraction** is the bending of light at the boundary of two media due to a change of speed.

**Key facts**
1. Snell's law: n1 sin i = n2 sin r.
2. Light going into a denser medium bends towards the normal.
3. Frequency is unchanged; speed and wavelength change (lambda in medium = lambda0/n).
4. Apparent depth = real depth / n (normal viewing).
5. Lateral shift in a slab = t sin(i - r)/cos r.

**Rules / formulas**
n21 = n2/n1 = v1/v2. Real/apparent depth = n.

**Worked example.** A coin at 6 cm in water (n = 4/3) appears at 6/(4/3) = 4.5 cm.

**Common errors.** Taking apparent depth = n × real depth; saying frequency changes in the new medium.

### 2.4 Total internal reflection

**Definition.** **Total internal reflection (TIR)** occurs when light travelling in a denser medium strikes the boundary with a rarer medium at an angle greater than the critical angle, and is entirely reflected.

**Key facts**
1. Conditions: dense to rare; angle of incidence i > critical angle ic.
2. sin ic = n_rare / n_dense = 1/n (for medium in air).
3. Applications: optical fibres, prisms in binoculars, sparkle of diamond (ic ~ 24.4 deg for n = 2.42), mirages.
4. Optical fibre: core of higher index, cladding of lower index.

**Rules / formulas**
sin ic = 1/n. Fibre acceptance requires angle at core-cladding > ic.

**Worked example.** Glass n = 1.5: sin ic = 0.667, ic = 41.8 deg.

**Common errors.** Claiming TIR when light goes rare to dense; mixing up which medium is denser.

> **🧠 Mnemonic — TIR conditions**
> **"D-R-G"**
> D — from Dense medium
> R — to Rarer medium
> G — Greater than critical angle
> *Why it sticks:* "Dr G" has to be greater than critical.

### 2.5 Refraction at spherical surfaces and by lenses

**Definition.** A **lens** is a transparent medium bounded by two curved surfaces; a convex lens converges, a concave lens diverges parallel light.

**Key facts**
1. Single spherical surface: n2/v - n1/u = (n2 - n1)/R.
2. Thin lens maker's formula: 1/f = (n - 1)(1/R1 - 1/R2).
3. Lens formula: 1/v - 1/u = 1/f.
4. Magnification m = v/u.
5. Power P = 1/f (f in metres) in dioptres (D); thin lenses in contact: P = P1 + P2, 1/f = 1/f1 + 1/f2.
6. Convex lens f positive, concave f negative.

**Rules / formulas**
Lens in medium: 1/f = (n_lens/n_medium - 1)(1/R1 - 1/R2).

**Worked example.** Convex lens f = 20 cm, object at u = -30 cm: 1/v = 1/20 - 1/30 = 1/60; v = +60 cm; m = 60/(-30) = -2 (real, inverted, twice).

**Common errors.** Using the mirror equation sign (1/v + 1/u) for lenses; using f in cm for power (convert to m).

### 2.6 Refraction through a prism

**Definition.** A **prism** is a transparent medium bounded by two plane faces inclined at an angle A (angle of prism).

**Key facts**
1. Deviation delta = i + e - A.
2. Minimum deviation: i = e, r1 = r2 = A/2.
3. At minimum deviation the ray passes parallel to the base inside an isosceles prism.
4. For thin prism (small A): delta = (n - 1) A.

**Rules / formulas**
n = sin((A + delta_m)/2) / sin(A/2).

**Worked example.** Prism A = 60 deg, delta_m = 30 deg: n = sin 45 / sin 30 = 0.707/0.5 = 1.414.

**Common errors.** Applying delta = (n - 1)A to large-angle prisms; forgetting that minimum deviation is symmetric.

### 2.7 Dispersion by a prism

**Definition.** **Dispersion** is the splitting of white light into its constituent colours because refractive index varies with wavelength.

**Key facts**
1. Violet deviates most, red least (n_violet > n_red; Cauchy: n = A + B/lambda^2).
2. Angular dispersion = delta_v - delta_r = (n_v - n_r) A (thin prism).
3. Dispersive power omega = (n_v - n_r)/(n_y - 1).
4. In vacuum all colours travel at c; in a medium red travels fastest.
5. Achromatic combination: omega1/f1 + omega2/f2 = 0.

**Rules / formulas**
omega = (n_v - n_r) / (n_mean - 1); n_mean for yellow.

**Worked example.** n_v = 1.532, n_r = 1.514, n_y = 1.522: omega = 0.018/0.522 = 0.0345.

**Common errors.** Saying red bends more; thinking prism "adds" colours - it only separates them.

> **🧠 Mnemonic — Colour order of the spectrum**
> **VIBGYOR**
> V — Violet
> I — Indigo
> B — Blue
> G — Green
> Y — Yellow
> O — Orange
> R — Red
> *Why it sticks:* read from the most-deviated (violet) end to the least (red); reverse for wavelength order.

### 2.8 Some natural phenomena due to sunlight

**Definition.** Natural phenomena like the **rainbow, scattering (blue sky, red sunset) and atmospheric refraction** arise from refraction, dispersion, reflection and scattering of sunlight.

**Key facts**
1. Rainbow: refraction + dispersion + internal reflection in water drops; primary bow has one internal reflection (red outside, violet inside; angular radius ~42 deg red, ~40 deg violet); secondary bow has two reflections (colours reversed, ~51 deg to 54 deg).
2. Rayleigh scattering: intensity proportional to 1/lambda^4 - blue scatters more, so sky is blue; sunrise/sunset red as blue is scattered out along the long path.
3. Clouds white: scatterers comparable to wavelength scatter all colours.
4. Atmospheric refraction makes the Sun visible about 2 minutes before actual sunrise and after sunset, and flattens the apparent disc.

**Rules / formulas**
Rayleigh: I_scattered proportional to 1/lambda^4.

**Worked example.** Ratio of scattering of 400 nm to 700 nm light: (700/400)^4 = 1.75^4 = 9.4.

**Common errors.** Saying the sky is blue due to reflection of the sea; placing the rainbow colours inverted in the primary bow.

### 2.9 Optical instruments

**Definition.** **Optical instruments** (eye, simple and compound microscope, telescopes) form or magnify images to aid vision.

**Key facts**
1. Eye: least distance of distinct vision D = 25 cm; defects - myopia (corrected by concave lens), hypermetropia (convex lens), presbyopia (bifocal), astigmatism (cylindrical lens).
2. Simple microscope: m = 1 + D/f (image at D); m = D/f (image at infinity).
3. Compound microscope: m = (v_o/u_o)(1 + D/f_e); at normal adjustment m = (L/f_o)(D/f_e), L = tube length.
4. Astronomical telescope (normal adjustment): m = f_o/f_e, tube length f_o + f_e; (near point final image) m = (f_o/f_e)(1 + f_e/D).
5. Reflecting telescope: mirror objective - no chromatic aberration, larger aperture, lighter.
6. Resolving power of telescope depends on aperture: higher with larger diameter.

**Rules / formulas**
Power of correcting lens = 1/f (dioptre).

**Worked example.** Telescope f_o = 100 cm, f_e = 5 cm: m = 20, length = 105 cm.

**Common errors.** Applying 1 + D/f when the image is at infinity; ignoring sign (microscope images are inverted).

> **🧠 Mnemonic — Eye defects**
> **"MY CONCAVE, HYPER CONVEX"**
> M — Myopia (short-sight): Concave lens
> H — Hypermetropia (long-sight): Convex lens
> *Why it sticks:* "My-O-pia" - "my eyes (near) see, far is blurred" - concave spreads the rays back.

---

## Chapter 3 — Wave Optics

### 3.1 Introduction

**Definition.** **Wave optics** treats light as a wave to explain interference, diffraction and polarisation, which ray optics cannot.

**Key facts**
1. Wavelength of visible light ~400-750 nm.
2. Newton's corpuscular theory failed on speed in water; Huygens' wave theory predicted v_water < v_air (confirmed by Foucault).
3. Maxwell showed light is an electromagnetic wave; Young showed interference.

**Rules / formulas**
Wavefront: locus of points in same phase; for point source - spherical; for distant source - plane.

**Worked example.** 589 nm light enters glass n = 1.5: lambda = 589/1.5 = 393 nm.

**Common errors.** Believing wavelength is unchanged in a medium.

### 3.2 Huygens' principle

**Definition.** **Huygens' principle:** every point on a wavefront acts as a source of secondary wavelets; the new wavefront is the forward envelope (tangential surface) of the wavelets after time t.

**Key facts**
1. Secondary wavelets travel with the speed of the wave.
2. Backward wavefront is ignored (explained later by Fresnel).
3. Rays are perpendicular to the wavefront.
4. Explains reflection, refraction and diffraction.

**Rules / formulas**
Radius of wavelet after time t = v t.

**Worked example.** Wave speed 3×10^8 m/s; after 10^-8 s wavelet radius = 3 m.

**Common errors.** Drawing wavelets with different radii in the same medium; including a backward envelope.

### 3.3 Refraction and reflection of plane waves using Huygens' principle

**Definition.** Using wavelets one derives the **laws of reflection and refraction** for a plane wavefront at a plane interface.

**Key facts**
1. Reflection: angle of incidence i = angle of reflection r.
2. Refraction: sin i / sin r = v1/v2 = n2/n1 (Snell's law).
3. In a denser medium the wave slows, so the wavefront bends towards the normal.
4. Frequency unchanged; wavelength changes.
5. Prism/lens: delay is greater where glass is thicker; plane wavefront becomes converging/spherical.

**Rules / formulas**
In triangles ABC and AEC: BC = v1 t, AE = v2 t; sin i = v1 t/AC, sin r = v2 t/AC.

**Worked example.** n1 = 1, n2 = 1.5, i = 30 deg: sin r = 0.5/1.5 = 0.333; r = 19.5 deg.

**Common errors.** Taking angles measured from the surface rather than from the normal.

### 3.4 Coherent and incoherent addition of waves

**Definition.** Two sources are **coherent** if they have a constant phase difference; their waves add with a stable interference pattern. **Incoherent** addition has random phase and intensities simply add.

**Key facts**
1. Coherent: I = I1 + I2 + 2 sqrt(I1 I2) cos(phi).
2. Incoherent: I = I1 + I2.
3. Equal intensities I0: coherent maximum = 4 I0, minimum = 0; average = 2 I0 (energy conserved).
4. Two separate bulbs are incoherent.
5. Coherent sources are obtained by dividing a wavefront or amplitude of a single source.

**Rules / formulas**
I_max / I_min = (a1 + a2)^2 / (a1 - a2)^2 with I proportional to a^2.

**Worked example.** Amplitudes ratio 3:1 gives I_max/I_min = (4/2)^2 = 4.

**Common errors.** Adding intensities for coherent waves; saying interference "destroys" energy (it redistributes it).

### 3.5 Interference of light waves and Young's experiment

**Definition.** **Interference** is the redistribution of light energy in space when coherent waves superpose. **Young's double-slit experiment** shows it through slits S1, S2 separated by d, screen at distance D.

**Key facts**
1. Path difference at point y on screen: delta = d y / D.
2. Bright fringes: y_n = n lambda D/d; dark: y = (n + 1/2) lambda D/d.
3. Fringe width beta = lambda D / d (same for bright and dark).
4. Fringes are equally spaced; width increases with D, lambda and decreases with d.
5. In water fringe width reduces by factor n.
6. Central fringe is bright (zero path difference); white light gives coloured fringes with white central maximum.
7. Introducing a thin sheet of thickness t, index n, shifts fringes by (n - 1) t D/d.

**Rules / formulas**
beta = lambda D / d; angular fringe width = lambda/d. Conditions: d << D; slits narrow, coherent.

**Worked example.** lambda = 600 nm, D = 1 m, d = 0.5 mm: beta = 600×10^-9 × 1 / 0.5×10^-3 = 1.2×10^-3 m = 1.2 mm.

**Common errors.** Using d as the screen distance; saying the dark fringe is wider than the bright; forgetting that the whole fringe system widens if lambda increases (red > blue).

> **🧠 Mnemonic — Fringe width factors**
> **"LAMBDA-Distance over d"**
> L — Longer wavelength - wider fringes
> D — Distant screen - wider fringes
> d — small slit separation (lowercase) - wider fringes
> *Why it sticks:* beta = lambda D / d: the big letters multiply on top, the small d divides below.

### 3.6 Diffraction

**Definition.** **Diffraction** is the bending of light around the edges of obstacles or apertures of size comparable to the wavelength, producing a pattern of bright and dark regions.

**Key facts**
1. Single slit of width a: central maximum is widest, with angular half-width lambda/a.
2. Minima at a sin(theta) = n lambda (n = ±1, ±2...); secondary maxima are much fainter.
3. Linear width of central maximum on screen = 2 lambda D / a.
4. Width of central maximum is twice that of secondary maxima.
5. Diffraction limits resolution: Rayleigh criterion for a circular aperture theta = 1.22 lambda / D.
6. Fresnel distance z_F = a^2 / lambda defines where ray optics holds.

**Rules / formulas**
First minimum: sin(theta) = lambda / a.

**Worked example.** lambda = 500 nm, a = 0.1 mm, D = 1 m: central width = 2×500×10^-9×1/10^-4 = 10^-2 m = 1 cm.

**Common errors.** Applying the same formula for maxima as for double slit; saying a narrower slit gives a narrower pattern (wider!).

### 3.7 Polarisation

**Definition.** **Polarisation** is the restriction of the electric-field vibrations of a transverse wave to a single plane; it proves light is transverse.

**Key facts**
1. Unpolarised light has equal vibration in all directions normal to propagation.
2. Polaroid transmits only the component along its pass axis.
3. Malus's law: I = I0 cos^2(theta). Unpolarised light through a polaroid: I = I0/2.
4. Brewster's law: tan i_B = n; at this angle reflected light is completely plane polarised and reflected and refracted rays are perpendicular (i_B + r = 90 deg).
5. Polarisation by scattering (blue sky is partially polarised).
6. Uses: sunglasses, LCD displays, 3-D glasses, stress analysis.

**Rules / formulas**
tan i_B = n; I = I0 cos^2 theta.

**Worked example.** Polarised intensity I0 passes an analyser at 60 deg: I = I0 cos^2 60 = I0/4. For glass n = 1.5, i_B = tan^-1 1.5 = 56.3 deg.

**Common errors.** Applying Malus's law to unpolarised light directly; claiming longitudinal waves can be polarised.

> **🧠 Mnemonic — Brewster's angle**
> **"TAN-n"**
> T — Tan of the polarising angle
> N — equals refractive index n
> *Why it sticks:* the angle's tangent is n, and reflected + refracted rays make 90 degrees.

---

## Chapter 4 — Electric Charges and Fields

### 4.1 Introduction

**Definition.** **Electrostatics** is the study of charges at rest and the forces and fields they produce.

**Key facts**
1. Unit of charge: coulomb (C); e = 1.6 × 10^-19 C.
2. Permittivity of free space: epsilon0 = 8.85 × 10^-12 C^2 N^-1 m^-2; 1/(4 pi epsilon0) = 9 × 10^9 N m^2 C^-2.
3. Electrostatic force is far stronger than gravity between elementary particles (ratio ~10^36 for two protons).

**Rules / formulas**
k = 1/(4 pi epsilon0) = 9 × 10^9 N m^2/C^2.

**Worked example.** Charge of 1 microcoulomb has 10^-6 / 1.6×10^-19 = 6.25 × 10^12 electrons' worth.

**Common errors.** Mixing microcoulomb (10^-6) and nanocoulomb (10^-9).

### 4.2 Electric charges

**Definition.** **Electric charge** is an intrinsic property of matter that gives rise to electromagnetic force; there are two kinds, positive and negative.

**Key facts**
1. Like charges repel, unlike attract.
2. Frictional electrification: glass rubbed with silk becomes positive (loses electrons); ebonite/plastic rubbed with fur becomes negative.
3. Charging is by transfer of electrons only.
4. Charge on a body q = ± n e.

**Rules / formulas**
q = n e (quantisation).

**Worked example.** A body with 5 × 10^10 excess electrons: q = -5 × 10^10 × 1.6 × 10^-19 = -8 × 10^-9 C.

**Common errors.** Saying protons are transferred; saying a body that loses electrons becomes negative.

### 4.3 Conductors and insulators

**Definition.** **Conductors** have free charge carriers and allow charge to flow; **insulators** (dielectrics) hold their charges in place.

**Key facts**
1. Metals - free electrons; electrolytes - ions; semiconductors in between.
2. Earth is a good conductor; connecting a charged body to ground neutralises it.
3. Charge given to an isolated conductor resides on its outer surface.

**Rules / formulas**
No formulas; in electrostatic equilibrium E inside a conductor = 0.

**Worked example.** A charged metal sphere touched to an identical neutral sphere shares charge equally: q/2 each.

**Common errors.** Thinking insulators cannot be charged (they hold charge locally).

### 4.4 Charging by induction

**Definition.** **Induction** charges a conductor without contact, by bringing a charged body near, earthing, then removing the earth connection before the inducing charge.

**Key facts**
1. Steps: bring charged rod near neutral sphere; touch with earth wire; remove earth wire; remove rod.
2. The sphere acquires charge opposite to the rod.
3. The rod loses no charge.
4. Polarisation of insulators: displacement of bound charges (no free separation).

**Rules / formulas**
Induced charge is opposite in sign to the inducing charge.

**Worked example.** A positive rod near sphere A: electrons are drawn to the near side; earthing lets electrons come up from ground; after removal, the sphere is negatively charged.

**Common errors.** Removing the rod before breaking the earth connection (then charge leaks back).

### 4.5 Basic properties of electric charge

**Definition.** Charge is **additive, conserved and quantised**.

**Key facts**
1. Additivity: total charge = algebraic sum.
2. Conservation: total charge of an isolated system is constant (pair production: gamma gives e- and e+).
3. Quantisation: Q = n e; quarks have fractional charge (±e/3, ±2e/3) but are never isolated.
4. Charge is invariant with speed.

**Rules / formulas**
Q = n e, n integer.

**Worked example.** Can a body hold 2.4 × 10^-19 C? 2.4/1.6 = 1.5, not integer: no.

**Common errors.** Confusing conservation (total) with quantisation (smallest unit).

> **🧠 Mnemonic — Properties of charge**
> **"ACQ"**
> A — Additive
> C — Conserved
> Q — Quantised
> *Why it sticks:* the three letters spell the first part of "acquire" - charge is something you acquire.

### 4.6 Coulomb's law

**Definition.** **Coulomb's law:** the force between two point charges is proportional to the product of the charges and inversely proportional to the square of the distance between them, along the line joining them.

**Key facts**
1. F = k q1 q2 / r^2 in vacuum; in a medium of dielectric constant K: F = F0 / K.
2. Obeys Newton's third law; central force.
3. Vector form: F12 = k q1 q2 r12_hat / r^2.
4. Valid for point charges at rest.

**Rules / formulas**
F = (1/4 pi epsilon0) q1 q2 / r^2.

**Worked example.** Two 2 microcoulomb charges 0.3 m apart: F = 9×10^9 × (2×10^-6)^2 / 0.09 = 9×10^9 × 4×10^-12 / 0.09 = 0.4 N (repulsive).

**Common errors.** Using r in cm; forgetting that force reduces by K in a medium.

### 4.7 Forces between multiple charges

**Definition.** The force on a charge due to many charges is the vector sum of the individual Coulomb forces (**superposition**).

**Key facts**
1. Forces add as vectors; presence of a third charge does not alter the pair force.
2. For two forces F1, F2 at angle theta: F = sqrt(F1^2 + F2^2 + 2 F1 F2 cos theta).
3. Symmetry (e.g. equal charges at square corners) simplifies sums.

**Rules / formulas**
F_net = sum of F_i (vectors).

**Worked example.** +q at two corners of right triangle, equal forces F perpendicular: net = F sqrt2.

**Common errors.** Adding magnitudes without directions.

### 4.8 Electric field

**Definition.** The **electric field** E at a point is the force per unit positive test charge placed there, E = F/q0 (q0 -> 0).

**Key facts**
1. Unit: N/C or V/m.
2. Point charge: E = k q / r^2, radially outward for +q.
3. Superposition holds for fields.
4. Force on charge q in field: F = q E.

**Rules / formulas**
E = k q/r^2; E_net = sum E_i.

**Worked example.** E at 0.5 m from 5 nC: 9×10^9 × 5×10^-9 / 0.25 = 180 N/C.

**Common errors.** Using test charge sign wrongly; forgetting E is a vector.

### 4.9 Electric field lines

**Definition.** **Field lines** are curves whose tangent at a point gives the field direction; line density gives magnitude.

**Key facts**
1. Start on positive, end on negative charge (or infinity).
2. Never cross.
3. Do not form closed loops in electrostatics.
4. Cut equipotential surfaces perpendicularly; lines contract longitudinally (tension) and repel sideways.
5. Zero field inside a conductor - no lines.

**Rules / formulas**
Number of lines through a surface is proportional to flux.

**Worked example.** Near a point charge lines are denser close in, showing stronger field.

**Common errors.** Drawing crossing lines or closed loops.

### 4.10 Electric flux

**Definition.** **Electric flux** through a surface is phi = E . A = E A cos(theta), theta between E and the normal to area.

**Key facts**
1. Unit: N m^2 C^-1 (V m).
2. Scalar quantity.
3. Maximum for surface normal to field, zero if parallel.
4. Net flux through a closed surface is outward-positive.

**Rules / formulas**
phi = E A cos theta; in general phi = integral E . dA.

**Worked example.** E = 200 N/C through 0.5 m^2 at 60 deg to normal: phi = 200 × 0.5 × 0.5 = 50 N m^2/C.

**Common errors.** Taking theta between E and the surface, not the normal.

### 4.11 Electric dipole

**Definition.** An **electric dipole** is a pair of equal and opposite charges +q and -q separated by a small distance 2a; **dipole moment** p = q × 2a, directed from -q to +q.

**Key facts**
1. Unit: C m (debye = 3.34 × 10^-30 C m).
2. On axis (r >> a): E = 2kp/r^3 along p.
3. On equatorial line: E = kp/r^3 antiparallel to p.
4. Field falls as 1/r^3, faster than a point charge.
5. Net force on dipole in uniform field is zero.

**Rules / formulas**
E_axial = 2 p / (4 pi epsilon0 r^3); E_equatorial = p / (4 pi epsilon0 r^3).

**Worked example.** p = 4×10^-9 C m, r = 0.3 m: E_axial = 2×9×10^9×4×10^-9 / 0.027 = 72/0.027 = 2667 N/C.

**Common errors.** Reversing the axial/equatorial factors; taking p direction from + to -.

> **🧠 Mnemonic — Dipole fields**
> **"Axial Twice, Equator Opposite"**
> A — Axial field is Twice (2kp/r^3), along p
> E — Equatorial field is half of that, Opposite to p
> *Why it sticks:* axial is the "end-on" (stronger) position.

### 4.12 Dipole in a uniform external field

**Definition.** A dipole in a uniform field E experiences zero net force but a **torque** tau = p × E that tends to align p with E.

**Key facts**
1. tau = p E sin(theta).
2. Maximum torque pE at 90 deg; zero at 0 deg (stable equilibrium) and 180 deg (unstable).
3. Potential energy U = - p E cos(theta); work to rotate from theta1 to theta2 = pE (cos theta1 - cos theta2).
4. In a non-uniform field a net force also acts.

**Rules / formulas**
tau = p E sin theta; U = - p . E.

**Worked example.** p = 3×10^-8 C m, E = 10^4 N/C, theta = 30 deg: tau = 3×10^-8 × 10^4 × 0.5 = 1.5×10^-4 N m.

**Common errors.** Saying 180 deg is a stable equilibrium.

### 4.13 Continuous charge distribution

**Definition.** For a body with a continuous distribution, charge is described by density: linear lambda, surface sigma, volume rho.

**Key facts**
1. dq = lambda dl, sigma dS or rho dV.
2. Field: E = k integral (dq / r^2) r_hat.
3. Uniformly charged ring: on-axis E = k Q x /(R^2 + x^2)^(3/2); zero at centre.
4. Infinite line charge: E = lambda/(2 pi epsilon0 r).

**Rules / formulas**
E = (1/4 pi epsilon0) integral dq r_hat / r^2.

**Worked example.** Ring Q on axis at x >> R behaves like a point charge: E = kQ/x^2.

**Common errors.** Integrating magnitudes without resolving components (cancelling components).

### 4.14 Gauss's law

**Definition.** **Gauss's law:** net electric flux through any closed surface = (charge enclosed)/epsilon0.

**Key facts**
1. phi = q_enclosed / epsilon0.
2. Surface is imaginary (Gaussian surface); flux depends only on enclosed charge.
3. Equivalent to Coulomb's law for static charges.
4. Field E on the surface is due to all charges, inside and outside.

**Rules / formulas**
Closed integral of E . dA = q_in / epsilon0.

**Worked example.** Charges +3 nC and -1 nC inside a cube: phi = 2×10^-9 / 8.85×10^-12 = 226 N m^2/C.

**Common errors.** Ignoring the sign of the charge; saying outside charges contribute to net flux.

### 4.15 Applications of Gauss's law

**Definition.** For symmetric charge distributions, Gauss's law gives the field directly.

**Key facts**
1. Infinite line charge: E = lambda/(2 pi epsilon0 r).
2. Infinite plane sheet: E = sigma/(2 epsilon0), independent of distance.
3. Two parallel opposite sheets: E = sigma/epsilon0 between, zero outside.
4. Conducting plate surface: E = sigma/epsilon0.
5. Thin spherical shell: E = kQ/r^2 outside (r >= R), 0 inside; E at surface kQ/R^2.
6. Solid non-conducting sphere: inside E = kQr/R^3.

**Rules / formulas**
Shell: E = Q/(4 pi epsilon0 r^2) for r >= R; E = 0 for r < R.

**Worked example.** Sheet sigma = 2×10^-6 C/m^2: E = 2×10^-6 / (2 × 8.85×10^-12) = 1.13×10^5 N/C.

**Common errors.** Applying the shell formula inside; using sigma/epsilon0 for a thin non-conducting sheet.

> **🧠 Mnemonic — Field dependence on r**
> **"Line One, Sheet None, Point Two"**
> L — Line charge: E proportional to 1/r (power one)
> S — Sheet: E independent of r (power none)
> P — Point/sphere: E proportional to 1/r^2 (power two)
> *Why it sticks:* the power of r in the denominator rises with the dimension of the source going down: plane 0, line 1, point 2.

---

## Chapter 5 — Electrostatic Potential and Capacitance

### 5.1 Introduction

**Definition.** Electrostatic force is conservative, so work done is path independent and a **potential energy** and **potential** can be defined.

**Key facts**
1. Work done by external agent against field = increase in potential energy.
2. Unit of potential: volt (J/C).
3. Electron-volt: 1 eV = 1.6 × 10^-19 J.

**Rules / formulas**
W = q (V_B - V_A).

**Worked example.** Charge 2 C moved through 10 V: W = 20 J.

**Common errors.** Calling eV a unit of potential.

### 5.2 Electrostatic potential

**Definition.** The **potential** at a point is the work done by an external agent in bringing a unit positive charge from infinity to that point without acceleration.

**Key facts**
1. V = W/q, scalar.
2. E = - dV/dr; field points from high to low potential.
3. Potential at infinity taken as zero.
4. 1 volt = 1 joule per coulomb.

**Rules / formulas**
V_B - V_A = - integral E . dl; uniform field: V = E d.

**Worked example.** E = 100 V/m over 0.2 m: potential difference 20 V.

**Common errors.** Taking potential as vector; sign error of E = -dV/dr.

### 5.3 Potential due to a point charge

**Definition.** The potential at distance r from a point charge q is V = q/(4 pi epsilon0 r).

**Key facts**
1. Positive q gives positive V, negative q negative V.
2. Falls as 1/r (field as 1/r^2).
3. Inside a charged conducting shell potential equals surface value.

**Rules / formulas**
V = k q / r.

**Worked example.** q = 4 nC at r = 0.36 m: V = 9×10^9 × 4×10^-9 / 0.36 = 100 V.

**Common errors.** Using r^2 in V.

### 5.4 Potential due to an electric dipole

**Definition.** The potential of a dipole at point (r, theta): V = p cos(theta) / (4 pi epsilon0 r^2) (r >> a).

**Key facts**
1. Axial: V = p/(4 pi epsilon0 r^2).
2. Equatorial plane (theta = 90 deg): V = 0.
3. Falls as 1/r^2.

**Rules / formulas**
V = k p cos theta / r^2.

**Worked example.** p = 2×10^-9 C m, r = 0.3 m on axis: V = 9×10^9 × 2×10^-9 / 0.09 = 200 V.

**Common errors.** Believing V = 0 along the whole equatorial line means E = 0 (E is non-zero).

### 5.5 Potential due to a system of charges

**Definition.** The potential at a point due to several charges is the algebraic sum of the individual potentials.

**Key facts**
1. V = k sum(q_i / r_i).
2. Use signs of charges.
3. For uniformly charged ring on axis: V = kQ / sqrt(R^2 + x^2).

**Rules / formulas**
V = sum k q_i / r_i.

**Worked example.** +2 nC and -2 nC at 0.1 m from point at midpoint: V = 0.

**Common errors.** Adding vectorially.

### 5.6 Equipotential surfaces

**Definition.** An **equipotential surface** is a surface on which every point has the same potential.

**Key facts**
1. Electric field is perpendicular to it.
2. No work to move a charge along it.
3. Point charge - concentric spheres; uniform field - parallel planes.
4. Spacing is closer where field is stronger.
5. Surface of a conductor is equipotential.

**Rules / formulas**
dV = 0 along surface; E = - dV/dn.

**Worked example.** Surfaces 1 V apart and 1 cm apart: E = 100 V/m.

**Common errors.** Saying equipotential surfaces can intersect.

### 5.7 Potential energy of a system of charges

**Definition.** The **potential energy** of a system is the work done to assemble it from infinity.

**Key facts**
1. Two charges: U = k q1 q2 / r.
2. Three charges: U = k (q1q2/r12 + q2q3/r23 + q1q3/r13).
3. Positive U for like charges (repulsion), negative for unlike.

**Rules / formulas**
U = k sum over pairs (q_i q_j / r_ij).

**Worked example.** Charges 1 microC, 1 microC, -1 microC at corners of a 1 m equilateral triangle: U = 9×10^9 × 10^-12 (1 - 1 - 1) = -9×10^-3 J.

**Common errors.** Counting each pair twice.

### 5.8 Potential energy in an external field

**Definition.** The potential energy of a charge q at a point of potential V in an external field is U = q V.

**Key facts**
1. For a dipole: U = - p E cos theta.
2. Work to bring a charge: W = q (V_final - V_initial).
3. For two charges in an external field: U = q1 V(r1) + q2 V(r2) + k q1 q2 / r12.

**Rules / formulas**
U = q V.

**Worked example.** An electron in 200 V potential: U = -1.6×10^-19 × 200 = -3.2×10^-17 J.

**Common errors.** Ignoring mutual energy of the two charges.

### 5.9 Electrostatics of conductors

**Definition.** A conductor in electrostatic equilibrium has no net field in its interior and carries any net charge on its surface.

**Key facts**
1. E inside = 0; potential is constant throughout.
2. E at the surface is normal to it, E = sigma/epsilon0.
3. Charge accumulates at sharp points (corona discharge; lightning conductors).
4. Electrostatic shielding: cavity in a conductor is field free.

**Rules / formulas**
E_surface = sigma/epsilon0.

**Worked example.** sigma = 8.85 × 10^-6 C/m^2: E = 10^6 V/m.

**Common errors.** Saying charges reside on the inner surface of a solid conductor.

### 5.10 Dielectrics and polarisation

**Definition.** A **dielectric** is an insulator which, in an external field, develops a net dipole moment per unit volume (**polarisation**).

**Key facts**
1. Non-polar molecules - induced dipoles; polar molecules - permanent dipoles that align.
2. Induced surface charges reduce the field: E = E0/K.
3. Dielectric constant K = E0/E = C/C0 > 1.
4. Dielectric strength: max field before breakdown.

**Rules / formulas**
E = E0 / K; p = chi E.

**Worked example.** E0 = 6000 V/m in air; with K = 3 dielectric: E = 2000 V/m.

**Common errors.** Saying a dielectric increases the field.

### 5.11 Capacitors and capacitance

**Definition.** A **capacitor** is two conductors separated by an insulator storing charge; **capacitance** C = Q/V.

**Key facts**
1. Unit farad: 1 F = 1 C/V; microfarad, picofarad common.
2. Depends on geometry and medium, not on Q or V.
3. Isolated sphere: C = 4 pi epsilon0 R.

**Rules / formulas**
C = Q / V.

**Worked example.** 10 microC at 5 V: C = 2 microF.

**Common errors.** Saying C changes with charge.

### 5.12 The parallel plate capacitor

**Definition.** Two parallel plates of area A separated by d: C = epsilon0 A / d.

**Key facts**
1. Field between plates E = sigma/epsilon0 = V/d.
2. C increases with A, decreases with d.
3. Plate-to-plate, fringe effects neglected.

**Rules / formulas**
C = epsilon0 A / d.

**Worked example.** A = 0.01 m^2, d = 1 mm: C = 8.85×10^-12 × 0.01/10^-3 = 8.85×10^-11 F = 88.5 pF.

**Common errors.** Using d in mm without converting.

### 5.13 Effect of dielectric on capacitance

**Definition.** Inserting a dielectric of constant K between plates raises capacitance to C = K C0.

**Key facts**
1. Battery connected (V fixed): Q = K Q0, E same, energy rises by K.
2. Battery disconnected (Q fixed): V = V0/K, E = E0/K, energy U = U0/K.
3. Slab of thickness t (partial): C = epsilon0 A / (d - t + t/K).
4. Conducting slab (K -> infinity): C = epsilon0 A/(d - t).

**Rules / formulas**
C = K epsilon0 A / d.

**Worked example.** 100 pF capacitor, dielectric K = 4 inserted: C = 400 pF.

**Common errors.** Applying the wrong constant (V or Q) quantity.

### 5.14 Combination of capacitors

**Definition.** Capacitors combine in series or parallel to give an equivalent capacitance.

**Key facts**
1. Series: 1/C = 1/C1 + 1/C2 + ...; same charge, voltages add.
2. Parallel: C = C1 + C2 + ...; same voltage, charges add.
3. Two in series: C = C1C2/(C1 + C2).

**Rules / formulas** (above).

**Worked example.** 3 microF and 6 microF in series: 18/9 = 2 microF; parallel: 9 microF.

**Common errors.** Reversing the rules (resistors behave oppositely).

> **🧠 Mnemonic — Capacitors vs resistors**
> **"Capacitors are Contrary"**
> P — Parallel: capacitances add directly (resistors: reciprocals)
> S — Series: reciprocals add (resistors: add directly)
> *Why it sticks:* capacitors do the opposite of resistors in both arrangements.

### 5.15 Energy stored in a capacitor

**Definition.** Work done in charging is stored as electric potential energy U = Q^2/2C = CV^2/2 = QV/2.

**Key facts**
1. Energy density u = epsilon0 E^2 / 2 (J/m^3).
2. In dielectric: u = K epsilon0 E^2/2.
3. Two capacitors joined: common potential V = (C1V1 + C2V2)/(C1 + C2), energy lost as heat.

**Rules / formulas**
U = (1/2) C V^2.

**Worked example.** 2 microF at 100 V: U = 0.5 × 2×10^-6 × 10^4 = 10^-2 J.

**Common errors.** Using QV instead of QV/2.

### 5.16 The Van de Graaff generator

**Definition.** A **Van de Graaff generator** is a machine that builds up very large potentials (a few million volts) on a hollow metal sphere.

**Key facts**
1. Parts: hollow sphere on insulating column, belt, spray (comb) points, collecting comb, motor.
2. Charge sprayed onto the belt is carried up and transferred to the sphere, where it moves to the outer surface.
3. Limit: leakage/ionisation of air; enclosing in compressed gas raises the limit.
4. Use: accelerating charged particles for nuclear experiments.
5. Principle: charge given to inner side of a hollow conductor goes to the outside.

**Rules / formulas**
V = Q/(4 pi epsilon0 R).

**Worked example.** Sphere R = 1 m reaches breakdown field 3×10^6 V/m: V_max = E R = 3×10^6 V.

**Common errors.** Saying the sphere is solid or the charge stays inside.

---

## Chapter 6 — Current Electricity

### 6.1 Introduction

**Definition.** **Current electricity** studies charges in steady motion through conductors under an electric field.

**Key facts**
1. Steady current requires a closed circuit and a source of emf.
2. In electrostatics a conductor is equipotential; in a current-carrying conductor a field drives charges.
3. Conventional current direction: from + to - outside the source.

**Rules / formulas**
I = dq/dt.

**Worked example.** 12 C in 4 s gives I = 3 A.

**Common errors.** Taking electron flow direction as the current direction.

### 6.2 Electric current

**Definition.** **Electric current** is the rate of flow of charge through a cross-section: I = Q/t. SI unit ampere (C/s).

**Key facts**
1. Scalar quantity (though drawn with direction).
2. Current density J = I/A (A/m^2), a vector.
3. In a loop of radius r with charge e circulating with frequency nu: I = e nu.

**Rules / formulas**
I = q/t; J = I/A.

**Worked example.** I = 2 A through 1 mm^2: J = 2×10^6 A/m^2.

**Common errors.** Calling current a vector in addition rules.

### 6.3 Electric currents in conductors

**Definition.** In a metallic conductor free electrons drift against the field; the macroscopic current is I = n e A v_d.

**Key facts**
1. n = free electron density (~10^28-10^29 m^-3 for metals).
2. Drift speed v_d is of order mm/s (e.g. ~10^-4 m/s).
3. Signal travels at nearly the speed of light because the field establishes almost instantly.
4. Drift velocity v_d = (e E / m) tau, tau = relaxation time.

**Rules / formulas**
I = n e A v_d; v_d = - e E tau / m.

**Worked example.** Copper wire A = 1 mm^2, I = 1 A, n = 8.5×10^28: v_d = 1/(8.5×10^28 × 1.6×10^-19 × 10^-6) = 7.4×10^-5 m/s.

**Common errors.** Believing electrons rush at the speed of light.

### 6.4 Ohm's law

**Definition.** **Ohm's law:** at constant temperature the current through a conductor is proportional to the potential difference across it: V = I R.

**Key facts**
1. R = V/I in ohm; conductance G = 1/R in siemens.
2. R = rho L / A.
3. In vector form J = sigma E.
4. V-I graph is a straight line through the origin for ohmic conductors.

**Rules / formulas**
V = IR; R = rho L/A.

**Worked example.** 12 V across 4 ohm: I = 3 A.

**Common errors.** Calling V = IR "Ohm's law" for non-ohmic devices.

### 6.5 Drift of electrons and the origin of resistivity

**Definition.** Resistance arises from collisions of drifting electrons with lattice ions; rho = m/(n e^2 tau).

**Key facts**
1. Mobility mu = v_d/E = e tau/m (m^2 V^-1 s^-1).
2. sigma = n e mu = 1/rho.
3. Resistivity depends on material and temperature, not on dimensions.
4. Collisions are random; average time between them tau.

**Rules / formulas**
rho = m / (n e^2 tau).

**Worked example.** Doubling the length of a wire doubles R but leaves rho unchanged.

**Common errors.** Saying resistivity depends on length or area.

### 6.6 Limitations of Ohm's law

**Definition.** Many devices are **non-ohmic**: V-I is not linear or not symmetric.

**Key facts**
1. V-I non-linear: semiconductor diodes, thyristors, vacuum tubes.
2. Unidirectional: diode conducts one way.
3. V depends on I non-uniquely: GaAs.
4. Applies for metals at constant temperature.

**Rules / formulas**
For non-ohmic: use dynamic resistance dV/dI.

**Worked example.** A diode that passes 10 mA at +0.7 V and almost nothing at -0.7 V is non-ohmic.

**Common errors.** Treating a filament bulb as ohmic at all voltages (R rises with T).

### 6.7 Resistivity of various materials

**Definition.** Materials are classified by resistivity: conductors (10^-8 to 10^-6 ohm m), semiconductors (10^-5 to 10^6), insulators (10^11 to 10^19).

**Key facts**
1. Metals - low rho; alloys such as nichrome, manganin - higher rho.
2. Semiconductors - rho decreases with temperature.
3. Insulators - extremely large rho.
4. Typical values: silver ~1.6×10^-8, copper 1.7×10^-8, nichrome ~10^-6 ohm m.

**Rules / formulas**
R = rho L / A.

**Worked example.** Copper wire L = 10 m, A = 1 mm^2: R = 1.7×10^-8 × 10 / 10^-6 = 0.17 ohm.

**Common errors.** Mistaking resistivity for resistance.

### 6.8 Temperature dependence of resistivity

**Definition.** For metals rho_T = rho_0 [1 + alpha (T - T0)], alpha the temperature coefficient of resistivity.

**Key facts**
1. Metals - alpha positive; semiconductors and insulators - negative.
2. Nichrome, manganin, constantan - tiny alpha (used in standard resistors).
3. R_T = R_0 [1 + alpha (T - T0)].
4. Semiconductors: n rises quickly with T, lowering rho.

**Rules / formulas**
R2 = R1 [1 + alpha (T2 - T1)].

**Worked example.** Platinum coil 10 ohm at 0 deg C, alpha = 0.0039 /deg C: at 100 deg C R = 10 × 1.39 = 13.9 ohm.

**Common errors.** Using alpha for large temperature ranges without caution.

### 6.9 Electrical energy and power

**Definition.** **Power** P = VI is the rate of energy dissipation; energy E = VIt.

**Key facts**
1. P = VI = I^2 R = V^2/R.
2. Heat: H = I^2 R t (Joule's law).
3. 1 kWh = 3.6×10^6 J (one "unit").
4. Power transmission at high voltage reduces I^2R loss.

**Rules / formulas**
P = V I; E = P t.

**Worked example.** 1000 W heater for 5 h: 5 kWh; at Rs 6/unit cost Rs 30.

**Common errors.** Using P = V^2/R when R changes with temperature.

### 6.10 Combination of resistors — series and parallel

**Definition.** Resistors in **series** carry the same current; in **parallel** have the same voltage.

**Key facts**
1. Series: R = R1 + R2 + ...
2. Parallel: 1/R = 1/R1 + 1/R2 + ...; two resistors R = R1R2/(R1 + R2).
3. Equal n resistors R in parallel: R/n.
4. Parallel R is less than the smallest.

**Rules / formulas** (above).

**Worked example.** 6 and 3 ohm parallel: 18/9 = 2 ohm.

**Common errors.** Using the series rule for parallel.

### 6.11 Cells, emf and internal resistance

**Definition.** The **emf** E of a cell is the potential difference between its terminals in open circuit; **internal resistance** r is the resistance of the electrolyte etc.

**Key facts**
1. Terminal voltage V = E - I r (discharging); V = E + I r (charging).
2. I = E/(R + r).
3. Short circuit current E/r.
4. Maximum power to load when R = r: P_max = E^2/4r.

**Rules / formulas**
r = R (E - V)/V.

**Worked example.** E = 1.5 V; R = 2.8 ohm gives V = 1.4 V: r = 2.8 × 0.1/1.4 = 0.2 ohm.

**Common errors.** Saying terminal voltage equals emf under load.

### 6.12 Cells in series and in parallel

**Definition.** Cells can be combined to raise emf (series) or reduce internal resistance (parallel).

**Key facts**
1. Series (n cells): E_eq = nE, r_eq = nr.
2. Parallel (m identical): E_eq = E, r_eq = r/m.
3. Mixed grouping: n in series, m rows: I = nE/(R + nr/m); maximum when R = nr/m.
4. Opposed cells in series: E_eq = E1 - E2.

**Rules / formulas**
For mixed grouping I = n m E / (m R + n r).

**Worked example.** 4 cells, E = 1.5 V, r = 0.5 ohm in series on 4 ohm: I = 6/(4 + 2) = 1 A.

**Common errors.** Adding emfs for parallel cells.

### 6.13 Kirchhoff's laws

**Definition.** **KCL (junction rule):** algebraic sum of currents at a junction is zero (charge conservation). **KVL (loop rule):** algebraic sum of potential changes in a closed loop is zero (energy conservation).

**Key facts**
1. Sign convention: going through resistor along current: -IR; against: +IR; cell from - to +: +E.
2. Valid for steady currents.
3. Used for multi-loop circuits.

**Rules / formulas**
sum I = 0; sum E = sum I R.

**Worked example.** Loop with 12 V cell, 2 ohm and 4 ohm: 12 - 2I - 4I = 0, I = 2 A.

**Common errors.** Inconsistent direction/sign usage in loops.

> **🧠 Mnemonic — Kirchhoff's laws**
> **"J-Q, L-E"**
> J — Junction law: Q (charge) conserved
> L — Loop law: E (energy) conserved
> *Why it sticks:* Junction pairs with charge, Loop with energy.

### 6.14 Wheatstone bridge

**Definition.** A **Wheatstone bridge** has four resistors P, Q, R, S in a diamond with a galvanometer across the diagonal; it is balanced when no current flows through it.

**Key facts**
1. Balance condition: P/Q = R/S.
2. Sensitive when all four arms have comparable resistance.
3. Practical form is the metre bridge.

**Rules / formulas**
P/Q = R/S.

**Worked example.** P = 10, Q = 20, R = 30: S = 60 ohm.

**Common errors.** Using unbalanced bridge formula.

### 6.15 Metre bridge

**Definition.** The **metre bridge** is a wire form of Wheatstone bridge using a 1 m uniform wire; unknown X = R (100 - l)/l.

**Key facts**
1. Null point at length l from the left end.
2. Used to find an unknown resistance or specific resistance.
3. End corrections and heating errors; keep key pressed only briefly.

**Rules / formulas**
X = R (100 - l) / l.

**Worked example.** R = 5 ohm, l = 40 cm: X = 5 × 60/40 = 7.5 ohm.

**Common errors.** Inverting the ratio (R/X = l/(100 - l)).

### 6.16 Potentiometer

**Definition.** A **potentiometer** is a long uniform wire used to measure potential differences and compare emfs without drawing current at balance.

**Key facts**
1. Potential gradient k = V/L.
2. Comparison of emfs: E1/E2 = l1/l2.
3. Internal resistance: r = R (l1 - l2)/l2.
4. Advantages over voltmeter: draws no current at balance; sensitivity can be increased.

**Rules / formulas**
E = k l.

**Worked example.** Driver of 2 V across 10 m wire gives k = 0.2 V/m; balance at 6 m means E = 1.2 V.

**Common errors.** Using a driver emf smaller than the cell to be measured.

---

## Chapter 7 — Moving Charges and Magnetism

### 7.1 Introduction

**Definition.** **Magnetism** results from moving charges; currents produce magnetic fields B (tesla).

**Key facts**
1. Oersted (1820): currents deflect a compass.
2. 1 tesla = 1 N A^-1 m^-1 = 10^4 gauss.
3. mu0 = 4 pi × 10^-7 T m/A.

**Rules / formulas**
B in tesla = N/(A m).

**Worked example.** Earth's field ~ 4×10^-5 T = 0.4 gauss.

**Common errors.** Confusing B (tesla) with H (A/m).

### 7.2 Magnetic force

**Definition.** A charge q moving with v in B experiences the **Lorentz force** F = q v × B (magnetic part).

**Key facts**
1. Magnitude F = q v B sin(theta); zero if v parallel B.
2. Perpendicular to v and B, does no work.
3. On a current element: F = I L × B = B I L sin(theta).
4. Total Lorentz force: F = q(E + v × B).

**Rules / formulas**
F = q v B sin theta; F = B I L sin theta.

**Worked example.** Wire 0.5 m, I = 4 A, B = 0.2 T at 90 deg: F = 0.2 × 4 × 0.5 = 0.4 N.

**Common errors.** Using the wrong sign for negative charges; saying B changes the speed.

> **🧠 Mnemonic — Fleming's left-hand rule (motor effect)**
> **FBI-style: "First = Field, Centre = Current, Thumb = Thrust"**
> F — First (fore) finger: direction of magnetic Field
> C — seCond (centre) finger: direction of Current
> T — Thumb: direction of Thrust (force/motion)
> Left hand, all three mutually perpendicular.
> *Why it sticks:* thumb = thrust, the push you get from the motor.

### 7.3 Motion in a magnetic field

**Definition.** A charge entering B perpendicular to it moves in a circle of radius r = mv/(qB).

**Key facts**
1. Period T = 2 pi m/(qB), independent of speed.
2. Frequency (cyclotron) nu = qB/(2 pi m).
3. If v makes angle theta with B: helical path with pitch p = v cos(theta) T.
4. Radius in terms of kinetic energy: r = sqrt(2 m K)/(qB).
5. Cyclotron uses these ideas.

**Rules / formulas**
r = m v / (q B); T = 2 pi m/(q B).

**Worked example.** Proton v = 10^6 m/s, B = 0.1 T: r = 1.67×10^-27 × 10^6 / (1.6×10^-19 × 0.1) = 0.104 m.

**Common errors.** Believing period depends on speed.

### 7.4 Motion in combined electric and magnetic fields

**Definition.** When E and B are crossed, a charge with v = E/B passes undeflected (velocity selector).

**Key facts**
1. Condition: qE = q v B.
2. Independent of charge and mass.
3. Cyclotron: electric field accelerates across dees, B bends; resonance frequency qB/(2 pi m); final energy K = q^2 B^2 R^2/(2m).
4. Cyclotron cannot accelerate electrons (relativistic mass change) or neutrons.

**Rules / formulas**
v = E/B.

**Worked example.** E = 10^4 V/m, B = 0.1 T: v = 10^5 m/s.

**Common errors.** Applying selector condition for particles not of this speed.

### 7.5 Magnetic field due to a current element — the Biot-Savart law

**Definition.** **Biot-Savart law:** dB = (mu0/4 pi) I dl sin(theta)/r^2.

**Key facts**
1. Direction of dB: right-hand screw rule along dl × r.
2. Straight infinite wire: B = mu0 I/(2 pi r).
3. Compare with Coulomb's law: both inverse-square, but B involves a cross product.
4. Semi-infinite wire at end: B = mu0 I/(4 pi r).

**Rules / formulas**
dB = (mu0/4 pi) I dl × r_hat / r^2.

**Worked example.** I = 10 A, r = 0.05 m: B = 4 pi×10^-7×10/(2 pi×0.05) = 4×10^-5 T.

**Common errors.** Using sin(theta) wrongly (theta between dl and r).

### 7.6 Magnetic field on the axis of a circular current loop

**Definition.** For loop radius R, N turns, current I, field on axis at distance x: B = mu0 N I R^2 / [2 (R^2 + x^2)^(3/2)].

**Key facts**
1. At centre: B = mu0 N I /(2R).
2. Far away: B = mu0 I R^2/(2 x^3) - like a dipole with m = N I A.
3. Arc subtending angle phi: B = mu0 I phi/(4 pi R).
4. Direction by right-hand grip rule.

**Rules / formulas**
B_centre = mu0 N I/(2R).

**Worked example.** 100 turns, R = 0.1 m, I = 2 A: B = 4 pi×10^-7 × 100 × 2/(0.2) = 1.26×10^-3 T.

**Common errors.** Using x instead of R at the centre.

### 7.7 Ampère's circuital law

**Definition.** **Ampère's circuital law:** line integral of B around any closed loop = mu0 × (current enclosed).

**Key facts**
1. Closed integral B . dl = mu0 I_enclosed.
2. Useful for symmetric currents.
3. Straight wire: B = mu0 I/(2 pi r) outside; inside a solid wire B = mu0 I r/(2 pi R^2).
4. Maxwell added displacement current term.

**Rules / formulas**
integral B . dl = mu0 I_enc.

**Worked example.** Wire radius 2 mm carrying 5 A, at r = 1 mm inside: I_enc = 5 × (1/2)^2 = 1.25 A; B = mu0 I_enc/(2 pi r) = 2×10^-7×1.25/10^-3 = 2.5×10^-4 T.

**Common errors.** Using the whole current inside the conductor.

### 7.8 The solenoid and the toroid

**Definition.** A **solenoid** is a long helical coil; a **toroid** is a solenoid bent into a ring.

**Key facts**
1. Solenoid: B = mu0 n I inside (n turns per unit length); zero outside (ideal); at the end B = mu0 n I/2.
2. Toroid: B = mu0 N I/(2 pi r) in the ring (r mean radius); zero outside and in the hollow.
3. Iron core multiplies field by mu_r.

**Rules / formulas**
B_sol = mu0 n I; B_toroid = mu0 N I/(2 pi r).

**Worked example.** n = 1000 per m, I = 2 A: B = 4 pi×10^-7×1000×2 = 2.5×10^-3 T.

**Common errors.** Using total turns N for the solenoid instead of turns per metre.

### 7.9 Force between two parallel currents — the ampere

**Definition.** Parallel currents attract, antiparallel repel; force per unit length f = mu0 I1 I2/(2 pi d).

**Key facts**
1. **Ampere definition:** the constant current that, flowing in two infinite straight parallel conductors of negligible cross-section placed 1 m apart in vacuum, produces a force of 2 × 10^-7 N per metre of length.
2. Derived from f = mu0 I1 I2/(2 pi d) with I1 = I2 = 1 A.
3. Opposite of electrostatics: like (parallel) currents attract.

**Rules / formulas**
F/L = mu0 I1 I2/(2 pi d) = 2×10^-7 I1 I2 / d.

**Worked example.** 10 A and 20 A, 0.1 m apart: f = 2×10^-7×200/0.1 = 4×10^-4 N/m.

**Common errors.** Reversing attraction/repulsion.

### 7.10 Torque on a current loop, magnetic dipole

**Definition.** A loop of N turns, area A, current I in field B has torque tau = N I A B sin(theta) = m × B; **magnetic moment** m = N I A.

**Key facts**
1. Torque zero when plane normal to B (stable).
2. Orbital electron: m = e v r/2; Bohr magneton 9.27×10^-24 A m^2.
3. Magnetic dipole energy U = - m B cos theta.
4. Bar magnet field similar to solenoid.

**Rules / formulas**
tau = m B sin theta.

**Worked example.** N=50, A=0.02 m^2, I=2 A, B=0.5 T, plane parallel to B: tau = 50×2×0.02×0.5 = 1 N m.

**Common errors.** Using angle between plane and B in sin(theta).

### 7.11 The moving-coil galvanometer

**Definition.** A **moving-coil galvanometer** detects/measures small currents using the torque on a coil in a radial magnetic field.

**Key facts**
1. Radial field gives torque N I A B independent of coil angle.
2. Spring torque k phi balances: phi = (N A B/k) I.
3. Current sensitivity = phi/I = N A B/k; voltage sensitivity = N A B/(k R).
4. Conversion to ammeter: shunt S = I_g G/(I - I_g) in parallel.
5. Conversion to voltmeter: series R = V/I_g - G.

**Rules / formulas**
S = I_g G/(I - I_g); R = V/I_g - G.

**Worked example.** Galvanometer G = 50 ohm, I_g = 1 mA to measure 1 A: S = 0.001×50/0.999 = 0.05 ohm.

**Common errors.** Saying increasing coil turns always raises voltage sensitivity (resistance also rises).

> **🧠 Mnemonic — Galvanometer conversion**
> **"Ammeter = Shunt = Small, in Parallel; Voltmeter = Series = Big"**
> A — Ammeter: low resistance shunt, in parallel
> V — Voltmeter: high resistance, in series
> *Why it sticks:* ammeter is a "short" path for most current; a voltmeter must block current.

---

## Chapter 8 — Magnetism and Matter

### 8.1 Introduction

**Definition.** **Magnetism and matter** deals with magnets, the Earth's field and magnetic properties of materials.

**Key facts**
1. Poles always occur in pairs; no isolated monopole.
2. Magnet freely suspended aligns north-south.
3. Like poles repel, unlike attract.

**Rules / formulas**
Pole strength unit: A m.

**Worked example.** Cutting a bar magnet gives two smaller magnets, each with N and S.

**Common errors.** Expecting separate poles.

### 8.2 The bar magnet

**Definition.** A **bar magnet** is a magnetic dipole with moment m = q_m × 2l.

**Key facts**
1. Axial field: B = (mu0/4 pi) 2m/r^3; equatorial: B = (mu0/4 pi) m/r^3 (opposite to m).
2. Torque in field: tau = m B sin theta; energy U = - m B cos theta.
3. Bar magnet equals solenoid with m = N I A.
4. Field lines form closed loops (from N to S outside, S to N inside).

**Rules / formulas**
B_axial = mu0 2m/(4 pi r^3).

**Worked example.** m = 5 A m^2 at r = 0.5 m on axis: B = 10^-7 × 2×5/0.125 = 8×10^-6 T.

**Common errors.** Reversing axial/equatorial factors.

### 8.3 Magnetism and Gauss's law

**Definition.** **Gauss's law for magnetism:** net magnetic flux through any closed surface is zero: closed integral B . dA = 0.

**Key facts**
1. Implies no magnetic monopoles.
2. Field lines are continuous closed loops.
3. Contrasts with electric flux = q/epsilon0.

**Rules / formulas**
phi_B = 0 (closed surface).

**Worked example.** Flux entering one end of a bar magnet's enclosing surface equals that leaving the other.

**Common errors.** Saying lines begin at N and end at S (they continue inside).

### 8.4 The Earth's magnetism

**Definition.** The Earth behaves like a giant bar magnet with its geographic north near a magnetic south pole.

**Key facts**
1. Elements: **declination** (angle between magnetic and geographic meridians), **dip** (angle of total field with horizontal), **horizontal component** B_H.
2. B_H = B_E cos(delta), B_V = B_E sin(delta); tan(delta) = B_V/B_H.
3. At magnetic equator dip = 0; at poles 90 deg.
4. Earth's field strength is of the order 25-65 microtesla (about 0.3-0.6 gauss) over the surface.

**Rules / formulas**
B_E = sqrt(B_H^2 + B_V^2).

**Worked example.** B_H = 0.3 gauss and dip 60 deg: B_V = B_H tan 60 = 0.52 G.

**Common errors.** Placing magnetic north pole at geographic north.

> **🧠 Mnemonic — Earth's magnetic elements**
> **"D-D-H"**
> D — Declination
> D — Dip (inclination)
> H — Horizontal component
> *Why it sticks:* "Dee-Dee-Aitch" - the three numbers a compass user needs.

### 8.5 Magnetisation and magnetic intensity

**Definition.** **Magnetisation** M is magnetic moment per unit volume; **magnetic intensity** H = B/mu0 - M.

**Key facts**
1. B = mu0 (H + M).
2. M = chi H; susceptibility chi dimensionless.
3. Relative permeability mu_r = 1 + chi; B = mu H, mu = mu0 mu_r.
4. Units: M and H both A/m.

**Rules / formulas**
B = mu0 (H + M); mu_r = 1 + chi.

**Worked example.** H = 1000 A/m, chi = 399: M = 399000 A/m; mu_r = 400.

**Common errors.** Confusing H with B.

### 8.6 Magnetic properties of materials

**Definition.** Materials are **diamagnetic, paramagnetic or ferromagnetic** by their response to B.

**Key facts**
1. Diamagnetic: chi small negative, mu_r < 1, repelled (bismuth, copper, water, gold); superconductors perfect diamagnets (Meissner).
2. Paramagnetic: chi small positive (aluminium, sodium, calcium); Curie's law chi = C/T.
3. Ferromagnetic: chi large positive (iron, cobalt, nickel); domains; above Curie temperature become paramagnetic (iron 1043 K).
4. Hysteresis: B-H loop; retentivity, coercivity.

**Rules / formulas**
Curie law: chi = C/T; Curie-Weiss: chi = C/(T - Tc).

**Worked example.** A material with mu_r = 0.99998 is diamagnetic.

**Common errors.** Calling chi of paramagnetics large.

> **🧠 Mnemonic — Magnetic materials**
> **"DIA-Down, PARA-Part, FERRO-Full"**
> D — Diamagnetic: Down (weakly repelled, chi negative)
> P — Paramagnetic: Partly attracted (weak, chi small +)
> F — Ferromagnetic: Fully/strongly attracted
> *Why it sticks:* the prefix word gives the direction and strength of response.

### 8.7 Permanent magnets and electromagnets

**Definition.** **Permanent magnets** retain magnetisation (high retentivity, high coercivity: steel, alnico). **Electromagnets** use a soft iron core in a solenoid (high permeability, low retentivity).

**Key facts**
1. Permanent magnet material: broad hysteresis loop (steel, alnico, ticonal).
2. Electromagnet core: soft iron - narrow loop, low hysteresis loss.
3. Electromagnets used in cranes, electric bells, relays, motors.
4. Transformers/dynamo cores also need soft iron.

**Rules / formulas**
Field B = mu_r mu0 n I.

**Worked example.** n = 500/m, I = 2 A, iron mu_r = 1000: B = 4 pi×10^-7×1000×500×2 = 1.26 T.

**Common errors.** Using steel for electromagnet cores (it retains magnetism).

---

## Chapter 9 — Electromagnetic Induction

### 9.1 Introduction

**Definition.** **Electromagnetic induction** is the production of emf in a circuit by a changing magnetic flux.

**Key facts**
1. Discovered by Faraday and Henry (1830s).
2. Basis of generators, transformers, induction cooktops.
3. A static magnet gives no current; relative motion/change is required.

**Rules / formulas**
emf = - d(phi_B)/dt.

**Worked example.** Magnet pushed into a coil: galvanometer deflects; withdrawn: opposite deflection.

**Common errors.** Expecting current from a steady field.

### 9.2 The experiments of Faraday and Henry

**Definition.** Experiments showing induced current whenever flux linked with a coil changes.

**Key facts**
1. Magnet moved relative to coil.
2. Current switched on/off or varied in a nearby coil (mutual induction).
3. Faster change gives larger deflection.
4. Henry independently found self-induction effects.

**Rules / formulas**
emf proportional to rate of flux change.

**Worked example.** Switch closing in primary coil gives a brief deflection in secondary.

**Common errors.** Thinking current persists with steady primary current.

### 9.3 Magnetic flux

**Definition.** **Magnetic flux** through a surface is phi_B = B A cos(theta).

**Key facts**
1. Unit weber (Wb) = T m^2.
2. For N turns, flux linkage = N phi.
3. Scalar; theta is angle between B and the area normal.
4. Total flux through a closed surface = 0.

**Rules / formulas**
phi_B = B . A.

**Worked example.** B = 0.5 T, A = 0.02 m^2, at 60 deg to normal: phi = 0.5×0.02×0.5 = 5×10^-3 Wb.

**Common errors.** Taking theta with the plane.

### 9.4 Faraday's law of induction

**Definition.** **Faraday's law:** the induced emf equals the negative rate of change of magnetic flux linkage: e = - N d(phi)/dt.

**Key facts**
1. Induced current I = e/R; charge Q = N Delta phi / R (independent of time).
2. Ways to change flux: B, A or theta.
3. Rotating coil: emf = N B A omega sin(omega t).

**Rules / formulas**
e = - N d phi / dt.

**Worked example.** Flux through 100-turn coil changes from 0.1 Wb to 0.02 Wb in 0.1 s: |e| = 100×0.08/0.1 = 80 V.

**Common errors.** Forgetting N; taking emf dependent on flux value rather than its change.

### 9.5 Lenz's law and conservation of energy

**Definition.** **Lenz's law:** the induced current flows in a direction that opposes the change in flux that produced it.

**Key facts**
1. The negative sign in Faraday's law expresses Lenz's law.
2. Consequence of energy conservation: otherwise perpetual motion.
3. Approaching N pole: coil face becomes N pole (repels); receding: S pole.
4. Work done against opposition appears as electrical energy.

**Rules / formulas**
Direction: induced field opposes change in flux.

**Worked example.** Magnet's N pole pushed towards a ring: current is anticlockwise seen from magnet side.

**Common errors.** Saying induced field opposes the original field itself (it opposes the *change*).

> **🧠 Mnemonic — Lenz's law**
> **"Nature Hates Change"**
> N — Nature (the induced current)
> H — Hates (opposes)
> C — Change (of flux, not the flux itself)
> *Why it sticks:* the induced current behaves like inertia against change.

### 9.6 Motional electromotive force

**Definition.** A conductor of length l moving with velocity v perpendicular to B develops **motional emf** e = B l v.

**Key facts**
1. Arises from Lorentz force on free charges.
2. Rod rotating about one end in B: e = B omega l^2/2.
3. In a closed circuit with resistance R: I = B l v/R.
4. Force opposing: F = B^2 l^2 v/R.

**Rules / formulas**
e = B l v.

**Worked example.** l = 0.5 m, v = 4 m/s, B = 0.3 T: e = 0.6 V.

**Common errors.** Using non-perpendicular velocity without sin(theta).

### 9.7 Energy consideration — a quantitative study

**Definition.** Mechanical work done to move the rod against the magnetic retarding force equals electrical energy dissipated.

**Key facts**
1. Power supplied P = F v = B^2 l^2 v^2 / R.
2. Joule heating I^2 R = same value.
3. Confirms Lenz's law and conservation of energy.

**Rules / formulas**
P = B^2 l^2 v^2 / R.

**Worked example.** B = 0.5, l = 1, v = 2, R = 1 ohm: P = 0.25×1×4/1 = 1 W.

**Common errors.** Ignoring retarding force when computing work.

### 9.8 Eddy currents

**Definition.** **Eddy currents** are circulating induced currents in bulk conductors when flux changes.

**Key facts**
1. They oppose the change (Lenz).
2. Applications: magnetic braking in trains, induction furnace, electromagnetic damping (galvanometer), speedometer, induction cooktops.
3. Unwanted heating in transformer cores - reduced by laminating the core.
4. Slotted/laminated cores break the paths.

**Rules / formulas**
Loss proportional to B^2 f^2 t^2 / rho (qualitative).

**Worked example.** A metal plate falling through magnet gap falls slowly due to eddy braking.

**Common errors.** Claiming eddy currents only harmful.

### 9.9 Inductance

**Definition.** **Inductance** is the property of a circuit to oppose change in current; self inductance L = N phi/I; e = - L dI/dt. **Mutual inductance** M gives emf in a neighbouring coil: e2 = - M dI1/dt.

**Key facts**
1. Unit henry (H) = Wb/A = V s/A.
2. Solenoid: L = mu0 n^2 A l.
3. Energy in inductor U = (1/2) L I^2.
4. Two coaxial solenoids: M = mu0 n1 n2 pi r1^2 l.
5. Series: L = L1 + L2 (no coupling); coupled coils M <= sqrt(L1 L2).

**Rules / formulas**
e = - L dI/dt; U = L I^2/2.

**Worked example.** L = 5 mH, current changes 2 A in 0.01 s: e = 5×10^-3×200 = 1 V.

**Common errors.** Saying inductors oppose current (they oppose *change*).

### 9.10 The AC generator

**Definition.** An **AC generator (alternator/dynamo)** converts mechanical energy to electrical by rotating a coil in a magnetic field.

**Key facts**
1. Parts: armature coil, field magnets, slip rings, brushes.
2. e = N B A omega sin(omega t); peak e0 = N B A omega.
3. Frequency in India: 50 Hz.
4. Large generators: hydro, thermal, wind turbines supply the rotation.

**Rules / formulas**
e = e0 sin(omega t).

**Worked example.** N=100, A=0.1 m^2, B=0.5 T, nu=50 Hz: e0 = 100×0.5×0.1×314 = 1570 V.

**Common errors.** Mixing slip rings (AC) with split-ring commutator (DC).

---

## Chapter 10 — Alternating Current

### 10.1 Introduction

**Definition.** An **alternating current** varies sinusoidally with time: i = i0 sin(omega t).

**Key facts**
1. Mains: 220 V rms, 50 Hz in India.
2. Easily stepped up/down with transformers.
3. Average over full cycle is zero.

**Rules / formulas**
omega = 2 pi nu.

**Worked example.** nu = 50 Hz: omega = 314 rad/s, T = 20 ms.

**Common errors.** Quoting 220 V as peak.

### 10.2 AC voltage applied to a resistor

**Definition.** For v = v0 sin(omega t) across a resistor, i = (v0/R) sin(omega t); current is in phase with voltage.

**Key facts**
1. Rms value: i_rms = i0/sqrt2 = 0.707 i0; V_rms = v0/sqrt2.
2. Average power P = i_rms^2 R = V_rms^2/R.
3. Mean value over half-cycle 0.637 i0.
4. AC ammeters read rms.

**Rules / formulas**
V_rms = v0/sqrt2.

**Worked example.** 220 V rms: v0 = 311 V.

**Common errors.** Using peak values for power.

### 10.3 Representation of AC current and voltage by rotating vectors — phasors

**Definition.** A **phasor** is a rotating vector of length equal to the amplitude, whose projection on a reference axis gives the instantaneous value.

**Key facts**
1. Angular speed omega; angle between phasors is phase difference.
2. Resistor: V and I phasors parallel.
3. Inductor: V leads I by 90 deg.
4. Capacitor: I leads V by 90 deg.
5. Phasors add as vectors, giving series LCR analysis.

**Rules / formulas**
Projection on y-axis = v0 sin(omega t).

**Worked example.** I along x, V_L along +y, V_C along -y; resultant (V_L - V_C).

**Common errors.** Treating phasors as real spatial vectors.

> **🧠 Mnemonic — Phase relations in AC**
> **CIVIL**
> C-I-V — in a Capacitor, current (I) leads voltage (V)
> V-I-L — in an inductor (L), voltage (V) leads current (I)
> R — resistor: in phase (no letter needed)
> *Why it sticks:* "CIVIL" contains C-I-V and V-I-L as two readings of the same word.

### 10.4 AC voltage applied to an inductor

**Definition.** For L: i = i0 sin(omega t - pi/2); current lags voltage by 90 deg; **inductive reactance** X_L = omega L.

**Key facts**
1. X_L = 2 pi nu L (ohm); proportional to frequency; zero for DC.
2. Average power over a cycle is zero.
3. i0 = v0/X_L.
4. Choke coil reduces current without much power loss.

**Rules / formulas**
X_L = omega L.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 31.4 ohm.

**Common errors.** Saying an inductor consumes power.

### 10.5 AC voltage applied to a capacitor

**Definition.** For C: i = i0 sin(omega t + pi/2); current leads voltage by 90 deg; **capacitive reactance** X_C = 1/(omega C).

**Key facts**
1. X_C falls with frequency; infinite for DC (blocks DC).
2. Average power zero.
3. i0 = v0/X_C.

**Rules / formulas**
X_C = 1/(omega C).

**Worked example.** C = 10 microF, 50 Hz: X_C = 1/(314×10^-5) = 318 ohm.

**Common errors.** Using X_C proportional to frequency.

### 10.6 AC voltage applied to a series LCR circuit

**Definition.** In a series LCR circuit, impedance Z = sqrt(R^2 + (X_L - X_C)^2); tan(phi) = (X_L - X_C)/R.

**Key facts**
1. I0 = V0/Z.
2. **Resonance** at omega0 = 1/sqrt(LC): X_L = X_C, Z = R (minimum), current maximum, phi = 0.
3. Resonant frequency nu0 = 1/(2 pi sqrt(LC)).
4. Quality factor Q = omega0 L/R = 1/(omega0 C R) = (1/R) sqrt(L/C); bandwidth = R/L (angular) or R/(2 pi L); sharpness of resonance.
5. Below resonance circuit is capacitive; above, inductive.

**Rules / formulas**
Z = sqrt(R^2 + (omega L - 1/omega C)^2).

**Worked example.** R = 3, X_L = 8, X_C = 4: Z = sqrt(9 + 16) = 5 ohm. If V = 100 V, I = 20 A.

**Common errors.** Adding R, X_L, X_C arithmetically; ignoring the phase.

### 10.7 Power in an AC circuit — the power factor

**Definition.** Average power P = V_rms I_rms cos(phi); cos(phi) = R/Z is the **power factor**.

**Key facts**
1. Pure R: cos phi = 1; pure L or C: cos phi = 0 (wattless current).
2. At resonance cos phi = 1.
3. Apparent power V_rms I_rms (VA); true power = apparent × cos phi.
4. Low power factor wastes energy; improved by capacitors.

**Rules / formulas**
P = V I cos phi.

**Worked example.** V = 200 V, I = 2 A, phi = 60 deg: P = 200 × 2 × 0.5 = 200 W.

**Common errors.** Using P = VI regardless of phase.

### 10.8 LC oscillations

**Definition.** A charged capacitor connected to an inductor oscillates: energy swings between electric (q^2/2C) and magnetic (L i^2/2) forms.

**Key facts**
1. Equation: L d^2q/dt^2 + q/C = 0; q = q0 cos(omega0 t).
2. omega0 = 1/sqrt(LC).
3. Total energy constant (ideal): q0^2/2C.
4. Analogue of spring-mass: L = mass, 1/C = spring constant, q = displacement.

**Rules / formulas**
nu = 1/(2 pi sqrt(LC)).

**Worked example.** L = 1 mH, C = 1 microF: omega0 = 1/sqrt(10^-9) = 3.16×10^4 rad/s; nu = 5.03 kHz.

**Common errors.** Ignoring that real circuits damp due to R.

### 10.9 Transformers

**Definition.** A **transformer** changes AC voltage by mutual induction between primary and secondary coils on a common core.

**Key facts**
1. V_s/V_p = N_s/N_p = I_p/I_s (ideal).
2. Step-up: N_s > N_p (V up, I down); step-down opposite.
3. Efficiency = output power/input power.
4. Losses: copper loss (I^2R), eddy (laminated core), hysteresis (soft iron), flux leakage, humming (magnetostriction).
5. Works only with AC.

**Rules / formulas**
V_s/V_p = N_s/N_p.

**Worked example.** N_p = 500, N_s = 100, V_p = 220: V_s = 44 V.

**Common errors.** Believing a step-up transformer increases power.

> **🧠 Mnemonic — Transformer losses**
> **"CEH-FH" — "Copper Eats Heat, Flux Hums"**
> C — Copper loss (I^2 R heating in windings)
> E — Eddy-current loss (cure: laminated core)
> H — Hysteresis loss (cure: soft iron core)
> F — Flux leakage
> H — Humming (vibration) loss
> *Why it sticks:* the sentence lists losses in the order given.

---

## Chapter 11 — Electromagnetic Waves

### 11.1 Introduction

**Definition.** **Electromagnetic (EM) waves** are coupled oscillating electric and magnetic fields propagating through space, predicted by Maxwell and demonstrated by Hertz (1887).

**Key facts**
1. Maxwell's equations unify electricity, magnetism and optics.
2. Speed in vacuum c = 1/sqrt(mu0 epsilon0) = 3×10^8 m/s.
3. Transverse waves, no medium needed.

**Rules / formulas**
c = 1/sqrt(mu0 epsilon0).

**Worked example.** sqrt of 4 pi×10^-7 × 8.85×10^-12 = 3.34×10^-9 s/m: c = 3×10^8 m/s.

**Common errors.** Saying EM waves need a medium.

### 11.2 Displacement current

**Definition.** **Displacement current** I_d = epsilon0 d(phi_E)/dt is the term Maxwell added to Ampère's law to account for a changing electric field.

**Key facts**
1. Between charging capacitor plates there is no conduction current but a changing E; I_d = I_c.
2. Generalised Ampère's law: closed integral B . dl = mu0 (I_c + I_d).
3. Shows a changing E produces B (symmetry with Faraday).
4. Ensures continuity of current.

**Rules / formulas**
I_d = epsilon0 dphi_E/dt.

**Worked example.** Capacitor with I_c = 2 A: I_d between plates also 2 A.

**Common errors.** Calling displacement current a flow of charge.

### 11.3 Electromagnetic waves

**Definition.** EM waves: E and B are perpendicular to each other and to direction of propagation, in phase; E0/B0 = c.

**Key facts**
1. E = E0 sin(kx - omega t) j, B = B0 sin(kx - omega t) k.
2. Energy shared equally between E and B; intensity I = (1/2) epsilon0 E0^2 c.
3. Carry momentum p = U/c; exert radiation pressure.
4. In a medium v = 1/sqrt(mu epsilon).
5. Sources: accelerated charges.

**Rules / formulas**
c = E0/B0; refractive index n = sqrt(mu_r epsilon_r).

**Worked example.** E0 = 300 V/m: B0 = 300/3×10^8 = 10^-6 T.

**Common errors.** Saying E and B are out of phase.

### 11.4 The electromagnetic spectrum

**Definition.** The **EM spectrum** is the entire range of EM waves from radio to gamma rays.

**Key facts** (in order of decreasing wavelength)
1. Radio waves: > 0.1 m; broadcasting, communication.
2. Microwaves: 1 mm - 0.1 m; radar, ovens, satellite links.
3. Infrared: ~700 nm - 1 mm; heat, remote controls, night vision.
4. Visible: 400-700 nm.
5. Ultraviolet: 1 nm-400 nm; sterilisation, ozone absorbs.
6. X-rays: ~10^-8 m to 10^-13 m; medical imaging.
7. Gamma rays: < ~10^-10 m; nuclear origin; cancer therapy.
All travel at c in vacuum; differ in wavelength, frequency, source.

**Rules / formulas**
E = h c / lambda.

**Worked example.** Frequency of 3 cm microwave: 3×10^8/0.03 = 10^10 Hz.

**Common errors.** Saying gamma has the longest wavelength; placing microwaves beyond infrared.

> **🧠 Mnemonic — EM spectrum (long to short wavelength)**
> **"Rabbits Mate In Very Unusual eXpensive Gardens"**
> R — Radio waves
> M — Microwaves
> I — Infrared
> V — Visible
> U — Ultraviolet
> X — X-rays
> G — Gamma rays
> *Why it sticks:* wavelength falls, and frequency/energy rises, along the sentence.

---

## Chapter 12 — Dual Nature of Radiation and Matter

### 12.1 Introduction

**Definition.** Radiation shows both wave and particle properties, as does matter (wave-particle duality).

**Key facts**
1. Wave nature: interference, diffraction, polarisation.
2. Particle nature: photoelectric effect, Compton effect.
3. de Broglie extended duality to matter.

**Rules / formulas**
h = 6.63 × 10^-34 J s.

**Worked example.** hc = 1240 eV nm: photon of 620 nm has 2 eV.

**Common errors.** Thinking duality means light is both in the same experiment.

### 12.2 Electron emission

**Definition.** **Electron emission** is the liberation of electrons from a metal surface by giving them enough energy to overcome the **work function** phi0.

**Key facts**
1. Thermionic emission by heating.
2. Field (cold) emission by strong electric field (~10^8 V/m).
3. Photoelectric emission by light.
4. Work function: minimum energy needed (eV); e.g. Cs ~2.14 eV, Na ~2.3 eV, Pt ~5.65 eV.

**Rules / formulas**
1 eV = 1.6 × 10^-19 J.

**Worked example.** Work function 2.3 eV in joules: 3.68 × 10^-19 J.

**Common errors.** Confusing work function with ionisation energy.

> **🧠 Mnemonic — Types of electron emission**
> **"T-F-P"**
> T — Thermionic (heat)
> F — Field (strong electric field)
> P — Photoelectric (light)
> *Why it sticks:* Heat, Field, Photon - three energy sources.

### 12.3 The photoelectric effect

**Definition.** The **photoelectric effect** is the emission of electrons from a metal surface when light of sufficiently high frequency falls on it (Hertz, Hallwachs, Lenard).

**Key facts**
1. Emitted electrons are called photoelectrons.
2. Instantaneous, no time lag (~10^-9 s).
3. Only light of frequency above threshold causes emission.
4. Photocurrent depends on intensity.

**Rules / formulas**
Threshold frequency nu0 = phi0/h.

**Worked example.** phi0 = 2.0 eV: nu0 = 2×1.6×10^-19/6.63×10^-34 = 4.8×10^14 Hz.

**Common errors.** Stating intensity decides emission.

### 12.4 Experimental study of the photoelectric effect

**Definition.** A photocell with variable anode voltage shows how photocurrent and stopping potential depend on intensity and frequency.

**Key facts**
1. Photocurrent proportional to intensity (at fixed frequency); saturation current at high positive potential.
2. **Stopping potential** V0 is independent of intensity but increases linearly with frequency.
3. Max KE = e V0.
4. Below threshold frequency no emission regardless of intensity.
5. V0 vs nu graph: straight line, slope h/e, intercept on frequency axis = nu0.
6. Cut-off potential is the same for two intensities of the same frequency.

**Rules / formulas**
K_max = e V0; h = e × slope.

**Worked example.** V0 = 1.5 V: K_max = 1.5 eV = 2.4×10^-19 J.

**Common errors.** Saying brighter light raises stopping potential.

### 12.5 The photoelectric effect and the wave theory of light

**Definition.** Classical wave theory fails to explain the effect.

**Key facts**
1. Wave theory predicts K_max should rise with intensity; observed: independent.
2. Predicts no threshold frequency; observed: threshold exists.
3. Predicts a time lag to accumulate energy; observed: instantaneous.
4. Photon (quantum) theory resolves all three.

**Rules / formulas**
Wave theory: energy proportional to intensity; photon: E = h nu.

**Worked example.** Dim UV light (above threshold) ejects electrons immediately, bright red below threshold ejects none.

**Common errors.** Defending wave theory by saying "more intensity gives more energy per electron".

### 12.6 Einstein's photoelectric equation — energy quantum of radiation

**Definition.** **Einstein's equation:** h nu = phi0 + K_max, i.e. K_max = h nu - phi0 = h (nu - nu0).

**Key facts**
1. Photon energy E = h nu = hc/lambda.
2. Max KE depends on frequency only.
3. e V0 = h nu - phi0.
4. Nobel Prize 1921 to Einstein; Millikan verified it.
5. Number of photoelectrons proportional to number of photons.

**Rules / formulas**
K_max = h nu - phi0; E (eV) = 1240/lambda (nm).

**Worked example.** 200 nm UV on metal phi0 = 4.2 eV: E = 6.2 eV; K_max = 2.0 eV; V0 = 2.0 V.

**Common errors.** Using the average KE instead of maximum; forgetting unit conversion eV-J.

### 12.7 The particle nature of light — the photon

**Definition.** A **photon** is a quantum of electromagnetic radiation with energy h nu and momentum h/lambda.

**Key facts**
1. Rest mass zero; speed c.
2. p = E/c = h nu/c = h/lambda.
3. Not deflected by electric or magnetic fields.
4. Photon number flux = intensity/(h nu).
5. In collisions, energy and momentum are conserved (Compton effect).

**Rules / formulas**
E = h nu; p = h / lambda.

**Worked example.** Photon of 500 nm: p = 6.63×10^-34/5×10^-7 = 1.33×10^-27 kg m/s.

**Common errors.** Saying photon has mass m = E/c^2 as "rest mass".

### 12.8 The wave nature of matter

**Definition.** **de Broglie hypothesis:** a moving particle has wavelength lambda = h/p = h/(m v).

**Key facts**
1. For electron accelerated through V: lambda = 12.27/sqrt(V) angstrom (1.227/sqrt V nm).
2. For particle of KE K: lambda = h/sqrt(2 m K).
3. Wavelength of macroscopic objects negligible.
4. Basis of electron microscope.

**Rules / formulas**
lambda = h / sqrt(2 m q V).

**Worked example.** Electron through 100 V: lambda = 12.27/10 = 1.227 angstrom = 0.1227 nm.

**Common errors.** Using this for light photon formula (for photon use hc/E).

### 12.9 The Davisson and Germer experiment

**Definition.** The **Davisson-Germer experiment** (1927) confirmed electron waves by diffraction from a nickel crystal.

**Key facts**
1. Electrons accelerated through 54 V scattered at 50 deg gave maximum intensity.
2. Bragg-type analysis gave lambda = 0.165 nm, matching de Broglie 0.167 nm.
3. G P Thomson independently showed electron diffraction by thin films.
4. Established wave nature of matter.

**Rules / formulas**
Crystal: d sin theta = lambda (with d = 0.215 nm for Ni): lambda = 0.215 × sin 50 = 0.165 nm.

**Worked example.** de Broglie at 54 V: 12.27/sqrt(54) = 1.67 angstrom.

**Common errors.** Mixing up which voltage (54 V) and angle (50 deg).

---

## Chapter 13 — Atoms

### 13.1 Introduction

**Definition.** Atomic models explain the structure of the atom; J J Thomson's "plum pudding" model gave way to Rutherford's nuclear model and then Bohr's quantised model.

**Key facts**
1. Atom is electrically neutral; electrons discovered by Thomson (1897).
2. Thomson model: uniform positive sphere with embedded electrons.
3. Atomic size ~10^-10 m; nucleus ~10^-15 m.

**Rules / formulas**
1 angstrom = 10^-10 m; 1 fermi = 10^-15 m.

**Worked example.** Ratio of atom to nucleus size ~10^5.

**Common errors.** Saying the Thomson model explains large-angle scattering.

### 13.2 Alpha-particle scattering and Rutherford's nuclear model of the atom

**Definition.** In the **Geiger-Marsden experiment** alpha particles from a radioactive source were scattered by thin gold foil; most passed straight, a few deflected at large angles, about 1 in 8000 back.

**Key facts**
1. Conclusion: atom has a tiny, dense, positively charged **nucleus** containing nearly all mass.
2. Electrons orbit the nucleus under Coulomb attraction.
3. Impact parameter b: head-on collision (b = 0) gives scattering by 180 deg.
4. Distance of closest approach r0 = 2 k Z e^2 / K (for alpha of kinetic energy K).
5. Scattering angle decreases as impact parameter b increases (small b gives large deflection).
6. Failures: Rutherford's model is unstable (accelerating electrons radiate and spiral inwards) and cannot explain line spectra.

**Rules / formulas**
r0 = 1/(4 pi epsilon0) × 2 Z e^2 / K.

**Worked example.** Alpha of 5.5 MeV on gold (Z = 79): r0 = 9×10^9 × 2×79×(1.6×10^-19)^2 / (5.5×1.6×10^-13) = 4.1×10^-14 m.

**Common errors.** Thinking most alphas are reflected; they mostly pass.

> **🧠 Mnemonic — Rutherford's three observations**
> **"M-S-B"**
> M — Most pass straight (atom mostly empty)
> S — Some deflected (nucleus is positive)
> B — Very few bounce Back (nucleus small and heavy)
> *Why it sticks:* Mostly, Some, Back - decreasing numbers.

### 13.3 Atomic spectra

**Definition.** **Atomic spectra** are the characteristic wavelengths emitted (emission) or absorbed (absorption) by atoms; discrete line spectra identify elements.

**Key facts**
1. Hydrogen series in the empirical formula: 1/lambda = R (1/n1^2 - 1/n2^2), R = 1.097×10^7 m^-1.
2. Lyman (n1 = 1, UV), Balmer (n1 = 2, visible), Paschen (n1 = 3, IR), Brackett (n1 = 4, IR), Pfund (n1 = 5, IR).
3. Balmer series: first four visible lines H-alpha (656 nm), H-beta (486 nm), H-gamma (434 nm), H-delta (410 nm).
4. Continuous spectra from hot solids; line spectra from excited gases; absorption spectra dark lines.

**Rules / formulas**
1/lambda = R (1/n1^2 - 1/n2^2), n2 > n1.

**Worked example.** Balmer H-alpha: n1 = 2, n2 = 3: 1/lambda = 1.097×10^7 × (1/4 - 1/9) = 1.097×10^7 × 0.1389 = 1.524×10^6; lambda = 656 nm.

**Common errors.** Placing Balmer in the UV.

> **🧠 Mnemonic — Hydrogen spectral series**
> **"Large Boys Play Basketball Properly" — Lyman, Balmer, Paschen, Brackett, Pfund**
> L — Lyman (n=1): ultraviolet
> B — Balmer (n=2): visible
> P — Paschen (n=3): infrared
> B — Brackett (n=4): infrared
> P — Pfund (n=5): infrared
> *Why it sticks:* initials follow n = 1 to 5.

### 13.4 The Bohr model of the hydrogen atom

**Definition.** **Bohr's postulates:** (1) electrons move in certain stable circular orbits without radiating; (2) angular momentum is quantised, m v r = n h/(2 pi); (3) radiation is emitted/absorbed only when an electron jumps between orbits, h nu = E_i - E_f.

**Key facts**
1. Radius r_n = n^2 a0/Z, a0 = 0.529 angstrom.
2. Speed v_n = (Z/n) × 2.19×10^6 m/s.
3. Energy E_n = -13.6 Z^2/n^2 eV.
4. Ground state of H: -13.6 eV; ionisation energy 13.6 eV; first excited -3.4 eV; n = 3: -1.51 eV.
5. Total energy E = -K = U/2 (U = -2K).
6. Limitations: works only for one-electron systems; fails for fine structure and intensities; ignores wave nature.

**Rules / formulas**
r_n proportional to n^2; v_n proportional to 1/n; E_n proportional to -1/n^2.

**Worked example.** Energy to excite H from n = 1 to n = 2: 13.6 - 3.4 = 10.2 eV.

**Common errors.** Using positive energy for bound states.

### 13.5 The line spectra of the hydrogen atom

**Definition.** Bohr's model gives the line spectrum: transitions from n_i to n_f emit wavelengths 1/lambda = R Z^2 (1/n_f^2 - 1/n_i^2).

**Key facts**
1. R = m e^4 / (8 epsilon0^2 h^3 c) = 1.097×10^7 m^-1.
2. Series limit: n_i = infinity.
3. Number of possible lines from level n: n(n-1)/2.
4. Absorption occurs from lower to higher levels; emission from higher to lower.
5. Longest wavelength of a series: n_i = n_f + 1; shortest: n_i = infinity.

**Rules / formulas**
E photon = 13.6 (1/n_f^2 - 1/n_i^2) eV.

**Worked example.** Shortest Lyman wavelength: lambda = 1/R = 91.2 nm; longest Lyman: 1/lambda = R(1 - 1/4) = 0.75 R: 121.6 nm.

**Common errors.** Swapping n_i and n_f.

### 13.6 De Broglie's explanation of Bohr's second postulate of quantisation

**Definition.** An electron orbit is stable only if it holds a whole number of de Broglie wavelengths: 2 pi r = n lambda.

**Key facts**
1. With lambda = h/(mv): m v r = n h/(2 pi), the Bohr condition.
2. Standing wave on the circular orbit; otherwise destructive interference.
3. Supports wave nature of the electron.

**Rules / formulas**
2 pi r_n = n lambda_n.

**Worked example.** In n = 2 orbit: circumference holds 2 wavelengths.

**Common errors.** Saying orbit circumference equals one wavelength for all n.

---

## Chapter 14 — Nuclei

### 14.1 Introduction

**Definition.** The **nucleus** is the central core of the atom made of protons and neutrons (nucleons).

**Key facts**
1. Discovered by Rutherford; neutron by Chadwick (1932).
2. Nuclear density ~2.3×10^17 kg/m^3, same for all nuclei.
3. Nuclear forces hold nucleons together despite proton repulsion.

**Rules / formulas**
1 u = 1.66×10^-27 kg = 931.5 MeV/c^2.

**Worked example.** 1 u in energy: 931.5 MeV.

**Common errors.** Saying electrons are inside the nucleus.

### 14.2 Atomic masses and the composition of the nucleus

**Definition.** The **mass number** A = Z + N (protons + neutrons); isotopes have same Z, different A; isobars same A; isotones same N.

**Key facts**
1. Atomic mass unit: 1/12 of the mass of one carbon-12 atom.
2. Notation: A_Z X.
3. Mass of proton 1.00727 u, neutron 1.00866 u, electron 0.00055 u.
4. Isotopes of hydrogen: protium, deuterium, tritium.

**Rules / formulas**
N = A - Z.

**Worked example.** Chlorine-35 has 17 protons, 18 neutrons.

**Common errors.** Confusing isotopes with isobars.

> **🧠 Mnemonic — Isotopes, isobars, isotones**
> **"Iso-TOPE = same Protons; Iso-BAR = same A (mass); Iso-TONE = same Neutrons"**
> T-O-P-E — Isotopes: same number of Protons (Z)
> B-A-R — Isobars: same mass number A
> T-O-N-E — Isotones: same number of Neutrons
> *Why it sticks:* the key letter (P, A, N) is hidden in each name.

### 14.3 Size of the nucleus

**Definition.** Nuclear radius R = R0 A^(1/3), R0 = 1.2 fm (1.2×10^-15 m).

**Key facts**
1. Volume proportional to A, so density constant.
2. Density = 3 m_u / (4 pi R0^3) ~ 2.3×10^17 kg/m^3.
3. Radius ratio: R1/R2 = (A1/A2)^(1/3).

**Rules / formulas**
R = 1.2 A^(1/3) fm.

**Worked example.** Radius of A = 64: 1.2 × 4 = 4.8 fm. Hence A = 125 has radius 6 fm.

**Common errors.** Using A instead of A^(1/3).

### 14.4 Mass-energy and nuclear binding energy

**Definition.** **Binding energy** is the energy required to separate a nucleus into its constituent nucleons; it equals the **mass defect** × c^2.

**Key facts**
1. Mass defect Delta m = Z m_p + (A - Z) m_n - M.
2. E = Delta m c^2; 1 u -> 931.5 MeV.
3. Binding energy per nucleon peaks near A = 56 (Fe-56, ~8.8 MeV); about 7.6 MeV for U-238; low for light nuclei (H-2 about 1.1 MeV).
4. Fusion of light nuclei and fission of heavy nuclei both increase binding energy per nucleon and release energy.
5. Einstein: E = m c^2.

**Rules / formulas**
BE = [Z m_p + (A - Z) m_n - M] × 931.5 MeV.

**Worked example.** Helium-4: m_p = 1.00728, m_n = 1.00867, M(nucleus) = 4.00151: Delta m = 2(1.00728) + 2(1.00867) - 4.00151 = 0.03039 u; BE = 28.3 MeV; per nucleon 7.07 MeV.

**Common errors.** Using atomic mass with proton mass without balancing electrons (use hydrogen atom mass with atomic mass).

### 14.5 Nuclear force

**Definition.** The **nuclear force** is the strong short-range attractive force between nucleons.

**Key facts**
1. Range ~ 1-2 fm; negligible beyond ~ 2.5 fm.
2. Strongest force in nature (~100 × electromagnetic at 1 fm).
3. Charge independent: p-p, n-n, p-n similar.
4. Saturated (a nucleon interacts with few neighbours); spin dependent; non-central; repulsive below ~0.8 fm.
5. Exchange of pions (Yukawa).

**Rules / formulas**
Potential energy curve minimum near 0.8 fm.

**Worked example.** Large nuclei are unstable as electrostatic repulsion (long range) grows relative to nuclear force.

**Common errors.** Calling the nuclear force electromagnetic.

### 14.6 Radioactivity

**Definition.** **Radioactivity** is the spontaneous disintegration of unstable nuclei with emission of alpha, beta or gamma radiation (Becquerel, 1896).

**Key facts**
1. Law of decay: dN/dt = - lambda N; N = N0 e^(-lambda t).
2. Half-life T1/2 = 0.693/lambda; mean life tau = 1/lambda = 1.44 T1/2.
3. Activity R = lambda N (becquerel = 1 decay/s; curie = 3.7×10^10 Bq).
4. After n half-lives N = N0/2^n.
5. Alpha decay: nucleus emits He-4 (A reduces 4, Z reduces 2).
6. Beta-minus: neutron -> proton + e- + antineutrino (Z+1, A same); beta-plus: proton -> neutron + e+ + neutrino (Z-1).
7. Gamma: excited nucleus drops to lower level, emitting photon (no change in Z, A).
8. Alpha: charge +2e, ionises strongly, least penetrating; beta moderate; gamma weakly ionising, most penetrating.
9. Neutrino required to conserve energy, momentum (Pauli); beta spectrum is continuous.

**Rules / formulas**
N = N0 (1/2)^(t/T1/2).

**Worked example.** 80 g sample with T1/2 = 10 days: after 30 days, 80/8 = 10 g remains.

**Common errors.** Stating half-life depends on amount; saying after two half-lives nothing remains (1/4 remains).

> **🧠 Mnemonic — Alpha, beta, gamma penetration**
> **"A-B-G: Paper, Aluminium, Lead"**
> A — Alpha stopped by Paper
> B — Beta stopped by Aluminium sheet
> G — Gamma needs thick Lead
> *Why it sticks:* the alphabet runs in step with increasing barrier toughness.

### 14.7 Nuclear energy

**Definition.** **Nuclear energy** is energy released in nuclear fission and fusion, from the mass difference of reactants and products.

**Key facts**
1. Fission: heavy nucleus splits, e.g. U-235 + n -> Ba-144 + Kr-89 + 3n + ~200 MeV (typical).
2. Chain reaction needs multiplication factor k >= 1; k = 1 critical (reactor), k > 1 supercritical (bomb).
3. Reactor: fuel (enriched U), moderator (heavy water, graphite slows neutrons), control rods (cadmium/boron absorb neutrons), coolant, shielding.
4. Fusion: light nuclei combine: 4 H -> He + 2 e+ + 2 neutrinos + 26.7 MeV (Sun's proton-proton cycle); requires ~10^7 K (thermonuclear).
5. D + D -> He-3 + n (3.27 MeV); D + T -> He-4 + n + 17.6 MeV.
6. Energy per kg of fuel for fusion is greater than fission.
7. Q value = (mass reactants - mass products) × 931.5 MeV.

**Rules / formulas**
Q = Delta m × 931.5 MeV.

**Worked example.** 1 g U-235 fully fissioned at 200 MeV per nucleus: number = 6.02×10^23/235 = 2.56×10^21; energy = 5.1×10^23 MeV = 8.2×10^10 J.

**Common errors.** Claiming moderators absorb neutrons (they slow them); control rods slow neutrons (they absorb).

> **🧠 Mnemonic — Parts of a nuclear reactor**
> **"FMCCS"**
> F — Fuel (enriched uranium)
> M — Moderator (slows neutrons)
> C — Control rods (absorb neutrons)
> C — Coolant (removes heat)
> S — Shielding (concrete)
> *Why it sticks:* "Fuel Makes Chain, Control Stops".

---

## Chapter 15 — Semiconductor Electronics: Materials, Devices and Simple Circuits

### 15.1 Introduction

**Definition.** **Semiconductor electronics** deals with materials and devices (diodes, transistors, ICs) whose conductivity lies between that of conductors and insulators.

**Key facts**
1. Replaced vacuum tubes: smaller, lower power, faster, no heating up.
2. Silicon and germanium are common elemental semiconductors.
3. Compound: GaAs, CdS, InP.

**Rules / formulas**
Conductivity sigma = e (n_e mu_e + n_h mu_h).

**Worked example.** No heater delay in a transistor, unlike a vacuum tube.

**Common errors.** Saying semiconductors have no free electrons at any temperature.

### 15.2 Classification of metals, conductors and semiconductors

**Definition.** Classification by resistivity/conductivity and by the **energy band** structure: valence band (VB), conduction band (CB), energy gap Eg.

**Key facts**
1. Metals: rho 10^-2 to 10^-8 ohm m; VB and CB overlap or partly filled.
2. Semiconductors: rho 10^-5 to 10^6 ohm m; Eg < ~3 eV (Si 1.1 eV, Ge 0.7 eV).
3. Insulators: rho 10^11 to 10^19 ohm m; Eg > 3 eV (diamond ~5.4 eV).
4. Semiconductor resistivity falls with temperature.

**Rules / formulas**
Eg (insulator) > 3 eV; Eg (semiconductor) < 3 eV.

**Worked example.** Photon needed to excite Si across 1.1 eV: lambda = 1240/1.1 = 1127 nm.

**Common errors.** Saying all materials with gaps of 3 eV are conductors.

### 15.3 Intrinsic semiconductor

**Definition.** A pure semiconductor with n_e = n_h = n_i.

**Key facts**
1. At 0 K it is an insulator.
2. Thermal energy creates electron-hole pairs; holes behave as positive carriers.
3. Si: covalent bonds, each atom has four valence electrons.
4. Conductivity small and strongly temperature dependent.

**Rules / formulas**
n_e = n_h = n_i.

**Worked example.** Doubling T raises n_i sharply (exponentially).

**Common errors.** Saying holes are physical particles like protons.

### 15.4 Extrinsic semiconductor

**Definition.** A **doped** semiconductor. **n-type**: pentavalent donor impurity (P, As, Sb) gives extra electrons. **p-type**: trivalent acceptor (B, Al, In, Ga) gives holes.

**Key facts**
1. n-type: electrons majority, holes minority; donor level just below CB.
2. p-type: holes majority, electrons minority; acceptor level just above VB.
3. Mass action: n_e n_h = n_i^2.
4. Both types are electrically neutral.
5. Doping ~1 part in 10^6 to 10^8.

**Rules / formulas**
n_e n_h = n_i^2.

**Worked example.** n_i = 10^16 m^-3 and n_e = 10^22 in doped Si: n_h = 10^32/10^22 = 10^10 m^-3.

**Common errors.** Saying n-type is negatively charged overall.

> **🧠 Mnemonic — Dopants**
> **"N = Pentavalent (five), P = Trivalent (three)"**
> N — n-type: pentavalent donors (P, As, Sb)
> P — p-type: trivalent acceptors (B, Al, Ga, In)
> *Why it sticks:* "Negative needs a fifth electron"; the p-type has a three-valence hole.

### 15.5 The p-n junction

**Definition.** A **p-n junction** forms when p and n type materials are joined; carriers diffuse across, leaving a **depletion region** and a **barrier potential**.

**Key facts**
1. Diffusion current vs drift current balance at equilibrium.
2. Depletion width ~ micrometres; barrier ~ 0.7 V (Si), 0.3 V (Ge).
3. Forward bias (p to +): barrier decreases, current rises exponentially above ~0.7 V.
4. Reverse bias: barrier increases, tiny leakage (minority carrier) current in microamps.

**Rules / formulas**
I = I0 [exp(eV/kT) - 1].

**Worked example.** Si diode needs about 0.7 V before significant forward conduction.

**Common errors.** Saying reverse bias makes the depletion layer narrower.

### 15.6 Semiconductor diode

**Definition.** A **diode** is a p-n junction with terminals; conducts in forward bias, blocks in reverse bias.

**Key facts**
1. Symbol: arrow from p to n.
2. Forward resistance low (tens of ohms), reverse very high.
3. V-I characteristic: knee at 0.7 V (Si), reverse breakdown at large reverse voltage.
4. Dynamic resistance r = Delta V/Delta I.

**Rules / formulas**
r_d = Delta V / Delta I.

**Worked example.** I changes 20 mA to 30 mA when V changes 0.70 to 0.71 V: r = 0.01/0.01 = 1 ohm.

**Common errors.** Using a static ratio V/I for dynamic resistance.

### 15.7 Application of the junction diode as a rectifier

**Definition.** A **rectifier** converts AC to DC.

**Key facts**
1. Half-wave: one diode; output frequency = input frequency; ripple frequency 50 Hz.
2. Full-wave: two diodes with centre-tapped transformer (or bridge of four); output ripple frequency 100 Hz for 50 Hz input.
3. Filter (capacitor/inductor) smooths ripple.
4. Peak inverse voltage matters.
5. Efficiency: half-wave 40.6%, full-wave 81.2% (ideal).

**Rules / formulas**
Half-wave: I_dc = I_m/pi; full-wave: I_dc = 2 I_m/pi.

**Worked example.** 50 Hz AC into full-wave rectifier: output ripple 100 Hz.

**Common errors.** Quoting full-wave output frequency as 50 Hz.

### 15.8 Special-purpose p-n junction diodes

**Definition.** Diodes designed for special functions.

**Key facts**
1. **Zener diode**: heavily doped; operated in reverse breakdown; voltage regulator.
2. **LED**: forward biased, emits light by recombination; Eg determines colour (GaAs infrared; GaAsP red/yellow; GaP green); low power, long life.
3. **Photodiode**: reverse-biased, current rises with illumination; light detector.
4. **Solar cell**: no bias; converts light to electricity; I-V in fourth quadrant.
5. Zener breakdown mechanism: tunnelling (below ~6 V) and avalanche (above).

**Rules / formulas**
Series resistor R_s = (V_in - V_z)/(I_z + I_L).

**Worked example.** V_in 10 V, V_z 6 V, load 2 mA, I_z 8 mA: R_s = 4/0.01 = 400 ohm.

**Common errors.** Operating an LED in reverse bias.

> **🧠 Mnemonic — Biasing of special diodes**
> **"Zener Reverse, LED Forward, Photodiode Reverse, Solar none"**
> Z — Zener: reverse bias (breakdown region)
> L — LED: forward bias (emits light)
> P — Photodiode: reverse bias (detects light)
> S — Solar cell: no bias
> *Why it sticks:* emitters go forward; detectors and regulators go reverse.

### 15.9 The junction transistor

**Definition.** A **transistor** is a three-terminal device with emitter, base and collector (npn or pnp); can amplify and switch.

**Key facts**
1. Emitter heavily doped, base thin and lightly doped, collector moderately doped, largest area.
2. Active region: emitter-base forward, collector-base reverse.
3. I_E = I_B + I_C; alpha = I_C/I_E (<1); beta = I_C/I_B (50-200); beta = alpha/(1 - alpha).
4. Common emitter amplifier: voltage gain A_v = - beta R_L/R_in; phase inversion 180 deg.
5. As a switch: cut-off (OFF) and saturation (ON).
6. Oscillator: positive feedback with tank (LC) circuit.

**Rules / formulas**
I_E = I_B + I_C; beta = I_C/I_B.

**Worked example.** I_B = 40 microA, beta = 100: I_C = 4 mA; I_E = 4.04 mA.

**Common errors.** Treating alpha as greater than 1.

### 15.10 Digital electronics and logic gates

**Definition.** **Digital electronics** uses binary signals (0, 1). **Logic gates** perform Boolean operations.

**Key facts**
1. OR: Y = A + B (1 if any input 1).
2. AND: Y = A . B (1 only if all inputs 1).
3. NOT: Y = A' (inverts).
4. NAND: (A.B)'; NOR: (A+B)'. NAND and NOR are **universal gates**.
5. XOR: 1 if inputs differ; XNOR: 1 if same.
6. De Morgan: (A + B)' = A'.B'; (A.B)' = A' + B'.
7. Truth table of NAND: 00->1, 01->1, 10->1, 11->0. NOR: 00->1, others 0.

**Rules / formulas**
Boolean algebra: A + A' = 1; A . A' = 0.

**Worked example.** A NAND gate with both inputs tied together behaves as NOT: Y = (A.A)' = A'.

**Common errors.** Writing NOR table like OR; forgetting universality.

> **🧠 Mnemonic — Basic gate outputs**
> **"AND needs ALL, OR needs ONE"**
> A — AND: output 1 only if all inputs are 1
> O — OR: output 1 if at least one input is 1
> N — NAND, NOR: AND, OR followed by NOT (universal gates)
> *Why it sticks:* AND starts with A for All; OR for "one or more".

### 15.11 Integrated circuits

**Definition.** An **integrated circuit (IC)** fabricates many components (transistors, resistors, capacitors) on a single semiconductor chip.

**Key facts**
1. Invented by Jack Kilby and Robert Noyce (1958-59).
2. Levels: SSI, MSI, LSI, VLSI (more than 10^5 components), ULSI.
3. Types: digital and analog (linear) ICs.
4. Moore's law (empirical): number of transistors doubles about every two years.
5. Advantages: small size, low cost, low power, high reliability.

**Rules / formulas**
No formula; Moore's law is an observation.

**Worked example.** A microprocessor holds billions of transistors.

**Common errors.** Calling Moore's law a physical law.

---

## Chapter 16 — Communication Systems

### 16.1 Introduction

**Definition.** **Communication** is the transfer of information from one point to another.

**Key facts**
1. Modes: point-to-point (telephone) and broadcast (radio, TV).
2. Based on propagation of EM waves.
3. Digital and analog signals.

**Rules / formulas**
Information carried by a signal; carrier is a high-frequency wave.

**Worked example.** Radio broadcast reaches many receivers: broadcast mode.

**Common errors.** Confusing the carrier with the message.

### 16.2 Elements of a communication system

**Definition.** A communication system has a **transmitter, channel (medium) and receiver**.

**Key facts**
1. Transmitter: transducer, message signal processor, modulator.
2. Channel: wire, optical fibre, or free space.
3. Receiver: demodulator, amplifier, output transducer.
4. Noise and attenuation, distortion degrade the signal; **repeaters** regenerate; **amplifiers** boost.
5. Transducer converts one form of energy to another (microphone).

**Rules / formulas**
Block flow: information source -> transmitter -> channel -> receiver -> user.

**Worked example.** Telephone: microphone (transducer), line (channel), earphone.

**Common errors.** Placing noise at the transmitter only.

> **🧠 Mnemonic — Basic communication blocks**
> **"T-C-R"**
> T — Transmitter
> C — Channel
> R — Receiver
> *Why it sticks:* Send, Carry, Receive - "TCR".

### 16.3 Basic terminology used in electronic communication systems

**Definition.** Key terms: transducer, signal, noise, attenuation, amplification, range, bandwidth, modulation, demodulation, repeater.

**Key facts**
1. **Signal**: information in electrical form (analog or digital).
2. **Noise**: unwanted disturbance.
3. **Attenuation**: loss of signal strength over distance.
4. **Range**: largest distance for reliable reception.
5. **Modulation**: varying a property of a carrier with the message.
6. **Demodulation**: recovering the message.
7. **Repeater**: receiver + transmitter regenerating the signal.

**Rules / formulas**
Terms only; no formulas.

**Worked example.** A long cable weakens a signal (attenuation); repeaters restore it.

**Common errors.** Using bandwidth and range interchangeably.

### 16.4 Bandwidth of signals

**Definition.** **Bandwidth** of a signal is the range of frequencies it contains.

**Key facts**
1. Speech: 300-3100 Hz (about 2800-3100 Hz bandwidth).
2. Music: up to ~20 kHz.
3. Video: ~4.2 MHz; TV signal about 6 MHz.
4. Digital signals have many harmonics, so require larger bandwidth.

**Rules / formulas**
Bandwidth = f_max - f_min.

**Worked example.** Speech from 300 to 3100 Hz: bandwidth 2800 Hz.

**Common errors.** Thinking bandwidth is the highest frequency alone.

### 16.5 Bandwidth of the transmission medium

**Definition.** The **bandwidth of a channel** is the range of frequencies it can carry with acceptable loss.

**Key facts**
1. Coaxial cable: ~750 MHz.
2. Optical fibre: up to ~100 GHz.
3. Free space: radio to microwave spectrum, shared by regulation (spectrum allocation).
4. Channel bandwidth must be at least that of the signal.

**Rules / formulas**
Channel bandwidth >= signal bandwidth.

**Worked example.** Video signal 6 MHz needs a channel of at least 6 MHz.

**Common errors.** Ignoring channel limits.

### 16.6 Propagation of electromagnetic waves

**Definition.** Radio waves propagate as **ground (surface) waves, sky waves or space waves** depending on frequency.

**Key facts**
1. Ground wave: up to a few MHz (AM broadcast, up to ~1.5 MHz); attenuates quickly.
2. Sky wave: 3-30 MHz; reflected by ionosphere (shortwave); critical frequency f_c = 9 sqrt(N_max) (N in m^-3) – only for frequencies below f_c reflected at vertical incidence.
3. Space wave: above ~30 MHz (VHF/UHF, TV, microwaves); line of sight; satellite communication.
4. Line-of-sight range d = sqrt(2 R h) for a single antenna of height h; two antennas: d = sqrt(2 R h_T) + sqrt(2 R h_R); R = 6.4×10^6 m.
5. Ionosphere layers D, E, F1, F2 (about 65-400 km).

**Rules / formulas**
d = sqrt(2 R h); f_c = 9 sqrt(N_max).

**Worked example.** TV tower height 100 m: d = sqrt(2×6.4×10^6×100) = 35.8 km.

**Common errors.** Believing TV signals are reflected from the ionosphere.

> **🧠 Mnemonic — Modes of propagation**
> **"G-S-S"**
> G — Ground wave (lowest frequencies, hugs the Ground)
> S — Sky wave (mid frequencies, bounce off ionosphere "Sky")
> S — Space wave (highest, straight Space/line of sight)
> *Why it sticks:* the frequency climbs as you go from ground to sky to space.

### 16.7 Modulation and its necessity

**Definition.** **Modulation** is the process of superimposing a low-frequency message signal on a high-frequency carrier wave.

**Key facts**
1. Reasons: practical antenna length (about lambda/4 or lambda/2 - a 3 kHz signal would need ~25 km); effective power radiation (power radiated proportional to 1/lambda^2); mixing of signals from different transmitters avoided by distinct carriers.
2. Carrier c(t) = A_c sin(omega_c t); message m(t) = A_m sin(omega_m t).
3. Types: amplitude (AM), frequency (FM), phase (PM); for digital: ASK, FSK, PSK.
4. Pulse modulation also exists.

**Rules / formulas**
Antenna length l = lambda/4 = c/(4 nu).

**Worked example.** 1 MHz carrier: lambda = 300 m, l = 75 m.

**Common errors.** Saying modulation amplifies the signal.

### 16.8 Amplitude modulation

**Definition.** In **amplitude modulation** the carrier amplitude varies in step with the message signal.

**Key facts**
1. c_m(t) = (A_c + A_m sin omega_m t) sin omega_c t = A_c (1 + m_a sin omega_m t) sin omega_c t.
2. Modulation index m_a = A_m/A_c; should be <= 1 to avoid distortion (over-modulation).
3. Sidebands: frequencies omega_c ± omega_m, i.e. upper (nu_c + nu_m) and lower (nu_c - nu_m); bandwidth = 2 nu_m.
4. AM broadcast: 540-1600 kHz; channel spacing 10 kHz.
5. Power: P_total = P_c (1 + m_a^2/2).

**Rules / formulas**
m_a = A_m/A_c; BW = 2 f_m.

**Worked example.** Carrier 100 V peak, message 60 V peak: m_a = 0.6; 1 MHz carrier, 5 kHz message: sidebands 1.005 MHz and 0.995 MHz; BW 10 kHz.

**Common errors.** Taking m_a above 1; saying the carrier frequency changes in AM.

> **🧠 Mnemonic — AM frequency components**
> **"C, C+m, C-m"**
> C — Carrier frequency nu_c
> U — Upper sideband nu_c + nu_m
> L — Lower sideband nu_c - nu_m
> *Why it sticks:* three components, bandwidth is twice the message frequency.

### 16.9 Production of an amplitude-modulated wave

**Definition.** AM is produced by a **square-law device** (non-linear element) combined with a band-pass filter, or by applying carrier and message to a transistor modulator.

**Key facts**
1. Message m(t) and carrier c(t) added: x(t) = m(t) + c(t).
2. Applied to a square-law device: y = B x + C x^2 (output contains terms at omega_m, omega_c, 2 omega_m, 2 omega_c, omega_c ± omega_m, DC).
3. Band-pass filter centred at omega_c with bandwidth 2 omega_m selects carrier and sidebands, rejects others.
4. The result is the AM wave.

**Rules / formulas**
Output = carrier + (omega_c ± omega_m) terms after filtering.

**Worked example.** Filter centred at 1 MHz with 10 kHz bandwidth passes the 0.995-1.005 MHz band.

**Common errors.** Using a linear device (no new frequencies are generated).

### 16.10 Detection of an amplitude-modulated wave

**Definition.** **Detection (demodulation)** recovers the message from the modulated carrier.

**Key facts**
1. Stages: rectifier (diode) followed by envelope detector (RC low-pass filter).
2. The rectifier removes the negative half; the RC circuit follows the envelope, discarding the carrier.
3. Time constant condition: 1/f_c << RC << 1/f_m.
4. A DC-blocking capacitor removes the DC component.

**Rules / formulas**
1/nu_c << R C << 1/nu_m.

**Worked example.** nu_c = 1 MHz, nu_m = 5 kHz: choose RC around 10^-5 s, between 10^-6 and 2×10^-4 s.

**Common errors.** Choosing RC too large (diagonal clipping) or too small (carrier ripple remains).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Transverse vs longitudinal | TRANSVERSE = "T for Top-and-bottom, L for Along" | T — Transverse: vibration at a Tangle (right angle) to travel; L — Longitudinal: vibration Lies along the line of travel |
| 2 | Pipe harmonics | "OPEN = ALL, CLOSED = ODD" | O — Open pipe: All harmonics (1f, 2f, 3f...); C — Closed pipe: Odd harmonics only (1f, 3f, 5f...) |
| 3 | Loading/filing and beats | "WAX the fork, it Weakens (lower) the pitch; FILE it, the pitch Flies up" | W — Wax/loading — Weaker (lower) frequency; F — Filing — Frequency rises |
| 4 | Doppler signs | "Observer On top, Source Below" | O — Observer velocity goes in numerator (+ if towards); S — Source velocity goes in denominator (- if towards) |
| 5 | Cartesian sign convention | "Right is Right, Left is Lost" (RL) | R — Right of the pole (direction of incident light): positive distances; L — Left of the pole: negative distances; heights upward positive |
| 6 | TIR conditions | "D-R-G" | D — from Dense medium; R — to Rarer medium; G — Greater than critical angle |
| 7 | Colour order of the spectrum | VIBGYOR | V — Violet; I — Indigo; B — Blue; G — Green; Y — Yellow; O — Orange; R — Red |
| 8 | Eye defects | "MY CONCAVE, HYPER CONVEX" | M — Myopia (short-sight): Concave lens; H — Hypermetropia (long-sight): Convex lens |
| 9 | Fringe width factors | "LAMBDA-Distance over d" | L — Longer wavelength - wider fringes; D — Distant screen - wider fringes; d — small slit separation (lowercase) - wider fringes |
| 10 | Brewster's angle | "TAN-n" | T — Tan of the polarising angle; N — equals refractive index n |
| 11 | Properties of charge | "ACQ" | A — Additive; C — Conserved; Q — Quantised |
| 12 | Dipole fields | "Axial Twice, Equator Opposite" | A — Axial field is Twice (2kp/r^3), along p; E — Equatorial field is half of that, Opposite to p |
| 13 | Field dependence on r | "Line One, Sheet None, Point Two" | L — Line charge: E proportional to 1/r (power one); S — Sheet: E independent of r (power none); P — Point/sphere: E proportional to 1/r^2 (power two) |
| 14 | Capacitors vs resistors | "Capacitors are Contrary" | P — Parallel: capacitances add directly (resistors: reciprocals); S — Series: reciprocals add (resistors: add directly) |
| 15 | Kirchhoff's laws | "J-Q, L-E" | J — Junction law: Q (charge) conserved; L — Loop law: E (energy) conserved |
| 16 | Fleming's left-hand rule (motor effect) | FBI-style: "First = Field, Centre = Current, Thumb = Thrust" | F — First (fore) finger: direction of magnetic Field; C — seCond (centre) finger: direction of Current; T — Thumb: direction of Thrust (force/motion); Left hand, all three mutually perpendicular. |
| 17 | Galvanometer conversion | "Ammeter = Shunt = Small, in Parallel; Voltmeter = Series = Big" | A — Ammeter: low resistance shunt, in parallel; V — Voltmeter: high resistance, in series |
| 18 | Earth's magnetic elements | "D-D-H" | D — Declination; D — Dip (inclination); H — Horizontal component |
| 19 | Magnetic materials | "DIA-Down, PARA-Part, FERRO-Full" | D — Diamagnetic: Down (weakly repelled, chi negative); P — Paramagnetic: Partly attracted (weak, chi small +); F — Ferromagnetic: Fully/strongly attracted |
| 20 | Lenz's law | "Nature Hates Change" | N — Nature (the induced current); H — Hates (opposes); C — Change (of flux, not the flux itself) |
| 21 | Phase relations in AC | CIVIL | C-I-V — in a Capacitor, current (I) leads voltage (V); V-I-L — in an inductor (L), voltage (V) leads current (I); R — resistor: in phase (no letter needed) |
| 22 | Transformer losses | "CEH-FH" — "Copper Eats Heat, Flux Hums" | C — Copper loss (I^2 R heating in windings); E — Eddy-current loss (cure: laminated core); H — Hysteresis loss (cure: soft iron core); F — Flux leakage; H — Humming (vibration) loss |
| 23 | EM spectrum (long to short wavelength) | "Rabbits Mate In Very Unusual eXpensive Gardens" | R — Radio waves; M — Microwaves; I — Infrared; V — Visible; U — Ultraviolet; X — X-rays; G — Gamma rays |
| 24 | Types of electron emission | "T-F-P" | T — Thermionic (heat); F — Field (strong electric field); P — Photoelectric (light) |
| 25 | Rutherford's three observations | "M-S-B" | M — Most pass straight (atom mostly empty); S — Some deflected (nucleus is positive); B — Very few bounce Back (nucleus small and heavy) |
| 26 | Hydrogen spectral series | "Large Boys Play Basketball Properly" — Lyman, Balmer, Paschen, Brackett, Pfund | L — Lyman (n=1): ultraviolet; B — Balmer (n=2): visible; P — Paschen (n=3): infrared; B — Brackett (n=4): infrared; P — Pfund (n=5): infrared |
| 27 | Isotopes, isobars, isotones | "Iso-TOPE = same Protons; Iso-BAR = same A (mass); Iso-TONE = same Neutrons" | T-O-P-E — Isotopes: same number of Protons (Z); B-A-R — Isobars: same mass number A; T-O-N-E — Isotones: same number of Neutrons |
| 28 | Alpha, beta, gamma penetration | "A-B-G: Paper, Aluminium, Lead" | A — Alpha stopped by Paper; B — Beta stopped by Aluminium sheet; G — Gamma needs thick Lead |
| 29 | Parts of a nuclear reactor | "FMCCS" | F — Fuel (enriched uranium); M — Moderator (slows neutrons); C — Control rods (absorb neutrons); C — Coolant (removes heat); S — Shielding (concrete) |
| 30 | Dopants | "N = Pentavalent (five), P = Trivalent (three)" | N — n-type: pentavalent donors (P, As, Sb); P — p-type: trivalent acceptors (B, Al, Ga, In) |
| 31 | Biasing of special diodes | "Zener Reverse, LED Forward, Photodiode Reverse, Solar none" | Z — Zener: reverse bias (breakdown region); L — LED: forward bias (emits light); P — Photodiode: reverse bias (detects light); S — Solar cell: no bias |
| 32 | Basic gate outputs | "AND needs ALL, OR needs ONE" | A — AND: output 1 only if all inputs are 1; O — OR: output 1 if at least one input is 1; N — NAND, NOR: AND, OR followed by NOT (universal gates) |
| 33 | Basic communication blocks | "T-C-R" | T — Transmitter; C — Channel; R — Receiver |
| 34 | Modes of propagation | "G-S-S" | G — Ground wave (lowest frequencies, hugs the Ground); S — Sky wave (mid frequencies, bounce off ionosphere "Sky"); S — Space wave (highest, straight Space/line of sight) |
| 35 | AM frequency components | "C, C+m, C-m" | C — Carrier frequency nu_c; U — Upper sideband nu_c + nu_m; L — Lower sideband nu_c - nu_m |

---

## Sources

1. Parent syllabus file: `../TS_Class-12_Science-PCM.md`, section 4.3 (TGBIE Physics-II syllabus, w.e.f. 2013-14).
2. Telugu Akademi, Intermediate Physics Second Year (Telangana State Board of Intermediate Education).
3. NCERT Physics Part I and II, Class XII (for cross-checking definitions and standard derived results).
4. Standard constants: h = 6.63 x 10^-34 J s; e = 1.6 x 10^-19 C; c = 3 x 10^8 m/s; epsilon0 = 8.85 x 10^-12 C^2 N^-1 m^-2; 1 u = 931.5 MeV/c^2.
