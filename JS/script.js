let [seconds, minutes, hours] = [0, 0, 0];
let timeInSeconds = 0;
let timer = null;
let currentMode = 'stopwatch';

const displayTime = document.getElementById("display-time");
const timerInputContainer = document.getElementById("timer-input-container");
const minutesInput = document.getElementById("minutes-input");
const modeSwitch = document.querySelector(".mode-switch");
const navBox = document.querySelector(".nav-box");

// --- UI SWITCHING LOGIC ---
document.getElementById("show-stopwatch").addEventListener("click", function() {
    currentMode = 'stopwatch';
    modeSwitch.classList.remove("timer-active");
    this.classList.add("active");
    document.getElementById("show-timer").classList.remove("active");
    timerInputContainer.style.display = "none";
    resetWatch();
});

document.getElementById("show-timer").addEventListener("click", function() {
    currentMode = 'timer';
    modeSwitch.classList.add("timer-active");
    this.classList.add("active");
    document.getElementById("show-stopwatch").classList.remove("active");
    timerInputContainer.style.display = "block";
    resetWatch();
});

// --- CORE LOGIC ---
function updateDisplay(h, m, s) {
    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;
    displayTime.innerHTML = `${h}:${m}:${s}`;
}

function runStopwatch() {
    seconds++;
    if (seconds == 60) { seconds = 0; minutes++; }
    if (minutes == 60) { minutes = 0; hours++; }
    updateDisplay(hours, minutes, seconds);
}

function runTimer() {
    if (timeInSeconds <= 0) {
        clearInterval(timer);
        timer = null;
        Swal.fire({
            title: 'Time is Up!',
            text: 'Your countdown has finished.',
            icon: 'success',
            confirmButtonColor: '#ff4500',
            background: '#1e1e1e',
            color: '#fff'
        });
        return;
    }
    timeInSeconds--;
    let h = Math.floor(timeInSeconds / 3600);
    let m = Math.floor((timeInSeconds % 3600) / 60);
    let s = timeInSeconds % 60;
    updateDisplay(h, m, s);
}

function startWatch() {
    if (timer !== null) clearInterval(timer);
    
    if (currentMode === 'stopwatch') {
        timer = setInterval(runStopwatch, 1000);
    } else {
        if (timeInSeconds <= 0) {
            let val = parseInt(minutesInput.value);
            if (isNaN(val) || val <= 0) {
                Swal.fire({
                    title: 'Error',
                    text: 'Please enter a valid number of minutes!',
                    icon: 'error',
                    confirmButtonColor: '#ff4500',
                    background: '#1e1e1e',
                    color: '#fff'
                });
                return;
            }
            timeInSeconds = val * 60;
        }
        timer = setInterval(runTimer, 1000);
    }
}
function stopWatch() {
    clearInterval(timer);
}
function resetWatch() {
    clearInterval(timer);
    [seconds, minutes, hours] = [0, 0, 0];
    timeInSeconds = 0;
    displayTime.innerHTML = "00:00:00";
    minutesInput.value = "";
}

document.getElementById("play-btn").addEventListener("click", startWatch);
document.getElementById("stop-btn").addEventListener("click", stopWatch);
document.getElementById("reset-btn").addEventListener("click", resetWatch);