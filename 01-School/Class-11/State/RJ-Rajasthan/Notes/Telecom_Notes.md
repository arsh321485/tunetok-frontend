---
notes_for: school|RJ|Class-11|Vocational
board: RBSE / BSER (Board of Secondary Education Rajasthan, Ajmer)
level: Class 11 (Senior Secondary, Vocational, NSQF Level 3)
subject: Telecom (Vocational trade)
textbook: PSSCIVE / Telecom Sector Skill Council (TSSC) Class 11 vocational material
session: 2026-27
units_covered: 7
mnemonic_count: 13
last_written: 2026-10-14
---

# Rajasthan (RBSE) Class 11 Vocational — Telecom: Complete Study Notes
*Based on the syllabus in `../RJ_Class-11_Vocational.md` §3.1-§3.2 · Sector Skill Council: Telecom Sector Skill Council*

> ⚠️ Unverified — Part B unit list is the standard PSSCIVE/SSC reconstruction, not a confirmed RBSE transcription.

## How to use these notes
Seven Part B units, each a `##` section split into `###` sub-topics. Each sub-topic has a definition, key facts, rules or formulas, a worked example, common errors and, where a list or sequence exists, a brain-icon mnemonic. All mnemonics are collected in the Master List at the end. Telecom specifications and regulations change quickly; where a number or rule is given as typical it is flagged, and the current TRAI or DoT notification governs. Legal and regulatory statements are general and no section numbers are quoted.

---

## Unit 1 — Telecom network overview

### 1.1 Basics of telecommunication

**Definition.** **Telecommunication** is the transmission of information (voice, data, video) over a distance by electrical, optical or radio means. A basic communication system has a **sender (source)**, **transmitter**, **channel (medium)**, **receiver** and **destination**, with possible **noise** in the channel.

**Key facts**
1. **Analogue signal** varies continuously; **digital signal** has discrete levels (0 and 1). Digital signals resist noise better and can be regenerated, compressed and encrypted.
2. **Bandwidth** is the range of frequencies a channel carries (Hz); for digital links the term also describes data rate (bits per second, bps). Units: kbps, Mbps, Gbps.
3. **Frequency** f (Hz) and **wavelength** lambda (m) are related by c = f x lambda, where c = 3 x 10^8 m/s.
4. **Modes of transmission**: **simplex** (one direction only, like radio broadcast), **half duplex** (both directions but one at a time, walkie-talkie), **full duplex** (both at once, telephone).
5. **Switching**: circuit switching (dedicated path, classic PSTN) vs packet switching (data in packets, the Internet).
6. **Decibel (dB)**: a ratio unit. dB = 10 log10(P2/P1). **dBm** is power relative to 1 mW: 1 mW = 0 dBm; 1 W = 30 dBm.
7. **Multiplexing** shares one channel among many users: FDM (frequency), TDM (time), CDM/CDMA (code), WDM (wavelength, for fibre).

**Worked example.** A GSM 900 MHz signal has wavelength lambda = 3 x 10^8 / 900 x 10^6 = 0.333 m (about 33 cm). A quarter-wave antenna is therefore about 8.3 cm long.
A transmitter of 20 W is 10 log(20,000 mW/1 mW) = 10 log(20,000) = 43 dBm.

**Common errors**
- Confusing bit (b) and byte (B): 8 Mbps is 1 MB per second (ideal).
- Mixing dB (ratio) with dBm (absolute power).

> **🧠 Mnemonic — Communication modes**
> **"Simplex = Sing one way; Half = Hold on; Full = Free both"**
> Simplex — one direction only (radio)
> Half-duplex — both ways, one at a time (walkie-talkie)
> Full-duplex — both ways simultaneously (phone call)
> *Why it sticks:* S-H-F in increasing freedom.

### 1.2 Evolution of mobile generations

**Key facts**
1. **1G** (1980s): analogue voice only (AMPS in the USA; India had limited early use).
2. **2G** (1990s): digital voice, SMS; **GSM** (TDMA based) and **CDMA** standards; data via GPRS/EDGE (2.5G).
3. **3G** (2000s): mobile broadband, video calling; UMTS/WCDMA, HSPA.
4. **4G / LTE**: all-IP, high speed broadband, VoLTE; Reliance Jio launched India's all-4G network in 2016. ⚠️ Unverified — launch year given from general knowledge.
5. **5G (NR - New Radio)**: higher speeds, low latency, massive device connections; its three usage classes are **eMBB** (enhanced mobile broadband), **URLLC** (ultra-reliable low-latency communications) and **mMTC** (massive machine-type communications). 5G services started in India in October 2022. ⚠️ Unverified — month and year from general knowledge.
6. Network evolution brings bigger bandwidth, lower latency, and new uses: streaming, e-health, IoT, smart cities, agriculture drones.

> **🧠 Mnemonic — 5G use classes**
> **"eMBB, URLLC, mMTC" - "Speed, Quick, Many"**
> eMBB — enhanced Mobile BroadBand (Speed)
> URLLC — Ultra-Reliable Low-Latency (Quick, mission-critical)
> mMTC — massive Machine-Type Communication (Many devices)
> *Why it sticks:* three one-word cues: Speed, Quick, Many.

### 1.3 The cellular network architecture

**Definition.** A **cellular network** divides a service area into **cells**, each served by a base station, so the same frequencies can be reused in distant cells.

**Key facts**
1. **Cell** shape is drawn as a hexagon; sizes: macro, micro, pico, femto. **Frequency reuse** raises capacity. **Handover (handoff)** passes a call from one cell to another without drop. **Roaming** lets a subscriber use another operator's network or area.
2. **GSM architecture**: **MS** (mobile station = handset + SIM) -> **BTS** (base transceiver station; antenna and radio) -> **BSC** (base station controller) -> **MSC** (mobile switching centre) -> PSTN / other networks. Databases: **HLR** (home location register: subscriber data), **VLR** (visitor location register), **AuC** (authentication centre), **EIR** (equipment identity register; stores IMEIs, black/white lists).
3. **4G LTE**: handset (UE) -> **eNodeB** -> core network (EPC). **5G**: UE -> **gNodeB** -> 5G core.
4. **Spectrum** in India is allotted by the Department of Telecommunications (DoT) through auctions; common bands are 800, 900, 1800, 2100, 2300, 2500 and 3300 MHz, with 5G in 3.3 GHz and 26 GHz. ⚠️ Unverified — band list is a general indication.
5. **Regulators**: **TRAI** (Telecom Regulatory Authority of India) recommends policy, regulates tariffs and protects consumers; **DoT** licenses and manages spectrum; TDSAT settles disputes. Public telecom operators include BSNL, MTNL, Bharti Airtel, Reliance Jio and Vodafone Idea.
6. Network layers: access (last mile) -> aggregation/transport (backhaul) -> core.
7. Rajasthan context: large area with sparse population requires many towers across the desert; BharatNet extends optical fibre to gram panchayats. ⚠️ Unverified — project status varies.

> **🧠 Mnemonic — GSM chain**
> **"My Boss Bought Me Pizza"** (MS - BTS - BSC - MSC - PSTN)
> My — MS (mobile station)
> Boss — BTS
> Bought — BSC
> Me — MSC
> Pizza — PSTN
> *Why it sticks:* a silly sentence listing the call path in order.

### 1.4 Fixed-line telephony, PSTN, broadband and the Internet

**Key facts**
1. **PSTN**: public switched telephone network using exchanges. A telephone connects by a **local loop** (twisted copper pair) to the exchange. Phone numbers are allotted under the National Numbering Plan. 
2. **Broadband**: copper (ADSL), fibre (FTTH/FTTx), cable, fixed wireless. Typical speeds are in Mbps. 
3. **Internet basics**: IP address identifies a device (IPv4: 32 bits, e.g. 192.168.1.1; IPv6: 128 bits); DNS translates names to addresses; router connects networks; modem converts signals; Wi-Fi (IEEE 802.11) gives wireless local access in 2.4 and 5 GHz bands.
4. **VoIP** carries voice as data packets. **IoT** connects sensors.
5. **Topologies** of LAN: bus, star, ring, mesh.
6. **OSI model** (7 layers): Physical, Data link, Network, Transport, Session, Presentation, Application.

> **🧠 Mnemonic — OSI layers (bottom to top)**
> **"Please Do Not Throw Sausage Pizza Away"**
> P — Physical
> D — Data link
> N — Network
> T — Transport
> S — Session
> P — Presentation
> A — Application
> *Why it sticks:* a well-known classroom sentence in bottom-to-top order.

---

## Unit 2 — Transmission media and connectors

### 2.1 Guided media: copper cables

**Definition.** **Transmission media** carry signals between devices. **Guided media** are physical cables; **unguided** media are wireless.

**Key facts**
1. **Twisted pair**: pairs of copper wires twisted to cancel crosstalk and noise. **UTP** (unshielded) and **STP** (shielded). Categories: Cat5e (up to 1 Gbps, 100 m), Cat6 (up to 1 Gbps at 100 m and 10 Gbps at shorter run), Cat6a. Maximum LAN cable length is 100 m. ⚠️ Unverified — speed limits are commonly stated and may vary.
2. **Coaxial cable**: central copper conductor, insulator, braided shield, outer jacket; used for cable TV, CCTV and antenna feeders; types RG-6, RG-59, RG-58; characteristic impedance 75 ohm for TV and 50 ohm for radio systems.
3. **Telephone cable**: 2-wire or multi-pair (jelly-filled for outdoor use).
4. **Colour code** of 4-pair Ethernet cable: **T568B** order: white-orange, orange, white-green, blue, white-blue, green, white-brown, brown. **T568A** swaps the orange and green pairs. A **straight-through** cable has the same standard at both ends; a **crossover** has T568A at one end and T568B at the other.
5. Attenuation (loss of signal strength) increases with length and frequency; copper cables need repeaters or amplifiers over long distances.

> **🧠 Mnemonic — T568B wire order**
> **"Orange White, Orange, Green White, Blue, Blue White, Green, Brown White, Brown"**
> 1 — white-orange
> 2 — orange
> 3 — white-green
> 4 — blue
> 5 — white-blue
> 6 — green
> 7 — white-brown
> 8 — brown
> *Why it sticks:* the pattern is "orange pair, green-white, blue pair, green, brown pair": pins 3 and 6 are the green pair split around the blue pair.

### 2.2 Optical fibre

**Definition.** **Optical fibre** is a thin strand of glass or plastic that carries light signals by **total internal reflection**.

**Key facts**
1. Structure: **core** (carries light, higher refractive index), **cladding** (lower refractive index), **coating/buffer**, **strength members** (aramid), **jacket**.
2. Types: **single-mode fibre (SMF)** - core about 9 micrometre, a single path, long distances (tens of km), laser source, used in telecom backbone, FTTH and BharatNet; **multi-mode fibre (MMF)** - core 50 or 62.5 micrometre, several paths, short distances (hundreds of metres), LED/VCSEL source, used in buildings and data centres. Cladding is 125 micrometre for standard fibres.
3. **Advantages**: huge bandwidth, low loss, immunity to electromagnetic interference, light weight, security. Limitations: fragile, special tools and skills for splicing, cost.
4. **Losses**: attenuation, dispersion, bending loss, connector and splice loss.
5. **Wavelength windows**: 850 nm and 1300 nm (multimode), 1310 nm and 1550 nm (single-mode).
6. **Splicing**: fusion splice (fusion splicer arcs and joins fibres; low loss) or mechanical splice.
7. **Cables**: loose-tube (outdoor), tight-buffer (indoor), armoured; laid by duct, direct burial or aerial on poles. **OTDR** (Optical Time Domain Reflectometer) finds faults and measures loss; **power meter and light source** test link loss; **visual fault locator** shows breaks with red light.
8. **Safety**: never look into a live fibre end; use proper disposal of fibre shards.

**Worked example.** A link of 10 km has loss 0.35 dB/km at 1310 nm, with 2 connectors at 0.5 dB each and 3 splices at 0.1 dB each. Total loss = 10 x 0.35 + 2 x 0.5 + 3 x 0.1 = 3.5 + 1.0 + 0.3 = 4.8 dB.

**Common errors**
- Bending fibre sharply; cleaning connector ends with fingers; looking at the end of the fibre.

### 2.3 Unguided (wireless) media

**Key facts**
1. **Radio waves** (kHz-GHz), **microwaves** (GHz, line of sight; used in point-to-point links and satellite), **infrared** (short range, remote controls).
2. **Satellite communication**: geostationary orbit about 35,786 km above the equator; VSAT used in remote areas; Indian satellites (INSAT/GSAT) by ISRO. ⚠️ Unverified — altitude is the standard textbook figure.
3. Propagation: ground wave, sky wave, line of sight; effects: reflection, refraction, diffraction, scattering, fading.
4. Frequency bands: low frequency travels farther and penetrates better; high frequency (5G mmWave) carries more data but has short range.
5. **Bluetooth** (2.4 GHz, short range), **Wi-Fi**, **NFC** (very short range), **Zigbee**.

> **🧠 Mnemonic — Selection of medium**
> **"Copper cheap, Fibre far and fast, Air anywhere"**
> Copper — cheap, short distances (up to 100 m for Ethernet)
> Fibre — long distance, high speed
> Air (wireless) — mobility, no cable
> *Why it sticks:* one phrase per medium.

### 2.4 Connectors and cable termination

**Key facts**
1. **RJ-45** (8P8C): Ethernet; **RJ-11** (6P2C or 6P4C): telephone line.
2. **Coax connectors**: BNC (CCTV), F-type (TV/set-top box), N-type (RF), SMA (small antennas).
3. **Fibre connectors**: **SC** (square, push-pull; common in FTTH), **LC** (small form factor; transceivers), **ST** (bayonet), **FC** (screw), with polish types UPC (blue) and APC (green, angled).
4. **USB** (A, B, C, micro) for handsets; **audio jack** (3.5 mm).
5. **Crimping an RJ-45**: strip the jacket about 2.5 cm; untwist pairs; arrange in T568B order; trim straight; insert fully until wires reach the end; crimp; test with a cable tester.
6. Tools: cable stripper, crimping tool, punch-down tool (for patch panels and keystone jacks), cable tester, tone generator and probe, fibre cleaver and fusion splicer.
7. Labelling and cable management: use cable ties, labels, trays, keep power and data cables apart.

**Worked scenario.** A technician must connect a PC to a switch 30 m away. They use Cat6 UTP, crimp RJ-45 connectors on both ends in T568B (straight-through), test with a cable tester (all 8 LEDs light in order), label and connect. The length is under 100 m, so it works.

**Common errors**
- Untwisting too much length (increases crosstalk); wrong pair order; not seating wires fully.

---

## Unit 3 — Mobile handset hardware and components

### 3.1 Overview of a mobile handset

**Definition.** A **mobile handset** is a portable radio transceiver with a processor, memory, display and battery that connects to the cellular network through a SIM.

**Key facts**
1. Block structure: **application processor (AP / SoC)** (CPU, GPU, modem on modern SoCs), **baseband (modem) processor**, **RF section** (transceiver, power amplifier, filters, duplexer, antenna switch), **power management IC (PMIC)**, **memory** (RAM, flash/UFS/eMMC storage), **audio codec**, **sensors**, **display and touch controller**, **camera module(s)**, **connectivity chips** (Wi-Fi, Bluetooth, GPS/NavIC), **battery**, **connectors**.
2. **Types of handset**: feature phone, smartphone; operating systems Android (open source) and iOS.
3. **Mainboard (motherboard/PCB)**: multilayer board holding all chips; mostly **SMD** components, often under metal shield cans.
4. **Bands and modes**: 2G/3G/4G/5G bands support; dual-SIM (DSDS dual standby).

### 3.2 Key components and their functions

**Key facts**
1. **Battery**: Li-ion or Li-polymer; capacity in mAh; nominal voltage 3.7-3.85 V; protected by a BMS circuit; never puncture or short; a swollen battery must be replaced immediately.
2. **Display**: LCD (needs backlight) or OLED/AMOLED (self-emissive); touchscreen is capacitive (senses finger by capacitance change); display connectors are flex cables.
3. **Speaker/receiver** (earpiece), **loudspeaker/buzzer**, **microphone(s)** (MEMS), **vibration motor**.
4. **Camera**: image sensor (CMOS), lens, autofocus actuator (VCM), flash LED.
5. **Sensors**: accelerometer, gyroscope, proximity, ambient light, magnetometer (compass), fingerprint, barometer.
6. **Antenna**: embedded in the frame or flex; main, diversity, Wi-Fi/Bluetooth, GPS; matching circuits.
7. **Charging**: charging IC / PMIC, USB-C port; fast charging protocols raise charging voltage and current. Chargers are SMPS with output of 5 V and above.
8. **SIM tray and memory card slot**; **power and volume keys**; **IR blaster** in some phones.
9. **Component identification on boards**: resistor/capacitor/inductor symbols R, C, L; U for ICs; Q for transistors; D for diodes; F for fuses; J or CON for connectors. 
10. **Schematics and boardview**: used to trace faults. ⚠️ Unverified — availability depends on the manufacturer.

> **🧠 Mnemonic — Main handset blocks**
> **"A Brilliant Rider Packs Many Bags"** (Application processor, Baseband, RF, Power IC, Memory, Battery)
> A — Application processor
> B — Baseband modem
> R — RF transceiver and antenna
> P — Power management IC
> M — Memory (RAM and storage)
> B — Battery
> *Why it sticks:* a picture of a rider carrying six bags, one per block.

### 3.3 Power, charging and battery basics

**Key facts**
1. **Battery capacity**: energy (Wh) = voltage (V) x capacity (Ah). A 4,000 mAh, 3.85 V battery stores 3.85 x 4 = 15.4 Wh.
2. **Charge time** (approx.) = capacity / charging current x 1.2-1.4 loss factor. For 4,000 mAh at 2,000 mA, the ideal time is 2 hours; add losses, so about 2.5 hours.
3. **Charge cycle**: a full discharge to full recharge; Li-ion lasts several hundred cycles before capacity falls to about 80%. ⚠️ Unverified — typical, varies by cell.
4. **Care**: avoid heat (Rajasthan's summer, cars), use matching chargers, avoid keeping 0% or 100% for long, and use certified chargers (BIS mark). ⚠️ Unverified — check the current mandatory standard for chargers.
5. **Power-up sequence** (simplified): battery -> PMIC -> supply rails -> clock -> processor boot -> software. If there is no power, the technician checks battery voltage, PMIC output and short circuits.

**Worked example.** A battery of 5,000 mAh at 3.85 V = 19.25 Wh. A charger delivers 18 W (9 V x 2 A). The ideal charging time = 19.25/18 = 1.07 hours; real-world time is about 1.5 hours (loss, taper).

**Common errors**
- Mixing up mAh (capacity) with mA (current); using non-genuine batteries.

---

## Unit 4 — Handset assembly, disassembly and fault diagnosis

### 4.1 Tools, ESD precautions and workspace

**Key facts**
1. **Tools**: precision screwdriver set (Phillips, Pentalobe, Torx, tri-wing), spudger/plastic pry tools, suction cup, tweezers (ESD-safe), heat gun/hot-air rework station, soldering station, multimeter, DC bench power supply with current display, microscope or magnifier, battery tester, isopropyl alcohol (IPA) and brush, flux, solder wire/paste, and storage trays for screws.
2. **ESD (electrostatic discharge)** can kill ICs: use an anti-static wrist strap connected to ground, anti-static mat, and avoid synthetic clothing.
3. **Workbench** should be clean, well lit, uncluttered, with fire extinguisher and first-aid box. 
4. Always **back up data** with the owner's consent and record the **IMEI** before work. Respect customer privacy; do not access personal data.

### 4.2 Disassembly and assembly procedure

**Procedure (generic)**
1. Power off; remove the SIM and memory-card tray.
2. Heat the rear panel (if glued) gently and pry with the spudger.
3. Disconnect the battery connector first.
4. Unscrew the cover; keep screws in a mapped tray (a screw map).
5. Disconnect the display, camera and other flex cables in order.
6. Lift out the mainboard and other modules; photograph each step.
7. Clean with IPA; inspect for corrosion, burn marks and swollen battery.
8. Reassembly is in reverse order; replace gaskets or adhesive; ensure no cable is pinched; reconnect the battery last; test before closing.
9. Mark and test all functions after repair.

> **🧠 Mnemonic — Safe disassembly order**
> **"Off, Tray, Panel, Battery, Screws, Flex"**
> Off — power off
> Tray — take out SIM/memory tray
> Panel — open rear panel
> Battery — disconnect it first
> Screws — remove and map
> Flex — disconnect flex cables
> *Why it sticks:* the order from outside to inside, with the power cut early.

### 4.3 Fault diagnosis and common repairs

**Definition.** **Fault diagnosis** is the structured investigation of symptoms to find the failing part.

**Method**
1. Ask the customer: what happened, when, any water or drop?
2. Visual and functional check: power, display, touch, charge, network, audio, camera, buttons.
3. Isolate hardware vs software: try a reset or reflash for software issues (note that data is lost; get consent).
4. Measure: battery voltage, current on a DC power supply (a dead short shows high current; no consumption shows an open circuit).
5. Replace the suspect module with a known good one for confirmation.

**Common faults and probable causes**

| Symptom | Probable cause |
|---|---|
| Dead phone | Battery, power button, PMIC, short circuit, software crash |
| Not charging | Dirty or damaged port, charger, charging IC, battery |
| No display | Display flex, broken screen, backlight circuit |
| Touch not working | Cracked glass, touch connector, controller IC |
| No network / no signal | SIM, antenna contact, RF section, network lock, IMEI problems |
| No sound / call audio | Speaker, mic, audio codec, blocked mesh |
| Overheating / fast drain | Battery wear, app, charging fault, short |
| Hang / reboot | Software, memory, thermal |
| Water damage | Corrosion; power off, open, clean with IPA, dry; do not charge |

**Worked scenario.** Phone won't charge. Steps: try another cable/charger (no change) -> inspect the USB port under a magnifier (lint packed in) -> clean with a wooden pick and IPA -> charges. Cost: nil; time: 5 minutes. If cleaning had failed: measure the port pins, then replace the port, then the charging IC.

**Common errors**
- Opening a phone without disconnecting the battery; forcing flex connectors; replacing parts without measuring.

### 4.4 Software, updates and security basics

**Key facts**
1. **Firmware / OS update**: updates fix bugs and security issues; use stable power and Wi-Fi.
2. **Factory reset** wipes user data; always back up first.
3. **Flashing** a stock ROM is done via manufacturer tools; do not flash random files; avoid modified software that disables security.
4. **Malware and apps**: install apps only from official stores; check permissions; keep screen lock set.
5. **Find-my-device**, remote lock, and locking via **FRP** (Factory Reset Protection) protect lost phones. Do not bypass a lock on a phone whose ownership is not proven.

---

## Unit 5 — SIM, IMEI and network provisioning basics

### 5.1 The SIM card

**Definition.** The **SIM (Subscriber Identity Module)** is a small smart card that stores the subscriber's identity and authentication data and links the handset to a mobile network operator.

**Key facts**
1. Sizes (form factors): **Mini-SIM (2FF)**, **Micro-SIM (3FF)**, **Nano-SIM (4FF)**, and **eSIM** (embedded, programmable remotely). **USIM** is the 3G/4G/5G version.
2. It stores: **ICCID** (Integrated Circuit Card Identifier, the card's serial number, typically 19-20 digits), **IMSI** (International Mobile Subscriber Identity, up to 15 digits), the secret key **Ki** (not readable from the card), network-specific data, contacts and SMS (limited).
3. **IMSI structure**: **MCC** (Mobile Country Code, 3 digits; India uses 404 and 405) + **MNC** (Mobile Network Code, 2-3 digits identifies the operator) + **MSIN** (subscriber number). ⚠️ Unverified — the MCC values for India are from general knowledge; confirm with ITU's list.
4. **MSISDN** is the mobile phone number (10 digits in India; with country code +91).
5. **PIN** protects the SIM; **PUK** (PIN Unblocking Key) resets it; PUK is blocked after 10 wrong tries in many networks, the SIM then has to be replaced. ⚠️ Unverified — attempts allowed may vary by operator (PIN often 3 attempts).
6. **Dual SIM**: two SIMs; 4G on one at a time in older phones, VoLTE allows both on newer.
7. **Authentication** works by challenge-response: the network sends a random number; the SIM computes a response using Ki; the network compares with its AuC value. The secret never travels over the air.

> **🧠 Mnemonic — IMSI layout**
> **"MCC-MNC-MSIN" = "Country, Company, Customer"**
> MCC — Mobile Country Code (3 digits)
> MNC — Mobile Network Code (operator)
> MSIN — Mobile Subscription Identification Number (subscriber)
> *Why it sticks:* three C words: Country, Company, Customer.

### 5.2 IMEI and device identity

**Definition.** The **IMEI (International Mobile Equipment Identity)** is a unique 15-digit number identifying the handset hardware (not the SIM or the user). Dual-SIM phones have two IMEIs.

**Key facts**
1. Structure: **TAC** (Type Allocation Code, first 8 digits: model and origin), **SNR** (serial number, 6 digits), and **check digit** (1 digit, computed with the **Luhn algorithm**).
2. Display the IMEI with **\*#06#** on the dialler; also on the box, the SIM tray, or the back label.
3. The network's **EIR** can block stolen phones. In India, the **CEIR** (Central Equipment Identity Register) and the Sanchar Saathi portal help to block and trace lost or stolen handsets. ⚠️ Unverified — confirm the current portal name and process.
4. Changing or tampering with an IMEI is illegal in India. A technician must not alter IMEIs.
5. Buying second-hand phones: verify the IMEI, bill, and whether the phone is reported lost.

**Worked example (Luhn check).** Find the check digit for the 14-digit payload 4 9 0 1 5 4 2 0 3 2 3 7 5 1. Step 1: from the right, double every second digit (digits 2, 4, 6, ... 14 counting from the left): 9, 1, 4, 0, 2, 7, 1 become 18, 2, 8, 0, 4, 14, 2. Step 2: where a result has two digits, add them: 18 -> 9, 14 -> 5. Doubled-digit total = 9 + 2 + 8 + 0 + 4 + 5 + 2 = 30. Step 3: add the undoubled digits 4 + 0 + 5 + 2 + 3 + 3 + 5 = 22. Sum = 52. Check digit = (10 - 52 mod 10) mod 10 = 8. The full IMEI is 490154203237518. (This is a commonly used sample number, not a real handset.)

**Common errors**
- Confusing IMEI (phone) with IMSI (SIM subscriber) and ICCID (SIM card).

> **🧠 Mnemonic — Identity numbers**
> **"IMEI = Equipment; IMSI = Subscriber; ICCID = Card"**
> IMEI — International Mobile EQUIPMENT Identity (the handset)
> IMSI — International Mobile SUBSCRIBER Identity (the user)
> ICCID — Integrated CIRCUIT CARD ID (the SIM card)
> *Why it sticks:* the middle letter or key word tells you what it identifies: E, S, C.

### 5.3 Provisioning, activation and number portability

**Key facts**
1. **Provisioning** is setting up a subscriber's service on the network: creating records in HLR/HSS, enabling plans, voice, SMS, data, VoLTE, roaming.
2. **Customer acquisition**: the buyer submits identity and address proof; the retailer or point of sale verifies; digital **e-KYC** with Aadhaar-based verification is allowed within regulations; the SIM is activated after verification. A person may hold SIMs only up to the limit set by regulation. ⚠️ Unverified — maximum SIM limits per ID are set by DoT and have changed; check the current limit.
3. **Plan types**: **prepaid** (pay first, recharge) and **postpaid** (monthly bill); data packs; validity; tariffs regulated for transparency by TRAI.
4. **APN (Access Point Name)** settings let the handset connect to mobile data; **network selection** is automatic or manual; **network mode** (2G/3G/4G/5G).
5. **MNP (Mobile Number Portability)**: keeping the same number while changing operator. Process: send an SMS "PORT <mobile number>" to 1900 to receive a **UPC (Unique Porting Code)**; apply to the new operator with the UPC; port completes in a few days. ⚠️ Unverified — shortcode and timelines may have changed; verify with TRAI.
6. **Do Not Disturb (DND)** registry controls unsolicited commercial communication, regulated by TRAI. 
7. **Troubleshooting registration**: "No service" or "Emergency calls only" - check SIM insertion, network mode, airplane mode, APN, SIM activation, coverage, IMEI block status.
8. **Emergency numbers**: 112 is the unified emergency number in India. Emergency calls can be made without a SIM in some networks.

**Worked scenario.** A customer buys a new SIM, finds it shows "SIM not registered." The shop assistant checks: the SIM is inserted correctly (yes), activation message (pending verification), and tells the customer that the verification takes a few hours. After the verification, the network sends an SMS and service starts.

**Common errors**
- Handing out an SIM without verification; sharing a PUK or OTP.

---

## Unit 6 — Customer handling

### 6.1 Communication and service etiquette in a telecom store or service centre

**Definition.** **Customer service** is the assistance and advice a business gives to its customers before, during and after purchase.

**Key facts**
1. Types of telecom customers: individual users, businesses, senior citizens, rural users, first-time smartphone users.
2. Qualities of a service executive: patience, politeness, product knowledge, listening, honesty, clear speech, neat grooming, and the ability to explain simply in Hindi, English and local language (Marwari, Mewari and others).
3. Greeting: stand or look up, smile, "Namaste/Good morning, how may I help you?".
4. **Active listening**: let the customer finish; repeat the issue back; ask short questions.
5. **Communication barriers**: jargon, noise, language gaps, assumptions, distractions - use simple words and written steps.
6. Respect: queue management, token system, equal treatment.

> **🧠 Mnemonic — Customer service steps**
> **"GLASS": Greet, Listen, Ask, Solve, Satisfy**
> G — Greet warmly
> L — Listen without interrupting
> A — Ask clarifying questions
> S — Solve or escalate
> S — Satisfy: confirm the customer is happy
> *Why it sticks:* a clear GLASS leaves you transparent: no hidden charges.

### 6.2 Handling queries, complaints and escalation

**Key facts**
1. Common queries: plan details, recharge issues, network problems, billing disputes, SIM replacement, number porting, handset faults, data usage.
2. **Complaint handling steps** (LEARN): Listen, Empathise, Apologise, Resolve, Notify. Record the complaint with a **ticket number** (docket number), assure the resolution time, and follow up.
3. **Escalation matrix**: executive -> supervisor -> store/service head -> nodal officer -> appellate authority. Customers can also contact TRAI's consumer portal or the Consumer Forum. ⚠️ Unverified — names of grievance structures follow TRAI rules; verify current rules.
4. **Warranty and repair**: explain the warranty terms (e.g. one year), what is covered (manufacturing defects), what is not (physical damage, liquid damage), give a job sheet, estimate cost, expected time, and take consent before doing paid work.
5. **Documentation**: job card with date, customer name, IMEI, fault description, accessories received, condition of phone, and signature; returned device is checked with the customer.
6. **Handling an angry customer**: stay calm, lower your voice, do not argue, apologise for the experience, offer options, involve a supervisor if needed.

**Worked scenario.** A customer says, "Network gone and I paid for recharge." The executive: greets; asks for the number; checks the recharge status: successful, but network registration fails; asks him to restart/toggle airplane mode; checks the SIM on another phone; finds the SIM faulty; offers a SIM replacement via KYC verification; notes the ticket; informs the timeline of 2-4 hours. The customer leaves satisfied.

**Common errors**
- Promising what cannot be delivered; blaming the customer; keeping the customer's phone without a job sheet.

### 6.3 Sales, upselling, ethics and data privacy

**Key facts**
1. **Needs-based selling**: ask about use (calls, video, gaming, camera), budget and network coverage before suggesting a handset or a plan.
2. **Upselling**: suggest honest additions (screen guard, cover, insurance, accessories), never pressure.
3. **Transparency**: explain validity, data limits, FUP (fair usage policy), and charges.
4. **Data privacy**: customer's ID documents, phone content and OTPs are confidential; never ask for or share the OTP/PIN; do not keep copies of IDs unless required and authorised; follow the law on personal data protection. ⚠️ Unverified — the Digital Personal Data Protection Act 2023 exists, but the operating rules should be checked from the source.
5. **Fraud awareness**: SIM-swap, phishing calls, OTP fraud, fake KYC calls. Tell customers to verify callers, never share OTP, and report suspected frauds at the Cyber Crime helpline 1930 or the website cybercrime.gov.in. ⚠️ Unverified — confirm the numbers.
6. **Ethics**: honest advice, no mis-selling, no unauthorised activation.

---

## Unit 7 — Tower and in-building infrastructure basics

### 7.1 Telecom tower types and components

**Definition.** A **telecom tower** is a structure that supports antennas and radio equipment at height to give coverage over an area.

**Key facts**
1. **Types**: **Ground-Based Tower (GBT)**: angle-section lattice towers at 30-60 m or so; **Roof-Top Tower (RTT)** and **Roof-Top Pole (RTP)** on buildings; **monopole** (single tubular pole, common in cities); **guyed mast** (supported by cables, tall, slim); **camouflaged** towers disguised as trees or street lamps; **COW (Cell on Wheels)** - portable temporary tower for events and emergencies.
2. **Components**: tower structure, **antennas**, **RRU / RRH** (remote radio unit/head, at the top near the antenna to reduce feeder loss), **BBU** (baseband unit in the shelter), **feeder cables** (coaxial) and **jumpers**, **optical fibre** link to the network (backhaul) or microwave dish, **shelter / outdoor cabinet**, **power system**, **earthing and lightning protection**, **air-conditioning**, **fencing**, **aviation obstruction lights** (red/white, for tall towers) and **tower marking** paint.
3. **Power system**: grid supply -> **SMPS rectifier** (-48 V DC) -> **battery bank** (backup) -> equipment; **DG set** (diesel generator) as a second backup; solar hybrid systems are used in remote Rajasthan areas to cut diesel use. 
4. **Earthing**: low-resistance earth pits (commonly aimed at under 1 ohm for towers, as stated in practice standards). ⚠️ Unverified — target earth resistance depends on the operator's standard. **Lightning arrestor** on top of the tower, with a down-conductor to earth.
5. **Antenna types**: **omnidirectional** (360 degrees, rural sparse), **sector / directional** (three sectors each of 120 degrees, typical for a tri-sector site), **panel**, **microwave dish (parabolic)** for point-to-point links, **MIMO / massive MIMO** panels for 4G/5G. **Antenna tilt** (mechanical and electrical) controls the coverage area.
6. **Site acquisition** involves permission from the landlord, local authority and compliance with the tower regulations and DoT's norms; **EMF radiation** compliance limits are laid down by DoT, which uses limits stricter than the international ICNIRP norms; **self-certification** is submitted by the operator. ⚠️ Unverified — exact limit values are not quoted.
7. **Infrastructure providers (InfraCos)** such as Indus Towers own towers and rent space to operators (tower-sharing). ⚠️ Unverified — company names serve as examples.

> **🧠 Mnemonic — Tower site parts**
> **"Tall Antennas Radiate; Feeders Bring Power Everywhere"** (Tower, Antenna, Radio unit, Feeder, Backup power, Earthing)
> T — Tower structure
> A — Antennas
> R — Radio unit (RRU) and BBU
> F — Feeder / fibre
> B — Backup power (battery, DG)
> E — Earthing and lightning protection
> *Why it sticks:* the sentence follows the site from the top down to the ground.

### 7.2 Radio planning basics and tower safety

**Key facts**
1. **Coverage** depends on antenna height, transmit power, frequency, terrain, and obstructions. Higher frequencies (3.3 GHz, 26 GHz) have shorter ranges than 700-900 MHz.
2. **Link budget idea**: Received power = Transmit power + gains - losses (dB). If the received level falls below the receiver's sensitivity, the signal is lost.
3. **Path loss increases** with distance and frequency; line-of-sight is needed for microwave links.
4. **RSRP / signal strength** shown on the handset (field test mode) is measured in dBm (e.g. -85 dBm is good, -110 dBm is poor). ⚠️ Unverified — these thresholds are commonly quoted, not standard-mandated.
5. **Interference** and **overlapping** cells are managed with planning of frequency reuse and antenna tilts.
6. **Tower climbing safety** (only for trained and certified persons): full-body harness with double lanyards, helmet, gloves, safety shoes, 100 per cent tie-off, rescue plan, weather check (no climbing in lightning, strong winds or darkness), buddy system, switch off RF where required (RF radiation hazard near antennas), and an electrical hazard check. Students do not climb towers.
7. **Fire and electrical safety** in shelters: sprinklers/extinguishers, battery handling (acid and hydrogen gas), proper ventilation.

**Worked example (link budget).** Transmitter 43 dBm; antenna gain 15 dBi; feeder and connector loss 3 dB; path loss to the user 120 dB; handset antenna gain 0 dBi. Received = 43 + 15 - 3 - 120 + 0 = -65 dBm. If the handset sensitivity is -100 dBm, the margin is 35 dB, so the user has good coverage. (Illustrative.)

**Common errors**
- Treating dBm values as positive when they are negative; ignoring feeder loss.

### 7.3 In-building solutions and small cells

**Definition.** **In-Building Solutions (IBS)** improve mobile coverage and capacity inside large buildings such as malls, airports, hospitals, hotels and metros, where outdoor signals are weak.

**Key facts**
1. Why needed: walls, glass and metal reduce signal; heavy indoor usage (most mobile traffic originates indoors).
2. **Components of a DAS (Distributed Antenna System)**: a **signal source** (BTS or off-air repeater), **splitters and couplers**, **coaxial/fibre distribution** to many **indoor antennas** (ceiling-mounted omni antennas) and **leaky feeder** (radiating cable) in tunnels.
3. Types of DAS: **passive** (coax, splitters), **active** (fibre, remote units, amplifiers), **hybrid**.
4. **Repeater (signal booster)**: amplifies and rebroadcasts the signal; needs operator permission; unauthorised boosters cause interference and are prohibited. ⚠️ Unverified — rules for repeaters should be checked in DoT guidelines.
5. **Small cells**: low-power base stations - femto (home), pico (office), micro (street) - to add capacity. **Wi-Fi calling** provides indoor voice over Wi-Fi.
6. **Structured cabling in buildings**: telecom room (MDF/IDF), backbone (fibre/Cat6), horizontal cabling to work-areas, patch panels, racks and a cable-management system; rules for labelling, separation from power cables, firestop sleeves, and testing.
7. **Ducts and Right of Way (RoW)**: building by-laws and the RoW rules facilitate fibre laying. In-building telecom provisions are a part of "Common Telecom Infrastructure" (digital connectivity infrastructure) in building by-laws. ⚠️ Unverified — the status of these rules is not confirmed.
8. **Testing**: walk tests with a field-test app; measure signal level, quality, call drop, and throughput (speed test) inside the building.

**Worked scenario.** A hotel in Jaipur has poor signal in basement conference rooms. An engineer surveys, suggests a small DAS fed by an operator's BTS in the equipment room, splits the signal through 12 ceiling antennas on each floor by fibre/coax, balances the levels (target around -75 dBm), tests calls, and then hands over documentation. Guests have full signal.

**Common errors**
- Installing a repeater without permission, causing interference to the outdoor network.
- Running RF coaxial cables in tight bends that cause loss.

> **🧠 Mnemonic — In-building coverage chain**
> **"Source Splits, Cables Carry, Antennas Spread"** (Source, Splitter, Cable, Antenna)
> Source — BTS / repeater
> Splits — splitters and couplers
> Cables — coax or fibre
> Antennas — indoor antennas
> *Why it sticks:* four verbs, four stages, from signal source to the user's phone.

---

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Communication modes | "Simplex = Sing one way; Half = Hold on; Full = Free both" | Simplex — one direction only (radio); Half-duplex — both ways, one at a time (walkie-talkie); Full-duplex — both ways simultaneously (phone call) |
| 2 | 5G use classes | "eMBB, URLLC, mMTC" - "Speed, Quick, Many" | eMBB — enhanced Mobile BroadBand (Speed); URLLC — Ultra-Reliable Low-Latency (Quick, mission-critical); mMTC — massive Machine-Type Communication (Many devices) |
| 3 | GSM chain | "My Boss Bought Me Pizza"** (MS - BTS - BSC - MSC - PSTN) | My — MS (mobile station); Boss — BTS; Bought — BSC; Me — MSC; Pizza — PSTN |
| 4 | OSI layers (bottom to top) | "Please Do Not Throw Sausage Pizza Away" | P — Physical; D — Data link; N — Network; T — Transport; S — Session; P — Presentation; A — Application |
| 5 | T568B wire order | "Orange White, Orange, Green White, Blue, Blue White, Green, Brown White, Brown" | 1 — white-orange; 2 — orange; 3 — white-green; 4 — blue; 5 — white-blue; 6 — green; 7 — white-brown; 8 — brown |
| 6 | Selection of medium | "Copper cheap, Fibre far and fast, Air anywhere" | Copper — cheap, short distances (up to 100 m for Ethernet); Fibre — long distance, high speed; Air (wireless) — mobility, no cable |
| 7 | Main handset blocks | "A Brilliant Rider Packs Many Bags"** (Application processor, Baseband, RF, Power IC, Memory, Battery) | A — Application processor; B — Baseband modem; R — RF transceiver and antenna; P — Power management IC; M — Memory (RAM and storage); B — Battery |
| 8 | Safe disassembly order | "Off, Tray, Panel, Battery, Screws, Flex" | Off — power off; Tray — take out SIM/memory tray; Panel — open rear panel; Battery — disconnect it first; Screws — remove and map; Flex — disconnect flex cables |
| 9 | IMSI layout | "MCC-MNC-MSIN" = "Country, Company, Customer" | MCC — Mobile Country Code (3 digits); MNC — Mobile Network Code (operator); MSIN — Mobile Subscription Identification Number (subscriber) |
| 10 | Identity numbers | "IMEI = Equipment; IMSI = Subscriber; ICCID = Card" | IMEI — International Mobile EQUIPMENT Identity (the handset); IMSI — International Mobile SUBSCRIBER Identity (the user); ICCID — Integrated CIRCUIT CARD ID (the SIM card) |
| 11 | Customer service steps | "GLASS": Greet, Listen, Ask, Solve, Satisfy | G — Greet warmly; L — Listen without interrupting; A — Ask clarifying questions; S — Solve or escalate; S — Satisfy: confirm the customer is happy |
| 12 | Tower site parts | "Tall Antennas Radiate; Feeders Bring Power Everywhere"** (Tower, Antenna, Radio unit, Feeder, Backup power, Earthing) | T — Tower structure; A — Antennas; R — Radio unit (RRU) and BBU; F — Feeder / fibre; B — Backup power (battery, DG); E — Earthing and lightning protection |
| 13 | In-building coverage chain | "Source Splits, Cables Carry, Antennas Spread"** (Source, Splitter, Cable, Antenna) | Source — BTS / repeater; Splits — splitters and couplers; Cables — coax or fibre; Antennas — indoor antennas |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/RJ-Rajasthan/RJ_Class-11_Vocational.md` §3.1-§3.2.
- PSSCIVE (NCERT) Class 11 vocational student materials; Telecom Sector Skill Council (TSSC) Qualification Packs (handset repair, field technician and customer-care roles).
- General telecommunication textbooks (GSM/LTE/5G architecture, fibre optics, structured cabling); public information from TRAI and the Department of Telecommunications.
- Status: Part B unit list is the PSSCIVE/SSC reconstruction, unverified against RBSE transcription; regulatory limits, numbers (MCC, shortcodes, helplines) and policy details change over time and must be checked against current official notifications.
