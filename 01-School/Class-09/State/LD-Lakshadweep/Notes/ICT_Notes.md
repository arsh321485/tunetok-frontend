---
notes_for: school|LD|Class-09
board: Kerala Board / CBSE (Lakshadweep two-track; notes follow the SCERT Kerala track)
level: Class 9 (Secondary)
subject: ICT
textbook: Vivaravinimaya Sankethikavidya (Information and Communication Technology, SCERT Kerala, 2024 revised)
session: 2026-27
mnemonic_count: 15
last_written: 2026-10-06
---

# Lakshadweep Class 9 — ICT: Complete Study Notes

*Based on the syllabus in `../LD_Class-09.md` §3.7 · Textbook: Information and Communication Technology (SCERT Kerala, 2024 revised)*

## How to use these notes

Each of the eight strands is a Unit; each listed content item is its own sub-topic with definition, key facts, rules, a worked example, common errors and a 🧠 mnemonic where there is a list or sequence. All mnemonics are collected at the end. The SCERT course teaches with free software (GIMP, Inkscape, Synfig, Blender, Audacity, Kdenlive, Python, LibreOffice); tool names are given as typical examples, and the concepts are tool-independent.

---

## Unit 1 — Graphics and design

### 1.1 Vector and raster graphics

**Definition.** **Raster (bitmap)** images are made of pixels. **Vector** images are made of mathematically defined paths, shapes and curves.

**Key facts**
1. Raster: photographs; loses quality when enlarged; formats JPEG, PNG, GIF, BMP; tool: GIMP.
2. Vector: logos, diagrams; scales without loss; small file; formats SVG, AI, PDF; tool: Inkscape.
3. Resolution: pixels per inch (ppi/dpi). Colour models: RGB (screens), CMYK (print).

**Worked example.** A school logo that must be printed as both a visiting card and a banner is drawn as vector.

**Common errors.** Enlarging a small raster image and expecting sharpness; calling PNG a vector format.

> **🧠 Mnemonic — raster vs vector**
> **"Raster = Rows of dots, Vector = Vertices and paths"**
> Raster — a grid of pixels
> Vector — mathematical lines and curves
> *Why it sticks:* R-R and V-V pairs.

### 1.2 Image manipulation

**Key facts.** Basic edits: crop, resize, rotate, flip, adjust brightness and contrast, colour balance, filters, retouch, clone. Selection tools: rectangle, ellipse, free select, fuzzy (magic wand), by colour. Always work on a copy; save the original. Keep aspect ratio when resizing.

**Worked example.** Crop a photo to remove the background, then reduce the size for web use.

**Common errors.** Stretching an image without locking the aspect ratio; overwriting the original file.

### 1.3 Layers and masks

**Definition.** **Layers** are stacked transparent sheets, each holding part of an image, edited independently. A **layer mask** hides or reveals parts of a layer non-destructively: white shows, black hides, grey is partly transparent.

**Key facts.** Layer order decides what is on top; opacity, blend modes, grouping, and naming layers keep large projects tidy. Save in a layered format (XCF) for editing and export to JPEG/PNG for sharing.

**Worked example.** Put a sunset layer behind a person cut-out with a mask hiding the old background.

**Common errors.** Painting on the wrong layer; deleting instead of masking.

> **🧠 Mnemonic — mask colours**
> **"White Reveals, Black Blocks"**
> White — shows the layer
> Black — hides the layer
> Grey — partly transparent
> *Why it sticks:* the alliteration W-R and B-B.

### 1.4 Poster and publication layout

**Key facts.** Design principles: **balance, contrast, alignment, repetition, proximity, hierarchy**. Elements: headline, image, body text, logo, border. Fonts: no more than two or three; legible. Colour harmony; margins; white space. Tools: Inkscape, Scribus, LibreOffice Draw. Print resolution 300 dpi; export to PDF.

**Worked example.** Poster for a "Save the Coral" campaign: bold headline at top, a reef image at centre, short text, logo at the bottom.

**Common errors.** Too many fonts; cramped text; low-resolution images.

> **🧠 Mnemonic — design principles**
> **"CARP"**
> C — Contrast
> A — Alignment
> R — Repetition
> P — Proximity
> *Why it sticks:* a carp fish swimming in a lagoon; the four basic design principles in one word.

---

## Unit 2 — Animation

### 2.1 Frame-by-frame and tweened animation

**Definition.** **Animation** creates the illusion of motion by showing a sequence of images quickly (persistence of vision). **Frame-by-frame**: each frame drawn manually. **Tweened**: the software generates the in-between frames from start and end **keyframes**.

**Key facts.** Film standard 24 frames per second (fps); video 25/30 fps. More frames mean smoother motion. Motion tween (position), shape tween (morph), colour tween.

**Formulas.** Number of frames = fps × seconds. 5 seconds at 24 fps = 120 frames.

**Worked example.** A ball bounces from a position at frame 1 to another at frame 24; the software interpolates 22 frames.

**Common errors.** Confusing keyframes with in-between frames.

> **🧠 Mnemonic — frame types**
> **"Key = Kick-off, Tween = Between"**
> Keyframe — the start/end pose you set
> Tween — in-between frames the software makes
> *Why it sticks:* rhyme "Tween = Between".

### 2.2 2-D tools

**Key facts.** Typical software: **Synfig Studio**, **Tupi**, **OpenToonz**, **Pencil2D**. Tools: timeline, layers, onion skin (shows previous/next frames), bones/rigging, paths, waypoints. Export formats: GIF, MP4, PNG sequence.

**Worked example.** Using onion skin to draw a walking cycle where each frame slightly changes from the previous.

**Common errors.** Overlooking frame rate when exporting; not saving the project file.

### 2.3 Introduction to 3-D modelling and rendering

**Definition.** **3-D modelling** creates objects defined by x, y, z coordinates. **Rendering** converts the model, lighting and camera view into a final 2-D image or video.

**Key facts.** **Blender** (free). Basic objects (meshes): cube, sphere, cylinder, cone. Operations: move (G), rotate (R), scale (S), extrude. Materials, textures, lights, camera. Render engines; **animation** by keyframing location or rotation.

**Worked example.** Model a coconut tree by a cylinder trunk and spheres/cones for fronds, add a material, and render.

**Common errors.** Rendering without a camera or a light; forgetting to save.

---

## Unit 3 — Multimedia

### 3.1 Audio and video capture, editing and rendering

**Definition.** **Multimedia** combines text, graphics, audio, video and animation. **Rendering** exports the final file.

**Key facts.**
1. Audio: **Audacity**; sampling rate (44.1 kHz CD quality), bit depth, channels (mono/stereo), noise removal, trim, fade; formats WAV (uncompressed), MP3 (compressed), OGG.
2. Video: **Kdenlive** or OpenShot; clips on a timeline, trim, split, transitions, titles, audio track; formats MP4, AVI, MKV.
3. Compression: lossy (JPEG, MP3: smaller, lose some data) versus lossless (PNG, FLAC, WAV).

**Worked example.** Record a voice-over in Audacity, remove noise, export as MP3, and place it on the video timeline.

**Common errors.** Recording at too high or low a volume (clipping); exporting at the wrong format.

> **🧠 Mnemonic — lossy vs lossless**
> **"Lossy Loses, Lossless Leaves it whole"**
> Lossy — discards data (JPEG, MP3)
> Lossless — keeps all data (PNG, FLAC)
> *Why it sticks:* L-L and L-L word play.

### 3.2 Subtitling

**Key facts.** **Subtitles** (SRT files) show spoken words as on-screen text, with start and end times. Use for accessibility, translation, noisy places. Guidelines: two lines at most, readable timing, correct spelling. Tools: Kdenlive subtitle tool, Aegisub.

**Worked example.** SRT entry: 1 / 00:00:02,000 --> 00:00:05,000 / "Welcome to our lagoon."

**Common errors.** Overlapping times; text too long to read.

### 3.3 Digital storytelling

**Key facts.** Steps: **idea, script, storyboard, capture assets, edit, add audio, publish, feedback**. A storyboard is a sequence of sketches. Credits and permissions for third-party media. Examples: documentary on island life, tuna fishing, local folklore.

**Worked example.** A one-minute film on coral conservation: script, six-shot storyboard, narration, music, subtitles.

**Common errors.** Starting to shoot without a script; using copyrighted music without permission.

> **🧠 Mnemonic — production stages**
> **"Pre, Pro, Post"**
> Pre-production — idea, script, storyboard
> Production — shoot, record
> Post-production — edit, add effects, render
> *Why it sticks:* a three-step chant.

---

## Unit 4 — Programming

### 4.1 Structured programming

**Definition.** **Structured programming** builds programs from three control structures: **sequence**, **selection** and **iteration**, with clear blocks and functions, avoiding jumping (goto). Steps: problem analysis, algorithm, flowchart, code, test, debug, document.

**Key facts.** An **algorithm** is a finite step-by-step procedure. **Flowchart** symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrows (flow). Language in SCERT Class 9: Python (text); earlier Scratch.

**Worked example.** Algorithm to find the larger of two numbers: Start, read a, b; if a > b print a else print b; Stop.

**Common errors.** Not testing with boundary values; mixing the algorithm and the code.

### 4.2 Variables, data types, operators

**Definition.** A **variable** is a named memory location holding a value. **Data type** defines the kind of value.

**Key facts**
1. Types in Python: int (whole numbers), float (decimals), str (text), bool (True/False).
2. Operators: arithmetic (+ − * / // % **), relational (< > <= >= == !=), logical (and, or, not), assignment (=).
3. Variable names: letters, digits, underscore; cannot start with a digit; case-sensitive; no keywords.
4. `input()` returns a string; convert with `int()` or `float()`.

**Worked example.** `a = int(input("Number: "))`; `print(a % 2 == 0)` prints True for even numbers.

**Common errors.** Using `=` for comparison instead of `==`; adding a string to a number.

> **🧠 Mnemonic — Python basic data types**
> **"I Fly Slowly, Bravely: int, float, str, bool"**
> I — int
> F — float
> S — str
> B — bool
> *Why it sticks:* the initials give the four types.

### 4.3 Sequence, selection, iteration

**Definition.** **Sequence**: statements executed one after another. **Selection**: choosing a path by a condition (`if`, `if–else`, `if–elif–else`). **Iteration**: repeating a block (`for`, `while`).

**Key facts.** Python uses indentation to mark blocks. `range(n)` gives 0 to n−1. A `while` loop needs a condition that eventually becomes false.

**Worked example.**
`for i in range(1, 6): print(i * i)` prints 1, 4, 9, 16, 25.
`if marks >= 40: print("Pass") else: print("Fail")`.

**Common errors.** Infinite loops (forgetting to update the counter); missing colons or indentation; off-by-one with `range`.

> **🧠 Mnemonic — control structures**
> **"SSI: Sequence, Selection, Iteration — Steps, Splits, Spins"**
> Sequence — steps in order
> Selection — splits into branches
> Iteration — spins in a loop
> *Why it sticks:* one verb for each.

### 4.4 Functions

**Definition.** A **function** is a named block of code performing one task and reusable. Defined with `def`, called by name; can take **parameters** and **return** a value.

**Key facts.** Built-in: `print`, `len`, `type`, `int`, `max`. User-defined helps reuse and testing. Variables inside a function are local.

**Worked example.** `def area(r): return 3.14 * r * r` then `print(area(5))` gives 78.5.

**Common errors.** Defining a function but not calling it; printing instead of returning.

### 4.5 Simple graphics programming

**Key facts.** Python **turtle** module: `forward(n)`, `backward(n)`, `left(a)`, `right(a)`, `penup()`, `pendown()`, `color()`, `circle(r)`. Loops make polygons.

**Worked example.** Square: `for i in range(4): forward(100); left(90)`. Equilateral triangle: `left(120)` three times.

**Common errors.** Using the interior angle (60°) as the turning angle for a triangle (turn 120°, the exterior angle).

---

## Unit 5 — Data and spreadsheets

### 5.1 Formulae and functions

**Definition.** A **spreadsheet** (LibreOffice Calc) organises data in cells in rows and columns (cell address like B3). A **formula** starts with `=`; a **function** is a built-in formula.

**Key facts.** Functions: SUM, AVERAGE, MAX, MIN, COUNT, IF, ROUND. Cell references: relative (B3), absolute ($B$3), mixed. Operators + − * / ^. Cell range A1:A10.

**Worked example.** `=SUM(B2:B10)`; `=IF(C2>=40,"Pass","Fail")`.

**Common errors.** Forgetting `=`; not locking a reference with `$` when copying.

> **🧠 Mnemonic — absolute reference**
> **"Dollar = Dock it"**
> $ before a column or row anchors it when copying
> *Why it sticks:* the dollar sign "docks" the cell reference.

### 5.2 Sorting, filtering, pivoting

**Key facts.** **Sorting**: arrange rows ascending or descending by a column. **Filtering**: show only rows meeting a condition (AutoFilter). **Pivot table** (Data Pilot): summarises large data by categories (row, column, data fields).

**Worked example.** Pivot of fish catch by island and month, summing catch.

**Common errors.** Sorting one column only, which breaks the rows; not selecting the full data range.

### 5.3 Charting

**Key facts.** Chart types: column/bar (comparison), line (trend over time), pie (parts of whole), scatter (relation). Elements: title, axes with labels, legend, data labels. Choose the type to suit the data.

**Worked example.** A line chart of monthly rainfall; a pie chart of the percentage share of sectors.

**Common errors.** Using a pie chart for many categories; missing axis labels.

> **🧠 Mnemonic — which chart for what**
> **"Bar Compares, Line Trends, Pie Shares"**
> Bar — compare categories
> Line — trend over time
> Pie — parts of a whole
> *Why it sticks:* one verb per chart.

### 5.4 Introduction to databases and queries

**Definition.** A **database** is an organised collection of data; a **DBMS** (LibreOffice Base, MySQL, SQLite) manages it. A **table** has **records** (rows) and **fields** (columns); a **primary key** uniquely identifies a record.

**Key facts.** **Query** retrieves data. SQL: `SELECT name FROM student WHERE marks > 80 ORDER BY name;`. Forms and reports present data. Relationships link tables through keys.

**Worked example.** `SELECT * FROM island WHERE population > 5000;` returns the islands with large populations.

**Common errors.** Duplicate primary keys; forgetting `WHERE` and retrieving all records.

---

## Unit 6 — Networks and the internet

### 6.1 Network types and topology

**Definition.** A **computer network** connects computers to share data and resources. **Types by size:** PAN, LAN, MAN, WAN. **Topology** is the layout: bus, star, ring, mesh, tree.

**Key facts.** LAN: a school computer lab. WAN: the internet. Devices: hub, switch, router, modem, NIC, access point. Star topology: central switch (most common, easy to find faults; failure of the switch affects all). Wired (Ethernet) and wireless (Wi-Fi, Bluetooth). Lakshadweep is linked by submarine optical fibre cable (Kochi–Lakshadweep).

**Worked example.** The lab computers are linked to a switch in a star LAN, and a router connects them to the internet.

**Common errors.** Saying a hub and a switch are the same (a switch forwards only to the destination).

> **🧠 Mnemonic — network sizes**
> **"Please Let Me Walk: PAN, LAN, MAN, WAN"**
> PAN — Personal Area
> LAN — Local Area
> MAN — Metropolitan Area
> WAN — Wide Area
> *Why it sticks:* initials in increasing size.

### 6.2 The internet and web

**Definition.** The **internet** is a worldwide network of networks. The **World Wide Web (WWW)** is the collection of web pages linked by hyperlinks, accessed through a browser (Tim Berners-Lee, 1989).

**Key facts.** **URL** (address of a resource: protocol, domain, path), **HTTP/HTTPS** (secure), **IP address**, **DNS** (translates domain names to IP addresses), **ISP**, browser, search engine, **email**. Cloud storage and online services.

**Worked example.** `https://www.example.org/index.html`: https (protocol), example.org (domain), index.html (page).

**Common errors.** Using "internet" and "web" as synonyms.

### 6.3 Search and source evaluation

**Key facts.** Use specific keywords, quotes for exact phrases, and operators (AND, OR, NOT, site:). Evaluate sources: **authority, accuracy, currency, purpose, objectivity**. Prefer official (.gov, .edu) sites. Check the date; cross-check with two sources; detect fake news. Cite sources.

**Worked example.** Compare a tuna catch figure from the Fisheries Department site with an unsourced blog.

**Common errors.** Trusting the first search result; copying without a citation.

> **🧠 Mnemonic — source evaluation**
> **"CRAAP"**
> C — Currency
> R — Relevance
> A — Authority
> A — Accuracy
> P — Purpose
> *Why it sticks:* a standard library test that is easy to remember, and tells you what to avoid.

### 6.4 Collaboration tools

**Key facts.** Email, chat, video conferencing, shared documents (LibreOffice online, Google Docs), cloud drives, learning platforms (SAMAGRA, KITE Victers), wikis, forums. Practices: set permissions, version history, comments, netiquette.

**Worked example.** A class prepares a project report in a shared document with each member responsible for a section.

**Common errors.** Giving edit access to everyone; ignoring version history.

---

## Unit 7 — Digital citizenship and law

### 7.1 Cyber safety and privacy

**Key facts.** Strong passwords (length, mixed characters, not shared), two-factor authentication, update software, antivirus, avoid unknown links, secure Wi-Fi, privacy settings. Threats: **phishing**, malware, ransomware, spyware, identity theft, online fraud. Personal data: protect name, address, OTP, bank details. Report to helpline 1930 (cyber crime) and cybercrime.gov.in.

**Worked example.** An unknown SMS asks for an OTP: do not share, delete and report.

**Common errors.** Reusing one password; sharing the OTP.

> **🧠 Mnemonic — safe password**
> **"Long, Mixed, Secret, Different"**
> Long — at least 8 to 12 characters
> Mixed — letters, digits, symbols
> Secret — never share
> Different — one for each account
> *Why it sticks:* four adjectives.

### 7.2 Digital footprint

**Definition.** A **digital footprint** is the trail of data left by online activity. **Active** footprint: posts and comments; **passive**: cookies, location, browsing history.

**Key facts.** It is permanent and affects reputation (admission, jobs). Think before posting; check privacy settings; delete unused accounts; manage cookies.

**Worked example.** A student's public post may be seen later by an employer.

**Common errors.** Believing deleted content disappears completely.

### 7.3 Cyberbullying

**Definition.** **Cyberbullying** is the use of digital means to harass, threaten or humiliate.

**Key facts.** Forms: harassment, impersonation, exclusion, outing, trolling. Response: do not retaliate, save evidence (screenshots), block, report to platform, tell a trusted adult or teacher; laws can apply. Be an upstander, not a bystander.

**Worked example.** A student receives abusive messages: save proof, block the sender, report to the school and the platform.

**Common errors.** Deleting evidence; replying angrily.

> **🧠 Mnemonic — response to cyberbullying**
> **"Stop, Block, Tell"**
> Stop — don't respond
> Block — the sender
> Tell — a trusted adult
> *Why it sticks:* a three-word reflex.

### 7.4 Copyright and licensing

**Definition.** **Copyright** protects the creator's original work (text, music, software, images); the creator holds exclusive rights to copy and distribute (Copyright Act 1957 in India; typically life plus 60 years).

**Key facts.** **Plagiarism**: using others' work as your own. **Licences:** proprietary, **open source**, **Creative Commons** (CC BY, CC BY-SA, CC BY-NC), public domain. Fair use/fair dealing for study and criticism. Always credit the source.

**Worked example.** Using a CC BY photo is allowed if you credit the photographer.

**Common errors.** Believing everything on the internet is free to use.

### 7.5 The free-software idea

**Definition.** **Free software** gives users four freedoms (Richard Stallman, GNU, FSF): run, study and modify, redistribute, and distribute modified copies. "Free" means freedom, not price. Examples: GNU/Linux, GIMP, LibreOffice, Python. Kerala promotes free software in schools (IT@School, KITE).

**Key facts.** Source code is available. **Freeware** is free of cost but may not give those freedoms. Benefits: lower cost, security, customisation.

**Worked example.** Using LibreOffice Calc for the spreadsheet lab instead of a paid suite.

**Common errors.** Equating free software with freeware.

> **🧠 Mnemonic — the four freedoms**
> **"Run, Read, Redistribute, Revise"**
> Freedom 0 — Run the program
> Freedom 1 — Read (study) and Revise the source
> Freedom 2 — Redistribute copies
> Freedom 3 — distribute your modified versions
> *Why it sticks:* four R-words for four freedoms (reading and revising are paired).

### 7.6 IT law

**Key facts.** **Information Technology Act, 2000** (amended 2008): legal recognition of electronic records and digital signatures; defines cyber crimes: hacking (Section 66), identity theft (66C), cheating by impersonation (66D), publishing obscene material (67), cyber terrorism (66F). Penalties include fines and imprisonment. Cybercrime reporting: cybercrime.gov.in; **Digital Personal Data Protection Act, 2023**.

**Worked example.** Gaining unauthorised access to someone's account is hacking under the IT Act.

**Common errors.** Believing "minor" online acts are not offences.

---

## Unit 8 — Practical work

### 8.1 Lab tasks

**Key facts.** Typical Class 9 lab tasks: (a) design a poster in Inkscape and edit a photo in GIMP using layers; (b) make a short animation in Synfig/Blender; (c) record and edit audio/video with subtitles; (d) Python programs with loops and functions, turtle graphics; (e) spreadsheet with formulas, charts, pivot; (f) database query in LibreOffice Base; (g) search and web research with citations; (h) cyber-safety checklist.

**Worked example.** Program to print the multiplication table of n: `for i in range(1,11): print(n, "x", i, "=", n*i)`.

**Common errors.** Not saving files with proper names and folders; skipping testing.

### 8.2 Maintained record

**Key facts.** Maintain a **record book** (and folder of files): Aim, Software used, Procedure, Program/screenshot, Output, Result, Date, Teacher's signature. Keep a backup. Use consistent file names. Include references and credits.

**Worked example.** Record entry: "Aim: To create an animated GIF of a bouncing ball. Software: Synfig. Steps 1 to 6 with screenshots. Result: Animation created."

**Common errors.** Copying programs without running them; missing outputs or screenshots.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | raster vs vector | "Raster = Rows of dots, Vector = Vertices and paths" | Raster — a grid of pixels; Vector — mathematical lines and curves |
| 2 | mask colours | "White Reveals, Black Blocks" | White — shows the layer; Black — hides the layer; Grey — partly transparent |
| 3 | design principles | "CARP" | C — Contrast; A — Alignment; R — Repetition; P — Proximity |
| 4 | frame types | "Key = Kick-off, Tween = Between" | Keyframe — the start/end pose you set; Tween — in-between frames the software makes |
| 5 | lossy vs lossless | "Lossy Loses, Lossless Leaves it whole" | Lossy — discards data (JPEG, MP3); Lossless — keeps all data (PNG, FLAC) |
| 6 | production stages | "Pre, Pro, Post" | Pre-production — idea, script, storyboard; Production — shoot, record; Post-production — edit, add effects, render |
| 7 | Python basic data types | "I Fly Slowly, Bravely: int, float, str, bool" | I — int; F — float; S — str; B — bool |
| 8 | control structures | "SSI: Sequence, Selection, Iteration — Steps, Splits, Spins" | Sequence — steps in order; Selection — splits into branches; Iteration — spins in a loop |
| 9 | absolute reference | "Dollar = Dock it" | $ before a column or row anchors it when copying |
| 10 | which chart for what | "Bar Compares, Line Trends, Pie Shares" | Bar — compare categories; Line — trend over time; Pie — parts of a whole |
| 11 | network sizes | "Please Let Me Walk: PAN, LAN, MAN, WAN" | PAN — Personal Area; LAN — Local Area; MAN — Metropolitan Area; WAN — Wide Area |
| 12 | source evaluation | "CRAAP" | C — Currency; R — Relevance; A — Authority; A — Accuracy; P — Purpose |
| 13 | safe password | "Long, Mixed, Secret, Different" | Long — at least 8 to 12 characters; Mixed — letters, digits, symbols; Secret — never share; Different — one for each account |
| 14 | response to cyberbullying | "Stop, Block, Tell" | Stop — don't respond; Block — the sender; Tell — a trusted adult |
| 15 | the four freedoms | "Run, Read, Redistribute, Revise" | Freedom 0 — Run the program; Freedom 1 — Read (study) and Revise the source; Freedom 2 — Redistribute copies; Freedom 3 — distribute your modified versions |

---

## Sources

- Parent syllabus: `../LD_Class-09.md` (section 3, Kerala track, KCF 2023).
- Textbook: Information and Communication Technology (SCERT Kerala, 2024 revised).
- NCERT/SCERT standard content, KCF 2023. Chapter titles are not reproduced in the syllabus; notes follow the learning-strand map.
