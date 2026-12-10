---
notes_for: school|CISCE|Class-11
board: CISCE
level: ISC Class 11
subject: Electricity & Electronics
textbook: No single Council-prescribed text; ISC Electricity and Electronics (Kalyani); Basic Electronics (B.L. Theraja)
session: 2026-27
mnemonic_count: 14
last_written: 2026-10-20
---

# CISCE Class 11 — Electricity & Electronics: Complete Study Notes
*Based on the syllabus in `../CISCE_Class-11_Vocational.md` §3.1 · Exam: Theory 70 (3 h) + Practical 15 + Project 10 + File 5*

## How to use these notes
Every unit and sub-topic of the syllabus table appears as its own heading, in syllabus order. Mnemonics are marked with the brain symbol and collected in the Master List at the end.

---

## Unit 1 — Electrical fundamentals

### 1.1 SI units

**Definition.** The **SI** (Système International) is the metric system with seven base units; electrical units derive from the ampere.

**Key facts**
1. Charge: coulomb (C). Current: ampere (A) = 1 C/s. Potential difference/EMF: volt (V) = 1 J/C.
2. Resistance: ohm (Ω) = V/A. Conductance: siemens (S) = 1/Ω. Resistivity: Ω·m.
3. Power: watt (W) = J/s. Energy: joule (J); commercial unit kWh = 3.6 × 10⁶ J.
4. Capacitance: farad (F). Inductance: henry (H). Frequency: hertz (Hz). Magnetic flux: weber (Wb). Flux density: tesla (T).

**Worked example.** Convert 2 kWh to joules: 2 × 3.6 × 10⁶ = 7.2 × 10⁶ J.

**Common errors.** Writing unit symbols of people-named units in lower case (ampere is A, not a); confusing kW (power) with kWh (energy).

> **🧠 Mnemonic — electrical quantity to unit**
> **"VAOW"**
> V — volt (potential difference)
> A — ampere (current)
> O — ohm (resistance)
> W — watt (power)
> *Why it sticks:* the four core quantities V, I, R, P map to V, A, O, W; say it like "wow".

### 1.2 Charge, current, potential difference, EMF

**Definition.** **Charge** is the property of matter that experiences force in an electric field. **Current** I is the rate of flow of charge: I = Q/t. **Potential difference** V between two points is the work done per unit charge in moving it between them: V = W/Q. **EMF** E is the energy supplied per unit charge by a source (work done by the source in driving unit charge round the complete circuit).

**Key facts**
1. Electron charge = 1.6 × 10⁻¹⁹ C; 1 C ≈ 6.25 × 10¹⁸ electrons.
2. Conventional current flows from + to −; electron flow is opposite.
3. EMF is measured on open circuit; terminal p.d. V = E − Ir when current I is drawn (r = internal resistance).

**Worked example.** A current of 3 A flows for 20 s. Q = It = 3 × 20 = 60 C, i.e. 60 × 6.25 × 10¹⁸ = 3.75 × 10²⁰ electrons.

**Common errors.** Treating EMF and terminal p.d. as equal when current flows; saying current is "used up" in a circuit.

### 1.3 Ohm's law and its limitations

**Definition.** **Ohm's law:** at constant temperature (and other physical conditions) the current through a conductor is directly proportional to the p.d. across it: V = IR.

**Rules.** V = IR; I = V/R; R = V/I (R in Ω, V in V, I in A).

**Limitations**
1. Not valid if temperature changes (e.g. lamp filament).
2. Non-ohmic (non-linear) devices: diodes, transistors, thermistors, electrolytes, vacuum tubes.
3. Does not hold for semiconductors, arc lamps, or at very high frequency.

**Worked example.** A 230 V supply drives 0.5 A through a heater. R = 230/0.5 = 460 Ω.

**Common errors.** Using Ohm's law blindly for a diode; ignoring units (mA vs A).

### 1.4 Resistors in series and parallel

**Rules**
1. Series: R_total = R₁ + R₂ + R₃; same current, voltages divide.
2. Parallel: 1/R_total = 1/R₁ + 1/R₂ + 1/R₃; same voltage, currents divide.
3. Two in parallel: R = (R₁R₂)/(R₁ + R₂).
4. Parallel total is always less than the smallest branch.

**Worked example.** 6 Ω and 3 Ω in parallel: R = 18/9 = 2 Ω. Add 4 Ω in series: 6 Ω total.

**Common errors.** Adding reciprocals but forgetting to invert at the end.

> **🧠 Mnemonic — series versus parallel**
> **"Series: Same current, Parallel: Pressure (voltage) same"**
> Series — same current, resistances add
> Parallel — same voltage, reciprocals add
> *Why it sticks:* S–S and P–P pair the circuit type with the quantity that does not change.

### 1.5 Resistivity and temperature coefficient

**Definition.** **Resistivity** ρ is the resistance of a conductor of unit length and unit cross-section: R = ρl/A (ρ in Ω·m). The **temperature coefficient of resistance** α is the fractional change in resistance per °C rise from a reference temperature (usually 0 °C).

**Rules.** R_t = R₀(1 + αt); α positive for metals, negative for semiconductors, carbon and electrolytes. Resistance of a wire is proportional to length and inversely to area.

**Worked example.** A wire of R = 10 Ω has its length doubled by drawing (volume constant, area halves): R′ = ρ(2l)/(A/2) = 4R = 40 Ω.

**Common errors.** Forgetting that stretching a wire also thins it (resistance goes up by factor n² for n-fold length).

### 1.6 Kirchhoff's laws

**Definition.** **KCL (junction law):** the algebraic sum of currents at a junction is zero (current in = current out). **KVL (loop law):** the algebraic sum of EMFs and p.d.s round any closed loop is zero.

**Key facts.** KCL expresses conservation of charge; KVL expresses conservation of energy.

**Worked example.** At a junction, 5 A and 2 A enter, 4 A leaves; the fourth branch carries 5 + 2 − 4 = 3 A out.

**Common errors.** Inconsistent sign convention round a loop; forgetting internal resistance of cells.

> **🧠 Mnemonic — which law is which**
> **"KCL = Current at a junction, KVL = Voltage round a loop"**
> KCL — Current, Junction (charge conserved)
> KVL — Voltage, Loop (energy conserved)
> *Why it sticks:* the middle letter C or V is the quantity being summed.

### 1.7 Power and energy

**Rules.** P = VI = I²R = V²/R (watts). Energy W = Pt (joules, or kWh when P in kW and t in hours). Cost = units (kWh) × tariff.

**Worked example.** A 1500 W heater runs 4 h daily for 30 days at ₹6/unit. Energy = 1.5 × 4 × 30 = 180 kWh; cost = ₹1080.

**Common errors.** Mixing W and kW; using t in seconds with kWh.

### 1.8 Electrical safety, earthing, fuses and MCBs

**Definition.** **Earthing** connects the metal casing of an appliance to the earth through a low-resistance path so that a fault current flows to earth and the protective device operates. A **fuse** is a thin wire of low-melting alloy that melts when current exceeds its rating. An **MCB** (miniature circuit breaker) is a resettable switch that trips by thermal (overload) and magnetic (short circuit) action.

**Key facts**
1. Fuse and switch are placed in the live wire.
2. Fuse wire: tin–lead alloy (low melting point, high resistance).
3. Three-pin plug: live (brown), neutral (blue), earth (green/yellow) in the current IS colour code.
4. An ELCB/RCCB protects against earth leakage and shock.

**Common errors.** Fitting a fuse of higher rating than required; putting the fuse in the neutral.

---

## Unit 2 — DC circuits and measurement

### 2.1 Network reduction

**Definition.** **Network reduction** simplifies a circuit by combining series and parallel groups step by step into a single equivalent resistance.

**Rules.** Start from the part farthest from the source; replace series/parallel groups; redraw; repeat. Then work backwards to find branch currents.

**Worked example.** 12 V source, R₁ = 2 Ω in series with (6 Ω ∥ 3 Ω = 2 Ω): total 4 Ω, I = 3 A.

**Common errors.** Treating bridge circuits as series/parallel (they need star–delta).

### 2.2 Star–delta transformation

**Definition.** A **star (Y)** network of three resistors meeting at a point can be replaced by an equivalent **delta (Δ)** of three resistors between the terminals, and vice versa.

**Rules.** Delta → star: R_A = (R_AB·R_CA)/(R_AB + R_BC + R_CA) (product of the two delta resistors touching the node over the sum of all three). Star → delta: R_AB = R_A + R_B + (R_A·R_B)/R_C. For equal resistors: R_Y = R_Δ/3.

**Worked example.** Three 9 Ω in delta: each star arm = 9×9/27 = 3 Ω.

**Common errors.** Using the sum of products over the wrong opposite resistor.

> **🧠 Mnemonic — delta to star**
> **"Touching two, over the total"**
> Star arm = (product of the two delta resistors touching that terminal) ÷ (sum of all three)
> *Why it sticks:* a rule you can say aloud while looking at the diagram.

### 2.3 Thevenin's and superposition theorems (introductory)

**Definition.** **Thevenin:** any linear two-terminal network can be replaced by a single voltage source V_th in series with a resistance R_th. **Superposition:** in a linear network with several sources, the response is the sum of responses due to each source acting alone.

**Rules.** V_th = open-circuit voltage at the terminals. R_th = resistance seen with all independent sources deactivated. For superposition, replace voltage sources by short circuits and current sources by open circuits.

**Worked example.** 10 V source, 5 Ω series, 5 Ω shunt across the output: V_th = 5 V, R_th = 5‖5 = 2.5 Ω.

**Common errors.** Switching off a source by an open circuit (voltage sources are shorted); applying superposition to power (not linear).

### 2.4 Moving-coil and moving-iron instruments

**Definition.** A **moving-coil (PMMC)** instrument has a coil free to rotate in a permanent-magnet field; deflection is proportional to the current. A **moving-iron** instrument has soft iron pieces magnetised by the current in a fixed coil.

**Key facts**
1. PMMC: DC only, uniform scale, accurate, high sensitivity.
2. Moving iron: AC and DC, non-uniform (crowded) scale, deflection ∝ I², cheaper and robust.
3. Controlling torque by springs; damping by eddy currents or air.

**Common errors.** Connecting a PMMC meter to AC (it reads zero average).

### 2.5 Ammeter, voltmeter, multimeter

**Definition.** An **ammeter** measures current and is connected in series (low resistance). A **voltmeter** measures p.d. and is connected in parallel (high resistance). A **multimeter** combines both and resistance ranges in one instrument (analog or digital).

**Key facts.** Ideal ammeter R = 0; ideal voltmeter R = ∞. Always set the multimeter to the highest range first, and never measure resistance in a live circuit.

**Common errors.** Placing an ammeter in parallel (short circuit, burnt meter).

> **🧠 Mnemonic — meter connection**
> **"Ammeter in Series, Voltmeter in Parallel: A-S, V-P"**
> A — Ammeter: Series, low resistance
> V — Voltmeter: Parallel, high resistance
> *Why it sticks:* "A-S" and "V-P" are first letters you can chant.

### 2.6 Shunts and multipliers

**Definition.** A **shunt** is a low resistance connected in parallel with a galvanometer/ammeter to extend its current range. A **multiplier** is a high resistance connected in series with a voltmeter to extend its voltage range.

**Rules.** Shunt: R_sh = I_g·R_g/(I − I_g). Multiplier: R_m = V/I_g − R_g.

**Worked example.** Galvanometer 50 Ω, full scale 1 mA, converted to 0–1 A: R_sh = (0.001×50)/(1 − 0.001) ≈ 0.05 Ω. For 0–10 V: R_m = 10/0.001 − 50 = 9950 Ω.

**Common errors.** Using shunt in series or multiplier in parallel.

### 2.7 Measurement error

**Definition.** **Error** is the difference between the measured and true value. Absolute error = measured − true; percentage error = (absolute error / true value) × 100.

**Key facts**
1. Types: gross (human), systematic (instrument, environmental, loading), random.
2. Loading effect: a meter of finite resistance changes the circuit it measures.
3. Accuracy is closeness to the true value; precision is repeatability.

**Worked example.** True 50 V, reading 49 V: error = −1 V; percentage error = 2%.

**Common errors.** Confusing accuracy and precision; dividing by the measured value instead of the true value.

---

## Unit 3 — Magnetism and electromagnetism

### 3.1 Magnetic field, flux, flux density

**Definition.** A **magnetic field** is the region around a magnet or current where magnetic force is felt. **Flux** Φ is the total number of magnetic lines (unit weber, Wb). **Flux density** B = Φ/A (unit tesla, T = Wb/m²).

**Key facts.** Field lines leave N and enter S outside the magnet, form closed loops, never cross. 1 Wb = 10⁸ lines (maxwell).

**Worked example.** Φ = 4 × 10⁻³ Wb over 2 × 10⁻² m²: B = 0.2 T.

**Common errors.** Confusing Φ (total) with B (per unit area).

### 3.2 Magnetic circuits and reluctance

**Definition.** A **magnetic circuit** is the closed path followed by magnetic flux. **Reluctance** S is the opposition to flux: S = l/(μ₀μ_rA), unit A-t/Wb. **MMF** = NI (ampere-turns).

**Rules.** Φ = MMF/S (magnetic Ohm's law). Series reluctances add.

**Worked example.** N = 500, I = 2 A, S = 2 × 10⁶ A-t/Wb: Φ = 1000/2×10⁶ = 5 × 10⁻⁴ Wb.

**Common errors.** Treating a magnetic circuit as a perfect analogy: unlike resistance, reluctance depends on flux level (saturation).

> **🧠 Mnemonic — electric versus magnetic circuit analogy**
> **"EMF-MMF, I-Φ, R-S"**
> EMF ↔ MMF
> Current I ↔ Flux Φ
> Resistance R ↔ Reluctance S
> *Why it sticks:* each electrical item has a twin in the magnetic circuit.

### 3.3 Force on a conductor

**Definition.** A current-carrying conductor in a magnetic field experiences a force F = BIl sin θ (maximum when perpendicular).

**Rules.** Direction by **Fleming's left-hand rule** (motor rule).

**Worked example.** B = 0.5 T, I = 10 A, l = 0.2 m, θ = 90°: F = 0.5 × 10 × 0.2 = 1 N.

**Common errors.** Using the right hand for motor action.

> **🧠 Mnemonic — Fleming's rules**
> **"FBI"**
> F — thuMb: Force/motion
> B — First finger: B-field
> I — Second finger: Current
> Left hand = motor (force on a conductor); right hand = generator (induced current).
> *Why it sticks:* the initials give the thumb-finger-finger order.

### 3.4 Electromagnetic induction

**Definition.** **Faraday's laws:** an EMF is induced whenever the flux linked with a coil changes; magnitude e = N dΦ/dt. **Lenz's law:** the induced current opposes the change causing it.

**Rules.** Motional EMF e = Blv sin θ. Direction by Fleming's right-hand rule.

**Worked example.** B = 0.4 T, l = 0.5 m, v = 10 m/s perpendicular: e = 0.4 × 0.5 × 10 = 2 V.

**Common errors.** Ignoring the negative sign in Faraday–Lenz (energy conservation).

### 3.5 Self and mutual inductance

**Definition.** **Self inductance** L: a coil's property by which a change of its own current induces an EMF in it: e = −L di/dt. **Mutual inductance** M: EMF induced in one coil due to current change in a neighbouring coil: e₂ = −M di₁/dt. Unit: henry.

**Rules.** L = N²μ₀μ_rA/l; energy stored = ½LI²; coefficient of coupling k = M/√(L₁L₂), k ≤ 1.

**Worked example.** L = 2 H, current falls 5 A → 0 in 0.1 s: e = 2 × 5/0.1 = 100 V.

**Common errors.** Believing inductance depends on current (it depends on geometry and core).

### 3.6 Hysteresis and eddy-current losses

**Definition.** **Hysteresis loss** is the energy lost as heat in re-magnetising a core through the B–H loop each cycle; proportional to loop area. **Eddy-current loss** is heating due to circulating currents induced in the core.

**Rules.** Hysteresis loss ∝ B_max^1.6 · f (Steinmetz). Eddy loss ∝ B²f²t² (t = lamination thickness).

**Key facts.** Reduce hysteresis with silicon steel; reduce eddy loss with thin laminated, insulated cores.

**Common errors.** Saying laminations reduce hysteresis (they reduce eddy loss).

---

## Unit 4 — AC fundamentals

### 4.1 Generation of alternating EMF

**Definition.** A coil rotating at uniform speed in a uniform magnetic field generates a sinusoidal EMF e = E_m sin ωt, where ω = 2πf.

**Key facts.** One cycle per revolution (two-pole machine); T = 1/f; India supplies 50 Hz, 230 V (single phase).

**Worked example.** f = 50 Hz: T = 0.02 s; ω = 314 rad/s.

**Common errors.** Mixing ω (rad/s) with f (Hz).

### 4.2 Instantaneous, average, peak and rms values

**Definition.** The **rms value** of an AC is the DC that produces the same heating in a resistor.

**Rules (sine wave).** I_rms = I_m/√2 = 0.707 I_m; I_avg (half-cycle) = 2I_m/π = 0.637 I_m.

**Worked example.** 230 V rms mains: V_m = 230 × 1.414 ≈ 325 V.

**Common errors.** Quoting average over a full cycle (zero).

### 4.3 Form factor

**Definition.** **Form factor** = rms value / average value. Peak factor (crest factor) = peak / rms.

**Rules.** Sine wave: form factor 1.11; peak factor 1.414.

**Common errors.** Reversing the ratio.

### 4.4 Phasor representation

**Definition.** A **phasor** is a rotating line whose length represents the peak (or rms) value and angle represents the phase of a sinusoid.

**Key facts.** Anticlockwise rotation is positive; phase angle φ is measured between voltage and current phasors; in-phase means φ = 0.

**Common errors.** Adding magnitudes of phasors arithmetically instead of vectorially.

### 4.5 Pure R, L and C circuits

**Key facts**
1. Pure R: V and I in phase; I = V/R.
2. Pure L: reactance X_L = ωL = 2πfL; current lags voltage by 90°.
3. Pure C: reactance X_C = 1/(ωC); current leads voltage by 90°.
4. Power in pure L or C over a cycle is zero.

**Worked example.** L = 0.1 H at 50 Hz: X_L = 2π × 50 × 0.1 = 31.4 Ω.

**Common errors.** Confusing which leads.

> **🧠 Mnemonic — phase relation**
> **"CIVIL"**
> C — in capacitor (C), I leads V
> V — voltage V
> I — current I
> L — in inductor (L), V leads I (I lags V)
> *Why it sticks:* standard word; reads I before V for C and V before I for L.

### 4.6 RL, RC and RLC series circuits

**Rules.** Impedance Z = √(R² + X²), with X = X_L − X_C for RLC. I = V/Z. tan φ = X/R. RL: V leads I; RC: I leads V.

**Worked example.** R = 30 Ω, X_L = 40 Ω: Z = 50 Ω; at 100 V, I = 2 A; φ = tan⁻¹(4/3) ≈ 53.1° lagging.

**Common errors.** Adding R and X arithmetically.

### 4.7 Impedance, power factor, active and reactive power

**Definition.** **Power factor** = cos φ = R/Z. **Active power** P = VI cos φ (W). **Reactive power** Q = VI sin φ (VAR). **Apparent power** S = VI (VA). S² = P² + Q².

**Worked example.** V = 100 V, I = 2 A, cos φ = 0.6: S = 200 VA, P = 120 W, Q = 160 VAR.

**Common errors.** Calling kVA "kW"; assuming pure L or C consume power.

### 4.8 Resonance

**Definition.** Series **resonance** occurs when X_L = X_C; impedance is minimum (= R) and current maximum.

**Rules.** f₀ = 1/(2π√(LC)); Q factor = X_L/R = ω₀L/R; bandwidth = f₀/Q. Power factor = 1 at resonance.

**Worked example.** L = 1 mH, C = 10 µF: f₀ = 1/(2π√(10⁻⁸)) = 1/(2π × 10⁻⁴) ≈ 1592 Hz.

**Common errors.** Saying impedance is maximum at series resonance (it is minimum).

---

## Unit 5 — Semiconductor devices

### 5.1 Intrinsic and extrinsic semiconductors

**Definition.** An **intrinsic** semiconductor is pure (Si, Ge); an **extrinsic** one is doped. **n-type**: doped with pentavalent donors (P, As, Sb); electrons are majority carriers. **p-type**: doped with trivalent acceptors (B, Al, Ga, In); holes are majority carriers.

**Key facts.** Energy gaps: Si 1.1 eV, Ge 0.7 eV. Resistance of semiconductors falls with temperature. Overall crystal is electrically neutral.

**Common errors.** Saying n-type is negatively charged.

> **🧠 Mnemonic — dopant type**
> **"Penta = N, Tri = P"**
> Pentavalent (5 valence electrons) donors → n-type (extra electron)
> Trivalent (3 valence electrons) acceptors → p-type (hole)
> *Why it sticks:* "Penta-N" and "Tri-P" are paired like a rhyme.

### 5.2 p-n junction

**Definition.** A **p-n junction** forms when p and n type material are joined; diffusion creates a **depletion region** with a barrier potential (≈0.7 V Si, 0.3 V Ge).

**Key facts.** The depletion layer has immobile ions and no free carriers.

### 5.3 Forward and reverse bias

**Rules.** Forward bias: p to +, n to −; barrier narrows; current flows once voltage exceeds the knee/cut-in voltage. Reverse bias: p to −, n to +; depletion widens; only tiny leakage (minority-carrier) current flows until breakdown.

**Common errors.** Mixing up bias polarity.

### 5.4 Diode characteristics

**Key facts**
1. Forward: negligible current until cut-in (0.7 V Si, 0.3 V Ge), then rapid rise.
2. Reverse: small saturation current (µA for Ge, nA for Si) until breakdown.
3. Dynamic resistance r = ΔV/ΔI.
4. A diode is non-ohmic.

### 5.5 Rectification — half-wave, full-wave, bridge

**Definition.** **Rectification** converts AC into pulsating DC.

**Rules (sinusoidal input, peak V_m)**
1. Half-wave: 1 diode; V_dc = V_m/π; V_rms = V_m/2; ripple factor 1.21; efficiency 40.6%; PIV = V_m; ripple frequency = f.
2. Full-wave centre-tapped: 2 diodes; V_dc = 2V_m/π; ripple factor 0.48; efficiency 81.2%; PIV = 2V_m; ripple frequency 2f.
3. Bridge: 4 diodes; V_dc = 2V_m/π; efficiency 81.2%; PIV = V_m; ripple frequency 2f; no centre-tap needed.

**Worked example.** Secondary peak 10 V, half-wave: V_dc = 10/π ≈ 3.18 V.

**Common errors.** Quoting centre-tap PIV as V_m.

> **🧠 Mnemonic — diode counts**
> **"1-2-4: Half, Full, Bridge"**
> Half-wave — 1 diode
> Full-wave (centre-tap) — 2 diodes
> Bridge — 4 diodes
> *Why it sticks:* doubling sequence 1, 2, 4.

### 5.6 Filters

**Definition.** A **filter** smooths rectifier output by reducing ripple.

**Key facts.** Capacitor filter (shunt capacitor), choke (series inductor) filter, LC and π filters. Capacitor charges to peak and discharges slowly across the load. Larger C or larger load R means less ripple.

**Common errors.** Placing the filter capacitor in series.

### 5.7 Zener diode as a regulator

**Definition.** A **Zener diode** is a heavily doped p-n diode operated in reverse breakdown, holding a nearly constant voltage V_Z.

**Rules.** Series resistor R_s = (V_in − V_Z)/(I_Z + I_L). Zener current = I_s − I_L; must stay between I_Zmin and I_Zmax. Breakdown mechanisms: Zener effect (below ~5 V) and avalanche (above ~5 V).

**Worked example.** V_in = 12 V, V_Z = 6 V, I_total = 30 mA: R_s = 6/0.03 = 200 Ω.

**Common errors.** Connecting the Zener forward-biased (acts as ordinary diode).

### 5.8 LED and photodiode

**Definition.** An **LED** is a forward-biased p-n junction (GaAs, GaAsP, GaP) that emits light by electron–hole recombination. A **photodiode** is a reverse-biased junction whose reverse current rises with incident light.

**Key facts.** LED needs a series resistor; forward drop about 1.8–3.3 V depending on colour. Photodiode: used in sensors and optical communication.

**Common errors.** Operating an LED without a current-limiting resistor.

---

## Unit 6 — Transistors and amplifiers

### 6.1 BJT construction, n-p-n and p-n-p

**Definition.** A **bipolar junction transistor** has three regions: emitter (heavily doped), base (thin, lightly doped), collector (largest). Types n-p-n and p-n-p.

**Key facts.** I_E = I_B + I_C. Normal operation: emitter–base forward, collector–base reverse. In the symbol, the emitter arrow points in for p-n-p, out for n-p-n.

> **🧠 Mnemonic — transistor symbol arrow**
> **"Not Pointing iN" for NPN; "Points iN Proudly" for PNP**
> NPN — arrow points Not iN (outward)
> PNP — arrow Points iN
> *Why it sticks:* the spelled-out phrase gives the direction directly.

### 6.2 CB, CE and CC configurations and characteristics

**Rules**
1. CB: α = I_C/I_E (< 1, ≈0.98); low input, high output resistance; no current gain; voltage gain high.
2. CE: β = I_C/I_B (typically 50–300); both current and voltage gain; phase shift 180°; most widely used.
3. CC (emitter follower): voltage gain ≈1; high input, low output resistance; used for impedance matching.
4. β = α/(1 − α); α = β/(1 + β).

**Worked example.** α = 0.98: β = 0.98/0.02 = 49.

**Common errors.** Taking α > 1.

### 6.3 Biasing

**Definition.** **Biasing** sets the DC operating (Q) point so that the transistor works in the active region.

**Key facts.** Fixed bias (simple but unstable), collector-to-base bias, voltage-divider bias (most stable). Stability factor S = ΔI_C/ΔI_CO; lower S means better stability. Thermal runaway if unstable.

### 6.4 The transistor as a switch and as a small-signal amplifier

**Key facts**
1. Switch: cut-off (OFF, V_CE ≈ V_CC) and saturation (ON, V_CE ≈ 0.2 V). Base current must exceed I_C(sat)/β.
2. Amplifier: operates in active region; small AC at the base gives a large AC at the collector; coupling capacitors block DC.

**Worked example.** V_CC = 10 V, R_C = 1 kΩ: I_C(sat) ≈ 10 mA; with β = 100, I_B > 0.1 mA.

**Common errors.** Operating in saturation while expecting linear amplification.

### 6.5 Gain

**Rules.** Voltage gain A_v = V_out/V_in; current gain A_i = I_out/I_in; power gain = A_v × A_i. In decibels: dB = 20 log₁₀ A_v (voltage), 10 log₁₀ A_p (power). For CE amplifier A_v ≈ −R_C/r_e.

**Worked example.** A_v = 100: 20 log 100 = 40 dB.

**Common errors.** Using 10 log for voltage ratios.

### 6.6 Feedback (introductory)

**Definition.** **Feedback** returns a fraction β of the output to the input. **Negative feedback** subtracts it; **positive feedback** adds it.

**Rules.** A_f = A/(1 + Aβ) (negative); A_f = A/(1 − Aβ) (positive).

**Key facts.** Negative feedback reduces gain but improves stability, bandwidth, linearity and lowers distortion. Positive feedback gives oscillators (Barkhausen: Aβ = 1).

**Common errors.** Believing negative feedback increases gain.

---

## Unit 7 — Digital electronics

### 7.1 Number systems — binary, octal, hexadecimal, and conversions

**Definition.** Binary uses base 2 (0,1), octal base 8 (0–7), hexadecimal base 16 (0–9, A–F).

**Rules**
1. Decimal → binary: repeated division by 2, read remainders upward.
2. Binary → octal: group in 3 bits from right; binary → hex: group in 4 bits.
3. Fractions: multiply by 2, read integer parts downward.

**Worked example.** 45₁₀: 45÷2 gives remainders 1,0,1,1,0,1 → 101101₂ = 55₈ = 2D₁₆.

**Common errors.** Reading remainders top-down.

> **🧠 Mnemonic — hex letters**
> **"A B C D E F = 10 11 12 13 14 15"**
> A=10, B=11, C=12, D=13, E=14, F=15
> *Why it sticks:* A is first letter so 10 is the first double-digit.

### 7.2 Binary arithmetic

**Rules.** Addition: 0+0=0, 0+1=1, 1+1=10 (carry 1), 1+1+1=11. Subtraction by 1's or 2's complement: 2's complement = invert + 1.

**Worked example.** 1011 + 0110 = 10001. 7 − 5 in 4-bit: 0111 + 2's complement of 0101 (1011) = 1 0010 → discard carry → 0010 = 2.

**Common errors.** Forgetting to discard the end-around carry correctly (2's complement drops it; 1's complement adds it back).

### 7.3 Logic gates and truth tables

**Key facts**
1. AND: Y = A·B (1 only if all inputs 1). OR: Y = A + B. NOT: Y = A′.
2. NAND: (A·B)′; NOR: (A+B)′ — universal gates.
3. XOR: Y = A⊕B (1 if inputs differ). XNOR: 1 if inputs same.

| A B | AND | OR | NAND | NOR | XOR |
|---|---|---|---|---|---|
| 0 0 | 0 | 0 | 1 | 1 | 0 |
| 0 1 | 0 | 1 | 1 | 0 | 1 |
| 1 0 | 0 | 1 | 1 | 0 | 1 |
| 1 1 | 1 | 1 | 0 | 0 | 0 |

**Common errors.** Saying XOR is 1 for 1,1.

> **🧠 Mnemonic — gate outputs**
> **"AND = All, OR = Any, NAND/NOR = invert, XOR = Different"**
> AND — all inputs 1 gives 1
> OR — any input 1 gives 1
> NAND/NOR — complement of AND/OR
> XOR — inputs Different gives 1
> *Why it sticks:* one keyword per gate.

### 7.4 Boolean algebra and De Morgan's theorems

**Rules**
1. A + 0 = A; A·1 = A; A + 1 = 1; A·0 = 0; A + A = A; A + A′ = 1; A·A′ = 0; (A′)′ = A.
2. Commutative, associative, distributive: A + BC = (A+B)(A+C).
3. Absorption: A + AB = A.
4. **De Morgan:** (A·B)′ = A′ + B′; (A + B)′ = A′·B′.

**Worked example.** Simplify AB + AB′ = A(B + B′) = A.

**Common errors.** Complementing each term but forgetting to change the operator.

> **🧠 Mnemonic — De Morgan**
> **"Break the bar, change the sign"**
> Break the bar over the expression and change AND to OR (or OR to AND).
> *Why it sticks:* a two-step action.

### 7.5 Combinational logic — half and full adder

**Rules**
1. Half adder: Sum = A⊕B; Carry = A·B.
2. Full adder: Sum = A⊕B⊕C_in; Carry = AB + C_in(A⊕B).

**Key facts.** A half adder = 1 XOR + 1 AND. A full adder can be built from two half adders and an OR.

**Worked example.** A=1, B=1, C_in=1: Sum = 1, Carry = 1 (1+1+1 = 11₂).

**Common errors.** Using a half adder where a carry-in exists.

### 7.6 Flip-flops (introductory)

**Definition.** A **flip-flop** is a bistable circuit storing one bit; the basic building block of sequential circuits.

**Key facts.** SR (set/reset; S=R=1 forbidden), JK (J=K=1 toggles), D (output follows D at the clock), T (toggles when T=1). Edge-triggered by clock.

**Common errors.** Using the invalid SR=11 state.

---

## Unit 8 — Wiring, machines and applications

### 8.1 Domestic wiring systems and practice

**Key facts.** Systems: cleat, casing-capping, conduit (surface and concealed). Domestic supply is 230 V single phase 50 Hz, connected in parallel; main switch + fuse/MCB at the entry; switches on the live wire. Two-way switching allows control from two places.

**Common errors.** Wiring appliances in series; switch on neutral.

### 8.2 Single-phase and three-phase supply

**Key facts.** Single phase: one live + neutral (230 V). Three phase: three lives 120° apart; line voltage 415 V (V_L = √3 V_ph); star: V_L = √3 V_ph, I_L = I_ph; delta: V_L = V_ph, I_L = √3 I_ph. Power P = √3 V_L I_L cos φ.

**Worked example.** V_L = 415 V, I_L = 10 A, cos φ = 0.8: P = 1.732 × 415 × 10 × 0.8 ≈ 5750 W.

### 8.3 Transformers — construction, working, losses, efficiency

**Definition.** A **transformer** transfers AC energy between circuits by mutual induction at constant frequency.

**Rules.** V₂/V₁ = N₂/N₁ = I₁/I₂ (ideal). Step-up: N₂ > N₁. Efficiency η = output/input × 100. Losses: iron (hysteresis + eddy, constant) and copper (I²R, varies with load). Maximum efficiency when copper loss = iron loss. kVA rating = V I/1000.

**Worked example.** 230 V → 23 V, N₁ = 1000: N₂ = 100. Output 100 W, input 105 W: η = 95.2%.

**Common errors.** Applying a transformer to DC.

### 8.4 DC machines and single-phase motors (introductory)

**Key facts.** DC generator: converts mechanical to electrical energy (EMF induced in armature); parts: field poles, armature, commutator, brushes, yoke. DC motor: back EMF E_b = V − I_aR_a. Types: shunt, series, compound. Single-phase motors (split-phase, capacitor-start, universal) are not self-starting without a starting arrangement.

**Common errors.** Ignoring back EMF at starting (high starting current).

### 8.5 Batteries and cells

**Key facts.** Primary cells (non-rechargeable): dry (Leclanché) cell, alkaline. Secondary cells (rechargeable): lead-acid (2 V per cell), Ni-Cd, Li-ion. Cells in series add EMF; in parallel increase capacity. Capacity in ampere-hours (Ah).

**Worked example.** 6 lead-acid cells in series: 12 V.

**Common errors.** Mixing primary and secondary cells, or charging non-rechargeable cells.

---

## Practical (15 marks), Project (10), File (5)
Verification of Ohm's and Kirchhoff's laws; multimeter measurement; series/parallel networks; diode and transistor characteristics; half-wave and full-wave rectifiers; logic-gate truth tables; wiring including a two-way switch. Project: a documented working circuit.

> ⚠️ Unverified — The syllabus file notes that the official unit-wise marks weightage is not published; the formula-level content above is standard textbook material and not a Council-issued list.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | electrical quantity to unit | "VAOW" | V — volt (potential difference); A — ampere (current); O — ohm (resistance); W — watt (power) |
| 2 | series versus parallel | "Series: Same current, Parallel: Pressure (voltage) same" | Series — same current, resistances add; Parallel — same voltage, reciprocals add |
| 3 | which law is which | "KCL = Current at a junction, KVL = Voltage round a loop" | KCL — Current, Junction (charge conserved); KVL — Voltage, Loop (energy conserved) |
| 4 | delta to star | "Touching two, over the total" | Star arm = (product of the two delta resistors touching that terminal) ÷ (sum of all three) |
| 5 | meter connection | "Ammeter in Series, Voltmeter in Parallel: A-S, V-P" | A — Ammeter: Series, low resistance; V — Voltmeter: Parallel, high resistance |
| 6 | electric versus magnetic circuit analogy | "EMF-MMF, I-Φ, R-S" | EMF ↔ MMF; Current I ↔ Flux Φ; Resistance R ↔ Reluctance S |
| 7 | Fleming's rules | "FBI" | F — thuMb: Force/motion; B — First finger: B-field; I — Second finger: Current; Left hand = motor (force on a conductor); right hand = generator (induced current). |
| 8 | phase relation | "CIVIL" | C — in capacitor (C), I leads V; V — voltage V; I — current I; L — in inductor (L), V leads I (I lags V) |
| 9 | dopant type | "Penta = N, Tri = P" | Pentavalent (5 valence electrons) donors → n-type (extra electron); Trivalent (3 valence electrons) acceptors → p-type (hole) |
| 10 | diode counts | "1-2-4: Half, Full, Bridge" | Half-wave — 1 diode; Full-wave (centre-tap) — 2 diodes; Bridge — 4 diodes |
| 11 | transistor symbol arrow | "Not Pointing iN" for NPN; "Points iN Proudly" for PNP | NPN — arrow points Not iN (outward); PNP — arrow Points iN |
| 12 | hex letters | "A B C D E F = 10 11 12 13 14 15" | A=10, B=11, C=12, D=13, E=14, F=15 |
| 13 | gate outputs | "AND = All, OR = Any, NAND/NOR = invert, XOR = Different" | AND — all inputs 1 gives 1; OR — any input 1 gives 1; NAND/NOR — complement of AND/OR; XOR — inputs Different gives 1 |
| 14 | De Morgan | "Break the bar, change the sign" | Break the bar over the expression and change AND to OR (or OR to AND). |

---

## Sources
- Parent syllabus: `01-School/Class-11/National/CISCE/CISCE_Class-11_Vocational.md` (section 3, subject-specific unit table).
- CISCE, Regulations and Syllabuses, ISC Year 2028 (cisce.org/publications) as cited in the parent syllabus; textbooks as listed in the front-matter.
- Standard school/college textbook knowledge for the content; mnemonics marked Unverified are constructed aids.
