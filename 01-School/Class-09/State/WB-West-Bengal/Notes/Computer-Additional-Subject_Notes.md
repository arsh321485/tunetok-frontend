---
notes_for: school|WB|Class-09
board: WBBSE
level: Class 9 (Secondary)
subject: Computer — Additional Subject
textbook: Computer (additional subject; no prescribed text established)
session: 2026-27
mnemonic_count: 7
last_written: 2026-10-06
---

# WBBSE Class 9 — Computer (Additional Subject): Complete Study Notes

*Based on the syllabus in `../WB_Class-09.md` §3.9 · Subject code COMP*

## How to use these notes

The parent syllabus gives Computer as an additional subject with a "typical scope" list. Each item is a `##` unit with its elements as `###` headings, in syllabus order. Each has definition, key facts, rules, a worked example, common errors and a mnemonic where there is something to memorise. All mnemonics are gathered at the end.

> ⚠️ Unverified — The syllabus describes only a typical scope for Computer at Class 9; no prescribed WBBSE textbook, chapter list or marks scheme was established, and the subject is outside the 1,400-mark totals. The notes follow the typical scope as standard secondary-level computer studies.

---

## Unit 1 — Computer organisation

### 1.1 Computer organisation

**Definition.** A **computer** is an electronic device that accepts input, processes it under stored instructions and gives output. **Computer organisation** is the arrangement of its parts.

**Key facts**
1. Basic units: input unit, CPU (ALU + control unit + registers), memory, output unit.
2. Information processing cycle: input → process → output → storage.
3. Memory: primary (RAM — volatile, ROM — non-volatile), secondary (hard disk, SSD, pen drive).
4. Units: 1 byte = 8 bits; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB.
5. Input devices: keyboard, mouse, scanner. Output devices: monitor, printer, speaker.

**Worked example.** A 4 GB pen drive holds 4 × 1024 = 4096 MB.

**Common errors**
- Calling RAM permanent storage.
- Treating the CPU as the whole computer.

> **🧠 Mnemonic — IPO-S cycle**
> **"IPOS"**
> I — Input; P — Processing; O — Output; S — Storage
> *Why it sticks:* a short word for the four stages.

> **🧠 Mnemonic — data units**
> **"Big Kids Make Great Teams"**
> B — Byte; K — Kilobyte; M — Megabyte; G — Gigabyte; T — Terabyte
> *Why it sticks:* each is 1024 times the one before.

---

## Unit 2 — Operating systems and file management

### 2.1 Operating systems

**Definition.** An **operating system (OS)** is system software that manages hardware and software and provides an interface to the user.

**Key facts**
1. Functions: process, memory, file and device management, and security.
2. Examples: Windows, Linux, macOS, Android.
3. Interfaces: command-line (CLI) and graphical (GUI).

**Worked example.** Pressing Ctrl+Alt+Delete in Windows opens the task manager, a process-management function.

**Common errors**
- Calling MS Word an operating system.

### 2.2 File management

**Definition.** **File management** is organising files in folders (directories).

**Key facts**
1. File name = base name + extension (.docx, .xlsx, .pptx, .txt, .jpg).
2. Operations: create, open, copy, move, rename, delete, search.
3. Shortcuts: Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+Z undo.

**Worked example.** Report.docx is a Word document; Budget.xlsx is a spreadsheet.

**Common errors**
- Deleting a file when only a shortcut was meant.

> **🧠 Mnemonic — keyboard shortcuts**
> **"C Copy, X Cut, V Paste, Z Undo"**
> Ctrl+C; Ctrl+X; Ctrl+V; Ctrl+Z
> *Why it sticks:* X looks like scissors; V looks like a downward drop.

---

## Unit 3 — Office applications

### 3.1 Word processing

**Definition.** A **word processor** (MS Word, LibreOffice Writer) creates, edits and formats text documents.

**Key facts**
1. Features: fonts, alignment, bullets, tables, header and footer, spell check, page setup, mail merge.
2. Save, Save As, Print.

**Worked example.** To centre a heading: select the text and press Ctrl+E.

**Common errors**
- Using spaces instead of tabs to align text.

### 3.2 Spreadsheets with formulae and charts

**Definition.** A **spreadsheet** arranges data in rows and columns of cells; a **cell** is addressed by column letter and row number (A1).

**Key facts**
1. Formulas start with "=" (e.g. =A1+B1).
2. Functions: SUM, AVERAGE, MAX, MIN, COUNT, IF.
3. Chart types: column, bar, line, pie.
4. Cell references: relative (A1), absolute ($A$1).

**Worked example.** =SUM(B2:B6) adds cells B2 to B6.

**Common errors**
- Forgetting "=" before a formula.

> **🧠 Mnemonic — spreadsheet functions**
> **"Sum Av Max Min Count If"**
> SUM — total; AVERAGE — mean; MAX — largest; MIN — smallest; COUNT — number of entries; IF — condition
> *Why it sticks:* the six commonest functions in one chant.

### 3.3 Presentations

**Definition.** A **presentation** (PowerPoint, Impress) is a set of slides to communicate ideas.

**Key facts**
1. Elements: slide layouts, themes, animations, transitions, notes.
2. Keep points short; use visuals.

**Worked example.** F5 starts the slide show from the beginning.

**Common errors**
- Putting full paragraphs on slides.

---

## Unit 4 — Introductory programming

### 4.1 Programming concepts

**Definition.** A **program** is a set of instructions. An **algorithm** is a step-by-step procedure; a **flowchart** is its diagram.

**Key facts**
1. Flowchart symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrow (flow).
2. Language levels: machine, assembly, high-level (compiled or interpreted).
3. Control structures: sequence, selection (if), iteration (loop).

**Worked example.** Algorithm to add two numbers: Start; read A, B; Sum = A + B; print Sum; Stop.

**Common errors**
- Using the wrong flowchart symbol for a decision.

> **🧠 Mnemonic — flowchart symbols**
> **"Oval Starts, Parallelogram Puts, Rectangle Runs, Diamond Decides"**
> Oval — start/stop; Parallelogram — input/output; Rectangle — process; Diamond — decision
> *Why it sticks:* an alliterative verb for each shape.

---

## Unit 5 — Databases

### 5.1 Databases

**Definition.** A **database** is an organised collection of related data; a **DBMS** manages it (MS Access, MySQL).

**Key facts**
1. Terms: table, record (row), field (column), primary key (unique identifier).
2. Operations: add, edit, delete, sort, search, query.

**Worked example.** In a Student table, Roll No is the primary key because it is unique.

**Common errors**
- Confusing record and field.

---

## Unit 6 — Networking and the internet

### 6.1 Networking

**Definition.** A **network** connects computers to share data and resources.

**Key facts**
1. Types by size: PAN, LAN, MAN, WAN.
2. Topologies: bus, star, ring.
3. Devices: modem, router, switch, hub; media: wired (cable) and wireless (Wi-Fi).

**Worked example.** A school computer lab network is a LAN.

**Common errors**
- Calling the Internet a LAN.

> **🧠 Mnemonic — network types by size**
> **"Pretty Little Marigolds Wilt"**
> P — PAN; L — LAN; M — MAN; W — WAN
> *Why it sticks:* the sentence grows from small to large.

### 6.2 Internet

**Definition.** The **Internet** is a global network of networks; the **World Wide Web** is the collection of pages on it.

**Key facts**
1. Services: email, search engines, social media, e-commerce.
2. Terms: URL, browser, ISP, HTTP, download, upload.
3. Email address format: name@domain.

**Worked example.** In https://www.example.com, "https" is the protocol, "www.example.com" the domain.

**Common errors**
- Treating the Web and the Internet as the same.

---

## Unit 7 — Cyber safety

### 7.1 Cyber safety

**Definition.** **Cyber safety** is using the Internet responsibly and protecting data and identity.

**Key facts**
1. Threats: virus, malware, phishing, hacking, cyberbullying, identity theft.
2. Protection: strong passwords, antivirus, firewalls, updates, not sharing personal information.
3. Cybercrime can be reported to the national portal (cybercrime.gov.in) or 1930.

**Worked example.** A strong password mixes upper and lower case, numbers and symbols and is at least eight characters.

**Common errors**
- Clicking unknown links in email.

> ⚠️ Unverified — The 1930 cybercrime helpline number and portal address are from general knowledge of the national system, not from the WBBSE syllabus.

> **🧠 Mnemonic — safe online behaviour**
> **"THINK"**
> T — Is it True?; H — Is it Helpful?; I — Is it Inspiring?; N — Is it Necessary?; K — Is it Kind?
> *Why it sticks:* a standard digital-citizenship checklist before posting.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | IPO-S cycle | "IPOS" | I — Input; P — Processing; O — Output; S — Storage |
| 2 | data units | "Big Kids Make Great Teams" | B — Byte; K — Kilobyte; M — Megabyte; G — Gigabyte; T — Terabyte |
| 3 | keyboard shortcuts | "C Copy, X Cut, V Paste, Z Undo" | Ctrl+C; Ctrl+X; Ctrl+V; Ctrl+Z |
| 4 | spreadsheet functions | "Sum Av Max Min Count If" | SUM — total; AVERAGE — mean; MAX — largest; MIN — smallest; COUNT — number of entries; IF — condition |
| 5 | flowchart symbols | "Oval Starts, Parallelogram Puts, Rectangle Runs, Diamond Decides" | Oval — start/stop; Parallelogram — input/output; Rectangle — process; Diamond — decision |
| 6 | network types by size | "Pretty Little Marigolds Wilt" | P — PAN; L — LAN; M — MAN; W — WAN |
| 7 | safe online behaviour | "THINK" | T — Is it True?; H — Is it Helpful?; I — Is it Inspiring?; N — Is it Necessary?; K — Is it Kind? |

---

## Sources
- Parent syllabus: `../WB_Class-09.md` §3.9 (WBBSE Class 9, 2026-27).
- West Bengal School Education Department, Banglar Shiksha "Subject Offered" scheme (subjects, 40/40/90 + 10 IFE pattern).
- Prescribed WBBSE / board-approved Class 9 textbook named above; standard secondary-level academic content.
- Mnemonics are standard where one exists, otherwise invented for these notes.
