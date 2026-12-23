// Game state (localStorage simulation of MongoDB)
let gameState = {
    currentUser: null,
    users: {},
    leaderboards: {
        taxation: [], investment: [], fintech: [], 'personal-finance': [], cibil: []
    }
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    loadGameState();
    updateStats();
    checkLoginStatus();
    
    // Animate stats
    animateCounters();
    
    // Matrix particles
    createMatrixEffect();
});

function loadGameState() {
    const saved = localStorage.getItem('finverseData');
    if (saved) {
        gameState = { ...gameState, ...JSON.parse(saved) };
    }
}

function saveGameState() {
    localStorage.setItem('finverseData', JSON.stringify(gameState));
}

function checkLoginStatus() {
    const userInfo = document.getElementById('userInfo');
    if (gameState.currentUser) {
        userInfo.style.display = 'flex';
        document.getElementById('userName').textContent = gameState.currentUser;
        document.querySelector('.nav-links').style.display = 'none';
    }
}

function logout() {
    gameState.currentUser = null;
    saveGameState();
    location.reload();
}

function goToExplore() {
    if (!gameState.currentUser) {
        alert('Please login to explore missions!');
        return;
    }
    window.location.href = 'explore.html';
}

function updateStats() {
    const users = Object.keys(gameState.users).length || 1;
    const totalPoints = Object.values(gameState.users).reduce((sum, user) => sum + (user.points || 0), 0) || 1000;
    const missionsComplete = Object.values(gameState.users).reduce((sum, user) => sum + (user.missions?.length || 0), 0) || 50;
    
    document.getElementById('totalUsers').textContent = users.toLocaleString();
    document.getElementById('totalPoints').textContent = totalPoints.toLocaleString();
    document.getElementById('missionsComplete').textContent = missionsComplete;
}

function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = counter.textContent;
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                counter.textContent = target;
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current).toLocaleString();
            }
        }, 30);
    });
}

function createMatrixEffect() {
    // Enhanced matrix rain effect
    const matrix = document.querySelector('.matrix-bg');
    setInterval(() => {
        matrix.style.background = `linear-gradient(90deg, transparent 49%, rgba(0,255,65,0.0${Math.floor(Math.random()*5)}) 50%, transparent 51%)`;
    }, 100);
}

// Export functions for other pages
window.gameState = gameState;
window.saveGameState = saveGameState;
window.loadGameState = loadGameState;
