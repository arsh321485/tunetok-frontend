---
notes_for: school|LD|Class-10
board: Kerala Board of Public Examinations (SSLC) — Kerala track, Lakshadweep
level: Class 10 (Secondary / Board)
subject: Physics
textbook: Bhouthikasasthram (ഭൗതികശാസ്ത്രം), SCERT Kerala, Standard X, 2025 revised edition (KCF 2023)
session: 2026-27
mnemonic_count: 13
last_written: 2026-10-08
---

# Lakshadweep Class 10 — Physics: Complete Study Notes
*Based on the syllabus in `../LD_Class-10.md` §3.1 · Textbook: **Bhouthikasasthram**, SCERT Kerala, Standard X (2025 revised)*

## How to use these notes

The parent syllabus gives a **learning-strand map** (nine strands), not a chapter list. Each strand is a `##` unit and each item in its "expected content" cell is a `###` sub-topic. Mnemonics are marked with the brain symbol and collected at the end.

> ⚠️ Unverified — the printed 2025 SCERT book was not opened; chapter titles and exact depth may differ. Content below is standard Class 10 physics at the level the strand map describes. Lakshadweep publishes no syllabus of its own; the Kerala track is followed.

---

## Unit 1 — Electromagnetic induction

### 1.1 Faraday's laws

**Definition.** **Electromagnetic induction** is the production of an emf (and current in a closed circuit) in a conductor when the magnetic flux linked with it changes.

**Key facts**
1. First law: whenever the magnetic flux through a coil changes, an emf is induced; it lasts only while the flux is changing.
2. Second law: the induced emf is proportional to the rate of change of flux (and to the number of turns).
3. Ways to increase emf: faster relative motion, stronger magnet, more turns.
4. Direction of induced current: Lenz's law — it opposes the change causing it.

**Rules.** `emf = −N × (change in flux ÷ time)`. Units: emf in volt, flux in weber, time in second.

**Worked example.** A coil of 100 turns has flux changing by 0.02 Wb in 0.1 s. emf = 100 × 0.02 ÷ 0.1 = 20 V (magnitude).

**Common errors.** Believing a steady magnet inside a coil induces current — only *change* in flux does.

> **🧠 Mnemonic — three ways to raise induced emf**
> **MST**
> M — more turns
> S — stronger magnet
> T — time shorter (faster motion)
> *Why it sticks:* "More Strength, Time-shorter".

### 1.2 AC and DC generators

**Definition.** A **generator** converts mechanical energy into electrical energy by rotating a coil in a magnetic field. An AC generator (alternator) uses **slip rings**; a DC generator uses a **split-ring commutator**.

**Key facts**
1. AC output reverses direction every half rotation; Indian mains frequency is 50 Hz.
2. DC generator's commutator reverses connections each half turn so the external current flows one way.
3. Parts: armature coil, field magnet, brushes, rings/commutator.

**Worked example.** At 50 Hz the current completes 50 cycles per second, so one cycle lasts 1 ÷ 50 = 0.02 s.

**Common errors.** Mixing up slip rings (AC) with the commutator (DC).

> **🧠 Mnemonic — which ring for which generator**
> **"Slip = Alternating, Split = Straight"**
> Slip rings — AC; Split-ring commutator — DC (one direction).
> *Why it sticks:* S–S pairing with A and S(traight).

### 1.3 Transformers

**Definition.** A **transformer** changes the voltage of an alternating supply using mutual induction between two coils on a common core.

**Key facts**
1. Step-up: secondary turns > primary turns; step-down: fewer.
2. Works only on AC.
3. Ideal transformer: power in = power out.

**Rules.** `Vs/Vp = Ns/Np` and `Vp × Ip = Vs × Is` (ideal).

**Worked example.** Np = 200, Ns = 2000, Vp = 220 V: Vs = 220 × 2000 ÷ 200 = 2200 V (step-up). Current falls tenfold.

**Common errors.** Applying a transformer to DC; thinking step-up gives more power (it gives more voltage, less current).

### 1.4 Transmission and distribution

**Definition.** **Transmission** carries power at high voltage from power station to substations; **distribution** delivers it at low voltage to consumers.

**Key facts**
1. Power loss in lines = I²R; stepping up voltage lowers current and hence loss.
2. Step-up transformers at the power station, step-down at substations and local poles.
3. Domestic supply in India: 230 V, 50 Hz (single phase).

**Worked example.** Same power carried at 10 times the voltage means current is 1/10, so I²R loss falls to 1/100.

**Common errors.** Saying loss is proportional to I (it is I²).

---

## Unit 2 — Electric circuits and power

### 2.1 Series and parallel networks

**Definition.** In a **series** circuit components are joined end to end (one path); in **parallel** they are joined across the same two points (many paths).

**Key facts**
1. Series: same current; voltages add; `R = R1 + R2 + …`.
2. Parallel: same voltage; currents add; `1/R = 1/R1 + 1/R2 + …`.
3. Equivalent parallel resistance is less than the smallest branch.
4. Household appliances are in parallel.

**Worked example.** 6 Ω and 3 Ω in parallel: R = (6×3)/(6+3) = 2 Ω. In series: 9 Ω.

**Common errors.** Adding reciprocals but forgetting to invert at the end.

> **🧠 Mnemonic — series vs parallel**
> **"Series: Same current; Parallel: same Potential difference"**
> *Why it sticks:* S–S and P–P.

### 2.2 Resistivity

**Definition.** **Resistivity (ρ)** is the resistance of a conductor of unit length and unit cross-section; it depends on the material (and temperature), not on size.

**Rules.** `R = ρ l / A`; ρ in ohm-metre (Ω m). R ∝ length, R ∝ 1/area.

**Worked example.** Wire of ρ = 1.7×10⁻⁸ Ω m, l = 10 m, A = 1×10⁻⁶ m²: R = 1.7×10⁻⁸ × 10 ÷ 10⁻⁶ = 0.17 Ω.

**Common errors.** Stating that resistivity changes when the wire is stretched (R changes; ρ does not). Also Ohm's law: `V = IR`, constant temperature.

### 2.3 Heating effect

**Definition.** The **heating effect of current** is the production of heat when current flows through a resistance (Joule heating).

**Rules.** `H = I² R t` (joule); also `H = VIt = V²t/R`. Used in heater, iron, fuse, electric bulb filament (tungsten, high melting point).

**Worked example.** 2 A through 10 Ω for 30 s: H = 4 × 10 × 30 = 1200 J.

**Common errors.** Forgetting to square the current.

### 2.4 Electric power and energy

**Definition.** **Power** is the rate of doing electrical work, P = VI (watt). **Energy** = power × time.

**Key facts**
1. 1 kWh (one "unit") = 1000 W × 3600 s = 3.6 × 10⁶ J.
2. `P = VI = I²R = V²/R`.

**Worked example.** A 2 kW heater for 3 h uses 6 kWh; at ₹6 per unit the cost is ₹36.

**Common errors.** Mixing W and kWh; using minutes instead of hours.

### 2.5 Domestic wiring, earthing and safety devices

**Definition.** **Earthing** connects the metal body of an appliance to the ground through the earth wire so leakage current flows to earth.

**Key facts**
1. Wire colours (India): live — red; neutral — black; earth — green.
2. Fuse: low-melting wire in the live line, breaks circuit on overload; rated by current.
3. MCB and ELCB/RCCB switch off automatically on overload/short circuit/leakage.
4. Switch and fuse always on the live wire.

**Worked example.** A 1500 W iron on 230 V draws 1500 ÷ 230 ≈ 6.5 A; choose a 10 A fuse, not 5 A.

**Common errors.** Fuse placed in neutral; using too high a fuse rating.

> **🧠 Mnemonic — Indian wire colours**
> **"Red Rises, Black Balances, Green Grounds"**
> Red — live; Black — neutral; Green — earth.
> *Why it sticks:* R–R, B–B, G–G alliteration.
> ⚠️ Unverified — Kerala books may also mention older colour conventions; confirm with the textbook.

---

## Unit 3 — Electronics

### 3.1 Semiconductors, diodes and rectification

**Definition.** A **semiconductor** (e.g. silicon, germanium) has conductivity between conductor and insulator; doping gives **n-type** (extra electrons) and **p-type** (holes). A **p-n junction diode** conducts when forward biased and blocks when reverse biased.

**Key facts**
1. Rectification: converting AC to DC using diodes.
2. Half-wave: one diode, output only in one half-cycle. Full-wave: two or four diodes (bridge), both half-cycles used.
3. Output is pulsating DC; a capacitor filter smooths it.

**Worked example.** AC of 50 Hz through a half-wave rectifier gives 50 pulses/s; full-wave gives 100 pulses/s.

**Common errors.** Saying a diode conducts in reverse bias; confusing p-type with positively charged material (it is neutral overall).

### 3.2 Transistor as switch and amplifier

**Definition.** A **transistor** is a three-terminal semiconductor device (emitter, base, collector); a small base current controls a large collector current.

**Key facts**
1. Types: npn and pnp.
2. Switch: base current on → collector conducts (ON); base current off → OFF.
3. Amplifier: small input signal at base gives large output at collector.

**Worked example.** If base current changes by 0.1 mA and collector current by 5 mA, current gain = 5 ÷ 0.1 = 50.

**Common errors.** Calling the base the output terminal.

> **🧠 Mnemonic — transistor terminals**
> **E-B-C**
> E — emitter; B — base; C — collector
> *Why it sticks:* alphabetical order E, B, C (emitter, base, collector).

### 3.3 Integrated circuits

**Definition.** An **integrated circuit (IC)** is a complete circuit of many transistors, diodes, resistors and capacitors fabricated on a single small silicon chip.

**Key facts**
1. Advantages: small size, low cost, low power, high reliability.
2. Examples: timer IC (555), amplifier ICs, microprocessors.

**Worked example.** A computer processor holds billions of transistors on one chip; building it from separate parts would be impossible.

**Common errors.** Confusing IC with a single transistor.

### 3.4 Digital electronics primer

**Definition.** **Digital electronics** processes signals having two levels, 0 (low) and 1 (high), using **logic gates**.

**Key facts**
1. AND: output 1 only if all inputs 1. OR: output 1 if any input 1. NOT: inverts.
2. NAND and NOR are AND/OR followed by NOT.
3. Digital signals resist noise better than analogue.

**Worked example.** AND gate with inputs 1,0 → 0. OR gate with 1,0 → 1. NOT of 1 → 0.

**Common errors.** Reading OR as exclusive-OR.

---

## Unit 4 — Wave motion and sound

### 4.1 Wave parameters

**Definition.** A **wave** transfers energy without transferring matter. Parameters: amplitude, wavelength (λ), frequency (f), time period (T), speed (v).

**Rules.** `v = f λ`; `T = 1/f`. Units: m/s, Hz, m, s.

**Worked example.** f = 500 Hz, λ = 0.68 m → v = 340 m/s.

**Common errors.** Confusing frequency with amplitude (pitch vs loudness).

### 4.2 Propagation

**Definition.** **Transverse** waves: particles vibrate perpendicular to the direction of travel (light, water ripples). **Longitudinal** waves: parallel (sound).

**Key facts**
1. Sound needs a material medium; it cannot travel in vacuum.
2. Speed of sound is about 340 m/s in air at room temperature; greater in liquids and solids.
3. Echo needs at least about 17 m between source and reflector (reflected sound heard after 0.1 s).

**Worked example.** Echo heard 2 s after a shout: distance = 340 × 2 ÷ 2 = 340 m.

**Common errors.** Forgetting to halve the time in echo problems.

> **🧠 Mnemonic — wave type vs vibration**
> **"Transverse = Across, Longitudinal = Along"**
> *Why it sticks:* T–A and L–A pairing.

### 4.3 Resonance

**Definition.** **Resonance** is the large-amplitude vibration of a body when the frequency of an external periodic force equals its natural frequency.

**Key facts**
1. Examples: swing pushed at the right rhythm; a sitar's sympathetic strings; resonance tube.
2. Soldiers break step on bridges to avoid resonance damage.

**Worked example.** Tuning fork of 256 Hz held over an air column: the column resonates when its natural frequency matches 256 Hz, giving loud sound.

**Common errors.** Saying resonance needs equal amplitudes (it needs equal frequencies).

### 4.4 Sound in daily life

**Key facts**
1. Pitch depends on frequency; loudness on amplitude; quality (timbre) on waveform.
2. Audible range for humans: about 20 Hz to 20 000 Hz; below is infrasound, above is ultrasound.
3. Uses of ultrasound: SONAR, medical scanning, cleaning. SONAR is used by fishers and ships (relevant to lagoon and reef depth sounding).
4. Noise pollution is measured in decibels (dB); harmful above sustained high levels.

**Worked example.** SONAR pulse returns after 0.4 s in water where sound travels 1500 m/s: depth = 1500 × 0.4 ÷ 2 = 300 m.

**Common errors.** Confusing pitch with loudness.

---

## Unit 5 — Light — reflection and refraction

### 5.1 Spherical mirrors and lenses

**Definition.** A **concave mirror** converges parallel rays to the focus; a **convex mirror** diverges them. A **convex lens** converges; a **concave lens** diverges.

**Key facts**
1. Focal length f = R/2 for a mirror.
2. Sign convention (New Cartesian): distances measured from the pole/optical centre; along incident direction positive.
3. Concave mirror: shaving mirror, torch reflector; convex mirror: vehicle rear-view.
4. Power of lens P = 1/f (f in metres), unit dioptre (D).

**Worked example.** Lens f = +50 cm = 0.5 m, P = 1/0.5 = +2 D.

**Common errors.** Using cm in power formula.

### 5.2 Mirror and lens formulae

**Rules.** Mirror: `1/v + 1/u = 1/f`. Lens: `1/v − 1/u = 1/f`. (Cartesian convention.)

**Worked example.** Concave mirror f = −10 cm, object at u = −30 cm: 1/v = 1/f − 1/u = −1/10 + 1/30 = −2/30 → v = −15 cm (real image in front).

**Common errors.** Dropping signs; swapping mirror and lens formula.

### 5.3 Magnification

**Rules.** Mirror: `m = −v/u = h′/h`. Lens: `m = v/u = h′/h`. m positive — virtual, erect; m negative — real, inverted. |m| > 1 enlarged.

**Worked example.** Above example: m = −(−15)/(−30) = −0.5, so the image is inverted and half the size.

**Common errors.** Wrong sign between mirror and lens formulas.

### 5.4 Total internal reflection

**Definition.** **Total internal reflection (TIR)** occurs when light going from a denser to a rarer medium is incident at an angle greater than the **critical angle**, and is wholly reflected.

**Key facts**
1. Conditions: denser → rarer; angle of incidence > critical angle.
2. Critical angle C: `sin C = 1/n`.
3. Uses: optical fibres, diamond sparkle, prisms in binoculars, mirage.

**Worked example.** Glass n = 1.5: sin C = 1/1.5 = 0.667, C ≈ 42°.

**Common errors.** Believing TIR can occur from rarer to denser.

> **🧠 Mnemonic — conditions for TIR**
> **"Dense to Rare, Big angle there"**
> D — go from denser to rarer; B — angle beyond critical.
> *Why it sticks:* two short conditions.

### 5.5 Dispersion, prism, spectrum

**Definition.** **Dispersion** is the splitting of white light into its component colours on passing through a prism; the band of colours is the **spectrum**.

**Key facts**
1. Violet bends most, red least; red travels fastest in glass.
2. Rainbow: dispersion plus refraction and TIR in raindrops.
3. Newton's disc: seven colours mixed spin to white.

**Worked example.** White light through a prism spreads from red (top, deviated least) to violet (bottom, deviated most).

**Common errors.** Saying red deviates most.

> **🧠 Mnemonic — colours of the spectrum**
> **VIBGYOR**
> V — violet; I — indigo; B — blue; G — green; Y — yellow; O — orange; R — red
> *Why it sticks:* the standard word; read from least wavelength (violet) to most (red).

---

## Unit 6 — The human eye and optical instruments

### 6.1 Structure and accommodation

**Definition.** The eye forms a real, inverted image on the **retina**. **Accommodation** is the ability of the eye lens to change its focal length to focus objects at different distances.

**Key facts**
1. Cornea: main refraction. Iris and pupil control light. Lens focuses. Ciliary muscles change lens curvature. Retina has rods and cones; optic nerve carries signals.
2. Near point ≈ 25 cm; far point at infinity (normal eye).
3. Looking at near objects: ciliary muscles contract, lens thicker, focal length shorter.
4. Persistence of vision ≈ 1/16 s.

**Worked example.** Reading a book: the lens thickens; looking at distant boats: lens thins.

**Common errors.** Saying the image on the retina is erect.

> **🧠 Mnemonic — light path in the eye**
> **C-P-L-R**
> C — cornea; P — pupil; L — lens; R — retina
> *Why it sticks:* "Clear Pictures Land on Retina" — the order light meets each part.

### 6.2 Defects of vision and correction

**Key facts**
1. **Myopia** (short-sightedness): distant objects blurred; image forms in front of retina; corrected by **concave** lens.
2. **Hypermetropia** (long-sightedness): near objects blurred; image behind retina; corrected by **convex** lens.
3. **Presbyopia**: age-related loss of accommodation; bifocal lenses.
4. **Cataract**: clouding of lens; surgical removal.
5. **Astigmatism**: corrected by cylindrical lens.

**Worked example.** A myopic person with far point 80 cm needs a concave lens of f = −80 cm, P = −1.25 D.

**Common errors.** Swapping the lens types.

> **🧠 Mnemonic — which lens for which defect**
> **"Myopia — Minus (concave); Hyper — Plus (convex)"**
> *Why it sticks:* M–M, and H "plus" fits "hyper".

### 6.3 Simple optical instruments

**Key facts**
1. **Simple microscope (magnifying glass):** convex lens of short focal length, object within f; virtual, erect, magnified image.
2. **Compound microscope:** objective and eyepiece lenses; for tiny objects.
3. **Telescope:** objective of large aperture; for distant objects.
4. **Camera:** convex lens forms real, inverted, diminished image on film/sensor.
5. **Projector:** real, magnified, inverted image on screen.

**Worked example.** A magnifier of f = 5 cm gives magnification about 25/5 = 5 for normal use (relaxed eye uses 25 ÷ f).

**Common errors.** Placing the object beyond f for a magnifier.

---

## Unit 7 — Heat

### 7.1 Specific and latent heat

**Definition.** **Specific heat capacity (c)** is the heat needed to raise the temperature of 1 kg of a substance by 1 K. **Latent heat** is the heat absorbed or released during a change of state at constant temperature.

**Rules.** `Q = m c Δθ`; `Q = m L`. Units: c — J kg⁻¹ K⁻¹; L — J kg⁻¹. Water: c ≈ 4200 J kg⁻¹K⁻¹; latent heat of fusion of ice ≈ 3.34×10⁵ J/kg; of vaporisation ≈ 22.6×10⁵ J/kg.

**Worked example.** Heat for 2 kg water, 20 °C → 70 °C: 2 × 4200 × 50 = 4.2×10⁵ J.

**Common errors.** Using latent heat when temperature is changing, or vice versa.

> **🧠 Mnemonic — heat formulas**
> **"Q = m c Δθ (change of temperature); Q = m L (change of state)"**
> *Why it sticks:* Δθ tells you "temperature changes", L tells you "phase changes".

### 7.2 Thermal expansion

**Definition.** **Thermal expansion** is the increase in size of a body on heating.

**Key facts**
1. Linear, area and volume expansion.
2. Water contracts from 0 to 4 °C (anomalous); maximum density at 4 °C — vital for aquatic life in cold lakes.
3. Gaps in railway tracks, bimetallic strips (thermostat) use expansion.

**Worked example.** Rails left without gaps buckle in summer.

**Common errors.** Assuming all substances expand equally.

### 7.3 Transfer of heat

**Key facts**
1. **Conduction:** through solids by particle collisions, no bulk motion of matter.
2. **Convection:** in fluids by bulk movement; land and sea breezes occur this way — central to island climate.
3. **Radiation:** no medium needed; dark surfaces absorb and emit better.
4. Thermos flask minimises all three.

**Worked example.** Sea breeze by day: land warms faster, air above land rises, cooler sea air flows in.

**Common errors.** Saying heat transfer in space is by convection.

> **🧠 Mnemonic — three modes**
> **CCR**
> C — conduction (contact); C — convection (current); R — radiation (rays)
> *Why it sticks:* "Contact, Current, Rays".

### 7.4 Heat engines at introductory level

**Definition.** A **heat engine** converts heat into mechanical work by a cycle.

**Key facts**
1. Internal combustion (petrol, diesel) engines burn fuel inside the cylinder; steam engines outside.
2. No engine is 100 % efficient; some heat is rejected.
3. Efficiency = work output ÷ heat input.

**Worked example.** Engine takes 1000 J, does 300 J work: efficiency = 30 %.

**Common errors.** Claiming an engine converts all heat to work.

---

## Unit 8 — Force, motion and energy

### 8.1 Momentum

**Definition.** **Momentum** `p = m v` (kg m/s). Force is the rate of change of momentum (Newton's second law).

**Rules.** `F = m a`; in collisions, total momentum is conserved if no external force.

**Worked example.** A 2 kg trolley at 3 m/s hits a stationary 1 kg trolley and they stick: v = 6 ÷ 3 = 2 m/s.

**Common errors.** Ignoring direction (momentum is a vector).

### 8.2 Work, power and energy

**Rules.**
1. Work `W = F s cos θ` (joule); power `P = W/t` (watt).
2. Kinetic energy `½ m v²`; potential energy `m g h`.
3. Law of conservation of energy: energy is neither created nor destroyed.

**Worked example.** 10 kg raised 5 m (g = 10): PE = 10 × 10 × 5 = 500 J; dropped, KE at ground = 500 J, v = 10 m/s.

**Common errors.** Calling work done when the force is perpendicular to motion (W = 0).

### 8.3 Sources of energy and energy conservation

**Key facts**
1. Conventional (non-renewable): coal, petroleum, natural gas. Non-conventional (renewable): solar, wind, tidal, wave, biomass, geothermal.
2. A good fuel has high calorific value, low pollution, easy storage.
3. Lakshadweep: diesel generation with growing solar component (per parent syllabus); shipped fuel makes renewables economically important.
4. Conservation: efficient appliances (LED), switching off unused loads.

**Worked example.** Replacing a 60 W bulb with 9 W LED for 5 h/day saves (51 × 5) ÷ 1000 = 0.255 kWh/day.

**Common errors.** Calling hydropower non-renewable; confusing energy sources with energy forms.

> **🧠 Mnemonic — renewable sources**
> **SWTBG**
> S — solar; W — wind; T — tidal; B — biomass; G — geothermal
> *Why it sticks:* "Sun, Wind, Tide, Bio, Ground".

---

## Unit 9 — Practical work

### 9.1 Circuit assembly and measurement

**Key facts**
1. Ammeter in series (low resistance); voltmeter in parallel (high resistance).
2. Check zero error, polarity and range before reading.
3. Verify Ohm's law: plot V against I; slope = R.

**Worked example.** V = 1.0, 2.0, 3.0 V; I = 0.1, 0.2, 0.3 A → R = 10 Ω each time; graph is a straight line through the origin.

**Common errors.** Connecting the ammeter in parallel (burns it out).

### 9.2 Optical bench work

**Key facts**
1. Place object, lens, screen on a bench; adjust until a sharp image forms.
2. Measure u and v; find f from `1/f = 1/v − 1/u`.
3. Object and screen centred at same height on the axis.

**Worked example.** u = −30 cm, v = +30 cm: 1/f = 1/30 + 1/30, f = 15 cm.

**Common errors.** Not removing parallax between pin and image.

### 9.3 Tabulation, graphing, error

**Key facts**
1. Tabulate with headings and units; take several readings.
2. Plot with labelled axes and scale; draw best-fit line.
3. Least count = smallest division readable; error = deviation from true value; repeating readings and taking the mean reduces random error.

**Worked example.** Readings 10.2, 10.0, 10.1 cm → mean 10.1 cm.

**Common errors.** Joining points zig-zag instead of a best-fit line.

### 9.4 Maintained lab record

**Key facts**
1. Record: aim, apparatus, procedure, observations, calculation, result, precautions.
2. Written in the same session, signed by the teacher; continuous-evaluation marks depend on it.

**Worked example.** After an Ohm's law experiment: observation table, graph, result "R = 10 Ω", sources of error noted.

**Common errors.** Copying results from a classmate.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | three ways to raise induced emf | MST | M — more turns; S — stronger magnet; T — time shorter (faster motion) |
| 2 | which ring for which generator | "Slip = Alternating, Split = Straight" | Slip rings — AC; Split-ring commutator — DC (one direction). |
| 3 | series vs parallel | "Series: Same current; Parallel: same Potential difference" | S–S and P–P. |
| 4 | Indian wire colours | "Red Rises, Black Balances, Green Grounds" | Red — live; Black — neutral; Green — earth. |
| 5 | transistor terminals | E-B-C | E — emitter; B — base; C — collector |
| 6 | wave type vs vibration | "Transverse = Across, Longitudinal = Along" | T–A and L–A pairing. |
| 7 | conditions for TIR | "Dense to Rare, Big angle there" | D — go from denser to rarer; B — angle beyond critical. |
| 8 | colours of the spectrum | VIBGYOR | V — violet; I — indigo; B — blue; G — green; Y — yellow; O — orange; R — red |
| 9 | light path in the eye | C-P-L-R | C — cornea; P — pupil; L — lens; R — retina |
| 10 | which lens for which defect | "Myopia — Minus (concave); Hyper — Plus (convex)" | M–M, and H "plus" fits "hyper". |
| 11 | heat formulas | "Q = m c Δθ (change of temperature); Q = m L (change of state)" | Δθ tells you "temperature changes", L tells you "phase changes". |
| 12 | three modes | CCR | C — conduction (contact); C — convection (current); R — radiation (rays) |
| 13 | renewable sources | SWTBG | S — solar; W — wind; T — tidal; B — biomass; G — geothermal |

---

## Sources

- Parent syllabus: `../LD_Class-10.md` (§2.1, §3.1)
- *Bhouthikasasthram*, Standard X — SCERT Kerala, 2025 revised edition (KCF 2023): https://scert.kerala.gov.in/
- Kerala Pareeksha Bhavan (SSLC): https://pareekshabhavan.kerala.gov.in/
- NCERT Class 10 *Science* (for cross-checking standard physics content): https://ncert.nic.in/textbook.php

> Content is standard Class 10 physics composed to the parent syllabus's strand map (the parent notes it is a learning-strand map derived from SCERT's structure, not a published chapter list). Worked examples and mnemonics were composed for these notes.
