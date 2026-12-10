---
notes_for: school|RJ|Class-09
board: RBSE / BSER
level: Class 9 (Secondary)
subject: Information Technology
textbook: BSER Class 9 IT syllabus (no NCERT textbook prescribed)
session: 2026-27
units_covered: 4
mnemonic_count: 8
last_written: 2026-10-06
---

# Rajasthan Class 9 — Information Technology: Complete Study Notes

*Based on the syllabus in `../RJ_Class-09.md` §3.7*

## How to use these notes

Four units (I–IV) are `##` sections; every sub-topic listed in §3.7 is a `###`. Each has a definition, key facts, rules, an example, common errors and mnemonics. Mnemonics are listed at the end.

> ⚠️ Unverified — The syllabus gives no prescribed textbook, the four units sum to 70 marks, and the practical breakdown for Class 9 was not confirmed. Content is standard computer-fundamentals; menu names refer to Microsoft Office as commonly taught (versions differ).

---

## Unit I — Computer Introduction (20 marks)

### 1.1 Definition and characteristics of a computer

**Definition.** A **computer** is an electronic device that accepts data, processes it under a stored program, and gives information as output.

**Key facts**
1. **Characteristics:** speed, accuracy, diligence (no fatigue), versatility, storage, automation, no IQ (does only what it is told).
2. Data = raw facts; information = processed data.
3. Cycle: **Input → Process → Output** (with Storage).

**Worked example.** Typing marks (input) → calculating total (processing) → report card (output).

**Common errors.** Saying a computer "thinks"; it follows instructions.

> **🧠 Mnemonic — characteristics of a computer**
> **"SAD VASt"** — **S**peed, **A**ccuracy, **D**iligence, **V**ersatility, **A**utomation, **St**orage.
> *Why it sticks:* a sad computer is still vast in capability.

### 1.2 Types of computers

**Key facts**
1. By size: **supercomputer** (weather, space), **mainframe** (banks), **minicomputer**, **microcomputer** (PC, laptop, tablet).
2. By type of data: **analog**, **digital**, **hybrid**.
3. By purpose: general purpose and special purpose.
4. Examples: PARAM (India's supercomputer series).

**Common errors.** Calling a laptop a mainframe.

### 1.3 Generations of computers

**Key facts**

| Gen | Period | Technology | Example |
|---|---|---|---|
| 1st | 1940–56 | Vacuum tubes | ENIAC, UNIVAC |
| 2nd | 1956–63 | Transistors | IBM 1401 |
| 3rd | 1964–71 | Integrated circuits (IC) | IBM 360 |
| 4th | 1971–present | Microprocessor (VLSI) | PCs |
| 5th | present/future | Artificial intelligence, ULSI | AI systems |

1. **Charles Babbage** is the "father of the computer" (Analytical Engine).
2. Each generation is smaller, faster, cheaper.

**Worked example.** A transistor-based machine from 1960 belongs to the second generation.

**Common errors.** Placing ICs in the 2nd generation.

> **🧠 Mnemonic — generation technologies**
> **"Very Tall Instructors Make Awesome"** — **V**acuum tube, **T**ransistor, **I**C, **M**icroprocessor, **A**I.
> *Why it sticks:* the letters run V-T-I-M-A in generation order.

### 1.3a Block diagram of a computer

**Key facts.** Input unit → **CPU** (ALU + Control Unit + registers) with **Memory** → Output unit. **ALU** does arithmetic and logic; **CU** directs operations; memory stores data and instructions. (The sub-topic is listed as "block diagram".)

**Worked example.** Pressing a key (input), CU fetches an instruction, ALU adds, result shown on screen (output).

**Common errors.** Calling the cabinet "the CPU".

### 1.4 Memory — primary, secondary, cache, units

**Key facts**
1. **Primary:** RAM (volatile, read–write), ROM (non-volatile, holds boot instructions).
2. **Cache:** very fast memory between CPU and RAM.
3. **Secondary:** hard disk, SSD, CD/DVD, pen drive, memory card; non-volatile, large.
4. **Units:** 8 bits = 1 byte; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
5. **Speed order:** register > cache > RAM > secondary.

**Worked example.** 2 GB = 2 × 1024 MB = 2048 MB.

**Common errors.** Saying ROM is volatile.

> **🧠 Mnemonic — memory units**
> **"Big Kids Make Great Teddy Pandas"** — **B**yte, **K**B, **M**B, **G**B, **T**B, **P**B (each ×1024).
> *Why it sticks:* ascending alphabetical-like order.

### 1.5 Hardware and software

**Key facts**
1. **Hardware**: physical parts (monitor, keyboard).
2. **Software**: programs; **system software** (OS, utilities, language translators), **application software** (Word, games), **utility** (antivirus).
3. Examples of OS: Windows, Linux, Android.
4. **Firmware** sits in between.

**Common errors.** Calling software "touchable".

### 1.6 Input and output devices

**Key facts**
1. **Input:** keyboard, mouse, scanner, microphone, webcam, joystick, light pen, barcode reader, touch screen, OMR/OCR.
2. **Output:** monitor (soft copy), printer (hard copy: dot-matrix, inkjet, laser), speaker, plotter, projector.
3. Touch screens are both.

**Worked example.** A scanner converts paper into digital images: input device.

**Common errors.** Calling a touch screen "only output".

---

## Unit II — Communication and Internet Technology (20 marks)

### 2.1 Data communication

**Key facts**
1. Elements: **sender, message, medium, receiver, protocol**.
2. Modes: **simplex** (one way, TV), **half duplex** (both, one at a time, walkie-talkie), **full duplex** (both together, phone).
3. **Bandwidth** = data capacity per second (bps).
4. Media: wired (twisted pair, coaxial, optical fibre), wireless (radio, microwave, satellite, Bluetooth, Wi-Fi).

**Common errors.** Mixing half duplex and full duplex.

> **🧠 Mnemonic — transmission modes**
> **"One-way, Taking turns, Both ways"** — Simplex, Half duplex, Full duplex.
> *Why it sticks:* the count 1, ½, 2 mirrors the paths.

### 2.2 Computer networks — LAN, MAN, WAN

**Key facts**
1. **LAN**: one building/campus; **MAN**: a city; **WAN**: country or world (Internet is the largest WAN).
2. **PAN**: personal (Bluetooth).
3. Benefits: resource sharing, communication, central data.
4. Devices: NIC, hub, switch, router, modem.

**Worked example.** A school computer lab joined by a switch is a LAN.

**Common errors.** Mixing up MAN and WAN.

### 2.3 Topologies

**Key facts.** **Bus** (one backbone cable), **Star** (central hub/switch; most common), **Ring**, **Mesh** (every node linked), **Tree**.

| Topology | Advantage | Drawback |
|---|---|---|
| Bus | cheap | one break fails all |
| Star | easy to add nodes | hub failure |
| Ring | equal access | one break stops flow |
| Mesh | very reliable | costly |

**Worked example.** Most school labs use a star topology.

**Common errors.** Saying a star topology has no central node.

> **🧠 Mnemonic — topologies**
> **"Bus Stops Run Mostly Tight"** — **B**us, **S**tar, **R**ing, **M**esh, **T**ree.
> *Why it sticks:* a bus journey with stops.

### 2.4 The Internet

**Key facts.** A global **network of networks**; began as **ARPANET** (1969); uses **TCP/IP**; each device has an **IP address**; **ISP** supplies the connection; **URL** is the web address; **domain names** (.com, .gov.in, .edu).

**Common errors.** Calling the Internet and the Web the same.

### 2.5 The World Wide Web

**Key facts.** Collection of web pages linked by **hyperlinks**; invented by **Tim Berners-Lee** (1989); uses **HTTP/HTTPS**, **HTML**; a web server hosts pages.

**Worked example.** `https://www.rajeduboard.rajasthan.gov.in`: https (protocol), www (host), domain name, `.gov.in` (domain type).

**Common errors.** Thinking the Web is a physical thing.

### 2.6 Browsers and search engines

**Key facts.** **Browser**: software to view web pages (Chrome, Firefox, Edge, Safari). **Search engine**: finds pages by keywords (Google, Bing). Bookmarks, history, cookies.

**Common errors.** Calling Google "the Internet".

### 2.7 Email

**Key facts.** Electronic mail: address `name@domain`; **To, Cc, Bcc**, subject, attachment; inbox, sent, spam. Protocols: SMTP (send), POP3/IMAP (receive).

**Worked example.** Cc shows the other recipients; Bcc hides them.

**Common errors.** Using "Reply All" unnecessarily.

### 2.8 Internet services

**Key facts.** Email, chat, **video conferencing**, e-commerce, **online banking**, **e-learning**, **cloud storage**, social media, file transfer (FTP), downloads/uploads.

---

## Unit III — Processing Tools (20 marks)

### 3.1 Microsoft Windows — desktop, file management, accessories, control panel

**Key facts**
1. **Desktop:** icons, taskbar, Start menu, recycle bin; **window** parts (title bar, menu bar, scroll bars).
2. **File management:** file, folder, path (e.g. `C:\Docs\file.txt`), copy (Ctrl+C), cut (Ctrl+X), paste (Ctrl+V), delete, rename (F2); File Explorer.
3. **Accessories:** Notepad, Paint, Calculator, WordPad.
4. **Control Panel/Settings:** display, date and time, uninstall programs, printers.
5. Shortcuts: Ctrl+Z undo, Ctrl+Y redo, Ctrl+A select all, Alt+F4 close, Win+D desktop.

**Worked example.** To copy a file: right-click → Copy, go to the destination folder → Paste.

**Common errors.** Confusing Cut (moves) with Copy (duplicates).

> **🧠 Mnemonic — shortcut keys**
> **"C-X-V = Copy, eXcise (cut), Visit (paste)"** — Ctrl+C copy; Ctrl+X cut; Ctrl+V paste.
> *Why it sticks:* the keys sit side by side X-C-V on the keyboard.

### 3.2 Microsoft Word — editing, formatting, tables, mail merge, printing

**Key facts**
1. **Editing:** type, select, cut/copy/paste, find/replace (Ctrl+H), spell-check (F7), undo.
2. **Formatting:** bold (Ctrl+B), italic (Ctrl+I), underline (Ctrl+U); font, size, colour; alignment (left, centre, right, justify); line spacing; bullets and numbering; page borders; header/footer.
3. **Tables:** Insert → Table; rows, columns, merge/split cells, borders.
4. **Mail merge:** combines a **main document** with a **data source** to produce personalised letters (name, address).
5. **Printing:** Ctrl+P; print preview, page range, copies, orientation (portrait/landscape).
6. File saved as `.docx`.

**Worked example.** To send the same invitation to 40 guests: write the letter, insert fields (<<Name>>), link the guest list, Finish & Merge.

**Common errors.** Pressing Enter at the end of every line.

### 3.3 Microsoft PowerPoint — slides, layouts, transitions, animation, slide show

**Key facts**
1. A **presentation** is a set of **slides**; layouts (Title, Title+Content, Blank); design themes.
2. **Transitions**: effect between slides; **Animation**: effect on objects within a slide.
3. **Slide show**: F5 from beginning, Shift+F5 from current; Esc ends.
4. File saved as `.pptx`.
5. Slide sorter, notes page, handouts.

**Worked example.** To make a title appear with a Fade: select the title → Animations → Fade.

**Common errors.** Confusing transition with animation.

> **🧠 Mnemonic — transition vs animation**
> **"Trans = between slides, Ani = on the object"**
> *Why it sticks:* "transport" moves you between places, "animal" lives on the page.

---

## Unit IV — ICT Applications and Social Impact (10 marks)

### 4.1 E-learning

**Key facts.** Learning with electronic media; examples: **DIKSHA**, **SWAYAM**, YouTube lectures, virtual classrooms; benefits: anytime/anywhere, self-paced; limits: access, screen time, digital divide.

### 4.2 E-governance

**Key facts.** Use of ICT by government for services; examples: **Aadhaar**, **DigiLocker**, **UMANG**, e-filing of income tax, **Rajasthan e-Mitra** kiosks and the **Raj-eGov** portal (SSO ID).

> ⚠️ Unverified — The Rajasthan e-Mitra and SSO ID mentions are regional examples from general knowledge, not from the syllabus.

**Worked example.** Paying an electricity bill through e-Mitra instead of queuing at the office is e-governance.

### 4.3 Social networking

**Key facts.** Platforms for connecting people (Facebook, Instagram, X, WhatsApp); uses: communication, awareness; risks: cyberbullying, fake news, privacy loss.

### 4.4 Digital literacy

**Key facts.** Ability to use digital technology safely and effectively: operate devices, search, evaluate sources, create content, communicate; **digital divide** is the gap between those with and without access; **digital footprint** is the trace of one's online activity.

### 4.5 Cyber security and safe practice

**Key facts**
1. Threats: **virus**, **worm**, **trojan**, **phishing**, **hacking**, spyware, ransomware, identity theft.
2. Safe practice: strong, unique passwords; two-factor authentication; antivirus and updates; don't share OTPs; check links; privacy settings.
3. **Cyber crime** reporting: 1930 helpline, cybercrime.gov.in.

**Worked example.** A message asking for your bank PIN "to avoid a block" is phishing; do not respond.

**Common errors.** Reusing one password everywhere.

> **🧠 Mnemonic — safe password rule**
> **"LUNS"** — **L**ong, **U**nique, **N**umbers and symbols, **S**ecret.
> *Why it sticks:* a good password is "luns" (lunch) you do not share.

### 4.6 Social impact of ICT

**Key facts.** Positive: jobs, access to knowledge, digital banking, telemedicine. Negative: **e-waste**, addiction, privacy loss, job displacement. Ethics: copyright, plagiarism, **netiquette**, IT Act 2000.

**Worked example.** Copying a paragraph from a site without acknowledgement is plagiarism.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer characteristics | SAD VASt | Speed, Accuracy, Diligence, Versatility, Automation, Storage |
| 2 | Generation technologies | Very Tall Instructors Make Awesome | Vacuum tube, Transistor, IC, Microprocessor, AI |
| 3 | Memory units | Big Kids Make Great Teddy Pandas | Byte, KB, MB, GB, TB, PB |
| 4 | Transmission modes | One-way, Taking turns, Both ways | simplex, half, full duplex |
| 5 | Topologies | Bus Stops Run Mostly Tight | Bus, Star, Ring, Mesh, Tree |
| 6 | Shortcut keys | C-X-V | Copy, Cut, Paste |
| 7 | Transition vs animation | Trans = between, Ani = on | slide change vs object effect |
| 8 | Password rule | LUNS | Long, Unique, Numbers/symbols, Secret |

---

## Sources

Parent syllabus `../RJ_Class-09.md` §3.7 (BSER Class 9 *anudeshika* as transcribed); standard computer-fundamentals references.
