---
notes_for: school|TN|Class-11|Vocational
board: Tamil Nadu State Board (DGE / Tamil Nadu Textbook and Educational Services Corporation)
level: Class 11 (Higher Secondary, Vocational)
subject: Basic Mechanical Engineering (Vocational trade)
textbook: Tamil Nadu Class 11 Vocational - Basic Mechanical Engineering (theory and practical)
session: 2026-27
units_covered: 8
mnemonic_count: 21
last_written: 2026-10-14
---

# Tamil Nadu Class 11 Vocational - Basic Mechanical Engineering: Complete Study Notes
*Based on the syllabus in `../TN_Class-11_Vocational.md` section 3.1*

> ⚠️ Unverified - The scope list used here (engineering materials; workshop practice; measuring instruments and metrology; engineering drawing conventions; machine elements; power transmission; thermodynamics and heat engines; safety practice) is a reasoned description of standard trade content. It is not confirmed from the contents pages of the Tamil Nadu textbook. The notes give standard textbook-level content only; no BIS/IS clause numbers or constants beyond well-known values are quoted.

## How to use these notes
Each semicolon-separated scope item is a `###` sub-topic with definition, key facts, rules, worked example, common errors and (where a list exists) a brain-icon mnemonic. Compound items (workshop practice) are split into `####` parts. All mnemonics are collected in the Master List at the end. SI units are used throughout; g is taken as 9.81 m/s^2 and pi as 3.1416.

---

## Scope of the course

### 1. Engineering materials

**Definition.** **Engineering materials** are the metals, alloys and non-metals from which machine parts, tools and structures are made. They are chosen by matching their *properties* to the job.

**Key facts**
1. **Classification:** *Ferrous* (iron-based: cast iron, wrought iron, steels) and *non-ferrous* (aluminium, copper, zinc, tin, lead and their alloys). *Non-metals:* plastics, rubber, ceramics, wood, glass.
2. **Carbon content decides the type of iron/steel:** wrought iron is almost pure iron (about 0.02-0.08% C, fibrous, easily forged and welded); mild (low-carbon) steel about 0.15-0.3% C; medium-carbon steel about 0.3-0.6% C; high-carbon (tool) steel about 0.6-1.5% C; cast iron has more than about 2% C (commonly 2.5-4%).
3. **Alloys:** brass = copper + zinc; bronze = copper + tin; solder = tin + lead (lead-free types also used); duralumin = aluminium + copper (with Mg, Mn); stainless steel = steel + chromium (and nickel).
4. **Mechanical properties:** *strength* (resists load without failure), *elasticity* (returns to shape after load is removed), *plasticity* (permanent deformation), *ductility* (can be drawn into wire), *malleability* (can be hammered or rolled into sheet), *toughness* (absorbs energy before fracture), *hardness* (resists scratching/indentation), *brittleness* (breaks with little deformation), *fatigue* (failure under repeated loading), *creep* (slow deformation under constant load at high temperature).
5. **Heat treatment** changes properties without changing shape: *annealing* (heat, hold, cool very slowly - soft and ductile); *normalising* (cool in still air - refines grain); *hardening* (heat above critical temperature, quench in water/oil - hard and brittle); *tempering* (reheat hardened steel to a lower temperature - reduces brittleness); *case hardening* (hard skin, tough core, e.g. carburising).
6. **Typical uses:** cast iron - machine beds, engine blocks, pipes (good compressive strength, easily cast, brittle in tension); mild steel - bolts, shafts, sheet, structural sections; high-carbon steel - chisels, files, drills; brass - valves, fittings, decorative work; bronze - bearings, bushes, gears; aluminium - light parts, utensils, wires; copper - electrical conductors, tubes.

**Rules / formulas**
Stress = Load / Area, i.e. sigma = P / A (N/mm^2, same as MPa). Strain = change in length / original length = (delta L) / L (no unit). Young's modulus E = stress / strain (within the elastic limit, Hooke's law). Factor of safety = ultimate stress / working (permissible) stress.

**Worked example.** A mild steel rod of diameter 20 mm carries a tensile load of 20 kN. Find the stress, and the factor of safety if the ultimate stress is 410 N/mm^2.
1. Area A = (pi/4) d^2 = 0.7854 x 20^2 = 314.16 mm^2.
2. Load P = 20 kN = 20 000 N.
3. Stress = 20 000 / 314.16 = 63.66 N/mm^2.
4. Factor of safety = 410 / 63.66 = 6.44 (about 6.4).

**Common errors**
- Forgetting to convert kN to N (or mm^2 to m^2) so the answer is off by 1000.
- Mixing up ductility (wire) and malleability (sheet); toughness and hardness (a hard material may be brittle).
- Saying brass is copper + tin (that is bronze).
- Calling "tempering" the cooling step: tempering is *reheating after* hardening.

> **🧠 Mnemonic — Mechanical properties of materials**
> **S-E-P-D-M-T-H-B**
> S - Strength
> E - Elasticity
> P - Plasticity
> D - Ductility
> M - Malleability
> T - Toughness
> H - Hardness
> B - Brittleness
> *Why it sticks:* read it as "Some Engineers Prefer Doing More Tough Hard Bargains" - the first letters follow the order above.

> **🧠 Mnemonic — Heat treatment processes**
> **A-N-H-T-C**
> A - Annealing (soften)
> N - Normalising (refine grain)
> H - Hardening (quench)
> T - Tempering (reduce brittleness)
> C - Case hardening (hard skin)
> *Why it sticks:* "A Neat Hardening Takes Care" - harden first, then temper.

> **🧠 Mnemonic — Alloy compositions**
> **BraZen, BroNze**
> Brass - Zinc with copper (Z in "brass-zinc")
> Bronze - tiN with copper (N in "bronze-tin")
> *Why it sticks:* the unusual letter in each word (Z in brass sounds, N in bronze) points to the second metal: brass = Zn, bronze = Sn.

### 2. Workshop practice - fitting, welding, sheet metal, smithy

**Definition.** **Workshop practice** is the hand and machine shaping, joining and finishing of metal parts to required size and fit. The four classical shops are *fitting*, *welding*, *sheet metal* and *smithy (forging)*.

#### 2.1 Fitting

**Definition.** **Fitting** is assembling and finishing parts by hand tools (cutting, filing, drilling, tapping) so that they mate with the required accuracy.

**Key facts**
1. **Marking tools:** surface plate, scriber, odd-leg and ordinary dividers, centre punch, try square, steel rule, vernier height gauge, marking (engineer's) blue.
2. **Holding tools:** bench vice (with soft jaws for finished work), clamps, V-block, angle plate.
3. **Cutting tools:** hacksaw (blade teeth 14-32 per 25 mm; coarse for soft metals, fine for thin hard sections; teeth point *forward*, cut on the push stroke), files (flat, half-round, round, square, triangular; cuts: rough, bastard, second-cut, smooth, dead-smooth), chisels (flat, cross-cut, half-round, diamond-point), drill bits, taps and dies, reamers.
4. **Basic operations:** marking out, sawing, chipping, filing, scraping, drilling, reaming, tapping (internal thread), die-cutting (external thread).
5. **Tap drill size** for a metric coarse thread is approximately: tap-drill diameter = major diameter - pitch.

**Worked example.** Find the tap drill for an M10 x 1.5 thread. Drill = 10 - 1.5 = 8.5 mm. A 8.5 mm drill is made first, then the M10 tap is run in.

**Common errors:** filing with the file "rocking" (gives a convex surface); fitting the hacksaw blade teeth backwards; using a file without a handle; tapping without lubricant or reversing to break chips.

#### 2.2 Welding

**Definition.** **Welding** is joining metals permanently by heating (with or without pressure and filler) so that the parts fuse together.

**Key facts**
1. **Types:** *Fusion welding* (metal melted: arc, gas) and *pressure welding* (resistance/spot, forge). Others: brazing and soldering (filler melts, base metal does not).
2. **Electric arc welding:** an arc between electrode and work reaches roughly 3000-4000 C and melts the joint. Power source: transformer (AC) or rectifier/generator (DC). Equipment: electrode holder, earth clamp, cables, chipping hammer, wire brush, hand shield or helmet with filter glass.
3. **Electrode** (stick): metal core wire plus *flux coating* that forms a gas shield and a slag layer protecting the molten pool.
4. **Gas (oxy-acetylene) welding:** acetylene burns in oxygen. Three flames: *neutral* (equal gas, used for steel), *carburising* or reducing (excess acetylene), *oxidising* (excess oxygen, used for brass). Cylinders: oxygen is black (IS colour) and acetylene is maroon; use regulators and flashback arrestors.
5. **Joint types:** butt, lap, T-joint, corner, edge. **Weld positions:** flat, horizontal, vertical, overhead.
6. **Defects:** porosity, slag inclusion, undercut, incomplete penetration, cracks, spatter.

**Worked example.** A butt weld in 6 mm plate is 200 mm long. If the permissible tensile stress is 80 N/mm^2, the load it can carry (throat = plate thickness) is P = 80 x 6 x 200 = 96 000 N = 96 kN.

**Common errors:** looking at the arc without a shield (arc-eye); welding over wet or oily metal; not chipping slag between runs; confusing carburising and oxidising flames; leaving acetylene cylinders lying down.

> **🧠 Mnemonic — Oxy-acetylene flame types**
> **N-C-O**
> N - Neutral (steel)
> C - Carburising (excess acetylene, feather)
> O - Oxidising (excess oxygen, brass)
> *Why it sticks:* "No Cars Overtake" - Neutral, Carburising, Oxidising in the order of increasing oxygen.

#### 2.3 Sheet metal work

**Definition.** **Sheet metal work** forms thin sheets (usually under 3 mm: GI, aluminium, tin plate, copper) into articles such as trays, ducts, funnels and cans by cutting, bending and joining.

**Key facts**
1. **Tools:** steel rule, scriber, divider, trammel, straight and curved snips (tin man's shears), mallets (wooden/rawhide), stakes, hand groover, rivet set, folding bars, bench shear, bending rolls.
2. **Operations:** *marking, shearing/cutting, bending, folding, seaming, hemming (edge folding), punching, drawing, flanging*.
3. **Joints:** lap, seam (grooved), hem, wired edge, riveted, soldered, spot-welded.
4. **Development of surfaces:** the flat pattern ("blank") from which a solid is made. Parallel-line development (prisms, cylinders), radial-line development (cones, pyramids), triangulation (transition pieces).
5. **Allowances** are added for hem, lap and seam; for thin sheet, bend allowance is usually ignored in school work.

**Rules / formulas**
Blank length for a cylinder = pi x D (D = mean diameter) + lap allowance. Blank for a rectangular tray = base + 2 x height (each side) + corner allowances.

**Worked example.** Make an open cylindrical can 100 mm diameter and 150 mm high from sheet with a 10 mm lap. Blank length = pi x 100 + 10 = 314.16 + 10 = 324.16 mm, height 150 mm (plus 10 mm if a base seam is needed).

**Common errors:** forgetting the lap/hem allowance; cutting on the wrong side of the scribed line; sharp edges not folded (injury).

#### 2.4 Smithy (forging)

**Definition.** **Smithy** (blacksmithy) is shaping metal in the *plastic* state by heating in a forge (hearth) and hammering. The hot working of the metal is called **forging**.

**Key facts**
1. **Equipment:** hearth/forge with blower, anvil, tongs (flat, pick-up, hollow-bit), hammers (hand, sledge, ball-pein), swage, fuller, flatter, set hammer, punch, drift, hot chisel, quenching tank, swage block.
2. **Fuel:** coke or charcoal, or gas/oil furnace. Wrought iron and mild steel are most readily forged.
3. **Forging operations:** *upsetting* (shorten and thicken), *drawing down* (lengthen and thin), *bending*, *punching*, *cutting* (hot chisel), *setting down*, *fullering*, *forge welding* (two white-hot pieces hammered together with flux/sand), *swaging*.
4. **Heating colours** are a guide to temperature: dull red -> cherry red -> bright yellow -> white (burning/sparks - overheated, ruined).
5. Do not forge below red heat; the metal can crack.

**Worked example.** To make a 12 mm square bar into a 400 mm long chisel blank, the smith *draws down* the stock; the volume is conserved, so length increases as cross-section reduces. If a 100 mm length of 12 mm square bar (volume 14 400 mm^3) is drawn to a 8 mm square, new length = 14 400 / 64 = 225 mm.

**Common errors:** hammering a cold or overheated piece; striking while the work is not flat on the anvil face; using a mushroomed chisel head.

> **🧠 Mnemonic — Forging operations**
> **U-D-B-P-C-W**
> U - Upsetting
> D - Drawing down
> B - Bending
> P - Punching
> C - Cutting
> W - Welding (forge)
> *Why it sticks:* "Under Dark Blue Pots, Craftsmen Weld" - an image of a smith at night.

> **🧠 Mnemonic — Four workshop trades**
> **F-W-S-S**
> F - Fitting
> W - Welding
> S - Sheet metal
> S - Smithy
> *Why it sticks:* "Fit, Weld, Sheet, Smith" is the order of the scope list.

### 3. Measuring instruments and metrology

**Definition.** **Metrology** is the science of measurement. A **measuring instrument** compares a dimension with a standard. **Least count (LC)** is the smallest value an instrument can read.

**Key facts**
1. **Line-standard instruments:** steel rule (LC 1 mm or 0.5 mm), tape.
2. **Vernier caliper:** measures outside, inside and depth. Main scale in mm; vernier has 50 divisions covering 49 mm (LC = 0.02 mm) or 10 divisions covering 9 mm (LC = 0.1 mm).
3. **Micrometer (outside):** screw of pitch 0.5 mm; thimble has 50 divisions; LC = 0.5/50 = 0.01 mm. A ratchet gives uniform pressure. Zero error must be checked.
4. **Other instruments:** dial indicator (comparison, run-out), feeler gauge (gap), radius gauge, screw-pitch gauge, depth gauge, bevel protractor (angles), combination set, vernier height gauge, surface plate, spirit level.
5. **Slip gauges** (gauge blocks): precision blocks that wring together to build any size.
6. **Limit gauges:** *Go* and *No-Go* gauges check that a dimension lies between the high and low limits.
7. **Terms:** *accuracy* (closeness to true value), *precision* (repeatability), *tolerance* (permitted variation = upper limit - lower limit), *allowance* (intentional difference between mating parts), *clearance*, *interference*.
8. **Fits:** clearance fit (shaft smaller than hole always), transition fit (either), interference fit (shaft larger than hole - press fit).

**Rules / formulas**
LC of vernier = 1 MSD - 1 VSD = value of one main scale division / number of vernier divisions.
Reading = MSR + (VSR x LC). Micrometer reading = sleeve reading + (thimble division x 0.01). Corrected reading = observed - (zero error).

**Worked example 1 (vernier).** MSD = 1 mm, 50 VSD = 49 mm, so LC = 1 - 0.98 = 0.02 mm. Main scale reading just before the vernier zero = 24 mm; the 18th vernier line coincides. Reading = 24 + 18 x 0.02 = 24.36 mm.

**Worked example 2 (micrometer).** Sleeve shows 7.5 mm; thimble reading 28. Reading = 7.5 + 28 x 0.01 = 7.78 mm. If the instrument has +0.02 mm zero error, true size = 7.78 - 0.02 = 7.76 mm.

**Worked example 3 (limits).** Hole 25.00 +0.021/0 mm, shaft 24.98 -0.007/-0.020 mm. Hole limits 25.000 to 25.021; shaft 24.973 to 24.993. Maximum clearance = 25.021 - 24.973 = 0.048 mm; minimum clearance = 25.000 - 24.993 = 0.007 mm. Both positive, so it is a clearance fit.

**Common errors:** reading the vernier at a non-coinciding line; ignoring zero error; applying too much pressure on the micrometer (use the ratchet); mixing accuracy and precision; measuring a hot job.

> **🧠 Mnemonic — Fits**
> **C-T-I**
> C - Clearance (always loose)
> T - Transition (maybe loose, maybe tight)
> I - Interference (always tight, press)
> *Why it sticks:* "Clear, Tricky, Impossible to move" - loose, in-between, stuck.

> **🧠 Mnemonic — Common measuring instruments**
> **V-M-D-F-S-G**
> V - Vernier caliper
> M - Micrometer
> D - Dial indicator
> F - Feeler gauge
> S - Slip gauge
> G - Go/No-Go gauge
> *Why it sticks:* "Very Mighty Dials Feel Super Good" - reading precision rises roughly from vernier to slip gauge.

### 4. Engineering drawing conventions

**Definition.** **Engineering drawing** is the universal graphical language by which a designer states shape, size and material of a part. **Conventions** are the agreed rules (BIS code of practice for general engineering drawing) so that every reader understands alike.

**Key facts**
1. **Drawing sheet sizes (A series, mm):** A0 841 x 1189; A1 594 x 841; A2 420 x 594; A3 297 x 420; A4 210 x 297. Each size is half the previous by folding along the longer side. A0 has an area of 1 m^2.
2. **Title block** at the bottom right: drawing title, scale, projection symbol, drawn/checked/approved, date, sheet size, drawing number.
3. **Scales:** *full size* 1:1; *reduction* 1:2, 1:5, 1:10 (large objects); *enlargement* 2:1, 5:1 (small objects). Scale = drawing size / actual size.
4. **Types of lines:**
 - Continuous thick - visible outlines and edges
 - Continuous thin - dimension lines, extension lines, projection lines, hatching, leader lines
 - Dashed (thin or medium) - hidden edges
 - Chain thin (long dash, dot) - centre lines, pitch circles
 - Chain thin with thick ends - cutting planes
 - Continuous thin wavy/freehand or zigzag - short and long break lines
5. **Lettering:** single-stroke, upright or 75 degrees slanted, height not less than 2.5 mm; capitals for titles.
6. **Dimensioning:** extension lines, dimension lines with arrowheads, figures placed above the line, readable from the bottom or right-hand side; each dimension once only; diameters preceded by the symbol for diameter, radii by R, squares by a square symbol; no dimension repeated. Aligned or unidirectional system.
7. **Projection:** India uses **first-angle projection**: object lies between observer and plane; front view above, plan (top view) below it, left side view to the right of the front view. Symbol: frustum of a cone with circle on the right of the front view.
8. **Sectional views:** cutting-plane line, hatching at 45 degrees thin lines equally spaced; webs, ribs, shafts, bolts and keys are not hatched when cut longitudinally.

**Worked example.** A rod 250 mm long is to be drawn at 1:5. Drawing length = 250 / 5 = 50 mm. A part 4 mm thick drawn at 5:1 appears 20 mm thick. Dimension figures still show the *actual* sizes (250 and 4), never the scaled ones.

**Common errors:** writing scaled lengths in the dimension; wrong line type for hidden edges; confusing first-angle and third-angle views; hatching in different directions on the same part; crossing dimension lines.

> **🧠 Mnemonic — Line types and their uses**
> **O-D-H-C-C-B**
> O - Outline (thick continuous)
> D - Dimension (thin continuous)
> H - Hidden (dashed)
> C - Centre (chain thin)
> C - Cutting plane (chain, thick ends)
> B - Break (zigzag / wavy)
> *Why it sticks:* "Old Dogs Hide Carefully, Cats Bark" - one picture per line type.

> **🧠 Mnemonic — Sheet sizes**
> **A0 = 1 m^2, then halve**
> A0 - 841 x 1189
> A1 - 594 x 841
> A2 - 420 x 594
> A3 - 297 x 420
> A4 - 210 x 297
> *Why it sticks:* each size is the previous one cut in half; A4 is the common typing paper.

### 5. Machine elements - shafts, bearings, gears, couplings

**Definition.** **Machine elements** are the basic reusable components (fasteners, shafts, keys, bearings, gears, couplings, springs) from which machines are built.

#### 5.1 Shafts and keys

**Definition.** A **shaft** is a rotating member, usually circular, that transmits power. An **axle** carries load but does not transmit torque.

**Key facts**
1. Types: transmission shaft (line shaft), counter shaft, machine shaft, crankshaft, camshaft, hollow shaft.
2. Materials: mild steel, medium-carbon steel, alloy steel.
3. **Keys** join a pulley, gear or coupling to a shaft and prevent relative rotation: sunk keys (rectangular, square, gib-head, feather, woodruff), saddle keys, splines.
4. Torque transmitted T = (P x 60) / (2 x pi x N) where P is power in W, N in rpm, T in N m.

**Worked example.** A shaft transmits 5.5 kW at 1440 rpm. T = (5500 x 60) / (2 x 3.1416 x 1440) = 330 000 / 9047.8 = 36.47 N m.

**Common errors:** using kW directly in the formula without converting to W; treating an axle as a power-carrying member.

#### 5.2 Bearings

**Definition.** A **bearing** supports a rotating or sliding member, takes load and reduces friction.

**Key facts**
1. **Sliding (plain) bearings:** journal (radial load), thrust (axial load), sleeve, bush, split (Plummer block). Lubricated by oil or grease; bronze, white metal (babbitt) or nylon liners.
2. **Rolling (anti-friction) bearings:** ball bearings (light load, high speed), roller bearings (cylindrical, tapered - heavy loads), needle bearings (compact), thrust ball bearings. Parts: inner race, outer race, balls/rollers, cage.
3. Rolling bearings have lower starting friction; plain bearings are quieter and take shock loads and are cheaper for large sizes.

**Common errors:** packing too much grease in high-speed bearings (overheating); fitting a bearing by hammering on the outer race when pressing on the inner.

#### 5.3 Gears

**Definition.** **Gears** are toothed wheels that transmit motion and power between shafts by positive engagement without slip.

**Key facts**
1. **Types:** *spur* (parallel shafts, straight teeth); *helical* (parallel shafts, inclined teeth - quieter, smoother, with axial thrust); *bevel* (intersecting shafts, commonly at 90 degrees); *worm and worm wheel* (shafts at 90 degrees, large speed reduction, self-locking); *rack and pinion* (rotary to linear motion).
2. **Terms:** pitch circle, addendum, dedendum, module, pitch, pressure angle (commonly 20 degrees), face width, backlash.
3. Module m = pitch circle diameter D / number of teeth T. Circular pitch p = pi m. Two gears mesh only if they have the same module and pressure angle.
4. Gear ratio = T(driven) / T(driver) = N(driver) / N(driven).

**Worked example.** A pinion with 20 teeth meshes with a gear of 40 teeth, module 3 mm. Pitch diameters = 3 x 20 = 60 mm and 3 x 40 = 120 mm. Centre distance = (60 + 120)/2 = 90 mm. If the pinion turns at 1200 rpm, gear speed = 1200 x 20/40 = 600 rpm; ratio 2:1 (speed reduction).

**Common errors:** meshing gears of different modules; mixing outer diameter with pitch diameter (outside diameter = m (T + 2)); saying a larger gear turns faster.

#### 5.4 Couplings

**Definition.** A **coupling** connects two shafts end to end to transmit power.

**Key facts**
1. **Rigid couplings** (shafts must be aligned): sleeve or muff, split muff, flange coupling.
2. **Flexible couplings** (allow slight misalignment, absorb shock): bushed-pin, Oldham (for parallel offset), universal (Hooke's) joint (angular misalignment), spring/rubber types.
3. A **clutch** is a coupling that can be engaged and disengaged during rotation; a **brake** stops or slows motion.

**Common errors:** using a rigid coupling on shafts that are not aligned; confusing clutch and coupling.

> **🧠 Mnemonic — Types of gears**
> **S-H-B-W-R**
> S - Spur
> H - Helical
> B - Bevel
> W - Worm
> R - Rack and pinion
> *Why it sticks:* "Strong Horses Bear Weight Regularly" - horses turning gear wheels.

> **🧠 Mnemonic — Machine elements**
> **S-K-B-G-C**
> S - Shafts
> K - Keys
> B - Bearings
> G - Gears
> C - Couplings
> *Why it sticks:* "Several Kids Bounce Gaily Counting" - same order as the syllabus.

> **🧠 Mnemonic — Flexible couplings**
> **B-O-U**
> B - Bushed-pin
> O - Oldham
> U - Universal joint
> *Why it sticks:* "BOU" sounds like "bow" - the flexible ones can bend or bow.

### 6. Power transmission

**Definition.** **Power transmission** is carrying mechanical power from a prime mover (motor, engine) to the driven machine by belts, chains, gears, ropes or shafts.

**Key facts**
1. **Belt drive:** flat belt (long distances, up to roughly 10 m), V-belt (compact, higher grip, several in parallel), round belt (light duty), timing (toothed) belt (no slip). *Open belt* turns pulleys in the same direction; *crossed belt* reverses direction.
2. **Chain drive:** positive drive, no slip, used when centre distance is moderate (bicycle, motorcycle, conveyors). Roller chain, silent chain.
3. **Gear drive:** positive, compact, high efficiency (about 95-98 percent for a good gear pair); simple, compound, reverted and epicyclic gear trains.
4. **Rope drive:** wire or fibre rope for large distances.
5. **Slip and creep** occur in belts, so velocity ratio is slightly less than the ideal. Tight side and slack side tensions differ; effective pull = T1 - T2.
6. **Advantages of belts:** cheap, absorb shocks, quiet; **disadvantage:** slip. Chains and gears avoid slip but need lubrication and alignment.

**Rules / formulas**
Belt speed v = pi D N / 60 (D in m, N in rpm, v in m/s).
Velocity ratio (no slip) N1 / N2 = D2 / D1 (belt thickness neglected).
Power P = (T1 - T2) v (watt) = 2 pi N T / 60.
Chain: speed ratio = teeth on driven sprocket / teeth on driver.
Gear train: overall ratio = product of stage ratios.

**Worked example 1 (belt).** A motor pulley 200 mm diameter runs at 1440 rpm and drives a 400 mm pulley.
1. Driven speed N2 = 1440 x 200/400 = 720 rpm.
2. Belt speed v = 3.1416 x 0.2 x 1440 / 60 = 15.08 m/s.
3. If tensions are 1200 N and 400 N, effective pull = 800 N and P = 800 x 15.08 = 12 064 W = 12.06 kW.

**Worked example 2 (torque and power).** A shaft turning 300 rpm with torque 500 N m: P = 2 x 3.1416 x 300 x 500 / 60 = 15 708 W = 15.7 kW.

**Worked example 3 (compound gear train).** Stage 1: 20-teeth pinion drives 60-teeth gear (ratio 3). Stage 2: 15-teeth pinion on the same shaft drives a 45-teeth gear (ratio 3). Overall ratio = 9. Input of 1800 rpm gives output 200 rpm.

**Common errors:** using diameter in mm in v = pi D N / 60 (answer is then in mm/s); thinking the larger pulley runs faster; ignoring that a crossed belt reverses direction; confusing driver and driven.

> **🧠 Mnemonic — Means of power transmission**
> **B-C-G-R**
> B - Belt
> C - Chain
> G - Gear
> R - Rope
> *Why it sticks:* "Big Cats Grip Rocks" - items from loose-and-slipping (belt) to positive (gear).

> **🧠 Mnemonic — Positive vs non-positive drives**
> **Chain and Gear = no slip**
> Positive (no slip) - chain, gear, timing belt
> Non-positive (slip possible) - flat belt, V-belt, rope
> *Why it sticks:* teeth interlock = positive; friction only = can slip.

### 7. Introduction to thermodynamics and heat engines

**Definition.** **Thermodynamics** is the study of energy, heat, work and their conversion. A **heat engine** converts heat into mechanical work in a cycle.

**Key facts**
1. **Basic terms:** *system* (the fixed quantity under study), *surroundings*, *boundary*; *open*, *closed* and *isolated* systems. *Properties:* pressure, volume, temperature, internal energy, enthalpy, entropy.
2. **Temperature scales:** T(K) = t(C) + 273 (273.15 exactly). Standard atmospheric pressure = 101.325 kPa (about 1.013 bar).
3. **Zeroth law:** two bodies each in thermal equilibrium with a third are in equilibrium with each other (basis of temperature measurement).
4. **First law:** energy is conserved: Q = delta U + W. Heat added to a system is used partly to raise internal energy and partly to do work.
5. **Second law:** *Kelvin-Planck* - no engine can take heat from a single reservoir and convert all of it to work; *Clausius* - heat cannot flow by itself from cold to hot (a refrigerator needs work).
6. **Gas laws:** Boyle (P V = constant at constant T), Charles (V/T = constant at constant P), Gay-Lussac (P/T = constant at constant V). Combined P V / T = constant. Characteristic equation P V = m R T; for air R = 287 J/kg K.
7. **Heat engines:** *external combustion* (steam engine, steam turbine) and *internal combustion* (petrol, diesel, gas turbine). Cycles: **Otto** (petrol; constant-volume heat addition), **Diesel** (constant-pressure heat addition), **Carnot** (ideal, reversible, between two temperatures).
8. **Refrigerator / heat pump:** works in reverse; coefficient of performance COP = desired effect / work input.
9. **Specific heat** of water about 4.18 kJ/kg K; heat Q = m c delta T. Latent heat of fusion of ice about 334 kJ/kg; of vaporisation of water about 2257 kJ/kg at 100 C.

**Rules / formulas**
Thermal efficiency = work output / heat supplied = W / Q1 = 1 - Q2/Q1.
Carnot efficiency = 1 - T2/T1 (temperatures in kelvin).
Otto efficiency = 1 - 1 / r^(gamma - 1), where r is the compression ratio and gamma = 1.4 for air.
Compression ratio r = (swept volume + clearance volume) / clearance volume.
COP of a refrigerator = Q2 / W; COP of a heat pump = Q1 / W.

**Worked example 1 (heat).** Heat needed to raise 5 kg of water from 20 C to 80 C: Q = 5 x 4.18 x 60 = 1254 kJ.

**Worked example 2 (Carnot).** An engine works between 600 K and 300 K. Efficiency = 1 - 300/600 = 0.5 = 50 percent. No real engine between these limits can exceed this. If it takes 100 kJ from the source it can at best give 50 kJ of work and reject 50 kJ.

**Worked example 3 (Otto).** r = 8, gamma = 1.4: r^0.4 = 2.297, so efficiency = 1 - 1/2.297 = 1 - 0.4353 = 0.565 = 56.5 percent (air-standard; the real engine is lower).

**Worked example 4 (first law).** A gas receives 800 J of heat and does 300 J of work: delta U = Q - W = 500 J.

**Worked example 5 (compression ratio).** An engine cylinder swept volume 400 cc, clearance volume 50 cc: r = (400 + 50)/50 = 9.

**Common errors:** using Celsius in Carnot efficiency (must be kelvin); getting the sign of W wrong (work done *by* the gas is positive); writing efficiency greater than 100 percent; confusing swept and total volume in compression ratio.

> **🧠 Mnemonic — Laws of thermodynamics**
> **Z-F-S**
> Z - Zeroth: temperature (thermal equilibrium)
> F - First: energy conserved, Q = delta U + W
> S - Second: heat does not flow by itself cold to hot; no 100 percent engine
> *Why it sticks:* "Zebras Feel Safe" - 0, 1, 2 in order.

> **🧠 Mnemonic — Gas laws**
> **B-C-G (constant T, P, V)**
> B - Boyle: constant temperature, P V = constant
> C - Charles: constant pressure, V/T = constant
> G - Gay-Lussac: constant volume, P/T = constant
> *Why it sticks:* "Be Careful, Gas!" - the constant quantity is T, P, V in turn.

> **🧠 Mnemonic — Engine cycles by heat-addition**
> **Otto = Orderly (volume), Diesel = Direct (pressure)**
> Otto - heat added at constant volume (petrol)
> Diesel - heat added at constant pressure (diesel)
> *Why it sticks:* O for Otto = "one volume, one spark"; D for Diesel = "Direct pressure".

### 8. Safety practice

**Definition.** **Safety practice** is the set of habits, rules and protective measures that prevent accidents, injury and damage in the workshop.

**Key facts**
1. **Personal protective equipment (PPE):** safety goggles/face shield, safety shoes with steel toe, apron or overall (no loose clothing), gloves (not near rotating machines), ear plugs, helmet, welding shield and leather gloves, dust mask.
2. **General rules:** know the emergency exits, switch and fire extinguisher locations; keep floors clean and dry; stack material safely; no running or horseplay; long hair tied back; report every injury and near miss; no jewellery or watches near machines.
3. **Machine safety:** use guards over belts, pulleys, gears, grinding wheels; isolate and lock out power before cleaning or repair; never measure or adjust a running machine; set tool rests on a grinder within about 2 mm of the wheel; do not use a damaged wheel.
4. **Hand-tool safety:** use the right tool; a file must have a handle; no mushroomed chisel heads; do not use a spanner as a hammer; carry tools pointing down.
5. **Welding and forge safety:** eye and skin protection, ventilation for fumes, cylinders chained upright, check for leaks with soap water (not a flame), keep flammables away, hot work is left to cool or marked.
6. **Fire:** classes A (ordinary solids like wood, paper), B (flammable liquids like oil, petrol), C (gases), D (metals). Water for class A; foam, dry powder or CO2 for class B; dry powder for C; special powder for D. Electrical fires: switch off supply first and use CO2 or dry powder - never water.
7. **Safety signs:** *prohibition* (red circle with bar), *warning* (yellow triangle), *mandatory* (blue circle), *safe condition / emergency* (green).
8. **First aid:** for a cut - press with a clean cloth and raise the limb; for a burn - cool under running water for at least 10 minutes, no ointment or ice; for electric shock - switch off the supply before touching the victim; call for medical help.
9. **Fire triangle:** heat, fuel, oxygen - remove any one to extinguish.

**Worked example.** A student sees oil spilt near a lathe. Correct response: (1) put up a wet-floor warning, (2) cover with sand or absorbent, (3) clean it, (4) tell the supervisor. Not acceptable: stepping around it and ignoring it.

**Common errors:** wearing gloves near a drill or lathe (can pull the hand in); using water on an oil or electrical fire; looking at the welding arc without a shield; leaving machines running unattended.

> **🧠 Mnemonic — PPE essentials**
> **G-H-E-S-A-M**
> G - Gloves / Goggles
> H - Helmet
> E - Ear plugs
> S - Safety shoes
> A - Apron
> M - Mask
> *Why it sticks:* "Get Ready, Every Safe Action Matters" - a head-to-toe check before starting.

> **🧠 Mnemonic — Fire triangle and classes**
> **H-F-O and A-B-C-D**
> H - Heat
> F - Fuel
> O - Oxygen
> A - solids, B - liquids, C - gases, D - metals
> *Why it sticks:* three things burn ("Hot Fuel Oxygen"); A, B, C, D go solid, liquid, gas, then the metals.

> **🧠 Mnemonic — Safety sign colours**
> **R-Y-B-G**
> R - Red: prohibition / fire
> Y - Yellow: warning
> B - Blue: mandatory
> G - Green: safe condition
> *Why it sticks:* "Red Stops, Yellow Warns, Blue Commands, Green Guides" - like a traffic signal plus a command.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Mechanical properties of materials | S-E-P-D-M-T-H-B | S - Strength; E - Elasticity; P - Plasticity; D - Ductility; M - Malleability; T - Toughness; H - Hardness; B - Brittleness |
| 2 | Heat treatment processes | A-N-H-T-C | A - Annealing (soften); N - Normalising (refine grain); H - Hardening (quench); T - Tempering (reduce brittleness); C - Case hardening (hard skin) |
| 3 | Alloy compositions | BraZen, BroNze | Brass - Zinc with copper (Z in "brass-zinc"); Bronze - tiN with copper (N in "bronze-tin") |
| 4 | Oxy-acetylene flame types | N-C-O | N - Neutral (steel); C - Carburising (excess acetylene, feather); O - Oxidising (excess oxygen, brass) |
| 5 | Forging operations | U-D-B-P-C-W | U - Upsetting; D - Drawing down; B - Bending; P - Punching; C - Cutting; W - Welding (forge) |
| 6 | Four workshop trades | F-W-S-S | F - Fitting; W - Welding; S - Sheet metal; S - Smithy |
| 7 | Fits | C-T-I | C - Clearance (always loose); T - Transition (maybe loose, maybe tight); I - Interference (always tight, press) |
| 8 | Common measuring instruments | V-M-D-F-S-G | V - Vernier caliper; M - Micrometer; D - Dial indicator; F - Feeler gauge; S - Slip gauge; G - Go/No-Go gauge |
| 9 | Line types and their uses | O-D-H-C-C-B | O - Outline (thick continuous); D - Dimension (thin continuous); H - Hidden (dashed); C - Centre (chain thin); C - Cutting plane (chain, thick ends); B - Break (zigzag / wavy) |
| 10 | Sheet sizes | A0 = 1 m^2, then halve | A0 - 841 x 1189; A1 - 594 x 841; A2 - 420 x 594; A3 - 297 x 420; A4 - 210 x 297 |
| 11 | Types of gears | S-H-B-W-R | S - Spur; H - Helical; B - Bevel; W - Worm; R - Rack and pinion |
| 12 | Machine elements | S-K-B-G-C | S - Shafts; K - Keys; B - Bearings; G - Gears; C - Couplings |
| 13 | Flexible couplings | B-O-U | B - Bushed-pin; O - Oldham; U - Universal joint |
| 14 | Means of power transmission | B-C-G-R | B - Belt; C - Chain; G - Gear; R - Rope |
| 15 | Positive vs non-positive drives | Chain and Gear = no slip | Positive (no slip) - chain, gear, timing belt; Non-positive (slip possible) - flat belt, V-belt, rope |
| 16 | Laws of thermodynamics | Z-F-S | Z - Zeroth: temperature (thermal equilibrium); F - First: energy conserved, Q = delta U + W; S - Second: heat does not flow by itself cold to hot; no 100 percent engine |
| 17 | Gas laws | B-C-G (constant T, P, V) | B - Boyle: constant temperature, P V = constant; C - Charles: constant pressure, V/T = constant; G - Gay-Lussac: constant volume, P/T = constant |
| 18 | Engine cycles by heat-addition | Otto = Orderly (volume), Diesel = Direct (pressure) | Otto - heat added at constant volume (petrol); Diesel - heat added at constant pressure (diesel) |
| 19 | PPE essentials | G-H-E-S-A-M | G - Gloves / Goggles; H - Helmet; E - Ear plugs; S - Safety shoes; A - Apron; M - Mask |
| 20 | Fire triangle and classes | H-F-O and A-B-C-D | H - Heat; F - Fuel; O - Oxygen; A - solids, B - liquids, C - gases, D - metals |
| 21 | Safety sign colours | R-Y-B-G | R - Red: prohibition / fire; Y - Yellow: warning; B - Blue: mandatory; G - Green: safe condition |

---

## Sources
- Parent syllabus: `01-School/Class-11/State/TN-Tamil-Nadu/TN_Class-11_Vocational.md` section 3.1 (trade name confirmed; scope list a reasoned reconstruction).
- Standard polytechnic / ITI-level texts on workshop technology, engineering drawing (BIS conventions), thermodynamics and machine elements; Tamil Nadu Class 11 vocational textbook (contents page not retrieved).
