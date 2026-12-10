---
notes_for: school|CIE-India|Class-12|Vocational
board: CIE-India
level: Class 12 (AS & A Level, applied bundle)
subject: Information Technology (9626)
mnemonic_count: 15
last_written: 2026-10-15
---

# CIE-India Class 12 Vocational — Information Technology (9626): Complete Study Notes
*Based on §3.1 of `../CIE-India_Class-12_Vocational.md`*

## How to use these notes
Every content area named in §3.1 has its own heading. Units follow the paper structure: AS Theory (Paper 1), AS Practical (Paper 2), A2 Theory (Paper 3), A2 Practical (Paper 4). Mnemonics are marked 🧠 and collected at the end.

> ⚠️ Unverified — mark allocations and exact task wording of the 9626 papers were not re-confirmed; check the official syllabus PDF before quoting them.

---

## Unit 1 — AS Theory: Foundations

### 1.1 Data, information, knowledge

**Definition.** **Data** is raw, unprocessed facts, figures or symbols with no context. **Information** is data that has been processed and given context and meaning. **Knowledge** is information combined with experience and understanding so that it can be applied to decisions.

**Key facts**
1. Data → (processing + context) → information → (human understanding) → knowledge.
2. Data can be quantitative (numbers) or qualitative (descriptions).
3. Direct data sources are collected first-hand (questionnaires, interviews, observation); indirect sources are existing data (publications, databases).
4. Information is only useful if accurate, relevant, up to date, complete, and in a suitable form for the user.
5. Validation checks that data is reasonable (range, type, presence, length, format check); verification checks it was copied correctly (double entry, visual check).

**Rules**
- Validation does not prove data is correct: a valid age of 25 may still be wrong.
- Encoding: data is stored in a computer as binary.

**Worked example.** The number 36.8 on its own is data. "The patient's temperature at 09:00 was 36.8 degrees Celsius" is information. A doctor concluding "the patient has no fever so no antibiotics are needed" is applying knowledge.

**Common errors**
- Using "data" and "information" as synonyms. Always state that information has context and meaning.
- Treating validation and verification as the same thing.

> **🧠 Mnemonic — validation checks**
> **"RT PLF"** read as "Real Tests Prevent Large Failures"
> R — Range check
> T — Type check
> P — Presence check
> L — Length check
> F — Format check
> *Why it sticks:* a sentence about tests preventing failures matches what validation does.

### 1.2 Hardware and software

**Definition.** **Hardware** is the physical components of a computer system. **Software** is the programs and instructions that make hardware perform tasks.

**Key facts**
1. Input devices: keyboard, mouse, scanner, microphone, sensors, touch screen, barcode reader.
2. Output devices: monitor, printer, speakers, plotter, actuators.
3. Storage: primary (RAM, ROM, volatile/non-volatile) and secondary (HDD, SSD, optical, flash).
4. System software: operating system, utilities, device drivers. Application software: word processor, spreadsheet, database, browser.
5. Operating system functions: memory management, file management, user interface, multitasking, security.
6. Interfaces: command line (CLI), graphical (GUI), menu-driven, touch/voice.

**Rules**
- RAM is volatile (loses content when power is off); ROM is non-volatile.
- Choose a device by comparing speed, capacity, portability, durability and cost against the task.

**Worked example.** A school needs to store 2 TB of archived student work that is rarely read. Model answer: use an external HDD or tape because cost per GB is low; SSD is faster but costlier per GB, and speed is not important for rarely used archives.

**Common errors**
- Calling the operating system "application software".
- Saying RAM "stores permanently".

> **🧠 Mnemonic — OS functions**
> **"MUFFS"** read as "Managers Usually Find Functions Simple"
> M — Memory management
> U — User interface
> F — File management
> F — Fault/Peripheral (device) management
> S — Security
> *Why it sticks:* one OS, five managers.

### 1.3 Networks

**Definition.** A **network** is two or more computing devices connected so they can share data and resources.

**Key facts**
1. LAN covers a small area (one building); WAN covers a large area (cities, countries); WLAN is a wireless LAN.
2. Hardware: network interface card, switch, router, hub, wireless access point, modem.
3. Topologies: star, bus, ring, mesh. Star is most common in LANs: one failed cable affects only one device, but the central switch is a single point of failure.
4. Internet is a global network of networks; the World Wide Web is a service running on it.
5. Intranet is private to an organisation; extranet is an intranet partly opened to approved outsiders.
6. Client-server: central server provides services; peer-to-peer: all computers share equally.

**Rules**
- Router joins different networks and forwards packets by IP address; switch connects devices within one LAN using MAC addresses.

**Worked example.** Advantages and disadvantages of networking a school computer room: shared printers and files, central backups, central software updates (advantages); virus spreads faster, dependence on the server, cost of cabling and management (disadvantages).

**Common errors**
- Confusing the Internet with the Web.
- Saying a switch and a router do the same job.

> **🧠 Mnemonic — network topologies**
> **"Some Big Rivers Meet"**
> S — Star
> B — Bus
> R — Ring
> M — Mesh
> *Why it sticks:* rivers meeting is a picture of nodes joining.

### 1.4 E-security

**Definition.** **E-security** is the set of measures protecting data, systems and users from unauthorised access, loss, damage or misuse.

**Key facts**
1. Threats: hacking, malware (viruses, worms, trojans, spyware, ransomware), phishing, pharming, spam, denial of service, identity theft.
2. Protection: strong passwords, two-factor authentication, firewalls, anti-malware, encryption, backups, access rights, biometrics, SSL/TLS (https).
3. Symmetric encryption uses one key; asymmetric uses a public and a private key.
4. Data protection law principles: data is processed fairly and lawfully, used for stated purposes, accurate, not kept longer than needed, secure.

> ⚠️ Unverified — which national data-protection law the exam expects (India's DPDP Act versus generic principles) is not stated in the syllabus summary; answer with generic principles unless the paper names a statute.

**Worked example.** Describe how phishing differs from pharming. Model answer: phishing sends a fake message asking the user to click a link and enter details; pharming installs code or alters DNS so a genuine web address leads to a fake site with no action by the user.

**Common errors**
- Listing "use antivirus" for every threat without saying what it does.
- Confusing encryption (scrambles content) with a firewall (filters traffic).

> **🧠 Mnemonic — protection layers**
> **"Please Find Excellent Backups Always"**
> P — Passwords
> F — Firewall
> E — Encryption
> B — Backups
> A — Anti-malware
> *Why it sticks:* the sentence ends on the habit that saves you.

### 1.5 The digital divide

**Definition.** The **digital divide** is the gap between people who have access to and skills to use ICT and the Internet, and those who do not.

**Key facts**
1. Causes: income, location (rural versus urban), infrastructure, education and skills, age, disability, language.
2. Effects: unequal access to education, jobs, e-government and healthcare.
3. Remedies: public access points, subsidised devices, mobile broadband, training, content in local languages.

**Worked example.** Explain why moving school lessons online widened the divide. Model answer: students without devices or reliable broadband in rural areas could not attend; remedy by lending devices, offline content, and community centres.

**Common errors**
- Describing only the lack of hardware; skills and affordability also count.

> **🧠 Mnemonic — causes of the divide**
> **"I Learn Everything Quickly"**
> I — Income
> L — Location
> E — Education/skills
> Q — Quality of infrastructure
> *Why it sticks:* the divide is closed by learning.

---

## Unit 2 — AS Practical: Spreadsheet, Database and Media Skills

### 2.1 Spreadsheet skills

**Definition.** A **spreadsheet** is software arranging data in cells (rows and columns) where formulae calculate results automatically.

**Key facts**
1. Cell references: relative (A1), absolute ($A$1), mixed (A$1).
2. Functions: SUM, AVERAGE, MIN, MAX, COUNT, COUNTIF, SUMIF, IF, nested IF, LOOKUP / VLOOKUP / HLOOKUP (XLOOKUP in newer versions), ROUND, CONCATENATE.
3. Features: named ranges, data validation, conditional formatting, sorting, filtering, pivot tables, charts, macros, protected cells.
4. Charts: use bar for comparison, line for trend over time, pie for parts of a whole.

**Rules**
- VLOOKUP(lookup_value, table_array, col_index, FALSE) with FALSE or 0 for exact match.
- Press F4 to cycle reference types.

**Worked example.** Pass/fail from marks in B2: `=IF(B2>=40,"Pass","Fail")`. To apply a 5 percent rate held in D1 to all prices, use `=B2*$D$1` and fill down.

**Common errors**
- Forgetting absolute references so the rate shifts when filled down.
- Omitting the exact-match argument in VLOOKUP.

> **🧠 Mnemonic — chart choice**
> **"Bars Compare, Lines Travel, Pies Share"**
> Bars — compare categories
> Lines — change over time
> Pies — share of a whole
> *Why it sticks:* verbs match the picture.

### 2.2 Database skills

**Definition.** A **database** is an organised collection of structured data; a **relational database** stores it in linked tables.

**Key facts**
1. Table, record (row), field (column), primary key (unique identifier), foreign key (links to another table's primary key).
2. Data types: text, integer, real/number, date/time, Boolean.
3. Tools: queries (select, sort, criteria, calculated fields, parameter queries), forms, reports, relationships.
4. One-to-many is the usual relationship.

**Worked example.** Query to list students in class 12A sorted by surname: choose Student table, criteria `12A` on Class field, sort Surname ascending, show Surname and Forename.

**Common errors**
- Repeating data in one flat table instead of splitting into related tables.
- Using a name as the primary key (names repeat).

> **🧠 Mnemonic — database vocabulary**
> **"Tables Have Rows And Columns; Keys Link"**
> Rows — records
> Columns — fields
> Primary key — unique ID
> Foreign key — link to another table
> *Why it sticks:* a fixed sentence gives the four terms.

### 2.3 Audio/video editing

**Definition.** **Audio/video editing** is assembling, trimming and processing recorded media into a finished product.

**Key facts**
1. Timeline with tracks; clips, cuts, transitions, titles, effects, volume/keyframes.
2. Common formats: MP3, WAV (audio), MP4 (video). Compression reduces file size, lossy loses quality.
3. Export settings: resolution, frame rate, bit rate, codec.

**Worked example.** Making a 30-second promo: import clips, trim to length, order on timeline, add a cross-dissolve, add a music track at lower volume under speech, add a title, export as MP4.

**Common errors**
- Music louder than the voice; unlicensed music.

> **🧠 Mnemonic — editing workflow**
> **"I Trim Every Terrible Clip, Then Export"**
> I — Import
> T — Trim
> E — Edit order/arrange
> T — Transitions and titles
> C — Colour and sound correction
> E — Export
> *Why it sticks:* a quick path from rough to final.

---

## Unit 3 — A2 Theory: Advanced IT

### 3.1 Project management

**Definition.** **Project management** is planning, organising and controlling resources so a project is completed on time, within budget and to the required quality.

**Key facts**
1. Stages: define scope, plan, execute, monitor, close.
2. Tools: Gantt chart, critical path analysis, PERT, milestones.
3. The critical path is the longest sequence of dependent tasks; delay on it delays the whole project.

**Worked example.** Tasks A (2 days) then B (3 days) in sequence, C (4 days) in parallel with both. Path A-B = 5 days, C = 4 days, so the critical path is A-B and the project takes 5 days.

**Common errors**
- Treating the path with most tasks as critical; it is the longest in time.

> **🧠 Mnemonic — project stages**
> **"Some People Enjoy Making Cakes"**
> S — Scope
> P — Plan
> E — Execute
> M — Monitor
> C — Close
> *Why it sticks:* a cake project has clear start and end.

### 3.2 Mail merge automation

**Definition.** **Mail merge** combines a main document with a data source so personalised copies are produced automatically.

**Key facts**
1. Components: main (template) document, data source, merge fields.
2. Can be automated with macros or scripts and filtered with rules.
3. Output: letters, labels, emails.

**Worked example.** Fee reminders: data source holds Name, Amount; the letter contains `Dear «Name», you owe «Amount»`; a filter Amount > 0 merges only those who owe.

**Common errors**
- Wrong field names after editing the source; not previewing.

> **🧠 Mnemonic — merge parts**
> **"Dear Fields, Merge Please"**
> D — Data source
> F — Fields
> M — Main document
> P — Preview and finish
> *Why it sticks:* a polite letter opening.

### 3.3 Graphics creation

**Definition.** **Graphics creation** is producing images using bitmap (raster) or vector tools.

**Key facts**
1. Bitmap: pixels, resolution dependent, files grow with size (JPEG, PNG, GIF).
2. Vector: mathematical shapes, scalable without loss (SVG).
3. Layers, masks, selections, filters, colour modes (RGB for screen, CMYK for print).

**Worked example.** A logo that must print on a banner: use vector so it stays sharp when scaled.

**Common errors**
- Enlarging a bitmap and expecting quality to stay.

> **🧠 Mnemonic — bitmap versus vector**
> **"Pixels Pixelate, Vectors Vary"**
> Pixels — bitmap loses quality when enlarged
> Vectors — scale freely
> *Why it sticks:* the alliteration contrasts the two.

### 3.4 Animation

**Definition.** **Animation** creates the illusion of motion by showing a sequence of changing images.

**Key facts**
1. Frame rate (frames per second); keyframes and tweening.
2. Types: frame-by-frame, motion tween, shape tween, path animation.
3. Persistence of vision explains why still frames appear to move.

**Worked example.** A bouncing ball: keyframes at top, bottom and top positions; tweening fills the in-between frames.

**Common errors**
- Too few frames so motion looks jerky.

> **🧠 Mnemonic — animation vocabulary**
> **"Keys Tell, Tweens Fill"**
> Keys — keyframes set start and end states
> Tweens — computer fills in-betweens
> *Why it sticks:* a short rhyme.

### 3.5 Programming for the web (JavaScript)

**Definition.** **JavaScript** is a scripting language run by the browser to make web pages interactive.

**Key facts**
1. HTML structures, CSS styles, JavaScript adds behaviour.
2. Concepts: variables, data types, selection (if), iteration (for, while), functions, events (onclick), DOM manipulation, form validation.
3. Scripts embedded in `<script>` tags or external files.

**Rules**
- Use `===` for strict comparison; statements end in semicolons by convention.

**Worked example.** Validate a form: on submit, `if (document.getElementById("age").value < 0) { alert("Invalid age"); }`.

**Common errors**
- Using `=` instead of `==` or `===` in a condition.

> **🧠 Mnemonic — the three web layers**
> **"Houses Come Joyfully"**
> H — HTML (structure)
> C — CSS (style)
> J — JavaScript (behaviour)
> *Why it sticks:* walls, paint, then electrics.

### 3.6 Emerging technologies (AI, VR/AR)

**Definition.** **Emerging technologies** are new or developing technologies with the potential to change how people work and live.

**Key facts**
1. Artificial intelligence: systems that perform tasks needing human-like intelligence (machine learning, expert systems, natural-language processing).
2. Virtual reality: fully immersive computer-generated world; augmented reality overlays digital content on the real world.
3. Impacts: automation of jobs, privacy, bias in data, new training and medical uses.

**Worked example.** Compare VR and AR for estate agents: VR gives a remote walk-through of an unbuilt flat; AR lets a visitor see furniture placed in an empty real room.

**Common errors**
- Saying AR replaces the real world; that describes VR.

> **🧠 Mnemonic — VR versus AR**
> **"VR Visits, AR Adds"**
> VR — Visits a new world
> AR — Adds to this one
> *Why it sticks:* two verbs starting with the letters.

---

## Unit 4 — A2 Practical: Production

### 4.1 Sound and video production at advanced level

**Definition.** **Advanced sound and video production** is planning, recording, editing and publishing multi-track audio and video to a brief.

**Key facts**
1. Pre-production: brief, storyboard, script, shot list, permissions and copyright clearance.
2. Production: framing, lighting, clean audio capture.
3. Post-production: multitrack editing, noise reduction, equalisation, colour grading, captions, export for platform.
4. Shot types: wide, medium, close-up; angles: eye-level, high, low.

**Worked example.** A two-minute school news video: storyboard six shots, record interview with lapel mic, cut on action, lay music at -20 dB under speech, caption for accessibility, export MP4.

**Common errors**
- Skipping planning documents; poor audio, which viewers notice before poor picture.

> **🧠 Mnemonic — production phases**
> **"Pretty Pictures Pay"**
> Pre-production — plan
> Production — record
> Post-production — edit and publish
> *Why it sticks:* three Ps in order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Validation checks | RT PLF | Range, Type, Presence, Length, Format |
| 2 | OS functions | MUFFS | Memory, User interface, File, device(Fault), Security |
| 3 | Topologies | Some Big Rivers Meet | Star, Bus, Ring, Mesh |
| 4 | E-security protections | Please Find Excellent Backups Always | Passwords, Firewall, Encryption, Backups, Anti-malware |
| 5 | Digital divide causes | I Learn Everything Quickly | Income, Location, Education, Quality of infrastructure |
| 6 | Chart choice | Bars Compare, Lines Travel, Pies Share | Compare, trend, parts of whole |
| 7 | Database vocabulary | Tables Have Rows And Columns; Keys Link | Records, fields, keys |
| 8 | Editing workflow | I Trim Every Terrible Clip, Then Export | Import, Trim, Edit, Transitions, Correct, Export |
| 9 | Project stages | Some People Enjoy Making Cakes | Scope, Plan, Execute, Monitor, Close |
| 10 | Mail merge parts | Dear Fields, Merge Please | Data, Fields, Main, Preview |
| 11 | Bitmap vs vector | Pixels Pixelate, Vectors Vary | Bitmap degrades, vector scales |
| 12 | Animation | Keys Tell, Tweens Fill | Keyframes, tweening |
| 13 | Web layers | Houses Come Joyfully | HTML, CSS, JavaScript |
| 14 | VR vs AR | VR Visits, AR Adds | Immersive vs overlay |
| 15 | Production phases | Pretty Pictures Pay | Pre, Production, Post |

---

## Sources
- Parent syllabus: `../CIE-India_Class-12_Vocational.md` §3.1
- Cambridge International AS & A Level Information Technology 9626 subject page (see parent file Sources)
- General ICT textbook knowledge; board-specific mark schemes not verified.
