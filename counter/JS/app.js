document.title = "COUNTER";
const logo = document.querySelector(".logo > h1");
logo.textContent = "⏰ COUNTER ⏰";
logo.style.cursor = "pointer";
logo.style.fontWeight = "600";
logo.style.fontSize = "14px";

logo.addEventListener('click', (e) => {
    window.location.reload();
})

const themes = ["light", "charcoal", "cyber", "royal", "crimson"];
let currentIndex = 0;

const themeBtn = document.querySelector(".nav-buttons > nav a");

themeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    currentIndex++;
    if(currentIndex >= themes.length) {
        currentIndex = 0;
    };
    const nextTheme = themes[currentIndex];
    document.documentElement.setAttribute("data-theme", nextTheme);
    themeBtn.textContent = `Theme: ${nextTheme.toUpperCase()}`; 
    localStorage.setItem("savedTheme", nextTheme); 
});

const clickCounterTitle = document.querySelector(".titles > .clickTitle");
const timerTitle = document.querySelector(".titles > .timerTitle");

const clickTContent = document.createElement('h4');
const timerContent = document.createElement('h4');

clickCounterTitle.appendChild(clickTContent);
timerTitle.appendChild(timerContent);

clickTContent.textContent = "Track Every Click You Make";
timerContent.textContent = "Track Total Session Time";

let counter = 0;
const clickCounter = document.querySelector(".counters > .click-counter");
const clickCounterH4 = document.createElement('h4');
clickCounter.appendChild(clickCounterH4);
clickCounterH4.textContent = "0" + ' Clicks ';

document.addEventListener('click', (e) => {
    counter++;
    clickCounterH4.textContent = counter + ' Clicks ';
});

let CurrentTimeSec = 0;
let CurrentTimeMin = 0;
let CurrentTimeHr = 0;

const timeCounter = document.querySelector(".counters > .time-counter");
const timeCounterSpan = document.createElement('span');
timeCounter.appendChild(timeCounterSpan);
const timeCounterHr = document.createElement('h4');
const timeCounterMin = document.createElement('h4');
const timeCounterSec = document.createElement('h4');

timeCounterSpan.appendChild(timeCounterHr);
timeCounterSpan.appendChild(timeCounterMin);
timeCounterSpan.appendChild(timeCounterSec);

function sessionTimerDefault() {
    timeCounterSec.textContent = "0" + ' Sec ';
    timeCounterMin.textContent = "0" + ' Min ';
    timeCounterHr.textContent = "0" + ' Hr ';
}

sessionTimerDefault()

function updateTimer() {
    timeCounterSec.textContent = CurrentTimeSec + ' Sec ';
    timeCounterMin.textContent = CurrentTimeMin + ' Min ';
    timeCounterHr.textContent = CurrentTimeHr + ' Hrs ';
}

const siteTime = setInterval(() => {
    CurrentTimeSec++;
    if (CurrentTimeSec === 60) {
        CurrentTimeMin++
        CurrentTimeSec = 0;
    };

    if (CurrentTimeMin === 60) {
        CurrentTimeHr++;
        CurrentTimeMin = 0;
    }

    updateTimer();

}, 1000);

let stopWatchTimeMill = 0;
let stopWatchTimeSec = 0;
let stopWatchTimeMin = 0;
let stopWatchTimeHr = 0;
let timerId = null;
let isRunning = false;

const stopWatchTime = document.querySelector(".stopwatch");
const stopWatchTimeSpan = document.createElement('span');
stopWatchTime.appendChild(stopWatchTimeSpan);
const swTimeCounterHr = document.createElement('h4');
const swTimeCounterMin = document.createElement('h4');
const swTimeCounterSec = document.createElement('h4');
const swTimeCountermill = document.createElement('h4');

stopWatchTimeSpan.appendChild(swTimeCounterHr);
stopWatchTimeSpan.appendChild(swTimeCounterMin);
stopWatchTimeSpan.appendChild(swTimeCounterSec);
stopWatchTimeSpan.appendChild(swTimeCountermill);

swTimeCountermill.textContent = "0" + " Ms";
swTimeCounterSec.textContent = "0" + " Sec ";
swTimeCounterMin.textContent = "0" + " Min ";
swTimeCounterHr.textContent = "0" + " Hrs ";

const resetButton = document.querySelector(".reset");
const startButton = document.querySelector(".start");
const stopButton = document.querySelector(".stop");

resetButton.textContent = "RESET";
startButton.textContent = "START";
stopButton.textContent = "STOP";

function updateStopWatch() {
    swTimeCountermill.textContent = stopWatchTimeMill + " Ms";
    swTimeCounterSec.textContent = stopWatchTimeSec + " Sec ";
    swTimeCounterMin.textContent = stopWatchTimeMin + " Min ";
    swTimeCounterHr.textContent = stopWatchTimeHr + " Hrs ";
}

function startTimer() {
    stopWatchTimeMill += 10;
    if (stopWatchTimeMill === 1000) {
        stopWatchTimeSec++;
        stopWatchTimeMill = 0;
    }

    if (stopWatchTimeSec === 60) {
        stopWatchTimeMin++;
        stopWatchTimeSec = 0;
    }

    if (stopWatchTimeMin === 60) {
        stopWatchTimeHr++;
        stopWatchTimeMin = 0;
    }

    updateStopWatch();

}

function resetTimer() {
    clearInterval(timerId);
    timerId = null;
    stopWatchTimeMill = 0;
    stopWatchTimeSec = 0;
    stopWatchTimeMin = 0;
    stopWatchTimeHr = 0;

    updateStopWatch();
}

startButton.addEventListener('click', () => {
    if (!isRunning) {
        timerId = setInterval(startTimer, 10);
        isRunning = true;
        stopButton.textContent = "STOP";
    }
})

resetButton.addEventListener('click', () => {
    resetTimer();
    isRunning = false;
})

stopButton.addEventListener('click', () => {
    if (isRunning || stopWatchTimeSec > 0 || stopWatchTimeMin > 0 || stopWatchTimeHr > 0 || stopWatchTimeMill > 0) {
        if (stopButton.textContent === "STOP") {
            stopButton.textContent = "Gooo!"
            clearInterval(timerId);
            timerId = null;
            isRunning = false;
        } else {
            stopButton.textContent = "STOP";
            timerId = setInterval(startTimer, 10);
            isRunning = true;
        }
    }
});

const savedTheme = localStorage.getItem("savedTheme");

if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
    currentIndex = themes.indexOf(savedTheme);
    themeBtn.textContent = `Theme: ${savedTheme.toUpperCase()}`;
}




