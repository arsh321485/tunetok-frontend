---
notes_for: school|RJ|Class-11|Vocational
board: RBSE / BSER (Board of Secondary Education Rajasthan, Ajmer)
level: Class 11 (Senior Secondary, Vocational, NSQF Level 3)
subject: Electronics & Hardware (Vocational trade)
textbook: PSSCIVE / Electronics Sector Skills Council of India (ESSCI) Class 11 vocational material
session: 2026-27
units_covered: 7
mnemonic_count: 9
last_written: 2026-10-14
---

# Rajasthan (RBSE) Class 11 Vocational — Electronics & Hardware: Complete Study Notes
*Based on the syllabus in `../RJ_Class-11_Vocational.md` §3.1-§3.2 · Sector Skill Council: Electronics Sector Skills Council of India*

> ⚠️ Unverified — Part B unit list is the standard PSSCIVE/SSC reconstruction, not a confirmed RBSE transcription.

## How to use these notes
Seven Part B units, each a `##` section split into `###` sub-topics. Every sub-topic has a definition, key facts, rules or formulas, a worked example, common errors and, where there is a list or sequence, a brain-icon mnemonic. All mnemonics are collected in the Master List at the end. Units: V volt, A ampere, ohm for resistance (written ohm here), F farad, H henry, Hz hertz. The syllabus ties this trade to the Neemrana-Bhiwadi-Alwar electronics and industrial belt.

---

## Unit 1 — Electronic components and their identification

### 1.1 Basic electrical quantities and Ohm's law

**Definition.** **Voltage (V)** is the electrical pressure (potential difference) that pushes charge; **current (I)** is the rate of flow of charge, measured in amperes; **resistance (R)** is opposition to current, measured in ohms; **power (P)** is the rate of energy use, in watts.

**Rules / formulas**
- **Ohm's law**: V = I x R (valid for ohmic conductors at constant temperature).
- Power: P = V x I = I squared x R = V squared / R.
- Series resistors: R_total = R1 + R2 + R3. Parallel resistors: 1/R_total = 1/R1 + 1/R2 + ...; for two, R = (R1 x R2)/(R1 + R2).
- DC flows in one direction (batteries); AC reverses periodically (mains in India: 230 V, 50 Hz).

**Worked example.** A 12 V supply drives a 240 ohm resistor. I = 12/240 = 0.05 A = 50 mA. P = 12 x 0.05 = 0.6 W, so choose a resistor rated at least 1 W for safety margin (a 0.25 W resistor would overheat).

**Common errors**
- Mixing mA and A; writing R = V x I; adding parallel resistors directly.

> **🧠 Mnemonic — Ohm's law triangle**
> **V over I-R**
> V — on top of the triangle
> I — bottom left
> R — bottom right
> Cover the quantity you want; what remains gives the formula.
> *Why it sticks:* the triangle is a picture; cover V and you see I x R side by side.

### 1.2 Resistors

**Definition.** A **resistor** is a passive component that limits current or divides voltage.

**Key facts**
1. Types: *fixed* (carbon film, metal film, wire-wound), *variable* (potentiometer, preset/trimpot, rheostat), *special* (LDR, thermistor NTC/PTC, VDR).
2. Power ratings: 1/8, 1/4, 1/2, 1, 2 W and higher.
3. **Colour code** (4-band): band 1 = first digit, band 2 = second digit, band 3 = multiplier, band 4 = tolerance (gold = 5%, silver = 10%, none = 20%).

| Colour | Digit | Colour | Digit |
|---|---|---|---|
| Black | 0 | Green | 5 |
| Brown | 1 | Blue | 6 |
| Red | 2 | Violet | 7 |
| Orange | 3 | Grey | 8 |
| Yellow | 4 | White | 9 |

**Worked example.** Bands: Yellow, Violet, Red, Gold = 4, 7, x100, 5% = 4,700 ohm = 4.7 kilo-ohm +/- 5%.

**Common errors**
- Reading from the wrong end: the tolerance band (gold/silver) is on the right; start from the opposite end.
- Forgetting that the third band is a power of ten, not a digit.

> **🧠 Mnemonic — Resistor colour code**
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
> *Why it sticks:* a standard classroom sentence; the first letters give colours in order.

### 1.3 Capacitors and inductors

**Definition.** A **capacitor** stores energy in an electric field between two plates; its capacity is **capacitance (C)** in farads (F). An **inductor (coil)** stores energy in a magnetic field; its inductance (L) is in henry (H).

**Key facts**
1. Capacitor types: *ceramic* (small values, non-polar), *polyester/mylar*, *electrolytic* (large values, **polarised** - has + and - leads; reverse connection can make it burst), *tantalum* (polarised), *variable*.
2. Units: 1 uF = 10^-6 F; 1 nF = 10^-9 F; 1 pF = 10^-12 F.
3. Capacitors block DC and pass AC. They are used for filtering, coupling, timing and tuning.
4. Series: 1/C = 1/C1 + 1/C2; parallel: C = C1 + C2 (the opposite of resistors).
5. Electrolytic markings: capacitance, working voltage (choose rating at least 1.5 to 2 times the circuit voltage), and a stripe marking the negative lead; a longer lead is positive on a new component.
6. **Time constant** of an RC circuit: tau = R x C (seconds, with R in ohms and C in farads).
7. Inductors: used in filters, chokes, transformers, relays and tuning circuits. A **transformer** has two coils on a core and changes AC voltage in proportion to turns: Vs/Vp = Ns/Np.

**Worked example.** R = 10 kilo-ohm, C = 100 uF. tau = 10,000 x 100 x 10^-6 = 1 second. The capacitor reaches about 63% of supply voltage in 1 s.

**Common errors**
- Installing an electrolytic capacitor backwards; using a lower voltage rating.

### 1.4 Semiconductor devices: diode, LED, transistor, IC

**Definition.** A **semiconductor** (silicon, germanium) has conductivity between a conductor and an insulator. A **diode** is a two-terminal device that conducts current mainly in one direction.

**Key facts**
1. **PN junction diode**: forward conducting at about 0.7 V (silicon), blocks in reverse. Terminals: **anode (+)** and **cathode (-)**, the cathode marked by a band.
2. **Zener diode**: used in reverse breakdown as a voltage regulator. **LED**: emits light when forward-biased; needs a series resistor: R = (Vs - V_LED)/I. **Photodiode** detects light.
3. **Transistor**: three terminals - base, collector, emitter. Types **NPN** and **PNP**. Used as an amplifier (small base current controls large collector current) or as a switch. Current gain beta = Ic/Ib.
4. **Integrated Circuit (IC)**: many components on a chip; analogue ICs (op-amp 741, timer 555), digital ICs (7400 series gates), microcontrollers. Pin 1 is marked by a notch or dot; pins are counted anticlockwise from the top.
5. Other devices: **thyristor/SCR**, **triac**, **MOSFET**, **relay**, **switches**, **fuse**, **buzzer**, **speaker**, **microphone**, **transformer**, **crystal oscillator**.

**Worked example.** An LED (2 V, 20 mA) is run from 5 V. R = (5 - 2)/0.02 = 150 ohm. Use the nearest standard value, 150 ohm or 180 ohm.

**Common errors**
- Connecting an LED without a resistor; reversing the diode.

> **🧠 Mnemonic — Transistor terminals**
> **"BCE"** (Base, Collector, Emitter)
> B — Base (control)
> C — Collector (output side)
> E — Emitter (arrow shows current direction in an NPN: out)
> *Why it sticks:* it is also the order A-B-C of the alphabet's start: B, C, E. For an NPN, the "arrow Not Pointing iN".

### 1.5 Identification, symbols and component testing

**Key facts**
1. Know the schematic **symbols** for each component and the footprint on a PCB (through-hole vs SMD).
2. **SMD** (surface-mount device) codes: resistors use numeric codes like 103 = 10 x 10^3 = 10 kilo-ohm.
3. **Capacitor numeric code**: 104 = 10 x 10^4 pF = 100 nF = 0.1 uF.
4. **Testing with a multimeter**: resistor - ohm range; diode - diode-test range (reads about 0.5-0.7 V forward, "OL" reverse); capacitor - capacitance or check charging; transistor - treat as two diodes; continuity - buzzer.
5. Datasheets give pinout, ratings and absolute maxima.

**Common errors**
- Testing a resistor in-circuit (parallel paths give wrong readings).

---

## Unit 2 — Soldering and de-soldering practice

### 2.1 Soldering tools and materials

**Definition.** **Soldering** joins two metals using a filler metal (solder) that melts below the melting point of the parts. It makes electrical and mechanical joints without melting the base metals.

**Key facts**
1. **Solder**: traditionally 60/40 tin-lead alloy, melting around 183-190 degrees C; **lead-free solder** (tin-silver-copper) melts higher (about 217-220 degrees C) and is the RoHS-compliant norm in industry. ⚠️ Unverified — exact melting temperatures vary slightly by alloy.
2. **Flux** (usually rosin core) cleans oxides and helps solder flow; do not use acid flux for electronics.
3. Tools: soldering iron (15-30 W for PCB work, 25-40 W for heavier joints), temperature-controlled soldering station, stand, tip cleaner (wet sponge or brass wool), desoldering pump, desoldering braid (wick), tweezers, side cutters, helping hands.
4. Soldering tip temperature: about 300-350 degrees C for leaded solder. ⚠️ Unverified — follow station manual.
5. PCB types: single-sided, double-sided, multilayer; stripboard (Veroboard) and breadboard (no soldering).

### 2.2 Procedure for a good solder joint

**Steps**
1. Clean the component leads and PCB pads.
2. Insert the component and bend its leads slightly to hold.
3. Tin the iron tip lightly.
4. Heat both the pad and the lead together for 1-2 seconds.
5. Touch solder to the joint (not to the iron tip); it flows around.
6. Remove solder, then remove the iron; wait without moving the joint to cool.
7. Trim the lead; inspect: a good joint is shiny, smooth, and shaped like a small cone (volcano) with a concave fillet.
8. Wipe tip and keep the iron in its stand.

**Joint defects**

| Defect | Look | Cause |
|---|---|---|
| Dry/cold joint | Dull, grainy, cracked | Joint moved while cooling or too little heat |
| Excess solder / bridge | Blob, short between pads | Too much solder |
| Insufficient solder | Thin, incomplete fillet | Too little solder or heat |
| Overheated joint | Burnt flux, lifted pad | Iron too long on the pad |

**Order of soldering a PCB:** low-profile parts first (resistors, diodes), then ICs/IC bases, then capacitors, transistors and finally large parts.

> **🧠 Mnemonic — Order of populating a PCB**
> **"Really Dangerous Ideas Come Through Large"** (Resistors, Diodes, IC sockets, Capacitors, Transistors, Large parts)
> R — Resistors
> D — Diodes
> I — IC sockets
> C — Capacitors
> T — Transistors
> L — Large parts (connectors, transformers)
> *Why it sticks:* ascending height of components, so the board lies flat while you work.

### 2.3 De-soldering and rework

**Key facts**
1. **Desoldering pump**: heat the joint, press the plunger release to suck the molten solder.
2. **Wick/braid**: place on the joint, heat on top; braid draws the solder.
3. Remove ICs by desoldering all pins, or by cutting pins for scrap and desoldering each; SMD requires hot-air rework station.
4. Avoid overheating: limit to a few seconds per attempt; PCB pads lift from excess heat.
5. Always re-clean pads before refitting.

**Safety**
- Hot tip: about 350 degrees C, can burn; use a stand.
- Fumes: work in a ventilated area, with a fume extractor; wash hands after handling leaded solder.
- Keep flammable items away; unplug when not in use; wear safety glasses against solder splash.

**Worked example.** Replacing a faulty 1N4007 diode: note orientation (cathode band), desolder both leads with a pump, clean the holes, insert the new diode with the band on the same side, solder, trim, and test.

**Common errors**
- Applying solder to the iron instead of the joint; moving the joint while it cools.

---

## Unit 3 — Measuring instruments

### 3.1 Multimeter

**Definition.** A **multimeter** (analogue or digital) is a single instrument measuring voltage, current and resistance (and often continuity, diodes, capacitance and frequency).

**Key facts**
1. Selector positions: DC volts (V with a straight line), AC volts (V~), DC current (A), resistance (ohm), continuity/diode, hFE (transistor).
2. Connections: black lead to COM, red lead to the VOmegaA socket; for current, red to the A/mA socket.
3. **Voltage** is measured in **parallel** with the component; **current** in **series** (break the circuit); **resistance** with the circuit **powered off** and the component isolated.
4. Start with the highest range, then reduce, unless it's auto-ranging.
5. Digital multimeter has high input impedance (about 10 megaohm), so loads the circuit less than analogue types.
6. Never measure resistance on a live circuit; never put the meter across mains in current mode (it will blow the fuse or explode).

**Worked example.** To check a 9 V battery: set to DC V, 20 V range; black on negative, red on positive; reading 8.7 V means the battery is slightly weak. To check a resistor of 220 ohm: set 2 kilo-ohm range; the reading should be near 220 ohm +/- 5%, between 209 and 231 ohm.

**Common errors**
- Measuring current in parallel (short-circuits the supply).
- Leaving the meter on the current or ohm range and then measuring voltage.

> **🧠 Mnemonic — Meter connection rule**
> **"Volts Parallel, Amps Series"**
> V — Voltmeter is connected in parallel
> A — Ammeter is connected in series
> R — Ohms only when power is off
> *Why it sticks:* "VP, AS" - Volt-Pair, Amp-Strand.

### 3.2 Oscilloscope and function generator

**Definition.** An **oscilloscope (CRO / DSO)** displays a voltage waveform against time. A **function generator** produces test signals (sine, square, triangle) of chosen frequency and amplitude.

**Key facts**
1. Controls: **Volts/div** (vertical scale), **Time/div** (horizontal scale), **trigger** (stabilises the display), **position**, **AC/DC/GND coupling**, **probe** (x1 / x10).
2. Measurements: peak-to-peak voltage Vpp = divisions x volts/div; period T = divisions x time/div; frequency f = 1/T.
3. Peak value Vp = Vpp/2; for a sine wave, RMS = Vp/1.414 (Vp x 0.707).
4. Always connect the probe ground clip to circuit ground.

**Worked example.** A sine wave spans 4 divisions peak-to-peak at 2 V/div and one cycle covers 5 divisions at 1 ms/div. Vpp = 8 V, Vp = 4 V, RMS = 2.83 V; T = 5 ms; f = 1/0.005 = 200 Hz.

**Common errors**
- Using the wrong probe attenuation (x10 vs x1); forgetting to multiply the reading by 10.

### 3.3 Other instruments

**Key facts**
1. **Clamp meter** measures AC/DC current without breaking the circuit (clamps around one conductor).
2. **LCR meter** measures inductance, capacitance and resistance.
3. **Insulation tester (megger)** checks insulation resistance.
4. **Logic probe** shows high/low logic; **continuity tester**; **power supply (bench)** with adjustable voltage and current limit; **frequency counter**.
5. **Earth tester** and **phase tester (neon screwdriver)**: the latter indicates a live wire; not a precision tool.
6. Accuracy, resolution and range: choose the instrument with the right range; calibrate periodically.

**Common errors**
- Trusting an uncalibrated or low-battery meter.

---
## Unit 4 — Basic analogue and digital circuits

### 4.1 Analogue circuits: rectifier, amplifier, oscillator, timer

**Definition.** An **analogue circuit** processes continuously varying signals. A **digital circuit** processes signals with two levels (HIGH/LOW, 1/0).

**Key facts**
1. **Rectifier**: converts AC to pulsating DC using diodes (see Unit 5).
2. **Transistor amplifier**: common-emitter is the usual configuration; gain = output/input; uses biasing resistors (voltage-divider bias).
3. **Transistor as a switch**: in cutoff the transistor is OFF; in saturation ON; a base resistor limits base current. Used to drive relays (with a freewheel diode across the relay coil) and LEDs.
4. **Op-amp** (e.g. 741): very high gain differential amplifier. Inverting gain = -Rf/Rin; non-inverting gain = 1 + Rf/Rin.
5. **555 timer**: astable (free-running oscillator) and monostable (one-shot). For astable mode f = 1.44/((R1 + 2 R2) C). For monostable, pulse width T = 1.1 x R x C. These formulas are standard for the 555.
6. **LDR light switch** and **temperature sensor** circuits use a voltage divider with a sensor.

**Worked example.** Op-amp inverting amplifier: Rin = 10 kilo-ohm, Rf = 100 kilo-ohm; gain = -100/10 = -10; an input of 0.2 V gives -2 V output.
555 monostable with R = 100 kilo-ohm, C = 10 uF: T = 1.1 x 100,000 x 10 x 10^-6 = 1.1 s.

**Common errors**
- Missing the relay protection diode; wrong pin numbering of the 555.

### 4.2 Number systems and logic gates

**Definition.** A **logic gate** is a digital circuit with one or more inputs and one output, implementing a Boolean function.

**Key facts**
1. Number systems: decimal (base 10), binary (base 2), octal (base 8), hexadecimal (base 16). Conversion: binary 1011 = 8 + 0 + 2 + 1 = 11 decimal. Hexadecimal digit A = 10 ... F = 15.
2. Gates and rules:

| Gate | Output is 1 when | Expression |
|---|---|---|
| AND | all inputs 1 | Y = A.B |
| OR | any input 1 | Y = A + B |
| NOT | input is 0 (inverts) | Y = A' |
| NAND | not all inputs 1 | Y = (A.B)' |
| NOR | no input is 1 | Y = (A + B)' |
| XOR | inputs differ | Y = A xor B |
| XNOR | inputs same | Y = (A xor B)' |

3. **NAND and NOR are universal gates** - any other gate can be built from them.
4. **Boolean laws**: A + 0 = A; A.1 = A; A + A' = 1; A.A' = 0; De Morgan: (A + B)' = A'.B' and (A.B)' = A' + B'.
5. Logic families: TTL (74xx, 5 V supply) and CMOS (4000 series, wider voltage, low power).
6. **Combinational circuits**: half adder (sum = A xor B, carry = A.B), full adder, multiplexer, decoder. **Sequential**: flip-flop (SR, D, JK), counter, shift register.

**Worked example.** Binary addition 0110 + 0011 = 1001 (6 + 3 = 9). Half adder with A = 1, B = 1 gives Sum 0, Carry 1.

**Common errors**
- Confusing XOR (differ) with OR (at least one).
- Floating CMOS inputs (unused inputs must be tied high or low).

> **🧠 Mnemonic — Gate truth in one line**
> **"AND = All, OR = Any; N = Not (flip), X = Exactly one / different"**
> AND — output 1 only if ALL inputs 1
> OR — output 1 if ANY input 1
> NAND/NOR — AND/OR followed by NOT
> XOR — output 1 if inputs are different
> *Why it sticks:* A for AND and All, A for OR... "Any" starts with A too, so remember "AND = All, OR = One-or-more".

### 4.3 Sensors, relays and simple application circuits

**Key facts**
1. **Sensors**: LDR (light), thermistor (temperature), IR pair (obstacle/remote), PIR (motion), ultrasonic (distance), gas sensor, touch sensor.
2. **Relay**: electromagnetic switch; a small coil current switches a larger load; contacts NO (normally open), NC, COM.
3. **Voltage divider**: Vout = Vin x R2/(R1 + R2).
4. **Applications**: automatic night lamp (LDR + transistor + relay), burglar alarm, water-level indicator, emergency light, touch switch, simple flasher using a 555.
5. **Microcontroller** boards (Arduino-type) read sensors and drive outputs via programmed code. ⚠️ Unverified — the trade's course may include only introductory mention.
6. **Breadboarding** before soldering: build, test, then solder.

**Worked example.** Voltage divider with Vin = 9 V, R1 = 10 kilo-ohm and R2 = 20 kilo-ohm: Vout = 9 x 20/30 = 6 V.

---

## Unit 5 — Power supply circuits

### 5.1 Block diagram of a DC power supply

**Definition.** A **power supply** converts mains AC into a steady DC voltage for electronic circuits.

**Key facts**
1. Block diagram: **Transformer** (step-down, isolates) -> **Rectifier** (AC to pulsating DC) -> **Filter** (smooths ripple) -> **Regulator** (keeps output steady) -> **Load**.
2. India's mains: 230 V AC, 50 Hz.
3. A **step-down transformer**: turns ratio decides the secondary voltage, e.g. 230 V to 12 V.

> **🧠 Mnemonic — Order of blocks in a power supply**
> **"The Rich Fox Ran"** (Transformer, Rectifier, Filter, Regulator)
> T — Transformer
> R — Rectifier
> F — Filter
> R — Regulator
> *Why it sticks:* a fox running through the stages from mains to load.

### 5.2 Rectifier circuits

**Key facts**
1. **Half-wave rectifier**: one diode; conducts in one half-cycle; output frequency 50 Hz; Vdc = Vm/pi (about 0.318 Vm); low efficiency (about 40.6%).
2. **Full-wave centre-tap**: two diodes with a centre-tapped transformer; output ripple frequency 100 Hz; Vdc = 2Vm/pi (about 0.636 Vm); efficiency about 81.2%.
3. **Bridge rectifier**: four diodes, no centre tap needed; ripple frequency 100 Hz; Vdc = 2Vm/pi; each pair conducts on alternate half-cycles; two diode drops (about 1.4 V for silicon).
4. **PIV (peak inverse voltage)**: half-wave and bridge: Vm; centre-tap: 2Vm. Choose diodes with a rating above PIV.
5. Vm = Vrms x 1.414.

**Worked example.** A transformer gives 12 V RMS. Vm = 12 x 1.414 = 16.97 V. Bridge output peak = 16.97 - 1.4 = about 15.6 V before filtering. Average (unfiltered) Vdc is about 0.636 x 16.97 = 10.8 V (ideal). With a filter capacitor, the DC level approaches the peak, about 15 V.

**Common errors**
- Counting ripple frequency as 50 Hz for full-wave (it is 100 Hz).
- Forgetting the diode voltage drops in a bridge.

### 5.3 Filters and regulators

**Key facts**
1. **Capacitor filter**: a large electrolytic capacitor across the output charges at peaks and discharges slowly; larger C -> less ripple. Typical 1000 uF or more for low-current supplies.
2. **Ripple factor** = (RMS value of AC component)/(DC value); lower is better.
3. **Zener regulator**: simple shunt regulator with a series resistor.
4. **IC regulators**: **7805** (+5 V), **7809** (+9 V), **7812** (+12 V), **7905** (-5 V). Three pins: input, ground, output. The 78xx series needs an input at least about 2 V above the output. Add 0.33 uF at input and 0.1 uF at output to keep stable. Add a heat sink at higher currents. ⚠️ Unverified — capacitor values are typical, check the datasheet.
5. **LM317** is an adjustable regulator.
6. **SMPS** (switched-mode power supply): high-frequency switching converts mains to DC with high efficiency and small size; used in chargers, TVs and computers. Linear supplies are simple but heavy and less efficient.
7. **Regulation**: ability to keep output steady when load or input changes.
8. **Battery**: primary (non-rechargeable) and secondary (rechargeable: lead-acid, Ni-MH, Li-ion). Never short a lithium cell.

**Worked example.** A 7805 regulator fed with 12 V supplying 500 mA drops 7 V across itself. Power lost = 7 x 0.5 = 3.5 W, which needs a heat sink.

**Common errors**
- Connecting regulator pins incorrectly; omitting the heat sink; connecting a filter capacitor with reverse polarity.

---

## Unit 6 — Consumer-electronics assembly and fault finding

### 6.1 Common consumer electronic products and their parts

**Definition.** **Consumer electronics** are electronic products for everyday use: TVs, radios, mobile chargers, LED lamps, fans' regulators, set-top boxes, audio amplifiers, inverters, UPS, remote controls.

**Key facts**
1. Typical blocks: power section (SMPS), control (microcontroller), display/output, input sensors or remote receiver.
2. **LED bulb driver**: AC to DC driver converts mains to constant current.
3. **Mobile charger**: small SMPS with an opto-isolator, 5 V output, USB connector.
4. **Hardware** includes the mechanical parts: cabinet, connectors, cables, switches, heat sinks, screws, fuses, PCBs.
5. **Cables and connectors**: DC jack, USB (A, B, C, micro), HDMI, 3.5 mm audio, RCA, power cords with 3-pin plug (line, neutral, earth).

### 6.2 Assembly procedure

**Steps**
1. Read the circuit diagram, bill of materials (BoM), and layout.
2. Gather and identify components; test each.
3. Prepare the PCB; clean pads.
4. Populate and solder in the correct order.
5. Visual inspection: polarity, bridges, dry joints.
6. Test without load first, then with load; use a series bulb limiter for mains-powered projects. ⚠️ Unverified — use only under teacher supervision.
7. Fit in the cabinet, route wires, secure with cable ties, label.
8. Final test and documentation.

**ESD precautions**: sensitive devices (MOS ICs) are damaged by static electricity; use an antistatic wrist strap and mat, store in antistatic bags, avoid touching pins.

### 6.3 Troubleshooting (fault finding)

**Definition.** **Troubleshooting** is the systematic process of finding and fixing the cause of a fault.

**Method**
1. Gather information: symptoms, history.
2. Visual inspection: burnt parts, bulged capacitors, loose wires, cracked solder.
3. Check power: supply, fuse, battery, voltages at test points.
4. Isolate the faulty stage using the block diagram (signal tracing or half-split).
5. Measure and compare with expected values.
6. Replace the faulty component with an exact or equivalent part; check for the root cause (e.g. shorted load that blew the fuse).
7. Re-test and record.

**Common faults**

| Symptom | Likely cause |
|---|---|
| Dead, no power | Blown fuse, bad adapter, faulty switch, open power cord |
| Hum | Failed filter capacitor |
| Intermittent | Dry joint, loose connector |
| Overheating | Short, failed regulator, wrong component |
| No output | Open transistor, damaged IC, missing bias |
| Remote not working | Battery, IR LED, receiver |

**Worked scenario.** A phone charger stops charging. Check the cable (continuity), then input fuse (open?), then the bulge in the primary electrolytic capacitor, then output voltage (0 V). The fuse is open due to a shorted bridge diode. Replace both after checking for other damage. Output returns to 5 V.

**Common errors**
- Replacing parts at random; replacing a fuse with a higher rating; working live without need.

> **🧠 Mnemonic — Troubleshooting steps**
> **"SIPIMR": Symptoms, Inspect, Power, Isolate, Measure, Repair**
> S — Symptoms (ask and observe)
> I — Inspect visually
> P — Power check
> I — Isolate the faulty block
> M — Measure and compare
> R — Repair, retest and record
> *Why it sticks:* say it like "Sip-Imer" - each sip a step from calm to cure.

---

## Unit 7 — Electrical safety

### 7.1 Electric shock, causes and first aid

**Definition.** **Electric shock** occurs when current passes through the body. The danger depends on the current, path through the body, duration and frequency, not simply the voltage.

**Key facts**
1. Approximate effects of AC current (50/60 Hz, through the body): about 1 mA perceptible, 10-20 mA muscles cannot let go, 50-100 mA or more may cause fibrillation of the heart. ⚠️ Unverified — values are widely quoted general guidelines.
2. Dry skin has high resistance; wet skin much lower, so wet conditions increase danger.
3. Causes: bare or damaged insulation, wet hands, faulty earthing, overloaded sockets, makeshift wiring.
4. **First aid for electric shock**:
   - Switch off the supply (or remove the plug) at once.
   - If you cannot, push the person away using a dry insulating object (wood, plastic).
   - Never touch the person directly while they are in contact.
   - Check breathing and pulse; call for emergency help (in India dial 112); give CPR if trained.
   - Treat burns, cover with sterile dressing; get medical care even if the person seems fine.

### 7.2 Safe practices, earthing, fuses and protective devices

**Key facts**
1. **Earthing** gives a low-resistance path for fault current to the ground; a metal body is earthed through the third pin of the plug.
2. **Fuse**: thin wire that melts on overcurrent. **MCB** (miniature circuit breaker) trips on overload/short circuit; **RCCB/ELCB** trips on earth-leakage current (typically 30 mA for personal protection). ⚠️ Unverified — rating values are typical.
3. Wire colours in India (domestic AC): **Red = Phase/Live**, **Black = Neutral**, **Green = Earth**; newer IEC colours (brown, blue, green-yellow) are also in use. ⚠️ Unverified — check the version in the school's wiring standard.
4. **Switch the live (phase) wire** through the switch; the neutral goes directly to the appliance.
5. Do: switch off and isolate before working; test before touching; use insulated tools; keep floors dry; use correct fuse rating; one hand rule for live testing.
6. Do not: overload multi-plugs; use damaged wires; touch equipment with wet hands; bypass a fuse with wire.
7. **Lockout/tagout** is the practice of locking out supply and tagging when repair work is being done.
8. Use PPE: insulated gloves and footwear, safety glasses.

### 7.3 Fire safety and lab practices

**Key facts**
1. Electrical fires: switch off the supply; use **CO2** or dry powder extinguishers; **never** use water on an electrical fire while live.
2. Lab rules: no food or drinks, tie loose hair, keep the bench tidy, report damage, know exit and first-aid box locations.
3. **E-waste**: dispose of old electronics through authorised recyclers; do not burn PCBs; handle batteries, CFLs and lead solder responsibly (E-Waste Management Rules exist in India; ⚠️ Unverified — rule year and details not quoted).
4. Lithium cells: avoid puncture, heat, and short circuits.

**Worked scenario.** A student sees smoke from a power strip. Correct response: switch off at the main board or unplug if safe, use CO2/dry-powder extinguisher, inform the teacher, move others away. Wrong response: pouring water.

**Common errors**
- Replacing a blown fuse with a wire or higher rating.
- Believing low voltage is always safe; current path and wet conditions decide.

> **🧠 Mnemonic — Electrical safety golden rules**
> **"ISOLATE"** (short list)
> I — Isolate the supply first
> S — Switch off and unplug
> O — Observe: test it is dead
> L — Lock out and tag
> A — Approved insulated tools only
> T — Treat all wires as live until proved dead
> E — Earth everything metal
> *Why it sticks:* the acronym is the first action to take.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Ohm's law triangle | V over I-R | V — on top of the triangle; I — bottom left; R — bottom right; Cover the quantity you want; what remains gives the formula. |
| 2 | Resistor colour code | "B B ROY of Great Britain had a Very Good Wife" | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 3 | Transistor terminals | "BCE"** (Base, Collector, Emitter) | B — Base (control); C — Collector (output side); E — Emitter (arrow shows current direction in an NPN: out) |
| 4 | Order of populating a PCB | "Really Dangerous Ideas Come Through Large"** (Resistors, Diodes, IC sockets, Capacitors, Transistors, Large parts) | R — Resistors; D — Diodes; I — IC sockets; C — Capacitors; T — Transistors; L — Large parts (connectors, transformers) |
| 5 | Meter connection rule | "Volts Parallel, Amps Series" | V — Voltmeter is connected in parallel; A — Ammeter is connected in series; R — Ohms only when power is off |
| 6 | Gate truth in one line | "AND = All, OR = Any; N = Not (flip), X = Exactly one / different" | AND — output 1 only if ALL inputs 1; OR — output 1 if ANY input 1; NAND/NOR — AND/OR followed by NOT; XOR — output 1 if inputs are different |
| 7 | Order of blocks in a power supply | "The Rich Fox Ran"** (Transformer, Rectifier, Filter, Regulator) | T — Transformer; R — Rectifier; F — Filter; R — Regulator |
| 8 | Troubleshooting steps | "SIPIMR": Symptoms, Inspect, Power, Isolate, Measure, Repair | S — Symptoms (ask and observe); I — Inspect visually; P — Power check; I — Isolate the faulty block; M — Measure and compare; R — Repair, retest and record |
| 9 | Electrical safety golden rules | "ISOLATE"** (short list) | I — Isolate the supply first; S — Switch off and unplug; O — Observe: test it is dead; L — Lock out and tag; A — Approved insulated tools only; T — Treat all wires as live until proved dead; E — Earth everything metal |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/RJ-Rajasthan/RJ_Class-11_Vocational.md` §3.1-§3.2.
- PSSCIVE (NCERT) Class 11 vocational student materials; Electronics Sector Skills Council of India (ESSCI) Qualification Packs for electronics assembly / repair roles.
- Standard electronics texts for Ohm's law, rectifiers, 555 timer and logic gates; manufacturer datasheets for 78xx regulators.
- Status: Part B unit list is the PSSCIVE/SSC reconstruction, unverified against RBSE transcription; ratings and typical values are indicative and must be verified against datasheets.
