// ============================================================================
// NAVIGATION & TAB SYSTEM
// ============================================================================
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        // Remove active class from all buttons and contents
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// ============================================================================
// ANALOG CLOCK FUNCTION
// ============================================================================
function drawAnalogClock() {
    const canvas = document.getElementById("analogClock");
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    const radius = canvas.width / 2;
    const centerX = radius;
    const centerY = radius;
    
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw clock face background
    ctx.fillStyle = "rgba(102, 126, 234, 0.05)";
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius - 5, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw border
    ctx.strokeStyle = "rgba(102, 126, 234, 0.4)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius - 5, 0, 2 * Math.PI);
    ctx.stroke();
    
    // Draw hour marks and numbers
    for (let i = 0; i < 12; i++) {
        const angle = (i * 30) * Math.PI / 180;
        
        // Hour marks
        const x1 = centerX + (radius - 20) * Math.sin(angle);
        const y1 = centerY - (radius - 20) * Math.cos(angle);
        const x2 = centerX + (radius - 10) * Math.sin(angle);
        const y2 = centerY - (radius - 10) * Math.cos(angle);
        
        ctx.strokeStyle = "#667eea";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        
        // Numbers
        const numRadius = radius - 35;
        const numX = centerX + numRadius * Math.sin(angle);
        const numY = centerY - numRadius * Math.cos(angle);
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.font = "bold 16px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(i === 0 ? "12" : i, numX, numY);
    }
    
    // Draw hour hand
    const hourAngle = (hours * 30 + minutes * 0.5) * Math.PI / 180;
    const hourLength = radius * 0.5;
    const hourX = centerX + hourLength * Math.sin(hourAngle);
    const hourY = centerY - hourLength * Math.cos(hourAngle);
    
    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(hourX, hourY);
    ctx.stroke();
    
    // Draw minute hand
    const minuteAngle = (minutes * 6 + seconds * 0.1) * Math.PI / 180;
    const minuteLength = radius * 0.7;
    const minuteX = centerX + minuteLength * Math.sin(minuteAngle);
    const minuteY = centerY - minuteLength * Math.cos(minuteAngle);
    
    ctx.strokeStyle = "rgba(230, 230, 230, 0.8)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(minuteX, minuteY);
    ctx.stroke();
    
    // Draw second hand
    const secondAngle = (seconds * 6) * Math.PI / 180;
    const secondLength = radius * 0.8;
    const secondX = centerX + secondLength * Math.sin(secondAngle);
    const secondY = centerY - secondLength * Math.cos(secondAngle);
    
    ctx.strokeStyle = "#f5576c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(secondX, secondY);
    ctx.stroke();
    
    // Draw center dot
    ctx.fillStyle = "#667eea";
    ctx.beginPath();
    ctx.arc(centerX, centerY, 7, 0, 2 * Math.PI);
    ctx.fill();
}

// ============================================================================
// DIGITAL CLOCK & SYSTEM TIME
// ============================================================================
function updateClock() {
    const now = new Date();

    let h = now.getHours().toString().padStart(2, "0");
    let m = now.getMinutes().toString().padStart(2, "0");
    let s = now.getSeconds().toString().padStart(2, "0");

    document.getElementById("time").innerHTML = `${h}:${m}:${s}`;

    // Period (AM/PM)
    const period = now.getHours() >= 12 ? "PM" : "AM";
    if (document.getElementById("period")) {
        document.getElementById("period").textContent = period;
    }

    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    let day = days[now.getDay()];
    let month = months[now.getMonth()];
    let date = now.getDate();
    let year = now.getFullYear();

    document.getElementById("date").innerHTML = `${day}, ${month} ${date}, ${year}`;
    
    drawAnalogClock();
}

updateClock();
setInterval(updateClock, 1000);

// Small helper to escape HTML when injecting user-provided names
function escapeHtml(str) {
    if (str === undefined || str === null) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// ============================================================================
// TIME TRACKER FUNCTIONALITY
// ============================================================================
let seconds = 0;
let timer = null;
let isRunning = false;

const display = document.getElementById("display");
const historyDiv = document.getElementById("history");

function formatTime(sec) {
    let h = String(Math.floor(sec / 3600)).padStart(2, '0');
    let m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    let s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
}

function updateDisplay() {
    display.textContent = formatTime(seconds);
}

document.getElementById("startBtn").onclick = () => {
    if (!isRunning) {
        timer = setInterval(() => {
            seconds++;
            updateDisplay();
        }, 1000);
        isRunning = true;
    }
};

document.getElementById("pauseBtn").onclick = () => {
    clearInterval(timer);
    isRunning = false;
};

document.getElementById("resetBtn").onclick = () => {
    clearInterval(timer);
    seconds = 0;
    updateDisplay();
    isRunning = false;
};

document.getElementById("stopBtn").onclick = () => {
    clearInterval(timer);

    let task = document.getElementById("taskName").value || "Unnamed Task";
    let duration = formatTime(seconds);
    let date = new Date().toLocaleString();

    saveRecord(task, duration, date);

    seconds = 0;
    updateDisplay();
    isRunning = false;
};

function saveRecord(task, duration, date) {
    let record = { task, duration, date };

    let logs = JSON.parse(localStorage.getItem("timeTrackerLogs") || "[]");
    logs.push(record);
    localStorage.setItem("timeTrackerLogs", JSON.stringify(logs));

    showHistory();
}

function deleteRecord(index) {
    let logs = JSON.parse(localStorage.getItem("timeTrackerLogs") || "[]");
    logs.splice(index, 1);
    localStorage.setItem("timeTrackerLogs", JSON.stringify(logs));
    showHistory();
}

function showHistory() {
    historyDiv.innerHTML = "";
    let logs = JSON.parse(localStorage.getItem("timeTrackerLogs") || "[]");

    logs.forEach((log, index) => {
        let div = document.createElement("div");
        div.className = "record";
        div.innerHTML = `
            <strong>${log.task}</strong>
            <span style="margin-top: 5px; color: #667eea;">Duration: ${log.duration}</span>
            <small style="margin-top: 5px;">${log.date}</small>
            <button onclick="deleteRecord(${index})">Delete</button>
        `;
        historyDiv.appendChild(div);
    });
}

showHistory();
updateDisplay();

// ============================================================================
// TIMER FUNCTIONALITY (with named sessions + filter)
// ============================================================================
let timerSeconds = 0;
let timerInterval = null;
let timerRunning = false;
let timerInitialValue = 0;

const timerDisplay = document.getElementById("timerDisplay");
const timerMinutesInput = document.getElementById("timerMinutes");
const timerSecondsInput = document.getElementById("timerSeconds");
const timerNameInput = document.getElementById("timerName");
const timerHistoryDiv = document.getElementById("timerHistory");
const timerFilterInput = document.getElementById("timerFilter");

function formatTimerDisplay(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function updateTimerDisplay() {
    timerDisplay.textContent = formatTimerDisplay(timerSeconds);
}

function saveTimerRecord(duration, completedAt, name) {
    let record = {
        name: name || 'Unnamed',
        duration,
        timestamp: completedAt,
        date: new Date(completedAt).toLocaleString()
    };

    let logs = JSON.parse(localStorage.getItem("timerLogs") || "[]");
    logs.unshift(record);
    localStorage.setItem("timerLogs", JSON.stringify(logs));

    showTimerHistory();
}

function showTimerHistory() {
    timerHistoryDiv.innerHTML = "";
    let logs = JSON.parse(localStorage.getItem("timerLogs") || "[]");
    const filter = (timerFilterInput && timerFilterInput.value || '').trim().toLowerCase();

    if (logs.length === 0) {
        timerHistoryDiv.innerHTML = '<div style="text-align: center; color: rgba(255,255,255,0.5); padding: 20px;">No timer history yet</div>';
        return;
    }

    logs.forEach((log, index) => {
        if (filter && !(log.name && log.name.toLowerCase().includes(filter))) return;

        let div = document.createElement("div");
        div.className = "timer-record";
        div.innerHTML = `
            <div class="timer-record-info">
                <div style="display:flex; gap:10px; align-items:center;">
                    <strong>${escapeHtml(log.name)}</strong>
                    <span class="timer-record-time">${log.duration}</span>
                </div>
                <button onclick="deleteTimerRecord(${index})" style="padding: 4px 8px; font-size: 11px; margin: 0;">Delete</button>
            </div>
            <small class="timer-record-date">${log.date}</small>
        `;
        timerHistoryDiv.appendChild(div);
    });
}

function deleteTimerRecord(index) {
    let logs = JSON.parse(localStorage.getItem("timerLogs") || "[]");
    logs.splice(index, 1);
    localStorage.setItem("timerLogs", JSON.stringify(logs));
    showTimerHistory();
}

function clearTimerHistory() {
    if (confirm("Are you sure you want to clear all timer history?")) {
        localStorage.removeItem("timerLogs");
        showTimerHistory();
    }
}

if (timerFilterInput) timerFilterInput.addEventListener('input', showTimerHistory);

document.getElementById("timerStartBtn").onclick = () => {
    if (!timerRunning) {
        if (timerSeconds === 0) {
            timerSeconds = parseInt(timerMinutesInput.value || 0) * 60 + parseInt(timerSecondsInput.value || 0);
            timerInitialValue = timerSeconds;
        }
        
        if (timerSeconds > 0) {
            timerRunning = true;
            document.getElementById("timerStartBtn").textContent = "Running...";
            document.getElementById("timerStartBtn").disabled = true;
            
            timerInterval = setInterval(() => {
                timerSeconds--;
                updateTimerDisplay();
                
                if (timerSeconds === 0) {
                    clearInterval(timerInterval);
                    timerRunning = false;
                    document.getElementById("timerStartBtn").textContent = "Start";
                    document.getElementById("timerStartBtn").disabled = false;
                    playTimerAlert();
                    const name = (timerNameInput && timerNameInput.value) ? timerNameInput.value.trim() : 'Unnamed';
                    saveTimerRecord(formatTimerDisplay(timerInitialValue), new Date().getTime(), name);
                }
            }, 1000);
        }
    }
};

document.getElementById("timerPauseBtn").onclick = () => {
    clearInterval(timerInterval);
    timerRunning = false;
    document.getElementById("timerStartBtn").textContent = "Resume";
    document.getElementById("timerStartBtn").disabled = false;
};

document.getElementById("timerResetBtn").onclick = () => {
    clearInterval(timerInterval);
    timerSeconds = 0;
    timerRunning = false;
    document.getElementById("timerStartBtn").textContent = "Start";
    document.getElementById("timerStartBtn").disabled = false;
    timerMinutesInput.value = 0;
    timerSecondsInput.value = 0;
    if (timerNameInput) timerNameInput.value = '';
    updateTimerDisplay();
};

document.getElementById("clearTimerHistoryBtn").onclick = clearTimerHistory;

function playTimerAlert() {
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
        console.log("Audio context not available");
    }
    
    alert("⏱️ Timer Complete! Time's up!");
}

updateTimerDisplay();
showTimerHistory();

// ============================================================================
// STOPWATCH FUNCTIONALITY (with named sessions + filter)
// ============================================================================
let stopwatchTime = 0;
let stopwatchInterval = null;
let stopwatchRunning = false;
let lapTimes = [];
let maxLapTime = 0;
let minLapTime = Infinity;

const stopwatchMinutesEl = document.getElementById("stopwatchMinutes");
const stopwatchSecondsEl = document.getElementById("stopwatchSeconds");
const stopwatchMsEl = document.getElementById("stopwatchMs");
const lapsContainer = document.getElementById("lapsContainer");
const stopwatchHistoryDiv = document.getElementById("stopwatchHistory");
const lapCountEl = document.getElementById("lapCount");
const stopwatchNameInput = document.getElementById("stopwatchName");
const stopwatchFilterInput = document.getElementById("stopwatchFilter");

function updateStopwatchDisplay() {
    const minutes = Math.floor(stopwatchTime / 6000);
    const seconds = Math.floor((stopwatchTime % 6000) / 100);
    const ms = stopwatchTime % 100;
    
    stopwatchMinutesEl.textContent = minutes.toString().padStart(2, '0');
    stopwatchSecondsEl.textContent = seconds.toString().padStart(2, '0');
    stopwatchMsEl.textContent = ms.toString().padStart(2, '0');
}

function formatStopwatchTime(time) {
    const minutes = Math.floor(time / 6000);
    const seconds = Math.floor((time % 6000) / 100);
    const ms = time % 100;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
}

function saveStopwatchRecord(duration, lapCount, name) {
    let record = {
        name: name || 'Unnamed',
        duration,
        lapCount,
        timestamp: new Date().getTime(),
        date: new Date().toLocaleString()
    };

    let logs = JSON.parse(localStorage.getItem("stopwatchLogs") || "[]");
    logs.unshift(record);
    localStorage.setItem("stopwatchLogs", JSON.stringify(logs));

    showStopwatchHistory();
}

function showStopwatchHistory() {
    stopwatchHistoryDiv.innerHTML = "";
    let logs = JSON.parse(localStorage.getItem("stopwatchLogs") || "[]");
    const filter = (stopwatchFilterInput && stopwatchFilterInput.value || '').trim().toLowerCase();

    if (logs.length === 0) {
        stopwatchHistoryDiv.innerHTML = '<div style="text-align: center; color: rgba(255,255,255,0.5); padding: 20px;">No stopwatch history yet</div>';
        return;
    }

    logs.forEach((log, index) => {
        if (filter && !(log.name && log.name.toLowerCase().includes(filter))) return;

        let div = document.createElement("div");
        div.className = "stopwatch-record";
        div.innerHTML = `
            <div class="stopwatch-record-info">
                <div style="display:flex; gap:10px; align-items:center;">
                    <strong>${escapeHtml(log.name)}</strong>
                    <span class="stopwatch-record-time">${log.duration}</span>
                </div>
                <div style="display:flex; gap:10px; align-items:center;">
                    <span style="font-size: 12px; color: rgba(255,255,255,0.6);">Laps: ${log.lapCount}</span>
                    <button onclick="deleteStopwatchRecord(${index})" style="padding: 4px 8px; font-size: 11px; margin: 0;">Delete</button>
                </div>
            </div>
            <small class="stopwatch-record-date">${log.date}</small>
        `;
        stopwatchHistoryDiv.appendChild(div);
    });
}

function deleteStopwatchRecord(index) {
    let logs = JSON.parse(localStorage.getItem("stopwatchLogs") || "[]");
    logs.splice(index, 1);
    localStorage.setItem("stopwatchLogs", JSON.stringify(logs));
    showStopwatchHistory();
}

function clearStopwatchHistory() {
    if (confirm("Are you sure you want to clear all stopwatch history?")) {
        localStorage.removeItem("stopwatchLogs");
        showStopwatchHistory();
    }
}

if (stopwatchFilterInput) stopwatchFilterInput.addEventListener('input', showStopwatchHistory);

document.getElementById("stopwatchStartBtn").onclick = () => {
    if (!stopwatchRunning) {
        stopwatchRunning = true;
        document.getElementById("stopwatchStartBtn").textContent = "Stop";
        
        stopwatchInterval = setInterval(() => {
            stopwatchTime++;
            updateStopwatchDisplay();
        }, 10);
    } else {
        stopwatchRunning = false;
        clearInterval(stopwatchInterval);
        document.getElementById("stopwatchStartBtn").textContent = "Start";
        const name = (stopwatchNameInput && stopwatchNameInput.value) ? stopwatchNameInput.value.trim() : 'Unnamed';
        saveStopwatchRecord(formatStopwatchTime(stopwatchTime), lapTimes.length, name);
    }
};

document.getElementById("stopwatchLapBtn").onclick = () => {
    if (stopwatchRunning) {
        const lapTime = formatStopwatchTime(stopwatchTime);
        lapTimes.push(stopwatchTime);
        
        // Track min and max for highlighting
        maxLapTime = Math.max(maxLapTime, stopwatchTime);
        minLapTime = Math.min(minLapTime, stopwatchTime);
        
        lapCountEl.textContent = lapTimes.length;
        
        const lapDiv = document.createElement("div");
        lapDiv.className = "lap-item";
        
        let lapClass = "";
        if (stopwatchTime === maxLapTime && lapTimes.length > 1) {
            lapClass = ' style="background: rgba(250, 112, 154, 0.2); border-color: rgba(250, 112, 154, 0.5);"';
        } else if (stopwatchTime === minLapTime && lapTimes.length > 1) {
            lapClass = ' style="background: rgba(67, 233, 123, 0.2); border-color: rgba(67, 233, 123, 0.5);"';
        }
        
        lapDiv.innerHTML = `
            <span class="lap-number">Lap ${lapTimes.length}</span>
            <span>${lapTime}</span>
            ${stopwatchTime === maxLapTime && lapTimes.length > 1 ? '<span style="font-size: 11px; color: #fa709a;">● Slowest</span>' : ''}
            ${stopwatchTime === minLapTime && lapTimes.length > 1 ? '<span style="font-size: 11px; color: #43e97b;">● Fastest</span>' : ''}
        `;
        if (lapClass) lapDiv.style.cssText = lapClass.slice(7, -2);
        
        lapsContainer.insertBefore(lapDiv, lapsContainer.firstChild);
    }
};

document.getElementById("stopwatchResetBtn").onclick = () => {
    clearInterval(stopwatchInterval);
    stopwatchTime = 0;
    stopwatchRunning = false;
    lapTimes = [];
    maxLapTime = 0;
    minLapTime = Infinity;
    lapsContainer.innerHTML = "";
    lapCountEl.textContent = "0";
    if (stopwatchNameInput) stopwatchNameInput.value = '';
    document.getElementById("stopwatchStartBtn").textContent = "Start";
    updateStopwatchDisplay();
};

document.getElementById("clearStopwatchHistoryBtn").onclick = clearStopwatchHistory;

updateStopwatchDisplay();
showStopwatchHistory();
