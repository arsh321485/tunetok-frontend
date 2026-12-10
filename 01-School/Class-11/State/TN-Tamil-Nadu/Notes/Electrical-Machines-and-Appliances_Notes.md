---
notes_for: school|TN|Class-11|Vocational
board: Tamil Nadu State Board (Directorate of Government Examinations / TN Textbook Corporation)
level: Class 11 (Higher Secondary, Vocational)
subject: Electrical Machines and Appliances (Vocational trade)
textbook: Tamil Nadu Class 11 vocational trade textbook (contents page not verified)
session: 2026-27
units_covered: 1
mnemonic_count: 14
last_written: 2026-10-14
---

# Tamil Nadu Class 11 Vocational — Electrical Machines and Appliances: Complete Study Notes
*Based on the syllabus in `../TN_Class-11_Vocational.md` §3.1 · Scope: DC machines; transformers; AC motors; starters and control gear; domestic appliances; installation, fault diagnosis and repair*

> ⚠️ Unverified — The scope list used here is a reasoned description of standard trade content, not confirmed from the Tamil Nadu textbook contents pages. No chapter numbers or weightage are asserted. Formulas are standard electrical-machines results; practical values (insulation limits, fuse ratings and so on) must be taken from the relevant Indian Standard or the manufacturer's data.

## How to use these notes
Six scope items, each a `###` sub-topic. The appliance item covers fans, motors, heating appliances, refrigeration and air conditioning together in one section with separate headed parts. Safety first: all repair work on live equipment must follow lock-out and isolation. Supply in India is single-phase 230 V and three-phase 415 V line, 50 Hz.

---

## Unit 1 — Scope of the Class 11 course

### 1.1 DC machines

**Definition.** A **DC machine** is a rotating machine that converts mechanical energy into direct-current electrical energy (**DC generator**) or the reverse (**DC motor**). The construction is the same; the function depends on the direction of power flow.

**Construction**
1. **Yoke** (frame): outer casing, carries flux, protects the machine; cast iron or cast steel.
2. **Pole cores and pole shoes**: carry field windings, spread flux over the air gap; laminated steel.
3. **Field winding**: produces the main flux when excited.
4. **Armature core**: laminated silicon steel cylinder with slots (laminations reduce eddy-current loss).
5. **Armature winding**: conductors in slots. Two types: **lap** (number of parallel paths A = P, the number of poles; suited to high current, low voltage) and **wave** (A = 2; suited to high voltage, low current).
6. **Commutator**: copper segments insulated by mica; converts the alternating emf induced in the armature conductors to unidirectional output (in a generator), or reverses current in coils (in a motor).
7. **Brushes and brush gear**: carbon or graphite; carry current to and from the rotating commutator.
8. Interpoles (commutating poles) and compensating windings reduce sparking and armature reaction.

**EMF equation of a generator.** E = (Φ Z N P) / (60 A) volts, where Φ = flux per pole in weber, Z = total number of armature conductors, N = speed in rpm, P = number of poles and A = number of parallel paths.

**Types by field connection**
- **Separately excited**.
- **Self-excited**: **shunt** (field in parallel with armature; field winding has many turns of thin wire), **series** (field in series; few turns of thick wire), **compound** (both; cumulative or differential, long shunt or short shunt).

**Motor relations**
- Back emf: E_b = V - I_a R_a (V = supply voltage; I_a = armature current; R_a = armature resistance). 
- Torque: T ∝ Φ I_a (T = 0.159 Φ Z I_a P / A newton-metre).
- Speed: N ∝ E_b / Φ.
- Mechanical power developed = E_b I_a.
- Shaft torque T = 9.55 P_out / N (P_out in watts, N in rpm, T in N·m) which comes from P = 2π N T/60.

**Characteristics and uses of DC motors**
1. **Shunt motor**: nearly constant speed; used for lathes, fans, blowers, machine tools, pumps.
2. **Series motor**: very high starting torque; speed falls strongly with load; **never start it without load** (it can race dangerously); used for cranes, hoists, trams, traction.
3. **Cumulative compound motor**: high starting torque with some speed regulation; used for presses, shears, elevators.
4. **Speed control**: flux control (field rheostat; speed above base speed), armature (rheostat) control (below base speed), voltage control (Ward Leonard).
5. **Starter** is needed because at start E_b = 0 and I_a = V/R_a would be very large. The three-point and four-point starters add resistance (see 1.4).
6. **Losses**: copper losses (armature, field), iron losses (hysteresis and eddy), mechanical (friction, windage), stray load losses. **Efficiency** η = output / input = (input - losses) / input.
7. **Maintenance**: clean the commutator (fine glass paper, never emery), check brush length and spring pressure, check bearings, insulation resistance with a megger.

**Worked example 1.** A 4-pole lap-wound generator has 600 conductors, flux per pole 0.02 Wb and runs at 1200 rpm. Find the emf.
Lap: A = P = 4. Numerator: 0.02 × 600 = 12; 12 × 1200 = 14 400; × 4 = 57 600. Denominator: 60 × 4 = 240. E = 57 600 / 240 = 240 V.

**Worked example 2.** A 220 V shunt motor has R_a = 0.5 Ω and takes an armature current 20 A on load. Back emf and developed power:
E_b = 220 - 20 × 0.5 = 210 V. Developed mechanical power = E_b I_a = 210 × 20 = 4200 W. Starting current without starter = 220/0.5 = 440 A, about 22 times the running current, so a starter is essential.

**Common errors**
- Applying the wave formula A = 2 to a lap winding.
- Forgetting that the motor back emf is lower than supply voltage while the generator emf is higher than terminal voltage.
- Starting a series motor on no load.
- Using emery paper on the commutator (conducting grit embeds between segments).
- Reversing the direction of rotation by reversing both field and armature currents (this restores the original direction).

> **🧠 Mnemonic — Parts of a DC machine**
> **"Y Pole Field Arm Comm Brush" - Yoke, Poles, Field winding, Armature, Commutator, Brushes**
> Y — yoke
> P — poles and pole shoes
> F — field winding
> A — armature core and winding
> C — commutator
> B — brushes
> *Why it sticks:* read from outside (yoke) in to the rotating end (brushes).

> **🧠 Mnemonic — DC motor uses**
> **"Shunt = Steady (fans, lathes); Series = Strong start (cranes, trams); Compound = Combination (presses)"**
> Shunt — constant speed
> Series — high starting torque
> Compound — both
> *Why it sticks:* the S-words pair up: Shunt/Steady, Series/Strong.

### 1.2 Transformers

**Definition.** A **transformer** is a static device that transfers electrical energy between two circuits through electromagnetic induction (mutual induction) at the same frequency, usually changing the voltage and current level.

**Construction**
1. **Core**: stacked thin laminations of silicon steel (to cut eddy-current loss); shapes: core type and shell type.
2. **Windings**: **primary** (connected to the supply) and **secondary** (connected to the load); copper or aluminium; high-voltage and low-voltage windings insulated from each other.
3. **Cooling and insulation**: oil-immersed (transformer oil as insulation and coolant), dry type (air). Conservator, breather (silica gel), Buchholz relay and radiator are used on larger oil-filled units.

**EMF equation.** E = 4.44 f Φ_m N volts (rms), where f = frequency (Hz), Φ_m = maximum core flux (Wb), N = number of turns. 

**Transformation ratio (K).**  V₂ / V₁ = E₂ / E₁ = N₂ / N₁ = I₁ / I₂ = K (ideal transformer). Step-up if K > 1; step-down if K < 1.

**Ideal power relation:** V₁ I₁ = V₂ I₂ (apparent power in kVA is the rating, since the rating depends on voltage and current, not on power factor).

**Losses and efficiency**
1. **Core (iron) loss** = hysteresis + eddy current; depends on voltage and frequency, **constant** from no load to full load.
2. **Copper loss** = I²R of the windings; varies with the square of the load.
3. **Efficiency** η = output / (output + core loss + copper loss). **Maximum efficiency** occurs when copper loss = core (iron) loss.
4. **Voltage regulation** = (no-load secondary voltage - full-load secondary voltage) / no-load secondary voltage × 100 %.
5. **Tests**: open-circuit test (gives core loss), short-circuit test (gives full-load copper loss).

**Types**: power and distribution; step-up and step-down; single-phase and three-phase; **autotransformer** (single winding with tap); **instrument transformers** (current transformer CT, potential transformer PT); isolation transformer; welding and control transformers. Transformers do not work on DC.

**Three-phase connections**: star (Y) and delta (Δ); common distribution transformer is delta-star. Line and phase relations: star: V_L = √3 V_ph, I_L = I_ph; delta: V_L = V_ph, I_L = √3 I_ph.

**Maintenance**: check oil level and dielectric strength, silica gel colour, temperature, loose connections, earthing, insulation resistance.

**Worked example 1.** A single-phase transformer has 1000 primary turns and 100 secondary turns; supply 230 V. Find secondary voltage and, for a 5 A secondary load, the primary current.
K = N₂/N₁ = 100/1000 = 0.1. V₂ = 0.1 × 230 = 23 V. I₁ = K I₂ = 0.1 × 5 = 0.5 A.

**Worked example 2.** A 50 kVA transformer has core loss 300 W and full-load copper loss 700 W. Find efficiency at full load at unity power factor.
Output = 50 000 W. Losses = 300 + 700 = 1000 W. η = 50 000 / 51 000 = 0.9804 = 98.04 %.
Load at maximum efficiency = full load × √(core loss / full-load copper loss) = 50 × √(300/700) = 50 × 0.6547 = 32.7 kVA.

**Worked example 3.** Primary turns for 230 V, 50 Hz and flux 0.01 Wb: N₁ = 230 / (4.44 × 50 × 0.01) = 230 / 2.22 = 103.6, about 104 turns.

**Common errors**
- Connecting a transformer to DC (the winding resistance is small and it burns out).
- Treating copper loss as constant (it varies with load squared).
- Using the rating in kW instead of kVA.
- Confusing star and delta current-voltage relations.
- Short-circuiting the secondary of a current transformer in service is acceptable but opening it is dangerous (high voltage).

> **🧠 Mnemonic — Transformer EMF and ratio**
> **"4.44 f Phi N" and "V Turns Current Inverted"**
> E = 4.44 f Φ N
> V₂/V₁ = N₂/N₁ (voltage follows turns)
> I₂/I₁ = N₁/N₂ (current is inverted)
> *Why it sticks:* voltage goes with turns, current goes against turns, so power stays equal.

> **🧠 Mnemonic — Transformer losses**
> **"Iron Is Constant, Copper Changes"**
> Core (iron) loss — constant with load
> Copper loss — varies as load²
> Maximum efficiency when they are equal
> *Why it sticks:* the two I-words (Iron, Is) lead to "constant".

### 1.3 AC motors — induction and synchronous

**Definition.** An **AC motor** converts alternating-current electrical energy to mechanical energy. The **induction motor** is an asynchronous motor in which the rotor current is induced by the stator's rotating magnetic field. The **synchronous motor** runs at exactly the synchronous speed, with the rotor locked to the rotating field.

**Rotating magnetic field.** Three-phase currents displaced by 120° in three stator windings produce a magnetic field of constant magnitude rotating at **synchronous speed** N_s = 120 f / P rpm (f = supply frequency in Hz; P = number of poles).
Examples at 50 Hz: 2 poles 3000 rpm; 4 poles 1500 rpm; 6 poles 1000 rpm; 8 poles 750 rpm.

**Three-phase induction motor**
1. **Stator**: laminated core with three-phase winding in slots. **Rotor**: (a) **squirrel cage** (bars shorted by end rings; rugged, cheap, low maintenance, the most common) or (b) **slip-ring / wound rotor** (three-phase winding with slip rings and brushes; external resistance gives high starting torque, lower starting current).
2. **Slip** s = (N_s - N) / N_s, where N = rotor speed. Rotor speed N = N_s (1 - s). Full-load slip is about 2 to 5 per cent in small to medium motors.
3. Rotor frequency f_r = s f. At start s = 1, rotor frequency equals supply frequency; at synchronous speed s = 0.
4. **Torque-slip characteristic**: starting torque is moderate, maximum (pull-out) torque occurs at the slip where rotor resistance equals rotor reactance; stable region is from this point to near-zero slip.
5. **Speed control**: changing frequency (V/f drive), changing poles, rotor resistance (slip-ring type), and supply voltage.
6. **Reversal**: interchange any two supply lines.
7. **Uses**: pumps, fans, compressors, conveyors, lathes, mills, lifts.

**Single-phase induction motors** (not self-starting; need a starting winding)
- **Split-phase**, **capacitor-start**, **capacitor-start capacitor-run**, **permanent split capacitor (PSC)**, **shaded-pole**. Used in fans, refrigerators, washing machines, pumps, small tools.
- Capacitor-start has high starting torque and a centrifugal switch to cut out the starting winding; the PSC motor (ceiling fan) has low starting torque.

**Synchronous motor**
1. Stator as for induction machine; rotor has DC-excited poles (or permanent magnets).
2. **Not self-starting**: started as an induction motor using damper (amortisseur) windings, then DC field applied.
3. Runs at constant speed N = N_s regardless of load; speed is unchanged until it loses synchronism (pull-out).
4. **Power factor can be varied by field excitation**: over-excited gives leading power factor; hence "synchronous condenser" for power-factor correction.
5. Uses: large constant-speed drives (compressors, mills), power-factor improvement.

**Worked example 1.** A 4-pole, 50 Hz induction motor runs at 1440 rpm. Find slip and rotor frequency.
N_s = 120 × 50 / 4 = 1500 rpm. s = (1500 - 1440)/1500 = 0.04 = 4 %. f_r = s f = 0.04 × 50 = 2 Hz.

**Worked example 2.** Output power from a 3-phase motor with line voltage 415 V, line current 10 A, power factor 0.8, efficiency 85 %.
Input = √3 V_L I_L cos φ = 1.732 × 415 × 10 × 0.8 = 5750 W. Output = 0.85 × 5750 = 4888 W = 4.89 kW (about 6.5 hp).

**Common errors**
- Using N_s = 60 f / P (that is for pole pairs).
- Reporting slip as a speed rather than a fraction.
- Trying to start a synchronous motor by connecting it directly to the supply with DC applied.
- Reversing a single-phase motor by interchanging supply lines (it does not reverse; swap the starting-winding connections).
- Mixing line and phase quantities in three-phase power.

> **🧠 Mnemonic — Types of single-phase induction motors**
> **"Some Capacitors Create Plenty of Shade" - Split-phase, Capacitor-start, Cap-start Cap-run, PSC, Shaded-pole**
> S — split-phase
> C — capacitor-start
> C — capacitor-start capacitor-run
> P — permanent split capacitor
> S — shaded-pole
> *Why it sticks:* the sentence ends in "shade" for the shaded-pole motor used in small fans.

> **🧠 Mnemonic — Synchronous speed**
> **"120 F over P"**
> N_s = 120 f / P
> 50 Hz: 2-pole 3000, 4-pole 1500, 6-pole 1000
> *Why it sticks:* 3000 ÷ pairs of poles: 3000, 1500, 1000, 750 (divide by 1, 2, 3, 4).

### 1.4 Starters and control gear

**Definition.** A **starter** limits the large starting current of a motor and gives a safe, controlled start. **Control gear** includes the switches, contactors, relays, fuses and protection devices that start, stop, protect and control electrical equipment.

**Key facts**
1. **DC motor starters**: 
   - **Three-point starter**: three terminals L (line), A (armature), F (field); has a no-volt release coil (holds the handle when supply is on, releases it on supply failure) and overload release. Used with shunt and compound motors. A weakness: the no-volt coil is in series with the field circuit; weakening the field for speed control can release the handle.
   - **Four-point starter**: the no-volt coil is connected across the supply by a separate fourth terminal, so field weakening does not affect it.
2. **Induction motor starters**: 
   - **Direct-on-line (DOL)**: connects the full voltage; starting current about 5 to 7 times the full-load current; suitable for small motors (typically up to about 5 hp / 3.7 kW).
   - **Star-delta starter**: starts with stator windings in star (phase voltage = line voltage / √3), then switches to delta for running. Starting current and starting torque reduce to one-third of the DOL values. Needs a motor whose six terminals are brought out and which runs in delta.
   - **Autotransformer starter**: reduced voltage by taps (typically 50 %, 65 %, 80 %).
   - **Rotor resistance starter** for slip-ring motors.
   - **Soft starter and VFD** (variable frequency drive): electronic control of voltage/frequency for smooth starting and speed control.
3. **Protection devices**: 
   - **Fuse** (rewireable, cartridge, HRC). 
   - **MCB** (miniature circuit breaker, thermal-magnetic), **MCCB**, **ELCB / RCCB** (residual current device; trips on earth-leakage), 
   - **Overload relay** (thermal bimetal) and **single-phasing preventer**.
   - **No-volt coil** / under-voltage release.
4. **Contactor**: electromagnetically operated switch for frequent switching of power circuits. A **relay** switches the control circuit or protective function. **Push buttons** START (normally open, green) and STOP (normally closed, red).
5. **DOL control circuit (basic)**: START button in parallel with an auxiliary "hold-in" contact of the contactor; STOP button (NC) in series; overload relay NC contact in series with the coil. Pressing START energises the coil; the auxiliary contact seals it in; STOP or overload trips it.
6. **Reversing** by two contactors interchanging two phases, with mechanical and electrical interlock so both cannot close together.
7. **Earthing** of all metal frames: protects people from shock and gives fault current a path so that the fuse or MCB operates.

**Rules**
- Choose protection according to the motor full-load current and the starting duty; fuses must tolerate the starting inrush without blowing.
- Earth every frame.

**Worked example.** A motor has DOL starting current 6 × I_FL with I_FL = 15 A. Find the star-delta starting current.
DOL I_start = 6 × 15 = 90 A. In star-delta, line current at start = I_DOL / 3 = 30 A (and starting torque is also one-third).

**Common errors**
- Applying star-delta starting to a motor wound for star running.
- Holding the three-point starter handle by hand against the spring.
- Moving a starter handle quickly from OFF to RUN (arcing; let the resistance cut out step by step).
- Wiring the stop button in parallel instead of in series.
- Choosing a fuse by the starting current rather than the full-load current with proper delay.

> **🧠 Mnemonic — Three-point starter terminals**
> **"L A F — Line, Armature, Field"**
> L — line (supply)
> A — armature
> F — field
> *Why it sticks:* "LAF" - laugh when it works.

> **🧠 Mnemonic — Motor starter types**
> **"Dull Students Always Read Slowly" - DOL, Star-delta, Autotransformer, Rotor resistance, Soft starter**
> D — DOL
> S — star-delta
> A — autotransformer
> R — rotor resistance
> S — soft starter
> *Why it sticks:* in order of rising cost and smoothness.

> **🧠 Mnemonic — Protection devices**
> **"Fuses MCBs Earth Overloads" - FMEO, "Fuses, MCB, ELCB, Overload relay"**
> Fuse — short-circuit
> MCB — overload and short-circuit
> ELCB/RCCB — earth leakage
> Overload relay — motor overload
> *Why it sticks:* a chant for the four guards in the order from simplest to most specialised.

### 1.5 Domestic appliances — fans, motors, heating appliances, refrigeration and air conditioning

**Definition.** **Domestic appliances** are electrical devices used in the home; they convert electricity into motion, heat or cooling.

**Fans and small motors**
1. **Ceiling fan**: single-phase **capacitor-run** induction motor (permanent split capacitor; external rotor design). Speed regulator: resistive, inductive (choke) or electronic (triac, phase-angle control). The capacitor (typically about 2.2 to 2.5 µF) gives the phase shift for starting.
2. **Table and pedestal fans**: capacitor or shaded-pole motors; oscillating gear.
3. **Exhaust fan**: capacitor motor in a frame.
4. **Mixer-grinder, vacuum cleaner, drill machine**: **universal motor** (series wound, works on AC and DC; high speed; brushes and commutator, so sparks and brush wear).
5. **Water pump (monoblock)**: single-phase capacitor-start motor with centrifugal pump.
6. **Washing machine**: capacitor motor/induction motor with timer or electronic control.
7. **Fan not starting or slow:** open or failed capacitor; hum with slow rotation implies a weak capacitor; seized bearing; winding open or shorted.

**Heating appliances**
1. **Heating element**: nichrome (nickel-chromium) wire is used because of high resistivity, high melting point and resistance to oxidation. Heat produced H = I² R t (Joule's law).
2. **Electric iron** (nichrome element between mica sheets and sole plate, bimetallic thermostat for regulation), **immersion heater**, **geyser / water heater** (with thermostat and pressure/temperature relief valve and sacrificial anode), **toaster**, **kettle**, **room heater**, **hot plate**, **induction cooktop** (works by eddy currents in the vessel base; vessel must be ferromagnetic), **microwave oven** (magnetron, 2.45 GHz).
3. **Thermostat**: bimetallic strip bends when heated and opens the contact.
4. Safety: earthed three-pin plugs; correct wire gauge for the load current.
5. Power, energy: P = V I = V²/R; energy in kWh = P (kW) × time (h); 1 unit of electricity = 1 kWh.

**Refrigeration**
1. **Vapour compression cycle** with four components: **compressor** (compresses refrigerant vapour, raising pressure and temperature), **condenser** (rejects heat, vapour becomes liquid), **expansion device** (capillary tube or expansion valve; lowers pressure and temperature), **evaporator** (absorbs heat from the cold space as the liquid boils into vapour).
2. Refrigerant circulates compressor → condenser → expansion device → evaporator → compressor.
3. Common household refrigerants: R-134a (older), R-600a (isobutane, current in many domestic refrigerators), older CFC types being phased out because they damage the ozone layer.
4. Electrical parts: hermetic compressor motor (with PTC start relay and overload protector), thermostat, defrost timer/heater (frost-free models), door switch and light, fan.
5. **Coefficient of performance** COP = refrigerating effect / work input.
6. **Common faults**: no cooling (compressor does not start, refrigerant leak, choke), overcooling (thermostat), noisy compressor, door seal leak, ice build-up.

**Air conditioning**
1. Window AC: compressor, condenser coil and fan, evaporator coil and blower, capillary, thermostat, filter. **Split AC**: indoor unit (evaporator) and outdoor unit (compressor, condenser) joined by copper pipes. **Inverter AC** varies compressor speed.
2. Air conditioning controls temperature, humidity, cleanliness and circulation. A ton of refrigeration = 3.5 kW approximately (12 000 BTU/h).
3. Maintenance: clean filters monthly, clean coils, check gas pressure, drain line, earthing and voltage stabiliser.

**Worked example 1.** Cost of running a 1500 W immersion heater for 2 hours a day for 30 days at ₹6 per unit.
Energy = 1.5 kW × 2 h × 30 = 90 kWh. Cost = 90 × 6 = ₹540.

**Worked example 2.** Element resistance of a 230 V, 1000 W heater and current drawn.
R = V²/P = 230² / 1000 = 52 900 / 1000 = 52.9 Ω. I = P/V = 1000/230 = 4.35 A.

**Worked example 3.** A refrigerator removes 600 W of heat from the cold space, with a compressor input of 200 W. COP = 600/200 = 3.

**Common errors**
- Using a rewirable fuse of excessive rating, so the appliance is unprotected.
- Replacing a capacitor with a different microfarad value.
- Taking the heating element resistance when cold as the current-limiting value (resistance of nichrome rises slightly when hot).
- Running the compressor repeatedly without waiting for pressure equalisation (about three to five minutes).
- Forgetting the earth connection on metallic appliances such as irons and geysers.

> **🧠 Mnemonic — Refrigeration cycle order**
> **"Cool Cats Eat Elephants" - Compressor, Condenser, Expansion, Evaporator**
> C — compressor (high P, high T vapour)
> C — condenser (vapour to liquid)
> E — expansion device (pressure drop)
> E — evaporator (liquid to vapour; cooling)
> *Why it sticks:* a silly sentence with the right order; a "cycle" repeats.

> **🧠 Mnemonic — Motors in appliances**
> **"Fan = Capacitor, Mixer = Universal, Pump = Capacitor-start"**
> Ceiling fan — permanent capacitor motor
> Mixer/vacuum — universal motor
> Water pump — capacitor-start motor
> *Why it sticks:* the appliance and its motor type are paired in one line.

> **🧠 Mnemonic — Why nichrome for heating elements**
> **"HOT: High resistivity, Oxidation-resistant, Thermal (high melting) point"**
> H — high resistivity
> O — oxidation resistance
> T — high melting temperature
> *Why it sticks:* the word HOT is the job.

### 1.6 Installation, fault diagnosis and repair

**Definition.** **Installation** is the fixing and connecting of machines and appliances in a safe and correct way; **fault diagnosis** is the systematic finding of the cause of a failure; **repair** is restoring the equipment to working order, including rewinding if needed.

**Installation checks**
1. Select the correct location (ventilated, dry, accessible), foundation and alignment.
2. Wiring: correct cable size for current (voltage drop limited), proper termination, colour code (in India: red/yellow/blue for phases R-Y-B, black for neutral; green or green-yellow for earth, as in the current practice; older installations may differ).
3. Earthing: all metal bodies; earth resistance measured; check continuity.
4. Protection: correct fuse/MCB rating; RCCB for socket circuits.
5. **Insulation resistance test** with a megger (insulation tester): between windings and body and between windings. Commonly taught minimum: at least 1 MΩ per kV of rated voltage plus 1 MΩ (that is, 1 MΩ for low-voltage machines in many workshop guides); follow the standard applicable.
6. Check direction of rotation (swap two lines in three-phase) and run on no load before loading.

**Test instruments**: multimeter (voltage, current, resistance, continuity), clamp meter (current without breaking the circuit), megger, tachometer, wattmeter, test lamp, phase sequence tester, earth tester.

**Systematic fault finding**
1. Observe and gather symptoms (what, when, how long).
2. Check the supply and fuses.
3. Visual and smell inspection (burnt smell, loose connection, overheating, damaged insulation).
4. Isolate the circuit and test with a meter section by section (half-split method).
5. Replace or repair the faulty part, test, document.

**Common faults in motors**
- **Does not start**: no supply, blown fuse, open winding, jammed bearing, failed starter or capacitor.
- **Single-phasing** (three-phase motor hums and does not start, or runs hot): one phase lost.
- **Overheating**: overload, low voltage, poor ventilation, bearing wear, shorted turns.
- **Excess noise/vibration**: bearing fault, unbalance, misalignment, loose base.
- **Winding faults**: open circuit (infinite ohms), short circuit between turns (low resistance and overheating), earth fault (low insulation resistance to frame).

**Rewinding basics (outline)**: record the winding data (turns per coil, wire gauge, coil pitch, connection, slot count) before stripping; make new coils; insulate slots (slot liner); insert, wedge, connect, varnish and bake; test.

**Safety**: isolate, lock out and tag out; test before touching; discharge capacitors; one hand rule near live work; use insulated tools; do not work alone on high voltage.

**Worked example.** A 3-phase motor hums but won't start and the supply fuse of the Y-phase is blown. Diagnose.
Step 1: Hum indicates the motor is energised but cannot produce a rotating field: single-phasing.
Step 2: A blown fuse in one phase confirms it. Replace with a correct rating fuse after finding why it blew.
Step 3: Check the winding resistance of all three phases (should be equal) and insulation to earth with the megger before reconnecting.
Step 4: Restart and measure the current in each phase with a clamp meter; all three should be nearly equal.

**Common errors**
- Replacing a fuse repeatedly without finding the cause.
- Working before isolating and locking out.
- Using an ammeter in parallel (it is series) or a voltmeter in series.
- Testing insulation resistance with the electronics still connected.
- Not noting winding data before stripping a burnt winding.

> **🧠 Mnemonic — Fault finding steps**
> **"Some Very Intelligent Technicians Repair Quickly" - Symptoms, Visual check, Isolate, Test, Repair, Quality check**
> S — symptoms gathered
> V — visual and smell inspection
> I — isolate the circuit
> T — test with the meter
> R — repair or replace
> Q — quality-check and run
> *Why it sticks:* the sentence is a flow chart of a good technician's day.

> **🧠 Mnemonic — Motor not starting: quick causes**
> **"S-F-C-B-W": Supply, Fuse, Capacitor/starter, Bearing, Winding**
> S — supply missing
> F — fuse blown
> C — capacitor or starter faulty
> B — bearing jammed
> W — winding open
> *Why it sticks:* check from the plug backwards to the winding, cheapest first.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Parts of a DC machine | Y Pole Field Arm Comm Brush | Yoke, Poles, Field, Armature, Commutator, Brushes |
| 2 | DC motor uses | Shunt = Steady; Series = Strong start; Compound = Combination | constant speed; high torque; both |
| 3 | Transformer EMF and ratio | 4.44 f Phi N; V follows Turns, I inverted | E = 4.44fΦN; V2/V1 = N2/N1; I2/I1 = N1/N2 |
| 4 | Transformer losses | Iron Is Constant, Copper Changes | core loss constant; copper loss varies with load squared |
| 5 | Single-phase induction motors | Some Capacitors Create Plenty of Shade | split-phase, cap-start, cap-start cap-run, PSC, shaded-pole |
| 6 | Synchronous speed | 120 F over P | Ns = 120f/P |
| 7 | Three-point starter terminals | L A F | Line, Armature, Field |
| 8 | Motor starter types | Dull Students Always Read Slowly | DOL, star-delta, autotransformer, rotor resistance, soft starter |
| 9 | Protection devices | Fuses, MCB, ELCB, Overload relay | short-circuit, overload, earth leakage, motor overload |
| 10 | Refrigeration cycle | Cool Cats Eat Elephants | Compressor, Condenser, Expansion, Evaporator |
| 11 | Appliance motors | Fan = Capacitor, Mixer = Universal, Pump = Capacitor-start | motor type per appliance |
| 12 | Heating element | HOT | High resistivity, Oxidation resistance, Thermal point |
| 13 | Fault-finding steps | Some Very Intelligent Technicians Repair Quickly | Symptoms, Visual, Isolate, Test, Repair, Quality check |
| 14 | Motor not starting | S-F-C-B-W | Supply, Fuse, Capacitor/starter, Bearing, Winding |

---

## Sources
- Parent syllabus file: `01-School/Class-11/State/TN-Tamil-Nadu/TN_Class-11_Vocational.md` §3.1.
- Standard electrical machines, electrical workshop and domestic appliance texts (EMF equations, slip, starters, refrigeration cycle). Indian Standards cited generally, no clause numbers.
- Tamil Nadu Textbook Corporation Class 11 vocational trade textbook: contents page not retrieved (see Unverified note).
