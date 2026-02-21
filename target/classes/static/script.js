let currentGameId = null;
let gameHistory = [];

// DOM Elements
const gameSetup = document.getElementById('gameSetup');
const gameArea = document.getElementById('gameArea');
const startBtn = document.getElementById('startBtn');
const guessBtn = document.getElementById('guessBtn');
const newGameBtn = document.getElementById('newGameBtn');
const guessInput = document.getElementById('guessInput');
const messageArea = document.getElementById('messageArea');
const attemptsDisplay = document.getElementById('attemptsDisplay');
const maxAttemptsDisplay = document.getElementById('maxAttemptsDisplay');
const rangeDisplay = document.getElementById('rangeDisplay');
const historySection = document.getElementById('gameHistory');
const historyList = document.getElementById('historyList');

// Event Listeners
startBtn.addEventListener('click', startGame);
guessBtn.addEventListener('click', makeGuess);
newGameBtn.addEventListener('click', resetGame);
guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        makeGuess();
    }
});

async function startGame() {
    const min = parseInt(document.getElementById('minNumber').value) || 1;
    const max = parseInt(document.getElementById('maxNumber').value) || 100;
    const maxAttempts = parseInt(document.getElementById('maxAttempts').value) || 10;

    if (min >= max) {
        showMessage('Minimum number must be less than maximum number!', 'error');
        return;
    }

    try {
        const response = await fetch(`/api/game/start?min=${min}&max=${max}&maxAttempts=${maxAttempts}`, {
            method: 'POST'
        });
        
        const data = await response.json();
        
        if (response.ok) {
            currentGameId = data.gameId;
            gameHistory = [];
            updateGameDisplay(min, max, maxAttempts);
            gameSetup.classList.add('hidden');
            gameArea.classList.remove('hidden');
            historySection.classList.remove('hidden');
            historyList.innerHTML = '';
            guessInput.value = '';
            guessInput.focus();
            showMessage(data.message, 'info');
        } else {
            showMessage('Failed to start game. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error starting game:', error);
        showMessage('Error connecting to server. Make sure the backend is running.', 'error');
    }
}

async function makeGuess() {
    if (!currentGameId) {
        showMessage('Please start a new game first!', 'error');
        return;
    }

    const guess = parseInt(guessInput.value);
    
    if (isNaN(guess)) {
        showMessage('Please enter a valid number!', 'error');
        return;
    }

    const min = parseInt(document.getElementById('minNumber').value) || 1;
    const max = parseInt(document.getElementById('maxNumber').value) || 100;

    if (guess < min || guess > max) {
        showMessage(`Please enter a number between ${min} and ${max}!`, 'error');
        return;
    }

    try {
        const response = await fetch(`/api/game/guess?gameId=${currentGameId}&guess=${guess}`, {
            method: 'POST'
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Add to history
            gameHistory.push({
                guess: guess,
                result: data.won ? 'correct' : (data.hint === 'higher' ? 'low' : 'high'),
                message: data.message
            });
            
            updateHistory();
            updateAttemptsDisplay(data.attempts || 0, data.attemptsLeft);
            
            if (data.won) {
                showMessage(data.message, 'success');
                guessInput.disabled = true;
                guessBtn.disabled = true;
            } else if (data.gameOver) {
                showMessage(data.message, 'error');
                guessInput.disabled = true;
                guessBtn.disabled = true;
            } else {
                showMessage(data.message, data.hint === 'higher' ? 'warning' : 'info');
            }
            
            guessInput.value = '';
            guessInput.focus();
        } else {
            showMessage('Failed to process guess. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error making guess:', error);
        showMessage('Error connecting to server. Make sure the backend is running.', 'error');
    }
}

function updateGameDisplay(min, max, maxAttempts) {
    rangeDisplay.textContent = `${min} - ${max}`;
    maxAttemptsDisplay.textContent = maxAttempts;
    attemptsDisplay.innerHTML = `0 / <span id="maxAttemptsDisplay">${maxAttempts}</span>`;
    guessInput.min = min;
    guessInput.max = max;
}

function updateAttemptsDisplay(attempts, attemptsLeft) {
    const maxAttempts = parseInt(document.getElementById('maxAttempts').value) || 10;
    attemptsDisplay.innerHTML = `${attempts} / <span id="maxAttemptsDisplay">${maxAttempts}</span>`;
    
    if (attemptsLeft !== undefined) {
        if (attemptsLeft <= 2 && attemptsLeft > 0) {
            attemptsDisplay.style.color = '#dc3545';
        } else {
            attemptsDisplay.style.color = '#333';
        }
    }
}

function updateHistory() {
    historyList.innerHTML = '';
    gameHistory.forEach(item => {
        const historyItem = document.createElement('div');
        historyItem.className = `history-item ${item.result}`;
        historyItem.innerHTML = `
            <span><strong>${item.guess}</strong></span>
            <span>${item.message}</span>
        `;
        historyList.appendChild(historyItem);
    });
    
    // Scroll to bottom
    historyList.scrollTop = historyList.scrollHeight;
}

function showMessage(message, type = 'info') {
    messageArea.textContent = message;
    messageArea.className = `message-area ${type}`;
}

function resetGame() {
    currentGameId = null;
    gameHistory = [];
    gameArea.classList.add('hidden');
    historySection.classList.add('hidden');
    gameSetup.classList.remove('hidden');
    guessInput.disabled = false;
    guessBtn.disabled = false;
    messageArea.textContent = '';
    messageArea.className = 'message-area';
    attemptsDisplay.style.color = '#333';
}
