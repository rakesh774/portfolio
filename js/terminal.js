/* ==========================================================================
   RAKESH KOPPULA PORTFOLIO — INTERACTIVE GIT CLI TERMINAL
   Handles command execution, terminal output, and custom developer tools
   ========================================================================== */

class TerminalEngine {
  constructor() {
    this.history = [];
    this.historyIdx = 0;
    this.init();
  }

  init() {
    document.addEventListener('keydown', (e) => {
      const input = document.getElementById('cliTerminalInput');
      if (!input) return;

      if (e.target === input && e.key === 'Enter') {
        const cmd = input.value.trim();
        if (cmd) {
          this.execute(cmd);
          this.history.push(cmd);
          this.historyIdx = this.history.length;
          input.value = '';
        }
      } else if (e.target === input && e.key === 'ArrowUp') {
        if (this.history.length > 0 && this.historyIdx > 0) {
          this.historyIdx--;
          input.value = this.history[this.historyIdx];
        }
      } else if (e.target === input && e.key === 'ArrowDown') {
        if (this.historyIdx < this.history.length - 1) {
          this.historyIdx++;
          input.value = this.history[this.historyIdx];
        } else {
          this.historyIdx = this.history.length;
          input.value = '';
        }
      }
    });
  }

  execute(rawCmd) {
    const historyContainer = document.getElementById('termHistory');
    if (!historyContainer) return;

    const cmd = rawCmd.toLowerCase();
    const promptLine = document.createElement('div');
    promptLine.innerHTML = `<span style="color:var(--accent-coral); font-weight:700;">rakesh@workshop:~$</span> ${this.escapeHtml(rawCmd)}`;
    historyContainer.appendChild(promptLine);

    if (window.soundEngine) window.soundEngine.playKeypress();

    let output = '';

    switch (cmd) {
      case 'help':
        output = `
Available commands:
  <span style="color:var(--accent-coral);">git status</span>           Show current workspace repository status
  <span style="color:var(--accent-coral);">git log</span>              View recent development commits
  <span style="color:var(--accent-coral);">sudo make portfolio</span>  Recompile the universe & rapid-code mode
  <span style="color:var(--accent-coral);">projects</span>             List all major active projects
  <span style="color:var(--accent-coral);">dimpl</span>                Details on DimpL Android music player
  <span style="color:var(--accent-coral);">esp32</span>                Details on ESP32-C3 E-Paper Handheld
  <span style="color:var(--accent-coral);">crop</span>                 Details on AI Disease Detection model
  <span style="color:var(--accent-coral);">cat skills.json</span>      Output tech stack JSON
  <span style="color:var(--accent-coral);">contact</span>              Show email and social links
  <span style="color:var(--accent-coral);">clear</span>                Clear terminal screen
  <span style="color:var(--accent-coral);">secret</span>               Open the forbidden project
        `;
        break;

      case 'git status':
        output = `
<span style="color:#059669; font-weight:700;">On branch main</span>
Your branch is up to date with 'origin/main'.

PROJECTS FOUND: 07
EXPERIMENTS: 13
BUGS FIXED: 42
BUGS IN PROGRESS: ongoing

Untracked files:
  (use "git add &lt;file&gt;..." to include in what will be committed)
    <span style="color:#dc2626;">experiments/esp32_secret_tempad.ino</span>
    <span style="color:#dc2626;">models/crop_disease_v3_quantized.tflite</span>

nothing added to commit but untracked files present.
        `;
        break;

      case 'git log':
        output = `
<span style="color:var(--accent-coral); font-weight:700;">commit 9f8a21d (HEAD -&gt; main)</span>
Author: Rakesh Koppula &lt;rakeshkoppula2113p@gmail.com&gt;
Date:   Recent

    feat(dimpl): overhaul MiniPlayer and optimize LazyRow recomposition

<span style="color:var(--accent-coral); font-weight:700;">commit 4b1c78e</span>
    feat(esp32): add capacitive touch debounce & custom e-paper LUT

<span style="color:var(--accent-coral); font-weight:700;">commit 1a0d33f</span>
    feat(crop-ai): train MobileNetV2 disease classifier (~80% accuracy)
        `;
        break;

      case 'sudo make portfolio':
        output = `
[SUDO] Password accepted.
[BUILD] Compiling 3D Isometric White Workshop...
[SUCCESS] Portfolio v2.5.0 built in 0.042s. Rapid building mode active.
        `;
        if (window.characterController) {
          window.characterController.say("Command 'sudo make portfolio' executed. Rapid building mode active.", 3500);
        }
        break;

      case 'projects':
        output = `
1. <strong>DimpL</strong> — Overhauled Android music client with clean UI
2. <strong>Smart Crop Doctor</strong> — AI Mobile plant disease classifier (TFLite)
3. <strong>ESP32-C3 TemPad Handheld</strong> — 1.54" E-Paper + Capacitive Touch
4. <strong>DIY A3 CNC Pen Plotter</strong> — Low-cost stepper-driven plotter
5. <strong>Agri-Direct</strong> — Farmer-to-Buyer direct digital portal
6. <strong>Dumpa</strong> — Minimalist DM Sans chat interface
7. <strong>Dexpenses & Attendance App</strong> — Student utility suite
        `;
        break;

      case 'cat skills.json':
        output = `
{
  "name": "Rakesh Koppula",
  "status": "3rd Year B.Tech AI & Data Science",
  "college": "VIIT Duvvada (JNTUK)",
  "primary": ["Python", "C", "Android (Kotlin/Java)"],
  "ai_ml": ["Model Building", "TFLite", "Image Classification", "Data Analytics"],
  "hardware": ["ESP32-C3 Super Mini", "1.54\\" E-Paper 200x200", "TTP223 Touch", "CNC Plotter"]
}
        `;
        break;

      case 'contact':
        output = `
Email: rakeshkoppula2113p@gmail.com
GitHub: github.com/rakesh774
LinkedIn: linkedin.com/in/rakeshkoppula
Instagram: instagram.com/rawkesh.exe (@rawkesh.exe)
Location: Visakhapatnam, Andhra Pradesh, India
        `;
        break;

      case 'dimpl':
        if (window.easterEggsManager) window.easterEggsManager.scrollTo('android');
        output = "Navigating to Android & DimpL section...";
        break;

      case 'esp32':
        if (window.easterEggsManager) window.easterEggsManager.scrollTo('hardware');
        output = "Navigating to Hardware & ESP32 Maker Bench...";
        break;

      case 'crop':
        if (window.easterEggsManager) window.easterEggsManager.scrollTo('ai-hub');
        output = "Navigating to AI & Crop Doctor section...";
        break;

      case 'secret':
        if (window.easterEggsManager) window.easterEggsManager.openForbiddenProject();
        output = "Unlocking the Forbidden Project...";
        break;

      case 'clear':
        historyContainer.innerHTML = '';
        return;

      default:
        output = `command not found: '${this.escapeHtml(rawCmd)}'. Type '<span style="color:var(--accent-coral);">help</span>' for list of commands.`;
    }

    const resLine = document.createElement('div');
    resLine.innerHTML = output;
    historyContainer.appendChild(resLine);
    historyContainer.scrollTop = historyContainer.scrollHeight;
  }

  escapeHtml(str) {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }
}

window.terminalEngine = new TerminalEngine();
