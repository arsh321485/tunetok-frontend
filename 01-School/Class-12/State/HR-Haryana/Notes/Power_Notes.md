---
notes_for: school|HR|Class-12|Vocational
board: BSEH
level: Class 12 (Senior Secondary, NSQF Vocational)
subject: Power (PWR 986)
textbook: BSEH NSQF syllabus 2025-26; PSSCIVE Power sector (distribution lineman/electrician) Class 12 handbook
session: 2026-27
mnemonic_count: 5
last_written: 2026-10-17
---

# BSEH Class 12 — Power (PWR 986): Complete Study Notes
*Based on the syllabus in `../HR_Class-12_Vocational.md` §3.5 · Textbook: BSEH NSQF syllabus 2025-26; PSSCIVE Power sector (distribution lineman/electrician) Class 12 handbook*

## How to use these notes
Each `##` is a syllabus unit and each `###` a session/sub-topic from the BSEH NSQF syllabus. Every sub-topic follows Definition, Key facts, Rules, Worked example, Common errors; mnemonic blocks are collected in the Master List at the end.

> ⚠️ Unverified — Unit and session names follow BSEH's 2025-26 NSQF document as transcribed in the parent file; no 2026-27 release was found. Content below is general textbook-level knowledge of the sector and may differ in detail from the BSEH/PSSCIVE student handbook.

---

## Unit 1 — Basic Electricity II (20 marks)
> ⚠️ Unverified — BSEH session-level topics were not transcribed; sub-topics below are standard content for each unit.

### 1.1 Ohm's law, resistance and circuits
**Definition.** **Ohm's law** states that at constant temperature the current through a conductor is proportional to the potential difference across it: V = I × R.
**Key facts**
1. V in volt, I in ampere, R in ohm
2. Series: R = R1 + R2 + R3, same current
3. Parallel: 1/R = 1/R1 + 1/R2, same voltage
4. Resistivity: R = ρL/A
**Rules**
- Power P = V × I = I²R = V²/R (watt)
- Energy = P × t (kWh)
**Worked example.** Two resistors of 6 ohm and 3 ohm in parallel: R = (6 × 3)/(6 + 3) = 2 ohm. On 12 V, I = 12/2 = 6 A.
**Common errors.** Adding resistances directly in parallel.
> **🧠 Mnemonic — Ohm's triangle**
> **VIR**
> V on top, I and R below
> *Why it sticks:* Cover the quantity you want: V = I × R, I = V/R, R = V/I.

### 1.2 AC fundamentals
**Definition.** **Alternating current** changes magnitude and direction periodically.
**Key facts**
1. India: 50 Hz, 230 V single-phase, 400 V three-phase
2. RMS value = peak/√2 (≈ 0.707 × peak)
3. Frequency f = 1/T
4. Impedance, reactance
**Rules**
- Vrms = Vm / √2
**Worked example.** Peak 325 V gives rms = 325/1.414 ≈ 230 V.
**Common errors.** Using peak as supply voltage.

### 1.3 Magnetism, electromagnetic induction and transformers
**Definition.** **Faraday's law**: induced emf equals the rate of change of magnetic flux linkage; a **transformer** changes AC voltage using mutual induction.
**Key facts**
1. Turns ratio: V1/V2 = N1/N2
2. Ideal power in = power out
3. Step-up and step-down
4. Losses: copper, iron
5. Rating in kVA
**Rules**
- V1/V2 = N1/N2 = I2/I1
**Worked example.** 11,000 V to 433 V needs N1/N2 = 25.4; secondary 100 turns need about 2,540 primary turns.
**Common errors.** Applying transformers to DC.

### 1.4 Three-phase supply, electrical measurement and wiring
**Definition.** **Three-phase supply** uses three voltages 120 degrees apart.
**Key facts**
1. Star: VL = √3 × VP, IL = IP
2. Delta: VL = VP, IL = √3 × IP
3. Instruments: ammeter in series, voltmeter in parallel, energy meter
4. Colours: red, yellow, blue phases, black neutral (as per current IS practice; verify)
**Rules**
- Line voltage 415 V, phase voltage 415/√3 ≈ 240 V
**Worked example.** Star phase voltage 230 V gives line voltage 230 × 1.732 ≈ 400 V.
**Common errors.** Connecting an ammeter in parallel.
> **🧠 Mnemonic — Star and delta**
> **SVL-DIL**
> Star: line voltage is root-3 times phase
> Delta: line current is root-3 times phase
> *Why it sticks:* Star raises Voltage, Delta raises current.

---

## Unit 2 — Observe the Operation and Maintenance of an 11 kV / 0.433 kV Distribution Substation (20 marks)

### 2.1 Layout and components of a distribution substation
**Definition.** A **distribution substation** steps 11 kV down to 0.433 kV (433 V) for consumers.
**Key facts**
1. Components: transformer, HT and LT switches, fuses, lightning arrestor, isolator, circuit breaker, busbar, meters, earthing
2. Types: pole mounted, plinth mounted, indoor
3. Cooling: oil-natural
**Rules**
- Check oil level, silica gel colour, and earthing
**Worked example.** A 100 kVA pole-mounted transformer supplies a village feeder.
**Common errors.** Mixing HT and LT sides.
> **🧠 Mnemonic — Substation flow**
> **HIFT-LC**
> H — HT line
> I — Isolator and fuse
> F — Fuse-protected
> T — Transformer
> L — LT panel
> C — Consumer feeder
> *Why it sticks:* Power flows from High to Low.

### 2.2 Operation and protection
**Definition.** **Protection** disconnects faulty equipment to avoid damage.
**Key facts**
1. Fuse, circuit breaker, relay, lightning arrestor
2. Overload and short-circuit faults
3. Earthing: resistance low
**Rules**
- Switch off load before opening an isolator
**Worked example.** An overload trips the breaker.
**Common errors.** Operating isolator on load.

### 2.3 Maintenance, records and observations
**Definition.** **Maintenance** is preventive and corrective care.
**Key facts**
1. Oil tests, tightening, cleaning insulators, thermography
2. Log load, voltage, oil temperature
3. Permit-to-work procedure
**Rules**
- Isolate, discharge, earth and permit before work
**Worked example.** Log transformer load daily and compare with rating.
**Common errors.** Working without a permit.

---

## Unit 3 — Safety Precautions for Electrical Work (12 marks)

### 3.1 Electrical hazards and PPE
**Definition.** **Electrical safety** prevents shock, burns and fire.
**Key facts**
1. Hazards: shock, arc flash, fire
2. PPE: insulated gloves, helmet, rubber mats, tools
**Rules**
- Treat every line as live until proved dead
**Worked example.** Use a tester before touching a conductor.
**Common errors.** Wet-hand operation.

### 3.2 Safe working procedures and fire/first aid
**Definition.** **Safe procedures** include lock-out/tag-out and permit-to-work.
**Key facts**
1. Lock-out, tag-out
2. Earthing
3. Fire: CO2 or dry powder on electrical fire
4. First aid: switch off, use insulating material, CPR
**Rules**
- Never use water on electrical fires
**Worked example.** Switch off the main before rescuing a person in contact with a live wire.
**Common errors.** Touching a victim before switching off.
> **🧠 Mnemonic — Electrical isolation**
> **IDEP**
> I — Isolate
> D — Discharge
> E — Earth
> P — Permit
> *Why it sticks:* Four steps before work.

---

## Unit 4 — Workplace Management, Safety and Health (8 marks)

### 4.1 Workplace organisation and teamwork
**Definition.** **Workplace management** keeps work orderly and efficient.
**Key facts**
1. 5S: Sort, Set in order, Shine, Standardise, Sustain
2. Records, tools, stores
3. Communication and teamwork
**Rules**
- Keep the workplace clean and tools in place
**Worked example.** Return tools to the board.
**Common errors.** Leaving tools around.
> **🧠 Mnemonic — 5S**
> **SSSSS**
> Sort
> Set in order
> Shine
> Standardise
> Sustain
> *Why it sticks:* Japanese workplace habit.

### 4.2 Health, environment and waste
**Definition.** **Occupational health** protects worker well-being.
**Key facts**
1. Ergonomics, hygiene, safe lifting
2. Waste disposal
3. Environmental care
**Rules**
- Dispose of waste as per rules
**Worked example.** Used transformer oil disposed through authorised handler.
**Common errors.** Open dumping.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 (1.1) | Ohm's triangle | VIR | V on top, I and R below |
| 2 (1.4) | Star and delta | SVL-DIL | Star: line voltage is root-3 times phase; Delta: line current is root-3 times phase |
| 3 (2.1) | Substation flow | HIFT-LC | H — HT line; I — Isolator and fuse; F — Fuse-protected; T — Transformer; L — LT panel; C — Consumer feeder |
| 4 (3.2) | Electrical isolation | IDEP | I — Isolate; D — Discharge; E — Earth; P — Permit |
| 5 (4.1) | 5S | SSSSS | Sort; Set in order; Shine; Standardise; Sustain |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/HR-Haryana/HR_Class-12_Vocational.md`
- BSEH, Class 12th NSQF Skill Subject Syllabus with Question Paper Design (2025-26): https://bseh.org.in/12th-qpdesign-nsqf-202425
- PSSCIVE / NCERT NSQF student handbook for the sector; NSQF, MSDE.
