---
notes_for: school|CH|Class-11|Vocational
board: Chandigarh (CBSE-affiliated)
level: Class 11 (Senior Secondary, Skill subject Part B)
subject: Electronics Technology / Electrical Technology (codes 819 / 818)
textbook: CBSE Class XI Electronics Technology and Electrical Technology student handbooks (NSQF Level 3 pattern); general electrical and electronics fundamentals
session: 2026-27
units_covered: 4
mnemonic_count: 12
last_written: 2026-10-10
---

# Chandigarh (CBSE) Class 11 — Electronics Technology / Electrical Technology: Complete Study Notes
*Based on the syllabus in `../CH_Class-11_Vocational.md` §3.2 (Electronics 819 / Electrical 818 table)*

## How to use these notes
Four units: safety and tools, fundamentals, wiring and assembly, installation and maintenance. Every sub-topic in the syllabus table has its own heading with Definition, Key facts, Rules, Worked example, Common errors and a mnemonic where a list exists (brain symbol; all are in the Master List).

> ⚠️ Unverified — the unit titles and sub-topics follow the syllabus file's §3.2 table, which is explicitly a structural reconstruction from the NSQF Level 3 pattern and was not confirmed against the official CBSE PDFs for codes 818/819. Fundamentals (Ohm's law, series/parallel, resistor colour code, soldering practice, first aid) are standard physics and workshop practice; local wiring colour conventions and regulations should be checked against the current Indian Standards and the school's workshop manual. No standard numbers are quoted.

---

## Unit 1 — Workplace Safety and Tools

### 1.1 Electrical safety

**Definition.** **Electrical safety** is the set of practices that prevents shock, burns, fire and equipment damage when working with electricity.

**Key facts**
1. Hazards: electric shock, arc/burn, fire from overload or short circuit, damaged insulation, wet conditions.
2. Current, not voltage alone, causes harm; even small currents through the body (tens of milliamperes) can be dangerous.
3. Protective devices: fuse, MCB (miniature circuit breaker), RCCB/ELCB (detects leakage), earthing.
4. Lock-out/tag-out: isolate and lock the supply, tag it, and test that the circuit is dead before work.
5. Never work alone on live circuits; keep the floor dry; use insulated tools.

**Rules**
Treat every circuit as live until proved dead; switch off, isolate, test, then work.

**Worked example.** Replacing a socket: switch off the MCB, lock it and tag it, test with a tester that the terminals have no voltage, then replace the socket and test before restoring supply.

**Common errors.** Trusting a switch-off without testing; using a wet or damaged lead; replacing a fuse with a higher-rated wire.

> **🧠 Mnemonic — Safe working sequence**
> **ILTW**
> I — Isolate the supply
> L — Lock and tag
> T — Test it is dead
> W — Work
> *Why it sticks:* "I Lock, Then Work".

### 1.2 Personal protective equipment

**Definition.** **PPE** is equipment worn to protect the worker from workplace hazards.

**Key facts**
1. Head: safety helmet. Eyes: safety goggles or face shield (soldering, drilling). Hands: insulated gloves (electrical), cut-resistant gloves (mechanical).
2. Feet: insulated or safety shoes. Body: apron or overalls. Ears: ear plugs for noisy machines. Respiratory: mask for fumes and dust (solder fumes).
3. Rubber mats and insulated platforms provide additional insulation.
4. PPE is the last line of defence after elimination and engineering controls.
5. Inspect PPE for damage before each use; replace if cracked or worn.

**Rules**
Use PPE matched to the hazard and rated for the voltage; never use damaged PPE.

**Worked example.** Soldering a circuit: wear safety glasses against solder splashes, work with ventilation or a fume extractor, and tie back long hair and loose clothing.

**Common errors.** Using ordinary rubber gloves for high voltage; wearing metal jewellery near live parts; leaving PPE unchecked.

> **🧠 Mnemonic — PPE by body part**
> **"Hot Eggs Hurt Feet Easily"**
> H — Head (helmet)
> E — Eyes (goggles)
> H — Hands (gloves)
> F — Feet (shoes)
> E — Ears/Environment (plugs, mask)
> *Why it sticks:* top to bottom of the body.

### 1.3 Hand and power tools

**Definition.** **Hand tools** are operated by human effort; **power tools** are driven by electricity or other power.

**Key facts**
1. Hand tools: screwdrivers (flat/Phillips), pliers (combination, long-nose, side-cutting), wire stripper, crimping tool, hammer, spanner, hacksaw, file, tester screwdriver.
2. Power tools: electric drill, soldering iron/station, heat gun, grinder, angle cutter.
3. Electricians use tools with insulated handles.
4. Selection: right tool for the job and size.
5. Maintenance: clean, oil, store in a toolbox, keep sharp.

**Rules**
Inspect before use; disconnect power tools when changing bits; never carry a tool by its cord.

**Worked example.** Stripping a 1.5 mm² wire: use a wire stripper set to the gauge, cut only the insulation, twist the strands and form the loop for the terminal.

**Common errors.** Using pliers as a hammer; using a flat screwdriver as a chisel; using non-insulated tools on live parts; nicking copper strands while stripping.

### 1.4 Measuring instruments — multimeter, CRO

**Definition.** A **multimeter** measures voltage, current and resistance (and often continuity, capacitance, diode test). A **CRO (cathode ray oscilloscope)** displays voltage against time as a waveform.

**Key facts**
1. Multimeter types: analogue (needle) and digital (DMM).
2. Voltmeter connected in **parallel**; ammeter in **series**; ohmmeter measured with the circuit **off**.
3. Selecting the range: start with the highest range and reduce; correct AC/DC mode.
4. Continuity mode beeps for a closed path; the diode test shows forward voltage.
5. **CRO** measures: amplitude (peak and peak-to-peak), time period T and frequency f = 1/T, phase difference, DC levels.
6. CRO controls: volts/div, time/div, trigger, focus, intensity, position knobs, probe (x1/x10).

**Rules**
Frequency f = 1 / T. Peak-to-peak voltage = divisions × volts/div. Time period = divisions × time/div.

**Worked example.** One cycle of a waveform spans 4 divisions at 5 ms/div, and its peak-to-peak height is 6 divisions at 2 V/div. T = 4 × 5 ms = 20 ms; f = 1/0.02 = 50 Hz; Vpp = 6 × 2 = 12 V; Vpeak = 6 V.

**Common errors.** Connecting an ammeter in parallel (blows the fuse or damages the meter); measuring resistance in a live circuit; leaving the meter on the current range; forgetting the probe attenuation factor on the CRO.

> **🧠 Mnemonic — How meters are connected**
> **"Voltmeter Parallel, Ammeter Series"**
> V — Voltmeter, Parallel (across the component)
> A — Ammeter, Series (in the line)
> O — Ohmmeter, Off power
> *Why it sticks:* "VP-AS": Very Patient, Always Safe.

### 1.5 Accident reporting and first aid

**Definition.** **Accident reporting** is recording and informing responsible persons about any injury, near-miss or damage. **First aid** is immediate help given to an injured person before professional medical care.

**Key facts**
1. Report to the supervisor at once; record date, time, place, persons, cause and action taken; keep the accident register.
2. **Electric shock first aid:** switch off the supply first (or push the person away with a dry insulator such as wood), do not touch the person while live, check breathing and pulse, call emergency services, begin CPR if needed.
3. **Burns:** cool with running water for several minutes, cover loosely; no ointments or ice.
4. **Cuts:** apply pressure with a clean cloth, raise the limb, dress.
5. Keep a first-aid box with bandages, antiseptic, gloves and scissors; know the emergency numbers (112 is the national emergency number).
6. Near-miss reports prevent future accidents.

**Rules**
Safety of rescuer first; then isolate the cause, then help the victim.

**Worked example.** A student gets a shock from a faulty drill: a classmate turns off the main switch, checks breathing, calls the teacher and 112, and the incident is entered in the accident register.

**Common errors.** Touching a person still in contact with live parts; applying butter or ice to burns; failing to report near-misses.

> **🧠 Mnemonic — Shock rescue steps**
> **SCAB**
> S — Switch off the supply
> C — Check breathing and pulse
> A — Alert emergency help
> B — Begin CPR if needed
> *Why it sticks:* like a scab, the body heals after the correct sequence.

---

## Unit 2 — Electrical and Electronic Fundamentals

### 2.1 Conductors, insulators, semiconductors

**Definition.** **Conductors** allow current to flow easily (low resistivity); **insulators** resist current flow (very high resistivity); **semiconductors** lie in between and their conductivity can be controlled.

**Key facts**
1. Conductors: copper, aluminium, silver, gold. Insulators: rubber, plastic, glass, dry wood, porcelain. Semiconductors: silicon, germanium.
2. Silver is the best conductor; copper is most used because it is cheaper.
3. A semiconductor's resistance falls as temperature rises (opposite to metals).
4. **Doping** adds impurities: **n-type** (extra electrons; pentavalent donors such as phosphorus) and **p-type** (holes; trivalent acceptors such as boron).
5. Resistance R = ρL/A (ρ resistivity, L length, A cross-section area).

**Rules**
R = ρL/A: resistance rises with length and falls with thicker wire.

**Worked example.** A wire has R = 4 Ω. Doubling its length (same area) gives 8 Ω; doubling its cross-sectional area (same length) gives 2 Ω.

**Common errors.** Saying semiconductor resistance rises with temperature; confusing p-type (holes, positive carriers) with positively charged material (the material stays neutral).

> **🧠 Mnemonic — Doping**
> **"N for Negative carriers (pentavalent), P for Positive holes (trivalent)"**
> N — extra electrons (n-type), 5 valence electrons in the dopant
> P — holes (p-type), 3 valence electrons in the dopant
> *Why it sticks:* N goes with Negative electrons; P with Positive holes.

### 2.2 Ohm's law

**Definition.** **Ohm's law:** at constant temperature the current through a conductor is directly proportional to the potential difference across it: V = I × R.

**Key facts**
1. V in volts, I in amperes, R in ohms (Ω).
2. Power P = V × I = I²R = V²/R (watts).
3. Energy E = P × t (kWh = kW × hours).
4. A graph of V against I is a straight line through the origin for ohmic conductors; its slope is R.
5. Non-ohmic devices (diode, bulb filament) do not follow it strictly.

**Rules**
V = IR; I = V/R; R = V/I; P = VI.

**Worked example.** A 12 V battery drives a 6 Ω resistor. I = 12/6 = 2 A. P = 12 × 2 = 24 W. Energy in 5 hours = 24 W × 5 = 120 Wh = 0.12 kWh.

**Common errors.** Mixing units (mA with A, kΩ with Ω); using Ohm's law for a non-ohmic device; forgetting power uses the square of current.

> **🧠 Mnemonic — Ohm's law triangle**
> **V over I-R**
> V — on top: V = I × R
> I — bottom left: I = V / R
> R — bottom right: R = V / I
> *Why it sticks:* cover the quantity you want and read the rest.

### 2.3 Series and parallel circuits

**Definition.** In a **series** circuit components are connected end to end so the same current flows through all. In a **parallel** circuit components are connected across the same two nodes so the same voltage appears across each.

**Key facts**
1. **Series:** I same; V total = V1 + V2 + ...; R total = R1 + R2 + ... (always larger than the largest).
2. **Parallel:** V same; I total = I1 + I2 + ...; 1/R total = 1/R1 + 1/R2 + ... (always smaller than the smallest).
3. For two resistors in parallel: R = (R1 × R2) / (R1 + R2).
4. Domestic wiring is parallel, so each appliance gets full mains voltage and works independently.
5. In series, if one component fails the whole circuit stops (festival lights).

**Rules**
Series: add resistances. Parallel: add conductances (1/R).

**Worked example.** R1 = 6 Ω and R2 = 3 Ω across 9 V. Series: R = 9 Ω, I = 1 A. Parallel: R = (6 × 3) / 9 = 2 Ω, I total = 9/2 = 4.5 A (currents 1.5 A and 3 A).

**Common errors.** Adding resistances in parallel directly; forgetting to invert the sum for 1/R; expecting parallel resistance to exceed the smallest.

> **🧠 Mnemonic — Series vs parallel constants**
> **"Series: Same Current; Parallel: Same Voltage"**
> S — Series, Same current, resistances add
> P — Parallel, same Potential (voltage), currents add
> *Why it sticks:* S goes with current (one path), P with potential.

### 2.4 AC and DC

**Definition.** **DC (direct current)** flows in one direction only; **AC (alternating current)** reverses direction periodically.

**Key facts**
1. DC sources: cells, batteries, solar cells, DC power supply. AC sources: alternators, mains supply.
2. India's mains: single-phase supply at about 230 V and 50 Hz (three-phase about 415 V between lines); treat values as standard nominal figures and check local supply specification.
3. Time period T = 1/f; for 50 Hz, T = 20 ms.
4. For a sine wave: Vrms = Vpeak / √2 (approximately 0.707 Vpeak); Vpeak = Vrms × 1.414.
5. AC advantages: easy voltage change by transformers, economical transmission. DC: electronics, batteries, electroplating.
6. Rectifier converts AC to DC; inverter converts DC to AC.

**Rules**
Vrms = 0.707 × Vpeak; f = 1/T.

**Worked example.** Mains of 230 V rms has peak = 230 × 1.414 ≈ 325 V. Frequency 50 Hz gives T = 1/50 = 0.02 s.

**Common errors.** Quoting 230 V as the peak value; mixing up rectifier and inverter; assuming AC cannot be measured with a DC range.

### 2.5 Passive components — resistor, capacitor, inductor

**Definition.** **Passive components** do not amplify or generate energy; they store or dissipate it: **resistor** opposes current, **capacitor** stores energy in an electric field, **inductor** stores energy in a magnetic field.

**Key facts**
1. **Resistor:** unit ohm; types fixed, variable (potentiometer, rheostat), LDR, thermistor. Power rating in watts.
2. **Resistor colour code (4-band):** first two bands digits, third band multiplier, fourth tolerance (gold 5 percent, silver 10 percent). Colours: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9.
3. **Capacitor:** unit farad (F; usually µF, nF, pF); C = Q/V; types ceramic, electrolytic (polarised: observe + and -), film. Blocks DC, passes AC. Series: 1/C = 1/C1 + 1/C2; parallel: C = C1 + C2.
4. **Inductor:** unit henry (H); coil of wire; opposes change in current; passes DC, opposes AC (inductive reactance XL = 2πfL).
5. Capacitive reactance XC = 1/(2πfC).
6. Time constant of an RC circuit: τ = R × C.

**Rules**
Resistor value = (digit1 digit2) × 10^multiplier ± tolerance.

**Worked example.** Bands yellow, violet, red, gold: digits 4 and 7, multiplier 10² = 100, so 4700 Ω = 4.7 kΩ, tolerance ±5 percent.

**Common errors.** Reversing an electrolytic capacitor (can burst); reading the colour code from the wrong end (tolerance band is gold/silver); confusing inductor behaviour with capacitor (opposite frequency response).

> **🧠 Mnemonic — Resistor colour code**
> **"BB ROY of Great Britain had a Very Good Wife"**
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
> *Why it sticks:* the standard sentence gives the colours in numeric order.

### 2.6 Active components — diode, transistor

**Definition.** **Active components** can control current or amplify signals and need an external power source: e.g. **diode** and **transistor**.

**Key facts**
1. **Diode:** two-terminal p-n junction device; conducts in **forward bias** (anode positive; silicon drop about 0.7 V, germanium about 0.3 V) and blocks in **reverse bias**.
2. Uses: rectification, protection, LED (light-emitting diode), Zener diode for voltage regulation.
3. **Transistor:** three-terminal semiconductor (emitter, base, collector); types **NPN** and **PNP** (BJT).
4. Uses: switch and amplifier; current gain β = IC / IB; IE = IB + IC.
5. Other active devices: ICs, FETs, thyristors.

**Rules**
Diode: forward bias = conducts; reverse = blocks. Transistor: small base current controls larger collector current.

**Worked example.** A transistor has IB = 20 µA and β = 100. IC = 100 × 20 µA = 2 mA; IE = 2.02 mA.

**Common errors.** Connecting an LED without a series resistor; assuming a diode conducts when reverse-biased; mixing up the symbol arrows for NPN and PNP.

> **🧠 Mnemonic — Transistor currents and polarity**
> **"NPN: Not Pointing iN; PNP: Pointing iN Proudly"**
> N — NPN: emitter arrow points out of the base
> P — PNP: emitter arrow points into the base
> *Why it sticks:* the arrow's direction is the first clue to the type; and IE = IB + IC as a second fact to anchor.

---

## Unit 3 — Wiring, Circuits and Assembly

### 3.1 Wiring systems and accessories

**Definition.** A **wiring system** is the arrangement of cables and accessories that distributes electricity in a building; **accessories** are switches, sockets, holders, fuses, MCBs and so on.

**Key facts**
1. Systems: cleat, casing-and-capping, batten, conduit (surface and concealed). Concealed conduit is common in modern buildings.
2. Accessories: switches (one-way, two-way), sockets (5 A, 15 A), ceiling roses, lamp holders, MCB, distribution board, junction box, plug.
3. Cable selection depends on current rating and length; copper wire sizes in mm².
4. Circuits: lighting (light and fan, lower rating) and power (higher rating) kept separate.
5. Switch is always connected in the **live (phase)** wire; the neutral goes directly to the load.
6. Wire colours commonly used in India: red or other for phase, black for neutral, green (or green-yellow) for earth; check the school's current standard.
7. Two-way (staircase) wiring lets one lamp be controlled from two places.

**Rules**
Switch in the phase; earth to the metal body; fuse/MCB in the phase; wire gauge sized to the load current.

**Worked example.** Load: three 100 W bulbs and a 1000 W iron on 230 V. Total = 1300 W; I = 1300/230 ≈ 5.65 A, so a 6 A or higher rated circuit and suitable cable; separate the iron on a power circuit.

**Common errors.** Putting the switch in the neutral (live parts stay energised); using thin wire for heavy loads; mixing lighting and power circuits.

> **🧠 Mnemonic — Wiring systems**
> **"Cleats, Casing, Batten, Conduit"**
> C — Cleat
> C — Casing-and-capping
> B — Batten
> C — Conduit
> *Why it sticks:* oldest and cheapest first, most modern last.

### 3.2 Earthing

**Definition.** **Earthing** is connecting the metal body of an appliance or installation to the ground through a low-resistance conductor, so fault current flows safely to earth and the protective device trips.

**Key facts**
1. Purpose: protect against shock, keep body voltage safe, operate protective devices, protect equipment.
2. Types of earth electrodes: pipe earthing, plate earthing, rod earthing, strip earthing.
3. Earth wire is green or green-yellow; connected to the third pin (the longest and thickest) of the plug.
4. Earth resistance should be as low as possible; measured with an earth tester.
5. Neutral is not the same as earth.
6. Pipe earthing uses a GI pipe in a pit with layers of charcoal and salt; moisture is maintained for low resistance.

**Rules**
All metallic enclosures that can become live should be earthed; earth wire has no switch or fuse.

**Worked example.** A fault makes a refrigerator body live. With earthing, the large fault current flows through the earth wire, blows the fuse or trips the MCB; without earthing the body remains live and shocks the next person.

**Common errors.** Believing earth and neutral are interchangeable; breaking the earth pin of a plug; putting a fuse in the earth wire.

### 3.3 Soldering and de-soldering

**Definition.** **Soldering** joins metal parts using molten solder (a low-melting alloy, commonly tin-lead or lead-free tin-silver-copper) without melting the parts. **De-soldering** removes solder to take out a component.

**Key facts**
1. Tools: soldering iron (25-40 W for PCB work) or station, solder wire with flux core, stand, sponge, flux, de-soldering pump, de-soldering wick (braid), tweezers, cutter.
2. **Flux** cleans oxides and helps the solder flow.
3. A good joint is shiny, smooth and cone-shaped; a **dry (cold) joint** looks dull and grainy and gives poor contact.
4. Steps: clean, tin the iron tip, heat both lead and pad together for 2-3 seconds, feed solder to the joint, remove solder then the iron, let it cool without moving.
5. Use fume extraction and safety glasses; place the iron in its stand.
6. De-soldering: heat the joint and suck molten solder with the pump or wick.

**Rules**
Heat the joint, not the solder; too long overheats the pad and component.

**Worked example.** To fit a resistor: insert leads through the pad holes, bend slightly, heat pad and lead, add solder for about 2 seconds, remove, trim lead, and inspect the shiny conical joint.

**Common errors.** Applying solder to the iron tip instead of the joint; moving the joint while cooling (cold joint); overheating and lifting pads; leaving the hot iron out of its stand.

> **🧠 Mnemonic — Soldering steps**
> **CTHFR**
> C — Clean
> T — Tin the tip
> H — Heat the joint
> F — Feed the solder
> R — Remove solder, then iron
> *Why it sticks:* "Clean, Tin, Heat, Feed, Remove".

### 3.4 PCB assembly

**Definition.** A **PCB (printed circuit board)** is an insulating board with copper tracks that connects components electrically and holds them mechanically. **PCB assembly** is placing and soldering components on the board.

**Key facts**
1. Types: single-sided, double-sided, multilayer; general-purpose (perforated) and custom-etched boards.
2. Component mounting: **through-hole (THT)** and **surface mount (SMT)**.
3. Assembly order: place lowest-height parts first (resistors, diodes, then ICs/sockets, capacitors, transistors, connectors); polarised parts (diodes, electrolytic capacitors, ICs) must be oriented correctly.
4. IC sockets let ICs be replaced; ESD precautions protect sensitive ICs (wrist strap, anti-static mat).
5. Inspection: check for bridges, dry joints and missing parts; clean flux residue.

**Rules**
Follow the layout and component list; verify polarity before soldering.

**Worked example.** Assemble a 555 timer LED blinker: fit the IC socket first, resistors, then the electrolytic capacitor (noting the stripe is the negative lead), LED (the shorter lead is the cathode), solder, trim, and insert the IC in the correct direction (notch aligned with the socket mark).

**Common errors.** Reversed polarity; solder bridges between tracks; applying heat for too long; touching CMOS ICs without ESD protection.

### 3.5 Circuit fabrication and testing

**Definition.** **Circuit fabrication** is building a working circuit from a design (breadboard, perforated board or PCB); **testing** is verifying that it works as intended and fixing faults.

**Key facts**
1. Steps: circuit diagram, component list, prototype on a breadboard, test, transfer to board, solder, final test.
2. **Breadboard:** solderless board; rows connected in strips, power rails along the edges.
3. PCB making: design layout, print/transfer, etch (ferric chloride), drill, clean, solder.
4. Testing: visual inspection, continuity test (power off), measure supply voltages and key node voltages, then signal tracing with a CRO.
5. Always test with current limiting when first powering a new circuit.
6. Record results and modifications in a log.

**Rules**
Power-off checks first (visual, continuity, no shorts across supply); power-on checks next.

**Worked example.** After building a 5 V regulator circuit, check continuity of the supply rails, ensure no short between + and −, connect 9 V, measure the output (should be near 5 V), then load with a 100 Ω resistor and re-measure.

**Common errors.** Powering up without a continuity check; wrong breadboard strip connections; testing resistance with the power on.

---

## Unit 4 — Installation, Testing and Maintenance

### 4.1 Installation of domestic and light commercial equipment

**Definition.** **Installation** is the proper positioning, connection and commissioning of electrical or electronic equipment (fans, lights, geysers, inverters, switchboards, small appliances, computer networks).

**Key facts**
1. Read the manufacturer's manual and the load rating before installing.
2. Plan: select location, route cables, choose protective devices (MCB, RCCB), size cable for the load.
3. Steps: isolate the supply, mount, connect (phase, neutral, earth), secure, test insulation and earth continuity, commission, handover with documentation.
4. Test instruments: insulation resistance tester (megger), earth tester, multimeter, clamp meter.
5. Follow national electrical code and local regulations; use licensed electricians for supply-side work.
6. Examples: ceiling fan with regulator, geyser on its own circuit with an isolating switch, inverter or UPS connection, distribution board.

**Rules**
Each heavy appliance (geyser, AC) on a dedicated circuit with correct MCB; earth every metal-bodied appliance.

**Worked example.** Install a ceiling fan: switch off the MCB, fix the hook and canopy, wire the fan through the regulator (phase), connect neutral, test with a multimeter, restore power and check the speed settings.

**Common errors.** Overloading a socket circuit; skipping the earth connection; using joints outside a junction box.

### 4.2 Fault diagnosis

**Definition.** **Fault diagnosis** (troubleshooting) is a systematic method of locating and correcting the cause of a malfunction.

**Key facts**
1. Common electrical faults: **open circuit** (break, no current), **short circuit** (low-resistance path, very high current), earth fault (leakage to body), overload, loose connection.
2. Common electronic faults: dry joints, burnt resistors, shorted capacitors, failed transistors/ICs, supply failure.
3. Methods: visual inspection, continuity test, voltage measurements, signal injection and tracing, component substitution, half-split method.
4. Check the symptom, then the power supply first (many faults are in the supply).
5. Use schematic diagrams and manuals; change one thing at a time.

**Rules**
Start with the simplest and most likely cause; confirm the fix and test the entire circuit.

**Worked example.** A fan does not run: check mains and MCB; check switch or regulator continuity; check terminal connections; test the winding with a multimeter (open winding shows infinite resistance); replace the faulty part.

**Common errors.** Replacing parts without measuring; testing resistance in a live circuit; forgetting to look for the cause that destroyed a part (a failed part often has an overload behind it).

> **🧠 Mnemonic — Troubleshooting sequence**
> **SOLVE**
> S — Symptom noted
> O — Observe (visual check, smell, sound)
> L — Locate (measure, test stage by stage)
> V — Verify the cause
> E — Eliminate (repair or replace) and retest
> *Why it sticks:* the word itself is the goal.

### 4.3 Preventive maintenance

**Definition.** **Preventive maintenance** is scheduled inspection, cleaning, lubrication and replacement to avoid failures, as opposed to **breakdown (corrective) maintenance** done after a failure.

**Key facts**
1. Activities: cleaning dust, tightening terminals, checking insulation and earthing, lubricating motors and fans, checking batteries and fuses, testing protection devices (RCCB test button), updating firmware.
2. Schedules: daily, weekly, monthly, annual.
3. Benefits: longer life, lower cost, safer, fewer breakdowns.
4. Types: preventive, predictive (based on condition measurement), corrective.
5. Always isolate before maintenance; keep spare parts such as fuses and bulbs.

**Rules**
Plan, schedule, perform, record.

**Worked example.** A monthly checklist for the lab: clean PC and power-supply dust, test the earth connection, press the RCCB test button, check cable condition, and record the date and findings.

**Common errors.** Cleaning equipment while energised; waiting for breakdown; not testing the RCCB regularly.

### 4.4 Documentation and reporting

**Definition.** **Documentation** is the written record of work done, readings, faults and repairs; **reporting** is communicating it to the supervisor or customer.

**Key facts**
1. Documents: job card / work order, circuit diagrams, test records, maintenance log, parts list, invoice, service report, warranty record, safety checklist.
2. A good report states: date, location, equipment, fault, cause, action, parts used, test results, technician name, signature.
3. Benefits: traceability, accountability, history for future faults, billing and warranty claims.
4. Use clear language, units and measurements; keep copies (digital and paper).
5. Customer handover: explain use, safety, and maintenance schedule.

**Rules**
If it is not written down, it did not happen: record at the time of work.

**Worked example.** Service report: Date 10-10-2026; Equipment: 1 kW geyser; Fault: no heating; Cause: open heating element (infinite resistance); Action: element replaced; Test: 4.4 A drawn at 230 V (about 1 kW); Technician: name, sign.

**Common errors.** Recording from memory later; omitting measured values; leaving the customer without instructions.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Safe working sequence | ILTW | I — Isolate the supply; L — Lock and tag; T — Test it is dead; W — Work |
| 2 | PPE by body part | "Hot Eggs Hurt Feet Easily" | H — Head (helmet); E — Eyes (goggles); H — Hands (gloves); F — Feet (shoes); E — Ears/Environment (plugs, mask) |
| 3 | How meters are connected | "Voltmeter Parallel, Ammeter Series" | V — Voltmeter, Parallel (across the component); A — Ammeter, Series (in the line); O — Ohmmeter, Off power |
| 4 | Shock rescue steps | SCAB | S — Switch off the supply; C — Check breathing and pulse; A — Alert emergency help; B — Begin CPR if needed |
| 5 | Doping | "N for Negative carriers (pentavalent), P for Positive holes (trivalent)" | N — extra electrons (n-type), 5 valence electrons in the dopant; P — holes (p-type), 3 valence electrons in the dopant |
| 6 | Ohm's law triangle | V over I-R | V — on top: V = I × R; I — bottom left: I = V / R; R — bottom right: R = V / I |
| 7 | Series vs parallel constants | "Series: Same Current; Parallel: Same Voltage" | S — Series, Same current, resistances add; P — Parallel, same Potential (voltage), currents add |
| 8 | Resistor colour code | "BB ROY of Great Britain had a Very Good Wife" | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 9 | Transistor currents and polarity | "NPN: Not Pointing iN; PNP: Pointing iN Proudly" | N — NPN: emitter arrow points out of the base; P — PNP: emitter arrow points into the base |
| 10 | Wiring systems | "Cleats, Casing, Batten, Conduit" | C — Cleat; C — Casing-and-capping; B — Batten; C — Conduit |
| 11 | Soldering steps | CTHFR | C — Clean; T — Tin the tip; H — Heat the joint; F — Feed the solder; R — Remove solder, then iron |
| 12 | Troubleshooting sequence | SOLVE | S — Symptom noted; O — Observe (visual check, smell, sound); L — Locate (measure, test stage by stage); V — Verify the cause; E — Eliminate (repair or replace) and retest |

---

## Sources
- CBSE Class XI Electronics Technology (819) / Electrical Technology (818) curriculum and student handbooks (structure reconstructed; see Unverified note).
- Standard electrical and electronics fundamentals (Ohm's law, series-parallel, AC/DC, passive and active devices, soldering practice).
- Parent syllabus: `../CH_Class-11_Vocational.md` §3.2.
