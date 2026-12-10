---
notes_for: school|NIOS|Class-06
board: NIOS
level: OBE Level C (Class 6–8 equivalent), Class 6 entry stage
subject: Basic Computer Skills
textbook: NIOS OBE Self-Learning Material — Basic Computer Skills, Level C
session: 2026-27
units_covered: 4
sub_topics_covered: 12
mnemonic_count: 40
last_written: 2026-07-26
---

# NIOS OBE Level C — Basic Computer Skills: Complete Study Notes

*Based on the syllabus in `../NIOS_Class-06.md` · Prescribed material: **NIOS OBE Self-Learning Material, Basic Computer Skills, Level C***

## How to use these notes

The parent syllabus names four areas for Level C Basic Computer Skills — **computer fundamentals and file management**, **word processing**, **an introduction to spreadsheets and presentations**, and **internet basics, email and digital safety**. Every one of them appears here as its own unit, with each named sub-topic under its own heading, in the syllabus's own order.

Each section gives the definition, the key facts, the rules or procedures, a worked example you can follow at a keyboard, the mistakes learners actually make, and a memory trigger. Mnemonics are marked 🧠 and are collected into one revision table at the end (§ Mnemonics Master List).

Keyboard shortcuts are given for **Windows** first, with the **macOS** equivalent in brackets, since Ctrl and ⌘ (Command) generally swap places. Menu names are given in the way they appear in both **Microsoft Office** and the free **LibreOffice**, which most Indian accredited agencies use.

---

# Unit 1 — Computer Fundamentals and File Management

## 1.1 What a Computer Is — Input, Process, Output, Storage

**Definition.** A **computer** is an electronic device that accepts **data** as input, **processes** it according to a set of instructions called a **program**, produces **information** as output, and can **store** both data and results for later use.

**Key facts**

1. **Data vs information.** *Data* is raw and unorganised (45, 62, 78). *Information* is processed and meaningful (*the class average is 61.7 marks*). **Information = processed data.**
2. The four operations of the **IPOS cycle**: **Input → Process → Output → Storage**.
3. **Characteristics of a computer:**
   - **Speed** — operations measured in millionths and billionths of a second.
   - **Accuracy** — it does not make arithmetic mistakes; wrong output means wrong input or a wrong program (**GIGO — Garbage In, Garbage Out**).
   - **Diligence** — it does not tire or get bored; the millionth calculation is as good as the first.
   - **Versatility** — the same machine writes a letter, plays music and runs a calculation.
   - **Storage** — vast amounts of data retained and retrieved instantly.
   - **Automation** — once instructed, it works without further human help.
4. **Limitations:** no intelligence of its own, no common sense, no emotions, no ability to decide *what* is worth doing. A computer only does what it is told.
5. **Hardware vs software.** **Hardware** is what you can touch (monitor, keyboard, CPU, printer). **Software** is the set of instructions, which you cannot touch (Windows, a word processor, a game). *Hardware without software is a box; software without hardware is an idea.*

**Rules — the parts of a computer system**

| Block | Job | Examples |
|---|---|---|
| **Input devices** | Feed data in | keyboard, mouse, scanner, microphone, webcam, touch screen, joystick, barcode reader |
| **CPU** (Central Processing Unit) — "the brain" | Processes data | contains the **ALU** (Arithmetic Logic Unit — does the sums and comparisons), the **CU** (Control Unit — directs the traffic) and **registers** |
| **Memory** | Holds data and instructions | **RAM** and **ROM** (see §1.2) |
| **Output devices** | Deliver the result | monitor, printer, speaker, projector, headphones |
| **Storage devices** | Keep data permanently | hard disk, SSD, pen drive, memory card, CD/DVD |

**Types of software**

- **System software** — runs the machine itself: the **operating system** (Windows, Linux, macOS, Android), device drivers, utilities (antivirus, disk cleanup).
- **Application software** — does a job for the user: word processor, spreadsheet, browser, media player, games.

**Worked example**

Trace the IPOS cycle for printing a school report card.

| Stage | What happens |
|---|---|
| **Input** | The teacher **types** each student's marks using the **keyboard** |
| **Process** | The **CPU** adds the marks, divides by the number of subjects, and compares the result against the grade table |
| **Output** | The total, percentage and grade appear on the **monitor**, then go to the **printer** |
| **Storage** | The file is **saved** to the hard disk so next term's report can reuse it |

Classify these: *scanner, monitor, mouse, printer, hard disk, speaker, microphone, pen drive.*

- **Input:** scanner, mouse, microphone
- **Output:** monitor, printer, speaker
- **Storage:** hard disk, pen drive

**Common errors**

| Error | Correction |
|---|---|
| Calling the monitor or the cabinet "the CPU" | The **CPU is the chip** inside; the box is the *system unit* or *cabinet* |
| Saying the computer "thinks" | It has **no intelligence of its own** — it follows instructions |
| Treating data and information as the same thing | Data is raw; information is data that has been processed |
| Calling a touch screen only an output device | A touch screen is **both** input and output |
| Saying a computer never makes mistakes, full stop | It never makes *arithmetic* mistakes — but **GIGO**: wrong input gives wrong output |

> **🧠 Mnemonic — the four operations of a computer**
> **IPOS** — **I**nput, **P**rocess, **O**utput, **S**torage
> *Why it sticks:* every task a computer ever does, from a calculator sum to a video game, is these four in order.

> **🧠 Mnemonic — characteristics of a computer**
> **SAD-VSA** — **S**peed, **A**ccuracy, **D**iligence, **V**ersatility, **S**torage, **A**utomation
> *Why it sticks:* the computer is SAD because, for all its speed, it has no intelligence of its own.

> **🧠 Mnemonic — hardware vs software**
> **"If you can kick it, it's hardware. If you can only curse at it, it's software."**
> *Why it sticks:* the test is whether the thing is physical.

> **🧠 Mnemonic — GIGO**
> **G**arbage **I**n, **G**arbage **O**ut
> *Why it sticks:* the standard computing phrase, and it explains every "the computer made a mistake" claim.

---

## 1.2 Memory and Storage

**Definition.** **Memory** holds data and instructions that the computer is working on right now. **Storage** keeps data permanently, even when the power is off.

**Key facts**

1. **RAM (Random Access Memory)** — the working memory. **Volatile:** everything in RAM is lost the moment power goes. It is where a file lives while you are editing it. Bigger RAM = more programs open at once without slowing down.
2. **ROM (Read Only Memory)** — permanent, **non-volatile**, written by the manufacturer. It holds the **BIOS**, the start-up instructions that tell the machine how to boot.
3. **Cache** — a very small, very fast memory inside or beside the CPU that holds the most-used data.
4. **Primary vs secondary memory:** primary = RAM + ROM (directly reachable by the CPU). Secondary = hard disk, SSD, pen drive, CD (must be loaded into RAM first).

**Rules — units of storage**

| Unit | Equals | Rough feel for the size |
|---|---|---|
| **Bit** (binary digit) | 0 or 1 | the smallest unit of all |
| **Nibble** | 4 bits | half a byte |
| **Byte** | **8 bits** | **one character** — the letter "A" |
| **Kilobyte (KB)** | 1024 bytes | a page of plain text |
| **Megabyte (MB)** | 1024 KB | a song, or a large photograph |
| **Gigabyte (GB)** | 1024 MB | a film |
| **Terabyte (TB)** | 1024 GB | a whole hard disk |
| **Petabyte (PB)** | 1024 TB | a data centre |

> **The multiplier is 1024, not 1000**, because 1024 = 2¹⁰ and computers count in powers of two.
> *(Storage manufacturers often print 1 GB = 1,000,000,000 bytes on the box, which is why a "500 GB" disk shows as about 465 GB in Windows. Both figures are correct — they use different definitions.)*

**Worked example**

**Q.** A photograph is 2 MB. How many such photographs fit on a 4 GB pen drive?

- 4 GB = 4 × 1024 MB = **4096 MB**
- 4096 ÷ 2 = **2048 photographs** ✔

**Q.** How many bits are there in 2 KB?

- 2 KB = 2 × 1024 bytes = 2048 bytes
- 2048 × 8 = **16,384 bits** ✔

**Q.** Your document says "Computer" — how many bytes of plain text is that?

- 8 characters × 1 byte = **8 bytes** (= 64 bits) ✔

**Common errors**

| Error | Correction |
|---|---|
| Multiplying by 1000 instead of 1024 | 1 KB = **1024** bytes |
| Confusing **b** and **B** | small **b** = bit, capital **B** = **B**yte. 8b = 1B |
| Calling RAM "storage" | RAM is **volatile** — it empties at power-off |
| Thinking ROM can be freely rewritten by the user | ROM is **Read Only** for the ordinary user |
| Saying a bigger hard disk makes the computer faster | Speed comes mostly from **RAM and the CPU**, not disk size |

> **🧠 Mnemonic — the storage ladder**
> **"Big Kids Make Great Tall Piles"**
> **B**yte → **K**ilobyte → **M**egabyte → **G**igabyte → **T**erabyte → **P**etabyte
> *Why it sticks:* each step up the ladder is 1024 times taller than the last.

> **🧠 Mnemonic — RAM vs ROM**
> **"RAM = Rubbed-out At-Midnight (volatile). ROM = Remains On Machine (permanent)."**
> *Why it sticks:* RAM's contents vanish with the power; ROM's do not.

> **🧠 Mnemonic — bit vs byte**
> **"Eight bits make a byte — a byte holds a letter."**
> *Why it sticks:* it links the number 8 to the one thing you can picture: a single typed character.

---

## 1.3 The Operating System and the Desktop

**Definition.** An **operating system (OS)** is the system software that manages all the hardware and software of a computer and provides the interface through which a user works. It is the first program loaded when the machine boots and the last to close when it shuts down.

**Key facts**

1. **Functions of an operating system:**
   - **Process management** — deciding which program gets the CPU and when.
   - **Memory management** — allocating and freeing RAM.
   - **File management** — creating, storing, naming, finding and deleting files.
   - **Device management** — running printers, keyboards and disks through drivers.
   - **Security** — user accounts, passwords, permissions.
   - **User interface** — the desktop, windows, icons and menus you actually see.
2. **Common operating systems:** Windows, Linux (including Ubuntu), macOS on computers; Android and iOS on phones and tablets. **BOSS (Bharat Operating System Solutions)** is an Indian Linux distribution developed by C-DAC and used in some government and school deployments.
3. **The GUI (Graphical User Interface)** presents work as pictures you point at, in contrast to a **CLI (Command Line Interface)** where you type commands. The four elements of a GUI are remembered as **WIMP — Windows, Icons, Menus, Pointer**.
4. **Parts of the Windows desktop:** icons, the **Taskbar** along the bottom, the **Start button**, the **system tray / notification area** (clock, network, volume), and the **Recycle Bin**.
5. **Parts of a window:** title bar, minimise / maximise / close buttons, menu bar or ribbon, scroll bars, status bar, and the working area.
6. **Booting** is the process of starting the computer. A **cold boot** starts from power-off; a **warm boot** (restart) reloads the OS without cutting power.

**Rules — essential keyboard shortcuts**

| Shortcut (Windows) | macOS | Does |
|---|---|---|
| **Ctrl + C** | ⌘ + C | Copy |
| **Ctrl + X** | ⌘ + X | Cut |
| **Ctrl + V** | ⌘ + V | Paste |
| **Ctrl + Z** | ⌘ + Z | Undo |
| **Ctrl + Y** | ⌘ + ⇧ + Z | Redo |
| **Ctrl + A** | ⌘ + A | Select all |
| **Ctrl + S** | ⌘ + S | Save |
| **Ctrl + P** | ⌘ + P | Print |
| **Ctrl + F** | ⌘ + F | Find |
| **Alt + Tab** | ⌘ + Tab | Switch between open windows |
| **Alt + F4** | ⌘ + Q | Close the program |
| **F1** | — | Help |
| **F2** | Return | Rename the selected file |
| **F5** | ⌘ + R | Refresh |
| **Print Screen** | ⌘ + ⇧ + 3 | Screenshot |
| **Windows key** | — | Open Start menu |

**The proper shutdown procedure**

> 1. **Save** all open work.
> 2. **Close** every program.
> 3. Start → **Shut down** (do **not** just switch off the power).
> 4. Switch off the monitor and the mains after the machine has powered down.

Pulling the plug on a running computer risks corrupting the files that were open and, over time, the disk itself.

**Worked example**

You have five windows open and want to copy a sentence from a browser into a document, then close everything safely.

1. Select the sentence with the mouse (or **Shift + arrow keys**).
2. **Ctrl + C** to copy.
3. **Alt + Tab** until the document window is in front.
4. Click where the text should go; **Ctrl + V** to paste.
5. **Ctrl + S** to save.
6. **Alt + F4** on each window, or close each with the ✕ button.
7. Start → Shut down.

**Common errors**

| Error | Correction |
|---|---|
| Switching off at the mains while Windows is running | Always **Shut down** from the Start menu |
| Confusing **cut** with **copy** | Cut **removes** the original; copy leaves it |
| Pressing Ctrl + V without having copied anything first | Nothing is on the clipboard — copy or cut first |
| Thinking the OS is an application | The OS is **system** software; applications run *on top of* it |
| Believing a GUI and an OS are the same thing | The GUI is one **part** of an OS |
| Clicking a program icon repeatedly when it is slow to open | Each click may launch another copy — wait |

> **🧠 Mnemonic — functions of an operating system**
> **"Please Manage Files, Devices, Security and Users"**
> **P**rocess management · **M**emory management · **F**ile management · **D**evice management · **S**ecurity · **U**ser interface
> *Why it sticks:* it reads as a polite instruction to the OS, which is exactly what an OS is for.

> **🧠 Mnemonic — elements of a GUI**
> **WIMP** — **W**indows, **I**cons, **M**enus, **P**ointer
> *Why it sticks:* the standard term in computing, and a GUI is the "soft" alternative to typing commands.

> **🧠 Mnemonic — the clipboard trio**
> **"C for Copy, X for the scissors that Cut, V for the arrow that puts it back (Paste)."**
> *Why it sticks:* the **X** looks like an open pair of scissors and **V** looks like an arrow pointing down into the page. They also sit side by side on the keyboard: **Z X C V** = Undo, Cut, Copy, Paste.

> **🧠 Mnemonic — the shutdown order**
> **"Save, Close, Shut down, Switch off"**
> *Why it sticks:* four S-C words in the only safe order.

---

## 1.4 File Management

**Definition.** A **file** is a named collection of related data stored on a disk. A **folder** (directory) is a container that holds files and other folders. **File management** is the work of naming, organising, finding, copying, moving, renaming, deleting and backing up those files.

**Key facts**

1. A **filename** has two parts separated by a full stop: the **name** and the **extension**. In `Project.docx`, *Project* is the name and *.docx* is the extension, which tells the OS which program opens it.
2. **Common extensions:**

| Extension | File type |
|---|---|
| **.docx / .odt** | Word-processed document |
| **.xlsx / .ods** | Spreadsheet |
| **.pptx / .odp** | Presentation |
| **.pdf** | Portable Document Format — looks the same everywhere |
| **.txt** | Plain text |
| **.jpg / .png** | Image |
| **.mp3 / .wav** | Audio |
| **.mp4 / .avi** | Video |
| **.zip / .rar** | Compressed archive |
| **.exe** | Executable program *(Windows)* |
| **.html** | Web page |
| **.csv** | Comma-separated values — plain-text table |

3. **Path.** The full address of a file, from the drive downward: `C:\Users\Meera\Documents\School\Project.docx`. Windows uses **backslashes (\\)**; Linux and macOS use **forward slashes (/)**.
4. **File-naming rules (Windows):** these characters are **not allowed** in a filename — `\ / : * ? " < > |`. Names cannot be blank and are not case-sensitive on Windows.
5. **The Recycle Bin / Trash** holds deleted files so they can be restored. Files deleted with **Shift + Delete**, or from a pen drive, **bypass the Recycle Bin and are gone at once**.
6. **Compression (zipping)** shrinks one or many files into a single `.zip` archive — useful for emailing several files together.

**Rules — the core operations**

| Task | How |
|---|---|
| **Create a folder** | Right-click empty space → New → Folder → type the name → Enter |
| **Rename** | Click the file, press **F2**, type the new name, Enter |
| **Copy** | Ctrl + C, go to the destination, Ctrl + V |
| **Move** | Ctrl + **X**, go to the destination, Ctrl + V *(or drag within the same drive)* |
| **Select several in a row** | Click the first, hold **Shift**, click the last |
| **Select several scattered** | Hold **Ctrl** and click each one |
| **Delete** | Delete key → goes to Recycle Bin · **Shift + Delete** → permanent |
| **Restore** | Open Recycle Bin → right-click the file → Restore |
| **Search** | Open File Explorer → type in the search box (use `*` as a wildcard: `*.jpg` finds every JPEG) |
| **Zip** | Select the files → right-click → Send to → Compressed (zipped) folder |

**Good naming and organising practice**

- Name a file for **what it is**, not `New Document (3)`. `Science-Project-Water-Cycle.docx` will still make sense in six months.
- Dates in a filename should run **year-month-day**: `2026-07-26-Report.docx`. This sorts correctly by name; `26-07-2026` does not.
- Use folders in a **hierarchy**: `Documents → School → Class-6 → Science`.
- **Back up** anything important to a second place — a pen drive or cloud storage. **A file that exists in only one place is a file you have not really saved.**

**Worked example**

Organise a jumbled Documents folder containing: `maths hw.docx`, `photo1.jpg`, `photo2.jpg`, `science project.docx`, `song.mp3`, `report card.pdf`.

1. Create three folders: `School`, `Photos`, `Music`.
2. Inside `School`, create `Homework` and `Certificates`.
3. Select `maths hw.docx` and `science project.docx` (click the first, **Ctrl + click** the second) → **Ctrl + X** → open `School\Homework` → **Ctrl + V**.
4. Rename them meaningfully: F2 → `2026-07-Maths-Homework.docx`, `2026-07-Science-Project.docx`.
5. Move `report card.pdf` into `School\Certificates`; rename to `2026-Report-Card.pdf`.
6. Select both photographs (**Shift + click**) and move them to `Photos`.
7. Move `song.mp3` to `Music`.
8. Select the `School` folder → right-click → Send to → Compressed (zipped) folder → copy the resulting `School.zip` to a pen drive as a backup.

Final path of the first file: `C:\Users\Meera\Documents\School\Homework\2026-07-Maths-Homework.docx`

**Common errors**

| Error | Correction |
|---|---|
| Changing the extension while renaming (`.docx` → `.doc x`) | Rename only the part **before** the dot |
| Using `/` or `:` in a filename | Those characters are forbidden — use hyphens |
| Expecting a Shift + Delete file in the Recycle Bin | Shift + Delete is **permanent** |
| Assuming a pen-drive deletion can be undone | Pen-drive deletions bypass the Recycle Bin |
| Keeping every file loose on the Desktop | Build a folder hierarchy |
| Keeping the only copy of important work in one place | Always keep a **second copy** |
| Writing dates as `26-07-2026` in filenames | Use `2026-07-26` so files sort chronologically |

> **🧠 Mnemonic — a filename has two parts**
> **"NAME dot EXTENSION — the name is for you, the extension is for the computer."**
> `Project` **.** `docx`
> *Why it sticks:* it explains why you may freely change one half and must not touch the other.

> **🧠 Mnemonic — multi-selecting files**
> **"SHIFT for a Sequence, CTRL for a Collection."**
> Shift = a continuous run · Ctrl = scattered picks
> *Why it sticks:* S with S, C with C.

> **🧠 Mnemonic — safe file habits**
> **"NOSY"** — **N**ame it meaningfully, **O**rganise it into folders, **S**ave often, **Y**ear-first dates
> *Why it sticks:* be NOSY about your own files and you will never lose one.

> **🧠 Mnemonic — the backup rule**
> **"One copy is no copy."**
> *Why it sticks:* the single most useful sentence in file management — a file in one place is one accident from gone.

---

# Unit 2 — Word Processing

## 2.1 The Word Processor and Basic Document Handling

**Definition.** A **word processor** is application software used to create, edit, format, store and print text documents. Examples: **Microsoft Word**, **LibreOffice Writer**, **Google Docs**, **WPS Writer**.

**Key facts**

1. A word processor beats a typewriter because the text can be **edited before printing**, **formatted**, **stored, reused and copied**, and **checked for spelling**.
2. **Parts of the window:** title bar, **ribbon** (or menu bar in LibreOffice) with tabs — *Home, Insert, Layout, References, Review, View*; the **ruler**; the **cursor/insertion point**; **scroll bars**; the **status bar** showing page and word count.
3. **Editing vs formatting.** **Editing** changes *what the text says* (inserting, deleting, correcting, moving). **Formatting** changes *how it looks* (font, size, colour, alignment, spacing).
4. **Save vs Save As.** **Save (Ctrl + S)** overwrites the existing file. **Save As (F12)** creates a **new** file, leaving the original untouched — use it to keep an earlier draft.
5. **Word wrap** moves a word automatically to the next line when it will not fit. **You do not press Enter at the end of every line** — only at the end of a paragraph.

**Rules — creating, saving and printing**

| Task | Steps |
|---|---|
| **New document** | File → New, or **Ctrl + N** |
| **Open** | File → Open, or **Ctrl + O** |
| **Save first time** | **Ctrl + S** → choose folder → type filename → choose type → Save |
| **Save a copy** | File → **Save As** → new name or new folder |
| **Save as PDF** | File → Save As / Export → choose **PDF** |
| **Print preview** | **Ctrl + P** shows the preview in modern versions |
| **Print** | Ctrl + P → choose printer, pages, number of copies → Print |
| **Close** | Ctrl + W · **Quit:** Alt + F4 |

**Worked example**

Type and save a one-page letter, then keep both a draft and a final version.

1. **Ctrl + N** for a new document.
2. Type the letter. Press **Enter only at the end of each paragraph** — word wrap handles the rest.
3. **Ctrl + S** → navigate to `Documents\School` → filename `2026-07-26-Leave-Letter-Draft` → Save.
4. Correct and improve the text.
5. **File → Save As** → filename `2026-07-26-Leave-Letter-Final` → Save. *The draft still exists separately.*
6. **File → Save As → PDF** so the layout cannot shift on another computer.
7. **Ctrl + P** → check the preview → Print.

**Common errors**

| Error | Correction |
|---|---|
| Pressing Enter at the end of every line | Let **word wrap** do it; Enter ends a **paragraph** |
| Using **Save** when you meant **Save As** | Save **overwrites**; Save As makes a new file |
| Not saving until the end of the session | **Ctrl + S every few minutes** — power cuts do not warn you |
| Using the spacebar to indent or centre text | Use **Tab**, indents, or the **centre** button |
| Confusing editing with formatting in a written answer | Editing = content; formatting = appearance |
| Printing without a preview | Always preview — it catches stray blank pages |

> **🧠 Mnemonic — Save vs Save As**
> **"Save replaces. Save As creates."**
> *Why it sticks:* the extra word "As" gives you an extra file.

> **🧠 Mnemonic — editing vs formatting**
> **"Editing changes the WORDS. Formatting changes the LOOK."**
> *Why it sticks:* two nouns, two jobs — the commonest one-mark question in the unit.

> **🧠 Mnemonic — the save habit**
> **"Ctrl + S is cheaper than typing it twice."**
> *Why it sticks:* every learner discovers this the hard way once.

---

## 2.2 Editing and Formatting Text

**Definition.** **Formatting** is the application of appearance settings to text, paragraphs and pages, so that a document is easy and pleasant to read.

**Key facts — the three levels of formatting**

| Level | Controls | Where |
|---|---|---|
| **Character** | font, size, bold, italic, underline, colour, highlight, superscript, subscript, case | Home tab → Font group |
| **Paragraph** | alignment, line spacing, indents, bullets and numbering, borders and shading | Home tab → Paragraph group |
| **Page** | margins, orientation, paper size, columns, header and footer, page numbers, watermark | Layout / Insert tabs |

**Key formatting facts**

1. **Font** is the design of the letters (*Times New Roman, Arial, Calibri, Mangal* for Devanagari). **Font size** is measured in **points**; 12 pt is standard for body text.
2. **Serif fonts** (Times New Roman) have small strokes on the letter ends and read well on paper; **sans-serif fonts** (Arial, Calibri) do not, and read well on screen.
3. **The four alignments:** **Left** (ragged right edge — normal for letters), **Centre** (headings, titles), **Right** (dates, addresses), **Justify** (both edges straight — newspapers and formal documents).
4. **Line spacing** — single, 1.5, or double. Double spacing leaves room for corrections.
5. **Find and Replace (Ctrl + H)** changes every occurrence of a word in one action.
6. **Spelling and grammar check (F7)** underlines suspected errors — **red** for spelling, **blue or green** for grammar. It is an assistant, not an authority: it cannot tell *their* from *there*, because both are correctly spelt words.

**Rules — the formatting shortcuts**

| Shortcut | Does |
|---|---|
| **Ctrl + B** | **Bold** |
| **Ctrl + I** | *Italic* |
| **Ctrl + U** | <u>Underline</u> |
| **Ctrl + L / E / R / J** | Align **L**eft / c**E**ntre / **R**ight / **J**ustify |
| **Ctrl + ] / [** | Increase / decrease font size |
| **Ctrl + Shift + C / V** | Copy / paste **formatting** (Format Painter) |
| **Ctrl + H** | Find and Replace |
| **Ctrl + Enter** | Insert a **page break** |
| **Ctrl + Home / End** | Jump to start / end of the document |
| **F7** | Spelling and grammar check |

**Inserting objects:** Insert tab → **Table** (rows × columns), **Picture**, **Shape**, **Symbol** (for ₹, ©, °, ±), **Header & Footer**, **Page Number**, **Hyperlink (Ctrl + K)**.

**Worked example**

Format a one-page essay to a standard school specification.

| Requirement | Action |
|---|---|
| Title centred, 16 pt, bold | Select the title → **Ctrl + E** → size 16 → **Ctrl + B** |
| Body in Times New Roman 12 pt | Select the body (**Ctrl + A** then re-select if needed) → font Times New Roman → size 12 |
| Body justified | **Ctrl + J** |
| 1.5 line spacing | Home → Line Spacing → 1.5 |
| Every paragraph indented | Select all → drag the first-line indent marker on the ruler to 1 cm |
| Key term in bold throughout | **Ctrl + H** → Find *photosynthesis* → Replace with the same word → Format → Bold → Replace All |
| Page number at the bottom centre | Insert → Page Number → Bottom of page → Plain centre |
| Your name in the header | Insert → Header → type the name |
| Two-column layout for the last section | Select the section → Layout → Columns → Two |
| Save as PDF | File → Save As → PDF |

**Common errors**

| Error | Correction |
|---|---|
| Formatting before selecting the text | **Select first, then format** — nothing happens otherwise |
| Pressing the spacebar many times to centre a heading | Use **Ctrl + E** |
| Using Enter repeatedly to reach a new page | Use **Ctrl + Enter** (page break) — otherwise editing shifts everything |
| Trusting the spell-checker completely | It cannot catch *there/their*, *from/form*, *its/it's* |
| Mixing five fonts in one document | Two at most: one for headings, one for the body |
| Typing the page number by hand on each page | Insert → Page Number does it automatically |

> **🧠 Mnemonic — the three levels of formatting**
> **CPP** — **C**haracter, **P**aragraph, **P**age
> *(Character = one letter or word · Paragraph = a block · Page = the whole sheet.)*
> *Why it sticks:* smallest to largest, and every formatting question fits one of the three.

> **🧠 Mnemonic — the four alignments**
> **"Left for Letters, Centre for Captions, Right for Rupees-and-dates, Justify for Journals."**
> *Why it sticks:* each alignment is paired with a matching-letter use.

> **🧠 Mnemonic — the format shortcuts**
> **BIU** — **B**old, **I**talic, **U**nderline = **Ctrl + B, I, U**
> *Why it sticks:* the letter *is* the first letter of the effect. This is the one shortcut family that never needs looking up.

> **🧠 Mnemonic — serif vs sans-serif**
> **"Sans means without — sans-serif has no feet."**
> *Why it sticks:* *sans* is French for *without*, and the little strokes look like feet on the letters.

> **🧠 Mnemonic — the golden rule of formatting**
> **"SELECT, then EFFECT."**
> *Why it sticks:* the single commonest reason a formatting command "does not work".

---

# Unit 3 — Introduction to Spreadsheets and Presentations

## 3.1 Spreadsheet Basics — Rows, Columns, Cells and Data Entry

**Definition.** A **spreadsheet** is application software that arranges data in a grid of **rows** and **columns** so it can be calculated, sorted, analysed and charted automatically. Examples: **Microsoft Excel**, **LibreOffice Calc**, **Google Sheets**.

**Key facts**

1. **Column** — runs **vertically**, labelled with **letters** (A, B, C … Z, AA, AB …).
   **Row** — runs **horizontally**, labelled with **numbers** (1, 2, 3 …).
   **Cell** — the box where a row and a column meet.
2. **Cell address (reference)** = **column letter + row number**, in that order: **B5** is column B, row 5. Never *5B*.
3. The **active cell** is the one currently selected, outlined in bold; its address shows in the **Name Box** at the top left.
4. A **range** is a rectangular block, written **first cell : last cell** — `B2:B10` is a column strip; `A1:D5` is a block of 20 cells.
5. A **worksheet** is one grid; a **workbook** is the file, holding one or more worksheets on tabs at the bottom.
6. **Types of data in a cell:**
   - **Label / text** — words. Aligns **left** by default.
   - **Value / number** — figures, dates, currency. Aligns **right** by default.
   - **Formula** — begins with **=** and produces a calculated result.
7. **Why a spreadsheet and not a calculator?** Change one input and **every dependent result updates automatically**. This is called *recalculation*, and it is the whole point of the tool.

**Rules — moving and entering**

| Key | Does |
|---|---|
| **Arrow keys** | Move one cell |
| **Enter** | Confirm and move **down** |
| **Tab** | Confirm and move **right** |
| **Ctrl + Home** | Jump to **A1** |
| **Ctrl + End** | Jump to the last used cell |
| **F2** | Edit inside the active cell |
| **Ctrl + ;** | Insert today's date |
| **Alt + Enter** | New line **inside** a cell |
| **Ctrl + Arrow** | Jump to the edge of the filled block |

**Formatting a spreadsheet:** column width (drag the border, or double-click to auto-fit), **Merge & Centre** for a title across several columns, **Wrap Text**, **borders**, **currency ₹ / percentage / decimal-place** number formats, and **Freeze Panes** so the heading row stays visible while you scroll.

**Worked example**

Build a marks sheet.

|  | **A** | **B** | **C** | **D** | **E** | **F** |
|---|---|---|---|---|---|---|
| **1** | Roll No | Name | Hindi | English | Maths | Total |
| **2** | 1 | Meera | 78 | 85 | 92 | |
| **3** | 2 | Arun | 65 | 70 | 58 | |
| **4** | 3 | Sara | 88 | 91 | 79 | |

1. Type the headings across **A1:F1**.
2. Enter the data. Notice the names align **left** (text) and the marks align **right** (numbers) — that is how you can tell, at a glance, whether a number was accidentally typed as text.
3. Select **A1:F1** → **Ctrl + B** → fill colour → the heading row now stands out.
4. View → **Freeze Panes → Freeze Top Row** so the headings stay put.
5. Select **A1:F4** → Home → Borders → All Borders.

Cell **C3** contains **65** — column C, row 3, Arun's Hindi marks. The range of all marks is **C2:E4**.

**Common errors**

| Error | Correction |
|---|---|
| Writing a cell address as *5B* | Always **letter first**: **B5** |
| Confusing rows and columns | **Rows run across; columns come down** |
| Typing numbers with spaces or commas (`1 200`) | Enter `1200` and apply a **number format** for the comma |
| Leaving blank rows in the middle of a data table | Blank rows break sorting and range selection |
| Confusing worksheet and workbook | Workbook = the **file**; worksheet = one **sheet** inside it |
| Typing a total by hand instead of using a formula | Then it will not update when a mark changes |

> **🧠 Mnemonic — rows vs columns**
> **"Rows run Across the Road. Columns Climb like pillars."**
> *Why it sticks:* a road is horizontal; a column in a temple is vertical.

> **🧠 Mnemonic — cell address order**
> **"Letter before Number — like a bus route: B5, not 5B."**
> *Why it sticks:* the column letter is the street, the row number is the house.

> **🧠 Mnemonic — spotting a text-vs-number mistake**
> **"Text goes Left, Numbers go Right."**
> *Why it sticks:* if a number sits on the left, the cell is holding it as text and no formula will add it.

---

## 3.2 Formulas, Functions and Charts

**Definition.** A **formula** is an instruction typed into a cell, beginning with **=**, that calculates a result. A **function** is a ready-made formula built into the program, called by its name — `SUM`, `AVERAGE`, `MAX`.

**Key facts**

1. **Every formula begins with `=`.** Without it, the entry is stored as plain text and never calculates.
2. **Arithmetic operators:** `+` add, `-` subtract, `*` multiply, `/` divide, `^` power, `%` percent.
3. **Order of operations** follows **BODMAS**: Brackets, Orders (powers), Division, Multiplication, Addition, Subtraction. `=2+3*4` gives **14**, not 20. `=(2+3)*4` gives **20**.
4. **Essential functions:**

| Function | Does | Example |
|---|---|---|
| `=SUM(C2:E2)` | Adds a range | Total of three subjects |
| `=AVERAGE(C2:E2)` | Arithmetic mean | Average marks |
| `=MAX(F2:F4)` | Largest value | Highest total in the class |
| `=MIN(F2:F4)` | Smallest value | Lowest total |
| `=COUNT(C2:C4)` | Counts cells holding **numbers** | How many marks entered |
| `=COUNTA(B2:B4)` | Counts **non-empty** cells | How many names entered |
| `=ROUND(G2,2)` | Rounds to 2 decimal places | Tidy percentages |
| `=IF(F2>=150,"Pass","Fail")` | Tests a condition | Result column |
| `=TODAY()` | Today's date | Auto-updating date |

5. **Relative vs absolute references.** Copy `=A1+B1` down one row and it becomes `=A2+B2` — the reference is **relative** and adjusts. Put **$** signs in — `=$A$1` — and it is **absolute**: it will not move, however far you copy it. Use absolute for a fixed value such as a tax rate or a maximum-marks cell sitting in one place.
6. **Common error messages:**

| Error | Meaning |
|---|---|
| `#DIV/0!` | Divided by zero or by an empty cell |
| `#NAME?` | The function name is misspelt |
| `#VALUE!` | Text where a number was expected |
| `#REF!` | The referenced cell was deleted |
| `#####` | The column is too narrow — widen it; the value is fine |

7. **Charts** turn numbers into a picture. Choose by purpose:
   - **Column / bar chart** — compare separate categories.
   - **Line chart** — show change over time.
   - **Pie chart** — show parts of a single whole (the slices must add to 100 %).
   - Every chart needs a **title, axis labels** and, where more than one series is plotted, a **legend**.

**Rules — writing a formula**

> 1. Click the cell where the answer should appear.
> 2. Type **=**.
> 3. Type the function name and an opening bracket, or click the first cell.
> 4. Select the range with the mouse, or type it.
> 5. Close the bracket and press **Enter**.
> 6. Use **AutoFill** — drag the small square at the bottom-right corner of the cell — to copy the formula down a column.

**Worked example**

Continuing the marks sheet:

1. **Total.** Click **F2** → type `=SUM(C2:E2)` → Enter → shows **255**.
   Drag the fill handle from F2 down to F4. F3 becomes `=SUM(C3:E3)` = **193**; F4 becomes `=SUM(C4:E4)` = **258**.
2. **Percentage in column G,** out of 300. Put the maximum, 300, in cell **I1**.
   In **G2**: `=F2/$I$1*100` → **85** (to whole numbers).
   The `$I$1` is **absolute**, so when you drag down, G3 stays pointed at I1 and does not slide to I2 (which is empty and would produce `#DIV/0!`).
3. **Result in column H.** `=IF(G2>=33,"Pass","Fail")` → **Pass**.
4. **Class statistics.**
   - Highest total: `=MAX(F2:F4)` → **258**
   - Lowest total: `=MIN(F2:F4)` → **193**
   - Class average: `=AVERAGE(F2:F4)` → 235.33
   - Rounded: `=ROUND(AVERAGE(F2:F4),2)` → **235.33**
   - Number of students: `=COUNTA(B2:B4)` → **3**
5. **Chart.** Select **B1:B4** and **F1:F4** (Ctrl + drag for the second block) → Insert → Column Chart → add the title *"Class 6 — Total Marks"*, label the x-axis *Student* and the y-axis *Marks*.

Now change Arun's Maths mark from 58 to 78. His total, his percentage, the class average, the minimum and the chart **all update instantly**. That single behaviour is why the sheet was worth building.

**Common errors**

| Error | Correction |
|---|---|
| Forgetting the `=` | The cell shows the text `SUM(C2:E2)` and calculates nothing |
| `=SUM(C2+E2)` when the range was meant | Use `=SUM(C2:E2)` — a **colon** for a range, a comma for a list |
| Copying a formula and getting `#DIV/0!` | The divisor reference slid — make it **absolute** with `$` |
| Panicking at `#####` | Nothing is wrong — **widen the column** |
| A pie chart whose slices do not make a whole | Pie charts are for **parts of one total** only |
| A chart with no axis labels | Title + axis labels + legend, every time |
| `=AVRAGE(...)` returning `#NAME?` | Check the function's spelling |

> **🧠 Mnemonic — every formula starts the same way**
> **"No equals, no answer."**
> *Why it sticks:* the single most common spreadsheet mistake, in four words.

> **🧠 Mnemonic — order of operations**
> **BODMAS** — **B**rackets, **O**rders (powers), **D**ivision, **M**ultiplication, **A**ddition, **S**ubtraction
> *Why it sticks:* the standard mathematics mnemonic; spreadsheets obey exactly the same rule, so there is nothing new to learn.

> **🧠 Mnemonic — relative vs absolute reference**
> **"The dollar sign nails it down."**
> `A1` slides when copied · `$A$1` stays put
> *Why it sticks:* picture a nail (**$**) hammered through the reference into the sheet.

> **🧠 Mnemonic — colon vs comma in a range**
> **"Colon = Continuous (C2:E2 means every cell between). Comma = Chosen few (C2,E2 means just those two)."**
> *Why it sticks:* both begin with C, and the difference is *all* versus *only these*.

> **🧠 Mnemonic — choosing a chart**
> **"Bars Compare, Lines show Change, Pies show Parts."**
> *Why it sticks:* three chart types, three purposes, three matching sounds.

> **🧠 Mnemonic — what every chart needs**
> **TALL** — **T**itle, **A**xis labels, **L**egend, **L**ogical scale
> *Why it sticks:* a chart missing any of these does not stand TALL.

---

## 3.3 Presentation Basics

**Definition.** **Presentation software** creates a sequence of **slides** — screens combining text, images, charts and animation — shown one after another to support a talk. Examples: **Microsoft PowerPoint**, **LibreOffice Impress**, **Google Slides**.

**Key facts**

1. A **slide** is one screen; the whole file is a **presentation** (`.pptx` / `.odp`).
2. **Views:** **Normal** (edit one slide), **Slide Sorter** (see all slides as thumbnails and reorder them), **Notes Page** (speaker's notes, seen by you and not the audience), **Reading / Slide Show** (full screen for the audience).
3. **Layouts** are ready-made arrangements of placeholders: *Title Slide, Title and Content, Two Content, Comparison, Picture with Caption, Blank*.
4. A **slide master** holds the design — font, colour, logo, background — for every slide at once. Change the master and every slide changes. This is how a deck stays consistent.
5. **Transition vs animation** — the distinction examiners test:
   - A **transition** is the effect **between two slides** (fade, wipe, push).
   - An **animation** is the effect **on an object within one slide** (a bullet flying in, a chart building up).
6. **Slide show controls:** **F5** starts from the beginning; **Shift + F5** from the current slide; **Esc** ends it; arrow keys, spacebar or a click advance; **B** blanks the screen to black so the audience looks at you instead.

**Rules — designing a slide that works**

- **The 6 × 6 guideline:** at most **six bullet points** on a slide and about **six words** to a bullet. Slides carry the headlines; *you* supply the sentences.
- **Font size 24 pt minimum** for body text, 36–44 pt for titles — anything smaller cannot be read from the back of a room.
- **High contrast:** dark text on a light background, or light text on a dark one. Never a mid-tone on a mid-tone.
- **One idea per slide.**
- **Images should mean something.** Decoration for its own sake competes with your words.
- **Use the same transition throughout,** or none at all. A different effect on every slide reads as noise.
- **Number your slides** and keep the deck short: roughly **one slide per minute** of talking.

**Worked example**

Build a five-slide presentation on *Save Water*.

| Slide | Layout | Content |
|---|---|---|
| **1** | Title Slide | **Save Water, Save Life** · *Meera Sharma, Class VI-B* |
| **2** | Title and Content | **Why Water Matters** — four bullets: drinking · farming · industry · hygiene. One photograph of a river. |
| **3** | Title and Content + chart | **Where Our Water Goes** — a pie chart pasted from the spreadsheet, with a legend |
| **4** | Two Content | **The Problem \| The Solution** — three bullets each side |
| **5** | Title Slide | **Every Drop Counts** · *Thank you* |

Then:

1. **Design tab → Theme** → pick one theme for the whole deck.
2. **View → Slide Master** → set the title font to 40 pt and the body to 28 pt once; all five slides follow.
3. **Insert → Header & Footer → Slide number** → Apply to All.
4. **Transitions → Fade → Apply to All.** One effect, used consistently.
5. On slide 2, **Animations → Appear → On Click** so the bullets arrive one at a time as you speak to each.
6. **View → Notes Page** → write what you will actually say. The audience never sees it.
7. **Slide Sorter view** → check the order; drag slide 4 before slide 3 if the argument reads better that way.
8. **F5** → rehearse the whole thing aloud, with a clock.
9. Save as `.pptx`, and **also export to PDF** as a backup in case the venue's software differs.

**Common errors**

| Error | Correction |
|---|---|
| Whole paragraphs pasted onto a slide | **6 × 6** — the slide is a cue card, not a script |
| Reading the slides aloud, word for word | The audience can read; **add** to what is on screen |
| A different transition on every slide | One transition, applied to all |
| 12 pt text | **24 pt minimum** for body text |
| Light grey text on a white background | High contrast, always |
| Confusing transition with animation | Transition = **between** slides; animation = **within** a slide |
| Forty slides for a five-minute talk | About **one slide per minute** |
| Formatting each slide by hand | Use the **Slide Master** once |

> **🧠 Mnemonic — slide design rule**
> **6 × 6** — at most **six bullets** per slide, about **six words** per bullet
> *Why it sticks:* two sixes, one rule, and it prevents the single most common mistake in the unit.

> **🧠 Mnemonic — transition vs animation**
> **"Transition Travels between slides. Animation Acts within one."**
> *Why it sticks:* T for Travel and *between*; A for Act and *within*.

> **🧠 Mnemonic — slide show keys**
> **"F5 to Fly, Esc to Exit, B for Blank."**
> *Why it sticks:* three keys carry a whole presentation.

> **🧠 Mnemonic — what makes a slide readable**
> **CLIP** — **C**ontrast high, **L**arge text (24 pt+), **I**mages that mean something, **P**oints not paragraphs
> *Why it sticks:* CLIP your content short and the slide works.

---

# Unit 4 — Internet Basics, Email and Digital Safety

## 4.1 The Internet and the World Wide Web

**Definition.** The **Internet** is a global network of interconnected computer networks. The **World Wide Web (WWW)** is one *service* running on the Internet: a collection of linked documents called web pages, viewed through a browser.

> **The Internet is the road network; the Web is the traffic on it.** Email, video calls and file transfer also use the Internet without being part of the Web.

**Key facts**

1. **Browser** — software for viewing web pages: Chrome, Firefox, Edge, Safari, Opera.
2. **Search engine** — a website that finds other websites: Google, Bing, DuckDuckGo. *A search engine is a website you visit **in** a browser; the two are not the same thing.*
3. **URL (Uniform Resource Locator)** — a web address. In `https://www.nios.ac.in/index.html`:

| Part | Meaning |
|---|---|
| `https` | **Protocol** — HyperText Transfer Protocol **Secure** |
| `www.nios.ac.in` | **Domain name** — the site's address |
| `.ac.in` | **Domain type + country code** — academic, India |
| `/index.html` | **Path** — the specific page on that site |

4. **Domain types:** `.com` commercial · `.org` organisation · `.edu` / `.ac` education · `.gov` / `.nic` government · `.net` network · `.in` India, `.uk` United Kingdom.
5. **HTTP vs HTTPS.** The **S is for Secure** — data between you and the site is encrypted. **Never type a password, a card number or an OTP into a page that is not HTTPS.** The browser shows a padlock for HTTPS.
6. **ISP (Internet Service Provider)** — the company that connects you: BSNL, Jio, Airtel, a local cable operator.
7. **IP address** — the numeric address of a device on the network (e.g. 192.168.1.1). **DNS (Domain Name System)** translates a name people can remember into the number machines use.
8. **Download** = bringing a file from the Internet to your device. **Upload** = sending one from your device to the Internet.
9. **Uses of the Internet:** communication, information, education (online classes, DIKSHA, SWAYAM, NIOS's own portal), e-governance (Aadhaar, PAN, railway booking, DigiLocker), banking and payments (UPI), commerce, entertainment.

**Rules — searching effectively**

| Technique | Effect |
|---|---|
| `"water cycle"` in quotation marks | Finds that **exact phrase**, not the two words scattered |
| `water cycle -ocean` | **Excludes** pages containing *ocean* |
| `site:nios.ac.in syllabus` | Searches **only** that website |
| `filetype:pdf class 6 science` | Returns only **PDF** files |
| `define: photosynthesis` | Returns a definition |
| `2020..2026 report` | Restricts to a **number range**, useful for years |

**Evaluating what you find:**

- **Who** publishes the page? A government or university site (`.gov.in`, `.nic.in`, `.ac.in`, `.edu`) is more reliable than an anonymous blog.
- **When** was it updated? An out-of-date page can be worse than none.
- **Can you confirm it elsewhere?** Two independent sources beat one.
- **Does it cite its sources?** A page with no sources is an opinion.
- **Anyone can edit some sites.** Use them to find leads, then verify at the original source.

**Worked example**

Find the official NIOS Open Basic Education page and check that it is genuine.

1. Open the browser, go to a search engine and type: `site:nios.ac.in open basic education`
2. Among the results, look at the URL **before clicking**. `https://www.nios.ac.in/departmentsunits/academic/open-basic-education-(obe).aspx` is on the real domain.
3. Reject `nios-official-results.xyz` or `niosresult.co.in` — the domain is not `nios.ac.in`, so it is not NIOS however official the words look.
4. Check for **https** and the padlock.
5. Bookmark it: **Ctrl + D**.
6. To keep a copy: **Ctrl + P → Save as PDF**.

**Common errors**

| Error | Correction |
|---|---|
| Using "Internet" and "Web" interchangeably | The Web is **one service** running on the Internet |
| Calling Google a browser | Google is a **search engine**; Chrome is the browser |
| Typing a password on an `http://` page | Only ever on **https://**, with the padlock |
| Trusting the first search result automatically | The top result may be an advertisement or an imitation |
| Judging a site by how official its **name** sounds | Judge by the **domain**: `nios.ac.in` is NIOS; `nios-results.xyz` is not |
| Copying from a website into an assignment as your own | That is **plagiarism** — quote, cite, and write in your own words |

> **🧠 Mnemonic — Internet vs Web**
> **"The Internet is the ROAD. The Web is the TRAFFIC."**
> *Why it sticks:* email and video calls also use the road without being the traffic you see in a browser.

> **🧠 Mnemonic — the S in HTTPS**
> **"S is for Secure — no S, no secrets."**
> *Why it sticks:* one letter decides whether a password is safe to type.

> **🧠 Mnemonic — parts of a URL**
> **PDP** — **P**rotocol, **D**omain, **P**ath
> `https://` + `www.nios.ac.in` + `/index.html`
> *Why it sticks:* left to right, exactly as the address is written.

> **🧠 Mnemonic — evaluating a website**
> **CRAP** — **C**urrency (how recent), **R**eliability (sources cited), **A**uthority (who publishes it), **P**urpose (to inform or to sell)
> *Why it sticks:* the four questions tell you whether the page is exactly that.

---

## 4.2 Email

**Definition.** **Email (electronic mail)** is a method of exchanging digital messages, with optional attached files, between people over the Internet.

**Key facts**

1. **Structure of an email address:** `meera.sharma@gmail.com`

| Part | Name |
|---|---|
| `meera.sharma` | **Username** — chosen by the user, must be unique on that service |
| `@` | "at" — separates the two |
| `gmail.com` | **Domain** — the mail service or organisation |

Email addresses contain **no spaces**, and one `@` only.

2. **The fields of a message:**

| Field | Use |
|---|---|
| **To** | The main recipient |
| **Cc** (carbon copy) | Others who should see it; **all recipients can see these addresses** |
| **Bcc** (blind carbon copy) | Others who should see it, **hidden from everyone else** |
| **Subject** | A short line saying what the mail is about |
| **Body** | The message |
| **Attachment** | A file sent along with the message (📎) |
| **Signature** | Your name and details, added automatically at the end |

3. **Folders:** Inbox (received), Sent, Drafts (started but not sent), Spam/Junk (suspected unwanted mail), Trash/Bin (deleted), Archive.
4. **Reply vs Reply All vs Forward.**
   - **Reply** goes to the sender only.
   - **Reply All** goes to the sender *and* every Cc recipient. Use it deliberately, not by habit.
   - **Forward** sends the message on to somebody new.
5. **Advantages over post:** instant, free, worldwide, keeps a searchable record, attaches files, reaches many people at once, uses no paper.
6. **Attachment limits.** Most services cap an attachment at around **25 MB**. For larger files, upload to cloud storage and send the link instead.

**Rules — email etiquette**

- **Always write a subject line**, and make it specific. *"Leave application — Meera Sharma, Class VI-B, 27–29 July"* beats *"Hi"*.
- **Greet and close properly.** *Respected Sir,* … *Yours sincerely, Meera Sharma.*
- **Keep it short.** One screen if you can.
- **Attach the file before you write "please find attached."** Better still, attach first, then type.
- **Check the recipient before sending.** Autocomplete picks the wrong "Anjali" surprisingly often.
- **Never type in all capitals** — it reads as SHOUTING.
- **Do not send anything you would not want read aloud.** Email is forwardable, permanent and quotable.
- **Bcc a large list** so you do not publish everyone's address to everyone else.

**Worked example — writing a formal email**

> **To:** principal@gsss-kanpur.edu.in
> **Cc:** classteacher6b@gsss-kanpur.edu.in
> **Subject:** Leave application — Meera Sharma, Class VI-B, 27–29 July 2026
>
> Respected Sir,
>
> I am Meera Sharma, a student of Class VI-B, roll number 27.
>
> I have been suffering from a high fever since the night of 24 July. The doctor has advised complete rest for three days, and I shall therefore be unable to attend school from 27 to 29 July 2026. The medical certificate is attached to this message.
>
> I request you kindly to grant me leave for these three days. I shall complete the missed work immediately on my return.
>
> Thank you for your consideration.
>
> Yours sincerely,
> Meera Sharma
> Class VI-B, Roll No. 27
>
> 📎 medical-certificate.pdf (240 KB)

Note: a specific subject line, the class teacher in **Cc** (she needs to know, but the Principal is the one being asked), a clear request, and the attachment named so the recipient knows what it is before opening it.

**Common errors**

| Error | Correction |
|---|---|
| Sending with an empty subject line | Many spam filters bin subject-less mail unread |
| Writing "please find attached" with nothing attached | **Attach first**, then write |
| Hitting **Reply All** on a fifty-person thread | Reply to the sender only unless everyone truly needs it |
| Putting a hundred addresses in **To** | Use **Bcc** — protect people's addresses |
| WRITING ENTIRELY IN CAPITALS | It reads as shouting |
| Casual slang in a formal email | Match the register to the reader |
| Attaching a 90 MB video | Over the limit — send a cloud link |
| Trusting an attachment from an unknown sender | Do not open it. See §4.3 |

> **🧠 Mnemonic — parts of an email address**
> **"USER at DOMAIN"**
> `meera.sharma` **@** `gmail.com`
> *Why it sticks:* the `@` sign literally says "at", so the address reads as a sentence.

> **🧠 Mnemonic — Cc vs Bcc**
> **"Cc = Carbon copy, everyone sees. Bcc = Blind carbon copy, Blind to the others."**
> *Why it sticks:* the extra **B** stands for *blind*, and blind means unseen.

> **🧠 Mnemonic — before you press Send**
> **SARA** — **S**ubject filled in? · **A**ttachment actually attached? · **R**ecipient correct? · **A**udience-appropriate tone?
> *Why it sticks:* four checks, four seconds, and they prevent almost every email embarrassment.

> **🧠 Mnemonic — Reply vs Reply All**
> **"Reply to one, Reply All to the room."**
> *Why it sticks:* picture the whole room turning round when you press the wrong button.

---

## 4.3 Digital Safety, Security and Ethics

**Definition.** **Digital safety (cyber safety)** is the set of practices that protect a user's data, devices, money and personal wellbeing while using digital technology.

**Key facts — the main threats**

| Threat | What it is |
|---|---|
| **Virus** | A program that attaches itself to a file and spreads when that file is opened |
| **Worm** | Self-replicating malware that spreads across a network without any file being opened |
| **Trojan** | Malware disguised as something useful — a "free game", a "speed booster" |
| **Ransomware** | Locks or encrypts your files and demands payment to release them |
| **Spyware / keylogger** | Secretly records what you do or type, including passwords |
| **Adware** | Floods the device with unwanted advertisements |
| **Phishing** | A fake email, message or website impersonating a bank, school or company to trick you into revealing passwords, OTPs or card details |
| **Spam** | Unwanted bulk email |
| **Hacking** | Unauthorised access to a computer, account or network |
| **Identity theft** | Using someone else's personal details to impersonate them |
| **Cyberbullying** | Harassing, threatening or humiliating someone using digital means |

**Rules — password security**

> A strong password has **at least 8 characters** (12 or more is better) and mixes **UPPERCASE**, **lowercase**, **numbers** and **symbols**. It contains no name, no birthday, no dictionary word, and no keyboard run such as `qwerty` or `123456`.

- **Never share a password**, not even with a friend.
- **Use a different password for each important account.** One leak then compromises only one account.
- **Never write passwords on a note stuck to the monitor.**
- **Turn on two-factor authentication (2FA)** where it is offered: something you *know* (the password) plus something you *have* (a code on your phone).
- **Log out** on any shared or public computer, and use a private/incognito window there.

**Rules — spotting a phishing message**

A phishing message usually shows several of these at once:

1. **Urgency and threat** — *"Your account will be closed within 24 hours!"*
2. **A request for a password, PIN, CVV or OTP.** **No genuine bank, school or company ever asks for these.**
3. **A slightly wrong sender address** — `service@sbi-secure-verify.xyz` rather than `@sbi.co.in`.
4. **A link whose visible text and real destination differ** — hover over it and read the status bar before clicking.
5. **Spelling and grammar mistakes** in what claims to be an official notice.
6. **An offer too good to be true** — a lottery you never entered, a refund you never claimed.
7. **An unexpected attachment**, especially `.exe`, `.zip` or a document urging you to "enable macros".

> **The one rule that covers almost all of it: an OTP is called a *One-Time Password* because it is a password. Nobody legitimate will ever ask you for it — not a bank, not a delivery agent, not "customer care", not a friend messaging from a new number.**

**Rules — safe conduct online**

- **Personal information stays private:** full address, phone number, school name, daily timings, Aadhaar number, family financial details, and photographs that reveal any of these.
- **Never agree to meet someone in person** whom you have only met online. Tell a parent or teacher instead.
- **Think before you post.** The Internet does not forget; a deleted post may already have been screenshotted.
- **Adjust privacy settings** so that posts are visible to friends, not to everyone.
- **If someone bullies or threatens you online:** do not reply, **take a screenshot as evidence**, **block** the person, **report** them to the platform, and **tell a trusted adult**. It is not your fault and staying silent helps only the bully.
- **Keep software and antivirus updated.** Most attacks exploit holes that were patched months earlier.
- **Download only from official sources** — the manufacturer's site or an official app store.
- **Be careful on public Wi-Fi.** Do not do banking on it.
- **Back up important files** to a second place.
- **Take screen breaks.** The commonly cited **20-20-20** guideline — every 20 minutes, look at something about 20 feet away for 20 seconds — is a widely used eye-strain reminder. Also keep the screen an arm's length away, sit upright with feet flat, and keep the top of the screen at or just below eye level.

**Digital ethics and the law**

- **Plagiarism** — presenting someone else's work as your own. Quote it, name the source, or write it in your own words.
- **Copyright** — text, images, music and video belong to their creators. Look for material marked *Creative Commons* or *public domain* if you need to reuse it, and credit it either way.
- **Software piracy** — using or copying licensed software without paying for it is illegal. **Free and open-source software** (LibreOffice, Firefox, GIMP, Ubuntu, BOSS) is a legal, free alternative.
- **Netiquette** — courtesy online: no shouting in capitals, no forwarding private messages, no sharing others' photographs without permission, no forwarding a message you have not verified.
- **Digital footprint** — the trail of data you leave behind: posts, searches, purchases, locations. It is far more permanent than most people assume, and future employers and colleges can see much of it.
- **The Information Technology Act, 2000** is India's principal law on cybercrime and electronic commerce; it was substantially amended in 2008. Cybercrimes can be reported at the National Cyber Crime Reporting Portal, **cybercrime.gov.in**, and the national cybercrime helpline number **1930** is widely publicised for reporting financial cyber fraud.

**Worked example — judging a suspicious email**

> **From:** `security-alert@sbi-onlineverify.info`
> **Subject:** URGENT!! Your Account Will Be BLOCKED in 12 Hours
>
> *Dear Costumer, We have detected a unusual activity in you're account. To avoid permanant blocking, kindly verify your details immediatly by clicking the link below and entering your Debit Card number, CVV and OTP.*
>
> *[Verify My Account Now]*

Count the warning signs:

1. **Domain is wrong** — `sbi-onlineverify.info`, not `sbi.co.in`. **This alone settles it.**
2. **Manufactured urgency** — "12 hours", "URGENT", capitals.
3. **Asks for card number, CVV and OTP** — no bank ever does this.
4. **Spelling and grammar** — *Costumer, a unusual, you're, permanant, immediatly*.
5. **Generic greeting** — a real bank uses your name and often the last digits of your account.
6. **A link that must be clicked** rather than an instruction to log in the normal way.

**What to do:** do **not** click, do **not** reply. Mark it as **spam/phishing**, delete it, and — if you are worried the alert might be real — open a new tab and type the bank's address yourself, or telephone the number printed on your passbook or card. Never use the number or link in the suspicious message itself.

**Common errors**

| Error | Correction |
|---|---|
| Sharing an OTP because the caller "sounds official" | An OTP is a password. **Never share it with anyone** |
| Using one password everywhere | One breach then opens every account |
| `Meera@2013` (name + birth year) as a password | Personal details are the first thing an attacker tries |
| Clicking a link in an alarming message to "check if it's real" | Open the site yourself in a new tab instead |
| Thinking antivirus alone makes you safe | Most successful attacks rely on the **user clicking**, not on a software hole |
| Believing a deleted post is gone | Screenshots outlive deletions |
| Meeting an online "friend" alone | Tell a trusted adult; never go alone |
| Copying a Wikipedia paragraph into an assignment | **Plagiarism** — rewrite and cite |
| Downloading a "cracked" or "free full version" of paid software | Illegal, and a classic Trojan carrier. Use open-source instead |
| Replying to a cyberbully | Do not reply — screenshot, block, report, tell an adult |

> **🧠 Mnemonic — a strong password**
> **"8 + ULNS"** — at least **8** characters, mixing **U**ppercase, **L**owercase, **N**umbers, **S**ymbols
> *Why it sticks:* one number and four letters cover the whole rule.

> **🧠 Mnemonic — spotting phishing**
> **"URGENT"**
> **U** — Unexpected sender or wrong domain
> **R** — Requests a password, PIN, CVV or OTP
> **G** — Grammar and spelling mistakes
> **E** — Emotional pressure: threats, deadlines, prizes
> **N** — Named links that go somewhere else (hover and check)
> **T** — Too good to be true
> *Why it sticks:* phishing messages always claim to be **urgent** — so the word that gives them away is the word that catches them.

> **🧠 Mnemonic — the OTP rule**
> **"OTP = Only Tell Person = nobody."**
> *Why it sticks:* the joke is the point — there is no person you should tell.

> **🧠 Mnemonic — responding to cyberbullying**
> **"Don't reply — Screenshot, Block, Report, Tell."**
> *Why it sticks:* four verbs in the order you do them, and the first instruction is what not to do.

> **🧠 Mnemonic — safe online conduct**
> **THINK before you post** — is it **T**rue? **H**elpful? **I**nspiring? **N**ecessary? **K**ind?
> *Why it sticks:* a widely used classroom acronym, and if a post fails two of the five it is probably not worth posting.

> **🧠 Mnemonic — screen-time health**
> **20-20-20** — every **20 minutes**, look **20 feet** away for **20 seconds**
> *Why it sticks:* three twenties, one habit.

> **🧠 Mnemonic — digital footprint**
> **"The Internet has no eraser."**
> *Why it sticks:* it reframes "delete" as what it really is — hiding, not removing.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Four operations of a computer | IPOS | Input, Process, Output, Storage |
| 2 | Characteristics of a computer | SAD-VSA | Speed, Accuracy, Diligence, Versatility, Storage, Automation |
| 3 | Hardware vs software | "If you can kick it, it's hardware" | Physical vs instructions |
| 4 | Wrong input, wrong output | GIGO | Garbage In, Garbage Out |
| 5 | Storage units in order | "Big Kids Make Great Tall Piles" | Byte, KB, MB, GB, TB, PB (×1024 each) |
| 6 | RAM vs ROM | "RAM Rubbed-out At-Midnight; ROM Remains On Machine" | Volatile vs non-volatile |
| 7 | Bit vs byte | "Eight bits make a byte — a byte holds a letter" | 8b = 1B = 1 character |
| 8 | Functions of an OS | "Please Manage Files, Devices, Security and Users" | Process, Memory, File, Device, Security, User interface |
| 9 | Elements of a GUI | WIMP | Windows, Icons, Menus, Pointer |
| 10 | Clipboard shortcuts | Z-X-C-V on the keyboard | Undo, Cut, Copy, Paste — side by side |
| 11 | Shutdown order | "Save, Close, Shut down, Switch off" | Never cut the power on a running machine |
| 12 | Filename structure | "NAME dot EXTENSION" | Name is for you, extension is for the computer |
| 13 | Multi-selecting files | "SHIFT for a Sequence, CTRL for a Collection" | Continuous run vs scattered picks |
| 14 | File habits | NOSY | Name meaningfully, Organise in folders, Save often, Year-first dates |
| 15 | Backup rule | "One copy is no copy" | Always keep a second copy |
| 16 | Save vs Save As | "Save replaces, Save As creates" | Overwrite vs new file |
| 17 | Editing vs formatting | "Editing changes the WORDS, formatting changes the LOOK" | Content vs appearance |
| 18 | The save habit | "Ctrl + S is cheaper than typing it twice" | Save every few minutes |
| 19 | Levels of formatting | CPP | Character, Paragraph, Page |
| 20 | The four alignments | "Left for Letters, Centre for Captions, Right for Rupees, Justify for Journals" | Left, Centre, Right, Justify |
| 21 | Format shortcuts | BIU | Ctrl + B / I / U = Bold, Italic, Underline |
| 22 | Serif vs sans-serif | "Sans means without — no feet" | Strokes on letter ends |
| 23 | Formatting golden rule | "SELECT, then EFFECT" | Nothing formats until text is selected |
| 24 | Rows vs columns | "Rows run Across the Road; Columns Climb" | Horizontal vs vertical |
| 25 | Cell address order | "Letter before Number — B5, not 5B" | Column letter then row number |
| 26 | Text vs number in a cell | "Text goes Left, Numbers go Right" | Default alignment reveals the data type |
| 27 | Starting a formula | "No equals, no answer" | Every formula begins with = |
| 28 | Order of operations | BODMAS | Brackets, Orders, Division, Multiplication, Addition, Subtraction |
| 29 | Absolute reference | "The dollar sign nails it down" | $A$1 does not shift when copied |
| 30 | Range notation | "Colon = Continuous; Comma = Chosen few" | C2:E2 vs C2,E2 |
| 31 | Choosing a chart | "Bars Compare, Lines show Change, Pies show Parts" | Column, line, pie |
| 32 | Chart essentials | TALL | Title, Axis labels, Legend, Logical scale |
| 33 | Slide design rule | 6 × 6 | Six bullets per slide, six words per bullet |
| 34 | Transition vs animation | "Transition Travels between; Animation Acts within" | Between slides vs within one slide |
| 35 | Slide show keys | "F5 to Fly, Esc to Exit, B for Blank" | Start, end, blank the screen |
| 36 | Readable slides | CLIP | Contrast, Large text, Images that mean something, Points not paragraphs |
| 37 | Internet vs Web | "The Internet is the ROAD, the Web is the TRAFFIC" | Network vs one service on it |
| 38 | HTTPS | "S is for Secure — no S, no secrets" | Never enter a password without it |
| 39 | Parts of a URL | PDP | Protocol, Domain, Path |
| 40 | Evaluating a website | CRAP | Currency, Reliability, Authority, Purpose |
| 41 | Email address parts | "USER at DOMAIN" | username @ mail service |
| 42 | Cc vs Bcc | "B is for Blind" | Bcc recipients are hidden from the others |
| 43 | Before pressing Send | SARA | Subject, Attachment, Recipient, Appropriate tone |
| 44 | Reply vs Reply All | "Reply to one, Reply All to the room" | Sender only vs everyone |
| 45 | Strong password | 8 + ULNS | 8+ characters with Uppercase, Lowercase, Numbers, Symbols |
| 46 | Spotting phishing | URGENT | Unexpected sender, Requests secrets, Grammar errors, Emotional pressure, Named links that mislead, Too good to be true |
| 47 | The OTP rule | "OTP = Only Tell Person = nobody" | Never share a one-time password |
| 48 | Cyberbullying response | "Don't reply — Screenshot, Block, Report, Tell" | Evidence, block, report, tell an adult |
| 49 | Safe posting | THINK | True, Helpful, Inspiring, Necessary, Kind |
| 50 | Screen-time health | 20-20-20 | Every 20 minutes, 20 feet away, 20 seconds |
| 51 | Digital footprint | "The Internet has no eraser" | Delete hides; it does not remove |

---

## Sources

- Parent syllabus: `../NIOS_Class-06.md` (NIOS OBE Level C, session 2026-27)
- NIOS Open Basic Education programme page — https://www.nios.ac.in/departmentsunits/academic/open-basic-education-(obe).aspx
- NIOS OBE Self-Learning Material index — https://nios.ac.in/departmentsunits/academic/open-basic-education-(obe)/obeslm.aspx
- National Cyber Crime Reporting Portal (Ministry of Home Affairs, Government of India) — https://cybercrime.gov.in
- The Information Technology Act, 2000 and the Information Technology (Amendment) Act, 2008 — India Code, https://www.indiacode.nic.in
- Computer-fundamentals, office-application and cyber-safety content here is standard upper-primary material consistent with the NCERT/CBSE Classes 6–8 computer-education framework, to which the NIOS OBE Level C scope is aligned.

> ⚠️ **Unverified** — (i) NIOS Level C subject codes and unit-wise mark weightages are not published publicly and are therefore omitted rather than guessed. (ii) **Software versions and menu paths change.** Ribbon tab names, menu locations and default attachment size limits (the ~25 MB figure quoted for common webmail services) reflect widely used current versions and should be checked against the software actually installed at your study centre. (iii) The **20-20-20 screen-break guideline** is a widely circulated eye-strain rule of thumb rather than a formally legislated standard. (iv) The cyber-fraud helpline number **1930** and the portal **cybercrime.gov.in** are as publicised by the Ministry of Home Affairs; helpline numbers should be re-confirmed before being relied on in an emergency. Storage-unit conversions, keyboard shortcuts and spreadsheet function syntax given here are standard and were not inferred from unverified NIOS material.

**Last written:** 2026-07-26.
