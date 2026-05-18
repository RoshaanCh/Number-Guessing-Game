// Game State
let secretNumber = 0;
let tries = 0;
let gameWon = false;
let bestScore = localStorage.getItem('bestScore') ? parseInt(localStorage.getItem('bestScore')) : null;

// DOM Elements
const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const statusDisplay = document.getElementById('statusDisplay');
const feedbackText = document.getElementById('feedbackText');
const triesCounter = document.getElementById('triesCounter');
const bestScoreDisplay = document.getElementById('bestScore');
const statusCard = document.querySelector('.status-card');
const confettiContainer = document.getElementById('confetti-container');

// Initialize Game
function initGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    tries = 0;
    gameWon = false;
    
    // Reset UI
    guessInput.value = '';
    guessInput.disabled = false;
    guessInput.focus();
    guessBtn.disabled = false;
    playAgainBtn.classList.add('hidden');
    
    // Reset Status Display
    statusDisplay.textContent = '?';
    statusDisplay.className = 'status-display mystery';
    feedbackText.textContent = 'Think of a number...';
    feedbackText.className = 'feedback-text';
    statusCard.className = 'status-card';
    
    triesCounter.textContent = '0';
    updateBestScore();
}

// Make a Guess
function makeGuess() {
    if (gameWon) return;
    
    const guess = parseInt(guessInput.value);
    
    // Validation
    if (isNaN(guess) || guess < 1 || guess > 100) {
        feedbackText.textContent = '⚠️ Please enter a valid number (1-100)';
        statusCard.className = 'status-card error';
        guessInput.value = '';
        guessInput.focus();
        return;
    }
    
    tries++;
    triesCounter.textContent = tries;
    
    // Check Answer
    if (guess === secretNumber) {
        winGame();
    } else if (guess > secretNumber) {
        showTooHigh();
    } else {
        showTooLow();
    }
    
    // Clear Input
    guessInput.value = '';
    guessInput.focus();
}

// Feedback: Too High
function showTooHigh() {
    statusDisplay.textContent = '↓';
    statusDisplay.className = 'status-display too-high';
    feedbackText.textContent = `📈 Too high! Try a lower number.`;
    statusCard.className = 'status-card error';
    guessInput.style.borderColor = '#ff3b30';
    
    setTimeout(() => {
        guessInput.style.borderColor = '';
    }, 500);
}

// Feedback: Too Low
function showTooLow() {
    statusDisplay.textContent = '↑';
    statusDisplay.className = 'status-display too-low';
    feedbackText.textContent = `📉 Too low! Try a higher number.`;
    statusCard.className = 'status-card warning';
    guessInput.style.borderColor = '#ff9500';
    
    setTimeout(() => {
        guessInput.style.borderColor = '';
    }, 500);
}

// Win Game
function winGame() {
    gameWon = true;
    statusDisplay.textContent = '🎉';
    statusDisplay.className = 'status-display success';
    feedbackText.textContent = `🏆 Congratulations! The number was ${secretNumber}!`;
    statusCard.className = 'status-card success';
    
    // Disable Input
    guessInput.disabled = true;
    guessBtn.disabled = true;
    
    // Show Play Again Button
    playAgainBtn.classList.remove('hidden');
    
    // Update Best Score
    if (bestScore === null || tries < bestScore) {
        bestScore = tries;
        localStorage.setItem('bestScore', bestScore);
        updateBestScore();
        
        // Highlight New Best Score
        bestScoreDisplay.style.color = 'var(--accent-mint)';
        bestScoreDisplay.style.textShadow = '0 0 20px rgba(0, 255, 153, 0.5)';
    }
    
    // Create Confetti
    createConfetti();
}

// Create Confetti Animation
function createConfetti() {
    const confettiPieces = 60;
    
    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Random position
        const startX = Math.random() * window.innerWidth;
        const startY = -10;
        
        // Random colors from our palette
        const colors = ['#00ff99', '#a78bfa', '#3b82f6', '#ff3b30', '#ff9500'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        
        confetti.style.left = startX + 'px';
        confetti.style.top = startY + 'px';
        confetti.style.backgroundColor = randomColor;
        confetti.style.animation = `confetti-fall ${2 + Math.random() * 1}s ease-in forwards`;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 3000);
    }
}

// Update Best Score Display
function updateBestScore() {
    if (bestScore !== null) {
        bestScoreDisplay.textContent = bestScore;
    } else {
        bestScoreDisplay.textContent = '—';
    }
}

// Play Again
function playAgain() {
    initGame();
    bestScoreDisplay.style.color = '';
    bestScoreDisplay.style.textShadow = '';
}

// Event Listeners
guessBtn.addEventListener('click', makeGuess);
playAgainBtn.addEventListener('click', playAgain);

// Enter Key to Guess
guessInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        makeGuess();
    }
});

// Initialize on Load
window.addEventListener('DOMContentLoaded', () => {
    initGame();
    guessInput.focus();
});

// Handle Input Focus
guessInput.addEventListener('focus', () => {
    guessInput.select();
});

// Prevent Invalid Input (only numbers)
guessInput.addEventListener('keypress', (event) => {
    if (!/[0-9]/.test(event.key)) {
        event.preventDefault();
    }
});
