---
notes_for: school|CH|Class-11|Vocational
board: Chandigarh (CBSE-affiliated)
level: Class 11 (Senior Secondary, Skill subject Part B)
subject: Information Technology / Web Applications (codes 802 / 803)
textbook: CBSE Class XI Information Technology (802) and Web Applications (803) student handbooks; Employability Skills not repeated here
session: 2026-27
units_covered: 4
mnemonic_count: 8
last_written: 2026-10-10
---

# Chandigarh (CBSE) Class 11 — Information Technology / Web Applications: Complete Study Notes
*Based on the syllabus in `../CH_Class-11_Vocational.md` §3.2 (IT 802 / Web Applications 803 table)*

## How to use these notes
Four units (documents, spreadsheets, databases, web and security). Every sub-topic in the syllabus table has its own heading with Definition, Key facts, Rules, Worked example, Common errors and a mnemonic where a list exists (brain symbol; all are collected in the Master List). Menu names differ between MS Office, LibreOffice and Google tools, so steps are given by function; practise on the software your school uses.

> ⚠️ Unverified — the unit titles and sub-topic wording follow the Chandigarh syllabus file's §3.2 table, which was compiled from CBSE structure and was not re-checked against the current official curriculum PDFs for codes 802/803. Content is general office-software and networking knowledge; version-specific menu paths are deliberately omitted.

---

## Unit 1 — Digital Documentation (Advanced)

### 1.1 Styles and templates

**Definition.** A **style** is a saved set of formatting (font, size, colour, spacing, alignment) applied to text with one click. A **template** is a pre-designed document file containing styles, layout and sometimes text, used as the starting point for new documents.

**Key facts**
1. Style types: paragraph style (whole paragraph, e.g. Heading 1), character style (selected words), and list/table styles.
2. Changing a style updates every paragraph using it automatically.
3. Built-in styles: Normal, Heading 1-9, Title, Subtitle, Quote.
4. Heading styles are used to generate a table of contents and navigation pane.

**Rules**
Format by style, not by manual formatting; modify the style once to change the whole document.

**Worked example.** A 40-page report has 12 chapter headings. Set "Heading 1" to 16 pt bold blue; apply it to all 12. To change them to 18 pt, edit the style once and all 12 update.

**Common errors.** Manually bolding and enlarging headings (no TOC possible, inconsistent look); skipping heading levels.

### 1.2 Image handling

**Definition.** **Image handling** is inserting, resizing, positioning and formatting pictures and drawings in a document.

**Key facts**
1. Insert from file, online or clipboard; formats: JPG/JPEG, PNG, GIF, BMP, SVG.
2. Operations: resize (keep aspect ratio using corner handles), crop, rotate, brightness/contrast, borders.
3. **Text wrapping:** in line with text, square, tight, behind text, in front of text, top and bottom.
4. Captions and alt text improve clarity and accessibility.
5. Compressing pictures reduces file size.

**Rules**
Resize from corner handles to keep proportions; use alt text for accessibility.

**Worked example.** To place a logo at the top right with text flowing around it: insert, resize from a corner, choose "Square" wrapping, drag to the corner.

**Common errors.** Stretching from side handles (distortion); leaving picture "in line with text" and wondering why it cannot move freely; huge uncompressed images.

### 1.3 Creating and using templates

**Definition.** **Creating a template** means saving a formatted document as a template file (e.g. .dotx/.dotm in MS Word, .ott in LibreOffice) so that new documents can be generated from it without altering the original.

**Key facts**
1. Include in templates: page setup, headers/footers, logo, styles, placeholder text.
2. Using a template creates a new copy; the template remains unchanged.
3. Uses: letterhead, invoice, resume, notice, report.
4. Online template galleries provide ready-made designs.

**Rules**
"Save as Template" rather than "Save as document"; create new files from it.

**Worked example.** School notice template: logo header, "NOTICE" heading style, date field, body style, footer with address. Teachers open it, type the content and save as a normal document.

**Common errors.** Editing and overwriting the template itself; saving as a normal document when a template was intended.

### 1.4 Table of contents

**Definition.** A **table of contents (TOC)** is an automatically generated list of headings with page numbers (and hyperlinks) placed at the start of a document.

**Key facts**
1. Built from heading styles (Heading 1, 2, 3), so applying styles correctly is the prerequisite.
2. Insert via the References/Insert-Index function; choose levels to show.
3. After edits, **update the field** to refresh page numbers.
4. Page numbers and the TOC both rely on field codes.

**Rules**
Apply heading styles first, then insert the TOC, then update it after changes.

**Worked example.** Document with Heading 1 chapters and Heading 2 sections: insert TOC showing levels 1-2; add a new section, then "Update entire table" to include it.

**Common errors.** Typing the TOC manually; forgetting to update; using bold text instead of heading styles so nothing appears in the TOC.

### 1.5 Mail merge

**Definition.** **Mail merge** combines a main document (form letter) with a data source (names, addresses) to produce personalised copies for many recipients.

**Key facts**
1. Components: **main document**, **data source** (Word table, Excel sheet, Access/database, CSV), and **merge fields** (e.g. «Name»).
2. Output types: letters, envelopes, labels, emails, directories.
3. Steps: start the merge and choose document type; select recipients; insert merge fields; preview results; finish and merge (to new document, printer or email).
4. Records can be filtered or sorted before merging.

**Rules**
Data source column headings become field names; each row is one record and one copy.

**Worked example.** Invite 100 parents: write the letter once with «ParentName» and «StudentName», link the Excel list, preview the first records, merge to a new document, check and print.

**Common errors.** Blank rows or missing headings in the data source; merging without previewing; wrong field placement.

> **🧠 Mnemonic — Mail merge steps**
> **MDFPF**
> M — Main document
> D — Data source (recipients)
> F — Fields inserted
> P — Preview
> F — Finish and merge
> *Why it sticks:* "My Data Fills Personal Forms".

### 1.6 Track changes and comments

**Definition.** **Track changes** records every insertion, deletion and formatting change made to a document, showing who made it, so others can accept or reject it. **Comments** are notes attached to selected text without changing the text.

**Key facts**
1. Edits appear in colour (insertions underlined, deletions struck through) with the author's name.
2. Reviewers can **accept** or **reject** changes individually or all.
3. Markup views: simple, all markup, no markup, original.
4. Comments can be replied to and resolved; used for feedback and collaboration.
5. Compare/merge documents joins different reviewers' versions.

**Rules**
Turn tracking on before editing; resolve all comments and changes before finalising.

**Worked example.** A teacher reviews a student's essay with tracking on, inserting words and commenting "Add source". The student accepts good edits and rejects one, then resolves the comment.

**Common errors.** Editing with tracking off (changes are untraceable); sending a document with tracked changes still visible when a clean copy was needed.

---

## Unit 2 — Electronic Spreadsheet (Advanced)

### 2.1 Consolidation, subtotals and what-if analysis

**Definition.** **Consolidation** combines data from several ranges or sheets into one summary. **Subtotals** insert summary rows (sum, count, average) for groups of sorted data. **What-if analysis** tests how changing input values affects results.

**Key facts**
1. Consolidation functions: Sum, Count, Average, Max, Min, Product.
2. Subtotals require data **sorted** by the grouping column; the tool adds grand totals and outline levels.
3. What-if tools: **Scenario Manager** (named sets of inputs), **Goal Seek** (find the input that gives a target result), **Data Table** (results for varied inputs).
4. Pivot tables also summarise grouped data interactively.

**Rules**
Sort before subtotal; Goal Seek changes one input cell to reach one target formula result.

**Worked example.** Sales data for four branches on separate sheets: consolidate with Sum to a master sheet. For Goal Seek: profit is =Sales*0.2; to get a profit of 50,000, set the formula cell to 50,000 by changing sales: Goal Seek gives 250,000 (50,000 ÷ 0.2).

**Common errors.** Applying subtotals to unsorted data (multiple scattered groups); confusing Goal Seek (one unknown, one goal) with Scenario Manager (several sets).

> **🧠 Mnemonic — What-if tools**
> **SGD**
> S — Scenario Manager
> G — Goal Seek
> D — Data Table
> *Why it sticks:* "Scenarios, Goals, Data" - what could happen, what do I need, what table shows all.

### 2.2 Linking sheets and files

**Definition.** **Linking** creates a formula or reference that pulls data from another sheet or workbook, so values update when the source changes.

**Key facts**
1. Reference to another sheet: =Sheet2!B5.
2. Reference to another workbook (external link): =[Book2.xlsx]Sheet1!B5 (path included if the file is closed).
3. Linked values update when the source changes (automatically or on "Update links").
4. **3-D reference** sums the same cell across sheets: =SUM(Jan:Mar!B2).
5. Hyperlinks navigate to files, sheets or web pages (different from data links).

**Rules**
Keep linked files in the same folder; do not rename or move the source without updating links.

**Worked example.** Summary sheet cell B2: =January!B2+February!B2+March!B2 gives the quarterly figure; with 3-D reference, =SUM(January:March!B2) does the same.

**Common errors.** Moving the source workbook so links break ("#REF!" or update prompts); confusing a hyperlink with a cell link.

### 2.3 Sharing and reviewing worksheets

**Definition.** **Sharing** lets several users view or edit a workbook; **reviewing** is checking, commenting on and approving changes.

**Key facts**
1. Methods: cloud storage sharing (OneDrive, Google Drive), co-authoring in real time, email attachments.
2. Permissions: view-only, comment, edit.
3. Review tools: comments/notes, track changes, version history, protect sheet or workbook with a password.
4. Protecting cells: lock cells and then protect the sheet so only chosen cells can be edited.

**Rules**
Give the lowest permission needed; keep version history for rollback.

**Worked example.** A class budget is shared with view-only rights to students and edit rights to two treasurers; formulas are locked and the sheet protected.

**Common errors.** Sharing edit access with everyone; forgetting the protection password; emailing multiple versions.

### 2.4 Macros

**Definition.** A **macro** is a recorded or programmed sequence of actions that can be replayed automatically with one command or key.

**Key facts**
1. Created by **recording** actions (macro recorder) or writing code (VBA in MS Office, Basic/Python in LibreOffice).
2. Assigned a name, optional shortcut key and storage location (this workbook or personal macro workbook).
3. Run from the macro list, a shortcut or a button.
4. File must be saved as a macro-enabled format (.xlsm).
5. Security risk: macros from unknown sources can carry malware; enable only trusted macros.

**Rules**
Plan the exact steps, record once, test, then reuse.

**Worked example.** Record a macro that bolds the header row, applies a fill colour and freezes the top row; assign Ctrl+Shift+H; run it on each new report.

**Common errors.** Recording unnecessary steps; saving as plain .xlsx (macro lost); enabling macros from unknown emails.

### 2.5 Data validation

**Definition.** **Data validation** restricts what can be entered in a cell, ensuring accurate and consistent data.

**Key facts**
1. Validation criteria: whole number, decimal, list (drop-down), date, time, text length, custom formula.
2. Components: **settings** (rule), **input message** (prompt), **error alert** (Stop, Warning, Information).
3. **Circle invalid data** highlights entries that break rules.
4. Drop-down lists prevent spelling variations.

**Rules**
Choose the criterion, set the limits, add a message, choose the alert style (Stop blocks, Warning/Information allow override).

**Worked example.** Marks cell must be a whole number between 0 and 100: Allow "Whole number", between 0 and 100; error message "Enter marks from 0 to 100". Entry 105 is rejected.

**Common errors.** Setting validation after data entry (existing bad data stays); using Information alert expecting it to block.

> **🧠 Mnemonic — Validation dialog parts**
> **SIE**
> S — Settings (the rule)
> I — Input message
> E — Error alert
> *Why it sticks:* "Set, Inform, Err" - the three tabs in order.

---

## Unit 3 — Database Management System

### 3.1 Concept of a database

**Definition.** A **database** is an organised collection of related data stored so that it can be easily accessed, managed and updated. A **DBMS (Database Management System)** is software to create and manage databases (e.g. MS Access, MySQL, LibreOffice Base).

**Key facts**
1. Advantages over file systems: less redundancy, data consistency, sharing, security, integrity, easier searching.
2. DBMS functions: define, store, retrieve, update and secure data.
3. Examples: school records, bank accounts, library catalogue, railway reservation.
4. Users: database administrator, developers, end users.

**Rules**
Store each fact once; keep data accurate and secure.

**Worked example.** A library DBMS stores books, members and issue records; searching by author takes seconds, versus scanning registers.

**Common errors.** Treating a spreadsheet as a full database; confusing database (data) with DBMS (software).

### 3.2 RDBMS terminology — table, record, field, primary key, foreign key

**Definition.** A **relational DBMS (RDBMS)** stores data in related tables. Key terms: **table** (relation), **record** (row/tuple), **field** (column/attribute), **primary key**, **foreign key**.

**Key facts**
1. **Table:** rows and columns holding data about one entity (e.g. Student).
2. **Record:** one complete row (one student). **Field:** one attribute column (Name, Class).
3. **Primary key:** a field (or set) that uniquely identifies each record; no duplicates and no NULLs.
4. **Foreign key:** a field in one table that refers to the primary key of another, creating a link.
5. **Candidate key:** any field that could serve as primary key; **degree** = number of columns; **cardinality** = number of rows.

**Rules**
One primary key per table; foreign key values must exist in the referenced primary key (referential integrity).

**Worked example.** Student(RollNo, Name, Class) with RollNo as primary key. Marks(RollNo, Subject, Score): RollNo here is a foreign key referring to Student. A Student table with 3 fields and 40 rows has degree 3, cardinality 40.

**Common errors.** Using Name as primary key (duplicates possible); mixing up record and field; thinking a foreign key must be unique in its own table.

> **🧠 Mnemonic — RDBMS terms mapped to a grid**
> **TRF-PF**
> T — Table = whole grid
> R — Record = Row
> F — Field = Column (Field is a Column)
> P — Primary key = unique ID
> F — Foreign key = link to another table's primary key
> *Why it sticks:* "Rows are Records, Fields are Columns" - plus P for unique, F for the foreign link.

### 3.3 Creating and editing tables

**Definition.** **Creating a table** means defining its structure (field names, data types, properties, primary key); **editing** means modifying structure or data.

**Key facts**
1. Views: Design view (structure) and Datasheet view (data).
2. Common data types: Text/Short text, Number, Date/Time, Currency, AutoNumber, Yes/No (Boolean), Memo/Long text.
3. Field properties: field size, format, default value, required, indexed.
4. Editing: add/delete/rename fields, change data type, insert/delete records, find and replace, sort and filter.
5. Setting a primary key (AutoNumber is common).

**Rules**
Choose the smallest suitable data type; set the primary key before entering data.

**Worked example.** Create table Student: RollNo (Number, primary key), Name (Text 50), DOB (Date/Time), Fees (Currency). Enter records in Datasheet view.

**Common errors.** Storing phone numbers as Number (leading zeros lost, no calculations needed); no primary key; changing data type after entering incompatible data.

### 3.4 Queries

**Definition.** A **query** is a request to retrieve, filter, sort, calculate or modify data from one or more tables.

**Key facts**
1. Types: select query (most common), parameter query, action queries (update, delete, append, make-table), crosstab.
2. Criteria examples: ">=60", "='Delhi'", "Between 50 And 90", "Like 'A*'".
3. Created by Query Design (grid) or Wizard; SQL is the underlying language.
4. Basic SQL: SELECT field FROM table WHERE condition ORDER BY field.
5. Results are a live view; they do not store a separate copy.

**Rules**
Criteria on the same row combine with AND; on different rows with OR.

**Worked example.** List students scoring above 80 in Maths: SELECT Name FROM Marks WHERE Subject='Maths' AND Score>80;

**Common errors.** Mistaking criteria rows (AND versus OR); running an action query (delete/update) without a backup; forgetting quotes around text values in SQL.

> **🧠 Mnemonic — SQL SELECT order**
> **"Some Fish Wait Overnight"**
> S — SELECT
> F — FROM
> W — WHERE
> O — ORDER BY
> *Why it sticks:* the sentence matches the written order of clauses.

### 3.5 Forms

**Definition.** A **form** is a user-friendly interface for entering, viewing and editing records, one record at a time.

**Key facts**
1. Based on a table or query; created with Form Wizard, Design view or Form (auto) tool.
2. Controls: text box, label, combo box, list box, check box, option buttons, command buttons.
3. Advantages: easier, controlled data entry, validation, navigation buttons, hides unneeded fields.
4. Views: Form view, Layout view, Design view.

**Rules**
Bind the form to a data source; use combo boxes to restrict choices.

**Worked example.** Student Entry form with text boxes for Name and Roll No, combo box for Class, and Save and Next buttons.

**Common errors.** Unbound text boxes that do not save; wrong tab order; editing the table directly instead of the form.

### 3.6 Reports

**Definition.** A **report** is a formatted, printable presentation of data from tables or queries, often grouped and summarised.

**Key facts**
1. Created by Report Wizard, Design view or Report tool.
2. Sections: report header/footer, page header/footer, group headers/footers, detail.
3. Features: grouping, sorting, totals and averages, labels, charts.
4. Reports are for output (print, PDF); forms are for input.

**Rules**
Base the report on a query when it needs filtered or calculated data.

**Worked example.** Class-wise fee report grouped by class with a total per class and a grand total in the report footer, exported to PDF.

**Common errors.** Using a form where a report is needed; placing totals in the detail section so they repeat for every row.

> **🧠 Mnemonic — Form vs report vs query vs table**
> **TQFR**
> T — Table stores data
> Q — Query asks questions
> F — Form feeds (enters) data
> R — Report reveals (prints) data
> *Why it sticks:* "Store, Ask, Feed, Reveal".

### 3.7 Relationships

**Definition.** A **relationship** is an association between two tables, normally formed by matching a primary key in one with a foreign key in the other.

**Key facts**
1. Types: **one-to-one (1:1)**, **one-to-many (1:M)** (most common), **many-to-many (M:N)** (needs a junction table).
2. Created in the Relationships window by linking key fields.
3. **Referential integrity** prevents orphan records; options: cascade update and cascade delete.
4. Relationships allow queries and reports to combine data from several tables.

**Rules**
Many-to-many is split into two one-to-many relationships through a third (junction) table.

**Worked example.** One Class has many Students (1:M). Students and Subjects are M:N: create an Enrolment table (RollNo, SubjectID) linking both.

**Common errors.** Matching fields of different data types; deleting a parent record with dependent children when cascade is off; trying to create M:N directly.

---

## Unit 4 — Web Applications and Security

### 4.1 Accessibility options

**Definition.** **Accessibility options** are built-in features that make computers and web content usable by people with visual, hearing, motor or cognitive difficulties.

**Key facts**
1. Visual: screen reader (narrator), magnifier, high contrast, larger text, colour filters.
2. Hearing: captions, sign-language support, visual alerts.
3. Motor: on-screen keyboard, Sticky Keys (press shortcuts one key at a time), Filter Keys, Mouse Keys, voice typing.
4. Web accessibility: alt text for images, readable fonts, keyboard navigation (WCAG guidelines).
5. Found in Settings, Ease of Access / Accessibility.

**Rules**
Enable the option matching the need; design content with alt text and captions.

**Worked example.** A user who cannot press Ctrl+Alt+Del together turns on Sticky Keys and presses the keys one after another.

**Common errors.** Confusing screen magnifier with screen reader; leaving images without alt text.

### 4.2 Networking fundamentals — LAN/WAN, Internet, IP addressing

**Definition.** A **computer network** is two or more connected devices sharing data and resources. **LAN** covers a small area (room, building); **WAN** covers a large area (cities, countries). The **Internet** is the global WAN of networks.

**Key facts**
1. Types by size: PAN, LAN, MAN, WAN.
2. Devices: NIC, switch, hub, router (connects networks), modem, access point.
3. Media: wired (twisted pair, coaxial, optical fibre) and wireless (Wi-Fi, Bluetooth).
4. **IP address:** unique address of a device on a network. IPv4 = 32 bits written as four decimal numbers 0-255 (e.g. 192.168.1.10); IPv6 = 128 bits in hexadecimal.
5. **DNS** converts domain names to IP addresses; **protocols** include TCP/IP, HTTP, FTP, SMTP.
6. Topologies: bus, star, ring, mesh, tree.

**Rules**
Each octet in IPv4 is 8 bits, so values range 0 to 255; 4 × 8 = 32 bits.

**Worked example.** Is 192.168.1.256 valid? No, 256 exceeds 255. How many bits in IPv4? 4 octets × 8 = 32.

**Common errors.** Mixing up hub (broadcasts to all) with switch (sends to the right port); thinking the Internet equals the Web; writing octets above 255.

> **🧠 Mnemonic — Network size ladder**
> **PLMW**
> P — PAN (personal)
> L — LAN (local)
> M — MAN (metropolitan)
> W — WAN (wide)
> *Why it sticks:* "Please Let Me Walk" - small to large.

### 4.3 Instant messaging and blogs

**Definition.** **Instant messaging (IM)** is real-time text, voice and video chat over the Internet (WhatsApp, Telegram, Teams). A **blog** is a website or page of dated posts shown in reverse chronological order, written by one or more authors.

**Key facts**
1. IM features: one-to-one and group chat, file sharing, status, voice and video calls, read receipts.
2. Blog features: posts, categories/tags, comments, archive, permalinks, followers/RSS.
3. Platforms: WordPress, Blogger, Medium.
4. Uses: communication, personal expression, business promotion, education.
5. Etiquette and safety: do not share private data, avoid rumours, respect others.

**Rules**
Think before posting: content online can remain permanent.

**Worked example.** To start a blog: choose a platform, pick a name and theme, write a post with title and image, add tags, publish, and share the link.

**Common errors.** Treating a blog as a static website; sharing OTPs or personal details through chat.

### 4.4 Online transactions

**Definition.** An **online transaction** is buying, selling or paying for goods or services over the Internet using electronic payment methods.

**Key facts**
1. Forms: e-commerce shopping, net banking, mobile banking, UPI, cards, wallets, online bill payment, online ticket booking.
2. UPI (Unified Payments Interface) allows instant bank-to-bank transfers using a UPI ID/phone number and a PIN.
3. Steps: select item, add to cart, enter address, choose payment method, authenticate (OTP/PIN), receive confirmation.
4. Safety: HTTPS padlock, verified sellers, never share PIN/OTP/CVV, avoid public Wi-Fi, check statements.
5. Risks: phishing, fake sites, card skimming, fraud. Report fraud to the bank and the cybercrime helpline promptly.

**Rules**
PIN is for sending money, not receiving; a genuine bank never asks for your PIN or OTP.

**Worked example.** Paying at an online store: check "https" and the padlock, pick UPI, approve in the app with your PIN, save the order ID.

**Common errors.** Entering a PIN to "receive" money; clicking links in unsolicited SMS; saving card details on shared computers.

### 4.5 Internet security — threats, firewalls, safe browsing

**Definition.** **Internet security** is protecting devices, data and users from unauthorised access, damage and theft online.

**Key facts**
1. **Threats:** virus, worm, trojan, ransomware, spyware, adware, phishing, hacking, spam, identity theft, DoS/DDoS attacks, social engineering.
2. **Firewall:** hardware or software that monitors and filters network traffic by rules, blocking unauthorised access.
3. **Antivirus/anti-malware:** detects and removes malicious software; needs regular updates.
4. **Safe browsing:** use HTTPS, strong unique passwords with two-factor authentication, keep software updated, avoid unknown downloads and links, log out on shared devices, clear cookies/history when needed, use official app stores.
5. Encryption protects data in transit and storage.
6. Back up data to recover from ransomware or failure.

**Rules**
Strong password: long, mixed characters, not personal information; one password per account.

**Worked example.** An email says "Your account is locked, click here": a phishing sign (urgency, mismatched address). Do not click; go to the official site manually.

**Common errors.** Believing HTTPS means a site is trustworthy (it only means encrypted); thinking antivirus replaces a firewall; reusing passwords.

> **🧠 Mnemonic — Common malware types**
> **"Very Wise Trolls Run Slowly"**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> S — Spyware
> *Why it sticks:* the sentence gives the five classic malware names in order.

### 4.6 Workplace safety

**Definition.** **Workplace safety** is following practices that protect people and equipment from hazards in an office or computer lab.

**Key facts**
1. **Ergonomics:** monitor at eye level about an arm's length away, back supported, feet flat, wrists straight; 20-20-20 rule (every 20 minutes look 20 feet away for 20 seconds).
2. **Electrical safety:** use proper earthing, avoid overloaded sockets, keep liquids away, do not touch exposed wires, switch off before cleaning.
3. **Fire safety:** know exits, extinguishers (CO2 suitable for electrical fires) and alarm points; never use water on electrical fires.
4. **Data and e-waste:** handle hardware carefully; dispose of e-waste at authorised recyclers.
5. Report accidents and hazards to the supervisor; know first-aid basics.

**Rules**
If a person is in contact with live wire, switch off the supply first or use an insulating object; do not touch them directly.

**Worked example.** Every hour, a student working at a PC stands, stretches and adjusts the screen to eye level: ergonomic practice preventing neck and eye strain.

**Common errors.** Using water on an electrical fire; sitting without back support; throwing e-waste in normal bins.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Mail merge steps | MDFPF | M — Main document; D — Data source (recipients); F — Fields inserted; P — Preview; F — Finish and merge |
| 2 | What-if tools | SGD | S — Scenario Manager; G — Goal Seek; D — Data Table |
| 3 | Validation dialog parts | SIE | S — Settings (the rule); I — Input message; E — Error alert |
| 4 | RDBMS terms mapped to a grid | TRF-PF | T — Table = whole grid; R — Record = Row; F — Field = Column (Field is a Column); P — Primary key = unique ID; F — Foreign key = link to another table's primary key |
| 5 | SQL SELECT order | "Some Fish Wait Overnight" | S — SELECT; F — FROM; W — WHERE; O — ORDER BY |
| 6 | Form vs report vs query vs table | TQFR | T — Table stores data; Q — Query asks questions; F — Form feeds (enters) data; R — Report reveals (prints) data |
| 7 | Network size ladder | PLMW | P — PAN (personal); L — LAN (local); M — MAN (metropolitan); W — WAN (wide) |
| 8 | Common malware types | "Very Wise Trolls Run Slowly" | V — Virus; W — Worm; T — Trojan; R — Ransomware; S — Spyware |

---

## Sources
- CBSE Class XI Information Technology (802) and Web Applications (803) curriculum and student handbooks (Department of Skill Education).
- Standard office-suite documentation (Microsoft Office, LibreOffice) for general feature descriptions.
- Parent syllabus: `../CH_Class-11_Vocational.md` §3.2.
