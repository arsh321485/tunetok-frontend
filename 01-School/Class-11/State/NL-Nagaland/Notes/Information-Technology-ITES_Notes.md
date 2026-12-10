---
notes_for: school|NL|Class-11|Vocational
board: NBSE
level: Class 11 (Senior Secondary)
subject: Information Technology / IT-Enabled Services (ITES)
textbook: Not published in syllabus file (NSQF Part B, generic IT-ITeS content assumed)
session: 2026-27
units_covered: 9
mnemonic_count: 20
last_written: 2026-10-12
---

# NBSE Class 11 Vocational — Information Technology / ITES: Complete Study Notes

*Based on the syllabus in `../NL_Class-11_Vocational.md` §3.1*

> ⚠️ **Unverified — NBSE's own unit list, sub-topics, marks weightage and prescribed textbook for IT/ITES at Class XI.** The parent syllabus states that the Board's subject-specific Class XI syllabus was not located. The nine competency areas below are **indicative** of the normal scope of an IT-ITeS job role under the NSQF; they are **not** an NBSE-published unit list. No NBSE-specific facts, marks weightage or National Occupational Standard (NOS) codes are asserted here. These notes teach generic, standard content for each indicative area. Check against the school's prescribed material and the Sector Skill Council's guidance before exams.

## How to use these notes

Each indicative competency area is a `##` unit; each named item within it has its own `###` heading. Every sub-topic gives a definition, key facts, rules, a worked example, common errors and (where there is a list or sequence) a memory trigger (the brain-marked blocks). All mnemonics are collected in the master list at the end. Part A (Employability Skills) is covered in the separate file `Employability-Skills_Notes.md`.

---

## Unit 1 — Computer System Fundamentals and Peripherals

### 1.1 Computer System Fundamentals

**Definition.** A **computer** is an electronic device that accepts data (input), processes it under a stored program, stores it, and produces information (output).

**Key facts**
1. Hardware is the physical part; software is the set of programs; together with the user they form the computer system.
2. Functional units: input unit, Central Processing Unit (CPU = Arithmetic Logic Unit + Control Unit + registers), memory, output unit.
3. Primary memory (RAM, ROM) is directly accessed by the CPU; RAM is volatile (contents lost on power-off); ROM is non-volatile.
4. Secondary storage (hard disk, SSD, pen drive) is permanent and larger but slower.
5. Units of storage: 1 byte = 8 bits; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
6. Software types: system software (operating system, utilities, drivers) and application software (word processor, browser).

**Rules**
- Information processing cycle: Input -> Process -> Output, with Storage supporting every stage.
- Number of bytes = file size in KB x 1024.

**Worked example.** A 3 MB photo is saved to a 2 GB pen drive. Number of such photos that fit = (2 x 1024 MB) / 3 MB = 2048 / 3 = 682.67, so at most 682 photos.

**Common errors.** Confusing memory (RAM) with storage (hard disk); saying 1 KB = 1000 bytes in an exam that uses 1024; treating the monitor as the "computer".

> **🧠 Mnemonic — information processing cycle**
> **IPOS**
> I — Input
> P — Process
> O — Output
> S — Storage
> *Why it sticks:* picture "I-POS", a shop's point-of-sale: items in, bill processed, receipt out, record stored.

### 1.2 Peripherals and Their Care

**Definition.** A **peripheral** is any device connected to the computer that provides input, output or additional storage but is not part of the CPU and main memory.

**Key facts**
1. Input peripherals: keyboard, mouse, scanner, microphone, webcam, barcode reader.
2. Output peripherals: monitor, printer, speakers, projector.
3. Printers: inkjet, laser, dot-matrix (impact). Laser prints fastest per page and is cheapest per page for volume; dot-matrix can print carbon copies.
4. Input/output (both): touch screen, external hard disk, multifunction printer.
5. Ports: USB, HDMI, audio jack, Ethernet (LAN). Plug-and-play devices install automatically; others need a driver.

**Rules**
- Always use "Safely Remove Hardware / Eject" before pulling a storage device.
- Power off and unplug before cleaning internal parts; never use liquid on a screen directly.

**Worked example.** A new printer is attached by USB but prints nothing. Steps: (1) check the cable and power; (2) open Settings > Printers and see if it is listed; (3) install the correct driver; (4) set it as default; (5) print a test page.

**Common errors.** Pulling a pen drive mid-copy and corrupting files; installing a driver for the wrong model; blaming the printer when it is merely offline or out of paper.

> **🧠 Mnemonic — input vs output devices**
> **KMS-MPS (Keys, Mouse, Scanner in; Monitor, Printer, Speaker out)**
> K — Keyboard (in)
> M — Mouse (in)
> S — Scanner (in)
> M — Monitor (out)
> P — Printer (out)
> S — Speaker (out)
> *Why it sticks:* the first three are things you touch to talk to the machine, the last three are what it uses to talk back.

---

## Unit 2 — Operating System Operation and File Management

### 2.1 Operating System Operation

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides an interface between the user and the computer.

**Key facts**
1. Functions: process management, memory management, file management, device management, security, user interface.
2. Interfaces: Command Line Interface (CLI) and Graphical User Interface (GUI).
3. Common OS: Windows, Linux, macOS (desktop); Android, iOS (mobile). Linux is open source.
4. The desktop, taskbar, Start menu, icons and windows are standard GUI elements.
5. Booting is starting the computer and loading the OS into RAM; a cold boot is from power-off, a warm boot is a restart.

**Rules**
- Always shut down through the Start menu rather than the power button, so open files are saved and closed properly.
- Use Task Manager (Ctrl + Shift + Esc) to close a non-responding program.

**Worked example.** A spreadsheet hangs. Press Ctrl + Shift + Esc, select the program marked "Not responding", click End task. Reopen; use the autorecover pane to restore the last saved version.

**Common errors.** Thinking the OS and Microsoft Office are the same kind of software; switching the machine off at the plug during an update.

> **🧠 Mnemonic — OS functions**
> **PM-FDS**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security
> *Why it sticks:* "Prime Minister - Fully Defended Space": the OS governs everything inside the machine.

### 2.2 File and Folder Management

**Definition.** **File management** is organising data into named files and folders (directories) so that it can be created, found, copied, moved, renamed, protected and deleted.

**Key facts**
1. A file name has a base name and an extension (report.docx; .docx identifies the type).
2. Common extensions: .txt text, .docx document, .xlsx spreadsheet, .pptx presentation, .pdf portable document, .jpg image, .mp3 audio, .mp4 video.
3. A folder can contain files and sub-folders, forming a tree. The path shows the location, e.g. `D:\Class11\IT\Notes.docx`.
4. Operations: create, open, rename (F2), copy (Ctrl + C), cut (Ctrl + X), paste (Ctrl + V), delete (Del), undo (Ctrl + Z), search.
5. Deleted files normally go to the Recycle Bin and can be restored until it is emptied.
6. Backup means keeping a second copy on another device or cloud.

**Rules**
- Use meaningful names and a consistent date format (e.g. 2026-10-12_Invoice_Ao.pdf).
- Rule of thumb for backups: keep at least two copies, on different media.

**Worked example.** Organise student work: create folder `Class11-IT`; inside it make `Theory`, `Practical`, `Projects`. Move `lab1.xlsx` to `Practical` with Cut and Paste. Rename it `Lab01_Marksheet.xlsx` with F2.

**Common errors.** Changing the extension by hand (the file will not open); saving everything on the Desktop; having no backup.

> **🧠 Mnemonic — basic file operations**
> **CRCMD**
> C — Create
> R — Rename
> C — Copy
> M — Move
> D — Delete
> *Why it sticks:* read it as "Cat Runs, Chases Mice, Dozes" — five actions in a fixed order.

---

## Unit 3 — Word Processing, Spreadsheets and Presentation Software

### 3.1 Word Processing

**Definition.** A **word processor** is application software used to create, edit, format, store and print text documents (e.g. MS Word, LibreOffice Writer, Google Docs).

**Key facts**
1. Formatting levels: character (font, size, bold), paragraph (alignment, spacing, indent), page (margins, orientation, size).
2. Useful features: spell check, find and replace, tables, headers/footers, page numbers, bullets, mail merge.
3. Mail merge joins a main document (letter) with a data source (list of names) to make personalised copies.
4. Save formats: .docx editable; .pdf for sharing a fixed layout.
5. Shortcuts: Ctrl + B bold, Ctrl + I italic, Ctrl + U underline, Ctrl + S save, Ctrl + P print.

**Rules**
- Use styles (Heading 1, Heading 2) rather than manual large fonts so a table of contents can be generated automatically.
- Standard business letter: sender address, date, receiver address, subject, salutation, body, complimentary close, signature.

**Worked example.** Make an application letter: set margins 2.54 cm, font 12 pt, left aligned; type subject line in bold; insert today's date; save as PDF named `Application_Name.pdf`.

**Common errors.** Pressing Enter at the end of every line; using spaces to align text instead of tabs or a table; forgetting to save.

> **🧠 Mnemonic — three levels of formatting**
> **CPP**
> C — Character
> P — Paragraph
> P — Page
> *Why it sticks:* small to big, like letter, paragraph, page.

### 3.2 Spreadsheets

**Definition.** A **spreadsheet** is a grid of rows and columns whose intersections are **cells**, used to enter data and calculate with formulas and functions (e.g. MS Excel, LibreOffice Calc).

**Key facts**
1. Cell address = column letter + row number (B3). A range is written B3:B10.
2. A formula always begins with `=`.
3. Common functions: SUM, AVERAGE, MAX, MIN, COUNT, IF, ROUND.
4. Operators: + - * / ^ and comparisons = < > <= >= <>.
5. Relative reference (B3) changes when copied; absolute reference ($B$3) stays fixed; mixed ($B3, B$3) fixes one part.
6. Charts (column, line, pie) show data visually. Sorting and filtering arrange data.

**Rules**
- Order of operations: brackets, orders (powers), division and multiplication, addition and subtraction.
- IF syntax: `=IF(condition, value_if_true, value_if_false)`.

**Worked example.** Marks in B2:D2 for three subjects; maximum 100 each.
- Total in E2: `=SUM(B2:D2)`. If marks are 72, 85, 64, total = 221.
- Percentage in F2: `=E2/300*100` = 221/300 x 100 = 73.67.
- Result in G2: `=IF(F2>=33,"Pass","Fail")` returns "Pass".
- Copy the formulas down column E to G for other students.

**Common errors.** Forgetting `=`; typing numbers with the unit ("72 marks") so they become text; using a relative reference when a fixed tax rate cell needed `$`.

> **🧠 Mnemonic — core functions**
> **SAMMC**
> S — SUM
> A — AVERAGE
> M — MAX
> M — MIN
> C — COUNT
> *Why it sticks:* say "Sam, Mum and Cook" — the five functions you will use daily.

### 3.3 Presentation Software

**Definition.** **Presentation software** creates slides that combine text, images, charts, audio and video to present information to an audience (e.g. MS PowerPoint, LibreOffice Impress, Google Slides).

**Key facts**
1. A presentation is a collection of slides; each slide has a layout (title, content, two-column, blank).
2. Features: themes, slide master, transitions (between slides), animations (within a slide), speaker notes, slide sorter.
3. Views: Normal, Slide Sorter, Reading, Slide Show (F5).
4. Export as .pptx (editable), .pdf (handout) or .ppsx (opens directly in show mode).

**Rules**
- 6 x 6 guideline: at most about six bullets per slide and six words per bullet.
- One idea per slide; high contrast between text and background; font 24 pt or more for body text.

**Worked example.** A 5-slide talk on "Hornbill Festival": Slide 1 Title; 2 What/when; 3 Highlights; 4 Visitor tips; 5 Thank you with contact. Apply one theme from the Design tab, add one picture per slide, set a simple Fade transition on all slides and rehearse with F5.

**Common errors.** Pasting paragraphs onto slides and reading them aloud; mixing many fonts and colours; overusing animation.

> **🧠 Mnemonic — slide design**
> **KISS-6**
> K — Keep it
> I — Informative
> S — Short
> S — Simple, and six bullets by six words
> *Why it sticks:* the familiar "keep it simple" with the 6-by-6 number attached.

---

## Unit 4 — Database Concepts and Basic Queries

### 4.1 Database Concepts

**Definition.** A **database** is an organised collection of related data; a **DBMS** (Database Management System) is software that creates, stores, retrieves and secures it (e.g. MySQL, MS Access).

**Key facts**
1. A relational database stores data in **tables** (relations). A row is a **record** (tuple); a column is a **field** (attribute).
2. A **primary key** uniquely identifies each record (e.g. Roll_No) and cannot be repeated or empty. A **foreign key** in one table refers to the primary key of another.
3. Advantages over file systems: less redundancy, data consistency, sharing, security, backup.
4. Data types: integer, decimal, text/varchar, date, Boolean.
5. Relationships: one-to-one, one-to-many, many-to-many.

**Rules**
- Each table should describe one kind of thing (students, courses).
- Primary key values must be unique and NOT NULL.

**Worked example.** Table STUDENT(Roll_No, Name, Class, Phone). Roll_No is the primary key. Table FEES(Receipt_No, Roll_No, Amount): Roll_No is a foreign key to STUDENT, giving a one-to-many link (one student, many receipts).

**Common errors.** Choosing Name as a primary key (names repeat); mixing up record and field; storing several phone numbers in one cell.

> **🧠 Mnemonic — table anatomy**
> **Rows are Records, Columns are Categories (fields)**
> R — Row = Record
> C — Column = Category / field
> *Why it sticks:* a row reads across like one person's record; a column runs down like a category heading.

### 4.2 Basic Queries

**Definition.** A **query** is a request to a database to retrieve or change data; the standard language is **SQL** (Structured Query Language).

**Key facts**
1. SELECT retrieves rows; INSERT adds; UPDATE modifies; DELETE removes.
2. Clauses: FROM (table), WHERE (condition), ORDER BY (sort), GROUP BY.
3. Aggregate functions: COUNT, SUM, AVG, MAX, MIN.
4. Strings are in quotes; `*` means all columns.
5. SQL keywords are not case-sensitive, but the statement ends with a semicolon.

**Rules**
- Pattern: `SELECT columns FROM table WHERE condition ORDER BY column;`

**Worked example.** From STUDENT(Roll_No, Name, Class, Marks):
- `SELECT Name, Marks FROM STUDENT WHERE Marks >= 60 ORDER BY Marks DESC;` lists those with 60 or more, highest first.
- `SELECT AVG(Marks) FROM STUDENT;` — if marks are 50, 70, 90, the result is 210/3 = 70.
- `UPDATE STUDENT SET Marks = 75 WHERE Roll_No = 2;` changes one record only.

**Common errors.** Running UPDATE or DELETE without WHERE (changes every row); writing `=` for text without quotes; confusing WHERE (filters rows) with ORDER BY (sorts).

> **🧠 Mnemonic — SQL command purposes**
> **SIUD**
> S — Select
> I — Insert
> U — Update
> D — Delete
> *Why it sticks:* sounds like "sued" — a careless DELETE without WHERE gets you sued.

---

## Unit 5 — Web Technologies and Internet Services

### 5.1 Web Technologies

**Definition.** The **World Wide Web (WWW)** is a system of linked pages and resources accessed over the Internet using a browser; the **Internet** is the global network of networks that carries it.

**Key facts**
1. The Internet and the Web are not the same: Web is one service (others: email, file transfer, VoIP).
2. A **URL** (Uniform Resource Locator) has protocol, domain and path: `https://www.example.com/page`.
3. **HTTP/HTTPS** transfers web pages; HTTPS encrypts the traffic (padlock in the address bar).
4. Web pages are written in **HTML** (structure), styled with **CSS**, and made interactive with **JavaScript**.
5. A **web server** stores sites; a **browser** (Chrome, Firefox, Edge) displays them; **DNS** converts a domain name to an IP address.
6. A **search engine** (Google, Bing) indexes pages and returns results for keywords.

**Rules**
- Choose HTTPS sites for passwords and payments.
- Search tips: use quotation marks for an exact phrase; minus sign to exclude a word.

**Worked example.** Minimal HTML page:
`<html><body><h1>Kohima</h1><p>Capital of Nagaland.</p></body></html>`
Saved as `kohima.html` and opened in a browser, it shows a heading and a paragraph.

**Common errors.** Calling the browser "the Internet"; trusting the first search result without checking the source; forgetting that a missing closing tag breaks the layout.

> **🧠 Mnemonic — web building blocks**
> **HCJ**
> H — HTML (Skeleton)
> C — CSS (Clothes)
> J — JavaScript (Joints and movement)
> *Why it sticks:* a body needs bones, clothes and moving joints.

### 5.2 Internet Services

**Definition.** **Internet services** are the facilities delivered over the Internet, such as email, web browsing, search, file transfer, video conferencing, cloud storage and online banking.

**Key facts**
1. Email address = username@domain (name@school.in). Fields: To, Cc, Bcc, Subject, Body, Attachment.
2. Cloud storage (Google Drive, OneDrive) keeps files online, accessible from any device.
3. Video-conferencing tools allow meetings with screen sharing.
4. e-Governance and digital payments: UPI, net banking, DigiLocker, e-ticketing.
5. Connection types: broadband, fibre, mobile data, Wi-Fi. Speed is measured in Mbps (megabits per second).
6. Downloading: bring a file to your device; uploading: send it out.

**Rules**
- Download time (seconds) = file size in bits / speed in bits per second. Note 1 byte = 8 bits.

**Worked example.** Time to download a 50 MB file on a 8 Mbps connection: 50 x 8 = 400 megabits; 400 / 8 = 50 seconds.

**Common errors.** Confusing MB (megabytes) with Mb (megabits) so the time seems 8 times too short; using Bcc when everyone should see the recipients, or Cc when addresses must be hidden.

> **🧠 Mnemonic — email fields**
> **TCB-SBA**
> T — To
> C — Cc (carbon copy)
> B — Bcc (blind carbon copy)
> S — Subject
> B — Body
> A — Attachment
> *Why it sticks:* "To Copy Blindly, Say Briefly, Attach".

---

## Unit 6 — Data Entry and Data-Management Operations

### 6.1 Data Entry

**Definition.** **Data entry** is the accurate transfer of information from source documents into a computer system, such as a spreadsheet or database.

**Key facts**
1. Performance is measured by speed (key depressions per hour, KDPH, or words per minute, WPM) and accuracy (percentage of correct entries).
2. Correct posture: back straight, wrists level, feet flat, screen at eye level, 50-70 cm from the eyes.
3. Home row keys: A S D F (left) and J K L ; (right); thumbs on the space bar.
4. Types: keyboard entry, scanning/OCR, form-based online entry.
5. Source documents (forms, invoices) should be kept clear, ordered and checked before typing.

**Rules**
- Accuracy % = (correct entries / total entries) x 100.
- Net WPM = (total words typed - words wrong) / minutes. (One word is conventionally 5 characters.)

**Worked example.** A trainee types 1,500 words in 10 minutes with 30 words wrong. Gross speed = 150 WPM; Net WPM = (1500 - 30) / 10 = 147. Accuracy = (1470/1500) x 100 = 98%.

**Common errors.** Looking at the keyboard continuously; pursuing speed at the cost of accuracy; typing without proofreading the first records.

> **🧠 Mnemonic — ergonomics checklist**
> **BEWS**
> B — Back straight
> E — Eyes level with screen
> W — Wrists flat
> S — Soles (feet) on the floor
> *Why it sticks:* "Be wise" about your posture.

### 6.2 Data Management Operations

**Definition.** **Data management** is the set of tasks that keep data accurate, secure, organised and available: validation, cleaning, sorting, filtering, backup and archiving.

**Key facts**
1. **Validation** checks data as it is entered (e.g. a date column accepts only dates; a mobile number must have 10 digits).
2. **Data cleaning** removes duplicates and corrects errors and inconsistent formats.
3. Sorting orders data; filtering shows only rows meeting a condition.
4. Backup, restore and archive protect against loss.
5. Confidential data must be accessed only by authorised persons.

**Rules**
- Verify = compare the typed data with the source; validate = test if it is in a permitted form. A value can pass validation and still be wrong.

**Worked example.** A list of 200 customer phone numbers has 12 duplicates. In a spreadsheet: select the column, Data > Remove Duplicates; the list becomes 188 rows. Apply Data Validation (text length = 10) to the phone column.

**Common errors.** Deleting the original without backup; sorting one column alone so rows no longer match; assuming validated data is true.

> **🧠 Mnemonic — data care cycle**
> **VCSB**
> V — Validate
> C — Clean
> S — Sort
> B — Backup
> *Why it sticks:* "Very Careful, Stay Backed-up".

---

## Unit 7 — Customer-Relationship and Voice/Non-Voice Process Handling

### 7.1 Customer-Relationship Handling

**Definition.** **Customer relationship handling** is dealing with customers in a way that meets their needs, solves their problems and builds long-term loyalty.

**Key facts**
1. Internal customers are colleagues; external customers buy or use the service.
2. The service cycle: greet, listen, understand, act, confirm, close.
3. Handling a complaint: listen without interrupting, apologise for the inconvenience, take ownership, offer the solution, follow up.
4. Records of each contact are kept in a CRM (Customer Relationship Management) system.
5. First-call resolution and customer satisfaction (CSAT) are common quality measures.

**Rules**
- Never argue with a customer; never promise what you cannot deliver; escalate to the supervisor when beyond your authority.

**Worked example.** A customer says "My broadband has been down for two days." Response: "I am sorry for the trouble, sir. May I have your registered number? I can see a fault logged; our technician will visit by 5 p.m. today, and I will message you the ticket number 4521." Note details in CRM and follow up at 5:30 p.m.

**Common errors.** Interrupting; using jargon; closing the call without confirming that the problem is solved.

> **🧠 Mnemonic — complaint handling**
> **LEAF**
> L — Listen
> E — Empathise
> A — Act / Apologise
> F — Follow up
> *Why it sticks:* a LEAF turns over — turn a negative into a positive.

### 7.2 Voice Process (Calls)

**Definition.** A **voice process** is a customer-service job done by telephone or voice channels, either inbound (receiving calls) or outbound (making calls).

**Key facts**
1. Call structure: opening greeting, verification of identity, probing, resolution, recap, closing.
2. Voice quality factors: pace, pitch, tone, clarity, volume, courtesy words.
3. Hold etiquette: ask permission before placing on hold; thank the customer when you return.
4. Average handling time (AHT) = talk time + hold time + after-call work.
5. Security: verify identity (name, registered number, a security question) before sharing account details.

**Rules**
- Smile while speaking; it changes the tone of voice.
- Speak at a steady pace; spell names with a phonetic alphabet (A for Alpha, B for Bravo).

**Worked example.** Average handling time: talk 4 min, hold 1 min, after-call work 2 min, so AHT = 7 minutes. An agent handles 8 hours = 480 minutes, so up to 480/7 = about 68 calls (excluding breaks).

**Common errors.** Speaking too fast; dead air on the line; giving account data without verification.

> **🧠 Mnemonic — call flow**
> **GVPRRC**
> G — Greet
> V — Verify
> P — Probe
> R — Resolve
> R — Recap
> C — Close
> *Why it sticks:* "Good Voices Please Reassure, Reduce Confusion."

### 7.3 Non-Voice Process (Email, Chat, Back Office)

**Definition.** A **non-voice process** handles customer or business work through written or back-office channels: email, chat, social media, data processing, and document verification.

**Key facts**
1. Written communication leaves a record; tone cannot be heard, so wording must be careful.
2. Chat agents often handle several chats at once; quick, short, polite responses are needed.
3. Back-office work includes data entry, form processing, claims handling, and report preparation, usually with accuracy and turnaround-time targets.
4. Templates (canned responses) save time but must be personalised.
5. Service level agreement (SLA) sets response and resolution times.

**Rules**
- Email structure: subject line, greeting, purpose, details, action required, closing, name.

**Worked example.** Email draft:
Subject: Request for correction of bill no. 7781
Dear Ms Lemtur,
Thank you for contacting us. We have corrected the billing error of Rs 250 in your bill no. 7781. A revised bill is attached; the credit will show in your next statement.
Please write to us if you need further help.
Regards,
Support Team

**Common errors.** Writing in capital letters (reads as shouting); copying canned text that does not answer the question; missing the SLA.

> **🧠 Mnemonic — written reply**
> **GPDAC**
> G — Greeting
> P — Purpose
> D — Details
> A — Action
> C — Closing
> *Why it sticks:* "Good Plain Directions Avoid Confusion."

---

## Unit 8 — Workplace Health, Safety and Security in an IT Environment

### 8.1 Health and Safety

**Definition.** **Workplace health and safety** means practices that protect employees from injury and illness caused by the work environment.

**Key facts**
1. Computer-related health risks: eye strain, neck and back pain, repetitive strain injury (RSI) of wrists, headache, stress.
2. The **20-20-20 rule**: every 20 minutes look at something 20 feet (about 6 m) away for 20 seconds.
3. Electrical safety: do not overload sockets, keep liquids away, use earthed (3-pin) plugs, report frayed wires.
4. Fire safety: know exit routes and the assembly point; use CO2 or dry-powder extinguishers for electrical fires, never water.
5. First aid: know the location of the first-aid box; report accidents to the supervisor.
6. Emergency numbers in India: 112 (unified emergency), 101 (fire), 102 (ambulance), 100 (police).

**Rules**
- Fire extinguisher use is PASS: Pull the pin, Aim at the base, Squeeze the handle, Sweep side to side.

**Worked example.** A colleague's monitor emits smoke. Steps: switch off at the wall socket only if safe; raise the alarm; do not use water; use a CO2 extinguisher with PASS if trained; evacuate to the assembly point; report to the supervisor.

**Common errors.** Using water on an electrical fire; ignoring early pain; blocking fire exits.

> **🧠 Mnemonic — using a fire extinguisher**
> **PASS**
> P — Pull the pin
> A — Aim at the base of the fire
> S — Squeeze the handle
> S — Sweep from side to side
> *Why it sticks:* standard safety acronym; it is also a word you want to do with the test.

### 8.2 Information Security

**Definition.** **Information security** protects data and systems from unauthorised access, change, loss or damage.

**Key facts**
1. The CIA triad: Confidentiality, Integrity, Availability.
2. Threats: virus, worm, Trojan, ransomware, spyware, phishing (fake emails or messages that steal data), hacking, theft.
3. Protection: strong passwords (long, mixed characters, not reused), two-factor authentication, antivirus, firewall, updates, encryption, backups.
4. Physical security: ID cards, locked server rooms, screen lock (Windows + L) when away.
5. Report suspicious emails; never share OTPs or passwords. The Information Technology Act, 2000 is the main Indian law on cyber offences.

**Rules**
- Never click an unknown link or open an unexpected attachment.
- Clear desk, clear screen policy.

**Worked example.** An email says "Your account will be blocked; click here and enter your password." Signs of phishing: urgency, unknown sender, mismatched link. Correct action: do not click, report it to the IT security team, delete it.

**Common errors.** Using the same password everywhere; writing passwords on a sticky note; assuming a message is safe because it contains your name.

> **🧠 Mnemonic — CIA triad**
> **CIA**
> C — Confidentiality (only the right people see it)
> I — Integrity (data stays correct)
> A — Availability (it is there when needed)
> *Why it sticks:* the three agents who guard the secret.

---

## Unit 9 — Maintaining an Inclusive and Professional Work Environment

### 9.1 Inclusive Work Environment

**Definition.** An **inclusive workplace** treats all people fairly and with respect, regardless of gender, ability, community, religion, language or background, and gives everyone equal opportunity to contribute.

**Key facts**
1. Diversity is the presence of differences; inclusion is making each person feel valued.
2. Nagaland has 16 major recognised tribes and many languages, so IT-ITeS workplaces in the state routinely include mixed language groups; English or Hindi is the working lingua franca. (Treat the number as general knowledge and verify locally if exactness is needed.)
3. Accessibility: screen readers, captions, large fonts, ramps and reserved seating help persons with disabilities. The Rights of Persons with Disabilities Act, 2016 prohibits discrimination.
4. The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 requires an Internal Committee in workplaces of 10 or more employees.
5. Unconscious bias means unintended preferences; awareness reduces it.

**Rules**
- Use respectful, neutral language; do not make jokes about a person's identity; offer help rather than assume.

**Worked example.** A new colleague with a hearing impairment joins the team. Inclusive actions: share meeting notes in writing, switch on captions in video calls, face the colleague when speaking, and ask what support would help.

**Common errors.** Treating "equal" as "identical"; excluding people from informal discussions; assuming skill from dialect.

> **🧠 Mnemonic — inclusion actions**
> **RAIL**
> R — Respect
> A — Accessibility
> I — Include everyone's voice
> L — Listen
> *Why it sticks:* a rail holds everyone up together.

### 9.2 Professional Conduct and Ethics

**Definition.** **Professional conduct** is behaviour expected at work: punctuality, honesty, confidentiality, teamwork and responsibility.

**Key facts**
1. Dress code and grooming follow company policy; ID badge is worn at all times.
2. Confidentiality: client data is not discussed outside work or posted on social media.
3. Intellectual property: do not copy software, images or text without permission (piracy); acknowledge sources.
4. Acceptable use policy: office systems are for official work.
5. Escalation: tell the supervisor about problems early.

**Rules**
- Arrive 10 minutes early; meet deadlines; communicate delays in advance.
- Accept feedback without defensiveness.

**Worked example.** At 4:50 p.m. you realise a report due at 5:00 cannot be finished. Professional action: inform the supervisor immediately with the expected new time (5:30 p.m.), send what is complete, finish it, and note the cause to prevent recurrence.

**Common errors.** Informing the supervisor after the deadline; sharing the office password with a friend; using pirated software to save cost.

> **🧠 Mnemonic — professional traits**
> **PHCT**
> P — Punctuality
> H — Honesty
> C — Confidentiality
> T — Teamwork
> *Why it sticks:* "Please Help Colleagues Together".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Information processing cycle | IPOS | Input, Process, Output, Storage |
| 2 | Input vs output devices | KMS-MPS | Keyboard, Mouse, Scanner (in); Monitor, Printer, Speaker (out) |
| 3 | OS functions | PM-FDS | Process, Memory, File, Device management, Security |
| 4 | File operations | CRCMD | Create, Rename, Copy, Move, Delete |
| 5 | Formatting levels | CPP | Character, Paragraph, Page |
| 6 | Spreadsheet functions | SAMMC | SUM, AVERAGE, MAX, MIN, COUNT |
| 7 | Slide design | KISS-6 | Keep it Informative, Short, Simple; 6 bullets by 6 words |
| 8 | Table anatomy | Row-Record, Column-Category | Row = Record; Column = field/category |
| 9 | SQL commands | SIUD | Select, Insert, Update, Delete |
| 10 | Web building blocks | HCJ | HTML, CSS, JavaScript |
| 11 | Email fields | TCB-SBA | To, Cc, Bcc, Subject, Body, Attachment |
| 12 | Ergonomics | BEWS | Back, Eyes, Wrists, Soles |
| 13 | Data care cycle | VCSB | Validate, Clean, Sort, Backup |
| 14 | Complaint handling | LEAF | Listen, Empathise, Act/Apologise, Follow up |
| 15 | Call flow | GVPRRC | Greet, Verify, Probe, Resolve, Recap, Close |
| 16 | Written reply | GPDAC | Greeting, Purpose, Details, Action, Closing |
| 17 | Fire extinguisher | PASS | Pull, Aim, Squeeze, Sweep |
| 18 | Information security | CIA | Confidentiality, Integrity, Availability |
| 19 | Inclusion actions | RAIL | Respect, Accessibility, Include, Listen |
| 20 | Professional traits | PHCT | Punctuality, Honesty, Confidentiality, Teamwork |

---

## Sources

- Parent syllabus: `../NL_Class-11_Vocational.md` §3.1 (indicative competency areas only; Unverified).
- Standard NSQF IT-ITeS job-role content as taught generally; no NBSE-published unit list, weightage or NOS codes are asserted.
- Information Technology Act, 2000; Rights of Persons with Disabilities Act, 2016; Sexual Harassment of Women at Workplace Act, 2013 (general provisions only).
