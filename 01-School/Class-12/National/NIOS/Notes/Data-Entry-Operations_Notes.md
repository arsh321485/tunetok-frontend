---
notes_for: school|NIOS|Class-12|Vocational
board: NIOS
level: Class 12 (Senior Secondary)
subject: Data Entry Operations (336)
textbook: NIOS self-learning material
session: 2026-27
mnemonic_count: 27
last_written: 2026-10-15
---

# NIOS Class 12 Vocational — Data Entry Operations (336): Complete Study Notes
*Based on the syllabus in `../NIOS_Class-12_Vocational.md` (section 2.1) · Textbook: NIOS self-learning material*

## How to use these notes
Eight modules appear as `## Unit 1` to `## Unit 8`, followed by a short practical-assessment unit. Every comma- or semicolon-separated sub-topic in the module's coverage cell has its own `###` heading in syllabus order. Software procedures are written for Microsoft Office and, where menus differ, LibreOffice is noted; version menus vary, so learn the task, not only the click path. Mnemonics are blockquotes marked with the brain symbol and are collected in the Master List at the end.

> ⚠️ Unverified — the 60 (theory) / 40 (practical) mark split for Data Entry Operations (336) is widely reported but was not confirmed against a primary NIOS document; treat it as indicative and check the current NIOS prospectus. Module wording follows the parent syllabus file, not the printed NIOS modules.

---

## Unit 1 — Computer fundamentals, software and operating-system concepts

### 1.1 Hardware

**Definition.** **Hardware** is the physical, touchable components of a computer system.

**Key facts**
1. A computer follows the cycle input, processing, output, with storage supporting all three.
2. Main internal parts: the CPU (central processing unit), main memory (RAM, ROM), motherboard, power supply (SMPS), and buses.
3. The CPU has three parts: the ALU (arithmetic logic unit), the control unit (CU) and registers.
4. The motherboard is the main circuit board that connects the CPU, memory and other cards.
5. Clock speed of a processor is measured in hertz (MHz, GHz).

**Rules.** RAM is volatile (contents lost when power is off); ROM is non-volatile and holds start-up instructions.

**Worked example.** Typing a letter: the keyboard (input) sends the key to the CPU; the CPU processes it using RAM; the monitor (output) displays it; Save writes it to the hard disk (storage).

**Common errors**
- Calling the monitor "the computer" or the cabinet "the CPU"; the CPU is the processor chip inside.
- Confusing RAM (temporary working memory) with the hard disk (permanent storage).

> **🧠 Mnemonic — Computer cycle**
> **"I-P-O-S"**
> I — Input
> P — Processing
> O — Output
> S — Storage
> *Why it sticks:* "IPOS" is read as the order a job travels: in, work, out, keep.

### 1.2 Input and output devices

**Definition.** An **input device** sends data and instructions into the computer; an **output device** presents processed results to the user.

**Key facts**
1. Input devices: keyboard, mouse, scanner, microphone, webcam, touch screen, barcode reader, joystick, light pen, OMR/OCR/MICR readers.
2. Output devices: monitor (soft copy), printer (hard copy), speaker, projector, plotter.
3. Printers: impact (dot-matrix) and non-impact (inkjet, laser).
4. Some devices are both (touch screen, modem).
5. Keyboard layout is QWERTY, named for the first six letters of the top letter row.

**Worked example.** A barcode reader at a shop till is input; the screen and the printed bill are output.

**Common errors**
- Listing a scanner as output (it brings data in).
- Treating "soft copy" as printed matter; soft copy is on-screen, hard copy is on paper.

> **🧠 Mnemonic — Direction of devices**
> **"IN = Into the box, OUT = Out to me"**
> Keyboard, mouse, scanner → IN
> Monitor, printer, speaker → OUT
> *Why it sticks:* the word itself tells the direction relative to the computer.

### 1.3 Storage

**Definition.** **Storage** is the retention of data and programs; primary storage is the memory the CPU uses directly, secondary storage is permanent backing storage.

**Key facts**
1. Units: 1 byte = 8 bits; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
2. Primary: RAM, ROM, cache. Secondary: hard disk (magnetic), pen drive/SSD (flash), CD/DVD (optical), memory card.
3. Speed order: registers and cache fastest, then RAM, then secondary storage; cost per byte falls in the same direction.

**Worked example.** How many bytes in 2 KB? 2 × 1024 = 2048 bytes. How many 4 MB photos fit in 1 GB (1024 MB)? 1024 ÷ 4 = 256.

**Common errors**
- Using 1000 instead of 1024 for exam conversions in this course.
- Mixing bit (b) with byte (B).

> **🧠 Mnemonic — Storage units ascending**
> **"Big Kids Make Great Teachers"**
> B — Byte
> K — Kilobyte
> M — Megabyte
> G — Gigabyte
> T — Terabyte
> *Why it sticks:* each step is a jump of 1024 times.

### 1.4 Number systems

**Definition.** A **number system** represents numbers using a base (radix); computers work in binary.

**Key facts**
1. Binary: base 2, digits 0, 1. Octal: base 8, digits 0–7. Decimal: base 10, digits 0–9. Hexadecimal: base 16, digits 0–9 and A–F (A = 10 … F = 15).
2. Positional value: each place is a power of the base.
3. Decimal to binary: divide repeatedly by 2 and read remainders bottom to top.
4. Binary to decimal: add the place values (powers of 2) where the bit is 1.

**Worked example.** Convert 13 to binary: 13 ÷ 2 = 6 r 1; 6 ÷ 2 = 3 r 0; 3 ÷ 2 = 1 r 1; 1 ÷ 2 = 0 r 1. Reading upward: 1101. Check: 8 + 4 + 0 + 1 = 13. Binary 1010 = 8 + 2 = 10, which is hexadecimal A.

**Common errors**
- Reading remainders top to bottom (gives reversed answer 1011).
- Using digit 8 or 9 in an octal number.

> **🧠 Mnemonic — Bases**
> **"2-8-10-16 : Bright Owls Dance Happily"**
> B — Binary (2)
> O — Octal (8)
> D — Decimal (10)
> H — Hexadecimal (16)
> *Why it sticks:* the initials follow increasing base.

### 1.5 Generations and classification of computers

**Definition.** **Generations** group computers by the main electronic technology used; **classification** groups them by size, purpose or data handled.

**Key facts**
1. First generation (about 1940–56): vacuum tubes. Second (1956–63): transistors. Third (1964–71): integrated circuits (IC). Fourth (1971 onward): microprocessors (LSI/VLSI). Fifth: AI-oriented, ULSI and parallel processing.
2. By size: supercomputer, mainframe, minicomputer, microcomputer (desktop, laptop, tablet, smartphone).
3. By type of data: analog, digital, hybrid.
4. By purpose: general-purpose and special-purpose.

**Worked example.** A hospital machine measuring temperature continuously uses analog signals; a bank that processes millions of transactions uses a mainframe.

**Common errors**
- Placing transistors in the first generation; they began the second.
- Equating "microcomputer" with "small and useless"; the personal computer is a microcomputer.

> **🧠 Mnemonic — Generation technologies**
> **"Very Tall Ice-cream Makes Amazing sundaes"**
> V — Vacuum tube (1st)
> T — Transistor (2nd)
> I — Integrated circuit (3rd)
> M — Microprocessor (4th)
> A — Artificial intelligence (5th)
> *Why it sticks:* the five words follow the five generations in order.

### 1.6 Software — system and application

**Definition.** **Software** is the set of programs and instructions that make hardware do useful work.

**Key facts**
1. **System software** manages the computer: operating system, device drivers, utilities, language translators (compiler, interpreter, assembler).
2. **Application software** does a user task: word processor, spreadsheet, presentation, database, browser, accounting package.
3. Application software may be general-purpose (office suite) or specific (payroll, ticket booking).
4. Free and open-source (LibreOffice) and proprietary (Microsoft Office) are licensing categories.

**Worked example.** Windows is system software; Word is application software that runs on top of it.

**Common errors**
- Calling a browser or antivirus "system software" without distinction; a browser is application software, while antivirus is generally classed as a utility.

### 1.7 Operating-system concepts

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides an interface between user and computer.

**Key facts**
1. Functions: processor (process) management, memory management, file management, device management, security, user interface.
2. Types: single-user/multi-user, single-tasking/multitasking, batch, real-time.
3. Examples: Windows, Linux, macOS, Android.
4. Interfaces: CLI (command-line) and GUI (graphical).
5. Booting is loading the OS into RAM at start-up.

**Worked example.** While you type in Word and play music, the OS shares the CPU between them: multitasking.

**Common errors**
- Naming Microsoft Office as an OS.

> **🧠 Mnemonic — OS functions**
> **"P-M-F-D-S"**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security
> *Why it sticks:* read as "Please Manage Files, Devices, Security".

---

## Unit 2 — Operating system in practice

### 2.1 GUI navigation

**Definition.** **GUI navigation** is operating the computer through windows, icons, menus and a pointer rather than typed commands.

**Key facts**
1. Elements: desktop, icons, taskbar, Start menu, windows, title bar, scroll bars, dialog boxes.
2. Mouse actions: click (select), double-click (open), right-click (context menu), drag and drop (move).
3. Window controls: minimise, maximise/restore, close.
4. Useful shortcuts: Alt+Tab (switch window), Win+D (show desktop), Ctrl+Alt+Del (task options), Alt+F4 (close window).

**Worked example.** To switch from Word to a browser: press and hold Alt, tap Tab until the browser is highlighted, release.

**Common errors**
- Double-clicking where a single click is needed (opens twice).
- Shutting down by switching off the power instead of the Shut down command.

> **🧠 Mnemonic — GUI elements**
> **"WIMP"**
> W — Windows
> I — Icons
> M — Menus
> P — Pointer
> *Why it sticks:* a standard acronym; a "wimp" is easy to push around with a mouse.

### 2.2 File and folder management

**Definition.** A **file** is a named collection of related data stored on a disk; a **folder** (directory) is a container that organises files.

**Key facts**
1. A file name has a name and an extension, for example `report.docx`. Common extensions: .docx (Word), .xlsx (Excel), .pptx (PowerPoint), .txt, .pdf, .jpg, .mp3.
2. Windows file names cannot contain `\ / : * ? " < > |`.
3. Operations: create, open, rename, copy, cut/move, delete, search, sort, view properties.
4. Deleted files go to the Recycle Bin and can be restored; Shift+Delete bypasses it.
5. Path: location of a file, for example `D:\Data\Fees\march.xlsx`.

**Worked example (copy a file).** Open File Explorer; select `march.xlsx`; press Ctrl+C; open the pen-drive folder; press Ctrl+V. To rename: select, press F2, type the new name, press Enter.

**Common errors**
- Removing the extension while renaming, so the file will not open.
- Using Cut instead of Copy and losing the original on failed paste.

> **🧠 Mnemonic — Edit shortcuts**
> **"X-C-V-Z"**
> X — Cut (the scissors shape)
> C — Copy
> V — Paste
> Z — Undo
> *Why it sticks:* the four keys sit side by side at the bottom-left of the keyboard.

### 2.3 Control panel

**Definition.** The **Control Panel** (and in newer Windows, Settings) is the tool for changing system settings.

**Key facts**
1. Common settings: display (resolution, background), date and time, sound, mouse and keyboard, regional language and keyboard layouts, user accounts, network, power options.
2. Programs and Features lists installed software and is used to uninstall.
3. Devices and Printers manages printers.
4. Newer Windows versions move many options to the Settings app (Win+I).

**Worked example (change date and time).** Control Panel → Date and Time → Change date and time → set values → OK.

**Common errors**
- Changing the system date carelessly; saved files and licences record it.

### 2.4 Printing

**Definition.** **Printing** sends a document from the computer to a printer to obtain a hard copy.

**Key facts**
1. Steps: connect and install the printer; open the document; File → Print (Ctrl+P); choose printer, copies, page range, orientation; click Print.
2. Print queue: documents wait here; they can be paused or cancelled.
3. A default printer is the one used when none is chosen.
4. Print Preview shows how the page will look before printing.

**Worked example.** To print pages 2–4 only, in the Print dialog enter "2-4" under Pages; for pages 1 and 5 enter "1,5".

**Common errors**
- Printing without preview and wasting paper.
- Sending to the wrong (non-default) printer.

### 2.5 Utilities

**Definition.** **Utility programs** are system-software tools that maintain, protect and tune the computer.

**Key facts**
1. Examples: disk cleanup, disk defragmenter (optimise drives), antivirus, backup and restore, file compression (zip), task manager, character map, calculator.
2. Compression reduces file size for storage or e-mail.
3. Backup keeps a second copy against loss.
4. Antivirus scans for malicious software and needs regular updates.

**Worked example (zip files).** Select the files → right-click → Send to → Compressed (zipped) folder.

**Common errors**
- Treating defragmentation as safe for SSDs; it is meant for magnetic disks.

> **🧠 Mnemonic — Utility tools**
> **"CDBAZ"**
> C — Cleanup
> D — Defragment
> B — Backup
> A — Antivirus
> Z — Zip (compression)
> *Why it sticks:* "Clean, Defrag, Back up, Anti-virus, Zip" is the routine of caring for a PC.

### 2.6 Installing and uninstalling software

**Definition.** **Installing** places a program's files on the computer and registers it with the OS; **uninstalling** removes them cleanly.

**Key facts**
1. Installer files: setup.exe or .msi; a licence key may be needed.
2. Check system requirements (OS version, RAM, disk space) first.
3. Uninstall through Control Panel → Programs and Features (or Settings → Apps), never by simply deleting the folder.
4. Install only from trusted sources to avoid malware; read licence terms.

**Worked example (uninstall).** Control Panel → Programs and Features → select the program → Uninstall → follow the wizard → restart if asked.

**Common errors**
- Deleting a program folder, which leaves registry entries and shortcuts.
- Installing pirated software.

> **🧠 Mnemonic — Install routine**
> **"Check, Source, Install, Restart"**
> C — Check system requirements
> S — Source is trusted
> I — Run installer
> R — Restart if required
> *Why it sticks:* four verbs in the same order as the task.

---

## Unit 3 — Word processing

### 3.1 Document creation

**Definition.** **Word processing** is creating, editing, formatting, storing and printing text documents using software such as Microsoft Word or LibreOffice Writer.

**Key facts**
1. Start: Start → Word → Blank document; or Ctrl+N.
2. Save: Ctrl+S; Save As gives a name, folder and type (.docx, .doc, .pdf, .odt in Writer).
3. Parts of the window: title bar, ribbon (menus in Writer), ruler, document area, status bar.
4. Templates provide ready layouts for letters, resumes, etc.
5. Auto Save/AutoRecover guards against power loss but does not replace saving.

**Worked example.** Create a leave letter: Ctrl+N; type the date, address, subject and body; Ctrl+S; name it `Leave_Letter` in the Documents folder.

**Common errors**
- Pressing Enter at the end of every line; Enter is for a new paragraph.
- Saving in an unknown folder and being unable to find it.

### 3.2 Editing

**Definition.** **Editing** is changing the content of a document without changing its appearance rules: inserting, deleting, moving and correcting text.

**Key facts**
1. Selecting: drag, double-click (word), triple-click (paragraph), Ctrl+A (all), Shift+arrows.
2. Cut, copy, paste, Undo (Ctrl+Z), Redo (Ctrl+Y).
3. Find and Replace (Ctrl+F, Ctrl+H); Spelling and Grammar check (F7).
4. Insert mode adds text; Overtype mode (Insert key) replaces the following text.
5. Backspace deletes left of the cursor, Delete deletes right.

**Worked example.** To change "colour" to "color" throughout: Ctrl+H; Find what: colour; Replace with: color; Replace All.

**Common errors**
- Accepting every spell-check suggestion without reading (right word, wrong meaning).
- Overtype left on by accident.

### 3.3 Formatting characters and paragraphs

**Definition.** **Character formatting** changes the look of selected letters; **paragraph formatting** changes the layout of whole paragraphs.

**Key facts**
1. Character: font, size, bold (Ctrl+B), italic (Ctrl+I), underline (Ctrl+U), colour, subscript, superscript, case change.
2. Paragraph: alignment (left Ctrl+L, centre Ctrl+E, right Ctrl+R, justify Ctrl+J), line spacing, indentation, bullets and numbering, borders and shading, tab stops.
3. Format Painter copies formatting from one place to another.
4. Styles (Heading 1, Normal) apply formatting sets consistently.

**Worked example.** Make a heading: select the text; set font Arial 16 pt; Bold; click Centre; set spacing after to 12 pt.

**Common errors**
- Using spaces instead of Tab or indentation to align text.
- Using Enter to create gaps instead of spacing settings.

> **🧠 Mnemonic — Bold, Italic, Underline shortcuts**
> **"B-I-U"**
> B — Ctrl+B Bold
> I — Ctrl+I Italic
> U — Ctrl+U Underline
> *Why it sticks:* the shortcut letter is the first letter of the effect.

### 3.4 Page setup

**Definition.** **Page setup** defines the paper and layout of the printed page.

**Key facts**
1. Settings: paper size (A4 = 210 × 297 mm; Letter; Legal), orientation (portrait, landscape), margins (top, bottom, left, right), gutter, columns, page breaks, section breaks.
2. Layout tab (Word) / Format → Page Style (Writer).
3. Page numbers and watermarks are applied at the document level.
4. Ctrl+Enter inserts a page break.

**Worked example.** For a wide table: Layout → Orientation → Landscape; Margins → Narrow; Size → A4.

**Common errors**
- Setting margins after printing, so text is cut off; always preview.
- Using many Enter presses instead of a page break.

### 3.5 Tables

**Definition.** A **table** arranges text in rows and columns; the intersection of a row and column is a **cell**.

**Key facts**
1. Insert → Table → choose columns × rows (Writer: Ctrl+F12).
2. Operations: insert/delete row or column, merge cells, split cells, resize, align, borders and shading, sort, convert text to table.
3. Tab moves to the next cell; Tab in the last cell adds a new row.
4. Table Tools (Design, Layout) hold formatting options.

**Worked example.** Make a 4-column timetable: Insert → Table → 4 × 6; type headings in row 1; select row 1; apply Bold and shading; merge the top row for a title if needed.

**Common errors**
- Drawing tables with tabs and spaces.
- Merging cells before entering data, making later sorting impossible.

### 3.6 Mail merge

**Definition.** **Mail merge** produces many personalised copies of one document by combining a main document with a data source.

**Key facts**
1. Three components: main document (the letter with merge fields), data source (a list of names and addresses in Word, Excel or Access), and merged output.
2. Steps: Mailings → Start Mail Merge (Letters) → Select Recipients → Insert Merge Field → Preview Results → Finish & Merge.
3. Merge fields appear as «Name».
4. Output can go to a new document, to the printer, or to e-mail.

**Worked example.** A school sends fee notices: create an Excel list with Name, Class, Amount; in the letter write "Dear «Name», the fee for Class «Class» is Rs «Amount»"; preview; finish and merge to a new document.

**Common errors**
- Typing the field names by hand instead of inserting them.
- A data source with blank rows or column headings missing.

> **🧠 Mnemonic — Mail merge steps**
> **"Main, Source, Field, Merge"**
> M — Main document
> S — Select recipients (data source)
> F — Insert merge fields
> M — Finish and merge
> *Why it sticks:* the word order is the work order.

### 3.7 Headers and footers

**Definition.** A **header** is text in the top margin of every page; a **footer** is text in the bottom margin.

**Key facts**
1. Insert → Header or Footer (double-click the margin to edit).
2. Used for title, date, page number, company name.
3. Page numbers: Insert → Page Number; different first page and odd/even pages are options.
4. Content typed in one page's header repeats on all pages of the section.

**Worked example.** To get "Page 1 of 5": Insert → Footer → place cursor → Insert Page Number, type "of", insert Number of Pages field.

**Common errors**
- Typing page numbers by hand on each page.
- Confusing a header with a heading.

### 3.8 Printing

**Definition.** **Printing a document** sends the finished file to the printer with chosen options.

**Key facts**
1. File → Print (Ctrl+P) shows preview and settings on one screen.
2. Settings: copies, pages (all, current, range), collated or uncollated, one-sided/two-sided, pages per sheet, scale to paper.
3. Check spelling, margins and page breaks first.
4. Print to PDF produces a file instead of paper.

**Worked example.** To print 3 copies of a 10-page report with pages stacked in order, set Copies = 3 and choose Collated.

**Common errors**
- Not choosing Collated and getting three page-1s together.

---

## Unit 4 — Spreadsheets

### 4.1 Workbook and worksheet structure

**Definition.** A **workbook** is a spreadsheet file; it contains one or more **worksheets** (sheets), each a grid of rows and columns.

**Key facts**
1. Columns are lettered (A, B …), rows are numbered (1, 2 …); a cell address is column then row, for example B3.
2. Excel's current worksheet limit is 1,048,576 rows by 16,384 columns (XFD); older .xls had 65,536 rows by 256 columns.
3. Parts: name box, formula bar, active cell, sheet tabs, status bar.
4. A range is a block of cells, written A1:C5.
5. Extensions: .xlsx (Excel), .ods (Calc).

**Worked example.** Rename a sheet: right-click the sheet tab → Rename → type "March" → Enter. Add a sheet with the + button.

**Common errors**
- Writing the address as 3B instead of B3.
- Confusing workbook (file) with worksheet (page inside it).

### 4.2 Data entry

**Definition.** **Data entry in a spreadsheet** is typing values into cells; the data type decides how the cell treats the entry.

**Key facts**
1. Types: text (left-aligned by default), numbers (right-aligned), dates, times, formulas (start with =).
2. Enter confirms and moves down; Tab moves right; Esc cancels; F2 edits a cell.
3. AutoFill: drag the fill handle to extend a series (Mon, Tue … or 1, 2, 3).
4. A number typed with a leading apostrophe is stored as text.
5. A cell filled with ##### is too narrow for its content.

**Worked example.** To enter 1 to 10: type 1 and 2 in A1:A2, select both, drag the fill handle down to A10.

**Common errors**
- Typing numbers with spaces or letters (such as "5 000" or "Rs5000"), making them text so formulae ignore them.
- Treating ##### as an error in the data.

### 4.3 Cell referencing

**Definition.** A **cell reference** identifies a cell or range so formulae can use its value.

**Key facts**
1. **Relative** (A1): changes when copied. **Absolute** ($A$1): fixed on copy. **Mixed** ($A1 or A$1): one part fixed.
2. F4 cycles through the reference types while editing.
3. References to another sheet: `Sheet2!A1`.
4. A named range gives a range a label for easy use.

**Worked example.** Cell C2 holds =B2*$E$1 (price × tax rate in E1). Copied to C3 it becomes =B3*$E$1: B moves, E1 stays.

**Common errors**
- Forgetting the dollar signs, so the tax cell slides to E2, E3 and returns wrong or zero answers.

> **🧠 Mnemonic — Reference types**
> **"Dollar = Dig-in (fixed)"**
> A1 — Relative: moves
> $A$1 — Absolute: fixed row and column
> $A1 — Mixed: column fixed
> A$1 — Mixed: row fixed
> *Why it sticks:* the dollar sign works like a nail holding that part in place.

### 4.4 Formulae and functions

**Definition.** A **formula** is an expression beginning with = that calculates a value; a **function** is a built-in named formula.

**Key facts**
1. Operators: + − * / ^ and comparison = < > <= >= <>.
2. Order of operations follows BODMAS: brackets, orders (powers), division and multiplication, addition and subtraction.
3. Common functions: SUM, AVERAGE, MIN, MAX, COUNT (numbers), COUNTA (non-empty), IF, ROUND, TODAY, NOW, LEN, CONCATENATE/CONCAT, VLOOKUP.
4. Syntax: =FUNCTION(arguments), for example =SUM(B2:B10).
5. AutoSum (Σ) inserts SUM quickly.
6. Error values: #DIV/0! (division by zero), #NAME? (unknown name), #VALUE! (wrong data type), #REF! (invalid reference).

**Rules.** IF syntax: =IF(condition, value_if_true, value_if_false).

**Worked example.** Marks in B2:B6 are 45, 60, 72, 38, 85. =SUM(B2:B6) = 300; =AVERAGE(B2:B6) = 300 ÷ 5 = 60; =MAX(B2:B6) = 85; =IF(B2>=40,"Pass","Fail") returns Pass for 45. =2+3*4 gives 14, but =(2+3)*4 gives 20.

**Common errors**
- Omitting the = sign so the formula is shown as text.
- Mismatched brackets; dividing by an empty cell (#DIV/0!).

> **🧠 Mnemonic — Order of calculation**
> **"BODMAS"**
> B — Brackets
> O — Orders (powers)
> D — Division
> M — Multiplication
> A — Addition
> S — Subtraction
> *Why it sticks:* the standard maths acronym; division/multiplication and addition/subtraction rank equally and go left to right.

### 4.5 Sorting and filtering

**Definition.** **Sorting** rearranges rows in order; **filtering** temporarily hides rows that do not meet a condition.

**Key facts**
1. Sort ascending (A→Z, smallest→largest) or descending; multi-level sort uses several columns.
2. Filter: Data → Filter shows drop-down arrows on headings; choose values or conditions (text, number, date filters).
3. Filtering does not delete rows; clear the filter to restore them.
4. The data must have unique headings in one row.

**Worked example.** To list only Class 12 students: click any cell in the table; Data → Filter; open the Class arrow; tick only 12; OK. To rank by marks: Data → Sort → Marks, Largest to Smallest.

**Common errors**
- Selecting only one column before sorting, so names and marks no longer match. Select the whole table or click inside it.
- Mistaking hidden filtered rows for deleted ones.

### 4.6 Charts

**Definition.** A **chart** displays worksheet data graphically.

**Key facts**
1. Types: column/bar (compare categories), line (trend over time), pie (parts of a whole, one series), scatter (relation between two numbers), area.
2. Parts: chart title, axes, axis titles, legend, data labels, plot area.
3. Insert → Charts → select type, after selecting the data including headings.
4. Chart Tools let you change style, layout and data range.

**Worked example.** To show monthly sales: select month and sales cells → Insert → Column chart → add title "Sales 2026" → add axis titles.

**Common errors**
- Choosing a pie chart for many categories or for data that does not sum to a whole.
- Leaving out axis titles and units.

> **🧠 Mnemonic — Choose the chart**
> **"Bars compare, Lines trend, Pies share"**
> Bar/column — compare categories
> Line — change over time
> Pie — share of a whole
> *Why it sticks:* three verbs for three chart jobs.

### 4.7 Formatting and printing

**Definition.** **Formatting** changes the appearance of cells and data; **printing** outputs the sheet on paper.

**Key facts**
1. Number formats: General, Number, Currency, Percentage, Date, Time, Text; decimals can be increased or decreased.
2. Cell formatting: font, fill colour, borders, alignment, merge and centre, wrap text, column width and row height, conditional formatting.
3. Page Layout: print area, orientation, scaling (fit to one page), print titles (repeat heading rows), headers/footers, gridlines on/off.
4. Print Preview before printing.

**Worked example.** A 60-row list spills to 3 pages: Page Layout → Print Titles → Rows to repeat at top: $1:$1 so headings appear on every page; then File → Print.

**Common errors**
- Printing a whole sheet when only a range is needed; set a print area.
- Merging cells inside a data table, which blocks sorting.

---

## Unit 5 — Presentation software

### 5.1 Slide creation

**Definition.** A **presentation** is a set of **slides** used to communicate ideas to an audience; software includes Microsoft PowerPoint and LibreOffice Impress.

**Key facts**
1. Start: File → New → Blank Presentation; add a slide with Ctrl+M (PowerPoint) or Insert → New Slide.
2. Views: Normal, Slide Sorter, Notes Page, Reading, Slide Show.
3. Save as .pptx (.odp in Impress); .ppsx opens directly as a slide show.
4. Each slide should carry one main idea.

**Worked example.** Create a 5-slide talk on "My School": Title slide; Introduction; Facilities; Activities; Thank you. Save as `MySchool.pptx`.

**Common errors**
- Crowding a slide with long paragraphs.
- Not saving the file before presenting.

### 5.2 Layouts and templates

**Definition.** A **layout** arranges placeholders on a slide; a **template/theme** supplies a ready design of colours, fonts and backgrounds.

**Key facts**
1. Standard layouts: Title Slide, Title and Content, Section Header, Two Content, Comparison, Title Only, Blank.
2. Design tab applies a theme and variants.
3. The Slide Master changes the design of all slides at once.
4. Use few fonts and high-contrast colours.

**Worked example.** To place the school logo on every slide: View → Slide Master → insert the picture on the master → Close Master View.

**Common errors**
- Editing each slide separately instead of the master.
- Dark text on a dark background.

### 5.3 Text and graphics

**Definition.** Slides combine **text** (titles, bullets) with **graphics** (pictures, shapes, SmartArt, charts, tables, audio and video).

**Key facts**
1. Text goes in placeholders or text boxes (Insert → Text Box).
2. Use short bullet points; a common rule of thumb is no more than about six lines per slide and a font size readable from the back (about 24 pt or more for body text).
3. Insert → Pictures, Shapes, SmartArt, Chart, Table, Video, Audio.
4. Picture Format can crop, resize (hold Shift on a corner to keep proportion) and add effects.

**Worked example.** Insert a picture: Insert → Pictures → choose file; drag a corner handle to resize while holding Shift.

**Common errors**
- Stretching pictures out of proportion.
- Copying copyrighted images without permission.

### 5.4 Transitions and animation

**Definition.** A **transition** is the effect when one slide changes to the next; an **animation** is the movement of objects within a slide.

**Key facts**
1. Transitions tab: Fade, Push, Wipe, etc.; set duration and advance on click or after a time.
2. Animations tab: Entrance, Emphasis, Exit, Motion Paths; Animation Pane lists them in order.
3. Start options: On Click, With Previous, After Previous.
4. Use sparingly and consistently so they do not distract.

**Worked example.** To make bullets appear one by one: select the text box; Animations → Fade (Entrance); Effect Options → By Paragraph; Start: On Click.

**Common errors**
- Different noisy transitions on every slide.
- Mixing up transition (between slides) and animation (inside a slide).

> **🧠 Mnemonic — Animation types**
> **"E-E-E-M : Enter, Emphasise, Exit, Move"**
> E — Entrance
> E — Emphasis
> E — Exit
> M — Motion path
> *Why it sticks:* the object's life: arrives, is stressed, leaves, travels.

### 5.5 Slide show delivery

**Definition.** **Slide show delivery** is presenting the slides to an audience in Slide Show view.

**Key facts**
1. Start from the beginning with F5; from the current slide with Shift+F5.
2. Navigate with Enter, Space, arrows, or click; Esc ends the show.
3. Rehearse Timings records the time of each slide; Presenter View shows notes and next slide to the speaker only.
4. Handouts and notes pages print for the audience or speaker.
5. Check projector connection and keep a backup on a pen drive.

**Worked example.** Before presenting: Slide Show → Rehearse Timings; step through, noting the time; save; press F5 to start.

**Common errors**
- Reading the slides word for word.
- Starting with Shift+F5 from a middle slide and missing the opening.

> **🧠 Mnemonic — Presentation workflow**
> **"Create, Layout, Fill, Animate, Show"**
> C — Create slides
> L — Layout and template
> F — Fill with text and graphics
> A — Animate and add transitions
> S — Show
> *Why it sticks:* the unit's five sub-topics in their natural order.

---

## Unit 6 — Database management

### 6.1 DBMS concepts

**Definition.** A **database** is an organised collection of related data; a **database management system (DBMS)** is software to create, store, retrieve and control that data (for example Microsoft Access, LibreOffice Base, MySQL).

**Key facts**
1. Advantages over file systems: less redundancy (duplication), better consistency, sharing, security, integrity, easier retrieval.
2. Objects in a desktop DBMS such as Access: tables, queries, forms, reports.
3. A database user may be an end user, application programmer or database administrator (DBA).
4. Data hierarchy: bit → byte (character) → field → record → table (file) → database.

**Worked example.** A school keeps student details in a DBMS instead of separate registers, so one change of address updates everywhere it is used.

**Common errors**
- Treating a spreadsheet as a DBMS; it lacks relationships and strong integrity control.
- Confusing database (the data) with DBMS (the software).

> **🧠 Mnemonic — Data hierarchy**
> **"Big Cats Find Rare Tigers Daily"**
> B — Bit/byte (character)
> C — Character
> F — Field
> R — Record
> T — Table
> D — Database
> *Why it sticks:* the words climb from the smallest unit to the whole database.

### 6.2 Tables

**Definition.** A **table** stores data in rows and columns; each table describes one kind of entity (such as Students).

**Key facts**
1. Created in Datasheet view (type data) or Design view (define fields and types first).
2. Design view specifies field name, data type and properties.
3. Each table should have a primary key.
4. Common data types: Short Text, Long Text, Number, Date/Time, Currency, AutoNumber, Yes/No, OLE Object/Attachment.

**Worked example.** Create table Student in Design view: StudentID (AutoNumber, primary key), Name (Short Text), Class (Number), DOB (Date/Time), Fees (Currency); save as Student.

**Common errors**
- Using Text for phone numbers is acceptable but Text for amounts blocks calculations.
- Creating one huge table for unrelated data.

### 6.3 Fields and records

**Definition.** A **field** is one column holding one attribute (Name); a **record** is one row holding all fields about one item (one student).

**Key facts**
1. Field properties: size, format, default value, validation rule, required, indexed.
2. The **primary key** is a field (or fields) uniquely identifying each record; it cannot be duplicate or empty.
3. Records are added in Datasheet view or through a form.
4. Number of records = number of rows; number of fields = number of columns.

**Worked example.** A table with columns RollNo, Name, Marks and 40 filled rows has 3 fields and 40 records. RollNo is a suitable primary key; Name is not, since two students can share a name.

**Common errors**
- Swapping the meaning of field and record.
- Choosing a non-unique field as primary key.

### 6.4 Queries

**Definition.** A **query** is a request to a database for specified data (select, filter, sort or calculate).

**Key facts**
1. Types: select query (most common), parameter, crosstab, action queries (append, update, delete, make-table).
2. Built in Query Design view by choosing tables, fields and criteria, or written in SQL.
3. Criteria examples: `>=40`, `"Delhi"`, `Between 10 And 20`, `Like "A*"`.
4. Results update automatically with the table.
5. Basic SQL: `SELECT Name, Marks FROM Student WHERE Marks >= 40 ORDER BY Marks DESC;`

**Worked example.** To list names of students with fees over 500: Query Design → add Student → add Name and Fees → criteria for Fees `>500` → Run.

**Common errors**
- Forgetting quotation marks around text criteria in SQL.
- Thinking a query stores its own copy of the data; it displays data from the table.

### 6.5 Forms

**Definition.** A **form** is a user-friendly screen for entering, viewing and editing records one at a time.

**Key facts**
1. Created with the Form Wizard, Form Design or the Form button on a table.
2. Contains controls: text boxes, labels, combo boxes, check boxes, buttons.
3. Data entered in a form goes into the table.
4. Forms can validate input and restrict choices to reduce errors.

**Worked example.** Select the Student table → Create → Form; Access builds a form; type a new record and move to the next with the record navigation buttons.

**Common errors**
- Thinking the form holds the data; the table does.

### 6.6 Reports

**Definition.** A **report** is a formatted presentation of data from tables or queries, mainly for printing.

**Key facts**
1. Created with the Report Wizard or Report Design.
2. Can group, sort and total data (for example by class with a subtotal).
3. Sections: report header, page header, detail, page footer, report footer.
4. Reports present data but are not used to edit it.

**Worked example.** Create → Report Wizard → choose Student → select Name, Class → group by Class → sort by Name → pick layout and style → Finish.

**Common errors**
- Trying to enter data in a report.

> **🧠 Mnemonic — Database objects**
> **"T-Q-F-R"**
> T — Table (stores)
> Q — Query (asks)
> F — Form (enters)
> R — Report (prints)
> *Why it sticks:* store, ask, enter, print; "TQFR" runs from data to output.

### 6.7 Relational concepts

**Definition.** A **relational database** stores data in related tables linked by keys.

**Key facts**
1. **Primary key** identifies a record in its own table; a **foreign key** is a field in another table that refers to the primary key.
2. Relationships: one-to-one, one-to-many (most common), many-to-many.
3. Relationships are set in Database Tools → Relationships.
4. Referential integrity prevents a record pointing to a non-existent record.
5. Normalisation reduces duplication by splitting data into suitable tables.

**Worked example.** Table Class(ClassID, Teacher) and Student(RollNo, Name, ClassID): ClassID in Student is a foreign key to Class. One class has many students: one-to-many.

**Common errors**
- Linking fields of different data types.
- Keeping teacher's name copied in every student record rather than linking.

> **🧠 Mnemonic — Relationship types**
> **"1:1, 1:M, M:M — Pair, Parent, Party"**
> 1:1 — Pair (one person, one passport)
> 1:M — Parent (one parent, many children)
> M:M — Party (many guests, many parties)
> *Why it sticks:* a familiar picture for each.

---

## Unit 7 — Internet, email and digital communication

### 7.1 Browsing

**Definition.** The **Internet** is the worldwide network of networks; the **World Wide Web (WWW)** is the collection of web pages on it, viewed with a **web browser**.

**Key facts**
1. Browsers: Chrome, Edge, Firefox, Safari.
2. A URL (web address) such as `https://www.nios.ac.in` has protocol (https), domain name and path. HTTPS is the secure form of HTTP.
3. An ISP provides Internet access; a web page is written in HTML.
4. Features: address bar, tabs, back/forward, refresh, bookmarks, history, downloads, incognito/private window.

**Worked example.** Type the URL in the address bar; press Enter; to save for later press Ctrl+D (bookmark); to open a new tab press Ctrl+T.

**Common errors**
- Treating the Internet and the Web as the same thing; the Web is one service on the Internet.
- Entering personal data on sites that show http (not secure) rather than https.

### 7.2 Search

**Definition.** **Searching** uses a search engine (Google, Bing) to find information online by keywords.

**Key facts**
1. Use specific keywords; quotation marks search an exact phrase; a minus sign excludes a word; `site:` limits to a site; `filetype:pdf` finds PDFs.
2. Check the source: government (.gov.in), educational (.ac.in, .edu) and official sites are usually more reliable.
3. Compare several sources; check date and author.
4. Results marked "Ad" are paid.

**Worked example.** Search `"data entry operator" syllabus filetype:pdf` to find PDF syllabi.

**Common errors**
- Believing the first result is the most correct.
- Copying content without credit.

### 7.3 Email composition and management

**Definition.** **Email** (electronic mail) is a message sent over the Internet to an address of the form `name@domain`.

**Key facts**
1. Fields: To, Cc (carbon copy, visible), Bcc (blind carbon copy, hidden), Subject, body, attachments.
2. Folders: Inbox, Sent, Drafts, Spam, Trash.
3. Management: reply, reply all, forward, delete, label/folder, search, contacts, signature.
4. Use a clear subject, polite greeting, brief body, and closing.
5. Do not open attachments or links from unknown senders.

**Worked example (send email with attachment).** Compose → To: address → Subject: "Application for Data Entry Operator" → type body → Attach file (paperclip) → check → Send.

**Common errors**
- Using Reply All when only one person needs the reply.
- Forgetting the attachment mentioned in the text.
- Putting a large group in Cc and exposing their addresses; use Bcc.

> **🧠 Mnemonic — Email header fields**
> **"To, Cc, Bcc, Subject"**
> To — main recipient
> Cc — copy, everyone sees
> Bcc — blind copy, hidden
> S — Subject line
> *Why it sticks:* the extra "b" in Bcc stands for "blind", so the others cannot see it.

### 7.4 Digital payment awareness

**Definition.** **Digital payments** transfer money electronically without cash.

**Key facts**
1. Modes in India: UPI (Unified Payments Interface), net banking (NEFT, RTGS, IMPS), debit and credit cards, mobile wallets, and BHIM app.
2. UPI uses a virtual payment address (VPA) such as `name@bank`; a PIN authorises payment.
3. NPCI (National Payments Corporation of India) runs UPI and RuPay.
4. Never share PIN, OTP, CVV or password; a request to enter a PIN to receive money is a fraud sign.
5. Check the payee name before confirming; keep records of transactions.
6. Report frauds to the bank and to the National Cyber Crime helpline 1930 / cybercrime.gov.in.

**Worked example.** To pay a shopkeeper: scan the QR code, check the displayed merchant name, enter the amount, enter UPI PIN, wait for success message and keep the reference number.

**Common errors**
- Sharing the OTP with a "bank officer" caller.
- Entering the UPI PIN to "receive" money.

> **🧠 Mnemonic — Never share**
> **"P-O-C-P"**
> P — PIN
> O — OTP
> C — CVV
> P — Password
> *Why it sticks:* read as "Protect Our Cash, Please": four secrets that stay with you.

### 7.5 Cyber safety and netiquette

**Definition.** **Cyber safety** is protecting oneself and data online; **netiquette** is the code of polite online behaviour.

**Key facts**
1. Threats: virus, worm, trojan, ransomware, spyware, phishing (fake messages to steal data), hacking, identity theft, cyberbullying.
2. Protection: strong password (long, mixed characters, not reused), two-factor authentication, updated antivirus, software updates, firewall, backup, caution with public Wi-Fi.
3. Privacy: limit what you post; do not share personal details with strangers.
4. Netiquette: be respectful, avoid ALL CAPS (reads as shouting), do not spread rumours, respect copyright, do not forward unverified messages.
5. Cyber crime is punishable under the Information Technology Act, 2000.

**Worked example.** Email claims "your account is blocked, click here": do not click; open the bank's official site yourself; report as phishing.

**Common errors**
- Using one password everywhere or "123456".
- Believing a link because it looks official.

> **🧠 Mnemonic — Threat types**
> **"V-W-T-R-S-P"**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> S — Spyware
> P — Phishing
> *Why it sticks:* "Very Wicked Things Ruin Sensitive Property".

---

## Unit 8 — Data entry practice

### 8.1 Typing speed and accuracy development

**Definition.** **Typing speed** is measured in words per minute (WPM) with a word counted as 5 keystrokes; **accuracy** is the percentage of characters typed correctly.

**Key facts**
1. Net speed (net WPM) = (total words typed − errors) ÷ minutes; some tests use gross WPM = (total keystrokes ÷ 5) ÷ minutes.
2. Accuracy % = (correct characters ÷ total characters typed) × 100.
3. Touch typing uses all ten fingers without looking; home row keys: A S D F (left) and J K L ; (right); index fingers rest on F and J (raised marks).
4. Posture: back straight, wrists level, screen at eye level, feet flat.
5. Practise accuracy first; speed follows. Use typing tutors and Hindi (Inscript) or English practice as required.

**Worked example.** A learner types 300 words in 5 minutes with 10 errors: net = (300 − 10) ÷ 5 = 58 WPM. If 1,500 characters were typed, 1,470 correct: accuracy = 1470 ÷ 1500 × 100 = 98%.

**Common errors**
- Looking at the keyboard and "hunt and peck" typing.
- Chasing speed with many errors (errors cost more time to correct).

> **🧠 Mnemonic — Home row**
> **"ASDF JKL;"**
> Left hand: A S D F (little to index)
> Right hand: J K L ; (index to little)
> Thumbs — Space bar
> *Why it sticks:* the first eight letters you learn are said aloud as "asdf jkl semicolon".

### 8.2 Alphanumeric data entry

**Definition.** **Alphanumeric data** consists of letters and digits (for example a roll number "A-1045" or a PIN code); **alphanumeric data entry** is typing such data exactly as given.

**Key facts**
1. Number row and the numeric keypad (turn Num Lock on) are used for numbers; the keypad is faster for long numeric entries.
2. Distinguish look-alike characters: zero 0 and letter O, digit 1 and letter l/I, 5 and S, 2 and Z.
3. Enter data exactly as in the source; do not correct or round it unless instructed.
4. Respect field formats: dates dd/mm/yyyy, 6-digit PIN code, 10-digit mobile number, upper case where required.
5. Maintain the same order and row alignment as the source document.

**Worked example.** Source: "Name: R. Kumar, DOB 05/08/2004, PIN 110001, Amount 12,500.50". Enter one field per cell, exactly as written, and check that the PIN has six digits.

**Common errors**
- Transposing digits (1234 typed as 1324).
- Leaving a trailing space or adding extra characters.

### 8.3 Form filling

**Definition.** **Form filling** is entering data into printed or on-screen forms accurately and completely.

**Key facts**
1. Read all instructions first; use the mandatory fields (marked *).
2. Use the correct format: block capitals where asked, dd/mm/yyyy dates, name as per the official document.
3. Attach required documents and signatures/photograph in the specified size and format.
4. Online forms: use Tab to move between fields, drop-downs for choices, check the preview, then submit and save the acknowledgement or reference number.
5. Details such as name and date of birth should match supporting identity documents.

**Worked example.** Online admission form: enter name as on school certificate; select state from the list; upload photograph in the stated size; check the preview; submit; download and keep the acknowledgement.

**Common errors**
- Skipping a mandatory field, causing rejection.
- Submitting before verifying; many portals do not allow edits afterwards.

### 8.4 Error checking and validation

**Definition.** **Error checking** finds mistakes in entered data; **validation** is an automatic check that data is reasonable and in the allowed format; **verification** is confirming that the entry matches the source.

**Key facts**
1. Types of validation: range check (marks 0–100), type check (digits only), length check (PIN = 6 digits), format check (date), presence check (not blank), list check (choose from list), uniqueness check (no duplicate ID).
2. Verification methods: proofreading against the source, double entry (typed twice and compared), visual comparison, spell check.
3. Errors: transcription (typing wrong), transposition (digits swapped), omission, duplication, addition.
4. In Excel: Data → Data Validation sets rules; Conditional Formatting highlights duplicates.
5. Validation can prove data is sensible, not that it is true: a valid-looking wrong date passes.

**Worked example.** Set Marks cells to accept whole numbers 0 to 100: select cells → Data → Data Validation → Allow: Whole number; between 0 and 100 → Error Alert message "Enter 0 to 100" → OK. Typing 105 is then rejected.

**Common errors**
- Treating validation and verification as the same.
- Relying only on spell check, which misses wrong numbers.

> **🧠 Mnemonic — Validation checks**
> **"R-T-L-F-P-L-U"**
> R — Range
> T — Type
> L — Length
> F — Format
> P — Presence
> L — List
> U — Uniqueness
> *Why it sticks:* say "Real Typists Love Fast, Perfect, Legible Updates".

> **🧠 Mnemonic — Types of data-entry error**
> **"T-T-O-D-A"**
> T — Transcription
> T — Transposition
> O — Omission
> D — Duplication
> A — Addition
> *Why it sticks:* read as "Typists Trip Over Dull Adverts".

---

## Unit 9 — Practical assessment (speed and accuracy tests, practical file, viva)

The syllabus states the practical as: speed and accuracy tests, hands-on exercises across the office suite, a practical file and a viva. Mark allocation within the practical component is not given in the parent syllabus and is not stated here.

> ⚠️ Unverified — the 60 theory / 40 practical split and any sub-distribution of the 40 practical marks (typing test, hands-on tasks, file, viva) are not confirmed from a primary NIOS source; check the current NIOS prospectus and practical guidelines.

### 9.1 Speed and accuracy tests

**Definition.** A **speed and accuracy test** measures how fast and how correctly a learner types a given passage in a fixed time.

**Key facts**
1. Report both speed (WPM) and accuracy (%), computed as in 8.1.
2. Practise on timed passages of text and of alphanumeric data.
3. Accuracy is checked by comparing the typed output with the source.

**Worked example.** Typing a 5-minute passage: note total words, errors, and compute net WPM and accuracy before submitting.

**Common errors**
- Not saving the test file.

### 9.2 Hands-on exercises, practical file and viva

**Definition.** The **practical file** is the learner's record of exercises done in the lab; the **viva** is an oral examination on those exercises and on the theory behind them.

**Key facts**
1. Hands-on exercises cover the office suite: word processing, spreadsheet, presentation, database, internet and email.
2. The file usually records each exercise's aim, steps, and result or printout.
3. In the viva, be ready to explain terms (cell reference, primary key, mail merge) and to show a step on the computer.

**Worked example.** Model file entry: Aim — create a mark list with total and average; Steps — enter data, apply SUM and AVERAGE, format, print; Result — printout attached.

**Common errors**
- Submitting a file whose printouts the learner cannot reproduce in the lab.

> **🧠 Mnemonic — Practical-file entry**
> **"A-S-R"**
> A — Aim
> S — Steps
> R — Result
> *Why it sticks:* "ASR" is the three lines under every practical title.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Computer cycle | I-P-O-S | I — Input; P — Processing; O — Output; S — Storage |
| 2 | Direction of devices | IN = Into the box, OUT = Out to me | Keyboard, mouse, scanner → IN; Monitor, printer, speaker → OUT |
| 3 | Storage units ascending | Big Kids Make Great Teachers | B — Byte; K — Kilobyte; M — Megabyte; G — Gigabyte; T — Terabyte |
| 4 | Bases | 2-8-10-16 : Bright Owls Dance Happily | B — Binary (2); O — Octal (8); D — Decimal (10); H — Hexadecimal (16) |
| 5 | Generation technologies | Very Tall Ice-cream Makes Amazing sundaes | V — Vacuum tube (1st); T — Transistor (2nd); I — Integrated circuit (3rd); M — Microprocessor (4th); A — Artificial intelligence (5th) |
| 6 | OS functions | P-M-F-D-S | P — Process management; M — Memory management; F — File management; D — Device management; S — Security |
| 7 | GUI elements | WIMP | W — Windows; I — Icons; M — Menus; P — Pointer |
| 8 | Edit shortcuts | X-C-V-Z | X — Cut (the scissors shape); C — Copy; V — Paste; Z — Undo |
| 9 | Utility tools | CDBAZ | C — Cleanup; D — Defragment; B — Backup; A — Antivirus; Z — Zip (compression) |
| 10 | Install routine | Check, Source, Install, Restart | C — Check system requirements; S — Source is trusted; I — Run installer; R — Restart if required |
| 11 | Bold, Italic, Underline shortcuts | B-I-U | B — Ctrl+B Bold; I — Ctrl+I Italic; U — Ctrl+U Underline |
| 12 | Mail merge steps | Main, Source, Field, Merge | M — Main document; S — Select recipients (data source); F — Insert merge fields; M — Finish and merge |
| 13 | Reference types | Dollar = Dig-in (fixed) | A1 — Relative: moves; $A$1 — Absolute: fixed row and column; $A1 — Mixed: column fixed; A$1 — Mixed: row fixed |
| 14 | Order of calculation | BODMAS | B — Brackets; O — Orders (powers); D — Division; M — Multiplication; A — Addition; S — Subtraction |
| 15 | Choose the chart | Bars compare, Lines trend, Pies share | Bar/column — compare categories; Line — change over time; Pie — share of a whole |
| 16 | Animation types | E-E-E-M : Enter, Emphasise, Exit, Move | E — Entrance; E — Emphasis; E — Exit; M — Motion path |
| 17 | Presentation workflow | Create, Layout, Fill, Animate, Show | C — Create slides; L — Layout and template; F — Fill with text and graphics; A — Animate and add transitions; S — Show |
| 18 | Data hierarchy | Big Cats Find Rare Tigers Daily | B — Bit/byte (character); C — Character; F — Field; R — Record; T — Table; D — Database |
| 19 | Database objects | T-Q-F-R | T — Table (stores); Q — Query (asks); F — Form (enters); R — Report (prints) |
| 20 | Relationship types | 1:1, 1:M, M:M — Pair, Parent, Party | 1:1 — Pair (one person, one passport); 1:M — Parent (one parent, many children); M:M — Party (many guests, many parties) |
| 21 | Email header fields | To, Cc, Bcc, Subject | To — main recipient; Cc — copy, everyone sees; Bcc — blind copy, hidden; S — Subject line |
| 22 | Never share | P-O-C-P | P — PIN; O — OTP; C — CVV; P — Password |
| 23 | Threat types | V-W-T-R-S-P | V — Virus; W — Worm; T — Trojan; R — Ransomware; S — Spyware; P — Phishing |
| 24 | Home row | ASDF JKL; | Left hand: A S D F (little to index); Right hand: J K L ; (index to little); Thumbs — Space bar |
| 25 | Validation checks | R-T-L-F-P-L-U | R — Range; T — Type; L — Length; F — Format; P — Presence; L — List; U — Uniqueness |
| 26 | Types of data-entry error | T-T-O-D-A | T — Transcription; T — Transposition; O — Omission; D — Duplication; A — Addition |
| 27 | Practical-file entry | A-S-R | A — Aim; S — Steps; R — Result |

---

## Sources
- NIOS Data Entry Operations (336) Senior Secondary vocational course, self-learning material (module topics as listed in the parent syllabus).
- Parent syllabus file: `../NIOS_Class-12_Vocational.md`, section 2.1.
- General standard computing content (Microsoft Office / LibreOffice documentation conventions); menu paths vary by version.
- Information Technology Act, 2000 (cyber offences, general reference only).
