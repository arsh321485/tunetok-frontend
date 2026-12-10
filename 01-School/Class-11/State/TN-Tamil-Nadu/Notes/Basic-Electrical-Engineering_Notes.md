---
notes_for: school|TN|Class-11|Vocational
board: Tamil Nadu State Board (DGE / Tamil Nadu Textbook and Educational Services Corporation)
level: Class 11 (Higher Secondary, Vocational)
subject: Basic Electrical Engineering (Vocational trade)
textbook: Tamil Nadu Class 11 Vocational - Basic Electrical Engineering (theory and practical)
session: 2026-27
units_covered: 8
mnemonic_count: 28
last_written: 2026-10-14
---

# Tamil Nadu Class 11 Vocational - Basic Electrical Engineering: Complete Study Notes
*Based on the syllabus in `../TN_Class-11_Vocational.md` section 3.1*

> ⚠️ Unverified - The scope list used here (electrical fundamentals - current, voltage, resistance, Ohm's and Kirchhoff's laws; AC and DC circuits; wiring systems and accessories; earthing; measuring instruments; electrical safety and first aid; batteries and cells; illumination) is a reasoned description of standard trade content. It is not confirmed from the contents pages of the Tamil Nadu textbook. Only standard textbook-level content is given; no IS/IE-rule clause numbers are quoted and sizes of earth electrodes, wire gauges and lux levels are the commonly taught indicative values.

## How to use these notes
Each semicolon-separated scope item is a `###` sub-topic with definition, key facts, rules, worked example(s), common errors and mnemonics wherever there is a list or sequence. The Master List at the end gathers every mnemonic. Supply values follow Indian practice: single-phase 230 V, three-phase 415 V line voltage, frequency 50 Hz.

---

## Scope of the course

### 1. Electrical fundamentals - current, voltage, resistance, Ohm's and Kirchhoff's laws

**Definition.** **Electric current (I)** is the rate of flow of electric charge: I = Q / t; unit ampere (A), one coulomb per second. **Potential difference or voltage (V)** is the work done per unit charge in moving it between two points: V = W / Q; unit volt (V = J/C). **Resistance (R)** is the opposition to current flow; unit ohm.

**Key facts**
1. **Charge** is measured in coulomb (C); electron charge about 1.6 x 10^-19 C, so 1 C is about 6.24 x 10^18 electrons.
2. **Conventional current** flows from positive to negative; electron flow is the opposite way.
3. **Conductors** (copper, aluminium, silver) have many free electrons; **insulators** (rubber, PVC, glass, porcelain) have almost none; **semiconductors** (silicon, germanium) lie between.
4. **Resistance of a conductor:** R = rho l / A where rho is resistivity (ohm metre), l length, A cross-section. Resistance rises with length, falls with area. For metals, resistance rises with temperature.
5. **Ohm's law:** at constant temperature, current through a conductor is directly proportional to the voltage across it: V = I R.
6. **Power and energy:** P = V I = I^2 R = V^2 / R (watt). Energy = P x t. Commercial unit: **kilowatt-hour (kWh = 1 unit)** = 1000 W for 1 hour = 3.6 x 10^6 J.
7. **Series circuit:** same current; voltages add; R(total) = R1 + R2 + R3. **Parallel circuit:** same voltage; currents add; 1/R = 1/R1 + 1/R2 + ... (for two resistors R = R1 R2 / (R1 + R2)).
8. **Kirchhoff's current law (KCL):** the algebraic sum of currents at a junction is zero (current in = current out). **Kirchhoff's voltage law (KVL):** the algebraic sum of the EMFs and voltage drops around any closed loop is zero.
9. **Voltage divider** (series): V1 = V x R1 / (R1 + R2). **Current divider** (two parallel branches): I1 = I x R2 / (R1 + R2).
10. **Resistor colour code** (carbon resistors): colours give digits 0-9 in order black, brown, red, orange, yellow, green, blue, violet, grey, white; the first two bands are digits, the third is the multiplier, the fourth is tolerance (gold 5 percent, silver 10 percent, none 20 percent).

**Worked example 1 (Ohm's law).** A heater of resistance 46 ohm is connected to 230 V. Current I = 230 / 46 = 5 A. Power = 230 x 5 = 1150 W.

**Worked example 2 (series-parallel).** Resistors 10, 20, 30 ohm in series: R = 60 ohm; across 12 V the current is 12 / 60 = 0.2 A. Resistors 6 and 3 ohm in parallel: R = (6 x 3) / (6 + 3) = 2 ohm.

**Worked example 3 (resistivity).** Copper (rho = 1.72 x 10^-8 ohm m) wire, 100 m long, area 1 mm^2 = 10^-6 m^2: R = 1.72 x 10^-8 x 100 / 10^-6 = 1.72 ohm.

**Worked example 4 (energy bill).** A 1500 W geyser runs 2 hours a day for 30 days. Energy = 1.5 kW x 2 x 30 = 90 kWh = 90 units. At an assumed 5 per unit, cost = 450.

**Worked example 5 (KVL).** A 12 V battery drives a 2 ohm and a 4 ohm resistor in series. I = 12 / 6 = 2 A. Drops: 2 x 2 = 4 V and 2 x 4 = 8 V. KVL: 12 - 4 - 8 = 0.

**Worked example 6 (KCL).** At a junction currents of 3 A and 5 A enter and one branch carries 2 A out; the other branch must carry 3 + 5 - 2 = 6 A out.

**Worked example 7 (colour code).** Yellow, violet, red, gold: digits 4 and 7, multiplier 10^2, tolerance 5 percent = 4700 ohm +/- 5 percent (4.7 kilo-ohm).

**Common errors**
- Adding parallel resistances like series resistances (parallel total is always *less* than the smallest branch).
- Mixing watts with kWh; forgetting to divide by 1000.
- Applying Ohm's law to a non-linear device (diode, lamp filament at varying temperature).
- Sign errors in KVL: choose a loop direction and stay with it.

> **🧠 Mnemonic — Resistor colour code**
> **B B ROY of Great Britain had a Very Good Wife**
> B - Black 0
> B - Brown 1
> R - Red 2
> O - Orange 3
> Y - Yellow 4
> G - Green 5
> B - Blue 6
> V - Violet 7
> G - Grey 8
> W - White 9
> *Why it sticks:* a standard English sentence - the first letters are the colours in order from 0 to 9.

> **🧠 Mnemonic — Ohm's law triangle (VIR)**
> **V over I R**
> V - at the top: V = I x R
> I - bottom left: I = V / R
> R - bottom right: R = V / I
> *Why it sticks:* cover the quantity you want - what remains is the formula.

> **🧠 Mnemonic — Power formulas (PIVR)**
> **P = VI = I^2 R = V^2/R**
> P - power
> V - volt
> I - current
> R - resistance
> *Why it sticks:* "Pie Is Very Round" - P, I, V, R give the wheel of 12 power formulae.

### 2. AC and DC circuits

**Definition.** **Direct current (DC)** flows in one direction with constant polarity (battery, solar cell). **Alternating current (AC)** reverses direction periodically; the normal waveform is a sine wave. **Frequency f** is the number of cycles per second (hertz); **time period T = 1 / f**.

**Key facts**
1. **Generation of AC:** a coil rotating in a magnetic field cuts flux (Faraday's law) and gives e = Em sin(omega t), with omega = 2 pi f.
2. **India's supply:** 50 Hz (T = 20 ms), single-phase 230 V, three-phase 415 V between lines.
3. **Terms:** instantaneous value, amplitude or peak value (Em, Vm), peak-to-peak, cycle, alternation, phase, phase difference.
4. **Average and RMS values (sine wave):** average (half-cycle) = 0.637 x peak; **RMS = 0.707 x peak** = peak / square root 2. **Form factor** = RMS / average = 1.11; **peak factor** = peak / RMS = 1.414. A "230 V" supply has a peak of 230 x 1.414 = 325 V.
5. **Advantages of AC:** easy to step up and down with transformers, cheaper generation and transmission at high voltage, simple motors. DC is used for batteries, electronics, traction, electroplating.
6. **Pure circuit elements:**
 - Resistor R: V and I in phase; no phase difference; P = V I.
 - Inductor L: **inductive reactance X(L) = 2 pi f L**; current lags voltage by 90 degrees.
 - Capacitor C: **capacitive reactance X(C) = 1 / (2 pi f C)**; current leads voltage by 90 degrees.
7. **Series R-L circuit:** impedance Z = square root (R^2 + X(L)^2); I = V / Z; phase angle phi = tan^-1 (X(L)/R); current lags.
8. **Series R-L-C circuit:** Z = square root (R^2 + (X(L) - X(C))^2). **Resonance** occurs when X(L) = X(C), at f(0) = 1 / (2 pi square root (L C)); Z = R (minimum), current is maximum.
9. **Power in AC:** true power P = V I cos phi (W); apparent power S = V I (VA); reactive power Q = V I sin phi (VAR). **Power factor = cos phi = P / S** (0 to 1). Low power factor means higher current for the same useful power and higher losses; it is improved by connecting capacitors in parallel.
10. **Three-phase supply:** three EMFs of equal magnitude, 120 degrees apart. **Star:** line voltage V(L) = square root 3 x V(ph), line current = phase current. **Delta:** V(L) = V(ph), I(L) = square root 3 x I(ph). Power = square root 3 V(L) I(L) cos phi. Four-wire star system gives 415 V between lines and 230 V between line and neutral.

**Rules / formulas**
f = 1 / T; V(rms) = V(m) / 1.414; X(L) = 2 pi f L; X(C) = 1 / (2 pi f C); Z = V / I; P = V I cos phi; P(3-phase) = 1.732 V(L) I(L) cos phi.

**Worked example 1 (reactance).** L = 0.1 H at 50 Hz: X(L) = 2 x 3.1416 x 50 x 0.1 = 31.4 ohm. C = 100 microfarad at 50 Hz: X(C) = 1 / (2 x 3.1416 x 50 x 100 x 10^-6) = 1 / 0.0314 = 31.8 ohm.

**Worked example 2 (R-L series).** R = 30 ohm, X(L) = 40 ohm, supply 230 V.
1. Z = square root (900 + 1600) = 50 ohm.
2. I = 230 / 50 = 4.6 A.
3. cos phi = R / Z = 30 / 50 = 0.6 (lagging).
4. True power P = 230 x 4.6 x 0.6 = 634.8 W (also I^2 R = 21.16 x 30 = 634.8 W).

**Worked example 3 (peak to RMS).** A waveform of peak 311 V has RMS 311 / 1.414 = 220 V (approximately).

**Worked example 4 (three-phase).** A 415 V (line) three-phase motor takes 10 A at 0.8 power factor: P = 1.732 x 415 x 10 x 0.8 = 5750 W = 5.75 kW.

**Worked example 5 (resonance).** L = 10 mH, C = 10 microfarad: f(0) = 1 / (2 x 3.1416 x square root (0.01 x 10 x 10^-6)) = 1 / (6.2832 x 3.162 x 10^-4) = 503 Hz.

**Common errors**
- Using peak instead of RMS in power formulas.
- Adding R and X directly (they add as vectors: Z = square root (R^2 + X^2)).
- Believing that a lagging current means the current is delayed in time by the circuit: it means it reaches its maximum after the voltage.
- Applying delta/star relations backwards.

> **🧠 Mnemonic — Phase relation in L and C**
> **CIVIL**
> C - in a Capacitor ...
> I - the current (I) comes before ...
> V - ... the voltage (V): current leads
> I - and in an Inductor ... current (I) comes after ...
> L - ... V: voltage leads (L = inductor)
> *Why it sticks:* read CIVIL left to right: C, I, V = current first in a capacitor; V, I, L = voltage first in an inductor. "ELI the ICE man" is the twin.

> **🧠 Mnemonic — Reactances**
> **L goes up with f, C goes down with f**
> X(L) = 2 pi f L - rises as frequency rises
> X(C) = 1/(2 pi f C) - falls as frequency rises
> *Why it sticks:* "Inductors Love high frequency to block; Capacitors Love high frequency to pass" - an inductor chokes AC, a capacitor blocks DC.

> **🧠 Mnemonic — Sine wave factors**
> **0.637, 0.707, 1.11, 1.414**
> 0.637 - average / peak
> 0.707 - RMS / peak
> 1.11 - form factor (RMS / average)
> 1.414 - peak factor (peak / RMS)
> *Why it sticks:* "Six-three-seven, seven-oh-seven" - the first two are fractions of the peak; the other two are ratios.

> **🧠 Mnemonic — Star and delta**
> **Star: line = root3 x phase VOLTAGE; Delta: line = root3 x phase CURRENT**
> Star - V(L) = 1.732 V(ph), I(L) = I(ph)
> Delta - I(L) = 1.732 I(ph), V(L) = V(ph)
> *Why it sticks:* "Star shines on Voltage, Delta shows Current" - the root-3 goes with the quantity named.

### 3. Wiring systems and accessories

**Definition.** **Wiring** is the system of conductors, protective devices and accessories that carries electric power from the supply point (meter) to lamps, fans, sockets and appliances safely.

**Key facts**
1. **Types of wiring system (internal):**
 - *Cleat wiring* - cables held in porcelain cleats; temporary.
 - *Casing and capping wiring* - cables run in grooves of wooden or PVC casing, covered by capping; older domestic.
 - *Batten wiring (CTS/TRS)* - cables on wooden battens, clipped with tinned clips.
 - *Conduit wiring* - cables in PVC or steel (GI) pipes; can be *surface* or *concealed* (embedded in wall). The best and most common modern system.
 - *Lead-sheathed* (rarely now) and *metal-sheathed*.
2. **Cables:** copper or aluminium conductors with PVC insulation; single-core and multi-core; flexible cord for appliances; armoured cable for underground use. Sizes are given in mm^2 (1.0, 1.5, 2.5, 4, 6, 10...).
3. **Colour code:** phase (live) red, yellow, blue (older: red, yellow, blue; single-phase uses red or other phase colour); neutral black; earth green or green-yellow.
4. **Indicative wire sizes (copper):** 1.5 mm^2 for lighting circuits, 2.5 mm^2 for 5 A/15 A power sockets, 4 mm^2 for geysers, air-conditioners; actual selection depends on load current, length and voltage drop.
5. **Accessories:**
 - Switch (one-way, two-way, bell-push, dimmer), socket outlet (5 A, 6 A, 15 A), three-pin plug (L, N, E).
 - **Fuse** (rewirable, cartridge/HRC): melts and breaks the circuit during overload/short circuit. **MCB** (miniature circuit breaker) trips automatically (thermal for overload, magnetic for short circuit) and can be reset. **ELCB/RCCB** trips on earth leakage (typically 30 mA for personal protection).
 - Ceiling rose, lamp holder (bayonet cap, Edison screw), batten holder, pendant, fan regulator, distribution board (DB), main switch (iron-clad double-pole), energy meter, junction box, MCB isolator, bell and buzzer.
6. **Types of circuit:** *one lamp - one switch*; *two lamps controlled by one switch (parallel)*; *staircase (two-way) wiring* - a lamp controlled from two places by two two-way switches; *series test lamp*; *godown wiring* (series control).
7. **Rules for wiring:** all points are wired in **parallel**; switches and fuses are in the **phase (live)** line only, never the neutral; the neutral is solidly connected; earth connected to metal bodies; joints only in boxes (accessible); avoid sharp bends; use proper bushes at entry.
8. **Domestic wiring layout:** supply -> energy meter -> main switch with fuse -> distribution board with MCBs/RCCB -> sub-circuits (light, fan, socket, power).
9. **Estimating load:** total connected load / supply voltage = total current; load on a sub-circuit usually limited (for example about 800 W of lights per circuit).

**Worked example 1 (load and MCB).** A room has 6 lamps of 40 W, 4 fans of 60 W and a 2000 W geyser on separate circuits. Light and fan load = 6 x 40 + 4 x 60 = 240 + 240 = 480 W; current = 480 / 230 = 2.09 A. A 6 A MCB is adequate for this lighting-and-fan circuit. Geyser current = 2000 / 230 = 8.7 A, so it needs its own circuit of 16 A rating with 2.5 or 4 mm^2 wire.

**Worked example 2 (two-way switching).** In the staircase circuit, the phase goes to the common terminal of switch S1; the two travellers connect to the two terminals of S2; the common terminal of S2 goes to the lamp; the neutral goes directly to the lamp. Any switch can toggle the lamp: if both switches select the same traveller, the lamp is ON; otherwise OFF.

**Worked example 3 (number of points).** A circuit rated 16 A at 230 V supports about 16 x 230 = 3680 W maximum; for continuous load only about 80 percent of it (3000 W) should be used.

**Common errors**
- Putting the fuse or switch in the neutral (the appliance remains live when "off").
- Connecting lamps in series (they become dim when one fails).
- Using undersized wire (heating, fire) or an oversized fuse (does not protect).
- Reversing phase/neutral at the lamp holder's centre contact (the screw shell must be neutral).

> **🧠 Mnemonic — Types of internal wiring**
> **C-C-B-C**
> C - Cleat
> C - Casing and capping
> B - Batten
> C - Conduit
> *Why it sticks:* "Carefully Choose Better Conduit" - the progression to the best system.

> **🧠 Mnemonic — Protective devices**
> **F-M-E**
> F - Fuse (melts)
> M - MCB (trips and resets)
> E - ELCB / RCCB (earth leakage)
> *Why it sticks:* "Fuses Melt, MCBs Move, ELCBs Escape-detect" - three actions for three devices.

> **🧠 Mnemonic — Wire colours (Indian practice)**
> **R-Y-B phases, Black neutral, Green earth**
> R - Red (phase)
> Y - Yellow (phase)
> B - Blue (phase)
> Black - neutral; Green - earth
> *Why it sticks:* "Red Yellow Blue for the three phases; Black for Null, Green for Ground".

> **🧠 Mnemonic — Switch only the phase**
> **P-S-F (Phase, Switch, Fuse)**
> P - Phase line
> S - Switch in it
> F - Fuse in it
> *Why it sticks:* "Please Switch Fuse the phase" - the neutral stays through.

### 4. Earthing

**Definition.** **Earthing** (grounding) is connecting the non-current-carrying metal parts of an installation or equipment, and the neutral of the system, to the general mass of the earth through a low-resistance conductor.

**Key facts**
1. **Purposes:** (a) protect people from electric shock if insulation fails; (b) allow a large fault current to flow so that the fuse or MCB operates quickly; (c) keep the equipment frame at near-zero potential; (d) provide a path for lightning and surge; (e) stabilise system voltage.
2. **System earthing** (neutral of transformer/generator) and **equipment earthing** (metal bodies). Be sure not to confuse "neutral" and "earth".
3. **Methods of earthing:**
 - *Plate earthing:* a copper plate (about 60 cm x 60 cm x 3 mm) or GI plate (about 60 cm x 60 cm x 6 mm) buried vertically about 3 m deep (to moist soil) in a pit with alternate layers of charcoal and salt (or coke and salt) around it; an earth wire (GI strip/wire) bolted to the plate and brought to a pipe with a funnel for watering.
 - *Pipe earthing:* a GI pipe (about 38 mm diameter, 2 to 3 m long) with holes, driven vertically into a pit with salt-and-charcoal, watered through a funnel; the most common method.
 - *Rod earthing,* *strip earthing,* *earth mat* (large substations), *chemical earthing*.
4. **Earth resistance** should be as low as possible; commonly a few ohms (domestic under about 5 ohm; large stations under about 1 ohm). It is measured by a megger-type earth tester (earth tester with auxiliary electrodes). Resistance varies with soil moisture and salt, so watering is done in dry months.
5. **Earth wire:** green (or green-yellow) insulated copper or GI; bare GI strip at the pit; cross-section at least half the size of the phase wire for small sizes.
6. **Three-pin plug:** the longer, thicker top pin is **earth**; the two lower pins are phase and neutral; the earth pin is connected to the metal body.
7. **Earthing vs. fuse:** earthing alone does not protect; it makes the earth-fault current large so that the protective device trips.
8. **Earthing of single-phase appliance:** body of iron, geyser, refrigerator, washing machine, motor, metal DB, conduits.

**Worked example 1 (touch voltage).** An unearthed heater element touches its metal body. A person with body resistance 1000 ohm touches it: I = 230 / 1000 = 0.23 A = 230 mA - dangerous. If the body were earthed with 2 ohm earth resistance and the fault loop is 1.5 ohm in the supply path, fault current = 230 / (1.5 + 2) = 65.7 A, and a 16 A MCB trips; the body voltage during that time = 65.7 x 2 = 131 V for a short instant.

**Worked example 2 (earth wire).** For a 4 mm^2 phase conductor, a 2.5 mm^2 or equal earth conductor would be used, depending on the rule applied. (Check the local code.)

**Common errors**
- Using the neutral as earth.
- Neglecting watering of the pit; the earth resistance rises in dry season.
- Connecting earth to a gas or water pipe of the building (not permitted).
- Painting or rust at earth lug joints (poor contact).

> **🧠 Mnemonic — Purposes of earthing**
> **S-F-P-L**
> S - Safety from shock
> F - Fault current flows to blow the fuse
> P - Potential of the body kept at zero
> L - Lightning and surge path
> *Why it sticks:* "Safe Fuse Protects Lives".

> **🧠 Mnemonic — Methods of earthing**
> **P-P-R-S-M**
> P - Plate
> P - Pipe
> R - Rod
> S - Strip
> M - Mat
> *Why it sticks:* "Please Place Rods Securely in the Mud" - common methods in order.

> **🧠 Mnemonic — Pit filling**
> **S-C-S-C (salt, charcoal, layers)**
> S - Salt
> C - Charcoal
> *Why it sticks:* "Salt and Charcoal, alternately" - salt dissolves to improve conductivity; charcoal holds moisture.

### 5. Measuring instruments

**Definition.** An **electrical measuring instrument** shows the value of an electrical quantity (current, voltage, power, energy, resistance, frequency). **Indicating** instruments show the instantaneous value, **recording** instruments plot it with time, **integrating** instruments sum it (energy meter).

**Key facts**
1. **Operating torques:** *Deflecting* torque moves the pointer; *controlling* torque (spring) restores and makes the deflection proportional; *damping* torque (air friction, eddy current) stops oscillation so that the pointer settles quickly.
2. **Types by principle:**
 - **PMMC (permanent magnet moving coil)** - DC only, uniform scale, accurate, sensitive.
 - **Moving iron (MI)** - AC and DC, non-uniform (crowded at start) scale, robust, cheap; ammeters and voltmeters for panels.
 - **Dynamometer type** - AC/DC, mainly wattmeters.
 - **Induction type** - AC only, energy meters.
 - **Thermal / rectifier** types.
3. **Connections:** **Ammeter** in series (very low resistance); **voltmeter** in parallel (very high resistance); **wattmeter** has a current coil in series and a pressure (voltage) coil in parallel.
4. **Range extension:** ammeter - shunt (low resistance in parallel); voltmeter - multiplier (high resistance in series).
5. **Energy meter:** records kWh (units). Meter constant e.g. 1200 revolutions per kWh. Registers use dials or digits; smart meters now used.
6. **Multimeter (analog / digital):** measures V, I, R (and often continuity, diode, hFE); used as an ohmmeter on a de-energised circuit.
7. **Megger** (insulation resistance tester): hand-driven or electronic generator produces high DC voltage (250, 500, 1000 V) to measure insulation resistance (mega-ohm). **Clamp meter** measures AC current without breaking the circuit. **Tachometer** measures speed. **Frequency meter,** **power factor meter,** **CRO (oscilloscope)** for waveforms. **Earth tester** for earth resistance.
8. **Errors:** zero error, parallax (use mirror scale), loading effect, temperature, calibration; instrument class (accuracy) 0.5, 1.0, 2.5 percent of full-scale.

**Rules / formulas**
Shunt resistance: R(sh) = I(m) R(m) / (I - I(m)), where I(m), R(m) are full-scale current and resistance of the meter and I the new range.
Multiplier: R(s) = V / I(m) - R(m).
Energy = revolutions / meter constant (kWh).

**Worked example 1 (shunt).** A galvanometer has I(m) = 1 mA, R(m) = 50 ohm. To read up to 1 A: R(sh) = (0.001 x 50) / (1 - 0.001) = 0.05 / 0.999 = 0.05005 ohm.

**Worked example 2 (multiplier).** To use it as a 0-10 V voltmeter: R(s) = 10 / 0.001 - 50 = 9950 ohm.

**Worked example 3 (energy meter).** A meter has constant 1200 rev/kWh. The disc makes 300 revolutions in 1 hour for a load: energy = 300 / 1200 = 0.25 kWh, so load = 0.25 kW = 250 W.

**Worked example 4 (accuracy).** A 0-10 A ammeter of 1.0 percent accuracy has an error of up to 0.1 A; at a reading of 2 A the percent error is 0.1 / 2 = 5 percent. So choose a range close to the expected value.

**Common errors:** connecting an ammeter across the supply (short circuit, blown meter); using a voltmeter in series; measuring resistance on a live circuit; using a PMMC meter on AC; not zeroing before use.

> **🧠 Mnemonic — Meter connections**
> **A-S, V-P**
> A - Ammeter: Series
> V - Voltmeter: Parallel
> W - Wattmeter: both (current coil series, pressure coil parallel)
> *Why it sticks:* "As Series, Very Parallel" - ammeter with series, voltmeter with parallel.

> **🧠 Mnemonic — Three torques**
> **D-C-D**
> D - Deflecting
> C - Controlling
> D - Damping
> *Why it sticks:* "Deflect, Control, Damp" - move, set, settle.

> **🧠 Mnemonic — Instrument types by use**
> **PMMC = DC, MI = AC/DC, Induction = AC energy**
> PMMC - DC only
> MI - AC or DC
> Induction - AC energy meter
> *Why it sticks:* "Permanent Magnet = Direct; Moving Iron = Mixed; Induction = AC only".

### 6. Electrical safety and first aid

**Definition.** **Electrical safety** means the rules and practices that prevent electric shock, burns, fires and explosions. **First aid** is the immediate help given to an injured person before medical aid arrives.

**Key facts**
1. **Effects of shock** depend on current (not voltage alone), path, duration, frequency and body condition. As a rough guide for 50 Hz AC: about 1 mA is the threshold of perception; 10-15 mA causes muscular contraction ("let-go" limit); about 30 mA or more can cause breathing difficulty; 100 mA or more may cause ventricular fibrillation and death. Wet skin lowers body resistance from about 100 000 ohm (dry) to about 1000 ohm.
2. **Causes of accidents:** faulty insulation, bad earthing, overloading, ignoring isolation, wet hands, damaged plugs, and unauthorised work.
3. **Safety rules:**
 - Switch off and isolate; **lock out and tag out**; test with a tester that the circuit is dead.
 - Use insulated tools, rubber gloves, insulating mat, safety footwear, hard hat.
 - Never work alone on live equipment; one hand rule for testing live circuits.
 - Do not touch with wet hands; keep water away.
 - Use proper fuse/MCB ratings; never bridge a fuse with wire.
 - Earth every metallic body; use ELCB/RCCB.
 - Repair only by the qualified person; follow the Indian Electricity Act and rules.
 - Keep conductors insulated; use warning signs ("Danger - 415 V").
4. **Fire:** electrical fires (class "electrical" or equipment fires): switch off the supply first, then use CO2 or dry-powder extinguishers. **Never use water or foam on live equipment.**
5. **First aid for electric shock:**
 1. Do not touch the victim directly until the supply is off.
 2. Switch off the main switch or pull the plug. If that is impossible, push the victim away using a dry insulator (dry wood, rubber, cloth), standing on an insulating surface.
 3. Check breathing and pulse. If the victim is not breathing, start **artificial respiration / CPR** (30 chest compressions to 2 breaths for adults, about 100-120 compressions per minute).
 4. Place a breathing victim in the **recovery position**.
 5. Treat burns by cooling with clean water for at least 10 minutes; cover with a clean dry dressing.
 6. Call for medical help; keep the victim warm and calm.
6. **Burns, bleeding, fractures** - apply direct pressure, immobilise; do not give a drink to a person who is unconscious.
7. **Safety signs and colours:** red - danger/stop; yellow - caution; blue - mandatory; green - safe.

**Worked example 1 (current through the body).** Wet body resistance 1000 ohm at 230 V: I = 230 / 1000 = 0.23 A = 230 mA, well above the lethal 100 mA. Dry body resistance 100 000 ohm: I = 2.3 mA, a mild tingle. Hence wet conditions are far more dangerous.

**Worked example 2 (RCCB).** A 30 mA RCCB trips if the leakage exceeds 30 mA, typically within 0.3 seconds, before the dangerous current level is sustained.

**Common errors:** putting the hand into the victim's body contact before switching off; giving water to an unconscious victim; using a water extinguisher on electrical fire; replacing a blown fuse with copper wire; assuming that "low voltage is safe" (12 V rarely harms, but 50 V and above can be dangerous when wet).

> **🧠 Mnemonic — First aid for shock**
> **S-P-C-C (Switch off, Push away, Check, Call)**
> S - Switch off the supply
> P - Push away with an insulator
> C - Check breathing / pulse
> C - CPR and Call for help
> *Why it sticks:* "Save People: Check, Call".

> **🧠 Mnemonic — Shock current levels**
> **1 - 10 - 30 - 100 mA**
> 1 mA - perception
> 10 mA - muscular grip (cannot let go)
> 30 mA - breathing trouble
> 100 mA - heart fibrillation, may be fatal
> *Why it sticks:* "One, Ten, Thirty, Hundred" - each level is roughly a step up in danger.

> **🧠 Mnemonic — Extinguisher for electrical fire**
> **CO2 or DCP, never water**
> C - Carbon dioxide
> D - Dry chemical powder
> *Why it sticks:* water conducts, so CO2 and DCP are the two safe choices.

### 7. Batteries and cells

**Definition.** A **cell** converts chemical energy to electrical energy by a chemical reaction between electrodes in an electrolyte. A **battery** is a group of cells connected together.

**Key facts**
1. **Primary cells** are not rechargeable (dry Leclanche cell 1.5 V, alkaline 1.5 V, mercury or silver oxide button cells). **Secondary cells** are rechargeable (lead-acid 2 V per cell, nickel-cadmium 1.2 V, nickel-metal hydride 1.2 V, lithium-ion about 3.6-3.7 V).
2. **Leclanche (dry) cell:** zinc case (negative), carbon rod (positive), manganese dioxide depolariser, ammonium chloride paste electrolyte; 1.5 V.
3. **Lead-acid cell:** positive plate lead peroxide (PbO2, brown), negative plate spongy lead (Pb, grey), electrolyte dilute sulphuric acid. Open-circuit voltage about 2 V per cell. On discharge both plates become lead sulphate and the acid weakens (specific gravity falls); on charging the reactions reverse. A 12 V battery has six cells in series.
4. **State of charge** is checked by a **hydrometer**: specific gravity about 1.28 (fully charged) to about 1.12 (discharged). Battery voltage under load and open-circuit voltage indicate health.
5. **Capacity** is expressed in **ampere-hours (Ah)** at a stated discharge rate (for example the 20-hour rate). Ah efficiency about 90 percent, watt-hour efficiency about 75 percent.
6. **Charging:** constant current or constant voltage; charge until gassing is uniform and specific gravity is steady; always charge in a ventilated area (hydrogen is explosive); a 12 V lead-acid battery fully charged measures about 12.6 to 12.8 V at rest.
7. **Maintenance:** top up with *distilled water* only (never acid) to cover plates; clean terminals and apply petroleum jelly; keep the top dry; avoid deep discharge and overcharge; avoid sulphation (white hard lead sulphate crystals) by recharging promptly; tight connections.
8. **Grouping:** *series* - voltage adds, capacity (Ah) stays the same; *parallel* - voltage same, capacity adds. Only identical cells should be grouped.
9. **Internal resistance (r):** terminal voltage V = E - I r on discharge and V = E + I r on charge.
10. **Applications:** inverter-UPS, vehicles, telecommunications, solar storage, torches, watches, mobile phones.
11. **Safety:** acid burns (flush with water), short-circuiting a battery (very high current), hydrogen gas, disposal at authorised recycling centres (lead and cadmium are toxic).

**Worked example 1 (series grouping).** Six 2 V, 100 Ah cells in series give 12 V, 100 Ah. Two such 12 V batteries in parallel give 12 V, 200 Ah.

**Worked example 2 (backup time).** A 12 V, 100 Ah battery supplies a load of 5 A: time = 100 / 5 = 20 hours (ideal; practically less). Energy stored = 12 x 100 = 1200 Wh = 1.2 kWh. A 240 W load gets about 1200/240 = 5 hours (ideally; with 80 percent usable depth of discharge, 4 hours).

**Worked example 3 (internal resistance).** E = 12 V, r = 0.1 ohm, discharge current 10 A: terminal voltage = 12 - 10 x 0.1 = 11 V. During charging at 10 A: V = 12 + 1 = 13 V.

**Worked example 4 (charging time).** To charge a 60 Ah battery that is 50 percent discharged at 6 A: ampere-hours needed = 30; time = 30 / 6 = 5 hours (divide by 0.9 Ah efficiency: about 5.6 hours).

**Common errors:** adding acid to top up; mixing old and new cells; adding capacity when connecting in series; confusing battery voltage with its capacity; leaving the battery discharged for weeks; charging in a closed room.

> **🧠 Mnemonic — Primary vs secondary cells**
> **P = Pitch away, S = Store again**
> Primary - non-rechargeable (dry cell)
> Secondary - rechargeable (lead-acid, Ni-Cd, Li-ion)
> *Why it sticks:* "Primary is used Once; Secondary Can be Charged".

> **🧠 Mnemonic — Lead-acid cell**
> **PbO2 positive (brown), Pb negative (grey), dilute H2SO4**
> P - Positive plate: lead peroxide
> N - Negative plate: spongy lead
> E - Electrolyte: dilute sulphuric acid
> *Why it sticks:* "Positive Peroxide, Negative Pure lead" - the plate with more oxygen is positive.

> **🧠 Mnemonic — Cell voltages**
> **1.2 - 1.5 - 2 - 3.7**
> 1.2 V - Ni-Cd / Ni-MH
> 1.5 V - dry / alkaline
> 2.0 V - lead-acid
> 3.7 V - lithium-ion
> *Why it sticks:* the numbers rise in order: Nickel, Normal, Lead, Lithium.

> **🧠 Mnemonic — Battery grouping**
> **Series = Voltage adds; Parallel = capacity (Ah) adds**
> S - Series: V adds
> P - Parallel: Ah adds
> *Why it sticks:* "Series Volts, Parallel Plenty-of-hours".

### 8. Illumination

**Definition.** **Illumination** is the study and practice of lighting - the production, control and measurement of light for seeing. **Illuminance (E)** is the luminous flux falling on unit area of a surface, in **lux** (lumen per square metre).

**Key facts**
1. **Terms and units:**
 - *Luminous flux (F)* - light energy emitted per second, unit **lumen (lm)**.
 - *Luminous intensity (I)* - flux per unit solid angle in a direction, unit **candela (cd)**.
 - *Illuminance (E)* - flux per unit area, unit **lux** (1 lux = 1 lm/m^2).
 - *Luminance (brightness)* - intensity per unit projected area, unit cd/m^2.
 - *Luminous efficacy* - lumen output per watt, lm/W.
 - *Glare* - excess brightness that causes discomfort.
 - *Maintenance factor (MF)* - ratio of illuminance after some period of dirt build-up to the initial (typically 0.7 to 0.8).
 - *Utilisation factor (UF)* - ratio of flux reaching the working plane to total flux emitted by the lamps.
2. **Laws of illumination:** *Inverse square law:* E = I / d^2 for a surface perpendicular to the light. *Lambert's cosine law:* E = (I cos theta) / d^2 for a surface tilted so that the light makes an angle theta with the normal. With the lamp at height h above the surface and horizontal distance x: E = I h / (h^2 + x^2)^(3/2).
3. **Types of lamp (approximate efficacy):** incandescent (filament, about 10-15 lm/W; much heat); halogen (about 15-25); fluorescent tube (about 60-90 lm/W; needs choke/starter or electronic ballast); CFL (about 50-70); LED (about 80-150 lm/W; long life of tens of thousands of hours, now standard); high-pressure mercury vapour; sodium vapour (yellow, street lights); metal halide.
4. **Lighting schemes:** *direct,* *semi-direct,* *indirect,* *semi-indirect,* *general diffused*. Also *general lighting,* *local (task) lighting,* *emergency lighting*, *decorative*.
5. **Fluorescent tube action:** a mercury-vapour discharge emits ultraviolet which excites phosphor coating to give visible light; choke limits current and provides starting surge; the starter acts as an automatic switch; power factor is low unless a capacitor is connected.
6. **Recommended illuminance (indicative):** about 100 lux for living rooms and corridors; 150-300 lux for kitchen and study; 300 lux for classrooms and offices; 500 lux or more for drawing offices and detailed work.
7. **Design of lighting scheme (lumen method):** N = (E x A) / (F x UF x MF) where N is the number of lamps, E the required lux, A the area in m^2, F the lumens per lamp.
8. **Energy saving:** switch to LED, use daylight, use occupancy sensors, clean fittings, use light colours on walls, maintain power factor.

**Worked example 1 (inverse square).** A source of 200 cd is 2 m directly above a table: E = 200 / 2^2 = 50 lux. At 4 m: 200 / 16 = 12.5 lux. Doubling the distance quarters the illuminance.

**Worked example 2 (cosine law).** The same 200 cd lamp at 2 m height gives light at a point 1.5 m to the side: the slant distance = square root (4 + 2.25) = 2.5 m; cos theta = 2 / 2.5 = 0.8. E = 200 x 0.8 / 2.5^2 = 160 / 6.25 = 25.6 lux.

**Worked example 3 (lumen method).** A classroom 10 m x 6 m needs 300 lux. Each LED fixture gives 3000 lm; UF = 0.5; MF = 0.8.
1. N = (300 x 60) / (3000 x 0.5 x 0.8) = 18 000 / 1200 = 15 fixtures.
2. Layout: 3 rows x 5 fixtures.

**Worked example 4 (efficacy and cost).** A 100 W incandescent lamp gives 1350 lm: efficacy = 13.5 lm/W. An LED giving the same 1350 lm at 15 W has efficacy 90 lm/W, saving 85 W. For 4 hours daily over a year (1460 h) it saves 85 x 1460 / 1000 = 124 kWh.

**Common errors:** confusing lumen and lux (flux vs flux per area); forgetting that the cosine law needs the angle from the normal; using the lamp wattage instead of lumens in the lumen method; ignoring UF/MF (the result under-designs the scheme).

> **🧠 Mnemonic — Photometric quantities and units**
> **F-I-E-L**
> F - Flux: lumen
> I - Intensity: candela
> E - Illuminance: lux
> L - Luminance: cd/m^2
> *Why it sticks:* "Fine Indian Electric Lamps" - flux, intensity, illuminance, luminance, matched with lumen, candela, lux, cd/m^2.

> **🧠 Mnemonic — Laws of illumination**
> **Inverse square, Cosine**
> I - E = I / d^2 (perpendicular surface)
> C - E = I cos theta / d^2 (tilted surface)
> *Why it sticks:* "Square the distance, cosine the angle" - distance goes down in the denominator, the angle in the numerator.

> **🧠 Mnemonic — Lamp efficiency ladder**
> **I-H-F-C-L**
> I - Incandescent (lowest)
> H - Halogen
> F - Fluorescent
> C - CFL
> L - LED (best)
> *Why it sticks:* "I Hate Frying Charcoal Lamps" - from hot, wasteful lamps to cool, efficient LED.

> **🧠 Mnemonic — Lumen method factors**
> **E A / F UF MF**
> E - Required lux
> A - Area
> F - Lumens per lamp
> UF - Utilisation factor
> MF - Maintenance factor
> *Why it sticks:* "Every Area needs Fixtures; Use Factors Mindfully" - E x A on top, the rest below.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Resistor colour code | B B ROY of Great Britain had a Very Good Wife | B - Black 0; B - Brown 1; R - Red 2; O - Orange 3; Y - Yellow 4; G - Green 5; B - Blue 6; V - Violet 7; G - Grey 8; W - White 9 |
| 2 | Ohm's law triangle (VIR) | V over I R | V - at the top: V = I x R; I - bottom left: I = V / R; R - bottom right: R = V / I |
| 3 | Power formulas (PIVR) | P = VI = I^2 R = V^2/R | P - power; V - volt; I - current; R - resistance |
| 4 | Phase relation in L and C | CIVIL | C - in a Capacitor ...; I - the current (I) comes before ...; V - ... the voltage (V): current leads; I - and in an Inductor ... current (I) comes after ...; L - ... V: voltage leads (L = inductor) |
| 5 | Reactances | L goes up with f, C goes down with f | X(L) = 2 pi f L - rises as frequency rises; X(C) = 1/(2 pi f C) - falls as frequency rises |
| 6 | Sine wave factors | 0.637, 0.707, 1.11, 1.414 | 0.637 - average / peak; 0.707 - RMS / peak; 1.11 - form factor (RMS / average); 1.414 - peak factor (peak / RMS) |
| 7 | Star and delta | Star: line = root3 x phase VOLTAGE; Delta: line = root3 x phase CURRENT | Star - V(L) = 1.732 V(ph), I(L) = I(ph); Delta - I(L) = 1.732 I(ph), V(L) = V(ph) |
| 8 | Types of internal wiring | C-C-B-C | C - Cleat; C - Casing and capping; B - Batten; C - Conduit |
| 9 | Protective devices | F-M-E | F - Fuse (melts); M - MCB (trips and resets); E - ELCB / RCCB (earth leakage) |
| 10 | Wire colours (Indian practice) | R-Y-B phases, Black neutral, Green earth | R - Red (phase); Y - Yellow (phase); B - Blue (phase); Black - neutral; Green - earth |
| 11 | Switch only the phase | P-S-F (Phase, Switch, Fuse) | P - Phase line; S - Switch in it; F - Fuse in it |
| 12 | Purposes of earthing | S-F-P-L | S - Safety from shock; F - Fault current flows to blow the fuse; P - Potential of the body kept at zero; L - Lightning and surge path |
| 13 | Methods of earthing | P-P-R-S-M | P - Plate; P - Pipe; R - Rod; S - Strip; M - Mat |
| 14 | Pit filling | S-C-S-C (salt, charcoal, layers) | S - Salt; C - Charcoal |
| 15 | Meter connections | A-S, V-P | A - Ammeter: Series; V - Voltmeter: Parallel; W - Wattmeter: both (current coil series, pressure coil parallel) |
| 16 | Three torques | D-C-D | D - Deflecting; C - Controlling; D - Damping |
| 17 | Instrument types by use | PMMC = DC, MI = AC/DC, Induction = AC energy | PMMC - DC only; MI - AC or DC; Induction - AC energy meter |
| 18 | First aid for shock | S-P-C-C (Switch off, Push away, Check, Call) | S - Switch off the supply; P - Push away with an insulator; C - Check breathing / pulse; C - CPR and Call for help |
| 19 | Shock current levels | 1 - 10 - 30 - 100 mA | 1 mA - perception; 10 mA - muscular grip (cannot let go); 30 mA - breathing trouble; 100 mA - heart fibrillation, may be fatal |
| 20 | Extinguisher for electrical fire | CO2 or DCP, never water | C - Carbon dioxide; D - Dry chemical powder |
| 21 | Primary vs secondary cells | P = Pitch away, S = Store again | Primary - non-rechargeable (dry cell); Secondary - rechargeable (lead-acid, Ni-Cd, Li-ion) |
| 22 | Lead-acid cell | PbO2 positive (brown), Pb negative (grey), dilute H2SO4 | P - Positive plate: lead peroxide; N - Negative plate: spongy lead; E - Electrolyte: dilute sulphuric acid |
| 23 | Cell voltages | 1.2 - 1.5 - 2 - 3.7 | 1.2 V - Ni-Cd / Ni-MH; 1.5 V - dry / alkaline; 2.0 V - lead-acid; 3.7 V - lithium-ion |
| 24 | Battery grouping | Series = Voltage adds; Parallel = capacity (Ah) adds | S - Series: V adds; P - Parallel: Ah adds |
| 25 | Photometric quantities and units | F-I-E-L | F - Flux: lumen; I - Intensity: candela; E - Illuminance: lux; L - Luminance: cd/m^2 |
| 26 | Laws of illumination | Inverse square, Cosine | I - E = I / d^2 (perpendicular surface); C - E = I cos theta / d^2 (tilted surface) |
| 27 | Lamp efficiency ladder | I-H-F-C-L | I - Incandescent (lowest); H - Halogen; F - Fluorescent; C - CFL; L - LED (best) |
| 28 | Lumen method factors | E A / F UF MF | E - Required lux; A - Area; F - Lumens per lamp; UF - Utilisation factor; MF - Maintenance factor |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/TN-Tamil-Nadu/TN_Class-11_Vocational.md` section 3.1 (trade name confirmed; scope list a reasoned reconstruction).
- Standard polytechnic / ITI-level texts on basic electrical engineering, electrical wiring and estimating; Indian Electricity Rules (general principles); Tamil Nadu Class 11 vocational textbook (contents page not retrieved).
