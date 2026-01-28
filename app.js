// MindVerse - Main Application Logic

class MindVerseApp {
    constructor() {
        this.currentUser = null;
        this.currentScreen = 'welcomeScreen';
        this.isAdmin = false;
        this.init();
    }

    init() {
        // Check if user exists
        const savedUser = localStorage.getItem('mindverse_user');
        if (savedUser) {
            this.currentUser = savedUser;
            this.checkAdmin();
            this.showDashboard();
        } else {
            this.showWelcome();
        }

        this.setupEventListeners();
        this.trackAnalytics();
        this.initTheme();
        this.startClock();
    }

    initTheme() {
        // Load saved theme or default to dark
        const savedTheme = localStorage.getItem('mindverse_theme') || 'dark';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }

    updateThemeIcon(theme) {
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('mindverse_theme', newTheme);
        this.updateThemeIcon(newTheme);
    }

    startClock() {
        const updateTime = () => {
            const now = new Date();
            
            // Update time
            const timeEl = document.getElementById('currentTime');
            if (timeEl) {
                const hours = now.getHours().toString().padStart(2, '0');
                const minutes = now.getMinutes().toString().padStart(2, '0');
                const seconds = now.getSeconds().toString().padStart(2, '0');
                timeEl.textContent = `${hours}:${minutes}:${seconds}`;
            }
            
            // Update date
            const dateEl = document.getElementById('currentDate');
            if (dateEl) {
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                dateEl.textContent = now.toLocaleDateString('en-US', options);
            }
        };
        
        updateTime();
        setInterval(updateTime, 1000);
    }

    setupEventListeners() {
        // Welcome screen
        const enterBtn = document.getElementById('enterBtn');
        const nameInput = document.getElementById('nameInput');
        
        if (enterBtn && nameInput) {
            enterBtn.addEventListener('click', () => this.handleNameSubmit());
            nameInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleNameSubmit();
            });
        }

        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Mood cards
        const moodCards = document.querySelectorAll('.mood-card');
        moodCards.forEach(card => {
            card.addEventListener('click', () => {
                const section = card.getAttribute('data-section');
                this.navigateToSection(section);
            });
        });

        // Back buttons
        const backButtons = document.querySelectorAll('.back-btn');
        backButtons.forEach(btn => {
            btn.addEventListener('click', () => this.showDashboard());
        });

        // Refresh buttons
        const refreshButtons = document.querySelectorAll('.refresh-btn');
        refreshButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const screen = e.target.closest('.screen');
                this.refreshContent(screen.id);
            });
        });

        // Game categories
        const gameCategories = document.querySelectorAll('.game-category');
        gameCategories.forEach(cat => {
            cat.addEventListener('click', () => {
                const gameType = cat.getAttribute('data-game');
                this.launchGame(gameType);
            });
        });

        // Game back button
        const gameBackBtn = document.getElementById('gameBackBtn');
        if (gameBackBtn) {
            gameBackBtn.addEventListener('click', () => this.navigateToSection('games'));
        }

        // Story upload modal
        const uploadBtn = document.getElementById('adminUploadBtn');
        const uploadModal = document.getElementById('storyUploadModal');
        const closeModal = document.getElementById('closeUploadModal');
        const cancelUpload = document.getElementById('cancelUpload');
        const generateChapters = document.getElementById('generateChapterInputs');
        const uploadForm = document.getElementById('storyUploadForm');

        if (uploadBtn) {
            uploadBtn.addEventListener('click', () => {
                uploadModal.classList.remove('hidden');
            });
        }

        if (closeModal) {
            closeModal.addEventListener('click', () => {
                uploadModal.classList.add('hidden');
            });
        }

        if (cancelUpload) {
            cancelUpload.addEventListener('click', () => {
                uploadModal.classList.add('hidden');
            });
        }

        if (generateChapters) {
            generateChapters.addEventListener('click', () => this.generateChapterInputs());
        }

        if (uploadForm) {
            uploadForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleStoryUpload();
            });
        }
    }

    handleNameSubmit() {
        const nameInput = document.getElementById('nameInput');
        const name = nameInput.value.trim();

        if (name.length > 0) {
            this.currentUser = name;
            localStorage.setItem('mindverse_user', name);
            
            // Track new user
            this.addUserToAnalytics(name);
            
            // Check if admin
            this.checkAdmin();
            
            this.showDashboard();
        } else {
            nameInput.style.borderColor = 'var(--danger)';
            setTimeout(() => {
                nameInput.style.borderColor = '';
            }, 1000);
        }
    }

    checkAdmin() {
        // Check if user is EMEMZYVISUALS (case insensitive)
        this.isAdmin = this.currentUser.toUpperCase() === 'EMEMZYVISUALS';
        
        if (this.isAdmin) {
            const adminPanel = document.getElementById('adminPanel');
            if (adminPanel) {
                adminPanel.classList.remove('hidden');
                this.updateAdminStats();
            }
            
            // Show admin upload button in storybook
            const uploadBtn = document.getElementById('adminUploadBtn');
            if (uploadBtn) {
                uploadBtn.classList.remove('hidden');
            }
        }
    }

    handleLogout() {
        if (confirm('Are you sure you want to leave MindVerse?')) {
            localStorage.removeItem('mindverse_user');
            this.currentUser = null;
            this.isAdmin = false;
            location.reload();
        }
    }

    showWelcome() {
        this.switchScreen('welcomeScreen');
    }

    showDashboard() {
        const greetingText = document.getElementById('greetingText');
        const userName = document.querySelector('.user-info span');
        const dailyQuoteEl = document.getElementById('dailyQuote');
        
        // Time-based greeting
        const hour = new Date().getHours();
        let greeting = 'Hello';
        if (hour < 12) greeting = 'Good morning';
        else if (hour < 17) greeting = 'Good afternoon';
        else greeting = 'Good evening';
        
        if (greetingText) {
            greetingText.textContent = `${greeting}, ${this.currentUser}.`;
        }
        
        if (userName) {
            userName.textContent = this.currentUser;
        }

        // Display daily quote
        if (dailyQuoteEl) {
            dailyQuoteEl.textContent = `"${ContentGenerator.getDailyQuote()}"`;
        }

        this.switchScreen('dashboard');
    }

    navigateToSection(section) {
        const screenMap = {
            'fun': 'funScreen',
            'creative': 'creativeScreen',
            'chill': 'chillScreen',
            'brain': 'brainScreen',
            'stories': 'storiesScreen',
            'storybook': 'storybookScreen',
            'games': 'gamesScreen'
        };

        const screenId = screenMap[section];
        if (screenId) {
            this.switchScreen(screenId);
            
            // Load content if not games or storybook
            if (section !== 'games' && section !== 'storybook') {
                this.loadContent(section);
            } else if (section === 'storybook') {
                this.loadStorybook();
            }
        }
    }

    switchScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenId;
        }
    }

    loadContent(type) {
        let content = '';
        let targetId = '';

        switch(type) {
            case 'fun':
                content = ContentGenerator.generateFun();
                targetId = 'funContent';
                break;
            case 'creative':
                content = ContentGenerator.generateCreative();
                targetId = 'creativeContent';
                break;
            case 'chill':
                content = ContentGenerator.generateChill();
                targetId = 'chillContent';
                break;
            case 'brain':
                content = ContentGenerator.generateBrain();
                targetId = 'brainContent';
                break;
            case 'stories':
                content = ContentGenerator.generateStory();
                targetId = 'storiesContent';
                break;
        }

        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.innerHTML = content;
        }
    }

    refreshContent(screenId) {
        const contentMap = {
            'funScreen': 'fun',
            'creativeScreen': 'creative',
            'chillScreen': 'chill',
            'brainScreen': 'brain',
            'storiesScreen': 'stories'
        };

        const type = contentMap[screenId];
        if (type) {
            this.loadContent(type);
        }
    }

    launchGame(gameType) {
        this.switchScreen('gameContainer');
        
        const gameTitle = document.getElementById('gameTitle');
        const gameArea = document.getElementById('gameArea');

        switch(gameType) {
            case 'color-memory':
                gameTitle.textContent = '🎨 Color Memory';
                this.playColorMemory(gameArea);
                break;
            case 'word-race':
                gameTitle.textContent = '⚡ Word Race';
                this.playWordRace(gameArea);
                break;
            case 'word-builder':
                gameTitle.textContent = '🔤 Word Builder';
                this.playWordBuilder(gameArea);
                break;
            case 'riddle-master':
                gameTitle.textContent = '🧩 Riddle Master';
                this.playRiddleMaster(gameArea);
                break;
            case 'story-path':
                gameTitle.textContent = '📚 Story Path';
                this.playStoryPath(gameArea);
                break;
            case 'reaction-test':
                gameTitle.textContent = '⚡ Reaction Test';
                this.playReactionTest(gameArea);
                break;
            case 'pattern-puzzle':
                gameTitle.textContent = '🔢 Pattern Puzzle';
                this.playPatternPuzzle(gameArea);
                break;
        }
    }

    // Game: Color Memory
    playColorMemory(container) {
        let sequence = [];
        let playerSequence = [];
        let level = 1;
        const colors = ['#ef4444', '#3b82f6', '#22c55e', '#eab308', '#a855f7', '#ec4899'];
        
        const html = `
            <div class="game-board">
                <div class="game-score">Level: <span id="colorLevel">1</span></div>
                <div class="game-message" id="colorMessage">Watch the sequence!</div>
                <div class="game-grid" style="grid-template-columns: repeat(3, 1fr);">
                    ${colors.map((color, i) => `<div class="color-box" data-color="${i}" style="background: ${color};"></div>`).join('')}
                </div>
                <button class="game-btn" id="colorStart">Start Game</button>
            </div>
        `;
        
        container.innerHTML = html;
        
        const boxes = container.querySelectorAll('.color-box');
        const startBtn = container.querySelector('#colorStart');
        const messageEl = container.querySelector('#colorMessage');
        const levelEl = container.querySelector('#colorLevel');
        
        const playSequence = () => {
            sequence.push(Math.floor(Math.random() * colors.length));
            playerSequence = [];
            messageEl.textContent = 'Watch carefully!';
            
            let i = 0;
            const interval = setInterval(() => {
                if (i < sequence.length) {
                    const box = boxes[sequence[i]];
                    box.style.transform = 'scale(1.2)';
                    box.style.boxShadow = '0 0 30px currentColor';
                    
                    setTimeout(() => {
                        box.style.transform = '';
                        box.style.boxShadow = '';
                    }, 400);
                    
                    i++;
                } else {
                    clearInterval(interval);
                    messageEl.textContent = 'Your turn!';
                }
            }, 800);
        };
        
        boxes.forEach(box => {
            box.addEventListener('click', () => {
                if (sequence.length === 0) return;
                
                const colorIndex = parseInt(box.getAttribute('data-color'));
                playerSequence.push(colorIndex);
                
                box.style.transform = 'scale(1.1)';
                setTimeout(() => box.style.transform = '', 200);
                
                const currentIndex = playerSequence.length - 1;
                
                if (playerSequence[currentIndex] !== sequence[currentIndex]) {
                    messageEl.textContent = `Game Over! You reached level ${level}`;
                    sequence = [];
                    level = 1;
                    levelEl.textContent = level;
                    startBtn.textContent = 'Try Again';
                    startBtn.style.display = 'block';
                } else if (playerSequence.length === sequence.length) {
                    level++;
                    levelEl.textContent = level;
                    messageEl.textContent = `Great! Level ${level} coming up...`;
                    setTimeout(playSequence, 1500);
                }
            });
        });
        
        startBtn.addEventListener('click', () => {
            startBtn.style.display = 'none';
            sequence = [];
            playerSequence = [];
            level = 1;
            levelEl.textContent = level;
            playSequence();
        });
    }

    // Game: Word Race
    playWordRace(container) {
        const words = [
            'javascript', 'mindverse', 'creative', 'adventure', 'mystery',
            'rainbow', 'universe', 'energy', 'vision', 'future',
            'quantum', 'digital', 'cosmic', 'stellar', 'phoenix'
        ];
        
        let currentWord = '';
        let score = 0;
        let timeLeft = 30;
        let timer = null;
        
        const html = `
            <div class="game-board">
                <div class="game-score">Score: <span id="wordScore">0</span> | Time: <span id="wordTime">30</span>s</div>
                <div class="game-message" id="wordTarget" style="font-size: 2rem; margin: 2rem 0;">Click Start!</div>
                <input type="text" class="word-input" id="wordInput" placeholder="Type the word..." disabled>
                <button class="game-btn" id="wordStart">Start Race</button>
            </div>
        `;
        
        container.innerHTML = html;
        
        const input = container.querySelector('#wordInput');
        const targetEl = container.querySelector('#wordTarget');
        const scoreEl = container.querySelector('#wordScore');
        const timeEl = container.querySelector('#wordTime');
        const startBtn = container.querySelector('#wordStart');
        
        const newWord = () => {
            currentWord = words[Math.floor(Math.random() * words.length)];
            targetEl.textContent = currentWord;
            input.value = '';
        };
        
        const startGame = () => {
            score = 0;
            timeLeft = 30;
            scoreEl.textContent = score;
            timeEl.textContent = timeLeft;
            input.disabled = false;
            input.focus();
            startBtn.style.display = 'none';
            
            newWord();
            
            timer = setInterval(() => {
                timeLeft--;
                timeEl.textContent = timeLeft;
                
                if (timeLeft <= 0) {
                    clearInterval(timer);
                    input.disabled = true;
                    targetEl.textContent = `Game Over! Final Score: ${score}`;
                    startBtn.style.display = 'block';
                    startBtn.textContent = 'Play Again';
                }
            }, 1000);
        };
        
        input.addEventListener('input', () => {
            if (input.value === currentWord) {
                score++;
                scoreEl.textContent = score;
                newWord();
            }
        });
        
        startBtn.addEventListener('click', startGame);
    }

    // Game: Word Builder
    playWordBuilder(container) {
        const wordLists = {
            3: ['cat', 'dog', 'bat', 'rat', 'hat', 'mat', 'sat', 'car', 'bar', 'tar', 'art', 'eat', 'tea', 'ace', 'ice', 'age', 'are'],
            4: ['cart', 'rate', 'care', 'race', 'face', 'case', 'tear', 'bear', 'dear', 'fear', 'hear', 'neat', 'beat', 'heat', 'meat', 'seat', 'team', 'beam', 'cream', 'dream', 'stream'],
            5: ['crate', 'trace', 'grace', 'space', 'place', 'react', 'create', 'stream', 'dream'],
            6: ['create', 'stream', 'master', 'castle', 'faster']
        };
        
        const allWords = [...wordLists[3], ...wordLists[4], ...wordLists[5], ...wordLists[6]];
        
        const letters = 'CREATES'.split('');
        let currentWord = [];
        let foundWords = [];
        let score = 0;
        
        const html = `
            <div class="game-board">
                <div class="game-score">Score: <span id="builderScore">0</span> | Words: <span id="wordsFound">0</span></div>
                <div class="game-message">Form words using the letters below!</div>
                
                <div class="word-display" id="currentWord">_</div>
                
                <div class="letter-tiles" id="letterTiles">
                    ${letters.map((letter, i) => `
                        <div class="letter-tile" data-index="${i}" data-letter="${letter}">
                            ${letter}
                        </div>
                    `).join('')}
                </div>
                
                <div style="display: flex; gap: 1rem; margin: 1rem 0;">
                    <button class="game-btn" id="submitWord" style="flex: 1;">Submit Word</button>
                    <button class="game-btn" id="clearWord" style="flex: 1; background: var(--bg-secondary);">Clear</button>
                </div>
                
                <div class="word-list">
                    <h4>Found Words (<span id="foundCount">0</span>):</h4>
                    <div id="foundWordsDisplay"></div>
                </div>
                
                <div style="margin-top: 1rem; padding: 1rem; background: rgba(99, 102, 241, 0.1); border-radius: 8px; font-size: 0.9rem;">
                    <strong>Tip:</strong> Try words of different lengths. 3-letter words = 3 pts, 4-letter = 5 pts, 5-letter = 8 pts, 6+ letter = 12 pts!
                </div>
            </div>
        `;
        
        container.innerHTML = html;
        
        const tiles = container.querySelectorAll('.letter-tile');
        const wordDisplay = container.querySelector('#currentWord');
        const submitBtn = container.querySelector('#submitWord');
        const clearBtn = container.querySelector('#clearWord');
        const scoreEl = container.querySelector('#builderScore');
        const wordsFoundEl = container.querySelector('#wordsFound');
        const foundCountEl = container.querySelector('#foundCount');
        const foundDisplay = container.querySelector('#foundWordsDisplay');
        
        const updateDisplay = () => {
            wordDisplay.textContent = currentWord.length > 0 ? currentWord.join('') : '_';
        };
        
        tiles.forEach(tile => {
            tile.addEventListener('click', () => {
                if (tile.classList.contains('used')) return;
                
                const letter = tile.getAttribute('data-letter');
                const index = tile.getAttribute('data-index');
                
                currentWord.push({ letter, index });
                tile.classList.add('used');
                updateDisplay();
            });
        });
        
        clearBtn.addEventListener('click', () => {
            currentWord.forEach(item => {
                const tile = container.querySelector(`[data-index="${item.index}"]`);
                if (tile) tile.classList.remove('used');
            });
            currentWord = [];
            updateDisplay();
        });
        
        submitBtn.addEventListener('click', () => {
            if (currentWord.length < 3) {
                wordDisplay.style.borderColor = 'var(--danger)';
                setTimeout(() => wordDisplay.style.borderColor = '', 500);
                return;
            }
            
            const word = currentWord.map(item => item.letter).join('').toLowerCase();
            
            if (foundWords.includes(word)) {
                wordDisplay.style.borderColor = 'var(--warning)';
                setTimeout(() => wordDisplay.style.borderColor = '', 500);
            } else if (allWords.includes(word)) {
                // Calculate points based on word length
                let points = 0;
                if (word.length === 3) points = 3;
                else if (word.length === 4) points = 5;
                else if (word.length === 5) points = 8;
                else points = 12;
                
                score += points;
                foundWords.push(word);
                
                scoreEl.textContent = score;
                wordsFoundEl.textContent = foundWords.length;
                foundCountEl.textContent = foundWords.length;
                
                const wordBadge = document.createElement('span');
                wordBadge.className = 'found-word';
                wordBadge.textContent = `${word.toUpperCase()} (+${points})`;
                foundDisplay.appendChild(wordBadge);
                
                wordDisplay.style.borderColor = 'var(--success)';
                setTimeout(() => wordDisplay.style.borderColor = '', 500);
            } else {
                wordDisplay.style.borderColor = 'var(--danger)';
                setTimeout(() => wordDisplay.style.borderColor = '', 500);
            }
            
            // Clear after submission
            currentWord.forEach(item => {
                const tile = container.querySelector(`[data-index="${item.index}"]`);
                if (tile) tile.classList.remove('used');
            });
            currentWord = [];
            updateDisplay();
        });
    }

    // Game: Riddle Master
    playRiddleMaster(container) {
        const riddles = [
            { q: "What has keys but no locks, space but no room, and you can enter but can't go inside?", a: "keyboard" },
            { q: "I'm tall when I'm young and short when I'm old. What am I?", a: "candle" },
            { q: "What has a head and tail but no body?", a: "coin" },
            { q: "What building has the most stories?", a: "library" },
            { q: "What can you catch but never throw?", a: "cold" }
        ];
        
        let currentRiddle = 0;
        let score = 0;
        
        const showRiddle = () => {
            if (currentRiddle >= riddles.length) {
                container.innerHTML = `
                    <div class="game-board">
                        <div class="game-message" style="font-size: 1.5rem;">
                            🎉 You completed all riddles!<br>
                            Score: ${score}/${riddles.length}
                        </div>
                        <button class="game-btn" onclick="location.reload()">Play Again</button>
                    </div>
                `;
                return;
            }
            
            const riddle = riddles[currentRiddle];
            
            const html = `
                <div class="game-board">
                    <div class="game-score">Riddle ${currentRiddle + 1}/${riddles.length} | Score: ${score}</div>
                    <div class="game-message">${riddle.q}</div>
                    <input type="text" class="word-input" id="riddleAnswer" placeholder="Your answer...">
                    <button class="game-btn" id="submitRiddle">Submit Answer</button>
                    <div id="riddleResult" style="margin-top: 1rem;"></div>
                </div>
            `;
            
            container.innerHTML = html;
            
            const input = container.querySelector('#riddleAnswer');
            const submitBtn = container.querySelector('#submitRiddle');
            const resultEl = container.querySelector('#riddleResult');
            
            const checkAnswer = () => {
                const answer = input.value.trim().toLowerCase();
                
                if (answer === riddle.a.toLowerCase()) {
                    score++;
                    resultEl.innerHTML = '<div style="color: var(--success); font-size: 1.2rem;">✓ Correct!</div>';
                } else {
                    resultEl.innerHTML = `<div style="color: var(--danger); font-size: 1.2rem;">✗ The answer was: ${riddle.a}</div>`;
                }
                
                submitBtn.textContent = 'Next Riddle';
                submitBtn.onclick = () => {
                    currentRiddle++;
                    showRiddle();
                };
            };
            
            submitBtn.addEventListener('click', checkAnswer);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') checkAnswer();
            });
        };
        
        showRiddle();
    }

    // Game: Story Path
    playStoryPath(container) {
        const story = {
            start: {
                text: "You wake up in a mysterious forest. The trees whisper secrets and the path splits in two directions. A glowing blue mushroom grows to your left, and strange music echoes from the right.",
                choices: [
                    { text: "Follow the music", next: "music" },
                    { text: "Examine the mushroom", next: "mushroom" }
                ]
            },
            music: {
                text: "The music leads you to a clearing where mystical creatures dance around a fire. They invite you to join. As you dance, you feel your worries melting away. They offer you a gift: a map or a song.",
                choices: [
                    { text: "Take the map", next: "map" },
                    { text: "Learn the song", next: "song" }
                ]
            },
            mushroom: {
                text: "The mushroom glows brighter as you approach. Touching it fills your mind with visions of ancient wisdom. You see two paths: one leading to a crystal cave, another to a hidden village.",
                choices: [
                    { text: "Enter the crystal cave", next: "cave" },
                    { text: "Visit the hidden village", next: "village" }
                ]
            },
            map: {
                text: "The map reveals a treasure hidden deep in the forest. Following it carefully, you discover a chest filled not with gold, but with seeds of happiness. You've found the true treasure!",
                choices: [{ text: "Start New Story", next: "start" }]
            },
            song: {
                text: "The song teaches you to speak with nature. Birds become your messengers, trees your shelter. You've become a guardian of the forest!",
                choices: [{ text: "Start New Story", next: "start" }]
            },
            cave: {
                text: "The cave sparkles with crystals that show you memories of joy. You realize the greatest adventure is the journey within. You emerge enlightened!",
                choices: [{ text: "Start New Story", next: "start" }]
            },
            village: {
                text: "The village welcomes you as family. They share stories, laughter, and teach you that home is where hearts connect. You've found your place!",
                choices: [{ text: "Start New Story", next: "start" }]
            }
        };
        
        const showNode = (nodeId) => {
            const node = story[nodeId];
            
            const html = `
                <div class="game-board">
                    <div class="game-message" style="font-size: 1.1rem; line-height: 1.8;">
                        ${node.text}
                    </div>
                    <div class="story-choices">
                        ${node.choices.map((choice, i) => 
                            `<button class="choice-btn" data-next="${choice.next}">${choice.text}</button>`
                        ).join('')}
                    </div>
                </div>
            `;
            
            container.innerHTML = html;
            
            container.querySelectorAll('.choice-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const next = btn.getAttribute('data-next');
                    showNode(next);
                });
            });
        };
        
        showNode('start');
    }

    // Game: Reaction Test
    playReactionTest(container) {
        let startTime = 0;
        let bestTime = localStorage.getItem('mindverse_best_reaction') || Infinity;
        
        const html = `
            <div class="game-board">
                <div class="game-score">Best: <span id="bestTime">${bestTime === Infinity ? '--' : bestTime + 'ms'}</span></div>
                <div class="game-message" id="reactionMessage">Click the button below when it turns green!</div>
                <div style="min-height: 200px; display: flex; align-items: center; justify-content: center;">
                    <div class="reaction-target" id="reactionTarget" style="background: var(--danger);"></div>
                </div>
                <div id="reactionResult" style="font-size: 1.5rem; margin-top: 1rem;"></div>
                <button class="game-btn" id="reactionStart">Start Test</button>
            </div>
        `;
        
        container.innerHTML = html;
        
        const target = container.querySelector('#reactionTarget');
        const message = container.querySelector('#reactionMessage');
        const result = container.querySelector('#reactionResult');
        const startBtn = container.querySelector('#reactionStart');
        
        const runTest = () => {
            startBtn.style.display = 'none';
            result.textContent = '';
            message.textContent = 'Wait for green...';
            target.style.background = 'var(--danger)';
            target.style.pointerEvents = 'none';
            
            const delay = 2000 + Math.random() * 3000;
            
            setTimeout(() => {
                target.style.background = 'var(--success)';
                target.style.pointerEvents = 'auto';
                message.textContent = 'Click NOW!';
                startTime = Date.now();
                
                target.onclick = () => {
                    const reactionTime = Date.now() - startTime;
                    result.textContent = `${reactionTime}ms`;
                    
                    if (reactionTime < bestTime) {
                        bestTime = reactionTime;
                        localStorage.setItem('mindverse_best_reaction', bestTime);
                        result.textContent += ' 🎉 New Record!';
                        container.querySelector('#bestTime').textContent = bestTime + 'ms';
                    }
                    
                    message.textContent = 'Great reflexes!';
                    target.style.pointerEvents = 'none';
                    startBtn.style.display = 'block';
                    startBtn.textContent = 'Test Again';
                };
            }, delay);
        };
        
        startBtn.addEventListener('click', runTest);
    }

    // Game: Pattern Puzzle
    playPatternPuzzle(container) {
        const patterns = [
            { sequence: [2, 4, 6, 8], answer: 10, hint: "Even numbers" },
            { sequence: [1, 1, 2, 3, 5], answer: 8, hint: "Fibonacci" },
            { sequence: [1, 4, 9, 16], answer: 25, hint: "Perfect squares" },
            { sequence: [5, 10, 15, 20], answer: 25, hint: "Multiples of 5" },
            { sequence: [3, 6, 12, 24], answer: 48, hint: "Doubling" }
        ];
        
        let currentPattern = 0;
        let score = 0;
        
        const showPattern = () => {
            if (currentPattern >= patterns.length) {
                container.innerHTML = `
                    <div class="game-board">
                        <div class="game-message" style="font-size: 1.5rem;">
                            🎉 All patterns solved!<br>
                            Score: ${score}/${patterns.length}
                        </div>
                        <button class="game-btn" onclick="location.reload()">Play Again</button>
                    </div>
                `;
                return;
            }
            
            const pattern = patterns[currentPattern];
            
            const html = `
                <div class="game-board">
                    <div class="game-score">Pattern ${currentPattern + 1}/${patterns.length} | Score: ${score}</div>
                    <div class="game-message">Find the next number in the sequence:</div>
                    <div style="font-size: 2rem; margin: 2rem 0;">
                        ${pattern.sequence.join(', ')}, ?
                    </div>
                    <input type="number" class="word-input" id="patternAnswer" placeholder="Your answer...">
                    <button class="game-btn" id="submitPattern">Submit</button>
                    <button class="game-btn" id="hintBtn" style="background: var(--bg-secondary); margin-top: 0.5rem;">Need a hint?</button>
                    <div id="patternResult" style="margin-top: 1rem;"></div>
                </div>
            `;
            
            container.innerHTML = html;
            
            const input = container.querySelector('#patternAnswer');
            const submitBtn = container.querySelector('#submitPattern');
            const hintBtn = container.querySelector('#hintBtn');
            const resultEl = container.querySelector('#patternResult');
            
            hintBtn.addEventListener('click', () => {
                resultEl.innerHTML = `<div style="color: var(--warning);">Hint: ${pattern.hint}</div>`;
            });
            
            const checkAnswer = () => {
                const answer = parseInt(input.value);
                
                if (answer === pattern.answer) {
                    score++;
                    resultEl.innerHTML = '<div style="color: var(--success); font-size: 1.2rem;">✓ Correct!</div>';
                } else {
                    resultEl.innerHTML = `<div style="color: var(--danger); font-size: 1.2rem;">✗ The answer was: ${pattern.answer}</div>`;
                }
                
                submitBtn.textContent = 'Next Pattern';
                submitBtn.onclick = () => {
                    currentPattern++;
                    showPattern();
                };
            };
            
            submitBtn.addEventListener('click', checkAnswer);
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') checkAnswer();
            });
        };
        
        showPattern();
    }

    // Analytics & Admin Functions
    trackAnalytics() {
        const analytics = JSON.parse(localStorage.getItem('mindverse_analytics') || '{"users": [], "sessions": []}');
        
        // Add current session
        analytics.sessions.push({
            user: this.currentUser,
            date: new Date().toISOString(),
            timestamp: Date.now()
        });
        
        localStorage.setItem('mindverse_analytics', JSON.stringify(analytics));
    }

    addUserToAnalytics(username) {
        const analytics = JSON.parse(localStorage.getItem('mindverse_analytics') || '{"users": [], "sessions": []}');
        
        if (!analytics.users.includes(username)) {
            analytics.users.push(username);
            localStorage.setItem('mindverse_analytics', JSON.stringify(analytics));
        }
    }

    updateAdminStats() {
        const analytics = JSON.parse(localStorage.getItem('mindverse_analytics') || '{"users": [], "sessions": []}');
        
        const totalUsers = analytics.users.length;
        const totalSessions = analytics.sessions.length;
        
        // Calculate active today
        const today = new Date().toDateString();
        const activeToday = analytics.sessions.filter(s => {
            const sessionDate = new Date(s.date).toDateString();
            return sessionDate === today;
        }).length;
        
        document.getElementById('totalUsers').textContent = totalUsers;
        document.getElementById('activeToday').textContent = activeToday;
        document.getElementById('totalSessions').textContent = totalSessions;
    }

    // Storybook Functions
    loadStorybook() {
        const menu = document.getElementById('storybookMenu');
        const reader = document.getElementById('storybookReader');
        
        // Show menu, hide reader
        menu.style.display = 'grid';
        reader.classList.add('hidden');
        
        // Load stories from localStorage if admin has uploaded any
        const customStories = JSON.parse(localStorage.getItem('mindverse_custom_stories') || '[]');
        const allStories = [...Storybook.stories, ...customStories];
        
        // Populate story cards
        menu.innerHTML = allStories.map(story => `
            <div class="story-card" data-story-id="${story.id}">
                <span class="story-card-genre" style="background: ${story.coverColor};">${story.genre}</span>
                <h3>${story.title}</h3>
                <p class="story-card-description">${story.description}</p>
                <div class="story-card-meta">
                    <span>📖 ${story.chapters.length} Chapters</span>
                    <span>✍️ Ememzyvisuals</span>
                </div>
            </div>
        `).join('');
        
        // Add click handlers
        menu.querySelectorAll('.story-card').forEach(card => {
            card.addEventListener('click', () => {
                const storyId = parseInt(card.getAttribute('data-story-id'));
                this.loadStory(storyId, 1, allStories);
            });
        });
    }

    loadStory(storyId, chapterNumber, allStories = null) {
        if (!allStories) {
            const customStories = JSON.parse(localStorage.getItem('mindverse_custom_stories') || '[]');
            allStories = [...Storybook.stories, ...customStories];
        }
        
        const story = allStories.find(s => s.id === storyId);
        if (!story) return;
        
        const chapter = story.chapters.find(c => c.number === chapterNumber);
        if (!chapter) return;
        
        const menu = document.getElementById('storybookMenu');
        const reader = document.getElementById('storybookReader');
        
        // Hide menu, show reader
        menu.style.display = 'none';
        reader.classList.remove('hidden');
        
        // Update content
        document.getElementById('storyTitle').textContent = story.title;
        document.getElementById('chapterIndicator').textContent = `Chapter ${chapterNumber} of ${story.chapters.length}`;
        document.getElementById('chapterIndicator2').textContent = `Chapter ${chapterNumber} of ${story.chapters.length}`;
        
        const content = document.getElementById('storyContent');
        content.innerHTML = `
            <h3>Chapter ${chapter.number}: ${chapter.title}</h3>
            ${chapter.content.split('\n\n').map(p => `<p>${p}</p>`).join('')}
        `;
        
        // Update navigation buttons
        const prevBtn1 = document.getElementById('prevChapter');
        const prevBtn2 = document.getElementById('prevChapter2');
        const nextBtn1 = document.getElementById('nextChapter');
        const nextBtn2 = document.getElementById('nextChapter2');
        
        prevBtn1.disabled = chapterNumber === 1;
        prevBtn2.disabled = chapterNumber === 1;
        nextBtn1.disabled = chapterNumber === story.chapters.length;
        nextBtn2.disabled = chapterNumber === story.chapters.length;
        
        // Set up navigation
        prevBtn1.onclick = () => this.loadStory(storyId, chapterNumber - 1, allStories);
        prevBtn2.onclick = () => this.loadStory(storyId, chapterNumber - 1, allStories);
        nextBtn1.onclick = () => this.loadStory(storyId, chapterNumber + 1, allStories);
        nextBtn2.onclick = () => this.loadStory(storyId, chapterNumber + 1, allStories);
        
        // Back to menu button
        document.getElementById('backToMenu').onclick = () => this.loadStorybook();
        
        // Scroll to top
        content.scrollTop = 0;
    }

    generateChapterInputs() {
        const numChapters = parseInt(document.getElementById('numChapters').value);
        const container = document.getElementById('chaptersContainer');
        
        if (numChapters < 1 || numChapters > 50) {
            alert('Please enter a number between 1 and 50');
            return;
        }
        
        container.innerHTML = '';
        
        for (let i = 1; i <= numChapters; i++) {
            const chapterDiv = document.createElement('div');
            chapterDiv.className = 'chapter-input-group';
            chapterDiv.innerHTML = `
                <h4>Chapter ${i}</h4>
                <div class="form-group">
                    <label>Chapter Title *</label>
                    <input type="text" class="chapter-title" required placeholder="e.g., The Beginning">
                </div>
                <div class="form-group">
                    <label>Chapter Content *</label>
                    <textarea class="chapter-content" required rows="8" placeholder="Write your chapter content here... (Minimum 500 characters recommended)"></textarea>
                </div>
            `;
            container.appendChild(chapterDiv);
        }
    }

    handleStoryUpload() {
        if (!this.isAdmin) {
            alert('Only EMEMZYVISUALS can upload stories!');
            return;
        }

        const title = document.getElementById('storyTitle_input').value.trim();
        const genre = document.getElementById('storyGenre').value.trim();
        const description = document.getElementById('storyDescription').value.trim();
        const coverColor = document.getElementById('storyCoverColor').value;
        
        // Collect chapters
        const chapterTitles = document.querySelectorAll('.chapter-title');
        const chapterContents = document.querySelectorAll('.chapter-content');
        
        if (chapterTitles.length === 0) {
            alert('Please generate chapter fields first!');
            return;
        }
        
        const chapters = [];
        let isValid = true;
        
        chapterTitles.forEach((titleInput, index) => {
            const chapterTitle = titleInput.value.trim();
            const chapterContent = chapterContents[index].value.trim();
            
            if (!chapterTitle || !chapterContent) {
                isValid = false;
                return;
            }
            
            if (chapterContent.length < 100) {
                alert(`Chapter ${index + 1} content is too short. Please write at least 100 characters.`);
                isValid = false;
                return;
            }
            
            chapters.push({
                number: index + 1,
                title: chapterTitle,
                content: chapterContent
            });
        });
        
        if (!isValid) return;
        
        // Get existing custom stories
        const customStories = JSON.parse(localStorage.getItem('mindverse_custom_stories') || '[]');
        
        // Generate unique ID
        const newId = Math.max(100, ...customStories.map(s => s.id), ...Storybook.stories.map(s => s.id)) + 1;
        
        // Create new story object
        const newStory = {
            id: newId,
            title: title,
            genre: genre,
            description: description,
            coverColor: coverColor,
            chapters: chapters
        };
        
        // Add to custom stories
        customStories.push(newStory);
        localStorage.setItem('mindverse_custom_stories', JSON.stringify(customStories));
        
        // Close modal and reset form
        document.getElementById('storyUploadModal').classList.add('hidden');
        document.getElementById('storyUploadForm').reset();
        document.getElementById('chaptersContainer').innerHTML = '';
        
        // Reload storybook to show new story
        this.loadStorybook();
        
        alert(`Story "${title}" uploaded successfully! 🎉`);
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new MindVerseApp();
});
