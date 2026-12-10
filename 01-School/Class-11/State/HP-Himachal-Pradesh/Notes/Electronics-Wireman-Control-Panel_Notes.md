---
notes_for: school|HP|Class-11|Vocational
board: HPBOSE
level: Class 11 (Senior Secondary, NSQF Level III Vocational)
subject: Field Technician — Wireman Control Panel (ELE/Q7302)
textbook: Electronics Sector Skills Council of India (ESSCI) NOS; HP Class 11&12 curriculum PDF (nsqfhp.org)
session: 2026-27
units_covered: 9
mnemonic_count: 10
last_written: 2026-10-11
---

# HPBOSE Class 11 (+1) Vocational — Field Technician — Wireman Control Panel (ELE/Q7302): Complete Study Notes
*Based on the syllabus in `../HP_Class-11_Vocational.md` (§3.7) · Electronics Sector Skills Council of India (ESSCI) NOS; HP Class 11&12 curriculum PDF (nsqfhp.org)*

## How to use these notes

Units follow the indicative NOS coverage in §3.7: electrical safety and first response, wiring and single-line diagrams, panel components, wire sizing/ferruling/dressing, panel assembly, continuity and insulation testing, fault-finding, earthing, and documentation/customer interaction. Employability Skills (Part A) is in `Employability-Skills_Notes.md`. Mnemonics are marked with the brain symbol and collected in the master list.

---

## Unit 1 — Electrical Safety and First Response

### 1.1 Workplace safety, ESD precautions and electrical-hazard control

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

### 1.2 Electric shock and first response

**Definition.** **Electric shock** is the passage of current through the body; **first response** is the immediate action taken to make the scene safe and help the casualty.

**Key facts**

1. Switch off the supply or isolate the victim from the source using a dry insulating object; never touch the victim while still live.
2. Check breathing and pulse; if absent, start CPR and call for medical help.
3. Burns at entry and exit points are covered with a clean dry dressing.
4. Lock-out/tag-out prevents anyone from re-energising a circuit under work.
5. Use insulated tools, rubber mats, gloves and safety footwear.

**Worked example**

A helper touches a live panel busbar and is stuck. The wireman switches off the main MCCB, pushes the helper away with a dry wooden stick, checks breathing and gives first aid.

**Common errors**

- Touching the victim while the supply is still on.
- Working on a panel without isolating and tagging it.

> **🧠 Mnemonic — first response to shock**
> **SAFE**
> S — Switch off the supply
> A — Assess breathing and pulse
> F — First aid / CPR
> E — Emergency call
> *Why it sticks:* SAFE starts with the supply, not the victim.

---

## Unit 2 — Reading Wiring Diagrams and Single-Line Diagrams

### 2.1 Ohm's law and basic electrical quantities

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

### 2.2 Reading circuit diagrams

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

### 2.3 Single-line and control-panel wiring diagrams

**Definition.** A **single-line diagram (SLD)** shows a three-phase power system with one line representing all three phases; a **control-panel wiring diagram** shows terminals, wire numbers and component connections.

**Key facts**

1. Power circuit shows the incoming supply, main switch, protection, contactors and motor; control circuit shows push buttons, relays and coils.
2. Standard symbols are used for MCB, MCCB, contactor, overload relay, push button and lamps.
3. Each wire has a number (ferrule) matching the diagram.
4. Terminal strips are marked so site cables connect to the right point.
5. Always check the diagram revision before starting.

**Worked example**

In a direct-on-line (DOL) starter diagram, the power circuit takes three phases through MCCB, contactor and overload relay to the motor; the control circuit has start and stop push buttons and the contactor coil.

**Common errors**

- Mixing up the power and control circuits.
- Working from an outdated diagram.

---

## Unit 3 — Identifying Panel Components

### 3.1 MCB, MCCB and isolators

**Definition.** An **MCB (miniature circuit breaker)** and **MCCB (moulded case circuit breaker)** automatically disconnect a circuit on overload and short-circuit; an **isolator** is a manual switch used to isolate a circuit for work.

**Key facts**

1. MCB is used for lower currents (typically up to about 100 A); MCCB for higher currents and often has adjustable trip settings.
2. Both have thermal (overload) and magnetic (short-circuit) tripping.
3. Tripping curves (B, C, D for MCBs) suit different loads.
4. RCCB/ELCB protects against earth leakage.
5. An isolator is not a protective device and is not opened on load.

**Worked example**

For a 10 A lighting circuit, a 16 A C-curve MCB is selected (illustrative) so that the cable is protected from overload.

**Common errors**

- Using an isolator to break a loaded circuit.
- Choosing a breaker rating higher than the cable rating.

> **🧠 Mnemonic — breaker trip mechanisms**
> **T-M**
> T — Thermal for overload
> M — Magnetic for short-circuit
> *Why it sticks:* Heat for slow overload, magnet for fast fault.

### 3.2 Contactors, relays and timers

**Definition.** A **contactor** is an electrically operated switch that makes or breaks a power circuit; a **relay** switches control circuits; a **timer** introduces a time delay.

**Key facts**

1. Contactors have main (power) contacts and auxiliary contacts operated by a coil.
2. Coil voltage (for example 230 V AC or 24 V DC) must match the supply.
3. Overload relays protect motors from sustained overcurrent.
4. Timers can be on-delay or off-delay.
5. Relays and contactors wear at the contacts; check for pitting.

**Worked example**

In a star-delta starter, three contactors and an on-delay timer first connect the motor in star and then switch it to delta after the set time.

**Common errors**

- Using a contactor coil of the wrong voltage.
- Confusing power and auxiliary contacts.

### 3.3 Indicators, pushbuttons and busbars

**Definition.** **Indicator lamps** and **pushbuttons** form the operator interface of a panel; **busbars** are copper or aluminium conductors that distribute power inside the panel.

**Key facts**

1. Colours: green for run/on, red for stop/trip/danger, amber for warning (common practice).
2. Pushbuttons: start (normally open), stop (normally closed).
3. Busbars are rated by current and are supported by insulators; phase-colour sleeves are used.
4. Bolted busbar joints must be tight and clean to avoid heating.
5. Maintain clearances between busbars.

**Worked example**

A panel has a green lamp for motor running, a red lamp for overload trip, an amber lamp for supply-on, and a red mushroom button for emergency stop.

**Common errors**

- Using a green button for stop.
- Loose busbar bolts causing hot spots.

---

## Unit 4 — Wire Selection, Sizing, Ferruling and Dressing

### 4.1 Wire selection and sizing

**Definition.** **Wire sizing** is choosing the conductor cross-section so that it carries the load current safely with acceptable voltage drop.

**Key facts**

1. Wire size is given in mm²; larger load current needs larger area.
2. Copper is preferred in panels; insulation is PVC or similar.
3. Current rating decreases with bunching and high ambient temperature.
4. Control wiring commonly uses 1 mm² or 1.5 mm² wire (typical practice); power wiring is sized to the load.
5. Colour coding: phases and neutral by the applicable standard; earth is green or green-yellow.

**Worked example**

A 5 kW (illustrative) three-phase motor draws about 9 A; the wireman refers to the cable rating chart and selects a conductor whose rated current is above 9 A with margin.

**Common errors**

- Selecting a cable only by lug size.
- Ignoring voltage drop on long runs.

> **🧠 Mnemonic — factors in wire sizing**
> **CAVE**
> C — Current of the load
> A — Ambient temperature / bunching
> V — Voltage drop
> E — Environment and insulation
> *Why it sticks:* CAVE: look inside before you choose.

### 4.2 Ferruling, lugging and dressing

**Definition.** **Ferruling** is placing numbered sleeves on wire ends; **lugging** is crimping a lug on the conductor; **dressing** is neatly routing and tying wires.

**Key facts**

1. Ferrule numbers match the diagram.
2. Crimp lugs with the correct crimping tool and size.
3. Wire is routed in ducts or cable ties, with bends and no sharp edges.
4. Leave slack for movement; avoid strain at terminals.
5. Tighten terminals to specified torque.

**Worked example**

The wireman strips 8 mm of insulation, crimps a pin lug, slides on a ferrule marked "L1-3" and fits the wire into the contactor terminal, tightening it.

**Common errors**

- Stripping too much insulation.
- Putting two wires under one terminal without a double ferrule.

---

## Unit 5 — Panel Assembly and Internal Wiring

### 5.1 Panel assembly and internal wiring

**Definition.** **Panel assembly** is mounting components on the back plate and door and wiring them according to the diagram and layout drawing.

**Key facts**

1. Mount components with correct spacing for heat dissipation and access.
2. Power wiring and control wiring are separated.
3. Incoming terminals are at the top or as per the design.
4. Keep wire lengths short and tidy; label components.
5. Use cable glands at entry points.

**Worked example**

To assemble a DOL panel, the wireman mounts the MCCB, contactor and overload relay on the DIN rail, wires the power circuit first, then the control circuit, and finally labels terminals.

**Common errors**

- Mounting heavy items without support.
- Mixing power and control wires in one bundle.

### 5.2 Test and measuring instruments — multimeter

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

---

## Unit 6 — Testing: Continuity and Insulation

### 6.1 Continuity and insulation resistance testing

**Definition.** **Continuity testing** checks a complete conducting path with a multimeter; **insulation resistance testing** uses a megger to measure resistance between conductors and earth.

**Key facts**

1. Continuity test is done with the supply off; low resistance or beep confirms a complete path.
2. A megger (typically 500 V for low-voltage panels) applies a test voltage and measures resistance in megaohms.
3. Disconnect sensitive electronic devices before megger testing.
4. Record readings; compare with the standard or the client's minimum.
5. Discharge the circuit after testing.

**Worked example**

Before energising, the wireman checks continuity of each control wire, then meggers phase to earth and notes each reading in the test sheet.

**Common errors**

- Testing continuity on a live circuit.
- Meggering with electronics connected.

> **🧠 Mnemonic — pre-energising test order**
> **C-I-F**
> C — Continuity
> I — Insulation resistance
> F — Functional (power-on) test
> *Why it sticks:* Dead tests first, live last.

---

## Unit 7 — Fault-Finding in Control Circuits

### 7.1 Fault-finding in control circuits

**Definition.** **Fault-finding** is the logical identification of why a control circuit does not work as designed.

**Key facts**

1. Gather symptoms and check the supply, fuses, MCB and control voltage first.
2. Use the diagram to trace the circuit step by step.
3. Typical faults: loose terminal, open overload contact, burnt coil, wrong wiring, stuck contactor.
4. Isolate and test each section with a multimeter.
5. Fix, retest and record.

**Worked example**

A motor does not start. Supply is available, the contactor coil is dead; checking, the wireman finds the stop button contact open and cleans/replaces it, then retests.

**Common errors**

- Changing parts without testing.
- Forgetting to switch off before touching wires.

---

## Unit 8 — Earthing Practice

### 8.1 Earthing practice

**Definition.** **Earthing** connects the metal parts of equipment to the general mass of the earth so that a fault current flows safely and protective devices operate.

**Key facts**

1. Panel body, doors and metal frames are connected to the earth bar.
2. Earth conductor is green or green-yellow and sized as per standard.
3. Earth electrodes include pipe, plate or rod, and earth resistance should be as low as practical.
4. Never connect earth through a switch or fuse.
5. Test earth continuity and resistance.

**Worked example**

The wireman bonds the panel door to the body with a flexible green-yellow earth strap and connects the main earth bar to the site earthing pit.

**Common errors**

- Using neutral as earth.
- Painted surfaces blocking the earth connection.

---

## Unit 9 — Documentation, Handover and Customer Interaction

### 9.1 Documentation and handover

**Definition.** **Documentation** is the record of what was installed and tested; **handover** is the formal transfer of the completed panel to the customer.

**Key facts**

1. As-built diagram, test sheet, component list and operating instructions are given.
2. The customer is shown operation and safety features.
3. Warranty and service contact are explained.
4. Sign-off is taken on the job completion form.
5. Tools and waste are cleared from the site.

**Worked example**

After commissioning, the wireman hands over the as-built drawing and megger report, demonstrates start/stop and emergency stop, and gets the customer's signature.

**Common errors**

- Leaving without the as-built drawing.
- Not explaining safe operation to the customer.

### 9.2 Customer interaction at site

**Definition.** **Customer interaction** at site means communicating politely and clearly with the customer while doing the work.

**Key facts**

1. Greet, explain the work and the shutdown time.
2. Keep the site tidy and do not touch personal items.
3. Seek approval before changes in scope or cost.
4. Listen to the customer's complaint and respond calmly.
5. Maintain a neat uniform and ID.

**Worked example**

The wireman informs the customer that the power will be off for two hours, agrees on the time, and after work shows the result and cleans up.

**Common errors**

- Starting work without informing the customer.
- Arguing about a complaint.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Electrical safety steps | I-L-T-T = Isolate, Lock, Tag, Test | I — Isolate the supply; L — Lock the switch; T — Tag it ("Men at work"); T — Test for dead |
| 2 | ESD precautions | WMBG | W — Wrist strap; M — Mat; B — Bags (anti-static); G — Ground yourself |
| 3 | first response to shock | SAFE | S — Switch off the supply; A — Assess breathing and pulse; F — First aid / CPR; E — Emergency call |
| 4 | Ohm's law triangle | V over I-R** (triangle with V on top, I and R at the bottom) | Cover V: I × R. Cover I: V ÷ R. Cover R: V ÷ I. |
| 5 | Power formulas | PIE | P — Power; I — Current; E — EMF (voltage), so P = I × E; also P = I²R |
| 6 | Designators | "R-C-L-D-Q-U" | R — Resistor, C — Capacitor, L — Inductor, D — Diode, Q — Transistor, U — IC |
| 7 | breaker trip mechanisms | T-M | T — Thermal for overload; M — Magnetic for short-circuit |
| 8 | factors in wire sizing | CAVE | C — Current of the load; A — Ambient temperature / bunching; V — Voltage drop; E — Environment and insulation |
| 9 | Meter connection | "Volts in Parallel, Amps in Series" (VPAS) | V — Voltage across (Parallel); A — Ammeter in Series |
| 10 | pre-energising test order | C-I-F | C — Continuity; I — Insulation resistance; F — Functional (power-on) test |

---

## Sources

- Adapted for safety, Ohm's law, multimeter and diagram reading from `01-School/Class-11/State/GA-Goa/Notes/Electronics-Technician_Notes.md`.
- Indian Standards for wiring and earthing (IS 732, IS 3043) — referenced generally.
- Parent syllabus: `01-School/Class-11/State/HP-Himachal-Pradesh/HP_Class-11_Vocational.md`.
- > ⚠️ Unverified — the HP ELE/Q7302 curriculum PDF was not opened; ratings, colour conventions and test voltages are typical practice and the applicable Indian Standard and site specification govern. Do not rely on the figures in worked examples.
