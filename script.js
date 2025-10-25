// Játék állapot
const gameState = {
    timer: 300, // 5 perc másodpercekben
    strikes: 0,
    isRunning: false,
    timerInterval: null,
    modulesTotal: 12,
    modulesSolved: 0,
    serialNumber: '',
    modules: {}
};

// Modul állapotok
const modules = {
    wires: { solved: false },
    button: { solved: false, holding: false, text: '', color: '' },
    keypad: { solved: false, sequence: [], correctSequence: [] }, // 12 szimbólum!
    simon: { solved: false, sequence: [], playerSequence: [], currentRound: 0, started: false },
    frequency: { solved: false, currentFreq: 3.5 },
    morse: { solved: false, frequency: 0 },
    knob: { solved: false, currentPosition: 0 },
    complex: { solved: false },
    password: { solved: false, correctPassword: '' },
    maze: { solved: false, playerX: 0, playerY: 0 },
    sequence: { solved: false, correctOrder: [], playerOrder: [] },
    colorcode: { solved: false, correctCode: '' }
};

// DOM elemek
const timerElement = document.getElementById('timer');
const messageElement = document.getElementById('message');
const bombElement = document.getElementById('bomb');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const rotateBtn = document.getElementById('rotateBtn');

// Inicializálás
function init() {
    // ManualAPI inicializálása
    generateSerialNumber();
    ManualAPI.initializeAllModules();
    
    setupWiresModule();
    setupButtonModule();
    setupKeypadModule();
    setupSimonModule();
    setupFrequencyModule();
    setupMorseModule();
    setupKnobModule();
    setupSwitchesModule();  // ÚJ - Kapcsolók
    setupPasswordModule();
    setupMazeModule();
    setupSequenceModule();
    setupColorcodeModule();
    setupBombDrag();
    
    startBtn.addEventListener('click', startGame);
    resetBtn.addEventListener('click', resetGame);
    rotateBtn.addEventListener('click', rotateBomb);
}

// Szériaszám generálása - ManualAPI-ból
function generateSerialNumber() {
    const serial = ManualAPI.generateSerialNumber();
    gameState.serialNumber = serial;
    document.getElementById('serialNumber').textContent = serial;
    return serial;
}

// VEZETÉKEK MODUL
function setupWiresModule() {
    const wiresContainer = document.getElementById('wiresContainer');
    const wires = wiresContainer.querySelectorAll('.wire');
    
    // Véletlenszerű vezetékek kiválasztása (3-6 vezeték)
    const wireCount = Math.floor(Math.random() * 4) + 3;
    const colors = ['red', 'blue', 'yellow', 'white', 'black'];
    const selectedWires = [];
    
    // Véletlenszerű színek
    for (let i = 0; i < wireCount; i++) {
        selectedWires.push(colors[Math.floor(Math.random() * colors.length)]);
    }
    
    // Vezetékek megjelenítése
    wires.forEach((wire, index) => {
        if (index < wireCount) {
            wire.style.display = 'block';
            wire.className = `wire wire-${selectedWires[index]}`;
            wire.dataset.color = selectedWires[index];
            
            wire.addEventListener('click', function() {
                if (!gameState.isRunning || modules.wires.solved || this.dataset.cut === 'true') return;
                
                cutWire(this, selectedWires);
            });
        } else {
            wire.style.display = 'none';
        }
    });
    
    modules.wires.correctWire = determineCorrectWire(selectedWires);
}

function determineCorrectWire(wires) {
    const count = wires.length;
    
    // Egyszerűsített, színalapú szabályok - NINCS SZÉRIASZÁM FÜGGÉS!
    const redCount = wires.filter(w => w === 'red').length;
    const blueCount = wires.filter(w => w === 'blue').length;
    const yellowCount = wires.filter(w => w === 'yellow').length;
    const whiteCount = wires.filter(w => w === 'white').length;
    const blackCount = wires.filter(w => w === 'black').length;
    const lastWire = wires[wires.length - 1];
    
    // 3 VEZETÉK - Egyszerű szabályok
    if (count === 3) {
        if (redCount === 0) return 1; // 2. vezeték
        if (lastWire === 'white') return count - 1; // utolsó
        if (blueCount > 1) return wires.lastIndexOf('blue'); // utolsó kék
        return count - 1; // utolsó
    }
    
    // 4 VEZETÉK - Egyszerű szabályok
    if (count === 4) {
        if (redCount > 1) return wires.lastIndexOf('red'); // utolsó piros
        if (lastWire === 'yellow') return 0; // első
        if (blueCount === 1) return 0; // első
        if (yellowCount > 1) return count - 1; // utolsó
        return 1; // 2. vezeték
    }
    
    // 5 VEZETÉK - Egyszerű szabályok
    if (count === 5) {
        if (lastWire === 'black') return 3; // 4. vezeték
        if (redCount === 1 && yellowCount > 1) return 0; // első
        if (blackCount === 0) return 1; // 2. vezeték
        if (whiteCount > 1) return 2; // 3. vezeték
        return 0; // első
    }
    
    // 6 VEZETÉK - Egyszerű szabályok
    if (count === 6) {
        if (yellowCount === 0) return 2; // 3. vezeték
        if (yellowCount === 1 && whiteCount > 1) return 3; // 4. vezeték
        if (redCount === 0) return count - 1; // utolsó
        if (blueCount > 1) return 1; // 2. vezeték
        return 3; // 4. vezeték
    }
    
    return 0;
}

function cutWire(wireElement, wires) {
    const wireIndex = Array.from(wireElement.parentElement.children).indexOf(wireElement);
    wireElement.classList.add('cut');
    wireElement.dataset.cut = 'true';
    
    if (wireIndex === modules.wires.correctWire) {
        solveModule('wires', wireElement.closest('.module'));
        showMessage('Vezetékek hatástalanítva! ✓', 'success');
    } else {
        addStrike();
        showMessage('Rossz vezeték! ✗', 'error');
    }
}

// GOMB MODUL - JAVÍTOTT!
function setupButtonModule() {
    const button = document.getElementById('bigButton');
    const buttonText = document.getElementById('buttonText');
    const buttonStrip = document.getElementById('buttonStrip');
    
    const texts = ['DETONATE', 'HOLD', 'PRESS', 'ABORT'];
    const colors = ['red', 'blue', 'yellow', 'white'];
    
    const randomText = texts[Math.floor(Math.random() * texts.length)];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    
    buttonText.textContent = randomText;
    button.dataset.color = randomColor;
    
    modules.button.text = randomText;
    modules.button.color = randomColor;
    modules.button.holding = false;
    
    let holdTimer = null;
    let isMouseDown = false;
    
    function resetHold() {
        if (holdTimer) {
            clearTimeout(holdTimer);
            holdTimer = null;
        }
        if (modules.button.holding) {
            buttonStrip.classList.remove('active');
            modules.button.holding = false;
        }
        isMouseDown = false;
    }
    
    button.addEventListener('mousedown', function() {
        if (!gameState.isRunning || modules.button.solved) return;
        
        isMouseDown = true;
        modules.button.holding = false;
        
        holdTimer = setTimeout(() => {
            if (isMouseDown && !modules.button.solved) {
                modules.button.holding = true;
                const stripColors = ['1', '4', '5'];
                const stripColor = stripColors[Math.floor(Math.random() * stripColors.length)];
                buttonStrip.textContent = stripColor;
                buttonStrip.classList.add('active');
            }
        }, 500);
    });
    
    button.addEventListener('mouseup', function() {
        if (!gameState.isRunning || modules.button.solved) return;
        if (!isMouseDown) return; // Ignore if not pressed
        
        clearTimeout(holdTimer);
        holdTimer = null;
        isMouseDown = false;
        
        if (modules.button.holding) {
            // TARTVA VOLT
            const stripNumber = buttonStrip.textContent;
            const timerSeconds = gameState.timer % 60;
            
            // Egyszerűsített logika
            if (timerSeconds.toString().includes(stripNumber)) {
                solveModule('button', this.closest('.module'));
                showMessage('Gomb hatástalanítva! ✓', 'success');
            } else {
                addStrike();
                showMessage('Rossz időzítés! ✗', 'error');
            }
            
            buttonStrip.classList.remove('active');
            modules.button.holding = false;
        } else {
            // GYORS NYOMÁS
            if (shouldPressButton()) {
                solveModule('button', this.closest('.module'));
                showMessage('Gomb hatástalanítva! ✓', 'success');
            } else {
                addStrike();
                showMessage('Nem kellett volna megnyomni! ✗', 'error');
            }
        }
    });
    
    // Ha az egér elhagyja a gombot
    button.addEventListener('mouseleave', function() {
        if (!gameState.isRunning || modules.button.solved) return;
        resetHold();
    });
    
    // Touch támogatás
    button.addEventListener('touchstart', function(e) {
        e.preventDefault();
        button.dispatchEvent(new MouseEvent('mousedown'));
    });
    
    button.addEventListener('touchend', function(e) {
        e.preventDefault();
        button.dispatchEvent(new MouseEvent('mouseup'));
    });
}

function shouldPressButton() {
    const { text, color } = modules.button;
    
    // EGYSZERŰSÍTETT SZABÁLYOK:
    
    // 1. Ha KÉK és "ABORT" → NYOMD MEG
    if (color === 'blue' && text === 'ABORT') {
        console.log('Szabály: Kék ABORT → NYOMD');
        return true;
    }
    
    // 2. Ha FEHÉR → TARTSD (bármilyen szöveg)
    if (color === 'white') {
        console.log('Szabály: Fehér → TARTSD');
        return false;
    }
    
    // 3. Ha SÁRGA → TARTSD (bármilyen szöveg)
    if (color === 'yellow') {
        console.log('Szabály: Sárga → TARTSD');
        return false;
    }
    
    // 4. Ha PIROS és "HOLD" → NYOMD MEG
    if (color === 'red' && text === 'HOLD') {
        console.log('Szabály: Piros HOLD → NYOMD');
        return true;
    }
    
    // 5. Ha PIROS és NEM "HOLD" → TARTSD
    if (color === 'red') {
        console.log('Szabály: Piros (nem HOLD) → TARTSD');
        return false;
    }
    
    // 6. Egyébként (kék + más szöveg) → NYOMD MEG
    console.log('Szabály: Egyéb → NYOMD');
    return true;
}

// BILLENTYŰZET MODUL - Egyszerű sorrend követés (SORREND CSAK KÉZIKÖNYVBEN!)
function setupKeypadModule() {
    const buttons = document.querySelectorAll('.keypad-button');
    
    // Inicializálás a ManualAPI-n keresztül
    const keypadModule = ManualAPI.getModule('keypad');
    keypadModule.initialize();
    
    // Helyes sorrend lekérdezése (FIX, mindig ugyanaz!)
    const correctSequence = keypadModule.getSequence();
    
    // A FIX SORREND a KÉZIKÖNYVBEN van leírva!
    // Mindig: ☆ → ¶ → Ω → Ϙ → ☃ → Ӭ → ɶ → ψ → ¿ → λ → Ѭ → Ѽ (mind a 12!)
    
    // RANDOMIZÁLJUK a szimbólumok elrendezését a gombokon!
    const shuffledSymbols = [...correctSequence].sort(() => Math.random() - 0.5);
    
    modules.keypad.sequence = [];
    modules.keypad.correctSequence = correctSequence;
    
    buttons.forEach((button, index) => {
        button.style.display = 'block';
        button.style.visibility = 'visible';
        button.classList.remove('pressed');
        
        // Véletlenszerű szimbólum hozzárendelése
        const randomSymbol = shuffledSymbols[index];
        button.dataset.symbol = randomSymbol;
        button.textContent = randomSymbol;
        
        button.addEventListener('click', function() {
            if (!gameState.isRunning || modules.keypad.solved) return;
            
            const symbol = this.dataset.symbol;
            
            if (!symbol || this.classList.contains('pressed')) {
                return;
            }
            
            this.classList.add('pressed');
            modules.keypad.sequence.push(symbol);
            
            // Ellenőrzés lépésről lépésre
            const currentIndex = modules.keypad.sequence.length - 1;
            if (modules.keypad.sequence[currentIndex] !== correctSequence[currentIndex]) {
                addStrike();
                showMessage('Rossz szimbólum! ✗', 'error');
                resetKeypad();
                return;
            }
            
            // Ha mind a 12 helyes
            if (modules.keypad.sequence.length === 12) {
                solveModule('keypad', document.querySelector('.keypad-module'));
                showMessage('Billentyűzet megoldva! ✓', 'success');
            }
        });
    });
}

function resetKeypad() {
    const buttons = document.querySelectorAll('.keypad-button');
    buttons.forEach(button => button.classList.remove('pressed'));
    modules.keypad.sequence = [];
}

// SIMON SAYS MODUL
function setupSimonModule() {
    const buttons = document.querySelectorAll('.simon-button');
    const startBtn = document.getElementById('simonStart');
    const display = document.getElementById('simonDisplay');
    
    modules.simon.started = false;
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (!gameState.isRunning || modules.simon.solved || !modules.simon.started) return;
            
            const color = this.dataset.color;
            flashSimonButton(this);
            modules.simon.playerSequence.push(color);
            
            checkSimonSequence();
        });
    });
    
    startBtn.addEventListener('click', function() {
        if (!gameState.isRunning || modules.simon.solved || modules.simon.started) return;
        
        modules.simon.started = true;
        startBtn.disabled = true;
        
        // Szekvencia generálása - 8 kör, hosszabb
        modules.simon.sequence = [];
        for (let i = 0; i < 8; i++) {
            const colors = ['red', 'blue', 'yellow', 'green'];
            modules.simon.sequence.push(colors[Math.floor(Math.random() * colors.length)]);
        }
        
        updateSimonDisplay();
        setTimeout(() => playSimonSequence(), 500);
    });
}

function updateSimonDisplay() {
    const display = document.getElementById('simonDisplay');
    display.textContent = `KÖR: ${modules.simon.currentRound + 1} / 8`;
}

function playSimonSequence() {
    let delay = 0;
    modules.simon.sequence.slice(0, modules.simon.currentRound + 1).forEach((color, index) => {
        setTimeout(() => {
            const button = document.querySelector(`.simon-button[data-color="${color}"]`);
            flashSimonButton(button);
        }, delay);
        delay += 600;
    });
}

function flashSimonButton(button) {
    button.classList.add('flash');
    setTimeout(() => button.classList.remove('flash'), 300);
}

function checkSimonSequence() {
    const currentLength = modules.simon.playerSequence.length;
    const expectedSequence = modules.simon.sequence.slice(0, modules.simon.currentRound + 1);
    
    if (modules.simon.playerSequence[currentLength - 1] !== expectedSequence[currentLength - 1]) {
        addStrike();
        showMessage('Rossz Simon szekvencia! ✗', 'error');
        modules.simon.playerSequence = [];
        return;
    }
    
    if (currentLength === expectedSequence.length) {
        modules.simon.currentRound++;
        modules.simon.playerSequence = [];
        updateSimonDisplay();
        
        if (modules.simon.currentRound >= modules.simon.sequence.length) {
            solveModule('simon', document.querySelector('.simon-module'));
            showMessage('Simon megoldva! ✓', 'success');
        } else {
            setTimeout(() => playSimonSequence(), 1000);
        }
    }
}

// RÁDIÓ FREKVENCIA MODUL
function setupFrequencyModule() {
    const freqValue = document.getElementById('freqValue');
    const info = document.getElementById('frequencyInfo');
    const downBtn = document.getElementById('freqDown');
    const downSmallBtn = document.getElementById('freqDownSmall');
    const upSmallBtn = document.getElementById('freqUpSmall');
    const upBtn = document.getElementById('freqUp');
    const submitBtn = document.getElementById('freqSubmit');
    
    // Null ellenőrzés - ha hiányzik valamelyik elem, kilépünk
    if (!freqValue || !info || !downBtn || !downSmallBtn || !upSmallBtn || !upBtn || !submitBtn) {
        console.warn('Frequency module elements not found');
        return;
    }
    
    // Inicializálás a ManualAPI-n keresztül
    const freqModule = ManualAPI.getModule('frequency');
    freqModule.initialize();
    
    modules.frequency.currentFreq = 3.5;
    updateDisplay();
    
    function updateDisplay() {
        freqValue.textContent = modules.frequency.currentFreq.toFixed(1);  // 1 tizedesjegy
    }
    
    // Gombok - NAGYOBB LÉPÉSEK!
    downBtn.addEventListener('click', function() {
        if (!gameState.isRunning || modules.frequency.solved) return;
        modules.frequency.currentFreq = Math.max(3.5, modules.frequency.currentFreq - 0.2);
        modules.frequency.currentFreq = Math.round(modules.frequency.currentFreq * 10) / 10;
        updateDisplay();
    });
    
    downSmallBtn.addEventListener('click', function() {
        if (!gameState.isRunning || modules.frequency.solved) return;
        modules.frequency.currentFreq = Math.max(3.5, modules.frequency.currentFreq - 0.1);
        modules.frequency.currentFreq = Math.round(modules.frequency.currentFreq * 10) / 10;
        updateDisplay();
    });
    
    upSmallBtn.addEventListener('click', function() {
        if (!gameState.isRunning || modules.frequency.solved) return;
        modules.frequency.currentFreq = Math.min(5.5, modules.frequency.currentFreq + 0.1);
        modules.frequency.currentFreq = Math.round(modules.frequency.currentFreq * 10) / 10;
        updateDisplay();
    });
    
    upBtn.addEventListener('click', function() {
        if (!gameState.isRunning || modules.frequency.solved) return;
        modules.frequency.currentFreq = Math.min(5.5, modules.frequency.currentFreq + 0.2);
        modules.frequency.currentFreq = Math.round(modules.frequency.currentFreq * 10) / 10;
        updateDisplay();
    });
    
    submitBtn.addEventListener('click', function() {
        if (!gameState.isRunning || modules.frequency.solved) return;
        
        if (freqModule.checkSolution(modules.frequency.currentFreq)) {
            solveModule('frequency', document.querySelector('.frequency-module'));
            showMessage('Frekvencia megoldva! ✓', 'success');
            info.textContent = '✅ Helyes frekvencia!';
            info.style.color = '#00ff00';
        } else {
            addStrike();
            info.textContent = '❌ Rossz frekvencia!';
            info.style.color = '#ff0000';
            setTimeout(() => {
                info.textContent = 'Hangold be a helyes frekvenciát!';
                info.style.color = '#00ffff';
            }, 2000);
        }
    });
}

// MORSE KÓD MODUL - ManualAPI alapú
function setupMorseModule() {
    const display = document.getElementById('morseCodeDisplay');
    const input = document.getElementById('morseInput');
    const submitBtn = document.getElementById('morseSubmit');
    
    // Inicializálunk a ManualAPI-n keresztül
    const morseModule = ManualAPI.getModule('morse');
    morseModule.initialize();
    
    // Morse kód megjelenítése
    const morseCode = morseModule.getMorseCode();
    display.textContent = morseCode;
    
    function checkMorse() {
        if (!gameState.isRunning || modules.morse.solved) return;
        
        const enteredWord = input.value.trim();
        
        // Ellenőrzés a ManualAPI-n keresztül
        if (morseModule.checkSolution(enteredWord)) {
            solveModule('morse', document.querySelector('.morse-module'));
            showMessage('Morse kód megoldva! ✓', 'success');
            input.disabled = true;
        } else {
            addStrike();
            showMessage('Rossz dekódolás! ✗', 'error');
            input.value = '';
        }
    }
    
    submitBtn.addEventListener('click', checkMorse);
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            checkMorse();
        }
    });
}

// GOMB FORGATÁS MODUL - ManualAPI alapú
function setupKnobModule() {
    const ledsContainer = document.getElementById('knobLeds');
    const dial = document.getElementById('knobDial');
    const positionButtons = document.querySelectorAll('.knob-positions span');
    
    // Inicializálás a ManualAPI-n keresztül
    const knobModule = ManualAPI.getModule('knob');
    knobModule.initialize();
    
    // LED-ek megjelenítése
    const leds = knobModule.getLEDs();
    leds.forEach(isOn => {
        const led = document.createElement('div');
        led.className = 'knob-led';
        if (isOn) led.classList.add('on');
        ledsContainer.appendChild(led);
    });
    
    modules.knob.currentPosition = 0; // 0=UP, 1=RIGHT, 2=DOWN, 3=LEFT
    
    // Gomb forgatás egérrel
    let isDragging = false;
    let startAngle = 0;
    
    dial.addEventListener('mousedown', (e) => {
        if (!gameState.isRunning || modules.knob.solved) return;
        isDragging = true;
        const rect = dial.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const rect = dial.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const angle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const rotation = (angle * 180 / Math.PI) + 90;
        dial.style.transform = `rotate(${rotation}deg)`;
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
    
    // Pozíció gombokkal
    positionButtons.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            if (!gameState.isRunning || modules.knob.solved) return;
            
            const positions = ['UP', 'DOWN', 'LEFT', 'RIGHT'];
            const rotations = [0, 180, 270, 90];
            
            modules.knob.currentPosition = index;
            dial.style.transform = `rotate(${rotations[index]}deg)`;
            
            // Ellenőrzés
            if (knobModule.checkSolution(positions[index])) {
                solveModule('knob', document.querySelector('.knob-module'));
                showMessage('Gomb forgatás megoldva! ✓', 'success');
            } else {
                addStrike();
                showMessage('Rossz pozíció! ✗', 'error');
            }
        });
    });
}

// KAPCSOLÓK MODUL - ManualAPI alapú
function setupSwitchesModule() {
    const display = document.getElementById('switchesDisplay');
    const switches = document.querySelectorAll('.switch-toggle');
    
    // Inicializálás a ManualAPI-n keresztül
    const switchesModule = ManualAPI.getModule('switches');
    switchesModule.initialize();
    
    // Kijelző: ne mutassuk a megoldást!
    display.textContent = 'KONFIGURÁCIÓ: ???';
    
    modules.switches = {
        solved: false,
        states: [false, false, false, false]
    };
    
    switches.forEach((switchBtn, index) => {
        switchBtn.addEventListener('click', function() {
            if (!gameState.isRunning || modules.switches.solved) return;
            
            // Állapot váltás
            const currentState = this.dataset.state;
            const newState = currentState === 'off' ? 'on' : 'off';
            this.dataset.state = newState;
            
            // Állapot mentése
            modules.switches.states[index] = (newState === 'on');
            
            // Ellenőrzés a C# API-n keresztül
            if (switchesModule.checkSolution(modules.switches.states)) {
                solveModule('switches', document.querySelector('.switches-module'));
                showMessage('Kapcsolók megoldva! ✓', 'success');
            }
        });
    });
}

// MODUL MEGOLDVA
function solveModule(moduleName, moduleElement) {
    modules[moduleName].solved = true;
    moduleElement.classList.add('solved');
    gameState.modulesSolved++;
    
    if (gameState.modulesSolved >= gameState.modulesTotal) {
        winGame();
    }
}

// HIBÁK KEZELÉSE
function addStrike() {
    gameState.strikes++;
    const strikeElement = document.getElementById(`strike${gameState.strikes}`);
    if (strikeElement) {
        strikeElement.classList.add('active');
    }
    
    if (gameState.strikes >= 3) {
        loseGame();
    }
}

// JÁTÉK VEZÉRLÉS
function startGame() {
    if (gameState.isRunning) return;
    
    gameState.isRunning = true;
    gameState.timer = 300;
    
    gameState.timerInterval = setInterval(updateTimer, 1000);
    
    // Simon szekvencia indítása START gombbal
    
    showMessage('Bomba aktiválva! Hajrá!', 'error');
}

function updateTimer() {
    if (!gameState.isRunning) return;
    
    gameState.timer--;
    
    const minutes = Math.floor(gameState.timer / 60);
    const seconds = gameState.timer % 60;
    timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    if (gameState.timer <= 60) {
        timerElement.classList.add('critical');
    } else if (gameState.timer <= 120) {
        timerElement.classList.add('warning');
    }
    
    if (gameState.timer <= 0) {
        loseGame();
    }
}

function resetGame() {
    // Játék állapot visszaállítása
    gameState.isRunning = false;
    gameState.timer = 300;
    gameState.strikes = 0;
    gameState.modulesSolved = 0;
    
    clearInterval(gameState.timerInterval);
    
    // UI visszaállítása
    timerElement.textContent = '5:00';
    timerElement.classList.remove('warning', 'critical');
    
    document.querySelectorAll('.strike').forEach(strike => {
        strike.classList.remove('active');
    });
    
    document.querySelectorAll('.module').forEach(module => {
        module.classList.remove('solved');
    });
    
    bombElement.classList.remove('exploded');
    messageElement.classList.remove('show');
    
    // Modulok visszaállítása
    for (let key in modules) {
        modules[key].solved = false;
    }
    
    // ManualAPI újrainicializálása
    ManualAPI.initializeAllModules();
    
    // Újrainicializálás
    init();
    
    showMessage('Játék visszaállítva!', 'success');
}

function rotateBomb() {
    bombElement.classList.add('rotating');
    
    setTimeout(() => {
        bombElement.classList.remove('rotating');
    }, 3000);
}

// JELSZÓ MODUL - ManualAPI alapú
function setupPasswordModule() {
    const letters = ['pass1', 'pass2', 'pass3', 'pass4', 'pass5'];
    
    // Inicializálás a ManualAPI-n keresztül
    const passwordModule = ManualAPI.getModule('password');
    passwordModule.initialize();
    
    modules.password.currentLetters = ['A', 'A', 'A', 'A', 'A'];
    modules.password.possibleLetters = [];
    
    // Lehetőségek lekérdezése minden pozícióhoz
    for (let i = 0; i < 5; i++) {
        modules.password.possibleLetters[i] = passwordModule.getPossibleLetters(i);
    }
    
    letters.forEach((id, index) => {
        const el = document.getElementById(id);
        const possibleLetters = modules.password.possibleLetters[index];
        let currentLetterIndex = 0;
        
        el.textContent = possibleLetters[0];
        modules.password.currentLetters[index] = possibleLetters[0];
        
        el.addEventListener('click', function() {
            if (!gameState.isRunning || modules.password.solved) return;
            
            // Következő betű a lehetőségek közül
            currentLetterIndex = (currentLetterIndex + 1) % possibleLetters.length;
            this.textContent = possibleLetters[currentLetterIndex];
            modules.password.currentLetters[index] = possibleLetters[currentLetterIndex];
        });
    });
    
    document.getElementById('passwordSubmit').addEventListener('click', function() {
        if (!gameState.isRunning || modules.password.solved) return;
        
        const entered = modules.password.currentLetters.join('');
        
        // Ellenőrzés a C# API-n keresztül
        if (passwordModule.checkSolution(entered)) {
            solveModule('password', document.querySelector('.password-module'));
            showMessage('Jelszó helyes! ✓', 'success');
        } else {
            addStrike();
            showMessage('Rossz jelszó! ✗', 'error');
        }
    });
}

// LABIRINTUS MODUL - ManualAPI alapú LÁTHATATLAN FALAKKAL (8x8 EXTRÉM NEHÉZ PÁLYA!)
function setupMazeModule() {
    const canvas = document.getElementById('mazeCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const gridSize = 8;  // EXTRÉM NEHÉZ: 8x8 pálya sok láthatatlan fallal!
    const cellSize = 18;  // Kisebb cellák hogy elferjen
    
    // Inicializálás a ManualAPI-n keresztül
    const mazeModule = ManualAPI.getModule('maze');
    mazeModule.initialize();
    
    modules.maze.playerX = 0;
    modules.maze.playerY = 0;
    
    function drawMaze() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Rács rajzolása
        ctx.strokeStyle = '#444';
        ctx.lineWidth = 1;
        
        for (let i = 0; i <= gridSize; i++) {
            ctx.beginPath();
            ctx.moveTo(i * cellSize, 0);
            ctx.lineTo(i * cellSize, gridSize * cellSize);
            ctx.stroke();
            
            ctx.beginPath();
            ctx.moveTo(0, i * cellSize);
            ctx.lineTo(gridSize * cellSize, i * cellSize);
            ctx.stroke();
        }
        
        // LÁTHATATLAN FALAK rajzolása (csak debug célból - KIÍRTUK!)
        // A játékban a falak láthatatlanok!
        
        // Kijárat (zöld négyzet) - jobb alsó sarok (7,7)
        ctx.fillStyle = '#00ff00';
        ctx.fillRect(7 * cellSize + 3, 7 * cellSize + 3, cellSize - 6, cellSize - 6);
        
        // Játékos (piros kör)
        ctx.fillStyle = '#ff0000';
        ctx.beginPath();
        ctx.arc(
            modules.maze.playerX * cellSize + cellSize / 2,
            modules.maze.playerY * cellSize + cellSize / 2,
            cellSize / 3,
            0,
            Math.PI * 2
        );
        ctx.fill();
    }
    
    function movePlayer(dx, dy) {
        if (!gameState.isRunning || modules.maze.solved) return;
        
        const newX = modules.maze.playerX + dx;
        const newY = modules.maze.playerY + dy;
        
        // Határok ellenőrzése
        if (newX < 0 || newX >= gridSize || newY < 0 || newY >= gridSize) {
            addStrike();
            showMessage('Falba ütköztél! ✗', 'error');
            flashWallHit();
            return;
        }
        
        // Fal ellenőrzés a ManualAPI-n keresztül
        let direction = '';
        if (dx === 1) direction = 'right';
        if (dx === -1) direction = 'left';
        if (dy === 1) direction = 'bottom';
        if (dy === -1) direction = 'top';
        
        if (mazeModule.hasWall(modules.maze.playerX, modules.maze.playerY, direction)) {
            addStrike();
            showMessage('Láthatatlan falba ütköztél! ✗', 'error');
            flashWallHit();
            return;
        }
        
        // Mozgás
        modules.maze.playerX = newX;
        modules.maze.playerY = newY;
        drawMaze();
        
        // Ellenőrizzük hogy elérte-e a kijáratot
        if (mazeModule.isExit(newX, newY)) {
            solveModule('maze', document.querySelector('.maze-module'));
            showMessage('Labirintus megoldva! ✓', 'success');
        }
    }
    
    function flashWallHit() {
        // Piros villás a canvason
        ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        setTimeout(() => drawMaze(), 200);
    }
    
    document.getElementById('mazeUp').addEventListener('click', () => movePlayer(0, -1));
    document.getElementById('mazeDown').addEventListener('click', () => movePlayer(0, 1));
    document.getElementById('mazeLeft').addEventListener('click', () => movePlayer(-1, 0));
    document.getElementById('mazeRight').addEventListener('click', () => movePlayer(1, 0));
    
    drawMaze();
}

// SZÁMSORREND MODUL - ManualAPI alapú
function setupSequenceModule() {
    // Inicializálás a ManualAPI-n keresztül
    const sequenceModule = ManualAPI.getModule('sequence');
    sequenceModule.initialize();
    
    // Megjelenjtés lekérdezése a C# API-ból
    const displayOrder = sequenceModule.getDisplayOrder();
    document.getElementById('sequenceDisplay').textContent = displayOrder.join(' ');
    
    modules.sequence.playerOrder = [];
    
    const buttons = document.querySelectorAll('.sequence-btn');
    buttons.forEach((btn, index) => {
        // Gombok szövegét kitöltjük a megjelenített számokkal
        btn.textContent = displayOrder[index];
        
        btn.addEventListener('click', function() {
            if (!gameState.isRunning || modules.sequence.solved) return;
            
            const num = parseInt(this.dataset.num);
            modules.sequence.playerOrder.push(num);
            this.classList.add('pressed');
            this.disabled = true;
            
            if (modules.sequence.playerOrder.length === 4) {
                // Ellenőrzés a C# API-n keresztül
                if (sequenceModule.checkSolution(modules.sequence.playerOrder)) {
                    solveModule('sequence', document.querySelector('.sequence-module'));
                    showMessage('Sorrend helyes! ✓', 'success');
                } else {
                    addStrike();
                    showMessage('Rossz sorrend! ✗', 'error');
                    
                    // Reset
                    modules.sequence.playerOrder = [];
                    buttons.forEach(b => {
                        b.classList.remove('pressed');
                        b.disabled = false;
                    });
                }
            }
        });
    });
}

// SZÍNKÓD MODUL
function setupColorcodeModule() {
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff'];
    const colorNames = { '#ff0000': 'R', '#00ff00': 'G', '#0000ff': 'B', '#ffff00': 'Y', '#ff00ff': 'M', '#00ffff': 'C' };
    
    const selected = [];
    for (let i = 0; i < 3; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        selected.push(color);
        document.getElementById(`color${i + 1}`).style.backgroundColor = color;
    }
    
    modules.colorcode.correctCode = selected.map(c => colorNames[c]).join('');
    
    document.getElementById('colorcodeSubmit').addEventListener('click', function() {
        if (!gameState.isRunning || modules.colorcode.solved) return;
        
        const entered = document.getElementById('colorcodeInput').value.toUpperCase();
        
        if (entered === modules.colorcode.correctCode) {
            solveModule('colorcode', document.querySelector('.colorcode-module'));
            showMessage('Színkód helyes! ✓', 'success');
        } else {
            addStrike();
            showMessage('Rossz kód! ✗', 'error');
        }
    });
}

// Egérrel húzható forgató funkció - Új egyszerűsített rendszer
function setupBombDrag() {
    let isDragging = false;
    let previousX = 0;
    let previousY = 0;
    let currentRotationY = 20;
    let currentRotationX = -20;
    const bombContainer = document.querySelector('.bomb-container');
    
    bombContainer.addEventListener('mousedown', (e) => {
        // Ne forgassuk ha interaktív elemre kattintunk
        const interactiveElements = [
            'button', 'input', '.wire', '.keypad-button', '.simon-button',
            '.memory-button', '.whos-button', '.sequence-btn', '.maze-btn',
            '.password-letter', '.wire-line', 'canvas'
        ];
        
        // Ellenőrizzük hogy interaktív elemre kattintott-e
        for (let selector of interactiveElements) {
            if (e.target.closest(selector)) {
                return;
            }
        }
        
        // Ne forgassuk ha modulra kattintunk
        if (e.target.closest('.module')) {
            return;
        }
        
        isDragging = true;
        previousX = e.clientX;
        previousY = e.clientY;
        bombContainer.style.cursor = 'grabbing';
        e.preventDefault();
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        
        const deltaX = e.clientX - previousX;
        const deltaY = e.clientY - previousY;
        
        currentRotationY += deltaX * 0.5;
        currentRotationX -= deltaY * 0.5;
        
        // Korlátozás
        currentRotationX = Math.max(-60, Math.min(60, currentRotationX));
        
        bombElement.style.transform = `rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;
        
        previousX = e.clientX;
        previousY = e.clientY;
    });
    
    document.addEventListener('mouseup', () => {
        if (isDragging) {
            isDragging = false;
            bombContainer.style.cursor = 'grab';
        }
    });
    
    // Touch támogatás
    bombContainer.addEventListener('touchstart', (e) => {
        // Ne forgassuk ha interaktív elemre kattintunk
        const interactiveElements = [
            'button', 'input', '.wire', '.keypad-button', '.simon-button',
            '.memory-button', '.whos-button', '.sequence-btn', '.maze-btn',
            '.password-letter', '.wire-line', 'canvas'
        ];
        
        for (let selector of interactiveElements) {
            if (e.target.closest(selector)) {
                return;
            }
        }
        
        if (e.target.closest('.module')) return;
        
        const touch = e.touches[0];
        isDragging = true;
        previousX = touch.clientX;
        previousY = touch.clientY;
        e.preventDefault();
    }, { passive: false });
    
    bombContainer.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        
        const touch = e.touches[0];
        const deltaX = touch.clientX - previousX;
        const deltaY = touch.clientY - previousY;
        
        currentRotationY += deltaX * 0.5;
        currentRotationX -= deltaY * 0.5;
        currentRotationX = Math.max(-60, Math.min(60, currentRotationX));
        
        bombElement.style.transform = `rotateX(${currentRotationX}deg) rotateY(${currentRotationY}deg)`;
        
        previousX = touch.clientX;
        previousY = touch.clientY;
        e.preventDefault();
    }, { passive: false });
    
    bombContainer.addEventListener('touchend', () => {
        isDragging = false;
    });
}

function winGame() {
    gameState.isRunning = false;
    clearInterval(gameState.timerInterval);
    
    showMessage('🎉 BOMBA HATÁSTALANÍTVA! GYŐZELEM! 🎉', 'success');
    
    // Konfetti vagy ünneplés animáció
    document.body.style.background = 'linear-gradient(135deg, #00ff00 0%, #00aa00 100%)';
    setTimeout(() => {
        document.body.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)';
    }, 3000);
}

function loseGame() {
    gameState.isRunning = false;
    clearInterval(gameState.timerInterval);
    
    bombElement.classList.add('exploded');
    showMessage('💥 BUMM! A BOMBA FELROBBANT! 💥', 'error');
    
    // Robbanás hatás
    document.body.style.background = 'linear-gradient(135deg, #ff0000 0%, #aa0000 100%)';
    setTimeout(() => {
        document.body.style.background = 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)';
    }, 2000);
}

function showMessage(text, type) {
    messageElement.textContent = text;
    messageElement.className = `message ${type} show`;
    
    setTimeout(() => {
        messageElement.classList.remove('show');
    }, 3000);
}

// Inicializálás indítása
init();
