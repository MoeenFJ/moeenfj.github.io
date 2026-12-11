# Portfolio Content (`content.md`)

> Edit anything below (add, remove, or reword sections, links, DOIs, or notes) and ask me to sync the website to this file.

---


## 1. Overview
- **Top Label**: Tehran, Iran · Computer Architecture · Embedded Systems · Robotics
- **Full Name**: Mohammad Moeen Farhadi Jahroodi
- **Goes By**: Moeen Farhadi
- **Intro Summary**:
  Computer architecture and embedded systems engineer working across the full stack—from **RISC-V RTL, SystemC virtual platforms, and FPGA/ASIC flows** to **Embedded Linux, quantized Edge AI, and autonomous robotics**.
- **Action Buttons / Links**:
  - GitHub: https://github.com/MoeenFJ
  - LinkedIn: https://linkedin.com/in/moeenfj
  - Email: moeenfarhadi@gmail.com

### 1.1 Professions
1. **Co-Founder — Robotics Venture** (`Ongoing`)
   - Co-founding a robotics company focused on sports robotics and autonomous solar panel cleaning robots.
2. **Researcher — CAD Laboratory** (`2023 – Present`)
   - Working under Prof. Zainalabedin Navabi on RISC-V processors, IEEE-754 FPU design, secure smart card SoCs, SystemC ESL platforms, and ML accelerators.
3. **Lab Mentor & Control Engineer — Robotics Lab / ESLab** (`2024 – Present`)
   - Mentoring incoming students in robotics, electronics, CAD, and 3D printing; electrical & FreeRTOS firmware lead for autonomous sports robotics.
4. **Teaching Assistant & Instructor** (`7 Courses · UT`)
   - TA and lab instructor across FPGA Embedded Design, ESL Design, OOP Circuit Modeling, Digital Logic, and Hardware Hobby Labs.

### 1.2 Academic
1. **M.Sc. in Computer Engineering — Computer Architecture** (`Sept 2026 – Present`)
   - Institution: University of Tehran · Tehran, Iran
   - Selected Coursework: Advanced Computer Architecture, Distributed Machine Learning.
2. **B.Sc. in Engineering Science — Digital Systems** (`Sept 2021 – July 2026`)
   - Institution: University of Tehran · GPA: 17.10 / 20.00 (3.54 / 4.00)
   - Bachelor's Thesis : *System Design and Implementation of a Low-Cost 1/10th Scale Autonomous Vehicle* (Advisor: Dr. Ehsan Maani Miandoab).
3. **Research Interests & Languages**
   - Interests: Embedded Systems & Edge AI, Computer Architecture & HW/SW Co-Design, Autonomous Robotics & Control.
   - Languages: Persian (Native), English (IELTS Academic 8.0, min band 7.0), Japanese (Beginner).

---

## 2. Computer Architecture
- **Section Kicker**: RTL, SoC Modeling & Research
- **Section Title**: Computer Architecture
- **Affiliation Badge**: CAD Laboratory · University of Tehran

### 2.1 Architecture Projects
1. **IEEE-754 Floating-Point Unit (FPU) for RISC-V (AFTAB)** (`RV32IF · Altera Cyclone IV · 2023–2024`)
   - Designed, modeled, and synthesized a single-precision floating-point accelerator adhering to the RISC-V `F` ISA extension for the CAD Lab's AFTAB processor. Implemented datapaths for FMA, addition, multiplication, iterative SQRT, IEEE-754 rounding modes, CSRs, and exception flags; verified in ModelSim and validated on an Altera Cyclone IV FPGA.
2. **Secure Smart Card SoC & Embedded Java Card VM** (`Stripped RISC-V · 2024–2025`)
   - Designed and integrated UART and hardware CRC-16/32 units for a lightweight secure microcontroller derived from a stripped-down RISC-V core, verified via FPGA prototyping.
3. **Virtual Platform & Multiprocessor Shared Bus** (`SystemC ESL · 16-bit SAYAC · 2025`)
   - Modeled a cycle-accurate virtual platform in SystemC based on the 16-bit SAYAC core. Architected a parameterized Avalon-inspired multi-master/multi-slave split-transaction bus (queue-based priority & round-robin arbitration) and integrated a Matrix Multiplication Accelerator to profile contention and bandwidth saturation.

### 2.2 Publications
1. **A Hardware Scheduler and Task Dispatcher Forming a Hybrid ML Accelerator**
   - Status / Venue: `Accepted · 2026`
   - Authors: M. Yahyapour, T. Sarpoolaki, S. Eskandari, M. Khoshroo, M. Sanjari, F. Misaghi, **M. M. Farhadi Jahroodi**, A. Nahvy, E. Akbari, Z. Navabi
   - DOI: *(add DOI URL here if available)*
   - BibTeX: `@article{yahyapour2026hybrid, title={A Hardware Scheduler and Task Dispatcher Forming a Hybrid ML Accelerator}, year={2026}}`
2. **Novel Autonomous Tennis Ball Shooter Robot: Electrical Design and Control**
   - Status / Venue: `IEEE ISSCS 2025 · First Author` · Iasi, Romania
   - Authors: **M. M. Farhadi Jahroodi**, S. M. Mirshabani, M. Fallah Pour, B. Raissian, E. Maani Miandoab, S. Mozaffari, S. Alirezaee
   - DOI: *(add DOI URL here)*
   - BibTeX: `@inproceedings{farhadi2025tennis_electrical, title={Novel Autonomous Tennis Ball Shooter Robot: Electrical Design and Control}, booktitle={IEEE ISSCS}, year={2025}}`
3. **Novel Autonomous Tennis Ball Shooter Robot: Design and Mechanical Analysis**
   - Status / Venue: `RSI ICRoM 2024 · Co-First Author` · Tehran, Iran
   - Authors: S. M. Mirshabani\*, **M. M. Farhadi Jahroodi\***, M. Fallah Pour, A. Ejtehadi, B. Raissian, E. Maani Miandoab
   - DOI: *(add DOI URL here)*
   - BibTeX: `@inproceedings{mirshabani2024tennis_mechanical, title={Novel Autonomous Tennis Ball Shooter Robot: Design and Mechanical Analysis}, booktitle={RSI ICRoM}, year={2024}}`

### 2.3 Teaching Experience (University of Tehran · 7 Courses)
- `TA · 2025–2026` — FPGA-Based Embedded System Design (ECE)
- `TA · 2024–2025` — Electronic System Level (ESL) Design (ECE)
- `TA · 2025` — Object-Oriented Modeling of Electronic Circuits (ECE)
- `Inst · 2024–2025` — Hardware & Embedded Systems Hobby Lab
- `TA · 2023–` — Digital Logic Design & Lab (ECE)
- `TA · 2024` — Advanced Programming in C++

---

## 3. Robotics
- **Section Kicker**: Autonomous Vehicles, Sports Robots & Embedded AI
- **Section Title**: Roboticss

1. **Full-Stack Low-Cost 1/10th Scale Autonomous Vehicle & BAVS** (`B.Sc. Thesis · 19.7 / 20 · 2025 – 2026`)
   - Specs: `211k params` | `0.94 avg Dice` | `395 KB INT8` | `RV1103 + ESP32` | `AS5600 Encoder`
   - Description: End-to-end autonomous driving platform spanning custom simulation, perception, planning, and embedded deployment. Built **BAVS** in Godot 4 with a C++ GStreamer extension streaming virtual frames via Linux shared-memory IPC, a 5-stage autonomy pipeline (BEV inverse homography, Hybrid STDC CNN, Frenet-frame planner, speed-adaptive PID), and zero-copy RKMPI C++ execution on a Rockchip RV1103 (Luckfox Pico Plus, 0.5 TOPS NPU) interfacing over UART with an ESP32 Super Mini ECU.
   - Links:
     - Thesis Repo: https://github.com/MoeenFJ/Bachelor-s-project
     - AVS Sim: https://github.com/MoeenFJ/AVS
     - GStreamer Ext: https://github.com/MoeenFJ/Godot-GStreamer-Camera
2. **Autonomous Tennis Ball Shooter Robot** (`ESLab · IEEE ISSCS & ICRoM · 2024 – 2025`)
   - Specs: `RP2040 Dual-Core` | `FreeRTOS` | `2-Layer PCB` | `X-Drive & Pan-Tilt`
   - Description: 2-DOF autonomous sports robot with dual high-speed rotating disc launchers, omni-directional X-drive wheels, stepper pan-tilt, custom 2-layer Altium PCB (buck regulators, H-bridges, optoisolators, protection circuits), multi-threaded FreeRTOS firmware, and an async embedded HTTP server for wireless calibration and live diagnostics.
3. **Solar Cleaning & Sports Robotics Venture** (`Startup & Mechanical Prototyping · Ongoing`)
   - Specs: `Co-Founder` | `FreeCAD` | `Creality K1 Max` | `Klipper / Mainsail`
   - Description: Co-founding a robotics company focused on sports and autonomous solar panel cleaning robots. Designing custom mechanical assemblies in FreeCAD, manufacturing parts on a Creality K1 Max running Klipper and Mainsail, and mentoring students in the robotics & control lab.

---

## 4. Skills
- **Section Kicker**: Technical Matrix
- **Section Title**: Skills

1. **Silicon, RTL & PCB** (`Hardware Design & EDA`)
   - SystemC, Verilog, SystemVerilog, Chisel, VHDL, Synopsys Design Compiler, Cadence Innovus, ModelSim / QuestaSim, Intel Quartus Prime, Xilinx Vivado, KiCad.
2. **Architecture, MCUs & RTOS** (`Processor & Embedded`)
   - RISC-V (RV32I/F), ARM Cortex-M (RP2040 / Pico 2 W), Rockchip RV1103 (NPU / RKMPI), ESP32-C3 / ESP8266, FreeRTOS, Embedded Linux, Device Drivers, Zero-Copy IPC, UART / SPI / I2C / CSI, ASIC & FPGA Flows.
3. **Languages & Infrastructure** (`Programming & Systems`)
   - C, C++ (C++17/20), Python, Rust, C#, CUDA, OpenMP, Assembly (RISC-V / x86), Linux, Git, Docker, Proxmox, Bash scripting, LaTeX.
4. **Edge AI, Simulation & CAD** (`AI, Vision & Prototyping`)
   - PyTorch, ONNX, RKNN-Toolkit2 (INT8), OpenCV Mobile, Eigen, GStreamer, Godot 4 (C++ GDExtensions), FreeCAD, Klipper / Mainsail.

---

## 5. Other Projects
- **Section Kicker**: Open Source & Explorations
- **Section Title**: Other Projects

1. **DIY LiDAR** (`Sensors & Optical`)
   - Custom hardware and software exploration for low-cost optical rangefinding and LiDAR scanning.
   - Link: https://github.com/MoeenFJ/DIY-LiDAR
2. **Multi-Camera 3D Tracking** (`Computer Vision & VR`)
   - Outside-in 3D spatial tracking using a PS Move-inspired multi-camera method for VR applications.
   - Links:
     - Multi-Camera: https://github.com/MoeenFJ/Multi-Camera-3D-Tracking
3. **PicoSFC & SFC Emulation** (`Emulation & RP2040`)
   - C++ Super Famicom (SFC) emulation experiments and microcontroller port targeting the Raspberry Pi Pico.
   - Links:
     - PicoSFC: https://github.com/MoeenFJ/PicoSFC
     - My-Take-on-SFC: https://github.com/MoeenFJ/My-Take-on-SFC
4. **E-Paper Price Tag System** (`Embedded Verilog`)
   - Core-based embedded system design in Verilog driving low-power e-paper price tag displays.
   - Link: https://github.com/MoeenFJ/EPaper-Price-Tag-Embedded-System
5. **System & Desktop Utilities** (`Linux & Utilities`)
   - Arch Linux PKGBUILDs, a C# Codeforces contest reminder, and a Python RGB controller for the Aula H510.
   - Links:
     - PKGBUILDs: https://github.com/MoeenFJ/TMG-PKGBUILDs-pipa
     - CodeforcesReminder: https://github.com/MoeenFJ/CodeforcesReminder
     - Aula-H510-RGB: https://github.com/MoeenFJ/Aula-H510-RGB

---

## 6. Hobbies
- **Section Title**: Hobbies
- **Subtitle**: Self-hosted infrastructure, story-driven games, and getting outdoors.

### 6.1 Homelab
- Daily-driving **Arch Linux**, **CachyOS**, and **NixOS** on workstations alongside **LineageOS** on mobile.
- Running a self-hosted **Proxmox** virtualization setup hosting **Home Assistant**, automated workflows in **n8n**, and local assistant tooling via **Ollama**.

### 6.2 Gaming
Favorites:
- **NieR** (and Drakengard) series
- **Final Fantasy XIV**
- **Fallout** series
- **Expedition 33**

### 6.3 Hiking
- Spending time outdoors hiking mountains to step away from screens, labs, and hardware benches.

---

## 7. Contact & Footer
- **Section Title**: Get in Touch
- **Text**: Open to research collaborations, hardware/embedded R&D, and autonomous robotics engineering.
- **Email**: moeenfarhadi@gmail.com
- **GitHub**: https://github.com/MoeenFJ
- **LinkedIn**: https://linkedin.com/in/moeenfj
- **Footer**: © 2026 Moeen Farhadi (Mohammad Moeen Farhadi Jahroodi) · Tehran, Iran · Hosted on GitHub Pages
