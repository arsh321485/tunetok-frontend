---
notes_for: school|MN|Class-05
board: BSEM / SCERT Manipur
level: Class 5 (Upper Primary)
subject: Computer Science (optional)
textbook: Not prescribed by BSEM — school-chosen (see Sources)
session: 2026-27
strands_covered: 9
mnemonic_count: 31
last_written: 2026-09-28
---

# Manipur (BSEM / SCERT) Class 5 — Computer Science: Complete Study Notes
*Based on the syllabus in `../MN_Class-05.md`, §3.7 · Optional subject, offered where the school has the infrastructure*

## How to use these notes

The parent syllabus lists nine areas of scope for Class 5 Computer Science. Each one gets its own `##` section below, in the order the syllabus names them. Every section carries a **Definition → Key facts → Rules → Worked example → Common errors → Mnemonic** block. All sixteen mnemonics are collected in the **§ Mnemonics Master List** at the end so they can be revised on their own.

> ⚠️ **Unverified — the prescribed textbook.** The parent syllabus records that BSEM confirms only that Computer Science **may** be offered where infrastructure permits; whether BSEM prescribes a Class 5 Computer Science textbook could not be established. These notes therefore teach the **generally accepted Class 5 computer-literacy content** for the nine scope areas the syllabus names, not the contents of a named state book. Chapter numbers and book-specific terminology are deliberately not asserted.

---

## Unit 1 — Parts of a computer and their functions

### 1.1 What a computer is

**Definition.** A **computer** is an electronic machine that accepts **data**, processes it according to a set of **instructions** (a program), stores the result, and gives out **information**.

**Key facts**

1. **Data** is raw material — the marks 45, 62, 88. **Information** is processed, meaningful output — "the average mark is 65".
2. A computer works in a fixed cycle: **Input → Process → Store → Output**. This is called the **IPO cycle** (with storage, **IPSO**).
3. A computer has no mind of its own. It does exactly what its instructions say — nothing more, nothing less. This is why a wrong instruction gives a wrong answer even though the machine is working perfectly.
4. Qualities of a computer: **speed**, **accuracy**, **storage**, **diligence** (it never gets tired or bored), **versatility** (it can do many kinds of work).
5. Limitations: it has **no intelligence of its own**, **no feelings**, and **cannot decide** what is right or wrong.

**Rules**

> **Input → Process → Output.**
> Data goes in through an input device, the CPU processes it, the answer comes out through an output device. Anything kept for later goes into storage.

**Worked example**

You type `25 + 17` into a calculator app and press Enter.

| Stage | What happens | Device |
|---|---|---|
| Input | the numbers and the `+` sign go in | keyboard |
| Process | the CPU adds them | CPU |
| Output | `42` appears | monitor |
| Storage | the file is saved as `sum.txt` | hard disk / SSD |

**Common errors**

- Saying data and information mean the same thing. They do not — information is data *after* processing.
- Calling the monitor "the computer". The monitor is only the output part; the computer is the whole system.

> **🧠 Mnemonic — the computer's working cycle**
> **IPSO**
> I — **I**nput
> P — **P**rocess
> S — **S**tore
> O — **O**utput
> *Why it sticks:* "ipso facto" means "by the fact itself" — and this *is* the basic fact of every computer.

> **🧠 Mnemonic — qualities of a computer**
> **"SAS-DV" — "Speed Aur Sachchai, Diligence Versatility"**
> S — **S**peed
> A — **A**ccuracy
> S — **S**torage
> D — **D**iligence (never tires)
> V — **V**ersatility
> *Why it sticks:* the Hindi "aur sachchai" (and truthfulness) sits inside the acronym and names accuracy twice over.

### 1.2 The main parts and what each does

**Definition.** The **CPU (Central Processing Unit)** is the part that does the actual processing; it is called the **brain of the computer**.

**Key facts**

1. The CPU has three functional parts:
   - **ALU (Arithmetic and Logic Unit)** — does the calculations (+, −, ×, ÷) and the comparisons (bigger, smaller, equal).
   - **CU (Control Unit)** — directs all the other parts; it decides *when* each thing happens.
   - **MU (Memory Unit)** — holds the data currently being worked on.
2. **Monitor** — the screen; shows output. Also called the **VDU (Visual Display Unit)**.
3. **Keyboard** — the main typing input device.
4. **Mouse** — the pointing input device.
5. **CPU cabinet / system unit** — the box that houses the CPU, memory and disks. The cabinet is *not* the CPU; the CPU is a small chip inside it.
6. **UPS (Uninterruptible Power Supply)** — a battery box that keeps the computer running for a few minutes if the mains power fails, so work can be saved. In a state with frequent power interruptions this is the single most useful accessory.
7. **Hardware** — the parts you can touch (monitor, keyboard, printer). **Software** — the programs you cannot touch (Paint, a word processor, the operating system).

**Rules**

> Hardware without software is a dead box; software without hardware is only an idea. **Both are needed.**

**Worked example**

Classify each item as hardware or software:

| Item | Hardware / Software | Reason |
|---|---|---|
| Mouse | Hardware | it can be touched |
| MS Paint | Software | it is a program |
| Printer | Hardware | a physical device |
| Windows | Software | it is the operating system |
| Speaker | Hardware | a physical output device |

**Common errors**

- Calling the system-unit cabinet "the CPU". The cabinet *contains* the CPU.
- Thinking the monitor stores your work. It does not — storage is the hard disk or SSD.

> **🧠 Mnemonic — the three parts of the CPU**
> **"A-C-M" — "ALU Counts, Control Manages, Memory Minds"**
> A — **A**LU: arithmetic and logic
> C — **C**U: control
> M — **M**U: memory
> *Why it sticks:* each word after the letter tells you the job, so the expansion carries its own meaning.

### 1.3 Memory and storage

**Definition.** **Memory** is the space where a computer holds data and instructions.

**Key facts**

1. **Primary memory** is inside the computer and is used while working:
   - **RAM (Random Access Memory)** — **temporary**; its contents are lost when the power goes off. Also called **volatile** memory. This is the working desk.
   - **ROM (Read Only Memory)** — **permanent**; its contents stay when the power goes off, and normally cannot be changed by the user. It holds the instructions that start the computer.
2. **Secondary storage** keeps work permanently: **hard disk**, **SSD**, **pen drive / USB flash drive**, **memory card**, **CD / DVD**.
3. Units of memory, smallest first:

| Unit | Equals |
|---|---|
| 1 **bit** | a single 0 or 1 |
| 1 **byte** | 8 bits (about one character) |
| 1 **kilobyte (KB)** | 1024 bytes |
| 1 **megabyte (MB)** | 1024 KB |
| 1 **gigabyte (GB)** | 1024 MB |
| 1 **terabyte (TB)** | 1024 GB |

**Rules**

> Each step up the memory ladder multiplies by **1024**, not 1000. (1024 = 2¹⁰, and computers count in twos.)

**Worked example**

A photo is 2 MB. How many such photos fit on a 1 GB pen drive?

1 GB = 1024 MB
Number of photos = 1024 ÷ 2 = **512 photos**

**Common errors**

- Writing 1 KB = 1000 bytes. For school purposes, **1024**.
- Saying RAM keeps your work safe. It does not — unsaved work in RAM is lost the moment the power fails. (Hence the UPS.)

> **🧠 Mnemonic — memory units in order**
> **"Big Boys Keep Munching Golden Toffees"**
> B — **B**it
> B — **B**yte
> K — **K**ilobyte
> M — **M**egabyte
> G — **G**igabyte
> T — **T**erabyte
> *Why it sticks:* the toffees get bigger as the units get bigger.

> **🧠 Mnemonic — RAM vs ROM**
> **"RAM = Rah nahi paata (it doesn't stay); ROM = Rah jaata hai (it stays)."**
> RAM is temporary/volatile; ROM is permanent.
> *Why it sticks:* the Hindi rhyme ties the one-letter difference to the one-word difference.

---

## Unit 2 — Input and output devices

### 2.1 Input devices

**Definition.** An **input device** is any device used to **put** data or instructions **into** the computer.

**Key facts**

1. **Keyboard** — text and numbers.
2. **Mouse** — pointing, selecting, clicking.
3. **Scanner** — turns a printed page or photo into a digital image.
4. **Microphone** — sound in.
5. **Webcam** — moving pictures in.
6. **Joystick** — game control.
7. **Light pen / stylus** — drawing directly on a screen or tablet.
8. **Touch screen** — acts as **both** input and output, which makes it a special case.
9. **Barcode reader** — reads the striped code on shop goods.

**Rules**

> Ask one question: **does data travel *into* the computer or *out* of it?** Into = input. Out = output. Both = a combined device (touch screen, modem).

**Worked example**

You scan a hand-drawn picture, edit it, then print it.

- Scanner → **input** (picture goes in)
- Monitor → **output** (you see it)
- Printer → **output** (it comes out on paper)

**Common errors**

- Calling the monitor an input device because you "look at it". Looking is not putting data in.
- Forgetting that a touch screen is both.

> **🧠 Mnemonic — common input devices**
> **"Keyboard Mein Sab Milta Hai" — K-M-S-M-W-J-T**
> K — **K**eyboard
> M — **M**ouse
> S — **S**canner
> M — **M**icrophone
> W — **W**ebcam
> J — **J**oystick
> T — **T**ouch screen
> *Why it sticks:* the Hindi line ("everything is found in the keyboard") starts with the two devices you use every day.

### 2.2 Output devices

**Definition.** An **output device** gives out the result of processing in a form a person can use.

**Key facts**

1. **Monitor (VDU)** — **soft copy** output: it is on screen and disappears when switched off.
2. **Printer** — **hard copy** output: it is on paper and stays.
   - **Inkjet** printer — sprays ink; cheap, good for colour photos.
   - **Laser** printer — uses toner powder and heat; fast, sharp, best for text.
   - **Dot-matrix** printer — pins strike a ribbon; noisy, but can print carbon copies.
3. **Speaker / headphone** — sound out.
4. **Plotter** — draws large line diagrams and maps.
5. **Projector** — throws the screen image onto a wall or board.

**Rules**

> **Soft copy** = on screen, temporary, cannot be held.
> **Hard copy** = on paper, permanent, can be held.

**Worked example**

Name the output you would choose:

| Need | Output device | Type |
|---|---|---|
| Show a chart to the whole class | Projector | soft copy |
| Give the teacher your project | Printer | hard copy |
| Listen to a recorded poem | Speaker | soft copy |

**Common errors**

- Saying a printer gives soft copy. Paper output is always **hard** copy.
- Mixing up the printers: **inkjet sprays ink, laser uses powder, dot-matrix strikes pins**.

> **🧠 Mnemonic — output devices**
> **"My Printer Speaks Plainly, Perfectly" — M-P-S-P-P**
> M — **M**onitor
> P — **P**rinter
> S — **S**peaker
> P — **P**lotter
> P — **P**rojector
> *Why it sticks:* an alliterative line, and four of the five words really do begin with P.

> **🧠 Mnemonic — the three printer types**
> **"I Like Dots" — Inkjet, Laser, Dot-matrix**
> I — **I**nkjet (sprays ink)
> L — **L**aser (powder + heat)
> D — **D**ot-matrix (pins strike)
> *Why it sticks:* three words, three printers, in order of how modern they are (newest to oldest is the reverse).

---

## Unit 3 — Starting up and shutting down

### 3.1 Booting

**Definition.** **Booting** is the process of starting a computer, during which the operating system is loaded from the disk into RAM and the machine becomes ready for use.

**Key facts**

1. **Cold booting** — starting a computer that was **switched off**, by pressing the power button.
2. **Warm booting / restarting** — restarting a computer that is **already on**, without cutting the power (Start → Restart, or Ctrl + Alt + Del).
3. During booting the computer runs a **self-check** of its parts before loading the operating system. The instructions for this are stored in **ROM**.
4. Correct start-up order: **switch on the mains → switch on the UPS → switch on the CPU/system unit → switch on the monitor**.

**Rules**

> **Never switch the computer off at the mains while it is running.** Unsaved work in RAM will be lost, and files being written may be damaged. Always shut down through the operating system.

**Worked example**

The screen has frozen and nothing responds to the mouse.

1. Try **Ctrl + Alt + Del** and choose Restart — this is a *warm* boot and is the gentler option.
2. Only if that fails, hold the power button to force a shutdown, then start again — this is a *cold* boot and risks losing unsaved work.

**Common errors**

- Pulling the plug to switch off. This is the commonest cause of lost work and damaged files.
- Switching the monitor on first and thinking the computer is broken because the screen is blank.

> **🧠 Mnemonic — shutdown order**
> **"Save, Sign out, Shut down, Switch off" — the Four S's**
> S — **S**ave all your files
> S — **S**ign out / close all programs
> S — **S**hut down from the Start menu
> S — **S**witch off the monitor and the mains
> *Why it sticks:* four S's, always in that order; if you skip the first S you lose your work.

> **🧠 Mnemonic — cold vs warm boot**
> **"Cold computer, cold boot."**
> A cold (switched-off) machine needs a cold boot; a machine already warm from running gets a warm boot.
> *Why it sticks:* the temperature of the machine tells you the name.

---

## Unit 4 — Using a mouse and keyboard

### 4.1 The mouse

**Definition.** A **mouse** is a pointing input device that moves a **pointer (cursor)** on the screen and lets the user select and command by clicking.

**Key facts**

1. Parts: **left button**, **right button**, **scroll wheel**, and the sensor (an optical LED in modern mice, a rubber ball in very old ones).
2. Mouse actions:

| Action | How | What it does |
|---|---|---|
| **Point** | move the mouse | moves the pointer |
| **Click** | press the left button once | selects an item |
| **Double-click** | press the left button twice, quickly | opens the item |
| **Right-click** | press the right button once | opens the **shortcut / context menu** |
| **Drag and drop** | hold the left button, move, release | moves an item |
| **Scroll** | roll the wheel | moves the page up or down |

3. Hold the mouse lightly, wrist resting on the table, index finger on the left button.

**Rules**

> **One click selects, two clicks open, right click asks.**

**Worked example**

Move a file from the Desktop into a folder called `Homework`:

1. **Point** to the file.
2. Press and **hold** the left button.
3. **Drag** the pointer onto the `Homework` folder.
4. **Release** — the file drops in.

**Common errors**

- Double-clicking too slowly, so the computer reads it as two separate single clicks.
- Lifting the mouse off the table mid-move (the pointer stops).

> **🧠 Mnemonic — the six mouse actions**
> **"Point, Click, Click-Click, Right, Drag, Roll"**
> P — **P**oint
> C — **C**lick (select)
> CC — **C**lick-**C**lick / double-click (open)
> R — **R**ight-click (menu)
> D — **D**rag and drop (move)
> R — **R**oll the wheel (scroll)
> *Why it sticks:* it is a rhythm you can tap out, and it runs from the simplest action to the most complex.

### 4.2 The keyboard

**Definition.** A **keyboard** is the main text-input device, holding letter, number, function, navigation and special keys.

**Key facts**

1. Key groups:
   - **Alphabet keys** — A to Z.
   - **Numeric keys** — the top row, and the **numeric keypad** on the right.
   - **Function keys** — **F1 to F12** (twelve of them). F1 is Help in most programs.
   - **Navigation / arrow keys** — ↑ ↓ ← →, plus Home, End, Page Up, Page Down.
   - **Special keys** — Enter, Spacebar, Backspace, Delete, Shift, Caps Lock, Tab, Ctrl, Alt, Esc.
2. **Backspace** deletes the character to the **left** of the cursor; **Delete** deletes the character to the **right**.
3. **Caps Lock** makes all letters capital until it is pressed again; **Shift** makes one capital, held down.
4. **Enter** starts a new paragraph or confirms a command; **Spacebar** gives one blank space.
5. **Home row** typing position: left hand on **A S D F**, right hand on **J K L ;**, both thumbs on the Spacebar. **F** and **J** have a small raised bump so the fingers can find home without looking.
6. Useful shortcuts:

| Shortcut | Action |
|---|---|
| Ctrl + C | Copy |
| Ctrl + X | Cut |
| Ctrl + V | Paste |
| Ctrl + Z | Undo |
| Ctrl + Y | Redo |
| Ctrl + S | Save |
| Ctrl + P | Print |
| Ctrl + A | Select all |
| Ctrl + B / I / U | Bold / Italic / Underline |

**Rules**

> A **shortcut key** means: hold the first key down, tap the second, release both. Ctrl + S is *not* "type C-t-r-l-S".

**Worked example**

You typed `manipur` and want `MANIPUR`.

1. **Select** the word (double-click it, or Shift + arrow keys).
2. Press **Caps Lock**, delete and retype — *or* better, use the program's Change Case command.
3. Simplest for a single word being typed fresh: press **Caps Lock**, type `MANIPUR`, press **Caps Lock** again to switch it off.

**Common errors**

- Confusing Backspace and Delete; the cursor's position decides which one you need.
- Leaving Caps Lock on and typing a whole line in capitals.
- Pressing Enter at the end of every line inside a paragraph. The word processor wraps lines by itself; Enter is only for a **new paragraph**.

> **🧠 Mnemonic — the copy/cut/paste trio**
> **"C for Copy, X for the scissors, V for the arrow pointing down."**
> Ctrl + **C** — Copy (C is the first letter)
> Ctrl + **X** — Cut (X looks like an open pair of scissors)
> Ctrl + **V** — Paste (V is an arrowhead pointing down to where the text lands)
> *Why it sticks:* the shapes of X and V do the remembering for you, and the three keys sit side by side on the keyboard.

> **🧠 Mnemonic — home-row finger position**
> **"ASDF — JKL;"**
> Left hand: **A S D F** · Right hand: **J K L ;**
> *Why it sticks:* you can feel the bumps on **F** and **J**; land the index fingers there and the rest follow.

---

## Unit 5 — Introduction to an operating system: desktop, files and folders

### 5.1 The operating system and the desktop

**Definition.** An **operating system (OS)** is the **system software** that controls all the hardware and software of a computer and provides the screen through which the user works. Examples: **Windows**, **Linux (including Ubuntu)**, **macOS**, **Android**.

**Key facts**

1. Jobs of an operating system: starting the computer, managing **files**, managing **memory**, managing **devices**, running **programs**, and providing the **user interface**.
2. Two kinds of software:
   - **System software** — runs the machine (operating system, device drivers, utilities).
   - **Application software** — does the user's work (word processor, Paint, calculator, browser, games).
3. Parts of the Windows desktop:
   - **Icons** — small pictures standing for a program, file or folder.
   - **Taskbar** — the strip along the bottom showing open programs.
   - **Start button / Start menu** — where programs are launched from.
   - **Recycle Bin** — holds deleted files until it is emptied; a file can be **restored** from here.
   - **Wallpaper / background** — the picture behind the icons.
   - **Notification area / system tray** — clock, volume, network, at the right of the taskbar.
4. Parts of a **window**: **title bar**, **menu bar / ribbon**, **scroll bars**, and the three buttons at the top right — **Minimise (–)**, **Maximise (□)**, **Close (×)**.

**Rules**

> **Minimise hides the window but the program keeps running. Close ends the program.** They are not the same thing, and closing without saving loses work.

**Worked example**

Two programs are open — Paint and a word processor — and you want to see both.

1. Click the word processor's **Minimise** button; Paint becomes visible. The word processor is still running, its button still on the taskbar.
2. Click its taskbar button to bring it back.

**Common errors**

- Thinking a file deleted to the Recycle Bin is gone forever. It is not, until the bin is emptied.
- Clicking **Close** when **Minimise** was meant.

> **🧠 Mnemonic — the four parts of the Windows desktop**
> **"I Take Slow Rest" — I-T-S-R**
> I — **I**cons
> T — **T**askbar
> S — **S**tart button
> R — **R**ecycle Bin
> *Why it sticks:* the desktop is where the computer sits still and waits for you.

> **🧠 Mnemonic — the jobs of an operating system**
> **"Five M's: Machine, Memory, aMemory-files, Programs, Person"** — simplified to **"MMFDP"**
> M — **M**anages memory
> M — **M**anages the machine's devices
> F — **F**ile management
> D — **D**rives the programs (runs them)
> P — **P**rovides the interface for the person
> *Why it sticks:* the operating system is the *manager*, so every job starts with "manages".

### 5.2 Files and folders

**Definition.** A **file** is a named collection of data stored on a disk. A **folder (directory)** is a container that holds files and other folders.

**Key facts**

1. A file name has two parts joined by a full stop: **name** and **extension** — `project.docx`, where `project` is the name and `docx` the extension. The extension tells the computer which program opens the file.
2. Common extensions:

| Extension | File type |
|---|---|
| `.txt` | plain text |
| `.docx` | word-processor document |
| `.jpg`, `.png` | picture |
| `.mp3` | sound |
| `.mp4` | video |
| `.pdf` | portable document |
| `.exe` | program (Windows) |
| `.xlsx` | spreadsheet |

3. A folder inside a folder is a **subfolder**. The whole arrangement is a **tree**.
4. A **path** is the address of a file — `D:\Class5\Computer\project.docx`.
5. File operations: **create, open, save, save as, rename, copy, move, delete, restore, search**.
6. **Save** overwrites the same file; **Save As** makes a new file under a new name and leaves the old one untouched.
7. These characters are **not allowed** in a Windows file name: `\ / : * ? " < > |`

**Rules**

> **Save early, save often, save with a sensible name.** A folder is worth making as soon as you have three files that belong together.

**Worked example**

Organise your school work:

```
D:\
└── Class5\
    ├── Computer\
    │   ├── parts-of-computer.docx
    │   └── my-drawing.png
    ├── Mathematics\
    │   └── fractions-worksheet.docx
    └── EVS\
        └── loktak-project.docx
```

The path of the drawing is `D:\Class5\Computer\my-drawing.png`.

**Common errors**

- Saving everything onto the Desktop, then being unable to find anything.
- Using **Save** when **Save As** was needed, and so destroying the earlier version.
- Naming files `new1`, `new2`, `final`, `final final`. Names should describe the contents.

> **🧠 Mnemonic — the file operations**
> **"COS-RCM-DRS"** → grouped in threes
> **C**reate · **O**pen · **S**ave
> **R**ename · **C**opy · **M**ove
> **D**elete · **R**estore · **S**earch
> *Why it sticks:* three groups of three, in the order a file's life actually runs — you make it, you handle it, you get rid of it (or get it back).

> **🧠 Mnemonic — characters banned in a file name**
> **"Slash-Slash-Colon-Star-Question-Quote-Less-More-Pipe"** → `\ / : * ? " < > |`
> Nine characters, and the rhyme runs left to right along the list.
> *Why it sticks:* saying it aloud is faster than testing each character and getting an error message.

---

## Unit 6 — Word processing and simple formatting

### 6.1 What a word processor does

**Definition.** A **word processor** is application software used to **type, edit, format, save and print** text. Examples: **Microsoft Word**, **LibreOffice Writer**, **WPS Writer**, **Google Docs**.

**Key facts**

1. Advantages over writing by hand: mistakes are corrected without a mess, text can be **copied** and **moved**, the file can be **saved and reused**, spelling is checked, and any number of identical copies can be printed.
2. Screen parts: **title bar**, **ribbon / menu bar**, **rulers**, **text area**, **cursor (insertion point)**, **status bar**, **scroll bar**, **zoom slider**.
3. **Word wrap** — when a line is full, the next word moves to the next line automatically. Do **not** press Enter to end a line.
4. Editing means changing the *content*: insert, delete, cut, copy, paste, find and replace, undo.
5. Formatting means changing the *appearance*, and comes in two kinds:
   - **Character (font) formatting** — font name, font size, **bold**, *italic*, underline, colour, superscript, subscript.
   - **Paragraph formatting** — alignment, line spacing, indentation, bullets and numbering.

**Rules — the four alignments**

| Alignment | Shortcut | Edges straight |
|---|---|---|
| Left | Ctrl + L | left only |
| Centre | Ctrl + E | neither (text sits in the middle) |
| Right | Ctrl + R | right only |
| Justify | Ctrl + J | **both** |

> **Justify** straightens both margins by stretching the spaces between words. It is why newspaper columns look like neat blocks.

**Worked example**

Make a title for a project on Loktak Lake: "Loktak Lake", centred, bold, size 20, in blue.

1. Type `Loktak Lake` and press Enter.
2. Select the words (drag over them, or click at the start and Shift + End).
3. Press **Ctrl + E** — centred.
4. Press **Ctrl + B** — bold.
5. Set the font size box to **20**.
6. Click the Font Colour button and choose blue.
7. Press **Ctrl + S** and save as `loktak-project.docx`.

**Common errors**

- Pressing Enter at the end of each line, then finding the whole paragraph breaks apart when you edit it.
- Pressing the Spacebar many times to centre a heading instead of using Ctrl + E. The spaces shift the moment the font changes.
- Forgetting to **select** text before formatting it, so nothing happens.
- Using Tab or spaces to make a table instead of the table tool.

> **🧠 Mnemonic — the four alignments**
> **"Left, Centre, Right, Justify — L-E-R-J"** with the shortcut letters **Ctrl + L / E / R / J**
> *Why it sticks:* L, R and J are the first letters of their own names; only **C**entre borrows **E** (think "**E** for the c**e**ntre"), and remembering that one oddity is the whole trick.

> **🧠 Mnemonic — the three basic font styles**
> **"BIU" — say it "bee-you"**
> B — **B**old (Ctrl + B)
> I — **I**talic (Ctrl + I)
> U — **U**nderline (Ctrl + U)
> *Why it sticks:* the three buttons sit next to each other on the ribbon in exactly this order, and each shortcut is the word's own first letter.

### 6.2 Printing a document

**Key facts**

1. **Print Preview** shows on screen exactly what will come out on paper. Always look at it first.
2. The Print dialog lets you set: **printer**, **number of copies**, **page range** (all / current page / a range like 2–4), **orientation** and **paper size**.
3. **Portrait** orientation is taller than wide; **Landscape** is wider than tall.
4. Common school paper size: **A4**.

**Rules**

> **Preview before you print.** Paper and ink spent on a mistake cannot be got back.

**Worked example**

Print only pages 2 and 3, two copies each: Ctrl + P → in **Pages**, type `2-3` → set **Copies** to `2` → check the preview → Print.

> **🧠 Mnemonic — the print checklist**
> **"POPS" — Preview, Orientation, Pages, Start**
> P — **P**review it
> O — set the **O**rientation
> P — set the **P**ages and copies
> S — **S**tart printing
> *Why it sticks:* the printer "pops" the page out at the end.

---

## Unit 7 — Drawing / paint software

### 7.1 Using a paint program

**Definition.** **Paint software** is application software for drawing, colouring and editing pictures. Examples: **MS Paint**, **Paint 3D**, **Tux Paint**, **GIMP**, **Krita**.

**Key facts**

1. Main areas of the Paint window: the **drawing area (canvas)**, the **toolbox**, the **colour palette (with Colour 1 = foreground and Colour 2 = background)**, and the **shapes** group.
2. The tools and what each does:

| Tool | Use |
|---|---|
| **Pencil** | freehand thin lines |
| **Brush** | freehand thicker strokes, several brush shapes |
| **Eraser** | rubs out, replacing with Colour 2 |
| **Fill with colour (paint bucket)** | floods a closed shape with colour |
| **Text (A)** | types words onto the picture |
| **Pick colour (eyedropper)** | copies a colour already in the picture |
| **Magnifier** | zooms in and out |
| **Select** | marks a part to cut, copy, move or resize |
| **Shapes** | ready-made line, curve, rectangle, oval, polygon, arrows, stars |

3. Holding **Shift** while dragging makes a shape regular — a perfect **square** from the rectangle tool, a perfect **circle** from the oval tool, a straight horizontal or vertical **line** from the line tool.
4. **Ctrl + Z** undoes the last action; in MS Paint several undos in a row are possible.
5. Save a picture as `.png` (sharp lines, best for drawings) or `.jpg` (smaller, best for photographs).
6. The fill tool only works inside a **completely closed** outline. If there is the smallest gap, the colour leaks out and floods the whole canvas.

**Rules**

> **Outline first, close every gap, then fill.**

**Worked example**

Draw the Manipuri state flower motif as a simple shape study — a circle inside a square, the square green, the circle yellow:

1. Choose the **Rectangle** shape, hold **Shift**, drag → a perfect square.
2. Choose the **Oval** shape, hold **Shift**, drag inside the square → a perfect circle.
3. Set Colour 1 to green, pick **Fill with colour**, click between the square and the circle → the ring goes green.
4. Set Colour 1 to yellow, click inside the circle → the circle goes yellow.
5. **Ctrl + S**, save as `motif.png`.

**Common errors**

- Colour leaking everywhere because the outline had a gap. Zoom in with the magnifier and close it.
- Forgetting **Shift**, and getting a rectangle when a square was wanted.
- Using the Eraser when Colour 2 is not white — it erases in whatever Colour 2 is.

> **🧠 Mnemonic — the Paint toolbox**
> **"Pencil Brushes Erase, Fill Text, Pick Magnify, Select Shapes"**
> P — **P**encil
> B — **B**rush
> E — **E**raser
> F — **F**ill with colour
> T — **T**ext
> P — **P**ick colour
> M — **M**agnifier
> S — **S**elect
> S — **S**hapes
> *Why it sticks:* it reads as a sentence about actually making a picture, in the order you would use the tools.

> **🧠 Mnemonic — the Shift trick**
> **"Shift makes it perfect."**
> Shift + rectangle = square · Shift + oval = circle · Shift + line = straight
> *Why it sticks:* one word, one rule, three uses.

---

## Unit 8 — Introduction to the internet and its safe use

### 8.1 What the internet is

**Definition.** The **internet** is a worldwide **network of networks** — millions of computers connected together so they can share information.

**Key facts**

1. What is needed to get online: a **computer or phone**, a **connection** (broadband cable, mobile data or Wi-Fi), an **ISP (Internet Service Provider)**, and a **browser**.
2. A **browser** is the program that shows web pages: **Chrome**, **Firefox**, **Edge**, **Safari**.
3. A **website** is a set of linked web pages; its first page is the **home page**.
4. A **URL (Uniform Resource Locator)** is a web address — `https://ncert.nic.in`. Reading it:
   - `https` — the protocol (the **s** means **secure**)
   - `ncert` — the site's name
   - `.nic.in` — the domain; `.in` is India's country code
5. Common domain endings:

| Ending | Meaning |
|---|---|
| `.com` | commercial |
| `.org` | organisation |
| `.gov` | government |
| `.edu` / `.ac` | education |
| `.net` | network |
| `.in` | India |
| `.nic.in` | Indian government (National Informatics Centre) |

6. A **search engine** (Google, Bing, DuckDuckGo) finds pages containing the words you type. A **hyperlink** is clickable text or a picture that jumps to another page; the pointer turns into a hand over it.
7. Uses of the internet: **information**, **communication** (email, chat, video call), **education** (DIKSHA, NCERT e-books, SWAYAM), **entertainment**, **online services** (banking, tickets, government forms).
8. **Email** — electronic mail. An address has the form `name@example.com`; the **@** ("at") separates the user name from the mail server.

**Rules**

> A padlock and **https** in the address bar mean the connection is encrypted. **No padlock — never type a password or any personal detail.**

**Worked example**

Find NCERT's Class 5 e-books:

1. Open the browser.
2. Type `ncert.nic.in` in the address bar, press Enter.
3. Look at the address: it ends in `.nic.in`, so it is an Indian **government** site — trustworthy.
4. Use the site's own menu to reach the e-textbooks section.

**Common errors**

- Typing a search phrase into the address bar and a web address into the search box. Both often work now, but the two boxes do different jobs.
- Trusting whatever appears first in a search result list. Position in the list is not proof of truth — check *who* published the page.

> **🧠 Mnemonic — parts of a URL**
> **"Please Send Dear Post" — Protocol, Site name, Domain, Path**
> P — **P**rotocol (`https://`)
> S — **S**ite name (`ncert`)
> D — **D**omain (`.nic.in`)
> P — **P**ath (`/textbook`)
> *Why it sticks:* a URL is a postal address for a web page, and the mnemonic is about posting.

### 8.2 Safe and responsible use

**Definition.** **Cyber safety** is the practice of protecting yourself, your information and other people while using the internet.

**Key facts**

1. **Never share** online: your **full name and address**, your **school's name**, your **phone number**, your **photographs**, your **parents' details**, your **password**, or any **bank or card number**.
2. **A strong password** is at least 8 characters and mixes capitals, small letters, digits and a symbol; it is not a name, a birthday or `123456`. Never tell it to a friend. Never write it on the cover of a notebook.
3. **Never agree to meet** in person someone you only know online, and **tell a parent or teacher at once** if a stranger messages you, if anything on screen frightens or upsets you, or if anyone asks you to keep an online friendship secret.
4. **Cyberbullying** is using the internet to hurt, threaten, mock or embarrass someone. If it happens: **do not reply**, **save the evidence (screenshot)**, **block** the person, and **tell an adult**.
5. A **virus** is a harmful program that damages files and spreads from computer to computer. **Antivirus** software finds and removes it, and must be kept **updated**. Do not open attachments or click links from unknown senders; do not install software you were not told to install.
6. **Screen time.** Take a break every 20–30 minutes, sit upright with the screen at eye level and about an arm's length away, and keep the room lit. The **20-20-20 rule**: every **20 minutes**, look at something **20 feet** away for **20 seconds**.
7. **Netiquette** — internet manners: be polite, do not type in ALL CAPITALS (it reads as shouting), do not forward things you have not checked, do not copy someone else's work and call it your own, respect other people's privacy.
8. Not everything online is true. Check a fact against an **official source** (a government site, NCERT, a known newspaper) before believing or forwarding it.

**Rules**

> **If you would not shout it across a crowded market, do not post it on the internet.** What goes online is very hard to take back.

**Worked example**

A message arrives from an unknown account: *"You have won ₹50,000! Click here and give your bank details to claim."*

1. **Do not click.** No genuine prize needs your bank details.
2. **Do not reply** — a reply confirms the account is live.
3. **Screenshot** it, then **block** and report the sender.
4. **Tell a parent or teacher.**

This is called **phishing** — fishing for your private information with a tempting bait.

**Common errors**

- Using the same easy password everywhere. One leak then opens everything.
- Accepting friend requests from strangers because they have a nice picture. A picture proves nothing about who is behind the account.
- Believing a forwarded message because it came from a friend. Your friend may have been fooled too.

> **🧠 Mnemonic — the golden rules of cyber safety**
> **"STOP–BLOCK–TELL"**
> **STOP** — stop, and do not reply or click
> **BLOCK** — block and report the person
> **TELL** — tell a parent or teacher
> *Why it sticks:* three words, three steps, in the order you must do them. This is the standard child-safety triad and is worth memorising exactly.

> **🧠 Mnemonic — what must never be shared online**
> **"NAPPS" — Name, Address, Phone, Photo, Password**
> N — **N**ame (full name)
> A — **A**ddress (home and school)
> P — **P**hone number
> P — **P**hoto
> S — **S**ecret (password)
> *Why it sticks:* "NAPPS" — these five details should stay asleep, never awake on the internet.

> **🧠 Mnemonic — eye care at the screen**
> **"20-20-20"**
> Every **20 minutes**, look **20 feet** away, for **20 seconds**.
> *Why it sticks:* the same number three times, so there is nothing to mix up.

---

## Unit 9 — Block-based programming / simple Logo-style commands

### 9.1 Algorithms and instructions

**Definition.** An **algorithm** is a finite, step-by-step set of instructions for completing a task. A **program** is an algorithm written in a language the computer understands.

**Key facts**

1. An algorithm must be **finite** (it ends), **clear** (each step means one thing only), and **ordered** (the steps come in the right sequence).
2. A **flowchart** is an algorithm drawn as a picture. Its symbols:

| Symbol | Meaning |
|---|---|
| Oval (terminal) | Start / Stop |
| Parallelogram | Input / Output |
| Rectangle | Process (a step of work) |
| Diamond | Decision (a Yes/No question) |
| Arrow | the flow, showing the order |

3. Three ways a program can be built:
   - **Sequence** — one step after another.
   - **Selection** — an *if* decision, choosing between paths.
   - **Repetition (loop)** — doing something again and again.
4. A **bug** is a mistake in a program; **debugging** is finding and fixing it.

**Rules**

> A computer follows the order of your steps exactly. **Wrong order, wrong result** — even when every individual step is correct.

**Worked example**

Algorithm to make a cup of tea:

1. Start
2. Put water in the pan
3. Heat the water until it boils
4. Add tea leaves and sugar
5. Add milk and boil again
6. Strain into a cup
7. Stop

Swap steps 3 and 6 and the algorithm still has all its steps — but you will strain cold water into a cup and then boil the empty pan. **Order matters.**

**Common errors**

- Leaving a step out because it seems obvious. Nothing is obvious to a computer.
- Writing a step that could mean two things ("cook it a bit").

> **🧠 Mnemonic — the flowchart symbols**
> **"Oval Starts, Parallelogram Puts in, Rectangle Runs, Diamond Decides, Arrow Aims"**
> Oval — Start/Stop
> Parallelogram — Input/Output
> Rectangle — Process
> Diamond — Decision
> Arrow — Flow
> *Why it sticks:* each symbol's job begins with the same letter as the symbol's own name.

> **🧠 Mnemonic — the three program structures**
> **"SSR" — Sequence, Selection, Repetition**
> S — **S**equence (do this, then this)
> S — **S**election (if… then…)
> R — **R**epetition (do it again)
> *Why it sticks:* every program ever written is made of only these three, so the list is genuinely complete.

### 9.2 Block-based programming (Scratch / Blockly style)

**Definition.** **Block-based programming** is programming by dragging ready-made instruction blocks together, so that a program is built visually and cannot be mis-spelt.

**Key facts**

1. In **Scratch**: the **Stage** is where the action happens; a **Sprite** is a character or object; the **Script area** is where blocks are joined; the **Block palette** holds the blocks by category.
2. Block categories and what they do: **Motion** (move, turn, go to), **Looks** (say, show, hide, change size), **Sound**, **Events** (*when green flag clicked*, *when key pressed*), **Control** (*repeat*, *forever*, *if… then*, *wait*), **Sensing**, **Operators**, **Variables**.
3. Blocks are shaped so that only sensible combinations fit together — this is why block programming has no spelling or punctuation errors.
4. Every Scratch program begins with an **Events** block, usually *when green flag clicked*. Without it, nothing runs.
5. A **loop** saves writing the same block many times. *repeat 4* around two blocks does the work of eight blocks.

**Rules**

> **Event first, then actions.** A block with nothing above it is never reached.

**Worked example**

Make a sprite draw a square, 100 steps to a side:

```
when green flag clicked
pen down
repeat 4
    move 100 steps
    turn right 90 degrees
pen up
```

Why 4 and 90: a square has **4** equal sides, and the total turning all the way round is **360°**, so each corner turns 360 ÷ 4 = **90°**.

**Common errors**

- Forgetting the *when green flag clicked* block, then reporting that "the program doesn't work".
- Putting the wrong blocks inside the loop, so only part of the action repeats.
- Using 4 turns of 90° for a triangle. A triangle needs **3** turns of 360 ÷ 3 = **120°**.

> **🧠 Mnemonic — the Scratch block categories**
> **"My Little Sister Enjoys Controlling Silly Old Videos"**
> M — **M**otion
> L — **L**ooks
> S — **S**ound
> E — **E**vents
> C — **C**ontrol
> S — **S**ensing
> O — **O**perators
> V — **V**ariables
> *Why it sticks:* the categories appear in the Scratch palette in this order, top to bottom, so the sentence also tells you where to look.

### 9.3 Logo-style turtle commands

**Definition.** **Logo** is a beginners' programming language in which the user directs a screen **turtle** that leaves a trail as it moves.

**Key facts**

1. The basic commands, with their short forms:

| Command | Short | Meaning |
|---|---|---|
| `FORWARD n` | `FD n` | move forward n steps |
| `BACK n` | `BK n` | move backward n steps |
| `RIGHT n` | `RT n` | turn right n degrees |
| `LEFT n` | `LT n` | turn left n degrees |
| `PENUP` | `PU` | lift the pen (move without drawing) |
| `PENDOWN` | `PD` | put the pen down (draw again) |
| `CLEARSCREEN` | `CS` | clear the screen and send the turtle home |
| `HOME` | — | turtle returns to the centre, facing up |
| `HIDETURTLE` / `SHOWTURTLE` | `HT` / `ST` | hide / show the turtle |
| `REPEAT n [ … ]` | — | repeat the commands in the brackets n times |

2. The turtle starts at the **centre of the screen, facing up (north)**.
3. `RIGHT` and `LEFT` **turn the turtle on the spot**; they do not move it forward.
4. **The Total Turtle Trip Theorem:** to draw any closed figure, the turtle's turns must add up to **360°**. So for a regular figure with *n* sides, each turn is **360 ÷ n degrees**.

**Rules**

> Turn angle for a regular polygon = **360 ÷ (number of sides)**

| Shape | Sides | Turn |
|---|---|---|
| Triangle | 3 | 120° |
| Square | 4 | 90° |
| Pentagon | 5 | 72° |
| Hexagon | 6 | 60° |
| Octagon | 8 | 45° |
| Circle (approx.) | 360 | 1° |

**Worked example 1 — a square of side 80**

```
CS
REPEAT 4 [ FD 80 RT 90 ]
```
Check: 4 turns × 90° = 360°. ✔ The figure closes.

**Worked example 2 — an equilateral triangle of side 100**

Turn = 360 ÷ 3 = 120°
```
CS
REPEAT 3 [ FD 100 RT 120 ]
```

**Worked example 3 — a near-circle**

```
CS
REPEAT 360 [ FD 1 RT 1 ]
```
360 tiny steps each turning 1° add to 360°, so the turtle comes back to where it began and the path looks like a circle.

**Common errors**

- Using the **interior angle** (60° for a triangle) instead of the **turn**, which is the exterior angle (120°). The turtle turns through the *outside* angle at each corner. This is the single commonest Logo mistake.
- Writing `REPEAT 4 FD 80 RT 90` without the square brackets. Logo then repeats only the first command.
- Expecting `RT 90` to move the turtle. It only turns it.

> **🧠 Mnemonic — the Logo commands**
> **"FD-BK, RT-LT, PU-PD, CS-HOME"** — four pairs, each an opposite
> **F**or**D**ward ↔ **B**ac**K** · **R**igh**T** ↔ **L**ef**T** · **P**en **U**p ↔ **P**en **D**own · **C**lear **S**creen ↔ **HOME**
> *Why it sticks:* every Logo command has an opposite, so learning one gives you two.

> **🧠 Mnemonic — the turn angle for any regular shape**
> **"360 ka bantwara" — divide 360 by the number of sides.**
> Triangle 360÷3 = 120 · Square 360÷4 = 90 · Hexagon 360÷6 = 60
> *Why it sticks:* the Hindi phrase means "the sharing out of 360" — the turtle has exactly 360° of turning to share equally among its corners.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | The computer's working cycle | **IPSO** | Input · Process · Store · Output |
| 2 | Qualities of a computer | **SAS-DV** / "Speed Aur Sachchai, Diligence Versatility" | Speed · Accuracy · Storage · Diligence · Versatility |
| 3 | The three parts of the CPU | **A-C-M** / "ALU Counts, Control Manages, Memory Minds" | ALU (arithmetic/logic) · CU (control) · MU (memory) |
| 4 | Memory units, smallest to largest | "**B**ig **B**oys **K**eep **M**unching **G**olden **T**offees" | Bit · Byte · KB · MB · GB · TB |
| 5 | RAM vs ROM | "RAM = rah nahi paata; ROM = rah jaata hai" | RAM is temporary (volatile); ROM is permanent |
| 6 | Common input devices | "**K**eyboard **M**ein **S**ab **M**ilta Hai" (+ W, J, T) | Keyboard · Mouse · Scanner · Microphone · Webcam · Joystick · Touch screen |
| 7 | Output devices | "**M**y **P**rinter **S**peaks **P**lainly, **P**erfectly" | Monitor · Printer · Speaker · Plotter · Projector |
| 8 | The three printer types | "**I** **L**ike **D**ots" | Inkjet (sprays ink) · Laser (powder + heat) · Dot-matrix (pins strike) |
| 9 | Shutdown order | The **Four S's** | Save · Sign out · Shut down · Switch off |
| 10 | Cold vs warm boot | "Cold computer, cold boot" | A switched-off machine needs a cold boot; a running one, a warm boot |
| 11 | The six mouse actions | "Point, Click, Click-Click, Right, Drag, Roll" | Point · Click (select) · Double-click (open) · Right-click (menu) · Drag and drop · Scroll |
| 12 | Copy / cut / paste keys | "C for Copy, X for scissors, V for the down arrow" | Ctrl+C copy · Ctrl+X cut · Ctrl+V paste |
| 13 | Home-row finger position | **ASDF — JKL;** | Left hand A S D F, right hand J K L ; — feel the bumps on F and J |
| 14 | The four parts of the desktop | "**I** **T**ake **S**low **R**est" | Icons · Taskbar · Start button · Recycle Bin |
| 15 | Jobs of an operating system | **MMFDP** — "the OS manages everything" | Memory · Machine/devices · File management · Drives (runs) programs · Provides the interface |
| 16 | The file operations | **COS-RCM-DRS** | Create Open Save · Rename Copy Move · Delete Restore Search |
| 17 | Characters banned in a file name | "Slash-Slash-Colon-Star-Question-Quote-Less-More-Pipe" | `\ / : * ? " < > \|` |
| 18 | The four alignments | **L-E-R-J** (Ctrl + L / E / R / J) | Left · Centre (E) · Right · Justify |
| 19 | The three font styles | **BIU** ("bee-you") | Bold · Italic · Underline (Ctrl+B / I / U) |
| 20 | The print checklist | **POPS** | Preview · Orientation · Pages and copies · Start |
| 21 | The Paint toolbox | "Pencil Brushes Erase, Fill Text, Pick Magnify, Select Shapes" | Pencil · Brush · Eraser · Fill · Text · Pick colour · Magnifier · Select · Shapes |
| 22 | The Shift trick in Paint | "Shift makes it perfect" | Shift + rectangle = square · + oval = circle · + line = straight |
| 23 | Parts of a URL | "**P**lease **S**end **D**ear **P**ost" | Protocol · Site name · Domain · Path |
| 24 | The golden rules of cyber safety | **STOP – BLOCK – TELL** | Stop (don't reply or click) · Block and report · Tell a parent or teacher |
| 25 | What must never be shared online | **NAPPS** | Name · Address · Phone · Photo · Secret (password) |
| 26 | Eye care at the screen | **20-20-20** | Every 20 minutes, look 20 feet away, for 20 seconds |
| 27 | The flowchart symbols | "Oval Starts, Parallelogram Puts in, Rectangle Runs, Diamond Decides, Arrow Aims" | Oval Start/Stop · Parallelogram Input/Output · Rectangle Process · Diamond Decision · Arrow Flow |
| 28 | The three program structures | **SSR** | Sequence · Selection · Repetition |
| 29 | The Scratch block categories | "**M**y **L**ittle **S**ister **E**njoys **C**ontrolling **S**illy **O**ld **V**ideos" | Motion · Looks · Sound · Events · Control · Sensing · Operators · Variables |
| 30 | The Logo commands (as opposite pairs) | **FD-BK · RT-LT · PU-PD · CS-HOME** | Forward/Back · Right/Left · Pen Up/Pen Down · Clear Screen/Home |
| 31 | Turn angle for a regular shape | "360 ka bantwara" | Turn = 360 ÷ number of sides (triangle 120°, square 90°, hexagon 60°) |

---

## Sources

**Parent syllabus:** `../MN_Class-05.md` — Manipur (BSEM / SCERT) Class 5 Syllabus 2026-27, §3.7 "Computer Science (optional)". The nine scope areas above are taken verbatim from that section's list.

**Curriculum authority:**

- Board of Secondary Education, Manipur (BSEM) — https://bsem.nic.in/ — textbook-prescribing authority for Classes I–X. Confirms only that Computer Science **may** be offered where infrastructure permits.
- SCERT Manipur — http://scertmanipur.nic.in/
- Directorate of Education (Schools), Government of Manipur — https://manipureducation.gov.in/

**Content basis.** The subject matter is standard, non-board-specific computer-literacy content at the Class 5 level: the IPO/IPSO cycle, hardware/software classification, memory units, input/output classification, booting, mouse and keyboard operation, the Windows desktop and file system, word-processor editing and formatting, raster paint tools, internet basics and cyber-safety practice, and introductory algorithmic thinking through Scratch-style blocks and Logo turtle commands. The Total Turtle Trip rule (turns of a closed figure sum to 360°) and the 20-20-20 eye-care rule are established and widely taught.

> ⚠️ **Unverified —** whether BSEM prescribes a Class 5 Computer Science textbook, the period allocation for the subject, and whether it is graded on the Class 5 report card. The parent syllabus flags all three. Software names above (MS Paint, Scratch, LibreOffice Writer, particular browsers) are given as **examples**; the actual software available will depend on what the individual school has installed, and the concepts transfer between equivalents.

**Cross-reference.** The `REPEAT n [ FD s RT 360/n ]` work in Unit 9 uses the angle and polygon knowledge from `Mathematics_Notes.md` (Geometry and shapes — angles; 2-D shapes and their properties), and the memory-unit arithmetic uses the place-value and division work from the same file. Teaching the two together saves time and reinforces both.

**Last written:** 28 September 2026.
