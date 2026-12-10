---
notes_for: school|TN|Class-11|Vocational
board: Tamil Nadu State Board (Directorate of Government Examinations / TN Textbook Corporation)
level: Class 11 (Higher Secondary, Vocational)
subject: Electronic Equipments (Vocational trade)
textbook: Tamil Nadu Class 11 vocational trade textbook (contents page not verified)
session: 2026-27
units_covered: 1
mnemonic_count: 17
last_written: 2026-10-14
---

# Tamil Nadu Class 11 Vocational — Electronic Equipments: Complete Study Notes
*Based on the syllabus in `../TN_Class-11_Vocational.md` §3.1 · Scope: consumer electronics (audio and video systems); power supplies; communication equipment; servicing and fault-finding practice; instrumentation; maintenance schedules*

> ⚠️ Unverified — The scope list used here is a reasoned description of standard trade content, not confirmed from the Tamil Nadu textbook contents pages. No chapter numbers or weightage are asserted. Component values and frequency allocations quoted are the commonly taught figures; check the regulator's current plan and the equipment service manual before relying on them.

## How to use these notes
Six scope items, each a `###` sub-topic. The first covers the audio and video systems in one section with two headed parts. Electronic safety rule: capacitors store charge even when unplugged, so always discharge before touching. All mnemonics are collected in the Master List at the end.

---

## Unit 1 — Scope of the Class 11 course

### 1.1 Consumer electronics — audio and video systems

**Definition.** **Consumer electronics** are electronic products for everyday personal and home use: radio, television, music systems, amplifiers, speakers, DVD players, set-top boxes, mobile phones and so on. An **audio system** reproduces sound; a **video system** reproduces moving pictures with sound.

**Audio systems — the chain**
1. **Input device** (source): microphone, CD/USB/Bluetooth source, tuner (radio).
2. **Pre-amplifier**: raises the weak signal and provides tone control (bass and treble) and volume control.
3. **Power amplifier**: increases the signal power to drive the loudspeaker. Classes: class A (best linearity, low efficiency, about 25-30 per cent), class B (push-pull, efficiency up to about 78.5 per cent, crossover distortion), class AB (compromise, widely used), class D (switching, very efficient).
4. **Loudspeaker**: converts electrical energy into sound. A moving-coil (dynamic) speaker: voice coil in a magnetic field attached to a cone. Typical impedances: 4 Ω and 8 Ω. Multi-way speakers use a **woofer** (low frequencies), **mid-range** and **tweeter** (high frequencies) with a **crossover network** (filter) dividing the signal.
5. **Microphone**: converts sound to an electrical signal. Types: dynamic, condenser (capacitor) and electret (small, in phones).
6. **Audio range**: human hearing about 20 Hz to 20 kHz. Sound level is measured in decibels (dB).
7. **Equalisers and mixers**; **headphones**.
8. **Radio receivers**: AM (amplitude modulation) and FM (frequency modulation) in a **superheterodyne** receiver. Block diagram: antenna → RF amplifier → mixer (with local oscillator) → IF amplifier (intermediate frequency; 455 kHz for AM, 10.7 MHz for FM as commonly taught) → detector → audio amplifier → loudspeaker. AM broadcast band about 535 to 1605 kHz; FM broadcast band 88 to 108 MHz.
9. **Digital audio**: sampling and quantisation; CD uses 44.1 kHz sampling and 16 bit resolution.

**Video systems**
1. **Television principle**: the picture is divided into many lines and elements; a camera converts light to electrical signal; the receiver reconstructs the image by scanning.
2. **Scanning**: horizontal scanning (line by line) and vertical scanning (frame). Persistence of vision lets the eye blend frames. Analog PAL system used in India has 625 lines and 25 frames per second (50 fields per second with interlacing).
3. **Colour**: three primary colours red, green, blue (RGB). A colour picture is produced by mixing them (additive). Transmitted as luminance (brightness) plus chrominance (colour) information.
4. **Display types**: CRT (old, electron gun and phosphor screen), LCD (liquid crystal with backlight), LED-backlit LCD, OLED (self-emitting pixels), plasma (older).
5. **Receiver sections** (analog/older block diagram): tuner → IF amplifier and video detector → video amplifier → picture tube; separate sound IF → audio amplifier; sync separator → deflection circuits → high-voltage (EHT) circuit. In modern sets: a digital tuner/decoder, processor board, display driver, power supply and backlight board.
6. **Digital TV and set-top boxes**: compressed digital transmission (MPEG family), decoded in the set-top box; connections by HDMI, composite, component, antenna.
7. **Resolution**: HD 1280 × 720, Full HD 1920 × 1080, 4K 3840 × 2160 (pixels).
8. **Remote control**: infrared LED sends coded pulses (carrier about 38 kHz in most systems); the receiver module demodulates it.

**Worked example 1.** Output power from an amplifier: an amplifier delivers 10 V rms across an 8 Ω speaker. Power P = V²/R = 100/8 = 12.5 W.

**Worked example 2.** Decibel gain: the amplifier raises the input power from 0.1 W to 10 W. Gain = 10 log₁₀(P₂/P₁) = 10 log₁₀(100) = 20 dB.

**Worked example 3.** Superheterodyne tuning: for an AM station at 1000 kHz with IF = 455 kHz, the local oscillator frequency (high-side injection) is 1000 + 455 = 1455 kHz; the image frequency is 1000 + 2 × 455 = 1910 kHz.

**Common errors**
- Connecting a speaker of the wrong impedance to a power amplifier.
- Treating a decibel as a ratio of voltage when used for power (power: 10 log; voltage: 20 log).
- Confusing amplitude (AM) and frequency modulation (FM): in FM the carrier amplitude is constant.
- Putting the local oscillator below the signal and the IF added wrongly.
- Mixing up additive RGB with paint (subtractive) colours.

> **🧠 Mnemonic — Audio chain**
> **"Many People Always Love Singing" - Microphone, Pre-amp, Amplifier (power), Loudspeaker**
> M — microphone/source
> P — pre-amplifier
> A — power amplifier
> L — loudspeaker
> *Why it sticks:* the sentence ends where the sound does.

> **🧠 Mnemonic — Superheterodyne receiver stages**
> **"A Real Man In Dubai Always Laughs" - Antenna, RF amp, Mixer, IF amp, Detector, Audio amp, Loudspeaker**
> A — antenna
> R — RF amplifier
> M — mixer (and local oscillator)
> I — IF amplifier
> D — detector
> A — audio amplifier
> L — loudspeaker
> *Why it sticks:* seven words for the seven blocks of the standard block diagram.

> **🧠 Mnemonic — Primary colours of light**
> **"RGB: Red Green Blue add to White"**
> R — red; G — green; B — blue
> *Why it sticks:* the letters are printed on every screen spec.

### 1.2 Power supplies

**Definition.** A **power supply** converts the AC mains into a steady DC voltage required by electronic circuits. A **regulated** supply keeps the output constant despite changes in input or load.

**Block diagram of a linear DC supply**: mains → **transformer** (step-down and isolation) → **rectifier** (AC to pulsating DC) → **filter** (smoothing) → **regulator** (stabilisation) → load.

**Key facts**
1. **Half-wave rectifier**: one diode; conducts on one half cycle. Average (DC) output V_dc = V_m / π = 0.318 V_m. Ripple factor about 1.21. Ripple frequency = supply frequency (50 Hz). PIV (peak inverse voltage) = V_m.
2. **Full-wave centre-tap rectifier**: two diodes and a centre-tapped transformer; V_dc = 2 V_m / π = 0.637 V_m; ripple factor about 0.48; ripple frequency 100 Hz; PIV = 2 V_m.
3. **Bridge rectifier**: four diodes; no centre tap; V_dc = 0.637 V_m (less two diode drops of about 0.7 V each for silicon); PIV = V_m; ripple factor about 0.48; ripple frequency 100 Hz. Most commonly used.
4. **Efficiency** of rectification: half-wave maximum 40.6 per cent; full-wave 81.2 per cent.
5. **Filters**: **capacitor filter** (shunt capacitor, charges to peak, discharges slowly; larger capacitance and heavier load current change ripple); **inductor (choke) filter**; **LC** and **π (CLC)** filters. Ripple for a capacitor-filtered full-wave: V_r(rms) ≈ I_dc / (4√3 f C).
6. **Regulation**: **Zener diode shunt regulator** (Zener in reverse breakdown, series resistor); **IC regulators**: 78xx positive (7805 = +5 V, 7812 = +12 V), 79xx negative (7905 = -5 V). Need an input at least about 2 to 3 V higher than the output (dropout). **Adjustable regulator** LM317 (1.25 V reference, output about 1.25 to 37 V).
7. **Load regulation** = (V_no-load - V_full-load) / V_full-load × 100 per cent; **line regulation** is the change in output for input change.
8. **SMPS (switch-mode power supply)**: mains is rectified directly, chopped at high frequency (tens of kHz) by a transistor/MOSFET, passed through a small high-frequency transformer, rectified and filtered again, with feedback to control the duty cycle. Advantages: small, light, efficient (70 to 90 per cent or more); disadvantages: switching noise, more complex repair. Used in TVs, computers, chargers.
9. **UPS and inverter**: battery, charger, inverter (DC to AC) and changeover; online and offline UPS types. **Stabiliser**: keeps mains voltage in range.
10. **Safety**: after switching off, large filter capacitors and SMPS primary capacitors can hold dangerous charge; discharge through a resistor. The SMPS primary side is live at mains potential; use an isolation transformer when servicing.

**Worked example 1.** A bridge rectifier from a 12 V rms secondary: V_m = 12 × 1.414 = 16.97 V. V_dc = 0.637 × 16.97 = 10.8 V; subtracting two silicon diode drops (2 × 0.7 = 1.4 V) of the peak gives V_m(eff) = 15.57 V and V_dc ≈ 0.637 × 15.57 = 9.9 V. Each diode's PIV = V_m ≈ 17 V, so a 50 V diode (1N4007 is rated 1000 V) is safe.

**Worked example 2.** Ripple of a capacitor filter: full-wave, I_dc = 0.5 A, C = 2200 µF, f = 50 Hz.
V_r(rms) = I_dc / (4√3 f C) = 0.5 / (4 × 1.732 × 50 × 0.0022) = 0.5 / 0.762 = 0.656 V rms.

**Worked example 3.** Zener regulator: input 12 V, Zener 5.1 V, load 100 Ω. Load current = 5.1/100 = 51 mA. Choose series resistor so that total current is about 51 mA + 10 mA Zener minimum = 61 mA. R_s = (12 - 5.1)/0.061 = 113 Ω, take 120 Ω (standard value).

**Common errors**
- Using V_m = V_rms instead of 1.414 V_rms.
- Forgetting diode drops in a low-voltage supply.
- Fitting an electrolytic capacitor in reverse (it can burst).
- Inadequate heat sink for a regulator carrying high current: power dissipated = (V_in - V_out) × I.
- Working on SMPS primary without an isolation transformer.

> **🧠 Mnemonic — Linear power supply stages**
> **"Tall Rabbits Find Roads" - Transformer, Rectifier, Filter, Regulator**
> T — transformer
> R — rectifier
> F — filter
> R — regulator
> *Why it sticks:* the stages in order from the mains to the load.

> **🧠 Mnemonic — Rectifier comparison**
> **"Half = 1 diode, 0.318 Vm; Full = 2 or 4 diodes, 0.637 Vm"**
> HW: 1 diode, 50 Hz ripple, PIV Vm
> CT: 2 diodes, 100 Hz, PIV 2Vm
> Bridge: 4 diodes, 100 Hz, PIV Vm
> *Why it sticks:* full wave is double (0.637 = 2 × 0.318) and ripple frequency doubles.

> **🧠 Mnemonic — IC regulator numbers**
> **"78 Positive, 79 Negative; last two digits are volts"**
> 7805 = +5 V; 7812 = +12 V; 7905 = -5 V
> *Why it sticks:* "7-8 is straight (positive), 7-9 is flipped (negative)."

### 1.3 Communication equipment

**Definition.** **Communication** is the transfer of information from a source to a destination through a channel. **Communication equipment** includes the transmitters, receivers, antennas, telephones, mobile handsets, modems and networks used for that purpose.

**Key facts**
1. **Block diagram of a communication system**: information source → transmitter (encoding, modulation) → channel (wire, radio, optical fibre) → receiver (demodulation, decoding) → destination. **Noise** is added in the channel.
2. **Modulation**: varying a high-frequency carrier by the message signal. **AM** varies amplitude, **FM** varies frequency, **PM** varies phase. The need for modulation: practicable antenna length (antenna about a quarter-wavelength), reducing interference, allowing multiplexing.
3. **Wavelength** λ = c / f, where c = 3 × 10⁸ m/s. A quarter-wave antenna length for 100 MHz: λ = 3 m, λ/4 = 0.75 m.
4. **Radio frequency bands**: LF, MF (AM broadcast), HF (short wave), VHF (FM broadcast and TV), UHF (TV, mobile), microwaves (satellite, radar). Frequency allocation is done by national regulators.
5. **Antennas**: dipole, Yagi-Uda (rooftop TV, directional), dish (parabolic reflector for satellite), whip (vehicles and mobile phones). Gain and directivity are key properties. Transmission line: coaxial cable (75 Ω for TV, 50 Ω for radio equipment) and twin feeder.
6. **Telephone**: handset (microphone and receiver), dialling (pulse or DTMF tone), exchange, subscriber loop of two wires. Cordless phones add a base station and radio link.
7. **Mobile communication**: cellular concept; cell sites (base stations) reuse frequencies; hand-off between cells; generations 2G (digital voice), 3G, 4G (LTE), 5G. SIM card holds subscriber identity.
8. **Satellite communication**: uplink, transponder, downlink; geostationary satellite at about 36 000 km above the equator; DTH (direct-to-home) uses a dish and LNB (low-noise block converter).
9. **Optical fibre**: light guided by total internal reflection; core and cladding; very high bandwidth, immune to electromagnetic interference, low loss.
10. **Networks**: LAN, WAN, Internet, Wi-Fi (wireless LAN), Bluetooth (short range), router, modem.
11. **Analog versus digital**: digital signals resist noise, can be regenerated, compressed and encrypted.
12. **Multiplexing**: frequency division (FDM), time division (TDM), allowing many signals on one channel.

**Worked example 1.** Quarter-wave antenna for an FM station at 98 MHz: λ = 3 × 10⁸ / 98 × 10⁶ = 3.06 m; λ/4 = 0.765 m, about 77 cm.

**Worked example 2.** Number of bits per second for digital voice: sampling rate 8 kHz and 8 bits/sample give 8000 × 8 = 64 kbit/s.

**Worked example 3.** A signal is sent through a cable with 20 dB loss and an amplifier gain of 35 dB. Net gain = 35 - 20 = +15 dB.

**Common errors**
- Confusing modulation with demodulation.
- Using frequency in MHz in the λ = c/f formula without converting to Hz.
- Treating a mobile network generation as only a faster speed rather than a new technology.
- Mismatching coaxial impedance (50 Ω vs 75 Ω), causing reflections.
- Pointing a dish at the wrong satellite or with obstacles in the path.

> **🧠 Mnemonic — Communication system block diagram**
> **"Sam The Cat Rarely Drinks" - Source, Transmitter, Channel, Receiver, Destination**
> S — information source
> T — transmitter
> C — channel
> R — receiver
> D — destination
> *Why it sticks:* a five-word sentence for the five blocks.

> **🧠 Mnemonic — Radio bands low to high frequency**
> **"Large Mice Hate Very Ugly Snakes" - LF, MF, HF, VHF, UHF, SHF**
> L — LF
> M — MF (AM broadcast)
> H — HF (short wave)
> V — VHF (FM, TV)
> U — UHF (TV, mobile)
> S — SHF (microwaves, satellite)
> *Why it sticks:* letters match the band names in ascending frequency.

> **🧠 Mnemonic — Types of modulation**
> **"A-F-P: Amplitude, Frequency, Phase"**
> *Why it sticks:* alphabetical order of the three carrier properties that can be varied.

### 1.4 Servicing and fault-finding practice

**Definition.** **Servicing** is the work of maintaining, testing and repairing electronic equipment. **Fault finding** (troubleshooting) is the logical process of identifying the faulty stage and component.

**Tools and instruments**
1. Hand tools: screwdriver set, nose pliers, side cutters, tweezers, desoldering pump, soldering iron (25 to 40 W for general PCB work; temperature-controlled station is better), solder (tin-lead 60/40 or lead-free), flux, desoldering braid, magnifier, hot-air station.
2. Test equipment: **multimeter** (analog/digital), **oscilloscope** (CRO/DSO: displays waveforms, measures amplitude, frequency and phase), **function generator**, **regulated bench power supply**, **LCR meter**, **logic probe**, **signal tracer**, ESR meter for capacitors, **isolation transformer**.
3. Good soldering practice: clean iron tip tinned; heat the joint (pad and lead) not the solder; apply solder to the joint; remove the solder then the iron; a good joint is shiny, concave and smooth ("volcano" shape); a dry joint is dull, grainy or ball-shaped.
4. **ESD (electrostatic discharge) protection** for CMOS and sensitive ICs: wrist strap, anti-static mat.

**Component testing with a multimeter**
- **Resistor**: measure out of circuit; compare with the colour code value within tolerance.
- **Diode**: forward bias reads about 0.6 to 0.7 V (silicon) in diode mode; reverse reads OL (open). Shorted diode reads near 0 both ways; open reads OL both ways.
- **Transistor**: treat as two diodes (base-emitter and base-collector junctions); check beta with hFE socket if available.
- **Capacitor**: ohmmeter shows charging action and then high resistance; electrolytics checked for ESR; short or leakage is indicated by low resistance.
- **Inductor/transformer**: continuity and winding resistance.
- **Fuse**: continuity.

**Resistor colour code** (first two bands digits, third multiplier, fourth tolerance): black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9; tolerance gold ±5 per cent, silver ±10 per cent, none ±20 per cent.

**Fault finding method**
1. Interview the user; reproduce the symptom.
2. Visual inspection: burnt parts, bulged capacitors, cracked solder joints, loose connectors.
3. Check supply voltages first (most faults begin here).
4. Divide the equipment into stages; **signal injection** (starting from the output) or **signal tracing** (starting from the input) to locate the dead stage; the "half-split" method narrows quickly.
5. Measure the voltages (DC bias points) in the faulty stage and compare with the service manual.
6. Replace the faulty component with the same value and rating; check the cause (a failing part may have overstressed its neighbour).
7. Test the equipment, clean up, record the repair.

**Common fault symptoms**
- Dead set, no light: power supply fault (fuse, rectifier, filter capacitor).
- Hum in audio: filter capacitor dried out.
- No sound but picture OK: audio output stage or speaker.
- No picture but sound OK: video section/backlight.
- Intermittent fault: dry joint or loose connector.
- Distortion: biasing or output transistor.

**Worked example 1.** Resistor with bands brown, black, red, gold: digits 1 and 0, multiplier 10², tolerance 5 per cent. Value = 10 × 100 = 1000 Ω = 1 kΩ ±5 %.

**Worked example 2.** An amplifier is dead; the fuse is blown. After replacing the fuse it blows again at once. Diagnose: this indicates a short on the supply line; measure resistance across the filter capacitor and rectifier; a shorted bridge diode or output transistor is the typical cause. Remove the suspected component and test; do not keep replacing fuses with a higher rating.

**Common errors**
- Testing components in-circuit and trusting readings influenced by parallel paths.
- Replacing parts at random ("shotgun repair").
- Overheating a joint and lifting the PCB track.
- Using a bigger fuse than specified.
- Measuring without the common ground.
- Forgetting ESD protection.

> **🧠 Mnemonic — Resistor colour code**
> **"Bad Boys Race Our Young Girls But Violet Generally Wins"**
> Black 0, Brown 1, Red 2, Orange 3, Yellow 4, Green 5, Blue 6, Violet 7, Grey 8, White 9
> *Why it sticks:* the standard sentence for the colour code (B B R O Y G B V G W).

> **🧠 Mnemonic — Fault finding steps**
> **"Look, Listen, Measure, Isolate, Replace, Retest" - LLMIRR**
> L — look (visual)
> L — listen and smell
> M — measure supply and bias
> I — isolate the stage
> R — replace the part
> R — retest
> *Why it sticks:* two senses first, then instruments, then action.

> **🧠 Mnemonic — Good solder joint**
> **"Heat the joint, feed the Solder, Shiny means Sound"**
> Heat pad and lead; add solder to the joint; remove solder then iron; shiny and concave is good
> *Why it sticks:* the three S words (Solder, Shiny, Sound) are the quality test.

### 1.5 Instrumentation

**Definition.** **Instrumentation** is the science and practice of measuring, indicating, recording and controlling physical quantities (voltage, current, temperature, pressure, flow, level and so on) using electronic instruments.

**Key facts**
1. **Measuring system elements**: **sensor / transducer** (converts the physical quantity to an electrical signal) → **signal conditioning** (amplification, filtering, conversion) → **display / recorder / controller**.
2. **Characteristics**: accuracy, precision, resolution, sensitivity, range, linearity, response time, repeatability.
3. **Analog meters**: **PMMC (moving-coil) ammeter and voltmeter** — ammeter has a low-resistance shunt in parallel; voltmeter has a high series resistance (multiplier). **Ohmmeter** has an internal battery. **Multimeter** combines the three.
   - Shunt resistance R_sh = I_m R_m / (I - I_m), where I_m = full-scale meter current, R_m = meter resistance, I = total current to be measured.
   - Series (multiplier) resistance R_s = V/I_m - R_m.
4. **Digital instruments**: digital multimeter uses an analog-to-digital converter (ADC). Resolution is expressed in digits (3½ digits shows up to 1999).
5. **Cathode ray oscilloscope (CRO)**: an electron gun, deflection plates (X and Y), fluorescent screen. Time base generates a sawtooth for horizontal sweep. Used to measure amplitude, period and frequency (f = 1/T) and phase (Lissajous figures). A digital storage oscilloscope (DSO) samples and stores waveforms.
6. **Function (signal) generator**: produces sine, square and triangle waves of adjustable frequency and amplitude. **Frequency counter**, **LCR bridge**, **spectrum analyser**, **logic analyser**.
7. **Transducers**: 
   - **Temperature**: thermocouple (voltage from two metals, wide range), thermistor (NTC/PTC, resistance changes), RTD (platinum, accurate), IC sensors like LM35.
   - **Pressure**: strain gauge and piezoelectric.
   - **Light**: LDR (resistance falls in light), photodiode, phototransistor, solar cell.
   - **Displacement**: LVDT, potentiometer. **Level**: float, capacitive, ultrasonic. **Flow**: turbine, electromagnetic. **Humidity**, **proximity** (inductive, capacitive, IR).
8. **Bridge circuits**: Wheatstone bridge balanced when R₁/R₂ = R₃/R₄; used with strain gauges and RTDs.
9. **Instruments for control**: sensor → controller → actuator in a closed loop; PLC and microcontrollers in modern industrial instrumentation.
10. **Errors**: systematic (calibration, loading), random, gross (human). **Calibration** compares an instrument with a standard.

**Worked example 1 (shunt).** Convert a 1 mA, 100 Ω meter to read 100 mA full scale. R_sh = I_m R_m / (I - I_m) = 0.001 × 100 / (0.1 - 0.001) = 0.1 / 0.099 = 1.01 Ω.

**Worked example 2 (multiplier).** Convert the same meter to a 10 V voltmeter. R_s = V/I_m - R_m = 10 / 0.001 - 100 = 10 000 - 100 = 9900 Ω.

**Worked example 3 (CRO).** One cycle of a sine wave occupies 4 divisions horizontally with the time base at 2 ms/div. T = 4 × 2 = 8 ms; f = 1/T = 125 Hz. If the peak-to-peak height is 6 divisions at 0.5 V/div, V_pp = 3 V and V_m = 1.5 V, V_rms = 1.5/1.414 = 1.06 V.

**Common errors**
- Connecting an ammeter in parallel (it will draw excessive current).
- Loading the circuit with a low-resistance voltmeter.
- Forgetting the probe attenuation factor (×10 probe) when reading a CRO.
- Reading peak-to-peak as peak.
- Leaving the multimeter on the current range and then measuring voltage.

> **🧠 Mnemonic — Instrumentation chain**
> **"See Clearly, Display" - Sensor, Conditioning, Display**
> S — sensor/transducer
> C — signal conditioning
> D — display/recorder/controller
> *Why it sticks:* "See" for sensor, "Clearly" for conditioning.

> **🧠 Mnemonic — Meters in circuit**
> **"Ammeter in Series, Voltmeter in Parallel; Ammeter low, Voltmeter high"**
> Ammeter: series, very low resistance (shunt in parallel with the movement)
> Voltmeter: parallel, very high resistance (multiplier in series with the movement)
> *Why it sticks:* "AS-VP", the initials give the connection; resistance goes opposite.

> **🧠 Mnemonic — Temperature sensors**
> **"Tom Takes Rare Items" - Thermocouple, Thermistor, RTD, IC sensor**
> T — thermocouple
> T — thermistor
> R — RTD
> I — IC sensor (LM35)
> *Why it sticks:* four types, four words.

### 1.6 Maintenance schedules

**Definition.** **Maintenance** is the set of activities that keeps equipment in working condition and extends its life. A **maintenance schedule** is a planned programme stating what is to be done, how often and by whom.

**Key facts**
1. **Types of maintenance**: 
   - **Breakdown (corrective)**: repair after failure.
   - **Preventive (planned)**: scheduled inspection, cleaning, lubrication and replacement before failure.
   - **Predictive (condition-based)**: monitoring (temperature, vibration, readings) to predict failure.
   - **Routine**: daily cleaning and checks by the operator.
2. **Daily tasks**: check power cables and plugs, clean exterior and vents, check indicators, record unusual noise or smell.
3. **Weekly/monthly tasks**: dust removal from circuit boards using a soft brush or low-pressure blower, clean connectors and contacts, check fans, check battery condition, verify earthing, check cables for wear, check display brightness and speaker output, clean remote controls and replace cells.
4. **Quarterly/half-yearly**: calibration of instruments against a standard; reflow check of suspected joints; check capacitors for bulging or leakage; check heat sinks and thermal paste; tighten terminals; clean tape/optical heads in older equipment; test UPS battery backup and top up battery water (flooded types).
5. **Annual**: full inspection, insulation and earth test, firmware/software update, replacement of aged components (electrolytic capacitors, fans, batteries).
6. **Records**: logbook (equipment history card) listing date, work done, parts replaced, technician, next due date. The record shows repeated faults and helps to plan spares.
7. **Spare parts**: critical spares kept in stock (fuses, power supply modules, fans, common ICs).
8. **Environment**: keep equipment in a cool, dry, dust-free place; protect from direct sunlight, moisture and voltage surges; use a stabiliser or surge protector; maintain adequate ventilation.
9. **Safety**: switch off and unplug, discharge capacitors, follow the manual, use an anti-static mat, dispose of electronic waste (e-waste), batteries and CRTs through authorised recyclers.
10. **Reliability terms**: MTBF (mean time between failures), MTTR (mean time to repair), availability = MTBF / (MTBF + MTTR). Failure rate typically follows the "bathtub curve": early failures, a long useful life, then wear-out.

**Worked example.** Availability of a system with MTBF 900 hours and MTTR 10 hours: A = 900 / (900 + 10) = 900 / 910 = 0.989 = 98.9 per cent.

**Worked example 2.** Prepare a monthly schedule for a computer lab of 20 PCs: switch off and clean vents (week 1); check UPS battery and earthing (week 2); update antivirus and software (week 3); test all keyboards and mice and sign the log (week 4).

**Common errors**
- Cleaning with a wet cloth while powered.
- Using a vacuum cleaner with a plastic nozzle that generates static near boards.
- Skipping log entries.
- Waiting for breakdown rather than following the schedule.
- Replacing electrolytic capacitors with a lower voltage rating.

> **🧠 Mnemonic — Types of maintenance**
> **"Big Players Prefer Rehearsal" - Breakdown, Preventive, Predictive, Routine**
> B — breakdown (after failure)
> P — preventive (before failure, by schedule)
> P — predictive (by condition)
> R — routine (daily care)
> *Why it sticks:* the two P words are the ones to separate: preventive = calendar, predictive = condition.

> **🧠 Mnemonic — Maintenance log entry**
> **"Date, Work, Parts, Name, Next"**
> D — date
> W — work done
> P — parts replaced
> N — technician's name
> N — next due
> *Why it sticks:* five fields you write every time.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Audio chain | Many People Always Love Singing | Microphone, Pre-amp, Power amp, Loudspeaker |
| 2 | Superheterodyne receiver | A Real Man In Dubai Always Laughs | Antenna, RF amp, Mixer, IF amp, Detector, Audio amp, Loudspeaker |
| 3 | Primary colours of light | RGB | Red, Green, Blue |
| 4 | Linear power supply stages | Tall Rabbits Find Roads | Transformer, Rectifier, Filter, Regulator |
| 5 | Rectifier comparison | Half = 1 diode, Full = 2 or 4 | 0.318 Vm vs 0.637 Vm |
| 6 | IC regulator numbers | 78 Positive, 79 Negative | 7805 = +5 V; 7905 = -5 V |
| 7 | Communication system | Sam The Cat Rarely Drinks | Source, Transmitter, Channel, Receiver, Destination |
| 8 | Radio bands | Large Mice Hate Very Ugly Snakes | LF, MF, HF, VHF, UHF, SHF |
| 9 | Modulation types | A-F-P | Amplitude, Frequency, Phase |
| 10 | Resistor colour code | Bad Boys Race Our Young Girls But Violet Generally Wins | Black 0 to White 9 |
| 11 | Fault-finding steps | LLMIRR | Look, Listen, Measure, Isolate, Replace, Retest |
| 12 | Good solder joint | Heat the joint, feed the Solder, Shiny means Sound | soldering rule |
| 13 | Instrumentation chain | See Clearly, Display | Sensor, Conditioning, Display |
| 14 | Meters in circuit | Ammeter Series, Voltmeter Parallel | connection and resistance |
| 15 | Temperature sensors | Tom Takes Rare Items | Thermocouple, Thermistor, RTD, IC sensor |
| 16 | Types of maintenance | Big Players Prefer Rehearsal | Breakdown, Preventive, Predictive, Routine |
| 17 | Maintenance log entry | Date, Work, Parts, Name, Next | log fields |

---

## Sources
- Parent syllabus file: `01-School/Class-11/State/TN-Tamil-Nadu/TN_Class-11_Vocational.md` §3.1.
- Standard basic electronics, consumer electronics servicing, communication and instrumentation texts. No standards or regulator clause numbers quoted.
- Tamil Nadu Textbook Corporation Class 11 vocational trade textbook: contents page not retrieved (see Unverified note).
