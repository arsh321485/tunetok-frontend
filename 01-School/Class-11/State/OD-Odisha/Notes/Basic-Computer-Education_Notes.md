---
notes_for: school|OD|Class-11|Commerce
also_used_by: school|OD|Class-11|Humanities-Arts, school|OD|Class-11|Science-PCB, school|OD|Class-11|Science-PCM
board: CHSE Odisha
level: Class 11 (+2 First Year, compulsory Basic Foundation subject)
subject: Basic Computer Education
textbook: Prescribed Basic Computer Education text of the Council (OSBTPP, Bhubaneswar); syllabus in OD_Class-11_Commerce.md section 3.8
session: 2026-27
units_covered: 3
mnemonic_count: 29
last_written: 2026-10-12
---

# Odisha Class 11 (+2) — Basic Computer Education: Complete Study Notes
*Based on the syllabus in `../OD_Class-11_Commerce.md` section 3.8 (shared by the Humanities-Arts, Science-PCB and Science-PCM streams) · Textbook: Council-prescribed Basic Computer Education text*

## How to use these notes
Theory carries 50 marks in Class XI (practical 50 marks in Class XII). The syllabus has three units: I Computer Fundamentals, II Operating Systems and MS-Office, III Internet and Computer Security. Each unit is a `##` section; every named sub-topic has its own `###` with Definition, Key facts, Rules, Worked example (where applicable), Common errors and a mnemonic (boxed) wherever there is a list or sequence. Version-specific menu names (MS-Office 2003 vs 2007+) differ; the syllabus is generic, so both are noted where it matters. All mnemonics are collected in the master table at the end.

---

## Unit I — Computer Fundamentals

### 1.1 Necessity and uses of computers

**Definition.** A **computer** is needed wherever large volumes of data must be stored, processed or communicated quickly, accurately and repeatedly; its **uses** are the application areas where it replaces or assists manual effort.

**Key facts**
1. Characteristics that create the necessity: speed (millions of instructions per second), accuracy, diligence (no fatigue), versatility, large storage, automation, and no IQ (it only follows instructions).
2. Uses: offices (documents, accounts), banking (ATM, core banking), railways/airlines (reservation), education (e-learning), medicine (scanning, records), science and research (simulation), defence, entertainment, communication (e-mail, video calls), weather forecasting, and government (e-governance).
3. Limitations: no intelligence of its own, cannot think or take decisions beyond the program, depends on correct input (GIGO).

**Rules.** **GIGO** — Garbage In, Garbage Out: the quality of output depends entirely on the quality of input.

**Worked example.** A bank handles 10,000 transactions a day. Manually, 1 minute each needs 10,000 minutes (about 167 hours); a computer does the same in seconds with no calculation error.

**Common errors.** Saying a computer "thinks" or is "intelligent"; forgetting that it needs instructions (programs).

> **🧠 Mnemonic — Characteristics of a computer**
> **"SAD VAS"**
> S — Speed
> A — Accuracy
> D — Diligence
> V — Versatility
> A — Automation
> S — Storage
> *Why it sticks:* a computer is never "sad" at work: it does everything fast and tirelessly.

### 1.2 What is a computer

**Definition.** A **computer** is an electronic device that accepts data (input), processes it under the control of a stored program, stores it, and produces information (output).

**Key facts**
1. **Data** = raw, unorganised facts and figures; **information** = processed, meaningful data.
2. The word comes from "compute" (to calculate). Charles Babbage is called the **father of the computer** (Analytical Engine, 1837).
3. Basic cycle: Input - Process - Output (plus Storage).
4. A modern computer is digital: it works on binary digits 0 and 1 (bits).

**Rules.** Data -> (processing) -> Information. 8 bits = 1 byte; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.

**Worked example.** Marks 45, 67, 89 are data; "average = 67" is information. A 4 GB pen drive holds 4 x 1024 = 4096 MB.

**Common errors.** Treating data and information as the same; thinking 1 KB = 1000 bytes in the computing sense (it is 1024).

> **🧠 Mnemonic — Units of storage (small to large)**
> **"Big Boys Keep Many Games To Play"**
> B — Bit
> B — Byte
> K — Kilobyte
> M — Megabyte
> G — Gigabyte
> T — Terabyte
> P — Petabyte
> *Why it sticks:* each step is 1024 times the previous one.

### 1.3 The computer as a system

**Definition.** A **system** is a set of interrelated components working together towards a common goal; the **computer system** consists of hardware, software and the user (liveware), organised around the Input - CPU - Output model.

**Key facts**
1. **Hardware** — physical parts (keyboard, monitor, CPU, mouse). **Software** — programs. **Firmware** — software stored permanently in ROM. **Liveware / peopleware** — users and programmers.
2. **CPU** (Central Processing Unit) is the brain: **ALU** (Arithmetic and Logic Unit) does calculations and comparisons; **CU** (Control Unit) directs and coordinates; **registers** are tiny, very fast storage inside the CPU.
3. Data flow: Input unit -> Memory <-> CPU -> Output unit; secondary storage supports memory.
4. Von Neumann stored-program concept: both data and instructions are held in memory.
5. The **motherboard** connects CPU, RAM, ports and expansion cards; the **SMPS** (power supply) provides power; the **bus** carries data (data bus), addresses (address bus) and signals (control bus).

**Rules.** Instruction cycle: Fetch - Decode - Execute - Store.

**Worked example.** Add 5 + 3: input via keyboard -> stored in RAM -> CU fetches the instruction -> ALU adds -> result 8 stored and shown on the monitor.

**Common errors.** Calling the cabinet/box "CPU" (the CPU is the processor chip); confusing ALU with CU.

> **🧠 Mnemonic — Components of the computer system**
> **"I-CPU-O-S"**
> I — Input unit
> C — Control unit
> P — (Arithmetic) Processing: ALU
> U — Unit memory (primary)
> O — Output unit
> S — Secondary storage
> *Why it sticks:* read it as "I see, pu(t) O(ut) S(tuff)" — data goes in, is processed, comes out.

### 1.4 Problems and problem-solving technique

**Definition.** **Problem solving** is the systematic process of defining a problem and designing a step-by-step solution that a computer can execute; the main tools are the **algorithm** and the **flowchart**.

**Key facts**
1. Steps: (i) define the problem, (ii) analyse it (input, process, output), (iii) design the solution (algorithm/flowchart), (iv) code in a language, (v) test and debug, (vi) document and maintain.
2. **Algorithm** — a finite, ordered set of unambiguous steps to solve a problem; it must have input, output, finiteness, definiteness and effectiveness.
3. **Flowchart** — pictorial representation of an algorithm. Symbols: oval = start/stop (terminal); parallelogram = input/output; rectangle = process; diamond = decision; arrows = flow direction; circle = connector.
4. **Pseudocode** — English-like outline of a program.
5. Types of errors: syntax (grammar of the language), logical (wrong result), runtime (crash during execution).

**Rules.** An algorithm must terminate after a finite number of steps.

**Worked example.** Algorithm for the largest of two numbers: 1 Start; 2 Read A, B; 3 If A > B print A else print B; 4 Stop.

**Common errors.** Using a rectangle for decisions; writing ambiguous steps like "do the needful"; confusing syntax error with logical error.

> **🧠 Mnemonic — Problem-solving steps**
> **"Dear Alice, Don't Code Too Dangerously"**
> D — Define the problem
> A — Analyse
> D — Design (algorithm/flowchart)
> C — Code
> T — Test and debug
> D — Document
> *Why it sticks:* a short warning about careless coding.

### 1.5 Important terminology

**Definition.** Basic vocabulary used throughout computing, which the syllabus lists as "important terminology".

**Key facts**
1. **Hardware / software / firmware / liveware** (see 1.3).
2. **Bit** (binary digit), **byte** (8 bits), **word** (bits processed at once by CPU: 16, 32, 64).
3. **Boot / booting** — starting the computer; **cold boot** (power on) and **warm boot** (restart with Ctrl+Alt+Del).
4. **Bug** — an error in a program; **debugging** — removing it.
5. **File** — named collection of data; **folder/directory** — container of files.
6. **Icon**, **cursor**, **menu**, **GUI** (graphical user interface), **CUI** (character/command user interface).
7. **Hard copy** (printed output) vs **soft copy** (on screen/disk).
8. **Compiler, interpreter, assembler** — translators (see 1.10).
9. **Virus** — malicious self-replicating program; **bandwidth** — data-carrying capacity; **clock speed** — processor speed in Hz (MHz/GHz).
10. **MIPS** — million instructions per second; **FLOPS** — floating-point operations per second.
11. **Port** — socket for connecting devices (USB, HDMI, serial, parallel); **driver** — software that lets the OS control a device.

**Rules.** Speed units: 1 GHz = 1000 MHz = 10^9 cycles per second.

**Worked example.** A 3 GHz processor completes 3 x 10^9 clock cycles each second.

**Common errors.** Confusing "bit" and "byte"; Mbps (megabits per second) with MBps (megabytes per second; 1 MBps = 8 Mbps).

### 1.6 Input-output devices

**Definition.** **Input devices** feed data and instructions into the computer; **output devices** present processed results to the user. Some (touch screen, modem) do both.

**Key facts**
1. Input: keyboard (QWERTY, 104 keys), mouse, light pen, joystick, trackball, touchpad, scanner, OMR (Optical Mark Reader), OCR (Optical Character Reader), MICR (Magnetic Ink Character Reader — used on bank cheques), barcode reader, microphone, webcam, digital camera, biometric devices.
2. Output: monitor (CRT, LCD, LED), printers, plotter, speakers, projector.
3. Printers: **impact** (dot-matrix, daisy-wheel, line printer — strike the paper; noisy; can make carbon copies) and **non-impact** (inkjet, laser, thermal — quieter, better quality). Laser printers print a page at a time; speed in PPM, dot-matrix in CPS, resolution in DPI.
4. Monitor: resolution (pixels), refresh rate (Hz), size in inches (diagonal). **Pixel** = smallest picture element.
5. **Plotter** — prints large drawings/maps/CAD output using pens.
6. Input/Output both: touch screen, modem, network card.

**Rules.** Resolution = horizontal pixels x vertical pixels (e.g. 1920 x 1080 = 2,073,600 pixels).

**Worked example.** A page scanned at 300 DPI: an A4 page 8.27 x 11.69 inches gives about 2481 x 3507 pixels.

**Common errors.** Calling a scanner an output device; calling a touch screen only input; mixing OMR (marks, e.g. answer sheets) with OCR (printed characters).

> **🧠 Mnemonic — Special readers**
> **"OMR marks, OCR chars, MICR cheques"**
> OMR — Optical Mark Reader (bubbles / answer sheets)
> OCR — Optical Character Reader (printed text)
> MICR — Magnetic Ink Character Reader (bank cheques)
> BCR — Bar Code Reader (shop products)
> *Why it sticks:* match the letter M/C/I to the thing read: Marks, Characters, Ink.

### 1.7 Types of computer

**Definition.** Computers are classified by **working principle** (digital, analog, hybrid) and by **size/power** (super, mainframe, mini, micro/PC, notebook, laptop).

**Key facts**
1. **Digital** — works on discrete binary data (0/1); counts; accurate (PC, calculator). **Analog** — works on continuous physical quantities (voltage, temperature, speed); measures; less accurate (speedometer, thermometer, old seismograph). **Hybrid** — combines both (ICU patient monitor: analog body signals converted to digital; petrol pump meter).
2. **Supercomputer** — fastest, most powerful, performs trillions of operations/sec (FLOPS); used for weather forecasting, nuclear research, space. India: **PARAM** (C-DAC, designed by Vijay Bhatkar's team); Cray, Summit are foreign examples.
3. **Mainframe** — large, multi-user, handles thousands of users; banks, airlines, government (IBM Z).
4. **Minicomputer** — mid-sized, multi-user (tens to hundreds); PDP-11, VAX.
5. **Microcomputer / PC** — single-user, microprocessor-based; desktop, **notebook/laptop** (portable, battery powered), tablets, PDAs.
6. Order of size/power: Super > Mainframe > Mini > Micro.

**Rules.** Digital: counts; analog: measures.

**Worked example.** Petrol pump: flow sensor gives analog signal -> converted to digital for computing the amount -> shown in digits: a hybrid system.

**Common errors.** Calling a supercomputer a mainframe (mainframes focus on many users, supercomputers on raw speed); thinking laptops are not PCs.

> **🧠 Mnemonic — Size order of computers**
> **"Super Men Make Money"**
> Super — Supercomputer
> Men — Mainframe
> Make — Mini
> Money — Micro
> *Why it sticks:* in order of descending power, a super man earns more than a mere microcomputer.

### 1.8 Generations of computers

**Definition.** A **generation** denotes a stage of computer development marked by a major change in the core hardware technology.

**Key facts**
1. **First (1940-1956)** — vacuum tubes; huge, hot, unreliable, machine language; ENIAC, EDVAC, UNIVAC.
2. **Second (1956-1963)** — transistors; smaller, faster, assembly language, early high-level languages (FORTRAN, COBOL); IBM 1401.
3. **Third (1964-1971)** — integrated circuits (ICs); keyboard/monitor, operating systems, high-level languages; IBM 360.
4. **Fourth (1971-present)** — microprocessors (LSI/VLSI); personal computers, GUI, networks; Intel 4004, Apple, IBM PC.
5. **Fifth (present and beyond)** — ULSI, artificial intelligence, parallel processing, natural-language interfaces, quantum computing research.
6. Trend: each generation is smaller, faster, cheaper, more reliable and consumes less power.

**Rules.** Technology per generation: tube - transistor - IC - microprocessor - AI.

**Worked example.** ENIAC (1946) weighed about 30 tons and used about 18,000 vacuum tubes; a modern smartphone vastly out-computes it.

**Common errors.** Placing the transistor in the first generation; confusing IC (third) with microprocessor (fourth). Dates vary slightly by book; use those of the prescribed text.

> **🧠 Mnemonic — Generation technologies**
> **"Very Tall Indians Make Awesome things"**
> Very — Vacuum tube (1st)
> Tall — Transistor (2nd)
> Indians — Integrated circuit (3rd)
> Make — Microprocessor (4th)
> Awesome — Artificial intelligence (5th)
> *Why it sticks:* the initials V-T-I-M-A follow the order of the five generations.

### 1.9 Computer memory

**Definition.** **Memory** is the part of the computer that stores data and instructions, either temporarily or permanently. It is organised in a hierarchy: registers - cache - main memory - secondary storage.

**Key facts**
1. Hierarchy (fast/small/costly to slow/large/cheap): Registers > Cache > Main memory (RAM) > Secondary storage (HDD/SSD) > Tertiary/offline (tape, optical).
2. **Primary (main) memory** is directly accessed by the CPU: RAM and ROM.
3. **Secondary memory** is non-volatile, large, slower: hard disk, SSD, CD/DVD, pen drive, memory card, magnetic tape.
4. Capacity ordering of storage: floppy 1.44 MB < CD 700 MB < DVD 4.7 GB < Blu-ray 25 GB.

#### Main memory (RAM and ROM)

**Definition.** **RAM** (Random Access Memory) is the volatile read-write working memory; **ROM** (Read Only Memory) is non-volatile and holds fixed instructions such as the boot program (BIOS).

**Key facts**
1. RAM: contents lost when power is off; types SRAM (static, faster, costlier, used in cache) and DRAM (dynamic, needs refreshing, used as main RAM); SDRAM, DDR1-DDR5.
2. ROM types: **PROM** (programmable once), **EPROM** (erased by UV light), **EEPROM** (erased electrically), **Flash** (block erasable, used in pen drives/SSD).
3. ROM stores the bootstrap loader/BIOS.

**Worked example.** An unsaved document is lost in a power cut because it lived only in RAM; the saved file survives on the hard disk.

**Common errors.** Saying ROM is volatile; saying RAM is permanent.

> **🧠 Mnemonic — ROM family in order of flexibility**
> **"Please Eat Every Fruit"**
> P — PROM
> E — EPROM
> E — EEPROM
> F — Flash
> *Why it sticks:* each is easier to rewrite than the previous.

#### Secondary memory

**Definition.** **Secondary memory** is permanent, non-volatile, high-capacity storage used for long-term keeping of programs and data; the CPU accesses it through main memory.

**Key facts**
1. **Magnetic**: hard disk (platters, tracks, sectors, cylinders), floppy, magnetic tape (sequential access).
2. **Optical**: CD-ROM, CD-R, CD-RW, DVD, Blu-ray (read by laser).
3. **Solid state**: SSD, pen drive (USB flash), SD card — no moving parts.
4. Access: tape is sequential; disk is direct/random.
5. Disk capacity (formatted) = surfaces x tracks x sectors x bytes per sector.

**Worked example.** A disk with 4 surfaces, 1000 tracks, 100 sectors per track and 512 bytes per sector holds 4 x 1000 x 100 x 512 = 204,800,000 bytes (about 195 MB).

**Common errors.** Calling a CD "magnetic"; forgetting that a tape is sequential.

#### Virtual memory

**Definition.** **Virtual memory** is a technique in which part of the hard disk is used as an extension of RAM, letting the computer run programs larger than the physical RAM.

**Key facts**
1. The OS swaps pages between RAM and disk (the **page file / swap space**).
2. Advantage: bigger programs, multitasking; disadvantage: disk is far slower than RAM, so excessive swapping ("thrashing") slows the machine.

**Worked example.** With 4 GB RAM and 2 GB page file, the OS can present about 6 GB of address space to programs.

**Common errors.** Believing virtual memory is a separate chip; it is disk space.

#### Buffer memory

**Definition.** A **buffer** is a temporary holding area in memory that compensates for the speed difference between two devices (e.g. CPU and printer) or smooths data flow.

**Key facts**
1. Print spooling: documents wait in the buffer so the CPU is freed to do other work.
2. Keyboard buffer stores keystrokes; video streaming buffers data to avoid stutter.

**Worked example.** When you click Print for 20 pages, the CPU sends them to the printer buffer at once and goes back to other tasks while the printer works slowly.

**Common errors.** Mixing up buffer (speed matching) with cache (speeding repeated access).

#### Cache memory

**Definition.** **Cache memory** is a small, very fast memory (SRAM) between the CPU and RAM that stores frequently used data and instructions to reduce access time.

**Key facts**
1. Levels: **L1** (inside the core, smallest, fastest), **L2**, **L3** (shared, larger, slower).
2. A **cache hit** means the data was found in cache; a **miss** means it must be fetched from RAM.
3. Principle: locality of reference.

**Rules.** Hit ratio = hits / total accesses.

**Worked example.** 90 hits in 100 accesses: hit ratio 0.9 (90%).

**Common errors.** Thinking the cache is on the hard disk; it is near/in the CPU.

> **🧠 Mnemonic — Memory hierarchy (fast to slow)**
> **"Really Clever Rabbits Hop Slowly"**
> R — Registers
> C — Cache
> R — RAM
> H — Hard disk
> S — Slow tape/optical (offline)
> *Why it sticks:* speed and cost fall, size rises as you go down the list.

### 1.10 Computer languages and their types

**Definition.** A **computer language** is a set of rules and symbols used to give instructions to a computer. A program in a language other than machine language must be translated.

**Key facts**
1. **Low-level languages**: **Machine language** (binary 0/1; the only language the CPU understands directly; fastest, machine dependent, hard to write) and **Assembly language** (mnemonics like ADD, MOV; translated by an **assembler**).
2. **High-level languages**: English-like, machine independent, easier: BASIC, FORTRAN, COBOL, C, C++, Java, Python.
3. Translators: **Assembler** (assembly -> machine), **Compiler** (whole high-level program -> machine code at once, reports all errors together, faster execution), **Interpreter** (translates and runs line by line, stops at the first error; e.g. BASIC, Python).
4. Fourth-generation (4GL) such as SQL are non-procedural; fifth-generation languages (Prolog, LISP) are for AI.
5. **Source code** -> translator -> **object code**.
6. Language generations: 1GL machine, 2GL assembly, 3GL high-level, 4GL, 5GL.

**Rules.** Compiler = whole program; interpreter = line by line.

**Worked example.** A 100-line C program with errors on line 30 and 60: the compiler lists both; an interpreter stops at line 30.

**Common errors.** Saying the CPU understands C directly; reversing compiler and interpreter behaviour.

> **🧠 Mnemonic — Language translators**
> **"AIC: Assemble, Interpret, Compile"**
> A — Assembler: assembly language to machine
> I — Interpreter: line by line
> C — Compiler: all at once
> *Why it sticks:* the order A-I-C is alphabetical, and "Compile = Complete program".

---

## Unit II — Operating Systems and MS-Office

### 2.1 Operating systems: types

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides an interface between the user and the computer.

**Key facts**
1. Functions: process management, memory management, file management, device management, security, user interface, job scheduling.
2. Types by working mode: **Batch** (jobs grouped and run without user interaction); **Multiprogramming** (several programs in memory, CPU switches); **Multitasking** (many tasks apparently together); **Time-sharing** (CPU time sliced among users); **Multiuser** (many users at once, e.g. UNIX); **Real-time** (response within a strict deadline: missiles, air-traffic control); **Distributed** (many computers act as one); **Network OS**; **Mobile OS** (Android, iOS).
3. Types by interface: **CUI/CLI** (type commands: DOS, UNIX shell) and **GUI** (icons and mouse: Windows, Linux desktops, macOS).
4. Examples: MS-DOS, Windows, UNIX, Linux, macOS, Android, iOS. Linux is open source.
5. **Single-user** vs **multi-user**; **single-tasking** (DOS) vs **multitasking** (Windows).

**Worked example.** Booking a train seat is handled by a real-time/multi-user system because many agents need an instant response.

**Common errors.** Confusing multitasking (one user, many programs) with multiuser (many users); calling Windows the only OS.

> **🧠 Mnemonic — Types of OS**
> **"Big Mice Take Meals, Real Dogs Never"**
> B — Batch
> M — Multiprogramming / Multitasking
> T — Time-sharing
> M — Multiuser
> R — Real-time
> D — Distributed
> N — Network
> *Why it sticks:* a quick comic list of seven modes.

### 2.2 Software

**Definition.** **Software** is the set of programs and data that instruct the hardware what to do; it is intangible.

**Key facts**
1. **System software**: operating system, language translators, utilities (disk defragmenter, antivirus), device drivers.
2. **Application software**: general-purpose (MS-Office, browsers) and specific/tailor-made (payroll, railway reservation).
3. By licence: **proprietary** (paid, e.g. MS-Office), **freeware** (free, source closed), **shareware** (free trial), **open source** (source available: Linux, LibreOffice), **public domain**.
4. **Packages**: word processors, spreadsheets, presentation, DBMS.
5. Software cannot be touched; hardware can.

**Worked example.** Tally for accounting = application package; Windows = system software.

**Common errors.** Listing a compiler or antivirus under application software; calling freeware "open source".

> **🧠 Mnemonic — Software classification**
> **"SUA"**
> S — System software (OS, translators)
> U — Utility software (disk tools, antivirus)
> A — Application software (Word, Tally)
> *Why it sticks:* "SUA" - system comes first, applications sit on top.

### 2.3 DOS and Windows fundamentals and commands

**Definition.** **DOS (Disk Operating System)** is a single-user, single-tasking command-line OS (MS-DOS by Microsoft). **Windows** is a GUI multitasking OS built on the desktop metaphor.

**Key facts — DOS**
1. Prompt: `C:\>`. File names: up to 8 characters + 3-character extension (.TXT, .EXE, .COM, .BAT).
2. **Internal commands** (inside COMMAND.COM, always available): DIR, CLS, COPY, DEL/ERASE, REN/RENAME, TYPE, MD/MKDIR, CD/CHDIR, RD/RMDIR, DATE, TIME, VER, VOL, PROMPT, PATH.
3. **External commands** (separate files on disk): FORMAT, CHKDSK, DISKCOPY, XCOPY, ATTRIB, TREE, SCANDISK, MORE, SORT, LABEL, UNDELETE.
4. Wildcards: `*` replaces any number of characters; `?` replaces exactly one.
5. Common usage: `DIR /P` (page-wise), `DIR /W` (wide), `COPY A.TXT B:`, `REN old.txt new.txt`, `MD SCHOOL`, `CD SCHOOL`, `CD ..` (go up), `CD \` (root), `DEL *.BAK`.

**Key facts — Windows**
1. Elements: desktop, icons, taskbar, Start button, system tray, windows (title bar, menu bar, scroll bars), dialog boxes, My Computer / This PC, Recycle Bin, Control Panel, Windows Explorer / File Explorer.
2. Features: multitasking, plug and play, long file names, drag and drop, Cut/Copy/Paste, shortcuts.
3. Shortcuts: Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+Z undo, Ctrl+A select all, Alt+Tab switch, Alt+F4 close, Ctrl+Alt+Del task manager/restart, Win+D desktop, F2 rename, Shift+Del delete permanently.
4. Accessories: Notepad, WordPad, Paint, Calculator.

**Worked example.** To list all text files starting with "R": `DIR R*.TXT`. To copy all .DOC files from C: to a floppy: `COPY C:\*.DOC A:`.

**Common errors.** Listing FORMAT as internal; using spaces in a DOS file name; using `*` where `?` is needed (`DIR ?.TXT` matches only single-letter names).

> **🧠 Mnemonic — Internal DOS commands**
> **"DIR CLS Copies Dead Records, Typing Many Details"**
> DIR, CLS, COPY, DEL, REN, TYPE, MD, (CD) — internal commands
> *External ones to separate out:* "FCA TX" — Format, Chkdsk, Attrib, Tree, Xcopy
> *Why it sticks:* if you need a disk file to run it, it is external.

### 2.4 Security and anti-virus

**Definition.** **Computer security** protects hardware, software and data from theft, damage and unauthorised access; an **anti-virus** is software that detects, blocks and removes malicious programs.

**Key facts**
1. Threats: **virus** (attaches to files, spreads on execution), **worm** (self-spreads over networks), **Trojan horse** (disguised as useful software), **spyware**, **adware**, **ransomware**, **logic bomb**, **phishing**, **hacking**.
2. Virus types: boot-sector, file-infector, macro, polymorphic.
3. Protection: install and update anti-virus (Quick Heal, Norton, McAfee, Kaspersky, Windows Defender), scan removable media, use **firewall**, strong passwords, backups, patch the OS, avoid pirated software and unknown attachments, encryption.
4. Passwords: 8+ characters mixing upper/lower case, digits, symbols; change regularly.
5. Anti-virus works by signature (virus-definition) matching and heuristics, so definitions need frequent update.

**Worked example.** A pen drive from a friend: scan it before opening; disable autorun.

**Common errors.** Thinking anti-virus alone is sufficient without updates; believing a virus can damage hardware like a CPU directly (it affects software/data, though some corrupt BIOS).

> **🧠 Mnemonic — Malware kinds**
> **"VW TRAS"**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> A — Adware
> S — Spyware
> *Why it sticks:* picture a "VW car" attacked by tiny pests.

### 2.5 MS-Word: creating a file

**Definition.** **MS-Word** is a word-processing program of Microsoft Office used to create documents; files have the extension `.doc` (older) or `.docx`.

**Key facts**
1. Start: Start > Programs > Microsoft Office > Word, or double-click the icon. New blank document: File > New (Ctrl+N).
2. Window parts: title bar, menu bar (File, Edit, View, Insert, Format, Tools, Table, Window, Help in 2003) or ribbon tabs (Home, Insert, Page Layout, References, Mailings, Review, View in 2007+), standard and formatting toolbars, ruler, scroll bars, status bar, insertion point.
3. Templates and wizards allow preformatted documents (letters, resumes).

**Worked example.** Press Ctrl+N and a blank "Document1" opens.

**Common errors.** Confusing the document window close with closing the whole application.

### 2.6 MS-Word: setting and typing text

**Definition.** Entering text at the **insertion point** and arranging its appearance (font, size, style, alignment).

**Key facts**
1. Word wrap: text flows to the next line automatically; press Enter only to end a paragraph.
2. Font group: font face, size, bold (Ctrl+B), italic (Ctrl+I), underline (Ctrl+U), colour, superscript, subscript.
3. Alignment: left (Ctrl+L), centre (Ctrl+E), right (Ctrl+R), justify (Ctrl+J).
4. Insert vs overtype mode toggled by the Insert key; Caps Lock; Shift for single capitals.

**Common errors.** Pressing Enter at every line end; using spaces instead of tabs/indent to align.

### 2.7 MS-Word: page formatting

**Definition.** Setting the layout of the printed page.

**Key facts**
1. File > Page Setup (2003) / Page Layout tab: margins (top, bottom, left, right, gutter), orientation (portrait/landscape), paper size (A4 = 21 x 29.7 cm; Letter; Legal), columns, headers and footers, line numbers, breaks (page, section, column), watermark, page borders.
2. Header/footer: text repeating at top/bottom of every page (View > Header and Footer).
3. Page break: Ctrl+Enter.

**Common errors.** Changing margins on one page only without section breaks; confusing header with heading.

### 2.8 MS-Word: editing

**Definition.** Modifying existing text: insert, delete, move, copy, find and replace.

**Key facts**
1. Selecting: drag, double-click (word), triple-click (paragraph), Ctrl+A (all), Shift+arrow.
2. Cut (Ctrl+X), Copy (Ctrl+C), Paste (Ctrl+V), Undo (Ctrl+Z), Redo (Ctrl+Y), Find (Ctrl+F), Replace (Ctrl+H), Go To (Ctrl+G).
3. Delete removes the character to the right; Backspace to the left.
4. Format Painter copies formatting; Clipboard stores multiple items.
5. Auto-correct, Auto-text, Thesaurus, Word Count (Tools > Word Count).

**Worked example.** Replace every "colour" by "color": Ctrl+H, Find what: colour, Replace with: color, Replace All.

**Common errors.** Confusing Cut with Copy; forgetting Replace All affects all occurrences, including inside other words.

> **🧠 Mnemonic — Word edit shortcuts**
> **"Xtra Copies, Very Zero"**
> X — Cut (Ctrl+X)
> C — Copy
> V — Paste
> Z — Undo
> *Why it sticks:* the four keys are side by side on the keyboard's bottom-left: Z X C V.

### 2.9 MS-Word: printing

**Definition.** Producing a hard copy via a printer.

**Key facts**
1. File > Print (Ctrl+P): choose printer, page range (All, Current page, Pages 1-3,5), number of copies, collate.
2. Print Preview shows the layout before printing.
3. Print to file; duplex printing; print selection.

**Worked example.** To print pages 2 to 5 and page 9: type `2-5,9` in Pages.

**Common errors.** Using a space instead of comma in the page range; skipping Print Preview.

### 2.10 MS-Word: saving

**Definition.** Storing the document permanently on a disk.

**Key facts**
1. Save (Ctrl+S) the first time opens Save As (F12) dialog: choose location, file name, type.
2. Save As creates a copy under another name or format (.docx, .doc, .pdf, .txt, .rtf).
3. AutoRecover saves temporary copies periodically; password protection under Tools > Options > Security.
4. Closing without saving loses changes.

**Common errors.** Saving only at the end; confusing Save with Save As.

### 2.11 MS-Word: creating folders

**Definition.** A **folder** is a container for organising files; it can be created from the Save As dialog or Windows Explorer.

**Key facts**
1. In Save As: "Create New Folder" button; type the name.
2. In Explorer: right-click > New > Folder; rename with F2.
3. Folders may hold sub-folders (hierarchical tree).
4. Illegal characters in names: \ / : * ? " < > |.

**Common errors.** Using forbidden characters; saving files on the desktop and losing them.

### 2.12 MS-Word: inserting tables and objects

**Definition.** A **table** is a grid of rows and columns for arranging data; **objects** are pictures, clip art, shapes, charts, WordArt, text boxes, sound or other embedded items.

**Key facts**
1. Table > Insert > Table (or Insert tab > Table): specify rows and columns. Intersection of a row and column is a **cell**.
2. Table operations: insert/delete rows and columns, merge and split cells, borders and shading, AutoFormat, sort, convert text to table, formula (=SUM(ABOVE)).
3. Insert > Picture (from file / clip art), Shapes, WordArt, Text Box, Symbol, Hyperlink, Object (OLE: embed Excel chart).
4. Text wrapping around pictures: in line, square, tight, behind text.

**Worked example.** To create a 4 x 3 table: Insert > Table > Columns 3, Rows 4. Total cells = 12.

**Common errors.** Mixing up rows (horizontal) and columns (vertical); confusing merge with split cell.

### 2.13 MS-Word: bullets

**Definition.** **Bullets** are symbols marking items in an unordered list; **numbering** orders a list.

**Key facts**
1. Format > Bullets and Numbering (2003) or Home > Bullets / Numbering.
2. Multilevel lists; customise symbol.
3. Press Enter twice to end the list.

**Common errors.** Typing a hyphen manually instead of using the Bullet command.

### 2.14 MS-Word: page numbering

**Definition.** Automatic insertion of page numbers in header or footer.

**Key facts**
1. Insert > Page Numbers: choose position (top/bottom), alignment (left, centre, right), and Format (start from, number style: 1,2,3 / i,ii,iii / a,b,c).
2. "Show number on first page" can be unchecked for a cover page.
3. Different sections can restart numbering.

**Common errors.** Typing numbers manually (they do not update).

### 2.15 MS-Word: spell check

**Definition.** The tool checking spelling and grammar against a dictionary.

**Key facts**
1. Tools > Spelling and Grammar (F7). Red wavy underline = spelling; green = grammar; blue = contextual.
2. Options: Ignore, Ignore All, Change, Change All, Add to Dictionary, AutoCorrect.
3. Language setting: English (India), English (US).

**Common errors.** Believing a correctly spelled but wrong word (their/there) is caught by spell check.

### 2.16 MS-Word: indenting

**Definition.** An **indent** moves the paragraph edge from the margin.

**Key facts**
1. Types: **left indent**, **right indent**, **first-line indent**, **hanging indent** (first line out, others in; used in bibliographies).
2. Use Format > Paragraph or ruler markers; Increase/Decrease Indent buttons; Tab key = first-line indent.
3. Indent is measured from the margin, not the page edge.

> **🧠 Mnemonic — Word paragraph indent types**
> **"Left, Right, First, Hang"**
> L — Left
> R — Right
> F — First line
> H — Hanging
> *Why it sticks:* four fingers of the hand: left, right, first, hang.

### 2.17 MS-Word: paragraph setting

**Definition.** Formatting that affects whole paragraphs: alignment, spacing and indentation.

**Key facts**
1. Format > Paragraph: alignment, indentation, **line spacing** (single, 1.5, double, exactly, multiple), **spacing before/after** in points.
2. Pagination: keep with next, keep lines together, widow/orphan control.
3. Tabs set the stop positions (left, centre, right, decimal, bar).
4. A paragraph ends whenever Enter is pressed (¶ mark).

**Common errors.** Using empty Enters for spacing instead of the Spacing option.

### 2.18 MS-Word: mail merge

**Definition.** **Mail merge** produces many personalised copies of one letter by combining a **main document** with a **data source** containing recipient details.

**Key facts**
1. Components: main document (form letter with merge fields), data source (Word table, Excel sheet, Access table), and merged document.
2. Steps: Tools > Letters and Mailings > Mail Merge (Mailings tab) > choose document type (letters/labels/envelopes) > select recipients > insert merge fields (<<Name>>, <<Address>>) > preview > complete merge (Print / Edit individual documents / Send e-mail).
3. Uses: invitations, result letters, address labels, bulk notices.

**Worked example.** One letter and a list of 200 students produce 200 letters, each beginning "Dear <<Name>>".

**Common errors.** Typing merge field names manually (must be inserted); mismatch of field names in the data source.

> **🧠 Mnemonic — Mail merge steps**
> **"My Dog Eats Pizza"**
> M — Main document
> D — Data source
> E — Embed (insert) merge fields
> P — Preview and print/merge
> *Why it sticks:* a funny order that matches the workflow.

### 2.19 MS-Word: CD writing

**Definition.** Copying (burning) documents to a recordable CD/DVD for backup or sharing.

**Key facts**
1. Insert blank CD-R/CD-RW in the writer; in Windows Explorer right-click the file > Send To > CD/DVD drive; then "Write these files to CD".
2. CD-R = write once; CD-RW = rewritable; a typical CD holds 700 MB (80 minutes).
3. Burning software: Nero or built-in wizard; finalise/close the disc to read in other drives.
4. Word itself saves the file; burning is done by the OS/burning tool.

**Common errors.** Dragging files onto the CD but not clicking "Write these files"; using a CD-R that has already been closed.

---

### 2.20 MS-Excel: the spreadsheet and its uses

**Definition.** A **spreadsheet** is a program that arranges data in rows and columns of cells and performs automatic calculations. **MS-Excel** files are **workbooks** (.xls / .xlsx) containing **worksheets**.

**Key facts**
1. A worksheet: rows numbered (up to 65,536 in 2003; 1,048,576 in 2007+) and columns lettered A, B... Z, AA... (256 columns in 2003; 16,384 up to XFD in 2007+). A **cell address** = column letter + row number (e.g. B3). **Active cell** is the selected one.
2. Default workbook: 3 sheets (Sheet1-3). Parts: formula bar, name box, sheet tabs, fill handle.
3. Uses: accounts and budgets, marks sheets, payroll, statistics, charts, forecasting.
4. Data types: text (left-aligned by default), numbers (right-aligned), dates, formulas.

**Worked example.** Cell address of the third column, fifth row: C5. Total cells in a 2003 sheet = 256 x 65,536 = 16,777,216.

**Common errors.** Writing the address as 3C; confusing workbook with worksheet.

### 2.21 MS-Excel: formatting a worksheet

**Definition.** Changing the appearance of cell contents and cells.

**Key facts**
1. Format > Cells (Ctrl+1): tabs Number (General, Number, Currency, Date, Percentage...), Alignment (merge, wrap text, orientation), Font, Border, Patterns/Fill, Protection.
2. Merge and Centre, AutoFormat, Conditional Formatting, Format Painter.
3. Number of decimals via Increase/Decrease Decimal.

**Common errors.** Typing the Rupee sign manually; centring across multiple cells without Merge.

### 2.22 MS-Excel: setting columns and rows

**Definition.** Adjusting widths and heights and inserting/deleting rows or columns.

**Key facts**
1. Drag the border or double-click it for AutoFit; Format > Column > Width / Row > Height.
2. Insert (right-click > Insert), Delete, Hide, Unhide; Freeze Panes keeps headings visible.
3. "####" displayed means the column is too narrow for the number.

**Common errors.** Thinking "####" means an error in the formula.

### 2.23 MS-Excel: range

**Definition.** A **range** is a group of adjacent cells identified by the first and last cell separated by a colon (e.g. A1:C5).

**Key facts**
1. A1:C5 includes 3 columns x 5 rows = 15 cells.
2. Non-adjacent ranges separated by commas: A1:A5,C1:C5.
3. Named ranges: Insert > Name > Define.
4. Select with drag, Shift+click, Ctrl+click for non-adjacent.

**Worked example.** How many cells in B2:E6? Columns B-E = 4, rows 2-6 = 5 → 20 cells.

**Common errors.** Counting cells as (E-B)(6-2) = 12 (forgetting inclusion of both ends).

### 2.24 MS-Excel: format (cell formatting)

**Definition.** Applying number, date, currency and style formats so values display correctly.

**Key facts**
1. Date stored as a serial number; Currency/Accounting add symbols; Percentage multiplies display by 100; Custom formats.
2. Styles, borders, shading, text orientation.
3. Format does not change the underlying value.

**Worked example.** Entering 0.25 and applying Percentage shows 25%.

**Common errors.** Typing 25% but forgetting the value is 0.25 in calculations.

### 2.25 MS-Excel: protect

**Definition.** Locking cells, sheets or workbooks to prevent unwanted change.

**Key facts**
1. Cells are locked by default but the lock works only after Tools > Protection > Protect Sheet (Review > Protect Sheet) with an optional password.
2. Protect Workbook (structure), File > Save As > Tools > General Options for open/modify passwords.
3. To allow editing in some cells, unlock them first in Format Cells > Protection.

**Common errors.** Expecting a locked cell to be uneditable without protecting the sheet; forgetting the password (irrecoverable).

### 2.26 MS-Excel: sorting

**Definition.** **Sorting** rearranges rows in ascending (A-Z, smallest first) or descending order based on one or more columns.

**Key facts**
1. Data > Sort: up to 3 keys in 2003 (more in later versions); "My list has header row".
2. Filtering (AutoFilter) shows only rows matching criteria.
3. Select the entire table before sorting, otherwise data in other columns gets mismatched.

**Worked example.** Sort names by Marks descending: select table, Data > Sort > Sort by Marks > Descending.

**Common errors.** Sorting a single column alone and breaking row relations.

### 2.27 MS-Excel: types of graphs

**Definition.** A **chart/graph** is a graphical presentation of worksheet data built with Insert > Chart (Chart Wizard).

**Key facts**
1. Types: **Column** (vertical bars), **Bar** (horizontal), **Line** (trends over time), **Pie** (parts of a whole, one data series), **Area**, **XY (Scatter)**, **Doughnut**, **Radar**, **Bubble**, **Stock**.
2. Chart elements: title, axes (X category, Y value), legend, data labels, gridlines.
3. Chart Wizard steps: Chart type > Source data > Chart options > Location (new sheet / embedded).
4. Choose line for trend, pie for share, column for comparison.

**Worked example.** Monthly sales over 12 months → Line chart; the share of five product lines → Pie chart.

**Common errors.** Using pie charts for more than one series or time trends.

> **🧠 Mnemonic — Excel chart types**
> **"Cool Boys Like Playing Annual Sports"**
> C — Column
> B — Bar
> L — Line
> P — Pie
> A — Area
> S — Scatter
> *Why it sticks:* initials of the six commonest charts.

### 2.28 MS-Excel: functions and formulae

**Definition.** A **formula** begins with `=` and calculates a value; a **function** is a built-in predefined formula, e.g. `=SUM(A1:A5)`.

**Key facts**
1. Operators: + - * / ^ and %; comparison = < > <= >= <>; text join &.
2. Operator precedence: parentheses, ^, * and /, + and - (BODMAS-like).
3. Functions: SUM, AVERAGE, MAX, MIN, COUNT, COUNTA, IF, ROUND, SQRT, POWER, MOD, TODAY, NOW, LEN, UPPER, LOWER, CONCATENATE, VLOOKUP, SUMIF, COUNTIF.
4. **Cell references**: relative (A1; changes on copy), absolute ($A$1; fixed), mixed (A$1 or $A1). F4 toggles.
5. Error values: #DIV/0! (division by zero), #NAME? (unknown name), #VALUE! (wrong type), #REF! (invalid reference), ##### (narrow column), #N/A.
6. `=IF(condition, value_if_true, value_if_false)`.

**Worked example.** Marks in B2:B6 = 40, 55, 70, 85, 60. `=SUM(B2:B6)` = 310; `=AVERAGE(B2:B6)` = 62; `=MAX(B2:B6)` = 85. `=IF(B2>=33,"Pass","Fail")` for 40 gives Pass. If C2 holds =B2*$E$1 and is copied down, it becomes =B3*$E$1, because the absolute E1 stays.

**Common errors.** Forgetting `=`; typing `=SUM(A1-A5)`; using a relative reference for a fixed rate; COUNT counts only numbers while COUNTA counts non-empty cells.

> **🧠 Mnemonic — Excel error codes**
> **"Zero Names Value Refs"**
> #DIV/0! — Zero division
> #NAME? — unknown Name
> #VALUE! — wrong Value type
> #REF! — bad cell Reference
> *Why it sticks:* the first words of the mnemonic hint at the cause of each error.

### 2.29 MS-Excel: printing

**Definition.** Printing a worksheet or selected area.

**Key facts**
1. File > Print Area > Set Print Area; Print Preview; Page Setup (orientation, scaling "Fit to 1 page", margins, header/footer, print titles to repeat heading rows, gridlines).
2. Print options: Active sheets, Entire workbook, Selection.
3. Page Break Preview adjusts page breaks.

**Common errors.** Printing without setting print area so wasted pages appear; not repeating headings on every page.

### 2.30 MS-Excel: copying and saving

**Definition.** Copying duplicates cell contents/formats; saving stores the workbook.

**Key facts**
1. Copy/Paste, Paste Special (values only, formats, formulas, transpose), drag the **fill handle** to copy or AutoFill series (Jan, Feb...; 1, 2, 3).
2. Ctrl+drag copies; plain drag moves.
3. Save (.xlsx / .xls / .csv / .pdf); Ctrl+S; Save As.
4. Copying a formula adjusts relative references.

**Common errors.** Pasting a formula instead of values (Paste Special > Values) when the source will be deleted.

---

### 2.31 MS-PowerPoint: features and uses

**Definition.** **MS-PowerPoint** is presentation software used to create **slides** (files .ppt / .pptx; slide shows .pps / .ppsx).

**Key facts**
1. Features: slide layouts, templates/design themes, slide master, animation, transitions, multimedia (audio, video), charts, tables, hyperlinks, speaker notes, handouts.
2. Uses: teaching, business pitches, seminars, product launches, training.
3. Views: Normal, Slide Sorter, Slide Show, Notes Page, Outline.

**Common errors.** Overloading slides with text; calling the whole file a "slide".

### 2.32 MS-PowerPoint: menus and toolbars

**Definition.** The command structure of the application.

**Key facts**
1. Menus (2003): File, Edit, View, Insert, Format, Tools, Slide Show, Window, Help. Ribbon (2007+): Home, Insert, Design, Transitions, Animations, Slide Show, Review, View.
2. Toolbars: Standard, Formatting, Drawing; Outlining toolbar.
3. Task pane gives layouts and design options.
4. Slide Show menu: Animation Schemes, Custom Animation, Slide Transition, Rehearse Timings.

**Common errors.** Searching for Animations under Format.

### 2.33 MS-PowerPoint: creating a presentation (auto-content wizard and templates)

**Definition.** Starting a new presentation using ready-made guidance (**AutoContent Wizard**) or **design templates**.

**Key facts**
1. AutoContent Wizard: File > New > From AutoContent Wizard; choose presentation type (General, Corporate, Projects, Sales/Marketing), style (on-screen, web, B/W overhead, colour slides), title and footer; it produces a skeleton with suggested content.
2. Design template: Format > Slide Design applies a coordinated theme (background, fonts, colours) to all slides.
3. Blank presentation: start from scratch and choose slide layouts (Title slide, Title and Text, etc.).
4. Slide master controls consistent look.

**Worked example.** Choose AutoContent > Corporate > Company meeting > On-screen; edit the generated slides.

**Common errors.** Modifying each slide individually instead of the Slide Master.

### 2.34 MS-PowerPoint: manual slide show

**Definition.** Running the show with the presenter advancing each slide manually (mouse click, key press), as opposed to automatic timed advance.

**Key facts**
1. Start: F5 (from beginning), Shift+F5 (from current), or Slide Show > View Show.
2. Advance: click, Enter, Space, Page Down, right/down arrow; back: Backspace, Page Up, left/up arrow; Esc ends.
3. Slide Transition options: "On mouse click" (manual) vs "Automatically after _ seconds".
4. Pointer options: pen, highlighter; black/white screen (B/W keys).

**Common errors.** Leaving automatic timings on and being unable to control the pace.

### 2.35 MS-PowerPoint: saving

**Definition.** Storing the presentation.

**Key facts**
1. Ctrl+S; Save As: .pptx / .ppt (presentation), .pps/.ppsx (opens directly as show), .pdf, .jpg (slides as images), .potx (template).
2. Pack and Go / Package for CD: bundles linked files.
3. AutoRecover.

**Common errors.** Not packaging linked media, so audio/video fails on another computer.

### 2.36 MS-PowerPoint: deleting

**Definition.** Removing slides or slide objects.

**Key facts**
1. Delete a slide: select in the slide pane/sorter and press Delete, or Edit > Delete Slide.
2. Delete an object: select it and press Delete.
3. Undo (Ctrl+Z) restores.
4. Hide Slide skips a slide without deleting.

**Common errors.** Deleting when only hiding is required.

### 2.37 MS-PowerPoint: opening

**Definition.** Loading an existing presentation.

**Key facts**
1. File > Open (Ctrl+O); recent files list; double-click in Explorer.
2. Opening a .pps file starts the show directly.
3. Newer files in older versions may need a compatibility pack.

**Common errors.** Opening a .pps to edit it (use Open from within PowerPoint).

### 2.38 MS-PowerPoint: editing

**Definition.** Modifying slide content and sequence.

**Key facts**
1. Edit text in the slide or Outline view; use Slide Sorter to reorder by drag and drop.
2. Insert new slide (Ctrl+M); duplicate slide; change layout; insert pictures, tables, charts, WordArt, sound, video, hyperlinks, action buttons.
3. Apply animation (entrance, emphasis, exit, motion path) and transitions (fade, wipe, dissolve).
4. Spell-check (F7); Find/Replace; Notes for speaker.

**Worked example.** To move slide 5 before slide 2: switch to Slide Sorter, drag slide 5 left of slide 2.

**Common errors.** Confusing animation (objects inside a slide) with transition (between slides).

> **🧠 Mnemonic — Animation vs Transition**
> **"A inside, T between"**
> Animation — inside a slide (objects)
> Transition — between slides
> *Why it sticks:* "Trans" means across, like a train between stations.

---

### 2.39 MS-Access: database, DBMS and RDBMS

**Definition.** A **database** is an organised collection of related data; a **DBMS** (Database Management System) is software to create, maintain and query a database; an **RDBMS** stores data in related tables (relations) of rows (records/tuples) and columns (fields/attributes). **MS-Access** is Microsoft's desktop RDBMS (.mdb / .accdb).

**Key facts**
1. Terms: **field** (column), **record** (row), **table**, **primary key** (unique identifier), **foreign key**.
2. Examples of DBMS/RDBMS: Oracle, MySQL, SQL Server, MS-Access, PostgreSQL; the query language is **SQL**.
3. DBMS advantages: reduced redundancy, data consistency, sharing, security, integrity, backup.
4. Data hierarchy: bit - byte - field - record - file/table - database.

**Worked example.** Student table: fields RollNo, Name, Class; each row is one student's record. RollNo is the primary key since no two rows share it.

**Common errors.** Mixing up field and record; assuming every DBMS is relational.

### 2.40 MS-Access: advantages and limitations

**Definition.** The strengths and weaknesses of MS-Access as a desktop database.

**Key facts**
1. Advantages: easy GUI, wizards, forms and reports without programming, integrates with Excel/Word, low cost, supports SQL, relationships and queries.
2. Limitations: database size limit about 2 GB, fewer concurrent users (about 255 nominal; poor beyond ~10-20), less secure, weak scalability, mostly Windows only, not suited for large enterprise systems.

**Common errors.** Recommending Access for a bank-scale system.

### 2.41 MS-Access: parts (objects)

**Definition.** The six main **database objects** in Access.

**Key facts**
1. **Tables** (store data), **Queries** (retrieve/filter/calc data), **Forms** (user-friendly entry screens), **Reports** (formatted printouts), **Macros** (automate actions), **Modules** (VBA code). Pages (2003) were Web data pages.
2. Views: Datasheet view (data) and Design view (structure).
3. Wizards help create each object.

**Common errors.** Saying a query stores data permanently (it displays data held in tables).

> **🧠 Mnemonic — Access objects**
> **"TQ For Real Mastery"**
> T — Tables
> Q — Queries
> F — Forms
> R — Reports
> M — Macros (and Modules)
> *Why it sticks:* the objects in the left navigation pane order.

### 2.42 MS-Access: tables

**Definition.** A **table** is the basic object storing data in rows (records) and columns (fields).

**Key facts**
1. Create via Design View, Datasheet View or Wizard.
2. Field properties: Field Name, Data Type, Description, Field Size, Format, Default Value, Required, Validation Rule, Indexed.
3. **Data types**: Text (up to 255 characters), Memo/Long Text, Number, Date/Time, Currency, AutoNumber (auto-incrementing), Yes/No (Boolean), OLE Object, Hyperlink, Attachment, Lookup.
4. Primary key (single or composite) marked with a key icon.

**Worked example.** Table Student: RollNo (AutoNumber, primary key), Name (Text 30), DOB (Date/Time), Fees (Currency), Passed (Yes/No).

**Common errors.** Choosing Text for phone numbers is acceptable but Number for Aadhaar-style IDs with leading zeros loses zeros; using Number for fields not used in calculations.

### 2.43 MS-Access: integrity constraints

**Definition.** **Integrity constraints** are rules ensuring that the stored data is accurate and consistent.

**Key facts**
1. **Entity integrity** — primary key must be unique and not null.
2. **Referential integrity** — a foreign key value must match an existing primary key in the parent table (or be null); enforced in the Relationships window; options: Cascade Update Related Fields, Cascade Delete Related Records.
3. **Domain integrity** — values must fall in a valid range/type (validation rule, e.g. `>=0 And <=100`, Required, Default value).
4. **User-defined integrity** — business rules.

**Worked example.** Marks field validation rule `>=0 And <=100` with text "Marks must be between 0 and 100" rejects 120.

**Common errors.** Mixing entity and referential integrity.

> **🧠 Mnemonic — Integrity types**
> **"EDR"**
> E — Entity (primary key unique, not null)
> D — Domain (valid values)
> R — Referential (foreign key matches)
> *Why it sticks:* short, "EDR" ~ "ready" to keep data clean.

### 2.44 MS-Access: relationships and designing tables

**Definition.** A **relationship** links tables through a common field (usually primary key in one, foreign key in another); **designing tables** means planning fields, keys and relationships to avoid redundancy.

**Key facts**
1. Types: **one-to-one**, **one-to-many** (most common, e.g. one class has many students), **many-to-many** (resolved with a junction table).
2. Tools > Relationships opens the window; drag the primary key field onto the foreign key field; tick Enforce Referential Integrity.
3. Design steps: identify entities, list attributes, choose primary keys, remove repeating groups, define relationships (**normalisation**: 1NF atomic values, 2NF no partial dependency, 3NF no transitive dependency).
4. Avoid storing calculated values; use meaningful field names; choose proper data types.

**Worked example.** Tables Class(ClassID, ClassName) and Student(RollNo, Name, ClassID): join on ClassID, one Class to many Students.

**Common errors.** Creating two tables with no common field; storing the same address in many rows (redundancy).

---

## Unit III — Internet and Computer Security

### 3.1 Introduction to the internet

**Definition.** The **Internet** is a worldwide network of interconnected computer networks that communicate using the **TCP/IP** protocol suite.

**Key facts**
1. Origin: **ARPANET** (1969, US Department of Defense); the public Internet grew in the 1980s-90s. The **World Wide Web (WWW)**, a service on the Internet of linked hypertext pages, was invented by **Tim Berners-Lee** (1989-91). Internet and Web are not the same thing.
2. In India, VSNL began public Internet service on 15 August 1995.
3. Terms: **ISP** (Internet Service Provider), **IP address** (unique address, e.g. 192.168.1.1; IPv4 is 32 bits, IPv6 is 128 bits), **domain name** (e.g. chseodisha.nic.in) resolved by **DNS**, **URL** (Uniform Resource Locator, e.g. `https://www.example.com/page.html`: protocol, domain, path), **HTTP/HTTPS**, **FTP**, **hyperlink**, **website**, **web page**, **home page**, **web server**, **bandwidth**.
4. Domain suffixes: .com (commercial), .org (organisation), .edu (education), .gov (government), .net (network), .in (India), .ac.in, .nic.in.
5. Services: WWW, e-mail, FTP, chat, video conferencing, e-commerce, e-banking, e-learning, social media, VoIP.
6. **Intranet** = private network within an organisation using Internet technology; **Extranet** = intranet extended to selected outside users.

**Worked example.** URL `https://www.chseodisha.nic.in/index.html`: protocol = https, domain = www.chseodisha.nic.in (nic.in = government domain), file = index.html.

**Common errors.** Using "Internet" and "web" as synonyms; thinking `.in` means Indian government (it is the country code).

> **🧠 Mnemonic — Parts of a URL**
> **"Please Don't Pass Files"**
> P — Protocol (https)
> D — Domain (www.site.com)
> P — Path (/folder)
> F — File (page.html)
> *Why it sticks:* left to right the address narrows down from service to the exact file.

### 3.2 Net browsing

**Definition.** **Browsing** is viewing web pages with a **web browser**, software that requests pages from web servers and renders them.

**Key facts**
1. Browsers: Google Chrome, Mozilla Firefox, Microsoft Edge/Internet Explorer, Safari, Opera.
2. Browser parts: address bar, tabs, back/forward/refresh, home, bookmarks/favourites, history, downloads, settings.
3. **Search engines** (Google, Bing, DuckDuckGo) index the web; use keywords, quotation marks for exact phrases, and operators; they are different from browsers.
4. Steps: open the browser > type URL or search term > press Enter > click hyperlinks.
5. **Cookies** are small files storing site information; **cache** stores page copies for faster loading; incognito/private mode does not save history.
6. A web portal provides many services (e.g. Odisha government portal).

**Worked example.** To find the CHSE Odisha website: open browser > search "CHSE Odisha" > select the official domain (nic.in/ac.in/gov) > check the HTTPS padlock.

**Common errors.** Typing a URL into a search box and expecting the exact page; trusting the first sponsored result; confusing a search engine with a browser.

### 3.3 E-mail

**Definition.** **E-mail (electronic mail)** is the exchange of messages and attachments over the Internet between users with e-mail addresses.

**Key facts**
1. Address format: `username@domain` (e.g. student@gmail.com); "@" = "at"; created by Ray Tomlinson (1971).
2. Parts of a message: **To**, **Cc** (carbon copy; visible to all), **Bcc** (blind carbon copy; hidden), **Subject**, body, attachment, signature.
3. Folders: Inbox, Sent, Drafts, Outbox, Spam/Junk, Trash.
4. Providers: Gmail, Yahoo, Outlook, Rediffmail, NIC mail; protocols: **SMTP** (sending), **POP3** and **IMAP** (receiving).
5. Advantages: fast, cheap, attachments, record keeping, reach many; disadvantages: spam, viruses, phishing, no guarantee of reading.
6. Steps to send: sign in > Compose > enter To, Subject, text > Attach file > Send. Reply, Reply All, Forward.
7. Netiquette: meaningful subject, polite tone, no ALL CAPS, don't open unknown attachments.

**Worked example.** To send a notice to 3 teachers without revealing addresses to each other: put your own address in To and the teachers' addresses in Bcc.

**Common errors.** Using Reply All unnecessarily; mistaking Cc for Bcc; sharing the password.

> **🧠 Mnemonic — Mail protocols**
> **"SMTP Sends, POP Pulls"**
> SMTP — Sending mail
> POP3 — Pulls (downloads) mail to the computer
> IMAP — Inbox stays on the server and is Mirrored
> *Why it sticks:* the S/P initials tell the direction.

### 3.4 Networking and its types

**Definition.** A **computer network** is a group of two or more computers and devices connected to share data, hardware (printers), software and resources.

**Key facts**
1. Benefits: resource sharing, communication, central backup, cost saving, reliability. Drawbacks: security risk, setup cost, failure of the server.
2. By geographical size:
   - **PAN** (Personal Area Network) - a few metres (Bluetooth phone to headset).
   - **LAN** (Local Area Network) - building/campus, up to a few km; high speed; owned by one organisation (computer lab).
   - **MAN** (Metropolitan Area Network) - a city (cable TV network, bank branches in a city).
   - **WAN** (Wide Area Network) - country or world; uses leased lines, satellites (the Internet is the biggest WAN).
3. By architecture: **client-server** (central server serves clients) and **peer-to-peer** (all equal).
4. Transmission media: wired (twisted pair, coaxial cable, optical fibre) and wireless (radio waves, microwave, infrared, Bluetooth, Wi-Fi, satellite). Fibre is fastest and immune to electrical noise.
5. Devices: **NIC** (network interface card), **hub**, **switch**, **bridge**, **router** (connects different networks and routes packets), **gateway**, **modem** (modulator-demodulator), **repeater**, **access point**.
6. Transmission modes: **simplex** (one way: TV, keyboard), **half duplex** (both ways, one at a time: walkie-talkie), **full duplex** (both at once: telephone).
7. Data units: bps, Kbps, Mbps, Gbps.

**Worked example.** A 100 MB file over a 10 Mbps line: 100 x 8 = 800 megabits / 10 = 80 seconds.

**Common errors.** Calling the Internet a LAN; confusing a hub (broadcasts to all) with a switch (sends to the intended port); ignoring the bits/bytes factor of 8.

> **🧠 Mnemonic — Network types by size**
> **"Please Let My World"**
> P — PAN (person)
> L — LAN (local building)
> M — MAN (metro city)
> W — WAN (wide world)
> *Why it sticks:* the initials ascend in size like a small room to the whole world.

### 3.5 Topology

**Definition.** **Network topology** is the geometrical arrangement of the nodes and links in a network.

**Key facts**
1. **Bus** - all nodes on one common backbone cable with terminators at the ends. Cheap, easy to install; a break in the cable stops the network; collisions increase with load.
2. **Star** - every node connects to a central hub/switch. Easy to add nodes and to find faults; failure of one cable affects only that node; failure of the hub brings the network down; most common in LANs.
3. **Ring** - each node connects to exactly two neighbours forming a closed loop; data moves in one direction (token passing); a node/cable failure can break the ring (a dual ring helps).
4. **Mesh** - every node connected to every other; fully connected needs n(n-1)/2 links; very reliable but expensive and complex; partial mesh is used on the Internet backbone.
5. **Tree** (hierarchical) - star networks joined to a bus/root; scalable; root failure splits the network.
6. **Hybrid** - combination of topologies.

**Rules.** Links in a full mesh of n nodes = n(n-1)/2; ports needed per node = n-1.

**Worked example.** A full mesh of 6 computers needs 6 x 5 / 2 = 15 links and 5 ports per computer.

**Common errors.** Saying a bus has a central hub; claiming a star has no single point of failure (the hub is one).

> **🧠 Mnemonic — Topologies**
> **"Big Stars Run Many Trees, Hybridly"**
> B — Bus
> S — Star
> R — Ring
> M — Mesh
> T — Tree
> H — Hybrid
> *Why it sticks:* the initials mirror the order in which textbooks present them.

### 3.6 Computer crime

**Definition.** **Computer (cyber) crime** is any illegal act in which a computer or network is the target, tool or place of the crime.

**Key facts**
1. Types: **hacking** (unauthorised access), **cracking**, **phishing** (fake mails/sites stealing credentials), **identity theft**, **credit/debit card fraud**, **cyber stalking and bullying**, **pornography**, **software piracy** (illegal copying), **virus/worm/ransomware attacks**, **denial of service (DoS)**, **spamming**, **cyber terrorism**, **online financial fraud (vishing, smishing)**.
2. Indian law: the **Information Technology Act, 2000** (amended 2008) deals with cyber offences; the Indian Penal Code covers related crimes; cyber cells and the portal cybercrime.gov.in handle complaints; helpline 1930 for financial fraud.
3. Prevention: strong and unique passwords, two-factor authentication, never share OTP/PIN, verify links and URLs, use licensed software, firewalls and updated anti-virus, avoid public Wi-Fi for banking, regular backups, privacy settings on social media.
4. Intellectual property: **copyright**, **patents**, **trademarks**; plagiarism is copying others' work.
5. Ethics: respect privacy, do not hack, acknowledge sources, no cyber bullying.

**Worked example.** A message says "Your bank account is blocked, click here and enter your OTP": a phishing attempt. Do not click; report to the bank and cybercrime.gov.in.

**Common errors.** Believing that hacking always means a crime (ethical hacking is authorised); sharing OTP with "bank staff".

> **🧠 Mnemonic — Common cyber threats**
> **"Hot Peppers Spice Dishes"**
> H — Hacking
> P — Phishing
> S — Spamming / Spoofing
> D — Denial of service
> *Why it sticks:* spicy peppers hurt the unwary, as do these attacks.

### 3.7 Components required for the Internet

**Definition.** The hardware, software and services needed to connect a computer to the Internet.

**Key facts**
1. **Computer/device** (PC, laptop, smartphone) with a **NIC** or Wi-Fi adapter.
2. **Modem** (modulator-demodulator): converts digital data to analog signals for telephone/cable lines and back; broadband modems (ADSL, cable) or Wi-Fi routers; mobile data uses the SIM and cellular network (3G/4G/5G).
3. **Telephone line / cable / optical fibre / wireless (Wi-Fi, satellite) connection.**
4. **ISP account** (BSNL, Jio, Airtel, ACT) with user name/password and a plan (speed, data limit).
5. **Software**: operating system with TCP/IP, **web browser**, e-mail client, connection software/drivers.
6. **Router** for sharing a connection among many devices; **switch** in LAN.
7. Connection types: dial-up (slow, up to 56 kbps), broadband (DSL, cable, fibre-to-home), wireless/mobile, leased line, VSAT.

**Rules.** Dial-up uses the telephone line so voice calls and the Internet cannot run together; broadband allows both.

**Worked example.** At home: laptop + Wi-Fi router/modem + fibre line from ISP + browser = Internet access.

**Common errors.** Saying the modem is software; forgetting that an ISP is needed.

> **🧠 Mnemonic — Needs for Internet access**
> **"Can My ISP Bring Wonderful Things"**
> C — Computer (device)
> M — Modem/router
> I — ISP account
> B — Browser (software)
> W — Wires or Wireless link
> *Why it sticks:* a sentence listing each item you must have.

### 3.8 Saving and printing web files

**Definition.** Storing a web page or its parts on the computer and printing a hard copy.

**Key facts**
1. **Save a page**: browser menu > Save page as (Ctrl+S): choose "Web page, complete (.htm + folder)", "Web page, HTML only", or "Text file"; or print to PDF.
2. **Save an image**: right-click > Save image as. **Save a link target / download a file**: right-click > Save link as; downloads are listed in the Downloads folder (Ctrl+J).
3. **Print**: Ctrl+P > select printer, pages, copies, layout > Print; use Print Preview; "Save as PDF" prints to a file.
4. **Bookmark/Favourites** (Ctrl+D) save only the address, not the content.
5. Copy text: select > Ctrl+C > paste in Word with Paste Special > Unformatted Text.
6. Respect copyright when reusing content; cite sources.

**Worked example.** Saving a result page: open the page > Ctrl+P > Destination: Save as PDF > Save, creating result.pdf.

**Common errors.** Assuming a bookmark stores the page offline; saving only HTML and losing images.

### 3.9 Applications of computers: education

**Definition.** Using computers for teaching, learning and administration.

**Key facts**
1. Computer-Assisted Learning (CAL), e-learning, smart classes, virtual classrooms, online courses (SWAYAM, DIKSHA, NPTEL), educational CDs, simulations and labs.
2. Online examinations and results, admission and attendance management, digital libraries, research via the Internet, language labs.
3. Benefits: self-paced learning, visual understanding, wide access; limitations: cost, screen time, lack of personal contact.

**Common errors.** Stating that computers replace teachers.

### 3.10 Applications of computers: medical science

**Definition.** Use of computers for diagnosis, treatment, records and research.

**Key facts**
1. Diagnostic imaging: CT scan, MRI, ultrasound, ECG, EEG; pathology automation.
2. Patient monitoring (ICU), electronic health records, hospital management and appointment systems, telemedicine, robotic surgery, drug design and research, medical databases.
3. Computers supply speed and accuracy but doctors take decisions.

**Common errors.** Believing an ECG machine is purely analog (modern ones digitise the signals).

### 3.11 Applications of computers: business

**Definition.** Use of computers for commercial transactions and management.

**Key facts**
1. Accounting (Tally), payroll, inventory, billing, point of sale (POS) and bar codes, banking (ATM, net banking, UPI, core banking), stock exchanges (online trading), marketing and advertising, e-commerce (Amazon, Flipkart), data analysis, MIS (Management Information System), teleconferencing.
2. e-commerce types: B2B, B2C, C2C; payment gateways.
3. Benefits: speed, accuracy, reduced paperwork.

**Common errors.** Mixing e-commerce (trade) with e-governance (administration).

### 3.12 Applications of computers: entertainment

**Definition.** Use of computers for leisure and media.

**Key facts**
1. Video games, animation and special effects (CGI), music and video editing, streaming (OTT: YouTube, Netflix), digital cameras and photo editing, virtual and augmented reality, e-books, social media.
2. Multimedia = text + graphics + audio + video + animation.

**Common errors.** Taking multimedia as only video.

### 3.13 Applications of computers: social services

**Definition.** Use of computers to deliver public services and welfare.

**Key facts**
1. **e-Governance**: online ration cards, land records (Bhulekh in Odisha), certificates, income tax e-filing, passport, railway reservation (IRCTC), Aadhaar, DigiLocker, Common Service Centres, e-Seva.
2. Disaster management and early warning (cyclone tracking), police and crime records, public distribution, pensions through direct benefit transfer, helpline services, e-voting and election management.
3. Aids for the disabled: screen readers, speech recognition, Braille printers.

**Common errors.** Listing e-governance only as websites; it also covers back-office digitisation.

### 3.14 Applications of computers: research

**Definition.** Use of computers for collecting, analysing, simulating and publishing research data.

**Key facts**
1. Data analysis and statistics (SPSS, R, Excel), simulations (weather, nuclear, aerodynamics), supercomputers (PARAM), space research (ISRO), bioinformatics and genome mapping, digital libraries, literature search, remote sensing and GIS, artificial intelligence and machine learning, collaboration over the Internet.
2. Allows experiments that are too dangerous, expensive or slow to perform physically.

**Common errors.** Treating simulation as the same as real experimentation.

> **🧠 Mnemonic — Application areas**
> **"Every Man Believes Easy Solutions Rock"**
> E — Education
> M — Medical science
> B — Business
> E — Entertainment
> S — Social services
> R — Research
> *Why it sticks:* the six initials follow the syllabus order of applications.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Characteristics of a computer | "SAD VAS" | S — Speed; A — Accuracy; D — Diligence; V — Versatility; A — Automation; S — Storage |
| 2 | Units of storage (small to large) | "Big Boys Keep Many Games To Play" | B — Bit; B — Byte; K — Kilobyte; M — Megabyte; G — Gigabyte; T — Terabyte; P — Petabyte |
| 3 | Components of the computer system | "I-CPU-O-S" | I — Input unit; C — Control unit; P — (Arithmetic) Processing: ALU; U — Unit memory (primary); O — Output unit; S — Secondary storage |
| 4 | Problem-solving steps | "Dear Alice, Don't Code Too Dangerously" | D — Define the problem; A — Analyse; D — Design (algorithm/flowchart); C — Code; T — Test and debug; D — Document |
| 5 | Special readers | "OMR marks, OCR chars, MICR cheques" | OMR — Optical Mark Reader (bubbles / answer sheets); OCR — Optical Character Reader (printed text); MICR — Magnetic Ink Character Reader (bank cheques); BCR — Bar Code Reader (shop products) |
| 6 | Size order of computers | "Super Men Make Money" | Super — Supercomputer; Men — Mainframe; Make — Mini; Money — Micro |
| 7 | Generation technologies | "Very Tall Indians Make Awesome things" | Very — Vacuum tube (1st); Tall — Transistor (2nd); Indians — Integrated circuit (3rd); Make — Microprocessor (4th); Awesome — Artificial intelligence (5th) |
| 8 | ROM family in order of flexibility | "Please Eat Every Fruit" | P — PROM; E — EPROM; E — EEPROM; F — Flash |
| 9 | Memory hierarchy (fast to slow) | "Really Clever Rabbits Hop Slowly" | R — Registers; C — Cache; R — RAM; H — Hard disk; S — Slow tape/optical (offline) |
| 10 | Language translators | "AIC: Assemble, Interpret, Compile" | A — Assembler: assembly language to machine; I — Interpreter: line by line; C — Compiler: all at once |
| 11 | Types of OS | "Big Mice Take Meals, Real Dogs Never" | B — Batch; M — Multiprogramming / Multitasking; T — Time-sharing; M — Multiuser; R — Real-time; D — Distributed; N — Network |
| 12 | Software classification | "SUA" | S — System software (OS, translators); U — Utility software (disk tools, antivirus); A — Application software (Word, Tally) |
| 13 | Internal DOS commands | "DIR CLS Copies Dead Records, Typing Many Details" | DIR, CLS, COPY, DEL, REN, TYPE, MD, (CD) — internal commands; *External ones to separate out:* "FCA TX" — Format, Chkdsk, Attrib, Tree, Xcopy |
| 14 | Malware kinds | "VW TRAS" | V — Virus; W — Worm; T — Trojan; R — Ransomware; A — Adware; S — Spyware |
| 15 | Word edit shortcuts | "Xtra Copies, Very Zero" | X — Cut (Ctrl+X); C — Copy; V — Paste; Z — Undo |
| 16 | Word paragraph indent types | "Left, Right, First, Hang" | L — Left; R — Right; F — First line; H — Hanging |
| 17 | Mail merge steps | "My Dog Eats Pizza" | M — Main document; D — Data source; E — Embed (insert) merge fields; P — Preview and print/merge |
| 18 | Excel chart types | "Cool Boys Like Playing Annual Sports" | C — Column; B — Bar; L — Line; P — Pie; A — Area; S — Scatter |
| 19 | Excel error codes | "Zero Names Value Refs" | #DIV/0! — Zero division; #NAME? — unknown Name; #VALUE! — wrong Value type; #REF! — bad cell Reference |
| 20 | Animation vs Transition | "A inside, T between" | Animation — inside a slide (objects); Transition — between slides |
| 21 | Access objects | "TQ For Real Mastery" | T — Tables; Q — Queries; F — Forms; R — Reports; M — Macros (and Modules) |
| 22 | Integrity types | "EDR" | E — Entity (primary key unique, not null); D — Domain (valid values); R — Referential (foreign key matches) |
| 23 | Parts of a URL | "Please Don't Pass Files" | P — Protocol (https); D — Domain (www.site.com); P — Path (/folder); F — File (page.html) |
| 24 | Mail protocols | "SMTP Sends, POP Pulls" | SMTP — Sending mail; POP3 — Pulls (downloads) mail to the computer; IMAP — Inbox stays on the server and is Mirrored |
| 25 | Network types by size | "Please Let My World" | P — PAN (person); L — LAN (local building); M — MAN (metro city); W — WAN (wide world) |
| 26 | Topologies | "Big Stars Run Many Trees, Hybridly" | B — Bus; S — Star; R — Ring; M — Mesh; T — Tree; H — Hybrid |
| 27 | Common cyber threats | "Hot Peppers Spice Dishes" | H — Hacking; P — Phishing; S — Spamming / Spoofing; D — Denial of service |
| 28 | Needs for Internet access | "Can My ISP Bring Wonderful Things" | C — Computer (device); M — Modem/router; I — ISP account; B — Browser (software); W — Wires or Wireless link |
| 29 | Application areas | "Every Man Believes Easy Solutions Rock" | E — Education; M — Medical science; B — Business; E — Entertainment; S — Social services; R — Research |

---

## Sources
- Prescribed Basic Computer Education text of the Council of Higher Secondary Education, Odisha (OSBTPP, Bhubaneswar); standard school-level computer-science textbooks (NCERT Computer Science concepts) for general definitions.
- Parent syllabus: `../OD_Class-11_Commerce.md` section 3.8.
- Version-specific menu paths (Office 2003 vs 2007+) follow standard Microsoft Office conventions.
