---
notes_for: school|KL|Class-09
board: KBPE / SCERT Kerala
level: Class 9 (Secondary)
subject: Information and Communication Technology (ICT)
textbook: Vivaravinimaya Sankethikavidya (SCERT Kerala, 2024 revised edition)
session: 2026-27
mnemonic_count: 10
last_written: 2026-10-06
---

# Kerala Class 9 — ICT: Complete Study Notes

*Based on the syllabus in `../KL_Class-09.md` §3.7 · Textbook: Vivaravinimaya Sankethikavidya (SCERT Kerala, 2024)*

## How to use these notes

Each strand of §3.7 is a `##` unit; each item in its "Expected content" cell is a `###` sub-topic. Mnemonics are boxed as blockquotes and collected at the end. Kerala's ICT runs on the free and open-source **KITE GNU/Linux** stack.

> ⚠️ Unverified — the syllabus names no specific applications. The tools below (GIMP, Inkscape, Tupi/Synfig/Blender, Kdenlive, Audacity, Python, LibreOffice Calc/Base, etc.) are typical of the KITE stack, but the exact software and version used in the 2024 textbook was not confirmed.

---

## Unit 1 — Graphics and design

### 1.1 Vector and raster graphics

**Definition.** **Raster (bitmap)** images are grids of pixels; quality is lost on enlarging (GIMP). **Vector** images are made of mathematical paths/shapes; they scale without loss (Inkscape).

**Key facts.** Raster formats: JPEG, PNG, GIF, BMP. Vector formats: SVG, PDF, AI. Resolution is measured in dpi/ppi.

**Worked example.** A logo should be vector (print on a bus or a card); a photograph is raster.

**Common errors.** Enlarging a small raster image and expecting sharpness.

> **🧠 Mnemonic — raster vs vector**
> **"Raster = Pixels, Vector = Paths"**
> Raster — Pixels (resolution dependent)
> Vector — Paths (scalable)
> *Why it sticks:* R–P and V–P keep both pairs together.

### 1.2 Image manipulation

**Key facts.** Crop, resize, rotate, adjust brightness/contrast and colour balance, retouch (clone), select tools (rectangle, free select, fuzzy select), colour modes (RGB for screen, CMYK for print).

**Worked example.** To change a background, select the subject, invert the selection, fill with a colour.

**Common errors.** Saving as JPEG repeatedly (lossy compression).

### 1.3 Layers and masks

**Definition.** A **layer** is a transparent sheet on which part of an image sits, allowing separate editing. A **layer mask** hides or reveals parts of a layer non-destructively (black hides, white reveals).

**Key facts.** Layers have opacity and blend modes; layers can be reordered, grouped, merged. Save in the native format (XCF) to keep layers.

**Common errors.** Painting directly on the photo layer rather than a new layer.

> **🧠 Mnemonic — layer mask colours**
> **"White Reveals, Black Blocks"**
> White — reveals the layer; Black — blocks (hides) it
> *Why it sticks:* the W–R and B–B alliteration.

### 1.4 Poster, layout and publication design

**Key facts.** Principles: balance, contrast, alignment, proximity, repetition, hierarchy, white space; headline, image, body text, call to action; paper size (A4, A3). DTP applications (Scribus) are used for brochures and magazines.

**Worked example.** A school poster: bold title at the top, a central image, date and venue at the bottom.

**Common errors.** Too many fonts and colours.

---

## Unit 2 — Animation

### 2.1 Frame-by-frame and tweened animation

**Definition.** **Animation** creates the illusion of motion by showing images in rapid sequence (persistence of vision; 12–24 fps). **Frame-by-frame**: each frame is drawn. **Tweening**: the software generates in-between frames from start and end **keyframes**.

**Key facts.** Frame rate fps; key frame; onion skinning; timeline.

**Worked example.** A ball moving left to right: keyframe 1 at the left, keyframe 24 at the right, tween between them.

**Common errors.** Setting a very low frame rate (jerky motion).

> **🧠 Mnemonic — tweening**
> **"Key, Key, Tween Between"**
> Key — start keyframe; Key — end keyframe; Tween — the software fills in between
> *Why it sticks:* a rhyme that states the workflow.

### 2.2 2-D animation software

**Key facts.** Typical open-source tools: Tupi (Tupi Tube Desk), Synfig Studio, Pencil2D, OpenToonz. Workflow: storyboard, characters, background, timeline, export to GIF/MP4.

**Common errors.** Not saving the project file before export.

### 2.3 Introduction to 3-D modelling and rendering

**Key facts.** **Blender** (open source) is used for 3-D. Concepts: vertices, edges, faces (meshes), extrude, materials, lights, camera; **rendering** converts the 3-D scene to a 2-D image or video.

**Common errors.** Confusing modelling (building) with rendering (producing the final image).

---

## Unit 3 — Multimedia

### 3.1 Audio and video capture, editing and rendering

**Definition.** **Multimedia** combines text, audio, images, animation and video. **Capture** records sound/video; **editing** cuts, joins and applies effects; **rendering** produces the final file.

**Key facts.** Audio: Audacity (waveform, trimming, noise removal). Video: Kdenlive (timeline, clips, transitions). Formats: MP3, WAV, OGG; MP4, MKV, AVI.

**Worked example.** Record narration in Audacity, import it in Kdenlive with pictures, add transitions, render as MP4.

**Common errors.** Confusing project file with rendered output.

### 3.2 Subtitling

**Key facts.** Subtitles are text of dialogue; formats SRT; each entry has number, start–end time and text; useful for accessibility and translation.

**Worked example.** An SRT line: `1  00:00:01,000 --> 00:00:03,500  Welcome to class`.

**Common errors.** Overlapping time codes.

### 3.3 Screen capture

**Key facts.** Software (SimpleScreenRecorder, OBS Studio, Kazam) records the display and sound; used for tutorials and presentations. Choose the frame rate, area and format.

### 3.4 Digital storytelling

**Key facts.** Steps: idea and script, storyboard, collect media (respecting copyright), edit, add voice-over and music, publish. Elements: characters, setting, plot.

> **🧠 Mnemonic — multimedia production steps**
> **"Plan, Capture, Edit, Render"**
> P — Plan (script/storyboard); C — Capture; E — Edit; R — Render
> *Why it sticks:* four verbs that match the pipeline.

---

## Unit 4 — Programming

### 4.1 Structured programming

**Definition.** **Structured programming** builds programs from three control structures — sequence, selection, iteration — and modular functions, avoiding unstructured jumps.

**Key facts.** Algorithm → flowchart → code. Symbols: oval (start/stop), rectangle (process), parallelogram (input/output), diamond (decision). Language: Python (the KITE stack).

**Worked example.** Algorithm to add two numbers: input a, b; sum = a + b; print sum.

**Common errors.** Starting to code without an algorithm.

### 4.2 Variables, data types and operators

**Definition.** A **variable** is a named storage location. Data types: int, float, str, bool. Operators: arithmetic (+ − * / // % **), relational (< > == !=), logical (and, or, not).

**Worked example.** `a = 7; b = 2; print(a // b, a % b, a / b)` outputs `3 1 3.5`.

**Common errors.** Using `=` (assignment) in place of `==` (comparison); adding strings to numbers.

> **🧠 Mnemonic — Python types**
> **"I Fly Slowly, Backwards"**
> I — int; F — float; S — str; B — bool
> *Why it sticks:* initials list the four basic types.

### 4.3 Sequence, selection and iteration

**Key facts.** **Sequence**: statements run in order. **Selection**: `if / elif / else`. **Iteration**: `for` and `while` loops. Indentation marks blocks in Python.

**Worked example.**
```
for i in range(1, 6):
    if i % 2 == 0:
        print(i, "even")
```
prints even numbers up to 5: `2 even`, `4 even`.

**Common errors.** Infinite loops (forgetting to update the condition); wrong indentation; forgetting the colon.

> **🧠 Mnemonic — control structures**
> **"SSI: Sequence, Selection, Iteration"**
> S — Sequence; S — Selection; I — Iteration
> *Why it sticks:* a short code you can say like "SSI".

### 4.4 Functions

**Definition.** A **function** is a named block of code performing a task, defined with `def` and called by name; may take parameters and return a value.

**Worked example.**
```
def area(l, b):
    return l * b
print(area(4, 5))
```
output: `20`.

**Common errors.** Defining without calling; confusing `print` with `return`.

### 4.5 Simple graphics programming

**Key facts.** The **turtle** module (or similar) draws shapes: `forward(n)`, `left(angle)`, `right(angle)`, `penup()`, `pendown()`, `circle(r)`. A square: repeat 4 times forward and turn 90°.

**Worked example.** `for i in range(4): forward(100); left(90)` draws a square of side 100.

**Common errors.** Turning by the interior angle instead of the exterior angle for polygons (use 360/n).

---

## Unit 5 — Data and spreadsheets

### 5.1 Formulae and functions

**Definition.** A **formula** begins with `=` in a cell. **Functions**: SUM, AVERAGE, MAX, MIN, COUNT, IF, ROUND. Cell references: relative (A1), absolute ($A$1), mixed.

**Worked example.** `=SUM(B2:B10)` adds nine cells; `=IF(C2>=35,"Pass","Fail")`.

**Common errors.** Omitting `=`; using absolute reference wrongly when copying.

> **🧠 Mnemonic — cell reference types**
> **"Dollar Locks"**
> $ — locks the column or row (absolute)
> *Why it sticks:* the dollar sign is a padlock that stops the reference moving when copied.

### 5.2 Sorting, filtering and pivoting

**Key facts.** **Sort** arranges rows (ascending/descending); **filter** shows rows matching a condition; **pivot table** summarises large data by grouping and aggregating (in LibreOffice: Data → Pivot Table).

**Common errors.** Sorting only one column, breaking rows.

### 5.3 Charting

**Key facts.** Chart types: column/bar, line (trend), pie (share of whole), scatter. Select data, insert chart, add title, axis labels and legend.

**Common errors.** Pie charts with too many slices; missing titles.

### 5.4 Introduction to databases and queries

**Definition.** A **database** is an organised collection of data in **tables** (records/rows and fields/columns). A **primary key** uniquely identifies a record. A **query** retrieves data meeting conditions (SQL `SELECT … FROM … WHERE`).

**Worked example.** `SELECT name FROM students WHERE marks > 80;`.

**Common errors.** Duplicate primary keys.

---

## Unit 6 — Networks and the internet

### 6.1 Network types and topology

**Key facts.** Types by size: **PAN, LAN, MAN, WAN**. Topologies: **bus, star, ring, mesh, tree**. Devices: hub, switch, router, modem, NIC. Media: wired (twisted pair, optical fibre) and wireless (Wi-Fi, Bluetooth).

**Worked example.** A school computer lab usually forms a LAN in a star topology around a switch.

**Common errors.** Mixing the hub (broadcasts) and switch (directs).

> **🧠 Mnemonic — network types by size**
> **"Please Let Me Win"**
> P — PAN; L — LAN; M — MAN; W — WAN
> *Why it sticks:* the initials increase in coverage.

### 6.2 The internet and web

**Definition.** The **internet** is a worldwide network of networks; the **World Wide Web** is a collection of web pages on it, accessed by a **browser** using a **URL** and HTTP/HTTPS. **IP address** identifies a device; **DNS** converts names to IP addresses.

**Key facts.** Services: e-mail, search, video calls, e-governance (Akshaya centres in Kerala).

**Common errors.** Saying internet and WWW are the same.

### 6.3 Search and source evaluation

**Key facts.** Use keywords, quotes, filters; evaluate sources by author, date, purpose, evidence, cross-checking; beware of fake news and clickbait.

> **🧠 Mnemonic — checking sources**
> **"Who, When, Why, Proof"**
> Who — who wrote it; When — date; Why — purpose; Proof — evidence
> *Why it sticks:* four questions to ask before trusting a page.

### 6.4 Collaboration tools

**Key facts.** E-mail, shared documents/online office suites, video-conferencing, forums, learning management systems (Moodle), cloud storage. Netiquette, version history.

---

## Unit 7 — Digital citizenship and law

### 7.1 Cyber safety and privacy

**Key facts.** Strong passwords (length, mix), two-factor authentication, do not share OTP, beware phishing, malware and public Wi-Fi; privacy settings; update software; antivirus.

**Worked example.** A strong password: a long phrase with letters, digits and symbols; not the birth date.

**Common errors.** Reusing one password everywhere.

### 7.2 Digital footprint

**Definition.** The **digital footprint** is the trail of data a person leaves online (active — posts; passive — cookies, location).

**Key facts.** It can be permanent; affects reputation, admission and jobs.

**Common errors.** Believing deleting a post removes every copy.

### 7.3 Cyberbullying

**Definition.** **Cyberbullying** is harassment through digital media (abusive messages, morphed images, exclusion).

**Key facts.** Responses: do not retaliate, save evidence, block and report, tell a trusted adult; Kerala Police Cyberdome and the national helpline 1930 for cybercrime.

> ⚠️ Unverified — helpline numbers should be checked against current official sources.

### 7.4 Intellectual property, copyright and licensing

**Key facts.** **Copyright** gives the creator exclusive rights; **patents**, **trademarks** and **designs** are other IPR. Licences: proprietary vs open (GPL, Creative Commons). Plagiarism is passing off others' work as one's own. Fair use with citation.

**Common errors.** Believing everything on the internet is free to use.

### 7.5 The free-software idea

**Definition.** **Free software** gives users four freedoms: run, study and modify, redistribute, and distribute modified versions (Richard Stallman, GNU, FSF). **Open source**: source code publicly available.

**Key facts.** Examples: GNU/Linux, LibreOffice, GIMP, Firefox. Kerala's free software policy (KITE distribution).

> **🧠 Mnemonic — four freedoms**
> **"Run, Read, Redistribute, Revise"**
> Run — use for any purpose; Read — study the source; Redistribute — share copies; Revise — modify and share changes
> *Why it sticks:* four R-words for the four freedoms ("free" means freedom, not zero price).

### 7.6 IT law at introductory level

**Key facts.** The **Information Technology Act, 2000** (amended 2008) gives legal recognition to electronic records and digital signatures and penalises hacking, identity theft, cyber-stalking and publishing obscene material. Cyber offences are reported to the cyber police.

**Common errors.** Believing online acts are outside the law.

---

## Unit 8 — Practical work

### 8.1 Lab tasks with a maintained record

**Key facts.** Keep a record book: aim, software used, steps, output (screenshots) and conclusion; save files in organised folders; use proper shutdown; follow lab rules.

### 8.2 Little KITEs club activity

**Definition.** **Little KITEs** is the IT club of KITE in Kerala schools, with hands-on modules.

**Key facts.** Modules: animation, programming, robotics, electronics, hardware, and cyber safety (Malayalam computing and mobile app modules are also known in the programme).

**Worked example.** A club member builds a simple circuit with Arduino and blinks an LED.

> ⚠️ Unverified — the module list is as given in the syllabus; details of what the Standard IX textbook ties to each module were not confirmed.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | raster vs vector | "Raster = Pixels, Vector = Paths" | Raster — Pixels (resolution dependent); Vector — Paths (scalable) |
| 2 | layer mask colours | "White Reveals, Black Blocks" | White — reveals the layer; Black — blocks (hides) it |
| 3 | tweening | "Key, Key, Tween Between" | Key — start keyframe; Key — end keyframe; Tween — the software fills in between |
| 4 | multimedia production steps | "Plan, Capture, Edit, Render" | P — Plan (script/storyboard); C — Capture; E — Edit; R — Render |
| 5 | Python types | "I Fly Slowly, Backwards" | I — int; F — float; S — str; B — bool |
| 6 | control structures | "SSI: Sequence, Selection, Iteration" | S — Sequence; S — Selection; I — Iteration |
| 7 | cell reference types | "Dollar Locks" | $ — locks the column or row (absolute) |
| 8 | network types by size | "Please Let Me Win" | P — PAN; L — LAN; M — MAN; W — WAN |
| 9 | checking sources | "Who, When, Why, Proof" | Who — who wrote it; When — date; Why — purpose; Proof — evidence |
| 10 | four freedoms | "Run, Read, Redistribute, Revise" | Run — use for any purpose; Read — study the source; Redistribute — share copies; Revise — modify and share changes |

---

## Sources
- SCERT Kerala, ICT Standard IX (2024 revised edition) — https://scert.kerala.gov.in/curriculum-2024
- KITE Kerala (Little KITEs, IT@School) — https://kite.kerala.gov.in ; Information Technology Act 2000
- Parent syllabus: `../KL_Class-09.md` §3.7
