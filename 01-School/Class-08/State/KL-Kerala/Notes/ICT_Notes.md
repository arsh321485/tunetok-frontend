---
notes_for: school|KL|Class-08
board: Kerala SCERT (KBPE / DGE)
level: Class 8 (Standard VIII, High School stage)
subject: ICT
textbook: ICT (വിവരവിനിമയ സാങ്കേതികവിദ്യ), SCERT Kerala, revised edition
session: 2026-27
mnemonic_count: 19
last_written: 2026-10-05
---

# Kerala Class 8 — ICT: Complete Study Notes
*Based on the syllabus in `../KL_Class-08.md` §3.7 · Textbook: ICT (SCERT Kerala, revised 2025 edition, four media)*

## How to use these notes
Each of the eight syllabus strands has its own `###` section: Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. Mnemonics use the 🧠 block and are collected in the Master List at the end.

> ⚠️ Unverified — The official Standard VIII ICT chapter list and the exact software versions in the 2025 textbook could not be retrieved. These notes follow the strand structure in the parent syllabus and describe the free-software tools Kerala's IT@School / KITE stack is known to use (LibreOffice, GIMP, Inkscape, Scratch-style block programming, Audacity, a video editor, etc.). Chapter titles are deliberately not quoted. Where a menu path or tool name may differ from your school's installed version, check the lab machine.

Kerala teaches ICT as a **free-standing, examined subject on a free-and-open-source (FOSS) stack**. Practical skill matters as much as theory: expect questions on "which tool", "which menu or shortcut", "what is the output" and short-answer theory (definitions, differences, advantages).

---

## Unit 1 — Operating environment

### 1.1 The GNU/Linux desktop

**Definition.** An **operating system (OS)** is system software that manages hardware and provides services to application programs and the user. **GNU/Linux** is a free and open-source operating system built from the Linux kernel plus GNU tools. A **desktop environment** is the graphical interface (panels, menus, icons, windows) through which the user works.

**Key facts**
1. Linux was begun by **Linus Torvalds** (1991); the GNU project was begun by **Richard Stallman** (1983).
2. Kerala's school machines run a customised GNU/Linux distribution prepared by IT@School / KITE (Debian/Ubuntu family). ⚠️ Unverified — exact base release for 2026-27 not confirmed.
3. A typical desktop has a **panel** (top or bottom bar with menus, clock, network, volume), a **menu** to launch applications, **icons** on the desktop and a **file manager**.
4. Functions of an OS: process management, memory management, file management, device management, user interface, security.
5. Linux is **multi-user** and **multitasking**: several programs and several accounts can be used at once.

**Rules**
- Log in with a **username and password**; always **log out / shut down** properly rather than cutting power, so files are saved and the file system stays intact.
- File names on Linux are **case-sensitive**: `Notes.odt` and `notes.odt` are different files.

**Worked example.** *Q: Name four functions of an operating system and give one example of each.* Answer: Process management — decides which program gets the CPU; memory management — allots RAM to running programs; file management — creates, stores and retrieves files and folders; device management — controls printer, keyboard, mouse through drivers.

**Common errors**
- Saying "Linux is a company". Linux is a kernel/OS, not a company.
- Confusing OS (system software) with LibreOffice or a browser (application software).
- Forgetting case-sensitivity of file names.

> **🧠 Mnemonic — Functions of an operating system**
> **PMFDUS**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> U — User interface
> S — Security
> *Why it sticks:* picture a "PM" (Prime Minister) running a country with "FDUS": Free Defence, Unity, Safety. Say it as "P-M-F-D-U-S".

### 1.2 File and folder management

**Definition.** A **file** is a named collection of data stored on a storage device. A **folder (directory)** is a container that holds files and other folders. A **path** is the address that locates a file in the folder hierarchy, e.g. `/home/student/Documents/report.odt`.

**Key facts**
1. Linux uses a single tree starting at the **root** `/`. Each user's personal space is the **home folder**.
2. Basic operations: **create, open, rename, copy, cut/move, paste, delete, search, compress**.
3. **Copy** leaves the original; **Cut/Move** removes it from the old place; **Delete** usually sends to **Trash**, from where it can be restored until Trash is emptied.
4. A file name has a **base name** and an **extension** (`.odt` text document, `.ods` spreadsheet, `.odp` presentation, `.png`/`.jpg` image, `.svg` vector image, `.ogg`/`.mp3` audio, `.mp4`/`.ogv` video).
5. Folders help organisation: group files by subject or project, use meaningful names.

**Rules / shortcuts**
- Copy `Ctrl+C`; Cut `Ctrl+X`; Paste `Ctrl+V`; Select all `Ctrl+A`; Rename `F2`; Delete `Delete`.
- Files and folders starting with a dot are **hidden**.

**Worked example.** *Task: move all images of the school fair into a new folder.* Steps: open the file manager, right-click an empty area, choose Create Folder, name it `SchoolFair`; select the images (hold `Ctrl` for several), press `Ctrl+X`; open `SchoolFair`; press `Ctrl+V`. Result: images appear in the new folder and are gone from the old one.

**Common errors**
- Using Copy when Move was intended and ending up with duplicates.
- Giving a file an extension that does not match its content (renaming `.odt` to `.png` does not convert it).
- Believing deleted files are gone permanently while still in Trash.

> **🧠 Mnemonic — Common file extensions of the office suite**
> **WCI = "Writer–Calc–Impress" ↔ T–S–P**
> `.odT` — Text (Writer)
> `.odS` — Spreadsheet (Calc)
> `.odP` — Presentation (Impress)
> *Why it sticks:* the **last letter** after "od" tells the kind: T, S, P. "od" stands for OpenDocument.

### 1.3 Software installation basics

**Definition.** **Installation** is the process of copying a program's files to the computer and registering it so it can be run. A **package** is a bundle of program files; a **package manager** (software centre) fetches and installs packages from trusted **repositories**.

**Key facts**
1. On GNU/Linux, software is normally installed from official **repositories**, not from random websites; this reduces malware risk.
2. Installing and removing software needs **administrator (root) permission**; students normally cannot do it on school machines.
3. Software is also **updated** to fix bugs and security holes.
4. **Uninstalling** removes a program cleanly; just deleting a shortcut does not.
5. FOSS lets users **use, study, modify and share** the software; this is why schools can install it on all machines without licence fees.

**Worked example.** *Q: Why can a student not install a program on a lab computer?* Because installing changes system files, which needs administrator rights; this protects the lab from accidental or harmful changes.

**Common errors**
- Thinking Windows `.exe` programs install directly on Linux.
- Treating "download" and "install" as the same step.

> **🧠 Mnemonic — Four freedoms of free software (ICT-level recall)**
> **USMS**
> U — Use for any purpose
> S — Study how it works (source code)
> M — Modify it
> S — Share copies (and modified versions)
> *Why it sticks:* "U-S-M-S" like a text message ("SMS") you send to everyone: use, study, modify, share.

### 1.4 Accessibility features

**Definition.** **Accessibility features** are settings that let people with visual, hearing, motor or other difficulties use a computer.

**Key facts**
1. Examples: **screen reader** (reads text aloud), **magnifier/zoom**, **high-contrast theme**, **large text/cursor**, **on-screen keyboard**, **sticky keys** (press keys one at a time for shortcuts), **mouse keys**, **captions/subtitles**.
2. Keyboard shortcuts also help users who cannot use a mouse.
3. Accessibility is part of inclusive education; assistive tools are built in to the desktop settings.
4. ⚠️ Unverified — the exact names of the accessibility tools shipped on the Kerala school distribution (e.g. the particular screen reader) are not confirmed.

**Worked example.** *Q: Suggest settings for a student with low vision.* Increase text size and zoom, switch to a high-contrast theme, enlarge the cursor and enable the screen reader.

**Common errors**
- Treating accessibility as only for blind users; it also covers hearing, motor and cognitive needs.
- Forgetting that these settings are in the system Settings, not inside each application.

---

## Unit 2 — Documents and presentation

### 2.1 Word processing

**Definition.** **Word processing** is creating, editing, formatting, storing and printing text documents using software such as **LibreOffice Writer**.

**Key facts**
1. Writer saves in **ODT** by default and can also export to **PDF** and save as DOCX.
2. **Character formatting**: font, size, bold, italic, underline, colour. **Paragraph formatting**: alignment (left, centre, right, justify), line spacing, indentation, bullets and numbering.
3. **Page formatting**: size, orientation (portrait/landscape), margins, headers and footers, page numbers.
4. Other features: **tables**, **images**, **find and replace**, **spell check**, **styles**, **mail merge** (⚠️ Unverified — whether mail merge is in the Std VIII book).
5. **Header** appears at top of every page; **footer** at the bottom.

**Rules / shortcuts**: Bold `Ctrl+B`; Italic `Ctrl+I`; Underline `Ctrl+U`; Save `Ctrl+S`; Undo `Ctrl+Z`; Redo `Ctrl+Y`; Print `Ctrl+P`.

**Worked example.** *Task: make a title centred, bold, 18 pt.* Select the title line; click Centre (or `Ctrl+E`); press `Ctrl+B`; set the font-size box to 18.

**Common errors**
- Pressing Enter at the end of every line instead of letting text wrap.
- Using spaces instead of Tab or indentation for alignment.
- Forgetting to save before closing.

> **🧠 Mnemonic — Levels of text formatting**
> **CPP**
> C — Character (font, size, bold)
> P — Paragraph (alignment, spacing, bullets)
> P — Page (margins, orientation, header/footer)
> *Why it sticks:* "C-P-P" climbs from smallest to biggest unit: letter, paragraph, page.

### 2.2 Spreadsheets (formulae and charts)

**Definition.** A **spreadsheet** is software that organises data in rows and columns and performs calculations automatically; in the FOSS suite it is **LibreOffice Calc**. A **cell** is the intersection of a row and a column; a **cell address** names it (e.g. `B3`). A **formula** is an expression that begins with `=`.

**Key facts**
1. Columns are lettered (A, B, C…), rows are numbered (1, 2, 3…). A **worksheet** is one sheet; a **workbook** (spreadsheet file) holds many sheets; default save format is **ODS**.
2. **Cell range**: a block of cells, e.g. `B2:B10`.
3. Arithmetic operators: `+ - * /` and `^` (power).
4. Common functions: `SUM`, `AVERAGE`, `MAX`, `MIN`, `COUNT`.
5. **Relative reference** (`B2`) changes when the formula is copied; **absolute reference** (`$B$2`) does not.
6. A formula is typed in a cell or the **formula bar** and ends with Enter. If the data changes, the result updates automatically.
7. **Charts** show data visually: **column/bar**, **line**, **pie**. Choose the type by purpose: comparison (column), trend over time (line), parts of a whole (pie).

**Rules**
- A formula must start with `=`, otherwise it is treated as text.
- `=SUM(B2:B6)` adds all values in B2 to B6; `=AVERAGE(B2:B6)` = sum ÷ count.

**Worked example.** Marks of a student in B2:B6 are 78, 85, 90, 66, 81. `=SUM(B2:B6)` gives 78+85+90+66+81 = **400**; `=AVERAGE(B2:B6)` gives 400 ÷ 5 = **80**; `=MAX(B2:B6)` gives **90**.

**Common errors**
- Omitting `=`, so the cell shows the text of the formula.
- Typing a range with a dot or dash instead of a colon.
- Making a pie chart for data that does not add up to a whole.

> **🧠 Mnemonic — Chart type to purpose**
> **"CLP" — Compare, Line-up (trend), Portion**
> C — Column/bar chart: Compare values
> L — Line chart: change over time (the line "Lasts" through time)
> P — Pie chart: Portions of one whole
> *Why it sticks:* match the first letter of the purpose to the chart.

### 2.3 Presentation software

**Definition.** **Presentation software**, such as **LibreOffice Impress**, creates a series of **slides** combining text, images, tables, charts, audio and video to be shown to an audience.

**Key facts**
1. Default format **ODP**; can export to **PDF** or save as PPTX.
2. Parts: **slide**, **layout** (title, title+content, blank…), **master slide** (template that gives all slides a consistent look), **transition** (effect between slides), **animation** (effect on an object within a slide), **slide show** (`F5`).
3. Views: Normal, Outline, Slide Sorter, Notes.
4. Good design: one idea per slide, short bullet points, readable font size, high contrast, limited animation.

**Worked example.** *Task: add a slide transition to all slides.* Open Slide Sorter, select all slides (`Ctrl+A`), open the Slide Transition panel, pick an effect, apply to all.

**Common errors**
- Pasting paragraphs of text on a slide.
- Confusing **transition** (between slides) with **animation** (inside a slide).

> **🧠 Mnemonic — Transition vs Animation**
> **"T-between, A-within"**
> T — Transition goes between slides
> A — Animation acts within a slide
> *Why it sticks:* "T" is a bridge between two slides; "A" has "act" in it, acting on an object.

---

## Unit 3 — Graphics and imaging

### 3.1 Raster and vector graphics

**Definition.** A **raster (bitmap) image** is made of a grid of tiny coloured squares called **pixels**. A **vector image** is made of mathematically defined shapes (points, lines, curves) with fill and stroke.

**Key facts**
1. Raster: photographs, resolution-dependent, loses quality when enlarged (**pixelation**); formats **PNG, JPG/JPEG, GIF, BMP, XCF** (GIMP's working format).
2. Vector: logos, posters, diagrams; **scales without loss of quality**; format **SVG**.
3. **Resolution** = number of pixels (e.g. 1920 × 1080); **dpi/ppi** = dots/pixels per inch.
4. **Colour models**: **RGB** (screen: Red, Green, Blue, additive) and **CMYK** (print: Cyan, Magenta, Yellow, Key/black, subtractive).
5. FOSS tools: **GIMP** (raster) and **Inkscape** (vector). ⚠️ Unverified — the book may name these or equivalent tools.

| Feature | Raster | Vector |
|---|---|---|
| Built from | Pixels | Paths/shapes |
| Enlarge | Becomes blurry | Stays sharp |
| Best for | Photos | Logos, drawings |
| File size | Grows with pixels | Usually small |
| Example format | JPG, PNG | SVG |

**Worked example.** *Q: A school logo must be printed on a small card and a huge banner. Which type?* Vector, because it can be enlarged to any size without losing sharpness.

**Common errors**
- Enlarging a small photo and expecting it to stay sharp.
- Saving a layered GIMP work only as JPG and losing layers; keep the XCF.

> **🧠 Mnemonic — Raster vs vector**
> **"Pixels are Pictures, Paths are Perfect"**
> Raster = Pixels = Pictures (photos), blurs when zoomed
> Vector = Paths = Perfect at any size
> *Why it sticks:* P-P for raster, P-P for vector: pixels/pictures versus paths/perfect.

### 3.2 Image editing

**Definition.** **Image editing** means changing a digital image: cropping, resizing, rotating, adjusting brightness/contrast/colour, retouching and combining images.

**Key facts**
1. Core operations: **crop** (remove unwanted edges), **scale/resize**, **rotate/flip**, **brightness-contrast**, **colour balance**, **filters**.
2. **Selection tools** (rectangle, ellipse, free select) choose the area to edit.
3. **Layers**: transparent sheets stacked on one another; upper layers cover lower ones; editing one layer does not affect others.
4. **Undo** (`Ctrl+Z`) lets you step back; keep a copy of the original.
5. **Export** produces a final file (JPG, PNG); **Save** keeps the editable project (XCF).
6. Scaling with **aspect ratio locked** keeps proportions.

**Worked example.** *Task: reduce a 4000 × 3000 photo to a width of 800 px.* Open Scale Image, link width and height (chain locked), type width 800; height becomes 800 × 3000 ÷ 4000 = **600 px**.

**Common errors**
- Unlocking the chain and distorting the picture.
- Overwriting the only copy of the original.

> **🧠 Mnemonic — Basic image-editing operations**
> **"CRRB" — Crop, Resize, Rotate, Brighten**
> C — Crop
> R — Resize
> R — Rotate
> B — Brightness/contrast
> *Why it sticks:* sounds like "crib": you "crib" (tidy) a photo in four moves.

### 3.3 Drawing tools

**Definition.** **Drawing tools** are tools for creating shapes and paths: rectangle, ellipse, polygon, star, pen/Bézier, text and freehand.

**Key facts**
1. Each object has **fill** (inside colour) and **stroke** (outline colour and width).
2. **Nodes** are points on a path; moving them reshapes the path.
3. Objects can be **grouped**, **aligned**, **distributed**, **rotated**, and arranged **front/back**.
4. **Shift** while drawing keeps proportions (square, circle); **Ctrl** snaps angles (⚠️ Unverified — modifier-key behaviour differs between programs).
5. Convert text to **path** before sending a design to another computer, so missing fonts do not change it.

**Worked example.** To draw a flag: rectangle (fill saffron), copy it and move down, change fill to white then green, draw a circle in the middle with stroke only, group all.

**Common errors**
- Forgetting to group objects before moving, leaving parts behind.
- Confusing fill with stroke.

### 3.4 Poster and layout design

**Definition.** **Layout design** is arranging text, images and white space on a page so that the message is clear and attractive; a **poster** is a large-format message for display.

**Key facts**
1. Design principles: **alignment, contrast, balance, repetition, proximity (grouping), white space, hierarchy** (largest = most important).
2. A poster needs a clear **heading**, **visual**, short **text**, and **details** (date, time, place).
3. Use a **limited colour palette** and no more than two or three fonts.
4. Use **good-resolution images** and credit sources; respect copyright (see Unit 7).
5. Output: print as PDF or export PNG/JPG for sharing.

**Worked example.** Poster for "Road Safety Week": large heading at top, central image of a zebra crossing, three short bullet slogans, school name and dates at the bottom, consistent two-colour scheme.

**Common errors**
- Too much text; low-contrast text on busy picture.
- Stretching images out of proportion.

> **🧠 Mnemonic — Design principles**
> **"CRAP"**
> C — Contrast
> R — Repetition
> A — Alignment
> P — Proximity
> *Why it sticks:* a standard design-teaching acronym; remember "a poster without these is CRAP".

---

## Unit 4 — Animation and multimedia

### 4.1 Frame-based animation

**Definition.** **Animation** is the illusion of movement created by showing a sequence of still images (**frames**) quickly one after another. It works because of **persistence of vision**: the eye retains an image for a fraction of a second.

**Key facts**
1. **Frame**: one still image. **Frame rate** is frames per second (**fps**); film is traditionally 24 fps, video often 25 or 30 fps.
2. **Keyframe**: a frame that defines an important position or state; **in-betweening (tweening)** creates the frames between keyframes.
3. **Timeline**: the panel showing frames over time. **Onion skin** shows faint copies of neighbouring frames to help drawing the next one.
4. Types: **frame-by-frame (cel) animation** and **tweened/keyframe animation**.
5. FOSS tools used in Kerala schools include 2D animation programs; ⚠️ Unverified — the specific tool named in the 2025 Std VIII book (earlier IT@School books used Tupi Tube Desk / Synfig-type tools) is not confirmed.
6. Export formats: **GIF** (looping short animation), **MP4/OGV** video.

**Rules / formula**
- **Number of frames = frame rate × duration (seconds)**.
- Duration (s) = number of frames ÷ fps.

**Worked example.** A 5-second animation at 12 fps needs 12 × 5 = **60 frames**. If only keyframes every 6th frame are drawn, keyframes needed = 60 ÷ 6 = 10 (plus the start), the rest generated by tweening.

**Common errors**
- Too few frames, giving jerky motion; or very high fps with no matching drawings.
- Confusing keyframe (drawn by the artist) with in-between (generated).

> **🧠 Mnemonic — Animation vocabulary**
> **"FKT-O" — Frame, Keyframe, Tween, Onion skin**
> F — Frame: one still picture
> K — Keyframe: key pose you draw
> T — Tween: computer fills in-betweens
> O — Onion skin: ghost of nearby frames
> *Why it sticks:* picture flipping a flip-book (frames), marking key pages, letting a friend fill the rest, with an onion's layers for ghost frames.

### 4.2 Audio capture and editing

**Definition.** **Audio capture** records sound through a microphone as digital data; **audio editing** changes recorded sound (cut, copy, amplify, fade, remove noise). A typical FOSS tool is **Audacity**. ⚠️ Unverified — tool named in the book.

**Key facts**
1. Sound is converted to digital data by **sampling** at a **sample rate** (e.g. 44,100 samples per second = 44.1 kHz for CD quality).
2. Common audio formats: **WAV** (uncompressed, large), **MP3**, **OGG** (compressed, small).
3. Editing operations: **trim/cut**, **copy-paste**, **amplify** (louder), **fade in/out**, **noise removal**, **mixing** multiple **tracks**.
4. The **waveform** shows loudness over time; flat line means silence.
5. Use **Export** to produce the final MP3/OGG; **Save project** keeps the editable version.

**Worked example.** *Task: remove a cough from a recording.* Select the cough on the waveform, press Delete (or Silence), play to check, then export.

**Common errors**
- Recording with the input level too high (distortion, "clipping").
- Exporting only as a project file and then being unable to play it in a media player.

### 4.3 Video capture and editing

**Definition.** **Video** is a sequence of images (frames) plus sound. **Video editing** arranges, trims and joins clips, adds titles, transitions and audio, and renders them into a final file with a **non-linear video editor** (e.g. Kdenlive, OpenShot — ⚠️ Unverified which one is used).

**Key facts**
1. Raw material = **clips**; they are placed on a **timeline** with **video** and **audio tracks**.
2. Editing steps: **import → arrange on timeline → trim → add transitions/titles/effects → add audio → render/export**.
3. **Rendering** converts the project into one playable video file (MP4, OGV, WebM).
4. A **transition** (fade, dissolve) joins two clips; a **title** is added text.
5. Higher resolution and longer duration = larger file; choose a suitable format and quality.
6. Plan with a **storyboard** (sketch of shots) and **script** before shooting.

**Worked example.** Making a 1-minute school-news video: shoot clips, import, drag clips onto the timeline in order, trim unwanted parts, add a fade between clips, add a title at the start, put background music on the audio track at low volume, then render to MP4.

**Common errors**
- Treating Save (project file) as the finished video; the video appears only after Render.
- Moving or deleting source clips after editing, which breaks the project.

> **🧠 Mnemonic — Steps of video editing**
> **"I-A-T-E-R" — Import, Arrange, Trim, Effects, Render**
> I — Import clips
> A — Arrange on timeline
> T — Trim
> E — Effects, transitions, titles
> R — Render (export)
> *Why it sticks:* "I ATE R(ice)" — the order you do it in.

### 4.4 Screen recording

**Definition.** **Screen recording** (screencasting) captures what happens on the computer screen, usually with narration, as a video.

**Key facts**
1. Uses: tutorials, software demonstrations, recording lessons, reporting a problem.
2. Recording can include the **whole screen**, a **window** or a **selected area**, with optional **microphone** audio and mouse pointer.
3. Output is a video file that can be trimmed in a video editor.
4. ⚠️ Unverified — the particular recorder named in the textbook (e.g. SimpleScreenRecorder, Kazam, OBS) is not confirmed.
5. Good practice: close unnecessary windows, check audio level, plan steps, speak slowly, and keep recordings short.

**Worked example.** Recording a tutorial on making a table in Writer: choose area recording over the Writer window, enable microphone, start, perform and narrate the steps, stop, save as video, trim the start and end.

**Common errors**
- Recording the whole screen and exposing personal notifications or passwords.
- Forgetting to enable microphone input.

---

## Unit 5 — Programming and computational thinking

### 5.1 Block-based and introductory text programming

**Definition.** A **program** is a set of instructions that tells a computer how to perform a task. In **block-based programming** (e.g. Scratch) instructions are snapped together as graphical blocks; in **text programming** (e.g. Python) they are typed in a language.

**Key facts**
1. A **programming language** has a fixed **syntax** (rules of writing); a mistake in syntax is a **syntax error**; a mistake in logic is a **logical error (bug)**; removing bugs is **debugging**.
2. Key ideas: **variables** (named storage), **input/output**, **operators**, **events**, **sprites/objects** (block-based).
3. Block programming avoids syntax errors because blocks only fit where valid.
4. ⚠️ Unverified — The textbook's exact choice of language/tool (Scratch, Python, or both) at Std VIII is not confirmed.
5. **Variable**: a named memory location whose value can change, e.g. `score = 0`.

**Worked example (text).** *Program to find the area of a rectangle in Python:*
```
length = 8
breadth = 5
area = length * breadth
print(area)
```
Output: **40**. Trace: length = 8, breadth = 5; area = 8 × 5 = 40; print shows 40.

**Common errors**
- Using `=` (assignment) where comparison `==` is meant.
- Mismatched spelling of a variable name.
- Forgetting the colon and indentation in Python blocks.

### 5.2 Sequence, selection and iteration

**Definition.** The three basic **control structures**: **sequence** — instructions executed one after another in order; **selection** (decision/branching) — choosing a path by testing a condition (`if … else`); **iteration** (loop/repetition) — repeating instructions (`repeat`, `for`, `while`).

**Key facts**
1. Every algorithm can be built from these three structures.
2. A **condition** is a statement that is true or false (e.g. `marks >= 35`).
3. A **loop** has a body and a stopping condition; a loop that never stops is an **infinite loop**.
4. Block-based forms: `repeat 10`, `forever`, `if … then … else`.

**Worked example.** *Find the sum of first 5 natural numbers using a loop.* Set `sum = 0`; for i = 1 to 5, `sum = sum + i`. Trace: after i=1 sum=1; i=2 sum=3; i=3 sum=6; i=4 sum=10; i=5 sum=**15**.
Selection example: `if marks >= 35 print "Pass" else print "Fail"`. For marks = 28 prints **Fail**.

**Common errors**
- Forgetting to initialise the sum to 0.
- Off-by-one in loop limits (running 4 or 6 times instead of 5).
- Writing a condition that is always true, causing an infinite loop.

> **🧠 Mnemonic — Three control structures**
> **"SSI" — Sequence, Selection, Iteration**
> S — Sequence: step by step, like a recipe
> S — Selection: choose a path, like a road fork ("if")
> I — Iteration: loop, like a roundabout
> *Why it sticks:* picture a road: straight (sequence), fork (selection), roundabout (iteration).

### 5.3 Algorithms and flowcharts

**Definition.** An **algorithm** is a finite, step-by-step set of instructions to solve a problem. A **flowchart** is a diagram that represents an algorithm using standard symbols joined by arrows. **Computational thinking** is solving problems by breaking them down, spotting patterns, abstracting and designing algorithms.

**Key facts**
1. Properties of a good algorithm: **finite, definite (unambiguous), has input, has output, effective**.
2. Flowchart symbols:
   - **Oval (terminator)**: Start / Stop
   - **Parallelogram**: Input / Output
   - **Rectangle**: Process (calculation)
   - **Diamond**: Decision (Yes/No)
   - **Arrow**: flow direction
   - **Circle** (connector): joins parts of a flowchart
3. **Pseudocode** is an algorithm written in plain English-like statements.
4. Pillars of computational thinking: **decomposition, pattern recognition, abstraction, algorithms**.

**Worked example.** *Algorithm to decide whether a number is even or odd.*
1. Start
2. Read N
3. Find remainder R = N mod 2
4. If R = 0, print "Even"; else print "Odd"
5. Stop
Flowchart: oval Start → parallelogram Input N → rectangle R = N mod 2 → diamond "R = 0?" → Yes: parallelogram "Even"; No: parallelogram "Odd" → oval Stop. For N = 7, R = 1, output **Odd**.

**Common errors**
- Using a rectangle for decisions instead of a diamond.
- A decision diamond with only one outgoing arrow.
- Steps that are vague ("do the needful") or never end.

> **🧠 Mnemonic — Flowchart symbols**
> **"Oval Starts, Parallelogram Puts, Rectangle Reckons, Diamond Decides"**
> Oval — Start/Stop
> Parallelogram — Put in/out (Input/Output)
> Rectangle — Reckon (Process)
> Diamond — Decide (Yes/No)
> *Why it sticks:* O-P-R-D with a verb each; "Reckon" for calculation and "Decide" for the diamond's two exits.

> **🧠 Mnemonic — Computational thinking pillars**
> **DPAA**
> D — Decomposition (break the problem down)
> P — Pattern recognition
> A — Abstraction (ignore unneeded detail)
> A — Algorithms (write the steps)
> *Why it sticks:* "Do Patterns Always Appear?" — Decomposition, Patterns, Abstraction, Algorithms.

---

## Unit 6 — Internet and communication

### 6.1 Search and evaluation of sources

**Definition.** A **search engine** is a website that finds web pages matching **keywords**. **Evaluating sources** means judging whether information is reliable.

**Key facts**
1. The **internet** is the global network of networks; the **World Wide Web (WWW)** is the collection of web pages accessed through it using a **browser**; pages are found by **URL** and transferred by **HTTP/HTTPS**.
2. Search tips: use **specific keywords**, quotation marks for exact phrases, and filters (images, news, date).
3. Check a source: **author**, **date**, **purpose**, **evidence**, **cross-check** with other sources; prefer government, academic and reputed organisation sites.
4. **Fake news / misinformation** spreads easily; verify before sharing.
5. Avoid copying content directly; use your own words and credit sources.

**Worked example.** *Q: A message claims a new holiday has been declared. How do you check?* Look for the original source (government order or official site), check the date, search the same claim on reputed news sites, and avoid forwarding until verified.

**Common errors**
- Trusting the first result or the most shared message.
- Confusing **Internet** with **WWW**.

> **🧠 Mnemonic — Evaluating a source**
> **"ADEPT" — Author, Date, Evidence, Purpose, Trace/cross-check**
> A — Author known?
> D — Date recent?
> E — Evidence given?
> P — Purpose (inform, sell or persuade)?
> T — Triangulate: confirm with other sources
> *Why it sticks:* a reliable source is "adept" at proving itself.

### 6.2 Email and collaboration

**Definition.** **Email (electronic mail)** is a method of sending messages and files over the internet. An email address has the form `username@domain`.

**Key facts**
1. Parts of an email: **To, Cc (carbon copy), Bcc (blind carbon copy), Subject, Body, Attachment**.
2. **Cc** recipients are visible to all; **Bcc** recipients are hidden from others.
3. **Inbox, Sent, Drafts, Spam, Trash** are standard folders.
4. **Netiquette**: clear subject, polite language, no ALL CAPS, check the recipient before sending.
5. Beware of **phishing** emails and attachments from unknown senders.
6. Other collaboration tools: video meetings, chat, forums, shared calendars.

**Worked example.** *Send the class report to teacher and copy the monitor.* To: teacher's address; Cc: monitor's address; Subject: "Class VIII Science Report"; attach file; send.

**Common errors**
- Forgetting the attachment, or sending to the wrong address.
- Putting everyone in To/Cc when privacy needs Bcc.
- Opening links from unknown senders.

### 6.3 Cloud and shared documents

**Definition.** **Cloud computing** is using storage and software on remote servers over the internet instead of only on the local computer. A **shared document** can be viewed or edited by several people at once.

**Key facts**
1. Advantages: **access from anywhere**, **backup**, **sharing**, **real-time collaboration**, version history.
2. Limitations: needs **internet**, **privacy and security concerns**, dependence on the provider.
3. Permissions: **view**, **comment**, **edit**; share only with those who need it.
4. Use strong passwords; log out of shared computers.
5. ⚠️ Unverified — the particular cloud service or collaboration platform named in the textbook (government/KITE-hosted or commercial) is not confirmed.

**Worked example.** A group project: one student creates a shared document, shares the link with edit rights to team members and view rights to the teacher; each writes a section; the version history shows who changed what.

**Common errors**
- Making a link "public to everyone" by mistake.
- Believing cloud files cannot be lost; account loss or deletion can still occur.

---

## Unit 7 — Digital citizenship and safety

### 7.1 Cyber safety and privacy

**Definition.** **Cyber safety** is using digital technology responsibly and protecting oneself and one's devices from harm. **Privacy** is control over one's personal information.

**Key facts**
1. **Personal information**: full name, address, phone number, school, photos, passwords, location.
2. Threats: **malware** (virus, worm, trojan, spyware, ransomware), **phishing**, **identity theft**, **online fraud**, **hacking**.
3. Protection: strong unique **passwords** (long mix of letters, numbers, symbols), **two-step verification**, **antivirus/updates**, **backups**, **privacy settings**, avoid public Wi-Fi for sensitive tasks.
4. Never share OTPs or passwords; trusted adults and the official helplines can be approached when in trouble. ⚠️ Unverified — helpline numbers in the textbook not checked; consult the book.
5. **Firewall** filters network traffic.

**Worked example.** *Q: Is "rahul2010" a good password? Suggest an improvement.* No, it uses a name and year (guessable). Use a long mix such as a pass-phrase with capitals, digits and symbols, and do not reuse it.

**Common errors**
- Using the same password everywhere.
- Clicking a link in a "prize" message.
- Accepting friend requests from strangers.

> **🧠 Mnemonic — Strong password**
> **"LUCID" — Long, Unique, Complex, Independent of personal info, Do not share**
> L — Long (12+ characters recommended)
> U — Unique for every account
> C — Complex mix of characters
> I — Independent of name/birth date
> D — Do not share
> *Why it sticks:* a "lucid" (clear) mind keeps passwords clear of obvious clues.

### 7.2 Digital footprint

**Definition.** A **digital footprint** is the trail of data a person leaves online. **Active footprint**: data you deliberately share (posts, uploads, comments). **Passive footprint**: data collected without your direct action (browsing history, location, cookies).

**Key facts**
1. Footprints can be **long-lasting** and hard to delete; they affect reputation, admissions and jobs.
2. Manage it: think before you post, review privacy settings, search yourself, delete old accounts.
3. **Cookies** are small files stored by websites to remember user information.

**Worked example.** *Q: Give two active and two passive footprints.* Active: posting a photo, commenting on a video. Passive: websites visited recorded in browser history, location data stored by an app.

**Common errors**
- Believing deleted posts vanish completely.
- Thinking "private" mode makes you invisible to the website or network.

> **🧠 Mnemonic — Before you post**
> **"THINK" — True, Helpful, Inspiring, Necessary, Kind**
> T — Is it True?
> H — Is it Helpful?
> I — Is it Inspiring?
> N — Is it Necessary?
> K — Is it Kind?
> *Why it sticks:* a widely used classroom acronym; the word itself is the instruction.

### 7.3 Cyberbullying

**Definition.** **Cyberbullying** is the use of digital media (messages, social networks, games) to harass, threaten, embarrass or target a person repeatedly.

**Key facts**
1. Forms: abusive messages, spreading rumours, sharing private photos, creating fake profiles, exclusion from groups, trolling.
2. It can be anonymous, spread quickly and be seen by many.
3. What to do: **do not retaliate; save evidence (screenshots); block and report; tell a trusted adult/teacher.**
4. Do not forward or like harmful content; be an **upstander**, not a bystander.
5. Cyberbullying and harassment can attract legal action under IT and other laws (see 7.5).

**Worked example.** *Q: A classmate is mocked in a class group chat. Steps?* Do not join in; take screenshots; report to the group admin/platform; inform the class teacher; support the classmate.

**Common errors**
- Replying angrily and escalating.
- Deleting evidence before reporting.

> **🧠 Mnemonic — Response to cyberbullying**
> **"SBRT" — Save, Block, Report, Tell**
> S — Save evidence
> B — Block the sender
> R — Report to platform
> T — Tell a trusted adult
> *Why it sticks:* "S-B-R-T" as four quick taps; do them in order.

### 7.4 Copyright, licensing and the free-software idea

**Definition.** **Copyright** is the legal right of a creator to control copying and use of their original work. A **licence** states what others may do with the work. **Free and Open Source Software (FOSS)** is software whose licence permits users to run, study, modify and redistribute it.

**Key facts**
1. **Proprietary software**: source code closed; use restricted by licence/payment.
2. **Free software** ("free" means freedom, not price) and **open source**: source code available.
3. **Piracy** is unauthorised copying or use of copyrighted software or media.
4. **Creative Commons (CC)** licences let creators permit reuse with conditions (e.g. attribution).
5. **Plagiarism** means passing off others' work as your own; always give **credit/citation**.
6. Kerala's schools adopted FOSS officially to give equal access, reduce cost and encourage learning how software works.
7. Common licences: **GNU GPL** for software, **CC-BY** for creative works.

**Worked example.** *Q: Can you use a photo found online in your school magazine?* Only if its licence allows (e.g. Creative Commons) and you give the credit asked; otherwise obtain permission.

**Common errors**
- Thinking "free software" always means "no cost" only.
- Believing anything on the internet is free to copy.

### 7.5 IT law at an introductory level

**Definition.** **Cyber law** is the body of law dealing with the internet and digital activities. In India the main statute is the **Information Technology Act, 2000**.

**Key facts**
1. The IT Act 2000 gives legal recognition to **electronic records and digital signatures** and defines **cyber offences** (e.g. hacking, identity theft, publishing obscene material, cheating by impersonation).
2. It was amended in **2008**.
3. Offences relevant to students: unauthorised access, spreading malware, online fraud, harassment, sharing private images.
4. Reporting channels exist through the police cyber cell and the national cybercrime reporting portal. ⚠️ Unverified — specific section numbers and penalties are deliberately not quoted; check the textbook or the Act itself.
5. Minors may face guidance and juvenile procedures; the emphasis at this level is awareness and prevention, not punishment.

**Worked example.** *Q: Name one cyber offence and one preventive step.* Offence: phishing to steal bank details; prevention: never share OTP/passwords and verify links.

**Common errors**
- Believing online acts have no legal consequences.
- Quoting section numbers from memory without checking them.

---

## Unit 8 — Practical work

### 8.1 Lab-based tasks and the record

**Definition.** **Practical work** is hands-on use of the computer to complete tasks, with each task written up in a **practical record** maintained by the student. Practical work forms part of **Continuous Evaluation (CE)**.

**Key facts**
1. Typical lab tasks mirror Units 1 to 7: file management, a Writer document, a Calc sheet with formulae and chart, an Impress presentation, an image/poster, a short animation, a video or screen recording, a small program, a flowchart, email practice.
2. A good record entry: **aim, tools/software used, steps, output (screenshot or printout), result**.
3. Follow **lab discipline**: no food or drink, log out properly, report faults, do not change system settings, no unauthorised downloads or devices.
4. Save work in your own folder; keep backups.
5. Assessment uses the record, lab performance and projects within CE. ⚠️ Unverified — the exact mark split between practical and written ICT assessment is not confirmed.

**Worked example (record entry).** *Aim:* prepare a marks sheet and a column chart. *Software:* LibreOffice Calc. *Steps:* enter names and marks; `=SUM` for total; `=AVERAGE`; select data; Insert → Chart → Column; give title. *Output:* screenshot attached. *Result:* chart prepared.

**Common errors**
- Writing the record from memory later, with missing steps.
- Not saving files or saving in the wrong folder.

> **🧠 Mnemonic — Parts of a practical record entry**
> **"ATSOR" — Aim, Tools, Steps, Output, Result**
> A — Aim
> T — Tools/software
> S — Steps
> O — Output (screenshot/printout)
> R — Result
> *Why it sticks:* say "At-Sor" — "at the teacher's (sir's) desk, submit all five".

### 8.2 Little KITEs club activity

**Definition.** **Little KITEs** is the school IT-club network run by **KITE (Kerala Infrastructure and Technology for Education)**, which enrols students from Standard VIII and offers activity beyond the textbook.

**Key facts**
1. Modules include **animation, programming, robotics, electronics, hardware and cyber safety**.
2. It is the state's main pre-vocational technology channel in schools.
3. Members work in a club with a teacher/mentor and may attend camps and take part in activities.
4. Enrolment is for interested students and is separate from the compulsory ICT class. ⚠️ Unverified — the selection procedure, aptitude test (if any) and grading/credit system for 2026-27 are not confirmed.
5. KITE also runs the SAMAGRA portal for textbooks.

**Worked example.** *Q: How does Little KITEs differ from the ICT class?* ICT is compulsory, textbook-based and assessed for all; Little KITEs is a voluntary club with extra modules such as robotics and electronics.

**Common errors**
- Treating Little KITEs as the same as the ICT subject.
- Assuming it is open only in Std IX and above; the syllabus says recruitment from Standard VIII.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Functions of an OS | PMFDUS | Process, Memory, File, Device, User interface, Security |
| 2 | Office file extensions | od-T / S / P | Text (Writer), Spreadsheet (Calc), Presentation (Impress) |
| 3 | Four freedoms of free software | USMS | Use, Study, Modify, Share |
| 4 | Levels of text formatting | CPP | Character, Paragraph, Page |
| 5 | Chart type to purpose | CLP | Column to Compare, Line for trend, Pie for Portions |
| 6 | Transition vs animation | T-between, A-within | Transition between slides; Animation inside a slide |
| 7 | Raster vs vector | Pixels are Pictures, Paths are Perfect | Raster = pixels/photos; Vector = paths/scalable |
| 8 | Image-editing operations | CRRB | Crop, Resize, Rotate, Brightness |
| 9 | Design principles | PARC | Proximity, Alignment, Repetition, Contrast |
| 10 | Animation vocabulary | FKT-O | Frame, Keyframe, Tween, Onion skin |
| 11 | Steps of video editing | I-A-T-E-R | Import, Arrange, Trim, Effects, Render |
| 12 | Control structures | SSI | Sequence, Selection, Iteration |
| 13 | Flowchart symbols | Oval Starts, Parallelogram Puts, Rectangle Reckons, Diamond Decides | Start/Stop, I/O, Process, Decision |
| 14 | Computational thinking pillars | DPAA | Decomposition, Pattern recognition, Abstraction, Algorithms |
| 15 | Evaluating a source | ADEPT | Author, Date, Evidence, Purpose, Triangulate |
| 16 | Strong password | LUCID | Long, Unique, Complex, Independent of personal info, Do not share |
| 17 | Before posting | THINK | True, Helpful, Inspiring, Necessary, Kind |
| 18 | Cyberbullying response | SBRT | Save, Block, Report, Tell |
| 19 | Practical record entry | ATSOR | Aim, Tools, Steps, Output, Result |

---

## Sources
- Parent syllabus: `../KL_Class-08.md`, §3.7 ICT (strand list and Little KITEs description) and §2 Scheme of Studies.
- SCERT Kerala (https://scert.kerala.gov.in/) — ICT textbook, Standard VIII, revised edition; Kerala Curriculum Framework 2023.
- SAMAGRA (KITE) textbook portal: https://samagra.kite.kerala.gov.in/
- KITE Kerala (Little KITEs, IT@School): https://kite.kerala.gov.in
- General reference: Information Technology Act, 2000 (India), as amended 2008; LibreOffice, GIMP, Inkscape and Audacity project documentation for tool behaviour; Creative Commons licence descriptions.
- Standard mnemonics: THINK (widely used digital-citizenship acronym), PARC (basic design principles). Others devised for these notes.

> ⚠️ Unverified — The Standard VIII ICT textbook itself was not available in this run. Tool names, chapter organisation and mark distribution should be checked against the printed or SAMAGRA edition. The parent syllabus carries the same caveat for Standard VIII title spellings.
