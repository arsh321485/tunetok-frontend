---
notes_for: school|LA|Class-12|Vocational
board: CBSE (as followed in Ladakh UT schools, JKBOSE-to-CBSE transition)
level: Class 12 (Senior Secondary / Board)
subject: Information Technology (802)
textbook: CBSE Skill Education Class XII student handbook / curriculum (Information Technology)
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-17
---

# Ladakh (CBSE) Class 12 Vocational — Information Technology (802): Complete Study Notes

*Based on the syllabus in `../LA_Class-12_Vocational.md` section 4 · Skill subject, Theory 60 + Practical 40 (split flagged unverified in the parent file)*

> ⚠️ Unverified — the parent file treats the unit structure below as pre-revision (CBSE rationalised skill curricula are due from 2026-27). Check the current CBSE curriculum PDF before relying on unit order or weightage. Practical/project work is only listed in outline, not taught here.

## How to use these notes

Units follow the parent syllabus table; every listed sub-topic has its own `###` heading with definition, key facts, rules, a worked example, common errors and, where there is a list, a 🧠 mnemonic. All mnemonics are collected in the Master List.

---

## Unit 1 — Database Management System

### 1.1 RDBMS concepts

**Definition.** A **database** is an organised collection of related data; a **DBMS** is software to create, store and manage it; an **RDBMS** stores data in related tables (relations), based on E. F. Codd's relational model.

**Key facts**
1. Examples: MySQL, Oracle, PostgreSQL, MS SQL Server, MS Access, LibreOffice Base.
2. Advantages over files: less redundancy, consistency, integrity, security, sharing, easy querying.
3. Tables are linked by keys.
4. Language: SQL (Structured Query Language).

**Rules.** Each table represents one entity; avoid duplicating data across tables (normalisation concept).

**Worked example.** A hotel database has tables GUEST and BOOKING linked by GuestID.

**Common errors.** Calling a spreadsheet a database; confusing DBMS with the database itself.

### 1.2 Tables, records, fields, keys

**Definition.** A **table** is rows and columns; a **record** (row/tuple) is one entry; a **field** (column/attribute) is one data item; a **key** identifies records.

**Key facts**
1. **Primary key**: uniquely identifies each record; not NULL, not repeated.
2. **Foreign key**: field referring to the primary key of another table.
3. **Candidate key**: any field that could be a primary key; **alternate key**: candidate not chosen.
4. Degree = number of columns; cardinality = number of rows.
5. Data types: INT, CHAR/VARCHAR, DATE, DECIMAL/FLOAT.

**Rules.** One primary key per table; foreign key values must exist in the parent table.

**Worked example.** STUDENT(RollNo, Name, Class): RollNo is primary key. FEES(RollNo, Amount): RollNo is a foreign key.

**Common errors.** Choosing Name as a primary key; mixing up degree and cardinality.

> **🧠 Mnemonic — Keys**
> **PCAF: "Parents Care About Family"**
> P — Primary key: unique identifier chosen
> C — Candidate key: all possible unique fields
> A — Alternate key: candidates not chosen
> F — Foreign key: link to another table's primary key
> *Why it sticks:* a family picture linking parent and child tables.

### 1.3 SQL: DDL and DML

**Definition.** **DDL** (Data Definition Language) defines structure; **DML** (Data Manipulation Language) works with the data.

**Key facts**
1. DDL: CREATE, ALTER, DROP (and TRUNCATE).
2. DML: INSERT, UPDATE, DELETE, SELECT (SELECT sometimes classed as DQL).
3. Syntax: CREATE TABLE Guest (GuestID INT PRIMARY KEY, Name VARCHAR(30), City VARCHAR(20));
4. INSERT INTO Guest VALUES (1, 'Tashi', 'Leh');
5. UPDATE Guest SET City='Kargil' WHERE GuestID=1;
6. DELETE FROM Guest WHERE GuestID=1;
7. ALTER TABLE Guest ADD Phone CHAR(10);

**Rules.** Statements end with a semicolon; text values in single quotes; always use WHERE with UPDATE/DELETE.

**Worked example.** Add column then insert: ALTER TABLE Guest ADD Phone CHAR(10); UPDATE Guest SET Phone='9419000000' WHERE GuestID=1;

**Common errors.** UPDATE or DELETE without WHERE changes every row; mixing DDL and DML.

> **🧠 Mnemonic — DDL vs DML commands**
> **CAD / IUDS: "Cats Always Dig; Ice-cream Usually Disappears Soon"**
> DDL — CREATE, ALTER, DROP
> DML — INSERT, UPDATE, DELETE, SELECT
> *Why it sticks:* the first letters give the command list in groups.

### 1.4 SELECT and WHERE

**Definition.** **SELECT** retrieves data; **WHERE** filters rows by condition.

**Key facts**
1. SELECT * FROM Guest; shows all columns.
2. SELECT Name, City FROM Guest WHERE City='Leh';
3. Operators: =, <>, <, >, <=, >=, AND, OR, NOT, BETWEEN, IN, LIKE ('A%' starts with A), IS NULL.
4. DISTINCT removes duplicates.
5. Order of clauses: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY.

**Rules.** Text comparisons in quotes; LIKE uses % for many characters and _ for one.

**Worked example.** Guests whose name starts with T: SELECT * FROM Guest WHERE Name LIKE 'T%';

**Common errors.** Using == instead of =; forgetting quotes around text.

### 1.5 ORDER BY

**Definition.** **ORDER BY** sorts the result rows.

**Key facts**
1. Default ascending (ASC); DESC for descending.
2. Can sort by several columns.
3. Appears at the end of the query.

**Rules.** SELECT ... FROM ... [WHERE ...] ORDER BY column [ASC|DESC];

**Worked example.** SELECT Name, Fee FROM Course ORDER BY Fee DESC; shows highest fee first.

**Common errors.** Placing ORDER BY before WHERE.

### 1.6 GROUP BY

**Definition.** **GROUP BY** groups rows with the same value so an aggregate function can be applied per group.

**Key facts**
1. HAVING filters groups (WHERE filters rows before grouping).
2. Every non-aggregated column in SELECT should be in GROUP BY.

**Rules.** SELECT City, COUNT(*) FROM Guest GROUP BY City HAVING COUNT(*) > 2;

**Worked example.** Total sales per product: SELECT Product, SUM(Amount) FROM Sales GROUP BY Product;

**Common errors.** Using WHERE with aggregate conditions; forgetting grouping columns.

### 1.7 Aggregate functions

**Definition.** **Aggregate functions** return a single value from a set of rows.

**Key facts**
1. COUNT(), SUM(), AVG(), MAX(), MIN().
2. COUNT(*) counts all rows; COUNT(column) ignores NULLs.
3. Used with GROUP BY.

**Rules.** SUM and AVG work on numeric columns.

**Worked example.** Marks 60, 70, 80: SUM = 210, AVG = 70, MAX = 80, MIN = 60, COUNT = 3.

**Common errors.** Applying SUM to text; expecting COUNT to include NULLs.

> **🧠 Mnemonic — Aggregate functions**
> **CSAMM: "Cats Sit And Meow Meow"**
> C — COUNT
> S — SUM
> A — AVG
> M — MAX
> M — MIN
> *Why it sticks:* a noisy cat sentence.

### 1.8 Joins

**Definition.** A **join** combines rows from two or more tables using a related column.

**Key facts**
1. INNER JOIN: only matching rows.
2. LEFT JOIN: all rows of the left table plus matches.
3. RIGHT JOIN and FULL JOIN as variants.
4. Equi-join using WHERE: SELECT g.Name, b.RoomNo FROM Guest g, Booking b WHERE g.GuestID = b.GuestID;
5. Cartesian product: every row with every row (no condition) gives rows = m x n.

**Rules.** Always give a join condition.

**Worked example.** Table A has 3 rows, B has 4: cartesian product has 12 rows.

**Common errors.** Missing join condition produces a huge Cartesian product.

### 1.9 Forms and reports

**Definition.** A **form** is a user-friendly screen to enter and view records; a **report** is a formatted printout of query results.

**Key facts**
1. Forms: text boxes, drop-downs, buttons; validation rules.
2. Reports: headers, footers, grouping, totals, page numbers.
3. Built in Base/Access using wizards.

**Rules.** Forms are for data entry; reports for output.

**Worked example.** A student form enters marks; a report prints the class list sorted by roll number.

**Common errors.** Mixing form and report; forgetting validation.

## Unit 2 — Web Applications and Security

### 2.1 Accessibility options

**Definition.** **Accessibility options** make computers usable for people with disabilities.

**Key facts**
1. Windows: StickyKeys, FilterKeys, ToggleKeys, MouseKeys, High Contrast, Magnifier, Narrator, On-Screen Keyboard.
2. StickyKeys lets keys like Ctrl be pressed one at a time (press Shift five times).
3. Web: alt text, captions, screen readers.

**Rules.** Enable via Settings, Ease of Access.

**Worked example.** A user with one hand uses StickyKeys to press Ctrl+C.

**Common errors.** Confusing FilterKeys and StickyKeys.

### 2.2 Networking fundamentals: LAN and WAN

**Definition.** A **network** connects computers to share resources; **LAN** covers a small area (room/building); **WAN** covers large areas (cities, countries).

**Key facts**
1. Types: PAN, LAN, MAN, WAN.
2. Devices: NIC, switch, router, modem, hub, access point.
3. Topologies: bus, star, ring, mesh.
4. Media: twisted pair, fibre, Wi-Fi.
5. Internet is the largest WAN.

**Rules.** Star topology is most common; one cable failure does not stop others.

**Worked example.** Office computers linked to one switch form a LAN.

**Common errors.** Confusing hub with switch; saying Internet is a LAN.

> **🧠 Mnemonic — Network sizes**
> **PLMW: "Please Let Me Win"**
> P — PAN (person)
> L — LAN (local)
> M — MAN (metropolitan)
> W — WAN (wide)
> *Why it sticks:* sizes grow in the order of the phrase.

### 2.3 IP addressing

**Definition.** An **IP address** is a unique numeric label for a device on a network.

**Key facts**
1. IPv4: 32 bits, four decimal numbers 0-255 (192.168.1.1); IPv6: 128 bits, hexadecimal.
2. Static vs dynamic (DHCP).
3. Private ranges: 10.x.x.x, 172.16-31.x.x, 192.168.x.x.
4. DNS translates domain names to IP; MAC address is hardware identifier.

**Rules.** Each octet is 0-255.

**Worked example.** 192.168.1.300 is invalid because 300 > 255.

**Common errors.** Mixing IP with MAC; saying IPv4 has 64 bits.

### 2.4 Internet and web services

**Definition.** **Web services** are online services accessed via the Internet (WWW, email, cloud, e-commerce).

**Key facts**
1. WWW uses HTTP/HTTPS; pages written in HTML.
2. Services: search, email, cloud storage, video calls, e-governance (DigiLocker, UMANG).
3. Cloud: SaaS, PaaS, IaaS.
4. Web server, client, browser.

**Rules.** Client sends request; server responds.

**Worked example.** Typing a URL sends an HTTP request and the server returns the HTML page.

**Common errors.** Confusing the Internet and the Web.

### 2.5 Instant messaging

**Definition.** **Instant messaging (IM)** is real-time text, voice, video and file exchange over the Internet.

**Key facts**
1. Examples: WhatsApp, Telegram, Signal.
2. Features: group chats, status, end-to-end encryption.
3. Etiquette: professional tone, avoid sharing sensitive data, confirm recipients.

**Rules.** Use official channels for official matters.

**Worked example.** A hotel team uses a group chat to coordinate pickups.

**Common errors.** Forwarding unverified news; sharing OTPs.

### 2.6 Blogs and online transactions

**Definition.** A **blog** is an online journal/website with entries in reverse chronological order; an **online transaction** is paying or buying over the Internet.

**Key facts**
1. Blog platforms: WordPress, Blogger.
2. Payment: net banking, cards, UPI, wallets.
3. Safe practice: https padlock, official apps, no sharing of PIN/OTP, check URL.
4. E-commerce: Amazon, Flipkart; B2B, B2C.

**Rules.** Verify merchant; never share PIN or OTP.

**Worked example.** Paying through UPI: choose app, scan QR, confirm amount, enter UPI PIN.

**Common errors.** Entering PIN to "receive" money; using fake links.

### 2.7 Data backup and recovery

**Definition.** **Backup** is a copy of data stored separately; **recovery** is restoring it after loss.

**Key facts**
1. Types: full, incremental, differential.
2. Media: external HDD, pen drive, cloud, NAS.
3. **3-2-1 rule**: 3 copies, 2 media types, 1 offsite.
4. Causes of loss: hardware failure, virus, deletion, theft, disaster.

**Rules.** Schedule regular, automatic backups and test restores.

**Worked example.** Weekly full backup and daily incremental to cloud.

**Common errors.** Keeping the backup on the same drive; never testing restore.

> **🧠 Mnemonic — 3-2-1 backup rule**
> **3-2-1**
> 3 — three copies of data
> 2 — two different media
> 1 — one copy offsite
> *Why it sticks:* the digits are the rule itself.

### 2.8 Computer security and malware

**Definition.** **Computer security** protects systems and data; **malware** is malicious software.

**Key facts**
1. Malware: virus (attaches to files), worm (self-spreads), trojan (disguised), ransomware (locks data), spyware, adware, keylogger.
2. Other threats: phishing, hacking, DoS attack.
3. Protection: antivirus, firewall, updates, passwords, 2FA, backups, encryption.
4. IT Act 2000 (amended 2008) covers cyber offences.

**Rules.** Layered defence.

**Worked example.** An email attachment installs ransomware; recover from offline backup.

**Common errors.** Believing antivirus alone is enough; confusing virus and worm.

> **🧠 Mnemonic — Malware types**
> **VWTRSA: "Very Wicked Trolls Rob Sleeping Aunts"**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> S — Spyware
> A — Adware
> *Why it sticks:* a silly story in the type order.

### 2.9 Safe browsing

**Definition.** **Safe browsing** is using the web in ways that avoid threats.

**Key facts**
1. Check https and padlock; avoid unknown downloads; keep browser updated.
2. Use private/incognito mode on shared computers (it only hides local history).
3. Clear cookies; use strong passwords; beware pop-ups.
4. Phishing signs: urgency, misspelt URLs, requests for personal data.

**Rules.** Verify before clicking.

**Worked example.** A bank link with "ba nk" instead of "bank" is a phishing trick; type the official address.

**Common errors.** Thinking incognito makes you anonymous online.

## Unit 3 — Maintain Healthy, Safe and Secure Working Environment

### 3.1 Workplace hazards

**Definition.** A **hazard** is anything that can cause harm; **risk** is the chance it will.

**Key facts**
1. Types: physical (falls, noise), chemical, electrical, fire, ergonomic, biological, psychosocial.
2. IT workplace: cables on the floor, overloaded sockets, eye strain, dust.
3. Risk assessment: identify, assess, control, review.

**Rules.** Remove or reduce the hazard at the source first.

**Worked example.** A loose cable is a trip hazard; tape or route it under a cable cover.

**Common errors.** Confusing hazard with risk.

### 3.2 Ergonomics

**Definition.** **Ergonomics** is designing workplace and equipment to fit the worker.

**Key facts**
1. Monitor at eye level about an arm's length; feet flat; back supported; elbows at 90 degrees.
2. 20-20-20 rule: every 20 minutes look 20 feet away for 20 seconds.
3. Take breaks; avoid repetitive strain injury (RSI), carpal tunnel.
4. Good lighting, no glare.

**Rules.** Adjust chair and screen to you.

**Worked example.** Raise monitor on a stand so top is at eye level.

**Common errors.** Laptops on laps; slouching.

> **🧠 Mnemonic — Eye-care rule**
> **20-20-20**
> 20 — every 20 minutes
> 20 — look 20 feet away
> 20 — for 20 seconds
> *Why it sticks:* three 20s.

### 3.3 Electrical safety

**Definition.** Electrical safety is preventing shock and fire from electricity.

**Key facts**
1. Use ISI-marked equipment, earthing, MCB/RCCB, proper plugs.
2. Do not overload sockets; do not touch with wet hands.
3. Switch off and unplug before repairs.
4. Electric shock: switch off power, use insulating material to separate victim, call for help.
5. Fire from electrical sources: use CO2 extinguisher, never water.

**Rules.** Cut power first.

**Worked example.** Hot multi-plug: unplug, let cool, replace.

**Common errors.** Using water on electrical fire; touching the victim directly.

### 3.4 Fire safety and evacuation

**Definition.** Fire safety is preventing and responding to fire; **evacuation** is orderly exit.

**Key facts**
1. Fire triangle: heat, fuel, oxygen.
2. Classes: A (solids), B (liquids), C (gas), D (metals), electrical, K/F (cooking oil).
3. Extinguishers: water (A), foam (A, B), CO2 (B, electrical), dry powder (A, B, C).
4. **PASS**: Pull, Aim, Squeeze, Sweep.
5. Evacuation: raise alarm, use stairs not lifts, assemble at the assembly point, call 101.

**Rules.** Know exits and assembly point.

**Worked example.** Computer fire: CO2 extinguisher, not water.

**Common errors.** Using lifts in fire; re-entering building.

> **🧠 Mnemonic — Extinguisher use**
> **PASS**
> P — Pull the pin
> A — Aim at the base
> S — Squeeze the handle
> S — Sweep side to side
> *Why it sticks:* a standard safety acronym.

### 3.5 First aid

**Definition.** **First aid** is immediate care to a sick or injured person until help arrives.

**Key facts**
1. Aims: preserve life, prevent worsening, promote recovery.
2. Burns: cool under running water 10 minutes; cuts: apply pressure; electric shock: cut power.
3. CPR: 30 chest compressions then 2 breaths (adults, about 100-120 compressions per minute).
4. First-aid box: bandages, antiseptic, gloves, scissors.
5. Emergency number 112; ambulance 102/108.

> ⚠️ Unverified — local ambulance number conventions in Ladakh; 112 is the national emergency number.

**Rules.** Check danger, response, call help.

**Worked example.** Minor cut: wash hands, clean, apply pressure, dress.

**Common errors.** Applying butter to burns; moving a spinal-injury victim.

### 3.6 Incident reporting

**Definition.** **Incident reporting** is recording any accident, injury or near miss.

**Key facts**
1. Report to supervisor immediately; fill an incident form.
2. Include date, time, place, persons, what happened, action taken, witnesses.
3. Purpose: prevent recurrence, comply with law, insurance.
4. Near-miss reporting also matters.

**Rules.** Report promptly and factually.

**Worked example.** A trip over a cable: write the form and fix the cable.

**Common errors.** Hiding incidents; delaying reports.

## Unit 4 — Basic ICT Skills / Advanced Documentation

### 4.1 Advanced word processing: styles

**Definition.** **Styles** are saved sets of formatting (font, size, spacing) applied to text for consistency.

**Key facts**
1. Heading 1, Heading 2, Normal, Title.
2. Changing a style updates all text using it.
3. Required for automatic table of contents.

**Rules.** Apply styles instead of manual formatting.

**Worked example.** Set chapter titles to Heading 1 and subheads to Heading 2.

**Common errors.** Manual bold/size instead of heading style.

### 4.2 Templates

**Definition.** A **template** is a pre-formatted document pattern for reuse.

**Key facts**
1. Extensions: .dotx (Word), .ott (Writer).
2. Includes layout, styles, boilerplate text.
3. Examples: letterhead, resume, invoice.

**Rules.** Save as template to reuse.

**Worked example.** A hotel letterhead template used for all letters.

**Common errors.** Overwriting the template instead of saving a copy.

### 4.3 Mail merge

**Definition.** **Mail merge** creates personalised documents by combining a main document with a data source.

**Key facts**
1. Components: main document, data source, merge fields.
2. Steps: start mail merge, select recipients, insert merge fields, preview, finish and merge.
3. Uses: letters, labels, certificates.

**Rules.** The data source needs a header row.

**Worked example.** Invitation letters with <<Name>> and <<Address>> to 100 guests.

**Common errors.** Misspelt field names; no header row.

> **🧠 Mnemonic — Mail merge steps**
> **MDFPF: "My Dog Flies Past Fences"**
> M — Main document
> D — Data source
> F — Fields insert
> P — Preview
> F — Finish and merge
> *Why it sticks:* a silly sentence in step order.

### 4.4 Table of contents

**Definition.** A **table of contents (TOC)** is an automatically generated list of headings with page numbers.

**Key facts**
1. Built from heading styles (References, Table of Contents).
2. Update field after changes (right-click, Update Field / F9).
3. Clickable links to sections.

**Rules.** Apply heading styles first.

**Worked example.** After adding a chapter, update the TOC to refresh page numbers.

**Common errors.** Typing a TOC manually; not updating.

### 4.5 Advanced spreadsheets: consolidation

**Definition.** **Consolidation** combines data from several ranges or sheets into one summary.

**Key facts**
1. Data, Consolidate: choose function (Sum, Average, Count) and references.
2. 3-D references: =SUM(Sheet1:Sheet3!B2).
3. Useful for monthly to yearly reports.

**Rules.** Same layout helps accuracy.

**Worked example.** Add Jan, Feb and Mar sales sheets into a quarter total.

**Common errors.** Mismatched labels.

### 4.6 Subtotals

**Definition.** **Subtotals** insert summary rows for groups in a sorted list.

**Key facts**
1. Data, Subtotal: choose group column, function and columns.
2. Sort by the grouping column first.
3. Outline levels show/hide detail.

**Rules.** Sort before subtotal.

**Worked example.** Total sales per region using SUM at each change in Region.

**Common errors.** Not sorting; double subtotals.

### 4.7 What-if analysis

**Definition.** **What-if analysis** explores how changing inputs changes results.

**Key facts**
1. Tools: Goal Seek, Scenario Manager, Data Table.
2. Goal Seek finds an input to reach a target result.
3. Scenario Manager stores sets of inputs.

**Rules.** Keep formulas linked to input cells.

**Worked example.** Goal Seek: what selling price gives profit of Rs 10,000?

**Common errors.** Hard-coding numbers in formulas.

### 4.8 Macros

**Definition.** A **macro** is a recorded sequence of actions that can be replayed automatically.

**Key facts**
1. Record, name, assign shortcut, run.
2. Saved in VBA (Excel) or Basic (LibreOffice).
3. Security: enable only from trusted sources (macro viruses).

**Rules.** Start recording only after planning the steps.

**Worked example.** Macro formats a sales table with header, borders, currency.

**Common errors.** Enabling unknown macros; ineffective recording.

### 4.9 Presentation design

**Definition.** **Presentation design** is planning slides for clear communication.

**Key facts**
1. Use slide master for consistent layout.
2. 6x6 rule (max 6 bullets, 6 words each); high contrast; readable fonts (24+ pt).
3. Images over text; limit animations; speaker notes.
4. Structure: title, agenda, content, summary, Q and A.

**Rules.** One idea per slide.

**Worked example.** A Ladakh tourism pitch: title, map, attractions, pricing, contact.

**Common errors.** Slides full of text; clashing colours.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Keys | PCAF: "Parents Care About Family" | P — Primary key: unique identifier chosen ; C — Candidate key: all possible unique fields ; A — Alternate key: candidates not chosen ; F — Foreign key: link to another table's primary key |
| 2 | DDL vs DML commands | CAD / IUDS: "Cats Always Dig; Ice-cream Usually Disappears Soon" | DDL — CREATE, ALTER, DROP ; DML — INSERT, UPDATE, DELETE, SELECT |
| 3 | Aggregate functions | CSAMM: "Cats Sit And Meow Meow" | C — COUNT ; S — SUM ; A — AVG ; M — MAX ; M — MIN |
| 4 | Network sizes | PLMW: "Please Let Me Win" | P — PAN (person) ; L — LAN (local) ; M — MAN (metropolitan) ; W — WAN (wide) |
| 5 | 3-2-1 backup rule | 3-2-1 | 3 — three copies of data ; 2 — two different media ; 1 — one copy offsite |
| 6 | Malware types | VWTRSA: "Very Wicked Trolls Rob Sleeping Aunts" | V — Virus ; W — Worm ; T — Trojan ; R — Ransomware ; S — Spyware ; A — Adware |
| 7 | Eye-care rule | 20-20-20 | 20 — every 20 minutes ; 20 — look 20 feet away ; 20 — for 20 seconds |
| 8 | Extinguisher use | PASS | P — Pull the pin ; A — Aim at the base ; S — Squeeze the handle ; S — Sweep side to side |
| 9 | Mail merge steps | MDFPF: "My Dog Flies Past Fences" | M — Main document ; D — Data source ; F — Fields insert ; P — Preview ; F — Finish and merge |

---

## Sources
- Parent syllabus: `../LA_Class-12_Vocational.md` (section 4)
- CBSE Academic Skill Education curriculum: https://cbseacademic.nic.in/skill-education-curriculum.html
- NASSCOM / IT-ITeS SSC job-role material; MySQL reference manual
- General established subject knowledge; Ladakh/board-specific items flagged above.
