---
notes_for: school|JH|Class-12|Vocational
board: JAC
level: Class 12 (Senior Secondary, NSQF Level 4 Vocational)
subject: Field Technician Computing and Peripherals
textbook: PSSCIVE (NCERT) Electronics student handbook; Electronics Sector Skills Council of India (ESSCI) qualification pack
session: 2026-27
mnemonic_count: 6
last_written: 2026-10-17
---

# JAC Class 12 Vocational — Field Technician (Computing and Peripherals / Other Home Appliances): Complete Study Notes
*Based on the syllabus in `../JH_Class-12_Vocational.md` §4 (ESSCI row) · Textbook: PSSCIVE Electronics handbook*

## How to use these notes
Each `##` unit is one Indicative Part B unit from the syllabus row. Mnemonics are collected in the Master List.

> ⚠️ Unverified — the syllabus lists indicative units only; JAC's actual titles are unconfirmed. No sibling HR notes existed for this role, so content is written from general electronics-servicing knowledge. Always disconnect mains power before opening any device.

---

## Unit 1 — Electronic components and circuits

### 1.1 Electronic components and circuits
**Definition.** An **electronic component** is a basic device (resistor, capacitor, diode, transistor) that controls current in a **circuit**, a closed path for current.
**Key facts**
1. Passive: resistor (opposes current, unit ohm), capacitor (stores charge, unit farad), inductor (henry). Active: diode (one-way), LED, transistor (switch/amplifier), IC.
2. Ohm's law: V = I x R. Power P = V x I.
3. Series: same current, R_total = R1 + R2. Parallel: same voltage, 1/R_total = 1/R1 + 1/R2.
4. Resistor colour code: Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9; gold 5% tolerance, silver 10%.
5. Instruments: multimeter (voltage, current, resistance, continuity), CRO.
**Worked example.** Bands Brown-Black-Red-Gold: 1, 0, x100 = 1,000 ohm = 1 kilo-ohm, 5%.
**Common errors.** Reversing a polarised capacitor or diode; measuring resistance in a powered circuit.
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
> *Why it sticks:* standard electronics rhyme with the colours in order.

## Unit 2 — Soldering and de-soldering

### 2.1 Soldering and de-soldering
**Definition.** **Soldering** joins metal parts using molten solder (an alloy such as tin-lead or lead-free tin-silver-copper); **de-soldering** removes solder to take a part off.
**Key facts**
1. Tools: soldering iron (25-40 W for PCB work), solder wire with flux core, stand, sponge or brass wool, solder sucker, desoldering wick, flux.
2. Steps: heat the joint (pad and lead) for 2-3 seconds, feed solder to the joint, remove solder, then iron, let it cool undisturbed.
3. A good joint is shiny, smooth and cone-shaped; a **dry joint** is dull and cracked and gives intermittent faults.
4. Safety: ventilation (fumes), do not touch the tip, return iron to the stand, use heat sink for sensitive parts.
**Worked example.** Replacing a capacitor: heat the pad, remove the solder with a sucker, pull the old part, insert the new one with right polarity, solder, trim leads.
**Common errors.** Applying solder to the iron instead of the joint; overheating the pad, lifting the track.
> **🧠 Mnemonic — Good soldering**
> **"HFRC"** — Heat, Feed, Remove, Cool
> H — Heat the joint
> F — Feed the solder
> R — Remove solder, then iron
> C — Cool undisturbed
> *Why it sticks:* four steps in a fixed order.

## Unit 3 — Assembly and disassembly of computing devices

### 3.1 Assembly and disassembly of computing devices
**Definition.** **Assembly** is putting together hardware components into a working computer; **disassembly** is taking them apart safely.
**Key facts**
1. Components: cabinet, SMPS (power supply), motherboard, CPU and cooler, RAM, storage (HDD/SSD), graphics card, optical drive, cables, I/O ports.
2. Assembly order: fit CPU and cooler, RAM on motherboard, mount in cabinet, SMPS, storage, expansion cards, connect power and data cables, front-panel connectors, test boot (POST), install OS.
3. Precautions: switch off and unplug, wear an anti-static wrist strap or touch metal, hold boards by edges, use the right screwdriver.
4. Storage: SATA/NVMe; RAM types DDR4/DDR5 are not interchangeable.
**Worked example.** Disassembly: shut down, unplug, open side panel, remove power connectors, detach drives, RAM, cards, then motherboard; label screws.
**Common errors.** Static discharge damaging chips; forcing RAM in the wrong orientation; forgetting thermal paste.
> **🧠 Mnemonic — Assembly order**
> **"CRM-SPOT"** — CPU, RAM, Mount board, SMPS, Peripherals/drives, Other cards, Test
> C — CPU
> R — RAM
> M — Mount motherboard
> S — SMPS
> P — Storage (drives)
> O — Other cards
> T — Test boot
> *Why it sticks:* a spot-check from CPU to boot.

## Unit 4 — Fault diagnosis and repair

### 4.1 Fault diagnosis and repair
**Definition.** **Fault diagnosis** is systematically locating the cause of a malfunction; **repair** is correcting it by adjustment, repair or replacement.
**Key facts**
1. Approach: gather information, observe symptoms, check power and connections, isolate hardware vs software, substitute known-good parts, repair, test.
2. Common faults: no power (SMPS, cable, fuse), no display (RAM, graphics, monitor cable), beep codes at POST, overheating (dust, fan), slow system (software, disk).
3. Peripherals: printer jams and clogged nozzles; keyboard/mouse connection; monitor backlight; UPS battery.
4. Home appliances: fan capacitor faults, mixer carbon brushes, iron thermostat; use multimeter continuity tests.
5. Keep service log; do not delete customer data without consent.
**Worked example.** PC dead: check socket supply, power cord, switch of SMPS; if the fan spins but no display, reseat RAM.
**Common errors.** Replacing parts at random; testing live circuits without insulation.
> **🧠 Mnemonic — Fault finding**
> **"PCRS"** — Power, Cables, RAM, Software
> P — Power supply
> C — Cables and connectors
> R — RAM and parts
> S — Software
> *Why it sticks:* check the simplest first.

## Unit 5 — Installation and commissioning

### 5.1 Installation and commissioning
**Definition.** **Installation** is setting up a device at the customer's site; **commissioning** is testing and handing over a working system.
**Key facts**
1. Steps: site check (earthing, power, space), unpack and inspect, connect, install drivers/OS, configure (network, printer), test, demonstrate, hand over documents and warranty card.
2. Network setup: connect router, configure Wi-Fi password, assign IP.
3. Earthing and a stabiliser/UPS protect equipment.
4. Customer sign-off on a job card.
**Worked example.** Installing a printer: connect power and USB, install driver, align cartridges, print a test page, show the user how to load paper.
**Common errors.** Skipping earthing; leaving without a demonstration.
> **🧠 Mnemonic — Commissioning steps**
> **"SUCTD"** — Site check, Unpack, Connect, Test, Demo
> S — Site check
> U — Unpack and inspect
> C — Connect and configure
> T — Test
> D — Demonstrate and hand over
> *Why it sticks:* a checklist for every visit.

## Unit 6 — Customer handling and service reporting

### 6.1 Customer handling and service reporting
**Definition.** **Customer handling** is behaving professionally with customers; **service reporting** is documenting the work done.
**Key facts**
1. Greet, show ID, explain the fault and cost before starting, protect floors and property, keep premises clean.
2. Job card: customer details, date, product and serial number, complaint, work done, parts used, charges, signature.
3. Warranty: in-warranty repairs free of charge for covered faults; record the warranty status.
4. Follow-up call; manage complaints politely; escalate when needed.
**Worked example.** After replacing a fan, complete the job card, get the customer's signature, hand over the bill and warranty on the part.
**Common errors.** Charging without quoting; not recording the serial number.
> **🧠 Mnemonic — Job card contents**
> **"CPCWS"** — Customer, Product, Complaint, Work done, Signature
> C — Customer details
> P — Product and serial no.
> C — Complaint
> W — Work done and parts
> S — Signature
> *Why it sticks:* the "who, what, why, how, agreed" of every visit.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Resistor colour code | B B ROY of Great Britain had a Very Good Wife | Black 0 to White 9 |
| 2 | Soldering | HFRC | Heat, Feed, Remove, Cool |
| 3 | Assembly order | CRM-SPOT | CPU, RAM, Mount, SMPS, Storage, Other cards, Test |
| 4 | Fault finding | PCRS | Power, Cables, RAM, Software |
| 5 | Commissioning | SUCTD | Site check, Unpack, Connect, Test, Demo |
| 6 | Job card | CPCWS | Customer, Product, Complaint, Work done, Signature |

---

## Sources
- Parent syllabus: `../JH_Class-12_Vocational.md` §4
- PSSCIVE/NCERT Electronics student handbook; ESSCI qualification packs (Field Technician - Computing and Peripherals; Field Technician - Other Home Appliances)
- IEC resistor colour code (standard)
