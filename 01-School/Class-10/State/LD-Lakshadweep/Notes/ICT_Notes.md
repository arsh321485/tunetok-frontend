---
notes_for: school|LD|Class-10
board: Kerala Board of Public Examinations (SSLC) — Kerala track, Lakshadweep
level: Class 10 (Secondary / Board)
subject: ICT
textbook: Vivara Vinimaya Sankethika Vidya (വിവര വിനിമയ സാങ്കേതിക വിദ്യ), SCERT Kerala, Standard X, 2025 revised edition (KCF 2023)
session: 2026-27
mnemonic_count: 9
last_written: 2026-10-08
---

# Lakshadweep Class 10 — ICT (Information and Communication Technology): Complete Study Notes
*Based on the syllabus in `../LD_Class-10.md` §3.7 · Textbook: **ICT (Vivara Vinimaya Sankethika Vidya)**, SCERT Kerala, Standard X (2025 revised)*

## How to use these notes

The parent syllabus gives a **learning-strand map** (eight strands). Each strand is a `##` unit and each item in its "expected content" cell is a `###` sub-topic. Mnemonics are marked with the brain symbol and collected at the end.

> ⚠️ Unverified — the printed 2025 SCERT book was not opened; the software it prescribes (Kerala schools use free software such as GIMP, Inkscape, Scribus, Blender, Synfig/OpenToonz, Kdenlive, Audacity, Python, LibreOffice, PostgreSQL/SQLite) is not confirmed for this edition. Tools named below are typical examples, not asserted textbook choices.

---

## Unit 1 — Graphics and publication

### 1.1 Vector and raster design

**Definition.** **Raster (bitmap)** images are grids of pixels (resolution-dependent); **vector** images are defined by mathematical paths (scalable without loss).

**Key facts**
1. Raster formats: JPEG, PNG, GIF, BMP; vector formats: SVG, PDF, AI.
2. Raster suits photographs; vector suits logos and diagrams.
3. Resolution measured in dpi/ppi.

**Worked example.** A logo enlarged as a vector stays sharp; as a raster it becomes blocky.

**Common errors.** Enlarging a low-resolution raster and expecting clarity.

> **🧠 Mnemonic — raster vs vector**
> **"Raster = Rectangles of pixels; Vector = Vectors (paths)"**
> *Why it sticks:* R–R, V–V.

### 1.2 Layers, masks and filters

**Key facts**
1. **Layers:** stacked transparent sheets allowing independent editing.
2. **Mask:** hides or reveals parts of a layer without deleting pixels.
3. **Filters:** effects such as blur, sharpen, distort.

**Worked example.** Put a person's photo on one layer and text on another; changing the text does not damage the photo.

**Common errors.** Flattening layers too early.

### 1.3 Layout for print and screen

**Key facts**
1. Print: higher resolution (about 300 dpi), CMYK colour, margins and bleed; screen: about 72–96 ppi, RGB.
2. Desktop publishing: master pages, text frames, images, columns.
3. Export as PDF for print.

**Worked example.** A poster for print at 300 dpi; the same graphic for web at 72 ppi.

**Common errors.** Using RGB images for professional print without conversion.

> **🧠 Mnemonic — colour models**
> **"Print = CMYK, Screen = RGB"**
> *Why it sticks:* P-C-M-Y-K ink; screens glow red, green, blue.

---

## Unit 2 — Animation and 3-D

### 2.1 Frame and tween animation

**Key facts**
1. **Frame-by-frame:** each frame drawn individually. **Tweening:** software generates in-between frames between keyframes.
2. Persistence of vision: about 12–24 frames per second.
3. Keyframe = defining pose.

**Worked example.** Ball at the left in keyframe 1 and the right in keyframe 24; tweening fills frames 2–23.

**Common errors.** Placing keyframes too close.

### 2.2 2-D tools

**Key facts**
1. Timeline, layers, onion skin (view previous frame), motion paths.
2. Export as GIF, video or SVG animation.

**Worked example.** Use onion skinning to draw a smooth walk cycle.

**Common errors.** Forgetting to set frame rate.

### 2.3 3-D modelling, texturing and rendering

**Key facts**
1. **Modelling** builds shapes (mesh from vertices, edges, faces); **texturing** applies colour/image; **lighting**; **rendering** produces the final image or video.
2. Pipeline order: model → texture → rig/animate → light → render.

**Worked example.** Modelling a coconut tree trunk, texturing with bark, rendering.

**Common errors.** Rendering before lights and camera are set.

> **🧠 Mnemonic — 3-D pipeline**
> **"My Teacher Always Lights Rooms"**
> M — modelling; T — texturing; A — animation; L — lighting; R — rendering
> *Why it sticks:* the order of steps.

---

## Unit 3 — Multimedia and video

### 3.1 Capture, editing, transitions, titling and subtitling

**Key facts**
1. Capture from camera/phone; import clips to a non-linear editor; trim, split, arrange on the timeline.
2. Transitions (fade, dissolve, wipe) between clips; titles for credits; subtitles as text synchronised with speech.

**Worked example.** Add a cross-dissolve between two clips and a title at the start.

**Common errors.** Overusing transitions.

### 3.2 Audio editing

**Key facts**
1. Record, trim, noise removal, normalise, fade in/out, mix tracks.
2. Formats: MP3 (lossy), WAV (uncompressed), OGG.

**Worked example.** Remove background noise from a voice recording before mixing with music.

**Common errors.** Clipping from too-high volume.

### 3.3 Rendering and export

**Key facts**
1. Rendering turns the project timeline into a final file; choose format (MP4), resolution (720p, 1080p), bitrate.
2. Higher resolution and bitrate → larger file.

**Worked example.** Export at 1080p for display; lower for sharing over slow networks.

**Common errors.** Exporting without checking the preview.

> **🧠 Mnemonic — video editing flow**
> **"Capture, Cut, Combine, Caption, Compile"**
> Capture clips; cut/trim; combine on timeline with transitions; caption/titles; compile (render)
> *Why it sticks:* five Cs in workflow order.

---

## Unit 4 — Programming

### 4.1 Structured and event-driven programming

**Key facts**
1. **Structured:** sequence, selection, iteration, with functions; **event-driven:** actions triggered by events (click, key press).
2. Python is typical in Kerala syllabi.

**Worked example.** A button-click event runs a function showing a message.

**Common errors.** Confusing event-driven with sequential.

> ⚠️ Unverified — the specific language and GUI toolkit used in the 2025 book were not confirmed.

### 4.2 Variables, control structures, arrays, functions

**Key facts**
1. Variables hold data; data types: int, float, str, bool.
2. Control: `if / elif / else`; loops `for`, `while`.
3. Arrays (lists): ordered collections indexed from 0.
4. Functions: reusable blocks defined with `def`, returning values.

**Worked example (Python).**
```
total = 0
for n in [2, 4, 6]:
    total = total + n
print(total)   # 12
```

**Common errors.** Off-by-one index errors; `=` vs `==`.

> **🧠 Mnemonic — three control structures**
> **"SSI"**
> S — sequence; S — selection (if); I — iteration (loop)
> *Why it sticks:* "Sequence, Select, Iterate".

### 4.3 Simple graphics and simulation

**Key facts**
1. Draw shapes with coordinates; update positions in a loop to animate.
2. Simulation models real behaviour, such as bouncing ball or traffic.

**Worked example.** Move a circle 5 pixels right in each loop pass.

**Common errors.** Not clearing the previous frame.

---

## Unit 5 — Data, spreadsheets and databases

### 5.1 Functions, sorting, filtering, pivoting, charting

**Key facts**
1. Functions: SUM, AVERAGE, MAX, MIN, COUNT, IF.
2. Sort (ascending/descending); filter to show rows meeting a condition; pivot tables summarise data; charts (bar, line, pie).
3. Cell references: relative (A1), absolute ($A$1).

**Worked example.** `=SUM(B2:B6)` adds five cells; `=IF(C2>=40,"Pass","Fail")`.

**Common errors.** Mixing relative and absolute references when copying formulas.

### 5.2 Relational database concepts

**Key facts**
1. **Database** organised as tables (rows = records, columns = fields).
2. **DBMS** manages data. Relational: tables linked by keys.
3. Reduces redundancy and improves integrity.

**Worked example.** Student and Marks tables linked by admission number.

**Common errors.** Storing the same information in many places.

### 5.3 Tables, keys and queries

**Key facts**
1. **Primary key:** unique identifier. **Foreign key:** refers to the primary key of another table.
2. SQL: `SELECT name FROM student WHERE class = 10;` `INSERT`, `UPDATE`, `DELETE`.
3. Queries with `ORDER BY`, `COUNT`.

**Worked example.** `SELECT COUNT(*) FROM student WHERE class = 10;` returns the number of Class 10 students.

**Common errors.** Choosing a field with duplicate values (e.g. name) as primary key.

> **🧠 Mnemonic — SQL SELECT order**
> **"SELECT From Where"**
> S — what to show; F — which table; W — which condition
> *Why it sticks:* "Select, From, Where" is the natural sentence.

---

## Unit 6 — Web and networking

### 6.1 Web page authoring, markup and styling

**Key facts**
1. HTML marks up content (`<h1>`, `<p>`, `<a>`, `<img>`, `<table>`); CSS styles it (colour, font, layout).
2. Structure: `<html>`, `<head>`, `<body>`.

**Worked example.**
```
<h1 style="color:blue">Welcome</h1>
<a href="page2.html">Next</a>
```

**Common errors.** Forgetting closing tags.

### 6.2 Network types, protocols and services

**Key facts**
1. LAN, MAN, WAN; Internet is a network of networks.
2. Protocols: TCP/IP, HTTP/HTTPS, FTP, SMTP, DNS.
3. Services: web, email, file transfer, VoIP, cloud.
4. Topologies: bus, star, ring, mesh.

**Worked example.** School computer lab is a LAN; the Internet is a WAN.

**Common errors.** Calling Wi-Fi a type of network by coverage (it is a technology).

> **🧠 Mnemonic — network sizes**
> **"LAN < MAN < WAN"**
> Local, Metropolitan, Wide
> *Why it sticks:* alphabetical order matches increasing coverage.

### 6.3 Search and source evaluation

**Key facts**
1. Use keywords, quotes for exact phrases, site filters.
2. Evaluate sources: authority, accuracy, date, purpose, cross-check.

**Worked example.** Check a claim against a government or reputed publisher's site.

**Common errors.** Trusting the first result.

> **🧠 Mnemonic — evaluating a source**
> **"AADP"**
> A — authority; A — accuracy; D — date; P — purpose
> *Why it sticks:* four quick checks.

---

## Unit 7 — Digital citizenship and law

### 7.1 Cyber safety, privacy and digital footprint

**Key facts**
1. Strong passwords, two-factor authentication, privacy settings, caution with unknown links (phishing).
2. **Digital footprint:** trail of data left online; permanent.
3. Cyberbullying: report and seek help.

**Worked example.** Never share OTP or passwords; log out of public computers.

**Common errors.** Reusing one password everywhere.

### 7.2 Copyright, licensing and the free-software idea

**Key facts**
1. **Copyright** protects creators' original works. Licences: proprietary vs open (GPL, Creative Commons).
2. **Free software:** freedom to run, study, modify, share.
3. Plagiarism is passing off others' work as one's own.

**Worked example.** A photo with a Creative Commons licence may be reused with credit.

**Common errors.** Believing everything online is free to use.

> **🧠 Mnemonic — four freedoms**
> **"Run, Study, Share, Improve"**
> *Why it sticks:* the four verbs of free software.

### 7.3 IT law and e-governance

**Key facts**
1. India's Information Technology Act, 2000 covers cybercrime and e-commerce.
2. E-governance: online services (Digilocker, UMANG), digital payments.
3. Cybercrimes: hacking, identity theft, online fraud.

**Worked example.** Reporting online fraud at the national cybercrime portal.

**Common errors.** Believing there is no law for cybercrime.

> ⚠️ Unverified — amendments and later laws (e.g. the data-protection law) named in the SCERT book were not checked.

---

## Unit 8 — Practical work

### 8.1 Lab tasks with a maintained record

**Key facts**
1. Complete lab activities for each unit; record aim, steps, output.
2. Save files with proper names; maintain the record continuously.

**Worked example.** Record for a spreadsheet task: aim, formula used, screenshot of result.

**Common errors.** Writing the record after losing the output.

### 8.2 Assessed through a lab-based examination

**Key facts**
1. ICT is a 50-mark SSLC paper (40 TE + 10 CE) per the parent syllabus; the parent table also says the precise composition of the lab-based IT examination needs confirmation.
2. Practise each unit's tasks under time limits.

**Worked example.** A lab exam question: create a table, apply a formula and chart the results in 30 minutes.

**Common errors.** Not saving the final work.

> ⚠️ Unverified — the structure of the lab-based examination was not confirmed (parent syllabus §4.1).

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | raster vs vector | "Raster = Rectangles of pixels; Vector = Vectors (paths)" | R–R, V–V. |
| 2 | colour models | "Print = CMYK, Screen = RGB" | P-C-M-Y-K ink; screens glow red, green, blue. |
| 3 | 3-D pipeline | "My Teacher Always Lights Rooms" | M — modelling; T — texturing; A — animation; L — lighting; R — rendering |
| 4 | video editing flow | "Capture, Cut, Combine, Caption, Compile" | Capture clips; cut/trim; combine on timeline with transitions; caption/titles; compile (render) |
| 5 | three control structures | "SSI" | S — sequence; S — selection (if); I — iteration (loop) |
| 6 | SQL SELECT order | "SELECT From Where" | S — what to show; F — which table; W — which condition |
| 7 | network sizes | "LAN < MAN < WAN" | Local, Metropolitan, Wide |
| 8 | evaluating a source | "AADP" | A — authority; A — accuracy; D — date; P — purpose |
| 9 | four freedoms | "Run, Study, Share, Improve" | the four verbs of free software. |

---

## Sources

- Parent syllabus: `../LD_Class-10.md` (§2.1, §3.7, §4.1)
- ICT (*Vivara Vinimaya Sankethika Vidya*), Standard X — SCERT Kerala, 2025 revised edition (KCF 2023): https://scert.kerala.gov.in/
- KITE Kerala (school ICT): https://kite.kerala.gov.in/
- Information Technology Act, 2000 (India): https://www.meity.gov.in/

> Content is standard Class 10 ICT composed to the parent syllabus's strand map; tools and code are illustrative. Worked examples and mnemonics were composed for these notes.
