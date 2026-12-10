---
notes_for: school|HR|Class-11|Vocational
board: BSEH
level: Class 11 (Senior Secondary, NSQF skill subject)
subject: IT-ITeS (ITS 930)
textbook: IT-ITeS Skill Book (PSSCIVE, NCERT Bhopal) + Employability Skills Book
session: 2026-27
mnemonic_count: 22
last_written: 2026-10-11
---

# BSEH Class 11 — IT-ITeS (ITS 930): Complete Study Notes
*Based on the syllabus in `../HR_Class-11_Vocational.md` §3.1 · Textbook: IT-ITeS Skill Book, PSSCIVE (NCERT, Bhopal)*

## How to use these notes
Four vocational units (50 marks) then the five common employability units (10 marks). Each session in the BSEH syllabus has its own heading. The brain symbol marks a mnemonic; all are collected at the end. Paper is 60 marks, scaled to 30.

---

## Unit 1 — Software Construction Essentials (15 marks)

### 1.1 Computer System Architecture

**Definition.** A **computer system** is an electronic device that accepts data (input), processes it under stored instructions and produces information (output); its **architecture** is the organisation of its hardware components and how they communicate (the von Neumann stored-program model).

**Key facts**
1. Main units: input unit, **CPU** (Central Processing Unit), memory, output unit, storage.
2. CPU = **ALU** (Arithmetic Logic Unit: arithmetic and logic operations) + **CU** (Control Unit: fetches, decodes, directs execution) + **registers** (tiny, fastest storage inside the CPU).
3. Primary memory: **RAM** (volatile, read/write) and **ROM** (non-volatile, holds boot firmware). Secondary memory: hard disk, SSD, pen drive, optical disc.
4. Memory hierarchy: registers > cache > RAM > secondary storage; speed and cost per byte fall as capacity grows.
5. Buses carry signals: data bus, address bus, control bus.
6. Instruction cycle: **Fetch, Decode, Execute, Store**.

**Rules**
Clock speed is measured in hertz (GHz); a higher clock and more cores generally process more instructions per second.

**Worked example**
A user types 5 + 3. Keyboard (input) sends the data to RAM; the CU fetches the add instruction; the ALU computes 8; the result is held in a register and then displayed on the monitor (output).

**Common errors**
Calling RAM permanent storage (it is volatile); saying the CU does calculations (that is the ALU); confusing the hard disk (secondary) with RAM (primary).

> **🧠 Mnemonic — Parts of the CPU and instruction cycle**
> **FDES**
> F — Fetch the instruction
> D — Decode it
> E — Execute it
> S — Store the result
> *Why it sticks:* Think of a clerk who Fetches a file, Decodes it, Executes the task and Stores it.

### 1.2 Data Representation in Computer

**Definition.** **Data representation** is the way text, numbers, images and sound are encoded as patterns of **bits** (binary digits 0 and 1) inside a computer.

**Key facts**
1. 1 nibble = 4 bits; 1 byte = 8 bits; 1 KB = 1024 bytes; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
2. Number systems: binary (base 2), octal (base 8), decimal (base 10), hexadecimal (base 16, digits 0-9 and A-F).
3. Character codes: **ASCII** (7-bit, 128 characters; 'A' = 65, 'a' = 97, '0' = 48) and **Unicode** (covers Indian scripts and emoji).
4. Images are grids of pixels; each pixel stores colour as bits (RGB).

**Rules**
Decimal to binary: divide repeatedly by 2 and read remainders from bottom to top. Binary to decimal: sum of (bit x 2^position), positions counted from 0 on the right.

**Worked example**
Convert 13 to binary. 13/2 = 6 r1; 6/2 = 3 r0; 3/2 = 1 r1; 1/2 = 0 r1. Reading upward: 1101. Check: 8 + 4 + 0 + 1 = 13.

**Common errors**
Reading remainders top to bottom (wrong order); using 1000 instead of 1024 in the exam answer unless told; forgetting that hexadecimal has 16 symbols including letters.

> **🧠 Mnemonic — Binary conversion direction**
> **Bottom-Up**
> Divide by 2 repeatedly
> Write remainders as you go
> Read them from the bottom UP
> *Why it sticks:* Like climbing a ladder: the last remainder is the first (leftmost) bit.

### 1.3 Basic Concepts of Mathematics and Statistics

**Definition.** The **mathematical and statistical foundations** a programmer needs: sets, logic, basic algebra and descriptive statistics used to analyse data.

**Key facts**
1. Sets: a well-defined collection; operations union, intersection, difference.
2. Boolean logic: AND, OR, NOT; truth tables; used in conditions and circuits.
3. **Mean** = sum of values / number of values; **median** = middle value of ordered data; **mode** = most frequent value; **range** = largest - smallest.
4. Probability = favourable outcomes / total outcomes (between 0 and 1).
5. Percentage = (part / whole) x 100.

**Rules**
Median for even n = average of the two middle values after sorting.

**Worked example**
Data: 4, 8, 6, 5, 3, 8. Sorted: 3,4,5,6,8,8. Mean = 34/6 = 5.67; median = (5+6)/2 = 5.5; mode = 8; range = 8-3 = 5.

**Common errors**
Finding the median without sorting; treating mean and median as the same; writing probability greater than 1.

> **🧠 Mnemonic — Measures of central tendency**
> **MMM**
> M — Mean (average)
> M — Median (middle)
> M — Mode (most often)
> *Why it sticks:* Three M's, three ways of finding the 'centre' of data.

### 1.4 Problem Solving Methods

**Definition.** **Problem solving** is the systematic process of understanding a problem and designing a step-by-step solution that a computer can execute, expressed as an **algorithm** or **flowchart**.

**Key facts**
1. An **algorithm** is a finite, unambiguous sequence of steps that solves a problem and ends.
2. A **flowchart** is a diagram of the algorithm. Symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrows (flow).
3. **Pseudocode** is a plain-language, code-like description.
4. Steps: analyse the problem, plan the algorithm, code, test and debug, document.
5. Good algorithm: precise, finite, has input and output, effective.

**Rules**
Structures used: sequence, selection (if/else), iteration (loops).

**Worked example**
Algorithm to find the larger of two numbers: 1. Start. 2. Read A, B. 3. If A > B print A, else print B. 4. Stop.

**Common errors**
Writing steps that never end (infinite loop); using a rectangle for a decision; mixing language-specific syntax into a flowchart.

> **🧠 Mnemonic — Problem-solving steps**
> **APCTD**
> A — Analyse the problem
> P — Plan the algorithm
> C — Code it
> T — Test and debug
> D — Document
> *Why it sticks:* Read as 'A Plan Can Tackle Difficulty'.

### 1.5 Programming Language Concepts

**Definition.** A **programming language** is a formal language of instructions used to communicate with a computer; a **translator** converts it to machine code.

**Key facts**
1. Levels: **machine language** (binary), **assembly language** (mnemonics, needs an assembler), **high-level language** (English-like, e.g. Python, C, Java).
2. Translators: **compiler** (whole program at once, reports all errors after), **interpreter** (line by line, stops at the first error), **assembler**.
3. Errors: **syntax** (rule violation), **runtime** (occurs while running, e.g. divide by zero), **logical** (wrong output, no message).
4. Paradigms: procedural, object-oriented, functional.
5. Basic concepts: variable, data type, operator, expression, statement, comment.

**Rules**
Python is interpreted; C is compiled.

**Worked example**
The statement print(5/0) has no syntax error but raises a runtime error (ZeroDivisionError). A program that adds when it should subtract has a logical error.

**Common errors**
Thinking a compiler runs line by line; believing a logical error shows an error message; calling Python a machine language.

> **🧠 Mnemonic — Compiler vs interpreter**
> **Compiler = Complete**
> Compiler — Complete program translated at once
> Interpreter — Instruction by instruction (line by line)
> *Why it sticks:* The first letters 'C' and 'I' hint at 'Complete' and 'Individual line'.

---

## Unit 2 — Operating System and Computer Network (15 marks)

### 2.1 Operating System

**Definition.** An **operating system (OS)** is system software that manages hardware and software resources and provides a user interface and services for application programs.

**Key facts**
1. Functions: process management, memory management, file management, device management, security, user interface.
2. Types: batch, multiprogramming, time-sharing, real-time, single-user and multi-user, distributed.
3. Interfaces: **CLI** (command line) and **GUI** (graphical).
4. Examples: Windows, Linux, macOS, Android (mobile).
5. Linux is open source; the kernel is the core part of the OS.

**Rules**
A file path shows location: /home/user/doc.txt (Linux) or C:\Users\doc.txt (Windows).

**Worked example**
When you open a browser and a music player together, the OS allocates CPU time and RAM to each (multitasking) and manages the sound device.

**Common errors**
Treating an application (MS Word) as an OS; thinking GUI is the only interface; confusing multitasking with multiprocessing.

> **🧠 Mnemonic — Functions of an OS**
> **PMFDS**
> P — Process management
> M — Memory management
> F — File management
> D — Device management
> S — Security
> *Why it sticks:* 'Please Manage Files, Devices, Security'.

### 2.2 Computer Networks

**Definition.** A **computer network** is a set of interconnected computers and devices that share resources and data.

**Key facts**
1. Types by size: **PAN, LAN, MAN, WAN** (WAN example: the Internet).
2. Topologies: bus, star, ring, mesh, tree.
3. Devices: NIC, hub, switch, router, modem, bridge, gateway, access point.
4. Media: twisted pair, coaxial, optical fibre (guided); radio, microwave, satellite (unguided).
5. Models: client-server and peer-to-peer.
6. Bandwidth is measured in bits per second (bps).

**Rules**
Hub broadcasts to all ports; switch forwards to the intended port; router connects different networks.

**Worked example**
A school computer lab linked by a switch in star topology is a LAN. If the central switch fails, the whole star network goes down; if one cable fails only that computer is cut off.

**Common errors**
Calling a hub and a switch the same; saying the Internet is a LAN; mixing byte and bit in bandwidth units.

> **🧠 Mnemonic — Network types by size**
> **PLMW**
> P — PAN (personal)
> L — LAN (local)
> M — MAN (metropolitan)
> W — WAN (wide)
> *Why it sticks:* Small to big: 'People Like More Wi-Fi'.

### 2.3 Network Protocols

**Definition.** A **protocol** is a set of rules that governs how data is formatted, transmitted and received across a network.

**Key facts**
1. **TCP/IP** is the suite of the Internet: TCP breaks data into packets and ensures reliable delivery; IP addresses and routes packets.
2. **HTTP/HTTPS** (web), **FTP** (file transfer), **SMTP** (send mail), **POP3/IMAP** (receive mail), **DNS** (domain name to IP address), **DHCP** (assigns IP addresses automatically).
3. IPv4 address: 32 bits written as four decimals (e.g. 192.168.1.1); IPv6: 128 bits.
4. A **URL** has protocol, domain name and path.

**Rules**
HTTPS = HTTP over SSL/TLS, encrypted.

**Worked example**
Typing www.example.com: DNS resolves it to an IP address, then the browser uses HTTP/HTTPS over TCP/IP to fetch the page.

**Common errors**
Saying DNS sends emails; confusing SMTP (sending) with POP3 (receiving); stating IPv4 is 64 bits.

> **🧠 Mnemonic — Mail protocols**
> **S sends, P pulls**
> SMTP — Sends mail
> POP3/IMAP — Pull (receive) mail
> *Why it sticks:* 'S' for Send, 'P' for Pull.

### 2.4 Network Security

**Definition.** **Network security** is the set of measures that protect data, devices and networks from unauthorised access, misuse or attack.

**Key facts**
1. Threats: **virus, worm, trojan, ransomware, spyware, phishing, hacking, denial of service**.
2. Protection: **firewall**, antivirus, strong passwords, updates, backups, encryption, two-factor authentication (2FA).
3. **Encryption** converts plain text into cipher text; decryption reverses it.
4. Safe habits: do not share OTPs, avoid unknown links, use HTTPS sites.
5. Cyber crime in India is covered by the IT Act, 2000.

**Rules**
A strong password mixes upper and lower case, digits and symbols and is long.

**Worked example**
An email asks you to 'verify' your bank password through a link: this is phishing. Do not click; report it and change passwords if you did.

**Common errors**
Believing antivirus alone is enough; using the same password everywhere; confusing a worm (self-spreading) with a virus (needs a host file).

> **🧠 Mnemonic — Defences**
> **FAUBE**
> F — Firewall
> A — Antivirus
> U — Updates
> B — Backups
> E — Encryption
> *Why it sticks:* 'Fortify All Under Basic Essentials'.

---

## Unit 3 — Python Programming (10 marks)

### 3.1 Python Basics

**Definition.** **Python** is a high-level, interpreted, general-purpose programming language known for readable syntax and indentation-based blocks.

**Key facts**
1. Run code in IDLE, a terminal, or a notebook; files end in .py.
2. **Variables** need no declaration: x = 10. Names start with a letter or underscore, are case-sensitive and cannot be keywords.
3. Data types: int, float, str, bool, list, tuple, dict.
4. Operators: arithmetic (+ - * / // % **), relational (== != < > <= >=), logical (and, or, not), assignment (=, +=).
5. **input()** returns a string; use int() or float() to convert. **print()** displays output.
6. Comments start with #.

**Rules**
/ gives float division; // floor division; % remainder; ** power. Precedence: ** then * / // % then + -.

**Worked example**
a = int(input('Enter a: ')); b = int(input('Enter b: ')); print(a + b). For inputs 4 and 5 the output is 9. Without int(), '4' + '5' would give '45'.

**Common errors**
Forgetting int() on input; using = instead of == in a comparison; wrong indentation; starting a variable name with a digit.

> **🧠 Mnemonic — Arithmetic operators**
> **Plus-Minus-Times-Div-Floor-Mod-Pow**
> + add, - subtract, * multiply, / divide
> // floor divide, % modulus (remainder), ** power
> *Why it sticks:* Doubled symbols are the 'special' ones: // and ** .

### 3.2 Control Structures

**Definition.** **Control structures** decide the order in which statements execute: sequence, selection and iteration.

**Key facts**
1. Selection: if, if-else, if-elif-else; the condition ends with a colon and the block is indented.
2. Iteration: **for** loop (known repetitions, often with range()) and **while** loop (repeat while condition is true).
3. range(start, stop, step) stops before stop: range(1,5) gives 1,2,3,4.
4. **break** exits a loop; **continue** skips to the next iteration.
5. Nested structures are allowed.

**Rules**
for i in range(n): body. while condition: body (update the variable to avoid an infinite loop).

**Worked example**
Sum of first 5 numbers: s = 0; for i in range(1,6): s += i; print(s). Trace: 1, 3, 6, 10, 15, so the output is 15.

**Common errors**
Expecting range(1,5) to include 5; infinite while loop with no update; missing colon; mixed tabs and spaces.

> **🧠 Mnemonic — Python loops and jumps**
> **FWBC**
> F — For (known count)
> W — While (until condition fails)
> B — Break (exit)
> C — Continue (skip)
> *Why it sticks:* 'For While, Break or Continue' covers the loop toolkit.

### 3.3 Functions

**Definition.** A **function** is a named, reusable block of code that performs a specific task, defined with the keyword **def**.

**Key facts**
1. Built-in functions: print(), len(), type(), max(), min(), abs(), round().
2. User-defined: def name(parameters): body, optionally return value.
3. **Parameters** are in the definition; **arguments** are the values passed in the call.
4. Default and keyword arguments are allowed.
5. Variables inside a function are **local**; those outside are **global**.
6. Modules are imported with import (e.g. math, random).

**Rules**
Call a function by its name with brackets: area(5). A function without return gives None.

**Worked example**
def square(n): return n*n. Calling print(square(6)) displays 36.

**Common errors**
Defining but never calling the function; confusing print with return; using a local variable outside; forgetting brackets on a call.

> **🧠 Mnemonic — Parameter vs argument**
> **P-Place, A-Actual**
> Parameter — Placeholder in the definition
> Argument — Actual value in the call
> *Why it sticks:* P is the Place waiting, A is the Actual thing arriving.

### 3.4 Strings

**Definition.** A **string** is an immutable sequence of characters enclosed in single, double or triple quotes.

**Key facts**
1. Indexing starts at 0; negative index -1 is the last character.
2. Slicing s[start:stop:step] excludes stop.
3. Operations: + (concatenate), * (repeat), in (membership), len().
4. Methods: upper(), lower(), title(), strip(), replace(), find(), split(), count(), isdigit(), isalpha().
5. Strings are **immutable**: s[0] = 'x' is an error.

**Rules**
s[a:b] gives characters from index a to b-1.

**Worked example**
s = 'PYTHON'. s[1:4] = 'YTH'; s[-1] = 'N'; s[::-1] = 'NOHTYP'; len(s) = 6; s.lower() = 'python'.

**Common errors**
Trying to modify a character in place; forgetting the slice excludes the end index; indexing from 1.

> **🧠 Mnemonic — Slice rule**
> **Stop is a Stop sign**
> start included
> stop excluded (stop sign: you do not enter)
> *Why it sticks:* A stop sign means you halt before it.

### 3.5 Lists

**Definition.** A **list** is an ordered, **mutable** collection of items written in square brackets, which may hold mixed data types.

**Key facts**
1. Create: L = [1, 'a', 3.5]. Index and slice like strings.
2. Methods: append(x), insert(i,x), extend(), remove(x), pop(i), sort(), reverse(), count(), index(), len().
3. Lists can be nested and changed in place: L[0] = 9.
4. Traverse with for item in L.

**Rules**
append adds at the end; insert adds at a position; pop removes by index (default last); remove deletes by value.

**Worked example**
L = [5, 2, 8]; L.append(1) gives [5,2,8,1]; L.sort() gives [1,2,5,8]; L.pop() removes 8 and returns it.

**Common errors**
Confusing remove (value) with pop (index); expecting sort() to return a new list (it returns None); using round brackets.

> **🧠 Mnemonic — List methods that add**
> **AIE**
> A — Append (end)
> I — Insert (position)
> E — Extend (many items)
> *Why it sticks:* 'AIE!' - three ways to add.

### 3.6 Tuples and Dictionaries

**Definition.** A **tuple** is an ordered, **immutable** sequence in round brackets. A **dictionary** is an unordered-by-key collection of **key : value** pairs in curly braces, with unique keys.

**Key facts**
1. Tuple: t = (1,2,3); a single-item tuple needs a comma: (5,). Items cannot be changed; supports indexing, slicing, count(), index().
2. Dictionary: d = {'name': 'Ravi', 'age': 16}. Access d['name']; keys are unique and immutable, values may repeat.
3. Methods: keys(), values(), items(), get(), pop(), update(); add or change with d[key] = value.
4. Looking up a missing key with [] raises KeyError; get() returns None.

**Rules**
Use a tuple for fixed data, a dictionary for lookup by name.

**Worked example**
d = {'a': 1}; d['b'] = 2 gives {'a':1,'b':2}; for k in d: print(k, d[k]) prints each pair.

**Common errors**
Writing t = (5) and expecting a tuple (it is an int); trying to change a tuple item; using a list as a dictionary key.

> **🧠 Mnemonic — Brackets of Python collections**
> **Square-Round-Curly**
> List — Square [ ]
> Tuple — round ( )
> Dictionary — curly { }
> *Why it sticks:* Lists get Square brackets, Tuples get Round brackets, Dictionaries get Curly braces..

---

## Unit 4 — Data Structure (10 marks)

### 4.1 Introduction to Data Structure

**Definition.** A **data structure** is a way of organising and storing data in memory so that it can be accessed and modified efficiently.

**Key facts**
1. Classification: **primitive** (int, float, char, bool) and **non-primitive**; non-primitive is **linear** (array, stack, queue, linked list) or **non-linear** (tree, graph).
2. Basic operations: traversal, insertion, deletion, searching, sorting, merging.
3. An **Abstract Data Type (ADT)** defines operations without implementation.
4. Efficiency is judged by time and space (algorithm complexity).

**Rules**
Choose the structure by the operation needed most often.

**Worked example**
Undo in an editor needs last-in-first-out, so a stack; a print queue needs first-in-first-out, so a queue.

**Common errors**
Calling a tree linear; confusing a data type with a data structure.

> **🧠 Mnemonic — Linear structures**
> **SQLA**
> S — Stack
> Q — Queue
> L — Linked list
> A — Array
> *Why it sticks:* Say 'SQuLA' - four linear structures.

### 4.2 Linear Arrays

**Definition.** A **linear array** is a finite collection of homogeneous (same-type) elements stored in contiguous memory and accessed by an index.

**Key facts**
1. Index starts at the **lower bound** (usually 0); length = upper - lower + 1.
2. Operations: traversal, insertion, deletion, searching, sorting.
3. **Linear search** checks each element in turn; **binary search** needs a sorted array and halves the range each time.
4. Insertion or deletion in the middle needs shifting elements.

**Rules**
Address of A[i] = Base + i x size of element (zero-based).

**Worked example**
Binary search 23 in [5,12,23,34,45]: mid index 2 is 23, found in one step. Linear search would need 3 comparisons.

**Common errors**
Applying binary search on unsorted data; off-by-one in length; forgetting to shift elements.

> **🧠 Mnemonic — Binary search steps**
> **Half-Half**
> Find middle
> Compare with target
> Discard half
> Repeat
> *Why it sticks:* Like guessing a number: always cut the range in half.

### 4.3 Stack

**Definition.** A **stack** is a linear structure in which insertion and deletion happen only at one end, the **top**, following **LIFO** (Last In, First Out).

**Key facts**
1. Operations: **push** (insert), **pop** (delete), peek/top.
2. **Overflow**: push on a full stack; **underflow**: pop from an empty stack.
3. Uses: undo, function calls, bracket matching, expression evaluation, browser back.
4. In Python a list can act as a stack: append() and pop().

**Rules**
Push 1,2,3 then pop returns 3.

**Worked example**
Reverse 'ABC' using a stack: push A, B, C; pop gives C, B, A.

**Common errors**
Mixing up LIFO and FIFO; confusing overflow with underflow.

> **🧠 Mnemonic — Stack principle**
> **Plates**
> LIFO — Last In, First Out
> Think of a pile of plates: the last plate placed is the first taken
> *Why it sticks:* You pick the top plate, never the bottom one.

### 4.4 Queue

**Definition.** A **queue** is a linear structure where insertion occurs at the **rear** and deletion at the **front**, following **FIFO** (First In, First Out).

**Key facts**
1. Operations: **enqueue** (insert at rear), **dequeue** (delete from front).
2. Types: simple queue, **circular queue**, **deque** (double-ended), priority queue.
3. Uses: printer spooling, CPU scheduling, ticket counters.
4. Underflow when empty, overflow when full.

**Rules**
Enqueue A,B,C; dequeue returns A.

**Worked example**
A ticket counter line: the person who arrived first is served first (FIFO).

**Common errors**
Using stack words (push/pop) for a queue; thinking the front is where insertion happens.

> **🧠 Mnemonic — Queue principle**
> **Line at a counter**
> FIFO — First In, First Out
> Enqueue at Rear, Dequeue at Front
> *Why it sticks:* Join at the back of a line, leave from the front.

### 4.5 Linked Lists

**Definition.** A **linked list** is a linear collection of **nodes**, each holding data and a pointer (link) to the next node, with no need for contiguous memory.

**Key facts**
1. Node = data + next pointer; the **head** points to the first node; the last node points to NULL/None.
2. Types: singly, doubly (prev and next), circular.
3. Advantages over arrays: dynamic size, easy insertion/deletion with no shifting. Disadvantages: no direct indexing, extra memory for pointers.
4. Access requires traversal from the head.

**Rules**
To insert after node P: new.next = P.next, then P.next = new (order matters).

**Worked example**
List 10 -> 20 -> 40. Insert 30 after 20: new.next points to 40, then node 20's next points to new. Result 10 -> 20 -> 30 -> 40.

**Common errors**
Changing P.next first and losing the rest of the list; thinking random access is possible.

> **🧠 Mnemonic — Node parts**
> **DN**
> D — Data
> N — Next pointer
> *Why it sticks:* Each node is a 'Data Neighbour' pair.

### 4.6 Tree

**Definition.** A **tree** is a non-linear hierarchical structure of nodes connected by edges, with one **root** and no cycles.

**Key facts**
1. Terms: root, parent, child, leaf (no children), siblings, level, height/depth, subtree.
2. **Binary tree**: each node has at most two children (left, right).
3. **Binary search tree**: left subtree smaller, right subtree larger.
4. Traversals: **inorder** (L-Root-R), **preorder** (Root-L-R), **postorder** (L-R-Root).
5. A tree with n nodes has n-1 edges.

**Rules**
BST inorder traversal gives sorted order.

**Worked example**
Tree: root 2, left 1, right 3. Inorder: 1 2 3; preorder: 2 1 3; postorder: 1 3 2.

**Common errors**
Mixing up traversal orders; thinking a tree may contain a cycle.

> **🧠 Mnemonic — Traversals (position of Root)**
> **Pre-In-Post**
> Preorder — Root first
> Inorder — Root in the middle
> Postorder — Root last
> *Why it sticks:* The prefix tells where the Root sits among Left and Right.

### 4.7 Graphs

**Definition.** A **graph** G = (V, E) is a non-linear structure of **vertices** (nodes) connected by **edges**.

**Key facts**
1. Directed (edges with direction) and undirected; weighted and unweighted.
2. Representations: **adjacency matrix** and **adjacency list**.
3. Traversals: **BFS** (breadth-first, uses a queue) and **DFS** (depth-first, uses a stack).
4. Terms: degree, path, cycle, connected graph.
5. Uses: maps, social networks, networks routing.

**Rules**
For BFS use a queue; for DFS use a stack.

**Worked example**
Graph A-B, A-C, B-D. BFS from A: A, B, C, D. DFS from A: A, B, D, C.

**Common errors**
Confusing a tree (no cycles, one root) with a graph; swapping the data structures used by BFS and DFS.

> **🧠 Mnemonic — Graph traversal helpers**
> **BQ-DS**
> BFS — Queue
> DFS — Stack
> *Why it sticks:* 'Big Queue, Deep Stack'.

---

## Employability Skills Units 1-5 (2 marks each; 10 marks total)

*These five units are common to every skill subject. Detailed session-wise notes are in `Employability-Skills_Notes.md`; brief anchors are given here so the IT-ITeS coverage is complete.*

### E1 Communication Skills (Employability Unit 1)

**Definition.** Methods, styles (assertive, passive, aggressive) and basic writing for the workplace..

**Key facts**
1. Methods, styles (assertive, passive, aggressive) and basic writing for the workplace. Full notes are in Employability-Skills_Notes.md, section Unit 1.
2. Seven Cs: clear, concise, concrete, correct, coherent, complete, courteous.
3. Each employability unit carries 2 marks of the 60-mark theory paper.

**Worked example**
Refer to the worked examples in Employability-Skills_Notes.md for this unit.

**Common errors**
Do not skip employability: it is 10 marks of 60 in every NSQF theory paper.

### E2 Self-management Skills (Employability Unit 2)

**Definition.** Strengths and weaknesses, grooming, hygiene, teamwork, goal setting and time management..

**Key facts**
1. Strengths and weaknesses, grooming, hygiene, teamwork, goal setting and time management. Full notes in Employability-Skills_Notes.md, Unit 2.
2. SMART goals: Specific, Measurable, Achievable, Relevant, Time-bound.
3. Each employability unit carries 2 marks of the 60-mark theory paper.

**Worked example**
Refer to the worked examples in Employability-Skills_Notes.md for this unit.

**Common errors**
Do not skip employability: it is 10 marks of 60 in every NSQF theory paper.

### E3 Information and Communication Technology Skills (Employability Unit 3)

**Definition.** Using LibreOffice Writer to create, format, save and print documents..

**Key facts**
1. Using LibreOffice Writer to create, format, save and print documents. Full notes in Employability-Skills_Notes.md, Unit 3.
2. Ctrl+S saves; Ctrl+P prints; Ctrl+Z undoes.
3. Each employability unit carries 2 marks of the 60-mark theory paper.

**Worked example**
Refer to the worked examples in Employability-Skills_Notes.md for this unit.

**Common errors**
Do not skip employability: it is 10 marks of 60 in every NSQF theory paper.

### E4 Entrepreneurial Skills (Employability Unit 4)

**Definition.** Entrepreneur values and attitudes, business ideas, market understanding and planning..

**Key facts**
1. Entrepreneur values and attitudes, business ideas, market understanding and planning. Full notes in Employability-Skills_Notes.md, Unit 4.
2. An entrepreneur organises resources and takes risk to create value.
3. Each employability unit carries 2 marks of the 60-mark theory paper.

**Worked example**
Refer to the worked examples in Employability-Skills_Notes.md for this unit.

**Common errors**
Do not skip employability: it is 10 marks of 60 in every NSQF theory paper.

### E5 Green Skills (Employability Unit 5)

**Definition.** Skills for a sustainable, low-carbon green economy..

**Key facts**
1. Skills for a sustainable, low-carbon green economy. Full notes in Employability-Skills_Notes.md, Unit 5.
2. Green economy aims at low carbon, resource efficiency and social inclusion.
3. Each employability unit carries 2 marks of the 60-mark theory paper.

**Worked example**
Refer to the worked examples in Employability-Skills_Notes.md for this unit.

**Common errors**
Do not skip employability: it is 10 marks of 60 in every NSQF theory paper.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Parts of the CPU and instruction cycle | FDES | F — Fetch the instruction; D — Decode it; E — Execute it; S — Store the result |
| 2 | Binary conversion direction | Bottom-Up | Divide by 2 repeatedly; Write remainders as you go; Read them from the bottom UP |
| 3 | Measures of central tendency | MMM | M — Mean (average); M — Median (middle); M — Mode (most often) |
| 4 | Problem-solving steps | APCTD | A — Analyse the problem; P — Plan the algorithm; C — Code it; T — Test and debug; D — Document |
| 5 | Compiler vs interpreter | Compiler = Complete | Compiler — Complete program translated at once; Interpreter — Instruction by instruction (line by line) |
| 6 | Functions of an OS | PMFDS | P — Process management; M — Memory management; F — File management; D — Device management; S — Security |
| 7 | Network types by size | PLMW | P — PAN (personal); L — LAN (local); M — MAN (metropolitan); W — WAN (wide) |
| 8 | Mail protocols | S sends, P pulls | SMTP — Sends mail; POP3/IMAP — Pull (receive) mail |
| 9 | Defences | FAUBE | F — Firewall; A — Antivirus; U — Updates; B — Backups; E — Encryption |
| 10 | Arithmetic operators | Plus-Minus-Times-Div-Floor-Mod-Pow | + add, - subtract, * multiply, / divide; // floor divide, % modulus (remainder), ** power |
| 11 | Python loops and jumps | FWBC | F — For (known count); W — While (until condition fails); B — Break (exit); C — Continue (skip) |
| 12 | Parameter vs argument | P-Place, A-Actual | Parameter — Placeholder in the definition; Argument — Actual value in the call |
| 13 | Slice rule | Stop is a Stop sign | start included; stop excluded (stop sign: you do not enter) |
| 14 | List methods that add | AIE | A — Append (end); I — Insert (position); E — Extend (many items) |
| 15 | Brackets of Python collections | Square-Round-Curly | List — Square [ ]; Tuple — round ( ); Dictionary — curly { } |
| 16 | Linear structures | SQLA | S — Stack; Q — Queue; L — Linked list; A — Array |
| 17 | Binary search steps | Half-Half | Find middle; Compare with target; Discard half; Repeat |
| 18 | Stack principle | Plates | LIFO — Last In, First Out; Think of a pile of plates: the last plate placed is the first taken |
| 19 | Queue principle | Line at a counter | FIFO — First In, First Out; Enqueue at Rear, Dequeue at Front |
| 20 | Node parts | DN | D — Data; N — Next pointer |
| 21 | Traversals (position of Root) | Pre-In-Post | Preorder — Root first; Inorder — Root in the middle; Postorder — Root last |
| 22 | Graph traversal helpers | BQ-DS | BFS — Queue; DFS — Stack |

---

## Sources
- BSEH syllabus: `../HR_Class-11_Vocational.md` (IT-ITeS, Code ITS 930; unit and session list from BSEH NSQF PDF, headed 2025-26).
- IT-ITeS Skill Book, PSSCIVE (NCERT, Bhopal); Employability Skills Book, PSSCIVE.
- Standard textbook knowledge of computer science (NCERT Informatics Practices / Computer Science, Class 11 scope).
> ⚠️ Unverified — the BSEH syllabus lists only unit and session names. Content here is general textbook knowledge for each session; the exact depth in the PSSCIVE book was not checked. Syllabus documents are headed 2025-26.
