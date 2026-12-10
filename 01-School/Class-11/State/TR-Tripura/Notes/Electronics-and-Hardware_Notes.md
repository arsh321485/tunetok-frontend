---
notes_for: school|TR|Class-11|Vocational
board: TBSE (Tripura Board of Secondary Education)
level: Class 11 (Senior Secondary, Vocational, NSQF)
subject: Electronics & Hardware (Vocational trade)
textbook: NSQF Electronics & Hardware (Electronics Sector Skills Council of India) Class XI vocational material (reconstructed from unit titles; the Board publishes no textbook or sub-topic list)
session: 2026-27
units_covered: 9
mnemonic_count: 44
last_written: 2026-10-14
---

# Tripura (TBSE) Class 11 Vocational — Electronics & Hardware: Complete Study Notes
*Based on the syllabus in `../TR_Class-11_Vocational.md` §3.3 · Theory 30 marks + Practical 70 marks (45-mark skill test) · Annual blueprint only*

## How to use these notes

The TBSE document for this trade is a one-page blueprint listing only **unit titles and marks** (no sub-topics). Every unit is therefore given its own `###` heading, in the Board's order, and its content is written to the standard NSQF curriculum for the trade. Where a unit is large, it is split into `####` sub-sections. Each unit carries Definition, Key facts, Rules, Worked example, Common errors and a Mnemonic. Mnemonics are marked with the brain symbol and collected in the master list at the end. Paper pattern: MCQ 1x6, VSA 1x8, SA 2x4, LA 4x2 = 30 marks. Unit numbering follows the Board's table (Sector and Employability units are numbered separately).

> ⚠️ Unverified — the syllabus document is headed 2024-25 and no 2026-27 vocational syllabus was retrievable; unit content below is standard NSQF material and should be checked against the school's textbook.

---

## Part B — Sector Units

### Sector Unit 1 — Basic Electronics & Computer Fundamentals

> ⚠️ Unverified — the heaviest unit (9 marks, all four question types) but only the title is published. The sub-sections adapt the electronic-components content (Rajasthan Class 11) and add computer fundamentals.

#### S1.1 Basic electrical quantities and Ohm's law

**Definition.** **Voltage (V)** is the electrical pressure (potential difference) that pushes charge; **current (I)** is the rate of flow of charge, measured in amperes; **resistance (R)** is opposition to current, measured in ohms; **power (P)** is the rate of energy use, in watts.

**Rules / formulas**
- **Ohm's law**: V = I x R (valid for ohmic conductors at constant temperature).
- Power: P = V x I = I squared x R = V squared / R.
- Series resistors: R_total = R1 + R2 + R3. Parallel resistors: 1/R_total = 1/R1 + 1/R2 + ...; for two, R = (R1 x R2)/(R1 + R2).
- DC flows in one direction (batteries); AC reverses periodically (mains in India: 230 V, 50 Hz).

**Worked example.** A 12 V supply drives a 240 ohm resistor. I = 12/240 = 0.05 A = 50 mA. P = 12 x 0.05 = 0.6 W, so choose a resistor rated at least 1 W for safety margin (a 0.25 W resistor would overheat).

**Common errors**
- Mixing mA and A; writing R = V x I; adding parallel resistors directly.

> **🧠 Mnemonic — Ohm's law triangle**
> **V over I-R**
> V — on top of the triangle
> I — bottom left
> R — bottom right
> Cover the quantity you want; what remains gives the formula.
> *Why it sticks:* the triangle is a picture; cover V and you see I x R side by side.

#### S1.2 Resistors

**Definition.** A **resistor** is a passive component that limits current or divides voltage.

**Key facts**
1. Types: *fixed* (carbon film, metal film, wire-wound), *variable* (potentiometer, preset/trimpot, rheostat), *special* (LDR, thermistor NTC/PTC, VDR).
2. Power ratings: 1/8, 1/4, 1/2, 1, 2 W and higher.
3. **Colour code** (4-band): band 1 = first digit, band 2 = second digit, band 3 = multiplier, band 4 = tolerance (gold = 5%, silver = 10%, none = 20%).

| Colour | Digit | Colour | Digit |
|---|---|---|---|
| Black | 0 | Green | 5 |
| Brown | 1 | Blue | 6 |
| Red | 2 | Violet | 7 |
| Orange | 3 | Grey | 8 |
| Yellow | 4 | White | 9 |

**Worked example.** Bands: Yellow, Violet, Red, Gold = 4, 7, x100, 5% = 4,700 ohm = 4.7 kilo-ohm +/- 5%.

**Common errors**
- Reading from the wrong end: the tolerance band (gold/silver) is on the right; start from the opposite end.
- Forgetting that the third band is a power of ten, not a digit.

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
> *Why it sticks:* a standard classroom sentence; the first letters give colours in order.

#### S1.3 Capacitors and inductors

**Definition.** A **capacitor** stores energy in an electric field between two plates; its capacity is **capacitance (C)** in farads (F). An **inductor (coil)** stores energy in a magnetic field; its inductance (L) is in henry (H).

**Key facts**
1. Capacitor types: *ceramic* (small values, non-polar), *polyester/mylar*, *electrolytic* (large values, **polarised** - has + and - leads; reverse connection can make it burst), *tantalum* (polarised), *variable*.
2. Units: 1 uF = 10^-6 F; 1 nF = 10^-9 F; 1 pF = 10^-12 F.
3. Capacitors block DC and pass AC. They are used for filtering, coupling, timing and tuning.
4. Series: 1/C = 1/C1 + 1/C2; parallel: C = C1 + C2 (the opposite of resistors).
5. Electrolytic markings: capacitance, working voltage (choose rating at least 1.5 to 2 times the circuit voltage), and a stripe marking the negative lead; a longer lead is positive on a new component.
6. **Time constant** of an RC circuit: tau = R x C (seconds, with R in ohms and C in farads).
7. Inductors: used in filters, chokes, transformers, relays and tuning circuits. A **transformer** has two coils on a core and changes AC voltage in proportion to turns: Vs/Vp = Ns/Np.

**Worked example.** R = 10 kilo-ohm, C = 100 uF. tau = 10,000 x 100 x 10^-6 = 1 second. The capacitor reaches about 63% of supply voltage in 1 s.

**Common errors**
- Installing an electrolytic capacitor backwards; using a lower voltage rating.

#### S1.4 Semiconductor devices: diode, LED, transistor, IC

**Definition.** A **semiconductor** (silicon, germanium) has conductivity between a conductor and an insulator. A **diode** is a two-terminal device that conducts current mainly in one direction.

**Key facts**
1. **PN junction diode**: forward conducting at about 0.7 V (silicon), blocks in reverse. Terminals: **anode (+)** and **cathode (-)**, the cathode marked by a band.
2. **Zener diode**: used in reverse breakdown as a voltage regulator. **LED**: emits light when forward-biased; needs a series resistor: R = (Vs - V_LED)/I. **Photodiode** detects light.
3. **Transistor**: three terminals - base, collector, emitter. Types **NPN** and **PNP**. Used as an amplifier (small base current controls large collector current) or as a switch. Current gain beta = Ic/Ib.
4. **Integrated Circuit (IC)**: many components on a chip; analogue ICs (op-amp 741, timer 555), digital ICs (7400 series gates), microcontrollers. Pin 1 is marked by a notch or dot; pins are counted anticlockwise from the top.
5. Other devices: **thyristor/SCR**, **triac**, **MOSFET**, **relay**, **switches**, **fuse**, **buzzer**, **speaker**, **microphone**, **transformer**, **crystal oscillator**.

**Worked example.** An LED (2 V, 20 mA) is run from 5 V. R = (5 - 2)/0.02 = 150 ohm. Use the nearest standard value, 150 ohm or 180 ohm.

**Common errors**
- Connecting an LED without a resistor; reversing the diode.

> **🧠 Mnemonic — Transistor terminals**
> **"BCE"** (Base, Collector, Emitter)
> B — Base (control)
> C — Collector (output side)
> E — Emitter (arrow shows current direction in an NPN: out)
> *Why it sticks:* it is also the order A-B-C of the alphabet's start: B, C, E. For an NPN, the "arrow Not Pointing iN".

#### S1.5 Identification, symbols and component testing

**Key facts**
1. Know the schematic **symbols** for each component and the footprint on a PCB (through-hole vs SMD).
2. **SMD** (surface-mount device) codes: resistors use numeric codes like 103 = 10 x 10^3 = 10 kilo-ohm.
3. **Capacitor numeric code**: 104 = 10 x 10^4 pF = 100 nF = 0.1 uF.
4. **Testing with a multimeter**: resistor - ohm range; diode - diode-test range (reads about 0.5-0.7 V forward, "OL" reverse); capacitor - capacitance or check charging; transistor - treat as two diodes; continuity - buzzer.
5. Datasheets give pinout, ratings and absolute maxima.

**Common errors**
- Testing a resistor in-circuit (parallel paths give wrong readings).

#### S1.6 Computer fundamentals

**Definition.** A **computer** is an electronic machine that accepts data (input), processes it under stored instructions, stores it and gives results (output). **Hardware** is the physical parts; **software** is the programs.

**Key facts**

1. The computer cycle is **Input → Process → Output**, with **Storage** in between.
2. Input devices: keyboard, mouse, scanner, microphone, webcam. Output devices: monitor, printer, speakers, projector.
3. The **CPU** (Central Processing Unit) has the **ALU** (arithmetic and logic unit), **CU** (control unit) and registers; it is the brain of the computer.
4. **Memory**: primary (RAM is volatile; ROM is non-volatile) and secondary (hard disk, SSD, pen drive, DVD).
5. Units of memory: 1 byte = 8 bits; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
6. Software types: **system software** (operating system, utilities, drivers) and **application software** (word processor, browser).
7. Computer generations by technology: vacuum tube, transistor, integrated circuit, microprocessor, AI.
8. Motherboard connects all parts; ports: USB, HDMI, VGA, audio, LAN.

**Rules**

- RAM loses data when power is off; ROM and storage keep it.
- Data size conversions use multiples of 1024.

**Worked example**

Convert 2 GB to MB: 2 × 1024 = 2048 MB. Convert 4096 KB to MB: 4096 ÷ 1024 = 4 MB.

**Common errors**

- Saying RAM is permanent storage.
- Confusing a monitor (output) with a touchscreen (both input and output).
- Using 1000 instead of 1024 in memory conversions.

> **🧠 Mnemonic — memory units in order**
> **BKMGT**
> B — Byte
> K — Kilobyte
> M — Megabyte
> G — Gigabyte
> T — Terabyte
> *Why it sticks:* "Big Kids Make Great Tea"; each step is x1024.

---

### Sector Unit 2 — Installation & Configuration of Operating System

> ⚠️ Unverified — title-only in the TBSE blueprint (5 marks). The OS (Windows or Linux) is not named in the document; steps are generic.

**Definition.** An **operating system (OS)** is system software that manages the hardware, runs programs and provides a user interface. **Installation** puts the OS on the disk; **configuration** sets it up (users, drivers, network, updates).

**Key facts**

1. Functions of an OS: process management, memory management, file management, device management, security, user interface.
2. Examples: Windows, Linux (Ubuntu), macOS, Android. Types of interface: **CLI** (command line) and **GUI** (graphical).
3. Pre-installation checks: system requirements (CPU, RAM, disk), back-up of data, installation media (DVD/bootable USB) and licence/product key.
4. **BIOS/UEFI** setup: set the boot order to start from the USB/DVD (enter set-up by pressing Del, F2 or F12 at start-up).
5. **Partitioning**: dividing the disk into drives (for example C: for the OS, D: for data); file systems: NTFS, FAT32, ext4.
6. Installation steps: boot from media → choose language → accept licence → select partition → copy files → restart → create user account.
7. Post-installation configuration: install drivers, run updates, set date/time, network, antivirus, create users and install applications.
8. **Dual boot** means two operating systems on one computer, chosen at start-up.

**Rules**

- Back up data before formatting or partitioning; formatting erases the partition.
- Install only licensed or open-source software.

**Worked example**

Installing Windows from a USB: plug in the bootable USB, restart, press F12 and choose USB, select language, click Install, enter key or skip, select the empty partition, click Next, wait for files to copy and the computer to restart, then create the user name and password and install drivers.

**Common errors**

- Forgetting to change the boot order, so the installer never starts.
- Deleting the wrong partition and losing data.
- Not installing drivers (no sound or network after install).

> **🧠 Mnemonic — OS installation steps**
> **CBIPC**
> C — Check requirements
> B — Backup and boot from media
> I — Install (partition, copy)
> P — Personalise (user, settings)
> C — Complete drivers and updates
> *Why it sticks:* "Careful Backups Install Perfect Computers".

---

### Sector Unit 3 — Installation & Configuration of Computer Hardware

> ⚠️ Unverified — title-only in the TBSE blueprint (2 marks).

**Definition.** **Hardware installation** is fitting and connecting physical devices (such as a printer, RAM, hard disk or webcam) to the computer; **configuration** makes the computer recognise and use them, through drivers and settings.

**Key facts**

1. Common peripherals: printer, scanner, keyboard, mouse, monitor, webcam, speakers, external storage.
2. Ports and cables: USB (Type-A/C), HDMI, VGA, DVI, audio jacks, LAN (RJ-45), power.
3. **Plug and Play** devices are detected automatically; others need a **driver** (software that lets the OS talk to hardware).
4. Steps: switch off (for internal parts) → fit/connect → power on → install driver → test (for a printer, print a test page).
5. Internal upgrades: add RAM or SSD, fit expansion card; match the type (for example DDR4 vs DDR5) and slot.
6. Use the **Device Manager** to check devices; a yellow mark means a missing driver.

**Rules**

- Power off and unplug before opening the cabinet; avoid static (use an anti-static wrist strap).
- Do not force connectors; they fit one way.

**Worked example**

Installing a printer: connect the USB and power cable, switch on, insert the driver CD or download the driver, run the setup, choose the printer as default, then print a test page to check.

**Common errors**

- Installing the wrong driver version.
- Inserting RAM of an unsupported type.
- Handling boards without anti-static care.

> **🧠 Mnemonic — installing a device**
> **OCDT**
> O — Off (power down)
> C — Connect or fit
> D — Driver install
> T — Test
> *Why it sticks:* "Oh, See, Do, Test".

---

### Sector Unit 4 — Computer Assembly and Disassembly

> ⚠️ Unverified — title-only in the TBSE blueprint (4 marks).

**Definition.** **Assembly** is putting individual components together to make a working computer; **disassembly** is taking the computer apart in the reverse order.

**Key facts**

1. Tools: Phillips screwdriver, tweezers, anti-static wrist strap, thermal paste, cable ties, torch.
2. Components: cabinet (case) with SMPS power supply, motherboard, processor (CPU) with heat-sink and fan, RAM, hard disk/SSD, optical drive, graphics card (optional), cables (SATA, power, front-panel connectors).
3. **SMPS** (Switched Mode Power Supply) converts AC mains to the DC voltages the computer needs.
4. Assembly order: prepare the cabinet and strap → fit CPU on the motherboard → apply thermal paste and fit cooler → insert RAM → fix motherboard in cabinet with standoffs → fit SMPS → fit storage and drives → connect power and data cables → connect front-panel switches and USB → attach monitor, keyboard, mouse → power on and test (POST).
5. **POST** (Power-On Self Test) checks the hardware at start-up; beeps indicate errors.
6. Disassembly follows the opposite order, labelling cables and screws.

**Rules**

- Always disconnect power before opening the case.
- Hold components by their edges; place them on an anti-static mat.
- Align the CPU notch/marker and RAM notch before pressing.

**Worked example**

After assembly the PC does not power on. Check: power cable and SMPS switch, front-panel power connector on the motherboard, 24-pin and CPU power cables; reseat RAM. The fault is a loose 24-pin connector; once fitted, POST completes.

**Common errors**

- Forcing the CPU or RAM in the wrong direction.
- Forgetting to connect the CPU fan or the front-panel pins.
- Dropping screws on the motherboard, causing a short circuit.

> **🧠 Mnemonic — assembly order**
> **CCRMSD-P**
> C — CPU on the motherboard
> C — Cooler
> R — RAM
> M — Mount board in cabinet
> S — SMPS
> D — Drives and cables
> P — Power on and POST
> *Why it sticks:* "Careful Cooks Roll Many Sweet Dumplings, Piping hot".

---

## Part A — Employability Skills

### Employability Unit 1 — Communication Skills – III


#### E1.1 Active listening

**Definition.** **Active listening** is listening with full attention to understand the speaker's message and feelings, and showing that understanding through responses, rather than merely hearing sounds.

**Key facts**

1. Hearing is a physical process; listening is a mental, deliberate one.
2. Components: receive, understand, evaluate, remember, respond.
3. Techniques: maintain eye contact, nod, avoid interrupting, take brief notes, ask clarifying questions, paraphrase.
4. Good listening builds trust, reduces errors and improves teamwork.

**Rules**

- Give the speaker undivided attention; put aside phone and distractions.
- Do not judge or plan your reply while the speaker is still talking.
- Confirm understanding by paraphrasing: 'So you are saying that...'.

**Worked example**

A supervisor says: 'Send the report to Mr Rao by 4 pm, not Mr Rai.' An active listener notes the name and time and repeats back: 'Report to Mr Rao by 4 pm.' This catches a possible mix-up before it happens.

**Common errors**

- Confusing hearing with listening.
- Interrupting to give advice before the speaker has finished.
- Pretending to listen while thinking about a reply.

> **🧠 Mnemonic — steps of active listening**
> **LISTEN**
> L — Look at the speaker
> I — Involve yourself (nod, respond)
> S — Stay on the topic
> T — Test understanding (paraphrase)
> E — Evaluate the message
> N — Neglect distractions
> *Why it sticks:* each letter is an action you can do in a real conversation.

#### E1.2 Barriers to effective communication

**Definition.** A **barrier to communication** is anything that blocks, distorts or delays a message between sender and receiver so that the intended meaning is not understood.

**Key facts**

1. Physical barriers: noise, distance, poor network, faulty equipment.
2. Language barriers: jargon, unfamiliar language, ambiguous words.
3. Psychological/emotional barriers: stress, anger, fear, prejudice, lack of interest.
4. Cultural barriers: different customs, gestures, values.
5. Organisational/attitudinal barriers: too many hierarchy levels, poor attitude, information overload.

**Rules**

- Remove barriers at source: simple words, a quiet setting, a calm mind.
- Use feedback to detect misunderstanding early.
- Adapt message to the receiver's language and culture.

**Worked example**

A manager uses technical jargon with a new trainee and the trainee nods without understanding. Barrier: language (jargon). Remedy: explain in simple words and ask the trainee to repeat the instruction.

**Common errors**

- Listing only noise as a barrier; psychological and cultural barriers are equally important.
- Blaming the receiver alone; the sender may be the cause.

> **🧠 Mnemonic — types of barrier**
> **PLP-CO**
> P — Physical
> L — Language
> P — Psychological
> C — Cultural
> O — Organisational
> *Why it sticks:* say it as 'Please Let People Communicate Openly'.

#### E1.3 Writing skills — sentence, phrase, kinds of sentences, parts of a sentence, parts of speech, articles, construction of a paragraph

**Definition.** **Writing skills** are the ability to express ideas clearly and correctly in written form. A **sentence** is a group of words that makes complete sense and has a subject and a predicate; a **phrase** is a group of words without a finite verb that does not make complete sense on its own.

**Key facts**

1. Kinds of sentences by purpose: assertive (statement), interrogative (question), imperative (command/request), exclamatory (strong feeling), optative (wish).
2. Parts of a sentence: subject (who/what the sentence is about) and predicate (what is said about the subject).
3. Eight parts of speech: noun, pronoun, verb, adjective, adverb, preposition, conjunction, interjection.
4. Articles: 'a' (before a consonant sound), 'an' (before a vowel sound) are indefinite; 'the' is definite.
5. A paragraph has a topic sentence, supporting sentences and a concluding sentence, all on one idea.

**Rules**

- Use 'an' by sound, not spelling: 'an hour', 'a university'.
- A paragraph keeps one central idea and moves logically with linking words (first, however, therefore).
- Phrase vs clause: a clause has a subject and finite verb; a phrase does not. Example of phrase: 'in the morning'.

**Worked example**

Identify: 'Did you submit the form?' Kind: interrogative. Subject: 'you'. Predicate: 'did submit the form'. Parts of speech: Did/submit (verb), you (pronoun), the (article), form (noun).

**Common errors**

- Writing 'a hour' or 'an university'.
- Writing a paragraph with several unrelated ideas.
- Treating a phrase as a full sentence.

> **🧠 Mnemonic — parts of speech**
> **PAVAN-CIP**
> P — Pronoun
> A — Adjective
> V — Verb
> A — Adverb
> N — Noun
> C — Conjunction
> I — Interjection
> P — Preposition
> *Why it sticks:* all eight parts hidden in a Hindi name plus a short tail.

#### E1.4 Principles of communication (7 Cs)

**Definition.** The **7 Cs of communication** are seven qualities that make a message effective: completeness, conciseness, consideration, concreteness, clarity, courtesy and correctness.

**Key facts**

1. Completeness: all needed facts (who, what, when, where, why, how).
2. Conciseness: say it in the fewest words without losing meaning.
3. Consideration: view the message from the receiver's side.
4. Concreteness: specific facts and figures, not vague claims.
5. Clarity: one clear goal, simple words.
6. Courtesy: polite, respectful, positive tone.
7. Correctness: right grammar, facts and format.

**Rules**

- Apply the 7 Cs as a checklist before sending any message.
- A message that fails one C can fail overall (e.g. rude but correct).

**Worked example**

Weak: 'Send it soon.' Improved: 'Please send the March sales report to Ms Iyer by 5 pm on Friday.' It is now complete, concrete, clear and courteous.

**Common errors**

- Confusing conciseness with brevity that omits facts.
- Mixing up 'consideration' with 'courtesy'.

> **🧠 Mnemonic — the 7 Cs**
> **CCC-CCCC (Completely Concise Clear Courteous Correct Concrete Considerate)**
> Complete
> Concise
> Clear
> Courteous
> Correct
> Concrete
> Considerate
> *Why it sticks:* just count seven words starting with C; the sentence 'Communicate Carefully, Clearly, Concisely, Correctly, Courteously, Completely' prompts the rest.

#### E1.5 Verbal, non-verbal and visual communication

**Definition.** **Verbal communication** uses spoken or written words; **non-verbal communication** conveys messages without words (body language, gestures, tone); **visual communication** uses images, charts, graphs, signs and diagrams.

**Key facts**

1. Verbal: oral (talks, calls) and written (emails, letters, reports).
2. Non-verbal: facial expression, eye contact, posture, gestures, appearance, space (proxemics), touch, paralanguage (pitch, tone, pace).
3. Visual: posters, maps, graphs, infographics, symbols, videos.
4. Non-verbal cues often carry more emotional meaning than words and should match the words spoken.

**Rules**

- Align body language with words; mixed signals reduce trust.
- Choose visuals when data is complex; keep charts labelled and simple.
- Gestures differ across cultures.

**Worked example**

A salesperson says 'I am happy to help' while looking away with crossed arms. The words (verbal) and body language (non-verbal) conflict, so the customer doubts sincerity.

**Common errors**

- Thinking non-verbal means only gestures; tone and appearance count.
- Treating silence as having no meaning.

> **🧠 Mnemonic — forms of communication**
> **VNV**
> V — Verbal (words)
> N — Non-verbal (body)
> V — Visual (pictures)
> *Why it sticks:* 'Very Nice Visuals' reminds that three forms exist.

#### E1.6 Feedback

**Definition.** **Feedback** is the receiver's response to a message that tells the sender whether it was received and understood; it completes the communication cycle.

**Key facts**

1. Communication cycle: sender, message, encoding, channel, receiver, decoding, feedback.
2. Types: positive (praise), negative/constructive (improvement), verbal and non-verbal, immediate and delayed.
3. Good feedback is specific, timely, balanced and respectful.
4. Receiving feedback well means listening without defensiveness.

**Rules**

- Be specific: describe the behaviour, not the person.
- Give feedback soon after the event.
- Sandwich approach: positive point, improvement point, encouraging close.

**Worked example**

Instead of 'Your report is bad', say 'The data table is clear; please add a summary at the top so readers see the result quickly.' This is specific and constructive.

**Common errors**

- Making feedback personal.
- Giving only criticism or only praise.
- Treating feedback as the end of communication; it starts another cycle.

> **🧠 Mnemonic — qualities of good feedback**
> **STAR-T (Specific Timely Actionable Respectful Tactful)**
> S — Specific
> T — Timely
> A — Actionable
> R — Respectful
> T — Tactful
> *Why it sticks:* a star performer's feedback ticks all five.

---

### Employability Unit 2 — Self-Management Skills – III


#### E2.1 Stress management — meaning, causes, stress-management techniques

**Definition.** **Stress** is the body's physical and mental reaction to demands or pressures (stressors) that exceed one's perceived ability to cope; **stress management** is using techniques to control and reduce it.

**Key facts**

1. Eustress is positive, motivating stress; distress is harmful stress.
2. Causes: heavy workload, deadlines, exams, family or financial problems, conflicts, health issues, major life changes.
3. Symptoms: headache, fatigue, irritability, poor sleep, loss of concentration.
4. Techniques: deep breathing, meditation, yoga, exercise, balanced diet, adequate sleep, hobbies, talking to a friend, time planning, positive self-talk.
5. Seek professional help if stress is prolonged or severe.

**Rules**

- Identify the stressor first, then choose a technique.
- Prioritise tasks and learn to say no to overload.
- Maintain work-life balance.

**Worked example**

A student has three tests in a week and feels anxious. Steps: list tests by date, make a daily timetable, add 15 minutes of walking and 8 hours of sleep, and practise slow breathing before study. Stress falls because the load is now planned.

**Common errors**

- Believing all stress is bad; eustress helps performance.
- Using unhealthy coping such as smoking or skipping meals.
- Ignoring persistent symptoms.

> **🧠 Mnemonic — stress-busting techniques**
> **BREATHE**
> B — Balanced diet
> R — Relax with meditation/yoga
> E — Exercise
> A — Adequate sleep
> T — Talk to someone
> H — Hobbies
> E — Plan time (Even out workload)
> *Why it sticks:* one deep breath reminds you of the seven habits.

#### E2.2 Ability to work independently

**Definition.** **Working independently** is the ability to plan, carry out and complete tasks with little supervision, taking responsibility for results.

**Key facts**

1. Needs initiative, self-discipline, planning and problem solving.
2. Benefits: saves supervisor's time, builds confidence, signals reliability to employers.
3. Independent does not mean isolated; knowing when to ask for help is part of it.
4. Skills involved: decision making, time management, accountability.

**Rules**

- Understand the task and deadline clearly before starting.
- Break work into steps and track progress.
- Report results and ask for help early when stuck.

**Worked example**

A trainee is told to update an inventory sheet by evening. She lists the steps, completes them, checks totals and mails the file without reminders. She worked independently.

**Common errors**

- Waiting to be told every step.
- Hiding problems instead of seeking help.
- Confusing independence with refusing teamwork.

> **🧠 Mnemonic — traits of independent workers**
> **SPARK**
> S — Self-discipline
> P — Planning
> A — Accountability
> R — Resourcefulness
> K — Knowing when to ask
> *Why it sticks:* an independent worker is a spark that needs no push.

#### E2.3 Self-awareness — strengths and weaknesses

**Definition.** **Self-awareness** is the conscious knowledge of one's own character, feelings, motives, strengths and weaknesses.

**Key facts**

1. Strengths are things one does well; weaknesses are areas needing improvement.
2. Tools: SWOT on oneself, honest feedback, reflection, journaling, personality tests.
3. Johari window: open, blind, hidden and unknown areas of self.
4. Self-awareness guides career choice and personal development.

**Rules**

- List strengths and weaknesses honestly with examples.
- Convert a weakness into a goal with action steps.
- Seek feedback from teachers, peers and family.

**Worked example**

A student finds she is good at calculation (strength) but nervous in speaking (weakness). Action: join a debate club and present once a week for two months.

**Common errors**

- Listing only strengths or only weaknesses.
- Treating weaknesses as permanent.

> **🧠 Mnemonic — personal SWOT**
> **SWOT**
> S — Strengths
> W — Weaknesses
> O — Opportunities
> T — Threats
> *Why it sticks:* a standard business tool turned inward.

#### E2.4 Self-motivation

**Definition.** **Self-motivation** is the inner drive to start and keep working towards goals without external pressure.

**Key facts**

1. Intrinsic motivation comes from within (interest, satisfaction); extrinsic from rewards or praise.
2. Sources: clear goals, passion, positive role models, small wins, a vision of the benefit.
3. Maslow's hierarchy: physiological, safety, belonging, esteem, self-actualisation.
4. Setbacks are handled by learning, not quitting.

**Rules**

- Set meaningful goals and break them into milestones.
- Reward progress and track it visibly.
- Surround yourself with positive people.

**Worked example**

A learner wants to become a web developer. She plans one module per week, ticks completed modules on a chart and treats herself to a film after each month's goal. The tracking keeps her going.

**Common errors**

- Relying only on external rewards.
- Giving up after the first failure.

> **🧠 Mnemonic — Maslow's needs (low to high)**
> **Please Send Boxes Every Saturday**
> P — Physiological
> S — Safety
> B — Belonging
> E — Esteem
> S — Self-actualisation
> *Why it sticks:* a delivery routine you can picture.

#### E2.5 Self-regulation — goal setting, time management

**Definition.** **Self-regulation** is controlling one's emotions, thoughts and behaviour to achieve goals; **goal setting** is defining what to achieve, and **time management** is planning how to use time effectively.

**Key facts**

1. SMART goals: Specific, Measurable, Achievable, Relevant, Time-bound.
2. Short-term goals support medium- and long-term goals.
3. Time management tools: to-do list, timetable, calendar, prioritising by urgent/important (Eisenhower matrix).
4. Time wasters: procrastination, multitasking, social media.

**Rules**

- Write goals down with a deadline.
- Do important-and-urgent tasks first; schedule important-not-urgent ones.
- Review progress weekly.

**Worked example**

Vague goal: 'Do well in exams.' SMART goal: 'Score at least 80 percent in Mathematics by March by solving 20 problems every day.'

**Common errors**

- Setting goals with no deadline.
- Confusing urgent with important.
- Overloading the schedule.

> **🧠 Mnemonic — SMART goals**
> **SMART**
> S — Specific
> M — Measurable
> A — Achievable
> R — Relevant
> T — Time-bound
> *Why it sticks:* a standard, widely used acronym.

#### E2.6 Positive thinking

**Definition.** **Positive thinking** is the habit of focusing on solutions, opportunities and the good side of situations while still being realistic.

**Key facts**

1. Benefits: lower stress, better health, stronger relationships, better performance.
2. Techniques: positive self-talk, gratitude, reframing failures as lessons, affirmations, avoiding negative company.
3. Optimism is not denial; problems are acknowledged and tackled.
4. Negative thoughts can be challenged by asking: is this true, is it helpful?

**Rules**

- Replace 'I cannot' with 'I will try / how can I'.
- Reframe: failure is feedback.
- Keep a gratitude note daily.

**Worked example**

After missing a job interview selection, a candidate writes down three lessons, improves his answers and applies again. He turned a setback into learning.

**Common errors**

- Ignoring real problems in the name of positivity.
- Thinking attitude alone replaces effort.

> **🧠 Mnemonic — positive thinking habits**
> **SMILE**
> S — Self-talk positive
> M — Make gratitude a habit
> I — Identify lessons in failure
> L — Look for solutions
> E — Encourage others
> *Why it sticks:* a smile reflects a positive mind.

#### E2.7 The importance of self-management for employability

**Definition.** **Self-management** skills are the personal abilities that let a person manage emotions, time, stress and tasks, making them dependable and employable.

**Key facts**

1. Employers value punctuality, responsibility, discipline, adaptability and initiative.
2. Self-managed employees need less supervision and perform better under pressure.
3. They handle change, feedback and conflict maturely.
4. These transferable skills help in every job and in career growth.

**Rules**

- Be punctual and meet deadlines.
- Take ownership of mistakes and correct them.
- Continuously upgrade skills.

**Worked example**

Two candidates have equal marks. One is always late and misses deadlines; the other plans, informs in time and completes work. The second is hired because of self-management.

**Common errors**

- Believing only technical skills matter.
- Thinking self-management is a personality trait that cannot be learnt.

> **🧠 Mnemonic — self-management pillars**
> **STEP**
> S — Stress control
> T — Time management
> E — Emotion control (self-regulation)
> P — Positive attitude
> *Why it sticks:* each step takes you towards a job.

---

### Employability Unit 3 — Basic ICT Skills – III


#### E3.1 Basic ICT skills

**Definition.** **ICT (Information and Communication Technology)** is the set of technologies used to create, store, process, share and communicate information, including computers, phones, networks and software.

**Key facts**

1. Hardware: physical parts (CPU, monitor, keyboard, mouse, printer).
2. Software: programs, divided into system software and application software.
3. Input devices send data in; output devices present results; storage devices keep data (HDD, SSD, pen drive).
4. Units: 1 byte = 8 bits; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB.
5. Basic skills: typing, using mouse and keyboard shortcuts, saving files, safe use of devices.

**Rules**

- Shut down properly; do not switch off the power directly.
- Use strong passwords and keep software updated.
- Ctrl+C copy, Ctrl+V paste, Ctrl+X cut, Ctrl+Z undo, Ctrl+S save.

**Worked example**

Convert 2 GB to MB: 2 x 1024 = 2048 MB.

**Common errors**

- Calling the CPU 'the computer'.
- Mixing bit and byte (1 byte = 8 bits).
- Using 1000 instead of 1024 in exam conversions unless the question says so.

> **🧠 Mnemonic — computer parts cycle**
> **IPOS**
> I — Input
> P — Processing
> O — Output
> S — Storage
> *Why it sticks:* every computer task flows in this order.

#### E3.2 Operating systems and file management

**Definition.** An **operating system (OS)** is system software that manages hardware, software and files and provides an interface between user and computer; **file management** is creating, naming, organising, copying, moving and deleting files and folders.

**Key facts**

1. Functions of OS: process management, memory management, file management, device management, security, user interface.
2. Examples: Windows, Linux, macOS, Android, iOS.
3. Types of interface: command-line (CLI) and graphical (GUI).
4. A file has a name and extension (.docx, .xlsx, .pptx, .jpg, .pdf); a folder (directory) holds files.
5. Operations: new, rename, copy, cut, paste, delete (Recycle Bin), search, compress.

**Rules**

- Use meaningful file names and organise by folder.
- Back up important files regularly.
- Deleted files in the Recycle Bin can be restored until emptied.

**Worked example**

To organise class notes: create a folder 'Class11', add subfolders 'English' and 'IT', then move each file with Cut and Paste. Rename 'doc1.docx' to 'IT_Notes_Unit1.docx'.

**Common errors**

- Thinking deleting from Recycle Bin can be undone.
- Storing everything on the desktop.
- Changing an extension manually and corrupting the file.

> **🧠 Mnemonic — OS functions**
> **PM-MFDS**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security
> *Why it sticks:* 'PM Must Fix Devices Soon' places them in order.

#### E3.3 Creating and managing documents in a word processor

**Definition.** A **word processor** is application software used to create, edit, format, store and print text documents, for example MS Word, LibreOffice Writer or Google Docs.

**Key facts**

1. Basic tasks: type, select, cut-copy-paste, find and replace, spell check.
2. Formatting: font, size, bold-italic-underline, alignment, line spacing, bullets, numbering.
3. Page setup: margins, orientation, size, header-footer, page numbers.
4. Insert: tables, pictures, shapes, hyperlinks.
5. Save formats: .docx, .pdf; Save As creates a copy under another name or format.

**Rules**

- Save early and often.
- Use styles for headings rather than manual formatting.
- Preview before printing.

**Worked example**

To make a one-page notice: type the text, set title to 18 pt bold centred, add bullet list for details, insert a border, then Save As PDF.

**Common errors**

- Using spaces instead of tab or indent for alignment.
- Forgetting to save before closing.

> **🧠 Mnemonic — document workflow**
> **TFSP**
> T — Type
> F — Format
> S — Save
> P — Print
> *Why it sticks:* say 'Type, Format, Save, Print' like a recipe.

#### E3.4 Electronic spreadsheets — formulae, functions, charts

**Definition.** An **electronic spreadsheet** is software that organises data in rows and columns of cells and performs calculations automatically, for example MS Excel or Google Sheets.

**Key facts**

1. A cell is the intersection of a column (letter) and row (number), such as B3; a range is a block like A1:A10.
2. Formulas begin with '='; operators: + - * / ^.
3. Common functions: SUM, AVERAGE, MAX, MIN, COUNT, IF.
4. Cell references: relative (A1), absolute ($A$1), mixed (A$1).
5. Charts: column, bar, line, pie; chart needs data, title and labels.

**Rules**

- Formula syntax: =FUNCTION(range). Example: =SUM(B2:B6).
- Use absolute reference when a cell must not change on copying.
- Pie chart shows parts of a whole; line chart shows trends.

**Worked example**

Marks in B2:B6 are 70, 80, 90, 60, 50. =SUM(B2:B6) gives 350; =AVERAGE(B2:B6) = 350/5 = 70; =MAX(B2:B6) = 90.

**Common errors**

- Forgetting '=' at the start.
- Using relative reference when a fixed cell is needed.
- Choosing a pie chart for time trends.

> **🧠 Mnemonic — chart choice**
> **PLC-B**
> P — Pie: parts of whole
> L — Line: trend over time
> C — Column: compare categories
> B — Bar: compare with long labels
> *Why it sticks:* match the chart to the question.

#### E3.5 Digital presentations

**Definition.** A **digital presentation** is a set of slides combining text, images, audio, video and animation to present information to an audience, created with software such as PowerPoint or Impress.

**Key facts**

1. Slide layouts: title, content, two-content, blank.
2. Elements: text boxes, pictures, charts, tables, SmartArt, hyperlinks.
3. Transitions are effects between slides; animations are effects on objects.
4. Slide Master controls common design.
5. Good design: few words, large readable font, contrast, consistent theme.

**Rules**

- Follow the 6x6 guideline: about six lines of about six words.
- One idea per slide.
- Use visuals instead of long paragraphs.

**Worked example**

For a talk on pollution, make a title slide, three content slides (causes, effects, solutions) each with a picture and 4 bullets, and a closing 'Thank you' slide. Apply one theme throughout.

**Common errors**

- Overloading slides with text.
- Too many animations and colours.
- Reading slides word for word.

> **🧠 Mnemonic — design tips**
> **KISS**
> K — Keep
> I — It
> S — Short and
> S — Simple
> *Why it sticks:* a familiar design principle ('Keep It Short and Simple').

#### E3.6 Internet, WWW and web browsers

**Definition.** The **Internet** is a worldwide network of interconnected computers; the **World Wide Web (WWW)** is the collection of web pages accessed over the Internet using HTTP; a **web browser** is software to view web pages.

**Key facts**

1. The Web is a service on the Internet, not the Internet itself.
2. Browsers: Chrome, Firefox, Edge, Safari.
3. URL is the address of a page, for example https://www.example.com/page; domain, protocol and path are its parts.
4. HTML is the language of web pages; HTTP/HTTPS transfers them.
5. Search engines (Google, Bing) find pages by keywords.

**Rules**

- Use HTTPS (padlock) for secure sites.
- Use specific keywords and quotation marks for exact phrases.
- Check source reliability.

**Worked example**

In https://www.cbse.gov.in/index.html: protocol = https, domain = www.cbse.gov.in, file = index.html.

**Common errors**

- Using 'Internet' and 'Web' as the same thing.
- Trusting every search result.

> **🧠 Mnemonic — URL parts**
> **PDP**
> P — Protocol (https)
> D — Domain (www.site.com)
> P — Path (/page)
> *Why it sticks:* read the address left to right as 'Protocol, Domain, Path'.

#### E3.7 Email and online communication

**Definition.** **Email (electronic mail)** is the exchange of messages electronically using an email address of the form username@domain; online communication includes chat, video calls, forums and social media.

**Key facts**

1. Parts of an email: To, Cc (carbon copy), Bcc (blind carbon copy), Subject, body, attachment.
2. Bcc hides recipients from each other.
3. Netiquette: polite language, clear subject, no all-capitals, proofread.
4. Tools: Gmail, Outlook; video meet platforms; messaging apps.

**Rules**

- Write a meaningful subject.
- Use Reply All only when everyone needs the reply.
- Do not open attachments from unknown senders.

**Worked example**

To send a leave request: To teacher@school.in, Subject 'Leave application - 10 Oct', body with greeting, reason, dates, closing, name; attach medical certificate if any.

**Common errors**

- Leaving the subject blank.
- Putting private addresses in Cc instead of Bcc.
- Using SMS language in formal mail.

> **🧠 Mnemonic — email fields**
> **TCBS**
> T — To
> C — Cc
> B — Bcc
> S — Subject
> *Why it sticks:* 'Tell Customers By Subject' is the order of header fields.

#### E3.8 ICT for productivity

**Definition.** **ICT for productivity** means using digital tools to complete work faster, more accurately and with better collaboration.

**Key facts**

1. Tools: cloud storage (Drive, OneDrive), online collaboration (shared documents), calendars, task apps, video conferencing.
2. Benefits: saves time and paper, enables remote work, easy sharing and backup.
3. Risks: data breaches, over-dependence, distraction, digital divide.
4. Digital etiquette and cyber safety are essential.

**Rules**

- Use cloud sharing with proper permissions (view, comment, edit).
- Protect accounts with strong passwords and two-step verification.
- Respect copyright.

**Worked example**

A team of four prepares a project in a shared online document; each edits their section, comments are visible, and version history lets them restore an earlier draft.

**Common errors**

- Sharing a file with 'anyone can edit' by mistake.
- Not backing up work.

> **🧠 Mnemonic — productivity benefits**
> **FAST**
> F — Faster work
> A — Accuracy
> S — Sharing and collaboration
> T — Time and paper saved
> *Why it sticks:* ICT makes work fast.

---

### Employability Unit 4 — Entrepreneurial Skills – III


#### E4.1 Entrepreneurship and society

**Definition.** **Entrepreneurship** is the process of identifying an opportunity, organising resources and taking risk to create and run a venture; an **entrepreneur** is the person who does so.

**Key facts**

1. Entrepreneurs create jobs, wealth and new products and solve social problems.
2. Social entrepreneurship aims at social benefit along with profit.
3. Society gives entrepreneurs market, workers and resources; entrepreneurs give back goods, services and employment.
4. Entrepreneurship raises income and living standards.

**Rules**

- An entrepreneur is an innovator and risk bearer, not merely a business owner.
- Entrepreneurship is a process, not a one-time act.

**Worked example**

A woman starts a home-based food unit employing five local women and supplying nearby offices. She is an entrepreneur; society benefits through jobs and a service.

**Common errors**

- Treating any shopkeeper without innovation as an entrepreneur.
- Ignoring the social role.

> **🧠 Mnemonic — entrepreneur's contribution**
> **JOBS**
> J — Job creation
> O — Opportunity use
> B — Better products
> S — Social wealth
> *Why it sticks:* entrepreneurs create jobs.

#### E4.2 Entrepreneurial attitudes and qualities

**Definition.** **Entrepreneurial qualities** are the personal traits and attitudes, such as initiative, creativity and risk-taking, that help a person succeed in a venture.

**Key facts**

1. Key qualities: initiative, creativity, risk-taking, leadership, perseverance, self-confidence, decision making, hard work, adaptability, commitment.
2. Attitude of seeing problems as opportunities.
3. Qualities can be developed through training and experience.
4. Honesty and customer focus build long-term trust.

**Rules**

- Take calculated, not reckless, risks.
- Learn from failure and keep going.
- Plan, then act quickly.

**Worked example**

A tailor sees customers asking for quick alterations and starts a 2-hour express service. This shows initiative, innovation and customer focus.

**Common errors**

- Confusing risk-taking with gambling.
- Believing entrepreneurs are born, not made.

> **🧠 Mnemonic — qualities**
> **CRISP-L**
> C — Creativity
> R — Risk-taking
> I — Initiative
> S — Self-confidence
> P — Perseverance
> L — Leadership
> *Why it sticks:* entrepreneurs are crisp leaders.

#### E4.3 Barriers to entrepreneurship

**Definition.** **Barriers to entrepreneurship** are obstacles that discourage or stop a person from starting or running an enterprise.

**Key facts**

1. Lack of finance and difficulty getting loans.
2. Lack of skills, training or experience.
3. Fear of failure and risk.
4. Complex rules, licences and procedures.
5. Competition and weak market information.
6. Social and family attitudes; lack of infrastructure; for women, additional social constraints.

**Rules**

- Overcome through education, mentoring, government schemes, networks and planning.
- Start small and grow.

**Worked example**

A young person with a good idea lacks capital. Possible solution: prepare a business plan and apply for a government-backed small business loan scheme or seek a partner.

**Common errors**

- Listing only finance as a barrier.
- Seeing barriers as impossible to overcome.

> **🧠 Mnemonic — barriers**
> **FIRMS**
> F — Finance
> I — Infrastructure
> R — Rules and red tape
> M — Market competition
> S — Skills and social attitudes
> *Why it sticks:* barriers form the firm's wall.

#### E4.4 Types of business activities

**Definition.** **Business activities** are economic activities carried on regularly to earn profit, broadly classified as industry, commerce and trade.

**Key facts**

1. Industry: primary (extraction/farming), secondary (manufacturing, construction), tertiary (services).
2. Commerce: trade (buying and selling) and auxiliary activities such as banking, transport, insurance, warehousing, advertising.
3. Trade: domestic (internal) and international (import, export, entrepot).
4. Business forms: sole proprietorship, partnership, company, cooperative.
5. Sectors: manufacturing, trading, service.

**Rules**

- Manufacturing converts raw material to finished goods; trading buys and sells; services provide intangible benefit.
- Auxiliaries to trade remove hindrances of place, time, risk, finance and knowledge.

**Worked example**

Classify: farming (primary), a garment factory (secondary), a bank (tertiary/commerce-auxiliary), a grocery store (trade).

**Common errors**

- Confusing commerce with trade (trade is part of commerce).
- Putting construction under primary.

> **🧠 Mnemonic — auxiliaries to trade**
> **BITWAS**
> B — Banking
> I — Insurance
> T — Transport
> W — Warehousing
> A — Advertising
> S — (Communication) Services
> *Why it sticks:* the usual list of helpers to trade; verify list with your textbook.

#### E4.5 The entrepreneurial process

**Definition.** The **entrepreneurial process** is the sequence of steps from generating an idea to launching and managing a venture.

**Key facts**

1. Steps: idea generation, opportunity evaluation (feasibility), business planning, resource mobilisation (finance, people, premises), legal registration, launch, operation and growth.
2. A business plan covers product, market, finance, operations and team.
3. Feedback loops allow improvement.
4. Different textbooks may number the stages slightly differently.

**Rules**

- Test the idea with potential customers before heavy investment.
- Estimate costs and expected revenue.

**Worked example**

Idea: packaged millet snacks. Evaluate: survey 30 people; plan: costs and prices; arrange funds; register; launch locally; monitor sales and improve flavours.

**Common errors**

- Skipping market testing.
- Starting without a plan or registration.

> **🧠 Mnemonic — process stages**
> **I-E-P-R-L-G**
> I — Idea
> E — Evaluate
> P — Plan
> R — Resources
> L — Launch
> G — Grow
> *Why it sticks:* say 'I Enjoy Planning Real Launches Gradually'.

#### E4.6 Role of an entrepreneur in economic development

**Definition.** An entrepreneur contributes to **economic development** by creating employment, capital, new products and balanced regional growth.

**Key facts**

1. Generates employment and self-employment.
2. Increases national income and per-capita income.
3. Promotes capital formation and savings.
4. Encourages innovation and technology use.
5. Develops backward regions and reduces inequality.
6. Promotes exports and earns foreign exchange; pays taxes to the government.

**Rules**

- Entrepreneurship is a driver, not the sole cause, of development.
- Small enterprises are major employers in India.

**Worked example**

A small factory in a village hires 40 workers; their wages are spent locally, boosting shops and transport. This is a multiplier effect of entrepreneurship.

**Common errors**

- Thinking only large firms contribute.
- Forgetting tax and export roles.

> **🧠 Mnemonic — economic roles**
> **GROWTH**
> G — Generates jobs
> R — Raises income
> O — Opens new products
> W — Wealth and capital
> T — Tax and exports
> H — Helps backward regions
> *Why it sticks:* entrepreneurs make the economy grow.

#### E4.7 Risk taking and innovation

**Definition.** **Risk taking** is accepting the possibility of loss for the chance of gain; **innovation** is introducing a new product, method or idea that adds value.

**Key facts**

1. Types of risk: financial, market, operational, technological.
2. Innovation types: product, process, service, marketing, business-model.
3. Calculated risk uses information, planning and backup.
4. Failure is often a step to innovation.

**Rules**

- Assess probability and impact before taking risk.
- Diversify and keep a reserve.
- Pilot test innovations.

**Worked example**

A bakery introduces eggless cakes after surveying that 40 percent of nearby customers prefer them. The risk is limited by trial batches. This is calculated risk plus product innovation.

**Common errors**

- Taking blind risks.
- Thinking innovation means only high-tech inventions.

> **🧠 Mnemonic — risk types**
> **FMOT**
> F — Financial
> M — Market
> O — Operational
> T — Technological
> *Why it sticks:* 'Four Mighty Obstacles to Tackle'.

#### E4.8 Market survey and identifying opportunity

**Definition.** A **market survey** is the systematic collection and analysis of information about customers, competitors and demand to identify a business opportunity.

**Key facts**

1. Methods: questionnaires, interviews, observation, online surveys, secondary data from reports.
2. Primary data is collected first-hand; secondary data already exists.
3. Survey steps: define objective, design questions, choose sample, collect data, analyse, conclude.
4. Opportunity sources: unmet needs, changing trends, technology, gaps in supply.

**Rules**

- Ask clear, unbiased questions.
- Use a representative sample.
- Convert findings into a decision (go/no-go).

**Worked example**

Before opening a tuition centre, a youth surveys 50 families: 35 want evening classes in maths. Conclusion: there is demand; open evening maths classes.

**Common errors**

- Surveying only friends.
- Using leading questions.
- Ignoring competitors.

> **🧠 Mnemonic — survey steps**
> **ODSCAC**
> O — Objective
> D — Design questionnaire
> S — Sample
> C — Collect
> A — Analyse
> C — Conclude
> *Why it sticks:* 'Our Dog Sat Calmly At Church'.

---

### Employability Unit 5 — Green Skills – III


#### E5.1 Green economy

**Definition.** A **green economy** is one that improves human well-being and social equity while reducing environmental risks and ecological scarcities (UNEP description).

**Key facts**

1. Features: low carbon, resource efficient, socially inclusive.
2. Uses renewable energy, sustainable agriculture, green transport, eco-friendly buildings.
3. Creates green jobs and cleaner industries.
4. It links economic growth with environmental protection.

**Rules**

- Growth should not harm natural capital.
- Policies: incentives for clean technology, taxes on pollution.

**Worked example**

Replacing diesel pumps with solar pumps in farms cuts fuel costs and emissions while keeping output. This is a green economy action.

**Common errors**

- Thinking green economy means no industry.
- Treating it as only about trees.

> **🧠 Mnemonic — green economy features**
> **LRI**
> L — Low carbon
> R — Resource efficient
> I — Inclusive
> *Why it sticks:* 'Low, Resource-wise, Inclusive'.

#### E5.2 Sustainable development — meaning, importance, problems

**Definition.** **Sustainable development** is development that meets the needs of the present without compromising the ability of future generations to meet their own needs (Brundtland Commission, 1987).

**Key facts**

1. Three pillars: economic, social and environmental.
2. The UN adopted 17 Sustainable Development Goals (SDGs) in 2015 for 2030.
3. Importance: protects resources for the future, reduces poverty and inequality, controls pollution.
4. Problems: population growth, poverty, over-consumption, deforestation, climate change, lack of awareness, cost of clean technology.

**Rules**

- Use resources within regeneration limits.
- Balance growth, equity and environment.

**Worked example**

Cutting 100 trees for a road requires planting and protecting more trees elsewhere and designing the road to protect water flow. This balances present need with future resources.

**Common errors**

- Equating sustainable development with only environmental protection.
- Forgetting the social pillar.

> **🧠 Mnemonic — three pillars**
> **EEE-S**
> E — Economy
> E — Environment
> E — Equity (society)
> *Why it sticks:* three E's keep development stable like a tripod.

#### E5.3 Role of technology in sustainable development

**Definition.** **Technology** helps sustainable development by providing cleaner, more efficient ways to produce, consume and manage resources.

**Key facts**

1. Renewable energy: solar, wind, hydro, biomass.
2. Energy-efficient devices (LED, star-rated appliances).
3. Water technologies: drip irrigation, rainwater harvesting, recycling.
4. Digital tools: smart grids, e-governance, remote work reduce travel and paper.
5. Waste-to-energy and recycling technologies.
6. Risk: e-waste and energy used by technology itself.

**Rules**

- Choose technology with the lowest lifecycle impact.
- Reuse and recycle electronics.

**Worked example**

Drip irrigation delivers water at roots and can save much of the water used in flood irrigation, preserving groundwater while maintaining yield.

**Common errors**

- Assuming all technology is green.
- Ignoring e-waste.

> **🧠 Mnemonic — green technology areas**
> **SWEDE**
> S — Solar and renewables
> W — Water saving
> E — Efficient appliances
> D — Digital tools
> E — E-waste recycling
> *Why it sticks:* 'Sweden-style' clean tech.

#### E5.4 Green jobs

**Definition.** **Green jobs** are decent jobs that help protect or restore the environment in sectors such as renewable energy, waste management and conservation.

**Key facts**

1. Examples: solar technician, wind turbine engineer, environmental consultant, waste recycler, organic farmer, energy auditor, forest ranger.
2. Existing jobs can be greened (green building, eco-tourism).
3. Skills: technical, environmental awareness, problem solving.
4. India's skill councils train in green sectors (details to be checked in the textbook).

**Rules**

- Green jobs must also be decent: fair pay and safe conditions.
- Training and certification improve employability.

**Worked example**

A solar panel installer fits rooftop systems, reducing household electricity use from the grid. This job directly cuts emissions.

**Common errors**

- Believing green jobs are only in forests.
- Overlooking support roles in green industries.

> **🧠 Mnemonic — green job areas**
> **SWEET**
> S — Solar and wind
> W — Waste management
> E — Eco-tourism
> E — Environmental consulting
> T — Trees (forestry and organic farming)
> *Why it sticks:* a sweet future of jobs.

#### E5.5 Environmental protection and conservation

**Definition.** **Environmental protection** is preventing harm to the environment; **conservation** is the careful management and sustainable use of natural resources.

**Key facts**

1. Types of pollution: air, water, soil, noise.
2. Conservation of forests, water, wildlife, soil and energy.
3. Methods: afforestation, protected areas, controlling emissions, treating sewage, rainwater harvesting.
4. Individuals: save water and energy, avoid plastics, use public transport.
5. Indian laws exist (for example on air, water and environment protection); verify exact titles from the textbook.

**Rules**

- Prevention is better than cure.
- Polluter pays principle is widely accepted.

**Worked example**

A colony installs rainwater harvesting tanks; during monsoon they store water that would run off, raising the water table and cutting tanker use.

**Common errors**

- Thinking conservation means total non-use.
- Leaving it to the government alone.

> **🧠 Mnemonic — pollution types**
> **AWSN**
> A — Air
> W — Water
> S — Soil
> N — Noise
> *Why it sticks:* 'A Wise Society Needs' clean surroundings.

#### E5.6 The 3Rs

**Definition.** The **3Rs** are Reduce, Reuse and Recycle: a waste-hierarchy approach to lower resource use and waste generation.

**Key facts**

1. Reduce: use less (avoid single-use plastic).
2. Reuse: use items again (cloth bags, refill bottles).
3. Recycle: convert waste into new material (paper, glass, metal).
4. Order of priority: Reduce, then Reuse, then Recycle.
5. Some lists add Refuse and Recover.

**Rules**

- Reduce is the best option because no waste is created.
- Segregate waste at source for recycling.

**Worked example**

Old newspapers: reduce by reading online, reuse for packing, recycle by giving them to a paper mill.

**Common errors**

- Treating recycling as the first step.
- Mixing wet and dry waste.

> **🧠 Mnemonic — 3Rs order**
> **RRR**
> R — Reduce
> R — Reuse
> R — Recycle
> *Why it sticks:* most important first.

#### E5.7 Energy efficiency

**Definition.** **Energy efficiency** is using less energy to provide the same service or output.

**Key facts**

1. Examples: LED lamps, BEE star-labelled appliances, insulation, efficient motors.
2. Energy conservation: switching off unused devices, natural light.
3. Renewable sources: solar, wind, hydro, tidal, geothermal, biomass.
4. Non-renewable: coal, petroleum, natural gas.
5. Energy audit measures consumption and finds savings.

**Rules**

- Efficiency = useful output energy / input energy x 100 percent.
- Higher star rating means lower energy use.

**Worked example**

A lamp uses 100 J and gives 20 J of light. Efficiency = 20/100 x 100 = 20 percent. An LED giving 80 J light from 100 J has efficiency 80 percent.

**Common errors**

- Confusing energy saving with using less service.
- Buying large appliances beyond need.

> **🧠 Mnemonic — energy saving habits**
> **SAVE**
> S — Switch off unused
> A — Appliances star-rated
> V — Via natural light/ventilation
> E — Efficient LEDs
> *Why it sticks:* save energy.

#### E5.8 Waste management

**Definition.** **Waste management** is the collection, transport, treatment, recycling and safe disposal of waste.

**Key facts**

1. Types: biodegradable (food, paper) and non-biodegradable (plastic, glass); solid, liquid, hazardous, e-waste, biomedical.
2. Methods: segregation, composting, recycling, incineration, landfilling, vermicomposting.
3. Segregate into wet, dry and hazardous waste (colour bins vary).
4. Hazardous and e-waste need special handling.

**Rules**

- Segregate at source.
- Compost wet waste; recycle dry waste.
- Never burn plastic in the open.

**Worked example**

A household separates vegetable peels into a green bin and composts them, putting plastic and paper into a dry bin for collection. Landfill load falls.

**Common errors**

- Mixing hazardous waste with household waste.
- Equating all waste with landfill.

> **🧠 Mnemonic — waste handling steps**
> **SCTD**
> S — Segregate
> C — Collect
> T — Treat (compost/recycle)
> D — Dispose safely
> *Why it sticks:* first sort, last dispose.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Ohm's law triangle | V over I-R | V — on top of the triangle; I — bottom left; R — bottom right; Cover the quantity you want; what remains gives the formula. |
| 2 | Resistor colour code | "B B ROY of Great Britain had a Very Good Wife" | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 3 | Transistor terminals | > **"BCE"** (Base, Collector, Emitter) | B — Base (control); C — Collector (output side); E — Emitter (arrow shows current direction in an NPN: out) |
| 4 | memory units in order | BKMGT | B — Byte; K — Kilobyte; M — Megabyte; G — Gigabyte; T — Terabyte |
| 5 | OS installation steps | CBIPC | C — Check requirements; B — Backup and boot from media; I — Install (partition, copy); P — Personalise (user, settings); C — Complete drivers and updates |
| 6 | installing a device | OCDT | O — Off (power down); C — Connect or fit; D — Driver install; T — Test |
| 7 | assembly order | CCRMSD-P | C — CPU on the motherboard; C — Cooler; R — RAM; M — Mount board in cabinet; S — SMPS; D — Drives and cables; P — Power on and POST |
| 8 | steps of active listening | LISTEN | L — Look at the speaker; I — Involve yourself (nod, respond); S — Stay on the topic; T — Test understanding (paraphrase); E — Evaluate the message; N — Neglect distractions |
| 9 | types of barrier | PLP-CO | P — Physical; L — Language; P — Psychological; C — Cultural; O — Organisational |
| 10 | parts of speech | PAVAN-CIP | P — Pronoun; A — Adjective; V — Verb; A — Adverb; N — Noun; C — Conjunction; I — Interjection; P — Preposition |
| 11 | the 7 Cs | CCC-CCCC (Completely Concise Clear Courteous Correct Concrete Considerate) | Complete; Concise; Clear; Courteous; Correct; Concrete; Considerate |
| 12 | forms of communication | VNV | V — Verbal (words); N — Non-verbal (body); V — Visual (pictures) |
| 13 | qualities of good feedback | STAR-T (Specific Timely Actionable Respectful Tactful) | S — Specific; T — Timely; A — Actionable; R — Respectful; T — Tactful |
| 14 | stress-busting techniques | BREATHE | B — Balanced diet; R — Relax with meditation/yoga; E — Exercise; A — Adequate sleep; T — Talk to someone; H — Hobbies; E — Plan time (Even out workload) |
| 15 | traits of independent workers | SPARK | S — Self-discipline; P — Planning; A — Accountability; R — Resourcefulness; K — Knowing when to ask |
| 16 | personal SWOT | SWOT | S — Strengths; W — Weaknesses; O — Opportunities; T — Threats |
| 17 | Maslow's needs (low to high) | Please Send Boxes Every Saturday | P — Physiological; S — Safety; B — Belonging; E — Esteem; S — Self-actualisation |
| 18 | SMART goals | SMART | S — Specific; M — Measurable; A — Achievable; R — Relevant; T — Time-bound |
| 19 | positive thinking habits | SMILE | S — Self-talk positive; M — Make gratitude a habit; I — Identify lessons in failure; L — Look for solutions; E — Encourage others |
| 20 | self-management pillars | STEP | S — Stress control; T — Time management; E — Emotion control (self-regulation); P — Positive attitude |
| 21 | computer parts cycle | IPOS | I — Input; P — Processing; O — Output; S — Storage |
| 22 | OS functions | PM-MFDS | P — Process management; M — Memory management; F — File management; D — Device management; S — Security |
| 23 | document workflow | TFSP | T — Type; F — Format; S — Save; P — Print |
| 24 | chart choice | PLC-B | P — Pie: parts of whole; L — Line: trend over time; C — Column: compare categories; B — Bar: compare with long labels |
| 25 | design tips | KISS | K — Keep; I — It; S — Short and; S — Simple |
| 26 | URL parts | PDP | P — Protocol (https); D — Domain (www.site.com); P — Path (/page) |
| 27 | email fields | TCBS | T — To; C — Cc; B — Bcc; S — Subject |
| 28 | productivity benefits | FAST | F — Faster work; A — Accuracy; S — Sharing and collaboration; T — Time and paper saved |
| 29 | entrepreneur's contribution | JOBS | J — Job creation; O — Opportunity use; B — Better products; S — Social wealth |
| 30 | qualities | CRISP-L | C — Creativity; R — Risk-taking; I — Initiative; S — Self-confidence; P — Perseverance; L — Leadership |
| 31 | barriers | FIRMS | F — Finance; I — Infrastructure; R — Rules and red tape; M — Market competition; S — Skills and social attitudes |
| 32 | auxiliaries to trade | BITWAS | B — Banking; I — Insurance; T — Transport; W — Warehousing; A — Advertising; S — (Communication) Services |
| 33 | process stages | I-E-P-R-L-G | I — Idea; E — Evaluate; P — Plan; R — Resources; L — Launch; G — Grow |
| 34 | economic roles | GROWTH | G — Generates jobs; R — Raises income; O — Opens new products; W — Wealth and capital; T — Tax and exports; H — Helps backward regions |
| 35 | risk types | FMOT | F — Financial; M — Market; O — Operational; T — Technological |
| 36 | survey steps | ODSCAC | O — Objective; D — Design questionnaire; S — Sample; C — Collect; A — Analyse; C — Conclude |
| 37 | green economy features | LRI | L — Low carbon; R — Resource efficient; I — Inclusive |
| 38 | three pillars | EEE-S | E — Economy; E — Environment; E — Equity (society) |
| 39 | green technology areas | SWEDE | S — Solar and renewables; W — Water saving; E — Efficient appliances; D — Digital tools; E — E-waste recycling |
| 40 | green job areas | SWEET | S — Solar and wind; W — Waste management; E — Eco-tourism; E — Environmental consulting; T — Trees (forestry and organic farming) |
| 41 | pollution types | AWSN | A — Air; W — Water; S — Soil; N — Noise |
| 42 | 3Rs order | RRR | R — Reduce; R — Reuse; R — Recycle |
| 43 | energy saving habits | SAVE | S — Switch off unused; A — Appliances star-rated; V — Via natural light/ventilation; E — Efficient LEDs |
| 44 | waste handling steps | SCTD | S — Segregate; C — Collect; T — Treat (compost/recycle); D — Dispose safely |


---

## Sources

- Parent syllabus: `01-School/Class-11/State/TR-Tripura/TR_Class-11_Vocational.md` (TBSE Class XI Vocational syllabus 2024-25, trade: Electronics & Hardware).
- PSSCIVE (NCERT), Bhopal — NSQF vocational curricula and Employability Skills Class XI; relevant Sector Skill Council curriculum for the trade.
- Adapted from existing notes in this repository: Sikkim Employability Skills (Class XI) for Part A; Rajasthan Class 11 Retail / Electronics notes and Sikkim Retail notes for reused sub-sections.
- > ⚠️ Unverified — unit-wise content is not published by TBSE beyond titles; figures (space norms, feed rates, document lists, etc.) should be confirmed against the prescribed textbook.
