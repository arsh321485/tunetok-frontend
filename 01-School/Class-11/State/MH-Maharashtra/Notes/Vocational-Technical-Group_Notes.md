---
notes_for: school|MH|Class-11|Vocational
board: MSBSHSE (Maharashtra State Board), DVET
level: Class 11 / FYJC (Senior Secondary) - HSC Vocational
subject: Vocational Technical Group
textbook: MSBSHSE Syllabi for Standards XI and XII (vocational volume); no single named textbook confirmed
session: 2026-27
mnemonic_count: 33
last_written: 2026-10-12
---

# Maharashtra Class 11 (HSC Vocational) - Technical Group: Complete Study Notes
*Based on the syllabus in `../MH_Class-11_Vocational.md` 3.1 - Source: indicative content outlines (DVET / MSBSHSE vocational volume)*

## How to use these notes
Each course in the group is a `##` section; every sub-topic named in the parent syllabus has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and (where there is a list or sequence) a mnemonic. All mnemonics are collected in the Mnemonics Master List at the end.

> ⚠️ Unverified - the parent file gives only *indicative content outlines* (not verbatim syllabus units, no marks weightage) and does not say how content is split across Papers I-III. Headings follow the parent outline; depth is general textbook level. Check against the MSBSHSE vocational syllabus volume and your institution's practical journal.

---


## Course 1 - Electronic Technology


### 1.1 Electronic components and their testing

**Definition.** **Electronic components** are the basic parts (passive: resistor, capacitor, inductor; active: diode, transistor, IC) from which circuits are built; **testing** confirms each is healthy before use.

**Key facts**
1. Resistor: opposes current; value read from colour bands; unit ohm (Ω).
2. Capacitor: stores charge; unit farad (F), usually µF/nF/pF; electrolytic types are polarised.
3. Inductor: stores energy in a magnetic field; unit henry (H).
4. Multimeter tests: resistance in ohm range; diode in diode range (forward drop about 0.6-0.7 V silicon); continuity with buzzer.
5. Colour-band tolerance: gold 5%, silver 10%.

**Rules**
Resistor value = (digit1 digit2) × 10^multiplier Ω. Colour digits: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9.

**Worked example**
Bands yellow, violet, red, gold: 4, 7, ×10² → 4700 Ω = 4.7 kΩ, tolerance ±5%.

**Common errors**
Testing a resistor while it is still soldered in the circuit (parallel paths give a wrong reading); reversing an electrolytic capacitor; reading the colour code from the wrong end (tolerance band is the end-band set apart).

> **🧠 Mnemonic — Resistor colour code 0-9**
> **B.B. ROY of Great Britain had a Very Good Wife**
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
> *Why it sticks:* A single sentence in spectrum-like order gives the digits 0 to 9.


### 1.2 Soldering and PCB work

**Definition.** **Soldering** joins component leads to copper pads using a molten filler alloy (solder) below the melting point of the parts; a **PCB (printed circuit board)** is an insulating board carrying copper tracks that interconnect components.

**Key facts**
1. Traditional solder is tin-lead (commonly 60/40); lead-free alloys (tin-silver-copper) are now preferred.
2. Flux removes oxide so solder wets the joint; rosin-core solder wire contains flux.
3. A good joint is shiny and cone shaped; a dull, balled joint is a dry (cold) joint.
4. PCB types: single-sided, double-sided, multilayer.
5. Home fabrication: draw the layout, transfer, etch the unwanted copper (e.g. ferric chloride), drill, then solder.

**Worked example**
Steps for one joint: clean pad and lead, heat pad and lead together for 2-3 s, feed solder to the joint (not the iron tip), remove solder then iron, hold still until set.

**Common errors**
Applying solder to the iron instead of the joint; overheating and lifting the pad; moving the part while the joint cools (dry joint).


### 1.3 Semiconductor devices - diodes, rectifiers, filters, Zener, LED, photodiode

**Definition.** A **semiconductor diode** is a two-terminal p-n junction device that conducts mainly in one direction; a **rectifier** uses diodes to convert AC to pulsating DC.

**Key facts**
1. Forward bias: p to positive; silicon knee voltage about 0.7 V, germanium about 0.3 V.
2. Half-wave rectifier: one diode; full-wave: two diodes with centre-tap, or four in a bridge.
3. Filter: a capacitor across the load smooths ripple; ripple factor falls as C or R_L rises.
4. Zener diode works in reverse breakdown to hold a nearly constant voltage (voltage regulator).
5. LED emits light when forward biased; photodiode is reverse biased and its current rises with light.
6. Half-wave: V_dc = V_m/π, ripple factor 1.21; full-wave: V_dc = 2V_m/π, ripple factor 0.48.

**Rules**
V_rms (sine) = V_m/√2; PIV of bridge diode = V_m; PIV of centre-tap diode = 2V_m.

**Worked example**
Full-wave rectifier with V_m = 10 V: V_dc = 2 × 10 / π = 6.37 V.

**Common errors**
Connecting an LED without a series resistor; connecting a Zener forward-biased and expecting regulation; forgetting the two-diode voltage drop in a bridge (about 1.4 V for silicon).

> **🧠 Mnemonic — Diodes needed in rectifiers**
> **1-2-4**
> 1 — half-wave uses one diode
> 2 — centre-tap full-wave uses two diodes
> 4 — bridge full-wave uses four diodes
> *Why it sticks:* The digits rise as the circuits get more complete.


### 1.4 Bipolar and field-effect transistors and biasing

**Definition.** A **bipolar junction transistor (BJT)** is a three-layer (npn or pnp) current-controlled device with emitter, base and collector; a **FET** is a voltage-controlled device with source, gate and drain. **Biasing** sets the DC operating point.

**Key facts**
1. BJT: I_E = I_B + I_C.
2. Current gain α = I_C/I_E (slightly below 1); β = I_C/I_B (tens to hundreds); β = α/(1 - α).
3. Regions: cut-off (off switch), active (amplifier), saturation (on switch).
4. JFET and MOSFET have very high input impedance; MOSFET gate is insulated.
5. Common biasing methods: fixed bias, voltage-divider bias (most stable).

**Rules**
I_C = β I_B.

**Worked example**
I_B = 20 µA, β = 100: I_C = 100 × 20 µA = 2 mA; I_E = 2 + 0.02 = 2.02 mA.

**Common errors**
Confusing α with β; treating a BJT as voltage controlled and a FET as current controlled (reverse is true); omitting the base resistor.


### 1.5 Amplifiers and oscillators (introductory)

**Definition.** An **amplifier** increases the amplitude of a signal; an **oscillator** produces a periodic output without an input signal using positive feedback.

**Key facts**
1. Voltage gain A_v = V_out/V_in; in decibels = 20 log10(A_v).
2. Common-emitter amplifier gives a 180° phase shift.
3. Barkhausen criterion: loop gain Aβ = 1 and total phase shift 0° (or 360°).
4. Types: RC phase-shift, Wien bridge, LC (Hartley, Colpitts) oscillators.
5. LC oscillator frequency f = 1/(2π√(LC)).

**Rules**
f = 1/(2π√(LC)); Wien bridge f = 1/(2πRC).

**Worked example**
L = 1 mH, C = 0.1 µF: √(10⁻³ × 10⁻⁷) = 10⁻⁵; f = 1/(2π × 10⁻⁵) ≈ 15.9 kHz.

**Common errors**
Using μH/μF without converting to H/F; forgetting that an oscillator needs positive, not negative, feedback.


### 1.6 Number systems, Boolean algebra, logic gates and combinational circuits

**Definition.** **Digital electronics** processes two-level signals; **Boolean algebra** is the algebra of variables taking values 0 and 1; a **combinational circuit** has outputs depending only on present inputs.

**Key facts**
1. Number bases: binary 2, octal 8, decimal 10, hexadecimal 16.
2. Basic gates: AND, OR, NOT; derived: NAND, NOR, XOR, XNOR. NAND and NOR are universal gates.
3. De Morgan: (A·B)' = A' + B' and (A + B)' = A'·B'.
4. Half adder: Sum = A XOR B, Carry = A·B.
5. Other combinational circuits: full adder, multiplexer, decoder, encoder.

**Rules**
Decimal to binary: divide by 2 repeatedly and read remainders upward.

**Worked example**
45 = 32 + 8 + 4 + 1 = 101101₂. Half adder for A = 1, B = 1: Sum = 0, Carry = 1.

**Common errors**
Mistaking XOR (odd number of 1s) for OR; reading the remainders in the wrong order; forgetting the bubble means NOT.

> **🧠 Mnemonic — Gate outputs**
> **AND all, OR any, XOR odd**
> AND — output 1 only if all inputs 1
> OR — output 1 if any input is 1
> XOR — output 1 if an odd number of inputs are 1
> *Why it sticks:* Three short phrases cover three basic truth tables.


### 1.7 Measuring instruments - CRO, multimeter, function generator

**Definition.** **Measuring instruments** quantify electrical quantities: the **CRO** displays voltage waveforms against time, the **multimeter** measures V, I and R, and the **function generator** produces test signals.

**Key facts**
1. CRO controls: volts/div, time/div, trigger, focus, intensity.
2. Time period T = (divisions) × (time/div); frequency f = 1/T.
3. Peak-to-peak voltage = (divisions) × (volts/div).
4. Multimeter: voltmeter in parallel, ammeter in series; never measure resistance on a live circuit.
5. Function generator gives sine, square and triangular waves of adjustable frequency and amplitude.

**Rules**
f = 1/T.

**Worked example**
One cycle spans 4 div at 2 ms/div: T = 8 ms; f = 1/0.008 = 125 Hz.

**Common errors**
Placing an ammeter in parallel (short circuit); leaving the CRO on the wrong coupling (AC/DC) or probe ×10 factor ignored.


### 1.8 Power supplies

**Definition.** A **DC power supply** converts mains AC to a regulated DC voltage.

**Key facts**
1. Blocks: transformer, rectifier, filter, regulator.
2. Regulator ICs: 7805 gives +5 V, 7812 +12 V; 79xx series gives negative voltages.
3. Line regulation and load regulation measure stability.
4. SMPS (switch-mode power supply) is lighter and more efficient than a linear supply.
5. A fuse on the primary protects against over-current.

**Worked example**
Mains 230 V, transformer 12:1 step-down: secondary rms = 230/12 ≈ 19.2 V; peak ≈ 27 V, which is enough input for a 7812.

**Common errors**
Applying less than about 2-3 V more than the output voltage at a linear regulator input (regulator drops out); no heat sink on a loaded regulator.

> **🧠 Mnemonic — Linear supply blocks in order**
> **TRFR - Tall Ravi Fixes Radios**
> T — Transformer
> R — Rectifier
> F — Filter
> R — Regulator
> *Why it sticks:* The name of a repairman keeps the order of flow from mains to DC.


### 1.9 Consumer electronics servicing

**Definition.** **Servicing** is the systematic diagnosis and repair of appliances such as TVs, radios, chargers and audio systems.

**Key facts**
1. Fault finding sequence: symptom, visual inspection, power check, signal tracing, component testing, replacement, final test.
2. Common tools: multimeter, soldering station, desoldering pump, screwdrivers.
3. Use an isolation transformer when servicing mains-connected equipment.
4. Handle static-sensitive ICs with ESD precautions.
5. Record fault and repair on a job card.

**Worked example**
Dead radio: check fuse and mains cord, then the supply rails at the rectifier output, then the amplifier stage by signal tracing with a speaker/headphone.

**Common errors**
Replacing parts at random without measurement; unplugging live boards; ignoring the stored charge in large capacitors.

> **🧠 Mnemonic — Servicing steps**
> **SVPSTRF - See Visually, Power, Signal, Test, Replace, Final**
> S — Symptom
> V — Visual check
> P — Power check
> S — Signal trace
> T — Test components
> R — Replace
> F — Final test
> *Why it sticks:* Follow the order and the fault is found quicker.


### 1.10 Workshop practice

**Definition.** **Workshop practice** is hands-on use of tools, instruments and safety rules in the electronics laboratory.

**Key facts**
1. Common tools: cutter, nose pliers, wire stripper, tweezers, soldering iron (25-40 W for components), desoldering braid.
2. Keep the bench dry and tidy; switch off before touching circuits.
3. Use a fire extinguisher suitable for electrical fires (CO2).
4. Maintain a practical journal for every experiment.
5. Follow ESD and first-aid precautions.

**Worked example**
Build a regulated 5 V supply on a general-purpose board: place transformer, rectifier, filter capacitor and 7805, solder, test with a multimeter and record readings in the journal.

**Common errors**
Using a high-wattage iron on delicate parts; working on live circuits; not recording observations.


---

## Course 2 - Electrical Technology


### 2.1 Electrical safety and first aid

**Definition.** **Electrical safety** is the set of precautions that prevent shock, burns and fire from electrical systems; **first aid** is immediate help to a victim before medical care.

**Key facts**
1. Switch off the supply and pull the plug before any work.
2. Rescue: break contact with the live source using a dry insulator (wood, rubber); never touch the victim directly.
3. Check breathing; give CPR if trained.
4. Use CO2 or dry-powder extinguishers on electrical fires; never water.
5. Use insulated tools, rubber mats and earthing.

**Worked example**
A person is stuck to a live wire: switch off the main, push them clear with a dry wooden stick, check breathing, call emergency help (112).

**Common errors**
Touching the victim before the supply is off; using water on an electrical fire.

> **🧠 Mnemonic — Rescue steps**
> **SAFE**
> S — Switch off the supply
> A — Avoid touching with bare hands
> F — Free the victim with an insulator
> E — Emergency help and CPR
> *Why it sticks:* Four letters give a fast routine.


### 2.2 Conductors, insulators and cables

**Definition.** A **conductor** has many free electrons (low resistance); an **insulator** has very few; a **cable** is insulated conductor(s) in a protective sheath.

**Key facts**
1. Common conductors: copper, aluminium; insulators: PVC, rubber, porcelain.
2. Resistivity (Ω·m): copper about 1.7 × 10⁻⁸, aluminium about 2.8 × 10⁻⁸.
3. Cable types: PVC-insulated, XLPE, armoured, flexible, coaxial.
4. Cable size is chosen by current-carrying capacity and voltage drop.
5. Stranded wire is flexible, solid wire is rigid.

**Rules**
R = ρ l / A (ρ = resistivity, l = length, A = cross-sectional area).

**Worked example**
Copper wire l = 100 m, A = 1.5 mm² = 1.5 × 10⁻⁶ m²: R = 1.7 × 10⁻⁸ × 100 / 1.5 × 10⁻⁶ ≈ 1.13 Ω.

**Common errors**
Forgetting to convert mm² to m²; assuming doubling the diameter doubles the area (it quadruples it).


### 2.3 DC circuits, Ohm's and Kirchhoff's laws

**Definition.** **Ohm's law** states that at constant temperature the current through a conductor is proportional to the potential difference across it (V = IR).

**Key facts**
1. Series: R_total = R1 + R2 + ...; same current.
2. Parallel: 1/R_total = 1/R1 + 1/R2 + ...; same voltage.
3. KCL: sum of currents entering a junction equals the sum leaving.
4. KVL: algebraic sum of voltages around a closed loop is zero.
5. Power P = VI = I²R = V²/R (watt).

**Rules**
V = IR; P = VI.

**Worked example**
6 Ω and 3 Ω in parallel: R = (6 × 3)/(6 + 3) = 2 Ω. On 12 V: I = 12/2 = 6 A; P = 12 × 6 = 72 W.

**Common errors**
Adding resistances directly in parallel; sign mistakes in KVL; using the wrong units (mA vs A).


### 2.4 Magnetism and electromagnetism

**Definition.** **Electromagnetism** is the production of a magnetic field by electric current and the production of emf by changing flux.

**Key facts**
1. Unit of flux: weber; flux density: tesla (Wb/m²).
2. Faraday's law: e = -N dΦ/dt; Lenz's law: induced emf opposes the cause.
3. Force on a conductor F = B I l (perpendicular).
4. Fleming's left-hand rule (motor), right-hand rule (generator).
5. Electromagnet strength increases with turns and current and with a soft-iron core.

**Rules**
F = B I l; e = N ΔΦ/Δt.

**Worked example**
B = 0.5 T, I = 10 A, l = 0.2 m: F = 0.5 × 10 × 0.2 = 1 N.

**Common errors**
Using the left-hand rule for generators; ignoring the sign (Lenz) in the induced emf.

> **🧠 Mnemonic — Fleming's rule fingers**
> **FBI (left hand)**
> F — Thumb: Force (motion)
> B — First finger: magnetic field (B)
> I — Second finger: current (I)
> *Why it sticks:* FBI is easy to recall; the right-hand rule uses the same fingers for a generator (thumb = motion, second finger = induced current).


### 2.5 AC fundamentals - single-phase and three-phase, power factor

**Definition.** **Alternating current** reverses direction periodically; a **single-phase** supply has one sinusoidal voltage; **three-phase** has three voltages 120° apart. **Power factor** is cos φ, the ratio of true power to apparent power.

**Key facts**
1. Indian supply frequency 50 Hz; T = 1/f = 20 ms.
2. V_rms = V_m/√2 = 0.707 V_m.
3. Star connection: V_L = √3 V_ph, I_L = I_ph; delta: V_L = V_ph, I_L = √3 I_ph.
4. Three-phase power P = √3 V_L I_L cos φ.
5. Single-phase P = V I cos φ; power factor = P/(V I).

**Rules**
Inductive load: current lags voltage; capacitive: current leads.

**Worked example**
230 V, 10 A, pf 0.8: P = 230 × 10 × 0.8 = 1840 W. Star with V_ph = 230 V: V_L = 230 × 1.732 ≈ 398 V (nominal 400-415 V supply).

**Common errors**
Using peak instead of rms; assuming power factor > 1; mixing star and delta formulas.

> **🧠 Mnemonic — Phase relation in L and C**
> **ELI the ICE man**
> E — voltage (emf)
> L — in an inductor
> I — current: E leads I (ELI)
> I — current
> C — in a capacitor
> E — voltage: I leads E (ICE)
> *Why it sticks:* The name of a man links the two leading/lagging rules.


### 2.6 Domestic and industrial wiring, earthing, protective devices

**Definition.** **Wiring** is the arrangement of cables and accessories that distributes power; **earthing** connects non-current-carrying metal to ground; **protective devices** disconnect a faulty circuit.

**Key facts**
1. Wiring systems: cleat, batten, casing-and-capping, conduit (surface or concealed).
2. Domestic colours: red (phase), black (neutral), green (earth) in older practice.
3. Earthing methods: plate and pipe earthing.
4. Protective devices: fuse, MCB, ELCB/RCCB (30 mA type protects people).
5. Switches go on the phase wire; two-way switching controls a lamp from two places.

**Worked example**
Draw a one-lamp, one-socket circuit: phase to a switch then lamp, neutral straight to lamp; socket 3-pin with earth to the body.

**Common errors**
Fusing the neutral instead of the phase; skipping earthing on metal appliances; overloading a circuit beyond cable rating.

> **🧠 Mnemonic — Protective devices**
> **FMER - Fuse, MCB, ELCB/RCCB**
> F — Fuse
> M — MCB
> E — ELCB
> R — RCCB
> *Why it sticks:* All four trip on fault; each protects against a different hazard.


### 2.7 Electrical machines - transformer, DC machines, induction motor (introductory)

**Definition.** A **transformer** transfers AC energy between circuits by mutual induction; a **DC machine** converts between electrical and mechanical energy; an **induction motor** runs on AC from an induced rotor current.

**Key facts**
1. Transformer: E1/E2 = N1/N2 = V1/V2 = I2/I1 (ideal).
2. EMF equation: E = 4.44 f N Φ_m.
3. DC machine parts: yoke, poles, armature, commutator, brushes.
4. Synchronous speed N_s = 120 f / P; slip s = (N_s - N)/N_s.
5. Three-phase squirrel-cage motor is the common industrial motor.

**Rules**
N_s = 120f/P; s = (N_s - N)/N_s.

**Worked example**
Transformer 230/23 V, primary 1000 turns: secondary = 100 turns. 4-pole motor on 50 Hz: N_s = 120 × 50/4 = 1500 rpm; at 1440 rpm slip = 60/1500 = 4%.

**Common errors**
Applying DC to a transformer; assuming an induction motor runs at synchronous speed (slip must be > 0).


### 2.8 Illumination

**Definition.** **Illumination** is the science of lighting; **luminous flux** (lumen) is light power, **illuminance** is flux per unit area (lux).

**Key facts**
1. 1 lux = 1 lumen/m².
2. Sources: incandescent, fluorescent tube, CFL, LED (LED most efficient).
3. Luminous efficacy = lumen/watt.
4. Inverse-square law: E = I/d² for a point source on a perpendicular surface.
5. Good lighting avoids glare and flicker.

**Rules**
E = I/d² (lux, with I in candela and d in metres).

**Worked example**
Source of 400 cd at 4 m: E = 400/16 = 25 lux.

**Common errors**
Mixing up lumen and lux; applying the inverse-square law to long tube sources.


### 2.9 Batteries

**Definition.** A **battery** converts chemical energy to electrical energy; **primary** cells are non-rechargeable, **secondary** cells are rechargeable.

**Key facts**
1. Lead-acid cell gives about 2 V; a 12 V battery has 6 cells.
2. Capacity is rated in ampere-hours (Ah).
3. Electrolyte of lead-acid: dilute sulphuric acid; specific gravity about 1.25-1.28 when charged.
4. Other types: Ni-Cd, Li-ion, dry cell.
5. Charging: always in a ventilated area (hydrogen evolves).

**Rules**
Back-up time ≈ capacity (Ah) / load current (A).

**Worked example**
12 V, 100 Ah battery on a 5 A load: about 20 hours (ideal).

**Common errors**
Topping up with acid instead of distilled water; deep discharging lead-acid batteries.


### 2.10 Electrical measuring instruments

**Definition.** **Measuring instruments** indicate or record electrical quantities.

**Key facts**
1. Ammeter: in series; voltmeter: in parallel; wattmeter: measures real power.
2. Energy meter measures kWh; 1 unit = 1 kWh.
3. Megger (insulation tester) measures high resistance.
4. Moving-coil instruments are for DC; moving-iron suits AC and DC.
5. Clamp meter measures current without breaking the circuit.

**Rules**
Energy (kWh) = power (kW) × time (h).

**Worked example**
A 1500 W heater for 2 h = 3 kWh = 3 units.

**Common errors**
Connecting a voltmeter in series; ignoring range selection.


### 2.11 Workshop practice and wiring estimation

**Definition.** **Wiring estimation** is the list of materials and costs required for an installation; **workshop practice** is the practical skills used to execute it.

**Key facts**
1. Steps: draw the layout, list points (lights, fans, sockets), calculate load, choose wire size and protection, list materials, add labour and contingency.
2. Common tools: pliers, wire stripper, tester, hammer, drill.
3. Joints: twist, married, western union.
4. Test for continuity and insulation before energising.
5. Provide a spare 10-20% capacity (typical practice).

**Worked example**
Room with 4 lights (40 W), 2 fans (60 W), 1 socket (100 W): load = 160 + 120 + 100 = 380 W; at 230 V current = 1.65 A.

**Common errors**
Ignoring labour and wastage in the estimate; under-sizing the wire.


---

## Course 3 - Mechanical Technology


### 3.1 Engineering materials and their properties

**Definition.** **Engineering materials** are metals, alloys and non-metals used to make components; their **properties** decide where they are used.

**Key facts**
1. Ferrous: cast iron (2-4% C), mild steel (about 0.15-0.30% C), high-carbon steel; non-ferrous: copper, aluminium, brass (Cu + Zn), bronze (Cu + Sn).
2. Strength: resists load; hardness: resists scratching; ductility: drawn into wires; malleability: beaten into sheets; toughness: absorbs impact; elasticity: regains shape.
3. Cast iron is brittle but good in compression; mild steel is ductile.
4. Alloying improves strength or corrosion resistance (stainless steel adds chromium).

**Worked example**
A wire must be drawn from a metal: choose a ductile material such as copper or mild steel.

**Common errors**
Confusing hardness with toughness; confusing brass and bronze.

> **🧠 Mnemonic — Mechanical properties**
> **Some Hungry Dogs Maul Tiny Elephants**
> S — Strength
> H — Hardness
> D — Ductility
> M — Malleability
> T — Toughness
> E — Elasticity
> *Why it sticks:* A funny image keeps six properties in order.


### 3.2 Workshop practice - fitting, turning, welding, sheet-metal, carpentry, forging

**Definition.** **Workshop practice** is the hands-on shaping and joining of materials using the shop trades.

**Key facts**
1. Fitting: marking, sawing, filing, drilling, tapping; tools include hacksaw, files, scriber, try square, surface plate.
2. Turning on a lathe: facing, plain turning, taper turning, threading, knurling, parting.
3. Welding: arc welding (electrode, current) and gas welding (oxy-acetylene; neutral flame for steel).
4. Sheet metal: shearing, bending, riveting, seaming.
5. Carpentry joints: lap, mortise-and-tenon, dovetail, butt; forging: heating, upsetting, drawing down, bending.

**Worked example**
Making a square from a flat: mark with scriber and try-square, saw 1 mm outside the line, file to line, check with a try-square.

**Common errors**
Wearing no eye protection during grinding or welding; filing without a handle; wrong flame type for the metal.

> **🧠 Mnemonic — Lathe operations**
> **FP TTK PB**
> F — Facing
> P — Plain turning
> T — Taper turning
> T — Threading
> K — Knurling
> P — Parting
> B — Boring
> *Why it sticks:* Read the letters in the order of a typical job.


### 3.3 Engineering drawing - orthographic and isometric projection, sectioning, dimensioning

**Definition.** **Engineering drawing** is the standard language to describe objects: **orthographic projection** shows views on perpendicular planes, **isometric** shows one pictorial view, a **section** shows hidden interior and **dimensions** give sizes.

**Key facts**
1. First-angle projection is used in India: front view, with top view below and left-side view on the right.
2. Isometric: axes 30° to the horizontal; isometric scale = 0.816.
3. Section hatching lines at 45°, thin, equally spaced.
4. Line types: continuous thick (visible), continuous thin (dimension), dashed (hidden), chain thin (centre).
5. Dimensioning: avoid duplication, place outside the view, units in mm.

**Worked example**
A 50 mm cube in isometric: true drawing uses 50 × 0.816 = 40.8 mm edges; if isometric length is used, edges equal 50 mm.

**Common errors**
Mixing first- and third-angle symbols; hatching direction changing within one part; repeated dimensions.

> **🧠 Mnemonic — Line types**
> **CHD - Continuous visible, Hidden dashed, Dimension thin**
> C — Continuous thick for visible edges
> H — Hidden dashed
> D — Dimension thin
> C — Centre chain thin
> *Why it sticks:* Four lines for four jobs.


### 3.4 Measurement and metrology - vernier, micrometer, gauges

**Definition.** **Metrology** is the science of measurement; instruments include the vernier caliper, micrometer and gauges.

**Key facts**
1. Vernier least count = value of one main-scale division / number of vernier divisions, e.g. 1 mm / 50 = 0.02 mm.
2. Micrometer least count = pitch / thimble divisions = 0.5 mm / 50 = 0.01 mm.
3. Gauges: go/no-go, slip (gauge blocks), feeler, radius.
4. Calibrate and check zero error before measuring.
5. Metrology terms: accuracy, precision, tolerance.

**Rules**
Reading = main scale + (vernier division × least count) ± zero error.

**Worked example**
Vernier: main scale 12 mm, 18th division coincides, LC 0.02 mm: 12 + 18 × 0.02 = 12.36 mm. Micrometer: sleeve 7.5 mm, thimble 28: 7.5 + 0.28 = 7.78 mm.

**Common errors**
Ignoring zero error; reading the half-millimetre mark on a micrometer wrongly.


### 3.5 Machine tools - lathe, drilling, shaping, milling

**Definition.** A **machine tool** is a powered tool that removes metal to shape a workpiece.

**Key facts**
1. Lathe: workpiece rotates, tool is fixed; cutting speed V = πDN/1000 m/min.
2. Drilling: rotating drill makes holes; drill press.
3. Shaper: reciprocating ram carries a single-point tool across a stationary job to make flat surfaces.
4. Milling: rotating multi-tooth cutter, job fed against it; slab, face and end milling.
5. Coolant reduces heat and wear.

**Rules**
V = πDN/1000 (D in mm, N in rpm).

**Worked example**
D = 50 mm, N = 400 rpm: V = 3.1416 × 50 × 400/1000 = 62.8 m/min.

**Common errors**
Using radius instead of diameter in V; running at one speed for all materials.


### 3.6 Heat treatment

**Definition.** **Heat treatment** is controlled heating and cooling of a metal to alter its properties.

**Key facts**
1. Annealing: soften, furnace cooling.
2. Normalising: refine grain, air cooling.
3. Hardening: heat above critical temperature and quench.
4. Tempering: reheat hardened steel below critical temperature to reduce brittleness.
5. Case hardening: hard surface and soft core.

**Worked example**
A hardened chisel is too brittle: temper it so that it keeps hardness yet gains toughness.

**Common errors**
Quenching without tempering; confusing annealing with normalising.

> **🧠 Mnemonic — Heat treatments**
> **A-N-H-T-C**
> A — Annealing (soften)
> N — Normalising (air cool)
> H — Hardening (quench)
> T — Tempering (relieve brittleness)
> C — Case hardening (hard surface)
> *Why it sticks:* Reads as an alphabet-like list.


### 3.7 Power transmission elements

**Definition.** **Power transmission elements** carry motion and power from one shaft to another.

**Key facts**
1. Belts (flat, V), chains, gears, ropes, couplings, clutches, keys.
2. Belt drives: N1 D1 = N2 D2 (no slip).
3. Gear drives: N1/N2 = T2/T1, positive drive.
4. Gear types: spur, helical, bevel, worm.
5. Keys prevent relative rotation of shaft and hub.

**Rules**
N1 D1 = N2 D2; N1 T1 = N2 T2.

**Worked example**
Driver D1 = 200 mm at 1200 rpm drives D2 = 400 mm: N2 = 200 × 1200/400 = 600 rpm.

**Common errors**
Using speed ratio upside down; ignoring belt slip when precision is needed.


### 3.8 Basic thermodynamics and IC engines (introductory)

**Definition.** **Thermodynamics** studies heat and work; an **IC engine** burns fuel inside the cylinder.

**Key facts**
1. First law: Q = ΔU + W.
2. Four-stroke cycle: suction, compression, power, exhaust; one power stroke per two revolutions.
3. Two-stroke gives one power stroke per revolution.
4. Petrol engine: spark ignition (Otto); diesel: compression ignition.
5. Compression ratio r = (V_s + V_c)/V_c.

**Rules**
r = (V_s + V_c)/V_c.

**Worked example**
V_s = 500 cc, V_c = 50 cc: r = 550/50 = 11.

**Common errors**
Confusing the strokes order; saying diesel uses a spark plug.

> **🧠 Mnemonic — Four-stroke order**
> **Suck, Squeeze, Bang, Blow**
> S — Suction (intake)
> S — Squeeze (compression)
> B — Bang (power)
> B — Blow (exhaust)
> *Why it sticks:* Four action words, one per stroke.


### 3.9 Estimation and costing

**Definition.** **Estimating** is predicting the cost of a job; **costing** records actual cost.

**Key facts**
1. Cost = material + labour + overhead.
2. Selling price = cost + profit.
3. Overhead covers rent, power, depreciation.
4. Include scrap allowance in material cost.
5. Prepare a bill of materials.

**Rules**
Selling price = total cost × (1 + profit %).

**Worked example**
Material ₹800, labour ₹300, overhead ₹100: cost ₹1200; at 10% profit price = ₹1320.

**Common errors**
Leaving overheads out; adding profit to material only.


---

## Course 4 - Automobile Technology


### 4.1 Automobile fundamentals and vehicle layout

**Definition.** An **automobile** is a self-propelled road vehicle; **layout** is how engine, transmission and drive axle are arranged.

**Key facts**
1. Main units: chassis, body, engine, transmission, suspension, steering, brakes, electrical system.
2. Layouts: front-engine rear-drive, front-engine front-drive, rear-engine, four-wheel drive.
3. Classification: by fuel (petrol, diesel, CNG, electric), by use (LMV, HMV, two-wheeler).
4. Chassis supports all mechanical units.

**Worked example**
A hatchback with transverse engine driving front wheels is a front-engine front-drive layout.

**Common errors**
Confusing chassis and body.

> **🧠 Mnemonic — Power flow through the vehicle**
> **Every Child Gets Plenty Dessert And Waffles**
> E — Engine
> C — Clutch
> G — Gearbox
> P — Propeller shaft
> D — Differential
> A — Axle
> W — Wheels
> *Why it sticks:* A sentence keeps the order of power flow in a rear-drive vehicle.


### 4.2 The IC engine - two-stroke and four-stroke, petrol and diesel cycles, components

**Definition.** An **IC engine** converts the chemical energy of fuel into mechanical work inside the cylinder.

**Key facts**
1. Four-stroke: suction, compression, power, exhaust (two revolutions); two-stroke: one power stroke per revolution.
2. Petrol (Otto): spark ignition, compression ratio about 6-10; diesel: compression ignition, about 15-22.
3. Components: cylinder block, head, piston, rings, connecting rod, crankshaft, camshaft, valves, flywheel.
4. Swept volume per cylinder = (π/4) d² L.

**Rules**
Swept volume = (π/4) d² L × cylinders.

**Worked example**
d = 70 mm, L = 80 mm, 1 cylinder: (π/4) × 4900 × 80 = 307,876 mm³ ≈ 308 cc.

**Common errors**
Saying a diesel engine has a spark plug; mixing up the cycle names.

> **🧠 Mnemonic — Four strokes**
> **Suck, Squeeze, Bang, Blow**
> S — Suction
> S — Squeeze (compression)
> B — Bang (power)
> B — Blow (exhaust)
> *Why it sticks:* Four verbs for four strokes.


### 4.3 Fuel supply, ignition, cooling and lubrication systems

**Definition.** These are the supporting engine systems that supply fuel, ignite it, control temperature and reduce friction.

**Key facts**
1. Petrol fuel: tank, pump, filter, carburettor or MPFI injector.
2. Diesel fuel: tank, lift pump, filter, injection pump, injector.
3. Ignition (petrol): battery/coil or CDI to spark plug.
4. Cooling: water cooling (radiator, pump, thermostat) or air cooling (fins).
5. Lubrication: splash, pressure, combined; oil also cools and cleans.

**Worked example**
Engine overheating: check coolant level, thermostat, radiator blockage, water pump belt.

**Common errors**
Using water instead of coolant (rust); running the engine with low oil.

> **🧠 Mnemonic — Diesel fuel path**
> **TLFPI - Tank, Lift pump, Filter, Pump, Injector**
> T — Tank
> L — Lift pump
> F — Filter
> P — Injection pump
> I — Injector
> *Why it sticks:* Follow fuel from the tank to the cylinder.


### 4.4 The transmission system - clutch, gearbox, differential, propeller shaft

**Definition.** The **transmission** carries power from the engine to the wheels and changes speed and torque.

**Key facts**
1. Clutch: friction type, engages or disengages engine from gearbox.
2. Gearbox: sliding-mesh, constant-mesh, synchromesh.
3. Propeller shaft with universal joints connects the gearbox to the rear axle.
4. Differential lets the wheels turn at different speeds on a curve.
5. Final drive reduces speed.

**Worked example**
Cornering: outer wheel travels farther so it must rotate faster; the differential allows this.

**Common errors**
Thinking the clutch is used to change speed continuously; riding the clutch.

> **🧠 Mnemonic — Transmission order**
> **Clutch to Wheels: C G P D A**
> C — Clutch
> G — Gearbox
> P — Propeller shaft
> D — Differential
> A — Axle
> *Why it sticks:* Initial letters give the sequence.


### 4.5 Steering, suspension and braking systems

**Definition.** These systems control the direction, ride comfort and stopping of a vehicle.

**Key facts**
1. Steering: rack-and-pinion, recirculating-ball; Ackermann geometry avoids tyre scrub.
2. Suspension: leaf spring, coil spring, shock absorber (damper).
3. Brakes: drum and disc; hydraulic brakes use brake fluid and Pascal's law.
4. ABS prevents wheel lock.
5. Brake fluid is hygroscopic and should be changed periodically.

**Worked example**
Spongy brake pedal: air in the hydraulic line, so bleed the brakes.

**Common errors**
Mixing mineral oil with brake fluid; ignoring worn pads.

> **🧠 Mnemonic — Brake components**
> **M-P-C-D - Master cylinder, Pipe, Caliper/wheel cylinder, Disc/drum**
> M — Master cylinder
> P — Pipeline
> C — Caliper/wheel cylinder
> D — Disc or drum
> *Why it sticks:* Follows the hydraulic force from pedal to wheel.


### 4.6 Wheels and tyres

**Definition.** A **wheel** carries the vehicle on the road; a **tyre** gives grip and cushioning.

**Key facts**
1. Tyre types: radial, cross-ply, tubeless.
2. Tyre marking 185/65 R15: width 185 mm, aspect ratio 65%, radial, rim diameter 15 inch.
3. Wheel alignment: camber, caster, toe-in.
4. Rotate tyres and keep pressure per manual.
5. Tread depth must not be below the legal limit.

**Worked example**
Tyre 195/55 R16: section height = 55% of 195 = 107.25 mm.

**Common errors**
Over-inflation for 'better mileage'; mixing radial and cross-ply tyres on one axle.

> **🧠 Mnemonic — Wheel alignment angles**
> **CCT - Camber, Caster, Toe**
> C — Camber
> C — Caster
> T — Toe
> *Why it sticks:* Three letters for three settings.


### 4.7 The automotive electrical system - battery, starter, alternator, lighting

**Definition.** The **electrical system** stores, generates and uses electricity in the vehicle.

**Key facts**
1. Battery: 12 V lead-acid; six cells at about 2.1 V each.
2. Starter motor: DC series motor with a pinion engaging the flywheel.
3. Alternator: generates AC, converted by diodes to DC for charging.
4. Lighting: headlamps, tail lamps, indicators; fuses protect circuits.
5. Voltage regulator limits alternator output (around 14 V).

**Worked example**
Battery warning light stays on: alternator not charging; check belt, wiring and regulator.

**Common errors**
Reversing battery terminals; disconnecting the battery with the engine running.

> **🧠 Mnemonic — Electrical units**
> **BSAL**
> B — Battery
> S — Starter
> A — Alternator
> L — Lighting
> *Why it sticks:* Four blocks that start, power and light the car.


### 4.8 Servicing, maintenance and workshop practice

**Definition.** **Maintenance** keeps a vehicle reliable; **servicing** is its scheduled upkeep.

**Key facts**
1. Types: routine, preventive, breakdown.
2. Oil and filter changes at manufacturer-specified intervals.
3. Use jacks and stands; chock the wheels.
4. Keep waste oil and coolant out of drains.
5. Maintain a job card and service history.

**Worked example**
Tick off a periodic service checklist: engine oil, filters, brake fluid, tyre pressure, lights, battery.

**Common errors**
Working under a car supported by a jack alone; mixing coolant types.

> **🧠 Mnemonic — Basic service check**
> **FLOWBATS - Fluids, Lights, Oil, Wheels, Battery, Air, Tyres, Steering**
> F — Fluids
> L — Lights
> O — Oil
> W — Wheels
> B — Brakes/Battery
> A — Air filter
> T — Tyres
> S — Steering
> *Why it sticks:* A pre-trip check list in alphabet-style order.


### 4.9 Motor-vehicle rules and safety

**Definition.** These are legal and safety requirements for owning and driving a vehicle; in India they come from the **Motor Vehicles Act, 1988**.

**Key facts**
1. A driving licence is mandatory; vehicle must have a registration certificate (RC).
2. Third-party insurance is compulsory.
3. PUC (pollution under control) certificate is required.
4. Seat belts and helmets are required by law.
5. Speed limits and traffic signs must be followed.

**Worked example**
Documents to carry: licence, RC, insurance, PUC.

**Common errors**
Driving with an expired PUC or insurance; not wearing a helmet.

> **🧠 Mnemonic — Documents to carry**
> **LRIP**
> L — Licence
> R — RC
> I — Insurance
> P — PUC
> *Why it sticks:* Each initial is one document.


---

## Course 5 - Construction Technology


### 5.1 Building materials - cement, aggregates, bricks, timber, steel, concrete

**Definition.** **Building materials** are the substances used in construction; their quality governs strength and durability.

**Key facts**
1. Cement: Ordinary Portland Cement in grades 33, 43 and 53 (IS).
2. Aggregates: coarse (> 4.75 mm) and fine (sand).
3. Standard modular brick size 19 × 9 × 9 cm (nominal 20 × 10 × 10 cm with mortar).
4. Timber: seasoned before use; steel: mild-steel and TMT bars for reinforcement.
5. Concrete = cement + sand + coarse aggregate + water.

**Worked example**
Choosing for a footing: OPC 43/53, clean sand and angular aggregate, graded reinforcement.

**Common errors**
Using unseasoned timber; using sea sand without washing (salts).

> **🧠 Mnemonic — Concrete ingredients**
> **CSAW**
> C — Cement
> S — Sand
> A — Aggregate
> W — Water
> *Why it sticks:* Four ingredients in one word.


### 5.2 Building drawing and plan reading

**Definition.** A **building drawing** shows plan, elevation and section of a building; **plan reading** is interpreting them.

**Key facts**
1. Plan: horizontal section looking down; elevation: external view; section: vertical cut.
2. Common scales: 1:100 for plans, 1:50 for sections.
3. Symbols for doors, windows, walls.
4. Line types and conventions follow BIS standards.

**Worked example**
A room 4 m × 3 m on scale 1:100 is drawn 40 mm × 30 mm.

**Common errors**
Forgetting to use the scale; mixing plan and elevation.

> **🧠 Mnemonic — Three drawings**
> **PES**
> P — Plan
> E — Elevation
> S — Section
> *Why it sticks:* Three letters for three drawings.


### 5.3 Surveying - chain, compass, levelling, theodolite (introductory)

**Definition.** **Surveying** is measuring and mapping positions and elevations on the ground.

**Key facts**
1. Chain survey: linear measurement; metric chains of 20 m (100 links) and 30 m.
2. Compass survey: measures bearings.
3. Levelling: HI = RL of BM + BS; RL = HI - FS.
4. Theodolite measures horizontal and vertical angles.

**Rules**
HI = RL + BS; RL = HI - FS.

**Worked example**
BM RL = 100.000 m; BS = 1.500 m; HI = 101.500; FS = 2.100 m: RL = 99.400 m.

**Common errors**
Using FS in place of BS in HI; skipping instrument adjustment.

> **🧠 Mnemonic — Levelling arithmetic**
> **Back Plus, Fore Minus**
> B — Back sight added to RL gives HI
> F — Fore sight subtracted from HI gives RL
> *Why it sticks:* Two short words fix the sign convention.


### 5.4 Building components - foundation, walls, floors, roofs, doors and windows

**Definition.** These are the structural and finishing parts that make up a building.

**Key facts**
1. Foundation transfers load to soil: shallow (strip, isolated) or deep (pile).
2. Walls: load-bearing brick masonry, English or Flemish bond.
3. Floors: mosaic, tiles, concrete.
4. Roofs: flat RCC or pitched.
5. Doors and windows give access and light.

**Worked example**
Order of construction: foundation, plinth, walls, lintel, roof.

**Common errors**
Insufficient depth of foundation; mixing bonds.

> **🧠 Mnemonic — Parts from bottom up**
> **Fine Plans Win Fair Rewards**
> F — Foundation
> P — Plinth
> W — Walls
> F — Floors
> R — Roof
> *Why it sticks:* Order of building, ground to sky.


### 5.5 Masonry, plastering and finishing

**Definition.** **Masonry** is building with bricks or stone; **plastering** coats surfaces; **finishing** includes painting and flooring.

**Key facts**
1. Mortar commonly 1:6 cement-sand for brick work.
2. English bond: alternate courses of headers and stretchers.
3. Wall plaster thickness about 12 mm.
4. Paint types: distemper, emulsion, enamel.
5. Curing keeps plaster moist for several days.

**Worked example**
Brick wall: lay a header course then a stretcher course for English bond.

**Common errors**
Using vertical joints that line up (perpend vertical not staggered).


### 5.6 Concrete technology and testing

**Definition.** **Concrete technology** covers mixing, placing and curing; **testing** checks workability and strength.

**Key facts**
1. Grade M20 = 1 : 1.5 : 3; M15 = 1 : 2 : 4; grade = characteristic strength in N/mm² at 28 days.
2. Slump test measures workability; cube test (150 mm cubes) measures strength.
3. Water-cement ratio governs strength.
4. Curing for at least 7 days (28 days preferred).

**Worked example**
M20 means 20 N/mm² characteristic compressive strength at 28 days.

**Common errors**
Adding extra water for easy placing; testing cubes before 28 days and quoting that as grade.

> **🧠 Mnemonic — M-grade ratios**
> **M20 = 1:1.5:3**
> M — Mix
> 20 — N/mm² at 28 days
> 1 — cement
> 1.5 — sand
> 3 — aggregate
> *Why it sticks:* The ratio reads straight from the label.


### 5.7 Estimation and costing

**Definition.** **Estimation** is the calculation of quantities and cost of work before execution.

**Key facts**
1. Quantity = length × breadth × height.
2. Bricks per m³ about 500 for 19 cm bricks.
3. Methods: centre-line, long-wall short-wall.
4. Include contingency and overheads.

**Rules**
Volume of masonry = L × B × H.

**Worked example**
Wall 5 m × 0.23 m × 3 m = 3.45 m³; bricks ≈ 3.45 × 500 = 1725.

**Common errors**
Not deducting door/window openings.


### 5.8 Safety at construction sites

**Definition.** **Safety** is the practice of preventing accidents on site.

**Key facts**
1. PPE: helmet, boots, gloves, goggles, harness.
2. Scaffolding must be inspected.
3. Excavation shoring.
4. Fire safety and first aid.
5. Display warning signs.

**Worked example**
Working at height above 2 m needs a harness.

**Common errors**
Not wearing a helmet on site.

> **🧠 Mnemonic — PPE kit**
> **HBGGH**
> H — Helmet
> B — Boots
> G — Gloves
> G — Goggles
> H — Harness
> *Why it sticks:* One letter each.


### 5.9 Site practice

**Definition.** **Site practice** is the sequence of actual work done at the construction site.

**Key facts**
1. Setting out, excavation, foundation, DPC, superstructure, finishing.
2. Maintain a site diary and measurement book.
3. Check material quality on arrival.
4. Co-ordinate trades.
5. Supervise safety.

**Worked example**
Setting out a rectangular room uses the 3-4-5 triangle for a right angle.

**Common errors**
Ignoring DPC; casting concrete without checking formwork.


---

## Course 6 - Computer Technology

> See also `Information-Technology_Notes.md` (Commerce stream) for general IT basics.


### 6.1 Computer fundamentals and organisation

**Definition.** A **computer** is an electronic device that accepts data, processes it by stored instructions and gives output.

**Key facts**
1. Parts: input unit, CPU (ALU + control unit), memory, output unit.
2. Memory units: 1 KB = 1024 bytes; 1 MB = 1024 KB.
3. Hierarchy fast to slow: registers, cache, RAM, secondary storage.
4. Generations: valves, transistors, ICs, microprocessors, AI.

**Worked example**
Convert 2 MB to bytes: 2 × 1024 × 1024 = 2,097,152.

**Common errors**
Calling RAM permanent storage.

> **🧠 Mnemonic — Memory hierarchy**
> **Real Cats Run Slowly**
> R — Registers
> C — Cache
> R — RAM
> S — Secondary storage
> *Why it sticks:* Fastest to slowest.


### 6.2 Number systems and Boolean algebra

**Definition.** Number systems represent values in base 2, 8, 10 or 16; **Boolean algebra** works on 0/1.

**Key facts**
1. Binary conversion by repeated division by 2.
2. Hex digits A-F = 10-15.
3. Boolean laws: commutative, associative, distributive, De Morgan.
4. AND = ·, OR = +, NOT = '.

**Worked example**
1011₂ = 8 + 0 + 2 + 1 = 11; 2F₁₆ = 2 × 16 + 15 = 47.

**Common errors**
Reading the remainders downwards.


### 6.3 Digital logic and hardware components - motherboard, memory, storage, peripherals

**Definition.** These are the physical parts that make up a PC.

**Key facts**
1. Motherboard holds CPU, RAM slots, chipset and expansion slots.
2. RAM is volatile; ROM is non-volatile.
3. Storage: HDD, SSD, optical, USB.
4. Peripherals: keyboard, mouse, monitor, printer.
5. SMPS powers the system.

**Worked example**
Choose SSD for fast boot and HDD for cheap bulk storage.

**Common errors**
Confusing RAM and storage capacity.

> **🧠 Mnemonic — Hardware parts**
> **MCRSP**
> M — Motherboard
> C — CPU
> R — RAM
> S — Storage
> P — Power supply
> *Why it sticks:* Five core parts.


### 6.4 Assembly, installation and troubleshooting of a PC

**Definition.** **Assembly** is fitting the components together; **troubleshooting** is diagnosing faults.

**Key facts**
1. Use an anti-static wrist band.
2. Order: CPU, cooler, RAM on board, then board in cabinet, drives, power supply, cables.
3. POST beep codes indicate hardware faults.
4. Check power, cables and RAM first.
5. Install the OS from bootable media.

**Worked example**
No display: reseat RAM, check monitor cable, listen for beeps.

**Common errors**
Forcing parts; ESD.


### 6.5 Operating systems (Windows/Linux) and system administration basics

**Definition.** An **operating system** manages hardware and software.

**Key facts**
1. Functions: process, memory, file, device management.
2. Linux commands: ls, cd, pwd, mkdir, cp, mv, rm.
3. User accounts, permissions.
4. Back-up and updates.

**Worked example**
Create a folder and copy a file: mkdir data; cp a.txt data/.

**Common errors**
Running as administrator unnecessarily; rm without care.


### 6.6 Office automation

**Definition.** **Office automation** uses software to do office work.

**Key facts**
1. Word processor, spreadsheet, presentation, email.
2. Spreadsheet formulas: SUM, AVERAGE.
3. Mail merge.
4. Cloud office suites.

**Worked example**
=SUM(B2:B10) adds nine cells.

**Common errors**
Forgetting the = sign.


### 6.7 Programming - algorithms, flowcharts and a language such as C/C++/Python

**Definition.** An **algorithm** is a finite step-by-step procedure; a **flowchart** is its diagram; a **program** is its code.

**Key facts**
1. Flowchart symbols: oval start/stop, parallelogram I/O, rectangle process, diamond decision.
2. Control structures: sequence, selection, loop.
3. Python example: print(sum([1, 2, 3])).

**Worked example**
Sum of two numbers: read a, b; s = a + b; print s.

**Common errors**
Confusing = with ==.

> **🧠 Mnemonic — Flowchart symbols**
> **OPRD**
> O — Oval (terminator)
> P — Parallelogram (I/O)
> R — Rectangle (process)
> D — Diamond (decision)
> *Why it sticks:* Four shapes.


### 6.8 Web technology - HTML/CSS basics

**Definition.** **HTML** structures a web page; **CSS** styles it.

**Key facts**
1. Basic: <html><head><title>, <body>, <h1>, <p>, <a href>.
2. CSS rule: selector { property: value; }.
3. Images with <img src>.

**Worked example**
p { color: blue; }

**Common errors**
Missing closing tags.


### 6.9 Computer networks - topologies, media, devices, LAN configuration

**Definition.** A **network** connects computers to share data.

**Key facts**
1. Topologies: bus, star, ring, mesh, tree.
2. Media: twisted pair, coaxial, fibre.
3. Devices: hub, switch, router, modem.
4. IPv4 is 32 bits; example 192.168.1.10 with mask 255.255.255.0.

**Worked example**
Assign two PCs 192.168.1.2 and 192.168.1.3 with the same mask.

**Common errors**
Duplicate IPs.

> **🧠 Mnemonic — Topologies**
> **Bright Stars Rise Midnight Tonight**
> B — Bus
> S — Star
> R — Ring
> M — Mesh
> T — Tree
> *Why it sticks:* One per word.


### 6.10 Cyber safety

**Definition.** **Cyber safety** is protecting devices and users online.

**Key facts**
1. Strong passwords, 2FA.
2. Phishing.
3. IT Act, 2000.
4. Backups.

**Worked example**
Do not click a bank link in an unknown mail.

**Common errors**
Reusing passwords.


### 6.11 Laboratory practice

**Definition.** **Laboratory practice** is the hands-on work performed in the computer lab.

**Key facts**
1. Maintain a journal.
2. Follow lab rules.
3. Report faults.
4. Practice programs.

**Worked example**
Write and run a program; note the output.

**Common errors**
Not saving work.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Resistor colour code 0-9 | B.B. ROY of Great Britain had a Very Good Wife | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 2 | Diodes needed in rectifiers | 1-2-4 | 1 — half-wave uses one diode; 2 — centre-tap full-wave uses two diodes; 4 — bridge full-wave uses four diodes |
| 3 | Gate outputs | AND all, OR any, XOR odd | AND — output 1 only if all inputs 1; OR — output 1 if any input is 1; XOR — output 1 if an odd number of inputs are 1 |
| 4 | Linear supply blocks in order | TRFR - Tall Ravi Fixes Radios | T — Transformer; R — Rectifier; F — Filter; R — Regulator |
| 5 | Servicing steps | SVPSTRF - See Visually, Power, Signal, Test, Replace, Final | S — Symptom; V — Visual check; P — Power check; S — Signal trace; T — Test components; R — Replace; F — Final test |
| 6 | Rescue steps | SAFE | S — Switch off the supply; A — Avoid touching with bare hands; F — Free the victim with an insulator; E — Emergency help and CPR |
| 7 | Fleming's rule fingers | FBI (left hand) | F — Thumb: Force (motion); B — First finger: magnetic field (B); I — Second finger: current (I) |
| 8 | Phase relation in L and C | ELI the ICE man | E — voltage (emf); L — in an inductor; I — current: E leads I (ELI); I — current; C — in a capacitor; E — voltage: I leads E (ICE) |
| 9 | Protective devices | FMER - Fuse, MCB, ELCB/RCCB | F — Fuse; M — MCB; E — ELCB; R — RCCB |
| 10 | Mechanical properties | Some Hungry Dogs Maul Tiny Elephants | S — Strength; H — Hardness; D — Ductility; M — Malleability; T — Toughness; E — Elasticity |
| 11 | Lathe operations | FP TTK PB | F — Facing; P — Plain turning; T — Taper turning; T — Threading; K — Knurling; P — Parting; B — Boring |
| 12 | Line types | CHD - Continuous visible, Hidden dashed, Dimension thin | C — Continuous thick for visible edges; H — Hidden dashed; D — Dimension thin; C — Centre chain thin |
| 13 | Heat treatments | A-N-H-T-C | A — Annealing (soften); N — Normalising (air cool); H — Hardening (quench); T — Tempering (relieve brittleness); C — Case hardening (hard surface) |
| 14 | Four-stroke order | Suck, Squeeze, Bang, Blow | S — Suction (intake); S — Squeeze (compression); B — Bang (power); B — Blow (exhaust) |
| 15 | Power flow through the vehicle | Every Child Gets Plenty Dessert And Waffles | E — Engine; C — Clutch; G — Gearbox; P — Propeller shaft; D — Differential; A — Axle; W — Wheels |
| 16 | Four strokes | Suck, Squeeze, Bang, Blow | S — Suction; S — Squeeze (compression); B — Bang (power); B — Blow (exhaust) |
| 17 | Diesel fuel path | TLFPI - Tank, Lift pump, Filter, Pump, Injector | T — Tank; L — Lift pump; F — Filter; P — Injection pump; I — Injector |
| 18 | Transmission order | Clutch to Wheels: C G P D A | C — Clutch; G — Gearbox; P — Propeller shaft; D — Differential; A — Axle |
| 19 | Brake components | M-P-C-D - Master cylinder, Pipe, Caliper/wheel cylinder, Disc/drum | M — Master cylinder; P — Pipeline; C — Caliper/wheel cylinder; D — Disc or drum |
| 20 | Wheel alignment angles | CCT - Camber, Caster, Toe | C — Camber; C — Caster; T — Toe |
| 21 | Electrical units | BSAL | B — Battery; S — Starter; A — Alternator; L — Lighting |
| 22 | Basic service check | FLOWBATS - Fluids, Lights, Oil, Wheels, Battery, Air, Tyres, Steering | F — Fluids; L — Lights; O — Oil; W — Wheels; B — Brakes/Battery; A — Air filter; T — Tyres; S — Steering |
| 23 | Documents to carry | LRIP | L — Licence; R — RC; I — Insurance; P — PUC |
| 24 | Concrete ingredients | CSAW | C — Cement; S — Sand; A — Aggregate; W — Water |
| 25 | Three drawings | PES | P — Plan; E — Elevation; S — Section |
| 26 | Levelling arithmetic | Back Plus, Fore Minus | B — Back sight added to RL gives HI; F — Fore sight subtracted from HI gives RL |
| 27 | Parts from bottom up | Fine Plans Win Fair Rewards | F — Foundation; P — Plinth; W — Walls; F — Floors; R — Roof |
| 28 | M-grade ratios | M20 = 1:1.5:3 | M — Mix; 20 — N/mm² at 28 days; 1 — cement; 1.5 — sand; 3 — aggregate |
| 29 | PPE kit | HBGGH | H — Helmet; B — Boots; G — Gloves; G — Goggles; H — Harness |
| 30 | Memory hierarchy | Real Cats Run Slowly | R — Registers; C — Cache; R — RAM; S — Secondary storage |
| 31 | Hardware parts | MCRSP | M — Motherboard; C — CPU; R — RAM; S — Storage; P — Power supply |
| 32 | Flowchart symbols | OPRD | O — Oval (terminator); P — Parallelogram (I/O); R — Rectangle (process); D — Diamond (decision) |
| 33 | Topologies | Bright Stars Rise Midnight Tonight | B — Bus; S — Star; R — Ring; M — Mesh; T — Tree |

---

## Sources
- Parent syllabus file: `01-School/Class-11/State/MH-Maharashtra/MH_Class-11_Vocational.md` (3.1)
- DVET Maharashtra, +2 Level HSC Vocational: https://www.dvet.gov.in/en/2-level-vocational-education/
- MSBSHSE, Syllabi for Standards XI and XII (vocational volume): http://mahahsscboard.org/VOCA_VOL_1.pdf
- General textbook knowledge for the standard facts, formulas and definitions stated above.
