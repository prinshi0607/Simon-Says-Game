const COLORS = ["red", "yellow", "green", "purple"];
const STORAGE_KEY = "simon_says_high_score";

const COLOR_TONES = {
    red: 329.63,
    yellow: 277.18,
    green: 440.0,
    purple: 220.0,
};

const levelDisplay = document.getElementById("level-value");
const highScoreDisplay = document.getElementById("high-score-value");
const statusText = document.getElementById("status-text");
const gameBoard = document.getElementById("game-board");
const startBtn = document.getElementById("start-btn");
const soundToggleBtn = document.getElementById("sound-toggle");
const padButtons = document.querySelectorAll(".pad");

let gameSeq = [];
let userSeq = [];
let level = 0;
let highScore = loadHighScore();
let isStarted = false;
let isShowingSequence = false;
let isSoundEnabled = true;
let audioCtx = null;
let activeTimeouts = [];

highScoreDisplay.textContent = String(highScore);
gameBoard.classList.add("is-locked");

function loadHighScore() {
    try {
        const saved = Number(localStorage.getItem(STORAGE_KEY));
        return Number.isFinite(saved) && saved > 0 ? saved : 0;
    } catch {
        return 0;
    }
}

function saveHighScore(score) {
    try {
        localStorage.setItem(STORAGE_KEY, String(score));
    } catch {
        // Ignore storage errors in restricted browsing contexts.
    }
}

function scheduleTimeout(callback, delay) {
    const id = setTimeout(callback, delay);
    activeTimeouts.push(id);
    return id;
}

function clearAllTimeouts() {
    for (const id of activeTimeouts) {
        clearTimeout(id);
    }
    activeTimeouts = [];
}

function playTone(frequency, durationSeconds, waveType = "sine") {
    if (!isSoundEnabled) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    if (!audioCtx) {
        audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
    }

    const now = audioCtx.currentTime;
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = waveType;
    oscillator.frequency.setValueAtTime(frequency, now);

    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + durationSeconds);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start(now);
    oscillator.stop(now + durationSeconds);
}

function flashPad(pad, className, durationMs) {
    pad.classList.add(className);
    scheduleTimeout(() => {
        pad.classList.remove(className);
    }, durationMs);
}

function playSequence() {
    isShowingSequence = true;
    gameBoard.classList.add("is-locked");
    statusText.textContent = "Watch the sequence...";

    const initialDelay = 400;
    const flashDuration = 360;
    const stepGap = 540;

    gameSeq.forEach((color, index) => {
        scheduleTimeout(() => {
            const pad = document.getElementById(color);
            if (!pad) return;
            flashPad(pad, "is-flashing", flashDuration);
            playTone(COLOR_TONES[color], 0.28);
        }, initialDelay + index * stepGap);
    });

    const totalDuration = initialDelay + gameSeq.length * stepGap;
    scheduleTimeout(() => {
        isShowingSequence = false;
        gameBoard.classList.remove("is-locked");
        statusText.textContent = "Your turn! Repeat the sequence";
    }, totalDuration);
}

function levelUp() {
    userSeq = [];
    level += 1;
    levelDisplay.textContent = String(level);

    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    gameSeq.push(randomColor);

    playSequence();
}

function startGame() {
    clearAllTimeouts();
    for (const pad of padButtons) {
        pad.classList.remove("is-flashing", "is-user-active");
    }

    gameSeq = [];
    userSeq = [];
    level = 0;
    isStarted = true;
    levelDisplay.textContent = "0";
    startBtn.textContent = "Restart";

    levelUp();
}

function handleGameOver() {
    const finalScore = Math.max(0, level - 1);
    isStarted = false;
    isShowingSequence = false;
    gameBoard.classList.add("is-locked");
    startBtn.textContent = "Play Again";

    statusText.innerHTML = `Game Over! Score: <strong>${finalScore}</strong> &mdash; Press any key or tap <strong>Play Again</strong>`;

    playTone(130.81, 0.35, "sawtooth");
    document.body.classList.add("is-game-over");
    scheduleTimeout(() => {
        document.body.classList.remove("is-game-over");
    }, 260);
}

function checkAnswer(index) {
    if (userSeq[index] === gameSeq[index]) {
        if (userSeq.length === gameSeq.length) {
            isShowingSequence = true;
            gameBoard.classList.add("is-locked");

            if (level > highScore) {
                highScore = level;
                highScoreDisplay.textContent = String(highScore);
                saveHighScore(highScore);
            }

            statusText.textContent = "Great memory! Next level...";
            scheduleTimeout(levelUp, 750);
        }
    } else {
        handleGameOver();
    }
}

function handlePadPress(event) {
    if (!isStarted || isShowingSequence) return;

    const pad = event.currentTarget;
    const chosenColor = pad.dataset.color;
    if (!chosenColor) return;

    flashPad(pad, "is-user-active", 220);
    playTone(COLOR_TONES[chosenColor], 0.2);

    userSeq.push(chosenColor);
    checkAnswer(userSeq.length - 1);
}

for (const pad of padButtons) {
    pad.addEventListener("click", handlePadPress);
}

startBtn.addEventListener("click", () => {
    startBtn.blur();
    startGame();
});

soundToggleBtn.addEventListener("click", () => {
    isSoundEnabled = !isSoundEnabled;
    soundToggleBtn.setAttribute("aria-pressed", String(isSoundEnabled));
    soundToggleBtn.textContent = isSoundEnabled ? "Sound: On" : "Sound: Off";
});

document.addEventListener("keydown", (event) => {
    if (event.repeat) return;

    const ignoredKeys = ["Shift", "Control", "Alt", "Meta", "Tab", "Escape"];
    if (ignoredKeys.includes(event.key)) return;

    if (event.target === startBtn && (event.key === "Enter" || event.key === " ")) {
        return;
    }

    if (!isStarted) {
        startGame();
    }
});
