---
notes_for: school|TN|Class-11|Vocational
board: Tamil Nadu State Board (DGE / Tamil Nadu Textbook and Educational Services Corporation)
level: Class 11 (Higher Secondary, Vocational)
subject: Basic Electronics Engineering (Vocational trade)
textbook: Tamil Nadu Class 11 Vocational - Basic Electronics Engineering (theory and practical)
session: 2026-27
units_covered: 7
mnemonic_count: 30
last_written: 2026-10-14
---

# Tamil Nadu Class 11 Vocational - Basic Electronics Engineering: Complete Study Notes
*Based on the syllabus in `../TN_Class-11_Vocational.md` section 3.1*

> ⚠️ Unverified - The scope list used here (passive components; semiconductor devices - diodes, transistors, FETs; rectifiers and power supplies; amplifiers and oscillators; digital electronics - number systems, logic gates, combinational circuits; soldering and PCB practice; test instruments) is a reasoned description of standard trade content. It is not confirmed from the contents pages of the Tamil Nadu textbook. Only standard textbook-level content is given; device data (voltage drops, gains) are typical values, not datasheet values for any named part.

## How to use these notes
Each semicolon-separated scope item is a `###` sub-topic; compound items (semiconductor devices; digital electronics) are split into `####` parts so each named topic has its own heading. Every part has a definition, key facts, rules/formulas, worked example, common errors and mnemonics where a list exists. All mnemonics are in the Master List at the end. Typical silicon values used: diode forward drop 0.7 V, germanium 0.3 V, BJT V(BE) = 0.7 V.

---

## Scope of the course

### 1. Passive components

**Definition.** **Passive components** are parts that do not amplify or generate energy; they only store, dissipate or transfer it. The three basic ones are the **resistor**, **capacitor** and **inductor** (plus the transformer). **Active components** (diodes, transistors, ICs) need a power source and can control or amplify signals.

#### 1.1 Resistors

**Key facts**
1. **Fixed resistors:** carbon composition, carbon film, metal film (precise, low noise), wire-wound (high power). Power ratings 1/8 W, 1/4 W, 1/2 W, 1 W and above.
2. **Variable resistors:** potentiometer (three terminals; volume control), rheostat (two terminals; current control), preset (trimmer).
3. **Special resistors:** LDR (resistance falls with light), thermistor (NTC: falls with temperature; PTC: rises), VDR (voltage-dependent), fusible resistor.
4. **Colour code** of four-band resistors: digit, digit, multiplier, tolerance (see the colour code mnemonic in Basic Electrical notes; same code). SMD resistors use printed numbers.
5. **Series:** R = R1 + R2; **parallel:** 1/R = 1/R1 + 1/R2. Power rating must exceed P = I^2 R.

**Worked example.** A 1 kilo-ohm resistor carries 20 mA. P = I^2 R = (0.02)^2 x 1000 = 0.4 W, so a 1/4 W resistor is overloaded; use 1/2 W or 1 W.

#### 1.2 Capacitors

**Definition.** A **capacitor** stores electric charge between two conductors separated by a dielectric: C = Q / V; unit farad (F); commonly microfarad (uF = 10^-6 F), nanofarad (nF = 10^-9 F), picofarad (pF = 10^-12 F).

**Key facts**
1. **Types:** ceramic (small values, non-polarised), paper/plastic film (polyester, polypropylene), mica (stable, RF), electrolytic (aluminium; large values; **polarised** - observe + and -; wrong polarity can explode), tantalum, variable (gang) capacitor, trimmer.
2. **Series:** 1/C = 1/C1 + 1/C2 (total is smaller); **parallel:** C = C1 + C2.
3. **Energy stored** E = 1/2 C V^2. Capacitor **blocks DC, passes AC**.
4. **Time constant** of an RC circuit: tau = R C. After one tau the capacitor charges to 63.2 percent of the supply (discharges to 36.8 percent); after 5 tau it is practically fully charged.
5. **Uses:** filtering, coupling (blocks DC), bypass, timing, tuning, power-factor correction.
6. **Marking:** a 3-digit code such as 104 = 10 x 10^4 pF = 100 000 pF = 100 nF = 0.1 uF.

**Worked example 1.** Two 10 uF capacitors in series give 5 uF; in parallel, 20 uF.
**Worked example 2.** R = 10 kilo-ohm, C = 100 uF: tau = 10 000 x 100 x 10^-6 = 1 s. In 1 s the voltage across an initially empty capacitor reaches 63.2 percent of the supply (about 6.3 V on a 10 V supply).
**Worked example 3.** Energy in 1000 uF charged to 12 V: E = 0.5 x 0.001 x 144 = 0.072 J.

#### 1.3 Inductors and transformers

**Key facts**
1. **Inductor (coil, choke):** L in henry (mH, uH); stores energy in a magnetic field E = 1/2 L I^2; passes DC, opposes AC (X(L) = 2 pi f L). Cores: air, iron, ferrite.
2. **Series:** L = L1 + L2 (no mutual coupling); **parallel:** 1/L = 1/L1 + 1/L2. Time constant tau = L / R.
3. **Transformer:** two coils on a common core; works on AC only. **V1 / V2 = N1 / N2 = I2 / I1** (ideal). Step-down: N2 < N1. Used for isolation and voltage change; power transformers, audio transformers, RF transformers.
4. Other passive parts: switches, relays, fuses, connectors, crystals (frequency-determining), speakers.

**Worked example.** A transformer 230 V / 12 V has 1150 turns on the primary. Secondary turns = 1150 x 12 / 230 = 60 turns. If the secondary current is 1 A, primary current = 12 / 230 = 0.052 A.

**Common errors:** reversing polarity of an electrolytic; adding series capacitors as if they were resistors in series; confusing pF, nF, uF; using a transformer on DC; assuming the colour code reads from the tolerance end.

> **🧠 Mnemonic — Three passive components**
> **R-C-L**
> R - Resistor (opposes current)
> C - Capacitor (stores charge, blocks DC)
> L - Inductor (stores magnetic energy, blocks AC)
> *Why it sticks:* "Real Circuits Like it" - or just the letters R, C, L as in an RLC circuit.

> **🧠 Mnemonic — Capacitor and inductor rules**
> **C: blocks DC, L: passes DC**
> C - Capacitor blocks DC, passes AC
> L - Inductor passes DC, blocks AC
> *Why it sticks:* "Caps Cut DC; Coils Choke AC" - opposite roles.

> **🧠 Mnemonic — Capacitor prefixes**
> **p - n - u - m (pico, nano, micro, milli)**
> p - 10^-12
> n - 10^-9
> u - 10^-6
> m - 10^-3
> *Why it sticks:* "Please Never Use Microfarads" - each step is a factor of 1000.

### 2. Semiconductor devices - diodes, transistors, FETs

**Definition.** **Semiconductors** (silicon, germanium) have conductivity between conductors and insulators, which can be controlled by doping. **Intrinsic** semiconductor is pure; **extrinsic** is doped. At 0 K a pure semiconductor is an insulator; conductivity rises with temperature (negative temperature coefficient).

**Common key facts**
1. **n-type:** doped with a *pentavalent* impurity (phosphorus, arsenic, antimony); majority carriers are electrons; donor atoms.
2. **p-type:** doped with a *trivalent* impurity (boron, aluminium, gallium, indium); majority carriers are holes; acceptor atoms.
3. In a doped semiconductor the carrier that is in majority and the minority are opposite; the material is electrically neutral.

#### 2.1 Diodes

**Definition.** A **diode** is a two-terminal device formed by a **p-n junction**: anode (p) and cathode (n). It conducts mainly in one direction.

**Key facts**
1. **Depletion region:** near the junction, electrons and holes recombine leaving immobile ions; barrier potential about 0.7 V (Si), 0.3 V (Ge).
2. **Forward bias:** p to the positive terminal; the barrier is reduced; current flows once V exceeds the knee/cut-in voltage (0.7 V for Si). **Reverse bias:** the barrier widens; a tiny leakage (reverse saturation) current flows; at the breakdown voltage the current rises sharply.
3. **Types:** rectifier diode (1N4007, PIV 1000 V, 1 A), signal diode (1N4148), **Zener diode** (works in reverse breakdown; voltage regulation), **LED** (emits light when forward biased; drop about 1.8-3.3 V depending on colour), photodiode (reverse biased; light increases current), varactor (voltage-variable capacitance), Schottky diode (fast, low drop about 0.3 V), tunnel diode.
4. **Current-limiting resistor for LED:** R = (V(supply) - V(LED)) / I(LED).
5. **Zener regulator:** series resistor R(s) with Zener in parallel with the load. R(s) = (V(in) - V(z)) / (I(z) + I(L)).
6. **Testing a diode** with a multimeter: low reading one way, OL (open) the other. Both low = shorted; both open = open-circuit.
7. Diode symbol: triangle pointing from anode to cathode; the bar is the cathode (marked with a band).

**Worked example 1 (LED).** 5 V supply, red LED 2 V, 20 mA: R = (5 - 2) / 0.02 = 150 ohm (use standard 150 or 180 ohm).
**Worked example 2 (Zener).** V(in) = 12 V, V(z) = 5.1 V, load 20 mA, Zener minimum 10 mA: R(s) = (12 - 5.1) / (0.010 + 0.020) = 6.9 / 0.03 = 230 ohm (choose 220 ohm). Power in R(s) = (6.9)^2 / 230 = 0.21 W - use 1/2 W.
**Worked example 3 (diode series).** Silicon diode in series with 1 kilo-ohm and a 5.7 V supply: I = (5.7 - 0.7) / 1000 = 5 mA.

**Common errors:** forgetting the series resistor for an LED (burns out); wrong polarity of diodes in a rectifier; saying forward bias means "p to negative"; ignoring the Zener's power rating.

#### 2.2 Transistors (BJT)

**Definition.** A **bipolar junction transistor (BJT)** is a three-layer, two-junction device (NPN or PNP) with terminals **emitter (E), base (B) and collector (C)**. A small base current controls a large collector current - it works as an amplifier or a switch.

**Key facts**
1. **Doping:** emitter heavily doped (emits carriers); base thin and lightly doped; collector moderately doped and large (collects). In NPN, majority carriers are electrons; arrow of the emitter points outward; in PNP arrow points inward ("Pointing iN Please").
2. **Operation (active region):** emitter-base junction forward biased; collector-base junction reverse biased.
3. **Currents:** I(E) = I(B) + I(C). **alpha = I(C) / I(E)** (0.95-0.99), **beta = I(C) / I(B)** (50-300). **beta = alpha / (1 - alpha)** and alpha = beta / (1 + beta).
4. **Configurations:** common base (CB: current gain < 1, low input resistance, high-frequency use), **common emitter (CE: highest power gain, 180 degree phase inversion, most used)**, common collector (CC or emitter follower: voltage gain about 1, high input resistance; buffer).
5. **Regions:** *cut-off* (both junctions reverse biased; switch OFF), *active* (amplifier), *saturation* (both forward biased; switch ON, V(CE(sat)) about 0.2 V).
6. **Biasing methods:** fixed bias, collector-to-base bias, voltage-divider bias (most stable). **Thermal runaway:** rise in temperature increases I(C), which heats more; stabilised by emitter resistor.
7. **As a switch:** base resistor drives the transistor into saturation; a flyback diode is used with relay loads.
8. **Testing with multimeter:** base to emitter and base to collector behave like two diodes; emitter to collector reads open.

**Worked example 1 (currents).** I(B) = 40 uA, beta = 100: I(C) = 100 x 40 uA = 4 mA; I(E) = 4.04 mA; alpha = 4/4.04 = 0.990.
**Worked example 2 (base resistor).** V(CC) = 9 V, V(BE) = 0.7 V, I(B) = 40 uA: R(B) = (9 - 0.7) / (40 x 10^-6) = 8.3 / 0.00004 = 207.5 kilo-ohm (choose 220 kilo-ohm).
**Worked example 3 (switch).** To switch a 100 mA relay with beta = 100 from a 5 V logic level: I(B) = I(C) / beta = 1 mA; for sure saturation use 2-3 times (say 3 mA); R(B) = (5 - 0.7) / 0.003 = 1.43 kilo-ohm (use 1.2 kilo-ohm).
**Worked example 4 (alpha from beta).** beta = 99: alpha = 99 / 100 = 0.99.

**Common errors:** mixing up the emitter and collector; thinking base current is the output; connecting PNP like NPN with the supply reversed; omitting the base resistor (burn-out); stating that CE has no phase shift.

#### 2.3 Field-effect transistors (FETs)

**Definition.** A **field-effect transistor** is a voltage-controlled, unipolar device (only one type of carrier conducts) with terminals **gate (G), drain (D), source (S)**. The gate voltage controls the channel current.

**Key facts**
1. **JFET:** n-channel or p-channel; gate-source junction is reverse biased; I(D) falls as V(GS) becomes more negative (n-channel); pinch-off voltage V(P); I(DSS) is the drain current at V(GS) = 0.
2. **MOSFET:** gate insulated by oxide, so gate current is almost zero (input resistance up to 10^12 ohm or more). *Depletion* type (conducts at V(GS) = 0) and *enhancement* type (needs V(GS) above the threshold; most common in switching). n-channel and p-channel versions. CMOS uses complementary pairs.
3. **Advantages over BJT:** very high input impedance, low noise, voltage controlled, small size, thermal stability, good for ICs and switching. **Disadvantages:** lower gain-bandwidth product; MOSFET is **static sensitive** (ESD can destroy the gate oxide).
4. **Transconductance** g(m) = delta I(D) / delta V(GS) (siemens or mS). Voltage gain of a common-source stage A(v) = - g(m) R(D) (approximately).
5. **Uses:** amplifier input stages, switches, power switching (power MOSFET), digital ICs, voltage-controlled resistor.

**Worked example 1.** A change of V(GS) by 1 V changes I(D) by 2 mA: g(m) = 2 mA / 1 V = 2 mS. With R(D) = 5 kilo-ohm, voltage gain = - 2 x 10^-3 x 5000 = -10.
**Worked example 2.** A JFET with I(DSS) = 8 mA, V(P) = -4 V at V(GS) = -2 V: I(D) = I(DSS)(1 - V(GS)/V(P))^2 = 8 (1 - 0.5)^2 = 2 mA.

**Common errors:** treating the FET as current controlled; handling MOSFETs without ESD precautions; mixing up drain and source; assuming FET always has more gain than BJT.

> **🧠 Mnemonic — Doping**
> **Pentavalent -> n-type; Trivalent -> p-type**
> N - Negative carriers (electrons), 5 outer electrons
> P - Positive carriers (holes), 3 outer electrons
> *Why it sticks:* "Five makes Negative, Three makes Positive" - 5 > 4 (extra electron), 3 < 4 (hole).

> **🧠 Mnemonic — Group of dopants**
> **Pentavalent: P, As, Sb; Trivalent: B, Al, Ga, In**
> P - Phosphorus; As - Arsenic; Sb - Antimony (n-type)
> B - Boron; Al - Aluminium; Ga - Gallium; In - Indium (p-type)
> *Why it sticks:* "BAGI is p-type; PAS is n-type" - the initials as two short words.

> **🧠 Mnemonic — Diode symbol and bias**
> **Anode to Cathode: arrow shows conventional current**
> A - Anode (p) connects to the positive in forward bias
> K - Cathode (n) is the bar
> *Why it sticks:* the triangle looks like an arrow; current goes with the arrow, never against.

> **🧠 Mnemonic — BJT terminals and regions**
> **E-B-C; Cut-off, Active, Saturation**
> E - Emitter (emits carriers)
> B - Base (controls)
> C - Collector (collects)
> Cut-off - OFF; Active - amplifier; Saturation - ON
> *Why it sticks:* "Every Boy Cries"; and for regions, "Can't, Amplify, Switched-on" in order of increasing base current.

> **🧠 Mnemonic — BJT configurations**
> **CB, CE, CC**
> CB - Common base (current gain < 1)
> CE - Common emitter (high gain, inverts)
> CC - Common collector (buffer, gain 1)
> *Why it sticks:* "Base is Bashful, Emitter is Expert, Collector is a Copier".

> **🧠 Mnemonic — FET terminals**
> **G-D-S**
> G - Gate (controls)
> D - Drain (current leaves)
> S - Source (carriers start)
> *Why it sticks:* "Gate Decides Supply" - the gate voltage decides the flow from source to drain.

### 3. Rectifiers and power supplies

**Definition.** A **rectifier** converts alternating current into pulsating direct current using diodes. A **DC power supply** is the complete chain that produces a steady DC voltage from the mains: transformer -> rectifier -> filter -> regulator.

**Key facts**
1. **Half-wave rectifier (one diode):** conducts on one half-cycle; output frequency = input frequency; V(dc) = V(m) / pi = 0.318 V(m); V(rms) = V(m) / 2; **ripple factor 1.21**; rectification efficiency maximum 40.6 percent; PIV = V(m).
2. **Full-wave centre-tapped (two diodes):** V(dc) = 2 V(m) / pi = 0.636 V(m) (V(m) is the peak of half the secondary); ripple factor 0.48; efficiency 81.2 percent; ripple frequency 2f; PIV = 2 V(m).
3. **Bridge rectifier (four diodes):** no centre tap needed; same V(dc), ripple and efficiency as full wave; PIV = V(m); two diodes conduct in each half cycle, so two diode drops (about 1.4 V for silicon) are lost.
4. **Ripple factor** = ripple voltage (rms) / V(dc). **Efficiency** = DC output power / AC input power.
5. **Filters:** capacitor input filter (most common), choke (L) filter, LC and pi filters, RC filter. A bigger capacitor and greater load resistance mean less ripple. Ripple voltage approximately V(r) = I(load) / (f C) for a full-wave rectifier where f is the ripple frequency (100 Hz from the 50 Hz mains).
6. **Regulators:** Zener shunt regulator; series transistor regulator; IC regulators 78xx (positive: 7805 gives +5 V, 7812 gives +12 V) and 79xx (negative); LM317 adjustable; switching regulators (SMPS) are efficient and compact.
7. **Line and load regulation:** load regulation (percent) = (V(no load) - V(full load)) / V(full load) x 100.
8. **Block diagram of linear supply:** 230 V AC -> step-down transformer -> rectifier -> filter -> regulator -> DC output.
9. **Voltage multiplier,** **clipper** and **clamper** circuits also use diodes; **UPS and inverter** convert DC to AC.

**Worked example 1 (half-wave).** Secondary peak V(m) = 17 V (12 V rms): V(dc) = 17 / 3.1416 = 5.41 V (ignoring the diode drop).
**Worked example 2 (bridge).** 12 V rms secondary: V(m) = 12 x 1.414 = 16.97 V. After the two diode drops, peak = 16.97 - 1.4 = 15.57 V. Ideal V(dc) without filter = 0.636 x 15.57 = 9.9 V. With a capacitor the output rises near the peak, about 14 V no-load.
**Worked example 3 (ripple).** Load current 0.5 A, filter C = 2200 uF, ripple frequency 100 Hz: V(r) = 0.5 / (100 x 0.0022) = 2.27 V peak-to-peak (approximately). Doubling C halves it.
**Worked example 4 (7805 supply).** To give 5 V at 1 A the 7805 needs an input at least about 7-8 V; a 9 V transformer-rectifier-filter is suitable. Power dissipated in the regulator = (V(in) - V(out)) x I = (12 - 5) x 1 = 7 W (use a heat sink).
**Worked example 5 (PIV).** Bridge rectifier with 230 V / 12 V transformer: PIV = V(m) = 16.97 V; choose diodes rated 50 V or more (1N4007 is generous).

**Common errors:** using the rms value in PIV (peak is needed); expecting full-wave ripple at 50 Hz (it is 100 Hz); installing electrolytic capacitor with wrong polarity; forgetting the heat sink on regulators; confusing bridge and centre-tapped PIV.

> **🧠 Mnemonic — Stages of a DC power supply**
> **T-R-F-R**
> T - Transformer
> R - Rectifier
> F - Filter
> R - Regulator
> *Why it sticks:* "Take Raw Flow, Refine" - AC in, steady DC out.

> **🧠 Mnemonic — Rectifier numbers**
> **Half: 1.21 and 40.6; Full: 0.48 and 81.2**
> Half-wave - ripple factor 1.21, efficiency 40.6 percent
> Full-wave - ripple factor 0.48, efficiency 81.2 percent
> *Why it sticks:* full-wave is exactly double the half-wave efficiency (40.6 x 2 = 81.2) and the ripple drops.

> **🧠 Mnemonic — Diode count**
> **1 - 2 - 4 (half, centre-tap, bridge)**
> Half-wave - 1 diode
> Centre-tap full wave - 2 diodes
> Bridge - 4 diodes
> *Why it sticks:* numbers double each time.

> **🧠 Mnemonic — 78xx / 79xx**
> **78 positive, 79 negative**
> 78 - positive regulator
> 79 - negative regulator
> *Why it sticks:* "seven-EIGHT is gr-EIGHT (positive); seven-NINE is nine-ty-negative" - 8 for positive, 9 for negative in order of use.

### 4. Amplifiers and oscillators

**Definition.** An **amplifier** increases the amplitude (voltage, current or power) of a signal without changing its shape, using energy from a DC supply. An **oscillator** produces a continuous periodic AC output without any input signal, from DC.

#### 4.1 Amplifiers

**Key facts**
1. **Gain:** voltage gain A(v) = V(out) / V(in); current gain A(i); power gain A(p) = A(v) x A(i). In decibels: gain (dB) = 20 log10 (V(out)/V(in)) for voltage, 10 log10 (P(out)/P(in)) for power. 3 dB down = 0.707 of maximum.
2. **Classification by use:** voltage amplifier, power amplifier (output stage, drives speaker), audio amplifier, RF amplifier, DC amplifier.
3. **Classification by operating point (class):** **Class A** (conducts full 360 degrees, low distortion, efficiency about 25-50 percent), **Class B** (180 degrees, push-pull, about 78.5 percent maximum), **Class AB** (between A and B; removes crossover distortion), **Class C** (less than 180 degrees; tuned RF; high efficiency).
4. **Coupling:** RC (resistance-capacitance) coupling (common, cheap, wide band), transformer coupling (impedance matching), direct coupling (DC amplifiers).
5. **Multi-stage gain** is the product of stage gains (or sum in dB).
6. **Bandwidth** = f(upper) - f(lower), between the half-power (-3 dB) points. Gain-bandwidth product is constant in an op-amp.
7. **Feedback:** negative feedback (reduces gain, stabilises, increases bandwidth, reduces distortion and noise); positive feedback (increases gain; leads to oscillation).
8. **Operational amplifier (op-amp, e.g. 741):** high-gain DC-coupled differential amplifier with inverting (-) and non-inverting (+) inputs. Ideal: infinite gain, infinite input resistance, zero output resistance. *Inverting amplifier* A = - R(f) / R(in); *non-inverting* A = 1 + R(f) / R(1); *voltage follower* A = 1. Used as comparator, summing amplifier, integrator, differentiator.

**Worked example 1 (dB).** V(in) = 10 mV, V(out) = 1 V. A(v) = 100; dB = 20 log 100 = 40 dB. Two such stages: 100 x 100 = 10 000 = 80 dB.
**Worked example 2 (power).** P(in) = 1 mW, P(out) = 100 mW: 10 log 100 = 20 dB.
**Worked example 3 (op-amp).** Inverting, R(f) = 100 kilo-ohm, R(in) = 10 kilo-ohm: A = -10. For input 0.2 V, output = -2 V. Non-inverting with the same resistors: A = 1 + 10 = 11.
**Worked example 4 (bandwidth).** Lower cut-off 20 Hz, upper 20 kHz: BW = 19 980 Hz (about 20 kHz).

#### 4.2 Oscillators

**Key facts**
1. **Barkhausen criterion:** oscillation is sustained when the loop gain |A beta| = 1 and the total phase shift around the loop is 0 or 360 degrees (positive feedback).
2. **Block:** amplifier + frequency-determining network (feedback) + DC source.
3. **Types:**
 - *RC oscillators* (low frequency, audio): **RC phase-shift** (f = 1 / (2 pi R C square root 6)); **Wien bridge** (f = 1 / (2 pi R C)).
 - *LC oscillators* (radio frequency): **Hartley** (two inductors), **Colpitts** (two capacitors), tuned collector; f = 1 / (2 pi square root (L C)).
 - *Crystal oscillator* (very stable; quartz piezoelectric; clocks, microcontrollers).
 - *Relaxation oscillators:* multivibrators (astable, monostable, bistable) and the **555 timer**.
4. **555 astable:** f = 1.44 / ((R(A) + 2 R(B)) C); duty cycle = (R(A) + R(B)) / (R(A) + 2 R(B)). Monostable pulse width t = 1.1 R C.
5. **Applications:** clocks, signal generators, radio transmitters, timers, tone generation.

**Worked example 1 (Wien bridge).** R = 10 kilo-ohm, C = 0.01 uF: f = 1 / (2 x 3.1416 x 10^4 x 10^-8) = 1 / (6.283 x 10^-4) = 1592 Hz.
**Worked example 2 (LC).** L = 1 mH, C = 100 pF: f = 1 / (2 pi square root (10^-3 x 10^-10)) = 1 / (2 pi x 3.162 x 10^-7) = 503 kHz.
**Worked example 3 (555).** R(A) = 1 kilo-ohm, R(B) = 10 kilo-ohm, C = 10 uF: f = 1.44 / ((1000 + 20 000) x 10 x 10^-6) = 1.44 / 0.21 = 6.86 Hz.
**Worked example 4 (monostable).** R = 100 kilo-ohm, C = 10 uF: t = 1.1 x 100 000 x 10 x 10^-6 = 1.1 s.

**Common errors:** confusing gain in ratio and dB (a gain of 100 is 40 dB, not 100 dB); using 10 log for voltage gain (must be 20 log); forgetting the 180 degree phase inversion of a CE stage; saying negative feedback increases gain.

> **🧠 Mnemonic — Amplifier classes**
> **A-B-AB-C (conduction angle 360, 180, 180-360, <180)**
> A - 360 degrees, best linearity
> B - 180 degrees, push-pull
> AB - between 180 and 360
> C - less than 180, RF tuned
> *Why it sticks:* "Always Better, Always Better, Cut" - A and AB are the high-quality audio classes, C chops the cycle.

> **🧠 Mnemonic — Barkhausen conditions**
> **Gain 1, Phase 0**
> G - Loop gain equals one
> P - Phase shift zero (or 360 degrees)
> *Why it sticks:* "One lap, no lag" - the signal returns with the same size and the same timing.

> **🧠 Mnemonic — Oscillator families**
> **R-C-L-X**
> R - RC oscillators (low frequency)
> C - Colpitts / LC (radio frequency)
> L - Hartley (inductive)
> X - Xtal (crystal), stability
> *Why it sticks:* "Radios Can Love Xtals".

> **🧠 Mnemonic — Op-amp gains**
> **Inverting -Rf/Rin; Non-inverting 1+Rf/R1**
> Inverting - minus sign, ratio only
> Non-inverting - "1 plus" ratio
> *Why it sticks:* "Inverting is Minus, Non-inverting is One-plus" - and a follower is 1.

### 5. Digital electronics - number systems, logic gates, combinational circuits

**Definition.** **Digital electronics** deals with circuits that operate on discrete levels: logic 1 (HIGH, about 5 V in TTL) and logic 0 (LOW, about 0 V).

#### 5.1 Number systems

**Key facts**
1. **Decimal** (base 10; digits 0-9), **binary** (base 2; 0, 1), **octal** (base 8; 0-7), **hexadecimal** (base 16; 0-9, A-F where A = 10, B = 11, C = 12, D = 13, E = 14, F = 15).
2. **Binary to decimal:** multiply each bit by its power of 2 (weights 128, 64, 32, 16, 8, 4, 2, 1 for 8 bits). **Decimal to binary:** repeated division by 2, reading remainders from bottom to top.
3. **Binary to octal:** group bits in threes from the right; **binary to hex:** group in fours.
4. **Binary addition:** 0+0 = 0; 0+1 = 1; 1+1 = 10 (sum 0 carry 1); 1+1+1 = 11.
5. **Complements:** 1's complement = invert all bits; **2's complement** = 1's complement + 1. Subtraction A - B = A + (2's complement of B), ignoring the final carry.
6. **BCD (8421)** codes each decimal digit in four bits (e.g. 47 = 0100 0111). **Gray code:** only one bit changes between consecutive values. **ASCII:** 7-bit text code (A = 65 = 1000001). **Bit** (binary digit), **nibble** (4 bits), **byte** (8 bits).

**Worked example 1.** 1101 binary = 8 + 4 + 0 + 1 = 13. 45 decimal: 45/2 = 22 r1; 22/2 = 11 r0; 11/2 = 5 r1; 5/2 = 2 r1; 2/2 = 1 r0; 1/2 = 0 r1 -> read upwards: 101101.
**Worked example 2.** Hex 2F = 2 x 16 + 15 = 47. Binary 10110110 = hex B6 (1011 = B, 0110 = 6). Octal of 101110 = 56.
**Worked example 3 (2's complement subtraction).** 5 - 3 in 4 bits: 5 = 0101; 3 = 0011; 1's complement of 3 = 1100; 2's complement = 1101. Add: 0101 + 1101 = 1 0010; discard the carry -> 0010 = 2. Correct.
**Worked example 4 (binary addition).** 1011 + 0110 = 10001 (11 + 6 = 17).

#### 5.2 Logic gates

**Key facts**
1. **Basic gates:** **AND** (output 1 only if all inputs 1; Y = A.B), **OR** (output 1 if any input 1; Y = A + B), **NOT** (inverter; Y = A').
2. **Derived gates:** **NAND** (AND then NOT; Y = (A.B)'), **NOR** (Y = (A + B)'), **XOR** (output 1 when inputs differ; Y = A xor B = A'B + AB'), **XNOR** (1 when inputs equal).
3. **Universal gates:** NAND and NOR - any logic function can be built using only one of them. NOT = NAND with inputs tied; AND = NAND followed by NOT.
4. **Truth tables (inputs A, B = 00, 01, 10, 11):** AND 0001; OR 0111; NAND 1110; NOR 1000; XOR 0110; XNOR 1001.
5. **Boolean laws:** A + 0 = A; A . 1 = A; A + 1 = 1; A . 0 = 0; A + A = A; A . A = A; A + A' = 1; A . A' = 0; double inversion A'' = A; commutative, associative, distributive; absorption A + AB = A.
6. **De Morgan's theorems:** (A + B)' = A'.B'; (A.B)' = A' + B'.
7. **Logic families:** TTL (74xx; 5 V), CMOS (4000/74HC; low power, wide voltage); logic levels.
8. **IC numbers (74 series):** 7400 quad 2-input NAND; 7402 NOR; 7404 hex inverter; 7408 AND; 7432 OR; 7486 XOR.

**Worked example 1 (simplify).** F = AB + AB' = A (B + B') = A . 1 = A.
**Worked example 2 (De Morgan).** (A + B)' with A = 1, B = 0: (1)' = 0; A'.B' = 0.1 = 0. Same.
**Worked example 3 (NAND as NOT).** Tie both inputs of a NAND: Y = (A.A)' = A'.

#### 5.3 Combinational circuits

**Definition.** A **combinational circuit** has outputs that depend only on the present inputs (no memory). (Sequential circuits - flip-flops, counters - depend on past inputs too.)

**Key facts**
1. **Design steps:** problem statement -> truth table -> Boolean expression (sum of products) -> simplify (Boolean algebra or **Karnaugh map**) -> draw logic diagram.
2. **Half adder:** adds two bits. Sum = A xor B; Carry = A.B.
3. **Full adder:** adds A, B and carry-in. Sum = A xor B xor C(in); C(out) = AB + C(in)(A xor B). Two half adders plus an OR make a full adder. A ripple-carry adder chains full adders for multi-bit addition.
4. **Half/full subtractor:** Difference = A xor B; Borrow = A'B.
5. **Multiplexer (MUX):** many inputs, one output chosen by select lines. 2^n inputs need n select lines (4:1 MUX has 2 select lines, Y = S1'S0' I0 + S1'S0 I1 + S1 S0' I2 + S1 S0 I3). **Demultiplexer:** one input to many outputs.
6. **Encoder:** 2^n inputs to n-bit code (decimal to BCD, priority encoder). **Decoder:** n-bit code to 2^n outputs (3-to-8 decoder; BCD to seven-segment decoder).
7. **Comparator:** compares two numbers (A > B, A = B, A < B).
8. **Parity generator/checker:** detects single-bit errors.
9. **K-map:** group adjacent 1s in powers of 2 (1, 2, 4, 8); each group eliminates variables that change; groups may wrap around edges.

**Worked example 1 (half adder).** A = 1, B = 1: Sum = 0, Carry = 1 (binary 10).
**Worked example 2 (full adder).** A = 1, B = 1, C(in) = 1: Sum = 1 xor 1 xor 1 = 1; C(out) = 1.1 + 1(1 xor 1) = 1 + 0 = 1 (result 11 = 3).
**Worked example 3 (K-map).** F(A,B) with minterms 1 at AB, AB' (two adjacent cells): group of two -> F = A.
**Worked example 4 (MUX).** For a 4:1 MUX with select S1 S0 = 10 the output = I2.
**Worked example 5 (decoder).** A 3-to-8 decoder with input 101 (decimal 5) activates output Y5.

**Common errors:** reading the NAND table as the AND table; forgetting to discard the last carry in 2's complement subtraction; thinking XOR means "either, including both"; mistaking combinational for sequential circuits; incorrectly grouping K-map cells (non-power-of-two groups).

> **🧠 Mnemonic — Hex digits above 9**
> **A B C D E F = 10 11 12 13 14 15**
> A - 10; B - 11; C - 12; D - 13; E - 14; F - 15
> *Why it sticks:* "All Boys Can Do Everything Fast" - the six letters in order starting from 10.

> **🧠 Mnemonic — Binary weights**
> **128 64 32 16 8 4 2 1**
> Each place value is half the one to its left
> *Why it sticks:* start with 1 and double: 1, 2, 4, 8, 16, 32, 64, 128.

> **🧠 Mnemonic — Basic and derived gates**
> **A-O-N and NAND-NOR-XOR-XNOR**
> A - AND (all)
> O - OR (any)
> N - NOT (invert)
> *Why it sticks:* "AND is ALL, OR is ANY, NOT is the OPPOSITE".

> **🧠 Mnemonic — Truth-table patterns**
> **AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110**
> AND - one 1 at the end
> OR - one 0 at the start
> NAND - one 0 at the end
> NOR - one 1 at the start
> XOR - the middle two are 1
> *Why it sticks:* NAND and NOR are the inverted strings of AND and OR.

> **🧠 Mnemonic — De Morgan's rule**
> **Break the line, change the sign**
> (A + B)' = A'.B'
> (A.B)' = A' + B'
> *Why it sticks:* "Break the bar, flip the operator" - the bar splits and AND becomes OR or vice versa.

> **🧠 Mnemonic — Universal gates**
> **NAND, NOR = Not And, Not Or**
> N - NAND builds everything
> N - NOR builds everything
> *Why it sticks:* "Any logic can be built from just these two - they are the Universal Tools".

> **🧠 Mnemonic — Adder equations**
> **Sum = XOR, Carry = AND**
> Half adder: S = A xor B; C = A.B
> *Why it sticks:* "Sum is Xclusive, Carry is Conjoined" - the two outputs of a half adder.

### 6. Soldering and PCB practice

**Definition.** **Soldering** joins metal parts using a molten filler metal (solder) with a melting point below that of the parts being joined, forming a good electrical and mechanical bond. A **printed circuit board (PCB)** is an insulating board carrying copper tracks that interconnect the components.

**Key facts**
1. **Solder:** alloy of tin and lead (60/40 tin-lead melts at about 183-190 C; 63/37 eutectic at 183 C); lead-free solder (tin-silver-copper) melts at about 217 C and is now preferred (RoHS). Solder wire has a **rosin flux core**.
2. **Flux** cleans oxides and helps solder flow: rosin (electronics), acid flux (never for electronics - corrosive).
3. **Soldering iron:** 15-25 W for general component soldering, 25-40 W for larger joints; temperature controlled station about 330-380 C. Parts: tip, element, handle, stand with sponge. Tip is tinned and wiped clean.
4. **Procedure:** clean the surfaces -> heat the pad and lead together (1-2 seconds) -> apply solder to the joint (not the iron) -> let it flow -> remove the solder, then the iron -> keep still while it cools (2-3 s). Result: a shiny, smooth, concave (volcano/cone) fillet.
5. **Defects:** *dry (cold) joint* - dull, grainy, cracked; *bridging* (solder links neighbouring pads); *too much solder* (blob); *insufficient solder*; *lifted pad* (overheating); *tombstoning* in SMD.
6. **De-soldering:** solder sucker (pump) and desoldering braid (wick); heat joint and remove the solder fully before removing the part.
7. **Component mounting order:** low-profile first - resistors, diodes, IC sockets, small capacitors, transistors, large electrolytics, connectors. Observe polarity (diodes, electrolytics, ICs: notch/dot = pin 1).
8. **PCB types:** single-sided, double-sided, multilayer, flexible; base material FR4 (glass-epoxy) or phenolic (SRBP); copper thickness about 35 micron (1 oz).
9. **PCB making (home method):** design the layout (by software or hand) -> print/transfer the pattern onto copper clad (toner transfer or photo-resist) -> etch in ferric chloride solution (removes unwanted copper) -> wash and clean -> drill holes (0.8-1 mm) -> tin the tracks -> assemble and solder -> test.
10. **Technologies:** through-hole technology (THT) and surface-mount technology (SMT; reflow soldering).
11. **ESD and safety:** wear an antistatic wrist strap when handling MOS devices; keep the iron on its stand; ventilation or fume extractor for flux smoke; wash hands after handling lead solder; never touch the tip; unplug when not in use.

**Worked example 1 (track width).** A track must carry 1 A. Using a commonly quoted rule of thumb for 35 micron copper, about 1 mm width is adequate; for 3 A use about 3 mm. Check with a standard chart.
**Worked example 2 (drill selection).** Component lead 0.6 mm: choose a drill 0.8 mm (hole slightly larger than lead for solder flow).
**Worked example 3 (heat time).** For a standard joint 2 s heating + 1 s solder; more than about 5 s risks lifting the pad or damaging the part (use a heat shunt clip for sensitive transistors).

**Common errors:** applying solder to the iron instead of the joint; moving the joint while cooling (dry joint); excessive heat; wrong polarity; leaving the iron on the bench; using acid flux; forgetting to clean the oxidised board.

> **🧠 Mnemonic — Soldering steps**
> **C-H-A-R-R-C**
> C - Clean surfaces
> H - Heat the joint
> A - Apply solder
> R - Remove the solder
> R - Remove the iron
> C - Cool without moving
> *Why it sticks:* "Clean Heat, Add, Remove, Remove, Cool" - a recipe.

> **🧠 Mnemonic — PCB making sequence**
> **D-P-E-D-T-S**
> D - Design the layout
> P - Print / transfer to copper
> E - Etch
> D - Drill
> T - Tin the tracks
> S - Solder components
> *Why it sticks:* "Do Print, Etch, Drill, Tin, Solder".

> **🧠 Mnemonic — Soldering defects**
> **D-B-E-L**
> D - Dry joint
> B - Bridge
> E - Excess solder
> L - Lifted pad
> *Why it sticks:* "Don't Bake Every Leg" - what goes wrong when you overheat or rush.

### 7. Test instruments

**Definition.** **Test instruments** are devices used to measure, generate or observe electrical signals when building, testing and repairing electronic circuits.

**Key facts**
1. **Multimeter (analog and digital DMM):** measures DC and AC voltage, DC current, resistance; also continuity (buzzer), diode test, capacitance and transistor hFE on some models. Connect the red lead to V-ohm and the black to COM. **Always** put the correct range; to read current, break the circuit and place the meter in series; for voltage place in parallel; resistance on a de-energised circuit only. Digital meters have high input impedance (typically 10 mega-ohm).
2. **Cathode ray oscilloscope (CRO) / digital storage oscilloscope (DSO):** displays voltage against time. Controls: VOLTS/DIV, TIME/DIV, trigger level, focus, intensity, position. Measures amplitude, time period, frequency, phase difference; 10x probe reduces loading.
3. **Function (signal) generator:** produces sine, square, triangle waves of adjustable frequency and amplitude. **Audio generator,** **RF generator**.
4. **Regulated DC power supply (bench supply):** adjustable voltage with current limit.
5. **Logic probe / pulser:** indicates HIGH, LOW, pulse in digital circuits. **Logic analyser** for many lines.
6. **LCR meter:** measures inductance, capacitance and resistance. **Component tester,** **frequency counter,** **spectrum analyser** (advanced), **transistor/curve tracer**.
7. **Techniques:** continuity test (low resistance, beep) for track and wire; diode test (forward reading about 0.5-0.7 V for silicon on a DMM); transistor junction test; voltage and resistance tables; signal tracing from input to output; signal injection from output to input.
8. **Safety and care:** do not exceed the rating; remove leads from current sockets after use; never measure resistance on a live circuit; discharge capacitors before measuring; put meter on OFF/high AC range after use; calibrate periodically.

**Rules / formulas**
Frequency f = 1 / T; T = (divisions for one cycle) x (TIME/DIV). V(pp) = (divisions peak to peak) x (VOLTS/DIV); V(m) = V(pp) / 2; V(rms) = V(m) / 1.414 for a sine wave.

**Worked example 1 (CRO).** One cycle spans 4 divisions horizontally with TIME/DIV set to 2 ms/div: T = 8 ms; f = 1 / 0.008 = 125 Hz. The waveform is 3 divisions peak to peak on 2 V/div: V(pp) = 6 V; V(m) = 3 V; V(rms) = 3 / 1.414 = 2.12 V.
**Worked example 2 (phase).** Two waves; the shift between zero crossings is 1 division and one full cycle is 8 divisions: phase = (1 / 8) x 360 = 45 degrees.
**Worked example 3 (multimeter).** To check a 1/4 W resistor marked 4.7 kilo-ohm +/- 5 percent: the acceptable reading range is 4.465 to 4.935 kilo-ohm. A reading of 5.1 kilo-ohm is out of tolerance.
**Worked example 4 (scaling).** Reading on a 10x probe: the scope shows 0.5 V/div x 3 div = 1.5 V; actual voltage = 1.5 x 10 = 15 V if the scope does not auto-correct.

**Common errors:** measuring current with the meter in parallel (blows fuse); forgetting the probe 10x factor; measuring resistance on a powered circuit or in-circuit with parallel paths (reading is lower than actual); wrong DC/AC selection; leaving the multimeter on current range.

> **🧠 Mnemonic — Multimeter connections**
> **Series for I, Parallel for V, Off for R**
> I - Current: in series (break the circuit)
> V - Voltage: in parallel (across)
> R - Resistance: circuit de-energised
> *Why it sticks:* "I in a Line, V in a Fork, R in the Dark (power off)".

> **🧠 Mnemonic — Oscilloscope reading**
> **T = div x time/div; f = 1/T; Vpp = div x volts/div**
> T - period from horizontal distance
> f - inverse of T
> V - amplitude from vertical distance
> *Why it sticks:* "Horizontal is Time, Vertical is Volts" - the two axes.

> **🧠 Mnemonic — Common test instruments**
> **M-C-F-P-L**
> M - Multimeter
> C - CRO
> F - Function generator
> P - Power supply
> L - Logic probe / LCR meter
> *Why it sticks:* "Many Careful Fixers Prefer Logic" - the standard bench kit.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Three passive components | R-C-L | R - Resistor (opposes current); C - Capacitor (stores charge, blocks DC); L - Inductor (stores magnetic energy, blocks AC) |
| 2 | Capacitor and inductor rules | C: blocks DC, L: passes DC | C - Capacitor blocks DC, passes AC; L - Inductor passes DC, blocks AC |
| 3 | Capacitor prefixes | p - n - u - m (pico, nano, micro, milli) | p - 10^-12; n - 10^-9; u - 10^-6; m - 10^-3 |
| 4 | Doping | Pentavalent -> n-type; Trivalent -> p-type | N - Negative carriers (electrons), 5 outer electrons; P - Positive carriers (holes), 3 outer electrons |
| 5 | Group of dopants | Pentavalent: P, As, Sb; Trivalent: B, Al, Ga, In | P - Phosphorus; As - Arsenic; Sb - Antimony (n-type); B - Boron; Al - Aluminium; Ga - Gallium; In - Indium (p-type) |
| 6 | Diode symbol and bias | Anode to Cathode: arrow shows conventional current | A - Anode (p) connects to the positive in forward bias; K - Cathode (n) is the bar |
| 7 | BJT terminals and regions | E-B-C; Cut-off, Active, Saturation | E - Emitter (emits carriers); B - Base (controls); C - Collector (collects); Cut-off - OFF; Active - amplifier; Saturation - ON |
| 8 | BJT configurations | CB, CE, CC | CB - Common base (current gain < 1); CE - Common emitter (high gain, inverts); CC - Common collector (buffer, gain 1) |
| 9 | FET terminals | G-D-S | G - Gate (controls); D - Drain (current leaves); S - Source (carriers start) |
| 10 | Stages of a DC power supply | T-R-F-R | T - Transformer; R - Rectifier; F - Filter; R - Regulator |
| 11 | Rectifier numbers | Half: 1.21 and 40.6; Full: 0.48 and 81.2 | Half-wave - ripple factor 1.21, efficiency 40.6 percent; Full-wave - ripple factor 0.48, efficiency 81.2 percent |
| 12 | Diode count | 1 - 2 - 4 (half, centre-tap, bridge) | Half-wave - 1 diode; Centre-tap full wave - 2 diodes; Bridge - 4 diodes |
| 13 | 78xx / 79xx | 78 positive, 79 negative | 78 - positive regulator; 79 - negative regulator |
| 14 | Amplifier classes | A-B-AB-C (conduction angle 360, 180, 180-360, <180) | A - 360 degrees, best linearity; B - 180 degrees, push-pull; AB - between 180 and 360; C - less than 180, RF tuned |
| 15 | Barkhausen conditions | Gain 1, Phase 0 | G - Loop gain equals one; P - Phase shift zero (or 360 degrees) |
| 16 | Oscillator families | R-C-L-X | R - RC oscillators (low frequency); C - Colpitts / LC (radio frequency); L - Hartley (inductive); X - Xtal (crystal), stability |
| 17 | Op-amp gains | Inverting -Rf/Rin; Non-inverting 1+Rf/R1 | Inverting - minus sign, ratio only; Non-inverting - "1 plus" ratio |
| 18 | Hex digits above 9 | A B C D E F = 10 11 12 13 14 15 | A - 10; B - 11; C - 12; D - 13; E - 14; F - 15 |
| 19 | Binary weights | 128 64 32 16 8 4 2 1 | Each place value is half the one to its left |
| 20 | Basic and derived gates | A-O-N and NAND-NOR-XOR-XNOR | A - AND (all); O - OR (any); N - NOT (invert) |
| 21 | Truth-table patterns | AND 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110 | AND - one 1 at the end; OR - one 0 at the start; NAND - one 0 at the end; NOR - one 1 at the start; XOR - the middle two are 1 |
| 22 | De Morgan's rule | Break the line, change the sign | (A + B)' = A'.B'; (A.B)' = A' + B' |
| 23 | Universal gates | NAND, NOR = Not And, Not Or | N - NAND builds everything; N - NOR builds everything |
| 24 | Adder equations | Sum = XOR, Carry = AND | Half adder: S = A xor B; C = A.B |
| 25 | Soldering steps | C-H-A-R-R-C | C - Clean surfaces; H - Heat the joint; A - Apply solder; R - Remove the solder; R - Remove the iron; C - Cool without moving |
| 26 | PCB making sequence | D-P-E-D-T-S | D - Design the layout; P - Print / transfer to copper; E - Etch; D - Drill; T - Tin the tracks; S - Solder components |
| 27 | Soldering defects | D-B-E-L | D - Dry joint; B - Bridge; E - Excess solder; L - Lifted pad |
| 28 | Multimeter connections | Series for I, Parallel for V, Off for R | I - Current: in series (break the circuit); V - Voltage: in parallel (across); R - Resistance: circuit de-energised |
| 29 | Oscilloscope reading | T = div x time/div; f = 1/T; Vpp = div x volts/div | T - period from horizontal distance; f - inverse of T; V - amplitude from vertical distance |
| 30 | Common test instruments | M-C-F-P-L | M - Multimeter; C - CRO; F - Function generator; P - Power supply; L - Logic probe / LCR meter |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/TN-Tamil-Nadu/TN_Class-11_Vocational.md` section 3.1 (trade name confirmed; scope list a reasoned reconstruction).
- Standard polytechnic / ITI-level texts on basic electronics, digital electronics and electronic workshop practice; Tamil Nadu Class 11 vocational textbook (contents page not retrieved).
