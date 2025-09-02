
let startTime = 0;
let elapsedTime = 0;   
let timerInterval = null;

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

function formatTime(ms) {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000;

  const MM = String(minutes).padStart(2, "0");
  const SS = String(seconds).padStart(2, "0");
  const MS = String(milliseconds).padStart(3, "0"); 

  return `${MM} : ${SS} : ${MS}`;
}

function updateDisplay() {
  display.textContent = formatTime(elapsedTime);
}

function start() {
  if (timerInterval) return; 
  startTime = Date.now() - elapsedTime; 
  timerInterval = setInterval(() => {
    elapsedTime = Date.now() - startTime;
    updateDisplay();
  }, 10); 
}

function pause() {
  if (!timerInterval) return;
  clearInterval(timerInterval);
  timerInterval = null;
}


function reset() {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedTime = 0;
  updateDisplay();
}


startBtn.addEventListener("click", start);
pauseBtn.addEventListener("click", pause);
resetBtn.addEventListener("click", reset);

updateDisplay();
