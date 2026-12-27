# Tier 1 Help Desk Triage Simulation

An interactive **Articulate Storyline 360** scenario that simulates a Tier 1 IT Help Desk "No Internet" triage ticket (**Ticket #4082**). Built as an instructional design portfolio piece to demonstrate branching logic, variable-driven state management, and custom JavaScript integration.

**Live Demo:** [Launch Simulation on GitHub Pages](https://mbetandur.github.io/helpdesk-triage-sim/)

## Key Features & Technical Highlights
* **Branching Triage Flow:** Learners evaluate troubleshooting options (`Btn_Escalate`, `Btn_Ipconfig`, and `Btn_PhysicalWiFi`) and receive targeted feedback layers based on Layer 1/2 troubleshooting best practices.
* **IT Copilot Assistant Drawer:** Click the floating sparkle mascot in the bottom-right corner of Slide 1.2 (with a custom hover glow state) to open the `Copilot_Drawer` layer. Uses a dynamic `Copilot` text variable to deliver instant, prompt-driven coaching hints and draft ticket notes, plus a 1-second `Goodbye` exit sequence when closing.
* **Custom Variable Logic:**
  * `TriageScore` (Number): Tracks accuracy with `Visited` state conditions to prevent double-scoring on repeat clicks.
  * `TicketStatus` (Text): Dynamically updates from `Open` to `Resolved` across slides.
  * `EscalatedEarly` (True/False): Triggers conditional coaching feedback on the summary screen if the learner escalates prematurely.
  * `TimeElapse` (Number): Captures total handle time for the ticket.
  * `Copilot` (Text): Drives the dynamic greeting, prompt replies, and goodbye message inside the IT Copilot drawer.
* **JavaScript Integration:** Uses a lightweight `setInterval` script on slide load to measure real-time elapsed seconds and stops the timer cleanly via `clearInterval` upon ticket resolution.
* **Clean Reset Loop:** Slide revisiting is configured to `Reset to initial state` so the **Retry Ticket** button resets all variables, layers, and button states for a fresh attempt.

## Tools Used
* Articulate Storyline 360
* JavaScript (HTML5 Player API)
* GitHub Pages
