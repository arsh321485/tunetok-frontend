---
notes_for: school|KL|Class-10
board: KBPE / SCERT Kerala
level: Class 10 (Secondary / SSLC)
subject: ICT
textbook: Vivara Vinimaya Sankethika Vidya (ICT), SCERT Kerala, 2025 revised edition
session: 2026-27
units_covered: 8
mnemonic_count: 24
last_written: 2026-10-08
---

# Kerala SSLC Class 10 — ICT: Complete Study Notes

*Based on the syllabus in `../KL_Class-10.md` (section 3.7) · Textbook: Vivara Vinimaya Sankethika Vidya (ICT), SCERT Kerala, 2025 revised edition*

## How to use these notes

Every strand and sub-topic listed in the parent syllabus appears here as its own heading, in the same order. Each section gives the definition, key facts, rules, a worked example, common errors and (where there is a list or sequence) a memory trigger marked 🧠. All mnemonics are collected in the table at the end.

> ⚠️ Unverified — the parent syllabus gives learning-strand maps, not printed chapter lists; the 2025 SCERT textbook was not opened. Content below is standard academic material for the stated topics; chapter order, notation and emphasis in the Kerala textbook may differ.

---

## Unit 1 — Graphics and publication

### 1.1 Vector and raster design

**Definition.** **Raster (bitmap) graphics** are built from pixels and lose quality when enlarged; **vector graphics** are built from mathematically defined paths and scale without loss.

**Key facts**

1. Raster formats: JPEG, PNG, GIF, BMP
2. Vector formats: SVG, PDF, EPS
3. Open-source tools usually used in the KITE stack: GIMP (raster) and Inkscape (vector)
4. Resolution measured in dpi/ppi
5. Vector suits logos; raster suits photographs

**Rules / formulas**

- Pixels = width × height
- File size grows with resolution and colour depth

**Worked example**

A 1920 × 1080 image has 1920 × 1080 = 2,073,600 pixels (about 2 megapixels).

**Common errors**

- Enlarging a raster image and expecting sharpness
- Saving a logo as JPEG when SVG is better

> ⚠️ Unverified — software names are the usual KITE GNU/Linux set (GIMP, Inkscape, Blender, OpenToonz/Synfig, LibreOffice); the 2025 textbook was not opened to confirm each tool.

> **🧠 Mnemonic — Raster vs vector**
> **PIX-PATH**
> Raster — Pixels (photos)
> Vector — Paths (logos)
> *Why it sticks:* Pixels pixelate when enlarged; paths stay smooth.

### 1.2 Layers, masks and filters

**Definition.** **Layers** are transparent sheets stacked in an image editor; a **mask** hides or reveals parts of a layer non-destructively; **filters** apply effects such as blur or sharpen.

**Key facts**

1. Each layer can be moved, hidden or edited separately
2. Layer opacity controls transparency
3. Layer mask: white reveals, black hides
4. Filters: blur, sharpen, emboss, noise
5. Blend modes combine layers

**Rules / formulas**

- Final image = layers combined from bottom to top

**Worked example**

To change only the background colour of a photo: duplicate the layer, select the sky, apply a colour adjustment on that layer mask.

**Common errors**

- Painting on the wrong layer
- Flattening the image before saving the editable file

> **🧠 Mnemonic — Mask colours**
> **WHITE SHOWS**
> White — reveal
> Black — hide
> *Why it sticks:* Think of white light revealing and black darkness hiding.

### 1.3 Layout for print and screen

**Definition.** **Layout** is the arrangement of text and images on a page for print or screen output.

**Key facts**

1. Print: CMYK colours, 300 dpi, bleed and margins
2. Screen: RGB colours, 72–96 ppi
3. Use grids, alignment, contrast and white space
4. Styles for headings and body
5. Desktop publishing software: Scribus

**Rules / formulas**

- Print needs higher resolution than screen

**Worked example**

A poster for print should be exported as PDF at 300 dpi in CMYK; a web banner as PNG in RGB.

**Common errors**

- Using RGB images for professional printing without conversion
- Too many fonts

> **🧠 Mnemonic — Colour models**
> **PRINT-CMYK, SCREEN-RGB**
> Print — Cyan Magenta Yellow Key(black)
> Screen — Red Green Blue
> *Why it sticks:* Ink subtracts light; screens add light.

---

## Unit 2 — Animation and 3-D

### 2.1 Frame and tween animation

**Definition.** **Frame animation** shows a sequence of still images in quick succession; **tweening** is the automatic generation of in-between frames between two key frames.

**Key facts**

1. Persistence of vision makes still frames appear to move
2. Standard speed 24 frames per second for film
3. Key frames define start and end positions
4. Tween types: motion and shape
5. Onion skinning shows previous frames

**Rules / formulas**

- Duration (s) = number of frames / frame rate

**Worked example**

A 5-second clip at 24 fps needs 5 × 24 = 120 frames.

**Common errors**

- Setting too few frames per second, causing jerky motion

> **🧠 Mnemonic — Animation steps**
> **KTP**
> K — Key frames set
> T — Tween generates in-betweens
> P — Play and preview
> *Why it sticks:* Define the extremes, let the software fill the middle.

### 2.2 2-D animation tools

**Definition.** **2-D animation tools** are programs for drawing and animating flat characters and objects using timelines.

**Key facts**

1. Timeline, layers, frames, key frames
2. Free tools such as OpenToonz or Synfig (as used in some Kerala textbooks)
3. Cell animation and cut-out animation
4. Export formats: GIF, MP4, image sequence
5. Sound can be synchronised

**Rules / formulas**

- Frame rate is set before starting

**Worked example**

To animate a bouncing ball: key frames at the top, bottom and top again, with tweening between them.

**Common errors**

- Not saving the project file separately from exported video

> ⚠️ Unverified — the specific animation software prescribed in the 2025 textbook was not confirmed.

> **🧠 Mnemonic — Parts of an animation tool**
> **TLFE**
> T — Timeline
> L — Layers
> F — Frames
> E — Export
> *Why it sticks:* The four screen areas you use.

### 2.3 3-D modelling, texturing and rendering at introductory level

**Definition.** **3-D modelling** builds three-dimensional objects from vertices, edges and faces (mesh); **texturing** applies surface appearance; **rendering** converts the 3-D scene into a 2-D image or video.

**Key facts**

1. Primitives: cube, sphere, cylinder, cone
2. Operations: extrude, scale, rotate, move
3. Materials and textures give colour and pattern
4. Lights and camera set the scene
5. Rendering output: image or animation (Blender is the free standard tool)

**Rules / formulas**

- A mesh is made of vertices, edges and faces

**Worked example**

To make a table: add a cube, scale it flat for the top, add four scaled cubes for legs, apply a wood texture, add a light and render.

**Common errors**

- Expecting rendered output without a camera and light

> **🧠 Mnemonic — 3-D workflow**
> **MTLCR**
> M — Model
> T — Texture
> L — Light
> C — Camera
> R — Render
> *Why it sticks:* Build it, dress it, light it, frame it, render it.

---

## Unit 3 — Multimedia and video

### 3.1 Capture, editing, transitions, titling and subtitling

**Definition.** **Video editing** arranges recorded clips on a timeline, adding transitions, titles and subtitles to produce a finished video.

**Key facts**

1. Capture with camera or screen recorder
2. Import clips to the project
3. Cut, trim and arrange on a timeline
4. Transitions: fade, dissolve, wipe
5. Titles and subtitles (SRT files) for accessibility

**Rules / formulas**

- Edit non-destructively: original clips remain unchanged

**Worked example**

Steps for a school event video: import clips, trim, arrange in order, add fade transitions between scenes, add title card and subtitles, add music.

**Common errors**

- Overusing flashy transitions
- Not keeping a backup of source clips

> **🧠 Mnemonic — Editing workflow**
> **ITTSE**
> I — Import
> T — Trim
> T — Transition
> S — Subtitle and title
> E — Export
> *Why it sticks:* From raw clips to the final file.

### 3.2 Audio editing

**Definition.** **Audio editing** is recording and modifying sound with software such as Audacity.

**Key facts**

1. Waveform shows amplitude over time
2. Operations: cut, copy, paste, fade in/out, amplify, noise removal
3. Sample rate (44.1 kHz for CD) and bit depth
4. Formats: WAV (uncompressed), MP3 and OGG (compressed)
5. Multi-track mixing for voice plus music

**Rules / formulas**

- File size ∝ sample rate × bit depth × channels × duration

**Worked example**

Remove hiss from a voice recording: select a silent portion, capture the noise profile, apply noise reduction to the whole track.

**Common errors**

- Amplifying too much and causing distortion (clipping)

> **🧠 Mnemonic — Audio formats**
> **W-big, MP3-small**
> WAV — large, uncompressed
> MP3 and OGG — small, compressed
> *Why it sticks:* Quality versus size.

### 3.3 Rendering and export

**Definition.** **Rendering (export)** is the process of combining all edits and effects into a single playable video file.

**Key facts**

1. Choose format (MP4/H.264, WebM, OGV)
2. Choose resolution (720p, 1080p)
3. Choose frame rate and bit rate
4. Higher bit rate gives better quality and larger file
5. Render time depends on length and effects

**Rules / formulas**

- Bit rate × duration ≈ file size

**Worked example**

A 10-minute video at 8 Mbps is about 8 × 600 = 4800 Mb = 600 MB.

**Common errors**

- Exporting at a lower resolution than the source accidentally

> **🧠 Mnemonic — Export settings**
> **FRB**
> F — Format
> R — Resolution
> B — Bit rate
> *Why it sticks:* Three choices to make before pressing Export.

---

## Unit 4 — Programming

### 4.1 Structured and event-driven programming

**Definition.** **Structured programming** builds programs from sequence, selection and iteration; **event-driven programming** executes code in response to events such as mouse clicks or key presses.

**Key facts**

1. Python is the usual language in the KITE stack (to be confirmed with the textbook)
2. Structure avoids jumps and promotes readability
3. Event-driven: GUI buttons, mouse and keyboard
4. Event handler is a function triggered by an event
5. Algorithms and flowcharts come before code

**Rules / formulas**

- Control structures: sequence, selection (if), iteration (loops)

**Worked example**

Algorithm for the largest of two numbers: read a, b; if a > b print a else print b.

**Common errors**

- Confusing the flowchart symbols
- Skipping the algorithm step

> ⚠️ Unverified — the language and libraries used in the 2025 textbook (assumed Python) were not confirmed.

> **🧠 Mnemonic — Structured programming**
> **SSI**
> S — Sequence
> S — Selection
> I — Iteration
> *Why it sticks:* Every program is built from these three.

### 4.2 Variables, control structures, arrays and functions

**Definition.** A **variable** is a named storage location; **control structures** direct the flow; an **array (list)** stores a sequence of items; a **function** is a named reusable block of code.

**Key facts**

1. Data types: int, float, str, bool
2. if/elif/else and for/while loops
3. Lists indexed from 0
4. def name(parameters): defines a function
5. return sends a result back

**Rules / formulas**

- Index of first list item = 0
- len(list) gives the number of items

**Worked example**

Sum of a list: total = 0; for x in [3, 5, 7]: total = total + x; print(total) → 15.

**Common errors**

- Using = instead of == in comparisons
- Starting list index at 1
- Wrong indentation

> **🧠 Mnemonic — Python basics**
> **VCLF**
> V — Variables
> C — Conditions
> L — Loops
> F — Functions
> *Why it sticks:* Four building blocks.

### 4.3 Simple graphics and simulation programs

**Definition.** **Graphics programs** draw shapes using code (for example the turtle or canvas library); **simulation programs** imitate real processes such as a falling ball or traffic.

**Key facts**

1. Coordinates start at the top-left on screen
2. Loop plus drawing commands create patterns
3. Random numbers drive simulations
4. Frame-by-frame update of position
5. Event handling for user input

**Rules / formulas**

- New position = old position + speed × time step

**Worked example**

To draw a square in turtle: repeat 4 times: forward(100), right(90).

**Common errors**

- Forgetting to update the screen
- Infinite loops without exit

> **🧠 Mnemonic — Turtle square**
> **4 × (F, R90)**
> Four times: move Forward 100, turn Right 90°
> *Why it sticks:* Square has 4 equal sides and 90° turns.

---

## Unit 5 — Data, spreadsheets and databases

### 5.1 Functions, sorting, filtering, pivoting and charting

**Definition.** A **spreadsheet** (LibreOffice Calc) organises data in rows and columns of cells and applies formulas, functions, sorting, filters, pivot tables and charts.

**Key facts**

1. Cell reference such as A1; range A1:A10
2. Functions: SUM, AVERAGE, MAX, MIN, COUNT, IF
3. Sort ascending/descending; autofilter
4. Pivot table summarises data by category
5. Charts: column, line, pie

**Rules / formulas**

- Formula starts with =
- Absolute reference uses $ (e.g. $A$1)

**Worked example**

To get the average of marks in B2:B11: =AVERAGE(B2:B11). To count pass marks: =COUNTIF(B2:B11,">=30").

**Common errors**

- Forgetting the = sign
- Mixing relative and absolute references when copying

> **🧠 Mnemonic — Spreadsheet toolbox**
> **FSFPC**
> F — Functions
> S — Sort
> F — Filter
> P — Pivot
> C — Chart
> *Why it sticks:* Five tools in order of use.

### 5.2 Relational database concepts

**Definition.** A **database** is an organised collection of data; a **relational database** stores data in related tables.

**Key facts**

1. Table, record (row), field (column)
2. Primary key uniquely identifies a record
3. Foreign key links two tables
4. DBMS: LibreOffice Base, SQLite, MySQL
5. Advantages: less redundancy, data integrity, security

**Rules / formulas**

- Primary key: unique and not null

**Worked example**

Student table with RollNo (primary key), Name, Class; Marks table with RollNo as foreign key.

**Common errors**

- Choosing a non-unique field such as Name as primary key

> **🧠 Mnemonic — Database terms**
> **TRF-PK**
> T — Table
> R — Record (row)
> F — Field (column)
> PK — Primary key
> *Why it sticks:* Rows are records, columns are fields.

### 5.3 Tables, keys and queries

**Definition.** A **query** is a request to retrieve or change data from a database, commonly written in SQL.

**Key facts**

1. SELECT columns FROM table WHERE condition
2. ORDER BY sorts; GROUP BY groups
3. INSERT, UPDATE, DELETE modify data
4. JOIN combines tables via keys
5. LIKE, AND, OR in conditions

**Rules / formulas**

- SELECT Name FROM Student WHERE Class = 10 ORDER BY Name;

**Worked example**

To list students scoring above 80: SELECT Name, Marks FROM Marks WHERE Marks > 80;

**Common errors**

- Using single = for assignment inside WHERE incorrectly in other languages
- Forgetting the semicolon or quotes around text

> **🧠 Mnemonic — SQL order**
> **SFW**
> S — SELECT
> F — FROM
> W — WHERE
> *Why it sticks:* 'Select From Where': the standard query skeleton.

---

## Unit 6 — Web and networking

### 6.1 Web page authoring, markup and styling

**Definition.** **HTML** is the markup language for structuring web pages; **CSS** styles them.

**Key facts**

1. Tags: <html>, <head>, <title>, <body>, <h1>–<h6>, <p>, <a>, <img>, <table>, <ul>
2. Attributes such as href and src
3. CSS selectors, properties and values
4. Colour, font, margin, padding
5. Web browsers interpret HTML

**Rules / formulas**

- Link: <a href="url">text</a>
- Image: <img src="file" alt="text">

**Worked example**

A minimal page: <html><head><title>My page</title></head><body><h1>Hello</h1></body></html>

**Common errors**

- Forgetting to close tags
- Wrong file path in src

> **🧠 Mnemonic — Page skeleton**
> **HHB**
> H — html root
> H — head (title)
> B — body (visible content)
> *Why it sticks:* The three layers of a page.

### 6.2 Network types, protocols and services

**Definition.** A **network** is a group of connected computers sharing resources; a **protocol** is a set of rules for communication.

**Key facts**

1. Types: PAN, LAN, MAN, WAN; Internet is a WAN of networks
2. Topologies: bus, star, ring, mesh
3. Protocols: TCP/IP, HTTP/HTTPS, FTP, SMTP
4. Devices: hub, switch, router, modem
5. Services: email, WWW, file sharing, video calls

**Rules / formulas**

- IP address identifies a device; DNS maps names to IP addresses

**Worked example**

Typing a website name: DNS finds its IP address, your browser sends an HTTP request, the server returns the page.

**Common errors**

- Confusing the Internet and the World Wide Web (the Web is a service on the Internet)

> **🧠 Mnemonic — Network sizes**
> **PLMW**
> P — Personal
> L — Local
> M — Metropolitan
> W — Wide
> *Why it sticks:* Smallest to largest.

### 6.3 Search and source evaluation

**Definition.** **Source evaluation** is judging the reliability of information found online.

**Key facts**

1. Use specific keywords and operators
2. Check author, date, domain (.gov, .edu)
3. Cross-check with several sources
4. Beware misinformation and fake news
5. Cite sources

**Rules / formulas**

- Reliability depends on authority, accuracy, currency, objectivity

**Worked example**

A viral message claims a miracle cure: search for the original source, check health authority websites.

**Common errors**

- Trusting the first search result

> **🧠 Mnemonic — Source check**
> **AACO**
> A — Authority
> A — Accuracy
> C — Currency
> O — Objectivity
> *Why it sticks:* Four tests for any web source.

---

## Unit 7 — Digital citizenship and law

### 7.1 Cyber safety, privacy and digital footprint

**Definition.** **Cyber safety** is behaving safely online; a **digital footprint** is the trail of data a person leaves online.

**Key facts**

1. Strong passwords with letters, digits, symbols
2. Two-factor authentication
3. Do not share personal data or OTPs
4. Privacy settings on social media
5. Phishing and malware

**Rules / formulas**

- Whatever is posted can persist and be copied

**Worked example**

A fake bank message asks you to click a link: do not click; verify with the bank.

**Common errors**

- Using the same password everywhere

> **🧠 Mnemonic — Password rule**
> **LUNS**
> L — Long
> U — Unique
> N — Numbers
> S — Symbols
> *Why it sticks:* Four traits of a strong password.

### 7.2 Cyberbullying

**Definition.** **Cyberbullying** is the use of digital media to harass, threaten or humiliate someone.

**Key facts**

1. Forms: abusive messages, doxxing, impersonation, sharing private images
2. Keep evidence (screenshots)
3. Block and report on the platform
4. Tell a trusted adult
5. Report to Cyber Cell (1930 helpline) or cybercrime.gov.in

**Rules / formulas**

- Do not retaliate

**Worked example**

If someone posts a morphed image of a classmate: save evidence, report to the platform, inform teacher and police cyber cell.

**Common errors**

- Deleting evidence or replying angrily

> **🧠 Mnemonic — Response steps**
> **SBRT**
> S — Save evidence
> B — Block
> R — Report
> T — Tell an adult
> *Why it sticks:* Four actions in order.

### 7.3 Copyright, licensing and the free-software idea

**Definition.** **Copyright** protects creators' original works; a **licence** states what others may do with them; **free software** respects users' freedom to run, study, share and modify it.

**Key facts**

1. Four freedoms of free software (Richard Stallman, GNU, FSF)
2. GPL is a copyleft licence
3. Creative Commons licences for content
4. Plagiarism is passing off others' work as your own
5. Open-source examples: Linux, LibreOffice, GIMP, Python

**Rules / formulas**

- Free means freedom, not necessarily free of cost

**Worked example**

A student may reuse a CC-BY image if the creator is credited.

**Common errors**

- Equating free software with free of cost

> **🧠 Mnemonic — Four freedoms**
> **RSDI (0-3)**
> Run
> Study
> Distribute
> Improve
> *Why it sticks:* Free software lets you run, study, share and improve.

### 7.4 IT law and e-governance

**Definition.** The **Information Technology Act, 2000** is India's law on cyber crime and electronic commerce; **e-governance** is the use of ICT to deliver government services.

**Key facts**

1. IT Act 2000 amended in 2008
2. Offences: hacking, identity theft, publishing obscene material, cyber terrorism
3. Digital signature recognised
4. Kerala: Akshaya centres, e-District, K-SMART
5. National: DigiLocker, UMANG, Aadhaar-based services

**Rules / formulas**

- Cyber crimes are punishable by imprisonment and fines under the IT Act

**Worked example**

Name two e-governance services: DigiLocker, e-District certificate application.

**Common errors**

- Thinking cyber law does not apply to minors

> **🧠 Mnemonic — E-governance benefits**
> **TEEA**
> T — Transparent
> E — Efficient
> E — Easy access
> A — Accountable
> *Why it sticks:* What good e-governance delivers.

---

## Unit 8 — Practical work

### 8.1 Lab tasks with a maintained record

**Definition.** **Lab tasks** are hands-on activities done in the computer lab, recorded in a practical record.

**Key facts**

1. Record title, aim, steps/algorithm, screenshots/output, result
2. Save files in organised folders
3. Follow lab rules: shut down properly, no unauthorised installs
4. Regular teacher signature
5. Contributes to the lab-based examination

**Rules / formulas**

- Record each task on the day it is done

**Worked example**

Entry for 'Create an animation': aim, tools used, key frames, screenshot, exported file name.

**Common errors**

- Not saving work; copying another student's output

> **🧠 Mnemonic — Record layout**
> **AAP-OR**
> Aim
> Algorithm or steps
> Program or procedure
> Output
> Result
> *Why it sticks:* Standard entry order.

### 8.2 Little KITEs club modules — animation, programming, robotics, electronics, hardware and cyber safety

**Definition.** **Little KITEs** is the IT club of KITE Kerala in schools, offering modules in animation, programming, robotics, electronics, hardware and cyber safety.

**Key facts**

1. Animation and 2-D/3-D design
2. Programming and mobile apps
3. Robotics and electronics with Arduino-type boards
4. Hardware: assembling and troubleshooting computers
5. Cyber safety awareness

**Rules / formulas**

- Club activities are project-based, with peer learning

**Worked example**

A Little KITEs robotics project: build a line-following robot using sensors and a microcontroller.

**Common errors**

- Treating the club as separate from the syllabus

> ⚠️ Unverified — hardware platform names used in Little KITEs robotics (Arduino-type boards) are given as examples.

> **🧠 Mnemonic — Little KITEs modules**
> **APREHC**
> A — Animation
> P — Programming
> R — Robotics
> E — Electronics
> H — Hardware
> C — Cyber safety
> *Why it sticks:* Six modules, one letter each.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Raster vs vector | PIX-PATH | Raster — Pixels (photos); Vector — Paths (logos) |
| 2 | Mask colours | WHITE SHOWS | White — reveal; Black — hide |
| 3 | Colour models | PRINT-CMYK, SCREEN-RGB | Print — Cyan Magenta Yellow Key(black); Screen — Red Green Blue |
| 4 | Animation steps | KTP | K — Key frames set; T — Tween generates in-betweens; P — Play and preview |
| 5 | Parts of an animation tool | TLFE | T — Timeline; L — Layers; F — Frames; E — Export |
| 6 | 3-D workflow | MTLCR | M — Model; T — Texture; L — Light; C — Camera; R — Render |
| 7 | Editing workflow | ITTSE | I — Import; T — Trim; T — Transition; S — Subtitle and title; E — Export |
| 8 | Audio formats | W-big, MP3-small | WAV — large, uncompressed; MP3 and OGG — small, compressed |
| 9 | Export settings | FRB | F — Format; R — Resolution; B — Bit rate |
| 10 | Structured programming | SSI | S — Sequence; S — Selection; I — Iteration |
| 11 | Python basics | VCLF | V — Variables; C — Conditions; L — Loops; F — Functions |
| 12 | Turtle square | 4 × (F, R90) | Four times: move Forward 100, turn Right 90° |
| 13 | Spreadsheet toolbox | FSFPC | F — Functions; S — Sort; F — Filter; P — Pivot; C — Chart |
| 14 | Database terms | TRF-PK | T — Table; R — Record (row); F — Field (column); PK — Primary key |
| 15 | SQL order | SFW | S — SELECT; F — FROM; W — WHERE |
| 16 | Page skeleton | HHB | H — html root; H — head (title); B — body (visible content) |
| 17 | Network sizes | PLMW | P — Personal; L — Local; M — Metropolitan; W — Wide |
| 18 | Source check | AACO | A — Authority; A — Accuracy; C — Currency; O — Objectivity |
| 19 | Password rule | LUNS | L — Long; U — Unique; N — Numbers; S — Symbols |
| 20 | Response steps | SBRT | S — Save evidence; B — Block; R — Report; T — Tell an adult |
| 21 | Four freedoms | RSDI (0-3) | Run; Study; Distribute; Improve |
| 22 | E-governance benefits | TEEA | T — Transparent; E — Efficient; E — Easy access; A — Accountable |
| 23 | Record layout | AAP-OR | Aim; Algorithm or steps; Program or procedure; Output; Result |
| 24 | Little KITEs modules | APREHC | A — Animation; P — Programming; R — Robotics; E — Electronics; H — Hardware; C — Cyber safety |

---

## Sources

- SCERT Kerala, *Vivara Vinimaya Sankethika Vidya* (ICT), Standard X, revised 2025 edition
- KITE Kerala: Little KITEs and the KITE GNU/Linux distribution
- Python documentation (python.org); LibreOffice documentation
- Parent syllabus: `../KL_Class-10.md` (section 3.7)
- Textbook: Vivara Vinimaya Sankethika Vidya (ICT), SCERT Kerala, 2025 revised edition
