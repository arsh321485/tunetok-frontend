---
notes_for: school|TR|Class-12|Vocational
board: TBSE
level: Class 12 (Higher Secondary, Vocational subject)
subject: Vocational Education - Electronics & Hardware
textbook: Not named by TBSE; content follows the PSSCIVE/NCERT NSQF-style vocational curricula conventionally used for this trade
session: 2026-27
mnemonic_count: 22
last_written: 2026-10-19
---

# Tripura (TBSE) Class 12 Vocational — Electronics & Hardware: Complete Study Notes
*Based on the syllabus in `../TR_Class-12_Vocational.md` §3.3 · Textbook: not named by TBSE (PSSCIVE/NCERT vocational curriculum is the conventional match)*

## How to use these notes
Five sector units (S1-S5) and five Employability units (E1-E5), followed by the practical assessment (Part C). Each unit is a `##`; each sub-topic a `###` runs Definition, Key facts, Rules, Worked example, Common errors, Mnemonic (a block is omitted where inapplicable). Every mnemonic block is decoded and collected in the Master List. Theory weighting: Sector units carry 20 of 30 theory marks (Computer Network Essentials 5, Windows Server 4, Linux Server 2, IT Security Fundamentals 3, Basics of ITIL V3 6); Employability Skills – IV carry 10 (Entrepreneurial Skills – IV has a 4-mark long answer).

> ⚠️ Unverified — The Board's one-page blueprint prints unit titles and mark distributions only; it prints no sub-topics, textbook, NSQF level or Qualification Pack. The sub-topics here are conventional textbook content and are labelled as such under each unit. The syllabus is headed 2024-25; no 2026-27 vocational syllabus was retrievable (see parent file).

---

# PART A — SECTOR UNITS

> ⚠️ Unverified — The Board prints only the five unit titles. Sub-topics are the conventional textbook treatment of these IT-infrastructure topics. The Board names no Windows Server or Linux distribution/version, so version-specific details are kept general.

## Unit S1 — Computer Network Essentials

### S1.1 Networks: definition, need and types

**Definition.** A **computer network** is a set of interconnected computing devices that share resources and data.

**Key facts**
1. Benefits: resource sharing (files, printers), communication, centralised data, cost saving.
2. By area: PAN (Personal Area Network, a few metres), LAN (Local, a building/campus), MAN (Metropolitan, a city), WAN (Wide, countries/continents). The Internet is the largest WAN.
3. By role: client-server and peer-to-peer.

**Rules.** Choose the network type by size, cost and control needed.

**Worked example.** A school computer lab connected by a switch is a LAN; its link to the Internet service provider goes over a WAN.

**Common errors.** Calling the Internet a LAN; mixing MAN with LAN.

> **🧠 Mnemonic — network types by size**
> **PLMW**
> P — PAN
> L — LAN
> M — MAN
> W — WAN
> *Why it sticks:* "Please Link My World" grows from personal to wide.

### S1.2 Network topologies

**Definition.** **Topology** is the physical or logical arrangement of devices in a network.

**Key facts**
1. Bus: one backbone cable; cheap, a break stops the network.
2. Star: all devices connect to a central switch/hub; most common, easy to add devices; central device is a single point of failure.
3. Ring: each device connects to two neighbours in a loop.
4. Mesh: devices interconnected; high reliability, high cost.
5. Tree (hybrid): star networks connected to a bus.

**Rules.** Star topology is the usual choice for modern Ethernet LANs.

**Worked example.** In a star LAN, if one PC's cable fails, only that PC is affected; if the switch fails, all lose connectivity.

**Common errors.** Confusing physical with logical topology.

### S1.3 Networking devices and transmission media

**Definition.** Networking devices connect and direct data; **transmission media** carry the signals.

**Key facts**
1. Hub: repeats data to all ports. Switch: sends frames only to the intended port (uses MAC addresses). Router: connects different networks (uses IP addresses). Modem: converts signals for the line. Access point: provides Wi-Fi. Repeater: regenerates signals. Gateway: joins networks using different protocols.
2. Wired media: twisted pair (UTP/STP), coaxial, fibre-optic. Wireless: radio waves (Wi-Fi), microwaves, infrared, Bluetooth.
3. UTP cables are categorised (for example Cat5e, Cat6); the usual Ethernet connector is RJ-45; maximum standard segment length for twisted pair Ethernet is 100 metres.
4. Fibre carries light and suits long distances and high speeds.

**Rules.** Use a switch (not a hub) for efficient LANs; use a router to join the LAN to the Internet.

**Worked example.** Home setup: ISP modem, router with Wi-Fi, and devices connecting by cable or wireless.

**Common errors.** Saying a hub and switch are identical; saying a router works by MAC address.

> **🧠 Mnemonic — device layers/working**
> **HSR: Hub-Switch-Router**
> H — Hub: shouts to all ports
> S — Switch: sends to the right MAC
> R — Router: routes between networks by IP
> *Why it sticks:* the devices get smarter in alphabetical order H, S, R.

### S1.4 OSI model and TCP/IP

**Definition.** The **OSI (Open Systems Interconnection) model** is a seven-layer reference model for network communication; **TCP/IP** is the protocol suite on which the Internet runs.

**Key facts**
1. OSI layers from 7 to 1: Application, Presentation, Session, Transport, Network, Data Link, Physical.
2. TCP/IP has four layers: Application, Transport, Internet, Network Access (link).
3. Transport: TCP (reliable, connection-oriented) and UDP (fast, connectionless).
4. Network layer: IP addressing and routing. Data link: MAC addresses and frames. Physical: bits on the medium.
5. Common protocols: HTTP/HTTPS (web), FTP (file transfer), SMTP/POP3/IMAP (email), DNS (name to IP), DHCP (automatic IP assignment).

**Rules.** Data passes down the layers on the sender and up on the receiver.

**Worked example.** Typing a web address: DNS resolves the name to an IP address, TCP sets up a connection, HTTP requests the page.

**Common errors.** Mixing the order of layers; saying DNS gives MAC addresses.

> **🧠 Mnemonic — OSI layers from top (7) to bottom (1)**
> **All People Seem To Need Data Processing**
> A — Application
> P — Presentation
> S — Session
> T — Transport
> N — Network
> D — Data Link
> P — Physical
> *Why it sticks:* the standard sentence "All People Seem To Need Data Processing" is widely taught.

### S1.5 IP addressing and basic network setup

**Definition.** An **IP address** is a logical address that identifies a device on a network.

**Key facts**
1. IPv4 is 32 bits written as four decimal octets (0-255) such as 192.168.1.10; IPv6 is 128 bits.
2. Classful ranges (first octet): Class A 1-126, Class B 128-191, Class C 192-223, Class D 224-239 (multicast), Class E 240-255 (reserved).
3. Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
4. A subnet mask separates network and host portions (for example 255.255.255.0).
5. Default gateway is the router address used to leave the local network.
6. Test tools: ping, ipconfig (Windows), ifconfig or ip (Linux), tracert/traceroute.

**Rules.** Hosts in the same subnet must share the network portion of the address and use the same mask.

**Worked example.** 192.168.1.10 with mask 255.255.255.0: network 192.168.1.0, host portion .10; usable hosts per Class C network = 2^8 - 2 = 254.

**Common errors.** Using 127.x.x.x as a normal address (it is loopback); duplicate IPs; forgetting the gateway.

> **🧠 Mnemonic — IPv4 class first-octet ranges**
> **A 1-126, B 128-191, C 192-223**
> A — 1 to 126 (large networks)
> B — 128 to 191 (medium)
> C — 192 to 223 (small)
> *Why it sticks:* 127 is skipped (loopback); each class doubles the starting bit pattern in order.

---

## Unit S2 — Installation and Configuration of Windows Server

### S2.1 Server concepts and Windows Server editions

**Definition.** A **server** is a computer that provides services or resources to other computers (clients) on a network; **Windows Server** is Microsoft's server operating system.

**Key facts**
1. Server roles: file, print, web, mail, database, domain controller, DNS, DHCP.
2. Server hardware emphasises reliability: redundant power, RAID disks, ECC memory.
3. Windows Server is sold in editions (such as Standard and Datacenter) which differ in features and licensing.

> ⚠️ Unverified — The Board names no Windows Server release. Version-specific edition names and minimum hardware figures are not stated; check the Microsoft documentation for the version used in the lab.

**Rules.** Plan hardware, licensing and roles before installation.

**Worked example.** A small office uses one Windows Server as file server and DHCP server.

**Common errors.** Treating a server as an ordinary PC; ignoring licensing.

### S2.2 Installation of Windows Server

**Definition.** Installation is putting the server operating system on the hardware and doing the first configuration.

**Key facts**
1. Steps: check hardware compatibility, boot from installation media (DVD/USB), select language, choose edition and disk/partition, install, set the administrator password, log in.
2. Installation options: with a graphical interface ("Desktop Experience") or the minimal command-line "Server Core".
3. After installing: set computer name, static IP, time zone, apply updates, enable firewall.

**Rules.** Use a strong administrator password and static IP for servers.

**Worked example.** Boot from USB, choose edition, create partition, wait for copy and reboot, set password, then rename the server and assign 192.168.1.1.

**Common errors.** Using DHCP-assigned IPs on servers; forgetting updates; weak admin password.

> **🧠 Mnemonic — first tasks after installation**
> **NIPU**
> N — Name the server
> I — IP (static)
> P — Password (strong)
> U — Updates
> *Why it sticks:* "Nice IP, Please Update".

### S2.3 Roles and features: AD DS, DNS and DHCP

**Definition.** A **role** is a major function a server performs; a **feature** is a supporting capability.

**Key facts**
1. **Active Directory Domain Services (AD DS)** stores users, computers and policies; a server running it is a domain controller.
2. **DNS** translates names into IP addresses; AD depends on DNS.
3. **DHCP** hands out IP addresses automatically from a scope (range), with options for gateway and DNS.
4. Roles are added through Server Manager (Add Roles and Features).

**Rules.** Install DNS with AD DS; configure the DHCP scope so it does not overlap static addresses.

**Worked example.** DHCP scope 192.168.1.100-192.168.1.200 with gateway 192.168.1.1; server itself is 192.168.1.1-10 (static, excluded).

**Common errors.** Two DHCP servers on one network without planning; scope overlapping static IPs.

### S2.4 Users, groups, permissions and shared folders

**Definition.** **User accounts** identify people; **groups** collect users to assign permissions once.

**Key facts**
1. Users and groups are created in Active Directory Users and Computers (domain) or Local Users and Groups.
2. Share permissions control network access; NTFS permissions control file-level access (Read, Write, Modify, Full Control). The more restrictive of the two applies.
3. Principle of least privilege: give only the access needed.

**Rules.** Assign permissions to groups rather than to individual users.

**Worked example.** Create group "Accounts", add users, give the group Modify on the Accounts folder.

**Common errors.** Giving Full Control to Everyone; granting rights per user.

### S2.5 Group Policy, backup and maintenance

**Definition.** **Group Policy** applies configuration and security settings centrally to users and computers in a domain.

**Key facts**
1. Examples: password rules, desktop restrictions, software deployment.
2. Backup: regular scheduled backups of data and system state; test restoration.
3. Maintenance: monitor with Event Viewer and Task Manager, apply patches, check disk space.

**Rules.** Back up before major changes; test policies on a pilot group.

**Worked example.** A policy forces a minimum password length across the domain.

**Common errors.** Never testing a backup restore; editing policies on live users untested.

---

## Unit S3 — Installation and Configuration of Linux Server

### S3.1 Linux fundamentals and distributions

**Definition.** **Linux** is an open-source, Unix-like operating system kernel; a **distribution** (distro) bundles the kernel with tools and software.

**Key facts**
1. Created by Linus Torvalds (first released 1991).
2. Popular server distros: Ubuntu Server, Debian, Red Hat Enterprise Linux (RHEL), CentOS/Rocky/AlmaLinux, SUSE.
3. Features: multi-user, multitasking, stable, secure, free software licences (GPL).

> ⚠️ Unverified — The Board names no distribution; examples are common ones, not Board requirements.

**Rules.** Choose a distribution by support, package tools and the organisation's skills.

**Worked example.** A web server on Ubuntu Server using Apache.

**Common errors.** Saying Linux is only an OS (strictly the kernel); assuming all distros use the same package tool.

### S3.2 Installing a Linux server

**Definition.** Installation prepares disk, installs the OS and base packages.

**Key facts**
1. Steps: download the ISO, create bootable media, boot, choose language and keyboard, configure network, partition disks, create the administrator user, choose software (for example SSH server), install and reboot.
2. Typical partitions: / (root), /boot, /home, swap.
3. Use a minimal install for servers to reduce attack surface.

**Rules.** Install only needed packages; set a static IP and enable SSH for remote administration.

**Worked example.** Install with a root partition, swap of suitable size, user "admin", OpenSSH server selected.

**Common errors.** Installing a graphical desktop on a server unnecessarily; forgetting to set the time zone.

### S3.3 File system hierarchy and essential commands

**Definition.** Linux organises everything under a single root directory **/**; commands are typed in a shell (terminal).

**Key facts**
1. Directories: /bin (commands), /etc (configuration), /home (user files), /var (logs and variable data), /tmp, /usr, /dev (devices), /root (root's home).
2. Commands: pwd (print location), ls (list), cd (change directory), mkdir (make directory), rm (remove), cp (copy), mv (move/rename), cat (show file), nano or vi (edit), man (manual), sudo (run with administrator rights).
3. Case-sensitive: File.txt and file.txt are different.

**Rules.** Use sudo only when needed; take care with rm.

**Worked example.** mkdir reports; cd reports; touch a.txt; ls shows a.txt.

**Common errors.** Running commands as root unnecessarily; deleting recursively without checking the path.

> **🧠 Mnemonic — key Linux directories**
> **BEHUV**
> B — /bin: binaries (commands)
> E — /etc: configuration
> H — /home: users' files
> U — /usr: user programs
> V — /var: variable data and logs
> *Why it sticks:* "Big Easy Home Under Vines".

### S3.4 Users, groups and file permissions

**Definition.** Linux controls access using users, groups and **permissions** for owner, group and others.

**Key facts**
1. Permissions: r (read = 4), w (write = 2), x (execute = 1).
2. Three sets: owner, group, others, shown as rwxr-xr-- for example.
3. Commands: useradd/adduser, passwd, groupadd, chmod (change permissions), chown (change owner).
4. Account information is in /etc/passwd; encrypted passwords in /etc/shadow.

**Rules.** The numeric mode is the sum of the values for each set: rwx = 7, r-x = 5, r-- = 4.

**Worked example.** chmod 754 file means owner 7 (rwx), group 5 (r-x), others 4 (r--).

**Common errors.** chmod 777 for convenience (unsafe); confusing chmod and chown.

> **🧠 Mnemonic — permission values**
> **R4 W2 X1**
> R — Read = 4
> W — Write = 2
> X — Execute = 1
> *Why it sticks:* the values halve each time: 4, 2, 1; add them to get the digit.

### S3.5 Package management, services and network configuration

**Definition.** A **package manager** installs, updates and removes software; a **service** (daemon) is a background program such as a web server.

**Key facts**
1. Debian/Ubuntu: apt (apt update, apt install). Red Hat family: yum or dnf.
2. Services are managed with systemctl (start, stop, enable, status) on modern distributions.
3. Common server services: SSH, Apache/Nginx (web), Samba (file sharing with Windows), DNS, DHCP.
4. Logs are under /var/log; network settings checked with ip a and ping.

**Rules.** Update packages regularly; enable only needed services; open only required firewall ports.

**Worked example.** sudo apt install apache2, then sudo systemctl enable --now apache2 starts the web server and keeps it running after reboot.

**Common errors.** Not running update first; leaving unused services running.

---

## Unit S4 — IT Security Fundamentals

### S4.1 Information security basics: the CIA triad

**Definition.** **Information security** protects information and systems from unauthorised access, use, disclosure, damage or loss.

**Key facts**
1. CIA triad: Confidentiality (only authorised people see data), Integrity (data is accurate and unaltered), Availability (data is accessible when needed).
2. Related ideas: authentication, authorisation, non-repudiation, accountability.
3. Risk = threat acting on a vulnerability, with an impact.

**Rules.** Every security control supports at least one of confidentiality, integrity or availability.

**Worked example.** Encrypting a file protects confidentiality; a checksum checks integrity; backups protect availability.

**Common errors.** Mixing integrity (accuracy) with confidentiality (secrecy).

> **🧠 Mnemonic — CIA triad**
> **CIA**
> C — Confidentiality
> I — Integrity
> A — Availability
> *Why it sticks:* the standard acronym; secret, correct, ready.

### S4.2 Threats, malware and attacks

**Definition.** **Malware** is malicious software designed to harm or exploit systems.

**Key facts**
1. Types: virus (attaches to files, needs a host), worm (spreads by itself over networks), trojan (disguised as useful software), ransomware (encrypts files for ransom), spyware (secretly gathers information), adware, rootkit, keylogger.
2. Attacks: phishing (fake messages to steal data), social engineering (manipulating people), denial of service (DoS/DDoS), man-in-the-middle, password attacks (brute force), SQL injection.
3. Insider threats come from people with legitimate access.

**Rules.** Defend in layers (defence in depth): people, process, technology.

**Worked example.** An email "Your account is suspended, click to verify" with a mismatched link is phishing.

**Common errors.** Calling every malware a virus; believing only outsiders are threats.

> **🧠 Mnemonic — main malware types**
> **VWT-RSK**
> V — Virus
> W — Worm
> T — Trojan
> R — Ransomware
> S — Spyware
> K — Keylogger
> *Why it sticks:* "Very Wicked Things Ruin Systems' Keys".

### S4.3 Authentication, passwords and access control

**Definition.** **Authentication** proves identity; **authorisation** decides what the authenticated user may do.

**Key facts**
1. Factors: something you know (password), have (OTP device, card), are (fingerprint). Multi-factor authentication uses two or more.
2. Strong password: long, mixed characters, unique, not personal information.
3. Access control: least privilege, role-based access.
4. Accounting/auditing logs actions.

**Rules.** Change default passwords; enable multi-factor authentication where possible.

**Worked example.** Bank login uses password (know) plus OTP on a phone (have).

**Common errors.** Reusing passwords; sharing credentials.

> **🧠 Mnemonic — authentication factors**
> **KHA**
> K — Know (password)
> H — Have (token/phone)
> A — Are (biometric)
> *Why it sticks:* "Know, Have, Are".

### S4.4 Protective technologies: firewall, antivirus, encryption and backup

**Definition.** Protective technologies reduce risk by blocking, detecting or recovering from attacks.

**Key facts**
1. **Firewall** filters network traffic by rules (hardware or software).
2. **Antivirus** detects and removes malware; needs regular updates.
3. **Encryption** converts data into unreadable form using a key: symmetric (one shared key) and asymmetric (public/private key pair). HTTPS uses encryption.
4. **Backup** copies data for recovery; follow a regular schedule and keep a copy off-site.
5. Other: patching, VPN, intrusion detection.

**Rules.** Keep software patched; test restores.

**Worked example.** A firewall rule blocks incoming traffic except web (port 80/443) to a web server.

**Common errors.** Assuming antivirus alone is enough; keeping backup on the same disk.

### S4.5 Cyber laws, policies and physical security

**Definition.** Cyber law governs conduct in digital space; a **security policy** sets organisational rules.

**Key facts**
1. India's principal cyber law is the Information Technology Act, 2000, covering electronic records, digital signatures and cyber offences.
2. Security policy elements: acceptable use, password policy, data classification, incident response.
3. Physical security: locks, access cards, CCTV, secure server rooms, power backup.

> ⚠️ Unverified — Section numbers and amendments of the IT Act are not given here.

**Rules.** Report incidents promptly following the incident-response process.

**Worked example.** Server room has an access-card door and a visitor log.

**Common errors.** Overlooking physical security; unclear incident reporting.

---

## Unit S5 — Basics of ITIL V3

> ⚠️ Unverified — The Board prints "Basic of ITIL V3". ITIL v3 (2007, updated 2011) was succeeded by ITIL 4 (2019). Notes follow V3 as printed, with no judgment on the Board's intent.

### S5.1 ITSM and ITIL: meaning and benefits

**Definition.** **IT Service Management (ITSM)** is managing IT as services that deliver value to customers; **ITIL (Information Technology Infrastructure Library)** is a set of best-practice guidance for ITSM.

**Key facts**
1. ITIL originated in the UK government (CCTA, later OGC) in the 1980s.
2. A **service** delivers value to customers without them owning the specific costs and risks.
3. Benefits: consistent service, better cost control, fewer incidents, clear roles.
4. ITIL is guidance, not a legal standard; ISO/IEC 20000 is the related certifiable standard.

**Rules.** Adopt and adapt; ITIL does not prescribe tools.

**Worked example.** "Email service" for staff is a service; the IT team handles servers, backups and support behind it.

**Common errors.** Treating ITIL as software; confusing it with ISO 20000.

### S5.2 ITIL V3 service lifecycle

**Definition.** The ITIL V3 **service lifecycle** has five stages that run as a continuing cycle.

**Key facts**
1. Service Strategy: decide what services to offer and why.
2. Service Design: design services, processes and capacity.
3. Service Transition: build, test and release changes into live use.
4. Service Operation: run services day to day (incidents, requests).
5. Continual Service Improvement (CSI): improve across all stages.

**Rules.** CSI surrounds all stages; the cycle repeats.

**Worked example.** A new help-desk portal: strategy approves it, design plans it, transition tests and releases it, operation runs it, CSI reviews feedback.

**Common errors.** Listing stages in the wrong order.

> **🧠 Mnemonic — ITIL V3 lifecycle stages**
> **SSTOC**
> S — Service Strategy
> S — Service Design
> T — Service Transition
> O — Service Operation
> C — Continual Service Improvement
> *Why it sticks:* "Strategy, Design, Transition, Operation, Continual" read as "Some Students Take Optional Courses".

### S5.3 Service Operation: incident, problem and request management

**Definition.** **Incident**: an unplanned interruption or reduction in quality of a service. **Problem**: the underlying cause of one or more incidents. **Service request**: a formal request for something standard (for example a password reset or new account).

**Key facts**
1. Incident management restores service quickly; problem management finds root causes to prevent repeats.
2. A **known error** is a problem with a documented cause and workaround.
3. The **service desk** is the single point of contact for users.
4. Priority = impact × urgency.
5. Other operation processes: event management and access management.

**Rules.** Restore first (incident), then investigate the cause (problem).

**Worked example.** Users cannot print (incident); a restart restores service; investigation shows a faulty driver update (problem), and the driver is fixed.

**Common errors.** Mixing incidents and problems; treating requests as incidents.

> **🧠 Mnemonic — incident vs problem vs request**
> **IPR: Fix, Find, Fulfil**
> I — Incident: fix quickly (restore)
> P — Problem: find the root cause
> R — Request: fulfil the standard ask
> *Why it sticks:* each letter has a verb: Fix, Find, Fulfil.

### S5.4 Service Transition: change, configuration and release management

**Definition.** **Change management** controls changes so risk is minimised; **configuration management** keeps records of IT assets; **release management** plans and deploys releases.

**Key facts**
1. A **Request for Change (RFC)** starts a change; the Change Advisory Board (CAB) reviews important ones.
2. Change types: standard (pre-approved, low risk), normal, emergency.
3. The **CMDB (Configuration Management Database)** stores configuration items (CIs) and relationships.
4. Release testing and rollback plans reduce risk.

**Rules.** No significant change without assessment, approval and a rollback plan.

**Worked example.** Upgrading a server needs an RFC, CAB approval, scheduled downtime, test and a rollback plan.

**Common errors.** Making untracked changes; not updating the CMDB.

### S5.5 Service Design and Continual Service Improvement

**Definition.** **Service Design** shapes services to meet business needs; **CSI** reviews and improves them.

**Key facts**
1. Design processes include service level management, capacity, availability, IT service continuity, information security and supplier management.
2. A **Service Level Agreement (SLA)** is agreed between provider and customer.
3. The "four Ps" of design: People, Processes, Products (technology), Partners (suppliers).
4. CSI uses the Deming cycle (Plan-Do-Check-Act) and the seven-step improvement process.

> ⚠️ Unverified — The exact process list and the seven-step wording vary by publication; confirm with the ITIL V3 core publications if exact wording is needed.

**Rules.** Measure against SLAs and act on the gaps.

**Worked example.** A target of 99% availability is measured monthly; a shortfall triggers an improvement plan.

**Common errors.** Treating the SLA as a one-time document.

> **🧠 Mnemonic — the four Ps of service design**
> **PPPP**
> P — People
> P — Processes
> P — Products (technology)
> P — Partners (suppliers)
> *Why it sticks:* four P-words; "Plan People, Processes, Products, Partners".

---

# PART B — EMPLOYABILITY SKILLS

## Unit E1 — Communication Skills – IV

> ⚠️ Unverified — The Board prints only the unit title. The sub-topics below follow the common PSSCIVE/NCERT Employability Skills pattern for vocational subjects; they are the conventional content, not a Board-printed list.

### E1.1 Communication process and its elements

**Definition.** **Communication** is the exchange of information, ideas or feelings between a sender and a receiver so that the message is understood.

**Key facts**
1. Elements: sender, message, encoding, channel (medium), receiver, decoding, feedback.
2. Feedback completes the loop; without it, communication is one-way.
3. Noise is anything that distorts the message at any stage.

**Rules.** Communication is effective only when the meaning understood by the receiver matches the meaning intended by the sender.

**Worked example.** A shop supervisor (sender) decides to tell staff about a new timing (message), writes it in a notice (encoding, channel: written), staff read it (decoding) and reply "Understood" (feedback).

**Common errors.** Treating "speaking" as communication; if the receiver did not understand, communication has not happened. Forgetting feedback as an element.

> **🧠 Mnemonic — elements of the communication process**
> **SMCRF**
> S — Sender
> M — Message (encoded)
> C — Channel
> R — Receiver (decodes)
> F — Feedback
> *Why it sticks:* read it as "Say Message, Check Reply, Fix": a loop that ends only with feedback.

### E1.2 Verbal and non-verbal communication

**Definition.** **Verbal communication** uses words (spoken or written); **non-verbal communication** conveys meaning without words, through body language, gestures, facial expression, posture, eye contact, tone and appearance.

**Key facts**
1. Verbal: oral (face to face, phone) and written (email, letter, report).
2. Non-verbal: kinesics (body movement), proxemics (use of space), paralanguage (tone, pitch, pace), appearance.
3. When words and body language disagree, listeners tend to trust the body language.

**Rules.** Match tone, posture and eye contact with the words; maintain a courteous distance in professional settings.

**Worked example.** Saying "I am happy to help" while looking away with crossed arms sends a mixed message; the fix is to face the customer, smile and keep an open posture.

**Common errors.** Ignoring cultural differences in gestures; assuming non-verbal signals have one fixed meaning.

### E1.3 Barriers to effective communication

**Definition.** A **barrier** is any factor that blocks or distorts the message between sender and receiver.

**Key facts**
1. Physical barriers: noise, distance, poor network.
2. Language barriers: jargon, unfamiliar language, ambiguity.
3. Psychological/emotional barriers: stress, anger, prejudice, lack of attention.
4. Organisational/cultural barriers: rigid hierarchy, cultural differences.

**Rules.** Remove barriers by using simple words, checking understanding, choosing the right channel and staying calm.

**Worked example.** A technician uses "BIOS POST failure" with a non-technical customer; the customer is confused. Rephrasing as "the computer's start-up self-check is failing" removes the language barrier.

**Common errors.** Blaming the receiver; the sender is responsible for clarity.

> **🧠 Mnemonic — types of communication barriers**
> **PLEO**
> P — Physical (noise, distance)
> L — Language (jargon)
> E — Emotional/psychological
> O — Organisational/cultural
> *Why it sticks:* "PLEO" sounds like "plea": a plea to clear the barriers.

### E1.4 Written communication and the 7 Cs

**Definition.** **Written communication** conveys a message in text form: emails, letters, notices, reports, messages.

**Key facts**
1. Strengths: permanent record, can be reviewed, suitable for details.
2. Limits: no immediate feedback, slower.
3. Email parts: subject line, salutation, body, closing, signature.

**Rules.** Apply the **7 Cs**: Clear, Concise, Concrete, Correct, Coherent, Complete, Courteous.

**Worked example.** Subject: "Request for leave on 25 Oct". Body: one sentence stating the request, reason and date; close "Thank you" with name.

**Common errors.** Vague subject lines, long paragraphs, informal slang in a professional email, no proofreading.

> **🧠 Mnemonic — the 7 Cs of effective writing**
> **CCCCCCC (Clear Concise Concrete Correct Coherent Complete Courteous)**
> C — Clear
> C — Concise
> C — Concrete
> C — Correct
> C — Coherent
> C — Complete
> C — Courteous
> *Why it sticks:* all seven start with C; "see seven C's before you press Send".

### E1.5 Listening skills and telephone etiquette

**Definition.** **Active listening** is giving full attention to the speaker, understanding the message and responding appropriately.

**Key facts**
1. Hearing is physical; listening is mental effort to understand.
2. Active listening signs: eye contact, nodding, not interrupting, paraphrasing, asking questions.
3. Telephone etiquette: greet, identify yourself, speak clearly, listen, note details, thank the caller, end politely.

**Rules.** Listen first, then respond; confirm by summarising ("So you need...").

**Worked example.** Caller: "My invoice is wrong." Response: "I understand, the invoice amount looks incorrect to you. Please share the invoice number so I can check it."

**Common errors.** Interrupting, multitasking while listening, using slang on calls.

---

## Unit E2 — Self-Management Skills – IV

> ⚠️ Unverified — The Board prints only the unit title. Sub-topics follow the standard PSSCIVE Employability Skills pattern, not a Board-printed list.

### E2.1 Self-awareness: strengths, weaknesses and self-confidence

**Definition.** **Self-awareness** is knowing your own strengths, weaknesses, interests, values and emotions. **Self-confidence** is belief in your ability to perform a task.

**Key facts**
1. A SWOT-style self-analysis lists Strengths, Weaknesses, Opportunities, Threats.
2. Self-confidence grows through preparation, practice and small successes.
3. Self-motivation is the drive from within to achieve goals.

**Rules.** Build on strengths, work on weaknesses, accept feedback without defensiveness.

**Worked example.** A student strong in logic but weak in speaking joins a presentation group to practise communication.

**Common errors.** Confusing confidence with overconfidence; ignoring weaknesses.

### E2.2 Positive attitude and personal grooming

**Definition.** **Attitude** is the way one thinks and behaves towards people and situations; **grooming** is maintaining a neat, clean, professional appearance and hygiene.

**Key facts**
1. Positive attitude: optimism, willingness to learn, accepting responsibility.
2. Grooming: clean uniform, neat hair and nails, polished shoes, personal hygiene.
3. Punctuality and courtesy are part of professional conduct.

**Rules.** Dress appropriately for the workplace, and follow the organisation's dress code.

**Worked example.** A trainee in a store arrives on time, in uniform, name-badge visible, and greets customers: grooming supports positive impressions.

**Common errors.** Treating grooming as costly fashion; it means neatness, not expense.

### E2.3 Goal setting and SMART goals

**Definition.** A **goal** is a desired result to be achieved in a set time; goals are short-term, medium-term or long-term.

**Key facts**
1. SMART criteria make goals workable.
2. Break long-term goals into short steps with deadlines.
3. Review progress regularly.

**Rules.** A good goal is Specific, Measurable, Achievable, Relevant, Time-bound.

**Worked example.** "Be good at typing" becomes "Reach 30 words per minute with 95% accuracy in 8 weeks by practising 30 minutes daily."

**Common errors.** Setting vague goals ("do well"), or goals with no deadline.

> **🧠 Mnemonic — SMART goals**
> **SMART**
> S — Specific
> M — Measurable
> A — Achievable
> R — Relevant
> T — Time-bound
> *Why it sticks:* a smart goal is a SMART goal; check each letter before you commit.

### E2.4 Time management and prioritising

**Definition.** **Time management** is planning and controlling how time is spent to achieve goals efficiently.

**Key facts**
1. Tools: to-do lists, calendars, timetables, reminders.
2. Prioritising by urgency and importance (the Eisenhower matrix) gives four groups: urgent-important, important-not urgent, urgent-not important, neither.
3. Common time wasters: procrastination, distraction, poor planning.

**Rules.** Do urgent and important tasks first, schedule important-not-urgent tasks, delegate or limit the rest.

**Worked example.** Exam tomorrow (urgent, important) before replying to a casual message (not important).

**Common errors.** Treating everything as urgent; filling the day without breaks.

### E2.5 Stress management and work ethics

**Definition.** **Stress** is the body and mind's response to pressure or demand. **Work ethics** are the moral principles guiding behaviour at work.

**Key facts**
1. Stress management: exercise, adequate sleep, planning, relaxation, talking to someone trusted.
2. Work ethics: honesty, punctuality, responsibility, respect, confidentiality, teamwork.
3. Some stress can motivate; chronic stress harms performance and health.

**Rules.** Identify the cause, plan a response, and seek help where needed.

**Worked example.** A deadline stress case: break the task into parts, set daily targets, take short breaks, ask the supervisor for support if needed.

**Common errors.** Ignoring stress signs; equating long hours with productivity.

---

## Unit E3 — Basic ICT Skills – IV

> ⚠️ Unverified — The Board prints only the unit title. Sub-topics follow the standard PSSCIVE Employability Skills pattern, not a Board-printed list.

### E3.1 ICT and its components

**Definition.** **ICT (Information and Communication Technology)** covers the devices, software, networks and services used to create, store, process, transmit and exchange information.

**Key facts**
1. Hardware: computer, smartphone, printer, scanner, router.
2. Software: operating system, application software.
3. Networks and the Internet link devices and people.
4. Uses: education, banking, e-governance, retail, healthcare.

**Rules.** Choose the tool that suits the task and the user.

**Worked example.** Filing an application online through a government portal uses a device, a browser, the Internet and an e-form: all ICT components.

**Common errors.** Using "ICT" and "Internet" as synonyms; the Internet is only one part of ICT.

### E3.2 Productivity software: word processor, spreadsheet, presentation

**Definition.** **Productivity software** helps create documents, calculate data and present information.

**Key facts**
1. Word processor: letters, reports; features include formatting, tables, spell check.
2. Spreadsheet: rows, columns, cells, formulas and functions (SUM, AVERAGE), charts.
3. Presentation software: slides with text, images, transitions.
4. Free alternatives exist (for example LibreOffice).

**Rules.** Spreadsheet formulas begin with "="; save work often and name files meaningfully.

**Worked example.** To total cells B2 to B6, type =SUM(B2:B6) in B7.

**Common errors.** Forgetting "=" before a formula; typing numbers as text; cluttered slides.

### E3.3 Internet, email and online etiquette

**Definition.** The **Internet** is a global network of networks. **Email** is electronic mail sent through mail servers. **Netiquette** is courteous online behaviour.

**Key facts**
1. A browser (for example Chrome, Firefox) displays web pages; a search engine finds them.
2. Email fields: To, Cc, Bcc, Subject, attachment.
3. Netiquette: be polite, avoid ALL CAPS (reads as shouting), respect privacy, do not spread rumours.

**Rules.** Use Bcc to hide recipients' addresses; check attachments before sending.

**Worked example.** Sending a notice to many parents: put addresses in Bcc to protect privacy.

**Common errors.** Replying-all unnecessarily; sharing personal data publicly.

### E3.4 Cyber safety and security

**Definition.** **Cyber safety** means using digital technology responsibly while protecting personal information and devices from harm.

**Key facts**
1. Threats: malware, phishing, identity theft, cyberbullying.
2. Protection: strong passwords, antivirus, software updates, two-step verification, backups.
3. Do not share OTPs or passwords; check website addresses before entering details.

**Rules.** A strong password is long and mixes letters, numbers and symbols; use different passwords for different accounts.

**Worked example.** An SMS says "Your account is blocked, click here": do not click; contact the bank through its official channel.

**Common errors.** Using the same password everywhere; trusting unknown links; assuming one's data is "not important".

> **🧠 Mnemonic — safe-online habits**
> **STOP-THINK-CLICK**
> S — Strong passwords
> T — Two-step verification
> O — Only official links
> P — Protect personal data
> *Why it sticks:* the phrase reminds you to pause before you click.

### E3.5 Digital literacy and responsible use of social media

**Definition.** **Digital literacy** is the ability to find, evaluate, create and communicate information using digital tools.

**Key facts**
1. Evaluate sources: author, date, evidence, purpose.
2. A digital footprint is the trail of data you leave online.
3. Respect copyright: do not copy others' work without permission or credit.

**Rules.** Verify before sharing; credit sources; keep profiles private where possible.

**Worked example.** Before forwarding a viral message, check the original source and date.

**Common errors.** Believing every forwarded message; posting private information.

---

## Unit E4 — Entrepreneurial Skills – IV

> ⚠️ Unverified — The Board prints only the unit title. Sub-topics follow the standard PSSCIVE Employability Skills pattern. Scheme names and limits change; check current official sources before relying on figures.

### E4.1 Entrepreneur, entrepreneurship and entrepreneurial qualities

**Definition.** An **entrepreneur** is a person who identifies an opportunity, organises resources and takes the risk of starting and running an enterprise. **Entrepreneurship** is the process of doing so.

**Key facts**
1. Qualities: initiative, risk-taking, creativity, persistence, leadership, decision-making, networking.
2. Entrepreneurs create jobs and wealth and add to economic growth.
3. Self-employment and entrepreneurship are related but not identical: an entrepreneur may employ others.

**Rules.** Take calculated (not blind) risks; learn from failure.

**Worked example.** A technician sets up a small repair shop, hires an assistant: an entrepreneur creating employment.

**Common errors.** Believing entrepreneurs need huge capital to start; ideas and skills come first.

> **🧠 Mnemonic — traits of an entrepreneur**
> **RISKS**
> R — Resourceful
> I — Initiative
> S — Self-confident
> K — Knowledge-seeking
> S — Sticks to goals (persistent)
> *Why it sticks:* entrepreneurs take RISKS, but calculated ones.

### E4.2 Types of enterprises and MSMEs

**Definition.** Enterprises are classified by ownership (sole proprietorship, partnership, company, cooperative) and by size (micro, small, medium).

**Key facts**
1. Sole proprietorship: one owner, simple, unlimited liability.
2. Partnership: two or more owners sharing profit and loss.
3. MSME means Micro, Small and Medium Enterprises, classified under the MSMED Act, 2006 (revised in 2020 to use investment and turnover criteria).
4. Sectors: manufacturing, services, trading.

> ⚠️ Unverified — The exact investment and turnover limits for micro, small and medium enterprises were revised more than once; they are not reproduced here. Check the Ministry of MSME for current limits.

**Rules.** Choose the form according to capital, risk, control and legal requirements.

**Worked example.** A one-person tailoring unit with small capital is a sole proprietorship and an MSME (micro category under the current classification).

**Common errors.** Confusing the form of ownership with the size category.

### E4.3 Business ideas and opportunity identification

**Definition.** A **business opportunity** is a gap in the market where a need is not met well. A **business idea** is a concept for meeting that need profitably.

**Key facts**
1. Sources of ideas: observation, hobbies and skills, customer complaints, trends, local needs.
2. Test an idea: Is there demand? Who are the customers? Who are the competitors? Is it profitable?
3. Market survey: simple questions to potential customers.

**Rules.** Screen ideas by demand, resources, skill and profit before investing.

**Worked example.** Many households in a locality need laptop servicing but have no nearby shop: an opportunity for a service centre.

**Common errors.** Starting without checking demand; copying others blindly.

### E4.4 Business plan and sources of finance

**Definition.** A **business plan** is a written document describing the business, market, operations, finances and goals.

**Key facts**
1. Sections: business description, market analysis, marketing plan, operations, management, financial plan.
2. Costs: fixed (rent) and variable (raw material). Profit = Revenue minus Total cost.
3. Break-even point is where revenue equals total cost.
4. Sources of finance: own savings, family, bank loans, microfinance, government schemes.

**Rules.** Break-even quantity = Fixed cost ÷ (Selling price per unit − Variable cost per unit).

**Worked example.** Fixed cost Rs 10,000 per month; selling price Rs 50; variable cost Rs 30. Contribution = 20. Break-even = 10,000 ÷ 20 = 500 units.

**Common errors.** Ignoring working capital; confusing revenue with profit.

### E4.5 Government support and schemes

**Definition.** Government schemes provide credit, training and incentives to small entrepreneurs.

**Key facts**
1. MUDRA (Micro Units Development and Refinance Agency) loans under Pradhan Mantri MUDRA Yojana are grouped as Shishu, Kishor and Tarun for increasing loan sizes.
2. Startup India, Skill India and Stand-Up India are national initiatives supporting new businesses and skills.
3. Udyam registration is the online registration for MSMEs.

> ⚠️ Unverified — Loan limits, eligibility and scheme details change; this file states only the broad purpose. Verify details on official portals.

**Rules.** Prepare identity proof, address proof and a project report when applying for loans.

**Worked example.** A young trader needing a small loan for stock approaches a bank under MUDRA with a basic plan.

**Common errors.** Assuming every scheme gives grants; many provide loans that must be repaid.

> **🧠 Mnemonic — MUDRA loan categories in order of size**
> **SKT**
> S — Shishu (smallest)
> K — Kishor (middle)
> T — Tarun (largest)
> *Why it sticks:* a child (Shishu) grows into a teen (Kishor) and then a youth (Tarun).

---

## Unit E5 — Green Skills – IV

> ⚠️ Unverified — The Board prints only the unit title. Sub-topics follow the standard PSSCIVE Employability Skills pattern, not a Board-printed list.

### E5.1 Environment and sustainable development

**Definition.** The **environment** is the surroundings (air, water, land, living things) in which we live. **Sustainable development** is development that meets present needs without compromising the ability of future generations to meet theirs (Brundtland Report, 1987).

**Key facts**
1. Natural resources are renewable (solar, wind, water) or non-renewable (coal, petroleum).
2. The three pillars of sustainability: environmental, social, economic.
3. In 2015 the UN adopted 17 Sustainable Development Goals (SDGs) for 2030.

**Rules.** Use resources so that their rate of use does not exceed their rate of renewal.

**Worked example.** Using a solar water heater instead of coal-based electricity reduces use of a non-renewable resource.

**Common errors.** Treating sustainability as only an environmental matter.

### E5.2 Pollution, climate change and global warming

**Definition.** **Pollution** is the addition of harmful substances to the environment. **Global warming** is the long-term rise in the Earth's average temperature due to greenhouse gases.

**Key facts**
1. Types: air, water, soil, noise.
2. Greenhouse gases: carbon dioxide, methane, nitrous oxide, water vapour.
3. Effects: melting ice, sea-level rise, extreme weather.

**Rules.** Reduce emissions by saving energy, using public transport and planting trees.

**Worked example.** Switching from an incandescent bulb to an LED reduces electricity use and so indirectly reduces emissions.

**Common errors.** Mixing up the greenhouse effect (natural, necessary) with global warming (enhanced, harmful).

### E5.3 Waste management: reduce, reuse, recycle and e-waste

**Definition.** **Waste management** is the collection, treatment and safe disposal of waste. **E-waste** is discarded electrical and electronic equipment.

**Key facts**
1. Waste is segregated into biodegradable and non-biodegradable.
2. E-waste contains toxic substances (for example lead, mercury) and valuable materials; it should go to authorised recyclers.
3. India regulates e-waste under the E-Waste (Management) Rules.

> ⚠️ Unverified — The year and amendments of the E-Waste (Management) Rules are not stated here; check the Ministry of Environment, Forest and Climate Change.

**Rules.** Follow the waste hierarchy: Reduce first, then Reuse, then Recycle.

**Worked example.** Repair a faulty phone (reuse), give old working phones to others, and send non-working ones to authorised collection points.

**Common errors.** Throwing batteries and electronics in general waste; thinking recycling should come before reducing.

> **🧠 Mnemonic — the 3 Rs (in priority order)**
> **RRR**
> R — Reduce
> R — Reuse
> R — Recycle
> *Why it sticks:* the order follows the effort: the best waste is the waste never created.

### E5.4 Energy conservation and renewable energy

**Definition.** **Energy conservation** is using less energy by efficient practices and devices. **Renewable energy** comes from sources that replenish naturally.

**Key facts**
1. Renewable sources: solar, wind, hydro, biomass, geothermal.
2. Saving habits: switch off unused devices, use star-rated appliances and LEDs.
3. India labels appliances with star ratings through the Bureau of Energy Efficiency (BEE); more stars mean higher efficiency.

**Rules.** Choose efficient devices and switch them off when not in use.

**Worked example.** A 10-watt LED giving the same light as a 60-watt bulb saves 50 watts; over 5 hours daily that is 0.25 kWh saved per day.

**Common errors.** Leaving devices on standby; thinking renewable sources have no environmental impact at all.

### E5.5 Green jobs and green practices at the workplace

**Definition.** **Green jobs** are jobs that protect or restore the environment, such as in renewable energy, waste recycling and energy efficiency.

**Key facts**
1. Workplace practices: paperless working, double-sided printing, proper e-waste disposal, saving water and power.
2. Green skills include knowledge of efficient resource use and safe handling of waste.
3. Employers increasingly prefer environmentally responsible practices.

**Rules.** Follow the organisation's environmental policy and report wastage.

**Worked example.** A service centre collects old batteries separately and hands them to an authorised recycler.

**Common errors.** Believing green jobs mean only "tree planting".

---

# PART C — PRACTICAL ASSESSMENT: SKILL TEST, PORTFOLIO AND PROJECT

> ⚠️ Unverified — The Board's document gives only the mark scheme below. It does not state who conducts the practical, its duration, the content of tasks, the portfolio/project format, or how attendance marks are computed. Suggestions below are general good practice, not Board rules.

## Practical structure (70 marks)

| Component | Marks |
|---|---|
| Oral | 5 |
| Direct Observation | 5 |
| Portfolio | 5 |
| Project | 5 |
| Student Attendance | 5 |
| Practical question (hands-on skill test): 3 questions x 15 | 45 |
| **Total** | **70** |

Theory is 30 marks (20 questions: MCQ 1x6, VSA 1x8, SA 2x4, LA 4x2); total 100.

### Hands-on skill test (45 marks)

**Definition.** A live task assessment in which the student performs three practical tasks of 15 marks each.

**Key facts**
1. It is 45 of the 100 marks, the single largest component.
2. Tasks: not published by the Board. Reasonable preparation: crimping an RJ-45 cable and testing it, assigning IP addresses and testing with ping, installing/configuring a server OS in a virtual machine, creating users and permissions, basic security settings.
3. Marks in such tests usually reward correct procedure, safety, accuracy of result and tidiness (general practice).

**Common errors.** Rushing without reading the task; skipping safety steps; not recording results.

### Oral and direct observation (5 + 5 marks)

**Definition.** The **oral** (viva) tests understanding by questions; **direct observation** is the assessor's judgment of conduct and skill during regular work.

**Key facts**
1. Prepare to explain what you did and why.
2. Observation covers punctuality, safety, teamwork and tool handling.

### Portfolio (5 marks)

**Definition.** A **portfolio** is an organised collection of a student's work that shows learning over time.

**Key facts**
1. Typical contents: cable-making records, network diagrams, screenshots of installation and configuration steps, command logs, security checklists.
2. Date and label each item; keep it neat and complete.

### Project (5 marks)

**Definition.** A **project** is a small, planned piece of work on a real problem with a written report.

**Key facts**
1. Suggested sections: title, aim, materials/tools, steps, observations, result, conclusion.
2. Examples of themes: designing a small LAN for a school lab; configuring a file server with users and permissions; a security audit checklist.

### Student attendance (5 marks)

> ⚠️ Unverified — The scale used to convert attendance into 5 marks is not published. Aim for full regular attendance.

> **🧠 Mnemonic — the five 5-mark practical components**
> **O-D-P-P-A**
> O — Oral
> D — Direct observation
> P — Portfolio
> P — Project
> A — Attendance
> *Why it sticks:* "Only Diligent Pupils Pass Always": each component is worth 5.


---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | network types by size | PLMW | P — PAN; L — LAN; M — MAN; W — WAN |
| 2 | device layers/working | HSR: Hub-Switch-Router | H — Hub: shouts to all ports; S — Switch: sends to the right MAC; R — Router: routes between networks by IP |
| 3 | OSI layers from top (7) to bottom (1) | All People Seem To Need Data Processing | A — Application; P — Presentation; S — Session; T — Transport; N — Network; D — Data Link; P — Physical |
| 4 | IPv4 class first-octet ranges | A 1-126, B 128-191, C 192-223 | A — 1 to 126 (large networks); B — 128 to 191 (medium); C — 192 to 223 (small) |
| 5 | first tasks after installation | NIPU | N — Name the server; I — IP (static); P — Password (strong); U — Updates |
| 6 | key Linux directories | BEHUV | B — /bin: binaries (commands); E — /etc: configuration; H — /home: users' files; U — /usr: user programs; V — /var: variable data and logs |
| 7 | permission values | R4 W2 X1 | R — Read = 4; W — Write = 2; X — Execute = 1 |
| 8 | CIA triad | CIA | C — Confidentiality; I — Integrity; A — Availability |
| 9 | main malware types | VWT-RSK | V — Virus; W — Worm; T — Trojan; R — Ransomware; S — Spyware; K — Keylogger |
| 10 | authentication factors | KHA | K — Know (password); H — Have (token/phone); A — Are (biometric) |
| 11 | ITIL V3 lifecycle stages | SSTOC | S — Service Strategy; S — Service Design; T — Service Transition; O — Service Operation; C — Continual Service Improvement |
| 12 | incident vs problem vs request | IPR: Fix, Find, Fulfil | I — Incident: fix quickly (restore); P — Problem: find the root cause; R — Request: fulfil the standard ask |
| 13 | the four Ps of service design | PPPP | P — People; P — Processes; P — Products (technology); P — Partners (suppliers) |
| 14 | elements of the communication process | SMCRF | S — Sender; M — Message (encoded); C — Channel; R — Receiver (decodes); F — Feedback |
| 15 | types of communication barriers | PLEO | P — Physical (noise, distance); L — Language (jargon); E — Emotional/psychological; O — Organisational/cultural |
| 16 | the 7 Cs of effective writing | CCCCCCC (Clear Concise Concrete Correct Coherent Complete Courteous) | C — Clear; C — Concise; C — Concrete; C — Correct; C — Coherent; C — Complete; C — Courteous |
| 17 | SMART goals | SMART | S — Specific; M — Measurable; A — Achievable; R — Relevant; T — Time-bound |
| 18 | safe-online habits | STOP-THINK-CLICK | S — Strong passwords; T — Two-step verification; O — Only official links; P — Protect personal data |
| 19 | traits of an entrepreneur | RISKS | R — Resourceful; I — Initiative; S — Self-confident; K — Knowledge-seeking; S — Sticks to goals (persistent) |
| 20 | MUDRA loan categories in order of size | SKT | S — Shishu (smallest); K — Kishor (middle); T — Tarun (largest) |
| 21 | the 3 Rs (in priority order) | RRR | R — Reduce; R — Reuse; R — Recycle |
| 22 | the five 5-mark practical components | O-D-P-P-A | O — Oral; D — Direct observation; P — Portfolio; P — Project; A — Attendance |

---

## Sources
- Parent syllabus: `01-School/Class-12/State/TR-Tripura/TR_Class-12_Vocational.md` (§3.3, §2, §4)
- PSSCIVE (NCERT), Bhopal: Employability Skills and vocational curricula for the relevant NSQF sector (conventional reference; not cited by the Board)
- General references for sector topics: ITIL V3 core publications (2007/2011); standard computer-networking, operating-system and retail-management textbooks, as applicable to the trade
- TBSE Class XII Vocational syllabus 2024-25, via the parent file
