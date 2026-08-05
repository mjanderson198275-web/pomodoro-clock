let breakLength = 5;
let sessionLength = 25;
let timeRemaining = sessionLength * 60;
let timerRunning = false;
let interval = null;
let currentMode = "Session"; // "Session" or "Break"

const breakLengthDisplay = document.getElementById("break-length");
const sessionLengthDisplay = document.getElementById("session-length");
const timerLabel = document.getElementById("timer-label");
const timeLeft = document.getElementById("time-left");
const beep = document.getElementById("beep");

// ------- Update the timer display -------
function updateDisplay() {
    let minutes = Math.floor(timeRemaining / 60);
    let seconds = timeRemaining % 60;
    timeLeft.textContent = 
        `${minutes < 10 ? "0" + minutes : minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

// ------- Switch between Session and Break -------
function switchMode() {
    if (currentMode === "Session") {
        currentMode = "Break";
        timeRemaining = breakLength * 60;
    } else {
        currentMode = "Session";
        timeRemaining = sessionLength * 60;
    }
    timerLabel.textContent = currentMode;
    updateDisplay();
}

// ------- Timer countdown logic -------
function startTimer() {
    interval = setInterval(() => {
        if (timeRemaining > 0) {
            timeRemaining--;
            updateDisplay();
        } else {
            beep.play();
            switchMode();
        }
    }, 1000);
}

// ------- Start / Stop -------
document.getElementById("start_stop").addEventListener("click", () => {
    if (timerRunning) {
        clearInterval(interval);
        timerRunning = false;
    } else {
        timerRunning = true;
        startTimer();
    }
});

// ------- Reset -------
document.getElementById("reset").addEventListener("click", () => {
    clearInterval(interval);
    timerRunning = false;

    breakLength = 5;
    sessionLength = 25;
    timeRemaining = sessionLength * 60;
    currentMode = "Session";

    breakLengthDisplay.textContent = breakLength;
    sessionLengthDisplay.textContent = sessionLength;
    timerLabel.textContent = currentMode;
    updateDisplay();

    beep.pause();
    beep.currentTime = 0;
});

// ------- Break Length Controls -------
document.getElementById("break-increment").addEventListener("click", () => {
    if (!timerRunning && breakLength < 60) {
        breakLength++;
        breakLengthDisplay.textContent = breakLength;
        if (currentMode === "Break") {
            timeRemaining = breakLength * 60;
            updateDisplay();
        }
    }
});

document.getElementById("break-decrement").addEventListener("click", () => {
    if (!timerRunning && breakLength > 1) {
        breakLength--;
        breakLengthDisplay.textContent = breakLength;
        if (currentMode === "Break") {
            timeRemaining = breakLength * 60;
            updateDisplay();
        }
    }
});

// ------- Session Length Controls -------
document.getElementById("session-increment").addEventListener("click", () => {
    if (!timerRunning && sessionLength < 60) {
        sessionLength++;
        sessionLengthDisplay.textContent = sessionLength;
        if (currentMode === "Session") {
            timeRemaining = sessionLength * 60;
            updateDisplay();
        }
    }
});

document.getElementById("session-decrement").addEventListener("click", () => {
    if (!timerRunning && sessionLength > 1) {
        sessionLength--;
        sessionLengthDisplay.textContent = sessionLength;
        if (currentMode === "Session") {
            timeRemaining = sessionLength * 60;
            updateDisplay();
        }
    }
});

// Initial display update
updateDisplay();
