---
notes_for: school|CISCE|Class-11
board: CISCE
level: Class 11 (Senior Secondary, ISC)
subject: Electricity & Electronics
textbook: ISC Electricity and Electronics (Kalyani Publishers); Basic Electronics (B.L. Theraja, S. Chand) as supplement
session: 2026-27
mnemonic_count: 33
last_written: 2026-10-09
---

# CISCE Class 11 — Electricity & Electronics: Complete Study Notes
*Based on the syllabus in `../CISCE_Class-11_Vocational.md` (section 3.1) · ISC subject code 870*

## How to use these notes
Eight units, each sub-topic under its own heading with Definition, Key facts, Rules / formulas, Worked example, Common errors and a Mnemonic where there is a list or ordering. Mnemonic blocks carry the brain icon and are decoded line by line; all are collected in the Mnemonics Master List at the end.

> ⚠️ Unverified — The Council publishes no unit-wise marks table for this subject (theory 70, practical 15, project 10, file 5). No single prescribed textbook exists; the content below is standard electrical and electronics theory at this level.

---

## Unit 1 — Electrical fundamentals

### 1.1 SI units

**Definition.** The **SI system** is the internationally agreed metric system; electrical quantities are expressed in units derived from the base unit ampere (A).

**Key facts**
1. Base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).
2. Derived electrical units: coulomb (C = A s), volt (V = J/C), ohm (Ω = V/A), siemens (S = 1/Ω), watt (W = J/s), farad (F = C/V), henry (H = Wb/A), weber (Wb = V s), tesla (T = Wb/m²), hertz (Hz = 1/s).
3. Prefixes: kilo 10^3, mega 10^6, giga 10^9, milli 10^-3, micro 10^-6, nano 10^-9, pico 10^-12.

**Rules / formulas**
Always convert to base units before substituting in a formula, e.g. 4.7 kΩ = 4700 Ω, 220 µF = 220×10^-6 F.

**Worked example**
Convert 25 mA to A: 25 × 10^-3 = 0.025 A. Convert 0.5 MΩ to Ω: 0.5 × 10^6 = 500 000 Ω.

**Common errors**
Confusing m (milli) with M (mega); writing "kw" instead of kW; mixing µ and m.

> **🧠 Mnemonic — SI prefixes in descending order**
> **"Giant Men Keep Many Mice, Not Pets"**
> G — giga 10^9
> M — mega 10^6
> K — kilo 10^3
> M — milli 10^-3
> M — micro 10^-6
> N — nano 10^-9
> P — pico 10^-12
> *Why it sticks:* a silly sentence that runs from biggest to tiniest; the three M's are told apart by position (mega, milli, micro).

### 1.2 Charge, current, potential difference, EMF

**Definition.** **Electric charge** (Q) is a property of matter that experiences force in an electric field; **current** (I) is the rate of flow of charge, I = Q/t; **potential difference** (V) is the work done per unit charge between two points, V = W/Q; **EMF** (E) is the energy supplied per unit charge by a source, measured on open circuit.

**Key facts**
1. Charge of one electron = 1.6 × 10^-19 C; 1 C ≈ 6.25 × 10^18 electrons.
2. Conventional current flows from + to −; electron flow is opposite.
3. EMF is the cause (source rating); p.d. is the effect (drop across a component).
4. Terminal voltage V = E − Ir, where r is internal resistance.

**Rules / formulas**
I = Q/t (A); V = W/Q (V); V = E − Ir.

**Worked example**
A cell of EMF 1.5 V, r = 0.5 Ω supplies 0.6 A. V = 1.5 − 0.6×0.5 = 1.2 V.

**Common errors**
Treating EMF and terminal p.d. as equal when current flows; they are equal only on open circuit.

### 1.3 Ohm's law and its limitations

**Definition.** **Ohm's law:** at constant temperature, the current through a conductor is directly proportional to the potential difference across it, V = IR.

**Key facts**
1. R = V/I is a constant (ohmic conductor); the V–I graph is a straight line through the origin.
2. Not obeyed by diodes, transistors, thermistors, filament lamps (temperature changes), electrolytes and gas-discharge tubes.
3. Valid only if temperature and other physical conditions are constant.

**Rules / formulas**
V = IR; I = V/R; R = V/I.

**Worked example**
A 12 V supply across 240 Ω: I = 12/240 = 0.05 A = 50 mA.

**Common errors**
Calling every R = V/I ratio "Ohm's law"; for non-ohmic devices the ratio exists but is not constant.

> **🧠 Mnemonic — Ohm's law triangle**
> **V over I-R**
> V — on top (voltage)
> I — bottom left (current)
> R — bottom right (resistance)
> *Why it sticks:* cover the wanted quantity; if I R sit side by side they multiply, if V is over one it divides.

### 1.4 Resistors in series and parallel

**Definition.** Resistors are in **series** when the same current passes through each; in **parallel** when the same voltage is across each.

**Key facts**
1. Series: R_total = R1 + R2 + ...; voltage divides in proportion to R.
2. Parallel: 1/R_total = 1/R1 + 1/R2 + ...; current divides inversely to R.
3. Parallel total is always smaller than the smallest branch.
4. Two in parallel: R = R1R2/(R1+R2).

**Rules / formulas**
Series: V_n = V × R_n/R_total. Parallel: I_n = I × R_other/(R1+R2) for two branches.

**Worked example**
6 Ω and 3 Ω in parallel: R = 18/9 = 2 Ω. Add 4 Ω in series: 6 Ω total. On 12 V, I = 2 A.

**Common errors**
Forgetting to invert 1/R at the end; using the series formula for parallel.

### 1.5 Resistivity and temperature coefficient

**Definition.** **Resistivity** (ρ) is the resistance of a unit cube of material, R = ρl/A; the **temperature coefficient of resistance** (α) is the fractional change in resistance per degree rise from a reference temperature.

**Key facts**
1. ρ depends on material and temperature, not on dimensions. Unit: Ω m.
2. Conductivity σ = 1/ρ (S/m).
3. Metals: α positive (R rises with T). Carbon, semiconductors, electrolytes: α negative.
4. Copper ρ ≈ 1.7 × 10^-8 Ω m; Nichrome has high ρ and low α (heaters); Manganin/Constantan have near-zero α (standard resistors).

**Rules / formulas**
R = ρl/A; R_t = R_0(1 + αt) with α at 0 °C (or R_2 = R_1[1 + α(t2 − t1)]).

**Worked example**
Copper wire, l = 100 m, A = 1 mm² = 10^-6 m²: R = 1.7×10^-8 × 100 / 10^-6 = 1.7 Ω.

**Common errors**
Using area in mm² without converting to m²; thinking doubling length doubles ρ (it doubles R only).

### 1.6 Kirchhoff's laws

**Definition.** **KCL:** the algebraic sum of currents at a junction is zero. **KVL:** the algebraic sum of EMFs and p.d.s round any closed loop is zero.

**Key facts**
1. KCL expresses conservation of charge; KVL expresses conservation of energy.
2. Sign convention: currents entering a node +, leaving −; voltage rise +, drop − when traversing the loop.
3. Valid for any lumped network, linear or not.

**Rules / formulas**
ΣI = 0 at a node; ΣE = ΣIR round a loop.

**Worked example**
At a node, 5 A and 3 A enter and 2 A leaves; the unknown I leaving = 5 + 3 − 2 = 6 A.

**Common errors**
Inconsistent loop direction and sign for a battery traversed − to +.

> **🧠 Mnemonic — Which Kirchhoff law is which**
> **"Current Junction, Voltage Loop" (CJ-VL)**
> C — Current law (KCL)
> J — at Junctions (nodes)
> V — Voltage law (KVL)
> L — round Loops
> *Why it sticks:* pairs each law with the place it is applied.

### 1.7 Power and energy

**Definition.** **Electrical power** is the rate of doing electrical work, P = VI (watts); **energy** is power × time (joules or kWh).

**Key facts**
1. P = VI = I²R = V²/R.
2. 1 kWh (one "unit") = 3.6 × 10^6 J.
3. Joule's law: H = I²Rt.
4. Efficiency η = output/input × 100%.

**Rules / formulas**
E (kWh) = P (kW) × t (h); cost = units × tariff.

**Worked example**
A 1500 W heater runs 4 h/day for 30 days at ₹6 per unit: 1.5×4×30 = 180 kWh; cost = ₹1080.

**Common errors**
Using watts and hours directly as kWh; forgetting that P = V²/R falls when voltage drops.

### 1.8 Electrical safety, earthing, fuses and MCBs

**Definition.** **Earthing** connects the metal body of equipment to the ground so that fault current flows to earth and trips the protection; a **fuse** is a thin wire that melts on overcurrent; an **MCB** (miniature circuit breaker) is a resettable switch that trips on overload or short circuit.

**Key facts**
1. Fuse wire: low melting point, high resistance (tin–lead alloy); rated in amperes and fitted in the live wire.
2. MCB trips by bimetallic strip (overload) and electromagnet (short circuit); reusable.
3. Earth wire is connected to the metal casing through the third pin of the plug.
4. India colour code: red/brown live, black/blue neutral, green earth. ⚠️ Unverified — the exact colour convention in a given school's textbook may follow older (red-black-green) or newer (brown-blue-green/yellow) IEC colours.
5. ELCB/RCCB trips on leakage current (typically 30 mA).

**Rules / formulas**
Fuse rating slightly above normal current: I_fuse ≥ P/V, e.g. a 2 kW, 230 V appliance draws 8.7 A, so use a 10 A fuse.

**Worked example**
A 1 kW geyser on 230 V: I = 1000/230 = 4.35 A. A 5 A fuse is suitable.

**Common errors**
Putting the fuse in the neutral; using a very high rated fuse, which defeats protection.

> **🧠 Mnemonic — Wire colours (older Indian convention)**
> **"Red Rules Live, Black Neutral, Green Grounded"**
> R — Red: Live
> B — Black: Neutral
> G — Green: Earth
> *Why it sticks:* red means danger, therefore live.

---

## Unit 2 — DC circuits and measurement

### 2.1 Network reduction

**Definition.** **Network reduction** simplifies a resistor network to a single equivalent resistance by repeatedly combining series and parallel groups.

**Key facts**
1. Work from the far end of the circuit towards the source.
2. Redraw after every step; label nodes.
3. After finding R_eq, I = V/R_eq, then work back to find branch currents.

**Rules / formulas**
Series: add. Parallel: reciprocal sum. Bridges that are balanced (R1/R2 = R3/R4) carry no current in the middle arm and can be dropped.

**Worked example**
4 Ω in series with (6 Ω ‖ 12 Ω): 6‖12 = 72/18 = 4 Ω; R_eq = 8 Ω. On 16 V, I = 2 A.

**Common errors**
Treating resistors as parallel when they do not share both nodes.

### 2.2 Star–delta transformation

**Definition.** The **star (Y) – delta (Δ) transformation** replaces a three-terminal star network by an equivalent delta (and vice versa) so that a non-series-parallel network can be reduced.

**Key facts**
1. Delta to star: R_a = (R_ab R_ac)/(R_ab + R_bc + R_ca) – each star arm = product of the two adjacent delta arms ÷ sum of all three.
2. Star to delta: R_ab = (sum of pairwise products of star arms) ÷ the star arm opposite.
3. For equal arms: R_Y = R_Δ/3, R_Δ = 3R_Y.

**Rules / formulas**
R_Y = R_Δ/3 (balanced); R_Δ = 3R_Y.

**Worked example**
A balanced delta of 30 Ω each becomes a star of 30/3 = 10 Ω each.

**Common errors**
Using the wrong "adjacent" arms; swapping product-over-sum and sum-over-opposite.

> **🧠 Mnemonic — Star/delta conversion rule**
> **"Delta to star: Product over Sum; Star to delta: Sum over Opposite"**
> P — product of two adjacent delta arms
> S — over the sum of all three delta arms
> S — star→delta: sum of pairwise products
> O — divided by the Opposite star arm
> *Why it sticks:* the star gets smaller (÷3), so it is divided by a big sum; the delta gets bigger, so it is divided by one small arm.

### 2.3 Thevenin's and superposition theorems (introductory)

**Definition.** **Thevenin's theorem:** any linear two-terminal network can be replaced by a single voltage source V_th in series with a resistance R_th. **Superposition theorem:** in a linear network with several sources, the response is the sum of the responses to each source acting alone.

**Key facts**
1. V_th = open-circuit voltage across the terminals; R_th = resistance seen with all independent sources dead.
2. Dead source: voltage source replaced by a short, current source by an open circuit.
3. Load current I_L = V_th/(R_th + R_L).
4. Superposition holds for current and voltage, but not for power.

**Rules / formulas**
I_L = V_th/(R_th + R_L).

**Worked example**
12 V source, 4 Ω series, 12 Ω shunt across terminals AB: V_th = 12×12/16 = 9 V; R_th = 4‖12 = 3 Ω. With R_L = 6 Ω, I_L = 9/9 = 1 A.

**Common errors**
Applying superposition to power; forgetting to deactivate the other sources.

> **🧠 Mnemonic — Thevenin recipe**
> **"Open it, Kill it, Join it" (OKJ)**
> O — Open the load, find V_th
> K — Kill the sources, find R_th
> J — Join V_th, R_th and the load in series
> *Why it sticks:* three verbs in the order you perform them.

### 2.4 Moving-coil and moving-iron instruments

**Definition.** A **moving-coil (PMMC)** instrument has a coil pivoted in the field of a permanent magnet; deflection is proportional to current. A **moving-iron (MI)** instrument deflects a soft-iron vane in the field of a coil carrying the current.

**Key facts**
1. PMMC: uniform linear scale, very sensitive, DC only, needs a rectifier for AC.
2. MI: non-linear (crowded at low end) scale, works on AC and DC, deflection ∝ I².
3. PMMC controlling torque: spiral springs; damping: eddy currents in aluminium former.
4. MI is cheaper and rugged; reads rms on AC.

**Rules / formulas**
PMMC: θ ∝ I. MI: θ ∝ I².

**Worked example**
A PMMC meter with full-scale 1 mA has 0.5 mA through it: deflection is exactly half scale. An MI would give a quarter-scale.

**Common errors**
Using a PMMC voltmeter directly on AC; claiming MI has a linear scale.

> **🧠 Mnemonic — PMMC vs MI**
> **"Magnet = DC, Iron = Any"**
> M — Moving-coil (magnet): DC only, linear scale
> I — Moving-Iron: AC or DC (any), squared (non-linear) scale
> *Why it sticks:* the magnet has a fixed polarity so the coil needs a fixed current direction.

### 2.5 Ammeter, voltmeter, multimeter

**Definition.** An **ammeter** measures current and is connected in series; a **voltmeter** measures p.d. and is connected in parallel; a **multimeter** combines voltage, current and resistance ranges in one instrument.

**Key facts**
1. Ideal ammeter: zero resistance. Ideal voltmeter: infinite resistance.
2. Multimeters are analog (pointer) or digital (DMM).
3. Ohmmeter function uses an internal battery; the component must be de-energised.
4. For AC ranges the DMM uses a rectifier and reads rms for sine waves.

**Rules / formulas**
Voltmeter loading: the lower the meter resistance relative to the circuit, the larger the error.

**Worked example**
To measure the current in a 100 Ω resistor on 5 V, break the circuit and insert the ammeter in series; expect 50 mA.

**Common errors**
Connecting an ammeter across a supply (short circuit, burnt fuse); measuring resistance in a live circuit.

> **🧠 Mnemonic — Meter connection**
> **"A-in-Series, V-in-Parallel" (ASVP)**
> A — Ammeter
> S — Series
> V — Voltmeter
> P — Parallel
> *Why it sticks:* "Amm-series" and "Volt-parallel" – the two letters pair up.

### 2.6 Shunts and multipliers

**Definition.** A **shunt** is a low resistance in parallel with a galvanometer to extend an ammeter's range; a **multiplier** is a high resistance in series with it to make a voltmeter.

**Key facts**
1. Shunt R_sh = I_g R_g/(I − I_g).
2. Multiplier R_s = V/I_g − R_g.
3. Multiplying factor m = I/I_g; R_sh = R_g/(m − 1).

**Rules / formulas**
R_sh = I_g R_g/(I − I_g); R_s = V/I_g − R_g.

**Worked example**
Galvanometer R_g = 50 Ω, I_g = 1 mA. To read 100 mA: R_sh = 0.001×50/0.099 = 0.505 Ω. To read 10 V: R_s = 10/0.001 − 50 = 9950 Ω.

**Common errors**
Using I rather than (I − I_g) in the shunt formula; forgetting to subtract R_g in R_s.

### 2.7 Measurement error

**Definition.** **Error** is the difference between the measured value and the true value; **accuracy** is closeness to the true value and **precision** is repeatability.

**Key facts**
1. Absolute error = measured − true; percentage error = (absolute error / true) × 100.
2. Types: gross (human), systematic (instrument, calibration, loading), random.
3. Accuracy of analog meters is quoted as % of full-scale deflection, so readings near the top of the scale are best.

**Rules / formulas**
% error = (x_m − x_t)/x_t × 100.

**Worked example**
True 10.0 V, meter reads 9.8 V: error = −0.2 V; % = −2%.

**Common errors**
Confusing accuracy with precision; reading at low deflection with a full-scale-percent meter.

---

## Unit 3 — Magnetism and electromagnetism

### 3.1 Magnetic field, flux, flux density

**Definition.** The **magnetic field** is the region around a magnet or current where a magnetic force is felt; **flux** (Φ) is the total number of field lines through an area; **flux density** (B) is flux per unit area, B = Φ/A.

**Key facts**
1. Φ in weber (Wb); B in tesla (T = Wb/m²).
2. Field lines leave N and enter S outside the magnet; they form closed loops and never cross.
3. Field of a long straight current: B = μ0I/2πr; direction by right-hand grip rule.
4. μ0 = 4π × 10^-7 H/m.

**Rules / formulas**
B = Φ/A; B = μH; μ = μ0μr.

**Worked example**
Φ = 0.5 mWb over 25 cm² (25×10^-4 m²): B = 0.5×10^-3 / 25×10^-4 = 0.2 T.

**Common errors**
Using cm² instead of m²; saying field lines start and end at poles.

### 3.2 Magnetic circuits and reluctance

**Definition.** A **magnetic circuit** is the closed path of magnetic flux; **reluctance** (S) is the opposition of the path to flux, the magnetic analogue of resistance.

**Key facts**
1. mmf F = NI (ampere-turns) is analogous to emf.
2. Reluctance S = l/(μ0μrA); unit A-turn/Wb.
3. Ohm's law for magnetic circuit: Φ = mmf/S.
4. An air gap greatly raises reluctance and needs much of the mmf.

**Rules / formulas**
Φ = NI/S, S = l/(μA).

**Worked example**
Iron ring l = 0.4 m, A = 4 cm², μr = 1000, N = 500, I = 0.8 A. S = 0.4 /(4π×10^-7×1000×4×10^-4) = 7.96×10^5 A/Wb; mmf = 400; Φ = 5.03×10^-4 Wb.

**Common errors**
Mixing μr and μ; forgetting that mmf is in ampere-turns, not amperes.

> **🧠 Mnemonic — Electric vs magnetic circuit analogy**
> **"EMF-Current-Resistance ↔ MMF-Flux-Reluctance"**
> E — EMF ↔ mmf
> C — Current ↔ Flux
> R — Resistance ↔ Reluctance
> *Why it sticks:* same sequence, same roles; Ohm's law becomes Φ = mmf/S.

### 3.3 Force on a conductor

**Definition.** A current-carrying conductor in a magnetic field experiences a force F = BIl sinθ, perpendicular to both field and current.

**Key facts**
1. Maximum when conductor ⟂ field (θ = 90°); zero when parallel.
2. Direction by Fleming's left-hand rule (motor rule).
3. Force between two parallel wires: F/l = μ0I1I2/2πd; attractive if currents are in the same direction.
4. This force is the basis of the motor and the moving-coil meter.

**Rules / formulas**
F = BIl sinθ.

**Worked example**
B = 0.5 T, I = 10 A, l = 0.2 m at 90°: F = 0.5×10×0.2 = 1 N.

**Common errors**
Using the right-hand rule here; omitting sinθ.

> **🧠 Mnemonic — Fleming's left-hand rule**
> **"FBI" (Force, B, I) on the left hand**
> F — thumb: Force (motion)
> B — forefinger: field (B)
> I — middle finger: current (I)
> *Why it sticks:* "FBI" gives the order thumb, first finger, second finger; left for motors.

### 3.4 Electromagnetic induction

**Definition.** **Electromagnetic induction** is the production of EMF in a conductor when the magnetic flux linked with it changes.

**Key facts**
1. Faraday's law: e = −N dΦ/dt.
2. Lenz's law: the induced current opposes the change that causes it (the minus sign).
3. Motional EMF: e = Blv sinθ.
4. Direction by Fleming's right-hand rule (generator rule).

**Rules / formulas**
e = N ΔΦ/Δt (magnitude); e = Blv.

**Worked example**
A 200-turn coil's flux changes from 0.04 Wb to 0.01 Wb in 0.1 s: e = 200×0.03/0.1 = 60 V.

**Common errors**
Applying the left-hand rule to a generator; ignoring the negative sign's meaning.

> **🧠 Mnemonic — Motor vs generator hand**
> **"Left for Motor (Lmotor), Right for Generator (Rgen) — 'MoLe, GeRight'"**
> M — Motor
> L — Left hand
> G — Generator
> R — Right hand
> *Why it sticks:* "Mole" for motor-left; "Ge-right" sounds like "gee, right".

### 3.5 Self and mutual inductance

**Definition.** **Self-inductance** (L) is the property of a coil by which it opposes a change of current in itself, e = −L di/dt; **mutual inductance** (M) is the EMF induced in one coil by a changing current in a neighbouring coil.

**Key facts**
1. Unit: henry (H); 1 H gives 1 V when current changes at 1 A/s.
2. L = μ0μrN²A/l for a solenoid.
3. Energy stored W = ½LI².
4. Coupling coefficient k = M/√(L1L2), 0 ≤ k ≤ 1.
5. Series coils: L = L1 + L2 ± 2M.

**Rules / formulas**
e = −L di/dt; e2 = −M di1/dt.

**Worked example**
L = 0.5 H, current falls from 4 A to 0 in 0.02 s: e = 0.5×4/0.02 = 100 V.

**Common errors**
Thinking L depends on current in an air-core coil; forgetting square on N.

### 3.6 Hysteresis and eddy-current losses

**Definition.** **Hysteresis loss** is energy lost in magnetising and demagnetising a core in each AC cycle; **eddy-current loss** is I²R loss from circulating currents induced in the core itself.

**Key facts**
1. Hysteresis loss per cycle ∝ area of the B–H loop; P_h = k_h B_max^1.6 f V (Steinmetz).
2. Eddy loss P_e = k_e B_max² f² t² V.
3. Reduce hysteresis with silicon steel (narrow loop); reduce eddy loss with thin insulated laminations.
4. Both appear as heat; together called iron (core) loss.

**Rules / formulas**
P_h ∝ f; P_e ∝ f² and thickness².

**Worked example**
If frequency doubles at constant B: hysteresis loss doubles, eddy loss quadruples.

**Common errors**
Believing laminations reduce hysteresis loss; they reduce eddy loss.

> **🧠 Mnemonic — Iron loss remedies**
> **"Silicon for Hysteresis, Slices for Eddy"**
> S — Silicon steel cuts Hysteresis loss
> S — Slices (laminations) cut Eddy loss
> *Why it sticks:* pairs each loss with its cure.

---

## Unit 4 — AC fundamentals

### 4.1 Generation of alternating EMF

**Definition.** An **alternating EMF** is produced when a coil rotates at uniform angular speed in a uniform magnetic field; it varies sinusoidally with time, e = E_m sin ωt.

**Key facts**
1. E_m = NBAω.
2. ω = 2πf; T = 1/f. Indian mains: 50 Hz, T = 20 ms.
3. EMF is zero when the coil plane is perpendicular to the field and maximum when parallel.
4. One cycle = 360° (2π rad).

**Rules / formulas**
e = E_m sin(2πft).

**Worked example**
E_m = 325 V, f = 50 Hz: at t = 5 ms, e = 325 sin(2π×50×0.005) = 325 sin(π/2) = 325 V.

**Common errors**
Using degrees in a calculator set to radians (or the reverse).

### 4.2 Instantaneous, average, peak and rms values

**Definition.** **Instantaneous value** is the value at any instant; **peak** (maximum) is the largest value; **average** is the mean over a half cycle; **rms** is the DC-equivalent heating value.

**Key facts**
1. For a sine wave: I_rms = I_m/√2 = 0.707 I_m.
2. I_avg (half cycle) = 2I_m/π = 0.637 I_m; full-cycle average is zero.
3. Mains "230 V" is the rms value, so peak = 230×1.414 ≈ 325 V.
4. AC meters are calibrated in rms.

**Rules / formulas**
V_rms = V_m/√2; V_avg = 2V_m/π.

**Worked example**
I_m = 14.14 A: I_rms = 10 A; I_avg = 0.637×14.14 = 9.0 A.

**Common errors**
Quoting average as zero for rectified waves; using rms in a peak-voltage rating (capacitors, diodes).

### 4.3 Form factor

**Definition.** **Form factor** is the ratio of rms value to average value of a waveform. **Peak factor** (crest factor) is the ratio of peak to rms.

**Key facts**
1. Sine wave: form factor 1.11, peak factor 1.414.
2. Square wave: both factors are 1.
3. Form factor is used to calibrate average-reading meters in rms.

**Rules / formulas**
K_f = V_rms / V_avg; K_p = V_m / V_rms.

**Worked example**
0.707 / 0.637 = 1.11.

**Common errors**
Swapping numerator and denominator (gives 0.9).

### 4.4 Phasor representation

**Definition.** A **phasor** is a rotating vector whose length equals the peak (or rms) value and whose angle shows phase; its projection on the vertical axis gives the instantaneous sine value.

**Key facts**
1. Phasors rotate anticlockwise at ω.
2. Phase difference φ is the angle between two phasors; a leading phasor is ahead anticlockwise.
3. Add phasors vectorially, not arithmetically.
4. Complex form: V = V∠φ = a + jb.

**Rules / formulas**
Resultant magnitude V = √(V_R² + V_X²) for quadrature phasors.

**Worked example**
V_R = 30 V and V_L = 40 V in quadrature: V = √(900+1600) = 50 V.

**Common errors**
Adding rms voltages in a series RL circuit arithmetically (30+40 = 70 V is wrong).

### 4.5 Pure R, L and C circuits

**Definition.** In a **pure resistor** V and I are in phase; in a **pure inductor** current lags voltage by 90°; in a **pure capacitor** current leads voltage by 90°.

**Key facts**
1. R: opposition R. L: inductive reactance X_L = 2πfL (rises with f). C: capacitive reactance X_C = 1/2πfC (falls with f).
2. Pure L and C consume zero average power.
3. Reactance unit: ohm.
4. At DC, X_L = 0 (short) and X_C = ∞ (open).

**Rules / formulas**
X_L = ωL; X_C = 1/ωC.

**Worked example**
L = 0.1 H at 50 Hz: X_L = 2π×50×0.1 = 31.4 Ω. C = 100 µF: X_C = 1/(2π×50×10^-4) = 31.8 Ω.

**Common errors**
Swapping lead/lag; thinking X_C increases with frequency.

> **🧠 Mnemonic — Phase in L and C**
> **"CIVIL"**
> C — Capacitor: I leads V
> I — current
> V — voltage
> I — current
> L — Inductor: V leads I (I lags)
> *Why it sticks:* the word reads C: I before V; L: V before I.

### 4.6 RL, RC and RLC series circuits

**Definition.** In a **series circuit** the same current flows through all elements; the total voltage is the phasor sum of the element voltages.

**Key facts**
1. RL: Z = √(R² + X_L²); current lags V by φ = tan⁻¹(X_L/R).
2. RC: Z = √(R² + X_C²); current leads V by φ = tan⁻¹(X_C/R).
3. RLC: Z = √(R² + (X_L − X_C)²); net inductive if X_L > X_C, capacitive if X_C > X_L.
4. V = √(V_R² + (V_L − V_C)²).

**Rules / formulas**
Z = √(R² + X²), X = X_L − X_C.

**Worked example**
R = 30 Ω, X_L = 80 Ω, X_C = 40 Ω: X = 40; Z = √(900+1600) = 50 Ω. On 100 V, I = 2 A, φ = tan⁻¹(40/30) = 53.1° lagging.

**Common errors**
Adding R and X directly; ignoring that L and C reactances oppose.

### 4.7 Impedance, power factor, active and reactive power

**Definition.** **Impedance** (Z) is the total opposition to AC, Z = V/I; **power factor** is cos φ, the ratio of true power to apparent power.

**Key facts**
1. Active (true) power P = VI cos φ (W).
2. Reactive power Q = VI sin φ (VAr).
3. Apparent power S = VI (VA); S² = P² + Q² (power triangle).
4. pf = R/Z, between 0 and 1; low pf wastes current in supply lines.
5. Improve pf by connecting a capacitor in parallel with an inductive load.

**Rules / formulas**
P = VI cos φ = I²R.

**Worked example**
V = 230 V, I = 5 A, pf = 0.8: S = 1150 VA; P = 920 W; Q = 1150×0.6 = 690 VAr.

**Common errors**
Using VI as true power in a reactive load; confusing leading and lagging pf.

> **🧠 Mnemonic — Three powers**
> **"P-Q-S = Real, Reactive, Show"**
> P — active power, W (real work done)
> Q — reactive power, VAr (shuttles to and fro)
> S — apparent power, VA (what the supply must "show")
> *Why it sticks:* S is the hypotenuse, so S is always the biggest.

### 4.8 Resonance

**Definition.** **Series resonance** occurs when X_L = X_C so that the reactances cancel and the circuit is purely resistive.

**Key facts**
1. f0 = 1/(2π√LC).
2. At resonance Z = R (minimum), current is maximum, pf = 1, V_L = V_C (can exceed supply).
3. Quality factor Q = X_L/R = (1/R)√(L/C); bandwidth BW = f0/Q.
4. Parallel resonance: impedance is maximum, line current minimum (rejector circuit).

**Rules / formulas**
f0 = 1/(2π√(LC)).

**Worked example**
L = 10 mH, C = 0.1 µF: f0 = 1/(2π√(10^-9)) = 1/(2π×3.16×10^-5) ≈ 5.03 kHz.

**Common errors**
Applying "Z minimum" to parallel resonance; forgetting the square root.

> **🧠 Mnemonic — Series resonance effects**
> **"Z Min, I Max, PF One"**
> Z — impedance is minimum (= R)
> I — current is maximum
> PF — power factor is one (unity)
> *Why it sticks:* one-line summary of the three outcomes.

---

## Unit 5 — Semiconductor devices

### 5.1 Intrinsic and extrinsic semiconductors

**Definition.** An **intrinsic semiconductor** is pure (e.g. Si, Ge); an **extrinsic semiconductor** is doped with impurity to increase conductivity.

**Key facts**
1. Si and Ge are tetravalent; band gap Si ≈ 1.1 eV, Ge ≈ 0.7 eV.
2. n-type: pentavalent donors (P, As, Sb); majority electrons.
3. p-type: trivalent acceptors (B, Al, Ga, In); majority holes.
4. Intrinsic: n = p. Conductivity rises with temperature (negative α).
5. Both extrinsic types remain electrically neutral.

**Rules / formulas**
n·p = n_i² (mass-action law).

**Worked example**
If n_i = 1.5×10^10 cm⁻³ and doping gives n = 10^16 cm⁻³, then p = (1.5×10^10)²/10^16 = 2.25×10^4 cm⁻³.

**Common errors**
Saying n-type is negatively charged; it is neutral.

> **🧠 Mnemonic — Dopant valency**
> **"Pentavalent = Negative donor, Trivalent = Positive acceptor"**
> 5 — pentavalent gives electrons: n-type (donor)
> 3 — trivalent creates holes: p-type (acceptor)
> *Why it sticks:* "N" has an extra "5th electron"; "P" is the "three-hole party".

### 5.2 p-n junction

**Definition.** A **p-n junction** is formed when p- and n-type regions meet; carriers diffuse across, leaving a **depletion region** of immobile ions with a built-in barrier potential.

**Key facts**
1. Barrier potential: Si ≈ 0.7 V, Ge ≈ 0.3 V.
2. Depletion region is nearly free of mobile carriers.
3. Diffusion current balances drift current at equilibrium.
4. Barrier potential falls by ~2.5 mV per °C rise.

**Rules / formulas**
No formula needed at this level; V_B(Si) = 0.7 V, V_B(Ge) = 0.3 V.

**Worked example**
A Si diode needs more than 0.7 V forward to conduct appreciably.

**Common errors**
Believing the barrier can be measured with a voltmeter across the diode (it cannot).

### 5.3 Forward and reverse bias

**Definition.** **Forward bias** applies + to p and − to n, narrowing the depletion layer; **reverse bias** applies + to n and − to p, widening it.

**Key facts**
1. Forward: current flows once the applied V exceeds V_B; low resistance.
2. Reverse: only a small leakage (reverse saturation) current of minority carriers, µA in Ge and nA in Si.
3. Excess reverse voltage causes breakdown (avalanche or Zener).

**Rules / formulas**
Always include a series resistor to limit forward current.

**Worked example**
5 V supply, Si diode, 470 Ω: I = (5 − 0.7)/470 = 9.1 mA.

**Common errors**
Connecting a diode without a series resistor.

> **🧠 Mnemonic — Bias polarity**
> **"Positive to P = Pass"**
> P — Positive to P-side
> P — Pass (forward conduction)
> *Why it sticks:* the like letters match; the opposite blocks.

### 5.4 Diode characteristics

**Definition.** The **diode characteristic** is the V–I graph of the junction in forward and reverse bias.

**Key facts**
1. Forward: knee (cut-in) voltage Si 0.6–0.7 V, Ge 0.2–0.3 V; current then rises exponentially.
2. Reverse: tiny constant current until breakdown voltage.
3. Diode equation: I = I_s(e^(V/ηV_T) − 1), V_T ≈ 26 mV at room temperature.
4. Dynamic resistance r_d = ΔV/ΔI.

**Rules / formulas**
r_d ≈ 26 mV / I_F (mA) ohm.

**Worked example**
At 10 mA, r_d ≈ 26/10 = 2.6 Ω.

**Common errors**
Treating the diode as obeying Ohm's law.

### 5.5 Rectification — half-wave, full-wave, bridge

**Definition.** **Rectification** converts AC to pulsating DC using diodes.

**Key facts**
1. Half-wave: 1 diode; V_dc = V_m/π; ripple factor 1.21; efficiency 40.6%; PIV = V_m; ripple frequency = f.
2. Full-wave centre-tap: 2 diodes; V_dc = 2V_m/π; ripple 0.48; efficiency 81.2%; PIV = 2V_m; ripple frequency 2f.
3. Bridge: 4 diodes, no centre tap; V_dc = 2V_m/π; efficiency 81.2%; PIV = V_m; ripple frequency 2f.
4. Transformer utilisation factor is best in the bridge.

**Rules / formulas**
V_dc = V_m/π (HW); 2V_m/π (FW). V_rms (HW) = V_m/2.

**Worked example**
Secondary 12 V rms, bridge: V_m = 17 V; V_dc = 2×17/π = 10.8 V (less 1.4 V diode drops ≈ 9.4 V).

**Common errors**
Using rms instead of peak; forgetting two diodes conduct at a time in a bridge.

> **🧠 Mnemonic — Rectifier diode counts**
> **"1-2-4: Half, Centre-tap, Bridge"**
> 1 — half-wave: one diode
> 2 — full-wave centre-tap: two diodes
> 4 — bridge: four diodes
> *Why it sticks:* simple doubling sequence, ordered as increasing complexity.

### 5.6 Filters

**Definition.** A **filter** smooths the pulsating output of a rectifier to nearly steady DC.

**Key facts**
1. Capacitor input: capacitor in parallel with the load charges at peaks and discharges slowly.
2. Choke input: inductor in series blocks AC ripple.
3. RC (π) filter: C–R–C; LC filter: L with C.
4. Ripple factor for a capacitor filter on full-wave ≈ 1/(4√3 f R_L C).

**Rules / formulas**
Ripple factor γ = I_ac(rms)/I_dc.

**Worked example**
Full-wave, f = 50 Hz, R_L = 1 kΩ, C = 1000 µF: γ ≈ 1/(4×1.732×100×1000×10^-3) = 1/(692.8) ≈ 0.0014.

**Common errors**
Believing larger C always lowers output voltage; it lowers ripple but raises diode surge current.

### 5.7 Zener diode as a regulator

**Definition.** A **Zener diode** is a heavily doped diode designed to operate in reverse breakdown, holding a nearly constant voltage V_Z.

**Key facts**
1. Breakdown by Zener effect (V_Z below ~5 V) or avalanche (above ~7 V).
2. Connected in reverse bias in parallel with the load, with a series resistor R_s.
3. Regulation holds while I_Z lies between I_Zmin and I_Zmax.
4. Power rating P_Z = V_Z × I_Zmax.

**Rules / formulas**
R_s = (V_in − V_Z)/(I_Z + I_L).

**Worked example**
V_in = 12 V, V_Z = 6.2 V, I_L = 20 mA, I_Z = 10 mA: R_s = 5.8/0.03 = 193 Ω; use 180 Ω standard.

**Common errors**
Connecting in forward bias; omitting R_s.

### 5.8 LED and photodiode

**Definition.** A **light emitting diode (LED)** emits light when forward biased because of electron–hole recombination; a **photodiode** is a reverse-biased diode whose current rises with incident light.

**Key facts**
1. LED made of GaAs, GaAsP, GaP (not Si); forward drop 1.8–3.3 V depending on colour.
2. LED current 10–20 mA; requires a series resistor.
3. Photodiode works in reverse bias; reverse current ∝ light intensity.
4. Uses: LED – indicators, displays; photodiode – sensors, optical communication, light meters.

**Rules / formulas**
R = (V_s − V_LED)/I_LED.

**Worked example**
5 V supply, red LED 2 V, 15 mA: R = 3/0.015 = 200 Ω.

**Common errors**
Using photodiode in forward bias; wiring an LED backwards.

> **🧠 Mnemonic — LED vs photodiode bias**
> **"LED Lights up Forward; Photo Peeks in Reverse"**
> L — LED: forward bias, emits light
> P — Photodiode: reverse bias, detects light
> *Why it sticks:* "Forward = Flash"; "Reverse = Receive".

---

## Unit 6 — Transistors and amplifiers

### 6.1 BJT construction, n-p-n and p-n-p

**Definition.** A **bipolar junction transistor (BJT)** is a three-layer, two-junction device with emitter, base and collector terminals.

**Key facts**
1. Emitter: heavily doped, emits carriers. Base: thin, lightly doped. Collector: moderately doped, largest area.
2. n-p-n: majority carriers electrons; arrow on emitter points out. p-n-p: arrow points in.
3. Normal operation: emitter–base forward biased, collector–base reverse biased.
4. I_E = I_B + I_C.
5. α = I_C/I_E (0.95–0.99); β = I_C/I_B (50–300); β = α/(1 − α).

**Rules / formulas**
I_E = I_B + I_C; β = α/(1−α).

**Worked example**
I_B = 40 µA, β = 100: I_C = 4 mA; I_E = 4.04 mA.

**Common errors**
Reversing the arrow direction; treating base as thick.

> **🧠 Mnemonic — Arrow direction**
> **"Not Pointing iN, Pointing iN"**
> NPN — arrow Not Pointing iN (points out)
> PNP — arrow Pointing iN
> *Why it sticks:* the repeated "N/iN" sound locks the pairing.

### 6.2 CB, CE and CC configurations and characteristics

**Definition.** The configuration names the terminal common to input and output: **common-base (CB)**, **common-emitter (CE)** and **common-collector (CC, emitter follower)**.

**Key facts**
1. CB: current gain ≈ α (<1); voltage gain high; input resistance low; no phase shift.
2. CE: current gain β; voltage and power gain high; phase shift 180°; most used amplifier.
3. CC: current gain ≈ β + 1; voltage gain ≈ 1; high input, low output resistance (buffer); no phase shift.
4. CE input characteristic: I_B vs V_BE at constant V_CE; output: I_C vs V_CE at constant I_B (active, saturation, cut-off regions).

**Rules / formulas**
CE: β = ΔI_C/ΔI_B at constant V_CE.

**Worked example**
From an output curve ΔI_C = 2 mA when ΔI_B = 20 µA: β = 2/0.02 = 100.

**Common errors**
Claiming CB has current gain greater than 1.

> **🧠 Mnemonic — Properties of the three configurations**
> **"CE = Gain, CC = Buffer, CB = Low-input"**
> CE — common emitter: high gain, 180° phase shift
> CC — common collector: buffer, voltage gain 1
> CB — common base: low input, current gain < 1
> *Why it sticks:* one role per configuration.

### 6.3 Biasing

**Definition.** **Biasing** sets the DC operating point (Q-point) of a transistor in the active region.

**Key facts**
1. Fixed (base) bias: simple but unstable with β and temperature.
2. Collector-to-base bias: some negative feedback.
3. Voltage-divider bias: most stable; S ≈ 1 + R_B/R_E small.
4. Thermal runaway: rising temperature raises I_C, which heats the device further; an emitter resistor limits it.
5. Q-point should lie near the middle of the load line for undistorted output.

**Rules / formulas**
Fixed bias: I_B = (V_CC − V_BE)/R_B. Load line: V_CE = V_CC − I_C R_C.

**Worked example**
V_CC = 12 V, R_B = 470 kΩ, V_BE = 0.7 V, β = 100, R_C = 2 kΩ: I_B = 11.3/470k = 24 µA; I_C = 2.4 mA; V_CE = 12 − 4.8 = 7.2 V.

**Common errors**
Omitting V_BE; forgetting R_C in load line.

### 6.4 Transistor as a switch and as a small-signal amplifier

**Definition.** As a **switch**, the BJT toggles between cut-off (OFF) and saturation (ON); as an **amplifier**, it works in the active region producing a larger copy of the input signal.

**Key facts**
1. Cut-off: I_B = 0, I_C ≈ 0, V_CE ≈ V_CC.
2. Saturation: V_CE(sat) ≈ 0.2 V; I_C = V_CC/R_C approx.
3. For switching, I_B ≥ I_C(sat)/β.
4. Amplifier needs coupling capacitors, a stable Q-point, and CE gives 180° inversion.

**Rules / formulas**
I_B(min) = I_C(sat)/β.

**Worked example**
To drive a 100 mA relay with β = 100: I_B(min) = 1 mA; use 2 mA for margin; with a 5 V drive R_B = (5 − 0.7)/2 mA ≈ 2.1 kΩ.

**Common errors**
Omitting a flyback diode across a relay coil; driving too little base current so the transistor is not fully saturated.

> **🧠 Mnemonic — Transistor regions**
> **"Cut = Closed gate (off), Sat = Switch on, Active = Amplify"**
> C — Cut-off: OFF
> S — Saturation: ON
> A — Active: Amplifier
> *Why it sticks:* three jobs, three regions in increasing I_B order.

### 6.5 Gain

**Definition.** **Gain** is the ratio of output to input of an amplifier, expressed as a ratio or in decibels.

**Key facts**
1. Voltage gain A_v = V_out/V_in; current gain A_i = I_out/I_in; power gain A_p = A_v × A_i.
2. dB gain = 20 log A_v (voltage) or 10 log A_p (power).
3. Cascade gain: multiply ratios, add dB.
4. CE small-signal: A_v ≈ −β R_C / r_in (negative sign indicates inversion).

**Rules / formulas**
A_dB = 20 log10(V_out/V_in).

**Worked example**
V_in = 10 mV, V_out = 1 V: A_v = 100; gain = 40 dB.

**Common errors**
Using 10 log for voltage ratio; adding ratios instead of multiplying in cascade.

### 6.6 Feedback (introductory)

**Definition.** **Feedback** returns part of the output to the input; it is **negative** if it opposes the input and **positive** if it reinforces it.

**Key facts**
1. Gain with feedback: A_f = A/(1 + Aβ_f) (negative); A/(1 − Aβ_f) (positive).
2. Negative feedback: lowers gain, increases bandwidth and stability, reduces distortion and noise.
3. Positive feedback: raises gain, leads to oscillation (oscillators).
4. Barkhausen condition: loop gain Aβ_f = 1 with zero phase shift.

**Rules / formulas**
A_f = A/(1 + Aβ_f).

**Worked example**
A = 1000, β_f = 0.01: A_f = 1000/(1+10) = 90.9.

**Common errors**
Thinking negative feedback is "bad"; it improves quality at the cost of gain.

> **🧠 Mnemonic — Feedback effects**
> **"Negative = Neat, Positive = Pulsing"**
> N — Negative: stable, less distortion, less gain
> P — Positive: oscillates, more gain
> *Why it sticks:* neat output versus pulsing oscillation.

---

## Unit 7 — Digital electronics

### 7.1 Number systems — binary, octal, hexadecimal, and conversions

**Definition.** A **number system** represents quantities with a base (radix): binary (2), octal (8), decimal (10), hexadecimal (16).

**Key facts**
1. Binary digits 0–1; octal 0–7; hex 0–9 and A–F (A = 10 … F = 15).
2. Binary → octal: group in 3 bits; binary → hex: group in 4 bits (from the right).
3. Decimal → binary: repeated division by 2, read remainders upward.
4. Fractions: repeated multiplication by 2.

**Rules / formulas**
Value = Σ digit × base^position.

**Worked example**
(45)10: 45/2 = 22 r1; 22/2 = 11 r0; 11/2 = 5 r1; 5/2 = 2 r1; 2/2 = 1 r0; 1/2 = 0 r1 → 101101. Octal: 101 101 = 55. Hex: 0010 1101 = 2D.

**Common errors**
Reading remainders downward; grouping bits from the left.

> **🧠 Mnemonic — Hex letters**
> **"A Big Cat Does Eat Fish" = A B C D E F = 10–15**
> A — 10
> B — 11
> C — 12
> D — 13
> E — 14
> F — 15
> *Why it sticks:* the sentence runs alphabetically; add 10 to position.

### 7.2 Binary arithmetic

**Definition.** **Binary arithmetic** performs addition, subtraction, multiplication and division on base-2 numbers.

**Key facts**
1. Addition: 0+0 = 0; 0+1 = 1; 1+1 = 10 (carry 1); 1+1+1 = 11.
2. Subtraction: 0−1 needs a borrow; or use 2's complement.
3. 1's complement: invert all bits; 2's complement: 1's complement + 1.
4. A − B = A + (2's complement of B), discard final carry if present.

**Rules / formulas**
2's complement = invert + 1.

**Worked example**
1011 + 0110: 1011 + 0110 = 10001 (11 + 6 = 17). 7 − 3 using 4 bits: 0111 + 1101 (2's comp of 0011) = 1 0100 → drop carry → 0100 = 4.

**Common errors**
Forgetting to add 1; not discarding the end-around carry in 2's complement.

### 7.3 Logic gates and truth tables

**Definition.** A **logic gate** is a circuit that performs a basic Boolean operation on one or more binary inputs.

**Key facts**
1. AND: Y = A·B (1 only if all inputs 1). OR: Y = A + B (1 if any input 1). NOT: Y = A'.
2. NAND: (A·B)'. NOR: (A+B)'. XOR: A⊕B (1 if inputs differ). XNOR: 1 if inputs are same.
3. NAND and NOR are universal gates.
4. Truth table for n inputs has 2^n rows.

**Rules / formulas**
XOR: Y = AB' + A'B. XNOR: Y = AB + A'B'.

**Worked example**
A B → AND, OR, NAND, NOR, XOR: 00→0,0,1,1,0; 01→0,1,1,0,1; 10→0,1,1,0,1; 11→1,1,0,0,0.

**Common errors**
Confusing NOR with XNOR; thinking XOR means "either, including both".

> **🧠 Mnemonic — Gate outputs**
> **"AND = All, OR = Any, XOR = Odd one"**
> A — AND: output 1 only if All inputs are 1
> O — OR: output 1 if Any input is 1
> X — XOR: output 1 if inputs differ (odd number of 1s)
> *Why it sticks:* the first letters echo the rule; NAND/NOR simply invert them.

### 7.4 Boolean algebra and De Morgan's theorems

**Definition.** **Boolean algebra** is the algebra of binary variables with AND, OR and NOT; **De Morgan's theorems** relate complements of products and sums.

**Key facts**
1. Laws: A+0 = A; A·1 = A; A+1 = 1; A·0 = 0; A+A = A; A·A = A; A+A' = 1; A·A' = 0; (A')' = A.
2. Commutative, associative, distributive: A(B+C) = AB + AC; A + BC = (A+B)(A+C).
3. Absorption: A + AB = A.
4. De Morgan: (A·B)' = A' + B'; (A+B)' = A'·B'.

**Rules / formulas**
Break the line, change the sign.

**Worked example**
Simplify Y = A + A'B: = (A + A')(A + B) = A + B.

**Common errors**
Forgetting to invert each variable; treating A + A'B as irreducible.

> **🧠 Mnemonic — De Morgan**
> **"Break the bar, change the sign"**
> B — Break the bar over the expression
> C — Change AND to OR (or OR to AND)
> I — Invert each individual variable
> *Why it sticks:* a physical action: snap the bar, flip the symbol.

### 7.5 Combinational logic — half and full adder

**Definition.** A **combinational circuit** has outputs that depend only on present inputs; a **half adder** adds two bits, a **full adder** adds two bits plus a carry-in.

**Key facts**
1. Half adder: Sum = A ⊕ B; Carry = A·B (one XOR + one AND).
2. Full adder: Sum = A ⊕ B ⊕ C_in; C_out = AB + C_in(A ⊕ B) (two half adders + OR).
3. Full-adder truth table has 8 rows.
4. Chained full adders form a ripple-carry adder.

**Rules / formulas**
S = A⊕B⊕C_in; C_out = AB + BC_in + AC_in.

**Worked example**
A = 1, B = 1, C_in = 1: Sum = 1⊕1⊕1 = 1; Carry = 1 (total 11 in binary = 3).

**Common errors**
Using OR for sum; applying a half adder beyond the lowest bit.

> **🧠 Mnemonic — Adder outputs**
> **"Sum is XOR, Carry is AND"**
> S — Sum = XOR of the bits
> C — Carry = AND of the bits
> *Why it sticks:* 1 + 1 = 10: sum bit 0 (XOR), carry 1 (AND).

### 7.6 Flip-flops (introductory)

**Definition.** A **flip-flop** is a bistable sequential circuit that stores one bit; its output depends on present inputs and previous state.

**Key facts**
1. SR: S=1,R=0 sets; S=0,R=1 resets; S=R=0 holds; S=R=1 forbidden.
2. D flip-flop: Q follows D at the clock edge.
3. JK flip-flop: like SR but J=K=1 toggles; removes the forbidden state.
4. T flip-flop: T=1 toggles; used in counters (divide-by-2).
5. Edge-triggered flip-flops respond at the clock transition; latches are level-sensitive.

**Rules / formulas**
JK: Q(next) = JQ' + K'Q. D: Q(next) = D. T: Q(next) = T ⊕ Q.

**Worked example**
JK with J = K = 1 and Q = 0: next Q = 1; then 0; output frequency is half the clock.

**Common errors**
Allowing S = R = 1 in an SR latch; confusing toggle and hold.

> **🧠 Mnemonic — JK behaviour**
> **"00 Hold, 01 Reset, 10 Set, 11 Toggle"**
> 00 — J=0, K=0: hold
> 01 — J=0, K=1: reset
> 10 — J=1, K=0: set
> 11 — J=1, K=1: toggle
> *Why it sticks:* binary counting order 0-1-2-3 gives Hold-Reset-Set-Toggle.

---

## Unit 8 — Wiring, machines and applications

### 8.1 Domestic wiring systems and practice

**Definition.** **Domestic wiring** distributes single-phase 230 V, 50 Hz supply from the meter and main switch through distribution board to lights, fans and sockets.

**Key facts**
1. Systems: cleat, casing-and-capping, conduit (surface or concealed – the modern standard), batten.
2. Live and neutral are brought from the energy meter through the main switch/fuse or MCB to a distribution board with separate circuits (lighting 5 A, power 15 A).
3. Switches always in the live line; three-pin sockets carry earth.
4. Two-way switch (staircase) control uses two SPDT switches wired with two interconnecting wires.
5. Wire size selected by current-carrying capacity; copper or aluminium, PVC insulated.

**Rules / formulas**
Load current I = total watts / 230.

**Worked example**
Lighting circuit with ten 40 W lamps: 400 W/230 = 1.74 A; use a 5 A MCB.

**Common errors**
Switching the neutral; running lighting and power on the same circuit.

> **🧠 Mnemonic — Wiring systems**
> **"Cleat, Casing, Conduit, Batten" – "Can Cats Chew Bats?"**
> C — Cleat
> C — Casing and capping
> C — Conduit
> B — Batten
> *Why it sticks:* a funny question lists them in order from simplest to best.

### 8.2 Single-phase and three-phase supply

**Definition.** **Single-phase** supply has one alternating voltage; **three-phase** supply has three voltages of equal magnitude 120° apart in time.

**Key facts**
1. India: single-phase 230 V; three-phase line voltage 415 V (≈ 400 V).
2. Star connection: V_L = √3 V_ph, I_L = I_ph. Delta: V_L = V_ph, I_L = √3 I_ph.
3. Three-phase power P = √3 V_L I_L cos φ.
4. Advantages: constant power, smaller conductors, self-starting motors.
5. Phase sequence R–Y–B.

**Rules / formulas**
P = √3 V_L I_L cos φ.

**Worked example**
415 V, 10 A, pf = 0.8: P = 1.732×415×10×0.8 = 5750 W.

**Common errors**
Using 3 V_ph I_ph without cos φ; mixing line and phase quantities.

> **🧠 Mnemonic — Star and delta relations**
> **"Star: Voltage root-3; Delta: Current root-3"**
> S — Star: V_L = √3 V_ph
> D — Delta: I_L = √3 I_ph
> *Why it sticks:* star points have the "voltage" between lines; delta loops share voltage.

### 8.3 Transformers — construction, working, losses, efficiency

**Definition.** A **transformer** is a static device transferring AC energy between circuits by mutual induction, changing voltage and current without changing frequency.

**Key facts**
1. Construction: laminated silicon-steel core, primary and secondary windings; core-type and shell-type.
2. EMF equation: E = 4.44 f N Φ_m.
3. Turns ratio: V_s/V_p = N_s/N_p = I_p/I_s = K.
4. Losses: iron (hysteresis + eddy) – constant; copper (I²R) – varies with load.
5. Efficiency η = output / (output + iron loss + copper loss); maximum when copper loss = iron loss.
6. Step-up: N_s > N_p; step-down: N_s < N_p.

**Rules / formulas**
V_s/V_p = N_s/N_p; η = P_out/P_in.

**Worked example**
230 V → 12 V, N_p = 920: N_s = 920×12/230 = 48 turns. If P_out = 96 W, iron loss 4 W, copper 4 W: η = 96/104 = 92.3%.

**Common errors**
Applying a DC supply (no induction, winding burns); saying the transformer changes frequency.

> **🧠 Mnemonic — Transformer losses**
> **"Iron is constant, Copper is current"**
> I — Iron loss: constant (hysteresis + eddy)
> C — Copper loss: depends on load current (I²R)
> *Why it sticks:* two words per loss; max efficiency where they match.

### 8.4 DC machines and single-phase motors (introductory)

**Definition.** A **DC machine** converts mechanical to DC electrical energy (generator) or the reverse (motor); a **single-phase motor** runs on a single-phase AC supply.

**Key facts**
1. DC machine parts: yoke, field poles, armature, commutator, brushes.
2. Generator EMF: E = (PΦZN)/(60A); motor back EMF E_b = V − I_aR_a.
3. Types by excitation: shunt, series, compound. Series: high starting torque (traction); shunt: nearly constant speed.
4. Single-phase motors: split-phase, capacitor-start, universal, shaded-pole; not self-starting by themselves, need an auxiliary winding.
5. Universal motor runs on AC or DC (mixers, drills).

**Rules / formulas**
Motor: V = E_b + I_aR_a.

**Worked example**
V = 220 V, R_a = 0.5 Ω, I_a = 10 A: E_b = 220 − 5 = 215 V.

**Common errors**
Believing a single-phase induction motor starts without help.

> **🧠 Mnemonic — DC motor uses**
> **"Series pulls, Shunt steadies"**
> S — Series: strong start (cranes, trains)
> S — Shunt: steady speed (fans, lathes)
> *Why it sticks:* verb pair for the two main types.

### 8.5 Batteries and cells

**Definition.** A **cell** converts chemical energy into electrical energy; a **battery** is a group of cells connected together.

**Key facts**
1. Primary (non-rechargeable): dry (Leclanché) cell 1.5 V, alkaline cell 1.5 V.
2. Secondary (rechargeable): lead-acid 2 V per cell (12 V = 6 cells), Ni-Cd 1.2 V, Ni-MH 1.2 V, Li-ion ≈ 3.6–3.7 V.
3. Lead-acid: Pb negative, PbO2 positive, dilute H2SO4 electrolyte; relative density ≈ 1.25–1.28 when fully charged, falls on discharge.
4. Series cells raise voltage; parallel cells raise current capacity.
5. Capacity measured in ampere-hours (Ah).

**Rules / formulas**
Back-up time = capacity (Ah) / load current (A).

**Worked example**
A 12 V, 100 Ah battery supplying a 5 A load lasts about 100/5 = 20 h (ideal).

**Common errors**
Adding cells in parallel to raise voltage; letting lead-acid cells go fully discharged.

> **🧠 Mnemonic — Lead-acid cell parts**
> **"Pb negative, Peroxide positive, Acid in between"**
> Pb — spongy lead: negative plate
> PbO2 — lead peroxide: positive plate
> H2SO4 — dilute sulphuric acid: electrolyte
> *Why it sticks:* "P-b-minus; P-e-plus" keeps the polarity straight.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | SI prefixes in descending order | "Giant Men Keep Many Mice, Not Pets" | G — giga 10^9; M — mega 10^6; K — kilo 10^3; M — milli 10^-3; M — micro 10^-6; N — nano 10^-9; P — pico 10^-12 |
| 2 | Ohm's law triangle | V over I-R | V — on top (voltage); I — bottom left (current); R — bottom right (resistance) |
| 3 | Which Kirchhoff law is which | "Current Junction, Voltage Loop" (CJ-VL) | C — Current law (KCL); J — at Junctions (nodes); V — Voltage law (KVL); L — round Loops |
| 4 | Wire colours (older Indian convention) | "Red Rules Live, Black Neutral, Green Grounded" | R — Red: Live; B — Black: Neutral; G — Green: Earth |
| 5 | Star/delta conversion rule | "Delta to star: Product over Sum; Star to delta: Sum over Opposite" | P — product of two adjacent delta arms; S — over the sum of all three delta arms; S — star→delta: sum of pairwise products; O — divided by the Opposite star arm |
| 6 | Thevenin recipe | "Open it, Kill it, Join it" (OKJ) | O — Open the load, find V_th; K — Kill the sources, find R_th; J — Join V_th, R_th and the load in series |
| 7 | PMMC vs MI | "Magnet = DC, Iron = Any" | M — Moving-coil (magnet): DC only, linear scale; I — Moving-Iron: AC or DC (any), squared (non-linear) scale |
| 8 | Meter connection | "A-in-Series, V-in-Parallel" (ASVP) | A — Ammeter; S — Series; V — Voltmeter; P — Parallel |
| 9 | Electric vs magnetic circuit analogy | "EMF-Current-Resistance ↔ MMF-Flux-Reluctance" | E — EMF ↔ mmf; C — Current ↔ Flux; R — Resistance ↔ Reluctance |
| 10 | Fleming's left-hand rule | "FBI" (Force, B, I) on the left hand | F — thumb: Force (motion); B — forefinger: field (B); I — middle finger: current (I) |
| 11 | Motor vs generator hand | "Left for Motor (Lmotor), Right for Generator (Rgen) — 'MoLe, GeRight'" | M — Motor; L — Left hand; G — Generator; R — Right hand |
| 12 | Iron loss remedies | "Silicon for Hysteresis, Slices for Eddy" | S — Silicon steel cuts Hysteresis loss; S — Slices (laminations) cut Eddy loss |
| 13 | Phase in L and C | "CIVIL" | C — Capacitor: I leads V; I — current; V — voltage; I — current; L — Inductor: V leads I (I lags) |
| 14 | Three powers | "P-Q-S = Real, Reactive, Show" | P — active power, W (real work done); Q — reactive power, VAr (shuttles to and fro); S — apparent power, VA (what the supply must "show") |
| 15 | Series resonance effects | "Z Min, I Max, PF One" | Z — impedance is minimum (= R); I — current is maximum; PF — power factor is one (unity) |
| 16 | Dopant valency | "Pentavalent = Negative donor, Trivalent = Positive acceptor" | 5 — pentavalent gives electrons: n-type (donor); 3 — trivalent creates holes: p-type (acceptor) |
| 17 | Bias polarity | "Positive to P = Pass" | P — Positive to P-side; P — Pass (forward conduction) |
| 18 | Rectifier diode counts | "1-2-4: Half, Centre-tap, Bridge" | 1 — half-wave: one diode; 2 — full-wave centre-tap: two diodes; 4 — bridge: four diodes |
| 19 | LED vs photodiode bias | "LED Lights up Forward; Photo Peeks in Reverse" | L — LED: forward bias, emits light; P — Photodiode: reverse bias, detects light |
| 20 | Arrow direction | "Not Pointing iN, Pointing iN" | NPN — arrow Not Pointing iN (points out); PNP — arrow Pointing iN |
| 21 | Properties of the three configurations | "CE = Gain, CC = Buffer, CB = Low-input" | CE — common emitter: high gain, 180° phase shift; CC — common collector: buffer, voltage gain 1; CB — common base: low input, current gain < 1 |
| 22 | Transistor regions | "Cut = Closed gate (off), Sat = Switch on, Active = Amplify" | C — Cut-off: OFF; S — Saturation: ON; A — Active: Amplifier |
| 23 | Feedback effects | "Negative = Neat, Positive = Pulsing" | N — Negative: stable, less distortion, less gain; P — Positive: oscillates, more gain |
| 24 | Hex letters | "A Big Cat Does Eat Fish" = A B C D E F = 10–15 | A — 10; B — 11; C — 12; D — 13; E — 14; F — 15 |
| 25 | Gate outputs | "AND = All, OR = Any, XOR = Odd one" | A — AND: output 1 only if All inputs are 1; O — OR: output 1 if Any input is 1; X — XOR: output 1 if inputs differ (odd number of 1s) |
| 26 | De Morgan | "Break the bar, change the sign" | B — Break the bar over the expression; C — Change AND to OR (or OR to AND); I — Invert each individual variable |
| 27 | Adder outputs | "Sum is XOR, Carry is AND" | S — Sum = XOR of the bits; C — Carry = AND of the bits |
| 28 | JK behaviour | "00 Hold, 01 Reset, 10 Set, 11 Toggle" | 00 — J=0, K=0: hold; 01 — J=0, K=1: reset; 10 — J=1, K=0: set; 11 — J=1, K=1: toggle |
| 29 | Wiring systems | "Cleat, Casing, Conduit, Batten" – "Can Cats Chew Bats?" | C — Cleat; C — Casing and capping; C — Conduit; B — Batten |
| 30 | Star and delta relations | "Star: Voltage root-3; Delta: Current root-3" | S — Star: V_L = √3 V_ph; D — Delta: I_L = √3 I_ph |
| 31 | Transformer losses | "Iron is constant, Copper is current" | I — Iron loss: constant (hysteresis + eddy); C — Copper loss: depends on load current (I²R) |
| 32 | DC motor uses | "Series pulls, Shunt steadies" | S — Series: strong start (cranes, trains); S — Shunt: steady speed (fans, lathes) |
| 33 | Lead-acid cell parts | "Pb negative, Peroxide positive, Acid in between" | Pb — spongy lead: negative plate; PbO2 — lead peroxide: positive plate; H2SO4 — dilute sulphuric acid: electrolyte |

---

## Sources
- Parent syllabus: `01-School/Class-11/National/CISCE/CISCE_Class-11_Vocational.md` (section 3.1).
- ISC Electricity and Electronics (Kalyani Publishers); B.L. Theraja, Basic Electronics (S. Chand); NCERT Physics Class 12 (reference for induction, AC, semiconductors).

> ⚠️ Unverified — Several mnemonics were invented for this file; the Council prescribes no single textbook, so the content is standard theory not tied to a board-specific chapter list.
