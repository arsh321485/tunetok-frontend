---
notes_for: school|CG|Class-12|Vocational
board: CGBSE
level: Class 12 (Senior Secondary / HSSC) — NSQF Level 4
subject: Telecommunication
textbook: PSSCIVE Class XII student handbook for the relevant Telecom job role (PSSCIVE, Bhopal; NCERT)
session: 2026-27
mnemonic_count: 11
last_written: 2026-10-16
---

# CGBSE Class 12 Vocational — Telecommunication: Complete Study Notes
*Based on the syllabus in `../CG_Class-12_Vocational.md` §3.9 · Textbook: PSSCIVE Class XII student handbook for the selected Telecom job role*

> ⚠️ Provisional scope — the parent syllabus lists this trade's **outline only** (eight coverage items). CGBSE publishes **no unit-wise marks** for any vocational trade, so these notes are provisional in scope: depth is textbook-level NSQF Level 4. Job roles (e.g. handset repair, field technician for customer premises equipment / FTTH) differ in emphasis; technical specifications below are generic, not operator-specific.

## How to use these notes
Each `###` heading is one item from the syllabus coverage list, in the same order. Each has Definition, Key facts, Rules/steps, Worked example, Common errors and a decoded 🧠 mnemonic where there is a list or process. All mnemonics are collected at the end.

---

## Unit 1 — Network architecture

### 1.1 Telecom network architecture

**Definition.** A **telecommunication network** is a set of nodes (switches, routers, base stations) joined by links (copper, optical fibre, radio) that carries voice, data and video between users. **Network architecture** describes how these parts are organised into layers and segments.

**Key facts**
1. **Basic communication model:** source → transmitter → transmission medium → receiver → destination, with noise affecting the medium.
2. **Transmission media:** guided (twisted pair, coaxial cable, optical fibre) and unguided (radio, microwave, satellite).
3. **Network segments:** **access network** (last mile from the user to the exchange/base station), **aggregation/backhaul** (collects traffic from many access points), **core network** (high-capacity switching and routing), and **transport/backbone** (long-distance, mostly optical fibre).
4. **Mobile network generations:** 2G (GSM, digital voice and SMS), 3G (mobile data), 4G (LTE, all-IP, high-speed data, VoLTE), 5G (very high speed, low latency, massive device density). Each generation changes the radio and core design.
5. **Cellular concept:** coverage area divided into **cells**, each served by a **base station** (BTS in 2G, NodeB in 3G, eNodeB in 4G, gNodeB in 5G). Frequencies are reused in non-adjacent cells; **handover** keeps a call going as a user moves between cells.
6. **Mobile network blocks (generic):** handset (UE) → radio access network (base station + controller or integrated) → core network (switching, subscriber database, packet gateway) → external networks (PSTN, Internet).
7. **Fixed broadband access:** DSL over copper, cable, and **FTTH/FTTx** (fibre to the home/building/node). In India, public operators and private operators both provide these services. > ⚠️ Unverified — operator-specific topology and the schemes (e.g. national broadband initiatives) are not detailed here.
8. **Switching types:** circuit switching (dedicated path, classic telephone) and packet switching (data divided into packets, internet).
9. **Network topologies:** bus, star, ring, mesh, tree. **Networks by scale:** PAN, LAN, MAN, WAN.
10. **Multiplexing** lets many signals share a medium: TDM (time), FDM (frequency), WDM (wavelength, in fibre).
11. Units: bandwidth/speed in bit/s (kbps, Mbps, Gbps); frequency in Hz; signal strength in dBm.
12. **Spectrum and licensing:** radio spectrum is a public resource administered nationally; licences are issued by the licensor (Department of Telecommunications) and the sector is regulated by TRAI. > ⚠️ Unverified — verify the exact roles and Acts against the PSSCIVE handbook before quoting.

**Rules / steps** (tracing a mobile call)
1. Handset connects to the nearest/strongest cell; 2. base station forwards to the core; 3. core checks subscriber authentication; 4. core routes the call to the called party's network; 5. called phone is paged; 6. voice path is set up; 7. handover occurs when the signal weakens.

**Worked example.** Rural 4G tower coverage: a tower serves a radius of about 3 km (illustrative). Area = π r² = 3.14 × 3 × 3 ≈ 28.3 km². A village cluster spanning 70 km² needs at least 70 / 28.3 ≈ 2.5, so 3 sites, in practice more allowing for overlap and terrain. Backhaul for the site comes via optical fibre or microwave link into the aggregation network.

**Common errors**
- Treating "access network" and "core network" as the same thing.
- Mixing up 4G LTE base station name (eNodeB) with 2G (BTS).
- Assuming the cell is a perfect hexagon in reality; hexagons are a planning model.
- Confusing bandwidth (capacity) with latency (delay).

> **🧠 Mnemonic — Network segments from user to internet**
> **A-A-C-T** → "**A**ll **A**ircraft **C**arry **T**ravellers"
> A — Access (last mile)
> A — Aggregation/backhaul
> C — Core
> T — Transport/backbone
> *Why it sticks:* the journey starts at the user (access) and ends on the long-haul links.

> **🧠 Mnemonic — Mobile generations and key tech**
> **2-3-4-5 = G-D-L-N** → "**G**ood **D**ata **L**ets **N**ow"
> 2G — GSM voice and SMS
> 3G — Data (mobile internet)
> 4G — LTE (all-IP, VoLTE)
> 5G — New radio (NR: fast, low-latency)
> *Why it sticks:* each generation adds one new capability beyond voice.

---

## Unit 2 — Equipment servicing and installation

### 2.1 Mobile handset and equipment servicing

**Definition.** **Handset servicing** is the diagnosis and repair of mobile phones and related equipment (chargers, batteries, modems, routers) to restore function, performed at component, module or software level while following safe, ESD-protected practice.

**Key facts**
1. **Handset blocks:** application processor/SoC, memory (RAM and storage), baseband/modem, RF section (transceiver, power amplifier, antenna), power management IC, battery and charging circuit, display and touch, camera, audio (mic, speaker, receiver), sensors, SIM/memory card connector, connectors and buttons.
2. **Basic tools:** precision screwdriver set, spudgers/opening tools, tweezers, soldering iron/hot-air station, digital multimeter, DC power supply with current meter, microscope/magnifier, anti-static mat and wrist strap, ultrasonic cleaner, isopropyl alcohol, flux, solder.
3. **Common faults:** no power/dead, not charging, battery drain or swelling, cracked screen or dead touch, no network/signal, no audio, mic or speaker fault, camera fault, water damage, overheating, software hang or boot loop, forgotten lock.
4. **Software servicing:** reboot, safe mode, clearing cache, firmware flashing, factory reset (always back up user data first). Respect device locks — servicing must not bypass ownership protection. > ⚠️ Unverified — the legal and policy position on unlocking depends on the manufacturer and the law; follow the shop's policy and only with owner consent.
5. **Diagnostic technique:** visual inspection, then measuring: a dead phone drawing zero current on a DC supply points to a power fault; a phone drawing a few tens of mA and stopping may point to a boot or software/memory issue. > ⚠️ Unverified — current values vary by model; treat this as an indicative approach only.
6. **ESD:** electrostatic discharge can destroy ICs; always wear a wrist strap and work on an anti-static mat.
7. **Battery safety:** lithium-ion batteries swell when damaged; never puncture, short or heat them; store and dispose through authorised e-waste channels.
8. **E-waste:** old phones, batteries and boards must go to authorised recyclers. > ⚠️ Unverified — name of the current rules is not quoted here; check the national e-waste rules.
9. **Job record:** job card with IMEI/serial, fault described by the customer, observations, parts used, charge and warranty status. The **IMEI** is the 15-digit device identifier (dial *#06# on most phones).

**Rules / steps** (service procedure)
1. Receive the device, record IMEI, accessories and condition, and take consent. 2. Back up data (with permission), remove SIM/card. 3. Power off; open carefully with ESD protection. 4. Diagnose in order: battery/charger → connectors → power IC → display/audio → software. 5. Repair or replace the module; use correct spares. 6. Test all functions (call, SMS, data, camera, audio, charging, sensors). 7. Clean, close and hand over with a receipt; explain warranty on the repair.

**Worked example.** A phone is reported "not charging". Checks: (1) try another cable and adapter (rules out accessories); (2) inspect the charging port for lint/bent pins and clean with a soft brush and isopropyl alcohol; (3) measure charger output with a multimeter (e.g. about 5 V DC on a basic USB charger — approximate); (4) if the port is good and the output is correct, test or replace the battery; (5) if still faulty, check the charging IC section on the board. Cost-benefit: if replacing the board costs more than the phone is worth, advise the customer honestly.

**Common errors**
- Skipping the backup and consent step, so data is lost.
- Opening the phone without ESD protection or without disconnecting the battery first.
- Using wrong-rated chargers or poor-quality spares.
- Replacing parts before simple checks (cable, port, SIM tray) are done.
- Forgetting to test every function before delivery.

> **🧠 Mnemonic — Handset service procedure**
> **R-B-O-D-R-T-H** → "**R**eady **B**oys **O**pen **D**evices, **R**epair, **T**est, **H**and over"
> R — Receive and record (IMEI, consent)
> B — Back up data
> O — Open with ESD protection
> D — Diagnose
> R — Repair/replace
> T — Test all functions
> H — Hand over with receipt
> *Why it sticks:* it reads like the story of a repair shop visit.

### 2.2 Installation and commissioning of customer premises equipment (CPE)

**Definition.** **Customer premises equipment (CPE)** is the telecom equipment located at the customer's site and connected to the operator's network — e.g. an ONT/ONU (optical network terminal), modem, broadband router, Wi-Fi access point, set-top box, or a VSAT/CPE radio unit. **Installation** is physically placing and connecting it; **commissioning** is configuring, testing and formally activating the service to the agreed standard.

**Key facts**
1. **FTTH chain:** operator's OLT (optical line terminal) → fibre/splitters → drop cable → ONT at home → Wi-Fi router/LAN devices.
2. **Site survey** identifies the best equipment location: near power, ventilated, central for Wi-Fi coverage, away from heat, damp and metal obstructions.
3. **Cabling:** Cat5e/Cat6 Ethernet with RJ-45 connectors, maximum run commonly stated as 100 m for a standard Ethernet segment. Straight-through cable for device-to-switch; modern ports are usually auto-sensing.
4. **Wi-Fi basics:** 2.4 GHz (longer range, more interference, fewer clear channels) and 5 GHz (faster, shorter range). Use WPA2/WPA3 security with a strong password; change default admin credentials.
5. **Basic configuration items:** WAN connection type (PPPoE/DHCP/static as given by the operator), Wi-Fi SSID and password, LAN IP range, DHCP, firmware version.
6. **Testing:** link and power LEDs, optical power level at the ONT, speed test, ping and DNS tests, Wi-Fi signal strength, VoIP/IPTV checks if provided.
7. **Documentation:** installation form, serial numbers/MAC addresses of equipment, customer signature (acceptance), photos where required by the operator.
8. **Earthing and power:** use proper power adapters, surge protection and earthing where required.
9. Neat cable management: avoid sharp bends, secure cables with clips, label ends.

**Rules / steps**
1. Check job order and equipment; 2. survey and agree location with the customer; 3. lay and secure the cable, mount the unit; 4. connect fibre/Ethernet and power; 5. wait for ONT to sync, check LEDs; 6. configure router and Wi-Fi, change defaults; 7. test speed and connectivity at the places the customer will use it; 8. demonstrate to the customer, collect sign-off; 9. update records and clean up.

**Worked example.** FTTH installation at a 2-bedroom flat. The drop fibre arrives at the entrance wall; ONT is mounted 1.5 m high near a power socket; the router is placed centrally in the hall. Measured receive optical power at the ONT is well within the acceptable range quoted by the operator (> ⚠️ Unverified — acceptable limits are operator-specific; commonly roughly −8 to −27 dBm in many GPON systems, confirm before use). A speed test shows 92 Mbps on a 100 Mbps plan, which is normal for real-world overhead; at the farthest bedroom 5 GHz is weak, so the customer is advised to use the 2.4 GHz band or add an access point. Sign-off obtained.

**Common errors**
- Bending fibre too sharply (loss or break) or leaving connectors unprotected.
- Leaving default admin passwords and open Wi-Fi.
- Placing the router in a corner or inside a metal box.
- Not testing from the places where the customer will actually use the service.
- Forgetting to record serial/MAC numbers or obtain the customer's sign-off.

> **🧠 Mnemonic — Install and commission CPE**
> **S-M-C-C-T-D** → "**S**ome **M**en **C**an **C**onfigure, **T**est, **D**emonstrate"
> S — Survey the site
> M — Mount and cable
> C — Connect power and links
> C — Configure
> T — Test
> D — Demonstrate and document (sign-off)
> *Why it sticks:* the sentence has the same order as the job.

---

## Unit 3 — Optical fibre

### 3.1 Optical fibre basics and splicing

**Definition.** An **optical fibre** is a thin strand of glass (or plastic) that guides light pulses by **total internal reflection**, carrying data over long distances with low loss and immunity to electromagnetic interference. **Splicing** is the permanent joining of two fibres so that light passes with minimum loss.

**Key facts**
1. **Structure (outside in):** protective jacket/buffer (coating) → cladding → core. Core has a *higher* refractive index than cladding; that difference makes total internal reflection possible.
2. **Types:** **single-mode (SM)** — core about 9 µm, one light path, long distance (tens to hundreds of km), laser source; **multi-mode (MM)** — core 50 or 62.5 µm, many paths, shorter distances (building/campus), LED/VCSEL source. Cladding diameter is 125 µm for standard fibres.
3. **Operating windows:** 850 nm and 1300 nm (multimode), 1310 nm and 1550 nm (single-mode). Light is infrared and invisible.
4. **Total internal reflection** occurs when light travels from a denser to a rarer medium at an angle greater than the critical angle.
5. **Attenuation** (loss) is measured in dB (and dB/km); sources: absorption, scattering, bending (macro- and micro-bends), poor connectors or splices. **Dispersion** spreads pulses and limits bandwidth.
6. **Loss budget:** total loss ≈ (fibre length × attenuation per km) + (splice loss × number of splices) + (connector loss × number of connectors). The received power must stay above the receiver's sensitivity.
7. **Splice types:** **fusion splicing** (fibres aligned and melted together by an electric arc; lowest loss and most reliable, permanent) and **mechanical splicing** (fibres aligned in a sleeve/gel; quicker, higher loss). > ⚠️ Unverified — typical acceptable splice loss figures (e.g. around 0.1 dB for fusion) are indicative; operator/standard limits vary.
8. **Connectors:** SC, LC, FC, ST; polish types UPC (blue) and APC (green, angled to reduce back-reflection). **Never mix APC and UPC connectors.**
9. **Tools:** fibre stripper (jacket, coating), cleaver (precise flat end-face), cleaning kit (lint-free wipes, isopropyl alcohol), fusion splicer, splice protection sleeves, splice trays/closures, **OTDR** (optical time-domain reflectometer — shows loss and faults versus distance), optical power meter and light source, visual fault locator (VFL, red laser).
10. **Colour code** of fibres inside a loose-tube cable follows a standard 12-colour sequence, which helps identify individual fibres. > ⚠️ Unverified — confirm the exact sequence in the handbook before memorising: it is commonly blue, orange, green, brown, slate, white, red, black, yellow, violet, rose, aqua.

**Rules / steps (fusion splicing procedure)**
1. Slide a splice protection sleeve onto one fibre. 2. Strip outer jacket and coating to the length recommended for the splicer. 3. Clean the bare fibre with alcohol and lint-free wipe. 4. Cleave to get a perpendicular, clean end-face. 5. Load fibres into the splicer without touching the end-faces. 6. Run auto alignment and splice; read the estimated loss. 7. Inspect, then slide the sleeve over the joint and heat-shrink. 8. Place it in the splice tray; test with OTDR or power meter. Re-splice if the loss is above the limit.

**Worked example.** A 10 km single-mode link at 1550 nm uses fibre with attenuation 0.25 dB/km (illustrative), has 3 fusion splices at 0.1 dB each and 2 connectors at 0.3 dB each. Loss = (10 × 0.25) + (3 × 0.1) + (2 × 0.3) = 2.5 + 0.3 + 0.6 = **3.4 dB**. If transmitter output is 0 dBm, the received power ≈ 0 − 3.4 = **−3.4 dBm**, which is above a typical receiver sensitivity (e.g. −25 dBm; check actual device), leaving a margin of about 21.6 dB.

**Common errors**
- Looking into a live fibre or connector — invisible infrared laser light can damage the eye. Use a power meter, never the naked eye.
- Dirty end-faces (the largest cause of high loss and reflections).
- Bending the fibre below the minimum bend radius.
- Poor cleaving (angled or chipped end-face) leading to a high-loss splice.
- Mixing single-mode with multi-mode fibre, or APC with UPC connectors.
- Leaving fibre fragments on the floor (they can pierce skin); not using a disposal container.

> **🧠 Mnemonic — Fusion splicing steps**
> **S-S-C-C-L-S-P-T** → "**S**mart **S**plicers **C**lean, **C**leave, **L**oad, **S**plice, **P**rotect, **T**est"
> S — Sleeve onto fibre
> S — Strip
> C — Clean
> C — Cleave
> L — Load into splicer
> S — Splice (check loss estimate)
> P — Protect with heat-shrink sleeve
> T — Test (OTDR / power meter)
> *Why it sticks:* it's an action sentence in the exact working order.

> **🧠 Mnemonic — Fibre layers, inside out**
> **C-C-C** → "**C**ore, **C**ladding, **C**oating"
> C — Core (carries light, higher refractive index)
> C — Cladding (lower index, reflects light back)
> C — Coating/jacket (protects)
> *Why it sticks:* three Cs, from the centre outward.

---

## Unit 4 — Troubleshooting and field safety

### 4.1 Troubleshooting and fault escalation

**Definition.** **Troubleshooting** is the systematic process of finding the cause of a fault and restoring service. **Fault escalation** is passing an unresolved or out-of-scope fault to a higher support level (or another team) with full information, within the time limits set by the **service level agreement (SLA)**.

**Key facts**
1. **Support levels:** L1 (front-line: customer contact, basic checks), L2 (technical: on-site/field or deeper remote analysis), L3 (specialist/engineering/vendor).
2. **Ticketing:** every complaint gets a ticket/fault number; record status (open, in-progress, escalated, resolved, closed), time stamps and actions.
3. **Approach:** collect symptoms → define the problem → isolate the scope (one customer, area, or whole network?) → test a hypothesis → fix → verify → document. Use the **divide-and-conquer** and **bottom-up (check physical layer first)** methods.
4. **Typical broadband/FTTH faults:** no power, LOS (loss of signal) red light on ONT, no internet with link up (authentication or configuration), slow speed (Wi-Fi interference, congestion), intermittent drops (loose connector, bent fibre), no Wi-Fi.
5. **Tools:** multimeter, optical power meter, VFL, OTDR, cable tester, laptop for ping/traceroute/speed tests.
6. **Useful tests:** ping the gateway (local network), ping a public address (internet reachability), ping a domain name (tests DNS). Failure at each step narrows the fault.
7. **Mean time to repair (MTTR)** and SLA compliance are standard performance measures.
8. **Escalation information:** customer details, ticket number, symptoms, tests done and results, readings (optical power, LED states), time of fault, impact level, actions tried.
9. **Preventive maintenance:** periodic inspection, cleaning, firmware updates, spare stock.

**Rules / steps**
1. Log the ticket; confirm the fault with the customer. 2. Remote checks; 3. visit if required; 4. check physical layer (power, cables, LEDs, optical level); 5. check configuration; 6. fix and test end-to-end; 7. get customer confirmation; 8. if you cannot fix within SLA or the fault is beyond your authority (e.g. a cut in the main cable), escalate with details; 9. close the ticket with a remark.

**Worked example.** Complaint: "internet not working" for a FTTH customer. ONT shows power on, PON light steady, LOS red. Reading: optical receive power not available. Action: check the drop cable for kinks; use VFL on the drop — red light leaks at a staple point, showing a crushed section. Replace the drop fibre, LOS clears, speed test is normal. If the VFL had shown the fibre was fine up to the splitter box and still no light, the case would be escalated to the network team with ticket number, ONT status, power readings and the box location.

**Common errors**
- Re-configuring settings before checking basic power and cable.
- Failing to isolate whether the fault is single-customer or area-wide (leads to repeated wasted visits).
- Escalating with incomplete information ("no net") instead of readings and steps done.
- Closing the ticket without the customer's confirmation.

> **🧠 Mnemonic — Troubleshooting sequence**
> **S-D-I-T-F-V-D** → "**S**ee, **D**efine, **I**solate, **T**est, **F**ix, **V**erify, **D**ocument"
> S — Symptoms collected
> D — Define the problem
> I — Isolate scope
> T — Test hypothesis
> F — Fix
> V — Verify with customer
> D — Document / close
> *Why it sticks:* seven verbs in the order a doctor or technician works.

> **🧠 Mnemonic — What goes in an escalation note**
> **T-S-T-R-I** → "**T**ickets **S**hould **T**ell **R**eadings, **I**mpact"
> T — Ticket and customer details
> S — Symptoms
> T — Tests and actions done
> R — Readings (optical power, LEDs)
> I — Impact and time
> *Why it sticks:* the note is a mini-report: who, what, what you did, numbers, how serious.

### 4.2 Field safety

**Definition.** **Field safety** covers the practices, equipment and rules that protect technicians, customers and the public during installation and maintenance work outdoors, on poles and towers, in manholes/ducts and at customer premises.

**Key facts**
1. **PPE:** safety helmet, safety shoes, insulated gloves, safety goggles, high-visibility jacket, harness for height work, ear protection where needed.
2. **Hazards:** electric shock (mains and nearby power lines), falls from ladders/poles/towers, vehicle traffic at roadside work, confined-space gases in manholes, fibre shards and laser light, sharp tools, heat from soldering and splicers, weather (rain, lightning, extreme heat), animals and insects, RF exposure near antennas.
3. **Ladders:** place on firm ground, correct angle (about 1 horizontal to 4 vertical, a commonly taught rule), three points of contact, never use a metal ladder near electric lines.
4. **Working at height:** use a full-body harness anchored to a secure point, check equipment before use, never work alone on towers, and avoid work in lightning or strong wind. > ⚠️ Unverified — exact legal requirements and certification for tower climbing follow national and employer rules; confirm.
5. **Electrical safety:** treat all wires as live, isolate and lock out power, test before touching, use insulated tools, keep clear of overhead power lines, and maintain proper earthing.
6. **Laser safety:** never look at the end of a fibre or connector; use a power meter or VFL carefully (VFL light is visible, can still harm if shone in the eye).
7. **Fibre waste:** collect cleaved fibre pieces in a sealed container, never on the floor or clothing.
8. **Road/traffic safety:** cones, signs, barriers and safe parking around roadside excavation.
9. **First aid and emergency:** know the first-aid kit location, how to treat cuts, burns and electric shock (switch off the power, do not touch the victim until safe, call emergency services). India's single emergency number is 112. > ⚠️ Unverified — check the current emergency numbers.
10. **Fire safety:** know the fire extinguisher type for electrical fires (CO2 or dry powder, never water on live equipment).
11. **Customer premises:** respect privacy and property, protect floors, clean up after work.

**Rules / steps** (pre-job safety routine)
1. Read the job and check weather. 2. Wear PPE. 3. Inspect tools, ladder, harness. 4. Mark the work area. 5. Identify and isolate hazards (power, traffic). 6. Work with a partner. 7. Clean up and report incidents and near-misses.

**Worked example.** Installing an aerial drop fibre on a pole beside a road. Before the job: check the forecast (rain and lightning means postpone); set up cones 15 m before the working zone (illustrative distance); wear helmet, reflective jacket and gloves; inspect the ladder and secure it at the correct angle with the partner holding the base; keep 3 m or more from the nearest overhead high-voltage line (illustrative; follow the utility's rule). > ⚠️ Unverified — clearance distances vary by voltage and local rules. After the job, collect fibre scraps and remove cones.

**Common errors**
- Skipping PPE because the job is "quick".
- Using a metal ladder near power lines.
- Working alone at height.
- Throwing fibre scraps on the ground; looking into an energised connector.
- Not reporting a near-miss.

> **🧠 Mnemonic — Field safety routine**
> **P-I-M-H-C** → "**P**ut **I**t **M**ostly **H**ere, **C**arefully" (initials matter)
> P — PPE worn
> I — Inspect tools and equipment
> M — Mark and secure the work area
> H — Hazards isolated (power, height, traffic)
> C — Clean up and report
> *Why it sticks:* five checks that become one habit before every job.

---

## Unit 5 — Professional skills

### 5.1 Customer service

**Definition.** **Customer service** is all assistance and communication an organisation provides before, during and after a customer's purchase or service. For a telecom technician, it means being courteous and clear while solving the customer's problem and leaving them satisfied.

**Key facts**
1. **Types of customers:** internal and external; new and existing; the angry, the confused, the silent.
2. **Qualities of good service:** politeness, punctuality, empathy, clear communication, honesty, patience, grooming and ID badge, product knowledge.
3. **Communication skills:** active listening, simple non-technical language, confirming understanding (repeat back), polite tone and body language; in Chhattisgarh, comfort in Hindi (and local language such as Chhattisgarhi where appropriate) is a practical advantage.
4. **Handling complaints:** listen without interrupting, apologise for the inconvenience, take ownership, give a realistic time frame, act, follow up.
5. **Telephone etiquette:** greet, identify yourself and company, speak clearly, ask permission before putting a call on hold, summarise, close politely.
6. **Customer data privacy:** never share the customer's details, plan information or messages; do not photograph premises or devices without consent.
7. **Upselling honestly:** offer a relevant plan or accessory only if it genuinely helps; never push.
8. **Feedback and satisfaction:** measure with customer-satisfaction (CSAT) feedback; **first-call resolution** and repeat complaints are indicators.
9. **Professional appearance and conduct** on site: uniform, ID badge, shoe covers if the home requires, no smoking or tobacco chewing, no personal calls during work.

**Rules / steps** (the complaint-handling routine, often called LAST)
**L**isten, **A**pologise, **S**olve, **T**hank. Then confirm the fix and close the ticket.

**Worked example.** At a customer's home, the customer says: "This is the third visit and internet still drops!" Technician: listens fully (L), says "I am sorry you've had to wait so long, Sir/Madam" (A), explains the finding in plain words — "the connector at the wall was loose; I've replaced it, tested for 10 minutes with video streaming, no drops" (S), leaves the helpline number and thanks them (T). Ticket closed only after the customer agrees. Result: complaint resolved and the customer is likely to give a good rating.

**Common errors**
- Interrupting or arguing; blaming other teams in front of the customer.
- Using jargon the customer cannot follow.
- Promising unrealistic time frames.
- Leaving mess, or entering the home without permission.
- Sharing the customer's details.

> **🧠 Mnemonic — Handling a complaint**
> **L-A-S-T** → "**L**isten, **A**pologise, **S**olve, **T**hank"
> L — Listen without interrupting
> A — Apologise and show empathy
> S — Solve and explain simply
> T — Thank and follow up
> *Why it sticks:* the complaint ends on "last" — the thank-you comes last.

### 5.2 Employability skills module

**Definition.** **Employability skills** are the general (non-technical) skills needed to get, keep and progress in a job: communication, self-management, ICT, entrepreneurial, and green skills. In the PSSCIVE scheme this is a common module taught alongside every NSQF vocational trade.

**Key facts**
1. The common employability module for Class 11–12 is organised into units such as communication skills, self-management skills, ICT skills, entrepreneurial skills and green skills. > ⚠️ Unverified — unit titles, hours and the exact Class 12 contents should be confirmed in the PSSCIVE employability-skills textbook; the parent CG syllabus lists this module only by name.
2. **Communication:** verbal and non-verbal, the communication cycle (sender, message, channel, receiver, feedback); barriers (language, noise, attitude); basic English and Hindi workplace phrases.
3. **Self-management:** self-awareness, time management, goal-setting (SMART goals), stress management, personal grooming, positive attitude.
4. **ICT skills:** basic computer and internet use, email, documents and spreadsheets, safe online behaviour.
5. **Entrepreneurship:** identifying opportunities, simple business ideas (e.g. a mobile repair shop or broadband franchise), basic costing, and registration; government support schemes exist. > ⚠️ Unverified — scheme names and eligibility are not stated; check current official information.
6. **Green skills:** saving energy, reducing waste, responsible e-waste disposal; sustainability at work.
7. **Workplace behaviour:** punctuality, discipline, teamwork, ethics, respect for diversity, no harassment.
8. **Career planning:** NSQF levels, progression routes, CV writing and interviews; certificates from the Telecom Sector Skill Council (TSSC) where relevant. > ⚠️ Unverified — assessment/certification route for this school scheme should be checked with the school's vocational coordinator.

**Rules / steps**
- **SMART goals:** Specific, Measurable, Achievable, Relevant, Time-bound.
- Interview basics: reach early, formal dress, carry documents, greet, answer concisely, ask a question, thank.

**Worked example.** Setting a SMART goal for a Class 12 Telecom student: "By 31 March 2027, I will practise fusion splicing on 20 fibre joints in the school lab, achieving an estimated loss of 0.1 dB or below on at least 15 of them, and record results in my log." It is specific (fusion splicing), measurable (20 joints, 15 meet target), achievable (lab access), relevant (job skill) and time-bound (a fixed date). If after a month only 5 joints have been done, revise the weekly practice plan.

**Common errors**
- Treating soft skills as optional or "only for interviews".
- Setting vague goals like "I'll get better".
- Treating the communication cycle as one-way and ignoring feedback.
- Using slang or casual language in a formal workplace.

> **🧠 Mnemonic — SMART goals**
> **S-M-A-R-T** (standard)
> S — Specific
> M — Measurable
> A — Achievable
> R — Relevant
> T — Time-bound
> *Why it sticks:* a standard acronym used across many sectors, so it will be met elsewhere too.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Network segments | A-A-C-T | Access, Aggregation, Core, Transport |
| 2 | Mobile generations | G-D-L-N | 2G GSM voice, 3G Data, 4G LTE, 5G New Radio |
| 3 | Handset service procedure | R-B-O-D-R-T-H | Receive, Back up, Open (ESD), Diagnose, Repair, Test, Hand over |
| 4 | Install and commission CPE | S-M-C-C-T-D | Survey, Mount, Connect, Configure, Test, Demonstrate/document |
| 5 | Fusion splicing steps | S-S-C-C-L-S-P-T | Sleeve, Strip, Clean, Cleave, Load, Splice, Protect, Test |
| 6 | Fibre layers | C-C-C | Core, Cladding, Coating |
| 7 | Troubleshooting sequence | S-D-I-T-F-V-D | See symptoms, Define, Isolate, Test, Fix, Verify, Document |
| 8 | Escalation note | T-S-T-R-I | Ticket, Symptoms, Tests done, Readings, Impact |
| 9 | Field safety routine | P-I-M-H-C | PPE, Inspect, Mark area, Hazards isolated, Clean/report |
| 10 | Complaint handling | L-A-S-T | Listen, Apologise, Solve, Thank |
| 11 | Goal setting | S-M-A-R-T | Specific, Measurable, Achievable, Relevant, Time-bound |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/CG-Chhattisgarh/CG_Class-12_Vocational.md` (§3.9 Telecommunication).
- PSSCIVE (Bhopal, NCERT) — Class XII student handbook for the selected Telecom job role (NSQF Level 4); https://psscive.ac.in
- Telecom Sector Skill Council (TSSC) qualification packs — general reference for job roles. > ⚠️ Unverified — QP codes not cited.
- PSSCIVE employability-skills module (common to all NSQF trades).
- Standard references on optical fibre communication and mobile networks (generic technical content).
