---
notes_for: school|CIE-India|Class-11
board: Cambridge International (CIE) — India
level: Class 11 (AS Level)
subject: Information Technology (9626)
textbook: Cambridge International AS and A Level IT Coursebook (Long, Lawrey, Ellis; CUP, 2nd ed. 2021)
session: 2025-2027
mnemonic_count: 11
last_written: 2026-10-09
---

# CIE-India Class 11 — Information Technology (9626): Complete Study Notes

*Based on the syllabus in `../CIE-India_Class-11_Vocational.md` §3.1 · Textbook: Cambridge International AS and A Level IT Coursebook (CUP, 2nd ed. 2021)*

## How to use these notes

Each AS Level topic (sections 1–11) has its own heading with definition, key facts, rules, a worked example, common errors and a memory trigger. Mnemonics are marked with a brain symbol and collected in the master list at the end. Paper 1 Theory (1h 45m, 70 marks) covers sections 1–11; Paper 2 Practical (2h 30m, 90 marks) is based on sections 8–11 and applies knowledge from 1–7.

> ⚠️ Unverified — Cambridge syllabus wording changes between series; check the current 9626 syllabus PDF for exact command words and bullet-level detail. Notes below reflect standard AS IT content.

---

## AS Level Content — Sections 1–11

### 1 Data processing and information

**Definition.** **Data** is raw facts and figures with no context or meaning. **Information** is data that has been processed and given context and meaning. **Knowledge** is information combined with rules and experience to support decisions.

**Key facts**

1. Data can be quantitative (numbers) or qualitative (descriptions).
2. Direct data source: collected first-hand for a purpose (questionnaires, interviews, observation, data logging). Indirect source: collected earlier for another purpose (electoral register, census, business transaction records).
3. Direct sources: up to date, relevant, but slow and costly. Indirect sources: quick, cheap, but may be out of date, biased or irrelevant.
4. Data collection methods: questionnaires, interviews, observation, data logging, OMR/OCR forms, barcode/RFID scanning.
5. Validation checks that data is reasonable (range, type, length, presence, format, check digit, lookup). Verification checks it was entered correctly (double entry, visual check).
6. Processing types: batch (collected, then processed together), online/interactive, real-time (immediate response).
7. Encryption, backups and archiving protect stored data.

**Rules**

- Validation does not guarantee accuracy: 13/13/2020 is rejected but 12/12/2020 entered instead of 11/11/2020 passes.
- Check digit: an extra digit calculated from the other digits (e.g. modulus 11) to detect transcription errors.

**Worked example**

Barcode-style check: digits 3, 2, 1 with weights 3, 2, 1: (3×3) + (2×2) + (1×1) = 14. 14 mod 11 = 3, so check digit = 3 and the number stored is 3213. If a clerk types 3123 the recalculation gives a different check digit, so the error is detected.

**Common errors**

- Saying validation proves data is correct. It only proves data is acceptable.
- Treating verification and validation as the same thing.
- Saying information "is" data; it is processed data in context.

> **🧠 Mnemonic — Validation checks**
> **"Real Teachers Love Printing Fine Charts Legibly"**
> R — Range
> T — Type
> L — Length
> P — Presence
> F — Format
> C — Check digit
> L — Lookup
> *Why it sticks:* a teacher who prints charts neatly checks everything in turn.

### 2 Hardware and software

**Definition.** **Hardware** is the physical components of a computer system; **software** is the programs that instruct the hardware. **System software** runs and manages the computer (operating system, utilities, device drivers, translators); **application software** performs user tasks.

**Key facts**

1. Internal hardware: CPU, RAM, ROM, motherboard, graphics/sound cards, internal storage.
2. Input devices: keyboard, mouse, scanner, microphone, sensors, touch screen, barcode/QR readers. Output: monitors, printers, speakers, actuators.
3. Storage: magnetic (HDD), optical (CD/DVD/Blu-ray), solid state (SSD, flash). Capacity units: bit, nibble (4 bits), byte (8 bits), KB, MB, GB, TB.
4. RAM is volatile, read/write; ROM is non-volatile, holds boot instructions.
5. OS functions: file management, memory management, security/user accounts, hardware/peripheral management, multitasking.
6. User interfaces: GUI, command-line (CLI), dialogue, gesture/voice.
7. Utilities: antivirus, disk defragmenter, compression, backup, firewall.
8. Networks: LAN, WAN, WLAN, VPN; router, switch, NIC, WAP, modem.
9. Compression: lossy (JPEG, MP3; data permanently removed) and lossless (ZIP, PNG; fully restorable).

**Rules**

- File size (bytes) of an uncompressed image = (width px × height px × bits per pixel) ÷ 8.
- Cambridge uses 1 KB = 1024 bytes in storage contexts; state the convention if asked.

**Worked example**

Image 800 × 600 px, 24-bit colour. Bits = 800 × 600 × 24 = 11,520,000. Bytes = 11,520,000 ÷ 8 = 1,440,000 bytes ≈ 1.37 MB (÷1024²) or 1.44 MB (÷10⁶).

**Common errors**

- Confusing RAM with storage capacity; RAM loses contents at power-off.
- Describing lossy compression as reversible.
- Giving "Windows" as a type of interface rather than naming GUI.

> **🧠 Mnemonic — Operating system functions**
> **"My Friends Seldom Hurry Past"**
> M — Memory management
> F — File management
> S — Security
> H — Hardware (peripheral) management
> P — Processor/multitasking scheduling
> *Why it sticks:* friends who seldom hurry past you are the OS jobs lined up in a queue.

### 3 Monitoring and control

**Definition.** **Monitoring** systems use sensors to collect data and record or display it without altering the environment. **Control** systems use sensor data, a processor and actuators to change the environment automatically.

**Key facts**

1. Sensors: temperature, light, pressure, moisture, humidity, pH, infrared/motion, sound, proximity, gas.
2. Sensors give analogue signals; an **ADC** converts them to digital for the processor, and a **DAC** converts digital output back to analogue for actuators.
3. Actuators: motors, heaters, valves, buzzers, lights, pumps.
4. Feedback: output affects the next input, keeping a value at its set point (central heating thermostat).
5. Monitoring examples: weather stations, patient vital signs, data logging in experiments. Control examples: greenhouse, traffic lights, washing machine, burglar alarm, automated irrigation.
6. Advantages: continuous 24/7, precise, safe in hazardous places, data stored for analysis. Disadvantages: initial cost, sensor faults/calibration, power failure, loss of manual skills.

**Rules**

- Process loop: sensor → ADC → processor (compares with stored value) → DAC → actuator → environment → sensor.
- Logging: set a logging interval and logging duration; interval = duration ÷ readings.

**Worked example**

Greenhouse: set temperature 25 °C. Sensor reads 22 °C; processor compares, finds it below set point, sends signal (via DAC) to switch the heater on. When the reading reaches 25 °C the heater is switched off. Windows open if reading exceeds 28 °C.

**Common errors**

- Saying a monitoring system changes the environment. It does not; control does.
- Forgetting the ADC/DAC steps or the feedback loop.
- Naming a sensor without saying what it measures.

> **🧠 Mnemonic — Control loop order**
> **"Silly Aunts Prefer Dancing Around"**
> S — Sensor
> A — ADC
> P — Processor
> D — DAC
> A — Actuator
> *Why it sticks:* a silly aunt dancing around goes in a circle, just like the feedback loop.

### 4 Algorithms and flowcharts

**Definition.** An **algorithm** is an ordered, finite set of steps that solves a problem. A **flowchart** is a diagram of an algorithm using standard symbols joined by arrows.

**Key facts**

1. Symbols: oval (start/end), parallelogram (input/output), rectangle (process), diamond (decision, two exits Yes/No), arrows (flow).
2. Three constructs: sequence, selection (IF/decision), iteration (loops).
3. Algorithms may be written as flowcharts, pseudocode or structured English.
4. A **trace table** records variable values step by step to test an algorithm by hand.
5. Good algorithms are unambiguous, finite and give correct output for all valid inputs.

**Rules**

- Each decision diamond has exactly one entry and two labelled exits.
- Every flowchart has one Start and at least one End.
- Initialise variables (e.g. total = 0) before a loop.

**Worked example**

Algorithm: add numbers until 0 entered. Total = 0 → input N → decision N = 0? Yes → output Total, end. No → Total = Total + N → back to input.
Trace for inputs 4, 6, 0: Total 0 → 4 → 10 → output 10.

**Common errors**

- Using a rectangle for a decision, or leaving diamond exits unlabelled.
- Infinite loops (no path to the stop condition).
- Forgetting to initialise the total.

> **🧠 Mnemonic — Flowchart symbols**
> **"Oval Opens, Parallelogram Passes, Rectangle Reckons, Diamond Decides"**
> Oval — start/end
> Parallelogram — input/output
> Rectangle — process
> Diamond — decision
> *Why it sticks:* each verb starts with the shape's letter and tells its job.

### 5 eSecurity

**Definition.** **eSecurity** is the protection of data, devices and people from threats arising from the use of electronic systems and the internet.

**Key facts**

1. Threats: malware (virus, worm, trojan, spyware, ransomware), phishing, pharming, smishing, vishing, hacking, DoS/DDoS, brute force, shoulder surfing, data interception, identity theft, cyberbullying.
2. Protection: strong passwords, two-factor authentication, biometrics, firewall, antivirus, encryption (symmetric/asymmetric), SSL/TLS (https, padlock), digital certificates, access levels, regular updates, backups.
3. Phishing = fake email pretending to be genuine; pharming = redirecting users to a fake website by altering DNS or host files.
4. Personal safety online: protect personal data, privacy settings, avoid sharing location, report abuse, verify sources.
5. Data protection principles: lawful and fair, specific purpose, adequate, accurate, not kept longer than needed, kept secure.
6. Safe use of social media, email and gaming: age-appropriate settings, no meeting strangers.

**Rules**

- Symmetric encryption: same key encrypts and decrypts. Asymmetric: public key encrypts, private key decrypts.
- Plain text + key → cipher text; the aim is confidentiality, not preventing interception.

**Worked example**

An email says "Your account is locked; click here." Checks: generic greeting, urgent tone, mismatched sender domain, link address differs from displayed text. Conclusion: phishing; do not click, report and delete.

**Common errors**

- Saying encryption stops hacking. It makes intercepted data unreadable.
- Mixing up phishing (email) and pharming (fake site via redirect).
- Assuming a firewall removes viruses (it filters traffic; antivirus removes malware).

> **🧠 Mnemonic — Ways to protect (layers)**
> **"Fierce Parrots Eat Big Apples"**
> F — Firewall
> P — Passwords (with 2FA)
> E — Encryption
> B — Backups
> A — Antivirus
> *Why it sticks:* a fierce parrot guarding the fruit is your layered defence.

### 6 The digital divide

**Definition.** The **digital divide** is the gap between people who have access to ICT (devices, internet, skills) and those who do not.

**Key facts**

1. Causes: poverty, rural location and poor infrastructure, lack of electricity or broadband, age, disability, education and digital skills, language, gender, government censorship.
2. Divides exist between countries, regions, urban/rural, rich/poor, generations.
3. Effects: unequal education and jobs, less access to e-government, e-commerce and healthcare, widening inequality.
4. Reducing it: subsidised devices, community internet centres, mobile networks and satellite, free training, accessible design, local-language content (India examples: Digital India, Common Service Centres).
5. Impact of COVID-19 online schooling exposed the divide.

**Rules**

- A balanced answer gives both a cause and its consequence, then a measure and its limitation.

**Worked example**

Question: explain why a village school may not benefit from e-learning. Answer: no reliable broadband (infrastructure), families cannot afford devices (cost), teachers lack training (skills), so pupils fall behind urban peers.

**Common errors**

- Describing only "no computers". Skills, cost, infrastructure and relevance also count.
- Treating the divide as only between countries.

> **🧠 Mnemonic — Causes of the divide**
> **"Poor Rural Elders Lack Tech"**
> P — Poverty
> R — Rural location/infrastructure
> E — Education and skills
> L — Language/disability barriers
> T — Technology availability
> *Why it sticks:* picture a poor rural elder lacking a phone.

### 7 Expert systems

**Definition.** An **expert system** is a computer system that imitates the decision-making of a human expert in a specific field, using a knowledge base and rules to reach conclusions.

**Key facts**

1. Components: **knowledge base** (facts), **rule base** (IF–THEN rules), **inference engine** (applies rules), **user interface**, **explanation system** (shows reasoning).
2. Built by a knowledge engineer who interviews domain experts, gathers data, and tests the system.
3. Uses: medical diagnosis, mineral prospecting, fault finding in cars/engines, chess, financial planning, tax advice, plant/animal identification.
4. Advantages: consistent, available 24/7, cheaper than experts, can hold more knowledge, explains reasoning.
5. Disadvantages: expensive to build, no common sense or creativity, knowledge can be outdated, users may over-trust it.

**Rules**

- The inference engine uses the rule base to search the knowledge base and may use **chaining** (forward from data, backward from a goal) to reach a conclusion.

**Worked example**

Car fault: IF engine does not crank AND lights are dim THEN battery is flat. User answers questions; the inference engine matches the rule, and the explanation system says "Because lights are dim and engine does not crank."

**Common errors**

- Confusing the knowledge base (facts) with the rule base (logic).
- Stating that expert systems replace experts in all judgment, rather than supporting them.

> **🧠 Mnemonic — Expert system parts**
> **"Kind Robots Inform Us Everyday"**
> K — Knowledge base
> R — Rule base
> I — Inference engine
> U — User interface
> E — Explanation system
> *Why it sticks:* the helpful robot informs you everyday, in the order data flows.

### 8 Spreadsheets

**Definition.** A **spreadsheet** is software that stores data in a grid of cells (columns A, B… and rows 1, 2…) and uses formulas and functions to calculate, analyse and present it.

**Key facts**

1. Cell reference: column letter + row number (C4). A range: B2:B10. Worksheets sit inside a workbook.
2. Relative reference (A1) changes when copied; absolute ($A$1) does not; mixed ($A1, A$1) fixes one part.
3. Common functions: SUM, AVERAGE, MIN, MAX, COUNT, COUNTA, COUNTIF, SUMIF, IF, nested IF, AND/OR, ROUND, VLOOKUP/HLOOKUP, XLOOKUP, INDEX/MATCH, CONCATENATE, LEFT/RIGHT/MID, TODAY.
4. Formatting: number, currency, percentage, date formats, borders, alignment, conditional formatting, cell protection.
5. Data tools: sort, filter, validation rules, named ranges, pivot tables, charts (column, bar, line, pie, scatter), freeze panes.
6. Presentation: headers/footers, page orientation, print area, fit to page, show formulas for printed evidence.
7. Good practice: label cells, avoid hard-coded numbers in formulas, test with sample data.

**Rules**

- Formula starts with `=`. Order of operations: brackets, orders, ÷/×, +/−.
- `VLOOKUP(lookup_value, table_array, col_index, FALSE)`: FALSE gives exact match; the lookup value must be in the first column of the table.
- `IF(test, value_if_true, value_if_false)`.

**Worked example**

Marks in B2 (e.g. 67). Grade: `=IF(B2>=80,"A",IF(B2>=60,"B","C"))` returns "B". Total tax with rate in $F$1: `=B2*$F$1`; copying down keeps F1 fixed while B2 changes to B3, B4.

**Common errors**

- Forgetting `$` so a rate reference shifts when copied (#REF or wrong values).
- Using approximate-match VLOOKUP (TRUE) on unsorted data.
- Typing numbers as text so SUM ignores them.
- Printing values without showing formulas when evidence is required.

> **🧠 Mnemonic — Cell reference types**
> **"$ locks, plain slides"**
> $A$1 — both locked (absolute)
> A1 — slides in both directions (relative)
> $A1 / A$1 — one locked (mixed)
> *Why it sticks:* the dollar sign is a padlock; no padlock means the reference slides.

### 9 Modelling

**Definition.** A **model** is a simplified representation of a real system built with rules and variables, often in a spreadsheet, so that the effect of changing values can be explored (a **simulation**).

**Key facts**

1. A model has variables (inputs that can be changed), constants, formulas (rules) and outputs.
2. What-if analysis: change an input and watch the results update (e.g. profit if price rises 10%).
3. Uses: financial forecasting, budgeting, population growth, flight and driving simulators, weather, disaster planning, scientific experiments too dangerous or costly to do for real.
4. Advantages: cheaper and safer than real tests, fast, repeatable, can show extreme cases.
5. Disadvantages: only as good as the rules and data, simplifications may miss factors, results can be misleading, expert knowledge needed.
6. Testing a model: use test data with known results; check boundary cases; compare against real data.
7. Spreadsheet techniques used: absolute references, named cells, IF, lookups, data validation drop-downs, goal seek, scenarios, charts.

**Rules**

- Keep inputs in a separate, labelled area; formulas refer to input cells, not typed numbers.
- Validate the model with a known case before trusting predictions.

**Worked example**

Café model: price P (input cell B1 = 3), cups sold Q (B2 = 200), cost per cup C (B3 = 1.2). Profit B4 `=B2*(B1-B3)` = 200 × 1.8 = 360. What-if: raise price to 3.5 and sales fall to 170: 170 × 2.3 = 391. Higher price gives higher profit in this scenario.

**Common errors**

- Hard-coding numbers inside formulas so what-if fails.
- Assuming a model predicts reality exactly.
- Not testing with extreme (boundary) values.

> **🧠 Mnemonic — Building a model**
> **"I Fix Rules Then Test"**
> I — Inputs identified
> F — Formulas written
> R — Rules/relationships set
> T — Test with known data
> T — Then what-if explore
> *Why it sticks:* you fix the rules first, then test.

### 10 Database and file concepts

**Definition.** A **database** is an organised collection of related data. A **relational database** stores data in linked tables made of records (rows) and fields (columns), joined through keys.

**Key facts**

1. **Primary key**: field that uniquely identifies each record. **Foreign key**: field in one table that is the primary key of another, creating the link.
2. Data types: text/alphanumeric, integer, real/decimal, Boolean (Yes/No), date/time, currency, auto-number.
3. Relationships: one-to-one, one-to-many, many-to-many (resolved with a link table).
4. Queries retrieve data using criteria (`=`, `>`, `<`, `<>`, AND, OR, wildcards `*`), sort, calculated fields and aggregate functions; reports present output; forms provide input.
5. Validation (range, type, presence, lookup/drop-down) and referential integrity keep data consistent.
6. File types: flat file (one table) vs relational; generic formats CSV (comma separated), TXT, PDF, RTF; proprietary formats tied to one software.
7. Flat file problems: redundancy, inconsistency, wasted storage. Relational benefits: less redundancy, easier updates, better security.
8. File access: serial, sequential, direct/random. Backup and archive protect files.

**Rules**

- A primary key must be unique and never empty.
- Normalise: avoid repeating groups; store each fact once.

**Worked example**

Tables: STUDENT(StudentID PK, Name, ClassID FK) and CLASS(ClassID PK, Teacher). Query: Name and Teacher where ClassID = "11A": join STUDENT.ClassID to CLASS.ClassID and set criterion "11A" on ClassID.

**Common errors**

- Using a name as the primary key (duplicates possible).
- Mixing up record and field.
- Choosing a number data type for phone numbers or postcodes with leading zeros (use text).
- Forgetting that CSV loses formatting and formulas.

> **🧠 Mnemonic — Database vocabulary**
> **"Fields are Fences (columns), Records are Rows"**
> Field — column, one attribute
> Record — row, one entity
> PK — unique ID
> FK — link to another table's PK
> *Why it sticks:* fences stand upright like columns; rows run across.

### 11 Video and audio editing

**Definition.** **Video and audio editing** is arranging, trimming, combining and enhancing recorded sound and moving images, using editing software, to produce a finished media file.

**Key facts**

1. Video terms: frame, frame rate (fps: 24 film, 25 PAL, 30 NTSC), resolution (1920×1080 = HD), aspect ratio (16:9), timeline, clip, track, transition, effect, title/caption.
2. Audio terms: sample rate (Hz; CD 44.1 kHz), bit depth, bit rate (kbps), channels (mono, stereo), waveform, normalise, fade in/out, noise reduction, volume/gain.
3. Editing actions: import, trim/split, reorder, crossfade/dissolve, overlay, add soundtrack, voice-over, keyframes, export.
4. Formats: video MP4, AVI, MOV, WMV; audio MP3, WAV, AAC, OGG; MP3/MP4 are lossy, WAV is uncompressed.
5. Compression trades quality for file size; choose format by purpose (web streaming, email, archive).
6. Copyright: obtain permission or use licensed/royalty-free media; credit sources.
7. Planning: storyboard, script, shot list, asset collection; keep the original footage safe.

**Rules**

- Uncompressed audio size (bytes) = sample rate × bit depth × channels × seconds ÷ 8.
- Video file size grows with duration, resolution, frame rate and bit rate.

**Worked example**

60 s of CD-quality stereo audio: 44,100 × 16 × 2 × 60 = 84,672,000 bits ÷ 8 = 10,584,000 bytes ≈ 10.1 MB (÷1024²). Exporting as 128 kbps MP3 gives 128,000 × 60 ÷ 8 = 960,000 bytes ≈ 0.92 MB.

**Common errors**

- Editing the only copy of the original footage.
- Exporting at a different aspect ratio so black bars or stretching appear.
- Using copyrighted music without permission.
- Mixing up sample rate (samples per second) and bit rate (bits per second).

> **🧠 Mnemonic — Edit workflow**
> **"Ideas Trim Great Videos Excitedly"**
> I — Import clips
> T — Trim/split
> G — Group and arrange on timeline
> V — Visuals: transitions, effects, titles
> E — Export in suitable format
> *Why it sticks:* one eager editor going through the stages in order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Validation checks (1) | Real Teachers Love Printing Fine Charts Legibly | Range, Type, Length, Presence, Format, Check digit, Lookup |
| 2 | OS functions (2) | My Friends Seldom Hurry Past | Memory, File, Security, Hardware, Processor |
| 3 | Control loop (3) | Silly Aunts Prefer Dancing Around | Sensor, ADC, Processor, DAC, Actuator |
| 4 | Flowchart symbols (4) | Oval Opens, Parallelogram Passes, Rectangle Reckons, Diamond Decides | Terminal, I/O, Process, Decision |
| 5 | Protection layers (5) | Fierce Parrots Eat Big Apples | Firewall, Passwords, Encryption, Backups, Antivirus |
| 6 | Digital divide causes (6) | Poor Rural Elders Lack Tech | Poverty, Rural, Education, Language/disability, Technology |
| 7 | Expert system parts (7) | Kind Robots Inform Us Everyday | Knowledge base, Rule base, Inference engine, User interface, Explanation system |
| 8 | Cell references (8) | $ locks, plain slides | Absolute, relative, mixed |
| 9 | Building a model (9) | I Fix Rules Then Test | Inputs, Formulas, Rules, Test, Test what-if |
| 10 | Database vocabulary (10) | Fields are Fences, Records are Rows | Field = column, Record = row, PK, FK |
| 11 | Editing workflow (11) | Ideas Trim Great Videos Excitedly | Import, Trim, Group, Visuals, Export |

---

## Sources

- Parent syllabus: `../CIE-India_Class-11_Vocational.md` §3.1
- Cambridge International AS & A Level Information Technology 9626 syllabus (2025–2027): https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-information-technology-9626/
- Cambridge International AS and A Level IT Coursebook — Long, Lawrey, Ellis (CUP, 2nd ed. 2021)
- Cambridge International AS and A Level Information Technology — Brown, Watson (Hodder)

> The mnemonics in this file were composed for these notes (no standard mnemonic exists for these lists).

**Last written:** 9 October 2026
