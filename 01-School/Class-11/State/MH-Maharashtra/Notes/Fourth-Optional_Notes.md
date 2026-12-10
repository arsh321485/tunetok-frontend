---
notes_for: school|MH|Class-11|Science-PCB
also_serves: school|MH|Class-11|Science-PCM
board: MSBSHSE (Maharashtra State Board), FYJC
level: Class 11 (FYJC, Science) - fourth optional
subject: Fourth-Optional
textbook: Balbharati Standard Eleven books for Mathematics & Statistics (Parts I and II), Information Technology, Geology, Geography, Psychology
session: 2026-27
units_covered: 5 subjects
mnemonic_count: 17
last_written: 2026-10-12
---

# Maharashtra Class 11 (FYJC Science, PCB) — The Fourth Optional: Study Notes
*Based on `../MH_Class-11_Science-PCB.md` §3.4 (five rows) and, for Psychology's topic list, `../MH_Class-11_Humanities-Arts.md` §3.5. A student takes one.*

## How to use these notes
One `##` section per fourth optional; one `###` per topic named in the syllabus row. Every topic is compact: a definition, key facts or formula, a short example and, where a list exists, a brain-symbol mnemonic with the expansion decoded below it. All mnemonics are collected in the master list at the end. Mathematics & Statistics is 80 + 20; Information Technology 80 + 20; Geology 70 + 30; Geography 70 + 30; Psychology 80 + 20.

> ⚠️ Unverified — the syllabus rows give only topic strings (the Mathematics chapter titles are explicit; the other four subjects list themes, not chapter titles). The notes teach standard content for each theme at outline level and may not match Balbharati chapter order or depth. Availability of each optional varies by junior college.

---

## Subject 1 — Mathematics & Statistics (PCMB route) — 80 + 20

### 1.1 Angle and Its Measurement
**Definition.** An angle is the rotation of a ray from initial to terminal side; positive anticlockwise.
**Key facts.** Degree: 1 right angle = 90 degrees; 1 degree = 60 minutes = 3600 seconds. Radian: arc = radius. pi rad = 180 degrees. Arc length s = r(theta); sector area = (1/2) r^2 theta (theta in radians).
**Example.** 72 degrees = 72 x pi/180 = 2pi/5 rad.

### 1.2 Trigonometry I
**Key facts.** sin^2 + cos^2 = 1; 1 + tan^2 = sec^2; 1 + cot^2 = cosec^2. Signs by quadrant; allied angles (pi/2 - x, pi + x). Values: 0, 30, 45, 60, 90 degrees give sin = 0, 1/2, 1/sqrt2, sqrt3/2, 1.

> **🧠 Mnemonic — signs by quadrant**
> **"All Students Take Chocolate"**
> A — All positive (I); S — Sine (II); T — Tangent (III); C — Cosine (IV).
> *Why it sticks:* anticlockwise from quadrant I.

### 1.3 Trigonometry II
**Key facts.** sin(A+B) = sinA cosB + cosA sinB; cos(A+B) = cosA cosB - sinA sinB; tan(A+B) = (tanA + tanB)/(1 - tanA tanB). cos2A = cos^2A - sin^2A = 1 - 2sin^2A. Sum-to-product formulae; sine rule a/sinA = 2R; cosine rule a^2 = b^2 + c^2 - 2bc cosA.
**Example.** sin75 = sin(45+30) = (sqrt3 + 1)/(2 sqrt2).

### 1.4 Determinants and Matrices
**Key facts.** |a b; c d| = ad - bc. Matrix types: row, column, square, diagonal, scalar, identity, zero; addition, scalar multiplication; product AB needs columns(A) = rows(B), AB != BA generally. Cramer's rule for two and three unknowns: x = Dx/D when D != 0.
**Example.** 2x + y = 5, x - y = 1: D = -3, Dx = -6, x = 2, y = 1.

### 1.5 Straight Line
**Key facts.** Slope m = tan(theta) = (y2 - y1)/(x2 - x1). Forms: y = mx + c; y - y1 = m(x - x1); x/a + y/b = 1; Ax + By + C = 0. Distance from (x1, y1): |Ax1 + By1 + C|/sqrt(A^2 + B^2). Parallel: m1 = m2; perpendicular: m1 m2 = -1. Angle: tan(theta) = |(m1 - m2)/(1 + m1 m2)|.
**Example.** Line through (1,2) with slope 3: y - 2 = 3(x - 1).

### 1.6 Circle
**Key facts.** Centre (h,k), radius r: (x-h)^2 + (y-k)^2 = r^2. General: x^2 + y^2 + 2gx + 2fy + c = 0, centre (-g,-f), radius sqrt(g^2 + f^2 - c). Tangent condition: distance from the centre to the line = r.
**Example.** x^2 + y^2 - 4x + 6y - 12 = 0: centre (2,-3), r = 5.

### 1.7 Conic Sections
**Key facts.** Parabola y^2 = 4ax: focus (a,0), directrix x = -a, latus rectum 4a. Ellipse x^2/a^2 + y^2/b^2 = 1 (a > b): e = sqrt(1 - b^2/a^2) < 1. Hyperbola x^2/a^2 - y^2/b^2 = 1: e = sqrt(1 + b^2/a^2) > 1. Circle e = 0, parabola e = 1.

> **🧠 Mnemonic — eccentricity**
> **"Circle 0, Ellipse small, Parabola 1, Hyperbola high"**: e = 0; 0 < e < 1; e = 1; e > 1.
> *Why it sticks:* a ladder of e from 0 upward.

### 1.8 Measures of Dispersion
**Key facts.** Range = max - min; mean deviation = sum|x - mean|/n; variance = sum(x - mean)^2/n = mean of squares - square of mean; SD = sqrt(variance); coefficient of variation = SD/mean x 100 (lower means more consistent).
**Example.** 2, 4, 6: mean 4, variance (4+0+4)/3 = 2.67.

### 1.9 Probability
**Key facts.** P(E) = favourable/total; 0 <= P <= 1; P(A or B) = P(A) + P(B) - P(A and B); P(A') = 1 - P(A); conditional P(A|B) = P(A and B)/P(B); independent: P(A and B) = P(A)P(B). Bayes' theorem (outline).
**Example.** Two coins, at least one head: 3/4.

### 1.10 Complex Numbers
**Key facts.** i^2 = -1; z = a + ib; modulus sqrt(a^2 + b^2); conjugate a - ib; z z-bar = |z|^2; polar form r(cos theta + i sin theta); De Moivre: (cos t + i sin t)^n = cos nt + i sin nt. Cube roots of unity 1, w, w^2 with 1 + w + w^2 = 0.
**Example.** (1 + i)^2 = 2i.
**Common errors.** Taking i^2 = 1; i^4 = 1 cycles with period 4.

### 1.11 Sequences and Series
**Key facts.** AP: a_n = a + (n-1)d; S_n = n/2 [2a + (n-1)d]. GP: a_n = a r^(n-1); S_n = a(r^n - 1)/(r - 1); infinite sum a/(1 - r), |r| < 1. AM >= GM; sum of first n naturals n(n+1)/2.

> **🧠 Mnemonic — means**
> **"AM-GM-HM: Arithmetic Greater, Geometric Middle, Harmonic Humblest"**: AM >= GM >= HM.
> *Why it sticks:* alphabetical order a-g-h is descending order of size.

### 1.12 Permutations and Combinations
**Key facts.** Fundamental principle; nPr = n!/(n-r)!; nCr = n!/(r!(n-r)!); nCr = nC(n-r); arrangements with repetition n!/(p!q!).
**Example.** Letters of "MAMA": 4!/(2!2!) = 6.

### 1.13 Methods of Induction and Binomial Theorem
**Key facts.** Induction: verify n = 1, assume n = k, prove n = k+1. (a+b)^n = sum nCr a^(n-r) b^r; general term T(r+1) = nCr a^(n-r) b^r; middle term(s); sum of coefficients 2^n.
**Example.** Coefficient of x^2 in (1+x)^5 is 5C2 = 10.

### 1.14 Sets and Relations
**Key facts.** Union, intersection, complement, difference; n(AuB) = n(A) + n(B) - n(AnB); De Morgan; power set 2^n. Relation: subset of AxB; reflexive, symmetric, transitive; equivalence relation has all three.

### 1.15 Functions
**Key facts.** One-one, onto, bijective; domain, codomain, range; composite fog(x) = f(g(x)); inverse exists only for bijections. Standard graphs: modulus, greatest integer, signum.
**Example.** f(x) = 2x + 3: f^-1(y) = (y - 3)/2.

### 1.16 Limits
**Key facts.** lim (x->a) f(x); standard limits: sin x / x -> 1, (e^x - 1)/x -> 1, (1+x)^(1/x) -> e, (x^n - a^n)/(x - a) = n a^(n-1). Factorise / rationalise to remove 0/0.
**Example.** lim (x->2) (x^2 - 4)/(x - 2) = 4.

### 1.17 Continuity
**Key facts.** f is continuous at a if limit exists and equals f(a): left limit = right limit = f(a). Sums, products and compositions of continuous functions are continuous. Types of discontinuity: removable, jump.

### 1.18 Differentiation
**Key facts.** f'(x) = lim (h->0) [f(x+h) - f(x)]/h. d/dx x^n = n x^(n-1); (sin x)' = cos x; (e^x)' = e^x; (ln x)' = 1/x. Product (uv)' = u'v + uv'; quotient (u/v)' = (u'v - uv')/v^2; chain rule.
**Example.** d/dx (x^2 sin x) = 2x sin x + x^2 cos x.

---

## Subject 2 — Information Technology — 80 + 20

### 2.1 IT fundamentals
**Definition.** **Information Technology** is the use of computers, networks and software to store, process, transmit and retrieve information.
**Key facts.** Hardware (CPU, memory, input/output devices), software (system, application), data vs information; bits and bytes (8 bits = 1 byte; KB, MB, GB, TB powers of 1024); number systems (binary, octal, hexadecimal); computer generations.
**Example.** 1011 (binary) = 8 + 2 + 1 = 11.

> **🧠 Mnemonic — computer data units**
> **"Big Kids Make Great Toys"** (in order, Byte, KB, MB, GB, TB; each x 1024).
> *Why it sticks:* ascending size by initial.

### 2.2 The internet and web technology - HTML, basic CSS/JavaScript
**Definition.** The **Internet** is a global network of networks using TCP/IP; the **World Wide Web** is a service on it (HTTP, URLs, browsers).
**Key facts.** HTML: tags (`<html>`, `<head>`, `<body>`, `<h1>`-`<h6>`, `<p>`, `<a href>`, `<img src>`, `<table>`, `<ul>`/`<ol>`/`<li>`, `<form>`). CSS: selector { property: value; } for colour, font, layout. JavaScript: variables, `if`, loops, functions, events (`onclick`), `document.getElementById`. Others: IP address, DNS, ISP, browser, web server, e-mail.
**Example.** `<a href="https://example.com">Link</a>` creates a hyperlink.
**Common errors.** Forgetting to close tags; confusing HTML (structure) with CSS (presentation) and JavaScript (behaviour).

### 2.3 DBMS and SQL basics
**Definition.** A **DBMS** manages an organised collection of data (a database) of tables of rows (records) and columns (fields).
**Key facts.** Primary key (unique identifier), foreign key. Relational model. SQL: DDL (CREATE, ALTER, DROP), DML (INSERT, UPDATE, DELETE), query (SELECT ... FROM ... WHERE ... ORDER BY), DCL (GRANT, REVOKE). Aggregates: COUNT, SUM, AVG, MAX, MIN; joins.
**Example.** `SELECT name FROM student WHERE marks > 60 ORDER BY name;`

> **🧠 Mnemonic — SQL SELECT clause order**
> **"Some Foxes Wander Gently; Hounds Often Lurk"**: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT.
> *Why it sticks:* the written order of a query.

### 2.4 E-commerce and e-governance
**Definition.** **E-commerce** is buying and selling over networks; **e-governance** is delivery of government services through IT.
**Key facts.** Types: B2B, B2C, C2C, B2G. Payment: cards, UPI, net banking, wallets. Indian examples: Aadhaar, DigiLocker, MahaOnline, GST portal, UMANG. Benefits: transparency, speed, reach; challenges: digital divide, security.

### 2.5 Cyber law and cyber safety
**Definition.** **Cyber law** deals with legal issues of the internet and electronic transactions; in India, the **Information Technology Act, 2000**.
**Key facts.** Offences: hacking, identity theft, phishing, cyberbullying, spreading malware. Safety: strong passwords, two-factor authentication, updates, antivirus, avoid unknown links, protect privacy. Intellectual property: copyright, licences, plagiarism.
> ⚠️ Unverified — individual section numbers of the IT Act, 2000 and recent amendments are not given here.

> **🧠 Mnemonic — cyber safety habits**
> **"STOP and THINK"**: Strong password, Two-factor, Only trusted links, Patch (update); and Think before sharing.
> *Why it sticks:* an action word per habit.

### 2.6 Office automation
**Definition.** Use of software to perform routine office tasks: word processing, spreadsheets, presentations, e-mail.
**Key facts.** Word processor (formatting, mail merge, styles), spreadsheet (cells, formulas such as =SUM(A1:A5), charts, sorting, filters), presentation (slides, transitions), e-mail (To, Cc, Bcc), cloud office suites.
**Example.** =AVERAGE(B2:B6) gives the mean of five cells.

---

## Subject 3 — Geology — 70 + 30

> ⚠️ Unverified — outline-level only; the syllabus lists seven themes and no chapter titles.

### 3.1 Earth's interior
**Definition.** The Earth is layered into **crust, mantle and core**, inferred mainly from seismic waves.
**Key facts.** Crust: continental (~35 km, granitic) and oceanic (~7 km, basaltic). Mantle: to 2900 km, peridotite; upper mantle includes the asthenosphere. Core: outer (liquid, 2900-5150 km) and inner (solid). Discontinuities: Mohorovicic (crust-mantle), Gutenberg (mantle-core), Lehmann (outer-inner core). P-waves travel through solids and liquids; S-waves only solids, so the liquid outer core makes an S-wave shadow zone.

> **🧠 Mnemonic — layers outward to inward**
> **"Cats Make Obvious Impressions"**: Crust, Mantle, Outer core, Inner core.
> *Why it sticks:* the initials follow the descent.

### 3.2 Minerals and rocks
**Definition.** A **mineral** is a naturally occurring, inorganic, crystalline solid of definite chemical composition; a **rock** is an aggregate of minerals.
**Key facts.** Properties: colour, streak, lustre, hardness, cleavage, specific gravity. Rock types: igneous (granite, basalt; cooled magma), sedimentary (sandstone, limestone; deposited sediments), metamorphic (marble, slate, gneiss; altered by heat and pressure); the rock cycle links them.

> **🧠 Mnemonic — Mohs hardness scale (1 to 10)**
> **"The Girls Can Flirt And Other Queer Things Can Do"**: Talc, Gypsum, Calcite, Fluorite, Apatite, Orthoclase, Quartz, Topaz, Corundum, Diamond.
> *Why it sticks:* the traditional sentence in order of hardness.

### 3.3 Weathering and erosion
**Definition.** **Weathering** is in-place breakdown of rock (physical, chemical, biological); **erosion** is removal and transport by water, wind, ice, gravity.
**Key facts.** Physical: frost action, exfoliation. Chemical: oxidation, hydrolysis, carbonation, solution. Products: soil, sediment. Agents shape river valleys, glacial valleys, dunes.
**Common errors.** Using weathering and erosion as synonyms.

### 3.4 Structural geology
**Definition.** Study of rock deformation: folds, faults, joints, unconformities.
**Key facts.** Folds: anticline (arch, oldest in core), syncline (trough). Faults: normal (tension, hanging wall down), reverse/thrust (compression). Strike (direction of a horizontal line on a bed) and dip (maximum inclination, perpendicular to strike).

### 3.5 Palaeontology
**Definition.** The study of ancient life through **fossils**.
**Key facts.** Fossilisation requires hard parts, rapid burial. Uses: age of strata, past environments, evolution; index fossils (trilobites in the Palaeozoic, ammonites in the Mesozoic). Geological time scale: Precambrian, Palaeozoic, Mesozoic, Cenozoic.

> **🧠 Mnemonic — eras**
> **"Pre-Pals Meet Cenozoic"**: Precambrian, Palaeozoic, Mesozoic, Cenozoic (oldest to youngest).
> *Why it sticks:* order of the era names.

### 3.6 Economic geology
**Definition.** Study of mineral deposits and fuels that are economically valuable.
**Key facts.** Ores of iron (haematite, magnetite), aluminium (bauxite), copper, manganese; coal, petroleum, natural gas; building stones, limestone for cement; ore deposit processes (magmatic, hydrothermal, sedimentary, residual). India: iron in Odisha and Jharkhand, coal in Gondwana basins.

### 3.7 Geology of Maharashtra (Deccan traps)
**Definition.** The **Deccan Traps** are extensive basalt lava flows erupted at the end of the Cretaceous (~66 Ma), covering much of Maharashtra.
**Key facts.** Horizontal flows form stepped (trap) topography; weathering gives black cotton (regur) soil; the Western Ghats escarpment; columnar basalt at Gilbert Hill (Mumbai); Lonar crater (meteorite impact in basalt, Buldhana). Associated with the Reunion hotspot.

---

## Subject 4 — Geography — 70 + 30

> ⚠️ Unverified — outline-level only; the syllabus gives five broad themes plus practical geography.

### 4.1 Geomorphology
**Definition.** Study of landforms and the processes that shape them.
**Key facts.** Endogenic forces (volcanism, earthquakes, folding) build; exogenic forces (weathering, erosion, deposition) wear down. Plate tectonics. Landforms: fluvial (meanders, deltas), glacial (cirques, moraines), aeolian (dunes), coastal (cliffs, spits), karst. Earth's interior as in Geology.

> **🧠 Mnemonic — interior layers**
> **"Cats Make Old Idols"**: Crust, Mantle, Outer core, Inner core.
> *Why it sticks:* same sequence, descending.

### 4.2 Climatology
**Definition.** Study of atmosphere, weather and climate.
**Key facts.** Layers of atmosphere: troposphere (weather), stratosphere (ozone), mesosphere, thermosphere, exosphere. Heat budget; pressure belts and winds (trade, westerlies, polar easterlies); monsoon; Koppen's climate classification (A tropical, B dry, C temperate, D cold, E polar). Insolation.

> **🧠 Mnemonic — atmospheric layers**
> **"Tall Sunflowers Make The Eyes"**: Troposphere, Stratosphere, Mesosphere, Thermosphere, Exosphere.
> *Why it sticks:* ascending order.

### 4.3 Oceanography
**Definition.** Study of oceans: waves, tides, currents, relief and water properties.
**Key facts.** Ocean floor: continental shelf, slope, abyssal plain, trenches (Mariana ~11 km). Salinity ~35 per mille. Currents: warm (Gulf Stream, Kuroshio), cold (Labrador, Humboldt); gyres. Tides: spring (new/full moon, high range), neap (quarter moon).
**Common errors.** Saying spring tides occur in spring.

### 4.4 Biogeography
**Definition.** Distribution of plants and animals across space and time.
**Key facts.** Ecosystem, food chain, biomes (tropical rainforest, savanna, desert, temperate forest, taiga, tundra); biodiversity hotspots (the Western Ghats in India); soil types; conservation.

### 4.5 Human geography
**Definition.** Study of human activities and their spatial patterns.
**Key facts.** Population (distribution, density = people/area, growth, migration, demographic transition); settlements (rural, urban); economic activities (primary, secondary, tertiary, quaternary); transport and communication; human development index (health, education, income).

> **🧠 Mnemonic — economic sectors**
> **"Please Send Tea, Quickly"**: Primary, Secondary, Tertiary, Quaternary.
> *Why it sticks:* the initials in order.

### 4.6 Practical geography and map work
**Definition.** Skills in reading and constructing maps and data.
**Key facts.** Scale (representative fraction = map distance / ground distance), topographic map reading with conventional signs and contours, direction and distance, representation of data (bar, line, pie, isopleth, choropleth), weather map reading.
**Example.** RF 1:50,000: 4 cm = 2 km.

---

## Subject 5 — Psychology — 80 + 20

> ⚠️ Unverified — outline-level only; the eight themes follow the Humanities/Arts file and the Balbharati chapter titles and order are unconfirmed.

### 5.1 The Story of Psychology
**Definition.** **Psychology** is the scientific study of behaviour and mental processes.
**Key facts.** History: from philosophy to science (Wundt's lab, Leipzig, 1879). Schools: structuralism (Wundt, Titchener), functionalism (James), behaviourism (Watson), psychoanalysis (Freud), Gestalt (Wertheimer), humanistic (Maslow, Rogers), cognitive, biological. Branches: clinical, counselling, educational, industrial-organisational, social, developmental.

> **🧠 Mnemonic — schools of psychology**
> **"Some Fun Boys Play Games, Hum Carefully, Bravely"**: Structuralism, Functionalism, Behaviourism, Psychoanalysis, Gestalt, Humanistic, Cognitive, Biological.
> *Why it sticks:* keeps the syllabus order.

### 5.2 Methods of Psychology
**Definition.** Systematic methods of gathering data: **observation, experiment, survey, case study, interview, psychological testing**.
**Key facts.** Scientific method: problem, hypothesis, data, analysis, conclusion. Experiment manipulates the independent variable and measures the dependent; control for confounds. Sampling (random, stratified). Reliability = consistency; validity = measures what it intends. Ethics: informed consent, confidentiality, debriefing, no harm.
**Common errors.** Reliable is not necessarily valid.

### 5.3 Brain and Behaviour
**Key facts.** Nervous system: central (brain, spinal cord) and peripheral (somatic, autonomic: sympathetic and parasympathetic). Neuron: dendrites, cell body, axon, synapse (neurotransmitters). Brain: hindbrain (medulla, pons, cerebellum), midbrain, forebrain (thalamus, hypothalamus, cerebrum); cortex lobes frontal, parietal, temporal, occipital. Endocrine: pituitary (master gland), thyroid, adrenal. Heredity and environment interact.

> **🧠 Mnemonic — cortex lobes**
> **"Freddie Plays Tennis On Sundays"**: Frontal (planning, movement), Parietal (touch), Temporal (hearing, memory), Occipital (vision).
> *Why it sticks:* names by function.

### 5.4 Human Development
**Key facts.** Stages: prenatal, infancy, childhood, adolescence, adulthood, old age. **Piaget:** sensorimotor (0-2), preoperational (2-7), concrete operational (7-11), formal operational (11+). **Erikson:** eight crises, e.g. trust vs mistrust (infancy), identity vs role confusion (adolescence). **Kohlberg:** preconventional, conventional, postconventional morality.

> **🧠 Mnemonic — Piaget's stages**
> **"Smart People Can Fly"**: Sensorimotor, Preoperational, Concrete operational, Formal operational.
> *Why it sticks:* ages 0-2, 2-7, 7-11, 11+.

### 5.5 Learning
**Definition.** Relatively permanent change in behaviour through experience.
**Key facts.** Classical (Pavlov: UCS, UCR, CS, CR). Operant (Skinner: positive/negative reinforcement increase behaviour, punishment decreases it; continuous vs fixed/variable ratio and interval schedules). Observational (Bandura, Bobo doll). Insight (Kohler's chimpanzees). Transfer of learning (positive, negative, zero).
**Common errors.** Negative reinforcement is not punishment.

### 5.6 Memory and Forgetting
**Key facts.** Information-processing: encoding, storage, retrieval. Sensory (about 1-3 s), short-term (about 20 s, 7 +/- 2 items), long-term (explicit: episodic, semantic; implicit: procedural). Forgetting: decay, interference (proactive, retroactive), retrieval failure, motivated forgetting (repression). Ebbinghaus's curve: steep early loss. Aids: chunking, rehearsal, mnemonics.

> **🧠 Mnemonic — memory stages**
> **"Every Student Reads"**: Encoding, Storage, Retrieval.
> *Why it sticks:* the order of processing.

### 5.7 Healthy Me - Normal Me / Well-being
**Key facts.** Normality (statistical, social, health models); physical and mental health (WHO: complete well-being). **Stress:** sources (life events, hassles), eustress and distress, effects, coping (problem-focused, emotion-focused). Defence mechanisms (repression, denial, projection, rationalisation, displacement, sublimation). Positive psychology, resilience, life skills (WHO's ten).

> **🧠 Mnemonic — defence mechanisms**
> **"Red Dogs Prefer Real Dinners, Sir"**: Repression, Denial, Projection, Rationalisation, Displacement, Sublimation.
> *Why it sticks:* a jingle of the initials.

### 5.8 Application of Psychology
**Key facts.** Psychology in everyday life; fields: educational, clinical, counselling, organisational, sports, health, environmental. Indian context (yoga, meditation, Bhagavad Gita-based thought). Role of the psychologist: assessment, therapy, research, counselling, training.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | signs by quadrant | "All Students Take Chocolate" | A — All positive (I); S — Sine (II); T — Tangent (III); C — Cosine (IV). |
| 2 | eccentricity | "Circle 0, Ellipse small, Parabola 1, Hyperbola high"**: e = 0; 0 < e < 1; e = 1; e > 1. |  |
| 3 | means | "AM-GM-HM: Arithmetic Greater, Geometric Middle, Harmonic Humblest"**: AM >= GM >= HM. |  |
| 4 | computer data units | "Big Kids Make Great Toys"** (in order, Byte, KB, MB, GB, TB; each x 1024). |  |
| 5 | SQL SELECT clause order | "Some Foxes Wander Gently; Hounds Often Lurk"**: SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT. |  |
| 6 | cyber safety habits | "STOP and THINK"**: Strong password, Two-factor, Only trusted links, Patch (update); and Think before sharing. |  |
| 7 | layers outward to inward | "Cats Make Obvious Impressions"**: Crust, Mantle, Outer core, Inner core. |  |
| 8 | Mohs hardness scale (1 to 10) | "The Girls Can Flirt And Other Queer Things Can Do"**: Talc, Gypsum, Calcite, Fluorite, Apatite, Orthoclase, Quartz, Topaz, Corundum, Diamond. |  |
| 9 | eras | "Pre-Pals Meet Cenozoic"**: Precambrian, Palaeozoic, Mesozoic, Cenozoic (oldest to youngest). |  |
| 10 | interior layers | "Cats Make Old Idols"**: Crust, Mantle, Outer core, Inner core. |  |
| 11 | atmospheric layers | "Tall Sunflowers Make The Eyes"**: Troposphere, Stratosphere, Mesosphere, Thermosphere, Exosphere. |  |
| 12 | economic sectors | "Please Send Tea, Quickly"**: Primary, Secondary, Tertiary, Quaternary. |  |
| 13 | schools of psychology | "Some Fun Boys Play Games, Hum Carefully, Bravely"**: Structuralism, Functionalism, Behaviourism, Psychoanalysis, Gestalt, Humanistic, Cognitive, Biological. |  |
| 14 | cortex lobes | "Freddie Plays Tennis On Sundays"**: Frontal (planning, movement), Parietal (touch), Temporal (hearing, memory), Occipital (vision). |  |
| 15 | Piaget's stages | "Smart People Can Fly"**: Sensorimotor, Preoperational, Concrete operational, Formal operational. |  |
| 16 | memory stages | "Every Student Reads"**: Encoding, Storage, Retrieval. |  |
| 17 | defence mechanisms | "Red Dogs Prefer Real Dinners, Sir"**: Repression, Denial, Projection, Rationalisation, Displacement, Sublimation. |  |

---

## Sources
- Balbharati Standard Eleven textbooks: Mathematics & Statistics Parts I-II, Information Technology, Geology, Geography, Psychology (2019 editions), as listed in the parent syllabus; standard textbook content for outline-level topics.
- Parent syllabus: `../MH_Class-11_Science-PCB.md` §3.4; `../MH_Class-11_Humanities-Arts.md` §3.5 (Psychology topics); `../MH_Class-11_Science-PCM.md` for the full Mathematics chapter breakdown.
