---
notes_for: school|CG|Class-11|Vocational
board: CGBSE
level: Class 11 (Senior Secondary, Vocational, NSQF Level 3)
subject: Telecommunication
textbook: PSSCIVE/NCERT Telecom trade handbook (Level 3) and TSSC participant handbook
session: 2026-27
mnemonic_count: 17
last_written: 2026-10-10
---

# CGBSE Class 11 — Telecommunication (दूरसंचार): Complete Study Notes
*Based on the syllabus in `../CG_Class-11_Vocational.md` §4.3 · Sector Skill Council: TSSC · NSQF Level 3*

## How to use these notes
Each indicative unit of §4.3 is a `##` section; every named sub-item is a `###` with Definition, Key facts, a worked example or model case, Common errors and a decoded 🧠 mnemonic where there is a list. Part A (Employability Skills) is a common NCERT/PSSCIVE module and is not repeated here.

> ⚠️ Unverified — CGBSE's own unit headings and marks for Telecommunication could not be confirmed; the seven units below follow the syllabus file's "indicative units", and the Practical/OJT unit is added from the listed practicals. Numerical values (standards, ratings) are textbook-typical; follow the prescribed handbook where it differs.

---

## Unit 1 — Introduction to the telecom sector and its value chain


### 1.1 The telecom sector

**Definition.** The **telecom sector** covers all businesses that carry voice, data and video over distance: wireline, wireless (mobile), internet services, towers and equipment.

**Key facts**
1. India is among the world's largest telecom markets by subscribers, with mobile as the dominant segment
2. The regulator is TRAI (Telecom Regulatory Authority of India, set up 1997); licensing and policy rest with the Department of Telecommunications (DoT)
3. The Telecom Sector Skill Council (TSSC) defines job roles and qualification packs for the sector
4. Typical entry roles: customer premises equipment (CPE) installation technician, handset repair technician, tower/field technician

**Worked example.** *Q: Name the regulator and the skill council.* TRAI regulates tariffs and service quality; TSSC sets skill standards.

**Common errors.** Confusing TRAI (regulator) with DoT (licensor/policy-maker), or with the service providers themselves.

> ⚠️ Unverified — the current statute governing telecom licensing (Telecommunications Act, 2023 replacing the Telegraph Act, 1885) should be confirmed against the prescribed handbook before quoting section numbers; none are given here.


### 1.2 The telecom value chain

**Definition.** The **value chain** is the sequence of players that turn equipment into a service the customer uses.

**Key facts**
1. Equipment manufacturers (OEMs) make network gear and handsets
2. Infrastructure providers build towers, fibre and data centres
3. Service providers (operators) run the network and sell connectivity
4. Distribution and retail sell SIMs, devices and recharges
5. After-sales and field service installs and repairs CPE for customers

**Worked example.** A handset made by an OEM is sold by a retailer; the SIM comes from an operator whose signal is radiated from a tower owned by an infrastructure company; a technician fixes a fault later.

**Common errors.** Treating the operator as the only player; omitting after-sales service, where this trade's jobs sit.

> **🧠 Mnemonic — value chain order**
> **E-T-S-R-C**
> E — Equipment makers
> T — Towers and infrastructure
> S — Service providers
> R — Retail and distribution
> C — Customer care and field service
> *Why it sticks:* "Every Tower Serves Real Customers" follows the flow from factory to user.


---

## Unit 2 — Basic electricity and electronics for telecom


### 2.1 Components

**Definition.** **Electronic components** are the building blocks of circuits: resistors, capacitors, inductors, diodes, transistors and integrated circuits (ICs).

**Key facts**
1. Resistor opposes current (unit ohm, Ω); capacitor stores charge (farad, F); inductor stores energy in a magnetic field (henry, H)
2. Diode conducts one way (rectification); transistor amplifies or switches; IC packs many components on one chip
3. Resistors carry colour bands: digit, digit, multiplier, tolerance (gold ±5%, silver ±10%)

**Worked example.** Yellow-violet-red-gold = 4, 7, ×10², ±5% = 4700 Ω = 4.7 kΩ ±5%.

**Common errors.** Reading the bands from the wrong end (the tolerance band is the gold/silver one, read from the opposite side); polarity of electrolytic capacitors and diodes ignored.

> **🧠 Mnemonic — resistor colour code 0–9**
> **B.B. ROY of Great Britain had a Very Good Wife**
> Black 0
> Brown 1
> Red 2
> Orange 3
> Yellow 4
> Green 5
> Blue 6
> Violet 7
> Grey 8
> White 9
> *Why it sticks:* The standard sentence keeps the spectrum order after black and brown.


### 2.2 Circuits

**Definition.** A **circuit** is a closed path through which current flows from a source through a load and back.

**Key facts**
1. Ohm's law
2. Series: one path, same current, resistances add
3. Parallel: same voltage, branch currents add
4. Power P = V × I

**Rules / formulas.** V = I × R (V volt, I ampere, R ohm, for a constant-temperature conductor). Series: R = R1 + R2 + …. Parallel: 1/R = 1/R1 + 1/R2 + …. P = V × I watt.

**Worked example.** 6 Ω and 3 Ω in parallel: 1/R = 1/6 + 1/3 = 3/6, so R = 2 Ω. On 12 V the supply current is 12 / 2 = 6 A and power is 12 × 6 = 72 W.

**Common errors.** Adding resistors directly in parallel; using milliamps in a formula that needs amperes.

> **🧠 Mnemonic — Ohm's law triangle**
> **V over I-R**
> V — voltage on top
> I — current bottom left
> R — resistance bottom right
> *Why it sticks:* Cover the unknown with a finger: V = I × R, I = V / R, R = V / I.


### 2.3 Measuring instruments

**Definition.** **Measuring instruments** quantify electrical quantities: the multimeter (V, A, Ω, continuity), oscilloscope (waveforms), function generator (test signals), LCR meter and, for fibre, the optical power meter and OTDR.

**Key facts**
1. Ammeter connects in series, voltmeter in parallel
2. Digital multimeter ranges: DC V, AC V, current, resistance, diode and continuity buzzer
3. Power off and discharge before measuring resistance
4. Oscilloscope shows amplitude against time, giving frequency from the period

**Worked example.** To test a fuse: set the multimeter to continuity and touch both ends; a beep means a good fuse, no beep a blown one.

**Common errors.** Measuring current with the probes placed in parallel (shorts the supply); measuring resistance in a live circuit.

> **🧠 Mnemonic — meter connection**
> **A-S, V-P**
> A — Ammeter
> S — Series
> V — Voltmeter
> P — Parallel
> *Why it sticks:* A-S and V-P pair the first letters (invented).


---

## Unit 3 — Telecom fundamentals — signals, modulation, transmission media


### 3.1 Signals

**Definition.** A **signal** is a varying electrical, optical or radio quantity that carries information; it is analog (continuous) or digital (discrete levels).

**Key facts**
1. Frequency f = 1/T (hertz); bandwidth is the range of frequencies a channel passes
2. Analog voice is digitised by sampling, quantisation and encoding (PCM)
3. Digital signals resist noise and can be regenerated
4. Telephone speech band is about 300–3400 Hz; a sampling rate of 8000 samples/s is used for digital voice

**Worked example.** A wave with period 0.02 s has f = 1/0.02 = 50 Hz.

**Common errors.** Quoting bandwidth in bits per second (that is data rate); mixing up period and frequency.

> **🧠 Mnemonic — analog to digital steps**
> **S-Q-E**
> S — Sampling
> Q — Quantisation
> E — Encoding
> *Why it sticks:* "Sam Quietly Eats": sample, quantise, encode.


### 3.2 Modulation

**Definition.** **Modulation** is varying a property of a high-frequency carrier in step with the message signal so it can be transmitted.

**Key facts**
1. AM varies carrier amplitude, FM varies frequency, PM varies phase
2. Digital forms: ASK, FSK, PSK
3. Needed for practical antenna size, multiplexing and long-distance radio
4. FM resists amplitude noise better than AM but uses more bandwidth

**Worked example.** Medium-wave radio uses AM; FM broadcast (88–108 MHz in India) gives better music quality.

**Common errors.** Saying modulation changes the message; it changes the carrier.

> **🧠 Mnemonic — what the carrier can vary**
> **A-F-P**
> A — Amplitude
> F — Frequency
> P — Phase
> *Why it sticks:* "AFP" like a news agency name.


### 3.3 Transmission media

**Definition.** **Transmission media** are the paths carrying signals; guided (copper, optical fibre) or unguided (wireless).

**Key facts**
1. Guided media confine the signal; unguided radiate through air
2. Criteria: attenuation, bandwidth, interference, cost, ease of installation
3. Fibre has the highest bandwidth and immunity to electromagnetic interference
4. Copper is cheap and carries power too

**Worked example.** Choose fibre for a 10 km trunk link; twisted pair for a 50 m office run; wireless where cabling is impractical.

**Common errors.** Calling a satellite or mobile link "wired".


### 3.4 Copper cable

**Definition.** **Copper media** are twisted pair (UTP/STP) and coaxial cable.

**Key facts**
1. Twisting pairs cancels interference and reduces crosstalk
2. Ethernet categories such as Cat5e and Cat6; maximum Ethernet segment length 100 m
3. Coaxial cable has a centre conductor, insulator, shield and jacket
4. RJ45 connectors use the T568A or T568B colour order

**Rules / formulas.** T568B pin order: 1 white-orange, 2 orange, 3 white-green, 4 blue, 5 white-blue, 6 green, 7 white-brown, 8 brown. T568A swaps the orange and green pairs.

**Worked example.** A straight-through cable has the same standard at both ends; a crossover uses T568A at one and T568B at the other.

**Common errors.** Untwisting more than about 13 mm at the connector; mixing wire order within a pair.

> **🧠 Mnemonic — T568B order (invented)**
> **OO-GB-BG-BB**
> White-orange, orange
> White-green, blue
> White-blue, green
> White-brown, brown
> *Why it sticks:* Each pair is "white-colour then colour" except that green is split around the blue pair.


### 3.5 Optical fibre

**Definition.** **Optical fibre** is a glass or plastic strand that guides light by total internal reflection because the core has a higher refractive index than the cladding.

**Key facts**
1. Layers: core, cladding, coating (buffer)
2. Single-mode (core about 9 µm) for long distance; multimode (50 or 62.5 µm) for short links; cladding 125 µm
3. Operating windows near 850, 1310 and 1550 nm
4. Connectors SC, LC, ST, FC; joined by fusion or mechanical splicing

**Rules / formulas.** Total internal reflection needs light going from the denser to the rarer medium at an angle greater than the critical angle.

**Worked example.** A 40 km link uses single-mode fibre at 1550 nm because attenuation is lowest there.

**Common errors.** Bending the fibre below the minimum radius; looking into a live fibre end (invisible infrared harms eyes).

> **🧠 Mnemonic — fibre layers**
> **C-C-C**
> Core
> Cladding
> Coating
> *Why it sticks:* Inside out: carry, confine, cover.


### 3.6 Wireless

**Definition.** **Wireless transmission** carries information as radio (electromagnetic) waves radiated by an antenna and received by another.

**Key facts**
1. Speed in free space c = 3 × 10⁸ m/s; c = f × λ
2. Bands: VLF, LF, MF, HF, VHF, UHF, SHF, EHF; mobile services use UHF and SHF
3. Wi-Fi works at 2.4 and 5 GHz; Bluetooth at 2.4 GHz
4. Line of sight, obstacles and fading limit range

**Worked example.** For f = 900 MHz, λ = 3 × 10⁸ / 9 × 10⁸ = 0.33 m.

**Common errors.** Using MHz without converting to Hz in c = fλ.

> **🧠 Mnemonic — radio bands low to high**
> **V-L-M-H-V-U-S-E**
> Very Low (VLF)
> Low (LF)
> Medium (MF)
> High (HF)
> Very High (VHF)
> Ultra High (UHF)
> Super High (SHF)
> Extremely High (EHF)
> *Why it sticks:* The names themselves ascend; the letters are the acronym.


---

## Unit 4 — Mobile handset and customer premises equipment


### 4.1 Architecture

**Definition.** **Handset architecture** is the block layout of a mobile phone: radio section, baseband, application processor, power management, memory and interfaces.

**Key facts**
1. Antenna and RF transceiver with power amplifier
2. Baseband processor handles modem protocols; application processor runs the OS
3. PMIC distributes and regulates power from the battery and charger
4. Memory: RAM and flash storage; SIM interface for subscriber identity

**Worked example.** Received signal path: antenna, RF filter and transceiver, baseband, application processor, speaker or display.

**Common errors.** Mixing up baseband (modem) and application processor (apps).

> **🧠 Mnemonic — receive path**
> **A-R-B-A**
> Antenna
> RF section
> Baseband
> Application processor
> *Why it sticks:* The signal is first caught, then converted, decoded, then used.


### 4.2 Components

**Definition.** **Handset and CPE components** are the physical parts of a phone and of customer-side network devices.

**Key facts**
1. Handset: battery (Li-ion, about 3.7 V), display and touch panel, microphone, speaker, camera, charging port, SIM tray, vibrator
2. CPE: modem, Wi-Fi router, optical network terminal (ONT), set-top box, landline phone
3. Soldered SMD parts need hot-air rework; connectors are pluggable
4. Original parts maintain safety and signal quality

**Worked example.** A broadband setup: ONT turns fibre light into Ethernet, the router shares it over Wi-Fi.

**Common errors.** Calling CPE only the phone; CPE is any equipment at the customer's premises.


### 4.3 Common faults

**Definition.** A **fault** is a departure from normal operation; diagnosis finds its cause stepwise.

**Key facts**
1. No power: battery, power key, PMIC
2. Not charging: port, cable, charger
3. No network: SIM, antenna, RF section
4. No display, touch, audio or overheating from damaged parts or liquid ingress
5. For CPE: no link light, wrong settings, bad patch cord

**Worked example.** Router shows no internet light: check power, cable, then line signal and configuration, then replace the part found faulty.

**Common errors.** Replacing parts before testing the charger or SIM; opening a device without discharge or anti-static care.

> **🧠 Mnemonic — fault-finding routine**
> **O-I-M-R-T**
> Observe
> Isolate
> Measure
> Replace
> Test
> *Why it sticks:* Looks like "OIM, RT" in order of work.


---

## Unit 5 — Mobile network basics


### 5.1 Cell architecture

**Definition.** A **cell** is the geographic area covered by one base station; the network is a honeycomb of cells reusing frequencies.

**Key facts**
1. Cells are drawn as hexagons; frequency reuse raises capacity
2. Cluster size N = i² + ij + j² (3, 4, 7, 12 …)
3. Handoff moves a call between cells without drop
4. Types by size: macro, micro, pico, femto; sectorised antennas split cells

**Worked example.** For i = 2, j = 1: N = 4 + 2 + 1 = 7, the classic seven-cell cluster.

**Common errors.** Thinking adjacent cells use the same frequencies; they use different sets.

> **🧠 Mnemonic — cell sizes large to small**
> **M-M-P-F**
> Macro
> Micro
> Pico
> Femto
> *Why it sticks:* "Many Mice Play Football": shrinking.


### 5.2 Base station

**Definition.** A **base station** is the site that sends and receives radio signals to handsets and connects them to the core network.

**Key facts**
1. Components: tower, antennas, feeder cables, radio and baseband units, power supply with battery backup
2. Names by generation: BTS (2G), NodeB (3G), eNodeB (4G), gNB (5G)
3. BTS is controlled by a BSC; calls are switched by an MSC in 2G
4. Grounding and lightning protection are essential

**Worked example.** A 4G tower is an eNodeB connected through the backhaul (fibre or microwave) to the core.

**Common errors.** Using "BTS" for all generations.

> **🧠 Mnemonic — base station names**
> **2-3-4-5**
> 2G — BTS
> 3G — NodeB
> 4G — eNodeB
> 5G — gNB
> *Why it sticks:* Each name is one step richer: "B-N-e-g".


### 5.3 GSM, CDMA and LTE generations

**Definition.** **Generations (G)** mark successive mobile technologies.

**Key facts**
1. 1G: analog voice (AMPS)
2. 2G: digital voice, SMS; GSM uses TDMA/FDMA, CDMA (IS-95) uses codes; GPRS and EDGE are 2.5G data
3. 3G: UMTS/WCDMA and CDMA2000, mobile internet
4. 4G: LTE, all-IP, OFDMA; voice over IP (VoLTE)
5. 5G: New Radio, high speed, low latency, IoT (India launched commercial 5G in October 2022)

**Worked example.** *Q: Which generation introduced SMS and digital voice?* 2G (GSM).

**Common errors.** Treating GSM and CDMA as different generations rather than competing 2G technologies; assuming LTE is full 4G speed.

> **🧠 Mnemonic — generations**
> **A-D-D-L-N**
> Analog (1G)
> Digital voice (2G)
> Data (3G)
> LTE IP (4G)
> New Radio (5G)
> *Why it sticks:* "Ants Dig Deep Large Nests."


---

## Unit 6 — Installation and maintenance of customer premises equipment


### 6.1 Installation of CPE

**Definition.** **CPE installation** is setting up, connecting and configuring customer-side equipment so the service works.

**Key facts**
1. Steps: site survey, positioning, cabling, powering, configuration, testing, handover
2. Place routers centrally, away from metal and microwave ovens
3. Label cables; use correct connectors; record serial numbers
4. Test signal level and speed before leaving

**Worked example.** New fibre broadband: fix ONT near the entry point, connect patch cord, plug router, set SSID and password, run a speed test, brief the customer.

**Common errors.** Leaving default passwords; bending fibre sharply; skipping the customer sign-off.

> **🧠 Mnemonic — install sequence**
> **S-P-C-C-T-H**
> Survey
> Position
> Cable
> Configure
> Test
> Handover
> *Why it sticks:* Say it as "Safe Plans Create Cleaner, Tested Homes."


### 6.2 Maintenance of CPE

**Definition.** **Maintenance** keeps equipment working: preventive (scheduled) and corrective (after a fault).

**Key facts**
1. Clean dust and vents; check connectors and cords
2. Update firmware and back up settings
3. Keep a log of faults and visits
4. Escalate unresolved faults to the next support level

**Worked example.** A quarterly visit finds a loose RJ45 plug; re-crimping it prevents repeat outages.

**Common errors.** Waiting for failure only; resetting devices without saving configuration.


---

## Unit 7 — Safety practices, including working at height and electrical safety


### 7.1 General safety practices

**Definition.** **Safety practice** is the set of rules and gear that prevent injury and damage at work.

**Key facts**
1. Wear personal protective equipment (PPE): helmet, gloves, shoes, goggles
2. Keep the workplace tidy; know the exits, first-aid box and extinguishers
3. Use correct tools; report hazards and accidents
4. ESD wrist straps protect electronics

**Worked example.** Before soldering: tie hair, wear goggles, ventilate, keep the iron on its stand.

**Common errors.** Treating PPE as optional for short jobs.


### 7.2 Working at height

**Definition.** **Working at height** means any work where a fall can cause injury, such as on towers, roofs and ladders.

**Key facts**
1. Use a full-body harness, double lanyard, helmet and anchor points
2. Only trained, medically fit workers climb towers; never alone
3. Ladder at 1:4 slope (1 m out for each 4 m up)
4. Do not climb in rain, lightning or high wind

**Worked example.** Before a tower climb: inspect harness, tag anchor points, inform control, climb with a buddy.

**Common errors.** Clipping to an unrated point; carrying tools in hand instead of a pouch.

> ⚠️ Unverified — the exact height threshold that legally defines "work at height" in Indian rules was not confirmed.

> **🧠 Mnemonic — height safety**
> **H-A-L-T**
> Helmet
> Anchor point
> Lanyard and harness
> Training and buddy
> *Why it sticks:* Stop (HALT) before you climb.


### 7.3 Electrical safety

**Definition.** **Electrical safety** means working so that shock, burns and fire from electricity are prevented.

**Key facts**
1. Isolate and lock out the supply before work; test it is dead
2. Earthing, MCB/ELCB, insulated tools and dry hands
3. Telecom exchanges use low-voltage DC (nominal 48 V) but mains is still lethal
4. Use a CO₂ or dry-powder extinguisher on electrical fires, never water

**Worked example.** Victim stuck to a live wire: switch off, or push away with dry wood; then call help and give CPR if needed.

**Common errors.** Touching the victim before cutting the supply.

> **🧠 Mnemonic — shock response**
> **S-I-C-C**
> Switch off
> Insulate and separate
> Call help
> CPR
> *Why it sticks:* Four steps in order.


---

## Unit 8 — Practical work and on-the-job training


### 8.1 Soldering and component identification

**Definition.** **Soldering** joins parts with molten solder; **component identification** is naming parts from their markings.

**Key facts**
1. Iron 25–40 W; flux helps flow; joint should be shiny and cone shaped
2. Heat the pad and lead, then add solder
3. Identify resistors by colour, capacitors by value print and polarity stripe
4. A dull, ball-like joint is a dry joint

**Worked example.** Fix an LED to a PCB: bend leads, insert, solder, trim, test.

**Common errors.** Heating solder instead of the joint; overheating pads.


### 8.2 Handset and CPE fault diagnosis and repair

**Definition.** Hands-on use of the routine in 4.3 on actual devices.

**Key facts**
1. Record symptom first
2. Use multimeter and bench supply
3. Replace battery or port after checks
4. Test calls, charging and Wi-Fi after repair

**Worked example.** A phone not charging: test cable and charger, inspect port, measure voltage at port, replace port, retest.

**Common errors.** Using a charger of wrong rating.


### 8.3 Cable and connector work

**Definition.** Terminating cables and connectors so a link carries signal properly.

**Key facts**
1. Crimp RJ45 to T568B; check with a cable tester
2. Strip coaxial without nicking the shield; fit F or BNC connectors
3. Fibre splice and connector cleaning with lint-free wipes
4. Label and bundle neatly

**Worked example.** Make a 1 m patch cord, test all 8 lines show on the tester.

**Common errors.** Wrong order crimped; not clicking the plug fully.


### 8.4 Practical file and field visit

**Definition.** The **practical file** records experiments; the **field visit / OJT report** records industry exposure.

**Key facts**
1. Each entry: aim, apparatus, procedure, observations, result
2. Visit a telecom shop, tower or exchange; note safety and roles
3. Viva voce tests understanding
4. Submit a signed report

**Worked example.** Report outline: organisation, role of staff, equipment seen, safety rules, learning.

**Common errors.** Copying without observations; no date or signature.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | value chain order | E-T-S-R-C | E — Equipment makers; T — Towers and infrastructure; S — Service providers; R — Retail and distribution; C — Customer care and field service |
| 2 | resistor colour code 0–9 | B.B. ROY of Great Britain had a Very Good Wife | Black 0; Brown 1; Red 2; Orange 3; Yellow 4; Green 5; Blue 6; Violet 7; Grey 8; White 9 |
| 3 | Ohm's law triangle | V over I-R | V — voltage on top; I — current bottom left; R — resistance bottom right |
| 4 | meter connection | A-S, V-P | A — Ammeter; S — Series; V — Voltmeter; P — Parallel |
| 5 | analog to digital steps | S-Q-E | S — Sampling; Q — Quantisation; E — Encoding |
| 6 | what the carrier can vary | A-F-P | A — Amplitude; F — Frequency; P — Phase |
| 7 | T568B order (invented) | OO-GB-BG-BB | White-orange, orange; White-green, blue; White-blue, green; White-brown, brown |
| 8 | fibre layers | C-C-C | Core; Cladding; Coating |
| 9 | radio bands low to high | V-L-M-H-V-U-S-E | Very Low (VLF); Low (LF); Medium (MF); High (HF); Very High (VHF); Ultra High (UHF); Super High (SHF); Extremely High (EHF) |
| 10 | receive path | A-R-B-A | Antenna; RF section; Baseband; Application processor |
| 11 | fault-finding routine | O-I-M-R-T | Observe; Isolate; Measure; Replace; Test |
| 12 | cell sizes large to small | M-M-P-F | Macro; Micro; Pico; Femto |
| 13 | base station names | 2-3-4-5 | 2G — BTS; 3G — NodeB; 4G — eNodeB; 5G — gNB |
| 14 | generations | A-D-D-L-N | Analog (1G); Digital voice (2G); Data (3G); LTE IP (4G); New Radio (5G) |
| 15 | install sequence | S-P-C-C-T-H | Survey; Position; Cable; Configure; Test; Handover |
| 16 | height safety | H-A-L-T | Helmet; Anchor point; Lanyard and harness; Training and buddy |
| 17 | shock response | S-I-C-C | Switch off; Insulate and separate; Call help; CPR |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/CG-Chhattisgarh/CG_Class-11_Vocational.md` §3, §4.3, §5.
- PSSCIVE (NCERT) vocational handbooks for Telecom, Level 3; TSSC participant handbook.
- Standard electronics and telecom texts (Ohm's law, resistor colour code, ITU frequency bands, 3GPP generations).
- Mnemonics marked "invented" have no standard form; the rest are widely taught.
