---
notes_for: school|CG|Class-11|Vocational
board: CGBSE
level: Class 11 (Senior Secondary, Vocational, NSQF Level 3)
subject: Information Technology / IT-ITeS
textbook: PSSCIVE / NCERT vocational student handbook for IT-ITeS (Level 3); IT-ITeS SSC (NASSCOM) participant handbook
session: 2026-27
mnemonic_count: 12
last_written: 2026-10-10
---

# CGBSE Class 11 — Vocational: Information Technology / IT-ITeS: Complete Study Notes
*Based on the syllabus in `../CG_Class-11_Vocational.md` §4.5 · Sector Skill Council: IT-ITeS SSC (NASSCOM)*

## How to use these notes
The syllabus lists seven indicative units plus practicals; each is a `##` section and every named item is a `###` heading with Definition, Key facts, a worked example or model case, Common errors and (where there is a list or sequence) a decoded 🧠 mnemonic. Part A (Employability Skills) is common to all trades and is not covered here.

> ⚠️ Unverified — CGBSE's own unit headings and marks for this trade could not be confirmed; the units below follow the "indicative Class 11 units" of the syllabus file (§4.5). NSQF Level 3 applies at Class 11.

---

## Unit 1 — IT Fundamentals

### 1.1 Computer system components

**Definition.** A **computer system** is an electronic device that accepts data (input), processes it under stored instructions, stores it and produces information (output). It has hardware and software.

**Key facts**
1. Hardware = physical parts; software = programs (system software, application software, utilities).
2. Main hardware: CPU (ALU + Control Unit + registers), memory, input/output devices, storage, motherboard, SMPS power supply.
3. Cycle: Input → Process → Output, with Storage alongside (IPOS).
4. Data = raw facts; information = processed, meaningful data.
5. Peopleware (users) and firmware (BIOS/UEFI) are also named parts of a system.

**Worked example / model case.** Typing marks in Excel (input), the CPU adds them (process), the screen shows the total (output), the file is saved to disk (storage).

**Common errors.** Calling the CPU the whole 'computer box', or the monitor the 'CPU'; mixing data with information.

> **🧠 Mnemonic — computer cycle**
> **IPOS**
> I — Input
> P — Process
> O — Output
> S — Storage
> *Why it sticks:* 'I Post On Sundays' - one letter per stage in order.

### 1.2 Input/output devices

**Definition.** **Input devices** send data and commands into the computer; **output devices** present processed results to the user.

**Key facts**
1. Input: keyboard, mouse, scanner, microphone, webcam, barcode reader, touchscreen, light pen, OMR/OCR.
2. Output: monitor, printer (inkjet, laser, dot-matrix), speaker, projector, plotter.
3. Some are both: touchscreen, modem.
4. Printer speed: dot-matrix in cps, inkjet/laser in ppm; resolution in dpi.
5. Soft copy = on-screen; hard copy = on paper.

**Worked example / model case.** Q: Classify scanner, speaker, touchscreen. Scanner - input; speaker - output; touchscreen - input and output.

**Common errors.** Listing a 'hard disk' or 'modem' as purely output; confusing scanner (input) with printer (output).

### 1.3 Storage

**Definition.** **Storage** keeps data and programs; **primary memory** is directly accessed by the CPU, **secondary storage** is permanent and larger.

**Key facts**
1. Primary: RAM (volatile, read/write), ROM (non-volatile), cache (fastest, small).
2. Secondary: HDD (magnetic), SSD (flash), CD/DVD (optical), pen drive, memory card.
3. Units: 1 byte = 8 bits; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
4. Speed order (fastest first): registers > cache > RAM > SSD > HDD.
5. Cloud storage keeps files on remote servers accessed via the internet.

**Worked example / model case.** How many MB in 2 GB? 2 × 1024 = 2048 MB.

**Common errors.** Saying RAM keeps data after switch-off (it is volatile); using 1000 instead of 1024 in binary units.

> **🧠 Mnemonic — storage units small to large**
> **B-K-M-G-T**
> B — Byte
> K — Kilobyte
> M — Megabyte
> G — Gigabyte
> T — Terabyte (each step ×1024)
> *Why it sticks:* 'Big Kids Make Great Toys' follows the order.

### 1.4 Operating system basics

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides an interface between user and computer.

**Key facts**
1. Functions: process management, memory management, file management, device management, security, user interface.
2. Types: single-user, multi-user, multitasking, real-time, batch.
3. Interfaces: CLI (commands) and GUI (windows, icons, menus, pointer).
4. Examples: Windows, Linux (open source), macOS, Android, iOS.
5. Booting: power on → BIOS/UEFI POST → bootloader → OS loaded into RAM.

**Worked example / model case.** Q: Name the OS function performed when you copy a file. File management.

**Common errors.** Treating MS Office as an OS (it is application software); thinking GUI and OS are the same thing.

> **🧠 Mnemonic — functions of an OS**
> **PM-FDS**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security
> *Why it sticks:* 'Please Mind Fast Disk Speed'.


---

## Unit 2 — Word Processing, Spreadsheet and Presentation Software

### 2.1 Word processing

**Definition.** A **word processor** (e.g. MS Word, LibreOffice Writer) creates, edits, formats, saves and prints text documents.

**Key facts**
1. Operations: create, type, edit (cut, copy, paste, undo), format, save, print.
2. Formatting: font, size, bold/italic/underline, alignment, line spacing, bullets and numbering, margins, page orientation.
3. Insert: tables, pictures, headers/footers, page numbers; tools: spell check, find and replace, mail merge.
4. Shortcuts: Ctrl+C copy, Ctrl+X cut, Ctrl+V paste, Ctrl+Z undo, Ctrl+S save, Ctrl+P print.
5. Saved with .docx (Word) or .odt (Writer).

**Worked example / model case.** Task: make a 1-page application. Set A4, 1-inch margins, heading 14 pt bold centred, body 12 pt justified, save as application.docx.

**Common errors.** Using the space bar for alignment instead of tabs/alignment; forgetting to save regularly.

### 2.2 Spreadsheet software

**Definition.** A **spreadsheet** (MS Excel, LibreOffice Calc) organises data in rows and columns of cells and performs calculations by formulas.

**Key facts**
1. Workbook contains worksheets; columns are letters, rows are numbers; a cell address is like B3.
2. Formula starts with =; common functions: SUM, AVERAGE, MAX, MIN, COUNT, IF.
3. Cell references: relative (A1), absolute ($A$1), mixed (A$1).
4. Charts (column, bar, line, pie), sorting, filtering and formatting are standard tools.
5. Saved as .xlsx or .ods.

**Worked example / model case.** Marks in B2:B6: =SUM(B2:B6) totals them; =AVERAGE(B2:B6) gives the mean; =IF(B2>=33,"Pass","Fail") tests one student.

**Common errors.** Typing a formula without = ; using relative reference where a fixed cell ($) is needed when copying.

> **🧠 Mnemonic — common functions**
> **S-A-M-M-C**
> S — SUM
> A — AVERAGE
> M — MAX
> M — MIN
> C — COUNT
> *Why it sticks:* 'Some Apples Make Maximum Cider'.

### 2.3 Presentation software

**Definition.** **Presentation software** (MS PowerPoint, LibreOffice Impress) builds slide shows combining text, images, audio, video and animation.

**Key facts**
1. A file is a set of slides; each slide has a layout.
2. Features: themes/templates, slide master, transitions (between slides), animations (on objects), slide notes.
3. Views: Normal, Slide Sorter, Slide Show, Notes.
4. Start show: F5; saved as .pptx or .odp.
5. Good practice: few words per slide, readable font, consistent colours.

**Worked example / model case.** Make a 5-slide talk on 'Cyber Safety': title slide, 3 content slides with bullet points, a summary slide, fade transition.

**Common errors.** Mixing up transition (slide to slide) with animation (object on slide); overloading slides with text.


---

## Unit 3 — Database Concepts and Basic Queries

### 3.1 Database concepts

**Definition.** A **database** is an organised collection of related data; a **DBMS** (e.g. MySQL, MS Access) creates and manages it.

**Key facts**
1. Table (relation) = rows (records/tuples) and columns (fields/attributes).
2. Primary key uniquely identifies each record; foreign key links to another table's primary key.
3. Advantages of DBMS: less redundancy, consistency, sharing, security.
4. Data types: INT, CHAR/VARCHAR, DATE, DECIMAL.
5. Relational model links tables by keys.

**Worked example / model case.** Table STUDENT(RollNo, Name, Class): RollNo is the primary key because two students may share a name but not a roll number.

**Common errors.** Choosing a repeating field (e.g. Name) as primary key; mixing field with record.

### 3.2 Basic queries

**Definition.** A **query** is a request to the database to retrieve or change data; SQL (Structured Query Language) is the standard language.

**Key facts**
1. SELECT columns FROM table WHERE condition ORDER BY column;
2. INSERT INTO table VALUES (...); UPDATE table SET col=value WHERE condition; DELETE FROM table WHERE condition;
3. CREATE TABLE defines structure; * means all columns.
4. Operators: =, <>, <, >, AND, OR, NOT, LIKE.
5. Aggregate: COUNT, SUM, AVG, MAX, MIN.

**Worked example / model case.** SELECT Name FROM STUDENT WHERE Class=11 ORDER BY Name; lists names of Class 11 students alphabetically.

**Common errors.** Forgetting WHERE in UPDATE/DELETE (changes every row); missing quotes around text values.

> **🧠 Mnemonic — main SQL commands**
> **SIUD**
> S — SELECT (read)
> I — INSERT (add)
> U — UPDATE (change)
> D — DELETE (remove)
> *Why it sticks:* 'Siud' sounds like 'Sued' - four actions on data.


---

## Unit 4 — Web Technology Fundamentals

### 4.1 HTML

**Definition.** **HTML (HyperText Markup Language)** is the markup language that structures web pages using tags.

**Key facts**
1. Basic skeleton: <html>, <head> (with <title>), <body>.
2. Common tags: <h1>–<h6>, <p>, <br>, <b>, <i>, <u>, <a href>, <img src alt>, <ul>/<ol>/<li>, <table>/<tr>/<td>.
3. Most tags are paired (<p>…</p>); <br> and <img> are empty tags.
4. Attributes give extra data, e.g. href, src, alt.
5. File saved with extension .html or .htm.

**Worked example / model case.** <a href="https://example.com">Visit</a> makes a clickable link; <img src="logo.png" alt="Logo"> shows an image.

**Common errors.** Not closing tags; confusing HTML (structure) with a programming language; omitting alt text.

### 4.2 CSS

**Definition.** **CSS (Cascading Style Sheets)** controls the presentation (colour, font, layout) of HTML elements.

**Key facts**
1. Syntax: selector { property: value; }.
2. Three ways: inline (style attribute), internal (<style> in head), external (.css file linked by <link>).
3. Selectors: element (p), class (.name), id (#name).
4. Properties: color, background-color, font-size, margin, padding, border, text-align.
5. Cascade: inline overrides internal, which overrides external (when equal specificity and later).

**Worked example / model case.** p { color: blue; font-size: 16px; } turns all paragraphs blue at 16 px.

**Common errors.** Using = instead of : ; omitting the semicolon; mixing class (.) and id (#) symbols.

> **🧠 Mnemonic — three CSS types**
> **I-I-E**
> I — Inline
> I — Internal
> E — External
> *Why it sticks:* 'I, I, E' - from smallest scope to the whole site.

### 4.3 Basic web page construction

**Definition.** **Web page construction** is writing HTML (styled with CSS) in a text editor, saving it and viewing it in a browser.

**Key facts**
1. Steps: plan content → write HTML in Notepad/VS Code → save as index.html → open in browser → test.
2. Keep images in the same folder or use correct paths.
3. A website is a set of linked pages; the first page is called the home page (index.html).
4. Hosting needs a web server and domain name for publishing.
5. Test on more than one browser and screen size.

**Worked example / model case.** Write <html><head><title>My Page</title></head><body><h1>Welcome</h1><p>Hello!</p></body></html>, save as index.html, double-click to view.

**Common errors.** Saving as .txt (Notepad adds it); wrong image path so the picture does not show.

> **🧠 Mnemonic — page-building steps**
> **P-W-S-O-T**
> P — Plan
> W — Write code
> S — Save as .html
> O — Open in browser
> T — Test
> *Why it sticks:* 'Please Write, Save, Open, Test'.


---

## Unit 5 — Computer Networks and the Internet

### 5.1 Topologies

**Definition.** **Network topology** is the arrangement of nodes and links in a network.

**Key facts**
1. Bus: single backbone cable; cheap, but a cable fault stops all.
2. Star: all nodes to a central hub/switch; easy to manage, hub failure stops all; most common in LANs.
3. Ring: each node linked to two neighbours, data circulates in one direction (token).
4. Mesh: every node linked to every other; most reliable and costly; links = n(n−1)/2.
5. Tree: hierarchy of star networks.

**Worked example / model case.** Mesh of 5 nodes needs 5×4/2 = 10 links.

**Common errors.** Saying a star is failure-proof (the central device is a single point of failure).

> **🧠 Mnemonic — topologies**
> **B-S-R-M-T**
> B — Bus
> S — Star
> R — Ring
> M — Mesh
> T — Tree
> *Why it sticks:* 'Big Sharks Roam Many Trenches'.

### 5.2 Protocols

**Definition.** A **protocol** is a set of rules governing communication between devices.

**Key facts**
1. TCP/IP: TCP breaks data into packets and ensures delivery; IP addresses and routes them.
2. HTTP/HTTPS (web; S = secure), FTP (file transfer), SMTP (send mail), POP3/IMAP (receive mail), DNS (names to IP addresses), DHCP (assigns IP addresses).
3. IPv4 is 32-bit (e.g. 192.168.1.1); IPv6 is 128-bit.
4. LAN covers a building, MAN a city, WAN a country or world.
5. Ethernet and Wi-Fi are common LAN technologies.

**Worked example / model case.** Typing a URL: DNS finds the IP of the site, then HTTP/HTTPS fetches the page.

**Common errors.** Confusing SMTP (sending) with POP3/IMAP (receiving); treating HTTP and HTTPS as identical.

> **🧠 Mnemonic — mail protocols**
> **SMTP sends, POP/IMAP pick up**
> S — SMTP = Send
> P — POP3 = Pick up (download)
> I — IMAP = Inspect on server
> *Why it sticks:* A postman sends (SMTP) and you pick up (POP).

### 5.3 Browsing

**Definition.** **Browsing** is accessing and viewing web pages using a web browser.

**Key facts**
1. Browsers: Chrome, Firefox, Edge, Safari.
2. URL structure: protocol://domain/path, e.g. https://www.ncert.nic.in/index.html.
3. Features: address bar, tabs, bookmarks, history, downloads, private/incognito mode.
4. Cookies store small site data; clear cache to solve loading errors.
5. Look for the padlock (HTTPS) before entering personal data.

**Worked example / model case.** To find the NCERT site, type the URL in the address bar, press Enter, bookmark with Ctrl+D.

**Common errors.** Thinking the browser and the search engine are the same; believing incognito hides activity from the internet provider.

### 5.4 Email

**Definition.** **Email** (electronic mail) is the exchange of messages over the internet using mail servers.

**Key facts**
1. Address format: username@domain.
2. Fields: To, Cc (carbon copy), Bcc (blind carbon copy), Subject, Body, Attachment.
3. Reply, Reply all, Forward; folders: Inbox, Sent, Drafts, Spam, Trash.
4. Netiquette: clear subject, polite tone, no ALL CAPS.
5. Beware phishing: do not open unknown attachments or links.

**Worked example / model case.** Send a leave request to the principal: To - principal's address; Subject 'Leave application'; attach the letter.

**Common errors.** Putting everyone in Cc so addresses are exposed (use Bcc); leaving the subject empty.

### 5.5 Search

**Definition.** A **search engine** is a program that indexes web pages and returns results for keywords (Google, Bing, DuckDuckGo).

**Key facts**
1. Process: crawling → indexing → ranking.
2. Use specific keywords; quotes "…" for exact phrase; minus sign to exclude a word; site: to search one site.
3. Filter by images, news, date.
4. Check source credibility (.gov.in, .edu, .ac.in are more reliable).
5. Sponsored results are advertisements.

**Worked example / model case.** Search "NSQF level 3" site:gov.in to find government pages with the exact phrase.

**Common errors.** Trusting the first result blindly; using whole sentences instead of keywords.


---

## Unit 6 — Cyber Safety, Digital Ethics and Data Privacy

### 6.1 Cyber safety

**Definition.** **Cyber safety** is the practice of protecting users, devices and data from online threats.

**Key facts**
1. Threats: virus, worm, trojan, ransomware, spyware, phishing, hacking, cyber bullying, identity theft.
2. Defences: antivirus, firewall, updates, strong passwords (long, mixed characters), two-factor authentication.
3. Information security goals form the CIA triad.
4. Cyber crime in India is dealt with under the Information Technology Act, 2000 (amended 2008); helpline 1930 and portal cybercrime.gov.in are used to report financial/cyber fraud.
5. Never share OTP, PIN or password.

**Worked example / model case.** A message says 'Your bank account is blocked, click here'. This is phishing: do not click; report it and contact the bank directly.

**Common errors.** Reusing one password everywhere; assuming a lock icon means the site is trustworthy.

> **🧠 Mnemonic — CIA triad**
> **CIA**
> C — Confidentiality
> I — Integrity
> A — Availability
> *Why it sticks:* Same letters as the famous agency, easy to recall.

### 6.2 Digital ethics

**Definition.** **Digital ethics** are the moral principles guiding responsible use of technology and the internet.

**Key facts**
1. Respect copyright; do not plagiarise or pirate software.
2. Be respectful online (netiquette); do not cyber-bully or spread rumours.
3. Open-source and Creative Commons licences allow permitted reuse with credit.
4. Digital footprint: your online activity leaves a lasting trace.
5. Verify before sharing to avoid fake news.

**Worked example / model case.** Using a photo from the internet in a project: give credit or use a licence-free image.

**Common errors.** Believing 'if it is online it is free to copy'; sharing others' photos without consent.

### 6.3 Data privacy

**Definition.** **Data privacy** is the right of individuals to control how their personal information is collected, used and shared.

**Key facts**
1. Personal data: name, address, phone, Aadhaar, biometrics, financial details.
2. Privacy settings on social media should be limited to friends.
3. Read permissions requested by apps; give only what is needed.
4. Digital Personal Data Protection Act, 2023 is India's data protection law.
5. Use secure (HTTPS) sites and public Wi-Fi with caution.

**Worked example / model case.** Before installing a torch app, deny it contacts and location permissions it does not need.

**Common errors.** Posting full birth date and address publicly; accepting all cookies/permissions without reading.


---

## Unit 7 — IT Support and Maintenance

### 7.1 Installation

**Definition.** **Installation** is setting up an operating system, software or device drivers so they work on a computer.

**Key facts**
1. OS installation: boot from USB/DVD → select language → partition disk → copy files → create user → restart.
2. Install software from trusted sources; check system requirements first.
3. Drivers let the OS talk to hardware (printer, graphics).
4. Install antivirus and updates after a fresh OS.
5. Uninstall unused software through Control Panel/Settings.

**Worked example / model case.** Installing a printer: connect cable, install driver, print a test page.

**Common errors.** Downloading cracked software (malware risk); installing without backing up data.

### 7.2 Troubleshooting

**Definition.** **Troubleshooting** is systematically finding and fixing the cause of a fault.

**Key facts**
1. Steps: identify the problem → find probable cause → test/try a fix → verify → document.
2. Power: check cables, socket, SMPS; no display: check monitor cable, RAM seating.
3. Beep codes at POST indicate hardware errors; slow PC: scan for malware, free disk space.
4. Restart often resolves software hangs; Safe Mode helps with faulty drivers.
5. Change one thing at a time.

**Worked example / model case.** PC does not start: check power cable → switch → reseat RAM → test another power supply.

**Common errors.** Changing many things at once; ignoring the simple causes such as loose cables.

> **🧠 Mnemonic — troubleshooting steps**
> **I-C-F-V-D**
> I — Identify the problem
> C — Cause (find probable cause)
> F — Fix (try a solution)
> V — Verify it works
> D — Document
> *Why it sticks:* 'I Can Fix Very Deftly'.

### 7.3 Preventive maintenance

**Definition.** **Preventive maintenance** is regular care that prevents faults before they occur.

**Key facts**
1. Dust cleaning with blower/soft brush; keep room cool and dry.
2. Use UPS/stabiliser against power surges; proper earthing.
3. Regular backups; software and antivirus updates; disk cleanup/defragmentation for HDD.
4. Switch off properly (Shut Down); avoid food and liquids near the system.
5. Maintain a service log.

**Worked example / model case.** Monthly routine: clean keyboard and vents, run antivirus scan, back up files to an external drive.

**Common errors.** Switching off by power button during use; never backing up data.


---

## Unit 8 — Practical Work (Office Applications, Database and Web Page, Hardware, Practical File)

The syllabus lists practicals: office-application exercises, database and web-page creation, hardware assembly and troubleshooting, practical file.

### 8.1 Office-application exercises

**Definition.** **Office-application exercises** are hands-on tasks in word processor, spreadsheet and presentation tools.

**Key facts**
1. Word: letter, resume, table, mail merge.
2. Excel: mark-sheet with SUM, AVERAGE, IF and a chart.
3. Presentation: 8-slide topic talk with transitions.
4. Save files with meaningful names in a separate folder.
5. Print or save as PDF for the file.

**Worked example / model case.** Prepare a class mark-sheet: enter 5 subjects, total, percentage, result by IF, bar chart.

**Common errors.** Skipping formulas by typing totals manually.

### 8.2 Database and web-page creation

**Definition.** These exercises build a small table with queries and a simple linked website.

**Key facts**
1. Database: create STUDENT table, insert 5 records, run SELECT with WHERE and ORDER BY.
2. Web: 3-page site (Home, About, Contact) with navigation links, an image, a table and CSS.
3. Check all links work.
4. Record queries and screenshots in the file.
5. Save the site in one folder.

**Worked example / model case.** Link pages with <a href="about.html">About</a> placed on every page.

**Common errors.** Broken links from wrong file names.

### 8.3 Hardware assembly and troubleshooting

**Definition.** This practical teaches identifying, connecting and testing internal and external computer parts.

**Key facts**
1. Use anti-static wrist strap; switch off and unplug first.
2. Order: fix SMPS and motherboard in cabinet → CPU and fan → RAM → storage → graphics card (if any) → cables → monitor/keyboard/mouse.
3. Power on and watch POST; enter BIOS.
4. Common faults: loose RAM, wrong boot order, dead SMPS.
5. Record each fault, cause and fix.

**Worked example / model case.** Computer beeps and shows nothing: reseat the RAM module; the system boots.

**Common errors.** Forcing connectors the wrong way; working with power connected.

> **🧠 Mnemonic — assembly order**
> **M-C-R-S-G**
> M — Motherboard in cabinet
> C — CPU and cooler
> R — RAM
> S — Storage drive
> G — Graphics/cables, then power on
> *Why it sticks:* 'My Computer Runs Smooth Guys'.

### 8.4 Practical file

**Definition.** The **practical file** is a bound record of all practicals, assessed with viva voce.

**Key facts**
1. Contents: index, aim, procedure/code, output or screenshot, conclusion, teacher's sign.
2. Include office, database, web and hardware activities.
3. Add the industry visit/OJT report.
4. Keep it neat, dated and in order.
5. Be ready to explain every entry in the viva.

**Worked example / model case.** A web-page entry lists aim, HTML code, a screenshot of output and a short conclusion.

**Common errors.** Copying others' files without understanding; missing dates and signatures.


## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | computer cycle | IPOS | I — Input; P — Process; O — Output; S — Storage |
| 2 | storage units small to large | B-K-M-G-T | B — Byte; K — Kilobyte; M — Megabyte; G — Gigabyte; T — Terabyte (each step ×1024) |
| 3 | functions of an OS | PM-FDS | P — Process management; M — Memory management; F — File management; D — Device management; S — Security |
| 4 | common functions | S-A-M-M-C | S — SUM; A — AVERAGE; M — MAX; M — MIN; C — COUNT |
| 5 | main SQL commands | SIUD | S — SELECT (read); I — INSERT (add); U — UPDATE (change); D — DELETE (remove) |
| 6 | three CSS types | I-I-E | I — Inline; I — Internal; E — External |
| 7 | page-building steps | P-W-S-O-T | P — Plan; W — Write code; S — Save as .html; O — Open in browser; T — Test |
| 8 | topologies | B-S-R-M-T | B — Bus; S — Star; R — Ring; M — Mesh; T — Tree |
| 9 | mail protocols | SMTP sends, POP/IMAP pick up | S — SMTP = Send; P — POP3 = Pick up (download); I — IMAP = Inspect on server |
| 10 | CIA triad | CIA | C — Confidentiality; I — Integrity; A — Availability |
| 11 | troubleshooting steps | I-C-F-V-D | I — Identify the problem; C — Cause (find probable cause); F — Fix (try a solution); V — Verify it works; D — Document |
| 12 | assembly order | M-C-R-S-G | M — Motherboard in cabinet; C — CPU and cooler; R — RAM; S — Storage drive; G — Graphics/cables, then power on |

---

## Sources
- Parent syllabus: `../CG_Class-11_Vocational.md` §3, §4.5, §5.
- PSSCIVE / NCERT vocational student handbook, IT-ITeS (NSQF Level 3); IT-ITeS Sector Skill Council (NASSCOM) participant handbook.
- Information Technology Act, 2000 (amended 2008); Digital Personal Data Protection Act, 2023.

> ⚠️ Unverified — CGBSE's own unit headings, marks and the exact Qualification Pack adopted could not be confirmed.
