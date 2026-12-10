---
notes_for: school|CISCE|Class-06
board: CISCE
level: Class 6 (Upper Primary)
subject: Computer Studies
textbook: School-chosen CISCE-aligned series (Kips / APC / Ratna Sagar Computer Studies for Class 6)
session: 2026-27
units_covered: 7
mnemonic_count: 42
last_written: 2026-07-25
---

# CISCE Class 6 — Computer Studies: Complete Study Notes

*Based on the syllabus in `../CISCE_Class-06.md` · Textbook: the school's chosen CISCE-aligned series*

## How to use these notes

The parent syllabus states Computer Studies as a single paragraph of topics rather than a table. Each topic named in that paragraph has been given its own unit here, in the order it is listed, and each sub-topic its own heading. Each section gives the definition, the key facts, the rules or working method, a worked example, the mistakes students actually make, and a memory trigger. Mnemonics are marked 🧠 and are collected at the end in the **§ Mnemonics Master List**.

Software names and menu paths refer to the two suites most Indian schools use — **Microsoft Office** (Word, Excel, PowerPoint) and **LibreOffice / Google Workspace** equivalents. Where a keyboard shortcut is given, it is the Windows form; on macOS substitute **Cmd** for **Ctrl**.

---

## Unit 1 — Categories of computers and computer languages

### 1.1 Categories of computers

**Definition.** A **computer** is an electronic device that accepts **data** as input, **processes** it according to a set of instructions, produces **information** as output, and can **store** both. The sequence is the **IPO cycle**: Input → Process → Output, with Storage supporting all three.

**Key facts — classification by size and capacity**

| Category | Description | Typical use |
|---|---|---|
| **Supercomputer** | The fastest and most powerful; performs trillions of calculations per second; fills a large room | Weather forecasting, space research, nuclear simulation, genome analysis. India's include **PARAM** (C-DAC), **PRATYUSH** and **MIHIR** |
| **Mainframe** | Very large; supports hundreds or thousands of users at once; handles huge volumes of transactions | Banks, railway reservation, insurance, census |
| **Mini computer (mid-range server)** | Medium-sized; supports a department or a small organisation | Factories for process control, small business servers |
| **Micro computer (personal computer)** | Built around a microprocessor; for one user at a time | Desktop, laptop, tablet, smartphone, palmtop |

**Key facts — classification by purpose**

- **General-purpose computer** — can run many different programs (a PC).
- **Special-purpose computer** — built to do one job only (a computer inside a washing machine, an ATM, a traffic-signal controller).

**Key facts — classification by data handled**

- **Analog computer** — works with continuously varying physical quantities (a speedometer, a thermometer-based controller).
- **Digital computer** — works with discrete values, 0 and 1. Almost all modern computers are digital.
- **Hybrid computer** — combines both; used in hospitals, for example in an ICU monitor that measures a patient's continuously varying heartbeat (analog) and displays it as numbers (digital).

**Characteristics of a computer**

**Speed** · **Accuracy** · **Diligence** (it never tires or gets bored) · **Versatility** · **Storage capacity** · **Automation** · **Reliability**.
**Limitations**: no intelligence of its own, no emotions or common sense, and it cannot correct its own wrong instructions — hence **GIGO: Garbage In, Garbage Out**.

**Worked example**

Q: *"Which category of computer would the Indian Meteorological Department use for a five-day weather forecast, and why?"*
A: A **supercomputer**, such as PRATYUSH or MIHIR. Weather forecasting requires solving enormous systems of equations over millions of grid points of the atmosphere, and the answer is useless unless it is produced far faster than the weather itself changes. Only a supercomputer, performing trillions of calculations per second, can complete such a model in a few hours. A mainframe is designed for handling very many simple transactions rather than one immense calculation, and a personal computer would take years to finish the same task.

**Common errors**

- Confusing a **mainframe** (many users, many transactions) with a **supercomputer** (one enormous calculation, maximum speed).
- Calling a laptop a "mini computer" — a laptop is a **micro computer**.
- Saying a computer is "intelligent" — it has no intelligence of its own; it follows instructions.
- Writing that a computer never makes mistakes without adding that it faithfully reproduces **our** mistakes (GIGO).

> **🧠 Mnemonic — the four categories by size, largest to smallest**
> **"Super Mainframe Mini Micro"** → *"Some Men Make Money."*
> S — **S**upercomputer
> M — **M**ainframe
> M — **M**ini
> M — **M**icro
> *Why it sticks:* three M's in descending size, with the Super at the top where it belongs.

> **🧠 Mnemonic — characteristics of a computer**
> **"SAD-VSAR"** → *"Speed, Accuracy, Diligence, Versatility, Storage, Automation, Reliability"*
> Try: **"Speedy Accurate Diligent Versatile Storage Automates Reliably."**
> *Why it sticks:* seven qualities, seven marks in the standard question; **Diligence** — never tiring — is the one students forget.

> **🧠 Mnemonic — the computer's biggest limitation**
> **GIGO** — **G**arbage **I**n, **G**arbage **O**ut.
> Feed it wrong data or wrong instructions and it will produce wrong results, quickly and confidently.
> *Why it sticks:* the standard term, used by professionals as well as textbooks.

### 1.2 Computer languages

**Definition.** A **computer (programming) language** is a set of words, symbols and grammatical rules used to write **instructions** that a computer can carry out. A set of such instructions is a **program**; the person who writes it is a **programmer**.

**Key facts — the three generations of language**

| Level | Language | Description |
|---|---|---|
| **Low level** | **Machine language** (1st generation) | Written entirely in **binary — 0s and 1s**. The **only** language the computer understands directly. Fastest to execute, extremely hard for humans to write, and machine-dependent |
| **Low level** | **Assembly language** (2nd generation) | Uses short symbolic codes called **mnemonics** — ADD, SUB, MOV, LOAD, STORE. Easier than binary but still machine-dependent. Translated by an **assembler** |
| **High level** | **High-level languages** (3rd generation onward) | Written in English-like statements — **Python, Java, C, C++, BASIC, Scratch**. Easy to learn, machine-independent (portable), but must be translated before running |

**Key facts — language translators**

| Translator | Converts | How it works |
|---|---|---|
| **Assembler** | Assembly → machine language | Line by line |
| **Compiler** | High-level → machine language | Translates the **whole program at once**, then runs it. Reports all errors together. Faster execution. Used by C, C++, Java |
| **Interpreter** | High-level → machine language | Translates and runs **one line at a time**, stopping at the first error. Easier to debug, slower to run. Used by Python, BASIC |

**Other essential terms**

- **Source code** — the program as the programmer writes it. **Object code** — the machine-language version produced by the translator.
- **Syntax** — the grammar rules of a language. A **syntax error** breaks those rules and the program will not run. A **logical error** breaks no rule but produces the wrong answer.
- **Debugging** — finding and removing errors (**bugs**) from a program.
- **Algorithm** — a step-by-step method of solving a problem, written in ordinary language. **Flowchart** — the same method drawn as a diagram. **Pseudocode** — the same method written in a program-like but informal style.

**Worked example**

Q: *"State two differences between a compiler and an interpreter, and say which you would prefer while learning to program."*
A: (i) A **compiler** translates the entire program in one go and produces a complete machine-language file, whereas an **interpreter** translates and executes one statement at a time. (ii) A compiler reports **all** the errors in the program together at the end of translation, while an interpreter stops at the **first** error it meets.
While learning, an **interpreter** is preferable: because it halts at the first mistake and names the line, a beginner can find and fix errors one at a time instead of facing a long list at once. This is one reason Python, an interpreted language, is widely used for teaching.

**Common errors**

- Saying the computer "understands" high-level languages — it understands **only** machine language.
- Confusing **compiler** with **interpreter** (whole program vs one line).
- Confusing a **syntax** error (rule broken, program won't run) with a **logical** error (program runs, gives wrong answer).
- Calling HTML a programming language — it is a **markup** language, used to structure web pages, not to give instructions with logic.

> **🧠 Mnemonic — the three levels of language**
> **"Machines Assemble High"** → Machine → Assembly → High-level
> Machine = 0s and 1s · Assembly = mnemonics (ADD, MOV) · High-level = English-like
> *Why it sticks:* the sentence climbs from what the machine understands to what humans understand.

> **🧠 Mnemonic — compiler vs interpreter**
> **"Compiler = Complete; Interpreter = Individual."**
> Compiler translates the **complete** program at once; interpreter translates **individual** lines.
> *Why it sticks:* both words begin with the same letter as their behaviour — **C** for complete, **I** for individual.

> **🧠 Mnemonic — syntax vs logical error**
> **"Syntax = it won't RUN; Logic = it runs WRONG."**
> *Why it sticks:* six words separate the two error types that examiners always pair.

---

## Unit 2 — Operating system basics

### 2.1 What an operating system is, and what it does

**Definition.** An **operating system (OS)** is **system software** that controls and manages all the hardware and software of a computer, and acts as the **interface between the user and the machine**. It is the first program loaded when the computer starts, and the last to close.

**Key facts — functions of an operating system**

1. **Process management** — decides which program gets the processor and for how long.
2. **Memory management** — allocates and frees RAM for each running program.
3. **File management** — creates, opens, saves, renames, copies, moves and deletes files and folders.
4. **Device (input/output) management** — controls the keyboard, mouse, printer and other devices through **device drivers**.
5. **User interface** — provides the way you interact with the machine (see 2.2).
6. **Security** — passwords, user accounts, permissions, protection against unauthorised access.
7. **Booting** — starting the computer up and loading the OS into memory.

**Key facts — kinds of software**

| Type | Purpose | Examples |
|---|---|---|
| **System software** | Runs and manages the computer itself | Operating systems, device drivers, utilities, language translators |
| **Application software** | Does a job for the user | Word processor, spreadsheet, browser, games, paint programs |
| **Utility software** | Maintains and protects the system | Antivirus, disk cleanup, file compression, backup |

**Common operating systems**: **Windows** (Microsoft), **macOS** (Apple), **Linux/Ubuntu** (open source and free), **Android** (mobile, based on Linux), **iOS** (Apple mobile), **Chrome OS**.

**Types of OS by working method**

- **Single-user** (one person at a time — a home PC) vs **multi-user** (many users at once — a mainframe).
- **Single-tasking** (one job at a time) vs **multi-tasking** (several programs at once — all modern OSs).
- **Real-time OS** — responds within a strictly fixed time; used in air-traffic control, medical equipment, robotics.

**Worked example**

Q: *"Your computer is playing music, downloading a file and running a word processor at the same time. Which function of the operating system makes this possible, and how?"*
A: This is **process management** in a **multi-tasking** operating system. The computer has only a limited number of processor cores, so the OS cannot truly run every program at the same instant. Instead it divides processor time into very small slices and switches rapidly between the music player, the download and the word processor, giving each a slice in turn. The switching is so fast that all three appear to run simultaneously. **Memory management** supports this by giving each program its own separate area of RAM, so that one program cannot overwrite another's data.

**Common errors**

- Calling the OS an application — it is **system software**.
- Saying antivirus is an operating system — it is **utility** software.
- Saying multi-tasking means the processor does several things "at exactly the same moment" — it usually switches between them very fast.
- Forgetting that Android and iOS are operating systems too.

> **🧠 Mnemonic — functions of an operating system**
> **"PM-FD-USB"**
> P — **P**rocess management
> M — **M**emory management
> F — **F**ile management
> D — **D**evice management
> U — **U**ser interface
> S — **S**ecurity
> B — **B**ooting
> *Why it sticks:* it ends in **USB**, which you can see plugged into the machine the OS is managing.

> **🧠 Mnemonic — types of software**
> **"SAU"** → *"System runs it, Application uses it, Utility mends it."*
> *Why it sticks:* three words, three roles, and each verb names exactly what that software does.

### 2.2 The graphical user interface — desktop, files and folders

**Definition.** A **user interface** is the means by which a person interacts with a computer. A **GUI (Graphical User Interface)** uses pictures — windows, icons, menus and a pointer — rather than typed commands. A **CLI (Command Line Interface)** requires the user to type commands.

**Key facts — parts of the desktop**

| Element | What it is |
|---|---|
| **Desktop** | The main screen you see after the computer starts, the working surface |
| **Icon** | A small picture representing a file, folder, program or device |
| **Wallpaper** | The background image of the desktop |
| **Taskbar** | The strip (usually at the bottom in Windows) showing the Start button, open programs, and the system tray with the clock |
| **Start menu** | Lists installed programs and settings |
| **Window** | A rectangular frame in which a program runs. Has a **title bar**, **minimise**, **maximise/restore** and **close** buttons, **scroll bars**, **menu bar/ribbon** and **status bar** |
| **Recycle Bin / Trash** | Holds deleted files until it is emptied; files can be **restored** from it |
| **Shortcut** | An icon that points to a file stored elsewhere; deleting a shortcut does not delete the file (its icon carries a small arrow) |

**Key facts — files and folders**

1. A **file** is a named collection of related data stored as a unit. A **folder (directory)** is a container that holds files and other folders (**sub-folders**).
2. A **filename** has two parts: the **name** and an **extension** after a dot, which tells the computer what kind of file it is.

| Extension | File type |
|---|---|
| .docx / .odt | Word-processed document |
| .xlsx / .ods | Spreadsheet |
| .pptx / .odp | Presentation |
| .txt | Plain text |
| .pdf | Portable document |
| .jpg, .png, .gif | Image |
| .mp3, .wav | Audio |
| .mp4, .avi | Video |
| .exe | Executable program (Windows) |
| .html | Web page |
| .py | Python program |

3. **File path** — the address of a file, e.g. `C:\Users\Riya\Documents\Project\report.docx`.
4. Illegal characters in Windows filenames: **\ / : * ? " < > |**

**Essential operations and shortcuts**

| Task | Shortcut |
|---|---|
| Copy | Ctrl + C |
| Cut | Ctrl + X |
| Paste | Ctrl + V |
| Undo | Ctrl + Z |
| Redo | Ctrl + Y |
| Save | Ctrl + S |
| Select all | Ctrl + A |
| Find | Ctrl + F |
| Print | Ctrl + P |
| New folder | Ctrl + Shift + N |
| Rename | F2 |
| Delete to Recycle Bin | Delete |
| Delete permanently | Shift + Delete |
| Switch between open programs | Alt + Tab |
| Refresh | F5 |
| Help | F1 |

**Worked example**

Q: *"Explain the difference between Cut-Paste and Copy-Paste, and between Delete and Shift+Delete."*
A: **Copy-Paste** makes a duplicate: the original file stays where it is and a second identical copy appears at the destination. **Cut-Paste** moves the file: it is removed from the original location and placed at the destination, so only one copy exists afterwards. **Delete** sends a file to the **Recycle Bin**, from which it can be restored if you change your mind. **Shift + Delete** removes the file **permanently**, bypassing the Recycle Bin, so it cannot be restored by ordinary means — which is why it should be used with care.

**Common errors**

- Saying a shortcut *is* the file — deleting the shortcut leaves the file untouched.
- Believing Shift + Delete files go to the Recycle Bin.
- Typing a colon or a slash in a filename.
- Confusing **Minimise** (hides the window to the taskbar, program still running) with **Close** (ends the program).

> **🧠 Mnemonic — GUI**
> **"WIMP"** — the classic name for a graphical interface
> W — **W**indows
> I — **I**cons
> M — **M**enus
> P — **P**ointer
> *Why it sticks:* the standard term in computing textbooks worldwide, and a graphical interface really is the "soft" alternative to typing commands.

> **🧠 Mnemonic — the clipboard shortcuts**
> **"X-C-V sit together on the keyboard: Cut, Copy, Paste."**
> Ctrl+**X** cut (scissors cross) · Ctrl+**C** copy (C for copy) · Ctrl+**V** paste (V is the arrow pointing down into place)
> *Why it sticks:* the three keys are physically side by side, in the order you use them.

> **🧠 Mnemonic — Delete vs Shift+Delete**
> **"Delete = Bin; Shift+Delete = Gone."**
> *Why it sticks:* four words, and the consequence of getting it wrong is memorable enough on its own.

---

## Unit 3 — Word processing (advanced formatting, mail merge)

### 3.1 Advanced formatting

**Definition.** **Word processing** is the creation, editing, formatting and printing of text documents using software such as **MS Word**, **LibreOffice Writer** or **Google Docs**. **Formatting** is changing the appearance of a document without changing its content.

**Key facts — the three levels of formatting**

| Level | What it changes | Examples |
|---|---|---|
| **Character (font) formatting** | Individual letters and words | Font face, size, colour, **bold**, *italic*, underline, strikethrough, superscript (x²), subscript (H₂O), change case, highlight, text effects |
| **Paragraph formatting** | Whole paragraphs | Alignment (left, centre, right, justify), line spacing, space before/after, indentation (first-line, hanging), bullets and numbering, borders and shading, tab stops |
| **Page formatting** | The whole page or document | Margins, orientation (portrait/landscape), paper size, columns, page borders, headers and footers, page numbers, watermark, page colour |

**Advanced features at this level**

1. **Find and Replace** (Ctrl+H) — locate every occurrence of a word and change it automatically throughout the document.
2. **Styles** — a saved set of formatting (Heading 1, Heading 2, Normal) applied with one click; changing the style updates every paragraph using it.
3. **Tables** — Insert → Table; rows, columns and cells; merge and split cells; borders and shading; table styles.
4. **Header and footer** — repeated text at the top and bottom of every page; commonly holds the title, the page number and the date.
5. **Page numbers** — Insert → Page Number, inserted as a field that updates automatically.
6. **Bullets and numbering**, including **multilevel lists**.
7. **Insert objects** — pictures, shapes, WordArt, SmartArt, charts, symbols, text boxes; **text wrapping** decides how text flows around a picture (In Line with Text, Square, Tight, Behind Text, In Front of Text).
8. **Spelling and Grammar check** (F7); red wavy underline = possible spelling error, blue/green = possible grammar error.
9. **Word Count**, **Thesaurus** (Shift+F7).
10. **Print Preview** before printing (Ctrl+P shows it in modern versions).

**Rules**

- **Select first, then format.** Nothing can be formatted until it is selected.
- Use **styles** rather than manual formatting for headings — it keeps a long document consistent and lets you generate a table of contents automatically.
- **Justified** alignment straightens both margins; **centre** is for titles, not body text.
- Never use repeated spaces to position text — use **tabs**, **indents** or a **table**.
- Save early and often (Ctrl+S), and use **Save As** to keep the original when making a variant.

**Worked example**

Q: *"You have typed a 12-page project. The teacher asks that the title of each chapter be in Arial 16 pt bold blue, that every page carry your name at the top and the page number at the bottom, and that the word 'colour' be changed to 'color' throughout. List the steps."*
A:
1. **Chapter titles** — select the first title, apply Home → Font: Arial, Size 16, **Bold**, Font Colour blue. Then with it still selected, right-click the **Heading 1** style → *Update Heading 1 to Match Selection*, and apply Heading 1 to every other chapter title with one click each.
2. **Name at the top** — Insert → Header → type your name → it now repeats on every page.
3. **Page number at the bottom** — Insert → Page Number → Bottom of Page → choose a position; the numbers update automatically as the document grows.
4. **Change the spelling throughout** — Ctrl+H (Find and Replace) → Find what: *colour*, Replace with: *color* → **Replace All**.
5. Ctrl+S to save.

**Common errors**

- Formatting without selecting the text first.
- Typing the page number by hand on each page, so that it does not update when pages are added.
- Pressing Enter repeatedly to reach a new page instead of inserting a **page break** (Ctrl+Enter).
- Using the space bar to centre a heading.
- Using **Replace All** without checking — it will also change *colours* to *colors* and may change words you did not intend.

> **🧠 Mnemonic — the three levels of formatting**
> **"CPP"** → *"Character, Paragraph, Page"* — *"Cats Prefer Pillows."*
> Smallest unit → medium unit → largest unit.
> *Why it sticks:* the three levels are in order of increasing size, which is also the order textbooks and exam questions use.

> **🧠 Mnemonic — the golden rule of all formatting**
> **"Select, then Set."**
> Nothing changes until something is selected.
> *Why it sticks:* two S-words; it is the single most common reason a student's formatting "doesn't work".

> **🧠 Mnemonic — the four alignments**
> **"LCRJ"** → *"Left, Centre, Right, Justify"* — and the shortcuts run in the same order: **Ctrl+L, Ctrl+E, Ctrl+R, Ctrl+J**.
> (Note Centre is Ctrl+**E**, because Ctrl+C is already Copy.)
> *Why it sticks:* the odd one out — Ctrl+E — has a reason, and reasons are remembered better than lists.

### 3.2 Mail merge

**Definition.** **Mail merge** is a word-processing feature that combines a **standard letter (main document)** with a **list of names and addresses (data source)** to produce **many personalised copies** of the same letter automatically.

**Key facts — the three components**

1. **Main document** — the letter, certificate, label or envelope that stays the same for everyone, containing **merge fields** in the places where the details must change.
2. **Data source** — the list of variable information, held as a table with a **header row** naming the fields (First Name, Class, Address, City, PIN) and one **record** per recipient. It may be a Word table, an Excel worksheet, an Access database or Outlook contacts.
3. **Merged document** — the final output, one personalised copy per record.

**Key terms**

- **Merge field** — a placeholder such as `«First_Name»` that will be replaced by the actual value from the data source.
- **Record** — one complete row of the data source (all the details of one recipient).
- **Field** — one column of the data source (one piece of information, e.g. City).

**Rules — the six steps (Mailings tab in MS Word)**

1. **Start Mail Merge** — choose the document type (Letters, Envelopes, Labels, E-mail Messages).
2. **Select Recipients** — type a new list, or use an existing list (an Excel file), or choose from Outlook contacts.
3. **Write the letter** and **Insert Merge Fields** where the personalised information should appear.
4. **Preview Results** — step through the records to check that the letter reads correctly for each one.
5. **Edit Recipient List** if needed — sort, filter, or untick recipients to exclude.
6. **Finish & Merge** — Print Documents, or Edit Individual Documents to produce one long file containing every copy.

**Advantages**

- Saves an enormous amount of time compared with typing each letter.
- Eliminates typing errors caused by repetition.
- One correction to the main document corrects every copy.
- The same data source can be reused for letters, envelopes and labels.

**Worked example**

Q: *"Your school must send the same invitation letter to 200 parents, each addressed personally with the parent's name, the student's name and the class. Explain how mail merge would be used."*
A:
1. Type the invitation once as the **main document**, leaving the personal details out.
2. Prepare the **data source** — an Excel sheet whose header row reads *Parent Name, Student Name, Class, Address*, with 200 rows below, one per family.
3. On the Mailings tab, choose **Start Mail Merge → Letters**, then **Select Recipients → Use an Existing List** and pick the Excel file.
4. Place the cursor after "Dear" and **Insert Merge Field → Parent_Name**; do the same for *Student_Name* and *Class* where those details belong.
5. Click **Preview Results** and scroll through a few records to confirm that each letter reads correctly.
6. Click **Finish & Merge → Print Documents → All**. Word produces 200 individually addressed letters from a single typed page.

**Common errors**

- Forgetting the **header row** in the data source, so the first recipient's details are used as field names.
- Typing the field name by hand as text instead of using **Insert Merge Field** — the placeholder must be inserted as a field, not typed.
- Leaving a blank row in the middle of the data source, which produces a blank letter.
- Confusing the **record** (a row, one recipient) with the **field** (a column, one item of information).
- Merging before previewing, and printing 200 wrong letters.

> **🧠 Mnemonic — the three parts of a mail merge**
> **"Main + Data = Merged."**
> **M**ain document (same for all) + **D**ata source (different for each) = **M**erged documents.
> *Why it sticks:* it is literally an addition sum, and it names all three parts in the order they are created.

> **🧠 Mnemonic — record vs field**
> **"Record = Row; Field = Column."**
> **R** and **R** together; the other pair is left over.
> *Why it sticks:* both start with R, so the remaining word must be the column.

> **🧠 Mnemonic — the mail-merge steps**
> **"S-S-W-P-E-F"** → *"Start, Select, Write, Preview, Edit, Finish"*
> Try: **"Some Students Write Perfect Exams Finally."**
> *Why it sticks:* six steps in the exact order of the buttons across the Mailings tab, left to right.

---

## Unit 4 — Spreadsheets: introduction and simple formulas

### 4.1 Introduction to spreadsheets

**Definition.** A **spreadsheet** is an application that arranges data in a grid of **rows and columns**, and can perform calculations on that data automatically. Common programs: **MS Excel**, **LibreOffice Calc**, **Google Sheets**.

**Key facts — the anatomy of a worksheet**

| Term | Meaning |
|---|---|
| **Workbook** | The whole file; contains one or more worksheets |
| **Worksheet (sheet)** | A single grid page within the workbook |
| **Column** | A vertical line of cells, named with **letters** — A, B, C … Z, AA, AB … |
| **Row** | A horizontal line of cells, named with **numbers** — 1, 2, 3 … |
| **Cell** | The rectangle where a row and column meet, the basic unit of a spreadsheet |
| **Cell address (reference)** | The column letter followed by the row number — **B7** means column B, row 7. Always letter first |
| **Active cell** | The currently selected cell, outlined by a dark border |
| **Name Box** | Displays the address of the active cell (top left) |
| **Formula Bar** | Displays and lets you edit the contents of the active cell |
| **Range** | A block of cells, written with a colon — **A1:A10** (a column), **B2:D5** (a rectangle) |
| **Cell pointer** | The highlighted rectangle marking the active cell |

**Key facts — what a cell can hold**

1. **Label (text)** — words; aligns **left** by default.
2. **Value (number)** — numbers, dates, times, currency; aligns **right** by default.
3. **Formula** — a calculation, always beginning with an **equals sign (=)**.

**Uses of a spreadsheet**: budgets and accounts, marksheets and report cards, attendance registers, inventories and stock lists, timetables, survey results, and charts made from any of these.

**Basic operations**

- Move: arrow keys, Tab (right), Enter (down), Ctrl+Home (to A1).
- Enter data and press **Enter** or **Tab** to confirm; **Esc** to cancel.
- **AutoFill** — drag the small square at the bottom-right of a cell (the **fill handle**) to continue a series: typing *January* and dragging gives February, March…; typing 1 and 2 and dragging gives 3, 4, 5…
- Insert/delete rows and columns; adjust column width by double-clicking the boundary.
- Format cells: number formats (currency ₹, percentage, date), borders, shading, merge and centre, wrap text.
- **Sort** data (A→Z, smallest to largest) and **Filter** to display only chosen rows.
- **Charts** — select the data, then Insert → Chart. **Column/bar** for comparison, **line** for change over time, **pie** for parts of a whole.

**Worked example**

Q: *"Write the address of the cell in the fourth column and the ninth row, and the range covering the first five cells of column C."*
A: The fourth column is **D** and the ninth row is **9**, so the cell address is **D9**. The first five cells of column C are C1, C2, C3, C4 and C5, so the range is **C1:C5**.

**Common errors**

- Writing a cell address as *7B* — it is always the **column letter first**, then the row number: **B7**.
- Confusing the **workbook** (the file) with the **worksheet** (one page in it).
- Using a colon for a single cell.
- Typing numbers with units inside the cell (*45 kg*) — this makes them text and they will not calculate. Put the unit in the column heading instead.

> **🧠 Mnemonic — cell address order**
> **"Columns are Capitals, Rows are Roman numbers — Letter before Number, always."**
> B7 ✔ · 7B ✗
> *Why it sticks:* the alphabet comes before counting when children learn, and the same order applies here.

> **🧠 Mnemonic — what a cell can hold**
> **"L-V-F"** → *"Label, Value, Formula"* — *"Left, Right, Equals."*
> Labels align **left** · Values align **right** · Formulas begin with **=**
> *Why it sticks:* the alignment is a free check — if a number sits on the left, the spreadsheet is treating it as text.

> **🧠 Mnemonic — which chart to use**
> **"Compare = Column; Change = Line; Chunk of a whole = Pie."**
> *Why it sticks:* the three C's each pair with the chart type that begins with the same sound.

### 4.2 Simple formulas

**Definition.** A **formula** is an instruction typed into a cell that tells the spreadsheet to perform a calculation. Every formula **must begin with an equals sign (=)**. A **function** is a ready-made formula built into the program, such as SUM or AVERAGE.

**Key facts — operators**

| Operator | Meaning | Example |
|---|---|---|
| + | Addition | =A1+B1 |
| − | Subtraction | =A1-B1 |
| * | Multiplication | =A1*B1 |
| / | Division | =A1/B1 |
| ^ | Exponent (power) | =A1^2 |
| % | Percentage | =A1*10% |
| = < > <= >= <> | Comparison | =A1>50 |

**Key facts — the order of operations**

Spreadsheets follow **BODMAS/BEDMAS**: **Brackets → Exponents (Orders) → Division and Multiplication (left to right) → Addition and Subtraction (left to right)**.

**Key facts — essential functions**

| Function | Purpose | Example |
|---|---|---|
| **=SUM(range)** | Adds all the numbers in a range | =SUM(B2:B11) |
| **=AVERAGE(range)** | Arithmetic mean | =AVERAGE(B2:B11) |
| **=MAX(range)** | Largest value | =MAX(B2:B11) |
| **=MIN(range)** | Smallest value | =MIN(B2:B11) |
| **=COUNT(range)** | How many cells contain **numbers** | =COUNT(B2:B11) |
| **=COUNTA(range)** | How many cells are **not empty** | =COUNTA(A2:A11) |
| **=PRODUCT(range)** | Multiplies all values | =PRODUCT(A1:A3) |
| **=ROUND(number, digits)** | Rounds to the given decimal places | =ROUND(C2,2) |
| **=IF(test, value_if_true, value_if_false)** | Makes a decision | =IF(B2>=33,"Pass","Fail") |
| **=TODAY()** | Inserts today's date | =TODAY() |

**Rules**

1. Begin every formula with **=**. Without it, the entry is stored as plain text.
2. Use **cell references, not typed numbers**, so the result updates automatically when the data changes. Prefer `=A1+B1` to `=25+30`.
3. **Relative reference** (A1) changes when the formula is copied to another cell; **absolute reference** (`$A$1`, made with the **F4** key) does not change. A **mixed** reference locks only the row (`A$1`) or only the column (`$A1`).
4. Ranges use a colon: **SUM(B2:B11)** adds ten cells. Separate individual cells with commas: **SUM(B2,B5,B9)**.
5. Text inside a function must be in **double quotation marks**: `=IF(B2>=33,"Pass","Fail")`.
6. Every opening bracket needs a closing bracket.

**Common error messages**

| Error | Meaning |
|---|---|
| **#DIV/0!** | Division by zero or by an empty cell |
| **#NAME?** | A function name is misspelt, or text was typed without quotation marks |
| **#VALUE!** | A calculation was attempted on text |
| **#REF!** | The formula refers to a cell that has been deleted |
| **#####** | The column is too narrow to display the result — widen the column |
| **#N/A** | A value is not available |

**Worked example**

A marksheet has student names in column A (rows 2 to 11), and marks out of 100 in columns B (English), C (Maths) and D (Science). Write formulas for the total, the average, the highest total in the class, and a Pass/Fail result at 33 marks.

| Requirement | Formula in row 2 |
|---|---|
| Total marks for the first student | **=SUM(B2:D2)** |
| Average marks for the first student | **=AVERAGE(B2:D2)** |
| Percentage | **=E2/300*100** (where E2 holds the total) |
| Highest total in the class | **=MAX(E2:E11)** |
| Lowest total in the class | **=MIN(E2:E11)** |
| Number of students | **=COUNT(E2:E11)** |
| Pass or fail in English | **=IF(B2>=33,"Pass","Fail")** |

Copy each formula down from row 2 to row 11 with the fill handle; the relative references adjust automatically so that row 3's formula reads `=SUM(B3:D3)`, and so on.

Checking the percentage formula: if the total in E2 is 240, then `=240/300*100`. By BODMAS, the division is performed first: 240 ÷ 300 = 0.8; then 0.8 × 100 = **80**. The cell displays 80.

**Common errors**

- Omitting the **=** so the formula shows as text.
- Typing `=SUM(B2+C2+D2)` — SUM does not need the plus signs; either `=SUM(B2:D2)` or `=B2+C2+D2`.
- Using `=SUM(B2:B11)` when the cells were meant to be individual and non-adjacent.
- Forgetting the quotation marks in IF, which produces **#NAME?**.
- Copying a formula that should have used an **absolute** reference, so the range slides down the sheet and the answer goes wrong.
- Panicking at `#####`, which only means the column is too narrow.

> **🧠 Mnemonic — every formula begins the same way**
> **"No equals, no answer."**
> Type = first, always.
> *Why it sticks:* it is the single most common mistake in the first spreadsheet lesson.

> **🧠 Mnemonic — order of operations**
> **BODMAS**
> B — **B**rackets
> O — **O**rders (powers, indices)
> D — **D**ivision
> M — **M**ultiplication
> A — **A**ddition
> S — **S**ubtraction
> *Why it sticks:* the standard mnemonic you already use in Mathematics — the spreadsheet obeys exactly the same rule. Remember that D and M rank equally (left to right), as do A and S.

> **🧠 Mnemonic — the five basic functions**
> **"SAM-CM"** → *"SUM, AVERAGE, MAX, MIN, COUNT"*
> Try: **"Sam Always Makes Many Counts."**
> *Why it sticks:* these five cover the great majority of Class 6 spreadsheet questions.

> **🧠 Mnemonic — relative vs absolute reference**
> **"$ = Stay."**
> `A1` moves when copied · `$A$1` **stays** anchored · press **F4** to add the dollars.
> *Why it sticks:* the dollar sign looks like a pin holding the reference in place.

---

## Unit 5 — Presentation software

### 5.1 Creating and running a presentation

**Definition.** **Presentation software** creates a **slide show** — a sequence of screens combining text, pictures, sound, video and animation — used to present information to an audience. Common programs: **MS PowerPoint**, **LibreOffice Impress**, **Google Slides**, **Canva**.

**Key facts — the vocabulary**

| Term | Meaning |
|---|---|
| **Presentation** | The whole file (.pptx / .odp) |
| **Slide** | One page or screen of the presentation |
| **Layout** | The arrangement of placeholders on a slide — Title Slide, Title and Content, Two Content, Blank |
| **Placeholder** | A dotted box that holds text or an object |
| **Theme / Design template** | A ready-made set of colours, fonts and background applied to the whole presentation |
| **Slide Master** | The master slide; a change made here applies to every slide |
| **Transition** | The visual effect **between** one slide and the next |
| **Animation** | The effect applied to an **object on** a slide — entrance, emphasis, exit, motion path |
| **Speaker notes** | Notes visible to the presenter, not to the audience |
| **Handout** | Printed version with several slides per page |
| **Slide Show view** | Full-screen presentation mode (**F5** from the start, **Shift+F5** from the current slide) |

**Views**

- **Normal view** — for creating and editing a slide.
- **Slide Sorter view** — thumbnails of all slides; used to reorder, copy, hide or delete slides.
- **Reading / Slide Show view** — for presenting.
- **Notes Page view** — for writing speaker notes.
- **Outline view** — text only, for planning the structure quickly.

**Shortcuts during a show**

| Action | Key |
|---|---|
| Start from the beginning | F5 |
| Start from current slide | Shift + F5 |
| Next slide | Enter, Space, → or click |
| Previous slide | Backspace or ← |
| Go to slide n | type n then Enter |
| Black screen / restore | B |
| White screen / restore | W |
| End the show | Esc |

**Rules — the design principles examiners expect**

1. **One idea per slide.**
2. The **6 × 6 rule** — at most about six bullet points per slide and about six words per bullet. Slides carry **key points**, not paragraphs; the speaker supplies the detail.
3. Use a **large, plain font** — 28–32 pt for body text, 36–44 pt for titles. Sans-serif faces (Arial, Calibri, Verdana) read better on screen.
4. **Contrast**: dark text on a light background, or light text on a dark background. Never dark on dark.
5. Keep the **design consistent** — the same theme, colours and fonts throughout. Use the **Slide Master** to enforce it.
6. Use **images, charts and diagrams** instead of describing data in words.
7. Use animation and transition **sparingly**; they should support the message, not distract from it.
8. Check **spelling** — an error is far more visible projected on a wall than on paper.

**Worked example**

Q: *"You must make a six-slide presentation on 'Save Water' for the school assembly. Outline the slides and state two design decisions."*
A:
- **Slide 1 — Title slide**: "Save Water, Save Life", with your name and class.
- **Slide 2 — The problem**: three bullets with a photograph of a dry riverbed.
- **Slide 3 — How much water we have**: a pie chart showing 97% salt water, 3% fresh, most of it frozen.
- **Slide 4 — Where water is wasted**: a column chart of household usage.
- **Slide 5 — What we can do**: five short action points, each with a small icon.
- **Slide 6 — Closing**: one strong line and a thank-you.
Design decisions: (i) apply a single blue-and-white **theme** through the **Slide Master** so that every slide looks consistent; (ii) follow the **6 × 6 rule** and use a single gentle transition (Fade) for all slides, so the audience listens to the speaker rather than watching the effects.

**Common errors**

- Writing whole paragraphs on a slide and reading them aloud.
- Using a different theme, font or colour on each slide.
- Applying a different loud animation to every object.
- Using a small font that the back row cannot read.
- Confusing **transition** (between slides) with **animation** (on objects within a slide).

> **🧠 Mnemonic — transition vs animation**
> **"Transition Travels between slides; Animation Acts on objects."**
> *Why it sticks:* the first letters match — **T** for travel between, **A** for act on.

> **🧠 Mnemonic — good slide design**
> **"6 × 6 and BIG"**
> **6 × 6** — about six bullets, about six words each.
> **B** — **B**ig font (28 pt and above)
> **I** — **I**mages instead of long text
> **G** — **G**ood contrast between text and background
> *Why it sticks:* two numbers and three letters cover every design mark in the paper.

> **🧠 Mnemonic — the presentation views**
> **"NSRO"** → *"Normal, Sorter, Reading (Slide Show), Outline"*
> Normal to **build**, Sorter to **arrange**, Slide Show to **present**, Outline to **plan**.
> *Why it sticks:* each view is tied to the verb you use it for.

---

## Unit 6 — Block coding and text-based coding concepts

### 6.1 Block coding

**Definition.** **Block coding (visual programming)** is a way of writing programs by **dragging and joining coloured blocks** that represent instructions, instead of typing text. Because the blocks only fit together in valid combinations, **syntax errors are impossible**. The best-known environment is **Scratch** (from MIT); others include Blockly, Code.org and mBlock.

**Key facts — Scratch vocabulary**

| Term | Meaning |
|---|---|
| **Sprite** | A character or object that can be moved and controlled |
| **Stage** | The background area where the sprites act |
| **Backdrop** | The picture displayed on the stage |
| **Script** | A set of blocks joined together to make a program |
| **Block palette** | The categorised list of blocks on the left |
| **Costume** | One of a sprite's alternative appearances; switching costumes creates animation |

**The block categories (Scratch)**

| Category | Colour | Purpose |
|---|---|---|
| **Motion** | Blue | Move, turn, go to x-y, point in direction |
| **Looks** | Purple | Say, think, change costume, show/hide, change size |
| **Sound** | Magenta | Play sound, change volume |
| **Events** | Yellow | *when green flag clicked*, *when key pressed*, *when sprite clicked* — every script begins with an event ("hat") block |
| **Control** | Orange | *repeat*, *forever*, *if…then*, *if…then…else*, *wait* |
| **Sensing** | Light blue | *touching?*, *ask and wait*, *key pressed?* |
| **Operators** | Green | Arithmetic (+ − × ÷), comparison (< = >), logic (and, or, not), random |
| **Variables** | Orange | Create and change a variable; make a list |

**Key facts — the coordinate system**

The Scratch stage is **480 units wide and 360 units high**, with **(0, 0) at the centre**. x runs from **−240** (left) to **+240** (right); y runs from **−180** (bottom) to **+180** (top).

**Rules**

- Every script starts with an **event block**, most often *when green flag clicked*.
- Blocks execute **top to bottom**, in order.
- **Loops** repeat instructions: *repeat 10* runs a fixed number of times, *forever* never stops, *repeat until* runs while a condition is false.
- **Conditionals** make decisions: *if…then* does something only when a condition is true; *if…then…else* chooses between two paths.
- A **variable** is a named box that stores a value which can change while the program runs — a score, a name, a countdown.

**Worked example**

Q: *"Write, in block form, a script that makes a cat sprite walk to the right across the stage, bouncing back when it reaches the edge, and meow each time it turns."*
A:
```
when green flag clicked
    go to x: -200  y: 0
    point in direction 90
    forever
        move 5 steps
        if on edge, bounce
        if <touching edge?> then
            play sound "Meow"
```
Explanation: the *when green flag clicked* event starts the script; the sprite is placed at the left of the stage (x = −200) facing right (direction 90). The **forever** loop keeps the sprite moving 5 steps at a time; *if on edge, bounce* reverses its direction at either edge; and the **if…then** conditional plays the meow only at the moment it is touching an edge.

**Common errors**

- Forgetting the **event block**, so nothing happens when the flag is clicked.
- Using *forever* where *repeat 10* is needed, so the program never ends.
- Confusing the **stage** with the **sprite**, and attaching a script to the wrong one.
- Getting the y-axis backwards — in Scratch, **larger y is higher up**.

> **🧠 Mnemonic — the eight Scratch block categories**
> **"My Lovely Sister Eats Chocolate, Says Owen Variously"**
> M — **M**otion
> L — **L**ooks
> S — **S**ound
> E — **E**vents
> C — **C**ontrol
> S — **S**ensing
> O — **O**perators
> V — **V**ariables
> *Why it sticks:* the order is the order of the palette down the left-hand side of the screen.

> **🧠 Mnemonic — every script needs a starter**
> **"No hat, no run."**
> The event block ("hat" block) is the only thing that can start a script.
> *Why it sticks:* the block is literally shaped like a hat sitting on top of the script.

### 6.2 Text-based coding concepts

**Definition.** **Text-based coding** means writing a program as **typed statements** in a programming language such as **Python**, **Java** or **C**, rather than by joining blocks. Everything that block coding does with shapes, text coding does with words and punctuation — and the **concepts are identical**.

**Key facts — the core concepts, with their block equivalents**

| Concept | What it means | Scratch block | Python equivalent |
|---|---|---|---|
| **Sequence** | Instructions run one after another in order | Blocks stacked downward | Lines typed one below the other |
| **Variable** | A named store for a value that can change | *set score to 0* | `score = 0` |
| **Input** | Getting data from the user | *ask "What is your name?" and wait* | `name = input("What is your name? ")` |
| **Output** | Displaying a result | *say "Hello"* | `print("Hello")` |
| **Selection (conditional)** | Choosing between paths | *if…then…else* | `if x > 10:` … `else:` |
| **Iteration (loop)** | Repeating instructions | *repeat 10* / *forever* | `for i in range(10):` / `while True:` |
| **Operator** | Calculating or comparing | green blocks | `+ - * / // % **`, `== != < > <= >=` |
| **Function** | A named, reusable block of code | *define my block* | `def greet():` |
| **Comment** | A note for humans, ignored by the computer | — | `# this is a comment` |

**Key facts — Python specifics at this level**

1. Python statements need **no semicolon** at the end.
2. **Indentation matters**: the lines inside an `if` or a loop must be indented (normally four spaces). Wrong indentation is an error, not a matter of style.
3. Data types: **int** (whole numbers), **float** (decimals), **str** (text in quotes), **bool** (True/False).
4. `input()` always returns **text**; to do arithmetic on it you must convert: `age = int(input("Age? "))`.
5. Python is **case-sensitive**: `Name` and `name` are different variables, and `Print` is not `print`.
6. Rules for naming a variable: letters, digits and underscores only; **cannot begin with a digit**; no spaces; not a reserved keyword (`if`, `for`, `print`, `while`).

**Algorithms and flowcharts**

Before writing any code, plan with an **algorithm** (numbered steps in plain English) or a **flowchart**:

| Flowchart symbol | Shape | Use |
|---|---|---|
| Terminal | Oval | Start / Stop |
| Input-Output | Parallelogram | Read / Print |
| Process | Rectangle | Calculation or assignment |
| Decision | Diamond | A question with Yes/No branches |
| Flow line | Arrow | Direction of flow |

**Worked example**

Problem: *"Read a student's marks and print Pass if the marks are 33 or more, otherwise Fail."*

**Algorithm**
1. Start
2. Read marks
3. If marks ≥ 33, print "Pass"
4. Otherwise print "Fail"
5. Stop

**Python**
```python
# Pass or fail checker
marks = int(input("Enter the marks: "))   # convert the text input to a whole number

if marks >= 33:
    print("Pass")
else:
    print("Fail")
```

**Trace**: if the user types 40, then `marks` holds 40; the test `40 >= 33` is **True**, so the indented line under `if` runs and the program prints **Pass**. If the user types 20, the test is False, the `else` branch runs, and it prints **Fail**.

**Common errors**

- Forgetting the **colon** at the end of an `if`, `else`, `for` or `while` line.
- Wrong or inconsistent **indentation**.
- Using `=` (assignment) where `==` (comparison) is needed: `if x = 5` is an error; `if x == 5` is correct.
- Forgetting `int()` around `input()`, so `"5" + "3"` gives `"53"` instead of 8.
- Writing `Print` with a capital P.
- Leaving off a closing bracket or quotation mark.

> **🧠 Mnemonic — the three building blocks of every program**
> **"SSI"** → *"Sequence, Selection, Iteration"*
> **S**equence — do this, then that
> **S**election — decide (if…else)
> **I**teration — repeat (loops)
> *Why it sticks:* every program ever written, in any language, is made of these three and nothing else.

> **🧠 Mnemonic — = versus ==**
> **"One equals gives; two equals asks."**
> `x = 5` **gives** x the value 5. `x == 5` **asks** whether x is 5.
> *Why it sticks:* it names the purpose, not just the punctuation.

> **🧠 Mnemonic — flowchart shapes**
> **"Oval Starts, Parallelogram Reads, Rectangle Works, Diamond Decides."**
> *Why it sticks:* four shapes, four verbs, and the diamond's pointed shape really does look like a fork in the road.

---

## Unit 7 — Internet: browsing, email, cyber safety and etiquette

### 7.1 Internet and browsing

**Definition.** The **Internet** is a worldwide network of interconnected computer networks that allows computers everywhere to exchange information. The **World Wide Web (WWW)** is the collection of linked documents and pages available on the Internet — the Internet is the **network**, the Web is one **service** running on it.

**Key facts — essential terms**

| Term | Meaning |
|---|---|
| **Web browser** | Software used to view web pages — Chrome, Firefox, Edge, Safari, Opera |
| **Web page** | A single document on the Web, usually written in **HTML** |
| **Website** | A collection of related web pages under one address |
| **Home page** | The first or main page of a website |
| **URL** | Uniform Resource Locator — the address of a page, e.g. `https://www.cisce.org/index.html` |
| **Hyperlink** | Clickable text or image that jumps to another page; the pointer becomes a hand |
| **Search engine** | A website that finds pages matching your keywords — Google, Bing, DuckDuckGo |
| **ISP** | Internet Service Provider — the company that supplies your connection |
| **Download / Upload** | Bringing a file from the Internet to your device / sending one from your device to the Internet |
| **Bookmark / Favourite** | A saved link for quick return |
| **Web server** | The computer that stores a website and serves its pages on request |

**Anatomy of a URL** — `https://www.ncert.nic.in/textbook.html`

| Part | Meaning |
|---|---|
| `https` | **Protocol** — HyperText Transfer Protocol **Secure**; the *s* means the connection is encrypted |
| `www.ncert.nic.in` | **Domain name** — the name of the website |
| `.nic.in` | **Domain type and country code** |
| `/textbook.html` | **Path and file name** of the particular page |

**Common domain types**: `.com` (commercial), `.org` (organisation), `.edu` (education), `.gov` (government), `.net` (network), `.ac` (academic), and country codes such as `.in` (India), `.uk`, `.jp`.

**Rules — searching effectively**

1. Use **specific keywords**, not whole questions: *monsoon onset Kerala date* rather than *when does it rain in Kerala*.
2. Put a phrase in **double quotation marks** to search for those exact words together: `"Tropic of Cancer"`.
3. Use a **minus sign** to exclude a word: `jaguar -car`.
4. Use `site:` to search within one website: `site:ncert.nic.in geography`.
5. **Evaluate the source** before believing it: prefer government (`.gov`, `.nic.in`), educational (`.edu`, `.ac`) and well-known organisational sites; check the date; cross-check an important fact on a second site.
6. Never copy and paste as your own work — **plagiarism**. Read, understand, write in your own words, and cite the source.

**Worked example**

Q: *"You need the exact height of Mount Everest for a project. Describe how you would search and how you would judge the result."*
A: Search with precise keywords such as `Mount Everest official height 2020 Nepal China`, rather than typing a full sentence. Ignore the first result if it is an advertisement. Prefer a page from a government survey department, a national geographic body or a major encyclopedia over a blog or a forum answer. Check the **date** of the page, since the height was jointly revised to 8,848.86 m by Nepal and China in 2020 and older pages give 8,848 m. Confirm the figure on a second reliable site before using it, and note the source in your project's bibliography rather than copying the sentence.

**Common errors**

- Saying the Internet and the World Wide Web are the same thing.
- Confusing a **browser** (Chrome) with a **search engine** (Google) — Chrome is the software you open, Google is a site you visit inside it.
- Typing a whole question and expecting exact results.
- Trusting the first result without checking who wrote it.
- Copying text directly into a project.

> **🧠 Mnemonic — Internet vs Web**
> **"The Internet is the roads; the Web is the traffic."**
> The Internet is the physical network; the Web is one of the services (like email or video calls) that travels over it.
> *Why it sticks:* roads exist whether or not any particular kind of vehicle uses them.

> **🧠 Mnemonic — browser vs search engine**
> **"The Browser is the window; the Search engine is the view."**
> You open Chrome (browser) and go to Google (search engine).
> *Why it sticks:* you cannot see the view without first opening the window.

> **🧠 Mnemonic — parts of a URL**
> **"PDP"** → *"Protocol, Domain, Path"*
> `https://` (protocol) · `www.ncert.nic.in` (domain) · `/textbook.html` (path)
> *Why it sticks:* three parts, read left to right, exactly as they appear in the address bar.

### 7.2 Email

**Definition.** **Email (electronic mail)** is the sending and receiving of messages between users over a computer network. An **email address** has the form **username@domain**, e.g. `riya.sharma@example.com`, and the **@** symbol is read "at".

**Key facts — parts of an email**

| Field | Purpose |
|---|---|
| **To** | The main recipient's address |
| **Cc** (Carbon copy) | Others who should receive a copy; **all recipients can see these addresses** |
| **Bcc** (Blind carbon copy) | Others who receive a copy **without** the other recipients knowing |
| **Subject** | A short line stating what the message is about |
| **Body** | The message itself |
| **Attachment** | A file sent with the message — document, image, PDF |
| **Signature** | Your name and details added automatically at the end |

**Mailbox folders**: **Inbox** (received), **Sent** (sent), **Drafts** (started but not sent), **Spam/Junk** (suspected unwanted mail), **Trash/Bin** (deleted), **Outbox** (waiting to be sent).

**Actions**: **Compose** (write new), **Reply** (to the sender), **Reply All** (to the sender and everyone in To and Cc), **Forward** (send the message on to someone else), **Attach**, **Archive**, **Delete**, **Mark as spam**.

**Rules — email etiquette**

1. Always write a clear, specific **subject** line — never leave it blank.
2. Begin with a proper **greeting** (*Dear Sir/Madam*, *Dear Mrs Nair*, *Hello Aarav*) and end with a **closing** (*Regards*, *Yours sincerely*, *Thank you*) and your **name**.
3. Keep it **short and to the point**; write in **complete sentences**; do not use SMS abbreviations in a formal email.
4. **Do not type in capitals** — capitals are read as SHOUTING.
5. Check **spelling and grammar** before sending, and check that the **attachment is actually attached**.
6. Use **Reply All** only when everyone genuinely needs the reply.
7. Use **Bcc** when emailing a large group, so that you do not expose everyone's address.
8. Never forward chain mail, and never open an attachment from an unknown sender.
9. Reply within a reasonable time; if you cannot answer fully, acknowledge and say when you will.

**Worked example — a short formal email**

```
To:       principal@stjosephs.edu.in
Subject:  Request for permission to use the library on Saturday

Dear Sir,

I am Aarav Sharma of Class 6-B, roll number 14. Our group is preparing
the Science Exhibition model on renewable energy, and we would like to
consult the reference books in the school library.

May we have permission to use the library on Saturday, 1 August 2026,
between 10 a.m. and 12 noon? Our class teacher, Mrs Nair, has agreed to
supervise us.

Thank you for considering our request.

Regards,
Aarav Sharma
Class 6-B
```

Check: specific subject ✔ greeting ✔ who I am ✔ what I want ✔ when ✔ polite close ✔ name and class ✔

**Common errors**

- Sending an email with a blank or vague subject ("Hi", "Important").
- Writing a formal email in chat style, with abbreviations and emoji.
- Clicking **Reply All** on a message sent to the whole class.
- Forgetting the attachment after writing "please find attached".
- Putting a hundred addresses in **To** instead of **Bcc**.

> **🧠 Mnemonic — the email address**
> **"Username @ Domain — 'who' at 'where'."**
> `riya.sharma` (who) **@** `example.com` (where)
> *Why it sticks:* the @ sign literally means "at", so the address reads as a sentence.

> **🧠 Mnemonic — Cc vs Bcc**
> **"Cc = everyone Can see; Bcc = Blind, nobody sees."**
> *Why it sticks:* the extra **B** stands for **B**lind, and blind means hidden.

> **🧠 Mnemonic — email etiquette**
> **"SCAN before you send"**
> S — **S**ubject line filled in
> C — **C**ourtesy: greeting and closing
> A — **A**ttachment actually attached
> N — **N**o capitals, no SMS slang, no spelling errors
> *Why it sticks:* you literally scan the message once more before clicking Send.

### 7.3 Cyber safety and etiquette

**Definition.** **Cyber safety** is the practice of protecting yourself, your data and your devices while using the Internet. **Netiquette** (network etiquette) is the code of polite and responsible behaviour online.

**Key facts — the main online threats**

| Threat | What it is |
|---|---|
| **Virus** | A malicious program that attaches itself to a file and spreads when the file is opened, damaging data |
| **Worm** | Self-replicating malware that spreads across a network without being attached to a file |
| **Trojan horse** | Malware disguised as a useful program |
| **Spyware** | Secretly records what you do and sends it to someone else |
| **Ransomware** | Locks your files and demands payment |
| **Phishing** | Fake emails, messages or websites imitating a real bank, school or service to trick you into revealing passwords or bank details |
| **Hacking** | Gaining unauthorised access to a computer or account |
| **Spam** | Unwanted bulk email |
| **Cyberbullying** | Using online means to threaten, humiliate, exclude or harass someone |
| **Identity theft** | Using someone else's personal information to impersonate them |
| **Plagiarism** | Copying someone else's work and presenting it as your own |

**Rules — safety practices**

1. **Strong passwords**: at least 8–12 characters, mixing UPPER case, lower case, numbers and symbols; never a name, a birthday or `123456`. Use a different password for each important account, and change them periodically.
2. **Never share** your password, OTP, bank details, Aadhaar number, address, phone number or school name with strangers online — not even with online "friends".
3. **Do not meet** anyone in person whom you have met only online. Tell a parent or teacher if someone asks you to.
4. **Think before you post.** Anything put online can be copied and may never be fully deleted — the **digital footprint**.
5. **Check before you click**: do not open attachments or links from unknown senders; hover over a link to see where it really goes; look for **https** and the padlock on any site asking for information.
6. Keep an **antivirus** program installed and **updated**, and keep the operating system updated.
7. Use **privacy settings** on any account, and log out on shared computers.
8. **Report and block**. If someone is unkind, threatening or inappropriate online, do not reply — take a screenshot, block the person, and tell a trusted adult. Cyberbullying is not something to handle alone.
9. **Balance screen time**: take breaks, keep good posture, follow the **20-20-20 rule** (every 20 minutes, look at something 20 feet away for 20 seconds).
10. **Respect copyright**: images, music and text online belong to someone. Use material labelled for reuse, and always credit your sources.

**Rules — netiquette**

- Be polite; the person at the other end is a real person.
- Do not type in ALL CAPITALS.
- Do not spread rumours, forward chain messages or share content you have not verified.
- Do not post photographs of other people without their permission.
- Respect others' time — keep group messages relevant.
- Apologise if you cause offence; do not escalate an argument online.

**In India**, the **Information Technology Act, 2000** (with its amendments) provides the legal framework for cybercrime, and complaints can be filed at the National Cyber Crime Reporting Portal (**cybercrime.gov.in**) or on helpline **1930** for financial fraud.

**Worked example**

Q: *"You receive an email saying: 'Congratulations! You have won ₹10,00,000 in the Annual Online Lottery. Click here and enter your bank account number and OTP to claim your prize within 24 hours.' What kind of attack is this, how can you tell, and what should you do?"*
A: This is a **phishing** attack. Four signs give it away: you have not entered any lottery, so you cannot have won one; it asks for a **bank account number and OTP**, which no genuine organisation ever requests by email; it creates artificial **urgency** ("within 24 hours") to stop you thinking; and the sender's address and the link will not match the organisation it claims to be from.
What to do: **do not click the link** and do not reply. Do not download any attachment. Mark the message as **spam** so similar mail is filtered, delete it, and tell a parent or teacher. Never share an OTP with anyone, in any circumstances. If money has already been lost, report it at cybercrime.gov.in or on helpline 1930.

**Common errors**

- Believing that deleting a post removes it permanently.
- Thinking an antivirus alone makes a computer completely safe — safe behaviour matters more.
- Replying to a cyberbully, which usually makes matters worse.
- Sharing an OTP "just this once".
- Confusing a **virus** (attaches to a file) with a **worm** (spreads by itself).

> **🧠 Mnemonic — the golden rules of cyber safety**
> **"THINK before you click"**
> T — Is it **T**rue?
> H — Is it **H**elpful?
> I — Is it **I**nspiring / **I**noffensive?
> N — Is it **N**ecessary?
> K — Is it **K**ind?
> *Why it sticks:* the same five questions work for anything you post, share or forward.

> **🧠 Mnemonic — password strength**
> **"Long, Mixed, Unique, Secret."**
> **L**ong (12+ characters) · **M**ixed (upper, lower, digits, symbols) · **U**nique (a different one per account) · **S**ecret (shared with nobody)
> *Why it sticks:* four words cover every mark in the "how to make a strong password" question.

> **🧠 Mnemonic — what never to share online**
> **"PANIC"**
> P — **P**assword and OTP
> A — **A**ddress
> N — **N**umber (phone, bank, Aadhaar)
> I — **I**dentity documents and photographs
> C — **C**lass and school details
> *Why it sticks:* sharing any of these is exactly what you will end up doing — panicking.

> **🧠 Mnemonic — if something goes wrong online**
> **"STOP: Screenshot, Tell, Off (block), Preserve."**
> Take a **S**creenshot · **T**ell a trusted adult · Block and turn **Off** contact · **P**reserve the evidence, do not delete it
> *Why it sticks:* the first instinct is to reply or delete; STOP replaces both with the right actions.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer categories by size | "Some Men Make Money" | Supercomputer · Mainframe · Mini · Micro |
| 2 | Characteristics of a computer | "Speedy Accurate Diligent Versatile Storage Automates Reliably" | Speed · Accuracy · Diligence · Versatility · Storage · Automation · Reliability |
| 3 | The computer's limitation | GIGO | Garbage In, Garbage Out |
| 4 | Levels of language | "Machines Assemble High" | Machine → Assembly → High-level |
| 5 | Compiler vs interpreter | "Compiler = Complete; Interpreter = Individual" | Whole program at once vs one line at a time |
| 6 | Error types | "Syntax = it won't RUN; Logic = it runs WRONG" | Rule broken vs wrong answer |
| 7 | OS functions | "PM-FD-USB" | Process · Memory · File · Device · User interface · Security · Booting |
| 8 | Types of software | "System runs it, Application uses it, Utility mends it" | System · Application · Utility |
| 9 | Graphical interface | WIMP | Windows · Icons · Menus · Pointer |
| 10 | Clipboard keys | "X-C-V sit together" | Ctrl+X cut · Ctrl+C copy · Ctrl+V paste |
| 11 | Deleting | "Delete = Bin; Shift+Delete = Gone" | Recycle Bin vs permanent |
| 12 | Levels of formatting | "CPP — Cats Prefer Pillows" | Character · Paragraph · Page |
| 13 | Formatting golden rule | "Select, then Set" | Nothing formats until it is selected |
| 14 | Alignments | "LCRJ" | Ctrl+L · Ctrl+E (centre) · Ctrl+R · Ctrl+J |
| 15 | Mail merge parts | "Main + Data = Merged" | Main document + data source = merged documents |
| 16 | Record vs field | "Record = Row; Field = Column" | Both begin with R |
| 17 | Mail merge steps | "Some Students Write Perfect Exams Finally" | Start · Select · Write · Preview · Edit · Finish |
| 18 | Cell address order | "Letter before Number, always" | B7 ✔ · 7B ✗ |
| 19 | Cell contents | "Label left, Value right, Formula equals" | Alignment is a free check |
| 20 | Choosing a chart | "Compare = Column; Change = Line; Chunk = Pie" | Three C's |
| 21 | Starting a formula | "No equals, no answer" | Every formula begins with = |
| 22 | Order of operations | BODMAS | Brackets · Orders · Division · Multiplication · Addition · Subtraction |
| 23 | Basic functions | "Sam Always Makes Many Counts" | SUM · AVERAGE · MAX · MIN · COUNT |
| 24 | Cell references | "$ = Stay" | A1 moves · $A$1 stays (press F4) |
| 25 | Transition vs animation | "Transition Travels between slides; Animation Acts on objects" | Between vs within |
| 26 | Slide design | "6 × 6 and BIG" | Six bullets, six words · Big font · Images · Good contrast |
| 27 | Presentation views | "NSRO" | Normal (build) · Sorter (arrange) · Slide Show (present) · Outline (plan) |
| 28 | Scratch block categories | "My Lovely Sister Eats Chocolate, Says Owen Variously" | Motion · Looks · Sound · Events · Control · Sensing · Operators · Variables |
| 29 | Starting a script | "No hat, no run" | Every script begins with an event block |
| 30 | Building blocks of programs | "SSI" | Sequence · Selection · Iteration |
| 31 | = vs == | "One equals gives; two equals asks" | Assignment vs comparison |
| 32 | Flowchart shapes | "Oval Starts, Parallelogram Reads, Rectangle Works, Diamond Decides" | Terminal · I/O · Process · Decision |
| 33 | Internet vs Web | "The Internet is the roads; the Web is the traffic" | Network vs service |
| 34 | Browser vs search engine | "The Browser is the window; the Search engine is the view" | Chrome vs Google |
| 35 | Parts of a URL | "PDP" | Protocol · Domain · Path |
| 36 | Email address | "Username @ Domain — who at where" | riya@example.com |
| 37 | Cc vs Bcc | "Cc = everyone Can see; Bcc = Blind" | Visible vs hidden copies |
| 38 | Email etiquette | "SCAN before you send" | Subject · Courtesy · Attachment · No caps/slang/errors |
| 39 | Before posting anything | "THINK before you click" | True · Helpful · Inspiring · Necessary · Kind |
| 40 | Password strength | "Long, Mixed, Unique, Secret" | 12+ chars · mixed types · one per account · never shared |
| 41 | Never share online | "PANIC" | Password/OTP · Address · Numbers · Identity documents · Class and school |
| 42 | If something goes wrong | "STOP" | Screenshot · Tell an adult · Off (block) · Preserve evidence |

---

## Sources

- Parent syllabus file: [`../CISCE_Class-06.md`](../CISCE_Class-06.md)
- CISCE — Curriculum for Preschool to Class VIII (Upper Primary stage): https://www.cisce.org
- Scratch (MIT Media Lab) block categories and stage coordinates: https://scratch.mit.edu
- Cybercrime reporting in India: National Cyber Crime Reporting Portal, https://cybercrime.gov.in (helpline 1930)
- Application feature names and shortcuts follow Microsoft Office and LibreOffice as used in the dominant CISCE-aligned school series.

> ⚠️ Unverified — the parent syllabus states Computer Studies as a single descriptive paragraph rather than a unit table, and CISCE publishes the subject as learning outcomes rather than a prescribed software list or chapter sequence. The seven units above follow the order of topics named in that paragraph. Two items are flagged in the parent syllabus as appearing in *some* schemes only — **mail merge** (Unit 3.2) and **text-based coding** (Unit 6.2) — and are covered in full so that schools teaching them are served. Keyboard shortcuts and menu paths are given for Windows/Microsoft Office; equivalents differ slightly in LibreOffice, Google Workspace and macOS.

*Last written: 2026-07-25*
