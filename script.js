// Simple navigation function
function goToStep(stepId) {
    // Hide all steps
    const steps = document.querySelectorAll('.step');
    steps.forEach(step => {
        step.classList.remove('active');
    });
    
    // Show the target step
    const targetStep = document.getElementById(stepId);
    if (targetStep) {
        targetStep.classList.add('active');
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Handle yes button
document.addEventListener('DOMContentLoaded', function() {
    const yesBtn = document.getElementById('yes');
    const noBtn = document.getElementById('no');
    
    if (yesBtn) {
        yesBtn.addEventListener('click', function() {
            const response = document.getElementById('response');
            response.innerHTML = "Yeheyy! I love you lover 💖<br/>";
            response.classList.add('show');
            createConfetti();
        });
    }
    
    if (noBtn) {
        noBtn.addEventListener('click', function() {
            const response = document.getElementById('response');
            response.innerHTML = "No is not an option!💖 mwehehehe<br/>";
            response.classList.add('show');
            createConfetti();
        });
    }
});

// Create confetti effect
function createConfetti() {
    const confettiCount = 50;
    const colors = ['#d4a574', '#e4c3b4', '#f0e8e2', '#c99560', '#bb8449', '#dcc9b8'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        const size = 6 + Math.random() * 4;
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '3px';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '999';
        confetti.style.opacity = '0.85';
        confetti.style.animation = `fall ${2.5 + Math.random() * 1.5}s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`;
        confetti.style.animationDelay = Math.random() * 0.4 + 's';
        confetti.style.filter = 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1))';
        
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 4500);
    }
}

// Add confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);