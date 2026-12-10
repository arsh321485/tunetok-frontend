---
notes_for: school|AP|Class-11|Science
board: Board of Intermediate Education, Andhra Pradesh (BIEAP)
level: Intermediate First Year (Class 11), Science (PCM and PCB)
subject: Physics
textbook: Physics, Intermediate First Year (Telugu Akademi)
session: 2026-27
mnemonic_count: 18
last_written: 2026-10-09
---

# AP Intermediate First Year — Physics: Complete Study Notes
*Based on the syllabus in `../AP_Class-11_Science-PCM.md` section 3.2 · Textbook: Physics, Intermediate First Year, Telugu Akademi*

## How to use these notes

This single file serves **both Science-PCM and Science-PCB** students of Intermediate First Year; the PCM syllabus table (14 chapters) is the superset, so PCB students use the same notes and should simply check which chapters their board scheme asks for. Each chapter is a `##` section and every sub-topic of the syllabus table has its own `###` heading numbered chapter.sub-topic in syllabus order. Each sub-topic gives a definition, key facts, rules (formulas in plain text with symbols and SI units), a worked example with arithmetic, common errors and, where there is a list or classification, a mnemonic marked with the brain symbol. All mnemonics are collected in the Master List at the end. Standard values used: g = 9.8 m/s^2 unless a problem says 10; G = 6.67 x 10^-11 N m^2/kg^2; R(earth) = 6.4 x 10^6 m; R (gas constant) = 8.31 J/(mol K); k(B) = 1.38 x 10^-23 J/K; N(A) = 6.02 x 10^23 per mol. Practical work (experiments in mechanics, properties of matter, heat and oscillations) is examined separately and is not covered here. Notation: ^ means power, sqrt is square root, x is multiplication, vectors are written in words or with an arrow word such as "vector A".

---

## Chapter 1 — Units and Measurements

### 1.1 The International System of Units

**Definition.** A **unit** is a standard of reference chosen to measure a physical quantity. The **International System of Units (SI)** is the internationally agreed metric system of seven base units plus two supplementary units (plane angle and solid angle).

**Key facts**
1. Seven base quantities and units: length (metre, m), mass (kilogram, kg), time (second, s), electric current (ampere, A), thermodynamic temperature (kelvin, K), amount of substance (mole, mol), luminous intensity (candela, cd).
2. Supplementary units: radian (rad) for plane angle, steradian (sr) for solid angle.
3. Derived units are combinations of base units, e.g. newton (kg m s^-2), joule (kg m^2 s^-2), watt (J/s), pascal (N/m^2).
4. Prefixes: kilo 10^3, mega 10^6, giga 10^9, milli 10^-3, micro 10^-6, nano 10^-9, pico 10^-12.
5. Other systems: CGS (cm, g, s) and FPS (foot, pound, second).

**Rules**
- 1 radian = arc/radius; angle in radian = s/r. 1 km = 10^3 m; 1 cm = 10^-2 m.
- Conversion: multiply by the ratio of units, e.g. 1 N = 10^5 dyne.

**Worked example.** Convert 72 km/h to m/s: 72 x 1000 m / 3600 s = 72000/3600 = 20 m/s.

**Common errors**
- Treating gram as the SI unit of mass; it is kilogram.
- Writing the unit of luminous intensity as lumen (lumen is luminous flux).

> **🧠 Mnemonic — the seven SI base units**
> **"Many Kind Strangers Always Keep Making Candles"**
> M — metre (length)
> K — kilogram (mass)
> S — second (time)
> A — ampere (current)
> K — kelvin (temperature)
> M — mole (amount of substance)
> C — candela (luminous intensity)
> *Why it sticks:* the sentence follows the standard order of the seven base quantities.

### 1.2 Significant figures

**Definition.** **Significant figures** are all the reliably known digits in a measurement plus the first uncertain digit.

**Key facts**
1. All non-zero digits are significant (2.345 has 4).
2. Zeros between non-zero digits are significant (1007 has 4).
3. Leading zeros are not significant (0.0042 has 2).
4. Trailing zeros after a decimal point are significant (4.300 has 4); trailing zeros in a whole number without decimal are ambiguous unless scientific notation is used (4.30 x 10^3 has 3).
5. Changing units does not change the number of significant figures.

**Rules**
- Addition/subtraction: answer keeps as many decimal places as the term with the fewest decimal places.
- Multiplication/division: answer keeps as many significant figures as the factor with the fewest.
- Rounding: drop digit less than 5; digit more than 5 raises the preceding digit; if exactly 5, make the preceding digit even.

**Worked example.** Area of a sheet 5.74 cm x 3.2 cm = 18.368 cm^2; fewest sig figs = 2 (3.2), so area = 18 cm^2. Sum 12.52 + 3.1 = 15.62, fewest decimal places = 1, so 15.6.

**Common errors**
- Counting leading zeros as significant.
- Using sig figs of the least precise term for addition (use decimal places instead).

> **🧠 Mnemonic — which zeros count**
> **"Sandwiched and Trailing-after-point count; Leading never"**
> S — zeros Sandwiched between non-zero digits count
> T — Trailing zeros after a decimal point count
> L — Leading zeros never count
> *Why it sticks:* a zero between two digits is "held" by them; a zero in front has nothing to hold.

### 1.3 Dimensions of physical quantities

**Definition.** The **dimensions** of a physical quantity are the powers to which the base quantities must be raised to represent it.

**Key facts**
1. Base dimensions: length [L], mass [M], time [T], current [A], temperature [K], amount [mol], luminous intensity [cd].
2. Dimensions are written in square brackets, e.g. velocity [L T^-1].
3. Pure numbers, angles and ratios (strain, refractive index, radian) are dimensionless.
4. Only quantities of the same dimensions can be added, subtracted or equated.

**Rules**
- Dimensions of a product add; of a ratio subtract. [A x B] = [A][B].

**Worked example.** Dimensions of force: F = m a, [m] = M, [a] = L T^-2, so [F] = M L T^-2.

**Common errors**
- Adding quantities of different dimensions, such as length and area.
- Giving dimensions to trigonometric ratios or exponents; the argument must be dimensionless.

### 1.4 Dimensional formulae and equations

**Definition.** A **dimensional formula** expresses a quantity in terms of base dimensions, e.g. [M^a L^b T^c]; a **dimensional equation** equates the quantity with its dimensional formula.

**Key facts**
1. Velocity [L T^-1]; acceleration [L T^-2]; force [M L T^-2]; work/energy [M L^2 T^-2]; power [M L^2 T^-3].
2. Pressure/stress [M L^-1 T^-2]; momentum [M L T^-1]; impulse [M L T^-1]; density [M L^-3].
3. Angular velocity [T^-1]; moment of inertia [M L^2]; torque [M L^2 T^-2]; frequency [T^-1].
4. Surface tension [M T^-2]; viscosity coefficient [M L^-1 T^-1]; universal gravitational constant G [M^-1 L^3 T^-2].
5. Planck constant h [M L^2 T^-1]; gas constant R [M L^2 T^-2 K^-1 mol^-1].
6. Work and torque, and energy and heat, have the same dimensions even though they are different quantities.

**Rules**
- Derive from defining formula, e.g. pressure = force/area = M L T^-2 / L^2 = M L^-1 T^-2.

**Worked example.** Dimensions of G from F = G m1 m2 / r^2: G = F r^2 /(m1 m2) = (M L T^-2)(L^2)/M^2 = M^-1 L^3 T^-2.

**Common errors**
- Forgetting that dimensional formula does not carry numerical constants (1/2 in KE).
- Mixing up dimensions of pressure and energy density (they are equal, but pressure differs from force).

### 1.5 Dimensional analysis and its applications

**Definition.** **Dimensional analysis** uses the principle of homogeneity: every term of a correct physical equation has the same dimensions.

**Key facts**
1. Applications: (a) check the correctness of an equation, (b) convert units from one system to another, (c) derive a relation between quantities.
2. Limitations: cannot find dimensionless constants (like 1/2 or 2 pi); cannot handle sums of trigonometric/exponential functions; cannot derive relations with more than three unknown dependencies easily; cannot say whether a dimensionally correct equation is physically true.

**Rules**
- Unit conversion: n1 u1 = n2 u2 with u = [M^a L^b T^c], so n2 = n1 (M1/M2)^a (L1/L2)^b (T1/T2)^c.
- Derivation: assume T = k m^a l^b g^c and equate powers.

**Worked example.** Period of a simple pendulum: T = k m^a l^b g^c. Dimensions: T^1 = M^a L^b (L T^-2)^c = M^a L^(b+c) T^-2c. So a = 0, -2c = 1 gives c = -1/2, b + c = 0 gives b = 1/2. Hence T = k sqrt(l/g); k = 2 pi comes from theory.
Convert 1 N to dyne: n2 = 1 x (1000 g/1 g)(100 cm/1 cm)(1 s/1 s)^-2 = 10^5, so 1 N = 10^5 dyne.

**Common errors**
- Claiming the formula is right because it is dimensionally correct.
- Forgetting the sum of exponents of L when the dimensions are collected.

---

## Chapter 2 — Motion in a Straight Line

### 2.1 Position, path length and displacement

**Definition.** **Position** is the location of a particle relative to a chosen origin. **Path length** is the total length of the path actually travelled. **Displacement** is the shortest straight-line change of position from initial to final point, with direction.

**Key facts**
1. Path length is a scalar and never negative; displacement is a vector and can be positive, negative or zero.
2. Magnitude of displacement is less than or equal to path length.
3. In straight-line motion without reversal, displacement magnitude equals path length.
4. For a round trip, displacement is zero but path length is not.

**Rules**
- Displacement = x2 - x1 (metre). Path length = sum of all lengths travelled.

**Worked example.** A person walks 30 m east, then 40 m west. Path length = 30 + 40 = 70 m. Displacement = 30 - 40 = -10 m, i.e. 10 m west of start.

**Common errors**
- Equating distance with displacement.
- Forgetting the sign for direction.

### 2.2 Instantaneous velocity and speed

**Definition.** **Average velocity** = displacement/time interval. **Instantaneous velocity** is the limit of average velocity as the interval tends to zero: v = dx/dt. **Speed** is the magnitude of velocity; average speed = path length/time.

**Key facts**
1. Slope of the position-time graph gives velocity.
2. Area under the velocity-time graph gives displacement.
3. Average speed is always greater than or equal to the magnitude of average velocity.
4. Instantaneous speed equals the magnitude of instantaneous velocity.

**Rules**
- v(avg) = (x2 - x1)/(t2 - t1); v = dx/dt; unit m/s; dimensions [L T^-1].

**Worked example.** A car goes 60 km in 1 h and returns the 60 km in 1.5 h. Average speed = 120/2.5 = 48 km/h. Average velocity = 0/2.5 = 0.

**Common errors**
- Averaging two speeds arithmetically over unequal times or equal distances (use total distance/total time).
- Believing average speed can be less than the magnitude of average velocity.

### 2.3 Acceleration

**Definition.** **Acceleration** is the rate of change of velocity with time: a = dv/dt = d^2x/dt^2.

**Key facts**
1. Unit m/s^2; dimensions [L T^-2].
2. Slope of the velocity-time graph gives acceleration; area under the acceleration-time graph gives change in velocity.
3. Retardation (deceleration) occurs when acceleration is opposite to velocity.
4. Uniform acceleration means a is constant; the v-t graph is a straight line.
5. Free fall near Earth is uniform acceleration g = 9.8 m/s^2 downward.

**Rules**
- a(avg) = (v2 - v1)/(t2 - t1).

**Worked example.** A train speeds from 10 m/s to 30 m/s in 8 s: a = (30 - 10)/8 = 2.5 m/s^2.

**Common errors**
- Calling a negative acceleration always "slowing down"; it depends on the sign of velocity.
- Saying zero velocity means zero acceleration (a ball at the top of its flight has v = 0 but a = g).

### 2.4 Kinematic equations for uniformly accelerated motion

**Definition.** The **kinematic equations** relate displacement, velocity, acceleration and time for constant acceleration along a straight line.

**Key facts**
1. Valid only when acceleration is constant.
2. Sign convention: choose a positive direction; quantities opposite to it are negative.
3. Distance travelled in the n-th second: s(n) = u + a(2n - 1)/2.
4. Free fall: put a = -g (up positive) or a = +g (down positive).

**Rules**
- v = u + a t
- s = u t + (1/2) a t^2
- v^2 = u^2 + 2 a s
- Units: s in m, u and v in m/s, a in m/s^2, t in s.

**Worked example.** A car starting at rest accelerates at 2 m/s^2 for 10 s. v = 0 + 2 x 10 = 20 m/s. s = 0 + 0.5 x 2 x 100 = 100 m. Check: v^2 = 2 x 2 x 100 = 400, v = 20 m/s.
A ball thrown up at 20 m/s (g = 10): max height h = u^2/2g = 400/20 = 20 m; time to top = u/g = 2 s.

**Common errors**
- Using the equations when acceleration varies.
- Using a = +9.8 for upward motion without taking sign into account.

> **🧠 Mnemonic — the three equations of motion**
> **"VUAT, SUTA, VUAS"** (Very Useful: Add Time)
> v = u + a t (VUAT: no s)
> s = u t + half a t^2 (SUTA: no v)
> v^2 = u^2 + 2 a s (VUAS: no t)
> *Why it sticks:* each equation misses exactly one of the five variables s, u, v, a, t; pick the one that misses what the question does not mention.

---

## Chapter 3 — Motion in a Plane

### 3.1 Scalars and vectors

**Definition.** A **scalar** has magnitude only (mass, time, speed, energy). A **vector** has magnitude and direction and obeys the vector laws of addition (displacement, velocity, force).

**Key facts**
1. A vector is written with an arrow or bold letter; magnitude is |A|.
2. Equal vectors have the same magnitude and direction; a unit vector has magnitude 1 (A-hat = A/|A|); a null vector has zero magnitude.
3. Unit vectors i, j, k lie along x, y, z axes.
4. Current, pressure and angle have direction-like features but are scalars (they do not obey vector addition).
5. Position vector gives location relative to origin; displacement vector joins two positions.

**Rules**
- A = Ax i + Ay j + Az k; |A| = sqrt(Ax^2 + Ay^2 + Az^2).

**Worked example.** A = 3i + 4j: |A| = sqrt(9 + 16) = 5; unit vector = (3i + 4j)/5.

**Common errors**
- Classifying current as a vector because it has direction in a wire.
- Dividing a vector by a vector.

### 3.2 Multiplication of vectors by real numbers

**Definition.** Multiplying vector A by a real number k gives a vector kA with magnitude |k||A|, in the direction of A if k > 0 and opposite if k < 0.

**Key facts**
1. Multiplying by a positive scalar changes only magnitude.
2. Multiplying by a negative scalar reverses direction.
3. Multiplying by a scalar with dimensions (e.g. time) changes the physical quantity: velocity x time = displacement.
4. -A is a vector of equal magnitude and opposite direction.

**Rules**
- k(Ax i + Ay j) = k Ax i + k Ay j.

**Worked example.** A = 2i - 3j; -2A = -4i + 6j; magnitude = sqrt(16 + 36) = sqrt(52) = 7.21.

**Common errors**
- Changing the direction when multiplying by a positive number.
- Forgetting that the magnitude uses |k|.

### 3.3 Addition and subtraction of vectors (graphical)

**Definition.** Graphical addition uses the **triangle law** (head of first to tail of second; resultant from tail of first to head of second) or equivalently the **parallelogram law**. Subtraction A - B = A + (-B).

**Key facts**
1. Vector addition is commutative (A + B = B + A) and associative.
2. Resultant of n vectors in head-to-tail polygon is the closing side (polygon law).
3. If vectors form a closed polygon in order, resultant is zero.
4. Triangle inequality: the magnitude of the resultant of A and B lies between |A - B| and |A| + |B|.

**Rules**
- Resultant R of A and B at angle theta: see 3.5.

**Worked example.** Two forces of 3 N and 4 N at right angles: R = sqrt(9 + 16) = 5 N, directed at tan^-1(4/3) = 53 degrees to the 3 N force.

**Common errors**
- Joining tails instead of head-to-tail in the triangle law.
- Adding magnitudes directly for non-parallel vectors.

### 3.4 Resolution of vectors

**Definition.** **Resolution** splits a vector into components along chosen axes. For a vector A at angle theta to the x-axis, the rectangular components are Ax = A cos theta and Ay = A sin theta.

**Key facts**
1. Components along perpendicular directions are independent.
2. A = Ax i + Ay j; |A| = sqrt(Ax^2 + Ay^2); tan theta = Ay/Ax.
3. A component can be negative, depending on direction.
4. On an incline of angle theta, weight mg resolves into mg sin theta along the plane and mg cos theta perpendicular to it.

**Rules**
- Ax = A cos theta, Ay = A sin theta where theta is measured from the x-axis.

**Worked example.** Force 10 N at 30 degrees to x-axis: Fx = 10 cos 30 = 10 x 0.866 = 8.66 N; Fy = 10 sin 30 = 5 N. Check: sqrt(75 + 25) = 10 N.

**Common errors**
- Interchanging sine and cosine when the angle is measured from the y-axis.
- Ignoring signs in the second, third or fourth quadrant.

### 3.5 Vector addition (analytical)

**Definition.** The **analytical method** gives the magnitude and direction of the resultant of A and B using the law of cosines and the angle of the resultant.

**Key facts**
1. For angle theta between A and B: R = sqrt(A^2 + B^2 + 2AB cos theta).
2. Direction: tan alpha = B sin theta/(A + B cos theta), alpha measured from A.
3. Maximum R = A + B (theta = 0); minimum R = |A - B| (theta = 180 degrees); at 90 degrees R = sqrt(A^2 + B^2).
4. For subtraction, replace theta by (180 - theta): |A - B| = sqrt(A^2 + B^2 - 2AB cos theta).
5. Component method: add x-components and y-components separately.

**Rules**
- Rx = sum of Ax, Ry = sum of Ay; R = sqrt(Rx^2 + Ry^2); tan phi = Ry/Rx.

**Worked example.** A = 5, B = 5 with theta = 60 degrees: R = sqrt(25 + 25 + 2 x 25 x 0.5) = sqrt(75) = 8.66 units; tan alpha = 5 sin 60/(5 + 5 cos 60) = 4.33/7.5 = 0.577, alpha = 30 degrees.

**Common errors**
- Using minus sign in the cosine term for addition (the sign is plus when theta is between the vectors drawn tail to tail).
- Measuring alpha from the wrong vector.

### 3.6 Motion in a plane

**Definition.** Motion in a plane is described by position vector r = x i + y j, velocity v = dr/dt = vx i + vy j, and acceleration a = dv/dt.

**Key facts**
1. Velocity is always tangential to the path.
2. Components of motion along x and y are independent of each other.
3. Average velocity = displacement vector/time.
4. Speed v = sqrt(vx^2 + vy^2); direction tan theta = vy/vx.

**Rules**
- vx = dx/dt, vy = dy/dt; ax = dvx/dt, ay = dvy/dt.

**Worked example.** A particle moves with x = 3t, y = 4t (m). vx = 3, vy = 4; speed = 5 m/s along a straight line at tan^-1(4/3).

**Common errors**
- Treating the x and y motions as dependent.
- Taking velocity direction along the radius vector instead of the tangent.

### 3.7 Motion in a plane with constant acceleration

**Definition.** For constant acceleration vector a, the plane motion is the combination of two independent uniformly accelerated motions along x and y.

**Key facts**
1. The kinematic equations hold in vector form.
2. If a is not parallel to initial velocity the path is a parabola.
3. Each component can be solved with the one-dimensional equations.

**Rules**
- v = v0 + a t; r = r0 + v0 t + (1/2) a t^2
- Component form: x = x0 + v0x t + (1/2) ax t^2; y similarly.

**Worked example.** A particle starts from the origin with v0 = 4i m/s and a = 2j m/s^2. At t = 3 s: vx = 4, vy = 6; x = 12 m, y = (1/2)(2)(9) = 9 m. Speed = sqrt(16 + 36) = 7.21 m/s.

**Common errors**
- Mixing x and y quantities (using ax for y-motion).
- Applying the equation with a variable acceleration.

### 3.8 Projectile motion

**Definition.** A **projectile** is a body thrown into the air that moves under gravity alone; its path is a parabola. Horizontal motion is uniform; vertical motion has acceleration g downward.

**Key facts**
1. For velocity u at angle theta: ux = u cos theta, uy = u sin theta.
2. At the top, the vertical velocity is zero, speed = u cos theta.
3. Range is maximum at theta = 45 degrees; ranges are equal for theta and (90 - theta).
4. At maximum range, H = R/4. Also R = 4H/tan theta.
5. Air resistance is neglected.

**Rules**
- Time of flight T = 2 u sin theta/g
- Maximum height H = u^2 sin^2 theta/(2g)
- Horizontal range R = u^2 sin 2 theta/g
- Path: y = x tan theta - g x^2/(2 u^2 cos^2 theta)

**Worked example.** u = 20 m/s at 30 degrees, g = 10: T = 2 x 20 x 0.5/10 = 2 s; H = 400 x 0.25/20 = 5 m; R = 400 x sin 60/10 = 40 x 0.866 = 34.6 m.

**Common errors**
- Using total speed u instead of u cos theta for horizontal motion.
- Believing the acceleration is zero at the top; it is g.

> **🧠 Mnemonic — projectile formulas**
> **"T-H-R: Twice, Half, Square"**
> T — Time of flight: 2 u sin(theta) / g (the "2" is Twice)
> H — Height: u^2 sin^2(theta) / 2g (the "2g" is Half-the-g, sin Squared)
> R — Range: u^2 sin(2 theta) / g (sin of Double angle)
> *Why it sticks:* T has a 2 on top, H has 2g under and sin squared, R has 2 theta inside the sine.

### 3.9 Uniform circular motion

**Definition.** **Uniform circular motion** is motion in a circle at constant speed. Velocity changes in direction, so there is a centripetal acceleration towards the centre.

**Key facts**
1. Angular velocity omega = 2 pi/T = 2 pi f (rad/s); v = omega r.
2. Centripetal acceleration a = v^2/r = omega^2 r, directed towards the centre.
3. Time period T = 2 pi r/v; frequency f = 1/T.
4. Velocity is tangential, acceleration radial, so they are perpendicular.
5. Speed is constant but velocity is not.

**Rules**
- a(c) = v^2/r = omega^2 r = 4 pi^2 r/T^2 (m/s^2).

**Worked example.** A stone whirled at 2 m radius with period 4 s: omega = 2 pi/4 = 1.57 rad/s; v = 1.57 x 2 = 3.14 m/s; a = omega^2 r = 2.47 x 2 = 4.93 m/s^2.

**Common errors**
- Saying acceleration is zero because speed is constant.
- Using degrees for omega instead of radians.

---

## Chapter 4 — Laws of Motion

### 4.1 Aristotle's fallacy

**Definition.** **Aristotle's fallacy** is the incorrect belief that a net external force is necessary to keep a body moving at constant velocity.

**Key facts**
1. Aristotle held that the natural state of a body is rest.
2. Galileo showed that motion continues unless opposed, as with a ball rolling on a smooth surface; friction is the opposing force.
3. In Galileo's inclined-plane experiment, a ball rolls up the opposite incline to nearly the same height, and would travel forever on a frictionless horizontal surface.
4. A force is needed to change velocity, not to maintain it.

**Rules**
- No net force implies constant velocity (including zero).

**Worked example.** A trolley pushed on a rough floor stops when the pushing stops because friction acts; on ice it keeps moving much longer, showing friction (not absence of pushing) causes stopping.

**Common errors**
- Thinking a moving body without force must slow down.
- Overlooking friction as the hidden force.

### 4.2 The law of inertia

**Definition.** **Inertia** is the property of a body to resist change in its state of rest or of uniform motion in a straight line.

**Key facts**
1. Mass is the measure of inertia.
2. Inertia of rest, of motion and of direction are the three kinds.
3. Examples: passengers jerk forward when a bus brakes; dust falls off a beaten carpet.
4. Galileo's law of inertia is the basis of Newton's first law.

**Rules**
- Greater mass means greater inertia, so a larger force is needed for the same acceleration.

**Worked example.** A coin placed on a card on a glass; flick the card, the coin drops into the glass because of inertia of rest.

**Common errors**
- Confusing inertia with force or with momentum.
- Thinking inertia depends on speed (it depends on mass only).

> **🧠 Mnemonic — three kinds of inertia**
> **"R-M-D: Rest, Motion, Direction"**
> R — Rest: passenger falls back when bus starts
> M — Motion: passenger falls forward when bus stops
> D — Direction: passenger thrown sideways on a sharp turn
> *Why it sticks:* the bus ride goes start, run, turn.

### 4.3 Newton's first, second and third laws

**Definition.** **First law:** a body remains at rest or in uniform motion in a straight line unless acted upon by a net external force. **Second law:** the rate of change of momentum is proportional to the applied force and takes place in the direction of the force. **Third law:** to every action there is an equal and opposite reaction.

**Key facts**
1. First law defines force qualitatively and inertia.
2. Second law gives F = m a for constant mass; 1 newton = force giving 1 kg an acceleration of 1 m/s^2.
3. Third law: action and reaction act on different bodies, so they never cancel.
4. Impulse = F x t = change in momentum (N s or kg m/s).
5. Weight W = m g (N); apparent weight in a lift: up with acceleration a gives m(g + a), down gives m(g - a).

**Rules**
- F = dp/dt = m a (F in N, m in kg, a in m/s^2)
- Impulse J = F dt = p2 - p1

**Worked example.** A 2 kg block pushed by 10 N with friction 4 N: net force = 6 N, a = 6/2 = 3 m/s^2. A 60 kg man in a lift accelerating up at 2 m/s^2 (g = 10) feels N = 60 x 12 = 720 N.

**Common errors**
- Thinking action-reaction cancel each other.
- Using F = m a with m changing (rocket) without the dp/dt form.

> **🧠 Mnemonic — Newton's three laws**
> **"I-F-A": Inertia, Force, Action-reaction**
> I — first law: Inertia (no net force, no change)
> F — second law: F = m a
> A — third law: Action equals opposite Reaction
> *Why it sticks:* IFA follows the 1-2-3 order of the laws.

### 4.4 Conservation of momentum

**Definition.** **Law of conservation of linear momentum:** if no external force acts on a system, its total linear momentum remains constant.

**Key facts**
1. Momentum p = m v (kg m/s), a vector.
2. Follows from Newton's second and third laws.
3. Applies in collisions, explosions and recoil.
4. Internal forces cannot change the total momentum.

**Rules**
- m1 u1 + m2 u2 = m1 v1 + m2 v2 (one dimension).
- Recoil of gun: M V = -m v.

**Worked example.** A 5 kg gun fires a 0.05 kg bullet at 300 m/s. Recoil speed V = 0.05 x 300/5 = 3 m/s opposite to the bullet.

**Common errors**
- Ignoring signs (directions) of velocities.
- Applying it when an external force like friction is significant.

### 4.5 Equilibrium of a particle

**Definition.** A particle is in **equilibrium** when the net force on it is zero, so its acceleration is zero.

**Key facts**
1. Condition: sum of F = 0, i.e. sum of Fx = 0 and sum of Fy = 0.
2. For three concurrent forces in equilibrium, Lami's theorem: F1/sin a = F2/sin b = F3/sin c, where a, b, c are the angles opposite the forces.
3. Static equilibrium (at rest) and dynamic equilibrium (constant velocity).

**Rules**
- Tension in a string holding weight W at angles: resolve into components and equate.

**Worked example.** A 10 kg mass hangs from two strings making equal angles of 30 degrees with the horizontal (g = 10). 2 T sin 30 = 100, so T = 100 N each.

**Common errors**
- Writing only one component equation.
- Using angles measured from the wrong axis.

### 4.6 Common forces in mechanics and friction

**Definition.** Forces in mechanics are gravitational force, contact forces (normal reaction, tension, friction) and others such as spring force.

**Key facts**
1. Gravitational force (weight) mg acts downward on every mass.
2. Normal reaction acts perpendicular to the contact surface.
3. Tension acts along a string and is the same throughout a light string over a smooth pulley.
4. Spring force F = -k x (restoring).
5. Fundamental forces at the microscopic level: gravitational, electromagnetic, strong nuclear and weak nuclear.

**Rules**
- Draw a free-body diagram, then apply sum F = m a along each axis.

**Worked example.** Atwood machine with masses 3 kg and 2 kg (g = 10): a = (3 - 2) x 10/(3 + 2) = 2 m/s^2; T = 2 x 2 x 3 x 10/5 = 24 N (T = 2 m1 m2 g/(m1 + m2)).

**Common errors**
- Equating normal reaction with weight always (not on an incline or in a lift).
- Not drawing a free-body diagram.

#### Friction (part of 4.6)

**Definition.** **Friction** is the force that opposes relative motion or the tendency of motion between two surfaces in contact.

**Key facts**
1. Static friction fs <= mu_s N, adjusts to the applied force up to a maximum (limiting friction).
2. Kinetic friction fk = mu_k N, and mu_k < mu_s.
3. Rolling friction is much less than sliding friction.
4. Friction does not depend on contact area for given N (in the basic model).
5. Angle of friction: tan(lambda) = mu; angle of repose: tan(theta) = mu_s.
6. On an incline: acceleration a = g (sin theta - mu cos theta).

**Rules**
- f(max) = mu_s N; f(k) = mu_k N (N = normal reaction).

**Worked example.** A 10 kg box on a floor with mu_s = 0.5 (g = 10): limiting friction = 0.5 x 100 = 50 N. A 40 N push does not move it; static friction = 40 N.

**Common errors**
- Using mu N for static friction when the body is not at the point of slipping.
- Thinking friction always opposes motion; it can cause motion (walking).

### 4.7 Circular motion

**Definition.** In circular motion the net force towards the centre, the **centripetal force**, supplies the centripetal acceleration: F = m v^2/r.

**Key facts**
1. Centripetal force is not a new force; it is provided by tension, gravity, friction or normal force.
2. Safe speed on a level curve: v(max) = sqrt(mu_s r g).
3. Banked road without friction: tan theta = v^2/(r g).
4. Vertical circle: minimum speed at the top sqrt(g r); at the bottom sqrt(5 g r) (for a string).

**Rules**
- F = m v^2/r = m omega^2 r (N).

**Worked example.** A 1000 kg car on a curve of radius 50 m with mu_s = 0.5 (g = 10): v(max) = sqrt(0.5 x 50 x 10) = sqrt(250) = 15.8 m/s.

**Common errors**
- Drawing centrifugal force as a real force in an inertial frame.
- Using v in km/h without conversion.

---

## Chapter 5 — Work, Energy and Power

### 5.1 Notions of work and kinetic energy

**Definition.** **Work** done by a constant force F over displacement d is W = F d cos theta, the scalar product of F and d. **Kinetic energy** is the energy possessed by a body due to its motion: KE = (1/2) m v^2.

**Key facts**
1. Unit of work and energy: joule (J = N m = kg m^2 s^-2); 1 kWh = 3.6 x 10^6 J; 1 eV = 1.6 x 10^-19 J.
2. Work is positive for theta < 90 degrees, zero at 90 degrees (centripetal force, normal reaction), negative for theta > 90 degrees (friction).
3. Work is a scalar, even though F and d are vectors.
4. KE is always positive; KE and momentum are related by KE = p^2/(2m).
5. Work done by gravity on a body moved horizontally is zero.

**Rules**
- W = F d cos theta = F . d (J)
- KE = (1/2) m v^2 (J)

**Worked example.** A 5 N force pulls a block 4 m at 60 degrees to horizontal: W = 5 x 4 x cos 60 = 10 J. KE of a 2 kg body at 3 m/s = 0.5 x 2 x 9 = 9 J.

**Common errors**
- Using theta between force and the surface rather than between force and displacement.
- Calling work done by a person holding a load stationary non-zero (displacement zero, work zero).

### 5.2 The work–energy theorem

**Definition.** The **work-energy theorem** states that the net work done by all forces on a body equals the change in its kinetic energy.

**Key facts**
1. Holds for constant and variable forces, and includes all forces (conservative and non-conservative).
2. Derived from v^2 - u^2 = 2 a s with F = m a.
3. Gives speed changes without knowing time.

**Rules**
- W(net) = (1/2) m v^2 - (1/2) m u^2 = change in KE.

**Worked example.** A 1000 kg car slows from 20 m/s to 10 m/s. Change in KE = 0.5 x 1000 x (100 - 400) = -150000 J, so work done by brakes = -1.5 x 10^5 J.

**Common errors**
- Leaving out friction or other forces from net work.
- Using it as a vector equation; it is scalar.

### 5.3 Work done by a variable force

**Definition.** For a variable force F(x) along a straight line, work is W = integral of F dx from x1 to x2, equal to the area under the force-displacement graph.

**Key facts**
1. For a constant force the area is a rectangle F x d.
2. Area below the x-axis counts as negative work.
3. For small displacement dx, dW = F dx.

**Rules**
- W = integral from x1 to x2 of F(x) dx (J).

**Worked example.** F = 3x^2 N from x = 0 to 2 m: W = [x^3] from 0 to 2 = 8 J. A graph rising linearly from 0 to 10 N over 4 m: area = (1/2)(4)(10) = 20 J.

**Common errors**
- Multiplying the maximum force by displacement.
- Forgetting the sign of area below the axis.

### 5.4 Potential energy

**Definition.** **Potential energy** is the energy stored in a body or system because of its position or configuration. Gravitational PE near the earth is U = m g h.

**Key facts**
1. PE is defined only for conservative forces.
2. A force is conservative if the work done is independent of the path and zero around a closed path (gravity, spring, electrostatic).
3. Friction is non-conservative.
4. F = -dU/dx.
5. Reference level (U = 0) can be chosen freely; only differences matter.

**Rules**
- U = m g h (J, h measured from the reference level)
- Work done by a conservative force = -(change in PE)

**Worked example.** A 2 kg book is lifted 1.5 m (g = 10): U = 2 x 10 x 1.5 = 30 J.

**Common errors**
- Using m g h for large heights where g changes.
- Forgetting that PE of a system, not of one body, is meant.

### 5.5 Conservation of mechanical energy

**Definition.** For a body under conservative forces only, the sum of kinetic and potential energy remains constant.

**Key facts**
1. KE + PE = constant.
2. Free fall: loss of PE = gain of KE.
3. With non-conservative forces (friction), mechanical energy is lost as heat but total energy is conserved.
4. Speed after falling h from rest: v = sqrt(2 g h).

**Rules**
- (1/2) m v1^2 + m g h1 = (1/2) m v2^2 + m g h2.

**Worked example.** A ball falls from 20 m (g = 10) from rest: v = sqrt(2 x 10 x 20) = sqrt(400) = 20 m/s at the ground.

**Common errors**
- Applying the law when friction acts.
- Taking mechanical energy conservation to mean total energy is not conserved otherwise.

### 5.6 Potential energy of a spring

**Definition.** The elastic **potential energy of a spring** stretched or compressed by x is U = (1/2) k x^2, with spring constant k.

**Key facts**
1. Restoring force F = -k x (Hooke's law); k in N/m.
2. Work done in stretching = area of the F-x graph = (1/2) k x x.
3. At extreme position all energy is PE; at mean position all is KE.
4. Spring combinations: series 1/k = 1/k1 + 1/k2; parallel k = k1 + k2.

**Rules**
- U = (1/2) k x^2; total energy = (1/2) k A^2 for amplitude A.

**Worked example.** k = 200 N/m, x = 0.1 m: U = 0.5 x 200 x 0.01 = 1 J.

**Common errors**
- Using k x as energy instead of (1/2) k x^2.
- Using x as the spring length rather than extension.

### 5.7 Power

**Definition.** **Power** is the rate of doing work: P = W/t. Instantaneous power P = F . v.

**Key facts**
1. Unit watt (W = J/s); 1 horse power = 746 W; 1 kWh = 3.6 x 10^6 J.
2. Dimensions [M L^2 T^-3].
3. Efficiency = useful output/input x 100.
4. For a lift or pump, P = m g h/t.

**Rules**
- P(avg) = W/t; P = F v cos theta.

**Worked example.** A pump lifts 600 kg of water through 10 m in 1 minute (g = 10): W = 600 x 10 x 10 = 60000 J; P = 60000/60 = 1000 W.

**Common errors**
- Treating kWh as a unit of power; it is energy.
- Not converting minutes to seconds.

### 5.8 Collisions

**Definition.** A **collision** is a short-duration interaction between two bodies in which momentum is exchanged. In an **elastic** collision both momentum and kinetic energy are conserved; in an **inelastic** one only momentum is conserved.

**Key facts**
1. Momentum is conserved in all collisions.
2. Perfectly inelastic: bodies stick together, maximum KE loss.
3. Coefficient of restitution e = (relative speed of separation)/(relative speed of approach); e = 1 elastic, e = 0 perfectly inelastic.
4. Elastic head-on, equal masses: velocities are exchanged.
5. Elastic head-on, body at rest struck by a heavier one: the target moves ahead faster.

**Rules**
- v1 = ((m1 - m2) u1 + 2 m2 u2)/(m1 + m2); v2 = ((m2 - m1) u2 + 2 m1 u1)/(m1 + m2).
- Perfectly inelastic: v = (m1 u1 + m2 u2)/(m1 + m2).

**Worked example.** A 2 kg body at 6 m/s hits a 4 kg body at rest and sticks: v = 12/6 = 2 m/s. KE lost = 0.5 x 2 x 36 - 0.5 x 6 x 4 = 36 - 12 = 24 J.

**Common errors**
- Assuming KE is conserved in all collisions.
- Mixing up signs of velocity before collision.

> **🧠 Mnemonic — conserved quantities in collisions**
> **"M always, KE only if Elastic"**
> M — Momentum is conserved in every collision
> K — Kinetic energy is conserved only when the collision is Elastic
> *Why it sticks:* momentum has no exceptions; kinetic energy has the word "elastic" as its condition.

---

## Chapter 6 — System of Particles and Rotational Motion

### 6.1 Centre of mass and its motion

**Definition.** The **centre of mass (COM)** of a system is the point at which the whole mass can be considered concentrated for describing translational motion.

**Key facts**
1. Position: R = (m1 r1 + m2 r2 + ...)/(m1 + m2 + ...).
2. For two particles on a line: x(cm) = (m1 x1 + m2 x2)/(m1 + m2).
3. COM of a uniform rod is at its midpoint; of a ring, disc, sphere is at the geometric centre; of a triangular lamina at the centroid.
4. COM may lie outside the body (ring).
5. Velocity of COM V = (sum of m v)/M; the COM moves as if all external force acted on it: M A = F(ext).
6. In the absence of external force, the COM moves with constant velocity (or stays at rest).

**Rules**
- M A(cm) = F(ext), M = total mass.

**Worked example.** Masses 1 kg at x = 0 and 3 kg at x = 4 m: x(cm) = (0 + 12)/4 = 3 m.

**Common errors**
- Equating COM and centre of gravity everywhere (they coincide in uniform gravity).
- Assuming COM must lie within the body.

### 6.2 Linear momentum of a system of particles

**Definition.** The total linear momentum of a system is the vector sum of the momenta of its particles, and equals the total mass times the velocity of the COM: P = M V(cm).

**Key facts**
1. dP/dt = F(ext).
2. If F(ext) = 0, P is conserved.
3. An explosion of a body at rest does not move the COM (internal forces only).

**Rules**
- P = sum of m_i v_i = M V(cm).

**Worked example.** A shell at rest explodes into 2 kg and 1 kg parts; the 2 kg moves at 3 m/s. The 1 kg part has momentum 6 kg m/s opposite, so speed = 6 m/s.

**Common errors**
- Counting internal forces in the external force.
- Adding magnitudes instead of vectors.

### 6.3 Vector product of two vectors

**Definition.** The **vector (cross) product** A x B is a vector of magnitude A B sin theta, perpendicular to both A and B, with direction given by the right-hand rule.

**Key facts**
1. A x B = -(B x A); not commutative.
2. A x A = 0; i x j = k, j x k = i, k x i = j.
3. Magnitude equals the area of the parallelogram on A and B.
4. Examples: torque, angular momentum, v = omega x r.
5. Scalar (dot) product: A . B = A B cos theta.

**Rules**
- |A x B| = A B sin theta; component form is the determinant of i j k / Ax Ay Az / Bx By Bz.

**Worked example.** A = 2i, B = 3j: A x B = 6 k, magnitude 6 (sin 90 = 1).

**Common errors**
- Swapping the order of the product and losing the sign.
- Using cos in place of sin.

> **🧠 Mnemonic — cyclic order of unit vector cross products**
> **"i-j-k, forward is plus"**
> i x j = k
> j x k = i
> k x i = j
> (reverse order gives a minus sign)
> *Why it sticks:* arrange i, j, k round a clock; going clockwise gives positive.

### 6.4 Angular velocity and its relation with linear velocity

**Definition.** **Angular velocity** is the rate of change of angular position: omega = d(theta)/dt (rad/s). It is a vector along the axis, by the right-hand rule.

**Key facts**
1. Linear velocity of a particle in rotation: v = omega x r, magnitude v = omega r.
2. Angular acceleration alpha = d(omega)/dt (rad/s^2); tangential acceleration a(t) = alpha r.
3. omega = 2 pi f = 2 pi/T.
4. All particles of a rigid body have the same omega but different v.

**Rules**
- v = omega r; a(t) = alpha r; a(c) = omega^2 r.

**Worked example.** A wheel rotates at 120 rpm: omega = 2 pi x 120/60 = 12.57 rad/s. A point 0.5 m from the axis has v = 12.57 x 0.5 = 6.28 m/s.

**Common errors**
- Leaving omega in rpm in formulas.
- Believing all particles have equal linear speed.

### 6.5 Torque and angular momentum

**Definition.** **Torque** is the turning effect of a force: tau = r x F. **Angular momentum** of a particle: L = r x p.

**Key facts**
1. Magnitude: tau = r F sin theta (N m); L = r p sin theta = m v r (perpendicular).
2. tau = dL/dt.
3. If net external torque is zero, angular momentum is conserved (ice skater pulling in arms spins faster; planetary motion).
4. Couple: two equal and opposite forces, with torque F x d.
5. Dimensions of torque [M L^2 T^-2], same as energy, but a different quantity.

**Rules**
- tau = r F sin theta; L = I omega for a rigid body.

**Worked example.** A force of 20 N at 0.3 m from the pivot, perpendicular: tau = 20 x 0.3 = 6 N m.

**Common errors**
- Using r F cos theta.
- Writing torque in joules.

### 6.6 Equilibrium of a rigid body and centre of gravity

**Definition.** A rigid body is in **equilibrium** if the net force and net torque on it are both zero. The **centre of gravity (CG)** is the point where the whole weight of the body appears to act.

**Key facts**
1. Translational: sum of F = 0. Rotational: sum of torque = 0.
2. Principle of moments: at balance, clockwise moments equal anticlockwise moments about any point.
3. Levers: load x load arm = effort x effort arm.
4. Types: stable, unstable, neutral equilibrium.
5. A body is stable when the vertical line from the CG falls within its base; lower CG and wider base increase stability.

**Rules**
- Sum of F = 0, sum of tau = 0.

**Worked example.** A uniform 2 m plank on a pivot at its middle: a 30 N weight at 0.4 m on the left is balanced by 20 N at x on the right: 30 x 0.4 = 20 x x, so x = 0.6 m.

**Common errors**
- Taking moments about different points inconsistently.
- Thinking zero net force alone guarantees equilibrium.

### 6.7 Moment of inertia

**Definition.** **Moment of inertia** I = sum of m r^2 is the rotational analogue of mass: the measure of a body's resistance to change in rotational motion about an axis.

**Key facts**
1. Unit kg m^2; dimensions [M L^2].
2. Depends on mass, its distribution and the axis.
3. Radius of gyration k: I = M k^2.
4. Parallel axis theorem: I = I(cm) + M d^2. Perpendicular axis theorem (planar bodies): Iz = Ix + Iy.
5. Standard values: ring about its axis M R^2; disc about its axis (1/2) M R^2; solid sphere about a diameter (2/5) M R^2; hollow sphere (2/3) M R^2; rod about its centre perpendicular M L^2/12, about an end M L^2/3; ring about a diameter (1/2) M R^2; disc about a diameter (1/4) M R^2.

**Rules**
- I = sum of m_i r_i^2; KE(rotation) = (1/2) I omega^2.

**Worked example.** Disc M = 2 kg, R = 0.5 m about an axis at its edge, perpendicular: I = (1/2)(2)(0.25) + 2 x 0.25 = 0.25 + 0.5 = 0.75 kg m^2.

**Common errors**
- Applying the parallel axis theorem from a non-COM axis.
- Applying the perpendicular axis theorem to a 3-D body.

> **🧠 Mnemonic — moments of inertia coefficients (about the symmetry axis)**
> **"Ring 1, Disc Half, Sphere Two-fifths"**
> Ring — M R^2 (1)
> Disc / solid cylinder — (1/2) M R^2
> Solid sphere — (2/5) M R^2
> Hollow sphere — (2/3) M R^2
> *Why it sticks:* the more mass is pushed to the rim, the bigger the number: 1 > 2/3 > 1/2 > 2/5.

### 6.8 Kinematics and dynamics of rotational motion about a fixed axis

**Definition.** For rotation about a fixed axis, the angular kinematic equations mirror linear ones and the torque equation is tau = I alpha.

**Key facts**
1. omega = omega0 + alpha t; theta = omega0 t + (1/2) alpha t^2; omega^2 = omega0^2 + 2 alpha theta.
2. Work done by torque W = tau theta; power P = tau omega.
3. Rolling without slipping: v(cm) = omega R; KE total = (1/2) M v^2 (1 + k^2/R^2).
4. Linear to rotational analogues: m to I, F to tau, p to L, v to omega.

**Rules**
- tau = I alpha (N m); KE = (1/2) I omega^2.

**Worked example.** A flywheel I = 2 kg m^2 starts from rest under tau = 10 N m. alpha = 10/2 = 5 rad/s^2; after 4 s omega = 20 rad/s; KE = 0.5 x 2 x 400 = 400 J.

**Common errors**
- Forgetting the rolling KE has both translational and rotational parts.
- Using degrees for theta.

### 6.9 Angular momentum in rotation about a fixed axis

**Definition.** For a rigid body rotating about a fixed axis, angular momentum L = I omega, and torque is the rate of change of L: tau = dL/dt = I alpha.

**Key facts**
1. If tau = 0, I omega = constant, so reducing I increases omega.
2. Examples: diver tucking, skater, rotating stool with a person extending arms, planet in orbit.
3. Kepler's second law is conservation of angular momentum.

**Rules**
- I1 omega1 = I2 omega2 when net torque is zero.

**Worked example.** A skater spins at 2 rev/s with I = 4 kg m^2 and draws arms in to I = 1 kg m^2: omega2 = 4 x 2/1 = 8 rev/s.

**Common errors**
- Thinking KE is conserved as well (it increases).
- Confusing angular momentum with linear momentum units.

---

## Chapter 7 — Gravitation

### 7.1 Kepler's laws

**Definition.** Kepler's three laws describe planetary motion: (1) orbits are ellipses with the Sun at one focus; (2) the line joining a planet to the Sun sweeps equal areas in equal times; (3) T^2 is proportional to a^3.

**Key facts**
1. Law of orbits, law of areas, law of periods.
2. Areal velocity dA/dt = L/(2m) is constant, so a planet moves faster near the Sun (perihelion) and slower far away (aphelion).
3. Second law is conservation of angular momentum.
4. T^2/a^3 is the same for all planets of the Sun.

**Rules**
- T^2 = (4 pi^2/GM) a^3; for two planets (T1/T2)^2 = (a1/a2)^3.

**Worked example.** A planet has orbital radius 4 times that of the Earth: T = 1 year x 4^(3/2) = 8 years.

**Common errors**
- Putting the Sun at the centre of the ellipse.
- Saying speed is constant.

> **🧠 Mnemonic — Kepler's three laws**
> **"O-A-P: Orbits, Areas, Periods"**
> O — Orbits are ellipses
> A — equal Areas in equal times
> P — Period squared is proportional to distance cubed
> *Why it sticks:* OAP matches 1-2-3; the shape comes first, speed second, link of T and a last.

### 7.2 Universal law of gravitation

**Definition.** Every particle attracts every other with a force directly proportional to the product of their masses and inversely proportional to the square of the distance between them: F = G m1 m2/r^2.

**Key facts**
1. Force is attractive, acts along the line joining the masses, and obeys Newton's third law.
2. It is a central, conservative force.
3. Gravitational force is the weakest of the fundamental forces.
4. A uniform spherical shell acts as if its mass were concentrated at its centre for outside points, and exerts no force inside.
5. Superposition: net force is the vector sum.

**Rules**
- F = G m1 m2/r^2 (N); G = 6.67 x 10^-11 N m^2 kg^-2.

**Worked example.** Two 1 kg masses 1 m apart attract with F = 6.67 x 10^-11 N. Two 10 kg masses 0.5 m apart: F = 6.67 x 10^-11 x 100/0.25 = 2.67 x 10^-8 N.

**Common errors**
- Using r as the distance from the surface instead of centre to centre.
- Confusing G with g.

### 7.3 The gravitational constant

**Definition.** The **gravitational constant G** is the force of attraction between two unit masses placed a unit distance apart.

**Key facts**
1. G = 6.67 x 10^-11 N m^2 kg^-2; dimensions [M^-1 L^3 T^-2].
2. It is universal: same everywhere, independent of the medium.
3. First measured by Henry Cavendish using a torsion balance.
4. g = G M/R^2 links G and g, which lets us find the Earth's mass: M = g R^2/G.

**Rules**
- M(earth) = g R^2/G.

**Worked example.** M = 9.8 x (6.4 x 10^6)^2/(6.67 x 10^-11) = 9.8 x 4.096 x 10^13/6.67 x 10^-11 = 6.0 x 10^24 kg.

**Common errors**
- Writing G as 9.8.
- Forgetting the unit powers (10^-11).

### 7.4 Acceleration due to gravity of the earth, and below and above its surface

**Definition.** **Acceleration due to gravity** g is the acceleration of a freely falling body near a planet, g = G M/R^2.

**Key facts**
1. At the surface g = 9.8 m/s^2 (about 9.81).
2. Above the surface at height h: g(h) = g R^2/(R + h)^2; for h much less than R, g(h) = g (1 - 2h/R).
3. Below the surface at depth d: g(d) = g (1 - d/R); zero at the centre.
4. Variation with latitude: g(lat) = g - R omega^2 cos^2(lat); minimum at the equator, maximum at the poles.
5. g is independent of the mass of the falling body.

**Rules**
- g' = g (1 - 2h/R) above; g' = g (1 - d/R) below.

**Worked example.** At depth 3.2 x 10^5 m (R = 6.4 x 10^6): g' = 9.8 (1 - 0.05) = 9.31 m/s^2. At height 3.2 x 10^5 m: g' = 9.8 (1 - 0.1) = 8.82 m/s^2.

**Common errors**
- Using the approximation for large heights.
- Believing g decreases with depth as it does with height (rate is half).

### 7.5 Gravitational potential energy

**Definition.** The **gravitational potential energy** of two masses is the work done in bringing them from infinity to separation r: U = -G m1 m2/r.

**Key facts**
1. U is negative (bound system); zero at infinity.
2. Gravitational potential at a point V = -G M/r (J/kg).
3. Near the surface, the change in potential energy is m g h.
4. Force F = -dU/dr.

**Rules**
- U = -G M m/r; U(surface) = -G M m/R = -m g R.

**Worked example.** For m = 1 kg on the Earth's surface: U = -g R = -9.8 x 6.4 x 10^6 = -6.27 x 10^7 J.

**Common errors**
- Dropping the negative sign.
- Using U = mgh for large heights.

### 7.6 Escape speed

**Definition.** **Escape speed** is the minimum speed to project a body so that it escapes the gravitational pull and never returns.

**Key facts**
1. Total energy at infinity zero: (1/2) m v^2 - G M m/R = 0.
2. v(e) = sqrt(2 G M/R) = sqrt(2 g R).
3. For Earth v(e) = 11.2 km/s; for the Moon about 2.4 km/s.
4. Independent of the mass and direction of projection of the body.
5. v(e) = sqrt(2) v(orbital).

**Rules**
- v(e) = sqrt(2 g R) (m/s).

**Worked example.** v(e) = sqrt(2 x 9.8 x 6.4 x 10^6) = sqrt(1.254 x 10^8) = 1.12 x 10^4 m/s = 11.2 km/s.

**Common errors**
- Making it depend on the mass of the body.
- Mixing it up with orbital speed.

### 7.7 Earth satellites

**Definition.** An **earth satellite** is a body orbiting the earth under its gravitational attraction.

**Key facts**
1. Orbital speed v = sqrt(G M/(R + h)); near the surface v = sqrt(g R) = 7.9 km/s.
2. Time period T = 2 pi (R + h)/v; near the surface about 84 minutes.
3. Geostationary (parking) satellite: period 24 h, orbit in equatorial plane, height about 36000 km, same direction as Earth's rotation.
4. Polar satellites orbit at lower heights through the poles.
5. Weightlessness in a satellite: the body and the craft have the same acceleration, so there is zero apparent weight.

**Rules**
- T^2 = 4 pi^2 r^3/(G M); v is independent of the satellite's mass.

**Worked example.** Orbital speed at 6.4 x 10^6 m radius: sqrt(9.8 x 6.4 x 10^6) = sqrt(6.27 x 10^7) = 7.92 x 10^3 m/s.

**Common errors**
- Thinking there is no gravity in orbit.
- Saying heavier satellites orbit slower.

### 7.8 Energy of an orbiting satellite

**Definition.** The total mechanical energy of a satellite is the sum of its kinetic and (negative) potential energy.

**Key facts**
1. KE = G M m/(2r); PE = -G M m/r.
2. Total energy E = -G M m/(2r) = -KE = PE/2.
3. Negative total energy shows the satellite is bound.
4. Binding energy = G M m/(2r), energy to be supplied to free it.
5. Friction with air reduces r, so speed increases while E becomes more negative.

**Rules**
- E = -G M m/(2r) (J), r measured from Earth's centre.

**Worked example.** A 100 kg satellite at r = 7 x 10^6 m: E = -(6.67 x 10^-11 x 6 x 10^24 x 100)/(2 x 7 x 10^6) = -(4.0 x 10^16)/(1.4 x 10^7) = -2.86 x 10^9 J.

**Common errors**
- Writing total energy as positive.
- Using r = height instead of radius from the centre.

---

## Chapter 8 — Mechanical Properties of Solids

### 8.1 Stress and strain

**Definition.** **Stress** is the restoring force per unit area: stress = F/A (N/m^2, pascal). **Strain** is the fractional change in dimension: strain = change/original (no unit).

**Key facts**
1. Three types of stress and strain: longitudinal (tensile or compressive), shear, volumetric (hydraulic).
2. Longitudinal strain = delta L/L; shear strain = tan(theta) = angle theta in radians; volumetric strain = delta V/V.
3. Dimensions of stress [M L^-1 T^-2]; strain is dimensionless.
4. Elasticity is the property to regain shape on removal of force; plasticity is permanent deformation.

**Rules**
- Stress = F/A; strain = delta L/L.

**Worked example.** A wire of area 2 x 10^-6 m^2 carries 100 N: stress = 100/2 x 10^-6 = 5 x 10^7 N/m^2. If it stretches 1 mm in 2 m, strain = 0.001/2 = 5 x 10^-4.

**Common errors**
- Treating strain as having a unit.
- Using the original rather than the cross-sectional area.

### 8.2 Hooke's law

**Definition.** **Hooke's law:** within the elastic limit, stress is directly proportional to strain.

**Key facts**
1. Stress/strain = constant, called the modulus of elasticity.
2. For a spring, F = -k x.
3. Valid only up to the proportional limit.
4. Energy stored per unit volume = (1/2) x stress x strain.

**Rules**
- Stress = E x strain (E in N/m^2); U per unit volume = (1/2) E (strain)^2.

**Worked example.** A load stretches a steel wire elastically by 0.5 mm; doubling the load doubles the stretch to 1.0 mm (within the elastic limit).

**Common errors**
- Applying Hooke's law beyond the elastic limit.
- Confusing spring constant (N/m) with Young's modulus (N/m^2).

### 8.3 Stress–strain curve

**Definition.** The **stress-strain curve** plots stress against strain for a material loaded to fracture.

**Key facts**
1. O to A: proportional (Hooke's law) region; A is the proportional limit.
2. B: elastic limit (yield point); beyond B permanent set appears.
3. Yield point to plastic region; C is the ultimate tensile strength; D is the fracture (breaking) point.
4. Ductile materials (copper, iron) have a long plastic region; brittle materials (glass) break soon after the elastic limit.
5. Elastomers (rubber) can stretch to large strains but are not Hookean; they show elastic hysteresis.

**Rules**
- Slope of the linear portion = Young's modulus.

**Worked example.** A material whose curve gives stress 2 x 10^8 N/m^2 at strain 10^-3 in the linear part has Y = 2 x 10^11 N/m^2.

**Common errors**
- Using the slope of the plastic part as Y.
- Mixing up the elastic limit and the breaking point.

> **🧠 Mnemonic — points on the stress-strain curve**
> **"Please Eat Yellow Ugli Fruit"**
> P — Proportional limit
> E — Elastic limit
> Y — Yield point
> U — Ultimate tensile strength
> F — Fracture point
> *Why it sticks:* the points occur in this order as strain increases.

### 8.4 Elastic moduli

**Definition.** The **elastic moduli** are the ratios of stress to strain: Young's modulus Y (longitudinal), shear modulus G (rigidity), bulk modulus B (volumetric).

**Key facts**
1. Y = (F/A)/(delta L/L) = F L/(A delta L).
2. G = (F/A)/theta = shear stress/shear strain.
3. B = -p/(delta V/V); compressibility = 1/B.
4. Poisson's ratio = lateral strain/longitudinal strain (no unit).
5. Y is for solids only; B applies to solids, liquids, gases.
6. Typical: steel Y about 2 x 10^11 N/m^2 (greater than rubber, so steel is more elastic).

**Rules**
- Y = F L/(A delta L); B = -p V/delta V.

**Worked example.** A steel wire 2 m long, area 1 mm^2 (10^-6 m^2), Y = 2 x 10^11, load 200 N: delta L = F L/(A Y) = 200 x 2/(10^-6 x 2 x 10^11) = 400/(2 x 10^5) = 2 x 10^-3 m = 2 mm.

**Common errors**
- Using the diameter instead of area.
- Saying rubber is more elastic than steel.

### 8.5 Applications of elastic behaviour of materials

**Definition.** Applications use the knowledge of moduli and limits to design structures and tools.

**Key facts**
1. Cranes use ropes of many thin wires twisted together, safe load below the elastic limit, with a safety factor.
2. Bridges and beams use I-shaped girders: bending depression delta = W l^3/(4 b d^3 Y) for a beam of breadth b and depth d, so depth is more effective than breadth.
3. Hollow shafts and pillars give greater strength for the same material.
4. Maximum height of a mountain is limited by the elastic limit of rock (about 10 km on Earth).
5. Springs and shock absorbers use elastic energy.

**Rules**
- Safe load = breaking stress x area/safety factor.

**Worked example.** A wire has breaking stress 5 x 10^8 N/m^2 and area 10^-6 m^2 with safety factor 5: safe load = 5 x 10^8 x 10^-6/5 = 100 N.

**Common errors**
- Loading to the breaking point instead of well below the elastic limit.
- Saying breadth matters more than depth in a loaded beam.

---

## Chapter 9 — Mechanical Properties of Fluids

### 9.1 Pressure

**Definition.** **Pressure** is the normal force per unit area: P = F/A (pascal, N/m^2). A **fluid** is a substance that can flow (liquid or gas).

**Key facts**
1. Pressure at depth h in a liquid: P = P0 + rho g h; gauge pressure = rho g h.
2. Pascal's law: pressure applied to an enclosed fluid is transmitted undiminished everywhere (hydraulic lift: F2 = F1 A2/A1).
3. Atmospheric pressure at sea level = 1.013 x 10^5 Pa = 76 cm of mercury.
4. Pressure at the same level in a connected liquid is equal; it does not depend on container shape.
5. Archimedes: buoyant force = weight of fluid displaced; a body floats if its density is less than the fluid's.
6. Units: 1 atm = 1.013 x 10^5 Pa; 1 bar = 10^5 Pa.

**Rules**
- P = P0 + rho g h; F(buoyancy) = rho(fluid) V g.

**Worked example.** Pressure at 10 m in water (rho = 1000, g = 10): rho g h = 1000 x 10 x 10 = 10^5 Pa above atmospheric, so absolute = 2 x 10^5 Pa (approx). Hydraulic lift: A2/A1 = 50, F1 = 100 N gives F2 = 5000 N.

**Common errors**
- Using weight in place of pressure.
- Believing pressure depends on the shape of the vessel.

### 9.2 Streamline flow

**Definition.** **Streamline (steady) flow** is the flow in which every particle passing a point follows the same path with the same velocity. Flow becomes turbulent above the critical velocity.

**Key facts**
1. Equation of continuity: A1 v1 = A2 v2 (for an incompressible fluid), so velocity is greater in a narrow section.
2. Reynolds number Re = rho v D/eta; below about 1000 the flow is laminar, above about 2000 turbulent (intermediate unstable).
3. Streamlines never cross.
4. Mass conservation underlies continuity.

**Rules**
- A v = constant (m^3/s); Re = rho v D/eta (no unit).

**Worked example.** Water flows at 2 m/s through a pipe of cross-section 4 cm^2 into a section of 1 cm^2: v2 = 4 x 2/1 = 8 m/s.

**Common errors**
- Thinking speed is lower in the narrow part.
- Using different units for areas.

### 9.3 Bernoulli's principle

**Definition.** For steady, incompressible, non-viscous flow, the sum of pressure, kinetic energy per unit volume and potential energy per unit volume is constant along a streamline.

**Key facts**
1. P + (1/2) rho v^2 + rho g h = constant.
2. Applications: lift on an aerofoil, venturimeter, atomiser/sprayer, Magnus effect, speed of efflux v = sqrt(2 g h) (Torricelli).
3. Where speed is greater, pressure is lower (horizontal flow).
4. It is a statement of energy conservation.

**Rules**
- P1 + (1/2) rho v1^2 + rho g h1 = P2 + (1/2) rho v2^2 + rho g h2.

**Worked example.** Water leaves a hole 5 m below the surface (g = 10): v = sqrt(2 x 10 x 5) = 10 m/s.

**Common errors**
- Applying Bernoulli to viscous or turbulent flow without correction.
- Forgetting the height term in non-horizontal pipes.

### 9.4 Viscosity

**Definition.** **Viscosity** is the internal friction in a fluid that opposes relative motion between its layers. Newton's law: F = eta A (dv/dx).

**Key facts**
1. Coefficient of viscosity eta: SI unit pascal second (Pa s) or kg m^-1 s^-1; CGS unit poise (1 poise = 0.1 Pa s).
2. Viscosity of liquids decreases with temperature; of gases it increases.
3. Stokes' law: viscous drag F = 6 pi eta r v on a sphere.
4. Terminal velocity: v(t) = 2 r^2 (rho - sigma) g/(9 eta), where rho is the sphere's density and sigma the fluid's.
5. Dimensions of eta [M L^-1 T^-1].

**Rules**
- F = 6 pi eta r v; v(t) = 2 r^2 (rho - sigma) g/(9 eta).

**Worked example.** Steel ball r = 1 mm in glycerine (eta = 0.8 Pa s, rho = 7800, sigma = 1260, g = 10): v(t) = 2 x 10^-6 x 6540 x 10/(9 x 0.8) = 0.1308/7.2 = 0.018 m/s.

**Common errors**
- Thinking liquid viscosity rises with temperature.
- Using diameter in Stokes' law.

### 9.5 Surface tension

**Definition.** **Surface tension** S is the force per unit length acting on an imaginary line drawn on a liquid surface, or the surface energy per unit area.

**Key facts**
1. Unit N/m (or J/m^2); dimensions [M T^-2].
2. Decreases with rise of temperature; zero at the critical temperature; impurities (soap) reduce it.
3. Excess pressure inside a drop: 2S/r; inside a soap bubble (two surfaces): 4S/r.
4. Angle of contact: acute for wetting liquids (water on glass), obtuse for non-wetting (mercury on glass).
5. Capillary rise h = 2 S cos(theta)/(r rho g).
6. Work to enlarge surface = S x increase in area.

**Rules**
- h = 2 S cos(theta)/(r rho g); excess pressure = 2S/r (drop), 4S/r (bubble).

**Worked example.** Water in a capillary of radius 0.5 mm (S = 0.073 N/m, theta = 0, rho = 1000, g = 9.8): h = 2 x 0.073/(0.0005 x 1000 x 9.8) = 0.146/4.9 = 0.0298 m = 2.98 cm.

**Common errors**
- Using 2S/r for a soap bubble (it is 4S/r).
- Saying mercury rises in a glass capillary (it falls).

---

## Chapter 10 — Thermal Properties of Matter

### 10.1 Temperature and heat

**Definition.** **Temperature** is the degree of hotness of a body, determining the direction of heat flow. **Heat** is the energy that flows between bodies because of a temperature difference.

**Key facts**
1. SI unit of heat is joule; 1 calorie = 4.186 J.
2. Heat flows from higher to lower temperature until thermal equilibrium.
3. Temperature is a state property; heat is energy in transit.
4. Temperature measures the average kinetic energy of molecules.

**Rules**
- Q = m c delta T (J).

**Worked example.** Heat to warm 2 kg water by 10 degrees C (c = 4186 J/kg K): Q = 2 x 4186 x 10 = 83720 J.

**Common errors**
- Using temperature and heat interchangeably.
- Using calories with joules without converting.

### 10.2 Measurement of temperature

**Definition.** Temperature is measured with thermometers using a thermometric property on a chosen scale.

**Key facts**
1. Celsius: ice point 0, steam point 100 degrees; Fahrenheit 32 and 212; Kelvin 273.15 and 373.15.
2. Relation: C/5 = (F - 32)/9 = (K - 273)/5.
3. Types: liquid-in-glass, constant-volume gas thermometer (most accurate), resistance thermometer, thermocouple, pyrometer.
4. Absolute zero is 0 K = -273.15 degrees C.

**Rules**
- K = C + 273.15; F = (9/5) C + 32.

**Worked example.** 98.6 degrees F: C = (98.6 - 32) x 5/9 = 37 degrees C; K = 310 K.

**Common errors**
- Adding 273 to Fahrenheit.
- Using degrees symbol with kelvin.

### 10.3 Ideal-gas equation and absolute temperature

**Definition.** An **ideal gas** obeys P V = n R T at all pressures and temperatures. **Absolute temperature** is measured from absolute zero.

**Key facts**
1. Boyle: PV constant at constant T; Charles: V/T constant at constant P; Gay-Lussac: P/T constant at constant V.
2. Also P V = N k(B) T, with k(B) = 1.38 x 10^-23 J/K.
3. R = 8.31 J/(mol K).
4. At 0 K (extrapolated) ideal gas volume would be zero.
5. Real gases approach ideal behaviour at low pressure and high temperature.

**Rules**
- P V = n R T (P in Pa, V in m^3, T in K).

**Worked example.** Volume of 1 mole at STP (273 K, 1.013 x 10^5 Pa): V = (1 x 8.31 x 273)/(1.013 x 10^5) = 2268.6/101300 = 0.0224 m^3 = 22.4 litres.

**Common errors**
- Using Celsius in gas laws.
- Mixing litres with m^3.

### 10.4 Thermal expansion

**Definition.** **Thermal expansion** is the increase in dimensions of a body on heating.

**Key facts**
1. Linear: delta L = alpha L delta T; area: beta = 2 alpha; volume: gamma = 3 alpha.
2. alpha:beta:gamma = 1:2:3.
3. Gases expand most; liquids more than solids.
4. Anomalous expansion of water: contracts from 0 to 4 degrees C, maximum density at 4 degrees C; this keeps lakes liquid below ice.
5. Thermal stress = Y alpha delta T when expansion is prevented.

**Rules**
- L = L0 (1 + alpha delta T); unit of alpha is per K.

**Worked example.** A steel rail 20 m long, alpha = 1.2 x 10^-5 per K, heated by 30 K: delta L = 1.2 x 10^-5 x 20 x 30 = 7.2 x 10^-3 m = 7.2 mm.

**Common errors**
- Assuming water has maximum density at 0 degrees C.
- Using alpha for volume expansion.

### 10.5 Specific heat capacity

**Definition.** **Specific heat capacity** c is the heat required to raise the temperature of unit mass of a substance by one kelvin: c = Q/(m delta T).

**Key facts**
1. SI unit J kg^-1 K^-1; water c = 4186 J/kg K (1 cal/g degree C), highest among common liquids.
2. Molar specific heat C = Q/(n delta T), J mol^-1 K^-1.
3. Heat capacity = m c (J/K).
4. High c of water moderates climate and makes it a good coolant.

**Rules**
- Q = m c delta T.

**Worked example.** 500 J raises 0.1 kg of a metal by 10 K: c = 500/(0.1 x 10) = 500 J/kg K.

**Common errors**
- Confusing specific heat with heat capacity.
- Forgetting that c depends on the substance only.

### 10.6 Calorimetry

**Definition.** **Calorimetry** is the measurement of heat exchanged, using the principle that heat lost by hot bodies equals heat gained by cold bodies (no loss).

**Key facts**
1. Calorimeter is an insulated vessel (usually copper).
2. Principle of mixtures: heat lost = heat gained.
3. Water equivalent of a calorimeter = m c / c(water).

**Rules**
- m1 c1 (T1 - T) = m2 c2 (T - T2).

**Worked example.** 200 g metal at 100 degrees C dropped into 100 g water at 20 degrees C reaching 30 degrees C (c water = 4.2 J/g K): 200 x c x 70 = 100 x 4.2 x 10, so c = 4200/14000 = 0.30 J/g K.

**Common errors**
- Writing differences with the wrong sign.
- Ignoring the calorimeter's own heat capacity.

### 10.7 Change of state

**Definition.** **Change of state** (solid to liquid to gas) happens at constant temperature with absorption or release of **latent heat** L: Q = m L.

**Key facts**
1. Melting (fusion), vaporisation, sublimation; the reverse are freezing, condensation.
2. Latent heat of fusion of ice = 3.35 x 10^5 J/kg; of vaporisation of water = 22.6 x 10^5 J/kg.
3. Temperature stays constant during a change of state; heat goes into breaking bonds.
4. Boiling point rises with pressure; melting point of ice decreases with pressure (regelation).
5. Triple point of water: 273.16 K.

**Rules**
- Q = m L (J).

**Worked example.** Heat to convert 1 kg ice at 0 degrees C to water at 0 degrees C: 3.35 x 10^5 J. To then heat to 100 degrees C: 4186 x 100 = 4.19 x 10^5 J.

**Common errors**
- Applying m c delta T during the change of state.
- Mixing latent heats of fusion and vaporisation.

### 10.8 Heat transfer

**Definition.** Heat transfers by **conduction** (through matter, no bulk motion), **convection** (bulk motion of fluid) and **radiation** (electromagnetic waves, no medium).

**Key facts**
1. Conduction rate: Q/t = K A (T1 - T2)/L; K is thermal conductivity (W/m K).
2. Convection causes sea breezes and ventilation.
3. Radiation: Stefan-Boltzmann law E = sigma T^4 (for a black body, sigma = 5.67 x 10^-8 W m^-2 K^-4); Wien's law lambda(m) T = constant (2.9 x 10^-3 m K).
4. Good absorbers are good emitters (Kirchhoff).
5. Black body absorbs all radiation.

**Rules**
- H = K A delta T/L; power radiated P = e sigma A T^4.

**Worked example.** Copper rod K = 400, area 10^-4 m^2, length 0.5 m, ends 100 and 0 degrees C: H = 400 x 10^-4 x 100/0.5 = 8 W.

**Common errors**
- Using Celsius in Stefan's law.
- Saying convection can occur in solids.

> **🧠 Mnemonic — modes of heat transfer**
> **"CCR: Conduction, Convection, Radiation"**
> C — Conduction: solids, through contact (hot spoon)
> C — Convection: fluids, moving currents (boiling water)
> R — Radiation: no medium needed (Sun)
> *Why it sticks:* CCR runs from "needs solid matter" to "needs nothing".

### 10.9 Newton's law of cooling

**Definition.** The rate of loss of heat of a body is directly proportional to the difference in temperature between the body and its surroundings (for small differences).

**Key facts**
1. dT/dt = -K (T - T0).
2. Solution: T = T0 + (T1 - T0) e^(-Kt).
3. A cooling curve of T against t is exponential.
4. Valid for small temperature differences and forced convection.

**Rules**
- (T1 - T2)/t = K ((T1 + T2)/2 - T0).

**Worked example.** Water cools from 80 to 70 degrees C in 5 minutes in a room at 30 degrees C: 10/5 = K (75 - 30) gives K = 2/45 per min.

**Common errors**
- Using it for large temperature differences.
- Taking T0 as zero.

---

## Chapter 11 — Thermodynamics

### 11.1 Thermal equilibrium

**Definition.** Two systems are in **thermal equilibrium** when they have the same temperature, so no net heat flows between them when in contact.

**Key facts**
1. Equilibrium state: macroscopic properties do not change with time.
2. Adiabatic wall prevents heat flow; diathermic wall allows it.
3. Temperature is the property that decides thermal equilibrium.

**Rules**
- T(A) = T(B) at thermal equilibrium.

**Worked example.** A thermometer placed in hot water reads steadily after some time: it has reached thermal equilibrium with the water.

**Common errors**
- Saying equal heat content means equilibrium.
- Mixing up adiabatic and diathermic walls.

### 11.2 Zeroth law

**Definition.** **Zeroth law:** if two systems A and B are each in thermal equilibrium with a third system C, then A and B are in thermal equilibrium with each other.

**Key facts**
1. It justifies the concept of temperature and thermometers.
2. Named zeroth because it was recognised after the first and second laws but logically precedes them.

**Rules**
- A ~ C and B ~ C imply A ~ B.

**Worked example.** Bodies A and B both read 40 degrees C on the same thermometer; when brought in contact, no heat flows.

**Common errors**
- Confusing zeroth law with the first law.
- Forgetting the third system acts as the thermometer.

### 11.3 Heat, internal energy and work

**Definition.** **Internal energy U** is the sum of the kinetic and potential energies of the molecules of a system. Heat Q and work W are modes of energy transfer.

**Key facts**
1. U is a state function; Q and W are path functions.
2. For an ideal gas U depends only on temperature.
3. Work done by a gas in expansion: W = P delta V; area under the P-V curve.
4. Work is positive when the gas expands.

**Rules**
- W = integral of P dV (J); for constant pressure W = P (V2 - V1).

**Worked example.** A gas at 2 x 10^5 Pa expands from 1 to 3 litres: W = 2 x 10^5 x 2 x 10^-3 = 400 J.

**Common errors**
- Treating Q and W as state variables.
- Forgetting litres to m^3 conversion.

### 11.4 First law of thermodynamics

**Definition.** **First law:** the heat supplied to a system equals the increase in internal energy plus the work done by the system: delta Q = delta U + delta W.

**Key facts**
1. It is the law of conservation of energy for thermal systems.
2. Sign convention: Q positive when heat added; W positive when done by the gas.
3. Cyclic process: delta U = 0, so Q = W.
4. Isothermal: delta U = 0; adiabatic: delta Q = 0; isochoric: W = 0.

**Rules**
- delta Q = delta U + P delta V.

**Worked example.** 500 J of heat is given to a gas which does 200 J of work: delta U = 500 - 200 = 300 J.

**Common errors**
- Wrong sign for work done on the gas (then delta U = Q + W).
- Applying delta U = 0 to non-cyclic, non-isothermal processes.

### 11.5 Specific heat capacity

**Definition.** For a gas there are two molar specific heats: **Cp** at constant pressure and **Cv** at constant volume.

**Key facts**
1. Mayer's relation: Cp - Cv = R.
2. Ratio gamma = Cp/Cv: monatomic 5/3 (1.67), diatomic 7/5 (1.40), polyatomic (nonlinear) 4/3.
3. Cv = (f/2) R and Cp = (f/2 + 1) R, with f degrees of freedom.
4. Cp is greater than Cv because extra heat at constant pressure does work of expansion.

**Rules**
- Cp - Cv = R; Q = n Cv delta T (constant V); Q = n Cp delta T (constant P).

**Worked example.** Monatomic ideal gas, 1 mol heated by 10 K at constant volume: Q = (3/2)(8.31)(10) = 124.65 J.

**Common errors**
- Using Cp for constant volume heating.
- Using gamma = 5/3 for diatomic gases.

### 11.6 Thermodynamic state variables and equation of state

**Definition.** **State variables** (P, V, T, U) describe the equilibrium state of a system; the **equation of state** relates them, e.g. P V = n R T.

**Key facts**
1. Extensive variables depend on size (V, U, mass); intensive do not (P, T, density).
2. State variables are independent of the path.
3. Real gas equation (van der Waals): (P + a/V^2)(V - b) = R T per mole.
4. A P-V diagram shows the process path.

**Rules**
- P V = n R T for an ideal gas.

**Worked example.** n = 2 mol at 300 K and 8.31 x 10^5 Pa: V = 2 x 8.31 x 300/8.31 x 10^5 = 6 x 10^-3 m^3 = 6 litres.

**Common errors**
- Classifying pressure as extensive.
- Treating work or heat as state variables.

### 11.7 Thermodynamic processes

**Definition.** A **thermodynamic process** is the change of the state of a system. The main types are isothermal, isobaric, isochoric and adiabatic.

**Key facts**
1. Isothermal (T constant): P V = constant; W = n R T ln(V2/V1); delta U = 0.
2. Isochoric (V constant): W = 0; Q = delta U.
3. Isobaric (P constant): W = P delta V.
4. Adiabatic (Q = 0): P V^gamma = constant; W = (P1 V1 - P2 V2)/(gamma - 1) = n R (T1 - T2)/(gamma - 1).
5. Cyclic: returns to initial state.
6. Quasi-static process proceeds infinitely slowly through equilibrium states.

**Rules**
- Adiabatic: T V^(gamma-1) = constant; P^(1-gamma) T^gamma = constant.

**Worked example.** 1 mol ideal gas expands isothermally at 300 K to double volume: W = 8.31 x 300 x ln 2 = 2493 x 0.693 = 1728 J.

**Common errors**
- Applying P V = constant to an adiabatic process.
- Saying heat is absorbed in adiabatic expansion (the gas cools instead).

> **🧠 Mnemonic — thermodynamic processes and what stays constant**
> **"Iso-Thermal = Temperature, Iso-Baric = Pressure, Iso-Choric = Volume (Chora = space), Adiabatic = no heat"**
> Isothermal — T constant (delta U = 0)
> Isobaric — P constant (bar means pressure)
> Isochoric — V constant (W = 0)
> Adiabatic — Q = 0
> *Why it sticks:* the Greek root of each prefix names the quantity held fixed: thermo (heat/temperature), baros (weight/pressure), choros (space).

### 11.8 Second law of thermodynamics

**Definition.** **Kelvin-Planck statement:** no process is possible whose sole result is the absorption of heat from a reservoir and complete conversion into work. **Clausius statement:** no process is possible whose sole result is the transfer of heat from a colder to a hotter body.

**Key facts**
1. A heat engine absorbs Q1 from a hot source, does work W and rejects Q2 to a sink: efficiency eta = W/Q1 = 1 - Q2/Q1.
2. A refrigerator has coefficient of performance COP = Q2/W = T2/(T1 - T2) for an ideal one.
3. No engine has efficiency 100% because Q2 is always greater than zero.
4. The two statements are equivalent.

**Rules**
- eta = 1 - Q2/Q1; COP = Q2/(Q1 - Q2).

**Worked example.** An engine takes 1000 J and rejects 600 J: W = 400 J; eta = 400/1000 = 40%.

**Common errors**
- Thinking a refrigerator violates the second law (external work is supplied).
- Quoting efficiency above 100%.

### 11.9 Reversible and irreversible processes

**Definition.** A **reversible process** can be retraced exactly in the opposite direction so that both the system and the surroundings return to their initial states; otherwise the process is **irreversible**.

**Key facts**
1. Reversible: quasi-static, no friction or dissipative effects, always in equilibrium (an ideal concept).
2. Irreversible: friction, free expansion, mixing, heat flow across a finite temperature difference, rusting, spontaneous diffusion.
3. All natural processes are irreversible.
4. Entropy of an isolated system increases in an irreversible process.

**Rules**
- Reversible needs infinitely slow change and no dissipation.

**Worked example.** Slow isothermal compression of a gas in a frictionless piston with a heat reservoir at the same temperature approximates a reversible process; free expansion into a vacuum cannot be reversed without external work.

**Common errors**
- Calling slow processes automatically reversible even with friction.
- Treating real processes as reversible.

### 11.10 Carnot engine

**Definition.** The **Carnot engine** is an ideal reversible engine working between two temperatures T1 (source) and T2 (sink), operating in the Carnot cycle.

**Key facts**
1. The cycle: isothermal expansion at T1, adiabatic expansion, isothermal compression at T2, adiabatic compression.
2. Efficiency eta = 1 - T2/T1 (temperatures in kelvin).
3. Carnot's theorem: no engine working between two given temperatures is more efficient than a Carnot engine; all reversible engines between the same temperatures have the same efficiency.
4. Efficiency is 100% only if T2 = 0 K, which is unattainable.
5. Q2/Q1 = T2/T1.

**Rules**
- eta = 1 - T2/T1; work W = Q1 - Q2.

**Worked example.** A Carnot engine between 500 K and 300 K: eta = 1 - 300/500 = 0.4 = 40%. If it takes 2000 J, W = 800 J.

**Common errors**
- Using Celsius temperatures.
- Believing efficiency depends on the working substance.

> **🧠 Mnemonic — the four steps of the Carnot cycle**
> **"I-A-I-A": Isothermal, Adiabatic, Isothermal, Adiabatic**
> I — isothermal expansion (heat absorbed at T1)
> A — adiabatic expansion (cools T1 to T2)
> I — isothermal compression (heat rejected at T2)
> A — adiabatic compression (warms T2 to T1)
> *Why it sticks:* the two step types alternate, I-A-I-A, like a heartbeat with expansion first, then compression.

---

## Chapter 12 — Kinetic Theory

### 12.1 Molecular nature of matter

**Definition.** Matter is made of tiny particles (atoms and molecules) in constant motion, with spaces between them and forces of attraction and repulsion.

**Key facts**
1. Dalton's atomic theory; Gay-Lussac's law of combining volumes; Avogadro's law: equal volumes of gases at the same T and P contain equal numbers of molecules.
2. Avogadro number N(A) = 6.02 x 10^23 per mole; 1 mole of any gas at STP occupies 22.4 litres.
3. Atomic size is about 1 angstrom (10^-10 m).
4. Evidence: diffusion, Brownian motion.

**Rules**
- Number of molecules N = n N(A).

**Worked example.** 4 g of helium (molar mass 4 g/mol) is 1 mol and contains 6.02 x 10^23 atoms.

**Common errors**
- Confusing mole with mass.
- Giving atomic size in nanometres wrongly (1 angstrom = 0.1 nm).

### 12.2 Behaviour of gases

**Definition.** Gases at low pressure and high temperature approximately follow the ideal gas laws.

**Key facts**
1. Boyle's law (P V = constant at constant T), Charles's law (V/T), Gay-Lussac's law (P/T), Dalton's law of partial pressures: P = P1 + P2 + ...
2. Graphs: P-V is a hyperbola for isothermal change; V-T is a straight line through absolute zero.
3. Real gases deviate at high pressure and low temperature.

**Rules**
- P1 V1/T1 = P2 V2/T2.

**Worked example.** A gas at 1 atm, 300 K and 2 L is compressed to 4 atm at 300 K: V2 = 1 x 2/4 = 0.5 L.

**Common errors**
- Using Celsius.
- Applying Boyle's law when T changes.

### 12.3 Kinetic theory of an ideal gas

**Definition.** Kinetic theory explains gas properties by molecular motion: pressure arises from molecular collisions on the walls.

**Key facts**
1. Assumptions: molecules are point masses, in random motion, collisions elastic, no intermolecular forces except during collision, collision time negligible.
2. Pressure P = (1/3) rho v(rms)^2 = (1/3)(N m/V) v(rms)^2.
3. Average KE per molecule = (3/2) k(B) T, so temperature measures average KE.
4. v(rms) = sqrt(3 k(B) T/m) = sqrt(3 R T/M); v(rms) is proportional to sqrt(T) and inversely to sqrt(M).
5. Ratio v(mp) : v(avg) : v(rms) = sqrt(2) : sqrt(8/pi) : sqrt(3).

**Rules**
- P V = (1/3) N m v(rms)^2; KE per mole = (3/2) R T.

**Worked example.** v(rms) of oxygen at 300 K (M = 0.032 kg/mol): sqrt(3 x 8.31 x 300/0.032) = sqrt(233719) = 483 m/s.

**Common errors**
- Using molar mass in grams in v(rms).
- Saying all molecules have the same speed.

### 12.4 Law of equipartition of energy

**Definition.** **Law of equipartition:** in thermal equilibrium at temperature T, each degree of freedom contributes (1/2) k(B) T of energy per molecule.

**Key facts**
1. Degrees of freedom f: monatomic 3; diatomic rigid 5 (3 translational + 2 rotational); vibrations add 2 at high temperature.
2. Total energy per mole U = (f/2) R T.
3. Cv = (f/2) R; Cp = (f/2 + 1) R; gamma = 1 + 2/f.
4. Monatomic gamma = 5/3; diatomic 7/5.

**Rules**
- E per molecule = (f/2) k(B) T.

**Worked example.** Internal energy of 2 mol of diatomic gas at 300 K: (5/2) x 2 x 8.31 x 300 = 12465 J.

**Common errors**
- Counting vibrational modes at ordinary temperature.
- Forgetting each vibrational mode counts twice (kinetic and potential).

> **🧠 Mnemonic — degrees of freedom of a gas molecule**
> **"3, 5, 6"**: Monatomic 3, Diatomic 5, Triatomic nonlinear 6
> 3 — monatomic (3 translations)
> 5 — diatomic (3 translations + 2 rotations)
> 6 — nonlinear polyatomic (3 + 3)
> *Why it sticks:* the numbers rise 3, 5, 6 as molecules get more complex.

### 12.5 Specific heat capacity

**Definition.** Kinetic theory predicts molar specific heats from degrees of freedom: Cv = (f/2) R, Cp = Cv + R.

**Key facts**
1. Monatomic: Cv = 3R/2 = 12.5 J/mol K; Cp = 5R/2.
2. Diatomic: Cv = 5R/2, Cp = 7R/2 (at ordinary temperatures).
3. Solids: law of Dulong and Petit, C = 3R = 24.9 J/mol K.
4. Liquid water has an unusually high specific heat (4186 J/kg K) compared with the solid value predicted by Dulong and Petit.
5. Quantum effects freeze some modes at low temperature, so Cv varies with T.

**Rules**
- C(solid) = 3R; Cp - Cv = R.

**Worked example.** Heat 3 mol of a diatomic gas by 20 K at constant pressure: Q = 3 x (7/2) x 8.31 x 20 = 1745 J.

**Common errors**
- Applying Dulong-Petit at very low temperature.
- Giving the monatomic value for diatomic gases.

### 12.6 Mean free path

**Definition.** The **mean free path** is the average distance a molecule travels between two successive collisions.

**Key facts**
1. lambda = 1/(sqrt(2) pi n d^2), where n is the number density and d the molecular diameter.
2. Inversely proportional to the number density and the square of the diameter.
3. At constant temperature, lambda increases when pressure decreases.
4. For air at STP, lambda is about 10^-7 m, about 10^3 times the molecular diameter.

**Rules**
- lambda = k(B) T/(sqrt(2) pi d^2 P).

**Worked example.** If n doubles at constant d, the mean free path is halved.

**Common errors**
- Writing lambda proportional to d instead of 1/d^2.
- Forgetting the sqrt(2) from relative motion.

---

## Chapter 13 — Oscillations

### 13.1 Periodic and oscillatory motion

**Definition.** **Periodic motion** repeats itself at regular intervals. **Oscillatory motion** is a to-and-fro periodic motion about a mean position.

**Key facts**
1. Period T (s), frequency f = 1/T (Hz), angular frequency omega = 2 pi f.
2. Displacement can be a sine or cosine function of time.
3. Every oscillation is periodic, but not every periodic motion is oscillatory (e.g. uniform circular motion).
4. Examples: pendulum, spring mass, tuning fork.

**Rules**
- f = 1/T; omega = 2 pi/T.

**Worked example.** A pendulum making 30 oscillations in 60 s has T = 2 s and f = 0.5 Hz.

**Common errors**
- Confusing period with frequency.
- Saying all periodic motion is oscillatory.

### 13.2 Simple harmonic motion

**Definition.** **Simple harmonic motion (SHM)** is oscillatory motion in which the restoring force (acceleration) is proportional to the displacement from the mean position and is directed towards it.

**Key facts**
1. x(t) = A cos(omega t + phi), with amplitude A, phase (omega t + phi), initial phase phi.
2. Period T = 2 pi/omega.
3. Spring-mass: omega = sqrt(k/m), T = 2 pi sqrt(m/k).
4. Springs: series 1/k = 1/k1 + 1/k2, parallel k = k1 + k2.
5. Displacement, velocity and acceleration are all sinusoidal with the same period.

**Rules**
- x = A sin(omega t + phi); T independent of amplitude.

**Worked example.** A 0.5 kg mass on a spring of k = 200 N/m: T = 2 pi sqrt(0.5/200) = 2 pi x 0.05 = 0.314 s.

**Common errors**
- Making the period depend on amplitude.
- Calling any to-and-fro motion SHM.

### 13.3 SHM and uniform circular motion

**Definition.** The projection of a particle in uniform circular motion on a diameter executes SHM; the radius of the circle is the amplitude and the angular speed is omega.

**Key facts**
1. The reference circle method relates the phase of SHM to the angle of the particle.
2. x = A cos(omega t + phi) is the x-projection.
3. Speed of the circular motion equals the maximum SHM speed A omega.

**Rules**
- omega (SHM) = omega (circular) = 2 pi/T.

**Worked example.** A particle moves on a circle of radius 5 cm with period 2 s. Its shadow executes SHM with A = 5 cm, omega = pi rad/s, and maximum speed 5 x pi = 15.7 cm/s.

**Common errors**
- Equating SHM period with something other than the circle's period.
- Mixing phase angle units.

### 13.4 Velocity and acceleration in SHM

**Definition.** Velocity v = dx/dt and acceleration a = dv/dt are obtained by differentiating the displacement x = A cos(omega t + phi).

**Key facts**
1. v = -A omega sin(omega t + phi) = +/- omega sqrt(A^2 - x^2).
2. a = -omega^2 x; maximum a = omega^2 A at the extremes.
3. Velocity is maximum (A omega) at the mean position and zero at the extremes; acceleration is zero at the mean position.
4. Velocity leads displacement by 90 degrees (pi/2); acceleration is 180 degrees out of phase with displacement.

**Rules**
- v = omega sqrt(A^2 - x^2); a = -omega^2 x.

**Worked example.** A = 0.1 m, T = 2 s: omega = pi; v(max) = 0.314 m/s; a(max) = pi^2 x 0.1 = 0.987 m/s^2. At x = 0.06 m: v = pi sqrt(0.01 - 0.0036) = pi x 0.08 = 0.251 m/s.

**Common errors**
- Thinking acceleration is maximum at the mean position.
- Dropping the negative sign in a = -omega^2 x.

### 13.5 Force law for SHM

**Definition.** The force on a body in SHM is the restoring force F = -k x, with k = m omega^2.

**Key facts**
1. Force is linear in displacement and opposes it.
2. The constant k (force per unit displacement) determines the period: T = 2 pi sqrt(m/k).
3. Any system with F = -k x (or torque proportional to angle) is a harmonic oscillator.
4. Force is zero at the mean position and maximum at the extremes.

**Rules**
- F = -k x = -m omega^2 x.

**Worked example.** A 2 kg mass oscillates with omega = 5 rad/s: k = 2 x 25 = 50 N/m. At x = 0.1 m, F = -5 N.

**Common errors**
- Using F = k x without the minus sign.
- Confusing k with omega.

### 13.6 Energy in SHM

**Definition.** The total mechanical energy of a particle in SHM is constant, interchanging between kinetic and potential energy.

**Key facts**
1. KE = (1/2) m omega^2 (A^2 - x^2); PE = (1/2) m omega^2 x^2.
2. Total E = (1/2) m omega^2 A^2 = (1/2) k A^2.
3. KE is maximum and PE zero at the mean position; PE maximum and KE zero at the extremes.
4. KE and PE oscillate with frequency twice that of the SHM; their average over a period is E/2 each.
5. KE = PE at x = A/sqrt(2).

**Rules**
- E = (1/2) k A^2 (J).

**Worked example.** m = 0.2 kg, A = 0.05 m, omega = 10 rad/s: E = 0.5 x 0.2 x 100 x 0.0025 = 0.025 J.

**Common errors**
- Saying energy is zero at the extreme position.
- Saying the period of KE is the same as of the SHM.

### 13.7 The simple pendulum

**Definition.** A **simple pendulum** is a small bob of mass m suspended from a fixed point by a light inextensible string of length l.

**Key facts**
1. For small angles (below about 10 degrees) motion is SHM: T = 2 pi sqrt(l/g).
2. Independent of mass and amplitude (for small amplitudes).
3. Seconds pendulum: T = 2 s, length about 0.994 m (approximately 1 m).
4. In a lift accelerating upward T = 2 pi sqrt(l/(g + a)); in free fall T is infinite.
5. If the length is the effective length (string plus bob radius), T changes accordingly; T increases with l and on the Moon (smaller g).

**Rules**
- T = 2 pi sqrt(l/g); g = 4 pi^2 l/T^2.

**Worked example.** l = 1 m, g = 9.8: T = 2 pi sqrt(1/9.8) = 6.283 x 0.3194 = 2.007 s. If l = 0.25 m: T = 1.0 s.

**Common errors**
- Including mass in the formula.
- Using large amplitudes with the small-angle result.

> **🧠 Mnemonic — what affects the pendulum period**
> **"L up, G down; Mass and Amplitude never"**
> L — length: T increases with the square root of l
> G — gravity: T decreases with the square root of g
> M, A — no dependence on mass or (small) amplitude
> *Why it sticks:* T = 2 pi sqrt(l/g) has only l and g in it.

---

## Chapter 14 — Waves

### 14.1 Transverse and longitudinal waves

**Definition.** A **wave** is a disturbance that transfers energy without transferring matter. In a **transverse wave** particles vibrate perpendicular to the direction of propagation; in a **longitudinal wave** they vibrate parallel to it.

**Key facts**
1. Transverse: crests and troughs; occurs in solids and on liquid surfaces (also strings); light is transverse.
2. Longitudinal: compressions and rarefactions; sound in air is longitudinal, travels in solids, liquids and gases.
3. Wavelength lambda: distance between two successive crests (or compressions); v = f lambda.
4. Mechanical waves need a medium; electromagnetic waves do not.

**Rules**
- v = f lambda = lambda/T (m/s).

**Worked example.** A wave with f = 50 Hz and lambda = 2 m has v = 100 m/s.

**Common errors**
- Calling sound a transverse wave in air.
- Saying the medium moves along with the wave.

> **🧠 Mnemonic — wave types and particle motion**
> **"T = Tilted (right angle), L = Along"**
> T — Transverse: particles move at a right angle (up-down) to wave travel
> L — Longitudinal: particles move Along the wave direction
> *Why it sticks:* T looks like a perpendicular cross; L lines up along the path.

### 14.2 Displacement relation in a progressive wave

**Definition.** A **progressive (travelling) wave** moving along +x has displacement y(x, t) = A sin(k x - omega t + phi).

**Key facts**
1. Angular wave number k = 2 pi/lambda (rad/m); omega = 2 pi f; v = omega/k.
2. A wave moving in the -x direction: y = A sin(k x + omega t).
3. Phase = k x - omega t + phi; path difference delta x corresponds to phase difference (2 pi/lambda) delta x.
4. Particle velocity = dy/dt differs from wave speed.

**Rules**
- y = A sin(k x - omega t); k = 2 pi/lambda.

**Worked example.** y = 0.02 sin(2 x - 10 t): k = 2 rad/m, omega = 10 rad/s; v = 10/2 = 5 m/s; lambda = 2 pi/2 = 3.14 m.

**Common errors**
- Confusing wave speed with particle speed.
- Missing the sign of the term that sets direction.

### 14.3 The speed of a travelling wave

**Definition.** The speed of a mechanical wave depends on the properties of the medium (elasticity and inertia).

**Key facts**
1. Transverse wave on a string: v = sqrt(T/mu), with tension T (N) and linear mass density mu (kg/m).
2. Longitudinal wave in a fluid: v = sqrt(B/rho); in a solid rod v = sqrt(Y/rho).
3. Speed of sound in air: Newton's formula v = sqrt(P/rho) (about 280 m/s) was corrected by Laplace to v = sqrt(gamma P/rho) (about 332 m/s at 0 degrees C), as compressions are adiabatic.
4. Speed of sound is proportional to sqrt(T); increases by about 0.61 m/s per degree C; independent of pressure at constant temperature; more in humid air.

**Rules**
- v = sqrt(T/mu); v = sqrt(gamma P/rho).

**Worked example.** A string of mass 5 g and length 1 m under tension 20 N: mu = 0.005 kg/m; v = sqrt(20/0.005) = sqrt(4000) = 63.2 m/s.

**Common errors**
- Using the isothermal Newton formula for sound.
- Using total mass instead of mass per unit length.

### 14.4 The principle of superposition

**Definition.** **Principle of superposition:** when two or more waves overlap, the resultant displacement at any point is the algebraic (vector) sum of the individual displacements.

**Key facts**
1. Constructive interference: path difference n lambda, amplitude A1 + A2.
2. Destructive interference: path difference (n + 1/2) lambda, amplitude |A1 - A2|.
3. Intensity is proportional to amplitude squared.
4. Standing waves formed by two identical waves travelling in opposite directions: nodes (zero displacement) and antinodes (maximum).
5. String fixed at both ends: f(n) = n v/(2L), n = 1, 2, 3 (all harmonics). Open pipe: f = n v/(2L), n = 1, 2, 3; closed pipe: f = (2n - 1) v/(4L), only odd harmonics.
6. Node-to-node distance is lambda/2.

**Rules**
- y = y1 + y2; fundamental frequency of a string f1 = v/(2L).

**Worked example.** String of length 0.5 m with v = 100 m/s: f1 = 100/(2 x 0.5) = 100 Hz; second harmonic 200 Hz. A closed pipe 0.25 m (v = 340): f1 = 340/1 = 340 Hz, next 1020 Hz.

**Common errors**
- Thinking waves destroy each other in destructive interference (energy is redistributed).
- Giving even harmonics for a closed pipe.

> **🧠 Mnemonic — closed versus open pipe harmonics**
> **"Closed = Cut-down (odd only); Open = Ordinary (all)"**
> Closed pipe — only odd harmonics (1, 3, 5), f = (2n - 1) v/4L
> Open pipe — all harmonics (1, 2, 3), f = n v/2L
> *Why it sticks:* closed (C) has Cut-down series, open (O) has Ordinary full series.

### 14.5 Reflection of waves

**Definition.** **Reflection** is the turning back of a wave at a boundary. At a rigid (fixed) boundary the reflected wave is inverted (phase change of pi); at a free boundary there is no phase change.

**Key facts**
1. Laws: the angle of incidence equals the angle of reflection.
2. Incident and reflected waves superpose to give standing waves: node at a fixed end, antinode at a free end.
3. In a closed pipe the closed end is a node (displacement) and the open end an antinode.
4. Echo needs the reflecting surface at least 17 m away (0.1 s persistence of hearing, v = 340 m/s).

**Rules**
- Fixed end: y(reflected) = -y(incident) at the boundary.

**Worked example.** A man hears an echo 2 s after shouting at a cliff: distance = 340 x 2/2 = 340 m.

**Common errors**
- Putting an antinode at a fixed end.
- Forgetting to halve the time for an echo.

### 14.6 Beats

**Definition.** **Beats** are the periodic variations in loudness produced by superposing two sound waves of slightly different frequencies.

**Key facts**
1. Beat frequency = |f1 - f2| (Hz).
2. Beats are heard clearly when the difference is less than about 10 Hz.
3. Amplitude varies as 2A cos(pi (f1 - f2) t), resulting intensity maxima per second = |f1 - f2|.
4. Applications: tuning musical instruments.
5. Loading a tuning fork with wax lowers its frequency; filing raises it.

**Rules**
- f(beat) = f1 - f2 (difference), beat period = 1/|f1 - f2|.

**Worked example.** Forks of 256 Hz and 260 Hz give 4 beats per second; one beat every 0.25 s.

**Common errors**
- Adding the frequencies instead of subtracting.
- Applying the beat idea to waves of widely different frequencies.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | the seven SI base units | "Many Kind Strangers Always Keep Making Candles" | M — metre (length); K — kilogram (mass); S — second (time); A — ampere (current); K — kelvin (temperature); M — mole (amount of substance); C — candela (luminous intensity) |
| 2 | which zeros count | "Sandwiched and Trailing-after-point count; Leading never" | S — zeros Sandwiched between non-zero digits count; T — Trailing zeros after a decimal point count; L — Leading zeros never count |
| 3 | the three equations of motion | "VUAT, SUTA, VUAS"** (Very Useful: Add Time) | v = u + a t (VUAT: no s); s = u t + half a t^2 (SUTA: no v); v^2 = u^2 + 2 a s (VUAS: no t) |
| 4 | projectile formulas | "T-H-R: Twice, Half, Square" | T — Time of flight: 2 u sin(theta) / g (the "2" is Twice); H — Height: u^2 sin^2(theta) / 2g (the "2g" is Half-the-g, sin Squared); R — Range: u^2 sin(2 theta) / g (sin of Double angle) |
| 5 | three kinds of inertia | "R-M-D: Rest, Motion, Direction" | R — Rest: passenger falls back when bus starts; M — Motion: passenger falls forward when bus stops; D — Direction: passenger thrown sideways on a sharp turn |
| 6 | Newton's three laws | "I-F-A": Inertia, Force, Action-reaction | I — first law: Inertia (no net force, no change); F — second law: F = m a; A — third law: Action equals opposite Reaction |
| 7 | conserved quantities in collisions | "M always, KE only if Elastic" | M — Momentum is conserved in every collision; K — Kinetic energy is conserved only when the collision is Elastic |
| 8 | cyclic order of unit vector cross products | "i-j-k, forward is plus" | i x j = k; j x k = i; k x i = j; (reverse order gives a minus sign) |
| 9 | moments of inertia coefficients (about the symmetry axis) | "Ring 1, Disc Half, Sphere Two-fifths" | Ring — M R^2 (1); Disc / solid cylinder — (1/2) M R^2; Solid sphere — (2/5) M R^2; Hollow sphere — (2/3) M R^2 |
| 10 | Kepler's three laws | "O-A-P: Orbits, Areas, Periods" | O — Orbits are ellipses; A — equal Areas in equal times; P — Period squared is proportional to distance cubed |
| 11 | points on the stress-strain curve | "Please Eat Yellow Ugli Fruit" | P — Proportional limit; E — Elastic limit; Y — Yield point; U — Ultimate tensile strength; F — Fracture point |
| 12 | modes of heat transfer | "CCR: Conduction, Convection, Radiation" | C — Conduction: solids, through contact (hot spoon); C — Convection: fluids, moving currents (boiling water); R — Radiation: no medium needed (Sun) |
| 13 | thermodynamic processes and what stays constant | "Iso-Thermal = Temperature, Iso-Baric = Pressure, Iso-Choric = Volume (Chora = space), Adiabatic = no heat" | Isothermal — T constant (delta U = 0); Isobaric — P constant (bar means pressure); Isochoric — V constant (W = 0); Adiabatic — Q = 0 |
| 14 | the four steps of the Carnot cycle | "I-A-I-A": Isothermal, Adiabatic, Isothermal, Adiabatic | I — isothermal expansion (heat absorbed at T1); A — adiabatic expansion (cools T1 to T2); I — isothermal compression (heat rejected at T2); A — adiabatic compression (warms T2 to T1) |
| 15 | degrees of freedom of a gas molecule | "3, 5, 6"**: Monatomic 3, Diatomic 5, Triatomic nonlinear 6 | 3 — monatomic (3 translations); 5 — diatomic (3 translations + 2 rotations); 6 — nonlinear polyatomic (3 + 3) |
| 16 | what affects the pendulum period | "L up, G down; Mass and Amplitude never" | L — length: T increases with the square root of l; G — gravity: T decreases with the square root of g; M, A — no dependence on mass or (small) amplitude |
| 17 | wave types and particle motion | "T = Tilted (right angle), L = Along" | T — Transverse: particles move at a right angle (up-down) to wave travel; L — Longitudinal: particles move Along the wave direction |
| 18 | closed versus open pipe harmonics | "Closed = Cut-down (odd only); Open = Ordinary (all)" | Closed pipe — only odd harmonics (1, 3, 5), f = (2n - 1) v/4L; Open pipe — all harmonics (1, 2, 3), f = n v/2L |

---

## Sources
- *Physics, Intermediate First Year*, Telugu Akademi (prescribed textbook, Board of Intermediate Education, Andhra Pradesh); serves both Science-PCM and Science-PCB.
- Parent syllabus: `../AP_Class-11_Science-PCM.md`, section 3.2 Physics (14 chapters, superset for PCB).
- Standard values and definitions follow the NCERT Class 11 Physics treatment, which the Telugu Akademi book mirrors in content; where the Telugu Akademi book rounds a constant differently, use the textbook value.

> ⚠️ Unverified — chapter-level scope for PCB students (which chapters, if any, are trimmed in the PCB scheme) was not confirmed against a BIEAP circular; the PCM table is used as the superset.
