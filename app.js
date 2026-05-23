/**
 * Atul-OS v4.0 - Futuristic Holographic Terminal OS Portfolio Logic
 * Contains Audio Synthesizer, Matrix Canvas Rain, Window Management,
 * Terminal Shell Interpreter, and Cyberpunk Decryption Mini-Game.
 */

// Global state and configurations
const CONFIG = {
  themeColor: '#00f0ff',
  themeColors: {
    cyan: '#00f0ff',
    green: '#10b981',
    amber: '#f59e0b',
    magenta: '#ff007f'
  },
  currentTheme: 'cyan',
  commands: ['help', 'neofetch', 'about', 'skills', 'projects', 'experience', 'contact', 'clear', 'matrix', 'sound', 'theme', 'cowsay', 'system', 'sudo hack'],
  tickerTexts: [
    "INITIALIZING CORE SYSTEM SHELL ATUL-OS v4.0...",
    "SECURE QUANTUM LINK ESTABLISHED...",
    "DECRYPTING PORTFOLIO BIO NODES...",
    "TYPE 'help' FOR A LIST OF COGNITIVE COMMANDS...",
    "B.N. COLLEGE CAMPUS SERVERS ONLINE..."
  ]
};

// ==========================================
// 1. WEB AUDIO SYNTHESIZER ENGINE
// ==========================================
const SoundSynth = (() => {
  let audioCtx = null;
  let enabled = true;

  const init = () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
  };

  const playClick = (type = 'standard') => {
    if (!enabled) return;
    init();
    
    // Resume context if suspended (required by modern browsers after user interaction)
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;

      if (type === 'standard') {
        // High, mechanical clicking noise
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, now);
        osc.frequency.exponentialRampToValueAtTime(100, now + 0.05);
        gain.gain.setValueAtTime(0.015, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'special') {
        // Deeper mechanical sound for space bar, enter key
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(250, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.08);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'error') {
        // Warning buzzer
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(120, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.start(now);
        osc.stop(now + 0.25);
      }
    } catch (e) {
      console.warn("Web Audio failed:", e);
    }
  };

  const playTone = (frequency, type = 'sine', duration = 0.1, gainValue = 0.02) => {
    if (!enabled) return;
    init();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      const now = audioCtx.currentTime;
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now);
      
      gain.gain.setValueAtTime(gainValue, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.start(now);
      osc.stop(now + duration);
    } catch (e) {
      console.warn("Web Audio tone failed:", e);
    }
  };

  // Fun bootup chime sequence
  const playBootupSequence = () => {
    setTimeout(() => playTone(349.23, 'triangle', 0.25, 0.03), 100);  // F4
    setTimeout(() => playTone(523.25, 'triangle', 0.25, 0.03), 300);  // C5
    setTimeout(() => playTone(587.33, 'triangle', 0.25, 0.03), 500);  // D5
    setTimeout(() => playTone(880.00, 'sine', 0.5, 0.03), 700);      // A5
  };

  let ambientOsc1 = null;
  let ambientOsc2 = null;
  let ambientGain = null;

  const startAmbientHum = () => {
    if (!enabled || ambientOsc1) return;
    init();
    try {
      ambientOsc1 = audioCtx.createOscillator();
      ambientOsc2 = audioCtx.createOscillator();
      ambientGain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      ambientOsc1.type = 'sawtooth';
      ambientOsc1.frequency.setValueAtTime(98.00, audioCtx.currentTime); // G2 node hum
      
      ambientOsc2.type = 'triangle';
      ambientOsc2.frequency.setValueAtTime(146.83, audioCtx.currentTime); // D3 chord perfect fifth

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(150, audioCtx.currentTime); // Deep hum filter

      ambientGain.gain.setValueAtTime(0.004, audioCtx.currentTime); // Extremely low atmospheric hum

      ambientOsc1.connect(filter);
      ambientOsc2.connect(filter);
      filter.connect(ambientGain);
      ambientGain.connect(audioCtx.destination);

      ambientOsc1.start();
      ambientOsc2.start();
    } catch (e) {
      console.warn("Ambient hum failed:", e);
    }
  };

  const stopAmbientHum = () => {
    try {
      if (ambientOsc1) { ambientOsc1.stop(); ambientOsc1 = null; }
      if (ambientOsc2) { ambientOsc2.stop(); ambientOsc2 = null; }
    } catch (e) {}
  };

  const toggleSound = () => {
    enabled = !enabled;
    const widget = document.getElementById('synth-audio-widget');
    const icon = document.getElementById('audio-widget-icon');
    const label = document.getElementById('audio-widget-label');

    if (enabled) {
      widget.classList.add('on');
      icon.innerText = '🔊';
      label.innerText = 'SOUNDS: ON';
      playTone(600, 'sine', 0.1);
      startAmbientHum();
    } else {
      widget.classList.remove('on');
      icon.innerText = '🔇';
      label.innerText = 'SOUNDS: OFF';
      stopAmbientHum();
    }
  };

  return { playClick, playTone, playBootupSequence, toggleSound, init, startAmbientHum, stopAmbientHum };
})();

// ==========================================
// 2. DYNAMIC MATRIX CODE RAIN CANVAS
// ==========================================
const MatrixRain = (() => {
  let canvas, ctx;
  let animationFrameId = null;
  let columns = [];
  const fontSize = 14;
  let isActive = true;

  const init = () => {
    canvas = document.getElementById('bg-canvas');
    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    loop();
  };

  const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colCount = Math.floor(canvas.width / fontSize);
    columns = Array(colCount).fill(1).map(() => Math.floor(Math.random() * -100));
  };

  const characters = "アァカサタナハマヤャラワガザダバパイィキシチニヒミリヰギジヂビピウゥクスツヌフムユュルグズヅブプエェケセテネヘメレヱゲゼデベペオォコソトノホモヨョロヲゴゾドボポヴッン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  const getThemeRGB = () => {
    const c = CONFIG.themeColors[CONFIG.currentTheme];
    // Convert hex to rgb
    if (c === '#00f0ff') return '0, 240, 255';
    if (c === '#10b981') return '16, 185, 129';
    if (c === '#f59e0b') return '245, 158, 11';
    if (c === '#ff007f') return '255, 0, 127';
    return '0, 240, 255';
  };

  const loop = () => {
    if (!isActive) return;
    
    // Draw very transparent black layer to create trailing glow texture
    ctx.fillStyle = 'rgba(3, 7, 18, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const rgbStr = getThemeRGB();
    ctx.fillStyle = `rgba(${rgbStr}, 0.28)`; // Glowing theme code stream
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < columns.length; i++) {
      const char = characters.charAt(Math.floor(Math.random() * characters.length));
      const x = i * fontSize;
      const y = columns[i] * fontSize;

      // Random highlight cells in white
      if (Math.random() > 0.98) {
        ctx.fillStyle = '#ffffff';
      } else {
        ctx.fillStyle = `rgba(${rgbStr}, 0.35)`;
      }

      ctx.fillText(char, x, y);

      if (y > canvas.height && Math.random() > 0.975) {
        columns[i] = 0;
      }
      columns[i]++;
    }

    animationFrameId = requestAnimationFrame(loop);
  };

  const toggle = () => {
    isActive = !isActive;
    if (isActive) {
      loop();
    } else {
      cancelAnimationFrame(animationFrameId);
      // Clear backdrop completely
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    return isActive;
  };

  return { init, toggle };
})();

// ==========================================
// 3. HOLOGRAPHIC DRAGGABLE WINDOW MANAGER
// ==========================================
const OS = (() => {
  let highestZ = 100;
  const windows = {};
  let currentActiveWindowId = 'terminal';

  const init = () => {
    // Collect all windows elements and register drag logic
    const winElements = document.querySelectorAll('.window');
    winElements.forEach(win => {
      const id = win.id.replace('win-', '');
      windows[id] = {
        element: win,
        titlebar: win.querySelector('.window-titlebar'),
        dockIcon: document.querySelector(`.dock-icon[onclick*="${id}"]`),
        dockDot: document.getElementById(`dot-${id}`),
        initialCoords: { top: win.offsetTop, left: win.offsetLeft },
        state: id === 'terminal' ? 'open' : 'closed', // start terminal open
        maximized: false,
        isHeaderHovered: false
      };

      // Reset 3D perspective tilts when hovering control header to make clicking stable
      const titlebar = win.querySelector('.window-titlebar');
      if (titlebar) {
        titlebar.addEventListener('mouseenter', () => {
          windows[id].isHeaderHovered = true;
          win.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0px)';
          win.style.transition = 'transform 0.3s ease';
        });
        titlebar.addEventListener('mouseleave', () => {
          windows[id].isHeaderHovered = false;
          setTimeout(() => {
            if (!windows[id].isHeaderHovered) {
              win.style.transition = 'opacity 0.25s ease, transform 0.25s cubic-bezier(0.18, 0.89, 0.32, 1.28)';
            }
          }, 300);
        });
      }

      // Set up click focus triggers
      win.addEventListener('mousedown', () => focusWindow(id));
      win.addEventListener('touchstart', () => focusWindow(id));

      // Make draggable
      makeDraggable(id);
    });

    // Clock updater
    setInterval(updateClock, 1000);
    updateClock();

    // Live Metrics HUD updater
    setInterval(updateHUDMetrics, 2000);
    updateHUDMetrics();

    // Custom system ticker sequences
    initTickerSequence();

    // Set up Contact form send click
    document.getElementById('send-comms-btn').addEventListener('click', handleCommsTransmission);

    // Setup 3D Cursor Parallax Tracker on workspace
    document.getElementById('desktop-workspace').addEventListener('mousemove', handleDesktopParallax);

    // Start Cinematic Bootloader Sequence
    startBootloader();
  };

  const focusWindow = (id) => {
    // Ensure the terminal input ALWAYS grabs focus when terminal is clicked/focused
    if (id === 'terminal') {
      setTimeout(() => {
        const inf = document.getElementById('cli-input-field');
        if (inf) inf.focus();
      }, 30);
    }

    if (currentActiveWindowId === id && windows[id].element.classList.contains('active')) return;
    
    // Remove active styling from all windows
    Object.keys(windows).forEach(k => {
      windows[k].element.classList.remove('active');
    });

    highestZ += 5;
    windows[id].element.style.zIndex = highestZ;
    windows[id].element.classList.add('active');
    currentActiveWindowId = id;
  };

  const openWindow = (id) => {
    SoundSynth.playTone(587.33, 'sine', 0.15, 0.02); // Cyber open click tone (D5)
    
    const win = windows[id];
    win.element.classList.remove('minimized');
    win.element.classList.add('show');
    win.state = 'open';
    if (win.dockIcon) win.dockIcon.classList.add('open');
    
    focusWindow(id);
  };

  const closeWindow = (id) => {
    SoundSynth.playTone(329.63, 'sine', 0.15, 0.02); // Closing beep (E4)
    const win = windows[id];
    win.element.classList.remove('show');
    win.state = 'closed';
    if (win.dockIcon) win.dockIcon.classList.remove('open');
  };

  const minimizeWindow = (id) => {
    SoundSynth.playTone(220.00, 'triangle', 0.15, 0.02); // Minimize drop (A3)
    const win = windows[id];
    win.element.classList.add('minimized');
    win.state = 'minimized';
  };

  const toggleMaximize = (id) => {
    SoundSynth.playTone(440.00, 'sine', 0.12, 0.025);
    const win = windows[id];
    win.maximized = !win.maximized;
    if (win.maximized) {
      win.element.classList.add('maximized');
    } else {
      win.element.classList.remove('maximized');
    }
  };

  // Draggable Core
  const makeDraggable = (id) => {
    const win = windows[id];
    const header = win.titlebar;
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;

    const dragMouseDown = (e) => {
      if (win.maximized) return; // Disable dragging when maximized
      e = e || window.event;
      if (e.target.closest('.control-btn')) return; // Avoid drag on control button clicks
      
      focusWindow(id);
      
      // Get pointer start coordinates
      pos3 = e.clientX || (e.touches && e.touches[0].clientX);
      pos4 = e.clientY || (e.touches && e.touches[0].clientY);

      document.onmouseup = closeDragElement;
      document.onmousemove = elementDrag;
      document.ontouchend = closeDragElement;
      document.ontouchmove = elementDrag;
    };

    const elementDrag = (e) => {
      e = e || window.event;
      
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);

      pos1 = pos3 - clientX;
      pos2 = pos4 - clientY;
      pos3 = clientX;
      pos4 = clientY;

      // Restrict top position below top system bar
      let newTop = win.element.offsetTop - pos2;
      let newLeft = win.element.offsetLeft - pos1;

      if (newTop < 36) newTop = 36;
      if (newTop > window.innerHeight - 80) newTop = window.innerHeight - 80;

      win.element.style.top = newTop + "px";
      win.element.style.left = newLeft + "px";
    };

    const closeDragElement = () => {
      document.onmouseup = null;
      document.onmousemove = null;
      document.ontouchend = null;
      document.ontouchmove = null;
    };

    header.onmousedown = dragMouseDown;
    header.ontouchstart = dragMouseDown;
  };

  // Clock
  const updateClock = () => {
    const clockEl = document.getElementById('system-clock');
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // hour 0 should be 12
    clockEl.innerText = `${hours}:${minutes}:${seconds} ${ampm}`;
  };

  // Dynamic metrics simulator to breathe life into the UI
  const updateHUDMetrics = () => {
    // Simulation logic
    const cpuVal = Math.floor(8 + Math.random() * 25);
    const ramVal = (3.8 + Math.random() * 0.9).toFixed(1);
    
    document.getElementById('hud-cpu-load').innerText = `${cpuVal}%`;
    document.getElementById('hud-cpu-fill').style.width = `${cpuVal}%`;
    
    document.getElementById('hud-ram-load').innerText = `${ramVal} GB`;
    // map RAM 3.8-4.7 GB into progress fill percentage
    const ramPercent = Math.floor(((parseFloat(ramVal) - 2) / 6) * 100);
    document.getElementById('hud-ram-fill').style.width = `${ramPercent}%`;
  };

  // System status bar ticker
  const initTickerSequence = () => {
    const tickerEl = document.getElementById('system-ticker');
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % CONFIG.tickerTexts.length;
      tickerEl.innerText = CONFIG.tickerTexts[idx];
    }, 12000);
  };

  // Comms email form handler
  const handleCommsTransmission = () => {
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const msg = document.getElementById('contact-msg').value;

    if (!name || !email || !msg) {
      SoundSynth.playClick('error');
      alert("FIELD VERIFICATION FAILED: Transmission requires Name, Email, and Content.");
      return;
    }

    // High tech secure transmission animation
    SoundSynth.playTone(880, 'sine', 0.4, 0.05);
    const sendBtn = document.getElementById('send-comms-btn');
    sendBtn.innerText = "UPLOADING SECURE ENCRYPTED DATA PACKET...";
    sendBtn.disabled = true;

    setTimeout(() => {
      SoundSynth.playTone(1200, 'sine', 0.3, 0.05);
      sendBtn.innerText = "TRANSMISSION SUCCESSFUL ✓";
      
      // Auto fill direct link trigger to actual user's email client
      const mailtoLink = `mailto:atulsah8873@gmail.com?subject=Atul-OS secure transmission from ${encodeURIComponent(name)}&body=Sender: ${encodeURIComponent(email)}%0A%0AContent:%0A${encodeURIComponent(msg)}`;
      window.location.href = mailtoLink;

      setTimeout(() => {
        sendBtn.innerText = "Send Secure Transmission";
        sendBtn.disabled = false;
        document.getElementById('contact-name').value = "";
        document.getElementById('contact-email').value = "";
        document.getElementById('contact-msg').value = "";
      }, 3000);
    }, 2000);
  };

  // Bypass warning overlays on mobile devices
  const bypassMobileWarning = () => {
    SoundSynth.playBootupSequence();
    document.getElementById('mobile-compat-box').style.display = 'none';
    SoundSynth.startAmbientHum();
  };

  // Dynamic Theme swapping engine
  const setTheme = (themeName) => {
    if (!CONFIG.themeColors[themeName]) return;
    
    // Play a smooth synth toggle frequency sound
    SoundSynth.playTone(themeName === 'cyan' ? 520 : themeName === 'green' ? 620 : themeName === 'amber' ? 420 : 720, 'sine', 0.15);
    
    CONFIG.currentTheme = themeName;
    CONFIG.themeColor = CONFIG.themeColors[themeName];
    document.documentElement.setAttribute('data-theme', themeName);
    
    // Smooth transition message in shell
    Shell.appendOutput(`THEME RELAY: Activated &lt;<span style="color:${CONFIG.themeColor}">${themeName.toUpperCase()}</span>&gt; interface.`);
  };

  // Parallax 3D tilting cursor tracker
  const handleDesktopParallax = (e) => {
    // Restrict calculation overhead on mobile screens
    if (window.innerWidth < 768) return;

    const wWidth = window.innerWidth;
    const wHeight = window.innerHeight;

    // Normalize coordinates relative to window center (-1 to 1)
    const normX = (e.clientX - wWidth / 2) / (wWidth / 2);
    const normY = (e.clientY - wHeight / 2) / (wHeight / 2);

    // Apply smooth 3D transform tilts on shortcut icons and active window
    const shortcutGrid = document.querySelector('.desktop-shortcuts');
    if (shortcutGrid) {
      shortcutGrid.style.transform = `rotateY(${normX * 8}deg) rotateX(${-normY * 8}deg)`;
    }

    if (currentActiveWindowId && windows[currentActiveWindowId]) {
      const activeWinEl = windows[currentActiveWindowId].element;
      if (!windows[currentActiveWindowId].maximized && !windows[currentActiveWindowId].isHeaderHovered) {
        activeWinEl.style.transform = `rotateY(${normX * 3}deg) rotateX(${-normY * 3}deg) translateZ(10px)`;
      }
    }
  };

  // OS Startup Diagnostic Sequencer
  const startBootloader = () => {
    const logsEl = document.getElementById('boot-log-container');
    const fillEl = document.getElementById('boot-progress-fill-bar');
    const percentEl = document.getElementById('boot-percent');
    const launchBtn = document.getElementById('boot-launch-btn');

    const bootSteps = [
      { text: "QUANTUM HARDWARE LINK DETECTED [OK]", type: "success" },
      { text: "MOUNTING CORE ATUL-OS INTERFACE SYSTEM...", type: "standard" },
      { text: "CALIBRATING QUANTUM OPTICS RESONATOR SYSTEM...", type: "standard" },
      { text: "WARN: FIREWALL DETECTED EXTERNAL PACKET INTERCEPT", type: "warn" },
      { text: "ESTABLISHING TRUSTED ROUTER CHANNELS... [OK]", type: "success" },
      { text: "RESOLVING COMPUTER EDUCATION NODES IN MCA...", type: "standard" },
      { text: "SUCCESSFULLY COMPILED FACULTY LECTURES MATRIX", type: "success" },
      { text: "INITIALIZING FULL STACK DEV DATABASE PORTS...", type: "standard" },
      { text: "CORE STACKS LOADED: JavaScript, React, Node.js", type: "success" },
      { text: "INTEGRATING AMBIENT AUDIO SYNTH WAVES... [OK]", type: "success" }
    ];

    let currentStep = 0;
    let progress = 0;

    const logTick = () => {
      if (currentStep < bootSteps.length) {
        const step = bootSteps[currentStep];
        const line = document.createElement('div');
        line.className = `boot-log-line ${step.type}`;
        line.innerHTML = `<span>&gt; ${step.text}</span><span>[${(Math.floor(Math.random()*20)+80)}%]</span>`;
        logsEl.appendChild(line);
        logsEl.scrollTop = logsEl.scrollHeight;

        // Play short sound tone for loaded file row
        SoundSynth.playTone(350 + (currentStep * 50), 'sine', 0.05, 0.015);

        currentStep++;
        setTimeout(logTick, 280 + Math.random() * 250);
      }
    };

    const progressTick = () => {
      if (progress < 100) {
        progress += Math.floor(Math.random() * 4) + 1;
        if (progress > 100) progress = 100;
        fillEl.style.width = `${progress}%`;
        percentEl.innerText = `${progress}%`;
        setTimeout(progressTick, 40 + Math.random() * 40);
      } else {
        // Complete! Show enter button
        launchBtn.classList.add('active');
        // Play final loading success sequence beep chime
        SoundSynth.playBootupSequence();

        launchBtn.onclick = () => {
          // Play sweep tone
          SoundSynth.playTone(880, 'sine', 0.25, 0.04);
          setTimeout(() => SoundSynth.playTone(1760, 'sine', 0.4, 0.04), 150);

          // Fade out loader
          document.getElementById('bootloader-overlay').classList.add('fade-out');
          
          // Start hum music
          SoundSynth.startAmbientHum();

          // Focus terminal prompt
          setTimeout(() => {
            const inf = document.getElementById('cli-input-field');
            if (inf) inf.focus();
          }, 1300);
        };
      }
    };

    setTimeout(logTick, 300);
    setTimeout(progressTick, 100);
  };

  return { init, openWindow, closeWindow, minimizeWindow, toggleMaximize, bypassMobileWarning, setTheme, startBootloader };
})();

// ==========================================
// 4. INTERACTIVE TERMINAL SHELL INTERPRETER
// ==========================================
const Shell = (() => {
  let outputBox, inputField, cursor, autocompleteBox;
  let commandHistory = [];
  let historyIndex = -1;
  let isTyping = false;

  const init = () => {
    outputBox = document.getElementById('terminal-output-box');
    inputField = document.getElementById('cli-input-field');
    autocompleteBox = document.getElementById('autocomplete-suggestion');
    cursor = document.getElementById('custom-cli-cursor');

    // Register keyboard listeners
    inputField.addEventListener('keydown', handleKeydown);
    inputField.addEventListener('input', handleInput);
    
    // Focus syncer on clicking terminal body
    document.getElementById('win-terminal').querySelector('.window-content').addEventListener('click', () => {
      inputField.focus();
    });

    // Position initial cursor block
    updateCursorPos();

    // Welcome sequence
    printWelcomeSequence();
  };

  const updateCursorPos = () => {
    const textVal = inputField.value;
    const textWidth = getTextWidth(textVal, '15px "Fira Code", Courier, monospace');
    cursor.style.left = `${textWidth + 2}px`;
  };

  const getTextWidth = (text, font) => {
    const canvas = getTextWidth.canvas || (getTextWidth.canvas = document.createElement("canvas"));
    const context = canvas.getContext("2d");
    context.font = font;
    const metrics = context.measureText(text);
    return metrics.width;
  };

  // Typewriter effect outputs line strings beautifully
  const appendOutput = (htmlContent, delay = 0, callback = null) => {
    const line = document.createElement('div');
    line.className = 'terminal-output-line';
    outputBox.appendChild(line);
    
    // Auto-scroll output container
    outputBox.scrollTop = outputBox.scrollHeight;

    if (delay === 0) {
      line.innerHTML = htmlContent;
      if (callback) callback();
      outputBox.scrollTop = outputBox.scrollHeight;
    } else {
      isTyping = true;
      let i = 0;
      // We parse basic HTML tags to avoid breaking markup inside typewriter animation
      const textParts = htmlContent.split(/(<[^>]*>)/);
      const elementsList = [];
      let partIdx = 0;

      const typeInterval = setInterval(() => {
        if (partIdx >= textParts.length) {
          clearInterval(typeInterval);
          isTyping = false;
          outputBox.scrollTop = outputBox.scrollHeight;
          if (callback) callback();
          return;
        }

        const part = textParts[partIdx];
        if (part.startsWith('<') && part.endsWith('>')) {
          // HTML tags print instantly
          line.innerHTML += part;
          partIdx++;
        } else {
          // Plain characters print sequentially
          if (i < part.length) {
            line.innerHTML += part.charAt(i);
            i++;
            SoundSynth.playClick('standard');
          } else {
            i = 0;
            partIdx++;
          }
        }
        outputBox.scrollTop = outputBox.scrollHeight;
      }, delay);
    }
  };

  const printWelcomeSequence = () => {
    const lines = [
      "<span style='color:#00f0ff'>██████╗ ████████╗██╗   ██╗██╗     </span>",
      "<span style='color:#00f0ff'>██╔══██╗╚══██╔══╝██║   ██║██║     </span>",
      "<span style='color:#00f0ff'>██████╔╝   ██║   ██║   ██║██║     </span>",
      "<span style='color:#00f0ff'>██╔══██╗   ██║   ██║   ██║██║     </span>",
      "<span style='color:#00f0ff'>██║  ██║   ██║   ╚██████╔╝███████╗</span>",
      "<span style='color:#00f0ff'>╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚══════╝ v4.0 SECURE CORE</span>",
      "--------------------------------------------------",
      "Welcome, guest operator, to Atul Sah's terminal.",
      "A diagnostic shell connecting you to full-stack nodes.",
      "SYSTEM STATUS: <span style='color:#10b981'>ACTIVE / ENCRYPTED</span>",
      "AUDIO OUTPUT: <span style='color:#10b981'>WEB AUDIO FREQ SYNTH ONLINE</span>",
      "Enter '<span style='color:#f59e0b'>help</span>' to list available command pipelines.",
      "--------------------------------------------------"
    ].join('\n');

    appendOutput(lines, 4);
  };

  const handleInput = () => {
    updateCursorPos();
    const val = inputField.value.trim().toLowerCase();

    // Perform autocomplete checking
    if (val.length > 0) {
      const match = CONFIG.commands.find(cmd => cmd.startsWith(val));
      if (match && match !== val) {
        // Display matched grey suggestion overlay
        const originalInputLen = inputField.value.length;
        const suggestionSuffix = match.substring(originalInputLen);
        autocompleteBox.innerText = suggestionSuffix;
        
        // Offset suggestion position
        const textWidth = getTextWidth(inputField.value, '15px "Fira Code", Courier, monospace');
        autocompleteBox.style.left = `${textWidth}px`;
      } else {
        autocompleteBox.innerText = '';
      }
    } else {
      autocompleteBox.innerText = '';
    }
  };

  const handleKeydown = (e) => {
    if (isTyping) {
      e.preventDefault();
      return;
    }

    if (e.key === 'Enter') {
      SoundSynth.playClick('special');
      const cmd = inputField.value.trim();
      autocompleteBox.innerText = '';
      executeCommand(cmd);
      inputField.value = '';
      updateCursorPos();
    } else if (e.key === 'Tab') {
      // Tab Autocomplete handle
      e.preventDefault();
      const val = inputField.value.trim().toLowerCase();
      const match = CONFIG.commands.find(cmd => cmd.startsWith(val));
      if (match) {
        SoundSynth.playClick('special');
        inputField.value = match;
        autocompleteBox.innerText = '';
        updateCursorPos();
      }
    } else if (e.key === 'ArrowUp') {
      // Cycle backward through all supported CLI commands dynamically!
      e.preventDefault();
      if (historyIndex === -1) {
        historyIndex = CONFIG.commands.length - 1;
      } else {
        historyIndex = (historyIndex - 1 + CONFIG.commands.length) % CONFIG.commands.length;
      }
      inputField.value = CONFIG.commands[historyIndex];
      autocompleteBox.innerText = '';
      updateCursorPos();
    } else if (e.key === 'ArrowDown') {
      // Cycle forward through all supported CLI commands dynamically!
      e.preventDefault();
      if (historyIndex === -1) {
        historyIndex = 0;
      } else {
        historyIndex = (historyIndex + 1) % CONFIG.commands.length;
      }
      inputField.value = CONFIG.commands[historyIndex];
      autocompleteBox.innerText = '';
      updateCursorPos();
    } else if (e.key !== 'Shift' && e.key !== 'Control' && e.key !== 'Alt') {
      // standard key typing tick sound
      SoundSynth.playClick('standard');
    }
  };

  const executeCommand = (cmdText) => {
    const cleanTokens = cmdText.trim().split(/\s+/);
    const mainCmd = cleanTokens[0].toLowerCase();
    const argVal = cleanTokens[1] ? cleanTokens[1].toLowerCase() : '';

    // Print current prompt command first
    appendOutput(`<span style="color:${CONFIG.themeColor}">guest@atul-os:~$</span> ${cmdText}`);

    if (!mainCmd) return;

    // Push into history logs
    commandHistory.push(cmdText);
    historyIndex = -1;

    switch (mainCmd) {
      case 'help':
        handleHelpCmd();
        break;
      case 'neofetch':
        handleNeofetchCmd();
        break;
      case 'about':
      case 'cat':
        if (argVal === 'bio.txt' || mainCmd === 'about') {
          handleAboutCmd();
        } else if (argVal === 'exp.txt') {
          handleExperienceCmd();
        } else {
          appendOutput("FILE ERROR: File does not exist. Try 'cat bio.txt' or 'cat exp.txt'.");
        }
        break;
      case 'skills':
      case 'ls':
        if (argVal === 'skills/' || mainCmd === 'skills') {
          handleSkillsCmd();
        } else if (argVal === 'projects/' || mainCmd === 'projects') {
          handleProjectsCmd();
        } else {
          appendOutput("DIRECTORY ERROR: Pipeline target missing. Try 'ls skills/' or 'ls projects/'.");
        }
        break;
      case 'projects':
        handleProjectsCmd();
        break;
      case 'experience':
        handleExperienceCmd();
        break;
      case 'contact':
      case 'mail':
        handleContactCmd();
        break;
      case 'matrix':
        handleMatrixToggle();
        break;
      case 'sound':
        SoundSynth.toggleSound();
        appendOutput("SOUND SYNTH AMBIENT MATRIX RELAY REGISTERED.");
        break;
      case 'theme':
        handleThemeCmd(argVal);
        break;
      case 'cowsay':
        const talkMsg = cmdText.substring(7) || 'Atul Sah teaches code!';
        handleCowsayCmd(talkMsg);
        break;
      case 'system':
        handleSystemCmd();
        break;
      case 'clear':
        outputBox.innerHTML = '';
        break;
      case 'sudo':
        if (argVal === 'hack') {
          HackingGame.start();
        } else {
          appendOutput("SUDO ERROR: Permission matrix denied for argument.");
        }
        break;
      default:
        SoundSynth.playClick('error');
        appendOutput(`<span style="color:#ef4444">COMMAND FAIL: system pipe does not recognize '${mainCmd}'. Type 'help' to audit commands.</span>`);
    }
  };

  // Commands execution renders
  const handleHelpCmd = () => {
    const res = [
      "SYSTEM INSTRUCTION MATRIX FOR GUEST INTERACTION:",
      "--------------------------------------------------",
      "  <span style='color:#00f0ff'>help</span>            Display command audit checklist.",
      "  <span style='color:#00f0ff'>neofetch</span>        Show colored ASCII profile & system stats.",
      "  <span style='color:#00f0ff'>about</span>           Read bio description (bio.txt node).",
      "  <span style='color:#00f0ff'>skills</span>          Launch visual system skill node analyzer.",
      "  <span style='color:#00f0ff'>projects</span>        Display details of build repositories.",
      "  <span style='color:#00f0ff'>experience</span>      Read academic & professional career log.",
      "  <span style='color:#00f0ff'>contact</span>         Open secure communication terminal.",
      "  <span style='color:#00f0ff'>matrix</span>          Toggle cyber digital rain on desktop.",
      "  <span style='color:#00f0ff'>sound</span>           Toggle synthesizer audio clicks.",
      "  <span style='color:#00f0ff'>clear</span>           Flush terminal output log.",
      "  <span style='color:#f59e0b; font-weight:bold;'>sudo hack</span>       [ROOT PROTOCOL] crack administrative bypass.",
      "--------------------------------------------------"
    ].join('\n');
    appendOutput(res, 4);
  };

  const handleNeofetchCmd = () => {
    const logo = [
      "<span style='color:#00f0ff'>   _ _____ _   _ _     </span>",
      "<span style='color:#00f0ff'>  / \\_   _| | | | |    </span>",
      "<span style='color:#00f0ff'> / _ \\| | | | | | |    </span>",
      "<span style='color:#00f0ff'>/ ___ \\| | | |_| | |___ </span>",
      "<span style='color:#00f0ff'>/_/   \\_\\_|  \\___/|_____|</span>"
    ].join('\n');

    const info = [
      "<span class='neofetch-title'>atulsah@quantum</span>",
      "<span class='neofetch-divider'>---------------</span>",
      "<span class='neofetch-key'>OS</span>: Atul-OS v4.0",
      "<span class='neofetch-key'>Kernel</span>: Decrypted Glassmorphic Quantum Core",
      "<span class='neofetch-key'>Faculty Role</span>: Computer Science @ B.N. College",
      "<span class='neofetch-key'>Primary Stack</span>: Node.js, React, Express, MongoDB, Machine Learning",
      "<span class='neofetch-key'>Uptime</span>: 1,337 cycles",
      "<span class='neofetch-key'>Shell</span>: bash-quantum-4.2",
      "<span class='neofetch-key'>Resolution</span>: Responsive Holographic Layout",
      "<div class='neofetch-blocks'>",
      "  <div class='neofetch-block' style='background:#ef4444'></div>",
      "  <div class='neofetch-block' style='background:#10b981'></div>",
      "  <div class='neofetch-block' style='background:#f59e0b'></div>",
      "  <div class='neofetch-block' style='background:#00f0ff'></div>",
      "  <div class='neofetch-block' style='background:#6366f1'></div>",
      "</div>"
    ].join('\n');

    const output = `
      <div class="neofetch-container">
        <pre class="neofetch-logo">${logo}</pre>
        <div class="neofetch-info">${info}</div>
      </div>
    `;

    appendOutput(output, 0);
  };

  const handleAboutCmd = () => {
    appendOutput("READING bio.txt SEGMENT...", 0, () => {
      OS.openWindow('about');
      const text = [
        "--------------------------------------------------",
        "<span style='color:#f59e0b'>NODE: bio.txt READ SUCCESS</span>",
        "  \"I teach students the basics of computer science",
        "   in a simple, practical, and entertaining manner",
        "   along with standard full-stack web applications.\"",
        "  - Loaded GUI window: bio.txt Decrypted Reader.",
        "--------------------------------------------------"
      ].join('\n');
      appendOutput(text, 5);
    });
  };

  const handleSkillsCmd = () => {
    appendOutput("INITIALIZING SKILL NODES ANALYSIS...", 0, () => {
      OS.openWindow('skills');
      appendOutput("<span style='color:#10b981'>SUCCESS: Loaded skills.sys visual node grid.</span>");
    });
  };

  const handleProjectsCmd = () => {
    appendOutput("OPENING PROJECT BINARY DIRECTORIES...", 0, () => {
      OS.openWindow('projects');
      appendOutput("<span style='color:#10b981'>SUCCESS: Loaded projects.bin database cards.</span>");
    });
  };

  const handleExperienceCmd = () => {
    appendOutput("LOADING PROFESSIONAL LOG NODES...", 0, () => {
      OS.openWindow('experience');
      const text = [
        "--------------------------------------------------",
        "<span style='color:#f59e0b'>LOG RECORD DETECTED:</span>",
        "  * Faculty - Computer Science @ B. N. College (2025 - Present)",
        "  * Full Stack Developer @ Freelance (2025 - Present)",
        "  * Master of Computer Applications @ Patna University (2023 - 2025)",
        "  * Teaching Assistant @ Commerce Insights (2024)",
        "  - Loaded GUI Window: timeline.log",
        "--------------------------------------------------"
      ].join('\n');
      appendOutput(text, 5);
    });
  };

  const handleContactCmd = () => {
    appendOutput("PINGING HOST ROUTERS FOR SECURE PORTAL...", 0, () => {
      OS.openWindow('contact');
      appendOutput(`<span style='color:${CONFIG.themeColor}'>SUCCESS: Connection established to comms.exe transmission portal.</span>`);
    });
  };

  const handleMatrixToggle = () => {
    const active = MatrixRain.toggle();
    if (active) {
      appendOutput("<span style='color:#10b981'>MATRIX BACKGROUND RAIN: COMPILED &amp; ACTIVE</span>");
    } else {
      appendOutput("<span style='color:#64748b'>MATRIX BACKGROUND RAIN: TERMINATED</span>");
    }
  };

  const handleThemeCmd = (theme) => {
    if (!theme) {
      appendOutput([
        "SYSTEM THEME COLOR SWAPPER ENGINE:",
        "--------------------------------------------------",
        "  Type: 'theme [cyan/green/amber/magenta]'",
        "  Current active profile: <span style='color:" + CONFIG.themeColor + "'>" + CONFIG.currentTheme.toUpperCase() + "</span>",
        "--------------------------------------------------"
      ].join('\n'));
      return;
    }
    if (CONFIG.themeColors[theme]) {
      OS.setTheme(theme);
    } else {
      appendOutput(`<span style='color:#ef4444'>THEME ERROR: System does not recognize color seed '${theme}'. Try 'cyan', 'green', 'amber', or 'magenta'.</span>`);
    }
  };

  const handleCowsayCmd = (msg) => {
    const bubbleWidth = msg.length + 2;
    const dashes = '-'.repeat(bubbleWidth);
    const cow = [
      `  \\  ^__^`,
      `   \\ (oo)\\_______`,
      `     (__)\\       )\\/\\`,
      `         ||----w |`,
      `         ||     ||`
    ].join('\n');

    appendOutput([
      `  ${dashes}`,
      `  &lt; ${msg} &gt;`,
      `  ${dashes}`,
      cow
    ].join('\n'));
  };

  const handleSystemCmd = () => {
    appendOutput("RETRIEVING LIVE HARDWARE CORE ARCHITECTURES...", 20, () => {
      const bars = [
        `  CPU 0 [${'█'.repeat(12)}${'-'.repeat(8)}] 60.0% (Teaching Engine)`,
        `  CPU 1 [${'█'.repeat(16)}${'-'.repeat(4)}] 80.0% (Full Stack Engine)`,
        `  RAM   [${'█'.repeat(8)}${'-'.repeat(12)}] 40.0% (4.2GB / 8.0GB allocated)`,
        `  DISK  [${'█'.repeat(5)}${'-'.repeat(15)}] 25.0% (Patna PU Servers)`,
        `  AUDIO [${'█'.repeat(20)}] 100% (Hum pad active frequency)`
      ].join('\n');

      appendOutput([
        "QUANTUM DIAGNOSTIC DATA HARDWARE REPORT:",
        "--------------------------------------------------",
        bars,
        "--------------------------------------------------",
        "ALL SYSTEMS STABLE AND OPERATIONAL."
      ].join('\n'));
    });
  };

  return { init, appendOutput, executeCommand };
})();

// ==========================================
// 5. CYBERPUNK INTERACTIVE PASSWORD GAME
// ==========================================
const HackingGame = (() => {
  let isGameActive = false;
  let attempts = 4;
  let correctPassword = '';
  const wordPool = ['QUANTUM', 'CYBERNETIC', 'DECRYPTION', 'ALGORITHM', 'FUTURISTIC', 'GLASSMORPHIC', 'INTERFACE', 'QUANTIZERS', 'FACULTIES', 'TELEMETRY', 'NEOPRIMITIVE', 'OBSIDIANOS', 'HOLOGRAPHIC'];

  const start = () => {
    if (isGameActive) return;
    isGameActive = true;
    attempts = 4;
    correctPassword = wordPool[Math.floor(Math.random() * wordPool.length)];

    // Play scary alert tone (intro warning)
    SoundSynth.playTone(180, 'sawtooth', 0.5, 0.08);

    Shell.appendOutput([
      "--------------------------------------------------",
      "<span style='color:#ef4444; font-weight:bold; animation: pulse-glow 1s infinite;'>!!! SECURITY THREAT !!! ROOT DETECT MATRIX ENCRYPTED</span>",
      "TO DIRECT BYPASS PROTOCOL, RESOLVE SIMILARITY MATCH.",
      `SECURITY SHIELD LIFETIME ACTIVE: <span style="color:#ef4444">${'█ '.repeat(attempts)}</span> (${attempts} BLOCKS)`,
      "--------------------------------------------------"
    ].join('\n'), 0);

    // Flood terminal output with dummy lines and mixed hex data with words
    setTimeout(() => {
      renderHexScreen();
    }, 500);
  };

  const renderHexScreen = () => {
    // Generate pool words and inject them randomly inside hexagonal dump
    const visibleWords = [...wordPool].sort(() => Math.random() - 0.5);
    let outputHTML = '';

    for (let row = 0; row < 10; row++) {
      const hexAddress = `0x${(1000 + Math.floor(Math.random() * 8000)).toString(16).toUpperCase()}`;
      let lineText = '';
      
      // Inject dummy hex characters
      const garbage = ['$', '%', '&amp;', '#', '*', '@', '[', ']', '{', '}', '!', '?', '|', '/', '\\'];
      for (let i = 0; i < 15; i++) {
        lineText += garbage[Math.floor(Math.random() * garbage.length)];
      }

      // Inject word every 2nd line
      if (row % 2 === 0 && visibleWords.length > 0) {
        const word = visibleWords.pop();
        const splitIdx = Math.floor(Math.random() * 5);
        lineText = lineText.substring(0, splitIdx) + 
          `<span class="hack-word" onclick="HackingGame.makeGuess('${word}')">${word}</span>` + 
          lineText.substring(splitIdx + word.length);
      }

      outputHTML += `  ${hexAddress}  ${lineText}\n`;
    }

    outputHTML += "\nCLICK AN ACTIVE NODAL WORD TO RETRIEVE SIMILARITY VALUE.";
    Shell.appendOutput(outputHTML, 0);
  };

  const makeGuess = (guess) => {
    if (!isGameActive) return;

    SoundSynth.playTone(400, 'sine', 0.1, 0.03);

    Shell.appendOutput(`<span style="color:#f59e0b">GUESS ENTERED: ${guess}</span>`);

    if (guess === correctPassword) {
      // WIN!
      isGameActive = false;
      SoundSynth.playTone(880, 'sine', 0.25, 0.04);
      setTimeout(() => SoundSynth.playTone(1320, 'sine', 0.5, 0.04), 250);

      // Unlocks beautiful cyan color theme additions and prints congrats
      Shell.appendOutput([
        "--------------------------------------------------",
        "<span style='color:#10b981; font-weight:bold;'>DECRYPTION PROCESS COMPLETE. SYSTEM ACCESS Bypassed.</span>",
        "  ROOT AUTHORITY ACCORDED: GUEST ADMIN DIRECT LINKED.",
        "  UNLOCKED SUPER SECURE HOLOGRAPHIC ENERGETIC WAVE.",
        "--------------------------------------------------"
      ].join('\n'), 5);
      
      // Trigger neon glitch effects on headings
      document.querySelectorAll('h2').forEach(el => el.classList.add('glitch-text'));
    } else {
      // LOSE LIFE
      attempts--;
      SoundSynth.playClick('error');

      if (attempts <= 0) {
        // FAIL
        isGameActive = false;
        Shell.appendOutput([
          "--------------------------------------------------",
          "<span style='color:#ef4444; font-weight:bold;'>!!! DECRYPTION FAIL !!! LINK SHUTDOWN DETECTED.</span>",
          `CORRECT QUANTUM KEY SEED WAS: <span style="color:#00f0ff">${correctPassword}</span>`,
          "TERMINATING ROOT ACCESS ATUL-OS INTERACTION RE-ALIGNED.",
          "--------------------------------------------------"
        ].join('\n'), 5);
      } else {
        // Calculate similarity matching characters
        const similarity = getSimilarity(guess, correctPassword);
        Shell.appendOutput([
          `<span style="color:#ef4444">VERIFICATION FAIL. SECURITY BLOCKS CHARGED: ${attempts}</span>`,
          `SIMILARITY RATING RATE: <span style="color:#f59e0b">${similarity}/${correctPassword.length} CHR</span> matching.`,
          `REMAINING SECURITY LIFETIME: <span style="color:#ef4444">${'█ '.repeat(attempts)}</span>`
        ].join('\n'), 0);
      }
    }
  };

  const getSimilarity = (w1, w2) => {
    let matches = 0;
    const len = Math.min(w1.length, w2.length);
    for (let i = 0; i < len; i++) {
      if (w1[i] === w2[i]) matches++;
    }
    return matches;
  };

  return { start, makeGuess };
})();

// ==========================================
// 6. INITIALIZATION LOOPS
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
  // Note: We bypass initial auto-play audio blocks (chimes) until user makes their first interactive click
  // on the bootloader screen, satisfying browser restrictions.

  // 1. Init Matrix backdrop digital code columns
  MatrixRain.init();

  // 2. Init HUD bar widgets clock and progress updates
  OS.init();

  // 3. Init interactive console interpreter UI
  Shell.init();
});
