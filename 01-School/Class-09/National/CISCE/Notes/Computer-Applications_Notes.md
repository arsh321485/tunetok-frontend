---
notes_for: school|CISCE|Class-09
board: CISCE
level: Class 9 (Secondary, ICSE)
subject: Computer Applications (Group III)
textbook: Standard ICSE Computer Applications (Java/BlueJ) course books; no single Council text confirmed
session: 2026-27
units_covered: 8
mnemonic_count: 9
last_written: 2026-10-06
---

# CISCE Class 9 — Computer Applications (Java): Complete Study Notes

*Based on the syllabus in `../CISCE_Class-09.md`, section 3.7 · Group III subject: 50 marks external + 50 marks internal.*

## How to use these notes

Every unit and sub-topic of the parent syllabus has its own heading, in syllabus order. Each gives definition, key facts, rules, a short Java program or trace, common errors and a memory trigger. Mnemonics are marked 🧠 and collected in the Master List at the end. All code is Java (as used in BlueJ).

> ⚠️ Unverified — The parent file lists this as a *representative* Group III subject and does not name a Council textbook. These notes follow the standard ICSE Java course content in the parent table.

---

## Unit 1 — Object-Oriented Programming Concepts

### 1.1 Objects and classes

**Definition.** An **object** is a real-world entity with **state** (data/attributes) and **behaviour** (actions). A **class** is a blueprint/template that defines the data and methods common to all objects of that kind; an object is an **instance** of a class.

**Example.** Class `Car` (attributes: colour, speed; methods: start, stop). `myCar` and `yourCar` are objects.

**Common errors.** Calling a class an object; thinking one class can make only one object.

### 1.2 Abstraction

**Definition.** **Abstraction** is showing only essential features and hiding implementation details. Driving a car using the steering and pedals without knowing how the engine works is abstraction.

### 1.3 Encapsulation

**Definition.** **Encapsulation** is wrapping data and the methods that act on it into a single unit (class) and restricting direct access to data (using `private`). Data is accessed through public methods.

### 1.4 Inheritance

**Definition.** **Inheritance** is the process by which one class (subclass/derived) acquires the properties and methods of another (superclass/base), promoting **reusability**. Keyword: `extends`.

### 1.5 Polymorphism

**Definition.** **Polymorphism** means "many forms": the same name performing different actions. In Class 9 it appears as **method overloading** (same method name, different parameters).

**Worked example.** `area(int r)` and `area(int l, int b)` in one class.

**Common errors.** Confusing abstraction (hiding complexity) with encapsulation (binding data and methods).

> **🧠 Mnemonic — four OOP pillars**
> **"A PIE"**
> A — Abstraction; P — Polymorphism; I — Inheritance; E — Encapsulation
> *Why it sticks:* everyone wants a slice of "A PIE" of OOP.

---

## Unit 2 — Introduction to Java

### 2.1 JVM, bytecode, structure of a Java program

**Definitions.** Java is a high-level, object-oriented, platform-independent language. Source (`.java`) is compiled by `javac` into **bytecode** (`.class`), which is run by the **Java Virtual Machine (JVM)** on any platform ("write once, run anywhere"). Bytecode is not machine code; the JVM interprets/compiles it.

**Program structure**
```java
import java.util.*;
public class Hello {
    public static void main(String args[]) {
        System.out.println("Hello");
    }
}
```
Parts: package/import statements, class declaration, `main` method (entry point), statements ending in `;`. Java is **case-sensitive**; file name matches the public class name.

**Common errors.** Missing semicolon; `Main` vs `main`; class name different from file name.

### 2.2 Primitive data types

**Table**

| Type | Size | Use |
|---|---|---|
| `byte` | 1 byte | small integers (−128 to 127) |
| `short` | 2 bytes | |
| `int` | 4 bytes | integers (−2³¹ to 2³¹−1) |
| `long` | 8 bytes | large integers |
| `float` | 4 bytes | decimals (single precision) |
| `double` | 8 bytes | decimals (double precision) |
| `char` | 2 bytes | single character, in single quotes |
| `boolean` | 1 bit logical | `true` / `false` |

`String` is not primitive (a class).

**Common errors.** `char c = "a";` (double quotes); calling `String` a primitive.

> **🧠 Mnemonic — primitive types**
> **"Big Sharks Invite Large Friends, Dolphins, Captains, Birds"**
> byte, short, int, long, float, double, char, boolean
> *Why it sticks:* the initials go from smallest integer to boolean.

### 2.3 Variables and constants

**Definitions.** A **variable** is a named memory location whose value can change: `int age = 15;`. A **constant** cannot change: `final double PI = 3.14;`. **Identifier rules:** letters, digits, `_`, `$`; cannot start with a digit; no spaces; no keywords; case-sensitive. Naming convention: variables camelCase; classes PascalCase; constants UPPERCASE.

### 2.4 Operators and precedence

**Types.** Arithmetic (`+ − * / %`), relational (`< > <= >= == !=`), logical (`&& || !`), assignment (`= += -=`), increment/decrement (`++ --`; prefix changes before use, postfix after), ternary `?:`.

**Precedence (high → low).** `()` → unary (`++ -- !`) → `* / %` → `+ −` → relational → equality → `&&` → `||` → ternary → assignment.

**Worked example.** `int x = 5; int y = x++ + ++x;` → 5 + 7 = 12; x = 7. Also integer division: `7/2 = 3`, `7%2 = 1`, `7/2.0 = 3.5`.

**Common errors.** `=` instead of `==`; forgetting integer division truncates.

> **🧠 Mnemonic — precedence order**
> **"Brackets, Unary, Multiply, Add, Relate, Logic, Assign"**
> () → unary → * / % → + − → relational → && || → ?: → =
> *Why it sticks:* a rough BODMAS-like ladder.

### 2.5 Type conversion

**Types.** **Implicit (widening/coercion):** smaller to larger type automatically (`int` → `double`): byte → short → int → long → float → double. **Explicit (casting/narrowing):** `int x = (int) 7.9;` → 7 (fraction truncated); may lose data.

**Worked example.** `double d = 5/2;` gives 2.0 (int division first); `double d = 5/2.0;` gives 2.5.

**Common errors.** Assuming `(int) 7.9` rounds to 8.

---

## Unit 3 — Input in Java

### 3.1 Scanner class

**Definition.** `Scanner` (package `java.util`) reads input from the keyboard.

```java
import java.util.Scanner;
Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
double d = sc.nextDouble();
String s = sc.next();      // one word
String line = sc.nextLine(); // whole line
char c = sc.next().charAt(0);
```
**Key facts.** Methods: `nextInt()`, `nextDouble()`, `nextFloat()`, `nextLong()`, `nextBoolean()`, `next()`, `nextLine()`. There is no `nextChar()`.

**Common errors.** After `nextInt()`, `nextLine()` reads the leftover newline — add an extra `sc.nextLine();` before it; forgetting the import.

### 3.2 Command-line arguments

**Definition.** Values supplied when running the program are stored in `String args[]` of `main`. `args[0]` is the first argument; they are Strings, so convert with `Integer.parseInt(args[0])`.

**Worked example.** `java Add 4 5` → `int a = Integer.parseInt(args[0]);` etc.

**Common errors.** Using `args` without conversion; ArrayIndexOutOfBounds if arguments are missing.

---

## Unit 4 — Conditional Statements

### 4.1 if, if-else, nested if

```java
if (marks >= 40) System.out.println("Pass");
else System.out.println("Fail");
```
**Nested/if–else–if ladder:** conditions checked in order; the first true branch runs. Conditions must be boolean.

**Worked example.** Grade: `if (m>=90) "A"; else if (m>=75) "B"; else "C";`.

**Common errors.** `if (x = 5)` (assignment); dangling `else`; stray `;` after the `if`.

### 4.2 switch-case

```java
switch (day) {
  case 1: System.out.println("Mon"); break;
  case 2: System.out.println("Tue"); break;
  default: System.out.println("Other");
}
```
**Key facts.** Works on int, char, String (not float/boolean in the syllabus level); `break` prevents fall-through; `default` is optional.

**Common errors.** Missing `break` (fall-through).

### 4.3 Ternary operator

`condition ? valueIfTrue : valueIfFalse;` e.g. `max = (a > b) ? a : b;`

> **🧠 Mnemonic — decision statements**
> **"If, Else, Switch, Ternary — I Easily Select Tools"**
> if; if-else; switch-case; ?:
> *Why it sticks:* the four branching tools in order of complexity.

---

## Unit 5 — Iteration

### 5.1 for, while, do-while

- **for:** `for(init; condition; update)` — known number of repetitions. `for(int i=1;i<=5;i++)`.
- **while:** **entry-controlled**: condition tested first; may run zero times.
- **do-while:** **exit-controlled**: body runs at least once; ends with `;` after `while(cond)`.

**Worked example (sum 1..n).** `int s=0; for(int i=1;i<=n;i++) s+=i;` For n = 4: 1+2+3+4 = 10. Digit sum of 123: `while(n>0){ s+=n%10; n/=10; }` → 6.

**Common errors.** Infinite loops (no update); off-by-one; missing `;` after do-while.

### 5.2 Nested loops

**Definition.** A loop inside another; inner loop completes for every iteration of the outer. Total runs = outer × inner.

**Worked example.** Outer 3 × inner 4 = 12 executions of the innermost body.

### 5.3 Jump statements

- `break` — exits the loop/switch immediately.
- `continue` — skips the rest of the current iteration and goes to the next.
- `return` — leaves the method (`System.exit(0)` terminates the program).

**Common errors.** Using `continue` where `break` is meant.

> **🧠 Mnemonic — loop types**
> **"For = Fixed, While = When, Do = Definitely once"**
> for — count known; while — condition first; do-while — runs at least once
> *Why it sticks:* the F-W-D sound pattern.

---

## Unit 6 — Nested Loops & Patterns

### 6.1 Number and character pattern problems

**Method.** Outer loop = rows; inner loop = columns; `System.out.print()` inside the inner loop; `System.out.println()` after each row. Decide how the number of items in each row relates to the row number `i`.

**Pattern 1 — right triangle of stars**
```java
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++)
        System.out.print("* ");
    System.out.println();
}
```
Output: `*` / `* *` / `* * *` / `* * * *`.

**Pattern 2 — number triangle (print j):** 1 / 1 2 / 1 2 3 — print `j` in the inner loop.

**Pattern 3 — character pattern (A, AB, ABC):** `System.out.print((char)('A'+j-1));` for j = 1..i.

**Pattern 4 — inverted triangle:** inner loop `j<=n-i+1`.

**Pattern 5 — pyramid:** inner loop 1 prints `n-i` spaces, inner loop 2 prints `2i-1` stars.

**Worked trace.** For i = 3: inner loop prints 3 items, then newline.

**Common errors.** Forgetting `println()` after the inner loop; printing with `println` inside inner loop; wrong loop limits.

> **🧠 Mnemonic — pattern recipe**
> **"Rows Outside, Columns Inside"**
> Outer loop = rows; inner loop = columns; newline after inner loop
> *Why it sticks:* picture a theatre: row first, then the seats.

---

## Unit 7 — Class as the Basis of Computation

### 7.1 Defining a class, member variables, methods, constructors

**Class syntax**
```java
class Rectangle {
    int length, breadth;            // member (instance) variables
    Rectangle(int l, int b) {       // constructor
        length = l; breadth = b;
    }
    int area() { return length * breadth; }   // method
}
```
**Key facts**
1. **Member variables** (instance variables) hold the object's state; **local variables** exist inside methods.
2. **Methods:** `returnType name(parameters) { body }`; `void` returns nothing; `return` gives a value. **Pure methods** do not change object state; **impure** methods do.
3. **Constructor:** a special method with the **same name as the class** and **no return type**, called automatically by `new` to initialise the object. Default (no argument), parameterised constructors; constructor overloading.
4. **Creating objects:** `Rectangle r = new Rectangle(5, 3); System.out.println(r.area());` → 15.
5. **Parameters:** *formal* (in definition) vs *actual* (in the call). Primitives are passed by value; objects by reference value.

**Common errors.** Giving a constructor a return type; forgetting `new`; calling an instance method without an object.

> **🧠 Mnemonic — constructor rules**
> **"Same name, no type, called on New"**
> Constructor — class's own name; no return type (not even void); invoked automatically by `new`
> *Why it sticks:* three short facts to check each time.

### 7.2 Access specifiers

**Types.** `public` (anywhere), `private` (inside the same class only), `protected` (same package and subclasses), default/no keyword (same package). Used to implement encapsulation: data `private`, methods `public`.

**Common errors.** Trying to read a `private` variable directly with `obj.x` from another class.

### 7.3 The `this` keyword

**Definition.** `this` refers to the **current object**. Used to separate instance variables from parameters of the same name: `this.length = length;`, and to call another constructor with `this(...)` (first statement).

**Worked example.** `Rectangle(int length, int breadth){ this.length = length; this.breadth = breadth; }` — without `this`, the parameter would just be assigned to itself.

**Common errors.** Omitting `this` when names clash; using `this` in a static method.

> **🧠 Mnemonic — access levels**
> **"Public Pals, Protected Package, Private Person"**
> public — everyone; protected — package + subclasses; private — only the class itself
> *Why it sticks:* from most open to most restricted.

---

## Unit 8 — Practical / Internal

### 8.1 Laboratory programming file and viva (50 marks internal)

**Key facts.** Internal assessment is based on a **laboratory programming file** (programs with problem statement, algorithm, source code, sample output) and a **viva voce**. Prepare programs on every unit above: input and arithmetic, conditionals, loops, digit manipulation (sum, reverse, palindrome, Armstrong), series, patterns, and classes with constructors.

**Algorithm style.** Steps numbered; input → process → output; use meaningful variable names and comments; test with sample data (and a boundary case).

**Worked example (reverse a number).** n = 123: rev = 0; repeat: d = n%10; rev = rev*10 + d; n = n/10 → 3, 32, 321.

**Viva prep.** Be ready to explain: JVM vs bytecode, `static`, `final`, difference between `=` and `==`, loops, constructor vs method, objects and classes.

**Common errors.** Output not matching the written file; not understanding your own program; missing comments.

> **🧠 Mnemonic — writing a lab program**
> **"PAD-COT": Problem, Algorithm, Data, Code, Output, Test**
> P — Problem statement; A — Algorithm; D — Data/variables; C — Code; O — Output; T — Test cases
> *Why it sticks:* the file's six sections in order.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | four OOP pillars | "A PIE" | A — Abstraction; P — Polymorphism; I — Inheritance; E — Encapsulation |
| 2 | primitive types | "Big Sharks Invite Large Friends, Dolphins, Captains, Birds" | byte, short, int, long, float, double, char, boolean |
| 3 | precedence order | "Brackets, Unary, Multiply, Add, Relate, Logic, Assign" | () → unary → * / % → + − → relational → && // → ?: → = |
| 4 | decision statements | "If, Else, Switch, Ternary — I Easily Select Tools" | if; if-else; switch-case; ?: |
| 5 | loop types | "For = Fixed, While = When, Do = Definitely once" | for — count known; while — condition first; do-while — runs at least once |
| 6 | pattern recipe | "Rows Outside, Columns Inside" | Outer loop = rows; inner loop = columns; newline after inner loop |
| 7 | constructor rules | "Same name, no type, called on New" | Constructor — class's own name; no return type (not even void); invoked automatically by `new` |
| 8 | access levels | "Public Pals, Protected Package, Private Person" | public — everyone; protected — package + subclasses; private — only the class itself |
| 9 | writing a lab program | "PAD-COT": Problem, Algorithm, Data, Code, Output, Test | P — Problem statement; A — Algorithm; D — Data/variables; C — Code; O — Output; T — Test cases |

---

## Sources

- Standard ICSE Java / Computer Applications course books; Java language documentation for syntax.

Parent syllabus: `../CISCE_Class-09.md`. Board: CISCE, *Regulations and Syllabuses, ICSE Year 2028* (not fetched in this run; see parent file).
