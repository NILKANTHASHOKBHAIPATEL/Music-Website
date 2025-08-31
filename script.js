// =======================
// 1. Highlight Active Navigation Item
// =======================
const navOptions = document.querySelectorAll('.nav-option');

navOptions.forEach(option => {
    option.addEventListener('click', () => {
        navOptions.forEach(o => o.style.opacity = '0.7');
        option.style.opacity = '1';
    });
});

// =======================
// 2. Play/Pause Animation for Player Icon
// =======================
const playButton = document.querySelector('.player-controls img:nth-child(3)');
let isPlaying = false;

playButton.addEventListener('click', () => {
    isPlaying = !isPlaying;
    playButton.style.transform = isPlaying ? 'scale(1.2)' : 'scale(1)';
    playButton.style.transition = 'transform 0.3s ease';

    if (isPlaying) {
        startProgress();
    } else {
        stopProgress();
    }
});

// =======================
// 3. Dynamic Progress Bar Update
// =======================
const progressBar = document.querySelector('.progress-bar');
const currTime = document.querySelector('.curr-time');
const totTime = document.querySelector('.tot-time');

let progress = 0;
let interval;

function startProgress() {
    interval = setInterval(() => {
        if (progress < 100) {
            progress++;
            progressBar.value = progress;
            let seconds = progress;
            currTime.textContent = `00:${seconds < 10 ? '0' + seconds : seconds}`;
        } else {
            clearInterval(interval);
        }
    }, 1000);
}

function stopProgress() {
    clearInterval(interval);
}

// =======================
// 4. Hover Animation on Cards
// =======================
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.transition = 'transform 0.3s ease';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

// =======================
// 5. Dark/Light Mode Toggle (Added via JS)
// =======================
const toggleBtn = document.createElement('button');
toggleBtn.textContent = 'Toggle Dark Mode';
toggleBtn.style.position = 'fixed';
toggleBtn.style.top = '10px';
toggleBtn.style.right = '10px';
toggleBtn.style.padding = '10px 15px';
toggleBtn.style.backgroundColor = '#1db954';
toggleBtn.style.color = '#fff';
toggleBtn.style.border = 'none';
toggleBtn.style.borderRadius = '20px';
toggleBtn.style.cursor = 'pointer';
toggleBtn.style.fontSize = '14px';
toggleBtn.style.zIndex = '1000';
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// Add dark mode style dynamically
const style = document.createElement('style');
style.textContent = `
    .dark-mode {
        background-color: #121212;
        color: #fff;
    }
    .dark-mode .sidebar,
    .dark-mode .main-content,
    .dark-mode .music-player {
        background-color: #181818;
    }
    .dark-mode .card {
        background-color: #282828;
        color: #fff;
    }
`;
document.head.appendChild(style);
