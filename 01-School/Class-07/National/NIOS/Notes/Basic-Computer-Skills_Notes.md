---
notes_for: school|NIOS|Class-07
board: NIOS
level: Class 7 equivalent (Open Basic Education Level C, middle stage)
subject: Basic Computer Skills
textbook: NIOS OBE Self-Learning Material, Basic Computer Skills (Level C)
session: 2026-27
mnemonic_count: 10
last_written: 2026-10-01
---

# NIOS Class 7 (OBE Level C) — Basic Computer Skills: Complete Study Notes

*Based on the syllabus in `../NIOS_Class-07.md`, section 3.6 · Material: NIOS OBE SLM (Basic Computer Skills)*

## How to use these notes

The syllabus lists four mid-stage scope items: word processing consolidation; spreadsheets (data entry and simple formulas); presentations; internet research basics and digital safety. Each scope item is its own `###` heading; a short opening section on computer basics is included as background. Mnemonics are marked 🧠 and collected at the end.

> ⚠️ Unverified — the SLM's chosen software is not stated in the sources consulted. Steps are given for generic office software (menu names follow Microsoft Office and LibreOffice conventions); learners should follow whichever software their agency uses. The subject is listed as Optional/Core in the syllabus.

---

## Unit 1 — Background: The Computer System

### 1.1 Parts and working of a computer

**Definition.** A **computer** is an electronic machine that accepts **input**, **processes** it by instructions, stores it, and gives **output**.

**Key facts**

1. The **IPO cycle:** Input → Processing → Output (with **Storage**).
2. **Hardware** (physical parts): input devices (keyboard, mouse, scanner, microphone), output devices (monitor, printer, speaker), **CPU** (the "brain"), memory.
3. **Software:** **system software** (operating system, e.g. Windows, Linux, Android) and **application software** (word processor, spreadsheet, browser).
4. **Memory:** **RAM** (temporary, lost when power is off), **ROM** (permanent), storage (hard disk, SSD, pen drive). Units: 8 bits = 1 byte; 1 KB = 1,024 bytes; 1 MB = 1,024 KB; 1 GB = 1,024 MB.
5. **File and folder:** a file holds data (name + extension such as .docx, .xlsx, .pptx, .jpg); a folder holds files.

**Worked example.** *Typing a letter:* keyboard (input) → CPU (processing) → monitor (output) → saved to disk (storage).

**Common errors**

- Calling the CPU the whole cabinet or the monitor "the computer".
- Not saving the file before closing (data in RAM is lost).

> **🧠 Mnemonic — the computer cycle**
> **"IPOS"** — Input, Process, Output, Storage
> I — Input; P — Process; O — Output; S — Storage
> *Why it sticks:* a short word, like "I post".

---

## Unit 2 — Word Processing (Consolidation)

### 2.1 Creating, editing and formatting documents

**Definition.** A **word processor** (e.g. MS Word, LibreOffice Writer) is application software to create, edit, format, save and print text documents.

**Key facts**

1. **Basic steps:** open → type → **save** (Ctrl + S) → print.
2. **Editing:** select text (drag, double-click a word, triple-click a paragraph); **cut** (Ctrl + X), **copy** (Ctrl + C), **paste** (Ctrl + V), **undo** (Ctrl + Z), **redo** (Ctrl + Y), **find and replace** (Ctrl + F / Ctrl + H).
3. **Character formatting:** font type, size, **bold** (Ctrl + B), *italic* (Ctrl + I), underline (Ctrl + U), colour.
4. **Paragraph formatting:** alignment (left, centre, right, justify), line spacing, bullets and numbering, indents.
5. **Page setup:** margins, orientation (portrait/landscape), paper size, headers and footers, page numbers.
6. **Insert:** table (rows × columns), picture, shapes, symbols, page break, hyperlink.
7. **Spelling and grammar check** (F7) underlines mistakes: red for spelling, blue/green for grammar. Always proofread — the checker misses correct-but-wrong words ("there/their").
8. Save formats: .docx (editable), .pdf (fixed layout for sharing), .txt (plain text).

**Worked example.** *Making a notice:* type the text; select the heading, set 18-pt bold, centre; select the body, set 12-pt, justify; insert a border; save as `Notice.docx`; Print Preview, then print.

**Common errors**

- Using the Space bar to align text instead of alignment/tab or table.
- Pressing Enter at the end of every line (let text wrap).
- Forgetting to select the text before applying formatting.

> **🧠 Mnemonic — keyboard shortcuts**
> **"X cuts, C copies, V pastes, Z undoes"**
> Ctrl + X — Cut (X looks like scissors)
> Ctrl + C — Copy
> Ctrl + V — Paste (V is the paste "insert" mark)
> Ctrl + Z — Undo (last letter = last action reversed)
> *Why it sticks:* the keys sit side by side: Z X C V.

> **🧠 Mnemonic — save and format keys**
> **"S saves, B bolds, I italicises, U underlines"** — Ctrl + S / B / I / U
> *Why it sticks:* each key is the first letter of its action.

---

## Unit 3 — Spreadsheets

### 3.1 Data entry

**Definition.** A **spreadsheet** (e.g. MS Excel, LibreOffice Calc) is software that arranges data in **rows and columns** to store and calculate it. A **workbook** is the file; it contains **worksheets**.

**Key facts**

1. **Columns** are lettered (A, B, C...); **rows** are numbered (1, 2, 3...). A **cell** is the box where a row and a column meet; its address is the **cell reference**, e.g. B3. A group of cells is a **range**, e.g. B2:B6.
2. Types of entries: **text (labels)**, **numbers**, **dates**, **formulas**. Text aligns left by default; numbers align right.
3. **Moving:** arrow keys, Tab (next cell right), Enter (next cell down).
4. **Editing a cell:** double-click or press F2; **delete** clears the contents.
5. **Formatting:** column width, number format (currency, percentage, decimals), borders and fill colour.
6. Insert/delete rows and columns; sort (A→Z or smallest to largest); filter.
7. **Fill handle:** drag the small square at the corner of a cell to copy a value or continue a series (1, 2, 3... or Mon, Tue...).

**Worked example.** *Marks sheet:* A1 = "Name", B1 = "Maths", C1 = "Science"; enter names in A2:A5 and marks in B2:C5. Select A1:C1 and make it bold.

**Common errors**

- Typing numbers with text ("50 marks") so that they cannot be calculated.
- Leaving blank rows within a data table.
- Confusing the cell reference (letter first, then number: B3, not 3B).

> **🧠 Mnemonic — cell address**
> **"Column first, row next: Across then Down"** — "A-D"
> Letters run Across; numbers go Down; cell B3 = column B, row 3
> *Why it sticks:* like finding a seat: the aisle letter, then the row number.

### 3.2 Simple formulas

**Definition.** A **formula** is an instruction that calculates a value; it **always begins with =** and uses cell references and operators.

**Key facts**

1. **Operators:** + add, − subtract, * multiply, / divide, ^ power. Order of operations follows **BODMAS**: brackets, orders (powers), division and multiplication, addition and subtraction.
2. **Functions:** built-in formulas.
   - `=SUM(B2:B6)` — total
   - `=AVERAGE(B2:B6)` — mean
   - `=MAX(B2:B6)` — largest
   - `=MIN(B2:B6)` — smallest
   - `=COUNT(B2:B6)` — how many numbers
3. **Relative reference** (B2) changes when copied; **absolute reference** ($B$2) stays fixed.
4. When data changes, the formula result updates **automatically**.
5. Error values: `#DIV/0!` (division by zero), `#NAME?` (unknown name), `#VALUE!` (wrong data type), `#####` (column too narrow).
6. **Charts:** select the data → Insert → Chart (bar, line, pie) to display it.

**Worked example.** Marks: B2 = 70, B3 = 85, B4 = 60. In B5 type `=SUM(B2:B4)` → **215**; in B6 type `=AVERAGE(B2:B4)` → 215 ÷ 3 = **71.67**. Percentage if out of 300: `=B5/300*100` → 71.67.

**Common errors**

- Forgetting the = sign (the sheet then shows the text).
- Typing values instead of cell references, so results do not update.
- Writing `=SUM(B2,B4)` when `=SUM(B2:B4)` is intended — the comma adds only the two named cells.

> **🧠 Mnemonic — functions**
> **"SAM-C": SUM, AVERAGE, MAX/MIN, COUNT**
> S — SUM (total)
> A — AVERAGE (mean)
> M — MAX/MIN (extremes)
> C — COUNT (how many)
> *Why it sticks:* "Sam counts" — the person who does the arithmetic.

> **🧠 Mnemonic — formula rule**
> **"No equals, no calculation"** — every formula starts with `=`
> *Why it sticks:* the = tells the sheet "calculate this", not "display this".

---

## Unit 4 — Presentations

### 4.1 Creating slide presentations

**Definition.** A **presentation** (e.g. MS PowerPoint, LibreOffice Impress) is a set of **slides** shown to an audience with text, pictures, sound and animation.

**Key facts**

1. **Slide layouts:** title slide, title and content, two content, blank.
2. **Slide parts:** title, body text (bullets), pictures, charts, tables, shapes.
3. **Views:** Normal (editing), Slide Sorter (reordering), Slide Show (F5; from current slide Shift + F5).
4. **Design:** one idea per slide; at most 5-6 short bullets; font size about 24 pt or more for body; strong contrast between text and background; consistent theme.
5. **Transitions** (movement between slides) and **animations** (motion of objects); use sparingly.
6. **Insert:** picture, video, audio, **hyperlink**; add **speaker notes**.
7. Save as .pptx (editable), .ppsx (opens as a show), or .pdf.
8. **Presenting tips:** face the audience, do not read the slide aloud, speak at a steady pace, rehearse timing.

**Worked example.** *A 5-slide talk "Save Water":* (1) title; (2) why water matters; (3) ways to save; (4) a chart of usage; (5) a thank-you slide. Each slide has 3-4 bullets and one picture.

**Common errors**

- Too much text in a small font.
- Low-contrast colours (yellow on white).
- Excessive animations that distract from the content.

> **🧠 Mnemonic — a good slide**
> **"KISS"** — Keep It Short and Simple
> K — Keep; I — It; S — Short; S — Simple
> *Why it sticks:* a standard acronym that fits slide design perfectly.

---

## Unit 5 — Internet and Digital Safety

### 5.1 Internet research basics

**Definition.** The **Internet** is a worldwide network of connected computers. The **World Wide Web (WWW)** is the collection of web pages reached through the Internet using a **browser** (Chrome, Edge, Firefox).

**Key facts**

1. **Parts of a web address (URL):** protocol (`https://`), domain (`www.nios.ac.in`), path. Domain endings: .gov/.gov.in (government), .edu/.ac.in (education), .org, .com (commercial).
2. A **search engine** (Google, Bing, DuckDuckGo) finds pages from **keywords**. Tips: use specific words, quotation marks for exact phrases ("water cycle"), and add the grade/level.
3. **Evaluating sources:** check **author**, **date**, **purpose** and **evidence**; prefer official, educational and government sites; compare at least two sources.
4. **Citing and plagiarism:** copying someone's work as your own is plagiarism; write in your own words and note the source (title, site, URL, date).
5. **Email:** parts — To, Cc, Bcc, Subject, Body, Attachment. Use a polite greeting and a clear subject.
6. **Downloading:** only from trusted sites; scan files for viruses.
7. Bookmark useful pages; clear history on shared devices.

**Worked example.** *Researching "monsoon in India":* search `monsoon India causes site:gov.in`, open two results (IMD and an education site), note the author/date, write three key points in your own words, and record the URLs.

**Common errors**

- Trusting the first result, an advertisement, or a page with no author or date.
- Copy-pasting whole paragraphs into homework.

> **🧠 Mnemonic — judging a website**
> **"CRAAP"** — Currency, Relevance, Authority, Accuracy, Purpose
> C — Currency (is it recent?)
> R — Relevance (does it answer the question?)
> A — Authority (who wrote it?)
> A — Accuracy (is it supported by evidence?)
> P — Purpose (to inform, sell or persuade?)
> *Why it sticks:* the blunt word stays in memory; it is a standard library test.

### 5.2 Digital safety

**Definition.** **Digital safety** (cyber safety) is using computers, phones and the Internet in ways that protect your personal information, devices and well-being.

**Key facts**

1. **Strong password:** at least 8-12 characters mixing capital and small letters, digits and symbols; different for each account; never shared; do not use name or birth date.
2. **Personal information** (full name, address, phone, school, passwords, OTP, bank details) is not shared with strangers online.
3. **Threats:** **malware** (virus, worm, trojan, ransomware, spyware), **phishing** (fake mail/message asking for details), **online fraud**, **cyberbullying**, **fake news**, inappropriate content.
4. **Protection:** antivirus and updates, firewall, **two-step verification**, locking the screen, logging out of shared computers, secure sites (https and padlock), not clicking unknown links or attachments.
5. **Netiquette:** be polite online; do not abuse, spread rumours or share others' pictures without permission.
6. **If something goes wrong:** do not respond; **block and report**; tell a parent, teacher or trusted adult; in India, report cyber crime at **cybercrime.gov.in** or helpline **1930** (financial fraud). > ⚠️ Unverified — helpline numbers should be re-checked on the official portal before being relied on.
7. **Screen time:** take breaks (20-20-20: every 20 minutes look 20 feet away for 20 seconds), keep good posture.
8. **Copyright:** do not copy or share pirated material.

**Worked example.** *A message says "You won a prize! Click here and enter your bank details."* This is **phishing**: do not click, do not reply, delete and report; tell an adult.

**Common errors**

- Using "123456" or the birth date as a password.
- Sharing the OTP with a "bank officer".
- Accepting friend requests from strangers.

> **🧠 Mnemonic — online safety**
> **"STOP – THINK – CLICK"**
> STOP — pause before opening any unknown link or attachment
> THINK — who sent this, and why?
> CLICK — only after checking the sender and the URL
> *Why it sticks:* the word order gives the order of the safe habit.

> **🧠 Mnemonic — strong passwords**
> **"CULS-8"** — Capital, Underscore/symbol, Lowercase, Single digit, 8+ characters
> C — Capital letter; U — symbol (underscore); L — Lowercase; S — digit; 8 — at least eight characters
> *Why it sticks:* a short code to check every new password.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | the computer cycle | "IPOS"** — Input, Process, Output, Storage | I — Input; P — Process; O — Output; S — Storage; Why it sticks: a short word, like "I post". |
| 2 | keyboard shortcuts | "X cuts, C copies, V pastes, Z undoes" | Ctrl + X — Cut (X looks like scissors); Ctrl + C — Copy; Ctrl + V — Paste (V is the paste "insert" mark); Ctrl + Z — Undo (last letter = last action reversed); Why it sticks: the keys sit side by side: Z X C V. |
| 3 | save and format keys | "S saves, B bolds, I italicises, U underlines"** — Ctrl + S / B / I / U | Why it sticks: each key is the first letter of its action. |
| 4 | cell address | "Column first, row next: Across then Down"** — "A-D" | Letters run Across; numbers go Down; cell B3 = column B, row 3; Why it sticks: like finding a seat: the aisle letter, then the row number. |
| 5 | functions | "SAM-C": SUM, AVERAGE, MAX/MIN, COUNT | S — SUM (total); A — AVERAGE (mean); M — MAX/MIN (extremes); C — COUNT (how many); Why it sticks: "Sam counts" — the person who does the arithmetic. |
| 6 | formula rule | "No equals, no calculation"** — every formula starts with `=` | Why it sticks: the = tells the sheet "calculate this", not "display this". |
| 7 | a good slide | "KISS"** — Keep It Short and Simple | K — Keep; I — It; S — Short; S — Simple; Why it sticks: a standard acronym that fits slide design perfectly. |
| 8 | judging a website | "CRAAP"** — Currency, Relevance, Authority, Accuracy, Purpose | C — Currency (is it recent?); R — Relevance (does it answer the question?); A — Authority (who wrote it?); A — Accuracy (is it supported by evidence?); P — Purpose (to inform, sell or persuade?); Why it sticks: the blunt word stays in memory; it is a standard library test. |
| 9 | online safety | "STOP – THINK – CLICK" | STOP — pause before opening any unknown link or attachment; THINK — who sent this, and why?; CLICK — only after checking the sender and the URL; Why it sticks: the word order gives the order of the safe habit. |
| 10 | strong passwords | "CULS-8"** — Capital, Underscore/symbol, Lowercase, Single digit, 8+ characters | C — Capital letter; U — symbol (underscore); L — Lowercase; S — digit; 8 — at least eight characters; Why it sticks: a short code to check every new password. |

---

## Sources

- Parent syllabus: `../NIOS_Class-07.md`
- NIOS Open Basic Education programme: https://www.nios.ac.in/departmentsunits/academic/open-basic-education-(obe).aspx
- NIOS OBE learning material index: https://nios.ac.in/departmentsunits/academic/open-basic-education-(obe)/obeslm.aspx
- Standard Class 6-8 computer-literacy content; the NIOS SLM was not opened.

> KISS, IPO, CRAAP and the 20-20-20 rule are standard; other mnemonics were composed for these notes.

**Last written:** 1 October 2026
