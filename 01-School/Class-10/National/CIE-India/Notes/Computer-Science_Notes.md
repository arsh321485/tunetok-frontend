---
notes_for: school|CIE-India|Class-10
board: CIE-India
level: Class 10 (Secondary) - IGCSE examination year
subject: Computer Science (0478)
textbook: Cambridge IGCSE Computer Science coursebooks (Hodder / CUP)
session: 2026-27
units_covered: 13
mnemonic_count: 19
last_written: 2026-10-07
---

# CIE-India Class 10 — Computer Science (0478): Complete Study Notes

*Based on the syllabus in `../CIE-India_Class-10.md` (section 3.7) · Endorsed texts: Cambridge IGCSE Computer Science coursebooks (Hodder / CUP)*

## How to use these notes

The parent syllabus gives the two papers and their scope lists, not a sub-topic table. These notes therefore turn each named content area into a `## Unit` and each named scope item into a `###` sub-topic, in syllabus order (Paper 1 topics, then Paper 2 topics). Each sub-topic gives definition, key facts, rules, a worked example, common errors and, where there is a list or sequence, a memory trigger marked 🧠. All mnemonics are collected in the master list at the end. Pseudocode follows the Cambridge IGCSE style (assignment arrow, `ENDIF`, `ENDWHILE`, and so on).

> ⚠️ Unverified — the parent file gives only paper-level scope, so the detailed sub-topic wording below follows the widely used Cambridge IGCSE 0478 topic structure from memory; check against the current official syllabus PDF before relying on any single bullet.

---

## Unit 0 — Exam structure

### 0.1 The two papers

**Definition.** Computer Science 0478 is assessed by two written papers, each worth 50%.

**Key facts**
1. Paper 1 Computer Systems: 1 h 45 min, 75 marks, 50%.
2. Paper 2 Algorithms, Programming and Logic: 1 h 45 min, 75 marks, 50%.
3. Paper 1 covers data representation, data transmission, hardware, software, the internet and its uses, automated and emerging technologies, and security (Units 1–7 here).
4. Paper 2 covers algorithm design and problem-solving, pseudocode and flowcharts, programming concepts, databases and Boolean logic (Units 8–12 here).
5. Grades are A*–G; U is unclassified.

**Worked example.** Time plan for a 75-mark, 105-minute paper: 105 ÷ 75 = 1.4 minutes per mark, so a 6-mark question deserves about 8 minutes.

**Common errors.** Spending too long on the early short questions; writing "it is faster" without saying why.

---

## Unit 1 — Data representation

### 1.1 Number systems: binary, denary, hexadecimal

**Definition.** A **number system** is a way of writing numbers using a fixed base: denary is base 10, **binary** base 2, **hexadecimal** base 16.

**Key facts**
1. Binary place values (8 bit): 128, 64, 32, 16, 8, 4, 2, 1.
2. Hex digits: 0–9 then A=10, B=11, C=12, D=13, E=14, F=15.
3. One hex digit = 4 bits, so hex is a short, less error-prone form of binary.
4. Hex is used for colour codes, MAC addresses, memory addresses and error codes.

**Rules.** To convert hex to binary, convert each digit to a 4-bit group. To convert denary to binary, subtract place values from the left.

**Worked example.** Convert 181 to binary and hex. 181 = 128 + 32 + 16 + 4 + 1 → 1011 0101. Groups: 1011 = B, 0101 = 5, so hex = B5.

**Common errors.** Reading hex "B5" as 11 and 5 added; forgetting leading zeros in a nibble.

> **🧠 Mnemonic — binary place values**
> **"Double it, from one"**
> 1 — 2 — 4 — 8 — 16 — 32 — 64 — 128
> *Why it sticks:* each place is double the one before; build it from the right in five seconds.

### 1.2 Binary addition, overflow and logical shifts

**Definition.** **Overflow** occurs when the result of an addition needs more bits than are available. A **logical shift** moves every bit left or right, filling gaps with 0.

**Key facts**
1. 0+0=0; 0+1=1; 1+1=10 (write 0 carry 1); 1+1+1=11 (write 1 carry 1).
2. In an 8-bit register, a carry out of the left-hand bit is an overflow error.
3. Left shift by n multiplies by 2^n; right shift by n divides by 2^n (integer part).
4. Bits shifted out are lost, which can make the result wrong.

**Worked example.** 0110 1100 + 0101 0110: 108 + 86 = 194 = 1100 0010 (no overflow in 8 bits since 194 < 256). Shift 0000 0110 left by 2 → 0001 1000: 6 × 4 = 24.

**Common errors.** Shifting a 1 off the end and still claiming the multiplication is correct; carrying wrongly in the 1+1+1 case.

> **🧠 Mnemonic — binary addition carries**
> **"One-one is ten"**
> 1+1 — write 0, carry 1
> 1+1+1 — write 1, carry 1
> *Why it sticks:* "ten" in binary is two, the same way 9+1 carries in denary.

### 1.3 Text, sound and images

**Definition.** Text is stored as a **character set** code; sound as **samples**; images as a grid of **pixels**.

**Key facts**
1. ASCII uses 7 bits (128 characters), extended ASCII 8 bits; Unicode uses up to 32 bits and covers world scripts.
2. Sound: **sample rate** (Hz) is samples per second; **sample resolution** (bit depth) is bits per sample. Higher values give better quality and larger files.
3. Images: **resolution** is the pixel count (width × height); **colour depth** is bits per pixel.
4. Metadata (dimensions, depth, date) is stored with the file.

**Rules / formulas**
- Image size (bits) = width × height × colour depth.
- Sound size (bits) = sample rate × sample resolution × length in seconds.
- Divide by 8 for bytes, then by 1024 for KiB.

**Worked example.** 800 × 600 image, 24-bit colour: 800 × 600 × 24 = 11 520 000 bits = 1 440 000 bytes ≈ 1406 KiB.

**Common errors.** Forgetting to convert bits to bytes; using 1000 instead of 1024 for KiB; saying "more pixels" without stating bigger file.

### 1.4 Data storage units and compression

**Definition.** **Compression** reduces file size. **Lossy** removes data permanently; **lossless** allows exact reconstruction.

**Key facts**
1. Units: bit, nibble (4 bits), byte (8), kibibyte KiB (1024 B), mebibyte MiB, gibibyte GiB, tebibyte TiB, pebibyte PiB (each step ×1024).
2. Lossy examples: JPEG, MP3 (reduce resolution or remove inaudible data).
3. Lossless example: **run-length encoding** (RLE) stores a value and a repeat count; also PNG, FLAC.
4. Compression helps storage and faster transmission.

**Worked example.** RLE for AAAABBBCC → (4,A)(3,B)(2,C): 9 characters become 3 pairs.

**Common errors.** Saying lossless "does not reduce size at all"; saying lossy can be undone.

> **🧠 Mnemonic — storage units in order**
> **"Big Nuns Bake Kind Muffins, Giving Tasty Pastries"**
> Bit, Nibble, Byte, Kibibyte, Mebibyte, Gibibyte, Tebibyte, Pebibyte
> *Why it sticks:* a baking story climbs the ladder; each step is ×1024 after the byte.

---

## Unit 2 — Data transmission

### 2.1 Packets and packet switching

**Definition.** Data is split into **packets**, each sent separately and reassembled at the destination.

**Key facts**
1. A packet has a **header** (destination and source IP address, packet number, how many in total), a **payload** (the data) and a **trailer** (error check).
2. Packets may take different routes via routers and can arrive out of order; the packet number allows reordering.
3. Routers read the header and choose the next hop.

**Worked example.** A 3 MiB file is cut into packets numbered 1–N. If packet 17 is missing, the receiver asks for it again.

**Common errors.** Saying the whole message follows one route; forgetting packets are reassembled.

### 2.2 Methods of data transmission

**Definition.** Methods differ by direction, bits per transfer, and medium.

**Key facts**
1. **Simplex**: one direction only. **Half-duplex**: both directions, not at once. **Full-duplex**: both at once.
2. **Serial**: one bit at a time on one wire; **parallel**: several bits at once on several wires.
3. Serial suits long distances, avoids skew, and is used by USB; parallel suits short, fast links but suffers skew (bits arriving out of step).
4. **USB** is serial; it is universal, supports plug-and-play and detects errors, but has a cable-length limit and limited speed versus some interfaces.

**Worked example.** Walkie-talkie = half-duplex; telephone call = full-duplex; TV broadcast = simplex.

**Common errors.** Saying parallel is "always faster"; mixing up half- and full-duplex.

### 2.3 Error detection: parity, checksum, echo, ARQ

**Definition.** **Error detection** finds data corrupted during transmission.

**Key facts**
1. **Parity check**: an extra parity bit makes the count of 1s even (even parity) or odd; fails if two bits flip. **Parity block** (rows and columns) can locate a single error.
2. **Checksum**: a value calculated from the data is sent with it; the receiver recalculates and compares.
3. **Echo check**: receiver sends data back; sender compares. A mismatch may be an error in either direction.
4. **Check digit**: extra digit in a code (for example ISBN or barcode) detecting entry errors.
5. **Automatic repeat query (ARQ)**: receiver sends a positive acknowledgement for good data or a negative one for errors; a **timeout** triggers re-sending.

**Worked example.** Even parity for 1011001: it has four 1s, so parity bit 0. If it arrives 1011101 + 0, there are five 1s, so an error is detected.

**Common errors.** Saying parity corrects errors; forgetting that even number of flipped bits goes unnoticed.

> **🧠 Mnemonic — error-detection methods**
> **"PEC-CA"** ("Peck, see?")
> P — Parity check
> E — Echo check
> C — Checksum
> C — Check digit
> A — ARQ
> *Why it sticks:* a bird pecking at data checks every grain.

### 2.4 Encryption in transmission

**Definition.** **Encryption** scrambles **plaintext** into **ciphertext** using an algorithm and a key.

**Key facts**
1. **Symmetric**: one shared key; fast but the key must be shared safely.
2. **Asymmetric**: a public key encrypts, a private key decrypts; solves the key-sharing problem, slower.
3. Encryption does not stop interception; it makes intercepted data unreadable.

**Worked example.** Caesar shift 3: "CAT" → "FDW" (plaintext to ciphertext).

**Common errors.** Saying encryption prevents hacking; mixing up which key decrypts.

---

## Unit 3 — Hardware

### 3.1 The CPU and the fetch–decode–execute cycle

**Definition.** The **central processing unit** (CPU) carries out program instructions. The **fetch–decode–execute** cycle is the repeated process of getting, understanding and doing each instruction.

**Key facts**
1. Von Neumann: instructions and data share memory.
2. **Components**: ALU (arithmetic and logic), CU (control unit, directs and decodes), registers (PC, MAR, MDR, CIR, ACC), buses (address, data, control).
3. **PC** holds the address of the next instruction; **MAR** the address being accessed; **MDR** the data fetched; **CIR** the instruction being decoded; **ACC** the ALU results.
4. Performance depends on **clock speed**, number of **cores** and **cache** size.
5. An **instruction set** is the list of commands the CPU understands.

**Rules.** Fetch: address from PC to MAR; data from memory to MDR; MDR to CIR; PC incremented. Decode: CU interprets CIR. Execute: carried out, possibly by the ALU.

**Worked example.** PC = 100 → MAR = 100 → instruction copied to MDR → CIR → PC = 101.

**Common errors.** Saying PC holds the current instruction; claiming more cores always means a faster program.

> **🧠 Mnemonic — fetch-decode-execute registers in order**
> **P-M-M-C-A** ("Please Make My Chai Awesome")
> P — PC (next address)
> M — MAR (address sent)
> M — MDR (data returned)
> C — CIR (instruction held)
> A — ACC (result kept)
> *Why it sticks:* a family outing follows the data's journey in order.

### 3.2 Embedded systems

**Definition.** An **embedded system** is a computer built into a device to do a dedicated function.

**Key facts**
1. Examples: washing machine, digital camera, central heating controller, car engine management.
2. Usually fixed program, small, low power; a general-purpose computer is multi-purpose.

**Common errors.** Calling a smartphone an embedded system without qualification.

### 3.3 Primary storage, secondary storage and memory

**Definition.** **Primary storage** is directly accessed by the CPU (RAM, ROM, cache). **Secondary storage** is non-volatile, not directly accessed.

**Key facts**
1. **RAM**: volatile, read/write, holds running programs. **ROM**: non-volatile, read-only, holds the bootstrap/BIOS.
2. **Cache**: small, fast memory between CPU and RAM.
3. **Virtual memory**: part of secondary storage used as RAM when RAM is full; slower.
4. Secondary: **magnetic** (HDD), **solid state** (flash, SSD, USB), **optical** (CD, DVD, Blu-ray).
5. Solid state has no moving parts, is faster, silent and robust, but costs more per GB.
6. **Cloud storage** is remote storage via the internet (access anywhere, needs connection, security concerns).

**Worked example.** Computer has 4 GiB RAM and opens many apps: virtual memory swaps pages to the disk, causing slowdown ("thrashing").

**Common errors.** Calling virtual memory "extra RAM chips"; saying ROM can be written by users.

> **🧠 Mnemonic — memory vs storage**
> **"RAM runs, ROM remembers"**
> RAM — Running programs, volatile
> ROM — Remembers boot instructions, non-volatile
> *Why it sticks:* the R-words tell the job.

### 3.4 Input and output devices, and sensors

**Definition.** **Input devices** feed data in; **output devices** present results; **sensors** measure physical quantities.

**Key facts**
1. Input: keyboard, mouse, touch screen, scanner, microphone, camera, barcode and QR readers.
2. Output: monitor (LCD/LED), printers (inkjet, laser, 3D), speakers, actuators, projector.
3. Sensors: temperature, pressure, light, sound, moisture, infrared, magnetic field, pH, motion.
4. Sensors give **analogue** signals, converted by an **ADC** before processing; actuators need a **DAC**.

**Worked example.** Greenhouse: moisture sensor → ADC → microprocessor compares with stored value → actuator opens a sprinkler valve.

**Common errors.** Calling a touch screen only an output device (it is both); forgetting the ADC.

### 3.5 Network hardware, IP and MAC addresses

**Definition.** A **NIC** connects a device to a network; a **router** forwards packets between networks; **IP address** identifies a device on a network; **MAC address** is the hardware identifier.

**Key facts**
1. **MAC**: 48 bits, six hex pairs (for example 00:1A:2B:3C:4D:5E), set by manufacturer, first half identifies the manufacturer.
2. **IPv4**: 32 bits, four denary numbers 0–255; **IPv6**: 128 bits, hex. IPs may be **static** or **dynamic**.
3. IPs are **public** (internet) or **private** (local).
4. Switch directs frames inside a LAN; router joins networks and assigns local addresses.

**Worked example.** 192.168.1.20 is private; 300.1.1.1 is invalid since 300 > 255.

**Common errors.** Saying MAC changes with the network; stating IPv4 has 4 bytes without saying 32 bits.

---

## Unit 4 — Software

### 4.1 System software and application software

**Definition.** **System software** manages the computer and provides a platform; **application software** performs tasks for the user.

**Key facts**
1. System software: operating system, utility programs, device drivers, firmware/BIOS.
2. Application: word processor, spreadsheet, browser, games, database.
3. A **device driver** lets the OS communicate with hardware.

**Common errors.** Listing a browser as system software.

### 4.2 The operating system and utility software

**Definition.** The **operating system (OS)** manages hardware, software and users.

**Key facts**
1. Functions: memory management, **multitasking**, file management, user accounts and security, peripheral management through drivers, interrupt handling, provides the **user interface** (GUI, command line).
2. **Utility software**: antivirus, defragmenter, disk formatting, backup, compression, disk cleanup, file manager.
3. An **interrupt** is a signal to the CPU that something needs attention; the CPU saves its place, runs an **interrupt service routine (ISR)**, then resumes.

**Worked example.** Key pressed → interrupt → ISR reads the key → CPU resumes the previous program.

**Common errors.** Saying the OS is part of the hardware; omitting "then resumes" from the interrupt answer.

> **🧠 Mnemonic — functions of the OS**
> **"MUSIC-F"**: Memory, User accounts, Security, Interrupts, Controlling peripherals (drivers), File management
> M — Memory management
> U — User interface
> S — Security
> I — Interrupt handling
> C — Controlling devices (drivers) and multitasking
> *Why it sticks:* "music" plays in the background while many tasks run.

### 4.3 Programming languages: high-level, low-level, translators

**Definition.** **High-level** languages are portable and human-readable; **low-level** languages (assembly, machine code) are tied to the CPU.

**Key facts**
1. **Machine code** is binary and runs directly; **assembly** uses mnemonics and an **assembler**.
2. A **compiler** translates the whole program into object code before running (fast to run, source not needed again, errors listed after). An **interpreter** translates and runs one statement at a time (easy debugging, stops at the first error, slower to run).
3. Low-level suits hardware control and small memory; high-level suits fast development.

**Worked example.** Developer tests often: interpreter; releases to customers without source code: compiler.

**Common errors.** Saying compilers translate line by line.

### 4.4 Integrated development environment (IDE)

**Definition.** An **IDE** is software with tools to write, test and debug code.

**Key facts**
1. Code editor, **auto-completion**, **syntax highlighting**, **error diagnostics**, **debugger** with breakpoints and single-stepping, **run-time** translator, **pretty printing**.
2. Tools show variable values and trace execution.

---

## Unit 5 — The internet and its uses

### 5.1 The internet, the World Wide Web and URLs

**Definition.** The **internet** is a global network of networks; the **World Wide Web (WWW)** is the collection of web pages accessed over it using HTTP/HTTPS.

**Key facts**
1. A **URL** has protocol, domain name and path (for example https://www.example.com/page).
2. A **DNS** server turns a domain name into an IP address.
3. A **web browser** requests pages, renders **HTML** and runs scripts; pages come from **web servers**.
4. **Cookies** are small files storing user data: **session** cookies end when the browser closes; **persistent** cookies stay and remember preferences or logins.
5. **IP, HTTP, HTTPS, FTP, SMTP** are protocols; HTTPS uses TLS encryption.

**Worked example.** Typing www.school.org: browser asks DNS → IP returned → request to web server → HTML returned and rendered.

**Common errors.** Saying the internet and the web are identical; saying a URL is the IP address.

> **🧠 Mnemonic — loading a web page**
> **"Browse, Look up, Request, Render"**
> B — Browser reads the URL
> L — DNS looks up the IP address
> R — Request sent to the web server
> R — Response rendered on screen
> *Why it sticks:* four verbs in the order they happen.

### 5.2 Digital currency and blockchain

**Definition.** **Digital currency** exists only electronically; **cryptocurrency** uses cryptography. A **blockchain** is a shared ledger of blocks linked by hashes.

**Key facts**
1. Each block holds transactions, a time stamp, its own hash and the previous block's hash; changing one block breaks the chain.
2. The ledger is held by many computers (decentralised), reducing single-point tampering.
3. Digital currency can be traced on the ledger yet is not backed by a government (for most cryptocurrencies) and may be volatile.

**Common errors.** Saying blockchain data is stored on one central server.

### 5.3 Cyber security threats — see Unit 7 for full detail

**Definition.** Internet use exposes users to threats described in Unit 7 (malware, phishing, pharming, DDoS and others).

**Key facts**
1. Threats arrive by email, downloads, websites or the network.
2. Protection: firewalls, antivirus, strong passwords and updates.

---

## Unit 6 — Automated and emerging technologies

### 6.1 Automated systems

**Definition.** An **automated system** works with little or no human intervention using sensors, a microprocessor and actuators.

**Key facts**
1. Examples: robots in factories, **self-driving vehicles**, smart homes, **drones**, automatic irrigation.
2. Advantages: runs 24/7, consistent, safe in hazardous places. Disadvantages: job losses, high cost, failures, needs maintenance.
3. Control loop: sensor → ADC → processor → DAC → actuator, with **feedback**.

**Worked example.** Self-driving car: cameras and LIDAR give input; the processor decides; the actuators steer and brake.

**Common errors.** Saying automation never needs humans.

### 6.2 Robotics

**Definition.** A **robot** is a programmable machine that performs physical tasks.

**Key facts**
1. Parts: mechanical structure, sensors, actuators/motors, a microprocessor and a program.
2. Uses: manufacturing, surgery, exploration, warehouses.
3. Advantages: accurate, tireless, works in danger. Disadvantages: cost, job loss, limited judgement.

### 6.3 Artificial intelligence (AI)

**Definition.** **AI** is a computer system carrying out tasks that normally need human intelligence.

**Key facts**
1. Components: **knowledge base**, **rules base**, **inference engine**, interface (expert system).
2. **Machine learning** improves performance from data without being explicitly programmed for each case.
3. Uses: speech recognition, recommendation, medical diagnosis, language translation.
4. Concerns: bias in data, privacy, accountability, job impact.

**Common errors.** Saying AI "thinks like a human"; mixing up machine learning with a normal program.

> **🧠 Mnemonic — parts of an expert system**
> **"KRIB"** ("Knowledge, Rules, Inference, Box of interface")
> K — Knowledge base
> R — Rules base
> I — Inference engine
> B — user-interface "Box" (interface)
> *Why it sticks:* a crib sheet is where facts and rules are looked up.

### 6.4 Extended reality: virtual and augmented reality

**Definition.** **VR** replaces the real world with a simulated one; **AR** overlays digital items on the real view.

**Key facts**
1. VR uses headset, motion sensors and controllers; AR uses a phone camera or glasses.
2. Uses: training, gaming, design, education, surgery rehearsal; AR in navigation and measuring.

---

## Unit 7 — Security

### 7.1 Threats: malware, phishing, pharming, hacking, DDoS, social engineering

**Definition.** A **security threat** is anything that may harm data or systems.

**Key facts**
1. **Malware**: virus (attaches to a file and replicates when run), worm (self-spreads through networks), **trojan** (disguised as legit software), spyware (records activity), ransomware (encrypts data for payment), adware.
2. **Phishing**: fake emails leading to fake sites. **Pharming**: malicious code redirects a genuine URL to a fake site.
3. **Hacking**: unauthorised access. **DoS/DDoS**: flooding a server with requests.
4. **Brute force** tries many password combinations; **data interception** (packet sniffing) reads data on a network; **SQL injection** puts SQL into input fields.
5. **Social engineering**: tricking people (shoulder surfing, pretexting).

**Worked example.** An email "your bank account is locked, click here" is phishing; a browser typed with the right address landing on a fake page suggests pharming.

**Common errors.** Mixing phishing (user is lured) with pharming (user is redirected silently).

> **🧠 Mnemonic — types of malware**
> **"V-W-T-S-R-A"** ("Very Wicked Trolls Steal Real Assets")
> V — Virus
> W — Worm
> T — Trojan
> S — Spyware
> R — Ransomware
> A — Adware
> *Why it sticks:* a troll story about thieves.

### 7.2 Protection: passwords, firewalls, authentication, encryption, antivirus

**Definition.** **Protection** methods reduce risk or damage.

**Key facts**
1. **Strong passwords** (long, mixed, regularly changed), **biometrics** (fingerprint, face), **two-factor authentication (2FA)**, **CAPTCHA**.
2. **Firewall** monitors incoming and outgoing traffic against rules.
3. **Antivirus** scans and quarantines; **software updates** close vulnerabilities; **proxy server** filters and hides internal IPs.
4. **Encryption** protects stored and sent data; **SSL/TLS** secures websites (padlock, https).
5. **Backups** and **access rights** limit damage; **anti-spyware**.

**Worked example.** Online banking: password plus a one-time code to the phone = 2FA.

**Common errors.** Saying a firewall removes viruses; saying antivirus stops hacking.

> **🧠 Mnemonic — ways to protect data**
> **F-A-E-P-B** ("Fab, Be Safe")
> F — Firewall
> A — Antivirus / anti-spyware
> E — Encryption
> P — Passwords and 2FA
> B — Backups
> *Why it sticks:* five letters, one per layer of defence.

### 7.3 Ethics, copyright and licensing

**Definition.** **Ethics** is acting morally; **copyright** gives the owner the legal right to control copying.

**Key facts**
1. Licences: **commercial** (paid), **shareware** (try first), **freeware** (free, source closed), **open source** (source available to modify), **free software** (freedom to modify and share).
2. Plagiarism is passing off another's work as your own.
3. Personal data must be handled lawfully (data protection laws vary by country).

> ⚠️ Unverified — exact licence wording and data-protection law cited in Cambridge papers may differ; treat the licence classification above as a revision guide.

---

## Unit 8 — Algorithm design and problem-solving

### 8.1 Computational thinking and decomposition

**Definition.** **Computational thinking** solves problems using **decomposition** (breaking down), **pattern recognition** and **abstraction** (ignoring unneeded detail).

**Key facts**
1. Decomposition gives inputs, processes, outputs and storage.
2. Abstraction keeps only what matters (a map hides trees).
3. **Algorithm**: a step-by-step set of instructions that solves a problem.

**Common errors.** Writing code before the problem is decomposed.

> **🧠 Mnemonic — program development life cycle**
> **"A-D-C-T"** ("A Dog Can Trot")
> A — Analysis
> D — Design
> C — Coding
> T — Testing
> *Why it sticks:* four short words, same order as the stages.

### 8.2 Standard algorithms: searching and sorting

**Definition.** **Linear search** checks each item in turn; **binary search** repeatedly halves a **sorted** list; **bubble sort** swaps adjacent items out of order.

**Key facts**
1. Linear search works on unsorted data, but is slow for large lists.
2. Binary search needs sorted data; each step compares with the middle.
3. Bubble sort passes through until no swap occurs.
4. **Totalling**, **counting**, finding **maximum/minimum/average** are standard loops.

**Worked example.** Bubble sort [4, 2, 5, 1]: pass 1 → [2,4,1,5]; pass 2 → [2,1,4,5]; pass 3 → [1,2,4,5]; pass 4 no swaps → done.

Binary search 7 in [1,3,5,7,9]: middle 5 < 7 → right half [7,9]; middle 7 found.

**Common errors.** Using binary search on unsorted data; stopping bubble sort after one pass.

### 8.3 Trace tables, testing and errors

**Definition.** A **trace table** records variable values as an algorithm runs.

**Key facts**
1. Test data types: **normal**, **abnormal** (invalid), **extreme** (limits of valid), **boundary** (limit and the first invalid value).
2. Errors: **syntax**, **logic**, **run-time**.
3. **Validation** checks data is reasonable: range, length, type, presence, format, check digit. **Verification** checks data was entered correctly: double entry, visual check.

**Worked example.** Validation range 1–10: normal 5; extreme 1 and 10; boundary 10 and 11; abnormal "abc" or -3.

**Common errors.** Saying validation proves the data is correct.

> **🧠 Mnemonic — test data**
> **"N-A-E-B"** ("Never Ask Early Birds")
> N — Normal
> A — Abnormal
> E — Extreme
> B — Boundary
> *Why it sticks:* the four letters mirror a nonsense sentence.

---

## Unit 9 — Pseudocode and flowcharts

### 9.1 Flowchart symbols

**Definition.** A **flowchart** shows an algorithm with standard shapes.

**Key facts**
1. **Terminator** (rounded rectangle): START/END. **Process** (rectangle). **Decision** (diamond): Yes/No branches. **Input/Output** (parallelogram). **Subroutine** (rectangle with double side bars). **Arrows** show flow.

**Common errors.** Using a rectangle for decisions; leaving a diamond branch unlabelled.

> **🧠 Mnemonic — flowchart shapes**
> **"Round Starts, Rectangle Runs, Diamond Decides, Parallelogram Passes data"**
> Round — Start/End
> Rectangle — Process
> Diamond — Decision
> Parallelogram — Input/Output
> *Why it sticks:* each shape's first word gives its job.

### 9.2 Pseudocode conventions

**Definition.** **Pseudocode** is structured, language-neutral program text.

**Key facts**
1. Assignment uses `←`; comparison `=`, `<>`, `<`, `>`, `<=`, `>=`.
2. Keywords are uppercase: `INPUT`, `OUTPUT`, `IF…THEN…ELSE…ENDIF`, `WHILE…DO…ENDWHILE`, `FOR…TO…NEXT`, `REPEAT…UNTIL`, `CASE OF…ENDCASE`.
3. Indent loops and selections.

**Worked example.**
```
DECLARE Total : INTEGER
DECLARE Num : INTEGER
Total ← 0
FOR Count ← 1 TO 3
   INPUT Num
   Total ← Total + Num
NEXT Count
OUTPUT "Average = ", Total / 3
```
This inputs three numbers and prints their average.

**Common errors.** Using `=` for assignment; no `ENDIF`.

---

## Unit 10 — Programming concepts

### 10.1 Variables, constants and data types

**Definition.** A **variable** stores a value that may change; a **constant** is fixed during execution.

**Key facts**
1. Data types: `INTEGER`, `REAL`, `CHAR`, `STRING`, `BOOLEAN`.
2. Use meaningful identifiers. `CONSTANT Pi ← 3.142`.
3. Casting: `INT(x)`, `STRING`, `CHAR`.

**Common errors.** Storing a phone number as INTEGER (leading 0 lost); mixing types.

> **🧠 Mnemonic — basic data types**
> **"I Really Cherish Sweet Biscuits"**
> I — Integer
> R — Real
> C — Char
> S — String
> B — Boolean
> *Why it sticks:* a sweet-lover sentence in order.

### 10.2 Sequence, selection and iteration

**Definition.** Programs combine **sequence** (in order), **selection** (decide), **iteration** (repeat).

**Key facts**
1. `IF…THEN…ELSE…ENDIF`; `CASE OF…OTHERWISE…ENDCASE`.
2. `FOR` count-controlled; `WHILE` pre-condition (may run zero times); `REPEAT…UNTIL` post-condition (runs at least once).

**Worked example.**
```
INPUT Mark
IF Mark >= 50 THEN
   OUTPUT "Pass"
ELSE
   OUTPUT "Fail"
ENDIF
```

**Common errors.** Infinite WHILE loop; mixing `UNTIL` and `WHILE` conditions.

> **🧠 Mnemonic — loop types**
> **"For counts, While waits first, Repeat runs once"**
> For — count-controlled
> While — test before; may never run
> Repeat — test after; always runs once
> *Why it sticks:* three verbs for three loops.

### 10.3 Operators and library routines

**Definition.** **Operators** act on values; **library routines** are pre-written functions.

**Key facts**
1. Arithmetic: `+ - * / ^`; `DIV` integer division; `MOD` remainder. Logical: `AND`, `OR`, `NOT`.
2. Routines: `ROUND(x, n)`, `RANDOM()`, `LENGTH`, `LCASE`, `UCASE`, `SUBSTRING`.
3. String handling: concatenation `&`.

**Worked example.** 17 DIV 5 = 3; 17 MOD 5 = 2; testing even numbers: `IF Num MOD 2 = 0`.

**Common errors.** Confusing DIV and MOD.

### 10.4 Arrays

**Definition.** An **array** is an ordered set of elements of one type, with a shared name and an **index**.

**Key facts**
1. One-dimensional `DECLARE Names : ARRAY[1:5] OF STRING`; two-dimensional `ARRAY[1:3, 1:4] OF INTEGER`.
2. Loops fill and read arrays.

**Worked example.**
```
FOR i ← 1 TO 5
   INPUT Scores[i]
NEXT i
```

**Common errors.** Going outside the bounds; mixing up the index and the value.

### 10.5 Procedures and functions

**Definition.** A **procedure** performs a task; a **function** performs a task and **returns** one value.

**Key facts**
1. Parameters pass values in; **local** variables exist only inside the subroutine; **global** variables are visible everywhere.
2. Benefits: reuse, shorter code, easier testing, teamwork.

**Worked example.**
```
FUNCTION Square(Num : INTEGER) RETURNS INTEGER
   RETURN Num * Num
ENDFUNCTION

PROCEDURE Greet(Name : STRING)
   OUTPUT "Hello ", Name
ENDPROCEDURE

CALL Greet("Asha")
OUTPUT Square(4)
```

**Common errors.** Forgetting `RETURN`; using a procedure inside an expression.

> **🧠 Mnemonic — procedure versus function**
> **"Functions Return, Procedures Perform"**
> Function — returns a value
> Procedure — performs and returns nothing
> *Why it sticks:* the same alliteration gives the difference.

### 10.6 File handling

**Definition.** **File handling** reads and writes text files so data persists.

**Key facts**
1. `OPENFILE "data.txt" FOR WRITE|READ|APPEND`; `WRITEFILE`; `READFILE`; `CLOSEFILE`; `EOF()` tests end of file.
2. `WRITE` replaces content; `APPEND` adds.

**Worked example.**
```
OPENFILE "scores.txt" FOR READ
WHILE NOT EOF("scores.txt") DO
   READFILE "scores.txt", Line
   OUTPUT Line
ENDWHILE
CLOSEFILE "scores.txt"
```

**Common errors.** Not closing; opening for WRITE and losing old data.

---

## Unit 11 — Databases

### 11.1 Tables, fields, records and keys

**Definition.** A **database** is an organised collection of data. A **table** has **records** (rows) and **fields** (columns). A **primary key** uniquely identifies each record.

**Key facts**
1. Data types: text, integer, real, Boolean, date/time.
2. Primary key values are unique and never empty.
3. A single table is a **flat file**; this course uses single-table databases.

**Common errors.** Choosing "name" as a primary key (not unique).

### 11.2 SQL queries

**Definition.** **SQL** is a language used to query a database.

**Key facts**
1. `SELECT field(s) FROM table WHERE condition ORDER BY field ASC|DESC;`
2. `SUM`, `COUNT` aggregate functions.
3. Operators `=`, `<>`, `<`, `>`, `LIKE`, `AND`, `OR`; `*` selects all fields.
4. Text values are in quotes.

**Worked example.** Table `Student(ID, Name, Class, Mark)`. List names of Class "10A" students with Mark above 70, highest first:
```
SELECT Name, Mark
FROM Student
WHERE Class = "10A" AND Mark > 70
ORDER BY Mark DESC;
SELECT COUNT(*) FROM Student WHERE Class = "10A";
```

**Common errors.** Missing semicolon; using `==`.

> **🧠 Mnemonic — order of SQL clauses**
> **"Some Friends Whisper Oddly"**
> S — SELECT
> F — FROM
> W — WHERE
> O — ORDER BY
> *Why it sticks:* the initials give the fixed clause order.

---

## Unit 12 — Boolean logic

### 12.1 Logic gates

**Definition.** A **logic gate** outputs a 1 or 0 from inputs.

**Key facts**
1. **NOT** inverts. **AND** gives 1 only if both inputs are 1. **OR** gives 1 if either is 1. **NAND** = NOT AND. **NOR** = NOT OR. **XOR** gives 1 if inputs differ.
2. Expression `X = (A AND B) OR NOT C`.

**Common errors.** Mistaking the XOR symbol for OR.

> **🧠 Mnemonic — gate outputs**
> **"AND all, OR any, XOR differ"**
> AND — 1 only when all inputs are 1
> OR — 1 when any is 1
> XOR — 1 when inputs differ
> *Why it sticks:* three phrases cover three gates; N- versions flip the answer.

### 12.2 Truth tables

**Definition.** A **truth table** lists all input combinations and the output.

**Key facts**
1. n inputs give 2^n rows.
2. Work gate by gate, adding intermediate columns.

**Worked example.** `X = (A AND B) OR C`.

| A | B | C | A AND B | X |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 1 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 1 |

**Common errors.** Missing rows; not counting in binary order.

### 12.3 Logic circuits and expressions

**Definition.** A **logic circuit** combines gates; its behaviour is written as a logic expression.

**Key facts**
1. Read circuits from inputs to output, writing each gate's expression.
2. Practical use: alarms, lock systems, and conditions in programs.

**Worked example.** A safe opens (S=1) if the key is turned (K=1) AND NOT the alarm (A=1): `S = K AND (NOT A)`.

**Common errors.** Forgetting brackets; losing the NOT bubble.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Binary place values | Double it, from one | 1, 2, 4, 8, 16, 32, 64, 128 |
| 2 | Binary addition carries | One-one is ten | 1+1 = 0 carry 1; 1+1+1 = 1 carry 1 |
| 3 | Storage units | Big Nuns Bake Kind Muffins, Giving Tasty Pastries | Bit, Nibble, Byte, Kibibyte, Mebibyte, Gibibyte, Tebibyte, Pebibyte |
| 4 | Error detection | PEC-CA | Parity, Echo, Checksum, Check digit, ARQ |
| 5 | CPU registers | P-M-M-C-A | PC, MAR, MDR, CIR, ACC |
| 6 | Memory vs storage | RAM runs, ROM remembers | RAM running programs (volatile); ROM boot (non-volatile) |
| 7 | OS functions | MUSIC-F | Memory, User interface, Security, Interrupts, Controlling devices, File management |
| 8 | Loading a web page | Browse, Look up, Request, Render | Browser reads URL, DNS lookup, request, render |
| 9 | Expert system parts | KRIB | Knowledge base, Rules base, Inference engine, Box/interface |
| 10 | Malware types | V-W-T-S-R-A | Virus, Worm, Trojan, Spyware, Ransomware, Adware |
| 11 | Protection | F-A-E-P-B | Firewall, Antivirus, Encryption, Passwords/2FA, Backups |
| 12 | Development life cycle | A-D-C-T | Analysis, Design, Coding, Testing |
| 13 | Test data | N-A-E-B | Normal, Abnormal, Extreme, Boundary |
| 14 | Flowchart shapes | Round Starts, Rectangle Runs... | Terminator, Process, Decision, I/O |
| 15 | Data types | I Really Cherish Sweet Biscuits | Integer, Real, Char, String, Boolean |
| 16 | Loops | For counts, While waits first, Repeat runs once | Count-controlled, pre-condition, post-condition |
| 17 | Procedure vs function | Functions Return, Procedures Perform | Function returns value; procedure does not |
| 18 | SQL clause order | Some Friends Whisper Oddly | SELECT, FROM, WHERE, ORDER BY |
| 19 | Gate outputs | AND all, OR any, XOR differ | Output rules |

---

## Sources

- Parent syllabus: `01-School/Class-10/National/CIE-India/CIE-India_Class-10.md` (section 3.7).
- Cambridge IGCSE Computer Science 0478 syllabus and pseudocode guide (Cambridge International) — referenced from memory; see the unverified notes above.
- Cambridge IGCSE Computer Science coursebooks (Hodder / CUP).
