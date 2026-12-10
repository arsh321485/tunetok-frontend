---
notes_for: school|LD|Class-08
board: Kerala Board / CBSE (Lakshadweep Dept of Education — Kerala SCERT track)
level: Class 8 / Standard VIII (High School, first year)
subject: Information and Communication Technology (ICT)
textbook: Vivaravinimaya Sankethikavidya / ICT (വിവരവിനിമയ സാങ്കേതികവിദ്യ), SCERT Kerala (2025 revised)
session: 2026-27
mnemonic_count: 21
last_written: 2026-10-05
---

# Lakshadweep Class 8 (Kerala SCERT track) — ICT (വിവരവിനിമയ സാങ്കേതികവിദ്യ): Complete Study Notes
*Based on the syllabus in `../LD_Class-08.md` §3.6 · Textbook: ICT, SCERT Kerala (2025 revised)*

## How to use these notes

The parent syllabus lists **9 strands** for Standard VIII ICT. Each is a `##` section; every item in the strand's expected-content cell is its own `###` sub-topic (Definition → Key facts → Rules → Worked example → Common errors → Mnemonic). All mnemonics are collected in the **§ Mnemonics Master List**.

> ⚠️ Unverified — the syllabus is a strand map; the printed 2025 textbook was not opened, and the Kerala ICT book uses free software (GNU/Linux, GIMP, Inkscape, Blender, Synfig, Scratch/Python, LibreOffice Calc). Specific tools named here (Inkscape, GIMP, Synfig/Tupi, Audacity, Kdenlive, Python, LibreOffice Calc) are the usual Kerala school toolset; confirm against the textbook.

> ⚠️ Unverified — Lakshadweep issues no syllabus of its own; these notes cover the Kerala (SCERT) track. Whether Little KITEs clubs operate in the islands is not established and is not asserted.

---

## Strand 1 — Computer fundamentals

### 1.1 Hardware, software, operating systems

**Definition.** **Hardware** is the physical parts of a computer; **software** is the programs (sets of instructions) that make the hardware work; an **operating system (OS)** is system software that manages hardware and software resources and provides an interface to the user.

**Key facts**
1. **Hardware**: **input** (keyboard, mouse, scanner, microphone, webcam), **output** (monitor, printer, speaker), **processing** (CPU: control unit + ALU), **memory**, **storage**.
2. **Memory**: **RAM** (volatile, temporary, working memory), **ROM** (non-volatile, start-up instructions); **storage**: HDD, **SSD**, pen drive, memory card, DVD.
3. **Units**: bit → byte (8 bits) → KB (1024 B) → MB → GB → TB.
4. **Software**: **system software** (OS, utilities, drivers), **application software** (word processor, browser, games), **programming software** (compilers, interpreters).
5. **OS functions**: process management, memory management, file management, device management, user interface (GUI/CLI), security.
6. **Examples**: Windows, **Linux (Ubuntu; Kerala schools use the IT@School GNU/Linux)**, macOS, **Android**, iOS.
7. **Free and open-source software (FOSS)**: free to use, copy, modify, share (Linux, LibreOffice, GIMP).
8. **Computer cycle**: Input → Process → Output (with storage).
9. Devices on the islands: desktop PCs in smart classrooms, tablets, smartphones.

**Rules**
Hardware cannot work without software; software cannot run without hardware. 1 KB = 1024 bytes.

**Worked example**
Classify: monitor (output hardware), RAM (memory hardware), Ubuntu (operating system), Inkscape (application software), printer driver (system software).

**Common errors**
Calling the CPU the "hard drive". Saying RAM keeps data after switching off. Using "software" for the keyboard.

> **🧠 Mnemonic — Computer cycle**
> **I-P-O-S**
> I — Input
> P — Process
> O — Output
> S — Storage
> *Why it sticks:* "I Press On, Save" — the four stages of any computing task.

### 1.2 File management

**Definition.** **File management** is the organisation, naming, storing, copying, moving, searching and deleting of files and **folders (directories)** on a computer.

**Key facts**
1. A **file** is a named collection of data; a **folder** holds files and sub-folders (tree structure).
2. **File name** = name + **extension**: .txt (text), .odt/.docx (document), .ods/.xlsx (spreadsheet), .jpg/.png/.svg (images), .mp3/.ogg (audio), .mp4 (video), .pdf, .py (Python), .sla.
3. **Operations**: create, open, **copy** (Ctrl + C), **cut** (Ctrl + X), **paste** (Ctrl + V), rename (F2), delete, **move**, search, properties; **Trash/Recycle Bin** stores deleted files.
4. **Path**: the location of a file, e.g. `/home/student/ICT/photo.png`.
5. **Backup** — keep a second copy (pen drive, cloud); **compression** (zip).
6. **Good practice**: meaningful names, consistent folders, no special characters, regular backup, scan USB drives for malware.
7. **Common shortcuts**: Ctrl + S (save), Ctrl + Z (undo), Ctrl + A (select all), Ctrl + F (find).
8. **Drives and devices**: mount/eject a USB drive safely.
9. **Cloud storage** requires internet; the island networks may be slow, so local backup matters.

**Rules**
Save work early and often with a clear file name and the right extension.

**Worked example**
Organise class work: create a folder `ICT` with sub-folders `Graphics`, `Animation`, `Spreadsheet`; save `logo.svg` in `Graphics`; copy it to a pen drive as a backup.

**Common errors**
Changing the extension by hand (the file may stop opening). Saving everything on the Desktop. Removing a USB drive without ejecting.

> **🧠 Mnemonic — File operations**
> **C-C-P-R-D**
> C — Copy
> C — Cut
> P — Paste
> R — Rename
> D — Delete
> *Why it sticks:* "Clever Coders Prefer Right Directories".

---

## Strand 2 — Graphics and design

### 2.1 Raster and vector graphics

**Definition.** **Raster (bitmap) graphics** are images made of a grid of tiny coloured squares (**pixels**). **Vector graphics** are images made of mathematical shapes (points, lines, curves) described by coordinates.

**Key facts**
1. **Raster**: photographs; formats **JPEG, PNG, GIF, BMP**; resolution-dependent; **blurs/pixelates** when enlarged; software **GIMP**, Krita, Paint.
2. **Vector**: logos, icons, posters, maps; formats **SVG, PDF, AI, CDR**; **resolution-independent** — scales without loss; smaller file size for simple graphics; software **Inkscape**, LibreOffice Draw.
3. **Pixel** = picture element; **resolution** = pixels per inch (ppi/dpi); more pixels → more detail and bigger file.
4. **Colour models**: **RGB** (screen: Red, Green, Blue; additive); **CMYK** (print: Cyan, Magenta, Yellow, Key/Black; subtractive); **colour depth**: 1-bit (B&W), 8-bit (256), 24-bit (16.7 million colours).
5. **Vector elements**: **nodes** (anchor points), **paths**, **fill**, **stroke**, **gradients**.
6. **Compression**: **lossy** (JPEG) vs **lossless** (PNG, GIF for limited colours); PNG supports **transparency**.
7. Conversion: vector → raster is easy (export PNG); raster → vector needs tracing.

**Rules**
Use raster for photographs, vector for scalable designs. File size (bytes) = width × height × colour depth ÷ 8.

**Worked example**
A 100 × 100-pixel image with 24-bit colour: size = 100 × 100 × 24 ÷ 8 = 30,000 bytes ≈ 29.3 KB (uncompressed).

**Common errors**
Enlarging a small JPEG to print a banner (blurry). Saving a logo only as JPEG instead of SVG. Mixing up RGB and CMYK use.

> **🧠 Mnemonic — Raster vs vector**
> **Raster = Rectangles (pixels); Vector = Vectors (maths)**
> Raster — pixels, photos, blur on zoom
> Vector — paths, logos, sharp on zoom
> *Why it sticks:* R-R and V-V pairs.

### 2.2 Image manipulation

**Definition.** **Image manipulation (editing)** is changing a digital image — its size, colour, composition or content — using editing software such as **GIMP**.

**Key facts**
1. **Common operations**: **crop**, **resize/scale**, **rotate/flip**, **brightness–contrast**, **colour adjustment** (hue–saturation), **sharpen/blur**, **filters**, **red-eye removal**, **clone/heal tool**, **text**, **remove background**.
2. **Layers**: stacked transparent sheets; edit without damaging others; **layer mask**, **opacity**, **blend modes**.
3. **Selection tools**: rectangle, ellipse, free select, **fuzzy select (magic wand)**, **colour select**.
4. **Paths**, **gradients**, **paint brush**, **eraser**.
5. **File formats**: GIMP's native **XCF** keeps layers; **export** to PNG/JPEG for sharing.
6. **Resizing** — change the **scale** while keeping aspect ratio (chain link); **canvas size** vs **image size**.
7. **Ethics**: do not misuse edited images (**deepfakes**, fake news); respect others' copyright; label edited images.
8. **Local use**: poster for a school event, photo of a lagoon, coconut-themed graphic.

**Rules**
Work on a copy; keep layers; export at the end; keep the aspect ratio when scaling.

**Worked example**
Make a poster: open a lagoon photo → crop to 3:2 → adjust brightness/contrast → add a text layer "Save our Reefs" → export as PNG, keeping the XCF.

**Common errors**
Overwriting the original image. Stretching an image without locking the aspect ratio. Flattening layers before saving the editable copy.

> **🧠 Mnemonic — Basic edit steps**
> **C-A-L-E**
> C — Crop
> A — Adjust colour
> L — Layers/Text
> E — Export
> *Why it sticks:* "Clean And Lovely Edits" — the workflow in order.

### 2.3 Layout

**Definition.** **Layout** is the arrangement of text, images and other elements on a page or screen to communicate clearly and attractively.

**Key facts**
1. **Elements of design**: line, shape, colour, texture, space, form.
2. **Principles**: **alignment**, **balance**, **contrast**, **proximity/grouping**, **repetition**, **hierarchy**, **white space**, **unity**.
3. **Typography**: font, size, weight, **serif vs sans-serif**, line spacing; use two fonts at most.
4. **Colour**: contrast for readability; **colour wheel**; meaning of colours; consider **colour-blind** viewers.
5. **Grid** and **margins**; the **rule of thirds** for images.
6. **Tools**: **Scribus** (desktop publishing), LibreOffice Writer/Impress, Inkscape page for posters.
7. **Types**: poster, brochure, newsletter, greeting card, certificate, slide.
8. **Print vs screen** layout: page size A4/A3, bleed, 300 dpi for print; 72–96 dpi for screen.
9. **Accessibility**: alt text, readable fonts, contrast.

**Rules**
Keep it simple: one focal point, consistent alignment, adequate contrast, generous white space.

**Worked example**
Poster "Plastic-Free Island": large headline top centre, one strong image below, three short bullet points aligned left, contact details at the bottom, 2 fonts and 3 colours.

**Common errors**
Too many fonts or colours. Small, low-contrast text. Centring everything. Overcrowding the page.

> **🧠 Mnemonic — Design principles**
> **C-R-A-P**
> C — Contrast
> R — Repetition
> A — Alignment
> P — Proximity
> *Why it sticks:* the well-known four-letter design acronym (Robin Williams); "CRAP" is easy to remember, and to avoid.

---

## Strand 3 — Animation

### 3.1 Frame-by-frame and tweened animation

**Definition.** **Animation** is the illusion of movement created by showing a series of still images (**frames**) in quick succession, using **persistence of vision**. **Frame-by-frame** animation draws every frame by hand/individually; **tweened** animation defines only the **keyframes** and the software generates the **in-between** frames (**tweening**).

**Key facts**
1. **Persistence of vision**: the eye retains an image for about **1/16 s**, so more than ~16 frames per second looks like smooth motion.
2. **Frame rate**: films **24 fps**, video 25/30 fps, web 12–30 fps; **cartoons** often 12 fps (drawing on twos).
3. **Keyframe**: a frame where a key change (position, size, colour, shape) is set; **in-between (tween)** frames fill the gap.
4. **Types of tweening**: **motion tween** (position), **shape tween** (morphing), **colour/opacity tween**, **rotation/scale**.
5. **Frame-by-frame**: flipbook, **stop-motion** (clay, paper cut-outs), hand-drawn cell animation; **onion skinning** shows previous/next frames.
6. **Timeline**: horizontal bar of frames; **layers** for background, character, text.
7. **Principles** (Disney's 12): squash and stretch, anticipation, ease-in/out, follow-through, timing.
8. **History**: zoetrope, flipbook, cell animation, computer animation (CGI).
9. **Uses**: cartoons, education, advertisements, games, simulations.

**Rules**
Number of frames = duration (s) × frame rate (fps).

**Worked example**
A 5-second clip at 12 fps needs 5 × 12 = 60 frames. With tweening, you create only two keyframes (start and end) and the software fills 58.

**Common errors**
Thinking more keyframes always give a smoother animation (the in-betweens are what smooth). Confusing frame rate with duration.

> **🧠 Mnemonic — Tweening**
> **Key then Tween**
> Key — you draw the keyframes
> Tween — the computer draws the in-betweens
> *Why it sticks:* "You Key, It Tweens".

### 3.2 Introduction to 2-D animation tools

**Definition.** **2-D animation tools** are software that create animations in two dimensions (width and height); in Kerala school ICT these are free-software tools such as **Synfig Studio**, **Tupi (Tupitube)**, and **OpenToonz** (a vector/raster tool).

**Key facts**
1. **Interface**: **canvas/stage**, **toolbox**, **timeline**, **layers panel**, **properties panel**.
2. **Basic steps**: set canvas size and frame rate → draw/import objects → create layers → set **keyframes** → apply tweening → preview/play → **render/export** (GIF, MP4, PNG sequence).
3. **Object types**: shapes, text, imported images, **symbols/components**.
4. **Path animation**: move an object along a drawn path (a fish across the lagoon).
5. **Bones/skeleton rigging** (Synfig) for character movement.
6. **Audio sync**: add a sound track and match timing.
7. **Other tools**: **Blender** (3-D), **Scratch** (sprite animation), **Pencil2D** (hand-drawn), **Krita**.
8. **File formats**: project (.sifz, .tup), export (**GIF**, **MP4**, **SVG sequence**).
9. **Project ideas**: a bouncing ball, a fish swimming across the screen, sunrise over the lagoon, a water-cycle animation.
10. **Check**: frame rate, size, duration and file size before sharing.

> ⚠️ Unverified — which animation tool the 2025 Standard VIII textbook uses is not established; the tools above are common free choices.

**Rules**
Plan (storyboard) → create assets → animate → test → export.

**Worked example**
Bouncing ball: layer "ball"; keyframe 1 (frame 1) top; keyframe 2 (frame 12) bottom; keyframe 3 (frame 24) top; add ease-in/out; set 24 fps; export as GIF.

**Common errors**
Animating without a storyboard. Using too many layers. Exporting at the wrong frame rate.

> **🧠 Mnemonic — Animation workflow**
> **S-A-K-T-E**
> S — Storyboard
> A — Assets
> K — Keyframes
> T — Tween and test
> E — Export
> *Why it sticks:* "Sam Always Keeps Time Every day".

---

## Strand 4 — Multimedia

### 4.1 Audio and video capture and basic editing

**Definition.** **Multimedia** combines text, graphics, audio, video and animation. **Capture** is recording the sound or video; **editing** is trimming, arranging and improving the recording.

**Key facts**
1. **Audio**: sound is analogue; digitised by **sampling** (samples per second, **Hz**) and **bit depth**; CD quality 44.1 kHz, 16-bit; formats **MP3** (lossy), **WAV** (uncompressed), **OGG**, **FLAC** (lossless).
2. **Audio capture**: microphone, phone recorder; tool **Audacity** (free): record, **trim**, **cut/copy/paste**, **normalise**, **noise removal**, **fade in/out**, **mix tracks**, export.
3. **Video**: a sequence of frames plus audio; **frame rate** (24/30 fps), **resolution** (720p = 1280×720; 1080p = 1920×1080; 4K); formats **MP4**, **AVI**, **MKV**, **WebM**.
4. **Video capture**: camera/phone, screen recorder; hold steady, landscape, good light, close to the subject for clear sound.
5. **Basic video editing** (Kdenlive, OpenShot, Shotcut): import clips, **trim/split**, arrange on the **timeline**, **transitions** (fade, dissolve), **titles and captions**, **background music**, **export/render**.
6. **File size** grows with resolution, frame rate and length; compression reduces it.
7. **Rules for sharing**: get permission before recording others; avoid copyrighted music.
8. **Local projects**: a short documentary on boat building, coconut climbing or a reef clean-up.

**Rules**
Plan → shoot → import → edit → export. Audio size (uncompressed) = sample rate × bit depth × channels × time ÷ 8.

**Worked example**
A 10-second mono recording at 44,100 Hz, 16 bits: size = 44,100 × 16 × 1 × 10 ÷ 8 = 882,000 bytes ≈ 0.84 MB.

**Common errors**
Recording in a noisy place. Using a heavily compressed file for repeated editing. Editing the only original instead of a copy.

> **🧠 Mnemonic — Video editing steps**
> **I-T-A-T-E**
> I — Import
> T — Trim
> A — Arrange
> T — Transitions and titles
> E — Export
> *Why it sticks:* "I Trim And Tell Everything".

### 4.2 Digital storytelling

**Definition.** **Digital storytelling** is telling a story or conveying information through a combination of **narration, images, music, text and video** using digital tools.

**Key facts**
1. **Elements**: **theme/point of view**, **script**, **storyboard**, **narration (voice-over)**, **images/video**, **music/sound effects**, **text/captions**, **pacing**.
2. **Steps**: **idea → research → script → storyboard → collect/produce media → assemble → edit → review → publish**.
3. **Storyboard**: a series of panels with sketch, caption, narration and timing.
4. **Formats**: slideshow video, photo story, short film, **podcast**, comic, interactive story, animation, **infographic**.
5. **Tools**: LibreOffice Impress, Kdenlive, Audacity, Scribus, Scratch, Canva-like web tools.
6. **Good practice**: short (1–3 minutes), one message, clear audio, credit sources, respect privacy and culture (get consent from people filmed).
7. **Copyright**: use your own media or **Creative Commons**/public-domain sources; cite them.
8. **Topics for islands**: legends and folk songs (Kolkali, Parichakali, Lava), fishing life, reef conservation, cyclone preparedness, climate change in the islands.
9. **Accessibility**: add captions/subtitles; consider the local language (Malayalam, Mahl, English).

> ⚠️ Unverified — the names of Lakshadweep folk arts (Kolkali, Parichakali, Lava) are cited from general knowledge as examples of local content, not from the syllabus.

**Rules**
Story first, tools second; keep the audience and purpose in mind.

**Worked example**
A one-minute story "Tuna Boat at Dawn": 8 storyboard panels; voice-over recorded in Audacity; 8 photos in Kdenlive with fades; soft background music; credits at the end.

**Common errors**
Too much text on screen. Using copyrighted songs without permission. No script, so the narration rambles.

> **🧠 Mnemonic — Storytelling steps**
> **I-R-S-S-M-E-P**
> I — Idea
> R — Research
> S — Script
> S — Storyboard
> M — Media
> E — Edit
> P — Publish
> *Why it sticks:* "I Really Should Show My Excellent Production".

---

## Strand 5 — Programming

### 5.1 Introduction to structured programming

**Definition.** A **program** is a set of instructions that a computer executes to solve a problem. **Structured programming** is a style that uses clear control structures — **sequence, selection and iteration** — and breaks a program into small blocks (**functions/modules**), avoiding unstructured jumps.

**Key facts**
1. **Algorithm**: a finite, step-by-step procedure to solve a problem; shown as a **flowchart** (ovals = start/stop, rectangles = process, parallelograms = input/output, diamonds = decision) or **pseudocode**.
2. **Problem-solving cycle**: understand → plan (algorithm) → code → test → debug → document.
3. **Language levels**: machine, assembly, **high-level** (Python, Scratch, C); **compilers** and **interpreters** translate.
4. **Kerala school tools**: **Scratch** (blocks), **Python** (text), **Turtle graphics**; Python is widely used (the exact tool for Standard VIII is to be confirmed).
5. **Characteristics of a good program**: correct, readable, efficient, well-commented, modular.
6. **Errors**: **syntax** (grammar), **runtime** (during execution), **logical** (wrong result).
7. **Input–process–output** model.
8. **Indentation** matters in Python (marks blocks).
9. **Comments** (`# ...`) explain code.

> ⚠️ Unverified — whether Standard VIII uses Python, Scratch or another language is not established in the syllabus; examples below use simple Python.

**Rules**
Write the algorithm first; test with sample inputs; fix one error at a time.

**Worked example**
Algorithm to find the area of a rectangle: 1 Start. 2 Read length, breadth. 3 area = length × breadth. 4 Print area. 5 Stop. Python: `l = int(input()); b = int(input()); print(l*b)`.

**Common errors**
Mixing up `=` (assignment) and `==` (comparison). Wrong indentation. Forgetting to convert input to a number.

> **🧠 Mnemonic — Problem-solving cycle**
> **U-P-C-T-D**
> U — Understand
> P — Plan (algorithm)
> C — Code
> T — Test
> D — Debug
> *Why it sticks:* "Use Plans, Code, Test, Debug".

### 5.2 Variables, sequence, selection, iteration

**Definition.** A **variable** is a named memory location that stores a value that can change. **Sequence** runs statements one after another; **selection** chooses between paths using a condition (**if–else**); **iteration (loop)** repeats statements (**for, while**).

**Key facts**
1. **Data types**: **integer** (int), **float** (decimal), **string** (str), **Boolean** (True/False).
2. **Variable rules**: letters, digits, underscore; cannot start with a digit; no spaces or keywords; case-sensitive (Python).
3. **Operators**: arithmetic (+ − * / // %), relational (< > <= >= == !=), logical (and, or, not).
4. **Sequence**: top-to-bottom.
5. **Selection**: `if condition: ... elif ...: ... else: ...`.
6. **Iteration**: `for i in range(1, 6):` (5 times); `while condition:`; **loop control**: a counter must change so the loop stops (otherwise infinite loop).
7. **Input/output**: `input()`, `print()`.
8. **Scratch equivalents**: **if–else** block, **repeat**, **forever**, **variables** palette.
9. **Turtle** example: draw a square with `for i in range(4): forward(100); right(90)`.

**Rules**
Every `if`/`for`/`while` line ends with a colon, and its block is indented.

**Worked example**
Print even numbers up to 10:
```
for n in range(1, 11):
    if n % 2 == 0:
        print(n)
```
Output: 2 4 6 8 10 (the remainder `n % 2` is zero for even numbers).

**Common errors**
Using `=` in a condition. Off-by-one errors with `range` (the end is excluded). Infinite `while` loops. Forgetting a colon or the indent.

> **🧠 Mnemonic — Three control structures**
> **S-S-I**
> S — Sequence (one after the other)
> S — Selection (choose with if)
> I — Iteration (repeat with loops)
> *Why it sticks:* "Steps, Splits, Spins" — straight, fork, circle.

---

## Strand 6 — Data and spreadsheets

### 6.1 Formulae and functions

**Definition.** A **spreadsheet** (LibreOffice Calc, Excel) is a program that organises data in rows and columns of **cells** and calculates with **formulae**. A **formula** is an expression that begins with `=`; a **function** is a predefined formula.

**Key facts**
1. **Cell** = intersection of a column (letter) and a row (number): e.g. **B3**; **range** = `A1:A10`; a **worksheet** in a workbook (file).
2. **Formula** examples: `=A1+B1`, `=B2*C2`, `=(A1+A2)/2`.
3. **Functions**: `SUM`, `AVERAGE`, `MAX`, `MIN`, `COUNT`, `IF`, `ROUND`; e.g. `=SUM(B2:B10)`.
4. **Cell references**: **relative** (A1; changes when copied), **absolute** ($A$1; fixed), **mixed** ($A1 or A$1).
5. **Operators**: + − * / ^; precedence follows BODMAS.
6. **AutoFill** (drag the fill handle) copies formulae and series.
7. **Error values**: `#DIV/0!`, `#NAME?`, `#VALUE!`, `#REF!`.
8. **Formatting**: number, currency, percentage, date; borders and alignment.
9. `IF` function: `=IF(C2>=40,"Pass","Fail")`.
10. Spreadsheet for school records, fish catch, rainfall, library lists.

**Rules**
A formula starts with `=`; use cell references, not typed numbers, so results update automatically.

**Worked example**
Marks in B2:B6 = 56, 72, 45, 88, 64. `=SUM(B2:B6)` = 325; `=AVERAGE(B2:B6)` = 65; `=MAX(B2:B6)` = 88; `=IF(B2>=40,"Pass","Fail")` → Pass.

**Common errors**
Forgetting the `=`. Using a range with a wrong separator (`:` for a range; `;` or `,` between arguments depends on the locale). Copying a formula with relative references when a fixed cell is needed.

> **🧠 Mnemonic — Common functions**
> **S-A-M-M-C**
> S — SUM (total)
> A — AVERAGE (mean)
> M — MAX (largest)
> M — MIN (smallest)
> C — COUNT (how many numbers)
> *Why it sticks:* "Students Always Make Many Charts".

### 6.2 Sorting and filtering

**Definition.** **Sorting** arranges rows in order (ascending or descending) according to the values in a column. **Filtering** displays only the rows that meet a condition and hides the others.

**Key facts**
1. **Sort**: A→Z / Z→A (text), smallest→largest (numbers), oldest→newest (dates); **multi-level sort** (e.g. by class, then by name).
2. Always select the **entire data range** (with headers) so rows stay together.
3. **AutoFilter**: drop-down arrows on the header row; **standard filter** with conditions (=, >, <, contains); filter by colour.
4. Filtering does not delete data; **clear the filter** to see all.
5. **Uses**: ranking students by marks, listing the boats with catch > 500 kg, filtering one island's data.
6. **Data validation** (drop-down lists) and **conditional formatting** (highlight values) are related.
7. **Remove duplicates** and **find/replace**.
8. **Freeze rows/columns** to keep headers visible.

**Rules**
Select the full table → Data → Sort or AutoFilter; give every column a header.

**Worked example**
Table: Name, Class, Marks. Sort by Marks (descending) to get the rank list; then filter Class = 8B to show only the 8B students.

**Common errors**
Sorting a single column only (data gets mismatched). Thinking filtered-out rows are deleted. Leaving blank rows within the table.

> **🧠 Mnemonic — Sort vs filter**
> **Sort Shuffles, Filter Finds**
> Sort — reorders all rows
> Filter — shows only the matching rows
> *Why it sticks:* S–S, F–F alliteration.

### 6.3 Charting

**Definition.** A **chart (graph)** is a visual representation of spreadsheet data that makes comparisons and trends easier to see.

**Key facts**
1. **Column/bar chart**: compare categories (catch by island); **line chart**: change over time (monthly rainfall); **pie chart**: parts of a whole (percent, one data series); **scatter plot**: relation between two numbers; **area chart**.
2. **Parts**: **title**, **axes** (X: category, Y: value) with labels and units, **legend**, **data labels**, **gridlines**.
3. **Steps**: select data (with headings) → Insert → Chart → choose type → edit title/labels → finish.
4. **Choose** the right chart: category → bar; time → line; share → pie.
5. Avoid **3-D effects**, too many colours, or truncated axes that mislead.
6. **Data → information → decision**: charts support decision-making.
7. A chart updates automatically when the data change.
8. **Example**: monthly tuna catch in tonnes for Jan–Dec as a line chart.

**Rules**
One message per chart; label axes with units; choose the chart to suit the data.

**Worked example**
Data: Mon 5, Tue 8, Wed 6 (cm rainfall). Select A1:B4 → Insert Chart → Column → title "Rainfall (cm)", X-axis "Day", Y-axis "Rainfall (cm)".

**Common errors**
Using a pie chart for trends. Leaving out titles and units. Selecting a blank row so the chart has an empty category.

> **🧠 Mnemonic — Which chart**
> **Bar Compares, Line Tracks, Pie Parts**
> Bar — compare categories
> Line — track change over time
> Pie — show parts of a whole
> *Why it sticks:* three verbs matching three chart types.

---

## Strand 7 — Networks and the internet

### 7.1 Network basics

**Definition.** A **computer network** is a group of connected computers and devices that share data and resources. The **Internet** is a worldwide network of networks.

**Key facts**
1. **Types**: **PAN** (personal; Bluetooth), **LAN** (local; a school lab, in one building), **MAN** (a city), **WAN** (wide, across regions/countries; the Internet).
2. **Devices**: **NIC**, **hub**, **switch**, **router** (connects networks and gives internet access), **modem**, **access point (Wi-Fi)**, **server**, **client**.
3. **Topologies**: **bus**, **star** (most common in LANs), **ring**, **mesh**, **tree**.
4. **Media**: wired (twisted-pair/Ethernet cable, **optical fibre**), wireless (Wi-Fi, Bluetooth, microwave, **satellite**, mobile 4G/5G).
5. **Protocol**: rules for communication (**TCP/IP**, HTTP, HTTPS, FTP, SMTP).
6. **IP address** (identifies a device; IPv4 e.g. 192.168.1.1), **MAC address**, **domain name** (DNS converts names to IP).
7. **Bandwidth** (data per second: Kbps, Mbps, Gbps), **latency**.
8. **Advantages**: sharing files, printers, internet, communication; **disadvantages**: security risk, cost, malware spread.
9. **Island connectivity**: historically satellite links (slow, high latency); a **submarine optical fibre cable** from Kochi to the islands has been planned/installed to improve speed.
10. **School networks**: LAN of smart classrooms linked by a switch/router.

> ⚠️ Unverified — the status of the Kochi–Lakshadweep submarine cable is not stated in the syllabus; no commissioning date or speed is asserted.

**Rules**
Data travels in packets; each device needs a unique address on its network.

**Worked example**
A school lab of 20 computers connected to one central switch: star topology; if one computer's cable fails, the others still work; if the switch fails, the whole LAN fails.

**Common errors**
Calling the Internet and the World Wide Web the same. Confusing a modem with a router. Saying Wi-Fi is a type of internet (it is a wireless access method).

> **🧠 Mnemonic — Network sizes**
> **P-L-M-W**
> P — PAN (personal)
> L — LAN (local)
> M — MAN (metropolitan)
> W — WAN (wide)
> *Why it sticks:* "Please Link My World" — from smallest to largest.

### 7.2 The web

**Definition.** The **World Wide Web (WWW)** is a collection of linked web pages (**hypertext**) accessed over the Internet through a **web browser**, invented by **Tim Berners-Lee (1989–91)**.

**Key facts**
1. **Web page**, **website**, **home page**, **hyperlink**, **web server**, **browser** (Firefox, Chrome, Edge, Safari).
2. **URL** (Uniform Resource Locator): `https://www.example.com/page.html` = **protocol** + **domain** + **path**.
3. **HTTP/HTTPS** (secure; padlock), **HTML** (language of web pages), **CSS**, **JavaScript**.
4. **Domain extensions**: .com, .org, .edu, **.gov.in**, **.in**; the Lakshadweep Administration's sites use `.gov.in` (e.g. lakshadweep.gov.in).
5. **Web 1.0, 2.0 (social)**, services: **e-mail**, **chat**, **video call**, **cloud**, **e-commerce**, **e-governance**, **e-learning (SAMAGRA, DIKSHA)**.
6. **Email** parts: To, Cc, Bcc, Subject, Body, Attachment; addresses `name@domain`.
7. **Downloading** and **uploading**; **cookies**; **bookmarks**; **browser history**; **incognito**.
8. **Search engines** and **portals**: Google, Bing, **Wikipedia** (crowd-sourced).
9. **Differences**: Internet = infrastructure; Web = service on the infrastructure (as are email and FTP).

**Rules**
Check for HTTPS before entering personal information; use the correct URL.

**Worked example**
Break down `https://lakshadweep.gov.in/departments/education/`: protocol = https; domain = lakshadweep.gov.in; path = /departments/education/.

**Common errors**
Typing a space in a URL. Treating all sites as secure. Calling a browser a search engine.

> **🧠 Mnemonic — Parts of a URL**
> **P-D-P**
> P — Protocol (https)
> D — Domain (lakshadweep.gov.in)
> P — Path (/departments/...)
> *Why it sticks:* "Please Don't Panic" — read a URL left to right.

### 7.3 Search and source evaluation

**Definition.** **Search** is finding information on the web using search engines and keywords; **source evaluation** is judging whether the information is **reliable, accurate and unbiased**.

**Key facts**
1. **Search tips**: precise **keywords**, **quotation marks** for exact phrases, **minus sign** to exclude, **site:** filter, **filetype:**, image/video/news tabs, date filters, safe search.
2. **Evaluation (CRAAP test)**: **C**urrency (date), **R**elevance, **A**uthority (author, institution), **A**ccuracy (evidence, cross-checks), **P**urpose (inform, sell, persuade).
3. **Reliable**: government (.gov.in), education (.edu/.ac.in), NCERT/SCERT, established news and encyclopaedias; **Wikipedia** is a starting point, cite its references.
4. **Warning signs**: no author or date, spelling errors, sensational headings, requests for money or personal data, only one source.
5. **Misinformation/disinformation, fake news, clickbait, deepfakes** — check facts with **fact-checking** sites; **reverse image search**.
6. **Cross-verify** with at least two independent sources.
7. **Citing**: record the URL, title, author, date accessed; **plagiarism** = copying without credit.
8. **Ads and sponsored results** appear at the top; they are not always the best.
9. **Offline-friendly**: on slow island links, save pages/PDF for later use.

**Rules**
Search smart, evaluate with CRAAP, cross-check, cite.

**Worked example**
Question: "How many islands does Lakshadweep have?" Use quotes: "Lakshadweep islands number". Check the official site (lakshadweep.gov.in), a government publication and an encyclopaedia; if two agree, use the number and cite the source.

**Common errors**
Accepting the first result. Believing a post because it was shared widely. Copying text without credit.

> **🧠 Mnemonic — Source test**
> **CRAAP**
> C — Currency
> R — Relevance
> A — Authority
> A — Accuracy
> P — Purpose
> *Why it sticks:* a widely taught acronym — if a source fails, it is "crap".

---

## Strand 8 — Digital citizenship

### 8.1 Cyber safety and privacy

**Definition.** **Cyber safety** is protecting oneself and one's devices from online harm; **privacy** is controlling who can see and use one's personal information.

**Key facts**
1. **Threats**: **malware** (virus, worm, trojan, ransomware, spyware), **phishing** (fake emails/sites to steal data), **hacking**, **identity theft**, **online fraud (UPI/OTP scams)**, **cyberbullying**, **stalking**, **grooming**, **fake apps**.
2. **Protection**: **strong passwords** (length 12+, mix of letters, numbers, symbols; unique for each account), **two-factor authentication**, keep software updated, **antivirus**, **firewall**, avoid unknown links/attachments, **HTTPS**, caution on public Wi-Fi.
3. **Personal information**: name, address, phone number, school, photos, location, Aadhaar, OTP, bank details — share only with trusted parties; **never share OTP/PIN/password**.
4. **Privacy settings** on social media; **age limits** (most platforms 13+); parental guidance.
5. **Cyberbullying**: do not respond; **block, report, save evidence**; tell a trusted adult; report at **cybercrime.gov.in** or helpline **1930**; children's helpline **1098**.
6. **Laws**: **Information Technology Act, 2000** (cyber offences); **Digital Personal Data Protection Act, 2023**.
7. **Netiquette**: be respectful, no hate speech, think before posting.
8. **Screen-time balance** and digital well-being.
9. **Safe use of phones** (parental controls; do not meet online strangers).

**Rules**
Think before you click; protect passwords and OTPs; report abuse.

**Worked example**
A message says "You have won a prize — click the link and enter your OTP". It is phishing: do not click, do not share the OTP, report and delete.

**Common errors**
Using the same password everywhere (or "123456", the birth date). Posting location in real time. Believing "it can't happen to me".

> **🧠 Mnemonic — Safe online habits**
> **S-T-O-P**
> S — Strong password
> T — Think before you click
> O — Own your data (never share OTP)
> P — Privacy settings and report
> *Why it sticks:* "STOP" is a natural signal at every suspicious link.

### 8.2 Digital footprint

**Definition.** A **digital footprint** is the trail of data a person leaves by using digital devices and the Internet.

**Key facts**
1. **Active footprint**: information you deliberately share (posts, comments, photos, emails, forms).
2. **Passive footprint**: data collected without direct action (**cookies**, IP address, location, browsing history, app usage, search history).
3. **Persistence**: online content can be copied, shared and may stay for years, even if "deleted".
4. **Consequences**: reputation, college/job selection, security (identity theft), targeted advertising.
5. **Managing**: search for your own name, review privacy settings, delete old accounts, do not overshare, use **strong privacy settings**, clear cookies, **incognito mode** (reduces local history only).
6. **Think before posting**: "Would I be comfortable if my teacher/family/employer saw this?".
7. **Digital identity**: how you appear online; use a respectful username.
8. **Data collection** by apps; read permissions; **terms and conditions**.
9. **Right to be forgotten** (a debated concept).

**Rules**
Everything you post may be permanent; share only what you are comfortable making public.

**Worked example**
A student posts a photo with a school uniform and location tag. This reveals school, routine and location — a risk. Better: avoid location tags and post only after leaving the place.

**Common errors**
Believing deleted posts are gone forever. Thinking incognito mode hides you from the website and the network. Accepting all cookies without reading.

> **🧠 Mnemonic — Footprint types**
> **A-P: Active shares, Passive tracked**
> A — Active: you share it
> P — Passive: others collect it
> *Why it sticks:* "Active = Actions you take; Passive = traces left behind".

### 8.3 Copyright and the free-software idea

**Definition.** **Copyright** is the legal right of the creator of an original work (text, music, images, software) to control its use and copying. The **free-software idea** is that users should have the freedom to **run, study, share and modify** software.

**Key facts**
1. **Copyright Act, 1957** (India); protects for the life of the author + **60 years**; **©** symbol; **plagiarism** (presenting others' work as yours) is dishonest; **piracy** is illegal copying.
2. **Fair use / fair dealing**: limited use for education, review, research with credit.
3. **Licences**: **proprietary** (closed), **open source**, **public domain**, **Creative Commons (CC)** (BY = attribution; NC = non-commercial; SA = share-alike; ND = no derivatives).
4. **Free software four freedoms** (Richard Stallman, **GNU/FSF**, 1983–85): freedom **0** run, **1** study/modify (source code), **2** redistribute, **3** distribute modified versions.
5. **GNU GPL** is a licence that keeps software free; **Linux** (Linus Torvalds, 1991); **FOSS** examples: Firefox, LibreOffice, GIMP, Inkscape, Audacity, VLC.
6. **Free ≠ free of cost** ("free as in freedom, not free beer").
7. **Kerala's policy**: IT@School (now **KITE**) shifted schools to free software; **Kerala is known for FOSS adoption in schools**.
8. **Patents** and **trademarks** are other IPR.
9. **Cite and credit**: list sources; ask permission; use CC-licensed images (e.g. Wikimedia Commons).
10. **Software licences** for students: install only legal copies.

**Rules**
Use others' work only with permission or a suitable licence, and always credit.

**Worked example**
A student wants a reef photo for a poster: choose one with a CC-BY licence, credit the photographer and licence in the corner of the poster.

**Common errors**
"Anything on the internet is free to use." Equating free software with "no cost" only. Not crediting a source.

> **🧠 Mnemonic — Four freedoms of free software**
> **R-S-R-M**
> R — Run it for any purpose
> S — Study (source code)
> R — Redistribute copies
> M — Modify and share changes
> *Why it sticks:* "Run, Study, Redistribute, Modify" — the freedoms 0 to 3 in order.

---

## Strand 9 — Practical work

### 9.1 Lab tasks with a maintained record

**Definition.** **ICT practical work** is hands-on tasks in the computer lab; a **record** (lab notebook/portfolio) documents what was done and the results.

**Key facts**
1. **Typical tasks**: file management exercise; designing a poster in Inkscape; editing a photo in GIMP; a short animation; recording and editing audio; a programming exercise (area, even numbers, a pattern); spreadsheet formulae and charts; web search with source evaluation; a cyber-safety poster.
2. **Record format**: **date**, **title/aim**, **tools/software**, **steps**, **screenshots/outputs**, **result**, **conclusion/reflection**; programs with **algorithm/flowchart, code, sample output**.
3. **Digital portfolio**: files saved in organised folders, named properly, with a backup; shared for CE evaluation.
4. **Lab rules**: switch on/off properly, no food or drinks, do not install software without permission, no downloading unsuitable content, save work, log out, protect shared computers, report faults, avoid trailing cables.
5. **Ergonomics**: correct posture, eye level with the monitor, breaks every 30–40 minutes; keep devices away from water, dust and salt-laden air.
6. **Peer learning**: group projects, paired programming, presentations.
7. **Assessment**: CE and TE practical, covering skills, accuracy, creativity and the record.
8. **Reflection**: what worked, what to improve.
9. **Project ideas**: "Island Facts" spreadsheet with charts; a poster about coral reefs; a short animation of a cyclone warning; a Python quiz.

**Rules**
Record as you work, with evidence (screenshots); keep originals and backups.

**Worked example**
Record entry: "Date 12-10-2026. Aim: Create a bar chart of monthly rainfall. Software: LibreOffice Calc. Steps: (1) typed months and rainfall; (2) selected A1:B13; (3) Insert → Chart → Column; (4) added title and axis labels. Result: chart created (screenshot attached). Conclusion: July has the highest rainfall."

**Common errors**
Missing screenshots/output. Saving files without a name or location. Doing the work but not writing the record. Copying a classmate's record.

> **🧠 Mnemonic — Record sections**
> **D-A-S-S-R-C**
> D — Date
> A — Aim
> S — Software and steps
> S — Screenshots
> R — Result
> C — Conclusion
> *Why it sticks:* "Daily Activities Should Show Real Competence".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer cycle | I-P-O-S | I — Input; P — Process; O — Output; S — Storage |
| 2 | File operations | C-C-P-R-D | C — Copy; C — Cut; P — Paste; R — Rename; D — Delete |
| 3 | Raster vs vector | Raster = Rectangles (pixels); Vector = Vectors (maths) | Raster — pixels, photos, blur on zoom; Vector — paths, logos, sharp on zoom |
| 4 | Basic edit steps | C-A-L-E | C — Crop; A — Adjust colour; L — Layers/Text; E — Export |
| 5 | Design principles | C-R-A-P | C — Contrast; R — Repetition; A — Alignment; P — Proximity |
| 6 | Tweening | Key then Tween | Key — you draw the keyframes; Tween — the computer draws the in-betweens |
| 7 | Animation workflow | S-A-K-T-E | S — Storyboard; A — Assets; K — Keyframes; T — Tween and test; E — Export |
| 8 | Video editing steps | I-T-A-T-E | I — Import; T — Trim; A — Arrange; T — Transitions and titles; E — Export |
| 9 | Storytelling steps | I-R-S-S-M-E-P | I — Idea; R — Research; S — Script; S — Storyboard; M — Media; E — Edit; P — Publish |
| 10 | Problem-solving cycle | U-P-C-T-D | U — Understand; P — Plan (algorithm); C — Code; T — Test; D — Debug |
| 11 | Three control structures | S-S-I | S — Sequence (one after the other); S — Selection (choose with if); I — Iteration (repeat with loops) |
| 12 | Common functions | S-A-M-M-C | S — SUM (total); A — AVERAGE (mean); M — MAX (largest); M — MIN (smallest); C — COUNT (how many numbers) |
| 13 | Sort vs filter | Sort Shuffles, Filter Finds | Sort — reorders all rows; Filter — shows only the matching rows |
| 14 | Which chart | Bar Compares, Line Tracks, Pie Parts | Bar — compare categories; Line — track change over time; Pie — show parts of a whole |
| 15 | Network sizes | P-L-M-W | P — PAN (personal); L — LAN (local); M — MAN (metropolitan); W — WAN (wide) |
| 16 | Parts of a URL | P-D-P | P — Protocol (https); D — Domain (lakshadweep.gov.in); P — Path (/departments/...) |
| 17 | Source test | CRAAP | C — Currency; R — Relevance; A — Authority; A — Accuracy; P — Purpose |
| 18 | Safe online habits | S-T-O-P | S — Strong password; T — Think before you click; O — Own your data (never share OTP); P — Privacy settings and report |
| 19 | Footprint types | A-P: Active shares, Passive tracked | A — Active: you share it; P — Passive: others collect it |
| 20 | Four freedoms of free software | R-S-R-M | R — Run it for any purpose; S — Study (source code); R — Redistribute copies; M — Modify and share changes |
| 21 | Record sections | D-A-S-S-R-C | D — Date; A — Aim; S — Software and steps; S — Screenshots; R — Result; C — Conclusion |

---

## Sources
- Parent syllabus: `../LD_Class-08.md` (§3 strand map, Kerala track, KCF 2023).
- Textbook: ICT (വിവരവിനിമയ സാങ്കേതികവിദ്യ) (SCERT Kerala, Standard VIII, 2025 revised) - the printed book was not opened; content is standard textbook knowledge organised by the syllabus strand table.
- Style guide: `NOTES_STYLE_GUIDE.md`.
- NCERT Class 8 science/social science and general school references for standard facts.
