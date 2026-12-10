---
notes_for: school|JH|Class-11|Science-PCB
board: JAC
level: Class 11 (Senior Secondary)
subject: Common PCB-side electives (Computer Science, Economics, Geology, Mathematics)
textbook: NCERT Class XI (Computer Science, Statistics for Economics, Indian Economic Development, Mathematics); state-level Geology
session: 2026-27
mnemonic_count: 8
last_written: 2026-10-11
---

# JAC Class 11 Science (PCB) — Common PCB-side Electives: Complete Study Notes
*Based on the syllabus in `../JH_Class-11_Science-PCB.md` §3.5 · The syllabus gives structural outlines only (no sub-topic tables), so each named topic is covered once, concisely.*

## How to use these notes
Parts A–D are Computer Science, Economics, Geology and Mathematics. Mnemonics sit in 🧠 blockquotes and in the Master List.

> ⚠️ Unverified — full unit breakdowns for JAC Class 11 Geology and Computer Science (see syllabus file). The outlines below follow the topics named in the syllabus plus standard NCERT/university-level content.

---

## Part A — Computer Science

### A.1 Computer fundamentals

**Definition.** A **computer** is an electronic device that accepts input, processes it by stored instructions and gives output.
**Key facts.** Components: CPU (ALU, control unit, registers), memory (primary RAM/ROM; secondary HDD/SSD), input/output devices. Generations: vacuum tube, transistor, IC, microprocessor, AI. Units: 1 byte = 8 bits; 1 KB = 1024 bytes.
**Common errors.** Calling RAM permanent storage.

### A.2 Number systems

**Definition.** Positional systems with a base: binary (2), octal (8), decimal (10), hexadecimal (16, digits 0–9 and A–F).
**Rules.** Decimal to binary: repeated division by 2, read remainders upward. Binary to decimal: sum of digit × 2^position.
**Worked example.** 13 = 1101₂ (8 + 4 + 0 + 1). 0xFF = 15×16 + 15 = 255.
**Common errors.** Reading remainders downward.

### A.3 Boolean logic

**Definition.** Algebra of true (1) and false (0) values.
**Key facts.** AND (A·B), OR (A+B), NOT (A′); NAND and NOR are universal gates; XOR is 1 when inputs differ. De Morgan: (A·B)′ = A′ + B′; (A + B)′ = A′·B′.
**Worked example.** A = 1, B = 0: AND = 0, OR = 1, XOR = 1.
**Common errors.** Applying De Morgan without flipping the operator.

> **🧠 Mnemonic — gate truth rules**
> **"AND needs ALL, OR needs ONE"**
> AND = 1 only if all inputs 1; OR = 1 if any input is 1
> *Why it sticks:* all/one separates the two.

### A.4 Operating systems

**Definition.** System software that manages hardware and provides services to applications.
**Key facts.** Functions: process management, memory management, file management, device management, security, user interface. Types: batch, multiprogramming, time-sharing, real-time. Examples: Windows, Linux, Android.
**Common errors.** Calling an OS an application software.

### A.5 Programming methodology

**Definition.** Systematic way to solve problems: understand → algorithm → flowchart → code → test → document.
**Key facts.** An **algorithm** is a finite, unambiguous sequence of steps. Flowchart symbols: oval (start/end), parallelogram (I/O), rectangle (process), diamond (decision). Compiler translates the whole program; interpreter line by line.
**Common errors.** Mixing syntax and logical errors.

> **🧠 Mnemonic — problem-solving steps**
> **"U A F C T D"** — "Ultra Active Fast Coders Test Daily"
> Understand, Algorithm, Flowchart, Code, Test, Document
> *Why it sticks:* the sentence mirrors the workflow.

### A.6 Python programming and data types

**Definition.** Python is a high-level interpreted language.
**Key facts.** Data types: int, float, str, bool, complex; mutable (list, dict, set) vs immutable (int, str, tuple). Operators: arithmetic (+ − * / // % **), relational, logical (and, or, not). `print()`, `input()`.
**Worked example.** `7 // 2 = 3`, `7 % 2 = 1`, `2 ** 3 = 8`.
**Common errors.** Treating `/` as integer division.

### A.7 Control structures

**Key facts.** Selection: `if`, `elif`, `else`. Iteration: `for i in range(n)`, `while cond`. `break`, `continue`. Indentation defines blocks.
**Worked example.**
```python
for i in range(1, 4):
    print(i * i)   # 1 4 9
```
**Common errors.** Forgetting `:` and consistent indentation; off-by-one in `range`.

### A.8 Functions

**Definition.** A named reusable block: `def name(params):`; `return` gives a value.
**Key facts.** Parameters vs arguments; default arguments; local vs global scope; built-in functions (len, max, sum).
**Worked example.** `def sq(x): return x*x` → `sq(5)` gives 25.
**Common errors.** Printing instead of returning.

### A.9 Strings, lists, tuples and dictionaries

**Key facts.** String: immutable text, indexing from 0, slicing `s[a:b]`. List: mutable `[ ]`, `append`, `pop`, `sort`. Tuple: immutable `( )`. Dictionary: key–value `{k: v}`, keys unique and immutable.
**Worked example.** `[1,2,3][::-1]` = `[3,2,1]`; `d = {"a":1}; d["b"] = 2`.
**Common errors.** Trying to modify a tuple or string element.

### A.10 File handling

**Key facts.** `open(name, mode)`; modes r, w, a, rb, wb; `read()`, `readline()`, `readlines()`, `write()`; always `close()` or `with open(...)`. Text vs binary files.
**Common errors.** Opening with `w` and erasing existing content.

### A.11 Cyber safety and society

**Key facts.** Threats: phishing, malware (virus, worm, trojan, ransomware), hacking, identity theft, cyberbullying. Safety: strong passwords, 2-factor authentication, updates, firewall. Legal: IT Act 2000; plagiarism, copyright, licences (open source), e-waste management.
**Common errors.** Calling a worm a virus (a worm needs no host file).

### A.12 Practical file

**Key facts.** Practical record of programs (typically 15+ Python programs), plus a project and viva. Include aim, code, output and conclusion.
**Common errors.** Submitting code without output screenshots.

---

## Part B — Economics (NCERT Class XI pattern)

### B.1 Statistics for Economics — collection, organisation and presentation of data

**Definition.** **Statistics** in the singular sense is the science of collecting, organising, presenting, analysing and interpreting numerical data.
**Key facts.** Primary vs secondary data; census vs sample (random, stratified, systematic); questionnaire; frequency distribution (exclusive and inclusive classes); presentation by tables, bar diagrams, pie charts, histogram, frequency polygon, ogive.
**Worked example.** Sample of 5 from a population of 50 by lottery is simple random sampling.
**Common errors.** Confusing histogram (continuous) with bar diagram (discrete).

### B.2 Measures of central tendency and dispersion

**Rules.** Mean = Σx/n; weighted mean; median = middle value; mode = most frequent. Dispersion: range = L − S; quartile deviation = (Q₃ − Q₁)/2; standard deviation σ = √(Σ(x − x̄)²/n); coefficient of variation = σ/x̄ × 100.
**Worked example.** Data 2, 4, 6, 8: mean 5, median 5, σ = √5 ≈ 2.24.
**Common errors.** Taking the median of unsorted data.

> **🧠 Mnemonic — measures of centre**
> **"MMM: Mean, Median, Mode"**
> Mean — average; Median — middle; Mode — most
> *Why it sticks:* the M-words describe themselves.

### B.3 Correlation

**Definition.** The degree and direction of relationship between two variables.
**Rules.** Karl Pearson r = Σ(x−x̄)(y−ȳ)/√[Σ(x−x̄)²Σ(y−ȳ)²], −1 ≤ r ≤ +1. Spearman's rank correlation R = 1 − 6ΣD²/[n(n²−1)].
**Worked example.** Ranks differ by D = 1, 0, −1 for n = 3: R = 1 − 6×2/(3×8) = 0.5.
**Common errors.** Inferring causation from correlation.

### B.4 Index numbers

**Definition.** A relative measure of change in prices or quantities between periods.
**Rules.** Price index = (P₁/P₀) × 100; Laspeyres uses base-year quantities, Paasche uses current-year quantities. Consumer Price Index (CPI), WPI, Index of Industrial Production (IIP).
**Worked example.** Price rises from ₹50 to ₹60: index = 120.
**Common errors.** Using the wrong base year.

### B.5 Indian Economic Development — development policies since 1947

**Key facts.** Mixed economy; Five Year Plans (first 1951–56); goals: growth, equity, modernisation, self-reliance; land reforms; Green Revolution (1960s: HYV seeds); industrial policy resolutions of 1948 and 1956; public sector; NITI Aayog replaced the Planning Commission (2015).
**Common errors.** Writing 1947 as the start of planning (first plan was 1951).

### B.6 Liberalisation and reforms

**Key facts.** 1991 crisis (balance of payments); LPG: liberalisation, privatisation, globalisation; stabilisation and structural adjustment; devaluation, delicensing, disinvestment, WTO membership 1995.
**Common errors.** Believing reforms began in 1980.

> **🧠 Mnemonic — 1991 reforms**
> **"LPG"**
> L — Liberalisation, P — Privatisation, G — Globalisation
> *Why it sticks:* the household gas cylinder.

### B.7 Poverty

**Key facts.** Absolute and relative poverty; poverty line (calorie-based norm: 2400 rural, 2100 urban); headcount ratio; causes: low growth, inequality; measures: MGNREGA, PDS, targeted schemes.
**Common errors.** Mixing poverty line with income inequality.

### B.8 Human capital

**Key facts.** Investment in education, health and skills; human capital vs physical capital; human development index (HDI: life expectancy, education, income); brain drain.
**Common errors.** Treating human capital formation as consumption.

### B.9 Rural development, employment, infrastructure, environment

**Key facts.** Rural credit (NABARD, SHGs), marketing, diversification (animal husbandry, fisheries); employment: formal/informal, unemployment types (disguised, seasonal, open); infrastructure: energy, transport, health; sustainable development.
**Common errors.** Calling disguised unemployment visible.

### B.10 Comparative development of India, China and Pakistan

**Key facts.** Planning from 1950s; reforms: China 1978, India 1991, Pakistan 1988; China leads in growth and manufacturing; India in services; Pakistan more rural; HDI comparisons.
**Common errors.** Reversing reform dates.

---

## Part C — Geology (Jharkhand-distinctive)

### C.1 Interior of the Earth

**Definition.** Layers: crust (continental ~35 km, oceanic ~7 km), mantle (to 2900 km), outer core (liquid), inner core (solid, iron-nickel).
**Key facts.** Seismic P-waves travel through solids and liquids; S-waves only through solids (so the outer core is liquid); Moho and Gutenberg discontinuities.
**Common errors.** Saying S-waves pass through the outer core.

> **🧠 Mnemonic — Earth layers**
> **"Cats Make Odd Icecream"**
> C — Crust, M — Mantle, O — Outer core, I — Inner core
> *Why it sticks:* outside to inside.

### C.2 Minerals and rocks

**Definition.** A **mineral** is a natural, inorganic, crystalline solid of definite composition; a **rock** is an aggregate of minerals.
**Key facts.** Mohs hardness 1–10 (talc to diamond); properties: colour, streak, lustre, cleavage, hardness. Rock types: igneous (granite, basalt), sedimentary (sandstone, limestone, coal), metamorphic (marble, slate, gneiss, schist). Rock cycle.
**Common errors.** Calling coal a mineral (it is an organic rock).

> **🧠 Mnemonic — Mohs scale**
> **"The Girls Can Flirt And Other Queer Things Can Do"**
> Talc, Gypsum, Calcite, Fluorite, Apatite, Orthoclase, Quartz, Topaz, Corundum, Diamond
> *Why it sticks:* the standard sentence for hardness 1 to 10.

### C.3 Weathering and erosion

**Key facts.** Weathering in place: physical (frost, thermal), chemical (oxidation, hydrolysis, carbonation), biological. Erosion is removal by water, wind, ice, gravity; transport and deposition follow. Laterite soils of Jharkhand are products of weathering.
**Common errors.** Using weathering and erosion as synonyms.

### C.4 Geomorphic processes

**Key facts.** Endogenic (volcanism, diastrophism, earthquakes) vs exogenic (river, glacier, wind, wave action). Landforms: river valleys, deltas, glacial U-valleys, sand dunes. Plate tectonics.
**Common errors.** Calling a volcano exogenic.

### C.5 Elementary structural geology

**Key facts.** Strike, dip, folds (anticline, syncline), faults (normal, reverse, strike-slip), joints, unconformities.
**Worked example.** In an anticline the oldest beds are in the core.
**Common errors.** Reversing anticline and syncline cores.

### C.6 Palaeontology and fossils

**Key facts.** Fossils are preserved remains of past life; index fossils date strata; geological time scale: Precambrian, Palaeozoic, Mesozoic, Cenozoic; Gondwana coal flora (Glossopteris) in the Damodar valley of Jharkhand.
**Common errors.** Placing dinosaurs in the Palaeozoic.

### C.7 Economic geology and Indian mineral deposits

**Key facts.** Ores of iron (haematite, magnetite: Singhbhum), coal (Jharia, Bokaro, Giridih), mica (Koderma), bauxite (Lohardaga), copper (Ghatsila), uranium (Jaduguda). Jharkhand holds a large share of India's coal and iron reserves.
**Common errors.** Placing Jaduguda in Odisha.

> **🧠 Mnemonic — Jharkhand mineral belts**
> **"Jharia coal, Koderma mica, Ghatsila copper"**
> Jharia — coking coal; Koderma — mica; Ghatsila — copper; Lohardaga — bauxite
> *Why it sticks:* place-to-mineral pairs with alliteration.

---

## Part D — Mathematics / Statistics

### D.1 Mathematics (available alongside Biology, PCMB)

**Definition.** The syllabus names Mathematics/Statistics only as an available subject, without a sub-topic table. It follows NCERT Class XI Mathematics: sets, relations and functions, trigonometric functions, complex numbers, linear inequalities, permutations and combinations, binomial theorem, sequences and series, straight lines, conic sections, 3-D geometry, limits and derivatives, statistics, probability.
**Key facts.** Core formulas: nCr = n!/[r!(n−r)!]; sin²θ + cos²θ = 1; sum of AP = n/2 [2a + (n−1)d]; GP = a(rⁿ − 1)/(r − 1).
**Worked example.** 5C2 = 10; AP 2, 5, 8 (10 terms) sum = 5[4 + 27] = 155.
**Common errors.** Confusing permutation with combination (order matters in permutation).

> **🧠 Mnemonic — trigonometric ratios**
> **"SOH-CAH-TOA"**
> Sin = Opposite/Hypotenuse; Cos = Adjacent/Hypotenuse; Tan = Opposite/Adjacent
> *Why it sticks:* the standard acronym.

> ⚠️ Unverified — no JAC Mathematics unit list is given in the parent syllabus; refer to the stream's dedicated Mathematics notes for full coverage.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Gate rules | AND needs ALL, OR needs ONE | AND all inputs 1; OR any input 1 |
| 2 | Problem solving | Ultra Active Fast Coders Test Daily | Understand, Algorithm, Flowchart, Code, Test, Document |
| 3 | Central tendency | MMM | Mean, Median, Mode |
| 4 | 1991 reforms | LPG | Liberalisation, Privatisation, Globalisation |
| 5 | Earth layers | Cats Make Odd Icecream | Crust, Mantle, Outer core, Inner core |
| 6 | Mohs scale | The Girls Can Flirt And Other Queer Things Can Do | Talc … Diamond |
| 7 | Jharkhand minerals | Jharia coal, Koderma mica, Ghatsila copper | Mineral–place pairs |
| 8 | Trig ratios | SOH-CAH-TOA | Sin, Cos, Tan definitions |

---

## Sources
- NCERT Class XI: Computer Science, Statistics for Economics, Indian Economic Development, Mathematics; standard geology texts.
- Parent syllabus: `../JH_Class-11_Science-PCB.md` §3.5.
