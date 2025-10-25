// ManualAPI.js - C# Manual.cs Szimuláció
// KÖNNYŰ SZINT - Minden megoldás CSAK itt van!
// A HTML/JavaScript NEM látja a megoldásokat!

class BombManualAPI {
    constructor() {
        this.serialNumber = '';
        this.modules = {};
        this.initializeModules();
    }

    generateSerialNumber() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let serial = '';
        for (let i = 0; i < 6; i++) {
            serial += chars[Math.floor(Math.random() * chars.length)];
        }
        this.serialNumber = serial;
        return serial;
    }

    initializeModules() {
        // Morse kód modul - Dekódolás
        this.modules.morse = {
            word: '',
            morseCode: '',
            morseSequence: [],
            initialize: () => {
                const words = ['SOS', 'HELLO', 'BOMB', 'HELP', 'CODE', 'WIRE', 'BOOM', 'SAFE', 'TIME', 'TICK'];

                const morseAlphabet = {
                    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
                    'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
                    'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
                    'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
                    'Y': '-.--', 'Z': '--..'
                };

                this.modules.morse.word = words[Math.floor(Math.random() * words.length)];

                // Morse kód generálása
                this.modules.morse.morseSequence = [];
                for (let char of this.modules.morse.word.toUpperCase()) {
                    if (morseAlphabet[char]) {
                        this.modules.morse.morseSequence.push(morseAlphabet[char]);
                    }
                }
                
                // Morse kód szövegként (szóközzel elválasztva)
                this.modules.morse.morseCode = this.modules.morse.morseSequence.join(' ');
            },
            checkSolution: (decodedWord) => {
                return decodedWord.toUpperCase() === this.modules.morse.word.toUpperCase();
            },
            getMorseCode: () => {
                return this.modules.morse.morseCode;
            },
            getMorseSequence: () => {
                return this.modules.morse.morseSequence;
            }
        };

        // Rádió Frekvencia modul - EGYSZERŰSÍTETT!
        this.modules.frequency = {
            correctFrequency: 0,
            initialize: () => {
                // EGYSZERŰBB KÉPLET: csak számjegyek összege
                const serial = gameState.serialNumber;
                
                // Számjegyek összege
                const digits = serial.match(/\d/g).map(Number);
                const digitSum = digits.reduce((a, b) => a + b, 0);
                
                // EGYSZERŰ KÉPLET: 3.5 + (összeg * 0.1)
                let freq = 3.5;
                freq += digitSum * 0.1;
                
                // Kerekítés 1 tizedesre (könnyebb!)
                freq = Math.round(freq * 10) / 10;
                
                // 3.5 - 5.5 tartomány
                freq = Math.max(3.5, Math.min(5.5, freq));
                
                this.modules.frequency.correctFrequency = freq;
            },
            getCorrectFrequency: () => {
                return this.modules.frequency.correctFrequency;
            },
            checkSolution: (playerFreq) => {
                // 0.05 MHz tolerancia (könnyebb eltalálni!)
                return Math.abs(playerFreq - this.modules.frequency.correctFrequency) < 0.05;
            }
        };

        // Számsorrend modul
        this.modules.sequence = {
            displayOrder: [],
            initialize: () => {
                const numbers = [1, 2, 3, 4];
                this.modules.sequence.displayOrder = numbers.sort(() => Math.random() - 0.5);
            },
            getDisplayOrder: () => {
                return this.modules.sequence.displayOrder;
            },
            checkSolution: (order) => {
                return order.every((val, idx) => val === idx + 1);
            }
        };

        // Jelszó modul - EGYSZERŰSÍTETT!
        this.modules.password = {
            correctPassword: '',
            possibleLetters: [],
            initialize: () => {
                // Csak 12 EGYSZERŰ szó!
                const passwords = [
                    'WATER', 'HOUSE', 'LIGHT', 'WORLD',
                    'FIRST', 'GREAT', 'SOUND', 'SMALL',
                    'MAGIC', 'BLAST', 'CODES', 'THING'
                ];

                this.modules.password.correctPassword = passwords[Math.floor(Math.random() * passwords.length)];

                // Minden pozícióhoz generálunk lehetséges betűket
                this.modules.password.possibleLetters = [];
                for (let i = 0; i < 5; i++) {
                    const letters = new Set();
                    letters.add(this.modules.password.correctPassword[i]);

                    // Csak 3 EXTRA betű (4 összesen) - könnyebb!
                    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
                    while (letters.size < 4) {
                        letters.add(alphabet[Math.floor(Math.random() * alphabet.length)]);
                    }

                    this.modules.password.possibleLetters.push(Array.from(letters).sort());
                }
            },
            getPossibleLetters: (position) => {
                return this.modules.password.possibleLetters[position];
            },
            checkSolution: (password) => {
                return password === this.modules.password.correctPassword;
            }
        };

        // Labirintus modul - EXTRÉM NEHÉZ 8x8-AS PÁLYA!
        this.modules.maze = {
            walls: [],
            exitX: 7,
            exitY: 7,
            solution: [],
            initialize: () => {
                // 8x8-AS LABIRINTUS - SOK LÁTHATATLAN FALLAL!
                const gridSize = 8;
                this.modules.maze.walls = [];
                
                // 8x8-AS LABIRINTUS - EXTRÉM NEHÉZ! (26 LÉPÉS - SOK FEL-LE CIKCAKK!)
                // Útvonal: Jobb, Le, Jobb, Fel, Jobb, Jobb, Le, Fel, Jobb, Le, Le, Fel, Jobb, Le, Le, Le, Jobb, Fel, Jobb, Le, Le, Jobb, Jobb, Le, Jobb, Le
                
                const complexWalls = [
                    // Sor 0 (y=0)
                    {x:0,y:0, top:false, right:false, bottom:true, left:false},   // START
                    {x:1,y:0, top:false, right:false, bottom:false, left:false},  // 1. Jobb, 4. Fel ide!
                    {x:2,y:0, top:false, right:false, bottom:false, left:false},  // 5. Jobb
                    {x:3,y:0, top:false, right:false, bottom:false, left:false},  // 6. Jobb, 8. Fel ide!
                    {x:4,y:0, top:false, right:false, bottom:false, left:false},  // 9. Jobb, 12. Fel ide!
                    {x:5,y:0, top:false, right:false, bottom:false, left:false},  // 13. Jobb
                    {x:6,y:0, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:7,y:0, top:false, right:false, bottom:true, left:false},   // Fal
                    
                    // Sor 1 (y=1)
                    {x:0,y:1, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:1,y:1, top:false, right:true, bottom:true, left:false},    // 2. Le, 3. Fel - jobbra fal
                    {x:2,y:1, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:3,y:1, top:false, right:true, bottom:false, left:false},   // 6. Le, 9. Fel
                    {x:4,y:1, top:false, right:true, bottom:false, left:false},   // 11. Le, 14. Fel
                    {x:5,y:1, top:false, right:true, bottom:false, left:false},   // 16. Le
                    {x:6,y:1, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:7,y:1, top:false, right:false, bottom:true, left:false},   // Fal
                    
                    // Sor 2 (y=2)
                    {x:0,y:2, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:1,y:2, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:2,y:2, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:3,y:2, top:false, right:true, bottom:true, left:false},    // 7. Le, 8. Fel - alul fal kell
                    {x:4,y:2, top:false, right:true, bottom:true, left:false},    // 12. Le, 13. Fel - alul fal kell
                    {x:5,y:2, top:false, right:true, bottom:false, left:false},   // 17. Le
                    {x:6,y:2, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:7,y:2, top:false, right:false, bottom:true, left:false},   // Fal
                    
                    // Sor 3 (y=3)
                    {x:0,y:3, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:1,y:3, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:2,y:3, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:3,y:3, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:4,y:3, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:5,y:3, top:false, right:true, bottom:false, left:false},   // 18. Le
                    {x:6,y:3, top:false, right:false, bottom:false, left:false},  // 21. Fel → 22. Jobb
                    {x:7,y:3, top:false, right:false, bottom:false, left:false},  // 22. Jobb → 23. Le
                    
                    // Sor 4 (y=4)
                    {x:0,y:4, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:1,y:4, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:2,y:4, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:3,y:4, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:4,y:4, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:5,y:4, top:false, right:false, bottom:true, left:false},   // 19. Le → 20. Jobb
                    {x:6,y:4, top:false, right:true, bottom:true, left:false},    // 20. Jobb → 21. Fel
                    {x:7,y:4, top:false, right:false, bottom:false, left:false},  // 23. Le
                    
                    // Sor 5 (y=5)
                    {x:0,y:5, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:1,y:5, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:2,y:5, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:3,y:5, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:4,y:5, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:5,y:5, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:6,y:5, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:7,y:5, top:false, right:false, bottom:false, left:false},  // 24. Le
                    
                    // Sor 6 (y=6)
                    {x:0,y:6, top:false, right:true, bottom:false, left:false},   // Fal
                    {x:1,y:6, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:2,y:6, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:3,y:6, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:4,y:6, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:5,y:6, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:6,y:6, top:false, right:true, bottom:true, left:false},    // Fal
                    {x:7,y:6, top:false, right:false, bottom:false, left:false},  // 21. Le
                    
                    // Sor 7 (y=7) - UTOLSÓ SOR
                    {x:0,y:7, top:false, right:true, bottom:false, left:false},   // Fal
                    {x:1,y:7, top:false, right:true, bottom:false, left:false},   // Fal
                    {x:2,y:7, top:false, right:true, bottom:false, left:false},   // Fal
                    {x:3,y:7, top:false, right:true, bottom:false, left:false},   // Fal
                    {x:4,y:7, top:false, right:true, bottom:false, left:false},   // Fal
                    {x:5,y:7, top:false, right:true, bottom:false, left:false},   // Fal
                    {x:6,y:7, top:false, right:true, bottom:false, left:false},   // Fal
                    {x:7,y:7, top:false, right:false, bottom:false, left:false}   // 26. EXIT! 🎯
                ];
                
                this.modules.maze.walls = complexWalls;
                this.modules.maze.exitX = 7;
                this.modules.maze.exitY = 7;
                
                // MEGOLDÁS - 26 LÉPÉS! EXTRÉM NEHÉZ! (CSAK KÉZIKÖNYVBEN!)
                this.modules.maze.solution = [
                    'right',  // 1. (0,0) → (1,0)
                    'down',   // 2. (1,0) → (1,1)
                    'up',     // 3. (1,1) → (1,0) FEL!
                    'right',  // 4. (1,0) → (2,0)
                    'right',  // 5. (2,0) → (3,0)
                    'down',   // 6. (3,0) → (3,1)
                    'down',   // 7. (3,1) → (3,2)
                    'up',     // 8. (3,2) → (3,1) FEL!
                    'up',     // 9. (3,1) → (3,0) FEL!
                    'right',  // 10. (3,0) → (4,0)
                    'down',   // 11. (4,0) → (4,1)
                    'down',   // 12. (4,1) → (4,2) - kell ellenőrizni
                    'up',     // 13. (4,2) → (4,1) FEL!
                    'up',     // 14. (4,1) → (4,0) FEL!
                    'right',  // 15. (4,0) → (5,0)
                    'down',   // 16. (5,0) → (5,1)
                    'down',   // 17. (5,1) → (5,2)
                    'down',   // 18. (5,2) → (5,3)
                    'down',   // 19. (5,3) → (5,4)
                    'right',  // 20. (5,4) → (6,4)
                    'up',     // 21. (6,4) → (6,3) FEL!
                    'right',  // 22. (6,3) → (7,3) -  hibás, kell ellenőrizni
                    'down',   // 23. (7,3) → (7,4) -  kell ellenőrizni
                    'down',   // 24. (7,4) → (7,5)
                    'down',   // 25. (7,5) → (7,6)
                    'down'    // 26. (7,6) → (7,7) EXIT! 🎯
                ];
            },
            hasWall: (x, y, direction) => {
                const cell = this.modules.maze.walls.find(w => w.x === x && w.y === y);
                if (!cell) return true;
                return cell[direction] || false;
            },
            isExit: (x, y) => {
                return x === this.modules.maze.exitX && y === this.modules.maze.exitY;
            },
            getSolution: () => {
                // Megoldás lekérdezése (CSAK KÉZIKÖNYVBEN!)
                return this.modules.maze.solution;
            }
        };

        // Gomb forgatás modul
        this.modules.knob = {
            leds: [],
            correctPosition: '',
            initialize: () => {
                // LED mintak (6 LED)
                const patterns = [
                    [true, false, true, false, true, false],  // UP
                    [false, true, false, true, false, true],  // DOWN
                    [true, true, false, false, true, false],  // LEFT
                    [false, false, true, true, false, true],  // RIGHT
                    [true, false, false, true, true, false],  // UP alt
                    [false, true, true, false, false, true]   // DOWN alt
                ];
                
                const positions = ['UP', 'DOWN', 'LEFT', 'RIGHT', 'UP', 'DOWN'];
                const selectedIndex = Math.floor(Math.random() * patterns.length);
                
                this.modules.knob.leds = patterns[selectedIndex];
                this.modules.knob.correctPosition = positions[selectedIndex];
            },
            getLEDs: () => {
                return this.modules.knob.leds;
            },
            getCorrectPosition: () => {
                return this.modules.knob.correctPosition;
            },
            checkSolution: (position) => {
                return position === this.modules.knob.correctPosition;
            }
        };

        // Kapcsolók modul (ÚJ)
        this.modules.switches = {
            correctConfiguration: [],
            initialize: () => {
                this.modules.switches.correctConfiguration = [];
                
                // Generálunk 4 random kapcsoló állapotot (on/off)
                for (let i = 0; i < 4; i++) {
                    this.modules.switches.correctConfiguration.push(Math.random() < 0.5);
                }
            },
            getConfiguration: () => {
                // Megoldás lekérdezése (CSAK KÉZIKÖNYVBEN!)
                return this.modules.switches.correctConfiguration.map(state => state ? 'ON' : 'OFF');
            },
            checkSolution: (states) => {
                return states.every((state, index) => state === this.modules.switches.correctConfiguration[index]);
            }
        };

        // Billentyűzet modul - FIX SORREND (mind a 12 szimbólum!)
        this.modules.keypad = {
            correctSequence: [],
            initialize: () => {
                // FIX SORREND - Mind a 12 szimbólum ebben a sorrendben!
                // Ez meg van adva a kézikönyvben is!
                this.modules.keypad.correctSequence = ['☆', '¶', 'Ω', 'Ϙ', '☃', 'Ӭ', 'ɶ', 'ψ', '¿', 'λ', 'Ѭ', 'Ѽ'];
            },
            getSequence: () => {
                return this.modules.keypad.correctSequence;
            },
            checkSolution: (sequence) => {
                return sequence.every((symbol, index) => symbol === this.modules.keypad.correctSequence[index]);
            }
        };
    }

    initializeAllModules() {
        this.modules.morse.initialize();
        this.modules.frequency.initialize();
        this.modules.sequence.initialize();
        this.modules.password.initialize();
        this.modules.maze.initialize();
        this.modules.knob.initialize();
        this.modules.switches.initialize();  // ÚJ!
        this.modules.keypad.initialize();
    }

    getModule(moduleName) {
        return this.modules[moduleName];
    }
}

// Globális ManualAPI instance
const ManualAPI = new BombManualAPI();
