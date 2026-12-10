---
notes_for: school|HR|Class-12|Vocational
board: BSEH
level: Class 12 (Senior Secondary, NSQF Vocational)
subject: Media and Entertainment (MED 975)
textbook: BSEH NSQF syllabus 2025-26; PSSCIVE Media and Entertainment (3D animation) Class 12 handbook
session: 2026-27
mnemonic_count: 3
last_written: 2026-10-17
---

# BSEH Class 12 — Media and Entertainment (MED 975): Complete Study Notes
*Based on the syllabus in `../HR_Class-12_Vocational.md` §3.5 · Textbook: BSEH NSQF syllabus 2025-26; PSSCIVE Media and Entertainment (3D animation) Class 12 handbook*

## How to use these notes
Each `##` is a syllabus unit and each `###` a session/sub-topic from the BSEH NSQF syllabus. Every sub-topic follows Definition, Key facts, Rules, Worked example, Common errors; mnemonic blocks are collected in the Master List at the end.

> ⚠️ Unverified — Unit and session names follow BSEH's 2025-26 NSQF document as transcribed in the parent file; no 2026-27 release was found. Content below is general textbook-level knowledge of the sector and may differ in detail from the BSEH/PSSCIVE student handbook.

---

## Unit 1 — Introduction to 3D (10 marks)
> ⚠️ Unverified — BSEH session-level topics were not transcribed; sub-topics below are standard content for each unit.

### 1.1 3D concepts and the animation pipeline
**Definition.** **3D computer graphics** represents objects with width, height and depth (X, Y, Z axes) in a virtual space.
**Key facts**
1. Pipeline: pre-production (story, storyboard, concept art), production (modelling, texturing, rigging, animation, lighting, rendering), post-production (compositing, editing, sound)
2. Applications: films, games, advertising, architecture, VR
3. Primitive shapes: cube, sphere, cylinder, cone
**Rules**
- Coordinates are given as (X, Y, Z)
**Worked example.** A cube at (2, 0, 3) sits 2 units along X and 3 along Z from the origin.
**Common errors.** Mixing the pipeline order.
> **🧠 Mnemonic — 3D pipeline**
> **MTRALR**
> M — Model
> T — Texture
> R — Rig
> A — Animate
> L — Light
> R — Render
> *Why it sticks:* "My Team Really Adores Lovely Renders".

### 1.2 Modelling basics: vertices, edges and faces
**Definition.** A **polygon mesh** is built from vertices, edges and faces.
**Key facts**
1. Vertex = point, edge = line between two vertices, face = enclosed area (triangle or quad)
2. Techniques: polygon, NURBS, subdivision
3. Quads preferred for clean deformation
**Rules**
- Keep topology clean
**Worked example.** A cube has 8 vertices, 12 edges, 6 faces; check Euler: V − E + F = 8 − 12 + 6 = 2.
**Common errors.** Confusing vertex and edge.

### 1.3 Principles of animation
**Definition.** The **12 principles of animation** (Disney) guide believable motion.
**Key facts**
1. Squash and stretch, anticipation, staging, straight-ahead and pose-to-pose, follow-through and overlapping action, slow in and slow out, arcs, secondary action, timing, exaggeration, solid drawing, appeal
2. Frame rate: 24 fps for film
**Rules**
- Frames = seconds × fps
**Worked example.** A 5-second shot at 24 fps = 120 frames.
**Common errors.** Ignoring timing and weight.

---

## Unit 2 — Autodesk Maya (10 marks)

### 2.1 Maya interface and navigation
**Definition.** **Autodesk Maya** is professional 3D software for modelling, animation, simulation and rendering.
**Key facts**
1. Interface: menu sets, shelf, viewport, channel box, attribute editor, outliner, timeline
2. Navigate with Alt + mouse buttons: tumble, track, zoom
3. Project folder structure
**Rules**
- Set the project before saving scenes
**Worked example.** Alt + left mouse rotates the view in the viewport.
**Common errors.** Working without setting a project.

### 2.2 Creating and transforming objects
**Definition.** **Transformations** move, rotate and scale objects.
**Key facts**
1. Shortcuts: W move, E rotate, R scale, Q select
2. Pivot point and freeze transformations
3. Duplicate, group, parent
4. Delete history
**Rules**
- Freeze transformations before rigging
**Worked example.** Create a polygon cube, press R and scale uniformly.
**Common errors.** Leaving construction history.
> **🧠 Mnemonic — Maya shortcuts**
> **QWER**
> Q — Select
> W — Move
> E — Rotate
> R — Scale
> *Why it sticks:* Read left to right on the keyboard.

### 2.3 Basic animation and keyframes
**Definition.** A **keyframe** records a value at a given time; the software interpolates in-between frames.
**Key facts**
1. Set key with S
2. Timeline, graph editor, tangents
3. Playback range
**Rules**
- Two keys define motion
**Worked example.** Key a ball at frame 1 at X=0 and frame 24 at X=10; it travels in 1 second at 24 fps.
**Common errors.** Forgetting to key attributes.

---

## Unit 3 — Various Types of Surface Materials (8 marks)

### 3.1 Material types and properties
**Definition.** A **material** defines how a surface reacts to light.
**Key facts**
1. Properties: colour, specularity, reflectivity, transparency, bump, roughness
2. Types: Lambert (matte), Phong, Blinn, Arnold standard surface
3. Real materials: metal, glass, wood, fabric
**Rules**
- Match properties to real materials
**Worked example.** Glass has high transparency and reflectivity.
**Common errors.** Over-high specular.

### 3.2 Applying and editing materials
**Definition.** **Assigning** a material applies shading to a mesh.
**Key facts**
1. Hypershade editor
2. Assign to faces or objects
3. Edit colour, texture
**Rules**
- Name materials clearly
**Worked example.** Assign Lambert to a wall for a matte finish.
**Common errors.** Unnamed materials.

---

## Unit 4 — Shading Networks in Autodesk Maya (10 marks)

### 4.1 Nodes and connections
**Definition.** A **shading network** links nodes (textures, utilities, materials) to define a surface.
**Key facts**
1. Nodes: file, ramp, bump, place2dTexture
2. Connect output to input channels
3. Shading group links material and geometry
**Rules**
- Connect colour, bump, specular nodes
**Worked example.** A file node connected to Colour gives an image-textured surface.
**Common errors.** Disconnected nodes.

### 4.2 Using Hypershade
**Definition.** **Hypershade** is Maya's editor for building networks.
**Key facts**
1. Create bar, work area
2. Graph connections
3. Clean up unused nodes
**Rules**
- Keep network tidy
**Worked example.** Build a brick material with file and bump nodes.
**Common errors.** Cluttered graphs.

---

## Unit 5 — UV Texture Mapping (5 marks)

### 5.1 UV concepts and mapping
**Definition.** **UV mapping** projects a 3D surface onto a 2D plane to place textures; U and V are the 2D axes.
**Key facts**
1. Projection types: planar, cylindrical, spherical, automatic
2. UV editor
3. UV range 0 to 1
**Rules**
- Avoid stretching and overlap
**Worked example.** A cylinder can be mapped cylindrically for a label.
**Common errors.** Overlapping UVs.

### 5.2 Checking and editing UVs
**Definition.** **UV layout** edits shells for even texture density.
**Key facts**
1. Cut, sew, unfold
2. Checker pattern shows stretch
**Rules**
- Test with a checker texture
**Worked example.** Uniform squares indicate good UVs.
**Common errors.** Skipping checks.

---

## Unit 6 — Creating Seamless Textures in Photoshop (8 marks)

### 6.1 Photoshop basics for textures
**Definition.** A **seamless texture** tiles without visible edges.
**Key facts**
1. Layers, selection, clone stamp, healing brush
2. Resolution powers of two (512, 1024, 2048)
3. Save as PNG or TGA
**Rules**
- Use power-of-two sizes
**Worked example.** A 1024 x 1024 brick texture.
**Common errors.** Visible tile seams.

### 6.2 Making a texture tile
**Definition.** **Offset** shifts the image to expose seams for fixing.
**Key facts**
1. Filter > Other > Offset by half width and height
2. Clean seams with clone stamp
3. Pattern preview
**Rules**
- Offset, repair seams, test tile
**Worked example.** Offset 512 px on a 1024 image.
**Common errors.** Not testing the tile.
> **🧠 Mnemonic — Seamless steps**
> **OCT**
> O — Offset
> C — Clone out seams
> T — Test tiling
> *Why it sticks:* A seamless texture is "OCT" done.

---

## Unit 7 — Perform Rendering and Compositing (4 marks)

### 7.1 Rendering
**Definition.** **Rendering** computes the final image from the scene using lights, materials and cameras.
**Key facts**
1. Render settings: resolution, format, frame range
2. Lights: directional, point, spot, area
3. Renderers: Arnold, software
**Rules**
- Check lighting and camera before rendering
**Worked example.** Render 120 frames of 1920 x 1080.
**Common errors.** Wrong frame range.

### 7.2 Compositing
**Definition.** **Compositing** combines render layers and effects into the final image.
**Key facts**
1. Passes: beauty, shadow, depth
2. Tools: Nuke, After Effects
3. Colour correction
**Rules**
- Render in passes for control
**Worked example.** Combine character and background layers.
**Common errors.** Rendering as one flat layer.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 (1.1) | 3D pipeline | MTRALR | M — Model; T — Texture; R — Rig; A — Animate; L — Light; R — Render |
| 2 (2.2) | Maya shortcuts | QWER | Q — Select; W — Move; E — Rotate; R — Scale |
| 3 (6.2) | Seamless steps | OCT | O — Offset; C — Clone out seams; T — Test tiling |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/HR-Haryana/HR_Class-12_Vocational.md`
- BSEH, Class 12th NSQF Skill Subject Syllabus with Question Paper Design (2025-26): https://bseh.org.in/12th-qpdesign-nsqf-202425
- PSSCIVE / NCERT NSQF student handbook for the sector; NSQF, MSDE.
