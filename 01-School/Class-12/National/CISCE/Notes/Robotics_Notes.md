---
notes_for: school|CISCE|Class-12|Vocational
board: CISCE
level: Class 12 (ISC)
subject: Robotics (vocational skill elective)
textbook: No single prescribed textbook (CISCE); standard introductory robotics and Arduino references
session: 2026-27
mnemonic_count: 21
last_written: 2026-10-15
---

# CISCE Class 12 (ISC) — Robotics: Complete Study Notes

*Based on section 4.3 (Robotics scope) of `../CISCE_Class-12_Vocational.md` · References: standard introductory robotics and Arduino texts; CISCE publishes no single prescribed textbook for vocational subjects*

## How to use these notes
The syllabus lists four scope items for Robotics: foundations of robotics, sensors and actuators, microcontroller programming, and basic automation projects. Each is a unit below; the sub-topics under each unit are standard textbook content for that scope item. Each sub-topic has definition, key facts, rules, worked example, common errors and (where a list is involved) a mnemonic. All mnemonics are collected in the Master List at the end.

> ⚠️ Unverified — CISCE's official unit-wise breakdown for Robotics is in its syllabus PDF, which was not available. The sub-topics here are chosen to cover the four announced scope items; check them against the official document.

---

## Unit 1 — Foundations of Robotics

### 1.1 Robot: definition, history and laws

**Definition.** A **robot** is a programmable machine that can sense its environment, process information and act on the physical world, fully or partly without human intervention. **Robotics** is the branch of engineering and science that deals with the design, construction, operation and use of robots.

**Key facts**
1. The word "robot" was introduced by Karel Čapek in his 1920 play *R.U.R.* (from the Czech *robota*, meaning forced labour).
2. The word "robotics" was popularised by Isaac Asimov in his science-fiction writing.
3. The first industrial robot, Unimate, was installed in a General Motors plant in 1961.
4. Asimov's Three Laws (fiction, not engineering standards): (1) a robot may not injure a human or, through inaction, allow a human to come to harm; (2) it must obey human orders unless they conflict with the First Law; (3) it must protect its own existence unless that conflicts with the first two laws. Asimov later added a "Zeroth Law" about humanity as a whole.
5. Robotics is multidisciplinary: mechanical, electrical/electronics and computer engineering.

**Rules.** A machine is a robot when it combines the sense - think - act cycle. A remote-controlled toy with no sensing or programmed behaviour is usually not counted as a robot.

**Worked example.** Classify: (a) a washing machine, (b) a robot vacuum cleaner. (a) follows a fixed programme and senses little, so it is an automatic appliance; (b) senses walls and dirt, decides a path and drives motors, so it is a robot.

**Common errors**
- Treating Asimov's laws as real legal or engineering rules.
- Saying any automatic machine is a robot; sensing and decision-making are needed.

> **🧠 Mnemonic — Robot working cycle**
> **"SPA"**
> S — Sense (sensors)
> P — Process (controller)
> A — Act (actuators)
> *Why it sticks:* a robot is a spa for signals: they come in, get processed and go out as motion.

### 1.2 Components of a robot

**Definition.** A robot is built from a **mechanical structure**, **sensors**, **actuators**, a **controller** and a **power supply**, tied together by software.

**Key facts**
1. **Manipulator / body (mechanical structure):** links and joints forming the arm or chassis.
2. **End effector:** tool at the end of an arm (gripper, welding torch, suction cup).
3. **Sensors:** measure the environment or the robot's own state.
4. **Actuators:** motors, servos, pneumatic or hydraulic cylinders that produce motion.
5. **Controller:** the "brain", usually a microcontroller or computer.
6. **Power supply:** battery or mains through a regulator; **drive/transmission:** gears, belts, wheels.

**Rules.** Information flows sensors to controller to actuators; the controller needs a program. Motors usually need a separate driver and sometimes a separate power source from the logic circuit.

**Worked example.** For a line-following car: chassis and wheels (structure), IR sensors (sensing), Arduino (controller), two DC motors with a motor driver (actuators and drive), battery pack (power).

**Common errors**
- Powering motors directly from a microcontroller pin; pins supply only a few tens of mA.
- Forgetting the end effector when listing arm components.

> **🧠 Mnemonic — Robot components**
> **"My Strong Arm Controls Power"**
> My — Mechanical structure
> Strong — Sensors
> Arm — Actuators
> Controls — Controller
> Power — Power supply
> *Why it sticks:* picture a strong arm that controls power tools.

### 1.3 Types and classification of robots

**Definition.** Robots are classified by **structure**, **application**, **mobility** and **degree of autonomy**.

**Key facts**
1. By mobility: **fixed (stationary)** such as an industrial arm; **mobile** (wheeled, legged, tracked, flying, underwater).
2. By structure: **articulated** (rotary joints), **Cartesian** (three linear axes X, Y, Z), **cylindrical**, **spherical/polar**, **SCARA** (selective compliance articulated robot arm, for assembly), **delta** (parallel, fast pick-and-place), **humanoid**.
3. By autonomy: **teleoperated** (human controls), **semi-autonomous**, **fully autonomous**.
4. By use: industrial, service (cleaning, delivery), medical (surgical), military, space, educational, agricultural.
5. A **cobot** is a collaborative robot designed to work safely beside humans.

**Rules.** Select the type from the task: repeated heavy work in a fixed cell suits a fixed arm; moving around a space needs a mobile robot.

**Worked example.** A robot picks bottles from a conveyor at high speed: choose a delta robot because its light parallel arms give speed; a Cartesian robot would be slower but more precise for CNC-like moves.

**Common errors**
- Confusing a drone (aerial mobile robot) with a fixed robot.
- Describing "autonomous" as "remote-controlled".

> **🧠 Mnemonic — Industrial arm configurations**
> **"CCS-ASD"**
> C — Cartesian
> C — Cylindrical
> S — Spherical
> A — Articulated
> S — SCARA
> D — Delta
> *Why it sticks:* read it as "CCS" (a club) plus "ASD" in order of rising joint complexity.

### 1.4 Degrees of freedom, joints and kinematics basics

**Definition.** **Degrees of freedom (DOF)** is the number of independent movements a mechanism can make. A free rigid body in space has **6 DOF**: three translations (x, y, z) and three rotations (roll, pitch, yaw).

**Key facts**
1. Joint types: **revolute** (rotation, 1 DOF), **prismatic** (sliding, 1 DOF), spherical (3 DOF), cylindrical (2 DOF).
2. To place an end effector at any position and orientation in 3D space, a robot needs at least 6 DOF.
3. **Workspace** is the volume the end effector can reach.
4. **Forward kinematics** finds the end-effector position from the joint values; **inverse kinematics** finds the joint values needed for a desired position.
5. **Payload** is the maximum load carried; **accuracy** is closeness to the target; **repeatability** is the ability to return to the same point.

**Rules.** For a planar 2-link arm with link lengths L1, L2 and joint angles θ1, θ2 (θ2 measured relative to link 1): x = L1 cos θ1 + L2 cos(θ1 + θ2); y = L1 sin θ1 + L2 sin(θ1 + θ2).

**Worked example.** L1 = 10 cm, L2 = 10 cm, θ1 = 90°, θ2 = 0°. x = 10 cos 90° + 10 cos 90° = 0; y = 10 + 10 = 20 cm. The arm points straight up with tip at (0, 20).

**Common errors**
- Mixing up repeatability and accuracy; a robot can repeat a wrong point very precisely.
- Counting a gripper open/close as one of the 6 arm DOF (it is usually listed separately).

> **🧠 Mnemonic — Six degrees of freedom**
> **"X Y Z, Roll Pitch Yaw"**
> X, Y, Z — three translations
> Roll, Pitch, Yaw — three rotations
> *Why it sticks:* the first three are straight lines, the last three are what a ship or aircraft does.

### 1.5 Applications, advantages and safety of robots

**Definition.** Robot **applications** are the tasks robots perform; **robot safety** is the set of practices that prevent injury and damage when humans work near robots.

**Key facts**
1. Applications: welding, painting, assembly, packaging, warehouse logistics, surgery assistance, space exploration, agriculture, domestic cleaning.
2. Advantages: speed, consistency, tireless operation, work in dangerous environments (the "dull, dirty, dangerous" jobs).
3. Limitations: high cost, limited adaptability, need for programming and maintenance, job displacement concerns.
4. Safety measures: emergency-stop button, guarded work cell, speed limits, light curtains, proximity sensors, power isolation before maintenance.
5. Electrical safety for students: disconnect power before wiring, avoid short circuits, check battery polarity.

**Rules.** Never enter a robot's work envelope while it is powered; use lock-out of the power source for repairs.

**Worked example.** A school robot arm kit: place it on a table with a clear radius larger than its reach, fit an emergency switch in the battery line, and test at low speed first.

**Common errors**
- Reaching in to adjust a robot while it is "paused" but still powered.
- Assuming robots will replace all human work; they also create jobs in design and maintenance.

> **🧠 Mnemonic — Jobs suited to robots**
> **"3 Ds"**
> D — Dull
> D — Dirty
> D — Dangerous
> *Why it sticks:* hand the three Ds to the machine and keep the thinking for people.

---

## Unit 2 — Sensors and Actuators

### 2.1 Sensors: definition, characteristics and classification

**Definition.** A **sensor** is a device that detects a physical quantity (light, distance, temperature, force) and converts it into an electrical signal. A **transducer** converts one form of energy into another; a sensor is an input transducer.

**Key facts**
1. **Analog sensors** give a continuously varying voltage; **digital sensors** give discrete high/low or a coded value.
2. **Active sensors** emit energy and measure the return (ultrasonic, IR proximity); **passive sensors** only receive (LDR, thermistor).
3. Characteristics: **range**, **resolution**, **sensitivity**, **accuracy**, **precision**, **response time**, **linearity**.
4. **Proprioceptive** sensors measure internal state (encoders, gyroscope); **exteroceptive** sensors measure the outside world (distance, light, sound).
5. Noise and drift mean readings should be averaged or filtered.

**Rules.** Match sensor output to the controller input: Arduino Uno analog pins read 0-5 V as 0-1023 (10-bit ADC). Voltage per step = 5/1023 ≈ 4.89 mV.

**Worked example.** A sensor outputs 2.5 V; ADC reading = 2.5/5 × 1023 ≈ 512.

**Common errors**
- Calling an LDR "digital"; it is a variable resistor giving an analog signal (via a voltage divider).
- Mixing up resolution (smallest detectable change) with accuracy (closeness to true value).

> **🧠 Mnemonic — Sensor characteristics**
> **"Really Smart Robots Respond Accurately"**
> Really — Range
> Smart — Sensitivity
> Robots — Resolution
> Respond — Response time
> Accurately — Accuracy
> *Why it sticks:* a smart robot responds accurately within its range.

### 2.2 Common robotic sensors

**Definition.** Common robot sensors include light, proximity, distance, temperature, touch/force, motion and inertial sensors.

**Key facts**
1. **LDR (light dependent resistor):** resistance falls as light increases; used in a voltage divider.
2. **IR sensor:** an IR LED and photodiode; reflected IR detects objects or black/white lines (black surfaces absorb IR, white reflect).
3. **Ultrasonic sensor (HC-SR04):** emits a 40 kHz pulse; distance = (time of echo × speed of sound) / 2; range about 2 cm to 400 cm; speed of sound ≈ 343 m/s at 20 °C (about 0.034 cm/µs).
4. **Temperature sensors:** thermistor, LM35 (10 mV per °C analog), DHT11 (digital temperature and humidity).
5. **PIR sensor:** detects infrared change from moving warm bodies.
6. **Touch / limit switch / bump switch:** digital contact sensing; **force/pressure sensors** (FSR) are analog.
7. **Accelerometer** measures acceleration; **gyroscope** measures angular velocity; together an IMU (e.g. MPU6050). **Encoders** count wheel rotations. **Compass** gives heading.

**Rules.** Ultrasonic distance (cm) = duration (µs) × 0.034 / 2. LM35 temperature (°C) = voltage (mV) / 10.

**Worked example.** An echo pulse lasts 1000 µs. Distance = 1000 × 0.034 / 2 = 17 cm. An LM35 reads 0.27 V = 270 mV, so temperature = 27 °C.

**Common errors**
- Forgetting to divide by 2 for the round trip in ultrasonic ranging.
- Using IR sensors in bright sunlight, which swamps the signal.

> **🧠 Mnemonic — Ultrasonic distance steps**
> **"Trigger, Time, Halve"**
> Trigger — send a 10 µs trigger pulse
> Time — measure the echo pulse width
> Halve — divide the distance by two (to and fro)
> *Why it sticks:* three beats, the last one is the commonly forgotten one.

### 2.3 Actuators: DC motors and motor drivers

**Definition.** An **actuator** converts electrical (or fluid) energy into mechanical motion. A **DC motor** rotates continuously when DC voltage is applied; its speed depends on voltage and direction on polarity.

**Key facts**
1. Microcontroller pins cannot drive motors directly; a **motor driver** (transistor, relay, **L293D** or **L298N H-bridge**) supplies the current.
2. An **H-bridge** uses four switches to reverse current through the motor, giving forward, reverse, brake and stop.
3. **PWM (pulse-width modulation)** controls speed: rapid on/off switching, the average voltage = duty cycle × supply voltage.
4. **Gear motors** trade speed for torque; **flyback (freewheel) diodes** protect against back-EMF spikes (built into L293D/L298N boards).
5. Differential drive: two driven wheels turn the robot by running at different speeds or in opposite directions.

**Rules.** Average voltage = (duty cycle %) × Vsupply. On Arduino, analogWrite(pin, 0-255); duty = value/255.

**Worked example.** analogWrite(9, 128) on a 5 V PWM pin: duty = 128/255 ≈ 50%, average ≈ 2.5 V. For a 9 V motor supply through a driver at 50% duty: average 4.5 V.

**Common errors**
- Not sharing the ground between the Arduino and the motor supply.
- Using analogWrite on a non-PWM pin; only PWM pins (marked ~) support it.

> **🧠 Mnemonic — H-bridge logic (L293D input pair)**
> **"Same Stops, Different Goes"**
> Same — both inputs the same (HIGH/HIGH or LOW/LOW) stops/brakes the motor
> Different — inputs different gives rotation, direction set by which is HIGH
> *Why it sticks:* equal pushes cancel; unequal pushes move it.

### 2.4 Servo motors

**Definition.** A **servo motor** is a motor with built-in gearbox, position feedback (a potentiometer) and control circuit, giving angular position control to a commanded angle.

**Key facts**
1. Typical hobby servo (SG90/MG995): about 0-180° rotation, three wires: signal (orange/yellow), power 5 V (red), ground (brown/black).
2. Controlled by a PWM signal with a period of about 20 ms (50 Hz); pulse width about 1 ms ≈ 0°, 1.5 ms ≈ 90°, 2 ms ≈ 180° (typical values; check the datasheet).
3. Uses a closed-loop feedback internally.
4. Continuous-rotation servos control speed and direction, not angle.
5. Applications: robot arms, grippers, steering, pan-tilt camera mounts.

**Rules.** Arduino Servo library: attach(pin), write(angle 0-180).

**Worked example.** To sweep a servo from 0° to 180°: loop angle from 0 to 180 calling myServo.write(angle) with a 15 ms delay per step.

**Common errors**
- Drawing servo current from the Arduino 5 V pin for large servos; use an external supply with common ground.
- Commanding past the mechanical limits, which stalls and heats the servo.

> **🧠 Mnemonic — Servo pulse widths**
> **"1-1.5-2 = 0-90-180"**
> 1 ms — 0 degrees
> 1.5 ms — 90 degrees
> 2 ms — 180 degrees
> *Why it sticks:* pulse width climbs by half a millisecond for each 90 degrees.

### 2.5 Stepper motors and other actuators

**Definition.** A **stepper motor** rotates in fixed angular **steps** under a sequence of pulses, giving precise open-loop position control without feedback.

**Key facts**
1. Common step angle 1.8° gives 200 steps per revolution; the geared 28BYJ-48 unit needs about 2048 full steps per revolution (4096 half-steps).
2. Needs a driver (ULN2003, A4988, DRV8825).
3. Speed depends on the pulse rate; holding torque keeps position when powered.
4. **Relay:** an electromagnetic switch to control high-power or AC loads. **Solenoid:** a coil that pushes or pulls a rod. **Pneumatic/hydraulic cylinders:** use air/fluid pressure for strong linear force. **Buzzer, LED, display** are indicator outputs.
5. Comparison: DC motor (simple, continuous, no position), servo (angle control, limited range), stepper (accurate steps, can lose steps if overloaded).

**Rules.** Steps needed = angle / step angle. Steps per second = RPM × steps per rev / 60.

**Worked example.** To turn a 1.8° stepper through 90°: 90 / 1.8 = 50 steps.

**Common errors**
- Driving a stepper directly from pins.
- Expecting a stepper to give torque at very high speed; torque falls with speed.

> **🧠 Mnemonic — Which motor?**
> **"DC Spins, Servo Seeks, Stepper Steps"**
> DC — spins continuously (speed)
> Servo — seeks a given angle
> Stepper — moves in precise steps
> *Why it sticks:* each verb names the job of the motor.

---

## Unit 3 — Microcontroller Programming

### 3.1 Microcontroller and the Arduino Uno board

**Definition.** A **microcontroller** is a single integrated circuit containing a processor, memory and programmable input/output pins. **Arduino Uno** is an open-source development board built around the ATmega328P microcontroller.

**Key facts**
1. Microprocessor: CPU only, needs external memory and I/O; microcontroller: CPU + RAM + flash + I/O on one chip.
2. Arduino Uno: ATmega328P, 5 V logic, 16 MHz clock, 14 digital pins (D0-D13), 6 PWM pins (3, 5, 6, 9, 10, 11), 6 analog inputs (A0-A5), 32 KB flash, 2 KB SRAM, 1 KB EEPROM.
3. Programs are called **sketches**, written in C/C++ in the Arduino IDE and uploaded by USB.
4. Each pin supplies at most about 20 mA recommended (40 mA absolute maximum).
5. Other boards: Arduino Nano/Mega, ESP32, Raspberry Pi Pico, Raspberry Pi (a computer, not a microcontroller).

**Rules.** Pins D0 and D1 are used for serial (USB) communication; avoid them if Serial is used.

**Worked example.** A sensor and an LED need 1 analog input and 1 digital output: use A0 and D13; no conflict with serial.

**Common errors**
- Calling the Raspberry Pi a microcontroller; it is a single-board computer.
- Exceeding pin current limits by driving motors directly.

> **🧠 Mnemonic — What is inside a microcontroller**
> **"CRIB"**
> C — CPU
> R — RAM
> I — I/O pins
> B — Built-in flash (program memory)
> *Why it sticks:* a baby's crib holds everything in one small box.

### 3.2 Structure of an Arduino sketch

**Definition.** A sketch has two required functions: **setup()**, run once at start, and **loop()**, run repeatedly forever.

**Key facts**
1. Declare variables and constants (const int, #define) above setup().
2. In setup(): set pin modes with pinMode(pin, INPUT/OUTPUT/INPUT_PULLUP) and start Serial.
3. In loop(): read inputs, decide, write outputs.
4. Statements end with a semicolon; blocks use braces; comments use // or /* */.
5. Data types: int (16-bit on Uno, -32768 to 32767), long, float, byte, boolean, char; unsigned long for millis().

**Rules.** Case matters: HIGH, LOW, OUTPUT are constants; digitalWrite is not DigitalWrite.

**Worked example (blink).**
```
const int led = 13;
void setup() { pinMode(led, OUTPUT); }
void loop() {
  digitalWrite(led, HIGH); delay(1000);
  digitalWrite(led, LOW);  delay(1000);
}
```
The LED stays on 1 s and off 1 s, repeating.

**Common errors**
- Missing semicolons or braces, giving compile errors.
- Forgetting pinMode so the pin does not drive properly.

> **🧠 Mnemonic — Sketch skeleton**
> **"Set once, Loop forever"**
> Set — setup() runs once
> Loop — loop() repeats endlessly
> *Why it sticks:* a rhyme with the two-part structure.

### 3.3 Digital and analog input/output

**Definition.** **Digital I/O** reads or writes HIGH (5 V) or LOW (0 V); **analog input** reads a voltage as 0-1023; **analog output (PWM)** writes 0-255.

**Key facts**
1. digitalRead(pin) returns HIGH or LOW; digitalWrite(pin, value) sets the output.
2. analogRead(A0) returns 0-1023; analogWrite(pin, 0-255) on a ~ pin.
3. Push buttons need a **pull-up or pull-down resistor** to avoid a floating input; INPUT_PULLUP uses the internal pull-up (button pressed reads LOW).
4. An LED needs a series resistor: R = (Vsupply − Vf) / I.
5. map(value, fromLow, fromHigh, toLow, toHigh) rescales a range.

**Rules.** LED resistor: with 5 V supply, Vf = 2 V and I = 10 mA, R = (5 − 2)/0.010 = 300 Ω (use the next standard value, 330 Ω).

**Worked example.** Potentiometer on A0 controlling LED brightness on pin 9:
```
void loop() {
  int v = analogRead(A0);         // 0-1023
  int b = map(v, 0, 1023, 0, 255);
  analogWrite(9, b);
}
```
At v = 512, b = 127 (about 50% brightness).

**Common errors**
- Leaving an input floating, which gives random readings.
- Writing analogWrite(pin, 1023); the maximum is 255.

> **🧠 Mnemonic — Value ranges**
> **"Read 1023, Write 255"**
> Read — analogRead gives 0 to 1023
> Write — analogWrite takes 0 to 255
> *Why it sticks:* the bigger number is for reading, the smaller for writing.

### 3.4 Control structures and functions

**Definition.** **Control structures** decide which instructions run (selection) or repeat (iteration); a **function** is a named reusable block of code.

**Key facts**
1. Selection: if, else if, else, switch-case.
2. Iteration: for, while, do-while.
3. Relational operators: ==, !=, <, >, <=, >=; logical: && (and), || (or), ! (not). Common bug: = (assign) vs == (compare).
4. Functions: return-type name(parameters) { ... }; void means no return value.
5. **Non-blocking timing:** millis() returns ms since start, letting the program do other things instead of delay().

**Rules.** Debounce a button by ignoring changes for about 20-50 ms.

**Worked example.** Obstacle alert with a function:
```
void alert(int d) {
  if (d < 20) digitalWrite(8, HIGH);   // buzzer on
  else        digitalWrite(8, LOW);
}
```
alert(15) switches the buzzer on; alert(40) leaves it off.

**Common errors**
- Writing if (x = 5) instead of if (x == 5).
- Using long delay() calls that freeze sensor reading.

> **🧠 Mnemonic — Loop types**
> **"For Counts, While Waits"**
> For — known number of repeats
> While — repeat until a condition changes
> *Why it sticks:* counting versus waiting.

### 3.5 Serial communication and libraries

**Definition.** **Serial communication** sends data one bit at a time; Arduino uses it to talk to the computer through the Serial Monitor. A **library** is pre-written code for a device.

**Key facts**
1. Serial.begin(9600) in setup(); Serial.print / println to send; Serial.read to receive. The baud rate must match the monitor.
2. Servo library: Servo s; s.attach(9); s.write(angle).
3. Other protocols: I2C (two wires, SDA/SCL), SPI (four wires), UART; Bluetooth (HC-05) and Wi-Fi modules for wireless control.
4. Include libraries with #include <Servo.h>.
5. An **interrupt** responds immediately to an event (attachInterrupt on pins 2 and 3 of the Uno).

**Rules.** Use Serial output to debug sensor values before using them in decisions.

**Worked example.** Ultrasonic reading:
```
long t, d;
digitalWrite(trig, LOW); delayMicroseconds(2);
digitalWrite(trig, HIGH); delayMicroseconds(10);
digitalWrite(trig, LOW);
t = pulseIn(echo, HIGH);   // microseconds
d = t * 0.034 / 2;         // cm
Serial.println(d);
```
For t = 1000 µs, d = 17 cm.

**Common errors**
- Baud rate mismatch giving garbled text.
- Forgetting #include for the library.

> **🧠 Mnemonic — Serial checklist**
> **"Begin, Print, Match"**
> Begin — Serial.begin() in setup
> Print — Serial.println() to show data
> Match — monitor baud rate equals code
> *Why it sticks:* three actions that fix most serial problems.

### 3.6 PID control basics

**Definition.** **PID control** is a feedback method where the controller output is computed from the **error** (setpoint minus measured value) using Proportional, Integral and Derivative terms.

**Key facts**
1. **P** reacts to the present error; **I** accumulates past error to remove steady-state offset; **D** reacts to the rate of change of error to reduce overshoot.
2. Too high Kp causes oscillation; too high Ki causes overshoot and windup; D amplifies noise.
3. An **open-loop** system has no feedback; a **closed-loop** system measures output and corrects.
4. Tuning: start with Ki = Kd = 0, raise Kp until oscillation begins, then back off and add Kd, then a little Ki.
5. Uses: line-follower steering, motor speed, balancing robots, temperature control.

**Rules.** output = Kp × e + Ki × Σe×dt + Kd × (e − e_prev)/dt, where e = setpoint − input.

**Worked example.** Setpoint 100 rpm, measured 80, Kp = 0.5, Ki = Kd = 0: e = 20; output correction = 0.5 × 20 = 10 PWM units added.

**Common errors**
- Treating Kp alone as enough; it can leave a constant offset.
- Not limiting the integral term (windup).

> **🧠 Mnemonic — PID terms**
> **"Present, Past, Prediction"**
> P — Present error (proportional)
> I — Past accumulated error (integral)
> D — Prediction from error trend (derivative)
> *Why it sticks:* time-travel: now, before, next.

---

## Unit 4 — Basic Automation Projects

### 4.1 Project development process

**Definition.** A **project cycle** is the ordered process for taking an automation idea from a problem to a tested working system.

**Key facts**
1. Steps: define the problem, list requirements, design (block diagram), choose components, draw circuit, write code, build, test, debug, document.
2. Block diagram: Input (sensors) - Process (controller) - Output (actuators).
3. Prototype on a breadboard before soldering.
4. Keep a bill of materials and a log of tests.
5. Safety: check polarity, use fuses or current limits, power off while rewiring.

**Rules.** Test each sub-system (sensor alone, motor alone) before combining.

**Worked example.** Problem: lights left on in an empty room. Input: PIR; process: Arduino with timer; output: relay to lamp. Test PIR with Serial, then relay with the lamp off mains, then combine.

**Common errors**
- Wiring everything at once, making faults hard to locate.
- No common ground between supplies.

> **🧠 Mnemonic — Project steps**
> **"Please Design, Build, Test, Debug"**
> Please — Problem definition
> Design — design and select parts
> Build — build the circuit and code
> Test — test each part and the whole
> Debug — fix faults and repeat
> *Why it sticks:* the order of actual work.

### 4.2 Line-following robot

**Definition.** A **line follower** is a mobile robot that detects a line (usually black on white) with IR sensors and steers to keep on it.

**Key facts**
1. Two IR sensors left and right of the line; sensor over black reads no reflection.
2. Logic with two sensors: both on white - forward; left on black - turn left; right on black - turn right; both black - stop (or junction).
3. Uses a motor driver and two DC motors in differential drive.
4. Smoother tracking uses 3-5 sensors and PID steering.

**Rules.** Assume sensor output LOW on black (check with your module and calibrate the potentiometer).

**Worked example.**
```
int l = digitalRead(2), r = digitalRead(3);
if (l==0 && r==0) forward();
else if (l==1 && r==0) left();
else if (l==0 && r==1) right();
else stopMotors();
```
Here 1 means black detected; adjust per sensor.

**Common errors**
- Sensors mounted too high or too far apart.
- Not calibrating for the floor and room light.

> **🧠 Mnemonic — Line-follower rule**
> **"Drift Left, Steer Left"**
> If the line moves to the left sensor, turn left; same for right
> Both off the line: forward; both on: stop
> *Why it sticks:* follow the sensor that sees the line.

### 4.3 Obstacle-avoiding robot

**Definition.** An **obstacle-avoiding robot** uses a distance sensor (usually ultrasonic) to detect objects ahead and change direction.

**Key facts**
1. Ultrasonic sensor mounted on a servo to scan left and right.
2. Algorithm: measure forward distance; if > threshold, move forward; else stop, scan both sides, turn toward the larger distance.
3. Typical threshold 15-25 cm, depending on robot speed and braking.
4. Components: Arduino, ultrasonic sensor, servo, motor driver, two motors, battery.

**Rules.** Stopping distance grows with speed; slower robots need smaller thresholds.

**Worked example.** Front = 12 cm (threshold 20): stop; left = 35 cm, right = 18 cm: turn left.

**Common errors**
- Reading echo too fast so signals overlap; add a 50-60 ms gap.
- Soft or angled surfaces that absorb or deflect ultrasound.

> **🧠 Mnemonic — Avoidance cycle**
> **"Look, Stop, Scan, Turn"**
> Look — measure ahead
> Stop — halt if too close
> Scan — measure left and right
> Turn — go to the side with more room
> *Why it sticks:* the same four actions a careful walker takes.

### 4.4 Other basic automation projects

**Definition.** **Automation projects** use sensors and a controller to run a task without human control.

**Key facts**
1. **Automatic street light:** LDR with threshold; dark gives lamp on (via relay or transistor).
2. **Automatic door / dustbin:** ultrasonic or PIR detects a person; servo opens the lid for a few seconds.
3. **Smart plant watering:** soil-moisture sensor; if dry, a pump runs through a relay.
4. **Temperature-controlled fan:** LM35 or DHT11; fan on above a set temperature.
5. **Home security / intruder alarm:** PIR or door switch triggering a buzzer.
6. **Hysteresis** (two thresholds, on and off) prevents rapid chattering.

**Rules.** Use a relay or transistor for loads above pin capacity, and an isolating relay for mains (only under supervision).

**Worked example (street light).**
```
int ldr = analogRead(A0);
if (ldr < 300) digitalWrite(8, HIGH);
else if (ldr > 400) digitalWrite(8, LOW);
```
Thresholds 300 and 400 form a hysteresis band to stop flicker at dusk.

**Common errors**
- Single threshold flicker.
- Working on mains wiring without supervision; keep student projects at low voltage.

> **🧠 Mnemonic — Project pattern**
> **"Sense, Decide, Switch"**
> Sense — read sensor
> Decide — compare to threshold
> Switch — turn actuator on or off
> *Why it sticks:* all simple automation follows these three beats.

### 4.5 Testing, debugging and documentation

**Definition.** **Debugging** is finding and fixing faults in hardware or software; **documentation** records the design, wiring, code and results.

**Key facts**
1. Hardware checks: power, ground, loose wires, polarity, pin numbers.
2. Software checks: compile errors, Serial prints, test one function at a time.
3. Use a multimeter for voltage and continuity.
4. Documentation: circuit diagram, flowchart, code with comments, test table, photographs.
5. Evaluate the robot against requirements: accuracy, reliability, cost, safety.

**Rules.** Change one thing at a time and re-test.

**Worked example.** Motor does not spin: check supply to driver (multimeter), enable pin HIGH, input pins toggling (Serial), common ground, then driver wiring.

**Common errors**
- Changing several things simultaneously.
- Not saving a working version of code before editing.

> **🧠 Mnemonic — Debug order**
> **"Power, Wires, Code"**
> Power — check supply
> Wires — check connections
> Code — check program
> *Why it sticks:* most faults are found in that order of likelihood.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Robot working cycle | "SPA" | S — Sense (sensors); P — Process (controller); A — Act (actuators) |
| 2 | Robot components | "My Strong Arm Controls Power" | My — Mechanical structure; Strong — Sensors; Arm — Actuators; Controls — Controller; Power — Power supply |
| 3 | Industrial arm configurations | "CCS-ASD" | C — Cartesian; C — Cylindrical; S — Spherical; A — Articulated; S — SCARA; D — Delta |
| 4 | Six degrees of freedom | "X Y Z, Roll Pitch Yaw" | X, Y, Z — three translations; Roll, Pitch, Yaw — three rotations |
| 5 | Jobs suited to robots | "3 Ds" | D — Dull; D — Dirty; D — Dangerous |
| 6 | Sensor characteristics | "Really Smart Robots Respond Accurately" | Really — Range; Smart — Sensitivity; Robots — Resolution; Respond — Response time; Accurately — Accuracy |
| 7 | Ultrasonic distance steps | "Trigger, Time, Halve" | Trigger — send a 10 µs trigger pulse; Time — measure the echo pulse width; Halve — divide the distance by two (to and fro) |
| 8 | H-bridge logic (L293D input pair) | "Same Stops, Different Goes" | Same — both inputs the same (HIGH/HIGH or LOW/LOW) stops/brakes the motor; Different — inputs different gives rotation, direction set by which is HIGH |
| 9 | Servo pulse widths | "1-1.5-2 = 0-90-180" | 1 ms — 0 degrees; 1.5 ms — 90 degrees; 2 ms — 180 degrees |
| 10 | Which motor? | "DC Spins, Servo Seeks, Stepper Steps" | DC — spins continuously (speed); Servo — seeks a given angle; Stepper — moves in precise steps |
| 11 | What is inside a microcontroller | "CRIB" | C — CPU; R — RAM; I — I/O pins; B — Built-in flash (program memory) |
| 12 | Sketch skeleton | "Set once, Loop forever" | Set — setup() runs once; Loop — loop() repeats endlessly |
| 13 | Value ranges | "Read 1023, Write 255" | Read — analogRead gives 0 to 1023; Write — analogWrite takes 0 to 255 |
| 14 | Loop types | "For Counts, While Waits" | For — known number of repeats; While — repeat until a condition changes |
| 15 | Serial checklist | "Begin, Print, Match" | Begin — Serial.begin() in setup; Print — Serial.println() to show data; Match — monitor baud rate equals code |
| 16 | PID terms | "Present, Past, Prediction" | P — Present error (proportional); I — Past accumulated error (integral); D — Prediction from error trend (derivative) |
| 17 | Project steps | "Please Design, Build, Test, Debug" | Please — Problem definition; Design — design and select parts; Build — build the circuit and code; Test — test each part and the whole; Debug — fix faults and repeat |
| 18 | Line-follower rule | "Drift Left, Steer Left" | If the line moves to the left sensor, turn left; same for right; Both off the line: forward; both on: stop |
| 19 | Avoidance cycle | "Look, Stop, Scan, Turn" | Look — measure ahead; Stop — halt if too close; Scan — measure left and right; Turn — go to the side with more room |
| 20 | Project pattern | "Sense, Decide, Switch" | Sense — read sensor; Decide — compare to threshold; Switch — turn actuator on or off |
| 21 | Debug order | "Power, Wires, Code" | Power — check supply; Wires — check connections; Code — check program |

---

## Sources
- Parent syllabus: `01-School/Class-12/National/CISCE/CISCE_Class-12_Vocational.md` (section 4.3).
- Standard introductory robotics, sensors/actuators and Arduino reference material (general textbook content; Arduino Uno and component figures are typical datasheet values and should be checked against the kit used).
- CISCE Regulations and Syllabuses, ISC Year 12 (cisce.org) for the authoritative unit list.
