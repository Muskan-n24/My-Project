const switchBtn = document.getElementById("switch");
const time = document.getElementById("time");
const switchCtrl = document.querySelector(".switch-ctrl");

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("restart");

let isClock = true;
let clockInterval;
let stopwatchInterval;
let elapsedSeconds = 0;
let isRunning = false;

// ========== CLOCK ==========
function updateClock() {
  const now = new Date();
  let hrs = String(now.getHours()).padStart(2, "0");
  let mins = String(now.getMinutes()).padStart(2, "0");
  let secs = String(now.getSeconds()).padStart(2, "0");
  time.textContent = `${hrs}:${mins}:${secs}`;
}

updateClock();
clockInterval = setInterval(updateClock, 1000);

// ========== SWITCH ==========
switchBtn.addEventListener("click", () => {
  if (isClock) {
    // Clock → Stopwatch
    clearInterval(clockInterval);
    updateStopwatch();
    stopwatchInterval = setInterval(updateStopwatch, 1000);

    switchCtrl.style.display = "flex"; // show Start/Stop/Restart
    switchBtn.innerText = "Switch to Clock";
    isClock = false;
  } else {
    // Stopwatch → Clock
    clearInterval(stopwatchInterval);
    updateClock();
    clockInterval = setInterval(updateClock, 1000);

    switchCtrl.style.display = "none"; // hide Start/Stop/Restart
    switchBtn.innerText = "Switch to Stopwatch";
    isClock = true;
  }
});


// ========== STOPWATCH ==========
function updateStopwatch() {
  let hrs = Math.floor(elapsedSeconds / 3600);
  let mins = Math.floor((elapsedSeconds % 3600) / 60);
  let secs = elapsedSeconds % 60;

  hrs = String(hrs).padStart(2, "0");
  mins = String(mins).padStart(2, "0");
  secs = String(secs).padStart(2, "0");

  time.textContent = `${hrs}:${mins}:${secs}`;
}

// Start
startBtn.addEventListener("click", () => {
  if (!isRunning) {
    stopwatchInterval = setInterval(() => {
      elapsedSeconds++;
      updateStopwatch();
    }, 1000);
    isRunning = true;
  }
});

// Stop
stopBtn.addEventListener("click", () => {
  clearInterval(stopwatchInterval);
  isRunning = false;
});

// Restart
resetBtn.addEventListener("click", () => {
  clearInterval(stopwatchInterval);
  elapsedSeconds = 0;
  updateStopwatch();
  isRunning = false;
});
