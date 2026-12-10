---
notes_for: school|KA|Class-11|Vocational
board: KSEAB / DPUE
level: Class 11 (Senior Secondary, Vocational)
subject: Electronics / Electronic Equipment Maintenance
textbook: KTBS/DPUE vocational Electronics (indicative); standard basic electronics texts
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-11
---

# Karnataka I PUC Class 11 — Electronics / Electronic Equipment Maintenance: Complete Study Notes
*Based on `../KA_Class-11_Vocational.md` §3.1 · Textbook: KTBS/DPUE vocational Electronics (indicative); standard basic electronics texts*

## How to use these notes
Ten topics from passive components to fault diagnosis. Colour code, rectifiers and logic gates are the most examined. Each topic follows Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. All mnemonics are decoded and collected at the end.

> ⚠️ Unverified — Karnataka's PU vocational syllabus is not publicly retrievable; the topic list follows the parent syllabus file's indicative 'typical I PUC coverage' and the notes teach standard textbook content for each topic. Verify against the current DPUE circular.

---

## Unit 1 — Typical I PUC coverage — Electronics / Electronic Equipment Maintenance

### 1.1 Passive components — resistors, capacitors, inductors
**Definition.** **Passive components** do not amplify or generate power; they only resist, store or oppose changes in current or voltage.
**Key facts**
1. Resistor: opposes current, unit ohm; fixed, variable (potentiometer), LDR, thermistor
2. Capacitor: stores charge, unit farad; types: ceramic, electrolytic (polarised), paper
3. Inductor: stores energy in magnetic field, unit henry; coil/choke
4. Resistor colour code: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9
**Rules**
- Ohm's law: V = I x R
- Series: R = R1 + R2; parallel: 1/R = 1/R1 + 1/R2
- Capacitor: C = Q / V
- Tolerance bands: gold 5%, silver 10%
**Worked example**
Bands Red-Violet-Orange-Gold: 27 x 10^3 = 27 kilo-ohm, tolerance 5%.
**Common errors**
Reading the colour code from the tolerance end; connecting electrolytic capacitors in reverse polarity.
> **🧠 Mnemonic — Resistor colour code**
> **BBROYGBVGW**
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
> *Why it sticks:* Each letter stands for a colour in order, in the sentence 'Big Brown Rabbits Often Yield Great Big Vocal Gains Wildly' (the traditional rhyme is avoided as it is offensive).

### 1.2 Semiconductor physics
**Definition.** A **semiconductor** has conductivity between a conductor and an insulator; silicon and germanium are the common ones.
**Key facts**
1. Intrinsic: pure; extrinsic: doped
2. N-type: pentavalent dopant (P, As, Sb), electrons majority
3. P-type: trivalent dopant (B, Al, Ga), holes majority
4. Energy gap: Si about 1.1 eV, Ge about 0.7 eV
5. Resistance falls as temperature rises (negative temperature coefficient)
**Rules**
- In a pure semiconductor n = p (electron count equals hole count)
- Doping increases conductivity enormously
**Worked example**
Adding phosphorus (5 valence electrons) to silicon gives one free electron per atom: N-type.
**Common errors**
Calling N-type material negatively charged (it is electrically neutral).
> **🧠 Mnemonic — Dopants**
> **PN = 5 and 3**
> N-type uses 5 (pentavalent)
> P-type uses 3 (trivalent)
> *Why it sticks:* N — Negative carriers from group 5; P — Positive holes from group 3 | 'N is for Negative, 5 is Alive; P is Positive, 3 survive'.

### 1.3 The PN junction diode, rectifiers and filters
**Definition.** A **PN junction diode** conducts current in one direction only; a **rectifier** converts AC to pulsating DC, and a **filter** smooths it.
**Key facts**
1. Forward bias: P to positive, conducts after knee voltage (Si 0.7 V, Ge 0.3 V)
2. Reverse bias: tiny leakage current
3. Half-wave: 1 diode; full-wave centre-tap: 2 diodes; bridge: 4 diodes
4. Filters: capacitor, inductor, LC, pi (CLC)
**Rules**
- Half-wave: Vdc = Vm / pi, ripple frequency = input frequency
- Full-wave: Vdc = 2Vm / pi, ripple frequency = 2 x input
- Efficiency: half-wave 40.6%, full-wave 81.2%
**Worked example**
Full-wave rectifier with Vm = 10 V: Vdc = 2 x 10 / 3.14 = 6.37 V; for 50 Hz mains the output ripple is 100 Hz.
**Common errors**
Forgetting that a bridge rectifier loses about 1.4 V (two diodes conduct at a time); wrong bias direction.
> **🧠 Mnemonic — Rectifier diode count**
> **1-2-4**
> 1 — Half-wave
> 2 — Centre-tap full-wave
> 4 — Bridge
> *Why it sticks:* 'One, Two, Four: Half, Centre, Bridge'.

### 1.4 Bipolar junction transistor — configurations, biasing, amplification
**Definition.** A **bipolar junction transistor (BJT)** is a three-terminal, current-controlled device (emitter, base, collector) used to amplify or switch.
**Key facts**
1. Types: NPN and PNP
2. Configurations: common base (CB), common emitter (CE), common collector (CC)
3. CE gives highest power gain and 180 degree phase shift; CC (emitter follower) has high input impedance
4. Regions: cut-off, active, saturation
5. Biasing: fixed, collector-to-base, voltage divider (best stability)
**Rules**
- IE = IB + IC
- Current gain beta = IC / IB; alpha = IC / IE; beta = alpha / (1 - alpha)
- Active: emitter-base forward, collector-base reverse bias
**Worked example**
IB = 20 microamp, beta = 100: IC = 100 x 20 = 2000 microamp = 2 mA.
**Common errors**
Mixing up arrow direction (NPN arrow points out of emitter); biasing both junctions forward in the amplifier.
> **🧠 Mnemonic — Transistor terminals**
> **ECB**
> E — Emitter
> C — Collector
> B — Base
> *Why it sticks:* 'Every Car Brakes' (heavy doping: Emitter most, Base thin, Collector wide).

### 1.5 FETs
**Definition.** A **field-effect transistor (FET)** is a voltage-controlled unipolar device where gate voltage controls current from source to drain.
**Key facts**
1. Terminals: gate, source, drain
2. Types: JFET (n-channel, p-channel) and MOSFET (enhancement, depletion)
3. Very high input impedance
4. Less noise, smaller, but gain-bandwidth lower than BJT
5. MOSFETs are used in ICs and switching
**Rules**
- Transconductance gm = change in ID / change in VGS
- JFET gate junction is reverse biased
**Worked example**
ID changes 2 mA when VGS changes 1 V: gm = 2 mA/V.
**Common errors**
Calling a FET current-controlled; handling MOSFETs without anti-static care (gate oxide damages).
> **🧠 Mnemonic — FET terminals**
> **GSD**
> G — Gate
> S — Source
> D — Drain
> *Why it sticks:* 'Gate Starts the Drain'.

### 1.6 Power supplies and regulation
**Definition.** A **power supply** converts mains AC to a stable DC; **regulation** keeps the output steady despite load or input changes.
**Key facts**
1. Blocks: transformer, rectifier, filter, regulator
2. Zener diode regulator works in reverse breakdown
3. IC regulators: 78xx (positive fixed), 79xx (negative), LM317 (adjustable)
4. SMPS is lighter and more efficient than linear supply
**Rules**
- Voltage regulation % = (VNL - VFL) / VFL x 100
- 7805 gives +5 V
**Worked example**
No-load 12.6 V, full-load 12.0 V: regulation = 0.6 / 12 x 100 = 5%.
**Common errors**
Using a 7805 without input higher than about 7 V (dropout); omitting heat sink.
> **🧠 Mnemonic — Power supply blocks**
> **TRFR**
> T — Transformer
> R — Rectifier
> F — Filter
> R — Regulator
> *Why it sticks:* 'Tom Runs Fast, Really'.

### 1.7 Digital electronics — number systems, logic gates, Boolean algebra, combinational circuits
**Definition.** **Digital electronics** processes signals having two levels, 0 and 1, using logic gates.
**Key facts**
1. Number systems: binary (base 2), octal (8), decimal (10), hexadecimal (16)
2. Gates: AND, OR, NOT, NAND, NOR, XOR, XNOR; NAND and NOR are universal
3. Boolean laws: A + 0 = A, A . 1 = A, A + A' = 1, A . A' = 0, De Morgan: (A.B)' = A' + B'
4. Combinational: half adder, full adder, multiplexer, decoder, encoder
**Rules**
- Half adder: Sum = A XOR B; Carry = A AND B
- De Morgan: (A + B)' = A' . B'
**Worked example**
Convert 1011 (binary) to decimal: 8 + 0 + 2 + 1 = 11. Add 1 + 1 in a half adder: Sum 0, Carry 1.
**Common errors**
Treating XOR as OR (XOR is 0 when both inputs are 1); forgetting NAND output is inverted AND.
> **🧠 Mnemonic — Universal gates**
> **NN**
> N — NAND
> N — NOR
> *Why it sticks:* 'Nand and Nor are the universal pair; they build all others'.

### 1.8 Measuring instruments — multimeter, CRO
**Definition.** A **multimeter** measures voltage, current and resistance; a **CRO (cathode ray oscilloscope)** displays a voltage waveform against time.
**Key facts**
1. Multimeter: analog (moving coil) and digital (DMM); modes V, A, ohm, continuity, diode test
2. CRO controls: time/div, volts/div, trigger, focus, intensity
3. CRO measures amplitude, time period, frequency, phase
4. Ammeter in series, voltmeter in parallel
**Rules**
- Frequency f = 1 / T
- Vpp = 2 x Vpeak
**Worked example**
CRO shows 4 divisions per cycle at 2 ms/div: T = 8 ms, f = 1 / 0.008 = 125 Hz.
**Common errors**
Measuring resistance in a live circuit; connecting an ammeter in parallel (short circuit).
> **🧠 Mnemonic — Instrument connections**
> **A-S V-P**
> A — Ammeter
> S — Series
> V — Voltmeter
> P — Parallel
> *Why it sticks:* 'Ammeter in Series, Voltmeter in Parallel'.

### 1.9 Soldering, PCB work and fault diagnosis
**Definition.** **Soldering** joins components using a molten tin-lead or lead-free alloy; a **PCB** (printed circuit board) holds and connects components; **fault diagnosis** is a systematic search for the failed part.
**Key facts**
1. Tools: soldering iron (25-40 W), solder wire with flux, de-soldering pump, wick
2. Good joint is shiny and conical; dry joint is dull and cracked
3. PCB: single-sided, double-sided, multilayer
4. Fault finding: visual inspection, power check, signal tracing, component testing, replacement
5. Safety: ventilation, iron stand
**Rules**
- Heat the pad and lead together, then apply solder
- Power off and discharge capacitors before probing
**Worked example**
Radio dead: check supply voltage, then trace signal stage by stage; a dry joint at the speaker lead is re-soldered.
**Common errors**
Overheating the pad (lifts the track); applying solder to the iron instead of the joint.
> **🧠 Mnemonic — Fault-finding steps**
> **LPST**
> L — Look (visual)
> P — Power check
> S — Signal trace
> T — Test and replace
> *Why it sticks:* 'Look, Power, Signal, Test'.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Resistor colour code | BBROYGBVGW | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 2 | Dopants | PN = 5 and 3 | N-type uses 5 (pentavalent); P-type uses 3 (trivalent) |
| 3 | Rectifier diode count | 1-2-4 | 1 — Half-wave; 2 — Centre-tap full-wave; 4 — Bridge |
| 4 | Transistor terminals | ECB | E — Emitter; C — Collector; B — Base |
| 5 | FET terminals | GSD | G — Gate; S — Source; D — Drain |
| 6 | Power supply blocks | TRFR | T — Transformer; R — Rectifier; F — Filter; R — Regulator |
| 7 | Universal gates | NN | N — NAND; N — NOR |
| 8 | Instrument connections | A-S V-P | A — Ammeter; S — Series; V — Voltmeter; P — Parallel |
| 9 | Fault-finding steps | LPST | L — Look (visual); P — Power check; S — Signal trace; T — Test and replace |

---

## Sources
- Parent syllabus: `../KA_Class-11_Vocational.md` (§3.1).
- Standard basic electronics references (B.L. Theraja, Basic Electronics; Malvino, Electronic Principles).
- DPUE Karnataka (pue.karnataka.gov.in); KTBS vocational/NSQF titles; PSSCIVE/NCERT vocational curricula.
