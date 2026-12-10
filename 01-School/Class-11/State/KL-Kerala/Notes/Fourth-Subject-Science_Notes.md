---
notes_for: school|KL|Class-11|Science-PCM
board: KBPE / DHSE (curriculum by SCERT Kerala)
level: Class 11 (Plus One, Higher Secondary First Year) — Science (PCM and PCB)
subject: Fourth-Subject-Science
textbook: SCERT Kerala — Computer Science; Electronics; Electronic Systems (unlocated); Statistics (Science and Commerce); Geology; Home Science (all revised 2026 where confirmed); Psychology (unlocated); Mathematics — HSS First Year (separate notes)
session: 2026-27
mnemonic_count: 65
last_written: 2026-10-11
---

# Kerala Plus One (Science) — The Fourth Subject: Complete Study Notes
*Based on the syllabus in `../KL_Class-11_Science-PCM.md` §3.4 and `../KL_Class-11_Science-PCB.md` §3.5 · A student takes only one option, fixed by the course code*

## How to use these notes
One `##` section per fourth-subject option. Each content item listed in the syllabus "Core content" cell has its own `###` heading with Definition, Key facts, Rules, Worked example, Common errors and a mnemonic wherever there is a list. Mnemonics are collected in **§ Mnemonics Master List**. Assessment: Mathematics TE 80 + CE 20 (no practical); every other option TE 60 + PE 20 + CE 20. PCM offers Computer Science, Electronics, Electronic Systems, Statistics, Geology, Home Science (and Mathematics); PCB offers Mathematics, Home Science and Psychology.

> ⚠️ Unverified — the syllabus tables give only "core content" strings, not chapter titles. Chapter order and exact titles of the SCERT books could not be confirmed; headings follow the syllabus wording and the notes teach standard content for each item.

---

## Option 1 — Computer Science (codes 5, 7) — TE 60 + PE 20 + CE 20

### 1.1 Computer fundamentals and architecture

**Definition.** A **computer** is an electronic device that accepts data, processes it under stored instructions and produces information. **Architecture** (von Neumann model) = CPU + memory + input/output joined by buses.

**Key facts**
1. CPU = ALU + Control Unit + registers.
2. Memory: primary (RAM, ROM, cache) and secondary (HDD, SSD, optical).
3. Bus types: data, address, control.
4. Input devices (keyboard, scanner), output devices (monitor, printer).
5. Generations: vacuum tube, transistor, IC, microprocessor, AI/ULSI.

**Rules.** Stored-program concept: instructions and data sit in the same memory and are fetched, decoded, executed in cycle.

**Worked example.** Adding two numbers: fetch ADD instruction from RAM, decode in CU, ALU adds register values, result stored back.

**Common errors.** Calling RAM permanent storage (it is volatile); confusing cache with secondary memory.

> **🧠 Mnemonic — Instruction cycle**
> **FDE**
> F — Fetch
> D — Decode
> E — Execute
> *Why it sticks:* "FeeDEe" — the CPU is fed, then decodes, then executes.

### 1.2 Number systems and data representation

**Definition.** A **number system** represents quantities using a base (radix) r and digits 0 to r−1.

**Key facts**
1. Binary (2), octal (8), decimal (10), hexadecimal (16; A=10 … F=15).
2. 1 byte = 8 bits; 1 KB = 1024 bytes.
3. Character codes: ASCII (7-bit), Unicode.
4. Negative numbers: sign-magnitude, 1's complement, 2's complement.

**Rules.** Decimal to binary: divide repeatedly by 2, read remainders bottom-up. Binary to decimal: sum of digit × 2^position. 2's complement = 1's complement + 1.

**Worked example.** (13)₁₀: 13÷2=6 r1; 6÷2=3 r0; 3÷2=1 r1; 1÷2=0 r1 → (1101)₂. Check: 8+4+0+1=13.

**Common errors.** Reading remainders top-down; forgetting the +1 in 2's complement.

> **🧠 Mnemonic — Number system bases**
> **B-O-D-H = 2-8-10-16**
> B — Binary 2
> O — Octal 8
> D — Decimal 10
> H — Hexadecimal 16
> *Why it sticks:* the bases rise in the order of the letters' list: 2, 8, 10, 16.

### 1.3 Boolean logic and gates

**Definition.** **Boolean algebra** deals with variables taking values 0 or 1; **logic gates** are circuits implementing Boolean functions.

**Key facts**
1. Basic gates: AND, OR, NOT. Derived: NAND, NOR, XOR, XNOR.
2. NAND and NOR are universal gates.
3. De Morgan: (A·B)' = A' + B'; (A+B)' = A'·B'.
4. Truth table of n inputs has 2ⁿ rows.

**Rules.** A + A' = 1; A·A' = 0; A + 0 = A; A·1 = A; A + A = A.

**Worked example.** Simplify A·B + A·B' = A(B + B') = A·1 = A.

**Common errors.** Forgetting to complement each variable and flip the operator in De Morgan's law.

> **🧠 Mnemonic — Universal gates**
> **"NAND-NOR are Universal"**
> N — NAND
> N — NOR
> *Why it sticks:* the two gates that begin with N (negated) can build every other gate.

### 1.4 Principles of problem solving and algorithm design

**Definition.** An **algorithm** is a finite, ordered set of unambiguous steps that solves a problem.

**Key facts**
1. Phases: problem identification, analysis, algorithm design, coding, testing/debugging, documentation.
2. Representation: pseudocode and flowchart.
3. Flowchart symbols: oval (start/stop), parallelogram (I/O), rectangle (process), diamond (decision).
4. Characteristics: finiteness, definiteness, input, output, effectiveness.

**Rules.** Each step must be unambiguous and the sequence must terminate.

**Worked example.** Largest of two numbers: read A, B; if A > B print A else print B.

**Common errors.** Using a rectangle for a decision; writing an algorithm that never terminates.

> **🧠 Mnemonic — Flowchart symbols**
> **O-P-R-D**
> O — Oval = terminal
> P — Parallelogram = input/output
> R — Rectangle = process
> D — Diamond = decision
> *Why it sticks:* "Oh, Please Run Down" the chart.

### 1.5 Introduction to a structured programming language

**Definition.** A **structured language** (C++ in the Kerala syllabus) builds programs from sequence, selection and iteration.

**Key facts**
1. Program structure: header file(s), main(), statements ending with ;.
2. Translators: compiler, interpreter, assembler.
3. Tokens: keywords, identifiers, literals, operators, punctuators.
4. Errors: syntax, logical, run-time.

**Rules.** Identifiers start with a letter or underscore, contain no spaces, and cannot be keywords.

**Worked example.** `#include<iostream>  int main(){ cout<<"Hi"; return 0; }` prints Hi.

**Common errors.** Missing semicolon; using = for comparison.

> **🧠 Mnemonic — Tokens**
> **K-I-L-O-P**
> K — Keywords
> I — Identifiers
> L — Literals
> O — Operators
> P — Punctuators
> *Why it sticks:* "KILO-P" — a kilo of program pieces.

### 1.6 Data types, operators and expressions

**Definition.** A **data type** defines the kind of value a variable holds and the operations allowed on it.

**Key facts**
1. Fundamental types: int, float, double, char, bool, void.
2. Operators: arithmetic, relational, logical, assignment, increment/decrement.
3. Integer division truncates: 7/2 = 3; % gives remainder.
4. Type conversion: implicit and explicit (casting).

**Rules.** Precedence: () → unary → * / % → + − → relational → && → || → assignment.

**Worked example.** 2 + 3 * 4 = 14, not 20, because * binds tighter than +.

**Common errors.** Expecting 7/2 = 3.5 with ints.

> **🧠 Mnemonic — Operator families**
> **A-R-L-A-I**
> A — Arithmetic
> R — Relational
> L — Logical
> A — Assignment
> I — Increment/decrement
> *Why it sticks:* "A Real Lazy Ant Itches".

### 1.7 Control statements

**Definition.** **Control statements** alter the order of execution of a program.

**Key facts**
1. Selection: if, if-else, nested if, switch.
2. Iteration: for, while, do-while.
3. Jump: break, continue, goto.
4. Entry-controlled: for, while. Exit-controlled: do-while (runs at least once).

**Rules.** Every loop needs initialisation, a test, and an update.

**Worked example.** Sum 1 to 5: s=0; for(i=1;i<=5;i++) s+=i; → 15.

**Common errors.** Forgetting the update (infinite loop); missing break in switch.

> **🧠 Mnemonic — Loop parts**
> **ITU**
> I — Initialise
> T — Test
> U — Update
> *Why it sticks:* "I-T-U" — loops are "in the U-turn".

### 1.8 Arrays and strings

**Definition.** An **array** is a collection of same-type elements in contiguous memory, accessed by index; a **string** is a character array ending with the null character '\0'.

**Key facts**
1. Index starts at 0; array of size n has indexes 0 to n−1.
2. Types: one-dimensional, two-dimensional.
3. String functions: strlen, strcpy, strcat, strcmp.
4. Total elements in a 2-D array = rows × columns.

**Rules.** Declaration: type name[size]; e.g. int a[5];

**Worked example.** int a[5]={2,4,6,8,10}; a[3] = 8.

**Common errors.** Using a[5] (out of range); forgetting space for '\0'.

> **🧠 Mnemonic — String functions**
> **LCCC**
> L — strLen (length)
> C — strCpy (copy)
> C — strCat (concatenate)
> C — strCmp (compare)
> *Why it sticks:* "Len, Copy, Cat, Compare".

### 1.9 Functions and modular design

**Definition.** A **function** is a named block of code performing a task; **modular design** divides a program into such modules.

**Key facts**
1. Parts: declaration (prototype), definition, call.
2. Argument passing: call by value, call by reference.
3. Return type void when nothing is returned.
4. Scope: local vs global.

**Rules.** Call by value copies the argument; changes do not affect the original. Call by reference changes the original.

**Worked example.** int sq(int x){return x*x;} sq(4) returns 16.

**Common errors.** Expecting a swap by value to change the caller's variables.

> **🧠 Mnemonic — Function life cycle**
> **DDC**
> D — Declare
> D — Define
> C — Call
> *Why it sticks:* "Dee-Dee-Cee" — three steps in order.

### 1.10 Operating systems and system software

**Definition.** An **operating system (OS)** is system software managing hardware and providing services to programs and users.

**Key facts**
1. Functions: process, memory, file, device management and user interface.
2. Types: batch, multi-programming, time-sharing, real-time.
3. System software: OS, language translators, utilities, device drivers.
4. Examples: Windows, Linux, Android.

**Rules.** Application software depends on the OS; the OS depends on the hardware via drivers.

**Worked example.** Time-sharing gives each user a short CPU slice so many users feel simultaneous service.

**Common errors.** Treating a word processor as system software.

> **🧠 Mnemonic — OS management functions**
> **P-M-F-D**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> *Why it sticks:* "Please Manage Files, Devices".

### 1.11 Computer networks

**Definition.** A **computer network** connects computers to share resources and data.

**Key facts**
1. Types by size: PAN, LAN, MAN, WAN.
2. Topologies: bus, star, ring, mesh, tree.
3. Devices: NIC, hub, switch, router, modem, gateway.
4. Media: twisted pair, coaxial, optical fibre, wireless.

**Rules.** A star topology depends on the central hub/switch; failure of one node does not affect the others.

**Worked example.** A school lab with a switch linking all PCs is a LAN in star topology.

**Common errors.** Confusing hub (broadcasts) with switch (forwards to the target port).

> **🧠 Mnemonic — Network types by size**
> **PLMW**
> P — PAN
> L — LAN
> M — MAN
> W — WAN
> *Why it sticks:* smallest to largest: "Please Let My Wi-fi".

### 1.12 The internet, web technology and mobile computing

**Definition.** The **internet** is the global network of networks using TCP/IP; the **web** is the service of linked hypertext documents on it.

**Key facts**
1. Web terms: URL, HTTP/HTTPS, HTML, browser, web server, search engine.
2. IP address identifies a host; DNS maps domain names to IPs.
3. Mobile computing: smartphones, mobile OS, apps, 4G/5G.
4. Services: e-mail, e-learning, e-banking, cloud.

**Rules.** URL format: protocol://domain/path.

**Worked example.** https://example.com/page: protocol https, domain example.com, path /page.

**Common errors.** Saying the internet and the web are the same.

> **🧠 Mnemonic — URL parts**
> **PDP**
> P — Protocol
> D — Domain
> P — Path
> *Why it sticks:* "Please Don't Panic" while reading a link.

### 1.13 IT security and cyber ethics

**Definition.** **IT security** protects systems and data from unauthorised access or damage; **cyber ethics** is responsible online behaviour.

**Key facts**
1. Threats: virus, worm, trojan, ransomware, spyware, phishing, hacking.
2. Protection: antivirus, firewall, strong passwords, backups, encryption.
3. Cyber crimes: identity theft, cyber bullying, cyber stalking.
4. IT Act 2000 (India) governs cyber law.

**Rules.** Never share OTPs or passwords; use updated software.

**Worked example.** A fake bank e-mail asking for your PIN is phishing; do not click, report it.

**Common errors.** Believing a virus-free file is safe without scanning; reusing one password everywhere.

> **🧠 Mnemonic — Malware types**
> **VW-TRS**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> S — Spyware
> *Why it sticks:* "Very Wicked Things Ruin Systems".

---

## Option 2 — Electronics (code 6) — TE 60 + PE 20 + CE 20

### 2.1 Circuit fundamentals and network theorems

**Definition.** **Ohm's law**: at constant temperature, V = IR. A **network theorem** simplifies analysis of circuits.

**Key facts**
1. Kirchhoff's current law (KCL): sum of currents at a node = 0. Voltage law (KVL): sum of voltages around a loop = 0.
2. Series: R = R1 + R2; parallel: 1/R = 1/R1 + 1/R2.
3. Superposition, Thevenin and Norton theorems; maximum power transfer when R_L = R_source.
4. Power P = VI = I²R = V²/R.

**Rules.** Thevenin: any linear network seen from two terminals = V_th in series with R_th.

**Worked example.** 6 Ω and 3 Ω in parallel: R = (6×3)/(6+3) = 2 Ω; with 12 V, I = 6 A.

**Common errors.** Adding parallel resistances directly; wrong sign in KVL.

> **🧠 Mnemonic — Network theorems**
> **S-T-N-M**
> S — Superposition
> T — Thevenin
> N — Norton
> M — Maximum power transfer
> *Why it sticks:* "Some Teachers Never Miss" — four theorems in order.

### 2.2 Passive components

**Definition.** **Passive components** (resistor, capacitor, inductor) do not amplify or generate power.

**Key facts**
1. Resistor: opposes current, unit ohm (Ω); colour code gives value.
2. Capacitor: stores charge, unit farad (F); C = Q/V.
3. Inductor: stores energy in magnetic field, unit henry (H).
4. Capacitive reactance X_C = 1/(2πfC); inductive reactance X_L = 2πfL.

**Rules.** Colour code: band 1 and 2 digits, band 3 multiplier, band 4 tolerance.

**Worked example.** Brown-Black-Red-Gold = 1, 0, ×100, ±5% = 1 kΩ ±5%.

**Common errors.** Mixing up the X_C and X_L frequency dependence (X_C falls with f; X_L rises).

> **🧠 Mnemonic — Resistor colour code**
> **BBROYGBVGW**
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
> *Why it sticks:* "Bad Boys Run Over Yellow Gardens But Violet Gives Way" (digits 0 to 9).

### 2.3 Semiconductor physics

**Definition.** A **semiconductor** has conductivity between conductor and insulator (Si, Ge).

**Key facts**
1. Intrinsic: pure; extrinsic: doped.
2. n-type: donor (pentavalent, e.g. P, As); p-type: acceptor (trivalent, e.g. B, Al).
3. Majority carriers: n-type electrons, p-type holes.
4. Resistance falls as temperature rises (negative temperature coefficient).

**Rules.** Conductivity rises with doping.

**Worked example.** Silicon doped with phosphorus has extra electrons: n-type.

**Common errors.** Saying n-type is negatively charged (it is electrically neutral).

> **🧠 Mnemonic — Doping**
> **"Pentavalent → n, Trivalent → p"**
> n — Negative carriers (electrons), 5 valence electrons dopant
> p — Positive carriers (holes), 3 valence electrons dopant
> *Why it sticks:* P-5 pairs with N, 3 pairs with P in opposite order.

### 2.4 Diodes, rectifiers and filters

**Definition.** A **p-n junction diode** conducts when forward-biased; a **rectifier** converts AC to DC; a **filter** smooths the pulsating DC.

**Key facts**
1. Forward knee voltage: Si about 0.7 V, Ge about 0.3 V.
2. Rectifiers: half-wave, full-wave centre-tapped, bridge.
3. Ripple factor lower in full-wave than half-wave; ripple frequency: half-wave f, full-wave 2f.
4. Filters: capacitor, inductor, LC, π.
5. Special diodes: Zener (regulation), LED, photodiode.

**Rules.** Half-wave: V_dc = V_m/π; full-wave: V_dc = 2V_m/π.

**Worked example.** V_m = 10 V full-wave: V_dc = 20/π ≈ 6.37 V.

**Common errors.** Using forward bias for Zener regulation (Zener works in reverse breakdown).

> **🧠 Mnemonic — Rectifier types**
> **H-C-B**
> H — Half-wave
> C — Centre-tapped full-wave
> B — Bridge
> *Why it sticks:* "Half, Centre, Bridge" — number of diodes 1, 2, 4.

### 2.5 Regulated power supplies

**Definition.** A **regulated power supply** gives constant DC output despite mains and load changes.

**Key facts**
1. Block order: transformer, rectifier, filter, regulator.
2. Regulators: Zener shunt, series transistor, IC (78xx positive, 79xx negative).
3. Load regulation and line regulation measure quality.
4. Voltage regulation % = (V_NL − V_FL)/V_FL × 100.

**Rules.** 7805 gives +5 V; 7912 gives −12 V.

**Worked example.** V_NL = 12 V, V_FL = 10 V → regulation = 2/10 × 100 = 20%.

**Common errors.** Placing the regulator before the rectifier.

> **🧠 Mnemonic — Power supply blocks**
> **T-R-F-R**
> T — Transformer
> R — Rectifier
> F — Filter
> R — Regulator
> *Why it sticks:* "Take Raw Feed, Regulate".

### 2.6 Bipolar junction transistors and biasing

**Definition.** A **BJT** is a three-terminal, two-junction current-controlled device (NPN or PNP).

**Key facts**
1. Terminals: emitter, base, collector.
2. I_E = I_B + I_C.
3. Configurations: CB, CE, CC.
4. α = I_C/I_E; β = I_C/I_B; β = α/(1−α).
5. Regions: cut-off, active, saturation.
6. Biasing: fixed, collector-to-base, voltage-divider (most stable).

**Rules.** Amplifier: base-emitter forward, collector-base reverse.

**Worked example.** I_B = 20 µA, β = 100 → I_C = 2 mA, I_E = 2.02 mA.

**Common errors.** Thinking base current is larger than collector current.

> **🧠 Mnemonic — Transistor regions**
> **CAS**
> C — Cut-off (switch OFF)
> A — Active (amplifier)
> S — Saturation (switch ON)
> *Why it sticks:* "Cas" — off, amplify, on.

### 2.7 Amplifiers

**Definition.** An **amplifier** increases the amplitude of a signal using an external power source.

**Key facts**
1. Gain: voltage A_v = V_out/V_in; in dB = 20 log A_v.
2. CE amplifier gives a 180° phase shift.
3. Classes: A, B, AB, C by conduction angle.
4. Coupling: RC, transformer, direct.
5. Bandwidth = f_H − f_L.

**Rules.** Cascaded gain = product of stage gains (sum in dB).

**Worked example.** A_v = 100 → 20 log 100 = 40 dB.

**Common errors.** Using 10 log for voltage gain.

> **🧠 Mnemonic — Amplifier classes (conduction angle)**
> **A-AB-B-C = 360°, between, 180°, below 180°**
> A — 360°
> AB — 180° to 360°
> B — 180°
> C — less than 180°
> *Why it sticks:* efficiency rises as the angle falls, linearity falls.

### 2.8 FET introduction

**Definition.** A **FET** is a unipolar, voltage-controlled device.

**Key facts**
1. Types: JFET, MOSFET (depletion, enhancement).
2. Terminals: source, drain, gate.
3. High input impedance.
4. Parameters: g_m (transconductance), r_d, μ with μ = g_m × r_d.

**Rules.** Gate voltage controls drain current.

**Worked example.** g_m = 2 mS, r_d = 50 kΩ → μ = 100.

**Common errors.** Calling a FET current-controlled.

> **🧠 Mnemonic — FET terminals**
> **S-G-D**
> S — Source
> G — Gate
> D — Drain
> *Why it sticks:* "Sugar-Gum-Drop" — enter source, gate controls, exit drain.

### 2.9 Oscillators

**Definition.** An **oscillator** generates a periodic output without input signal, using positive feedback.

**Key facts**
1. Barkhausen criterion: loop gain |Aβ| = 1 and phase shift 0° or 360°.
2. Types: RC phase shift, Wien bridge, Colpitts, Hartley, crystal.
3. LC frequency f = 1/(2π√(LC)).
4. Crystal oscillators are most frequency-stable.

**Rules.** Hartley uses tapped inductor; Colpitts uses tapped capacitor.

**Worked example.** L = 1 mH, C = 1 µF: f = 1/(2π√(10⁻⁹)) ≈ 5.03 kHz.

**Common errors.** Using negative feedback.

> **🧠 Mnemonic — LC oscillators**
> **"Hartley = Hinductor, Colpitts = Capacitor"**
> H — Hartley taps the inductor
> C — Colpitts taps the capacitor
> *Why it sticks:* same initial letter pairing.

### 2.10 Digital electronics — number systems, logic gates, Boolean algebra, combinational circuits

**Definition.** **Digital electronics** processes signals taking two discrete levels (0, 1); **combinational circuits** have outputs depending only on present inputs.

**Key facts**
1. Number systems: binary, octal, hex with conversions.
2. Gates AND, OR, NOT, NAND, NOR, XOR, XNOR; NAND/NOR universal.
3. Boolean laws, De Morgan, K-map simplification.
4. Combinational blocks: half adder, full adder, multiplexer, demultiplexer, encoder, decoder.

**Rules.** Half adder: Sum = A⊕B, Carry = A·B. Full adder: Sum = A⊕B⊕Cin.

**Worked example.** Half adder with A=1, B=1: Sum = 0, Carry = 1.

**Common errors.** Confusing combinational with sequential circuits (which have memory).

> **🧠 Mnemonic — Combinational blocks**
> **H-F-M-D-E-D**
> H — Half adder
> F — Full adder
> M — Multiplexer
> D — Demultiplexer
> E — Encoder
> D — Decoder
> *Why it sticks:* "Happy Farmers Make Delicious Evening Dinners".

---

## Option 3 — Electronic Systems (code 40) — TE 60 + PE 20 + CE 20

> ⚠️ Unverified — the syllabus flags this newer subject: the revised SCERT textbook was not located. The content below is generic, standard material for each listed item, not a transcription of the Kerala book.

### 3.1 Embedded systems

**Definition.** An **embedded system** is a computer system built into a larger device to perform a dedicated function.

**Key facts**
1. Components: processor/microcontroller, memory, I/O, sensors, actuators, software (firmware).
2. Often real-time; low power; resource-limited.
3. Examples: washing machine, ATM, digital watch.

**Rules.** Dedicated task, not general purpose.

**Worked example.** A microwave oven: keypad input, controller, display, heater actuator.

**Common errors.** Calling a laptop an embedded system.

> **🧠 Mnemonic — Embedded system blocks**
> **I-P-O**
> I — Input (sensors)
> P — Processor
> O — Output (actuators)
> *Why it sticks:* "In, Process, Out".

### 3.2 Sensors and transducers

**Definition.** A **transducer** converts one form of energy into another; a **sensor** converts a physical quantity into an electrical signal.

**Key facts**
1. Examples: thermistor/LM35 (temperature), LDR (light), microphone (sound), strain gauge (force), PIR (motion).
2. Active vs passive transducers.
3. Actuators convert electrical signals into action (motor, buzzer, relay).

**Rules.** Sensor output usually needs conditioning before the controller.

**Worked example.** LDR resistance falls in bright light, raising voltage in a divider.

**Common errors.** Mixing up sensors (input) with actuators (output).

> **🧠 Mnemonic — Sensor to quantity**
> **T-L-S-F**
> T — Thermistor → Temperature
> L — LDR → Light
> S — Sound → microphone
> F — Force → strain gauge
> *Why it sticks:* the first letter of device matches the quantity.

### 3.3 Signal conditioning

**Definition.** **Signal conditioning** modifies a sensor signal (amplify, filter, convert) to suit the next stage.

**Key facts**
1. Operations: amplification, filtering, level shifting, isolation, ADC conversion.
2. Op-amp circuits (inverting, non-inverting) amplify small signals.
3. ADC converts analogue to digital; DAC converts digital to analogue.

**Rules.** Op-amp inverting gain = −R_f/R_in; non-inverting = 1 + R_f/R_in.

**Worked example.** R_f = 100 kΩ, R_in = 10 kΩ: inverting gain = −10.

**Common errors.** Forgetting the sign (inversion).

> **🧠 Mnemonic — Conditioning steps**
> **A-F-C**
> A — Amplify
> F — Filter
> C — Convert (ADC)
> *Why it sticks:* "A Fine Cleanup".

### 3.4 Communication systems

**Definition.** A **communication system** transfers information from a source to a destination.

**Key facts**
1. Blocks: transmitter, channel, receiver (plus noise).
2. Modulation: AM, FM, PM; analogue and digital.
3. Media: wired and wireless; bandwidth limits data rate.

**Rules.** Modulation puts a message on a high-frequency carrier.

**Worked example.** In AM radio the carrier amplitude follows the audio signal.

**Common errors.** Saying FM changes amplitude.

> **🧠 Mnemonic — Communication chain**
> **S-T-C-R-D**
> S — Source
> T — Transmitter
> C — Channel
> R — Receiver
> D — Destination
> *Why it sticks:* "Send To Channel, Receive, Deliver".

### 3.5 Microcontroller basics

**Definition.** A **microcontroller** is a single chip with CPU, memory and I/O peripherals.

**Key facts**
1. Parts: CPU, RAM, ROM/flash, timers, I/O ports, serial interface.
2. Examples: 8051, AVR, PIC, ARM-based boards.
3. Programmed in assembly or C, then loaded into flash.
4. Differs from microprocessor: all components on-chip.

**Rules.** Program cycle: write, compile, burn, run.

**Worked example.** Blink LED: set a port pin high, delay, low, delay, loop.

**Common errors.** Treating microcontroller and microprocessor as identical.

> **🧠 Mnemonic — Microcontroller contents**
> **C-M-I-T**
> C — CPU
> M — Memory
> I — I/O ports
> T — Timers
> *Why it sticks:* "CMIT — a complete mini-IT chip".

### 3.6 PCB and assembly practice

**Definition.** A **printed circuit board (PCB)** mechanically supports and electrically connects components using copper tracks.

**Key facts**
1. Steps: schematic, layout, etching, drilling, component placing, soldering, testing.
2. Types: single-sided, double-sided, multilayer.
3. Soldering: tin-lead (or lead-free) with flux; clean joint is shiny and conical.
4. Safety: ventilation, hot iron care, ESD protection.

**Rules.** Test continuity and for short-circuits before power-on.

**Worked example.** After soldering a resistor, trim leads, check joint, and test with a multimeter.

**Common errors.** Dry (cold) joints and wrong polarity of diodes and electrolytic capacitors.

> **🧠 Mnemonic — PCB making steps**
> **S-L-E-D-P-S-T**
> S — Schematic
> L — Layout
> E — Etch
> D — Drill
> P — Place components
> S — Solder
> T — Test
> *Why it sticks:* "Smart Learners Etch, Drill, Place, Solder, Test".

---

## Option 4 — Statistics (Science & Commerce) (code 8) — TE 60 + PE 20 + CE 20

### 4.1 Nature and scope of statistics

**Definition.** **Statistics** is the science of collecting, presenting, analysing and interpreting numerical data.

**Key facts**
1. Descriptive vs inferential statistics.
2. Population, sample, parameter, statistic, variable, attribute.
3. Limitations: groups only, can be misused.

**Rules.** Statistic describes a sample; parameter describes a population.

**Worked example.** Mean of 50 sampled students is a statistic.

**Common errors.** Interchanging parameter and statistic.

> **🧠 Mnemonic — Parameter vs statistic**
> **PP-SS**
> P — Parameter = Population
> S — Statistic = Sample
> *Why it sticks:* matching first letters.

### 4.2 Collection, classification and presentation of data

**Definition.** Steps from raw data to display.

**Key facts**
1. Primary and secondary data; census and sampling; questionnaires.
2. Frequency distribution; class limits; cumulative frequency.
3. Diagrams (bar, pie) and graphs (histogram, polygon, ogive).

**Rules.** Pie angle = (value/total)×360°.

**Worked example.** Class 10–20: width 10, mid-value 15.

**Common errors.** Overlapping classes.

> **🧠 Mnemonic — Graphs**
> **HPO**
> H — Histogram
> P — Polygon
> O — Ogive
> *Why it sticks:* "Hear Polygons Ogle".

### 4.3 Measures of central tendency

**Definition.** Averages that represent a data set: mean, median, mode (also GM, HM).

**Key facts**
1. x̄ = Σfx/Σf; Median = l + ((N/2−cf)/f)h; Mode = l + ((f1−f0)/(2f1−f0−f2))h.
2. AM ≥ GM ≥ HM.

**Rules.** Use median for skewed data.

**Worked example.** 4, 6, 8: mean 6.

**Common errors.** Wrong cumulative frequency.

> **🧠 Mnemonic — Averages**
> **AGH**
> A — Arithmetic
> G — Geometric
> H — Harmonic (in descending order of size)
> *Why it sticks:* "A Great Height".

### 4.4 Measures of dispersion

**Definition.** Measures of variability: range, QD, MD, SD, CV.

**Key facts**
1. QD = (Q3−Q1)/2; σ = √(Σfd²/Σf − (Σfd/Σf)²) (step deviation scaled).
2. CV = σ/x̄ × 100.

**Rules.** SD is unaffected by change of origin.

**Worked example.** Q3=60, Q1=40: QD=10.

**Common errors.** Forgetting root.

> **🧠 Mnemonic — Measures**
> **RQMSC**
> R — Range
> Q — Quartile deviation
> M — Mean deviation
> S — SD
> C — CV
> *Why it sticks:* "Really Quick Math, Simple Calculations".

### 4.5 Moments, skewness and kurtosis

**Definition.** **Moments** μr = Σf(x−x̄)^r/Σf; **skewness** is asymmetry; **kurtosis** is peakedness.

**Key facts**
1. μ1 = 0; μ2 = variance.
2. Karl Pearson: Sk = (Mean − Mode)/σ; Bowley: (Q3+Q1−2M)/(Q3−Q1).
3. β1 = μ3²/μ2³; β2 = μ4/μ2²; kurtosis: leptokurtic β2>3, mesokurtic 3, platykurtic <3.

**Rules.** Positive skew: mean > median > mode.

**Worked example.** Mean 50, mode 44, σ 12: Sk = 0.5.

**Common errors.** Reversing order of averages.

> **🧠 Mnemonic — Kurtosis**
> **LMP: >3, =3, <3**
> L — Leptokurtic (peaked)
> M — Mesokurtic (normal)
> P — Platykurtic (flat)
> *Why it sticks:* "Lepto Lifts, Platy Plains".

### 4.6 Correlation and regression

**Definition.** **Correlation** measures association; **regression** predicts one variable from another.

**Key facts**
1. Pearson r, Spearman rs = 1−6Σd²/n(n²−1).
2. Regression lines: y on x: y−ȳ = byx(x−x̄); byx = r·σy/σx; bxy = r·σx/σy.
3. r² = bxy·byx.

**Rules.** Regression coefficients have the same sign as r.

**Worked example.** r=0.8, σy=4, σx=2: byx=1.6.

**Common errors.** Swapping byx and bxy.

> **🧠 Mnemonic — Regression slopes**
> **YX: σy over σx**
> byx = r·(σy/σx)
> *Why it sticks:* the variable named first goes on top.

### 4.7 Index numbers

**Definition.** Measures of relative change in prices or quantities.

**Key facts**
1. Laspeyres Σp1q0/Σp0q0×100; Paasche Σp1q1/Σp0q1×100; Fisher = √(L×P).
2. Tests: time reversal, factor reversal; cost-of-living index.

**Rules.** Fisher's index satisfies both reversal tests.

**Worked example.** L=120, P=108: Fisher = √(12960) ≈ 113.8.

**Common errors.** Swapping L and P weights.

> **🧠 Mnemonic — Weights**
> **LB-PC**
> Laspeyres Base, Paasche Current
> *Why it sticks:* matching initials.

### 4.8 Time series and trend analysis

**Definition.** A **time series** is data over time; trend is long-term movement.

**Key facts**
1. Components: trend (T), seasonal (S), cyclical (C), irregular (I).
2. Models: additive Y=T+S+C+I; multiplicative Y=T×S×C×I.
3. Trend by freehand, semi-averages, moving averages, least squares.

**Rules.** Moving average smooths fluctuation.

**Worked example.** 3-year moving average of 10, 12, 14 = 12.

**Common errors.** Placing moving averages at wrong period.

> **🧠 Mnemonic — Components**
> **TSCI**
> T — Trend
> S — Seasonal
> C — Cyclical
> I — Irregular
> *Why it sticks:* "Time Sets Cycles, Irregularly".

### 4.9 Elementary probability

**Definition.** Probability measures chance of events.

**Key facts**
1. Classical definition; addition P(A∪B)=P(A)+P(B)−P(A∩B); multiplication P(A∩B)=P(A)P(B|A).
2. Independent events: P(A∩B)=P(A)P(B).
3. Bayes' theorem (introductory).

**Rules.** P(B|A) = P(A∩B)/P(A).

**Worked example.** Two coins, P(both heads) = 1/4.

**Common errors.** Treating dependent events as independent.

> **🧠 Mnemonic — Rules**
> **OR add, AND multiply**
> *Why it sticks:* "Or means plus, And means times".

### 4.10 Theoretical distributions

**Definition.** Probability distributions of random variables: binomial, Poisson, normal.

**Key facts**
1. Binomial: P(X=r)=ⁿCᵣ pʳ qⁿ⁻ʳ; mean np; variance npq.
2. Poisson: P(X=r)=e⁻ᵐ mʳ/r!; mean = variance = m.
3. Normal: bell-shaped, mean = median = mode; about 68–95–99.7% within 1, 2, 3 σ.

**Rules.** Poisson approximates binomial for large n, small p.

**Worked example.** Binomial n=10, p=0.5: mean 5.

**Common errors.** Using Poisson when n is small.

> **🧠 Mnemonic — Normal curve areas**
> **68-95-99.7**
> within 1σ, 2σ, 3σ
> *Why it sticks:* "Sixty-eight, ninety-five, ninety-nine point seven".

---

## Option 5 — Geology (codes 4, 7) — TE 60 + PE 20 + CE 20

### 5.1 The earth's interior and plate tectonics

**Definition.** The earth has layered structure (crust, mantle, core); **plate tectonics** says the lithosphere is broken into plates that move on the asthenosphere.

**Key facts**
1. Layers: crust (continental, oceanic), mantle, outer core (liquid), inner core (solid).
2. Boundaries: divergent (plates move apart), convergent (collide), transform (slide past).
3. Evidence: seismic waves (P waves travel through solids and liquids; S waves only solids), continental fit, fossil distribution, sea-floor spreading.
4. Mohorovičić discontinuity (Moho) separates crust and mantle.

**Rules.** S-wave shadow zone shows the outer core is liquid.

**Worked example.** Himalaya: continental-continental convergence of Indian and Eurasian plates.

**Common errors.** Saying the outer core is solid.

> **🧠 Mnemonic — Layers of the earth**
> **C-M-O-I**
> C — Crust
> M — Mantle
> O — Outer core
> I — Inner core
> *Why it sticks:* "Come, Meet Our Interior".

### 5.2 Minerals and crystallography

**Definition.** A **mineral** is a naturally occurring, inorganic, homogeneous solid with definite chemical composition and ordered atomic structure.

**Key facts**
1. Physical properties: colour, streak, lustre, hardness, cleavage, fracture, specific gravity.
2. Mohs scale 1 to 10: talc, gypsum, calcite, fluorite, apatite, orthoclase, quartz, topaz, corundum, diamond.
3. Crystal systems: cubic, tetragonal, orthorhombic, hexagonal, trigonal, monoclinic, triclinic.
4. Most abundant mineral group: silicates.

**Rules.** A harder mineral scratches a softer one.

**Worked example.** Quartz (7) scratches glass (about 5.5) but not topaz (8).

**Common errors.** Confusing colour with streak; hardness is not toughness.

> **🧠 Mnemonic — Mohs scale**
> **"Tall Girls Can Flirt And Offer Quick Tips, Come Dancing"**
> T — Talc 1
> G — Gypsum 2
> C — Calcite 3
> F — Fluorite 4
> A — Apatite 5
> O — Orthoclase 6
> Q — Quartz 7
> T — Topaz 8
> C — Corundum 9
> D — Diamond 10
> *Why it sticks:* a sentence matching initials in order.

### 5.3 Igneous, sedimentary and metamorphic petrology

**Definition.** **Petrology** is the study of rocks, classified by origin as igneous, sedimentary and metamorphic.

**Key facts**
1. Igneous: from cooling magma/lava. Intrusive (granite, coarse) vs extrusive (basalt, fine).
2. Sedimentary: from compaction/cementation of sediments; show bedding and fossils (sandstone, limestone, shale).
3. Metamorphic: change of existing rock by heat/pressure (slate, schist, gneiss, marble, quartzite).
4. Rock cycle links all three.

**Rules.** Slow cooling gives large crystals; rapid cooling gives small crystals or glass.

**Worked example.** Limestone + heat and pressure → marble; shale → slate.

**Common errors.** Saying fossils occur in igneous rocks.

> **🧠 Mnemonic — Metamorphic parents**
> **S-S-G-M-Q**
> Shale → Slate
> Limestone → Marble
> Sandstone → Quartzite
> Granite → Gneiss
> *Why it sticks:* link each pair by its initial: "S-S, L-M, S-Q, G-G".

### 5.4 Weathering, erosion and geomorphology

**Definition.** **Weathering** breaks down rock in place; **erosion** removes and transports the debris; **geomorphology** studies landforms.

**Key facts**
1. Weathering: physical (frost, temperature), chemical (oxidation, hydrolysis, carbonation), biological.
2. Agents of erosion: running water, wind, glaciers, waves, gravity.
3. Landforms: river valley, delta, meander (water); dunes (wind); moraines, U-valleys (glacier).
4. Soil forms from weathered material plus organic matter.

**Rules.** Weathering has no transport; erosion does.

**Worked example.** Limestone dissolving in carbonic acid forms caves (carbonation).

**Common errors.** Using weathering and erosion as synonyms.

> **🧠 Mnemonic — Chemical weathering**
> **O-H-C**
> O — Oxidation
> H — Hydrolysis
> C — Carbonation
> *Why it sticks:* "Oh, Heck, Chemical".

### 5.5 Structural geology

**Definition.** **Structural geology** studies deformation of rocks: folds, faults and joints.

**Key facts**
1. Folds: anticline (up-arch), syncline (down-trough).
2. Faults: normal, reverse, strike-slip.
3. Strike (horizontal line on a bed) and dip (maximum angle of inclination) are measured with a clinometer compass.
4. Unconformity = gap in the rock record.

**Rules.** Dip is perpendicular to strike.

**Worked example.** A bed trending north-south and tilting east is described as strike N–S, dip east.

**Common errors.** Mixing anticline with syncline.

> **🧠 Mnemonic — Fold types**
> **"Anti = Arch, Syn = Sink"**
> A — Anticline arches up
> S — Syncline sinks down
> *Why it sticks:* matching initial letters.

### 5.6 Stratigraphy and palaeontology introduction

**Definition.** **Stratigraphy** studies layered rocks and their sequence; **palaeontology** studies fossils.

**Key facts**
1. Law of superposition: lower beds are older.
2. Geological time scale eons/eras: Palaeozoic, Mesozoic, Cenozoic.
3. Fossil: preserved remains or traces of past life; index fossils date rocks.
4. Radiometric dating gives absolute age.

**Rules.** Original horizontality and cross-cutting relationships help sequence events.

**Worked example.** A fault cutting through three beds is younger than all three.

**Common errors.** Reversing the age of top and bottom beds in folded strata.

> **🧠 Mnemonic — Eras (oldest to youngest)**
> **PMC**
> P — Palaeozoic
> M — Mesozoic
> C — Cenozoic
> *Why it sticks:* "Past, Middle, Current" life.

### 5.7 Economic geology

**Definition.** **Economic geology** studies mineral deposits useful to humans.

**Key facts**
1. Metallic ores: iron (haematite, magnetite), aluminium (bauxite), copper, gold.
2. Non-metallic: limestone, mica, gypsum, clay.
3. Fuels: coal, petroleum, natural gas.
4. Ore = mineral from which metal is extracted profitably.

**Rules.** An ore must be economically viable to mine.

**Worked example.** Bauxite → aluminium.

**Common errors.** Calling every mineral an ore.

> **🧠 Mnemonic — Ore to metal**
> **"Bauxite-Al, Haematite-Fe"**
> B — Bauxite → Aluminium
> H — Haematite → Iron
> *Why it sticks:* pair the first letter of ore with its metal.

### 5.8 Geology of Kerala and the Western Ghats

**Definition.** Kerala geology comprises the ancient Precambrian crystalline basement, laterite and recent sediments.

**Key facts**
1. Main divisions east to west: Western Ghats (highland), midland (laterite), lowland/coastal (sediments, backwaters).
2. Rocks: charnockite, khondalite, gneiss, granite.
3. Warkali and Quilon formations occur in the coastal belt.
4. Western Ghats formed by uplift of the Deccan/Peninsular block.

**Rules.** Laterite forms from tropical weathering.

**Worked example.** Laterite blocks used for building in Kerala.

**Common errors.** Assuming Kerala has basaltic Deccan trap.

> ⚠️ Unverified — the Kerala textbook's exact formation names could not be checked; the above is general regional geology.

> **🧠 Mnemonic — Kerala belts (east to west)**
> **H-M-C**
> H — Highland
> M — Midland
> C — Coastal lowland
> *Why it sticks:* "Hill, Mid, Coast".

### 5.9 Field methods

**Definition.** **Field geology** is direct observation, recording and sampling of rocks in the field.

**Key facts**
1. Tools: hammer, compass-clinometer, hand lens, GPS, topographic map, notebook.
2. Steps: plan, observe, measure, record, sample, label.
3. Safety: helmet, footwear, goggles.

**Rules.** Record location, date and orientation for every sample.

**Worked example.** Measure strike and dip, take a labelled sample and mark its position on the map.

**Common errors.** Unlabelled samples.

> **🧠 Mnemonic — Field steps**
> **P-O-M-R-S**
> P — Plan
> O — Observe
> M — Measure
> R — Record
> S — Sample
> *Why it sticks:* "Please Observe, Measure, Record, Sample".

---

## Option 6 — Home Science (codes 2, 3) — TE 60 + PE 20 + CE 20

### 6.1 Human development across the lifespan

**Definition.** **Human development** is the orderly change in a person from conception to death.

**Key facts**
1. Stages: prenatal, infancy, early childhood, middle childhood, adolescence, adulthood, old age.
2. Domains: physical, cognitive, social, emotional.
3. Heredity and environment both influence growth.
4. Growth = measurable physical increase; development = qualitative, functional change.

**Rules.** Development proceeds cephalocaudally (head to foot) and proximodistally (centre to periphery).

**Worked example.** Infant holds head up before sitting, sitting before walking.

**Common errors.** Using growth and development as synonyms.

> **🧠 Mnemonic — Developmental domains**
> **PCSE**
> P — Physical
> C — Cognitive
> S — Social
> E — Emotional
> *Why it sticks:* "Pretty Cool Social Education".

### 6.2 Food, nutrition and meal planning

**Definition.** **Nutrition** is the process by which the body takes in and uses food; **meal planning** arranges foods to meet needs.

**Key facts**
1. Nutrients: carbohydrates, proteins, fats, vitamins, minerals, water.
2. Energy: carbohydrate 4, protein 4, fat 9 kcal/g.
3. Food groups: cereals, pulses, milk and products, fruits and vegetables, flesh foods, fats and sugars.
4. Balanced diet meets requirements by age, sex, activity.

**Rules.** Plan around RDA, variety, cost, season, preference.

**Worked example.** 50 g carbohydrate, 20 g protein, 10 g fat → 200 + 80 + 90 = 370 kcal.

**Common errors.** Treating water as non-nutrient.

> **🧠 Mnemonic — Six classes of nutrients**
> **C-P-F-V-M-W**
> C — Carbohydrates
> P — Proteins
> F — Fats
> V — Vitamins
> M — Minerals
> W — Water
> *Why it sticks:* "Children Prefer Fresh Vegetables, Milk, Water".

### 6.3 Food science and preservation

**Definition.** **Food science** studies the nature and changes of food; **preservation** prevents spoilage.

**Key facts**
1. Spoilage causes: microbes, enzymes, oxidation, pests.
2. Methods: drying, refrigeration/freezing, canning, salting, pickling, sugar (jam), pasteurisation, irradiation.
3. Cooking methods: boiling, steaming, frying, roasting, baking.
4. Food safety: hygiene, storage, adulteration awareness.

**Rules.** Low temperature slows, heat kills, drying/salt/sugar reduce water activity.

**Worked example.** Jam keeps because high sugar draws out water, preventing microbial growth.

**Common errors.** Believing freezing sterilises food.

> **🧠 Mnemonic — Preservation methods**
> **D-R-C-S-P-P**
> D — Drying
> R — Refrigeration
> C — Canning
> S — Salting
> P — Pickling
> P — Pasteurisation
> *Why it sticks:* "Dry Rice, Can Salty Pickles, Pasteurise".

### 6.4 Textiles and clothing

**Definition.** **Textiles** are fabrics made from fibres; **clothing** is garments chosen for use and appearance.

**Key facts**
1. Fibres: natural (cotton, wool, silk, linen), man-made (rayon, nylon, polyester).
2. Fabric making: weaving, knitting, felting, non-woven.
3. Finishes: mercerisation, sizing, calendering.
4. Care: wash symbols, stain removal.

**Rules.** Select fabric by climate, use and cost.

**Worked example.** Cotton for summer: absorbent and breathable.

**Common errors.** Placing rayon among natural fibres (it is regenerated cellulose, man-made).

> **🧠 Mnemonic — Natural fibres**
> **CWSL**
> C — Cotton
> W — Wool
> S — Silk
> L — Linen
> *Why it sticks:* "Cool Wool, Silky Linen".

### 6.5 Resource management

**Definition.** **Resource management** is the effective use of available resources to achieve family goals.

**Key facts**
1. Resources: human (time, energy, skill) and non-human (money, material).
2. Process: planning, organising, controlling, evaluating.
3. Decision making and work simplification are tools.
4. Household budget compares income and expenditure.

**Rules.** Plan first, then control, then evaluate.

**Worked example.** Income 20,000, expenditure 18,000 → saving 2,000.

**Common errors.** Treating time as unlimited.

> **🧠 Mnemonic — Management process**
> **POCE**
> P — Planning
> O — Organising
> C — Controlling
> E — Evaluating
> *Why it sticks:* "Plan, Organise, Control, Evaluate" in order.

> Note: the PCM syllabus lists "resource management and consumer education" as one item and the PCB syllabus splits them ("resource and household management; consumer education"); both are given their own headings here.

### 6.6 Consumer education

**Definition.** **Consumer education** teaches consumers to buy wisely and know their rights.

**Key facts**
1. Consumer Protection Act, 1986 (replaced by the Act of 2019).
2. Rights: safety, information, choice, to be heard, redress, consumer education.
3. Marks: ISI, Agmark, FPO, BIS Hallmark.
4. Consumer duties: check labels, ask for bills.

**Rules.** Buy standardised goods and keep the receipt.

**Worked example.** Gold jewellery with BIS hallmark assures purity.

**Common errors.** Believing that only the seller has responsibilities.

> **🧠 Mnemonic — Standard marks**
> **I-A-F-H**
> I — ISI (industrial products)
> A — Agmark (agricultural)
> F — FPO (fruit products)
> H — Hallmark (gold)
> *Why it sticks:* "I Always Find Honest goods".

### 6.7 Family and community health

**Definition.** **Health** is complete physical, mental and social well-being, not merely absence of disease (WHO).

**Key facts**
1. Communicable diseases: spread by air, water, food, vectors.
2. Prevention: immunisation, sanitation, safe water, personal hygiene.
3. First aid basics: wounds, burns, fractures.
4. Community health services: primary health centres, anganwadis.

**Rules.** Prevention is better than cure.

**Worked example.** Boiling drinking water prevents water-borne diseases.

**Common errors.** Equating health with absence of illness.

> **🧠 Mnemonic — Levels of prevention**
> **P-S-T**
> P — Primary (prevent)
> S — Secondary (early detect)
> T — Tertiary (rehabilitate)
> *Why it sticks:* "Prevent, Spot, Treat/restore".

### 6.8 Extension and communication

**Definition.** **Extension** is informal education that carries knowledge to people; **communication** is the exchange of information.

**Key facts**
1. Elements: sender, message, channel, receiver, feedback.
2. Methods: individual (home visits), group (demonstrations), mass (radio, TV).
3. Aim: improve family and community life.

**Rules.** Communication is complete only when feedback is received.

**Worked example.** A nutrition demonstration at an anganwadi uses group method.

**Common errors.** Ignoring feedback.

> **🧠 Mnemonic — Communication elements**
> **S-M-C-R-F**
> S — Sender
> M — Message
> C — Channel
> R — Receiver
> F — Feedback
> *Why it sticks:* "Send Messages Carefully, Receive Feedback".

---

## Option 7 — Psychology (code 9) — TE 60 + PE 20 + CE 20

> ⚠️ Unverified — the SCERT Kerala Psychology textbook was not located on the revised list; content follows the syllabus wording and standard introductory psychology.

### 7.1 What psychology is and its methods

**Definition.** **Psychology** is the scientific study of behaviour and mental processes.

**Key facts**
1. Goals: describe, explain, predict, control (modify).
2. Methods: observation, experiment, survey, case study, interview, psychological tests.
3. Experiment: independent variable (manipulated), dependent variable (measured), control.
4. Branches: clinical, educational, social, developmental, industrial.

**Rules.** Only the experimental method establishes cause and effect.

**Worked example.** Testing if sleep affects memory: sleep hours = IV, recall score = DV.

**Common errors.** Mixing IV and DV.

> **🧠 Mnemonic — Goals of psychology**
> **D-E-P-C**
> D — Describe
> E — Explain
> P — Predict
> C — Control
> *Why it sticks:* "Do Explain, Predict, Change".

### 7.2 Biological bases of behaviour

**Definition.** Behaviour depends on the **nervous and endocrine systems**.

**Key facts**
1. Neuron parts: dendrites, cell body, axon, terminal.
2. Nervous system: central (brain, spinal cord) and peripheral (somatic, autonomic: sympathetic and parasympathetic).
3. Brain: hindbrain, midbrain, forebrain; cerebral lobes frontal, parietal, temporal, occipital.
4. Endocrine glands: pituitary (master gland), thyroid, adrenal.

**Rules.** Sympathetic arouses (fight or flight); parasympathetic calms.

**Worked example.** A scare speeds heartbeat through the sympathetic system.

**Common errors.** Confusing endocrine (hormones) with nervous (impulses).

> **🧠 Mnemonic — Cerebral lobes**
> **F-P-T-O**
> F — Frontal
> P — Parietal
> T — Temporal
> O — Occipital
> *Why it sticks:* "Front, Parietal top, Temporal side, Occipital back".

### 7.3 Sensation, attention and perception

**Definition.** **Sensation** is detecting stimuli; **attention** is selective focus; **perception** is interpreting sensations.

**Key facts**
1. Senses: vision, hearing, smell, taste, touch (plus vestibular, kinaesthetic).
2. Absolute threshold: minimum stimulus detected; difference threshold: JND.
3. Gestalt principles: proximity, similarity, closure, continuity, figure-ground.
4. Depth cues: monocular and binocular.

**Rules.** Perception = sensation + interpretation.

**Worked example.** Seeing broken lines as a circle is closure.

**Common errors.** Treating sensation and perception as the same.

> **🧠 Mnemonic — Gestalt principles**
> **P-S-C-C-F**
> P — Proximity
> S — Similarity
> C — Closure
> C — Continuity
> F — Figure-ground
> *Why it sticks:* "Perception Sees Complete Connected Forms".

### 7.4 Learning

**Definition.** **Learning** is a relatively permanent change in behaviour due to experience.

**Key facts**
1. Classical conditioning (Pavlov): UCS, UCR, CS, CR.
2. Operant conditioning (Skinner): reinforcement (positive, negative) and punishment.
3. Observational learning (Bandura).
4. Cognitive learning: insight (Köhler).

**Rules.** Reinforcement increases behaviour; punishment decreases it.

**Worked example.** Bell (CS) paired with food (UCS) leads to salivation (CR) to the bell.

**Common errors.** Calling negative reinforcement a punishment.

> **🧠 Mnemonic — Learning types**
> **C-O-O-I**
> C — Classical
> O — Operant
> O — Observational
> I — Insight
> *Why it sticks:* "Clever Owls Observe Insight".

### 7.5 Memory and forgetting

**Definition.** **Memory** is encoding, storing and retrieving information; **forgetting** is failure to retrieve.

**Key facts**
1. Stages: encoding, storage, retrieval.
2. Stores (Atkinson–Shiffrin): sensory, short-term, long-term.
3. Long-term: explicit (episodic, semantic) and implicit (procedural).
4. Forgetting: decay, interference, retrieval failure; Ebbinghaus forgetting curve.

**Rules.** Rehearsal moves information from STM to LTM.

**Worked example.** Remembering a childhood birthday is episodic memory.

**Common errors.** Calling forgetting only a loss; it can be retrieval failure.

> **🧠 Mnemonic — Memory stores**
> **S-S-L**
> S — Sensory
> S — Short-term
> L — Long-term
> *Why it sticks:* "See, Store, Last".

### 7.6 Thinking, language and intelligence

**Definition.** **Thinking** is manipulating mental representations; **intelligence** is the capacity to understand, learn and adapt.

**Key facts**
1. Thinking tools: concepts, reasoning, problem solving, creativity.
2. Language: phonemes, morphemes, syntax, semantics.
3. Theories: Spearman (g factor), Gardner (multiple intelligences), Sternberg (triarchic).
4. IQ = (MA / CA) × 100.

**Rules.** MA = mental age, CA = chronological age.

**Worked example.** MA 12, CA 10 → IQ = 120.

**Common errors.** Taking IQ as the whole of intelligence.

> **🧠 Mnemonic — Language building blocks**
> **P-M-S-S**
> P — Phoneme
> M — Morpheme
> S — Syntax
> S — Semantics
> *Why it sticks:* sound → word → sentence → meaning.

### 7.7 Motivation and emotion

**Definition.** **Motivation** is the drive that initiates and sustains goal-directed behaviour; **emotion** is a state of feeling with physiological and behavioural components.

**Key facts**
1. Biological motives: hunger, thirst, sleep, sex; psychosocial: achievement, affiliation, power.
2. Maslow's hierarchy: physiological, safety, belongingness, esteem, self-actualisation.
3. Emotion theories: James–Lange, Cannon–Bard, Schachter–Singer.
4. Basic emotions: joy, sadness, fear, anger, disgust, surprise.

**Rules.** Lower needs must be met before higher ones (Maslow).

**Worked example.** A hungry student cannot focus on esteem needs.

**Common errors.** Placing safety above physiological needs.

> **🧠 Mnemonic — Maslow (bottom to top)**
> **P-S-B-E-S**
> P — Physiological
> S — Safety
> B — Belongingness
> E — Esteem
> S — Self-actualisation
> *Why it sticks:* "People Seek Basic Esteem, Satisfaction".

### 7.8 Human development across the lifespan

**Definition.** Psychological **development** studies changes in behaviour and mind from infancy to old age.

**Key facts**
1. Piaget: sensorimotor, preoperational, concrete operational, formal operational.
2. Erikson: eight psychosocial stages.
3. Kohlberg: preconventional, conventional, postconventional morality.
4. Adolescence: identity formation.

**Rules.** Piaget's stages occur in a fixed order.

**Worked example.** A six-year-old centred on one feature is preoperational.

**Common errors.** Shuffling Piaget's stages.

> **🧠 Mnemonic — Piaget's stages**
> **S-P-C-F**
> S — Sensorimotor (0–2)
> P — Preoperational (2–7)
> C — Concrete operational (7–11)
> F — Formal operational (11+)
> *Why it sticks:* "Smart People Can Fly".

### 7.9 Psychology in everyday life

**Definition.** Applying psychology to personal and social life: stress, health, relationships, attitudes.

**Key facts**
1. Stress: stressor, appraisal, coping; eustress vs distress.
2. Coping: problem-focused and emotion-focused.
3. Healthy habits: sleep, exercise, social support.
4. Attitude has cognitive, affective and behavioural components.

**Rules.** Match the coping style to the controllability of the stressor.

**Worked example.** Exam stress: plan revision (problem-focused) and relax (emotion-focused).

**Common errors.** Believing all stress is harmful.

> **🧠 Mnemonic — Attitude components**
> **ABC**
> A — Affective
> B — Behavioural
> C — Cognitive
> *Why it sticks:* "A-B-C of attitude".

---

## Option — Mathematics (code 1) — TE 80 + CE 20 (no practical)

Mathematics (offered in PCB as the fourth subject; also available to Science students generally) is covered in full in the separate file `Mathematics_Notes.md` in this Notes folder. Core content: sets; relations and functions; trigonometric functions; complex numbers and quadratic equations; linear inequalities; permutations and combinations; binomial theorem; sequences and series; straight lines; conic sections; introduction to three-dimensional geometry; limits and derivatives; mathematical reasoning; statistics (measures of dispersion); probability.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Instruction cycle | FDE | F — Fetch; D — Decode; E — Execute |
| 2 | Number system bases | B-O-D-H = 2-8-10-16 | B — Binary 2; O — Octal 8; D — Decimal 10; H — Hexadecimal 16 |
| 3 | Universal gates | "NAND-NOR are Universal" | N — NAND; N — NOR |
| 4 | Flowchart symbols | O-P-R-D | O — Oval = terminal; P — Parallelogram = input/output; R — Rectangle = process; D — Diamond = decision |
| 5 | Tokens | K-I-L-O-P | K — Keywords; I — Identifiers; L — Literals; O — Operators; P — Punctuators |
| 6 | Operator families | A-R-L-A-I | A — Arithmetic; R — Relational; L — Logical; A — Assignment; I — Increment/decrement |
| 7 | Loop parts | ITU | I — Initialise; T — Test; U — Update |
| 8 | String functions | LCCC | L — strLen (length); C — strCpy (copy); C — strCat (concatenate); C — strCmp (compare) |
| 9 | Function life cycle | DDC | D — Declare; D — Define; C — Call |
| 10 | OS management functions | P-M-F-D | P — Process management; M — Memory management; F — File management; D — Device management |
| 11 | Network types by size | PLMW | P — PAN; L — LAN; M — MAN; W — WAN |
| 12 | URL parts | PDP | P — Protocol; D — Domain; P — Path |
| 13 | Malware types | VW-TRS | V — Virus; W — Worm; T — Trojan; R — Ransomware; S — Spyware |
| 14 | Network theorems | S-T-N-M | S — Superposition; T — Thevenin; N — Norton; M — Maximum power transfer |
| 15 | Resistor colour code | BBROYGBVGW | B — Black 0; B — Brown 1; R — Red 2; O — Orange 3; Y — Yellow 4; G — Green 5; B — Blue 6; V — Violet 7; G — Grey 8; W — White 9 |
| 16 | Doping | "Pentavalent → n, Trivalent → p" | n — Negative carriers (electrons), 5 valence electrons dopant; p — Positive carriers (holes), 3 valence electrons dopant |
| 17 | Rectifier types | H-C-B | H — Half-wave; C — Centre-tapped full-wave; B — Bridge |
| 18 | Power supply blocks | T-R-F-R | T — Transformer; R — Rectifier; F — Filter; R — Regulator |
| 19 | Transistor regions | CAS | C — Cut-off (switch OFF); A — Active (amplifier); S — Saturation (switch ON) |
| 20 | Amplifier classes (conduction angle) | A-AB-B-C = 360°, between, 180°, below 180° | A — 360°; AB — 180° to 360°; B — 180°; C — less than 180° |
| 21 | FET terminals | S-G-D | S — Source; G — Gate; D — Drain |
| 22 | LC oscillators | "Hartley = Hinductor, Colpitts = Capacitor" | H — Hartley taps the inductor; C — Colpitts taps the capacitor |
| 23 | Combinational blocks | H-F-M-D-E-D | H — Half adder; F — Full adder; M — Multiplexer; D — Demultiplexer; E — Encoder; D — Decoder |
| 24 | Embedded system blocks | I-P-O | I — Input (sensors); P — Processor; O — Output (actuators) |
| 25 | Sensor to quantity | T-L-S-F | T — Thermistor → Temperature; L — LDR → Light; S — Sound → microphone; F — Force → strain gauge |
| 26 | Conditioning steps | A-F-C | A — Amplify; F — Filter; C — Convert (ADC) |
| 27 | Communication chain | S-T-C-R-D | S — Source; T — Transmitter; C — Channel; R — Receiver; D — Destination |
| 28 | Microcontroller contents | C-M-I-T | C — CPU; M — Memory; I — I/O ports; T — Timers |
| 29 | PCB making steps | S-L-E-D-P-S-T | S — Schematic; L — Layout; E — Etch; D — Drill; P — Place components; S — Solder; T — Test |
| 30 | Parameter vs statistic | PP-SS | P — Parameter = Population; S — Statistic = Sample |
| 31 | Graphs | HPO | H — Histogram; P — Polygon; O — Ogive |
| 32 | Averages | AGH | A — Arithmetic; G — Geometric; H — Harmonic (in descending order of size) |
| 33 | Measures | RQMSC | R — Range; Q — Quartile deviation; M — Mean deviation; S — SD; C — CV |
| 34 | Kurtosis | LMP: >3, =3, <3 | L — Leptokurtic (peaked); M — Mesokurtic (normal); P — Platykurtic (flat) |
| 35 | Regression slopes | YX: σy over σx | byx = r·(σy/σx) |
| 36 | Weights | LB-PC | Laspeyres Base, Paasche Current |
| 37 | Components | TSCI | T — Trend; S — Seasonal; C — Cyclical; I — Irregular |
| 38 | Rules | OR add, AND multiply |  |
| 39 | Normal curve areas | 68-95-99.7 | within 1σ, 2σ, 3σ |
| 40 | Layers of the earth | C-M-O-I | C — Crust; M — Mantle; O — Outer core; I — Inner core |
| 41 | Mohs scale | "Tall Girls Can Flirt And Offer Quick Tips, Come Dancing" | T — Talc 1; G — Gypsum 2; C — Calcite 3; F — Fluorite 4; A — Apatite 5; O — Orthoclase 6; Q — Quartz 7; T — Topaz 8; C — Corundum 9; D — Diamond 10 |
| 42 | Metamorphic parents | S-S-G-M-Q | Shale → Slate; Limestone → Marble; Sandstone → Quartzite; Granite → Gneiss |
| 43 | Chemical weathering | O-H-C | O — Oxidation; H — Hydrolysis; C — Carbonation |
| 44 | Fold types | "Anti = Arch, Syn = Sink" | A — Anticline arches up; S — Syncline sinks down |
| 45 | Eras (oldest to youngest) | PMC | P — Palaeozoic; M — Mesozoic; C — Cenozoic |
| 46 | Ore to metal | "Bauxite-Al, Haematite-Fe" | B — Bauxite → Aluminium; H — Haematite → Iron |
| 47 | Kerala belts (east to west) | H-M-C | H — Highland; M — Midland; C — Coastal lowland |
| 48 | Field steps | P-O-M-R-S | P — Plan; O — Observe; M — Measure; R — Record; S — Sample |
| 49 | Developmental domains | PCSE | P — Physical; C — Cognitive; S — Social; E — Emotional |
| 50 | Six classes of nutrients | C-P-F-V-M-W | C — Carbohydrates; P — Proteins; F — Fats; V — Vitamins; M — Minerals; W — Water |
| 51 | Preservation methods | D-R-C-S-P-P | D — Drying; R — Refrigeration; C — Canning; S — Salting; P — Pickling; P — Pasteurisation |
| 52 | Natural fibres | CWSL | C — Cotton; W — Wool; S — Silk; L — Linen |
| 53 | Management process | POCE | P — Planning; O — Organising; C — Controlling; E — Evaluating |
| 54 | Standard marks | I-A-F-H | I — ISI (industrial products); A — Agmark (agricultural); F — FPO (fruit products); H — Hallmark (gold) |
| 55 | Levels of prevention | P-S-T | P — Primary (prevent); S — Secondary (early detect); T — Tertiary (rehabilitate) |
| 56 | Communication elements | S-M-C-R-F | S — Sender; M — Message; C — Channel; R — Receiver; F — Feedback |
| 57 | Goals of psychology | D-E-P-C | D — Describe; E — Explain; P — Predict; C — Control |
| 58 | Cerebral lobes | F-P-T-O | F — Frontal; P — Parietal; T — Temporal; O — Occipital |
| 59 | Gestalt principles | P-S-C-C-F | P — Proximity; S — Similarity; C — Closure; C — Continuity; F — Figure-ground |
| 60 | Learning types | C-O-O-I | C — Classical; O — Operant; O — Observational; I — Insight |
| 61 | Memory stores | S-S-L | S — Sensory; S — Short-term; L — Long-term |
| 62 | Language building blocks | P-M-S-S | P — Phoneme; M — Morpheme; S — Syntax; S — Semantics |
| 63 | Maslow (bottom to top) | P-S-B-E-S | P — Physiological; S — Safety; B — Belongingness; E — Esteem; S — Self-actualisation |
| 64 | Piaget's stages | S-P-C-F | S — Sensorimotor (0–2); P — Preoperational (2–7); C — Concrete operational (7–11); F — Formal operational (11+) |
| 65 | Attitude components | ABC | A — Affective; B — Behavioural; C — Cognitive |

---

## Sources
- Parent syllabi: `../KL_Class-11_Science-PCM.md` §3.4 and `../KL_Class-11_Science-PCB.md` §3.5.
- SCERT Kerala: Computer Science, Electronics, Statistics (Science and Commerce), Geology, Home Science (revised 2026, confirmed on the revised list); Electronic Systems and Psychology (textbooks not located); Mathematics — HSS First Year (separate notes).
- Scope references: NCERT Class XI Computer Science, Physics, Geography (Fundamentals of Physical Geography), Home Science, Psychology and Statistics for Economics; standard textbooks for electronics and statistics.
