---
notes_for: school|RJ|Class-11|Vocational
board: RBSE / BSER (Board of Secondary Education Rajasthan, Ajmer); implemented by RCSE under Samagra Shiksha
level: Class 11 (Senior Secondary, Vocational, NSQF Level 3)
subject: Automotive (Vocational trade, Part B)
textbook: PSSCIVE Bhopal / Automotive Skills Development Council (ASDC) Class XI student textbook (reconstructed unit list)
session: 2026-27
units_covered: 7
mnemonic_count: 16
last_written: 2026-10-14
---

# Rajasthan (RBSE) Class 11 Vocational — Automotive (Part B): Complete Study Notes
*Based on the syllabus in `../RJ_Class-11_Vocational.md` §3.2 (Illustrative Part B, Automotive row) · Part A (Employability Skills) is in `Employability-Skills_Notes.md`*

> ⚠️ Unverified — Part B unit list is the standard PSSCIVE/SSC reconstruction, not a confirmed RBSE transcription.

## How to use these notes
The seven Part B units are `##` sections; each is broken into `###` sub-topics. Each sub-topic gives a definition, key facts, rules or procedure, a worked example, common errors and a mnemonic where there is a list or sequence. No Qualification Pack code is quoted because it was not confirmed. Figures such as torque values and clearances vary by vehicle; always follow the manufacturer's service manual. All mnemonics are collected at the end.

---

## Unit 1 — Automobile Systems Overview

### 1.1 The automobile industry and vehicle classification

**Definition.** An **automobile** is a self-propelled road vehicle that carries people or goods, driven by an engine or motor.

**Key facts**
1. Classification by use: **passenger** (cars, taxis, buses), **goods** (trucks, tempos), **special** (ambulances, fire tenders, tractors).
2. By wheels and size: two-wheelers, three-wheelers, four-wheelers; **light motor vehicle (LMV)**, **heavy motor vehicle (HMV)**.
3. By fuel/energy: petrol, diesel, CNG, LPG, electric (battery electric vehicle, BEV), hybrid.
4. By engine position and drive: front-engine front-wheel drive, front-engine rear-wheel drive, rear-engine, all-wheel (4x4).
5. Body types: hatchback, sedan, SUV, MUV, pick-up, van.
6. Career roles in the sector: service technician, mechanic, denter-painter, service advisor, spare-parts assistant, driver, automotive sales executive. India's auto sector is a major employer; the Neemrana-Bhiwadi belt in Rajasthan hosts vehicle and component makers.

**Worked example.** Classify an e-rickshaw: three-wheeler, passenger carrier, battery electric.

**Common errors**
- Confusing "light" and "heavy" by size alone; the legal class depends on gross vehicle weight under the Motor Vehicles Act.
- Treating the tractor as only a goods vehicle: it is a special agricultural vehicle.

> **🧠 Mnemonic — Fuel types of vehicles**
> **PDCLEH**
> P — Petrol
> D — Diesel
> C — CNG
> L — LPG
> E — Electric
> H — Hybrid
> *Why it sticks:* read "Pretty Daring Cars Love Eco Hybrids".

### 1.2 Main systems and layout of a vehicle

**Definition.** A vehicle is an assembly of systems working together: engine, transmission, chassis, body and electrical systems.

**Key facts**
1. **Chassis** = frame + suspension + wheels and tyres + steering + brakes + (engine and transmission in many definitions). The body sits on it; in modern cars the **monocoque (unibody)** combines body and frame.
2. **Engine** produces power; **transmission** (clutch, gearbox, propeller shaft, differential, axles) transmits it to the wheels.
3. **Auxiliary systems**: fuel, cooling, lubrication, ignition, electrical, exhaust.
4. **Control systems**: steering, braking, suspension.
5. **Power flow (manual rear-wheel drive)**: engine → clutch → gearbox → propeller shaft → differential → axle shafts → wheels.

**Worked example.** A customer says the car "revs but does not move". Using power flow, the technician checks from the engine outward: clutch (slipping or not engaging), gearbox, driveshaft.

**Common errors**
- Equating the chassis with the frame only.
- Forgetting that front-wheel-drive cars use a transaxle (gearbox and differential in one unit) and no propeller shaft.

> **🧠 Mnemonic — Power flow in a rear-wheel-drive vehicle**
> **"Every Cat Goes Pretty Daringly Away, Wow"**
> E — Engine
> C — Clutch
> G — Gearbox
> P — Propeller shaft
> D — Differential
> A — Axle
> W — Wheels
> *Why it sticks:* the sentence follows the path of power from front to wheels.

### 1.3 Vehicle identification and documents

**Definition.** Vehicle identification means recognising a vehicle by its make, model, registration, chassis and engine numbers.

**Key facts**
1. The **chassis number** (VIN) and **engine number** are stamped on the vehicle and appear in the **Registration Certificate (RC)**.
2. Documents to be carried: RC, valid insurance, Pollution Under Control (PUC) certificate, driving licence; fitness certificate for commercial vehicles. Rules are under the Motor Vehicles Act, 1988 and rules made under it.
3. Service records and job cards record complaints, work done and parts used.
4. Emission standards in India are Bharat Stage (BS); BS-VI is the current norm for new vehicles. ⚠️ Unverified — exact limits are not quoted.

**Common errors**
- Writing the wrong chassis number on a job card.
- Ignoring the PUC date.

---

## Unit 2 — Engine Construction and Working

### 2.1 Engine types and basic terms

**Definition.** An **internal combustion (IC) engine** burns fuel inside the cylinder to produce mechanical power.

**Key facts**
1. **Petrol (spark-ignition, SI)** engines use a spark plug; **diesel (compression-ignition, CI)** engines ignite fuel by the heat of compressed air.
2. Terms: **TDC** (top dead centre), **BDC** (bottom dead centre), **bore** (cylinder diameter), **stroke** (distance between TDC and BDC), **swept volume** = π/4 × bore² × stroke, **displacement** = swept volume × number of cylinders, **clearance volume** (space above piston at TDC).
3. **Compression ratio (CR)** = (swept volume + clearance volume) ÷ clearance volume. Typical petrol roughly 8:1 to 11:1; diesel roughly 15:1 to 22:1 (approximate ranges).
4. Cylinder arrangement: inline, V, flat (boxer).
5. Engine capacity is quoted in cc (cubic centimetres) or litres.

**Worked example.** Bore 50 mm, stroke 49 mm for a single cylinder. Swept volume = 0.7854 × 5² × 4.9 = 96.2 cm³ (about 96 cc). With clearance volume 12 cc, CR = (96.2 + 12) ÷ 12 ≈ 9.0:1.

**Common errors**
- Using millimetres in the formula and reading the answer in cc without converting.
- Mixing up bore and stroke.

> **🧠 Mnemonic — Engine terms**
> **"Big Ships Carry Cargo Daily"**
> B — Bore
> S — Stroke
> C — Clearance volume
> C — Compression ratio
> D — Displacement
> *Why it sticks:* five terms in the order they build up the calculation.

### 2.2 Four-stroke cycle

**Definition.** In a **four-stroke engine** the piston makes four strokes (two crankshaft revolutions) to complete one working cycle.

**Key facts — strokes of a petrol engine**
1. **Suction/Intake**: piston moves down, inlet valve open, air-fuel mixture enters.
2. **Compression**: both valves closed, piston moves up, mixture compressed.
3. **Power/Expansion**: spark ignites mixture near TDC; hot gases push piston down (the only stroke that produces work).
4. **Exhaust**: exhaust valve open, piston moves up and pushes out burnt gases.

**Diesel** differences: only air is drawn in; fuel is injected at the end of compression and self-ignites.
**Valve timing**: valves open and close slightly before or after dead centres, with overlap at the end of exhaust and start of intake. The camshaft turns at half crankshaft speed and operates valves.
**Firing order** (four cylinder): commonly 1-3-4-2 or 1-2-4-3, as in the manual.

**Worked example.** A four-stroke engine runs at 3,000 rpm. Power strokes per cylinder per minute = 3,000 ÷ 2 = 1,500.

**Common errors**
- Saying the power stroke occurs every revolution (it is every two for one cylinder).
- Believing diesel has a spark plug.

> **🧠 Mnemonic — Four strokes**
> **"Suck, Squeeze, Bang, Blow"**
> Suck — Intake
> Squeeze — Compression
> Bang — Power
> Blow — Exhaust
> *Why it sticks:* verbs are the action of piston and gases.

### 2.3 Engine components

**Definition.** The engine is made of fixed parts and moving parts.

**Key facts**
1. **Fixed**: cylinder block, cylinder head, head gasket, crankcase/oil sump, manifolds.
2. **Moving**: piston, piston rings (compression rings seal gases; oil ring scrapes oil), gudgeon (piston) pin, connecting rod, crankshaft, flywheel, camshaft, valves, valve springs, tappets/rocker arms, timing belt or chain.
3. Materials: cylinder block and head usually cast iron or aluminium alloy; pistons are aluminium alloy; crankshaft is forged steel.
4. **Cylinder liners** can be dry or wet.
5. **Flywheel** stores energy to smooth rotation and carries the starter ring gear.
6. Timing marks on crankshaft and camshaft must be aligned when fitting a timing belt/chain.

**Worked example.** Blue smoke from the exhaust and falling oil level suggests worn piston rings or valve stem seals letting oil into the combustion chamber.

**Common errors**
- Tightening the cylinder-head bolts in the wrong order or without a torque wrench; tighten in the sequence given in the manual, in stages from the centre outwards.
- Reusing a damaged head gasket.

> **🧠 Mnemonic — Path of force through moving parts**
> **PPCCF**
> P — Piston
> P — Piston pin
> C — Connecting rod
> C — Crankshaft
> F — Flywheel
> *Why it sticks:* the force travels from the piston to the flywheel.

### 2.4 Two-stroke engines and engine performance

**Definition.** A **two-stroke engine** completes a cycle in two piston strokes (one crankshaft revolution).

**Key facts**
1. Uses ports instead of valves; fuel-oil mix lubricates (older scooters and small engines).
2. Gives a power stroke every revolution but is less fuel-efficient and more polluting than a four-stroke, so is rare in modern road vehicles.
3. Performance terms: **power** (kW or bhp), **torque** (N·m), **efficiency**, **fuel consumption** (km/l).
4. **Power = torque × angular speed**, so for fixed torque power rises with rpm.
5. Fuel consumption (km/l) = distance travelled ÷ fuel used.

**Worked example.** A car travels 240 km using 16 litres. Mileage = 240 ÷ 16 = 15 km/l.

**Common errors**
- Confusing torque and power.
- Using 4-stroke oil in 2-stroke fuel mix or vice versa.

---

## Unit 3 — Fuel, Cooling and Lubrication Systems

### 3.1 Fuel systems

**Definition.** The **fuel system** stores, filters and delivers fuel to the engine in the right quantity and quality.

**Key facts**
1. Layout: fuel tank → fuel pump → fuel filter → carburettor or injectors → engine.
2. **Carburettor** mixes air and petrol by suction through a venturi (older vehicles). **Petrol injection (MPFI/GDI)** uses electronically controlled injectors, controlled by the ECU using sensor data (air flow, throttle position, oxygen, coolant temperature).
3. **Diesel system**: feed pump, filter, injection pump (inline/rotary/common rail) and injectors giving a fine spray at high pressure.
4. Air cleaner removes dust; a clogged filter reduces power and raises fuel use.
5. **Air-fuel ratio** for complete combustion of petrol (stoichiometric) is about 14.7:1 by mass. Rich mixture has more fuel; lean has less.
6. CNG kits include a cylinder, regulator and valves; they are tested and fitted by authorised centres only.

**Worked example.** Car stalls, hard to start, black smoke: a possible rich mixture from a clogged air filter or faulty sensor. Check the filter first (cheap), then sensors.

**Common errors**
- Smoking or using flame near a fuel system.
- Not bleeding air from the diesel line after a filter change.

> **🧠 Mnemonic — Petrol fuel path**
> **"Tigers Pounce For Injured Elephants"**
> T — Tank
> P — Pump
> F — Filter
> I — Injector (or carburettor)
> E — Engine
> *Why it sticks:* a vivid story in the order of the fuel path.

### 3.2 Cooling systems

**Definition.** The **cooling system** removes excess heat from the engine to keep it at its efficient working temperature (roughly 80-95 °C).

**Key facts**
1. **Air cooling**: fins on cylinders (motorcycles); **liquid cooling**: water/coolant circulated by a pump.
2. Parts: radiator, water pump, thermostat, radiator cap (pressure cap), cooling fan, hoses, coolant reservoir, water jackets.
3. **Thermostat** stays closed when cold so the engine warms up quickly and opens at about its rated temperature, letting coolant to the radiator.
4. Coolant is a mix of water and ethylene-glycol antifreeze/corrosion inhibitor in the ratio the maker advises. Pure water causes corrosion and scale.
5. Pressurising the system raises the boiling point of the coolant.

**Worked example.** Temperature gauge climbs in traffic. Check: coolant level, fan operation, thermostat sticking closed, radiator fins blocked, water pump belt. Never open a hot radiator cap.

**Common errors**
- Opening the radiator cap on a hot engine (burns).
- Topping up with plain water for long periods.

> **🧠 Mnemonic — Parts of the liquid-cooling system**
> **"Really Wet Teddies Find Heat Hurts"**
> R — Radiator
> W — Water pump
> T — Thermostat
> F — Fan
> H — Hoses
> H — Hot-pressure cap
> *Why it sticks:* silly image of wet teddies feeling the heat.

### 3.3 Lubrication systems

**Definition.** **Lubrication** reduces friction and wear between moving parts by a film of oil.

**Key facts**
1. Functions of engine oil: **lubricate, cool, clean, seal, protect against corrosion**.
2. **Viscosity** is oil's resistance to flow; grades by SAE number (e.g. 20W-40 where W means winter). The first number is cold behaviour, the second hot.
3. Types: mineral, semi-synthetic, fully synthetic.
4. **Wet-sump** system: oil in the sump below the crankcase, pumped by an oil pump through a strainer and filter to main bearings, big-end bearings, camshaft and valve gear and back to sump. A **pressure relief valve** limits pressure; an oil-pressure warning light shows low pressure.
5. Oil and filter are changed at intervals set by the manufacturer.
6. Used oil is hazardous waste and goes to authorised collectors.

**Procedure — oil change.** Warm the engine → park on level ground, switch off → place drain pan → remove drain plug, drain fully → replace washer, refit plug at specified torque → replace oil filter (oil the seal) → refill to the maximum mark → run the engine, check leaks → recheck dipstick.

**Common errors**
- Overfilling (foaming, pressure loss) or underfilling.
- Dumping used oil in drains.

> **🧠 Mnemonic — Functions of engine oil**
> **LCCSP**
> L — Lubricate
> C — Cool
> C — Clean
> S — Seal
> P — Protect
> *Why it sticks:* all five jobs of oil in one list.

---

## Unit 4 — Transmission and Driveline

### 4.1 Clutch

**Definition.** The **clutch** connects and disconnects the engine from the gearbox so that gears can be changed and the vehicle can start smoothly.

**Key facts**
1. Parts: flywheel, clutch plate (friction disc), pressure plate, diaphragm or coil springs, release (thrust) bearing, clutch pedal, linkage (cable or hydraulic).
2. Pressing the pedal moves the release bearing, which lifts the pressure plate and frees the disc: power is cut.
3. Types: single dry plate (cars), multi-plate (wet) for motorcycles, centrifugal clutch (scooters).
4. Free play of the pedal is adjusted per the manual.
5. Faults: **slipping** (engine revs but speed does not rise; worn plate, oil-contaminated lining, no free play), **dragging** (gear hard to engage), **judder** (shaking), **noise** on pressing (worn release bearing).

**Worked example.** Vehicle struggles uphill with a burning smell and rising rpm: slipping clutch. Fix: inspect and replace friction plate and pressure plate; resurface flywheel as needed.

**Common errors**
- "Riding" the clutch (resting the foot on the pedal), which wears the plate.
- Ignoring zero free play.

### 4.2 Gearbox

**Definition.** The **gearbox (transmission)** provides different gear ratios to match engine speed and torque to the load and speed.

**Key facts**
1. **Gear ratio** = number of teeth on driven gear ÷ teeth on driving gear. Low gears give high torque and low speed; high gears give low torque and high speed.
2. Types: sliding-mesh, constant-mesh, **synchromesh** (common; synchronisers match speeds so gears engage smoothly), automatic (torque converter), AMT, CVT, dual-clutch.
3. Manual gearbox includes input shaft, layshaft (countershaft), main shaft, selector forks, reverse idler gear.
4. Gearbox oil lubricates gears; change at the maker's interval.
5. Overall ratio = gearbox ratio × final-drive ratio.

**Worked example.** Driver gear 20 teeth, driven gear 40 teeth: ratio = 40 ÷ 20 = 2:1 (speed halves, torque doubles, ignoring losses).

**Common errors**
- Confusing driver and driven gears in the ratio.
- Changing gears without fully pressing the clutch.

### 4.3 Propeller shaft, differential and axles

**Definition.** These parts carry power from the gearbox to the driving wheels and let the wheels turn at different speeds on a bend.

**Key facts**
1. **Propeller (drive) shaft** with universal joints (and a slip joint) carries power in rear-wheel-drive vehicles; **CV (constant velocity) joints** are used in front-wheel-drive drive shafts.
2. **Differential**: the outer wheel travels a longer distance on a turn so must rotate faster; the differential (crown wheel, pinion, spider gears) allows that while sending equal torque.
3. **Final drive** (crown wheel and pinion) gives a last speed reduction and turns the drive through 90 degrees in rear-wheel-drive vehicles.
4. **Axles**: live axle (drives wheels) and dead axle (carries load); half-shafts connect the differential to the wheels.
5. Faults: clunking from worn U-joints; clicking on turns from worn CV joints; whining from the final drive.

**Common errors**
- Thinking the differential makes both wheels spin at the same speed.
- Neglecting CV boot damage; torn rubber boots let grease out and dirt in.

> **🧠 Mnemonic — Components of the transmission line**
> **"Cats Go Past Dogs And Wolves"**
> C — Clutch
> G — Gearbox
> P — Propeller shaft
> D — Differential
> A — Axle
> W — Wheels
> *Why it sticks:* a short animal chase that follows power flow.

---

## Unit 5 — Braking, Steering and Suspension

### 5.1 Brakes

**Definition.** **Brakes** convert the kinetic energy of the vehicle into heat by friction to slow or stop it.

**Key facts**
1. **Drum brakes**: brake shoes press outward against a rotating drum; **disc brakes**: pads clamp a rotating disc using a caliper (better cooling and fade resistance).
2. **Hydraulic brake**: pedal → master cylinder → brake fluid in lines → wheel cylinders or calipers. It works on **Pascal's law** (pressure in a confined fluid is transmitted equally in all directions).
3. Brake fluid is DOT-rated (e.g. DOT 3/4) and absorbs moisture; it is changed at intervals. Different DOT types should not be mixed unless the maker allows it.
4. Other systems: **air brakes** (heavy vehicles), **parking (hand) brake**, **ABS** (anti-lock braking system prevents wheel lock) and **EBD**.
5. Faults: spongy pedal (air in lines), squealing (worn pads), pulling to one side (uneven brakes or contaminated lining), low pedal (fluid leak or wear).

**Procedure — bleeding brakes.** Fill the reservoir → attach a clear tube to the bleed nipple → assistant presses and holds pedal → open nipple, close it, release pedal → repeat until no bubbles; follow the wheel order in the manual; keep the reservoir topped up.

**Common errors**
- Letting the reservoir run dry while bleeding (draws in air).
- Getting grease or oil on pads or discs.

> **🧠 Mnemonic — Hydraulic brake path**
> **"Please Make Lines Carry Brakes"**
> P — Pedal
> M — Master cylinder
> L — Lines (pipes with fluid)
> C — Caliper / wheel cylinder
> B — Brake pad / shoe
> *Why it sticks:* follows the push from foot to friction.

### 5.2 Steering

**Definition.** The **steering system** lets the driver control the direction of the vehicle by turning the front (sometimes all) wheels.

**Key facts**
1. Common types: **rack and pinion** (cars), **recirculating ball** (heavy vehicles); power assistance by hydraulic (power-steering fluid) or electric (EPS) motor.
2. Parts: steering wheel, column, steering box or rack, tie rods, track rod ends, steering knuckle.
3. **Wheel alignment** angles: **camber** (wheel tilt in or out viewed from front), **caster** (tilt of steering axis seen from side), **toe** (wheels pointing in or out), **king-pin inclination**.
4. Signs of misalignment: pulling to one side, uneven tyre wear, steering wheel off-centre.
5. **Wheel balancing** removes vibration by adding small weights; alignment and balancing are different jobs.

**Worked example.** Inside edge of both front tyres wears fast: incorrect toe or camber. Fix: check and adjust alignment on an alignment machine.

**Common errors**
- Confusing balancing with alignment.
- Ignoring play in tie-rod ends.

> **🧠 Mnemonic — Alignment angles**
> **CCT**
> C — Camber
> C — Caster
> T — Toe
> *Why it sticks:* "CCT" like CCTV, you "watch" the wheel angles.

### 5.3 Suspension and tyres

**Definition.** The **suspension** connects the wheels to the vehicle body, absorbs road shocks and keeps tyres in contact with the road.

**Key facts**
1. Springs: leaf, coil, torsion bar, air spring. **Shock absorbers (dampers)** control spring oscillations. Stabiliser (anti-roll) bar reduces body roll.
2. Types: rigid-axle (trucks) and independent (MacPherson strut, wishbone) for cars.
3. **Tyre** parts: tread, shoulder, sidewall, bead, carcass plies, belts. Tubeless tyres are common in cars.
4. Tyre markings such as 195/65 R15: section width in mm / aspect ratio (height as a percentage of width) / radial / rim diameter in inches.
5. Maintain correct **tyre pressure** (as on the vehicle placard), rotate tyres at intervals, check for cuts and tread wear (wear indicators).
6. Signs of faulty dampers: bouncing, uneven tyre wear, oil leak on the body.

**Worked example.** Tyre 195/65 R15: width 195 mm; sidewall height = 65% of 195 = 126.75 mm; rim diameter 15 inch.

**Common errors**
- Running at wrong pressure (high wears the centre, low wears both edges).
- Mixing different tyre types on one axle.

---

## Unit 6 — Automotive Electrical Basics

### 6.1 Battery and charging system

**Definition.** The **battery** stores electrical energy chemically and supplies the starter motor and electrics; the **charging system** replenishes it while the engine runs.

**Key facts**
1. Common type: 12 V lead-acid battery with six cells of about 2 V each; electrolyte is dilute sulphuric acid; plates are lead and lead dioxide. Maintenance-free (sealed) types are common.
2. Capacity is rated in ampere-hours (Ah); cold cranking amps (CCA) show starting ability.
3. Charging: the **alternator** (AC generated, rectified to DC by diodes) with a **voltage regulator** keeps about 13.8-14.5 V when running. ⚠️ Unverified — exact range varies by vehicle; consult the manual.
4. Fully charged battery at rest reads about 12.6 V.
5. **Battery safety**: acid causes burns; hydrogen gas is explosive, so no sparks or flames; wear gloves and eye protection; disconnect the negative terminal first and connect it last.

**Worked example.** A battery reads 11.8 V and the engine cranks slowly: partially discharged. Check alternator output with the engine running; if below about 13 V, suspect the alternator or belt.

**Common errors**
- Reversing polarity when jump-starting.
- Leaving terminals corroded; clean with baking-soda water and apply grease.

> **🧠 Mnemonic — Battery terminal rule**
> **"Negative Off First, On Last"**
> N — Negative terminal
> O — Off (remove) first
> L — Last (reconnect negative last)
> *Why it sticks:* avoids shorting spanner across body and positive terminal.

### 6.2 Starting, ignition and lighting

**Definition.** The **starting system** cranks the engine; the **ignition system** (petrol) produces the spark; the **lighting system** provides illumination and signalling.

**Key facts**
1. **Starter motor**: DC motor with a solenoid that engages a pinion with the flywheel ring gear. Cranking draws a high current.
2. **Ignition system**: battery, ignition switch, coil (steps 12 V up to many thousands of volts), distributor or coil-on-plug, spark plugs. Modern engines use ECU-controlled electronic ignition.
3. **Spark plug**: electrodes with a gap (commonly around 0.7-1.0 mm; follow the manual).
4. Diesel engines have **glow plugs** for cold starts, not spark plugs.
5. Lighting circuits use fuses, relays and switches; bulbs may be halogen, LED or HID. Lights include head, tail, brake, indicator, hazard and reverse.
6. **Fuses** protect wiring; always replace with the same rating; never use wire as a substitute.

**Worked example.** Engine does not crank, lights dim: weak battery or poor terminals. If lights stay bright and a click is heard: starter solenoid or starter motor fault.

**Common errors**
- Fitting a higher-rated fuse.
- Cranking for long periods (overheats the starter): use short attempts with rests.

### 6.3 Basic electrical concepts, wiring and diagnostics

**Definition.** Electric current is the flow of charge; automotive circuits are mostly 12 V DC with the body used as the return (earth/ground) path.

**Key facts**
1. **Ohm's law**: V = I × R (volts = amperes × ohms). Power P = V × I (watts).
2. Series and parallel circuits: in vehicles loads are in parallel across the battery.
3. Colour-coded wires and standard connectors; use correct gauge to avoid heating.
4. Tools: **multimeter** (voltage, current, resistance, continuity), test lamp, jumper wires.
5. Sensors and actuators in modern vehicles are linked to the ECU; **OBD** (on-board diagnostics) port allows a scan tool to read fault codes.
6. EV/hybrid vehicles use high-voltage systems; only trained technicians with insulated tools work on them.

**Worked example.** A 55 W headlamp on 12 V draws I = P ÷ V = 55 ÷ 12 ≈ 4.6 A. A 5 A fuse would be marginal; a 10 A fuse for a pair of headlamps is suitable.

**Common errors**
- Measuring current with the multimeter in parallel (blows its fuse): current is measured in series.
- Poor earth connections causing odd faults.

> **🧠 Mnemonic — Ohm's law triangle**
> **VIR**
> V — Voltage
> I — Current
> R — Resistance
> *Why it sticks:* cover the one you want in the triangle (V on top, I and R below): V = I × R, I = V ÷ R, R = V ÷ I.

---

## Unit 7 — Workshop Safety and Tools

### 7.1 Workshop safety and personal protective equipment

**Definition.** **Workshop safety** is the set of rules and practices that prevent accidents, injuries and damage in the garage.

**Key facts**
1. **PPE**: safety shoes, overalls, gloves, safety goggles, ear protection, dust mask, apron. Remove rings, watches and loose clothing.
2. Hazards: moving parts, hot surfaces, chemicals (oil, coolant, battery acid, fuel), fire, electric shock, heavy lifting, compressed air, exhaust fumes (carbon monoxide).
3. Housekeeping: clean spills at once, keep floors dry and walkways clear, store tools properly.
4. Vehicle support: use jack stands/axle stands, never work under a vehicle held only by a jack; chock wheels; apply handbrake.
5. Fire classes and extinguishers: ordinary (A), liquid (B), gas (C), electrical, metal. Use the right extinguisher; **never use water on electrical or oil fires.** Know exit routes.
6. First aid box with burn dressings, antiseptic and bandages; report every accident.
7. Dispose of waste (oil, coolant, batteries, tyres, rags) as hazardous waste via authorised vendors.

**Worked scenario.** Fuel spills in the bay: stop work, remove ignition sources, ventilate, cover spill with sand or absorbent, and dispose safely; do not wash it into drains.

**Common errors**
- Working under a car on a jack alone.
- Running an engine in a closed shed; carbon monoxide is odourless and deadly.

> **🧠 Mnemonic — PPE list**
> **"Good Shoes Give Excellent Protection, Always"**
> G — Gloves
> S — Safety shoes
> G — Goggles
> E — Ear protection
> P — Protective overalls/apron
> *Why it sticks:* from hands to feet and head, one by one.

### 7.2 Hand tools and measuring instruments

**Definition.** **Tools** are the devices used to hold, fasten, cut and measure parts; the right tool for the right job prevents damage and injury.

**Key facts**
1. Spanners: open-ended, ring, combination, adjustable; **socket set** with ratchet; **torque wrench** to tighten bolts to specification; screwdrivers (flat, Phillips), pliers, hammers (ball-peen, soft-faced), chisels, punches, files, hacksaw.
2. Specialist tools: piston-ring compressor, valve spring compressor, puller, grease gun, oil filter wrench, tyre pressure gauge, jacks and axle stands.
3. Measuring instruments: **steel rule**, **vernier caliper** (least count commonly 0.02 mm), **micrometer** (0.01 mm), dial gauge, feeler gauge (clearances), compression tester, multimeter.
4. Vernier reading = main scale reading + (vernier coincidence × least count).
5. Care: keep tools clean and dry, store in a toolbox, never use a spanner as a hammer, do not use damaged tools.

**Worked example.** Vernier: main scale reads 24 mm, 13th division coincides, least count 0.02 mm: reading = 24 + 13 × 0.02 = 24.26 mm.

**Common errors**
- Using an adjustable spanner on a tight nut (rounds corners).
- Not zeroing the micrometer or caliper first.

> **🧠 Mnemonic — Reading a vernier caliper**
> **MVL**
> M — Main scale reading
> V — Vernier coincidence number
> L — Least count multiply, then add
> *Why it sticks:* "M + V × L".

### 7.3 Routine maintenance and service procedure

**Definition.** **Maintenance** is planned work (inspection, adjustment, replacement) to keep a vehicle safe and reliable. **Preventive maintenance** is done before failure; **breakdown maintenance** after it.

**Key facts**
1. Daily/pre-trip checks: fuel, engine oil, coolant, brake fluid, tyre pressure and condition, lights, wipers, horn.
2. Periodic service: change engine oil and filter, air filter, fuel filter, spark plugs; check belts, brakes, battery, suspension, steering, exhaust and fluid levels, as per the service schedule.
3. Paperwork: **job card** (customer complaint, vehicle details, work done, parts used, cost), invoice, service history.
4. Customer handling: listen, record the complaint accurately, give an honest estimate, inform of extra work before doing it, explain the work when returning the vehicle.
5. Fault finding method: **symptom → possible causes → tests → repair → road test**.
6. Environmental care: sort waste, avoid spills, use eco-friendly cleaning practices (links to Green Skills).

**Worked example (service steps).** Inspect and record complaint → lift vehicle safely → drain oil and replace filter → check brakes and tyres → check battery and fluids → road test → clean and hand over → fill the job card.

**Common errors**
- Skipping the road test.
- Not recording parts replaced, so repeat jobs are confused.

> **🧠 Mnemonic — Pre-trip check (daily)**
> **POWER**
> P — Pressure of tyres
> O — Oil level
> W — Water (coolant) and washer fluid
> E — Electrics (lights, horn)
> R — Rest of fluids (brake) and Radiator hoses
> *Why it sticks:* check the vehicle's "power" before starting.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Fuel types of vehicles | PDCLEH | Petrol, Diesel, CNG, LPG, Electric, Hybrid |
| 2 | Power flow in a rear-wheel-drive vehicle | "Every Cat Goes Pretty Daringly Away, Wow" | Engine, Clutch, Gearbox, Propeller shaft, Differential, Axle, Wheels |
| 3 | Engine terms | "Big Ships Carry Cargo Daily" | Bore, Stroke, Clearance volume, Compression ratio, Displacement |
| 4 | Four strokes | "Suck, Squeeze, Bang, Blow" | Intake, Compression, Power, Exhaust |
| 5 | Path of force through moving parts | PPCCF | Piston, Piston pin, Connecting rod, Crankshaft, Flywheel |
| 6 | Petrol fuel path | "Tigers Pounce For Injured Elephants" | Tank, Pump, Filter, Injector (or carburettor), Engine |
| 7 | Parts of the liquid-cooling system | "Really Wet Teddies Find Heat Hurts" | Radiator, Water pump, Thermostat, Fan, Hoses, Hot-pressure cap |
| 8 | Functions of engine oil | LCCSP | Lubricate, Cool, Clean, Seal, Protect |
| 9 | Components of the transmission line | "Cats Go Past Dogs And Wolves" | Clutch, Gearbox, Propeller shaft, Differential, Axle, Wheels |
| 10 | Hydraulic brake path | "Please Make Lines Carry Brakes" | Pedal, Master cylinder, Lines (pipes with fluid), Caliper / wheel cylinder, Brake pad / shoe |
| 11 | Alignment angles | CCT | Camber, Caster, Toe |
| 12 | Battery terminal rule | "Negative Off First, On Last" | Negative terminal, Off (remove) first, Last (reconnect negative last) |
| 13 | Ohm's law triangle | VIR | Voltage, Current, Resistance |
| 14 | PPE list | "Good Shoes Give Excellent Protection, Always" | Gloves, Safety shoes, Goggles, Ear protection, Protective overalls/apron |
| 15 | Reading a vernier caliper | MVL | Main scale reading, Vernier coincidence number, Least count multiply, then add |
| 16 | Pre-trip check (daily) | POWER | Pressure of tyres, Oil level, Water (coolant) and washer fluid, Electrics (lights, horn), Rest of fluids (brake) and Radiator hoses |

---

## Sources
- Parent syllabus: `../RJ_Class-11_Vocational.md` (§3.1, §3.2). Part B unit list is the standard PSSCIVE/Sector Skill Council reconstruction and is unverified for RBSE.
- PSSCIVE Bhopal — Automotive vocational textbook for Class XI (NSQF Level 3).
- Automotive Skills Development Council (ASDC) — sector skill council for the automotive trade (no Qualification Pack code quoted).
- Motor Vehicles Act, 1988 (statute name only, no section numbers cited).
- Standard automobile engineering textbooks for engine, transmission and brake principles.
