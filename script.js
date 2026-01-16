
const countEl = document.getElementById('count');
const tasbihCountEl = document.getElementById('tasbih-count');
const goalCountEl = document.getElementById('goal-count');
const goalTargetEl = document.getElementById('goal-target');
const incrementBtn = document.getElementById('increment-btn');
const resetBtn = document.getElementById('reset-btn');
const historyBtn = document.getElementById('history-btn');
const setGoalBtn = document.getElementById('set-goal-btn');
const goalInput = document.getElementById('goal-input');
const progressBar = document.getElementById('progress-bar');
const clickSound = document.getElementById('click-sound');
const historyModal = document.getElementById('history-modal');
const historyListEl = document.getElementById('history-list');
const closeBtn = document.querySelector('.close-btn');

// State
let count = 0;
let tasbihCount = 0;
let goalCount = 0;
let goalTarget = 10;
let history = [];

// Load progress from local storage when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    updateDisplay();
});

// Event Listeners
incrementBtn.addEventListener('click', () => {
    count++;
    if (count === 101) {
        count = 0;
        tasbihCount++;
        if (tasbihCount % goalTarget === 0) {
            goalCount++;
        }
        addHistoryRecord();
    }
    clickSound.play();
    saveProgress();
    updateDisplay();
});

resetBtn.addEventListener('click', () => {
    count = 0;
    tasbihCount = 0;
    goalCount = 0;
    history = [];
    saveProgress();
    updateDisplay();
    updateHistoryList();
});

setGoalBtn.addEventListener('click', () => {
    const newGoal = parseInt(goalInput.value);
    if (!isNaN(newGoal) && newGoal > 0) {
        goalTarget = newGoal;
        goalInput.value = '';
        saveProgress();
        updateDisplay();
    }
});

historyBtn.addEventListener('click', () => {
    historyModal.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    historyModal.style.display = 'none';
});

window.addEventListener('click', (event) => {
    if (event.target === historyModal) {
        historyModal.style.display = 'none';
    }
});

// Functions
function loadProgress() {
    const savedState = JSON.parse(localStorage.getItem('tasbihState'));
    if (savedState) {
        count = savedState.count || 0;
        tasbihCount = savedState.tasbihCount || 0;
        goalCount = savedState.goalCount || 0;
        goalTarget = savedState.goalTarget || 10;
        history = savedState.history || [];
    }
    updateHistoryList();
}

function saveProgress() {
    const state = {
        count,
        tasbihCount,
        goalCount,
        goalTarget,
        history,
    };
    localStorage.setItem('tasbihState', JSON.stringify(state));
}

function updateDisplay() {
    countEl.textContent = count;
    tasbihCountEl.textContent = tasbihCount;
    goalCountEl.textContent = goalCount;
    goalTargetEl.textContent = goalTarget;
    const progress = (count / 100) * 100;
    progressBar.style.width = `${progress}%`;
}

function addHistoryRecord() {
    const now = new Date();
    const historyRecord = {
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString(),
        tasbihs: tasbihCount,
    };
    history.push(historyRecord);
    updateHistoryList();
}

function updateHistoryList() {
    historyListEl.innerHTML = '';
    history.forEach(record => {
        const li = document.createElement('li');
        li.textContent = `${record.date} at ${record.time} - Reached ${record.tasbihs} tasbihs`;
        historyListEl.appendChild(li);
    });
}
