// ===============================
// COUNTDOWN TIMER 10 PHÚT
// ===============================

let timeLeft = 10 * 60; // 10 phút
let timer = null;

// DOM
const timerDisplay = document.getElementById("timer");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetTimerBtn");

const modal = document.getElementById("modal");

// ===============================
// HIỂN THỊ THỜI GIAN
// ===============================

function updateDisplay() {

    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    timerDisplay.textContent = `${minutes}:${seconds}`;

    // cảnh báo dưới 1 phút
    if (timeLeft <= 60) {
        timerDisplay.classList.add("warning");
    } else {
        timerDisplay.classList.remove("warning");
    }
}

// ===============================
// BẮT ĐẦU
// ===============================

function startTimer() {

    if (timer) return;

    timer = setInterval(() => {

        timeLeft--;

        updateDisplay();

        if (timeLeft <= 0) {

            clearInterval(timer);
            timer = null;

            openModal();
        }

    }, 1000);
}

// ===============================
// TẠM DỪNG
// ===============================

function pauseTimer() {
    clearInterval(timer);
    timer = null;
}

// ===============================
// RESET
// ===============================

function resetTimer() {

    clearInterval(timer);
    timer = null;

    timeLeft = 10 * 60;

    updateDisplay();
}

// ===============================
// MODAL
// ===============================

function openModal() {
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

// ===============================
// EVENT
// ===============================

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

// ===============================
// INIT
// ===============================

updateDisplay();