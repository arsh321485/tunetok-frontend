---
notes_for: school|GA|Class-11|Vocational
board: GBSHSE
level: Class 11 (Higher Secondary, Vocational stream, NSQF Level 3-4 job role)
subject: Electronics Installation Technician / Field Technician
textbook: Not confirmed (NOS-based outline; ESSCI / PSSCIVE handbooks are typical references)
session: 2026-27
units_covered: 6
mnemonic_count: 27
last_written: 2026-10-10
---

# Goa (GBSHSE) Class 11 — Electronics Installation Technician / Field Technician: Complete Study Notes
*Based on section 3.3 Part B of `../GA_Class-11_Vocational.md` · Job role: Electronics Installation Technician / Field Technician*

> ⚠️ Unverified — the syllabus file states that none of the Part B job-role syllabi could be retrieved from an official GBSHSE PDF. They are reconstructed from National Occupational Standards content. Unit-wise marks weightage, the Qualification Pack version adopted, the number of NOS assessed at Class 11 and the prescribed textbook are all unconfirmed. These notes teach standard electronics-technician content for each listed item.

## How to use these notes
Each item in the syllabus paragraph for this job role has its own heading, grouped into six units. Every topic is built as Definition, Key facts, Rules/formulas, Worked example, Common errors and (where there is a list) a Mnemonic. Numerical examples are fully worked. Mnemonic boxes carry the brain symbol and are collected in the Mnemonics Master List at the end. Symbols: V volt, I ampere, R ohm, W watt, f hertz, C farad, L henry.

---

## Unit 1 — Electrical and Electronic Fundamentals

### 1.1 Current, voltage and resistance

**Definition.** **Current (I)** is the rate of flow of electric charge: I = Q ÷ t, measured in **ampere (A)** (1 A = 1 coulomb per second). **Voltage (V)**, or potential difference, is the energy given per unit charge to move it between two points: V = W ÷ Q, in **volt (V)**. **Resistance (R)** is the opposition to the flow of current, in **ohm (Ω)**.

**Key facts**
1. Current in metals is the drift of **electrons**; **conventional current** is taken from positive to negative.
2. Voltage is always measured **between two points**; current is measured **through** a circuit element.
3. Resistance of a conductor: R = ρ L ÷ A (ρ resistivity in Ω·m, L length, A cross-section area). Longer or thinner wire has more resistance; copper has low resistivity (about 1.7 × 10⁻⁸ Ω·m).
4. Unit prefixes: kilo (k) = 10³, mega (M) = 10⁶, milli (m) = 10⁻³, micro (µ) = 10⁻⁶, nano (n) = 10⁻⁹, pico (p) = 10⁻¹².
5. **Conductors** (copper, aluminium), **insulators** (rubber, PVC, glass) and **semiconductors** (silicon, germanium).
6. **Power** P = V × I (watt); **energy** E = P × t (kilowatt-hour, kWh = one "unit" on the electricity bill).
7. Cells in series add voltage; in parallel add capacity.

**Worked example.** A charge of 120 C flows past a point in 4 minutes. I = Q ÷ t = 120 ÷ (4 × 60) = 120 ÷ 240 = **0.5 A**. A 100 W bulb used 5 hours a day for 30 days consumes 0.1 kW × 5 × 30 = **15 kWh (15 units)**.

**Common errors.** Mixing up units (mA vs A); saying "voltage flows through" a component (it is across); forgetting to convert minutes to seconds.

> **🧠 Mnemonic — Quantities and their units**
> **VIR**
> V — Voltage, in volts
> I — Current, in amperes (I from the French "intensité")
> R — Resistance, in ohms
> *Why it sticks:* "VIR" reads in the same order as the Ohm's law triangle.

### 1.2 Ohm's law

**Definition.** **Ohm's law:** at constant temperature, the current through a conductor is directly proportional to the potential difference across it: **V = I × R**.

**Key facts**
1. Rearrangements: I = V ÷ R, R = V ÷ I. Power forms: P = VI = I²R = V² ÷ R.
2. **Series circuit:** same current; R_total = R1 + R2 + R3; voltages add; the largest resistor drops the most voltage.
3. **Parallel circuit:** same voltage; 1/R_total = 1/R1 + 1/R2 + ...; for two resistors R = (R1 × R2) ÷ (R1 + R2); total is **less than the smallest**; currents add.
4. **Voltage divider (two series resistors):** V_out across R2 = V_in × R2 ÷ (R1 + R2).
5. Ohmic materials obey the law; diodes, transistors and filament lamps do not (non-linear).
6. **Kirchhoff's laws:** KCL (sum of currents into a node is zero); KVL (sum of voltage drops around a loop equals the source voltage).

**Worked examples**
1. *Current:* a 12 V battery across a 470 Ω resistor: I = 12 ÷ 470 = 0.0255 A = **25.5 mA**. Power = V × I = 12 × 0.0255 = **0.306 W**, so a ½ W resistor is adequate, a ¼ W is not.
2. *Series:* 100 Ω + 220 Ω + 330 Ω across 9.8 V. R_total = 650 Ω; I = 9.8 ÷ 650 = 15.08 mA; drops: 1.51 V, 3.32 V, 4.98 V (sum 9.81 V).
3. *Parallel:* 60 Ω and 40 Ω: R = (60 × 40) ÷ 100 = **24 Ω**; from a 12 V supply, I = 12 ÷ 24 = 0.5 A, with I1 = 0.2 A and I2 = 0.3 A.
4. *LED resistor:* supply 5 V, LED drop 2 V, current 20 mA: R = (5 − 2) ÷ 0.02 = **150 Ω**; power = 3 × 0.02 = 0.06 W (¼ W is fine).
5. *Divider:* V_in 9 V, R1 = 6 kΩ, R2 = 3 kΩ: V_out = 9 × 3 ÷ 9 = **3 V**.

**Common errors.** Adding parallel resistors directly; using mA with V and Ω without converting (kΩ with V gives mA); forgetting that power rating must exceed the dissipation.

> **🧠 Mnemonic — Ohm's law triangle**
> **V over I-R** (triangle with V on top, I and R at the bottom)
> Cover V: I × R. Cover I: V ÷ R. Cover R: V ÷ I.
> *Why it sticks:* the one you want is hidden by your finger; the others show the formula.

> **🧠 Mnemonic — Power formulas**
> **PIE**
> P — Power
> I — Current
> E — EMF (voltage), so P = I × E; also P = I²R
> *Why it sticks:* "PIE" is the old US notation (power = current × EMF).

### 1.3 AC and DC

**Definition.** **Direct current (DC)** flows in one direction with constant polarity (cells, batteries, rectified supplies). **Alternating current (AC)** periodically reverses direction; the mains supply is a **sine wave**.

**Key facts**
1. India's mains: **230 V (RMS), 50 Hz**, single phase; three-phase 415 V between lines.
2. Sine wave quantities: **peak (maximum) value V_m**, **RMS** value V_rms = V_m ÷ √2 = 0.707 V_m, **average** (half-cycle) = 0.637 V_m, **peak-to-peak** = 2 V_m, **frequency** f = 1 ÷ T (T = time period).
3. A multimeter on AC shows the RMS value; the RMS equals the DC value which gives the same heating.
4. Reactance: capacitor X_C = 1 ÷ (2πfC), inductor X_L = 2πfL; impedance Z combines R and X.
5. Advantages of AC: easily stepped up/down by transformers; efficient transmission. DC is used inside electronic devices and in battery products.
6. Mains wiring colours in India (new): **Red/Brown = live**, **Black/Blue = neutral**, **Green or Green-Yellow = earth**.

> ⚠️ Unverified — the Indian wiring colour code in transition (older red/black/green versus newer brown/blue/green-yellow) should be checked against the current IS 732 or the local electricity board before use.

**Worked example.** Mains 230 V RMS: V_m = 230 × 1.414 = **325 V** and peak-to-peak = **650 V**. Time period T = 1 ÷ 50 = **20 ms**. The 50 Hz supply passes through zero 100 times per second.

**Common errors.** Quoting the peak value as the mains voltage; applying the RMS rule to a square wave (for a square wave RMS equals peak).

> **🧠 Mnemonic — AC versus DC**
> **A-C = "Always Changing", D-C = "Direction Constant"**
> *Why it sticks:* the letters tell the story.

---

## Unit 2 — Passive and Active Components

### 2.1 Passive components — resistors

**Definition.** A **resistor** is a passive component that provides a specified resistance to limit current or divide voltage.

**Key facts**
1. Types: **carbon film**, **metal film** (more accurate, low noise), **wire-wound** (high power), **variable** (potentiometer, preset/trimmer, rheostat), **special** (LDR, thermistor NTC/PTC, VDR).
2. Rating: value (Ω), **tolerance** (±1%, 2%, 5%, 10%), **power** (¼ W, ½ W, 1 W, ...).
3. **Preferred values** follow the E12 (10% tolerance) and E24 (5%) series: 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 (E12).
4. Resistors dissipate power as heat; rating should be at least twice the calculated power for reliability.

**Worked example.** A 220 Ω resistor carries 50 mA: P = I²R = (0.05)² × 220 = 0.0025 × 220 = **0.55 W**. A ½ W part would run overloaded; choose **1 W** (about twice the dissipation).

**Common errors.** Choosing a resistor by value alone and ignoring wattage.

> **🧠 Mnemonic — Resistor selection**
> **VPT**
> V — Value (Ω)
> P — Power rating (W)
> T — Tolerance (%)
> *Why it sticks:* "Very Particular Technician" checks all three.

### 2.2 Passive components — capacitors

**Definition.** A **capacitor** stores electric charge between two plates separated by a dielectric; **capacitance C = Q ÷ V**, measured in **farad (F)** (µF, nF, pF in practice).

**Key facts**
1. Types: **ceramic** (small values, non-polar), **polyester/film**, **mica**, **electrolytic** (large values, **polarised**: wrong polarity or over-voltage can make it burst), **tantalum**, **variable**.
2. Ratings: capacitance, **working voltage** (use at least 1.5 to 2 times the circuit voltage), tolerance, polarity.
3. Series: 1/C = 1/C1 + 1/C2; parallel: C = C1 + C2.
4. A capacitor **blocks DC and passes AC**; reactance X_C = 1 ÷ (2πfC) falls as frequency rises.
5. Energy stored E = ½ C V² (joule). Time constant of an RC circuit: **τ = R × C**; the capacitor reaches about 63% of the supply in one τ and is practically fully charged in 5τ.
6. Uses: filtering, coupling, timing, decoupling, power-factor correction, motor starting.
7. **Safety:** large capacitors (CRT, power supply, camera flash) can hold a lethal charge after switch-off; discharge through a resistor, never short with a screwdriver.

**Worked examples**
- *Reactance:* a 1 µF capacitor at 50 Hz: X_C = 1 ÷ (2π × 50 × 1 × 10⁻⁶) = 1 ÷ 3.14 × 10⁻⁴ = **3,183 Ω**. At 5 kHz it falls to 31.8 Ω.
- *Time constant:* R = 10 kΩ, C = 100 µF: τ = 10,000 × 0.0001 = **1 s**; full charge in about 5 s.
- *Parallel:* 4.7 µF + 10 µF = 14.7 µF; series of 10 µF and 10 µF = 5 µF.

### 2.3 Passive components — inductors

**Definition.** An **inductor** (coil) stores energy in a magnetic field when current passes; **inductance L** is measured in **henry (H)** (mH, µH). It opposes any **change** in current.

**Key facts**
1. Construction: wire wound on air, iron or ferrite core; **transformers** use two coupled coils; chokes and relays are inductive devices.
2. X_L = 2πfL rises with frequency: inductors **pass DC and block high-frequency AC** (opposite of capacitors).
3. Series: L = L1 + L2 (no mutual coupling); parallel: 1/L = 1/L1 + 1/L2.
4. Energy E = ½ L I². Time constant of an RL circuit τ = L ÷ R.
5. **Back-EMF** when current through an inductor is switched off can produce a high voltage spike, so relays use a **flyback diode** across the coil.
6. Transformer: V_s ÷ V_p = N_s ÷ N_p; ideally the power in equals power out.

**Worked examples**
- *Reactance:* L = 100 mH at 50 Hz: X_L = 2π × 50 × 0.1 = **31.4 Ω**.
- *Transformer:* 230 V to 12 V; turns ratio N_p ÷ N_s = 230 ÷ 12 = 19.2 : 1. If the secondary delivers 1 A at 12 V (12 W), the primary current is about 12 ÷ 230 = **52 mA** (ideal).

### 2.4 Coding and testing of passive components

**Definition.** **Colour code** on resistors, and number codes on capacitors, give value and tolerance; **testing** confirms value and condition using a meter.

**Key facts: resistor colour code**

| Colour | Digit | Multiplier | Tolerance |
|---|---|---|---|
| Black | 0 | ×1 | |
| Brown | 1 | ×10 | ±1% |
| Red | 2 | ×100 | ±2% |
| Orange | 3 | ×1 k | |
| Yellow | 4 | ×10 k | |
| Green | 5 | ×100 k | ±0.5% |
| Blue | 6 | ×1 M | ±0.25% |
| Violet | 7 | ×10 M | ±0.1% |
| Grey | 8 | ×100 M | ±0.05% |
| White | 9 | ×1 G | |
| Gold | | ×0.1 | ±5% |
| Silver | | ×0.01 | ±10% |
| No band | | | ±20% |

1. **4-band:** band 1 and 2 are the two digits, band 3 the multiplier, band 4 the tolerance.
2. **5-band (precision):** three digits, multiplier, tolerance. The tolerance band is set apart and is read last (hold it on the right).
3. **Capacitor codes:** three-digit code, first two digits then number of zeros, result in picofarad: **104 = 10 × 10⁴ pF = 100 nF = 0.1 µF**; **473 = 47 nF**; **102 = 1 nF**; letter after the code gives tolerance (J = ±5%, K = ±10%, M = ±20%). Electrolytics have the value, voltage and a stripe marking the negative lead.
4. **SMD resistors:** 3-digit code (**472 = 4.7 kΩ**, **103 = 10 kΩ**, **R47 = 0.47 Ω**).

**Testing**
5. **Resistor:** remove (or lift one end) from circuit, set the multimeter on Ω with a suitable range, read the value, which should lie within tolerance. An open resistor reads infinity (OL).
6. **Capacitor:** discharge first; use the capacitance range, or use an analogue meter on a high Ω range: needle swings and returns gradually (good), stays at zero (short), no deflection (open). ESR meters detect aged electrolytics.
7. **Inductor/transformer:** continuity of winding with the Ω range (low resistance, not infinity); insulation between primary and secondary should be infinite.

**Worked examples**
- *Resistor 1:* yellow-violet-red-gold = 4, 7, ×100, ±5% = **4,700 Ω = 4.7 kΩ ±5%**, so the acceptable range is 4,465 to 4,935 Ω (5% of 4,700 = 235).
- *Resistor 2:* brown-black-orange-silver = 1, 0, ×1 k = **10 kΩ ±10%**; range 9 kΩ to 11 kΩ.
- *5-band:* red-red-black-brown-brown = 2, 2, 0, ×10, ±1% = **2.2 kΩ ±1%** (2,178 to 2,222 Ω).
- *Wrong reading check:* a resistor of "orange-orange-brown-gold" should measure about 330 Ω; a meter reading of 5 kΩ means it has drifted and must be replaced.

**Common errors.** Reading from the wrong end; mixing up red (2) and orange (3), or brown (1) and black (0); testing a resistor in-circuit (parallel paths give a lower reading); touching both probes with fingers (adds body resistance).

> **🧠 Mnemonic — Resistor colour code (standard)**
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
> *Why it sticks:* a well-known sentence, same order as the digits 0 to 9. (Gold ±5%, silver ±10%: "Gold is Good" — 5%, Silver is Second-rate — 10%.)

> **🧠 Mnemonic — Capacitor 3-digit code**
> **"Two digits, then zeros, in picos"**
> 104 → 10 followed by 4 zeros = 100,000 pF = 0.1 µF
> *Why it sticks:* the third digit is the count of zeros, the unit is always pF.

### 2.5 Active devices — diodes

**Definition.** A **diode** is a two-terminal semiconductor device (p-n junction) that conducts mainly in one direction, from **anode** to **cathode**.

**Key facts**
1. Forward bias drop: silicon ≈ **0.7 V**, germanium ≈ 0.3 V, Schottky ≈ 0.2 to 0.4 V, LED ≈ 1.8 to 3.3 V depending on colour. Reverse bias: almost no current until breakdown.
2. Types: **rectifier diode** (1N4007: 1 A, 1000 V PIV), **signal diode** (1N4148), **Zener** (reverse breakdown voltage regulator), **LED**, **photodiode**, **Schottky**, **varactor**.
3. Marking: the **band is the cathode** on a diode; on an LED, the longer lead is the anode and the flat side of the lens is the cathode.
4. **Test with a multimeter** (diode range or Ω): forward direction reads about 0.5 to 0.7 V (silicon); reverse reads OL. Both low = shorted; both OL = open.
5. LEDs always need a **series resistor**.

**Worked example.** Zener-regulated 5.1 V supply from 12 V, load 20 mA, Zener current 10 mA: R_s = (12 − 5.1) ÷ (0.02 + 0.01) = 6.9 ÷ 0.03 = **230 Ω**; use 220 Ω; Zener power ≈ 5.1 × 0.01 = 51 mW so a 0.5 W Zener is adequate.

**Common errors.** Connecting an LED directly to a supply; reversing a diode; forgetting that the meter's Ω probe polarity can be opposite to expectation on digital meters (red probe positive).

> **🧠 Mnemonic — Diode direction**
> **"Anode to Arrow, Cathode at the Cut (band)"**
> A — Anode, where the arrow of the symbol starts
> C — Cathode, the bar or band
> *Why it sticks:* current goes in the direction the arrow points and is stopped by the bar.

### 2.6 Active devices — transistors

**Definition.** A **bipolar junction transistor (BJT)** is a three-terminal semiconductor device — **emitter, base, collector** — in which a small base current controls a larger collector current: **I_C = β × I_B** and I_E = I_B + I_C.

**Key facts**
1. Types: **NPN** (arrow out of emitter, conducts with positive base) and **PNP** (arrow into emitter); **FET / MOSFET** voltage-controlled types (gate, drain, source).
2. Uses: **switch** (cutoff to saturation) and **amplifier** (active region).
3. Silicon BJT: V_BE ≈ **0.7 V** when on; V_CE(sat) ≈ 0.2 V.
4. Common-emitter configuration: voltage and current gain, phase inversion; common base and common collector (emitter follower) are the others.
5. Typical devices: BC547 (NPN, small signal), BC557 (PNP), 2N2222, SL100, TIP122 (power Darlington).
6. **Testing:** the meter in diode mode: base to emitter and base to collector each behave like a diode; between emitter and collector no conduction in either direction. Pin identification from the datasheet.

**Worked example (switch).** Drive a 4 mA load from a BC547 with β = 100 on a 5 V supply: I_B = 4 mA ÷ 100 = 40 µA; ideal R_B = (5 − 0.7) ÷ 40 µA = 107.5 kΩ. For hard saturation, use about 5 times the base current: I_B = 200 µA, R_B = 4.3 ÷ 200 µA = **21.5 kΩ**, choose 22 kΩ.

**Common errors.** Wrong pinout orientation; forgetting the base resistor; assuming β is constant (it varies widely).

> **🧠 Mnemonic — Transistor terminals**
> **E-B-C** and **"NPN: Not Pointing iN"**
> NPN — arrow points out (Not Pointing iN)
> PNP — arrow Points iN (Proudly)
> *Why it sticks:* the arrow rhymes with the type.

### 2.7 Active devices — integrated circuits (ICs)

**Definition.** An **integrated circuit (IC)** is a complete circuit with many transistors, resistors and capacitors fabricated on a single silicon chip.

**Key facts**
1. Classes: **analogue** (op-amp 741, timer 555, regulator 7805, audio amplifier LM386), **digital** (logic gates 74xx / 40xx, counters, memory, microcontrollers).
2. Packages: **DIP** (through-hole), **SOIC / QFP / BGA** (surface mount), TO-220 (regulators).
3. Pin numbering: viewed from above, a **notch or dot** marks pin 1; pins count **anticlockwise**.
4. Scale: SSI, MSI, LSI, VLSI by gate count.
5. Handling: ESD-sensitive; use **IC sockets** where possible; never insert or remove with power on; do not exceed supply limits (74LS and TTL: 5 V ±5%).
6. The **555 timer** astable frequency: f = 1.44 ÷ ((R1 + 2R2) × C).

**Worked example.** 555 astable with R1 = 1 kΩ, R2 = 10 kΩ, C = 10 µF: f = 1.44 ÷ ((1,000 + 20,000) × 0.00001) = 1.44 ÷ 0.21 = **6.86 Hz**.

**Common errors.** Reading pins clockwise; supplying 12 V to a 5 V logic IC.

> **🧠 Mnemonic — IC pin numbering**
> **"Notch up, count anticlockwise"**
> *Why it sticks:* hold the chip with the notch at the top; pin 1 is to the left of the notch and the count goes down the left side then up the right.

---

## Unit 3 — Power Supplies

### 3.1 Rectifiers

**Definition.** A **rectifier** converts AC into pulsating DC using diodes. A linear DC supply chain is **transformer → rectifier → filter → regulator**.

**Key facts**
1. **Half-wave rectifier:** one diode; conducts in positive half-cycles only; output frequency = input frequency (50 Hz); V_dc = V_m ÷ π = 0.318 V_m; V_rms(out) = V_m ÷ 2; **ripple factor 1.21**; efficiency about 40.6%; PIV = V_m.
2. **Full-wave centre-tap rectifier:** two diodes and a centre-tapped transformer; output frequency = 2 × input (100 Hz); V_dc = 2V_m ÷ π = 0.636 V_m; **ripple factor 0.482**; efficiency about 81.2%; PIV = 2V_m.
3. **Bridge rectifier:** four diodes, no centre tap; same V_dc and ripple as full-wave; PIV = V_m; two diodes conduct at a time, so two diode drops (≈ 1.4 V) are lost.
4. **Ripple factor** γ = (RMS value of the AC component) ÷ (DC value); lower is better.
5. Transformer secondary rating is given in **RMS**; peak = 1.414 × RMS.
6. Choose diode current rating above the load current and PIV rating above the peak reverse voltage (1N4007 is common).

**Worked examples**
1. *Half-wave:* a 12 V RMS secondary: V_m = 12 × 1.414 = 16.97 V; ignoring diode drop, V_dc = 16.97 ÷ 3.1416 = **5.4 V**.
2. *Bridge:* the same 12 V RMS secondary: V_m = 16.97 V; minus 1.4 V (two diodes) = 15.57 V; V_dc (no filter) = 2 × 15.57 ÷ π = **9.91 V** average. With a filter capacitor the output rises toward the peak, 15.6 V.
3. *Centre-tap 12-0-12:* each half is 12 V RMS; V_m = 16.97 V; minus one diode drop 0.7 V = 16.27 V; V_dc = 2 × 16.27 ÷ π = **10.36 V**; diode PIV = 2 × 16.97 ≈ **34 V**, so 1N4007 is more than adequate.
4. *Ripple frequency check:* 50 Hz mains gives **100 Hz** ripple in a full-wave supply; 50 Hz in half-wave.

**Common errors.** Using RMS where peak is needed; forgetting the two-diode drop in a bridge; wrong diode polarity (shorts the transformer or reverses the output, destroying electrolytics).

> **🧠 Mnemonic — Rectifier comparison**
> **1-2-4 diodes: Half, Centre-tap, Bridge**
> 1 diode — half-wave, ripple 1.21
> 2 diodes — full-wave centre-tap, ripple 0.482
> 4 diodes — bridge, ripple 0.482
> *Why it sticks:* numbers rise in the order of the names, and ripple "halves" when you go full-wave (1.21 to 0.48).

### 3.2 Filters

**Definition.** A **filter** smooths the pulsating DC output of a rectifier by reducing the ripple. The commonest is the **reservoir (capacitor-input) filter**; others are the **RC (π) filter** and **LC filter**.

**Key facts**
1. The capacitor charges to the peak and discharges slowly through the load between peaks, giving a sawtooth ripple.
2. **Ripple voltage (peak-to-peak):** V_r ≈ I_L ÷ (f_r × C), where f_r is the ripple frequency (100 Hz full-wave, 50 Hz half-wave), I_L is the load current and C the filter capacitance.
3. **RMS ripple** (approximate triangular wave) ≈ V_r ÷ (2√3) = V_r ÷ 3.46; **ripple factor** = V_r(rms) ÷ V_dc.
4. A larger C or lower load current gives lower ripple. Choose capacitor working voltage at least 1.5 times the peak (V_m).
5. **π filter (C-R-C)** gives better smoothing but loses voltage across R; **LC filter** is efficient for heavy loads (choke-input).
6. Filter capacitors are the commonest failure in power supplies (dried or bulged electrolytics, high ESR).

**Worked example.** Bridge supply, peak 15.6 V, load 500 mA, C = 2,200 µF, f_r = 100 Hz:
V_r = 0.5 ÷ (100 × 0.0022) = 0.5 ÷ 0.22 = **2.27 V p-p**.
V_dc ≈ V_peak − V_r ÷ 2 = 15.6 − 1.14 = **14.5 V**.
V_r(rms) = 2.27 ÷ 3.46 = 0.656 V; ripple factor = 0.656 ÷ 14.5 = **0.045 (4.5%)**.
Doubling C to 4,700 µF (≈ 2,200 × 2.14) gives V_r ≈ 1.06 V p-p, about half.

**Common errors.** Mixing ripple frequencies; choosing a capacitor with working voltage equal to the peak (no margin); fitting an electrolytic backwards.

> **🧠 Mnemonic — Reservoir filter ripple**
> **"Big C, Small Load, Less Ripple"** (V_r = I ÷ fC)
> *Why it sticks:* the formula's denominator holds the "big" parts (f and C), and the numerator is the load.

### 3.3 Regulators

**Definition.** A **voltage regulator** keeps the DC output voltage constant despite changes in input voltage (line regulation) or load current (load regulation).

**Key facts**
1. **Zener shunt regulator:** Zener in reverse across the load with a series resistor; suitable for small loads.
2. **Series transistor regulator:** pass transistor controlled by a Zener reference (emitter-follower).
3. **IC regulators (three-terminal):** **78xx** fixed positive (7805 = +5 V, 7809, 7812), **79xx** fixed negative, **LM317** adjustable (1.25 V to 37 V), low-drop-out (LDO) types.
4. Input must exceed output by the **drop-out voltage** (about 2 V for the 78xx, so at least 7 V to 7805; keep within the maximum, 35 V).
5. **Dissipation:** P = (V_in − V_out) × I_load; large dissipation needs a **heat sink**; the 7805 is rated at 1 A with a heat sink.
6. Add input (0.33 µF) and output (0.1 µF) capacitors near the regulator for stability, as the datasheet specifies.
7. **Switch-mode power supplies (SMPS)** (mobile chargers, TV and set-top boxes) are far more efficient than linear supplies.
8. **Regulation percentages:** line regulation, load regulation = (V_no-load − V_full-load) ÷ V_full-load × 100.
9. LM317: V_out = 1.25 × (1 + R2 ÷ R1) (ignoring the small adjust-pin current).

**Worked examples**
1. *7805 dissipation:* input 12 V, load 400 mA: P = (12 − 5) × 0.4 = **2.8 W**; needs a heat sink (without one the 7805 overheats). Reducing input to 9 V halves it to 1.6 W.
2. *LM317:* R1 = 240 Ω, R2 = 720 Ω: V_out = 1.25 × (1 + 720/240) = 1.25 × 4 = **5.0 V**.
3. *Load regulation:* output 5.02 V no-load, 4.98 V at full load: (5.02 − 4.98) ÷ 4.98 × 100 = **0.8%**.

**Common errors.** Powering a 7805 from an unregulated 24 V without a heat sink; swapping input and output pins; ignoring the minimum input voltage.

> **🧠 Mnemonic — Power-supply blocks**
> **T-R-F-R = "Take Robust Fresh Rations"**
> T — Transformer
> R — Rectifier
> F — Filter
> R — Regulator
> *Why it sticks:* the supply chain reads in the order the AC travels.

---

## Unit 4 — Workshop Skills, Instruments and Documents

### 4.1 Soldering techniques

**Definition.** **Soldering** joins metal parts by melting a filler metal (solder) with a lower melting point onto the parts without melting them, forming an electrical and mechanical bond.

**Key facts**
1. **Solder:** traditional 60/40 tin-lead (melts at about 183 to 190 °C); **lead-free** (Sn-Ag-Cu, SAC305, melting about 217 °C), as required by the RoHS rules; **rosin-core flux** cleans oxides and helps the solder flow.
2. **Tools:** soldering iron (15 to 30 W for general PCB work; 40 W+ for heavy joints), temperature-controlled station (about 320 to 370 °C for lead-free), stand with sponge/brass wool, bit cleaning, solder wire (0.5 to 1 mm), flux, desoldering pump, wick, tweezers, side cutters, helping hands.
3. **Steps for a good joint:** clean the surfaces → tin the iron tip → heat both **pad and lead** together for 1 to 2 seconds → feed solder to the joint (not the tip) → remove solder, then the iron → hold still while it cools (about 2 to 3 seconds) → trim the lead.
4. **Good joint:** shiny, smooth, concave "volcano/cone" shape. **Bad joints:** **dry (cold) joint** (dull, grainy, or ball-like, poor contact), **excess solder** (bridges), **insufficient solder**, burnt pad (overheating).
5. Component sensitivity: heat-sensitive parts (transistors, ICs) heated for not more than 3 to 5 seconds; use a heat shunt (a clip) if needed.
6. Order of mounting: low profile first (resistors, diodes, then IC sockets, capacitors, transistors, connectors).
7. Safety: fumes (use a fume extractor or ventilation), hot tip in its stand, never touch the tip, wash hands after handling leaded solder, protect eyes against solder splash.

**Worked example (time plan).** A board with 60 joints, 2 seconds each for heating and 2 seconds for cooling and trimming 3 seconds: 60 × 7 s = 420 s = **7 minutes** for soldering only, excluding component insertion.

**Common errors.** Applying solder to the tip instead of the joint; a dirty tip; moving the lead during cooling (disturbed joint); too much heat lifting the pad.

> **🧠 Mnemonic — Soldering sequence**
> **C-H-F-R-C**
> C — Clean the parts
> H — Heat pad and lead
> F — Feed solder
> R — Remove solder, then iron
> C — Cool undisturbed
> *Why it sticks:* "Clean Hands Finish Right, Cool".

### 4.2 De-soldering techniques

**Definition.** **De-soldering** is the removal of solder from a joint to take out a component or correct a mistake without damaging the board.

**Key facts**
1. **Solder sucker (desoldering pump):** heat the joint, place the nozzle, press the plunger button to suck the molten solder.
2. **Desoldering braid (wick):** place the braid on the joint and heat from above; solder wicks into the braid; cut off the used end.
3. **Hot-air station** for SMD components (typically 300 to 350 °C, low air flow); **hot tweezers** for two-terminal SMDs; **desoldering station** with a vacuum pump.
4. For multi-pin ICs: clear each pin, or cut the IC off pin-by-pin, and then clear the pads; **fit an IC socket** on the replacement.
5. Re-solder with fresh solder; clean the pads and the flux residue with isopropyl alcohol.
6. Never pry out a component while the solder is partly molten (tears the plated through-hole).

**Worked example.** Replacing a bulged 2,200 µF electrolytic in a power board: heat each lead and pump out the solder; wiggle gently to confirm that the lead is free; insert the new capacitor with correct polarity (stripe = negative), solder, trim, and clean. Check that the new rating is not lower (2,200 µF, 25 V or higher).

**Common errors.** Lifting pads by force; leaving residue that causes leakage; reversing polarity of the new capacitor.

> **🧠 Mnemonic — De-soldering tools**
> **PWH = Pump, Wick, Hot-air**
> P — Pump (solder sucker)
> W — Wick (braid)
> H — Hot-air station (SMD)
> *Why it sticks:* "Please, Wick Heat".

### 4.3 PCB handling

**Definition.** A **printed circuit board (PCB)** is an insulating board (usually glass-epoxy FR-4) with copper tracks that mechanically supports and electrically connects components.

**Key facts**
1. Types: **single-sided**, **double-sided** (plated through holes), **multilayer**; **through-hole (THT)** and **surface-mount (SMT)** assembly.
2. Parts: tracks (traces), pads, vias, solder mask (usually green), silkscreen (component labels), mounting holes.
3. **Handling:** hold by edges, avoid touching copper or components (oils, ESD), store in anti-static bags, avoid bending (cracks tracks and BGA joints), use board supports during repair.
4. **Inspection:** magnifier, look for burnt areas, bulged capacitors, cracked solder joints, broken tracks, corrosion (liquid damage).
5. **Repairing a broken track:** scrape the mask, tin the copper, bridge with a thin wire (jumper) and solder; for a lifted pad, glue or use an epoxy and a wire.
6. **Cleaning:** isopropyl alcohol (IPA) 99% with a soft brush; avoid water on powered boards; dry before power-up.
7. Conformal coating or lacquer on field boards protects against humidity (relevant for coastal Goa).

**Worked example.** A suspected broken track: set the multimeter on continuity or low Ω, probe both end pads. Open circuit (OL) confirms the break; solder a 0.5 mm wire jumper; recheck continuity (about 0 Ω).

**Common errors.** Touching the board without ESD protection; applying excess heat; using acidic flux that corrodes (use rosin flux only).

> **🧠 Mnemonic — Handling the PCB**
> **EDGE**
> E — ESD protection
> D — Dry and clean
> G — Gentle, no bending
> E — Edges only
> *Why it sticks:* hold the board by its edge.

### 4.4 Test and measuring instruments — multimeter

**Definition.** A **multimeter** is an instrument that measures voltage (AC and DC), current, resistance and often continuity, diodes, capacitance and frequency. It may be **analogue (moving-coil)** or **digital (DMM)**.

**Key facts**
1. Leads: **black to COM**, **red to the V/Ω port** (or mA / 10 A port for current).
2. **Voltage** is measured in **parallel** across the component; **current** in **series** (break the circuit); **resistance** with the power **off** and the component isolated.
3. Select the **function and range** first (start from the highest range on an analogue meter); auto-ranging meters select automatically.
4. **Continuity beep** checks wires, fuses, switches, tracks, and cables.
5. Meter loading: a voltmeter has high resistance (digital 10 MΩ), an ammeter very low resistance.
6. **Safety categories (CAT II/III)**, fused current ranges, test leads in good condition.
7. Analogue meters show a zero adjustment in the Ω range ("zero Ω adj") with leads shorted.

**Worked example.** Check a 9 V battery in a remote: DC V range 20 V; red to +, black to −; reading 7.2 V under no load is a weak cell (replace below about 7.5 V for a 9 V PP3). To measure a lamp current of 0.3 A: switch to the mA/A range, open the circuit, and connect the meter in series.

**Common errors.** Measuring current with the leads across the supply (dead short blows the fuse); leaving the dial on Ω or A after use; measuring resistance in a live circuit; forgetting that AC range reads RMS.

> **🧠 Mnemonic — Meter connection**
> **"Volts in Parallel, Amps in Series" (VPAS)**
> V — Voltage across (Parallel)
> A — Ammeter in Series
> *Why it sticks:* "Very Pretty, Always Sensible".

### 4.5 Test and measuring instruments — CRO

**Definition.** A **cathode ray oscilloscope (CRO)** displays voltage versus time as a waveform. Modern ones are digital storage oscilloscopes (DSO).

**Key facts**
1. Controls: **VOLTS/DIV** (vertical gain), **TIME/DIV** (horizontal time-base), **trigger** (level, source, slope), position knobs, focus, intensity, **AC-GND-DC** coupling switch, channel selection, X-Y mode.
2. **Probe:** ×1 / ×10 attenuation; set the scope channel to match; **calibration signal** (typically 1 kHz, 0.5 or 2 V square wave) for probe compensation.
3. **Measurements:** amplitude = (divisions) × (V/DIV); time period T = (divisions) × (TIME/DIV); frequency f = 1 ÷ T; phase difference by comparing two channels.
4. Ground clip is at earth potential; never connect it to a live point in a mains-powered circuit unless the scope is isolated.
5. Uses: view ripple, signal shape, distortion, timing, frequency, phase.

**Worked example.** A sine wave occupies 4 divisions peak-to-peak vertically with 2 V/DIV, and one full cycle covers 5 divisions at 2 ms/DIV. V_pp = 4 × 2 = **8 V**, so V_m = 4 V and V_rms = 4 × 0.707 = **2.83 V**. T = 5 × 2 ms = 10 ms, so f = 1 ÷ 0.01 = **100 Hz**. With a ×10 probe the true amplitude is ×10 if the scope setting is not compensated.

**Common errors.** Reading the wrong volts/div scale; forgetting the ×10 probe factor; leaving the trace unsynchronised (no trigger).

> **🧠 Mnemonic — CRO reading**
> **VTF = Volts, Time, Frequency**
> V — V_pp = divisions × V/div
> T — T = divisions × time/div
> F — f = 1 ÷ T
> *Why it sticks:* three quick steps in the order you read the screen.

### 4.6 Test and measuring instruments — function generator

**Definition.** A **function generator** produces standard waveforms (sine, square, triangle, sometimes ramp and pulse) with adjustable frequency and amplitude, for testing and designing circuits.

**Key facts**
1. Controls: waveform selector, **frequency range and dial**, **amplitude**, **DC offset**, duty cycle/symmetry, attenuator (−20 dB), TTL/CMOS output.
2. Typical output impedance 50 Ω; the signal appears across the load; DC offset may drive circuits.
3. Uses: test amplifiers (frequency response), filters, audio equipment, injecting signals for fault-tracing (signal injection).
4. Connect through the output cable to the circuit with a common ground; set a small amplitude first to avoid overloading the input.
5. Pairing with CRO: generator to circuit input; CRO at the output to view gain, distortion and clipping.
6. dB gain = 20 × log10(V_out ÷ V_in).

**Worked example.** Input 100 mV p-p at 1 kHz; the CRO output shows 2 V p-p. Gain = 2 ÷ 0.1 = **20 (26 dB)**, since 20 × log10(20) = 20 × 1.301 = 26.0 dB.

**Common errors.** Starting at high amplitude; wrong ground connection; forgetting the range switch (reading 10× off).

> **🧠 Mnemonic — Function generator waves**
> **S-Q-T = Sine, Square, Triangle**
> S — Sine
> Q — Square
> T — Triangle
> *Why it sticks:* "Sound Quality Test" — the three basic outputs.

### 4.7 Reading circuit diagrams

**Definition.** A **circuit (schematic) diagram** shows how components are connected using standard symbols, without the physical layout.

**Key facts**
1. **Symbols** (IS / IEC standard): resistor (rectangle or zigzag), capacitor (two parallel lines; polarised has + mark), inductor (coil), diode (triangle and bar), LED (diode with arrows out), transistor (arrow on emitter), ground/earth, battery, switch, fuse, transformer, speaker, IC (rectangle).
2. **Reference designators:** R1, C2, L3, D4, Q5 (transistor), U6 (IC), T (transformer), F (fuse), SW (switch), TP (test point).
3. Diagram types: **block diagram** (functional stages), **circuit/schematic**, **wiring diagram** (physical connections), **PCB layout / silkscreen**, **bill of materials (BOM)**.
4. Read **left to right, input to output**; power flows from the top (supply) to the bottom (ground).
5. Wires that cross without a **dot** are not connected; a dot marks a junction.
6. Voltage and waveform values are often marked on test points.

**Worked example.** From a schematic: D1 (1N4007) → C1 (2200 µF, 25 V) → U1 (7805) → C2 (0.1 µF) → output "+5 V". Reading shows a rectifier-filter-regulator chain, so if the output is 0 V check C1 voltage first (should be about 14 V), then input of U1.

**Common errors.** Treating crossing lines as connected; ignoring the polarity marking; mixing up pin 1 position.

> **🧠 Mnemonic — Designators**
> **"R-C-L-D-Q-U"**
> R — Resistor, C — Capacitor, L — Inductor, D — Diode, Q — Transistor, U — IC
> *Why it sticks:* "Real Cats Like Dancing Quietly Under (the moon)".

### 4.8 Reading service manuals

**Definition.** A **service manual** is the manufacturer's document for repairing a product: specifications, block diagram, circuit diagrams, PCB layouts, parts list, alignment and troubleshooting procedures.

**Key facts**
1. Typical contents: safety precautions, **specifications**, disassembly/assembly instructions, **exploded view** with part numbers, **block diagram**, schematics, **waveforms and test-point voltages**, adjustment/alignment, **troubleshooting flowcharts**, error codes, spare parts list.
2. Use the **exact model number** and revision; use the **parts list** and part number to order spares.
3. Follow **safety notes** (warnings, cautions) and "critical components" that must be replaced only with approved parts.
4. Cross-reference: **block diagram → schematic → PCB**.
5. Datasheets for ICs and transistors give pinouts, ratings and typical circuits.
6. Keep the **error code table** (e.g. appliance displays) to link codes with faults.

**Worked example.** TV does not switch on. Manual: standby indicator off, so go to the power-supply block; schematic check 5 V standby line at the test point; the flowchart says check the fuse F801 first; found open; replace with the same rating and type (value, voltage, fast/slow-blow).

**Common errors.** Using a manual for a different model; replacing a fuse with a higher rating.

> **🧠 Mnemonic — Using a service manual**
> **M-B-S-P**
> M — Model number match
> B — Block diagram first
> S — Schematic to locate the stage
> P — Parts list for spares
> *Why it sticks:* "Make Big Smart Plans".

---

## Unit 5 — Field Installation, Fault Diagnosis and Customer Service

### 5.1 Installation, testing and commissioning of consumer electronic products

**Definition.** **Installation** is placing and connecting a product at the customer's site; **testing** verifies that it works to specification; **commissioning** is the formal handing over of the product in working condition, with a demonstration.

**Key facts**
1. Products: TV, set-top box and DTH dish, home theatre and audio, inverter/UPS, CCTV cameras, intercoms, Wi-Fi routers, air-conditioners (electrical part), washing machines, smart-home devices, solar lanterns.
2. **Pre-installation:** read the manual, verify the product and accessories against the packing list, inspect for transit damage, plan the location (ventilation, away from heat, moisture and direct sun), check **mains voltage (230 V ±10%)** and a proper **earth**, use a surge protector or stabiliser where required.
3. **Installation:** mount (wall bracket, rack), route cables neatly (cable ties, trunking), fit connectors (HDMI, RCA, coaxial F-connector), connect power last, avoid overloading sockets.
4. **Testing:** power-on test, function test of every feature, signal and picture/sound check, safety check (no heating, earth continuity), network/Wi-Fi connectivity.
5. **Commissioning:** demonstrate to the customer, explain safe use and warranty terms, hand over the manual, get a **signature on the installation/commissioning report**.
6. **Cable sizing:** for 230 V loads use copper cables rated for the current (e.g. 1.5 mm² for light loads, 2.5 mm² for sockets up to about 16 A); wrong size overheats.
7. **Satellite dish (DTH):** orient azimuth and elevation, tighten, use a signal-strength meter, seal outdoor connectors against Goa's monsoon rain.
8. Outdoor equipment: waterproof, UV-resistant, lightning and surge protection.

**Worked example.** A 1,000 VA inverter feeds a 400 W load: I = P ÷ V = 400 ÷ 230 = 1.74 A at mains; a 12 V battery draws about 400 ÷ (12 × 0.85) ≈ **39 A** (efficiency 85%), so the battery cable must carry at least 40 A (use at least 6 mm² copper for short runs).

> ⚠️ Unverified — cable-gauge figures are indicative; follow the manufacturer's instructions and IS/NEC wiring rules.

**Common errors.** Installing without earthing; connecting the power before the signal cables; leaving the customer without a demonstration or report.

> **🧠 Mnemonic — Installation job flow**
> **P-I-T-C-D**
> P — Plan and prepare (check site, power, earth)
> I — Install and connect
> T — Test every function
> C — Commission and demonstrate
> D — Document and obtain signature
> *Why it sticks:* "Please Install, Test, Check, Document".

### 5.2 Fault diagnosis and repair procedures

**Definition.** **Fault diagnosis (troubleshooting)** is the systematic process of locating the cause of a malfunction; **repair** is correcting it and verifying the product.

**Key facts**
1. **Steps:** gather symptoms from the customer → visual inspection (burn marks, swollen capacitors, loose connectors) → check power (fuse, adaptor, mains) → isolate the **faulty stage** (block-diagram approach) → measure voltages and signals → find the faulty component → replace → test → return to service.
2. **Methods:** signal tracing (follow the signal with a CRO or probe), **signal injection** (use a function generator), **voltage and resistance measurements**, **half-split method**, **component substitution** (swap with a known-good unit), comparison with a working unit.
3. **Typical faults:** dead set (fuse, rectifier, bulged filter capacitor, regulator IC), no sound (audio output IC, speaker), no picture (backlight, power board), intermittent fault (dry solder joints, connectors), overheating (blocked ventilation, failed fan), noise or hum (filter capacitor, ground loop).
4. **Fault types:** open circuit, short circuit, parametric drift (value changes), intermittent.
5. Replace with the **same or approved equivalent** part; never bypass a fuse or protection device.
6. After repair: run a **soak/burn-in test** and check the cause (for example, replace the part that failed and the stressed neighbour).
7. **Safety first:** isolate from mains, discharge capacitors, use an isolation transformer when working on live mains-connected circuits.

**Worked example (half-split).** A radio is dead; battery is fine. Sequence: (i) inspect, nothing seen; (ii) measure supply at the board: 0 V so the fault is before the board; (iii) check switch continuity: open; replace the switch; radio works. Time taken is 10 minutes using fault isolation; random part replacement would take hours.

*Numerical check.* Measured 7805 output 0 V while input is 12 V: the regulator IC is faulty (or the load is shorted); disconnect the load; if the output returns to 5 V, the load is shorted; if still 0 V, replace the IC.

**Common errors.** Replacing parts at random; not checking supply voltages first; skipping the safety discharge; failing to find the root cause (the burnt part recurs).

> **🧠 Mnemonic — Troubleshooting steps**
> **S-V-I-M-R-T = "See, Verify, Isolate, Measure, Replace, Test"**
> S — Symptoms noted
> V — Visual inspection
> I — Isolate the stage
> M — Measure
> R — Replace the part
> T — Test the product
> *Why it sticks:* the technician's six verbs in order.

### 5.3 Customer handling and service documentation

**Definition.** **Customer handling** is the courteous, professional way of dealing with customers; **service documentation** is the written record of the visit and work done.

**Key facts**
1. **Customer etiquette:** appointment on time (call if late), neat uniform and **ID card**, polite greeting, listen to the problem, do not interrupt, explain in simple language, estimate cost and time **before** starting, ask for permission before moving items, protect floors and furniture, clean the work area after.
2. **Complaint handling:** listen, apologise for the inconvenience, find the cause, act, follow up (the LAST approach).
3. **Honesty and ethics:** never overcharge or replace working parts; hand back the old parts if asked; respect privacy in homes.
4. **Documents:** **job card / service request** (customer details, product, model and serial number, complaint, date), **installation or commissioning report**, **service report** (diagnosis, parts replaced, labour), **warranty card**, **invoice or bill**, parts-usage record, **customer feedback / satisfaction** form, **daily field report**, and customer signature.
5. Maintain records for traceability (including serial numbers) and warranty claims.
6. **Warranty vs paid service:** warranty covers manufacturing defects only; physical damage, liquid damage and unauthorised repair usually void it.
7. **Communication:** soft skills, a clear verbal explanation, written instructions in English, Hindi or Konkani as suits the customer.

**Worked example.** Job: repair of a power adaptor. Parts: rectifier diode ₹5, capacitor ₹20; labour ₹150; bill = 5 + 20 + 150 = **₹175**. With GST at 18% on service (illustrative): 175 × 0.18 = ₹31.50, total ₹206.50. The job card records the model, complaint, work, parts, amount, signature and date.

> ⚠️ Unverified — the GST rate applicable to the service is illustrative; check current rates.

**Common errors.** Starting work without an estimate; not obtaining a signature; arguing with the customer.

> **🧠 Mnemonic — Complaint handling**
> **LAST**
> L — Listen
> A — Apologise
> S — Solve
> T — Thank (and follow up)
> *Why it sticks:* the "last" word is the happy customer.

---

## Unit 6 — Safety and Assessment

### 6.1 Workplace safety, ESD precautions and electrical-hazard control

**Definition.** **Safety** is the prevention of injury and damage; **ESD (electrostatic discharge)** is the sudden flow of static electricity between charged objects that can destroy sensitive components; **electrical hazards** are dangers from shock, burns, arcs and fire.

**Key facts**
1. **Electric shock:** the danger is the **current** through the body (about 1 mA is felt, 10 to 20 mA can cause "no-let-go" muscle contraction, 50 mA or more across the chest may be fatal); body resistance is about 1,000 Ω (wet) to 100,000 Ω (dry), so higher voltage and wet skin are worse.
2. **Controls:** isolate and switch off, **lock-out/tag-out (LOTO)**, test before touching ("test for dead"), use insulated tools, rubber mats, use an **RCCB / ELCB** (trips at 30 mA), proper **earthing**, fuses and MCBs of the correct rating, one hand rule (keep one hand in the pocket on live work), dry hands and floor.
3. **Fire:** electrical fire needs **CO₂ or dry-powder extinguisher** (Class E / electrical); never water. Remove power first.
4. **First aid for shock:** switch off the supply; if not possible, push the casualty away with dry non-conducting material (wood, rubber); call emergency 108/112; CPR if no breathing; treat burns.
5. **Personal protective equipment (PPE):** safety shoes, insulated gloves, goggles, apron, hard hat (field), harness for height (dish and rooftop).
6. **Housekeeping and tools:** tidy workplace, ladders secure, soldering safety, chemical safety (flux, IPA flammable), safe disposal of **e-waste** under the E-Waste (Management) Rules.
7. **ESD precautions:** wear a **wrist strap** (with a 1 MΩ series resistor) connected to ground, use an **ESD mat** (anti-static workbench), anti-static bags, avoid synthetic clothes, humidity control, discharge yourself by touching grounded metal, hold components by body not pins, grounded soldering iron. A person walking on a carpet can reach several thousand volts (3 kV or more is common); ICs can be damaged at 100 V or less, below the level you can feel (about 3 kV).
8. **Safe work at height:** dish and antenna installers on roofs: no work in rain, wind or near overhead power lines.

**Worked example.** Shock current: 230 V across a wet-hand body resistance of 1,000 Ω gives I = 230 ÷ 1,000 = **0.23 A (230 mA)**, which is lethal. With dry skin of 100 kΩ, I = 2.3 mA (felt but survivable). A 30 mA RCCB would trip the first case within about 0.3 s and limits danger.

**Common errors.** Working on a live circuit "just for a minute"; trusting a switch instead of testing for dead; using water on an electrical fire; touching ICs without grounding.

> **🧠 Mnemonic — Electrical safety steps**
> **I-L-T-T = Isolate, Lock, Tag, Test**
> I — Isolate the supply
> L — Lock the switch
> T — Tag it ("Men at work")
> T — Test for dead
> *Why it sticks:* "I Like Tidy Tests".

> **🧠 Mnemonic — ESD precautions**
> **WMBG**
> W — Wrist strap
> M — Mat
> B — Bags (anti-static)
> G — Ground yourself
> *Why it sticks:* "Wear My Bracelet, Ground".

### 6.2 The NSDC / ESSCI assessment framework for the job role

**Definition.** The **National Skill Development Corporation (NSDC)** is the public-private body promoting skill development in India; sector skill councils such as the **Electronics Sector Skills Council of India (ESSCI)** define job roles, **Qualification Packs (QPs)**, and conduct assessments and certification for the electronics sector, aligned to the **National Skills Qualification Framework (NSQF)**.

**Key facts**
1. A **Qualification Pack (QP)** is a set of **National Occupational Standards (NOS)** for a job role; each NOS lists performance criteria and knowledge/skills; the Electronics job role is typically at **NSQF Level 3 to 4**.
2. The syllabus file states that **NSQF subject practicals are conducted by NSDC, New Delhi**, not by GBSHSE, and that the skill component leads to Sector Skill Council certification as well as the GBSHSE HSSC certificate.
3. Assessment typically has **theory** (written / MCQ), **practical** (demonstration of tasks, tools and safety), and sometimes **viva** (oral); an assessor from an accredited assessment agency scores each NOS against its performance criteria; **competent / not yet competent** outcome with a minimum pass percentage per NOS and overall.
4. Certificates carry the QP code and the NSQF level and are recognised for jobs and progression (diploma, ITI, apprenticeship).
5. **Job role name and QP code** (for example for an installation technician): confirm from the ESSCI qualification-pack list.
6. Soft skills such as communication and workplace safety are assessed within the NOS.
7. Preparation: practise tasks (soldering, measuring, fault finding), keep a **portfolio / logbook**, and learn safety and customer-handling theory.

> ⚠️ Unverified — the exact QP code and version, the marks weightage, pass percentage, and the split between theory and practical for the Class 11 assessment under GBSHSE-NSDC are not confirmed in the syllabus file; the revised NSQF assessment/grading pattern could not be retrieved. Check the GBSHSE NSQF circular and the ESSCI website.

**Worked example (illustrative only).** If an assessment had 100 marks with 30% theory and 70% practical with a 50% pass rule per component (assumed values), a candidate scoring 20/30 theory and 33/70 practical would fail the practical (33 < 35) even though the total (53) exceeds 50. The lesson: passing each component can be required separately.

**Common errors.** Assuming GBSHSE alone conducts the skill practical; assuming a single pooled pass mark.

> **🧠 Mnemonic — Skill framework terms**
> **N-E-Q-N = NSDC, ESSCI, QP, NOS** ("Never Ever Quit Now")
> N — NSDC (skill development body)
> E — ESSCI (sector skill council)
> Q — QP (job-role package)
> N — NOS (task standards)
> *Why it sticks:* the sentence ends in motivation, and the letters follow the hierarchy from body to task.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Quantities and units | VIR | Voltage (volt), Current I (ampere), Resistance (ohm) |
| 2 | Ohm's law triangle | V over I-R | Cover the unknown to get the formula |
| 3 | Power formula | PIE | P = I × E (also I²R) |
| 4 | AC vs DC | Always Changing / Direction Constant | AC changes direction, DC is constant |
| 5 | Resistor selection | VPT | Value, Power, Tolerance |
| 6 | Resistor colour code | B B ROY of Great Britain had a Very Good Wife | Black 0 to White 9 |
| 7 | Capacitor 3-digit code | Two digits, then zeros, in picos | 104 = 100,000 pF = 0.1 µF |
| 8 | Diode direction | Anode to Arrow, Cathode at the Cut | Current flows anode to cathode |
| 9 | Transistor terminals | E-B-C; NPN: Not Pointing iN | Emitter-Base-Collector; arrow direction |
| 10 | IC pin numbering | Notch up, count anticlockwise | Pin 1 left of notch |
| 11 | Rectifier comparison | 1-2-4 | Half 1 diode, centre-tap 2, bridge 4 |
| 12 | Reservoir filter ripple | Big C, Small Load, Less Ripple | V_r = I ÷ (f C) |
| 13 | Power-supply blocks | T-R-F-R | Transformer, Rectifier, Filter, Regulator |
| 14 | Soldering sequence | C-H-F-R-C | Clean, Heat, Feed, Remove, Cool |
| 15 | De-soldering tools | PWH | Pump, Wick, Hot-air |
| 16 | PCB handling | EDGE | ESD, Dry/clean, Gentle, Edges |
| 17 | Multimeter connection | VPAS | Volts in Parallel, Amps in Series |
| 18 | CRO reading | VTF | Volts, Time, Frequency |
| 19 | Function generator waves | S-Q-T | Sine, Square, Triangle |
| 20 | Reference designators | R-C-L-D-Q-U | Resistor, Capacitor, Inductor, Diode, Q transistor, U IC |
| 21 | Service manual use | M-B-S-P | Model, Block diagram, Schematic, Parts list |
| 22 | Installation job flow | P-I-T-C-D | Plan, Install, Test, Commission, Document |
| 23 | Troubleshooting | S-V-I-M-R-T | Symptoms, Visual, Isolate, Measure, Replace, Test |
| 24 | Complaint handling | LAST | Listen, Apologise, Solve, Thank |
| 25 | Electrical isolation | I-L-T-T | Isolate, Lock, Tag, Test |
| 26 | ESD precautions | WMBG | Wrist strap, Mat, Bags, Ground |
| 27 | Skill framework terms | N-E-Q-N | NSDC, ESSCI, QP, NOS |

---

## Sources
- Parent syllabus: `../GA_Class-11_Vocational.md`, section 3.3 Part B (Electronics Installation Technician / Field Technician paragraph) and section 4 (assessment).
- General references: B. L. Theraja, *Basic Electronics*; V. K. Mehta, *Principles of Electronics*; manufacturer datasheets (1N4007, BC547, 7805, LM317, NE555); ESSCI Qualification Pack for the job role (code and version not confirmed).
- Content reconstructed from standard electronics practice; see the Unverified notes above.
