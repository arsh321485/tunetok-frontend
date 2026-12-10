---
notes_for: school|GA|Class-11|Science-PCM
board: GBSHSE (Goa Board)
level: Class 11 (Senior Secondary, Science-PCM)
subject: Computer Science / C++ (410)
textbook: GBSHSE-prescribed Computer Science with C++ (title not confirmed)
session: 2026-27
mnemonic_count: 16
last_written: 2026-10-10
---

# Goa Board (GBSHSE) Class 11 Science (PCM) — Computer Science / C++ (410): Complete Study Notes
*Based on the syllabus in `../GA_Class-11_Science-PCM.md` §3.5 · Theory 70 marks + Practical 30*


## How to use these notes
Computer Science / C++ (410): theory 70 + practical 30; paper Section A 14 x 1, B 10 x 2, C 8 x 3, D 3 x 4. The Goa file gives a content summary rather than a unit list: computer fundamentals and architecture, number systems and Boolean logic, programming methodology, C++ (data types, operators, control structures, functions, arrays, strings, structures, pointers), introduction to OOP (classes, objects, constructors, inheritance), file handling, elementary data structures, and AI content added to the ICT syllabus in 2023. Each item is a `##` unit with `###` sub-topics carrying Definition, Key facts, a Worked example, Common errors and a decoded 🧠 mnemonic where there is a list. All mnemonics are in the Master List at the end.

> ⚠️ Unverified — the detailed GBSHSE Class 11 Computer Science unit list and marks weightage are not confirmed from an official syllabus PDF; the unit grouping and ordering here follow the content summary in the Goa file and standard C++ Class XI teaching order.


---

## Unit 1 — Computer Fundamentals and System Architecture

### 1.1 Basic computer organisation and CPU

**Definition.** A **computer** is an electronic device that accepts data, processes it under the control of a program and gives output. Its parts are the **input unit, CPU (ALU + control unit + registers), memory and output unit**.

**Key facts**
1. Input devices: keyboard, mouse, scanner; output: monitor, printer, speaker.
2. CPU: ALU does arithmetic and logic, CU directs operations, registers hold data temporarily.
3. Von Neumann architecture: instructions and data are stored in the same memory (stored-program concept).
4. Instruction cycle: fetch, decode, execute.

**Worked example.** *Q: Which part of the CPU performs addition?* *Model answer:* The Arithmetic Logic Unit (ALU).

**Common errors.** Saying the CPU stores permanent data; permanent storage is secondary memory.

> **🧠 Mnemonic — CPU parts and instruction cycle**
> **"Fetch, Decode, Execute: FDE"**
> F — Fetch instruction from memory
> D — Decode it in the control unit
> E — Execute it in the ALU
> *Why it sticks:* the three steps repeat for every instruction.

### 1.2 Memory units, primary and secondary memory

**Definition.** **Memory** stores data and instructions; **primary memory** (RAM, ROM, cache) is directly accessed by the CPU and **secondary memory** (HDD, SSD, pen drive) stores data permanently.

**Key facts**
1. RAM is volatile (loses data when power is off); ROM is non-volatile and holds start-up instructions.
2. Cache is a small, very fast memory between CPU and RAM.
3. Units: 1 byte = 8 bits; 1 KB = 1024 B; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.
4. Speed order: registers > cache > RAM > secondary storage.

**Worked example.** A file of 2 MB in KB: 2 × 1024 = 2048 KB; in bytes: 2048 × 1024 = 2,097,152 bytes.

**Common errors.** Treating 1 KB as exactly 1000 bytes in these notes; the convention here is 1024.

> **🧠 Mnemonic — storage units**
> **"Big Kids Make Great Toys"**
> B — Byte
> K — Kilobyte
> M — Megabyte
> G — Gigabyte
> T — Terabyte
> *Why it sticks:* ascending order, each 1024 times the previous.

### 1.3 Software: system, application and utility

**Definition.** **Software** is a set of programs that tells the hardware what to do.

**Key facts**
1. System software: operating system (Windows, Linux, Android), language translators (compiler, interpreter, assembler), device drivers.
2. Application software: word processor, spreadsheet, browser, games; utility software: antivirus, disk clean-up, backup.
3. The OS manages processes, memory, files and devices and provides a user interface.
4. Compiler translates the whole program at once; interpreter translates and runs line by line (C++ is compiled; Python is interpreted).

**Worked example.** *Q: Is a web browser system or application software?* *Model answer:* Application software.

**Common errors.** Calling an antivirus an operating system.

---

## Unit 2 — Number Systems and Boolean Logic

### 2.1 Boolean logic and logic gates

**Definition.** **Boolean logic** works on the values 0 (false) and 1 (true); **logic gates** are circuits that perform Boolean operations.

**Key facts**
1. AND: output 1 only when all inputs are 1; OR: 1 when any input is 1; NOT: inverts the input.
2. NAND = NOT(AND); NOR = NOT(OR); XOR: 1 when the inputs differ.
3. De Morgan’s laws: (A·B)′ = A′ + B′ and (A + B)′ = A′·B′.
4. NAND and NOR are universal gates (any circuit can be made from either).

**Worked example.** Truth table of AND for inputs A, B: (0,0)→0, (0,1)→0, (1,0)→0, (1,1)→1. Check De Morgan: A = 1, B = 0: (A·B)′ = (0)′ = 1 and A′ + B′ = 0 + 1 = 1 ✓.

**Common errors.** Writing OR as 1 only when both inputs are 1 (that is AND).

> **🧠 Mnemonic — gate outputs**
> **"AND = All, OR = Any"**
> AND — All inputs 1 gives 1
> OR — Any input 1 gives 1
> NOT — flips
> XOR — differ gives 1
> *Why it sticks:* one keyword per gate gives its output rule.

### 2.2 Number systems and conversions

**Definition.** A **number system** is a way of representing numbers with a base (radix): decimal (10), binary (2), octal (8), hexadecimal (16).

**Key facts**
1. Binary uses 0 and 1; octal 0–7; hexadecimal 0–9 and A–F (A = 10 ... F = 15).
2. Decimal to binary: divide by 2 repeatedly and read remainders from bottom to top.
3. Binary to decimal: sum of digit × 2^position.
4. Group binary digits in 3s for octal and 4s for hexadecimal.

**Worked example.** Convert 45 to binary: 45÷2 = 22 r1; 22÷2 = 11 r0; 11÷2 = 5 r1; 5÷2 = 2 r1; 2÷2 = 1 r0; 1÷2 = 0 r1. Reading upward: 101101. Check: 32 + 8 + 4 + 1 = 45 ✓. Binary 101101 in hexadecimal: group 0010 1101 = 2D.

**Common errors.** Reading the remainders from top to bottom.

### 2.3 Encoding schemes: ASCII, ISCII and Unicode

**Definition.** **Encoding** assigns a binary code to each character so that computers can store text.

**Key facts**
1. ASCII uses 7 bits (128 characters; 8-bit extended version has 256); e.g. ‘A’ = 65, ‘a’ = 97, ‘0’ = 48.
2. ISCII (Indian Script Code for Information Interchange) is an 8-bit code for Indian scripts.
3. Unicode assigns a unique code point to every character of every language; UTF-8 is the common form.
4. Unicode makes multilingual text possible.

**Worked example.** *Q: What is the ASCII code of ‘C’ if ‘A’ is 65?* *Model answer:* 65 + 2 = 67.

**Common errors.** Saying ASCII can store all Indian scripts; it cannot.

---

## Unit 3 — Programming Methodology

### 3.1 Algorithms, pseudocode and flowcharts

**Definition.** An **algorithm** is a finite, ordered set of unambiguous steps that solves a problem; a **flowchart** is its diagram and **pseudocode** its informal text form.

**Key facts**
1. Flowchart symbols: oval (start/stop), parallelogram (input/output), rectangle (process), diamond (decision), arrows (flow).
2. A good algorithm is finite, definite, has input and output, and is effective.
3. Computational thinking: decomposition, pattern recognition, abstraction, algorithm design.

**Worked example.** Larger of two numbers: 1. Read A, B. 2. If A > B print A. 3. Else print B. 4. Stop. For A = 7, B = 4, the test A > B is true, so 7 is printed.

**Common errors.** Steps with no stopping condition; using a rectangle for a decision.

> **🧠 Mnemonic — computational thinking**
> **"DPAA"**
> D — Decomposition
> P — Pattern recognition
> A — Abstraction
> A — Algorithms
> *Why it sticks:* four steps to turn a problem into a solution.

### 3.2 Program development cycle and types of errors

**Definition.** The **program development cycle** is the sequence: write source code, compile, link, run and test. An **error** is a fault that stops the program or gives a wrong result.

**Key facts**
1. C++ is a compiled language: the compiler translates the whole source file (.cpp) into object code; the linker joins it with library code to give an executable.
2. **Syntax error:** violates the language rules (missing semicolon); reported by the compiler.
3. **Runtime error:** occurs while running (division by zero).
4. **Logical error:** the program runs but gives wrong output (using + instead of *); the compiler cannot detect it.

**Worked example.** `cout << 10/0;` compiles but fails at run time (division by zero). `int x = 5` with no semicolon is a syntax error. `avg = a + b / 2;` runs but is a logical error for the average of a and b, which needs `(a + b) / 2`.

**Common errors.** Believing a program that compiles without errors must be correct.

> **🧠 Mnemonic — stages and error types**
> **"Edit, Compile, Link, Run: ECLR" and "SRL: Syntax, Runtime, Logical"**
> E — Edit source; C — Compile; L — Link; R — Run
> S — Syntax: caught by compiler; R — Runtime: crash while running; L — Logical: wrong answer
> *Why it sticks:* the order of the cycle and the order of seriousness are each one short string.

---

## Unit 4 — C++ Programming

### 4.1 Structure of a C++ program, character set and tokens

**Definition.** A **C++ program** is a set of statements grouped in functions, one of which, `main()`, is where execution starts. **Tokens** are its smallest units: keywords, identifiers, literals, operators and punctuators.

**Key facts**
1. Skeleton: `#include <iostream>` (preprocessor directive), `using namespace std;`, then `int main() { ... return 0; }`.
2. Each statement ends with a semicolon; blocks are enclosed in `{ }`.
3. **Keywords** are reserved (`int`, `if`, `while`); **identifiers** are programmer-chosen names: letters, digits and underscore, not starting with a digit, case-sensitive, not a keyword.
4. Comments: `// single line` and `/* multi line */`.
5. C++ is case-sensitive: `Total` and `total` differ.

**Worked example.**
```cpp
#include <iostream>
using namespace std;
int main() {
    cout << "Hello, Goa";
    return 0;
}
```
Output: `Hello, Goa`. Execution starts at `main()`; `cout` sends text to the screen.

**Common errors.** Forgetting `#include <iostream>`; starting an identifier with a digit (`2ndNum`).

> **🧠 Mnemonic — kinds of tokens**
> **"KILOP"**
> K — Keywords
> I — Identifiers
> L — Literals
> O — Operators
> P — Punctuators
> *Why it sticks:* five token kinds in one nonsense word.

### 4.2 Data types, variables and constants

**Definition.** A **data type** fixes the kind of value and the memory a variable uses; a **variable** is a named memory location; a **constant** does not change.

**Key facts**
1. Fundamental types: `int` (whole numbers), `float` and `double` (real numbers), `char` (single character), `bool` (true/false), `void` (no value).
2. Sizes depend on the compiler; on modern 32/64-bit compilers `char` 1 byte, `int` 4, `float` 4, `double` 8. Older 16-bit compilers (Turbo C++) used 2 bytes for `int`.
3. Declaration: `int age = 16;`. Constants: `const float PI = 3.14;`.
4. Type modifiers: `short`, `long`, `signed`, `unsigned`.
5. Literals: `25` (integer), `3.5` (floating), `'A'` (char), `"Goa"` (string).

**Worked example.** `int a = 7; float b = 2.5; char c = 'G'; bool ok = true;` stores 7, 2.5, G and 1 (true prints as 1).

**Common errors.** Writing `char c = "G";` (double quotes make a string); using a variable before declaring it.

> **🧠 Mnemonic — fundamental data types**
> **"I Fear Dark Cats, But Violets"**
> I — int
> F — float
> D — double
> C — char
> B — bool
> V — void
> *Why it sticks:* six types in the order they are usually taught.

### 4.3 Operators and expressions

**Definition.** An **operator** acts on operands; an **expression** combines operands and operators to give a value.

**Key facts**
1. Arithmetic: `+ - * / %`; `%` gives the remainder (integers only). Integer division truncates: 7/2 = 3.
2. Relational: `< <= > >= == !=` give true/false. Logical: `&&` (and), `||` (or), `!` (not).
3. Assignment: `=`, and compound `+= -= *= /= %=`. Increment/decrement: `++`, `--` (prefix changes then uses; postfix uses then changes).
4. Conditional: `condition ? value1 : value2`.
5. Precedence (high to low): `()`, `++ -- !`, `* / %`, `+ -`, relational, `== !=`, `&&`, `||`, conditional, assignment.

**Worked example.** `int a = 5, b = 2;` gives `a / b = 2`, `a % b = 1`, `a + b * 3 = 11`. `int x = 5; int y = x++ + 2;` gives y = 7 and then x = 6.

**Common errors.** Writing `=` where `==` is meant in a condition; expecting 7/2 to give 3.5 when both operands are int.

> **🧠 Mnemonic — logical operator results**
> **"AND = All, OR = Any, NOT = Never-the-same"**
> && — true only if both true
> || — true if any is true
> ! — reverses the truth value
> *Why it sticks:* one keyword per operator.

### 4.4 Input and output (cin, cout)

**Definition.** `cout` (output stream) with the insertion operator `<<` prints; `cin` (input stream) with the extraction operator `>>` reads.

**Key facts**
1. Both are in `<iostream>`.
2. `cout << a << b;` chains outputs; `endl` or `'\n'` gives a new line.
3. `cin >> x;` reads one value; `cin >> a >> b;` reads two separated by whitespace.
4. `cin` stops at whitespace; to read a line use `getline(cin, str)` (string) or `cin.getline(arr, size)` (char array).

**Worked example.**
```cpp
int a, b;
cin >> a >> b;
cout << "Sum = " << a + b << endl;
```
Input `3 4` gives `Sum = 7`.

**Common errors.** Using `<<` with `cin` or `>>` with `cout`.

> **🧠 Mnemonic — which arrows**
> **"Cout goes Out (<<), Cin brings In (>>)"**
> `<<` points out toward the screen
> `>>` points in toward the variable
> *Why it sticks:* the arrows point the way data travels.

### 4.5 Control structures — selection (if, if-else, switch)

**Definition.** **Selection** statements choose which statements run, depending on a condition.

**Key facts**
1. `if (cond) stmt;`, `if (cond) stmt1; else stmt2;`, nested `if`, and `else if` ladder.
2. `switch (expr) { case v1: ...; break; default: ...; }` works on integer or char values.
3. Without `break`, execution falls through to the next case.
4. Any non-zero value is true; zero is false.

**Worked example.** Marks 62: `if (m >= 75) cout << "A"; else if (m >= 50) cout << "B"; else cout << "C";` prints `B`.

**Common errors.** Missing `break` in `switch`; a semicolon right after `if (cond)`.

### 4.6 Control structures — iteration (for, while, do-while)

**Definition.** **Iteration** repeats statements while a condition holds.

**Key facts**
1. `for (init; condition; update) body` — counted loop.
2. `while (cond) body` — entry-controlled: condition checked first, may run zero times.
3. `do { body } while (cond);` — exit-controlled: body runs at least once.
4. `break` leaves the loop; `continue` skips to the next iteration.

**Worked example.** Sum of 1 to 5: `int s = 0; for (int i = 1; i <= 5; i++) s += i;` gives s = 15 (1+2+3+4+5).

**Common errors.** Infinite loops from forgetting to update the counter; off-by-one errors (`<` vs `<=`).

> **🧠 Mnemonic — parts of a for loop**
> **"I-C-U: Initialise, Check, Update"**
> I — initialisation runs once
> C — condition is checked before each round
> U — update runs after each round
> *Why it sticks:* the order of the three parts inside the brackets.

### 4.7 Functions

**Definition.** A **function** is a named block of code that does a task and may return a value.

**Key facts**
1. Syntax: `return_type name(parameters) { body }`; a prototype declares it before use.
2. Call by value copies the arguments; call by reference (`int &x`) lets the function change the original.
3. A function returns one value using `return`; `void` functions return none.
4. Default arguments: `void f(int a, int b = 10)`.
5. **Scope:** local variables exist inside the function; global variables are declared outside all functions.

**Worked example.** `int square(int n) { return n * n; }` gives `square(5) = 25`. A swap using `void swap(int &a, int &b)` really exchanges the caller's values; with call by value it would not.

**Common errors.** Expecting call by value to modify the caller's variable; calling a function before declaring its prototype.

### 4.8 Arrays

**Definition.** An **array** is a collection of elements of the same type in contiguous memory, accessed by an index starting at 0.

**Key facts**
1. Declaration: `int marks[5];` with optional initialisation `int m[5] = {10, 20, 30, 40, 50};`.
2. Valid indices run from 0 to size − 1; C++ does not check bounds.
3. Two-dimensional array: `int a[3][3];` accessed as `a[row][col]`.
4. Array elements are processed with a loop.

**Worked example.** `int m[5] = {10,20,30,40,50};` then `m[2]` is 30; the sum is 10+20+30+40+50 = 150.

**Common errors.** Using `m[5]` for a 5-element array (index out of range).

### 4.9 Strings (character arrays)

**Definition.** A **string** in C++ is a sequence of characters; in the character-array form it ends with the null character `'\0'`.

**Key facts**
1. `char name[10] = "Goa";` occupies 4 bytes (G, o, a, `\0`).
2. Functions from `<cstring>`: `strlen()` (length without `\0`), `strcpy()`, `strcat()`, `strcmp()`.
3. The `string` class from `<string>` also exists, supporting `+` and `==`.
4. Read a line with `cin.getline(name, 10);`.

**Worked example.** `strlen("Goa")` is 3; `strcmp("a","b")` is negative since 'a' (97) < 'b' (98).

**Common errors.** Comparing character arrays with `==` (compares addresses); not leaving room for `\0`.

### 4.10 Structures

**Definition.** A **structure** (`struct`) is a user-defined type grouping variables of possibly different types under one name.

**Key facts**
1. Declaration: `struct Student { int roll; char name[20]; float marks; };`
2. Create a variable: `Student s1;`; access members with the dot operator: `s1.roll = 5;`.
3. Arrays of structures hold many records; structures can be passed to functions.
4. Members are stored in the order declared.

**Worked example.** `Student s1 = {5, "Asha", 82.5};` then `cout << s1.name;` prints `Asha`.

**Common errors.** Forgetting the semicolon after the closing `}` of a struct.

### 4.11 Pointers

**Definition.** A **pointer** is a variable that stores the memory address of another variable.

**Key facts**
1. Declaration: `int *p;`. Address-of operator `&`, dereference operator `*`: `p = &x;` then `*p` is the value of x.
2. A pointer's type must match the variable it points to.
3. The name of an array is the address of its first element, so `*(a + 1)` equals `a[1]`.
4. Dynamic memory: `new` allocates and `delete` frees.
5. An uninitialised pointer holds a garbage address; use `nullptr` (or `NULL`) when it points to nothing.

**Worked example.** `int x = 10; int *p = &x; *p = 25;` changes x to 25 and `cout << *p` prints 25.

**Common errors.** Dereferencing an uninitialised pointer; confusing `*` in a declaration with the dereference operator.

> **🧠 Mnemonic — pointer operators**
> **"& asks Where, * asks What"**
> & — address-of (Where is it?)
> * — value-at (What is there?)
> *Why it sticks:* ampersand = "where", star = "what's inside".

---

## Unit 5 — Introduction to Object-Oriented Programming

### 5.1 OOP concepts

**Definition.** **Object-oriented programming** organises a program as objects that combine data and the functions acting on it.

**Key facts**
1. **Encapsulation:** data and functions bound together in a class; **data hiding** restricts direct access.
2. **Abstraction:** exposing only essential features.
3. **Inheritance:** a new class acquires properties of an existing one.
4. **Polymorphism:** one name, many forms (function overloading).

**Worked example.** A `Student` class binds roll number (data) and `display()` (function): encapsulation. A `GraduateStudent` that reuses `Student`: inheritance.

**Common errors.** Mixing up abstraction (what is shown) with encapsulation (how it is packaged).

> **🧠 Mnemonic — OOP pillars**
> **"A PIE"**
> A — Abstraction
> P — Polymorphism
> I — Inheritance
> E — Encapsulation
> *Why it sticks:* four pillars spell a pie.

### 5.2 Classes and objects

**Definition.** A **class** is a user-defined type that bundles data members and member functions; an **object** is an instance of a class.

**Key facts**
1. Syntax: `class Name { private: ...; public: ...; };` (semicolon at the end).
2. By default, class members are `private`; `public` members are accessible outside.
3. Objects: `Student s;` members accessed with the dot operator: `s.display();`.
4. Member functions can be defined inside the class or outside using the scope resolution operator: `void Student::display() { ... }`.

**Worked example.**
```cpp
class Rect {
    int l, b;
public:
    void set(int x, int y) { l = x; b = y; }
    int area() { return l * b; }
};
```
`Rect r; r.set(4,5); cout << r.area();` prints 20.

**Common errors.** Accessing a private member directly (`r.l`); forgetting the final semicolon.

### 5.3 Constructors and destructors

**Definition.** A **constructor** is a special member function with the same name as the class, called automatically when an object is created; a **destructor** (`~Name()`) is called when it is destroyed.

**Key facts**
1. A constructor has no return type (not even `void`).
2. Types: default (no parameters), parameterised, copy constructor.
3. Constructors can be overloaded; a destructor takes no parameters and cannot be overloaded.
4. If none is written, the compiler supplies a default constructor.

**Worked example.** `Rect(int x, int y) { l = x; b = y; }` then `Rect r(4,5);` initialises l = 4, b = 5 at creation.

**Common errors.** Giving a constructor a return type.

> **🧠 Mnemonic — constructor types**
> **"Don't Pay Cash"**
> D — Default
> P — Parameterised
> C — Copy
> *Why it sticks:* three types in one short phrase.

### 5.4 Inheritance

**Definition.** **Inheritance** lets a **derived class** acquire the members of a **base class**.

**Key facts**
1. Syntax: `class Derived : public Base { ... };`
2. Private members of the base are not directly accessible in the derived class; protected and public ones are.
3. Types: single, multilevel, multiple, hierarchical and hybrid.
4. Benefit: reuse of code.

**Worked example.** `class Student : public Person { int roll; };` where `Person` has `name`. A `Student` object has both `name` and `roll`.

**Common errors.** Expecting the derived class to see the base class's private members.

> **🧠 Mnemonic — types of inheritance**
> **"Some Mothers Make Happy Homes"**
> S — Single
> M — Multilevel
> M — Multiple
> H — Hierarchical
> H — Hybrid
> *Why it sticks:* five types in the usual order.

---

## Unit 6 — File Handling and Elementary Data Structures

### 6.1 File handling in C++

**Definition.** A **file** stores data permanently on secondary memory; **file handling** is reading and writing it from a program using stream classes in `<fstream>`.

**Key facts**
1. `ofstream` writes, `ifstream` reads, `fstream` does both.
2. Open with `ofstream f("data.txt");` or `f.open("data.txt");`; close with `f.close();`.
3. Write with `f << x;`; read with `f >> x;`. Test the end of the file with `f.eof()`.
4. Modes: `ios::in`, `ios::out`, `ios::app` (append), `ios::binary`.
5. Text files store characters; binary files store data in its memory form.

**Worked example.** `ofstream f("a.txt"); f << "Goa"; f.close();` creates a.txt containing `Goa`; `ifstream g("a.txt"); string s; g >> s;` then reads `Goa`.

**Common errors.** Not closing the file; opening an `ofstream` without `ios::app`, which erases previous content.

> **🧠 Mnemonic — stream classes**
> **"Of = Out, If = In"**
> ofstream — output to file
> ifstream — input from file
> fstream — both
> *Why it sticks:* the first letters say the direction.

### 6.2 Stack

**Definition.** A **stack** is a linear data structure in which insertion and deletion take place at one end, the top, following **LIFO** (Last In, First Out).

**Key facts**
1. Operations: **push** (insert), **pop** (delete), peek/top; overflow when full, underflow when empty.
2. Can be implemented using an array with an integer `top`, initially −1.
3. Applications: undo operations, function-call management, expression evaluation.

**Worked example.** Push 10, 20, 30 then pop: removes 30 (the last in). The stack is now 10, 20 with top at index 1.

**Common errors.** Popping from an empty stack (underflow); pushing onto a full stack (overflow).

> **🧠 Mnemonic — stack vs queue**
> **"Stack = plates (LIFO), Queue = ticket line (FIFO)"**
> Stack — the last plate placed is taken first
> Queue — the first person in line is served first
> *Why it sticks:* everyday pictures of each order.

### 6.3 Queue

**Definition.** A **queue** is a linear data structure in which insertion happens at the rear and deletion at the front, following **FIFO** (First In, First Out).

**Key facts**
1. Operations: **enqueue** (insert at rear), **dequeue** (delete from front).
2. Array implementation uses `front` and `rear` indices.
3. Applications: print spooling, CPU scheduling, waiting lines.

**Worked example.** Enqueue 5, 8, 9 then dequeue once: 5 leaves, and the queue becomes 8, 9 with front pointing to 8.

**Common errors.** Mixing up the ends: insert at rear, delete at front.

### 6.4 Searching (linear and binary)

**Definition.** **Searching** finds the position of a value in a list; **linear search** checks each element in turn and **binary search** repeatedly halves a sorted list.

**Key facts**
1. Linear search works on unsorted data; worst case is n comparisons.
2. Binary search needs a sorted array: compare with the middle element, and continue in the left or right half.
3. Binary search is much faster for large sorted lists (about log2 n comparisons).

**Worked example.** Find 23 in {5, 12, 23, 31, 40}: middle (index 2) is 23, so found at index 2 in one comparison. Linear search would need 3.

**Common errors.** Applying binary search to an unsorted array.

> ⚠️ Unverified — the GBSHSE file lists only "elementary data structures" without naming them; stack, queue and searching are the usual Class 11 choices and may differ from the Board's exact list.

---

## Unit 7 — Artificial Intelligence in ICT

### 7.1 Introduction to artificial intelligence

**Definition.** **Artificial intelligence (AI)** is the ability of a machine to perform tasks that normally need human intelligence, such as learning, reasoning, understanding language or recognising images.

**Key facts**
1. Examples: voice assistants, face recognition, recommendation systems, translation.
2. **Machine learning** is a branch of AI in which a system learns patterns from data instead of being given explicit rules.
3. Learning types: supervised (labelled data), unsupervised (unlabelled), reinforcement (reward and penalty).
4. AI raises issues of data privacy, bias and job impact.

**Worked example.** *Q: Name one use of AI in daily life.* *Model answer:* A navigation app predicts traffic and suggests a faster route.

**Common errors.** Treating AI and machine learning as identical; ML is a part of AI.

> ⚠️ Unverified — the Goa file states only that GBSHSE added AI content to its Class 9 and 11 ICT syllabus in 2023; the exact topics are not confirmed, so this sub-topic is a general introduction.

---

## Practical (30 marks)

Practical work usually includes C++ programs (lab test), a record file with programs, a project and a viva.

> ⚠️ Unverified — the mark split for the Computer Science practical is not published in the Goa file.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | CPU parts and instruction cycle | "Fetch, Decode, Execute: FDE" | F — Fetch ; D — Decode ; E — Execute |
| 2 | storage units | "Big Kids Make Great Toys" | Byte, Kilobyte, Megabyte, Gigabyte, Terabyte |
| 3 | gate outputs | "AND = All, OR = Any" | AND — All inputs 1 gives 1 ; OR — Any input 1 gives 1 ; NOT — flips ; XOR — differ gives 1 |
| 4 | computational thinking | "DPAA" | Decomposition, Pattern recognition, Abstraction, Algorithms |
| 5 | stages and error types | "ECLR" and "SRL" | Edit, Compile, Link, Run ; Syntax, Runtime, Logical |
| 6 | kinds of tokens | "KILOP" | Keywords, Identifiers, Literals, Operators, Punctuators |
| 7 | fundamental data types | "I Fear Dark Cats, But Violets" | int, float, double, char, bool, void |
| 8 | logical operators | "AND = All, OR = Any, NOT = Never-the-same" | && both true ; || any true ; ! reverses |
| 9 | cin / cout arrows | "Cout goes Out (<<), Cin brings In (>>)" | << points out to the screen ; >> points in to the variable |
| 10 | for-loop parts | "I-C-U" | Initialise, Check, Update |
| 11 | pointer operators | "& asks Where, * asks What" | & — address-of ; * — value-at |
| 12 | OOP pillars | "A PIE" | Abstraction, Polymorphism, Inheritance, Encapsulation |
| 13 | constructor types | "Don't Pay Cash" | Default, Parameterised, Copy |
| 14 | types of inheritance | "Some Mothers Make Happy Homes" | Single, Multilevel, Multiple, Hierarchical, Hybrid |
| 15 | stream classes | "Of = Out, If = In" | ofstream output ; ifstream input ; fstream both |
| 16 | stack vs queue | "Stack = plates (LIFO), Queue = ticket line (FIFO)" | Stack last-in first-out ; queue first-in first-out |

---

## Sources
- Parent syllabus: `../GA_Class-11_Science-PCM.md` §3.5.
- GBSHSE: https://www.gbshse.in
- Computer fundamentals, number systems and Boolean logic adapted from `../../DL-Delhi/Notes/Computer-Science_Notes.md`; C++ content written from standard Class XI C++ curriculum content.
