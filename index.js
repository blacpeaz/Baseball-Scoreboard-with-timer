
let homeScores = document.getElementById("homescores")
let guestScores = document.getElementById("guestscores")
let homescores = 0
let guestscores = 0

function homeAddOne() {
    
    homescores += 1
    homeScores.textContent = homescores 
    
}

function homeAddTwo() {
   
    homescores += 2
    homeScores.textContent = homescores 
  
}

function homeAddThree() {
    
    homescores += 3
   homeScores.textContent = homescores 

}


function guestAddOne() {
    
    guestscores += 1
    guestScores.textContent = guestscores
 
}

function guestAddTwo() {
   
    guestscores += 2
    guestScores.textContent = guestscores
  
}

function guestAddThree() {
    
    guestscores += 3
   guestScores.textContent = guestscores
   
}

function reset() {
    guestscores = 0
    homescores = 0
    homeScores.textContent = 0
    guestScores.textContent = 0
}


let countdownInterval;
let totalSeconds;
let isRunning = false;

const minutesInput = document.getElementById('minutesInput');
const startButton = document.getElementById('startButton');
const stopButton = document.getElementById('stopButton');
const resetButton = document.getElementById('resetButton');
const timerDisplay = document.getElementById('timerDisplay');

function updateDisplay() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (isRunning) return;

    const inputMinutes = parseInt(minutesInput.value);
    if (isNaN(inputMinutes) || inputMinutes <= 0) {
        alert("Please enter a valid number of minutes.");
        return;
    }

    totalSeconds = inputMinutes * 60;
    isRunning = true;
    updateDisplay();

    countdownInterval = setInterval(() => {
        if (totalSeconds <= 0) {
            clearInterval(countdownInterval);
            isRunning = false;
            alert("Countdown finished!");
            return;
        }
        totalSeconds--;
        updateDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(countdownInterval);
    isRunning = false;
}

function resetTimer() {
    clearInterval(countdownInterval);
    isRunning = false;
    minutesInput.value = '';
    totalSeconds = 0;
    updateDisplay();
}

startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);

// Initial display setup
updateDisplay();